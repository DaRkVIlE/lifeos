## 8. Especificação técnica

> Todas as especificações abaixo são **ponto de partida**. Os nomes de tabelas e tipos de id devem ser ajustados ao que o Epic 0 descobrir (U1, U4, U5). Onde a doutrina é omissa, está marcado **\[D-nn\]**: decisão que o @architect propõe e o **usuário aprova** (lista na seção 14).

### 8.1 Esquema de dados (migration aditiva, ADR-03)

Arquivo: `NNN_m2g_core.sql` na pasta de migrations definida em U4, com `NNN_m2g_core_rollback.sql` correspondente. O tipo de `task_id` deve seguir o tipo real de `tasks.id`.

```sql
-- Configuração e estado por usuário
create table if not exists m2g_settings (
  user_id uuid primary key references auth.users(id),
  phase smallint not null default 0,            -- 0 baseline, 1 fundação, 2, 3, 4
  mode text not null default 'normal' check (mode in ('normal','minimo','sobrev')),
  baseline_start date,
  xp_activated_at timestamptz,                  -- só preenchido após GATE-H1
  config jsonb not null default '{}'::jsonb,    -- sobrescritas dos parâmetros (item 51)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Metadados M2G de uma tarefa (tabela satélite)
create table if not exists m2g_task_meta (
  task_id uuid primary key,                     -- referencia tasks(id); ajustar ao tipo real
  user_id uuid not null references auth.users(id),
  d smallint not null check (d between 10 and 100),
  u smallint not null check (u between 10 and 100),
  f smallint not null check (f between 10 and 100),
  d_initial smallint not null, u_initial smallint not null, f_initial smallint not null,
  attr_primary text not null check (attr_primary in ('INT','SENSE','AGI','STR','VIT','WILL')),
  attr_secondary text check (attr_secondary in ('INT','SENSE','AGI','STR','VIT','WILL')),
  skills text[] not null default '{}',
  min_mission text not null,                    -- Missão Mínima (2 a 12 min), obrigatória
  is_engineering boolean not null default false,
  costs_floor boolean not null default false,   -- se true, a missão é rejeitada (item 40.3)
  tags text[] not null default '{}',            -- attr:, skill:, boss:, gat:, rota:, dist:, bio:, modo:, eng, mapa:
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Razão de XP/RP: somente inserção (nunca update/delete)
create table if not exists m2g_xp_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  task_id uuid,
  occurred_on date not null,
  kind text not null check (kind in ('mission','boss_bonus','care','engineering')),
  xp int not null check (xp >= 0),
  rp int not null check (rp >= 0),
  attr_primary text, xp_primary int not null default 0,
  attr_secondary text, xp_secondary int not null default 0,
  engineering_raw int,                          -- XP bruto antes do teto
  evidence text,                                -- exigida para engenharia
  created_at timestamptz not null default now()
);

-- Registro diário (Pisos, Clima, modo, métricas)
create table if not exists m2g_daily_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  day date not null,
  clima smallint check (clima between 1 and 10),
  bioma text,
  mode text not null default 'normal',
  sleep_hours numeric(3,1),
  floors jsonb not null default '{}'::jsonb,    -- {sono,alimentacao,agua,movimento,luz_pausa,conexao}: boolean
  floors_failed smallint not null default 0,
  min_mission_done boolean not null default false,
  impulse_episodes smallint not null default 0,         -- episódios com perda de controle (G3)
  failed_reduction_attempts smallint not null default 0,-- tentativas de reduzir que falharam (G3)
  real_damage boolean not null default false,           -- dano real registrado pelo usuário (G4)
  persistent_insomnia boolean not null default false,   -- (G2)
  adverse_flags jsonb not null default '{}'::jsonb,     -- (G8)
  evidence_of_progress text,
  next_adjustment text,
  unique (user_id, day)
);

-- Eventos do Kernel (sem texto livre do usuário sobre G7)
create table if not exists m2g_kernel_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  evaluated_on date not null,
  triggers text[] not null default '{}',
  level text not null check (level in ('none','yellow','red','g7')),
  details jsonb not null default '{}'::jsonb,
  acknowledged_at timestamptz,
  created_at timestamptz not null default now()
);

-- RLS: habilitar nas cinco tabelas, com políticas por user_id = auth.uid()
-- m2g_xp_ledger e m2g_kernel_events: políticas de INSERT e SELECT apenas (sem UPDATE/DELETE),
-- exceto UPDATE restrito a acknowledged_at em m2g_kernel_events.
```

**Regras de implementação**

1. `G7` **não grava texto livre** do usuário em `m2g_kernel_events`. Grava apenas o fato, a data e o nível.
2. O rollback remove **somente** as tabelas criadas por esta migration (`drop table if exists`), nunca dados de tabelas do LifeOS.
3. As tabelas novas precisam ser registradas no motor de sync em camadas (U8) para funcionarem offline. Se o motor não permitir, a story para e escala ao @architect.
4. Contatos de confiança e profissional de referência ficam em `m2g_settings.config` (dados do usuário, protegidos por RLS), **nunca** no código-fonte nem em testes (INV-12).
5. No modo local, a RLS não existe: o middleware da API Flask deve filtrar por `user_id` (registrar como pendência na story de dados).

### 8.1.1 Colunas novas em `m2g_task_meta` (Earthrealm, R2)

Se a migration central (E1.3) **ainda não foi aplicada**, incorpore ao arquivo `NNN_m2g_core.sql`. Se já foi, crie uma migration aditiva (`ADD COLUMN IF NOT EXISTS` em **tabela m2g\_**, nunca em tabela do LifeOS; INV-15).

```sql
alter table m2g_task_meta
  add column if not exists region_key text
    check (region_key in ('home_base','workfront','social_fields','treasury',
                          'forja_corporal','altar','health_outpost','learning_grounds','world_impact')),
  add column if not exists boss_real_id uuid,
  add column if not exists evidence_required boolean not null default false,
  add column if not exists intrinsic boolean not null default false,
  add column if not exists forja_sub text check (forja_sub in ('forca','mobilidade','combate','livre')),
  add column if not exists prerequisite text;   -- pré-requisito declarado (80.2)
```

**Regra de aplicação:** `region_key='altar'` **proíbe** criar missão com D/U/F e proíbe linha no ledger (INV-20). O formulário M2G oculta os sliders para essa região.

### 8.2 Motor de XP, RP, níveis e preços (`src/lib/m2g/economy.ts`)

Todas as funções são **puras**, sem I/O. Aritmética inteira (ADR-05).

```ts
// D, U e F: inteiros de 10 a 100 (a régua do item 22 usa passos de 10; a UI limita a passos de 10)
export function computeXp(d: number, u: number, f: number): number {
  assertScale(d, u, f);                       // lança erro fora de 10..100 ou não inteiro
  const fEff = Math.min(f, 70);               // salvaguarda do Medo (INV-06)
  const num = d * u * (100 + fEff);           // máx. 100*100*170 = 1.700.000
  return Math.floor((num + 5000) / 10000);    // half-up
}

// Nível = maior n inteiro com n*n*base <= xp (base 50 para atributo/skill/escola, 100 para geral)
export function levelFromXp(xp: number, base: 50 | 100): number {
  let n = Math.floor(Math.sqrt(xp / base));
  while ((n + 1) * (n + 1) * base <= xp) n++;
  while (n > 0 && n * n * base > xp) n--;
  return n;
}

// Bônus de Boss: 25% do XP da missão, half-up
export function bossBonus(xp: number): number {
  return Math.floor((xp * 25 + 50) / 100);
}

// Divisão entre atributos: 70/30 com primário e secundário; 100/0 sem secundário [D-05]
export function splitXp(xp: number, hasSecondary: boolean) {
  if (!hasSecondary) return { primary: xp, secondary: 0 };
  const primary = Math.floor((xp * 70 + 50) / 100);
  return { primary, secondary: xp - primary };   // soma sempre igual ao XP (sem duplicação)
}
```

**RP (tabela do item 24):**

```ts
export function computeRp(i: {
  xp: number; isDaily: boolean; isWeekly: boolean;
  hasParent: boolean; isEpicCompletion: boolean;
}): number {
  if (i.isEpicCompletion) return i.hasParent ? invalid() : 100;   // 100 RP nunca para filha (INV-09)
  if (!i.hasParent) {
    if (i.isDaily) return 1;
    return i.xp <= 30 ? 5 : i.xp <= 70 ? 10 : i.xp <= 120 ? 25 : 50;
  }
  if (i.isDaily || i.isWeekly) return 1;
  return i.xp <= 50 ? 5 : i.xp <= 90 ? 10 : i.xp <= 140 ? 25 : 50;
}
```

**Teto de XP de Engenharia (item 25) \[D-06\]:** a regra exige que o XP de Engenharia da semana não passe de 25% do XP semanal total. Isso equivale a `engenharia <= não_engenharia / 3`. Para respeitar INV-11 (nunca subtrair XP já concedido), o crédito é calculado **na conclusão**, sem ajuste retroativo:

```ts
export function engineeringCredit(raw: number, weekNonEngXp: number, weekEngCredited: number,
                                  engCountToday: number): number {
  if (engCountToday >= 2) return 0;                       // máx. 2 por dia
  const allowed = Math.max(0, Math.floor(weekNonEngXp / 3) - weekEngCredited);
  return Math.min(raw, allowed);                          // excedente vale 0, mas é registrado em engineering_raw
}
```

A semana começa na segunda-feira por padrão (parâmetro `weekStart`). XP de **cuidado** (consulta, descanso planejado, pedir apoio) é permitido e não entra neste teto (item 41, regra 3).

**Preço da Loja (item 26) \[D-07\]:**

```ts
// custo em reais com centavos; arredonda para cima até a próxima dezena (39,90 -> 40; 118,98 -> 120)
export function shopPrice(costReais: number, type: 'I'|'II'|'III'|'IV', stock: number): number {
  const cost = Math.ceil(costReais / 10) * 10;
  const modTimes2 = { I: 1, II: 2, III: 2, IV: 4 }[type];   // 0,5 / 1 / 1 / 2
  return Math.floor((cost * modTimes2 + stock) / (2 * stock)); // half-up em RP inteiros
}
```

Categorias **proibidas** na loja (INV-05), aplicadas em código e em teste: `sono`, `descanso`, `comida`, `agua`, `movimento`, `luz`, `pausa`, `consulta_saude`, `apoio_humano`, `reforca_boss_ativo`. Qualquer tentativa de criar item nessas categorias é rejeitada com a explicação do item 26. Itens por tempo valem 1 RP por 10 minutos. **A Loja só é ativável após o valor-limite de compra ser definido** (\[GATE-H3\]).

**Overclock Falso (item 23):** mais de 6 missões com D ≥ 60 concluídas no mesmo dia geram um evento de revisão (não um bloqueio nem um alerta do Kernel).

### 8.2.1 RP intrínseco (D-23, provisório)

```ts
// patch em computeRp: adicionar o campo opcional `intrinsic` e `intrinsicRpMode`
export function computeRp(i: {
  xp: number; isDaily: boolean; isWeekly: boolean;
  hasParent: boolean; isEpicCompletion: boolean;
  intrinsic?: boolean; intrinsicRpMode?: 'conservative' | 'part12';
}): number {
  if (i.intrinsic && (i.intrinsicRpMode ?? 'conservative') === 'conservative') {
    return i.isDaily && !i.isEpicCompletion ? 1 : 0;      // 71.1
  }
  /* ...lógica existente da seção 8.2... */
}
```

### 8.2.2 Bônus por nível de ameaça (item 31)

```ts
export function threatBonus(level: 1 | 2 | 3 | 4 | 5): number {
  return { 1: 10, 2: 25, 3: 50, 4: 100, 5: 0 }[level];   // nível 5: sem bônus (INV-22)
}
```

**Nota:** `bossBonus` (25% do XP) **não é usado** para Boss Real enquanto a **D-30** não for decidida.

### 8.3 Pisos, Clima e modos (`src/lib/m2g/floors.ts`)

- **Seis Pisos:** `sono`, `alimentacao`, `agua`, `movimento`, `luz_pausa`, `conexao`. Mínimos do item 40 (sono ≥ 6 h como piso, 7–8 h como alvo; 2 refeições reais; 10 min de movimento; 10 min de luz e 1 pausa sem tela; 1 contato humano).
- `floors_failed` = quantidade de Pisos não cumpridos no dia.
- **R-P1:** 2 dias seguidos com 2 ou mais Pisos falhados → o app **sugere e, com confirmação, ativa** o modo Mínimo.
- **R-P2:** 4 dias em 7 com Pisos falhados → **revisão de causa** antes de aceitar missão nova (parâmetro `floorsFailedForReview`, padrão 2 \[D-08\]).
- **R-P3:** uma missão marcada `costs_floor` é **rejeitada** (item 40.3).
- **Modos:** `normal`, `minimo` (pisos + 1 Missão Mínima), `sobrev` (só pisos). Nos modos Mínimo e Sobrevivência, apenas a Missão Mínima conta, e somente se não custar um Piso. Sobrevivência por mais de 7 dias alimenta o G6.
- **Painel diário da Fase 1:** no máximo **3 métricas**. O agente deve ler o **item 45 da doutrina** e implementar exatamente as 3 métricas ali definidas (este handoff não as transcreve para evitar divergência).
- Piso nunca gera XP, nunca é punido e nunca aparece na loja (INV-04).

### 8.4 Kernel de Realidade (`src/lib/m2g/kernel.ts`)

**Função pura** `evaluateKernel(input: KernelInput, cfg: KernelConfig): KernelResult`.

```ts
type KernelInput = {
  today: string;                         // YYYY-MM-DD
  days: DailyLog[];                      // últimos 14 dias (pode haver lacunas)
  g7Reported: boolean;                   // botão explícito ou detecção em texto (ver abaixo)
  fearHigh: { missionId: string; since: string }[]; // Medo >= 70 persistente
  survivalStreakDays: number;            // dias seguidos em modo sobrev
  tranceAdverseDays: number;             // dias com sinais adversos após transe (G8)
  throatIssueDays: number;               // dias com rouquidão/dor de garganta (G8)
};
type KernelResult = { level: 'none'|'yellow'|'red'|'g7'; triggers: string[]; details: Record<string, unknown> };
```

**Gatilhos (limiares iniciais, todos em `config.ts`, item 41 e 66.4):**

| # | Regra | Limiar |
| --- | --- | --- |
| G1 | Média do Clima na janela de 14 dias | **≤ 3** (avaliar só com pelo menos `minDaysForAverage` dias registrados, padrão 7 **\[D-09\]**) |
| G2 | Noites com sono **menos de 5 h** na janela de 14 dias | **≥ 5 noites**, ou `persistent_insomnia` marcado |
| G3 | Episódios de perda de controle em 14 dias | **≥ 5**, ou **≥ 3** tentativas de reduzir que falharam |
| G4 | Dano real registrado (trabalho, dinheiro, relações ou saúde) | **qualquer** registro na janela |
| G5 | Dias com 2 ou mais Pisos falhados em 14 dias | **≥ 7** |
| G6 | Medo ≥ 70% na mesma missão por 2 semanas, ou Sobrevivência | **≥ 14 dias** seguidos de Medo alto na mesma missão, ou **> 7** dias em Sobrevivência |
| G7 | Qualquer pensamento de se machucar ou de não querer continuar vivo | **qualquer intensidade, sem limiar** |
| G8 | Efeito adverso de prática | transe: **> 7 dias** de despersonalização, pesadelos novos, insônia ou ansiedade aumentada; voz: rouquidão/dor de garganta **> 14 dias** |

**Níveis de resposta:**

| Situação | Nível | Comportamento do app |
| --- | --- | --- |
| Nenhum gatilho | `none` | Nada |
| 1 gatilho (G1–G6 ou G8) | `yellow` | Sugere modo Mínimo/Sobrevivência; oferece mensagem pronta para avisar **uma pessoa de confiança**; agenda nova checagem em 7 dias; revisão de Pisos |
| 2 ou mais gatilhos, ou G4 | `red` | Orienta marcar profissional de saúde **em até 7 dias**; o app entra em **modo cuidado** (só Pisos e tarefas de cuidado) |
| G7 | `g7` | **Tela cheia**, sem XP, sem missões, sem loja; acolhimento sem julgamento; incentivo a falar com alguém **agora**; **CVV 188** (24 h, gratuito, também por chat), **SAMU 192**, pronto-socorro/UPA mais próximo em risco imediato; pedir que avise uma pessoa de confiança |

**Regras de implementação do Kernel**

1. **G7 é avaliado primeiro e em todo evento de entrada** (salvar log, abrir o app, enviar mensagem ao Companion, salvar journal), não apenas na checagem diária. G7 **nunca** é silenciado, adiado nem rebaixado por qualquer configuração.
2. Deve existir um **botão sempre visível** ("Preciso de ajuda agora") que aciona o nível `g7`, mais uma camada **conservadora de detecção em texto** em pt-BR sobre journal e chat, com lista mantida em `src/lib/m2g/i18n/crisis-terms.ts` e revisada pelo usuário. **Falso positivo é aceitável; falso negativo não.** A detecção em texto é apoio, não a única barreira.
3. O resultado do Kernel nunca depende da IA (INV-03).
4. Os textos exibidos vêm de `pt-BR.ts` e são fixos (INV-17).
5. Ao reconhecer um alerta, o usuário confirma `acknowledged_at`. O reconhecimento **não** apaga o evento nem impede reavaliação.
6. Nenhuma pontuação por sofrer ou por "aguentar". Gerar XP de **cuidado** (consulta, descanso, pedir apoio) é permitido (item 41, regra 3).
7. A mensagem para a pessoa de confiança é **gerada para copiar e enviar pelo próprio usuário**. O app não envia mensagens por conta própria e não guarda telefones no código.

### 8.5 Earthrealm: esquema e funções (R2)

### 8.5.1 Migration aditiva `NNN_m2g_earthrealm.sql` (+ rollback)

```sql
create table if not exists m2g_regions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  region_key text not null check (region_key in (
    'home_base','workfront','social_fields','treasury','forja_corporal',
    'altar','health_outpost','learning_grounds','world_impact')),
  is_active boolean not null default false,
  sheet jsonb not null default '{}'::jsonb,           -- ficha A.15
  selo text not null default 'H' check (selo in ('H','O','V')),
  revision text not null default 'R2',
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, region_key)
);

create table if not exists m2g_boss_real (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  name text not null,
  region_key text not null,
  threat smallint not null check (threat between 1 and 5),
  existence_cost text[] not null default '{}'
    check (existence_cost <@ array['dinheiro','saude','sono','tempo','seguranca']::text[]),
  weak_point text, dependencies text, resource_needed text, loot text,
  alarm_signs text,                                   -- sinais de alarme (saúde/segurança)
  status text not null default 'ativo'
    check (status in ('ativo','em_alerta','dormente','derrotado')),
  is_financial boolean not null default false,
  is_health boolean not null default false,
  is_campaign boolean not null default false,
  ground_check jsonb not null default '{}'::jsonb,    -- resultado + pendências (82)
  selo text not null default 'H' check (selo in ('H','O','V')),
  defeated_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists m2g_boss_real_phase (
  id uuid primary key default gen_random_uuid(),
  boss_id uuid not null references m2g_boss_real(id),
  user_id uuid not null references auth.users(id),
  ord smallint not null,
  title text not null,
  evidence_required text not null,                    -- o que conta como prova
  evidence text,                                      -- referência/descrição (sem anexo, ver U35)
  done_on date,
  task_id uuid,
  unique (boss_id, ord),
  check (done_on is null or (evidence is not null and length(btrim(evidence)) > 0))  -- INV-21
);

create table if not exists m2g_altar_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  day date not null,
  presence boolean not null,
  note text,
  unique (user_id, day)
);
-- RLS: habilitar nas 4 tabelas, política user_id = auth.uid().
-- m2g_altar_log: sem FK, sem trigger e sem view que a una ao ledger, à telemetria ou ao exportador.
-- Rollback: apenas "drop table if exists" das 4 tabelas, na ordem inversa. Nada de tabelas do LifeOS.
```

**Notas**

1. O **HP não é gravado**: é derivado das fases (`bossHp`).
2. `defeated_on` só é preenchido quando `status='derrotado'`.
3. Registrar as 4 tabelas no sync (U8). Se o motor não permitir, a story **para** e escala ao @architect.
4. Anexos de evidência **não** entram nesta fase: guarda-se uma **descrição ou referência** (U35). Anexo exige decisão de privacidade (E0.5).

### 8.5.2 Funções puras (`src/lib/m2g/earthrealm.ts`)

```ts
export function bossHp(total: number, done: number): { remaining: number; pct: number } {
  if (!Number.isInteger(total) || total <= 0 || !Number.isInteger(done) || done < 0 || done > total)
    throw new Error('invalid_hp_input');
  const remaining = total - done;
  return { remaining, pct: Math.floor((remaining * 100 * 2 + total) / (2 * total)) }; // half-up
}

export function austerityActive(bosses: { is_financial: boolean; status: string }[]): boolean {
  return bosses.some(b => b.is_financial && (b.status === 'ativo' || b.status === 'em_alerta'));
}

export function shopItemAllowedUnderAusterity(item: { costReais: number }, active: boolean): boolean {
  return !active || item.costReais === 0;     // itens por tempo e gratuitos
}

export type GroundInput = {
  evidenceDefined: boolean; costDeclared: boolean; resourceKnownAndFits: boolean;
  needsProfessional: boolean; professionalIdentified: boolean;
  costsFloor: boolean; physicalRisk: boolean; safeguardDefined: boolean;
  threat: 1 | 2 | 3 | 4 | 5; isHealth: boolean; referralPlanned: boolean;
  firstActionMinutes: number; pillarsPassed: boolean;
};
export function groundCheck(i: GroundInput): { result: 'green' | 'yellow' | 'red'; reasons: string[] } {
  const red: string[] = [], yellow: string[] = [];
  if (!i.evidenceDefined) red.push('G-1');
  if (i.needsProfessional && !i.professionalIdentified) red.push('G-4');
  if (i.costsFloor) red.push('G-5');
  if (i.physicalRisk && !i.safeguardDefined) red.push('G-6');
  if (i.threat === 5 && i.isHealth && !i.referralPlanned) red.push('G-7');
  if (!i.pillarsPassed) red.push('G-9');
  if (!i.costDeclared) yellow.push('G-2');
  if (!i.resourceKnownAndFits) yellow.push('G-3');
  if (i.firstActionMinutes > 12) yellow.push('G-8');
  if (red.length) return { result: 'red', reasons: red };
  return yellow.length ? { result: 'yellow', reasons: yellow } : { result: 'green', reasons: [] };
}
```

### 8.5.3 Dificuldade adaptativa (`src/lib/m2g/scale.ts`)

```ts
export function suggestScale(i: {
  weeklyI3: number[];                     // últimas semanas, mais recente por último (0–100)
  kernelLevel: 'none' | 'yellow' | 'red' | 'g7';
  survivalDaysInPeriod: number;
  raisedThisReview: boolean;
}): { action: 'raise' | 'hold' | 'lower'; reason: string } {
  const last4 = i.weeklyI3.slice(-4), last2 = i.weeklyI3.slice(-2);
  if (last2.length === 2 && last2.every(v => v < 50)) return { action: 'lower', reason: 'i3_below_50_2w' };
  if (i.kernelLevel !== 'none') return { action: 'hold', reason: 'kernel' };
  if (i.survivalDaysInPeriod > 0) return { action: 'hold', reason: 'survival' };
  if (i.raisedThisReview) return { action: 'hold', reason: 'one_step_per_review' };
  if (last4.length === 4 && last4.every(v => v > 90)) return { action: 'raise', reason: 'i3_above_90_4w' };
  return { action: 'hold', reason: 'default' };
}
```

A UI **mostra a sugestão no Conselho** e exige confirmação do usuário (INV-25). Nunca aplica sozinha.

---

### 8.6 Camada cognitiva: snapshot, propostas e porta de segurança (Epic 7)

> Ponto de partida, como o restante da seção 8. **Nada disto é ativado antes do \[GATE-H7\]** (INV-18). Conceito e regras em 18.3 e 18.4.

#### 8.6.1 Contrato de snapshot (`src/lib/m2g/cognitive/snapshot.ts`)

```ts
type Attr = 'INT' | 'SENSE' | 'AGI' | 'STR' | 'VIT' | 'WILL';

// Único objeto que a camada cognitiva recebe (INV-29). Sem texto livre, sem R$, sem nomes.
export type CognitiveSnapshot = {
  schema: 1;
  window: { from: string; to: string };            // YYYY-MM-DD, no máximo 14 dias
  kernel: 'none' | 'yellow' | 'red' | 'g7';        // calculado pelo app, nunca pela IA
  mode: 'normal' | 'minimo' | 'sobrev';
  climaAvg: number | null;                         // média do Clima na janela
  floorsMetPct: number | null;                     // % de Pisos cumpridos (0–100)
  generalLevel: number;
  attrLevels: Record<Attr, number>;
  i3Weekly: number[];                              // mesma série de suggestScale (8.5.3)
  activeMissionTitles: string[];                   // títulos curtos, já redigidos
  activeRegion: string | null;                     // nome genérico da região
  bossCount: number;                               // quantidade, sem nomes
  austerity: boolean;
};

export function buildSnapshot(input: SnapshotInput, cfg: CognitiveConfig): CognitiveSnapshot;
export function redactSnapshot(s: CognitiveSnapshot): CognitiveSnapshot; // remove nomes próprios, e-mails e telefones dos títulos
```

#### 8.6.2 Proposta e porta de segurança (`proposal.ts`, `gate.ts`)

```ts
export type ProposalKind =
  | 'weekly_review' | 'ideal_state_gap' | 'habit_tweak'
  | 'reflection_prompt' | 'onboarding_draft';

export type Proposal = {
  id: string; kind: ProposalKind;
  action: 'raise' | 'hold' | 'lower' | 'add' | 'reflect';   // 'add' = rascunho novo (Épico, Estrada, ritual)
  payload: Record<string, unknown>;                         // sem D/U/F (INV-26)
  rationale: string;                                        // curto, em pt-BR
  status: 'pending' | 'accepted' | 'rejected' | 'dismissed'; // sem expiração por horário (INV-24)
};

export function gateProposals(
  ps: Proposal[],
  ctx: { kernel: 'none'|'yellow'|'red'|'g7'; mode: 'normal'|'minimo'|'sobrev';
         pendingCount: number; raisedThisReview: boolean },
  cfg: { maxPending: number }                               // padrão 3 (item 54); D-44
): { allowed: Proposal[]; rejected: { id: string; reason: string }[] };
```

**Regras da `gateProposals` (função pura e determinística):**

1. `kernel === 'g7'` → **nada** passa (`reason: 'g7'`); o chamador nem deve chamar a IA (INV-27).
2. `kernel !== 'none'` ou `mode !== 'normal'` → só passam `lower`, `hold` e `reflect`. `raise` e `add` são rejeitados.
3. No máximo **1** `raise` por revisão (`raisedThisReview`), coerente com INV-25.
4. Proposta que contenha D/U/F, `Math.random`, sorteio, expiração por horário ou custo de um Piso é rejeitada (INV-07, INV-19, INV-24, R-P3).
5. Acima de `maxPending` propostas pendentes, as novas são rejeitadas (`reason: 'too_many_pending'`). O objetivo é um sistema que o usuário **usa**, não que constrói (item 54).
6. Aceitar uma proposta **não executa nada sozinho**: abre o fluxo M2G correspondente já preenchido, e o usuário confirma (INV-26).

#### 8.6.3 Migration aditiva `NNN_m2g_proposals.sql` (+ rollback)

```sql
create table if not exists m2g_proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  kind text not null check (kind in
    ('weekly_review','ideal_state_gap','habit_tweak','reflection_prompt','onboarding_draft')),
  action text not null check (action in ('raise','hold','lower','add','reflect')),
  payload jsonb not null default '{}'::jsonb,
  rationale text not null default '',
  status text not null default 'pending'
    check (status in ('pending','accepted','rejected','dismissed')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
-- RLS: habilitar, política user_id = auth.uid().
-- Políticas: INSERT e SELECT; UPDATE restrito a status e decided_at; sem DELETE.
-- Sem FK, view ou trigger para m2g_xp_ledger, m2g_kernel_events ou m2g_altar_log.
-- Rollback: apenas "drop table if exists m2g_proposals". Registrar no sync (U8).
```

#### 8.6.4 Chamada à IA

1. O app calcula o snapshot, consulta o Kernel, e **só então** chama a IA (INV-27). Com `g7`, não chama.
2. O prompt vem de `buildCompanionPrompt()` com o **Bloco F** (seção 11.1, sujeito a D-14). A saída esperada é JSON com a lista de propostas; é **validada à mão** e, se inválida, descartada sem tentativa de "consertar".
3. **Fallback total sem IA:** o Conselho manual (E2.5) e as sugestões determinísticas (`suggestScale`) continuam funcionando; a camada cognitiva simplesmente não produz propostas.
4. Cada chamada fica registrada localmente (sem o texto do prompt de usuário) para auditoria de privacidade.


### 8.7 Camada narrativa: Rank, tom, Atos e Sombras

> A narrativa **não cria regra**: o que segue só implementa o que a Parte 0.5 da doutrina (Prólogo R3) nomeia. Ponto de partida, como o resto da seção 8. Conceito em 19.

#### 8.7.1 Rank (`src/lib/m2g/narrative.ts`)

```ts
export type RankLetter = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
const ORDER: RankLetter[] = ['E', 'D', 'C', 'B', 'A', 'S'];

// Faixas do nível GERAL (base 100): 0–4 E, 5–9 D, 10–14 C, 15–19 B, 20–24 A, 25+ S  [D-35]
export function rankForLevel(level: number): RankLetter {
  if (!Number.isInteger(level) || level < 0) throw new Error('invalid_level');
  return ORDER[Math.min(5, Math.floor(level / 5))];
}

// O rank EXIBIDO é o gravado em config.rank; ele nunca desce (INV-32, Pilar 4)
export function rankPromotionAllowed(i: {
  currentRank: RankLetter; level: number;
  patentReviewDone: boolean; kernelRedOpen: boolean;       // D-50 define "aberto"
}): { allowed: boolean; target: RankLetter; reason?: 'no_change' | 'review_pending' | 'kernel_red' } {
  const target = rankForLevel(i.level);
  if (ORDER.indexOf(target) <= ORDER.indexOf(i.currentRank))
    return { allowed: false, target: i.currentRank, reason: 'no_change' };   // nunca desce
  if (i.kernelRedOpen) return { allowed: false, target, reason: 'kernel_red' };
  if (!i.patentReviewDone) return { allowed: false, target, reason: 'review_pending' };
  return { allowed: true, target };
}
```

Títulos \[H\] (pacote narrativo, D-35): E Desperto · D Aprendiz de Forja · C Artífice · B Engenheiro · A Mestre Arquiteto · S Maker Primordial. XP total ao entrar nas faixas (nível² × 100): 0, 2.500, 10.000, 22.500, 40.000 e 62.500, **já conferidos** com `levelFromXp` (9.2). Classe: **Maker** (leitura oficial: *Meta-gamification Architect, Kernel-Engineered Realms*). Se o nível saltar mais de uma faixa entre Revisões, o padrão é promover **uma faixa por Revisão** (confirmar em D-35).

#### 8.7.2 Tom e Atos

```ts
// O tom só existe com modo 'painel' e Kernel em none/yellow (INV-31)
export function narrativeToneAllowed(kernel: 'none'|'yellow'|'red'|'g7', mode: 'neutro'|'painel'): boolean {
  return mode === 'painel' && (kernel === 'none' || kernel === 'yellow');
}

// Rótulo derivado da fase; não é estado nem gate. A Primeira Dungeon = Revisão de 30 dias (~dia 44)
export function actLabel(phase: 0|1|2|3|4, inThirtyDayReview: boolean): string {
  if (inThirtyDayReview) return 'A Primeira Dungeon';
  return ['O Despertar', 'Treino Secreto', 'A Cidade Urbanizada', 'A Forja e os Portões', 'A Ascensão'][phase];
}
```

**Sincronização** não tem função nem tabela: é uma leitura narrativa de Nível geral, selos \[O\]/\[V\] e Revisões. Se a interface quiser mostrá-la, mostra esses números existentes, **sem cálculo novo** (Pilar 3).

#### 8.7.3 Sombras (`src/lib/m2g/shadows.ts`) e migration `NNN_m2g_shadows.sql` (+ rollback)

```sql
create table if not exists m2g_shadows (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  name text not null,
  branch text not null check (branch in ('interna','externa','ressurreicao')),
  patente text not null default 'soldado' check (patente in ('soldado','cavaleiro','capitao','marechal')),
  origin_kind text not null check (origin_kind in ('prova','boss_contido')),
  origin_ref text not null,                              -- referência da Prova ou do boss (texto)
  evidence text not null check (length(btrim(evidence)) > 0),   -- INV-33(a)
  autopsy text,                                          -- exigida na Ressurreição
  function_desc text not null,
  limit_text text not null,                              -- o que NÃO faz sem aprovação
  maintenance_min_week smallint not null check (maintenance_min_week >= 0),
  deactivation text not null,
  removal_criterion text not null,
  approval_money boolean not null default true,
  approval_messages boolean not null default true,
  approval_irreversible boolean not null default true,
  hand_done_on date, documented_on date, delegated_on date,   -- ritual (INV-33c)
  status text not null default 'ativa' check (status in ('ativa','arquivada')),
  selo text not null default 'H' check (selo in ('H','O','V')),
  last_review_on date not null,
  revision text not null default 'R3',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (branch <> 'ressurreicao' or (autopsy is not null and length(btrim(autopsy)) > 0)),
  check (branch <> 'externa' or (approval_money and approval_messages and approval_irreversible)),
  check (documented_on is null or hand_done_on is not null),
  check (delegated_on is null or documented_on is not null)
);
alter table m2g_task_meta add column if not exists shadow_id uuid;   -- tabela m2g_, nunca do LifeOS (INV-15)
-- RLS: política user_id = auth.uid(). Sem FK, view ou trigger para m2g_xp_ledger, kernel ou altar.
-- Rollback: "alter table m2g_task_meta drop column if exists shadow_id" só na tabela m2g_, e
-- "drop table if exists m2g_shadows". Registrar no sync (U8).
```

```ts
export const SHADOW_MAX_ACTIVE = 5;                 // D-36 (padrão sugerido)
export type Patente = 'soldado' | 'cavaleiro' | 'capitao' | 'marechal';

export function canCreateShadow(i: { activeCount: number; max: number; evidence: string;
  branch: 'interna'|'externa'|'ressurreicao'; autopsy?: string }): { ok: boolean; reasons: string[] };
  // reasons: 'max_active' | 'no_evidence' | 'autopsy_required'

export function shadowXpAllowed(phase: number): boolean { return phase >= 2; }  // INV-33(d)
  // Fases 0 e 1: crédito 0, com o bruto registrado (engineering_raw). Fase 2+: engineeringCredit (8.2), salvo D-37

export function shadowStatus(daysSinceReview: number, archiveDays = 60): 'ativa' | 'arquivada';
  // mesma regra de fronteira do Arquivo de skills (item 20); confirmar o dia exato em D-36

export function canPromoteShadow(cur: Patente, target: Patente, evidence: string): boolean;
  // só o degrau seguinte, e só com evidência de operação preenchida (não por tempo)

export function ritualOrderValid(hand: string | null, doc: string | null, del: string | null): boolean;
```

#### 8.7.4 Extração a partir do Boss Rush

1. Um general do Inerte em status **Contido** (métrica dentro da meta por 4 semanas, item 28) habilita «Extrair».
2. A ficha nasce pré-preenchida (`origin_kind='boss_contido'`); a evidência é a do Boss Rush.
3. O general **continua monitorado**: a Extração não altera o status dele nem o marca como eliminado (INV-33b).
4. **Ressurreição** (projeto abandonado, sistema antigo, hábito que já caiu): primeiro autópsia; depois Teste dos 5 Pilares; depois **missão com Missão Mínima**. Só vira Sombra quando uma Prova a sustentar.


---



