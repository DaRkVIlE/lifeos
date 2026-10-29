# ADR-00: Arquitetura de Dados, Privacidade e Minimização Cognitiva (M2G-I 6.1)

**Status:** Aprovado para o Epic 0 ([GATE-H0])  
**Data:** 28/10/2026  
**Autor:** @architect  
**Revisor de Dados:** @data-engineer  
**Quality Gate:** @qa  
**Contexto Normativo:** Invariantes INV-03, INV-12, INV-17, INV-20, INV-26 a INV-29, INV-33; Doutrina itens 39-42, 50-52; Handoff v1.7 seções 7.5, 8.1, 11.2

---

## 1. Contexto e Problema

O sistema M2G-I 6.1 (R3) gerencia aspectos fundamentais e altamente sensíveis da vida do Arquiteto: saúde física e mental (Boss Real, níveis de estresse e fadiga), dados financeiros (War Chest, piso de gastos, austeridade), rotina diária e convicções espirituais (Altar).

Simultaneamente, o LifeOS possui integração com provedores de IA na nuvem (OpenRouter) e capacidades de sincronização remota via Supabase. Sem diretrizes arquiteturais estritas de dados e privacidade, informações protegidas por lei (LGPD) e inegociáveis pela Doutrina (INV-12) poderiam vazar para servidores de terceiros ou sofrer corrupção de estado.

---

## 2. Decisões Arquiteturais

### 2.1 Backend e Armazenamento: Dual-Target Local-First
- **Decisão:** A camada de dados do M2G é desenhada como **Dual-Target (compatível tanto com Supabase PostgreSQL quanto com SQLite Local via Flask/Electron)**.
- **Justificativa:** O repositório já possui uma camada de abstração madura (`src/lib/data-access.ts` e `src/lib/local-api.ts`), permitindo operação 100% desconectada da internet (`LOCAL_MODE.md`).
- **Padrão de Tabelas Satélites (ADR-03):** Não alteramos nenhuma coluna das tabelas nativas (`tasks`, `goals`, `users`). Todas as extensões do M2G residem em tabelas satélites prefixadas com `m2g_`, garantindo zero quebra de schemas existentes.

---

### 2.2 Schema Base Satélite M2G (U31 & Handoff 8.1)

As tabelas do M2G serão introduzidas via migration puramente aditiva (`sql/migrations/010_m2g_core.sql` e `supabase/migrations/20261029000000_m2g_core.sql`) com rollback simétrico:

```sql
-- 1. Configurações e Estado do Usuário M2G
CREATE TABLE IF NOT EXISTS m2g_settings (
  user_id TEXT PRIMARY KEY,
  phase SMALLINT NOT NULL DEFAULT 0,            -- 0: Baseline, 1: Fundação, 2: Cidadela, 3: Expansão
  mode TEXT NOT NULL DEFAULT 'normal' CHECK (mode IN ('normal', 'minimo', 'sobrev')),
  baseline_start DATE,
  xp_activated_at TIMESTAMPTZ,                  -- Preenchido somente após [GATE-H1]
  narrative_mode TEXT NOT NULL DEFAULT 'painel' CHECK (narrative_mode IN ('neutro', 'painel')),
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Metadados de Tarefa M2G (Extensão Satélite de tasks)
CREATE TABLE IF NOT EXISTS m2g_task_meta (
  task_id TEXT PRIMARY KEY REFERENCES tasks(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  d SMALLINT NOT NULL CHECK (d BETWEEN 10 AND 100),
  u SMALLINT NOT NULL CHECK (u BETWEEN 10 AND 100),
  f SMALLINT NOT NULL CHECK (f BETWEEN 10 AND 100),
  d_initial SMALLINT NOT NULL,
  u_initial SMALLINT NOT NULL,
  f_initial SMALLINT NOT NULL,
  attr_primary TEXT NOT NULL CHECK (attr_primary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  attr_secondary TEXT CHECK (attr_secondary IN ('INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL')),
  skills TEXT[] NOT NULL DEFAULT '{}',
  min_mission TEXT NOT NULL,                    -- Missão Mínima inegociável (2 a 12 min)
  is_engineering BOOLEAN NOT NULL DEFAULT FALSE,
  costs_floor BOOLEAN NOT NULL DEFAULT FALSE,   -- Se true, bloqueia pontuação (item 40.3)
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Razão Contábil de XP/RP (Append-Only Ledger)
CREATE TABLE IF NOT EXISTS m2g_xp_ledger (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  task_id TEXT REFERENCES tasks(id) ON DELETE SET NULL,
  occurred_on DATE NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('mission', 'boss_bonus', 'care', 'engineering')),
  xp INT NOT NULL CHECK (xp >= 0),
  rp INT NOT NULL CHECK (rp >= 0),
  attr_primary TEXT,
  xp_primary INT NOT NULL DEFAULT 0,
  attr_secondary TEXT,
  xp_secondary INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Habilitar RLS em todas as tabelas
ALTER TABLE m2g_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE m2g_task_meta ENABLE ROW LEVEL SECURITY;
ALTER TABLE m2g_xp_ledger ENABLE ROW LEVEL SECURITY;

CREATE POLICY "m2g_settings_owner" ON m2g_settings FOR ALL USING (auth.uid()::text = user_id);
CREATE POLICY "m2g_task_meta_owner" ON m2g_task_meta FOR ALL USING (auth.uid()::text = user_id);
CREATE POLICY "m2g_xp_ledger_owner" ON m2g_xp_ledger FOR ALL USING (auth.uid()::text = user_id);
```

---

### 2.3 Contrato de Minimização e Lista de Permissão (INV-12, INV-29)

Nenhum payload enviado ao proxy de IA (OpenRouter ou local) conterá dados brutos da vida pessoal.

#### O que PODE ir à IA (`CognitiveSnapshot` estrito):
- `KERNEL_STATUS` (`none`, `yellow`, `red`, `g7`).
- Modo de operação (`normal`, `minimo`, `sobrev`).
- Clima do dia e cumprimento de Pisos (apenas contadores inteiros: ex: `pisos_cumpridos: 4/5`).
- Nível geral e níveis numéricos de atributos (ex: `INT: 12, VIT: 15`).
- Título da missão atual e sua Missão Mínima (2 a 12 min).
- Quantidade de bosses ativos e nível de ameaça numérico (1 a 5).

#### O que NUNCA vai à IA por padrão:
- **Altar:** 100% isolado da IA, Companion e sync na nuvem (INV-20).
- **Finanças:** Valores nominais em R$, credores de dívidas, extratos e recibos.
- **Saúde Detalhada:** Nomes de diagnósticos específicos, descrições de tratamentos ou medicamentos (INV-22).
- **Pessoal:** Nomes de pessoas, contatos, telefones e dados de terceiros.
- **Journal Livre:** O texto narrativo do diário pessoal nunca entra no contexto padrão.

---

### 2.4 Interceptor de Crise G7 e Governança de Prompt (INV-17, INV-28, INV-31)
- Todo texto livre inserido pelo usuário no Companion ou Onboarding é submetido à função síncrona `detectG7(text)` **antes** de qualquer chamada de rede ou gravação em banco.
- Se detectado gatilho G7:
  1. Nenhuma chamada externa é disparada.
  2. O tom gamificado do Painel é imediatamente desligado (`narrativeToneAllowed: false`).
  3. O sistema exibe o **Protocolo de Crise e Encaminhamento**, cujo texto é imutável e travado por hash sha256 (INV-17).

---

### 2.5 Provedor de IA para Entrevista e Planejamento (D-43)
- **Decisão:** Na Fase 0 e Fase 1, o onboarding e planejamento M2G adotam a **Alternativa A (Modo Local / Sem IA)**.
- **Implementação:** A Entrevista de Fundação será conduzida via formulário guiado próprio (`SetupDialogue` desacoplado da nuvem). Caso o Arquiteto deseje assistência de IA, será utilizado o motor local Ollama (`http://localhost:11435`) mapeado no backend Flask, mantendo todos os dados dentro do perímetro da máquina local.

---

### 2.6 Estratégia de Backup e Exportação Semanal (Plano B)
- Extensão do motor de exportação em `src/pages/Settings.tsx`:
  - Geração de backup semanal completo em arquivo JSON consolidado (`lifeos-m2g-backup-YYYY-MM-DD.json`).
  - O backup inclui tabelas nativas e as tabelas `m2g_*`.
  - Opção de download manual e gravação local redundante no diretório `m2g-local/`.

---

## 3. Consequências

- **Positivas:** Conformidade total com a LGPD e invariantes M2G; desacoplamento total da nuvem; integridade referencial garantida por tabelas satélites aditivas; zero risco de quebra do LifeOS existente.
- **Limitações:** O Companion opera com visão condensada da vida do usuário, exigindo que intervenções complexas sejam dirigidas por propostas manuais estruturadas.
