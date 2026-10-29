-- ══════════════════════════════════════════════════════════════════════════════
-- M2G-I 6.1 (R3) Core Database Schema
-- Migration 010: Satellite tables, RLS policies, and append-only ledger
-- Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Seção 8.1, 8.1.1)
-- Invariantes: INV-12 (privacidade), INV-15 (aditiva, sem drops em tabelas nativas)
-- ══════════════════════════════════════════════════════════════════════════════

-- 1. M2G SETTINGS (Configuração e estado por usuário)
CREATE TABLE IF NOT EXISTS m2g_settings (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  phase SMALLINT NOT NULL DEFAULT 0,
  mode TEXT NOT NULL DEFAULT 'normal' CHECK (mode IN ('normal', 'minimo', 'sobrev')),
  baseline_start DATE,
  xp_activated_at TIMESTAMPTZ, -- nulo durante a Fase 0 (ativação em [GATE-H1])
  narrative_mode TEXT NOT NULL DEFAULT 'painel' CHECK (narrative_mode IN ('painel', 'neutro')),
  config JSONB NOT NULL DEFAULT '{}'::jsonb, -- sobrescritas dos parâmetros do item 51
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE m2g_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own m2g_settings"
  ON m2g_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own m2g_settings"
  ON m2g_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own m2g_settings"
  ON m2g_settings FOR UPDATE
  USING (auth.uid() = user_id);


-- 2. M2G TASK META (Tabela satélite de metadados da missão)
CREATE TABLE IF NOT EXISTS m2g_task_meta (
  task_id UUID PRIMARY KEY REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  d SMALLINT NOT NULL CHECK (d BETWEEN 10 AND 100),
  u SMALLINT NOT NULL CHECK (u BETWEEN 10 AND 100),
  f SMALLINT NOT NULL CHECK (f BETWEEN 10 AND 100),
  d_initial SMALLINT NOT NULL CHECK (d_initial BETWEEN 10 AND 100),
  u_initial SMALLINT NOT NULL CHECK (u_initial BETWEEN 10 AND 100),
  f_initial SMALLINT NOT NULL CHECK (f_initial BETWEEN 10 AND 100),
  attr_primary TEXT NOT NULL CHECK (attr_primary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  attr_secondary TEXT CHECK (attr_secondary IS NULL OR attr_secondary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  skills TEXT[] NOT NULL DEFAULT '{}',
  min_mission TEXT NOT NULL, -- Missão Mínima de 2 a 12 minutos
  is_engineering BOOLEAN NOT NULL DEFAULT FALSE,
  costs_floor BOOLEAN NOT NULL DEFAULT FALSE, -- se true, a missão é rejeitada (item 40.3)
  tags TEXT[] NOT NULL DEFAULT '{}',
  -- Colunas Earthrealm (R2, Seção 8.1.1)
  region_key TEXT CHECK (region_key IS NULL OR region_key IN ('home_base', 'workfront', 'social_fields', 'treasury', 'forja_corporal', 'altar', 'health_outpost', 'learning_grounds', 'world_impact')),
  boss_real_id UUID,
  evidence_required BOOLEAN NOT NULL DEFAULT FALSE,
  intrinsic BOOLEAN NOT NULL DEFAULT FALSE,
  forja_sub TEXT CHECK (forja_sub IS NULL OR forja_sub IN ('forca', 'mobilidade', 'combate', 'livre')),
  prerequisite TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_m2g_task_meta_user ON m2g_task_meta(user_id);
CREATE INDEX IF NOT EXISTS idx_m2g_task_meta_region ON m2g_task_meta(region_key);

ALTER TABLE m2g_task_meta ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own m2g_task_meta"
  ON m2g_task_meta FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own m2g_task_meta"
  ON m2g_task_meta FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own m2g_task_meta"
  ON m2g_task_meta FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own m2g_task_meta"
  ON m2g_task_meta FOR DELETE
  USING (auth.uid() = user_id);


-- 3. M2G XP LEDGER (Razão imutável de XP e RP — Somente Inserção)
CREATE TABLE IF NOT EXISTS m2g_xp_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE SET NULL,
  occurred_on DATE NOT NULL DEFAULT CURRENT_DATE,
  kind TEXT NOT NULL CHECK (kind IN ('mission', 'boss_bonus', 'care', 'engineering')),
  xp INT NOT NULL CHECK (xp >= 0),
  rp INT NOT NULL CHECK (rp >= 0),
  attr_primary TEXT CHECK (attr_primary IS NULL OR attr_primary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  xp_primary INT NOT NULL DEFAULT 0 CHECK (xp_primary >= 0),
  attr_secondary TEXT CHECK (attr_secondary IS NULL OR attr_secondary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  xp_secondary INT NOT NULL DEFAULT 0 CHECK (xp_secondary >= 0),
  engineering_raw INT,
  evidence TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_m2g_xp_ledger_user_date ON m2g_xp_ledger(user_id, occurred_on DESC);
CREATE INDEX IF NOT EXISTS idx_m2g_xp_ledger_user_kind ON m2g_xp_ledger(user_id, kind);

ALTER TABLE m2g_xp_ledger ENABLE ROW LEVEL SECURITY;

-- Imutabilidade estrita: Apenas SELECT e INSERT (sem UPDATE nem DELETE)
CREATE POLICY "Users can view own m2g_xp_ledger"
  ON m2g_xp_ledger FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own m2g_xp_ledger"
  ON m2g_xp_ledger FOR INSERT
  WITH CHECK (auth.uid() = user_id);


-- 4. M2G DAILY LOG (Registro diário dos Pisos, Clima e Métricas)
CREATE TABLE IF NOT EXISTS m2g_daily_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day DATE NOT NULL,
  clima SMALLINT CHECK (clima IS NULL OR (clima BETWEEN 1 AND 10)),
  bioma TEXT,
  mode TEXT NOT NULL DEFAULT 'normal' CHECK (mode IN ('normal', 'minimo', 'sobrev')),
  sleep_hours NUMERIC(3,1),
  floors JSONB NOT NULL DEFAULT '{}'::jsonb, -- {sono,alimentacao,agua,movimento,luz_pausa,conexao}: boolean
  floors_failed SMALLINT NOT NULL DEFAULT 0,
  min_mission_done BOOLEAN NOT NULL DEFAULT FALSE,
  impulse_episodes SMALLINT NOT NULL DEFAULT 0,
  failed_reduction_attempts SMALLINT NOT NULL DEFAULT 0,
  real_damage BOOLEAN NOT NULL DEFAULT FALSE,
  persistent_insomnia BOOLEAN NOT NULL DEFAULT FALSE,
  adverse_flags JSONB NOT NULL DEFAULT '{}'::jsonb,
  evidence_of_progress TEXT,
  next_adjustment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, day)
);

CREATE INDEX IF NOT EXISTS idx_m2g_daily_log_user_day ON m2g_daily_log(user_id, day DESC);

ALTER TABLE m2g_daily_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own m2g_daily_log"
  ON m2g_daily_log FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own m2g_daily_log"
  ON m2g_daily_log FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own m2g_daily_log"
  ON m2g_daily_log FOR UPDATE
  USING (auth.uid() = user_id);


-- 5. M2G KERNEL EVENTS (Eventos de alerta do Kernel de Realidade)
-- INV-12 / INV-17: Sem texto livre de usuário sobre G7 (apenas triggers, data e nível)
CREATE TABLE IF NOT EXISTS m2g_kernel_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  evaluated_on DATE NOT NULL DEFAULT CURRENT_DATE,
  triggers TEXT[] NOT NULL DEFAULT '{}',
  level TEXT NOT NULL CHECK (level IN ('none', 'yellow', 'red', 'g7')),
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  acknowledged_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_m2g_kernel_events_user_level ON m2g_kernel_events(user_id, level, evaluated_on DESC);

ALTER TABLE m2g_kernel_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own m2g_kernel_events"
  ON m2g_kernel_events FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own m2g_kernel_events"
  ON m2g_kernel_events FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can acknowledge own m2g_kernel_events"
  ON m2g_kernel_events FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
