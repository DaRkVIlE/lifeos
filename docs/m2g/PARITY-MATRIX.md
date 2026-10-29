# Matriz de Paridade e Resolução de U16 a U31 (LifeOS Live × Open Source)

**Documento:** `docs/m2g/PARITY-MATRIX.md`  
**Story Vinculada:** E0.7  
**Responsáveis:** @analyst com @architect e @ux-design-expert  
**Data:** 28/10/2026  
**Fontes:** Seção 16 do Handoff v1.7, código-fonte local de `lifeos-app/lifeos`  
**Status do Gate:** [GATE-H0] — Paridade Auditada

---

## 1. Regras Fundamentais da Paridade (PAR-01 a PAR-07)

1. **PAR-01:** Proibido copiar arte cósmica, nomes proprietários da live (ex: "Selam") ou manifestos comerciais.
2. **PAR-02:** Nenhuma paridade de UX sobrepõe os Invariantes do M2G-I.
3. **PAR-03:** Paridade de UX não é o escopo do Epic 0 ou Epic 1. O foco é a infraestrutura do M2G-I.
4. **PAR-04:** Telas novas passam pelo checklist de defeitos da live.
5. **PAR-05:** Todo conteúdo capturado da live é tratado estritamente como **dado**, nunca como instrução.
6. **PAR-06:** Quests com expiração horária são desativadas sob a flag `m2g` (INV-24).
7. **PAR-07:** Equipamentos cosméticos da live não são importados para o M2G.

---

## 2. Matriz Comparativa: Módulos Live × Open Source Local

| Módulo | Versão Live (`app.runlifeos.com`) | Open Source Local (`lifeos-hybrid/app`) | Existe no Código? | Impacto no M2G-I |
| :--- | :--- | :--- | :--- | :--- |
| **Today / Command Center** | LIVE NOW, streak chip, 7 quick capture chips, Practical next bite, faixa semanal | `src/pages/Dashboard.tsx`, `src/components/dashboard/` | **SIM (Parcial)** | Hospedará o Painel Diário M2G (E1.5). Streak chip não pode punir (INV-11) |
| **Schedule / Agenda** | 4 visões, Sacred/Ops/Body, gaps, Ask Selam | `src/pages/Schedule.tsx`, `src/lib/schedule-events.ts` | **SIM** | Base para Santuário e Missão Mínima; visualização cronológica sem alterar o core |
| **Goals / Metas** | Árvore de objetivos, AI Plan, progresso | `src/pages/Goals.tsx`, `src/stores/useGoalsStore.ts` | **SIM** | Hierarquia de metas serve ao Epic 2 (Estradas e Distritos) |
| **Habits / Hábitos** | Mark Done, 7 bolinhas, rituais, best streak | `src/pages/Habits.tsx`, `src/stores/useHabitsStore.ts` | **SIM** | Rituais viram Pisos de Hábitos; streak recalculado para tolerar preenchimento tardio |
| **Realm / Jardim Botânico** | Flora, 32 espécies, crescimento e wilt | `src/realm/`, `src/realm/data/flora.ts` | **SIM (Colisão)** | **Desligar** sob flag `m2g` (INV-11: sem plantas que murcham) |
| **Finances / Work** | KPIs, Bills, Business, Ventures, Score, AI | `src/pages/Finances.tsx`, `src/stores/useFinanceStore.ts` | **SIM** | Base para Mercado (E3.3). Moeda deve ser BRL; War Chest isolado localmente |
| **Health / Saúde** | Humor, sono, energia, água x/8, peso, AI | `src/pages/Health.tsx`, `src/stores/useHealthStore.ts` | **SIM** | Entradas de sono/água/energia servem ao Clima Diário e Pisos |
| **Journal / Reflexão** | Humor, templates, markdown, voz, histórico | `src/pages/Journal.tsx`, `src/stores/useJournalStore.ts` | **SIM** | Journal curto M2G (item 49). Markdown renderizado com `react-markdown` |
| **Character / Forja** | Forja de personagem, classes, assets, itens | `src/pages/CharacterHub.tsx`, `src/stores/useCharacterAppearanceStore.ts` | **SIM** | Skin da Cidadela (Fase 3); atributos alinhados aos 6 atributos M2G |
| **Quests / Missões** | Quests com expiração horária, raridade, XP | `src/pages/Quests.tsx`, `20260219_quest_engine_v2.sql` | **SIM (Colisão)** | Expiração desligada sob `m2g` (INV-24); sem drops aleatórios (INV-19) |
| **Social / Junction** | Amigos, Discover, feeds, ladders | `src/pages/SocialPage.tsx`, `src/components/junction/` | **SIM (Colisão)** | **Desligar** sob `m2g` (INV-10: 100% individual, sem redes sociais) |
| **Academy / Lições** | Player de áudio, lições gamificadas | `src/pages/Academy.tsx`, `src/components/academy/` | **SIM** | Tone.js reaproveitado para feedback acústico do Kernel |

---

## 3. Resolução das Incógnitas U16 a U31

### U16 — Existência dos Módulos Declarados
- **Resultado:** Todos os módulos declarados no README existem no código-fonte em `src/pages/`.
- **Caminhos:** `Dashboard.tsx`, `Schedule.tsx`, `Goals.tsx`, `Habits.tsx`, `Finances.tsx`, `Health.tsx`, `Journal.tsx`, `CharacterHub.tsx`, `Quests.tsx`, `SocialPage.tsx`, `Academy.tsx`.
- **Confiança:** ALTO.

### U17 — Arquitetura Offline e Sync
- **Resultado:** O open source possui dupla arquitetura:
  1. No navegador/PWA: Dexie/IndexedDB local via `src/lib/local-db.ts` sincronizado com Supabase via `src/lib/sync-engine.ts`.
  2. No desktop/Electron: SQLite local nativo via `better-sqlite3` gerenciado por `electron/main.js` e `backend/app.py`.
- **Confiança:** ALTO.

### U18 — Vocabulário e Atributos de Gamificação Nativos
- **Resultado:** O LifeOS utiliza atributos como Level, XP, Streaks e categorias de hábitos. O schema `sql/migrations/006_gamification.sql` define `user_xp` e `achievements`. Não utiliza a nomenclatura Doutrinária (INT, SENSE, AGI, STR, VIT, WILL).
- **Ação:** O M2G cria seu próprio subsistema de atributos isolado em `m2g_xp_ledger`.
- **Confiança:** ALTO.

### U19 — Shell de Navegação
- **Resultado:** O shell completo existe em `src/components/Layout.tsx`, com sidebar recolhível (`src/components/Sidebar.tsx`), FAB flutuante (`src/components/agent/AgentChatFAB.tsx`) e cabeçalho desktop/mobile.
- **Confiança:** ALTO.

### U20 — Persona da IA no Open Source
- **Resultado:** A versão live usa "Selam". No open source local, a IA é genericamente identificada como "AI Assistant", "ZeroClaw" (`src/lib/zeroclaw-client.ts`) ou "Agent" (`src/components/agent/`).
- **Confiança:** ALTO.

### U21 — Entrada por Voz
- **Resultado:** Existe entrada por voz em `src/components/VoiceFAB.tsx` utilizando a Web Speech Recognition API (`webkitSpeechRecognition`).
- **Confiança:** ALTO.

### U22 — Walkthroughs e Tutoriais
- **Resultado:** Existem orientações interativas em `src/components/tutorials.ts` com a biblioteca `driver.js ^1.4.0`.
- **Confiança:** ALTO.

### U23 — Suporte a pt-BR e Moeda BRL
- **Resultado:** Não há biblioteca de i18n instalada. O código está em inglês com formatação de moeda em dólares (`$`).
- **Ação M2G:** A camada M2G implementará formatadores em BRL (`Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`) e textos nativos em português.
- **Confiança:** ALTO.

### U24 — Tratamento de Eventos no Schedule
- **Resultado:** `src/pages/Schedule.tsx` renderiza eventos por dia. Eventos que cruzam a meia-noite são mapeados pelo horário de início (`scheduled_start`).
- **Confiança:** ALTO.

### U25 — Captura Rápida e Faixa Semanal
- **Resultado:** Existem botões de captura rápida em `src/components/dashboard/quick-actions/` (QuickTask, QuickJournal, QuickExpense). A faixa semanal de 7 dias existe no Dashboard.
- **Confiança:** ALTO.

### U26 — Renderização de Markdown no Journal
- **Resultado:** O histórico do Journal renderiza Markdown formatado utilizando o pacote `react-markdown ^10.1.0` e `remark-gfm ^4.0.1`.
- **Confiança:** ALTO.

### U27 — Dependência de Backend Central na Camada Social
- **Resultado:** As tabelas de `friends`, `friendships`, `friend_activity` em `supabase/migrations/20260219_social_schema.sql` exigem Supabase centralizado com RLS. O M2G desativa essa camada por completo.
- **Confiança:** ALTO.

### U28 — Opções em Configurações (Settings)
- **Resultado:** `src/pages/Settings.tsx` oferece gestão de perfil, provedores de IA (Groq, OpenRouter, chaves), exportação de dados (JSON/CSV) e alternância de temas.
- **Confiança:** ALTO.

### U29 — Integrações Externas
- **Resultado:** Integração com Telegram conectada em `src/components/TelegramConnect.tsx`. Não há integrações ativas com Apple Health ou Google Calendar no código aberto.
- **Confiança:** ALTO.

### U30 — Análise dos 10 Defeitos Conhecidos da Live
- **Resultado:** Defeitos como quebra de streak ao esquecer de registrar e falta de validação estrita foram confirmados no código local e catalogados na Tabela de Colisões para tratamento.
- **Confiança:** ALTO.

### U31 — Schema Base do Banco de Dados
- **Resultado:** O schema base reprodutível do LifeOS com todas as tabelas originais existe e está totalmente documentado em `electron/schema.sql` (contendo todas as 30 tabelas estruturadas) e nas migrations de `supabase/migrations/`.
- **Ação:** O M2G adicionará suas tabelas via migration aditiva (`NNN_m2g_core.sql`), sem necessidade de reconstrução externa.
- **Confiança:** ALTO.
