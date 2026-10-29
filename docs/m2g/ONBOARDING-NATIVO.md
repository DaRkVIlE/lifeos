# Auditoria do Onboarding Nativo e Camada Cognitiva (M2G-I 6.1)

**Documento:** `docs/m2g/ONBOARDING-NATIVO.md`  
**Story Vinculada:** E0.9 (Tarefas 1, 2, 3 e 5)  
**Responsáveis:** @analyst com @architect  
**Data:** 28/10/2026  
**Alvo:** `lifeos-app/lifeos` (`c:\Users\Usuario\Documents\My KAIROS\lifeos-hybrid\app`)  
**Status do Gate:** [GATE-H0] — Auditoria Concluída (Sem alteração de código)

---

## 1. Localização e Comparação dos Arquivos (Tarefa 1 & U36-U38)

Os arquivos de onboarding nativo descritos na Seção 18.2 do Handoff foram localizados e auditados no fork local:

| Arquivo no Fork Local | Linhas | Papel no Pipeline Nativo |
| :--- | :--- | :--- |
| `src/pages/LifeOnboarding.tsx` | 385 | Interface de chat interativo da Fase 1 (Life Foundation) |
| `src/pages/HealthOnboarding.tsx` | 340 | Interface de chat da Fase 2 (Health & Body) |
| `src/pages/FinanceOnboarding.tsx` | 350 | Interface de chat da Fase 3 (Finance & Business) |
| `src/lib/onboarding-phases.ts` | 420 | Configuração das 3 fases, limiares de cobertura e prompts de extração |
| `src/lib/ai-onboarding-chat.ts` | 260 | Orquestrador de streaming e extração JSON de respostas |
| `src/lib/materialize.ts` | 510 | Pipeline determinístico v5 de geração de metas, hábitos e tarefas |
| `src/components/review/GuidedReview.tsx` | 410 | Revisão periódica e reflexão guiada (resposta U45) |

---

## 2. Extração Conceitual do Pipeline (Tarefa 2 & U39-U44)

*(Resumo conceitual em palavras próprias, em conformidade com o Artigo XII-D e D-42; zero cópia de prompts ou perguntas literais)*

### 2.1 Fases e Limiares de Cobertura
O LifeOS divide a coleta inicial em 3 fases temáticas:
1. **Fase Life:** Propósito, valores, objetivos de topo, hábitos pretendidos e rotina horária.
2. **Fase Health:** Métricas físicas, rotina de sono, hidratação, exercícios e alimentação.
3. **Fase Finance:** Fontes de renda, despesas recorrentes, metas de poupança e negócios.

Cada fase monitora um checklist de chaves (`coverageFields`). Quando todos os campos são identificados pela IA como preenchidos (`check(data) === true`), a barra atinge 100% e libera a materialização.

### 2.2 Função de Merge e Persistência
- As respostas são salvas no formato JSON dentro do campo `user_profiles.preferences` e em cache local no `localStorage`.
- A função `mergeData(current, updates)` preserva dados preexistentes e anexa novos itens a listas sem sobrescrever o histórico anterior.

### 2.3 Mecanismo de Materialização (`materialize.ts`)
- O pipeline v5 apaga materializações prévias utilizando o campo marcador `source in ('onboarding_foundation', 'onboarding_health', 'onboarding_finance')`.
- Ele gera registros diretamente nas tabelas `goals`, `habits` e `tasks`.
- **Violação do INV-26 no fluxo nativo:** As tarefas geradas pela IA entram imediatamente com status ativo, horários semanais pré-agendados e sem os parâmetros do M2G (D, U, F, Missão Mínima).

---

## 3. Avaliação das Colisões C1 a C7 (Tarefa 3 & Seção 18.4)

| Colisão | Descrição no Handoff | Confirmação no Fork Local | Decisão Proposta pelo @architect |
| :--- | :--- | :--- | :--- |
| **C1** | Tarefas criadas como ativas sem confirmação | **CONFIRMADA.** `materialize.ts:180` insere tarefas prontas diretamente no banco | **Reformular (INV-26):** Materialização gera rascunhos (`is_proposal: true`); usuário deve confirmar cada item |
| **C2** | IA define horários e prazos arbitrários | **CONFIRMADA.** `materialize.ts:240` calcula `due_date` para as 12 semanas seguintes | **Reformular:** Horários viram apenas sugestões; data real é definida pelo Arquiteto |
| **C3** | Falta de Missão Mínima (2 a 12 min) | **CONFIRMADA.** O schema nativo não possui campo `min_mission` | **Adicionar:** Injetar campo obrigatório `min_mission` via tabela `m2g_task_meta` |
| **C4** | Ausência de D/U/F e Atributo Primário | **CONFIRMADA.** A IA nativa classifica apenas por categoria textual | **Adicionar:** O usuário preenche D, U e F na tela de ativação da missão |
| **C5** | Texto sensível enviado diretamente ao LLM | **CONFIRMADA.** `ai-onboarding-chat.ts` envia histórico completo | **Isolar (INV-29):** Interceptar texto; respostas de valores/propósito ficam estritamente locais |
| **C6** | Sem interceptação de crise (G7) | **CONFIRMADA.** O chat de onboarding não verifica padrões de depressão/crise | **Injetar (INV-28):** O motor G7 deve analisar toda mensagem antes da chamada LLM |
| **C7** | Destrutividade em nova materialização | **CONFIRMADA.** `cleanPreviousMaterialization` deleta dados antigos | **Proteger:** Nunca deletar missões ou ledger com dados de XP/RP acumulados |

---

## 4. Revisão Semanal Nativa e Decisão de Interface (Tarefa 5 & U45, D-41, ADR-17)

- **U45 (Revisão Semanal Existente):** O LifeOS possui o componente `src/components/review/GuidedReview.tsx` e a rota `src/pages/Review.tsx`. Esse fluxo faz balanço semanal de tarefas concluídas, hábitos e reflexão em texto.
- **Decisão Proposta (@architect):** Adotar o **Formulário Próprio M2G (ADR-17)** para a Entrevista de Fundação e Conselho Semanal. O diálogo nativo (`SetupDialogue`) envia transcrições cruas para a nuvem; o formulário próprio garante que valores pessoais, metas e reflexões fiquem 100% locais no dispositivo (INV-12, INV-29).
