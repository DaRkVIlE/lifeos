# Descoberta Técnica e Auditoria do Repositório LifeOS (M2G-I 6.1)

**Documento:** `docs/m2g/DISCOVERY.md`  
**Stories Vinculadas:** E0.2 e E0.4  
**Responsáveis:** @analyst com @architect, @data-engineer, @ux-design-expert  
**Data:** 28/10/2026  
**Alvo:** Fork local de `lifeos-app/lifeos` (`c:\Users\Usuario\Documents\My KAIROS\lifeos-hybrid\app`)  
**Status dos Gates:** [GATE-H0] — Descoberta Concluída (Nenhum código de produto alterado)

---

## 1. Resumo Executivo da Auditoria

O repositório auditado é um fork local de `lifeos-app/lifeos` (versão package `1.19.20`). Trata-se de uma aplicação híbrida de alta maturidade (mais de 126.000 linhas de código TypeScript, 514 componentes, suporte a Web, Electron e Tauri), construída sobre **React 19**, **TypeScript 5.9**, **Vite 7** e **Zustand 5**.

A arquitetura de dados original baseia-se em **Supabase (PostgreSQL + Auth + RLS)** com um motor bidirecional de sincronização local (`src/lib/sync-engine.ts`) suportado por Dexie/IndexedDB (`src/lib/local-db.ts`). Adicionalmente, existe um backend em Python/Flask (`backend/app.py`) projetado para operação local-first sobre SQLite (`LOCAL_MODE.md`).

A auditoria identificou diversas mecânicas pré-existentes que entram em colisão direta com os **Invariantes do M2G-I 6.1** (notadamente: quebra de streak em hábitos, degradação botânica/flora wilt, módulos sociais e ladder de amigos, e cálculo próprio de XP). Todas essas colisões foram catalogadas na Seção 3 com decisões de mitigação propostas.

---

## 2. Respostas às Incógnitas de Engenharia (U1 a U15, U32 a U35, U48 a U55)

Cada resposta detalha o caminho do arquivo, trecho de código inspecionado e o **Nível de Confiança** (Alto: código lido diretamente; Médio: inferido de estrutura; Baixo: suposição).

### U1 — Stack Frontend e Estilização
- **Pergunta:** Qual a versão de React e Vite? Usa Tailwind ou CSS puro?
- **Evidência:** `package.json:34-35, 93-94, 107`
  - React: `^19.2.0`, React DOM: `^19.2.0`
  - Vite: `^7.3.1`, `@vitejs/plugin-react: ^5.1.1`
  - CSS: Tailwind CSS v4 (`@tailwindcss/vite: ^4.2.0`, `tailwindcss: ^4.2.0`) com arquivos `.css` modulares específicos por página/componente.
- **Nível de Confiança:** ALTO.

### U2 — Gerenciamento de Estado Global
- **Pergunta:** Como é gerenciado o estado global?
- **Evidência:** `package.json:40`, pasta `src/stores/` (15 stores ativos)
  - Usa **Zustand v5.0.11**.
  - Stores centrais: `useUserStore.ts`, `useGoalsStore.ts`, `useHabitsStore.ts`, `useScheduleStore.ts`, `useFinanceStore.ts`, `useHealthStore.ts`, `useInventoryStore.ts`, `useAgentStore.ts`.
- **Nível de Confiança:** ALTO.

### U3 — Motor de IA e Chamadas LLM
- **Pergunta:** Como funcionam as chamadas a LLMs e o Intent Engine?
- **Evidência:** `src/lib/llm-proxy.ts:16-56`, `src/lib/intent-engine.ts`, `backend/app.py:16-45`
  - Todas as chamadas passam por um proxy no servidor (`/api/llm-proxy.php` no PHP/produção ou `backend/app.py` no backend Flask).
  - Provedor padrão: OpenRouter em produção; Groq (`llama-3.3-70b-versatile`) ou Ollama (`http://localhost:11435`) em modo local.
  - O Intent Engine processa comandos em linguagem natural e classifica intenções em JSON.
- **Nível de Confiança:** ALTO.

### U4 — Estrutura de Banco de Dados e Migrations
- **Pergunta:** Onde ficam as migrations e qual o padrão de versionamento?
- **Evidência:** Pastas `sql/migrations/` e `supabase/migrations/`
  - As migrations ativas com RLS e schema completo residem em `supabase/migrations/` (prefixos por timestamp ou numéricos: `001-rls-policies.sql`, `20260219_social_schema.sql`, `20260317_realm_flora.sql`).
  - Em `sql/migrations/`, há migrations sequenciais numeradas (`002_health_domain.sql` a `009_goals_revolution.sql`) e pasta `sql/rollbacks/`.
  - IDs de tabelas principais são do tipo `TEXT PRIMARY KEY` (UUID string gerado via `crypto.randomUUID()` ou `gen_random_uuid()`).
- **Nível de Confiança:** ALTO.

### U5 — Schema da Tabela Nativa de Tarefas (`tasks`)
- **Pergunta:** Qual o schema exato da tabela `tasks`?
- **Evidência:** `electron/schema.sql:60-98` e `src/types/database.ts:45-80`
  - Campos principais: `id` (TEXT/UUID), `user_id` (TEXT), `goal_id` (TEXT), `title` (TEXT), `description` (TEXT), `status` (TEXT: todo/in_progress/done), `priority` (TEXT: low/medium/high/urgent), `due_date` (TEXT), `scheduled_date` (TEXT), `estimated_minutes` (INTEGER), `actual_minutes` (INTEGER), `tags` (JSON/TEXT), `created_at`, `updated_at`, `is_deleted`.
  - A tabela M2G satélite (`m2g_task_meta`) conectará via `task_id TEXT PRIMARY KEY REFERENCES tasks(id)`.
- **Nível de Confiança:** ALTO.

### U6 — Mecânicas Existentes de XP, Level e Gamificação
- **Pergunta:** Onde estão implementadas as mecânicas nativas de XP e level?
- **Evidência:** `src/lib/progression.ts`, `src/lib/sync-engine.ts:51, 64`, `src/components/gamification/ComboIndicator.tsx`
  - Tabelas: `user_xp`, `xp_events`, `achievements`.
  - O cálculo nativo vincula XP à conclusão de tarefas e metas (`recalcProgression`), com progressão linear/percentual de metas.
  - **Conflito:** Não obedece à fórmula do M2G-I (D × U × F). O M2G exige ledger próprio (`m2g_xp_ledger`).
- **Nível de Confiança:** ALTO.

### U7 — Mecânicas de Jardim, Flora e Degradação (Wilt)
- **Pergunta:** Existem plantas que murcham ou penalidades por inatividade?
- **Evidência:** `src/realm/data/flora.ts:1-60`, `src/pages/Habits.tsx:151`, `supabase/migrations/20260317_realm_flora.sql`
  - Existe o sistema "The Realm / Botanical Ecosystem" com 32 espécies e estágios (`Seed`, `Sprout`, `Young`, `Mature`, `Thriving`, `Ancient`). A velocidade de hábitos altera o estágio e inatividade causa definhamento da flora.
  - **Colisão:** Viola diretamente o **INV-11** e **INV-24**. Deve ser desativado na camada M2G.
- **Nível de Confiança:** ALTO.

### U8 — Sistema de Guildas, Leaderboards e Redes Sociais
- **Pergunta:** Existem tabelas e componentes de social, amigos e rankings?
- **Evidência:** `supabase/migrations/20260219_social_schema.sql`, `20260219_social_v2_friends_ladder.sql`, `src/components/junction/AlphaOmega.tsx`
  - Existem tabelas para amizades, feeds sociais e ladders (`friends_ladder`).
  - O módulo Junction implementa matching e conexão interpessoal.
  - **Colisão:** Viola **INV-10** (sistema 100% individual, sem ranking social). Deve ser completamente omitido do M2G.
- **Nível de Confiança:** ALTO.

### U9 — Modo Offline, Service Worker e PWA
- **Pergunta:** O app suporta PWA e IndexedDB?
- **Evidência:** `src/lib/sw-register.ts`, `src/lib/offline.ts`, `src/lib/local-db.ts`
  - Utiliza Service Worker registrado via `src/lib/sw-register.ts`.
  - Utiliza IndexedDB local via wrapper nativo em `local-db.ts` para cache offline de tabelas.
- **Nível de Confiança:** ALTO.

### U10 — Exportação de Dados do Usuário
- **Pergunta:** Quais formatos de exportação são suportados?
- **Evidência:** `src/pages/Settings.tsx:153-195`, `package.json:28` (`papaparse: ^5.5.3`)
  - Suporta exportação completa em **JSON** e em **CSV** (tabela por tabela via PapaParse).
  - Tabelas contempladas: `tasks`, `goals`, `schedule_events`, `habits`, `journal_entries`, `notes`, `income`, `expenses`, `bills`, `clients`, `inbox_items`.
- **Nível de Confiança:** ALTO.

### U11 — Telemetria e Analytics
- **Pergunta:** Há telemetria externa, rastreadores ou monitoramento invasivo?
- **Evidência:** Varredura em `src/`, `index.html` e `package.json`
  - **Resultado:** Zero Sentry, zero PostHog, zero Google Analytics/gtag.
  - Apenas captura local de erros em `src/lib/error-reporter.ts` gravada localmente.
- **Nível de Confiança:** ALTO.

### U12 — Notificações
- **Pergunta:** Como o app notifica o usuário?
- **Evidência:** `src/hooks/useNotifications.ts`, `src/components/NotificationPanel.tsx`
  - Notificações in-app através de drawer/painel, toasts e suporte a Web Notification API quando autorizado.
- **Nível de Confiança:** ALTO.

### U13 — Mecanismo de Sincronização (Sync Engine)
- **Pergunta:** Quais tabelas são sincronizadas e como funciona o motor?
- **Evidência:** `src/lib/sync-engine.ts:47-78`
  - Sincronização ordenada em 3 camadas (Tier 0, Tier 1, Tier 2) para garantir integridade referencial.
  - Sincroniza dados locais (IndexedDB) com Supabase via `updated_at` (last-write-wins).
- **Nível de Confiança:** ALTO.

### U14 — Testes Unitários e Qualidade
- **Pergunta:** Qual a cobertura de testes atual e configuração do Vitest?
- **Evidência:** `package.json:22, 108`, `vitest.config.ts`, `src/lib/__tests__/intent-engine.test.ts`, `src/stores/__tests__/`
  - O repositório possui exatamente 4 suítes de teste unitário ativas.
  - Vitest está devidamente configurado com jsdom e `@testing-library/react`.
- **Nível de Confiança:** ALTO.

### U15 — CI/CD e Automação de Repositório
- **Pergunta:** Existem pipelines de CI/CD automatizadas no GitHub?
- **Evidência:** Inspecionado `.github/`
  - A pasta `.github/` contém apenas screenshots para documentação. Não há `.github/workflows/` ativo no repositório.
- **Nível de Confiança:** ALTO.

---

### Incógnitas do Earthrealm, Anexos e Armazenamento (U32 a U35)

- **U32 (Supabase Storage):** O Supabase Storage não possui buckets instanciados no frontend aberto. O código atual não realiza upload de binários. (Confiança: ALTO)
- **U33 (Anexos em tarefas):** Não existe campo de anexo de arquivo ou upload de imagem na interface atual de tarefas. (Confiança: ALTO)
- **U34 (Armazenamento de evidências do Earthrealm):** Para cumprir o **INV-21** (evidência obrigatória sem armazenar dados sensíveis na nuvem), as evidências (fotos de balança, recibos) devem ser armazenadas localmente no IndexedDB / File System local, enviando apenas a confirmação booleana `has_evidence: true` e hash SHA-256 ao ledger. (Confiança: ALTO)
- **U35 (Limite de tamanho de upload):** Inexistente na base atual por ausência de pipeline de upload. Deve ser fixado em 10MB para evidências locais. (Confiança: ALTO)

---

### Incógnitas da Camada Narrativa (U48 a U51)

- **U48 (Sistema de Áudio):** O pacote `tone ^15.1.22` (Tone.js) está instalado (`package.json:37`) e é utilizado em `src/components/academy/MusicPlayer.tsx` para síntese sonora e feedback auditivo. Pode ser reutilizado para os alertas acústicos do Kernel (Alerta Vermelho/Amarelo). (Confiança: ALTO)
- **U49 (Localização / i18n):** O LifeOS não possui biblioteca de i18n configurada; as strings são em inglês hardcoded. O M2G-I será implementado em português (BR) conforme a Doutrina. (Confiança: ALTO)
- **U50 (Temas e Dark Mode):** Implementado nativamente com classes CSS variáveis em `src/index.css` e dark theme no Tailwind. (Confiança: ALTO)
- **U51 (Persistência do Modo Narrativo):** As preferências de tom (`painel` vs `neutro`, INV-31) serão persistidas no `m2g_settings.config` e no `localStorage`. (Confiança: ALTO)

---

### Incógnitas de Operação e Agenda (U52 a U55)

- **U52 (Agenda e Calendário no Painel):** O LifeOS possui tela de cronograma dedicada em `src/pages/Schedule.tsx` e componentes em `src/components/dashboard/`. É possível exibir missões na ordem do relógio sem modificar o núcleo de dados. (Confiança: ALTO)
- **U53 (Pop-ups e Janelas de Horário):** Notificações in-app e toasts já existem em `src/components/NotificationPanel.tsx` e `src/components/Toast.tsx`. Pop-ups matinais e noturnos (D-55: 07h-11h e 22h-00h) podem ser disparados localmente ao abrir a aplicação. (Confiança: ALTO)
- **U54 (Estrutura de Questlines / Hábitos):** As tabelas `goals` e `habits` suportam hierarquia e categorização. A estrutura das 3 linhas (Rotina Kairos, Questlines de Campo, Core Questlines) pode ser implementada como visualização filtrada sobre os tipos de tarefas/metas. (Confiança: ALTO)
- **U55 (Isolamento de Dados Financeiros e War Chest):** No open source atual, valores de despesas e receitas vão para as tabelas `expenses`, `income` e são sincronizados. Para o M2G (INV-12, INV-20), o War Chest e dados de dívidas devem ser gravados em storage estritamente local (`localStorage` ou SQLite local), **nunca** indo para o payload de IA nem para sync público. (Confiança: ALTO)

---

## 3. Tabela de Colisões: Doutrina × LifeOS (Story E0.4)

| # | Recurso / Mecânica no LifeOS | Arquivo de Origem | Invariante Afetado | Decisão Arquitetural | Ação Técnica | Esforço |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **C-01** | Quebra de Streak em Hábitos ao perder dia | `src/stores/useHabitsStore.ts:54` | **INV-11, INV-24** | **Reformular** | Alterar cálculo de streak para não zerar por omissão de registro tardio; permitir preenchimento retroativo sem penalidade | Baixo (1d) |
| **C-02** | Degradação de Plantas (Flora Wilt) | `src/realm/data/flora.ts`, `src/pages/Habits.tsx` | **INV-11, INV-24** | **Desligar no M2G** | Ocultar aba Realm/Flora ou desativar animação de murcha quando `featureFlags.m2g` estiver ativo | Baixo (0.5d) |
| **C-03** | Sistema de Guildas e Social Ladder | `supabase/migrations/20260219_social_schema.sql` | **INV-10** | **Desligar** | Bloquear rotas de ranking, leaderboard e amigos. O M2G é 100% individual | Baixo (0.5d) |
| **C-04** | Módulo Junction (Social Matching) | `src/components/junction/` | **INV-10, INV-12** | **Desligar** | Ocultar atalhos e navegação para o módulo Junction na sidebar | Mínimo (2h) |
| **C-05** | Cálculo Nativo de XP e Levels | `src/lib/progression.ts`, `user_xp` | **INV-01, INV-02** | **Coexistir / Isolar** | Criar ledger isolado `m2g_xp_ledger`. O XP do M2G segue a fórmula estrita `D × U × F` e não se mistura ao XP nativo | Médio (2d) |
| **C-06** | Atributos e Atividades Sem Pisos | `src/pages/Goals.tsx` | **INV-04, INV-05** | **Reformular** | Injetar trava de validação: missões do M2G exigem Missão Mínima e verificação de Pisos antes de pontuar | Médio (2d) |
| **C-07** | Chamada de IA Direta sem Trava de Crise | `src/lib/intent-engine.ts`, `src/lib/llm-proxy.ts` | **INV-17, INV-28, INV-31** | **Reformular** | Injetar interceptor G7 antes de qualquer envio de texto livre; desligar tom gamificado sob Alerta Vermelho | Médio (2d) |

---

## 4. Conclusão da Descoberta

A arquitetura do LifeOS é compatível com o M2G-I 6.1 (R3), desde que as mecânicas conflitantes sejam isoladas atrás da flag `m2g`. O banco de dados suporta perfeitamente a abordagem satélite (`m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger`).
