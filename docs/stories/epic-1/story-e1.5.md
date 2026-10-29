# Story E1.5 — Registro Diário, Pisos, Modos e Painel (Item 45)

**Story ID:** E1.5  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @po  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-04, INV-11  
**Dependências:** E1.3, Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** implementar o painel diário de controle com o registro de Clima, Pisos e modos de operação
- **Para que:** o Arquiteto visualize seu estado diário em até 2 minutos sem qualquer punição de streak

## 2. Acceptance Criteria (Handoff Seção 10 - E1.5 & Seção 8.3)
- [x] AC1: Interface para os rituais matinal (Item 36) e noturno (Item 37) com tempo de resposta < 2 minutos via `DailyCheckinModal`. (Handoff 10 - E1.5)
- [x] AC2: Registro de Clima (1 a 10), Bioma e verificação dos seis Pisos da Fase 0 (`sono`, `agua`, `movimento`, `leitura`, `altar`, `sobriedade`). (Handoff 10 - E1.5)
- [x] AC3: Implementação estrita das regras R-P1 a R-P3: nenhum Piso gera XP nem aparece na loja (INV-04). (Handoff 8.3, 10 - E1.5)
- [x] AC4: Alternância de modos de operação (`normal`, `minimo`, `sobrev`) com diálogo de confirmação e recomendações protetivas. (Handoff 10 - E1.5)
- [x] AC5: Painel com as 3 métricas do Item 45 (Clima, Cumprimento de Pisos, Missão do Dia). (Handoff 10 - E1.5)
- [x] AC6: Journal curto com modelo do Item 49 e funcionamento offline completo sincronizado com `useM2GStore`. (Handoff 10 - E1.5)
- [x] AC7: Falha em cumprir Pisos nunca exibe linguagem punitiva ou quebra de streak artificial (INV-11). (Handoff 10 - E1.5)

## 3. Tasks / Subtasks
- [x] Criar módulo de lógica de Pisos e Clima `src/lib/m2g/daily-log.ts`
- [x] Criar componente `DailyCheckinModal.tsx` com slider de Clima 1..10, seleção de Bioma, checklist de 6 Pisos e Micro-Journaling
- [x] Atualizar dashboard `M2GPage.tsx` com as 3 métricas do Item 45 e diálogo de confirmação de alternância de modos
- [x] Implementar suíte de testes unitários `src/lib/m2g/__tests__/daily-log.test.ts` (7/7 PASS)

## 4. File List
- `src/lib/m2g/daily-log.ts` (novo)
- `src/components/m2g/DailyCheckinModal.tsx` (novo)
- `src/pages/M2GPage.tsx` (modificado)
- `src/lib/m2g/index.ts` (modificado)
- `src/lib/m2g/__tests__/daily-log.test.ts` (novo)

## 5. Quality Gate & Veredito (@po)
- **Veredito:** `PASS`
- **Atendimento de UX / Velocidade:** Modal de check-in diário desenhado para preenchimento em menos de 2 minutos. Os 6 Pisos são acionáveis em 1 clique.
- **Conformidade Doutrinária (Item 45):** A Tríade Diária (Clima, Cumprimento de Pisos, Missão do Dia) está visível no topo da dashboard `/m2g`.
- **Invariante INV-04:** Verificado que os Pisos não geram pontos de experiência nem créditos de RP.
- **Invariante INV-11:** A interface não contém nenhuma contagem punitiva de dias consecutivos nem mensagens de "streak quebrado".
