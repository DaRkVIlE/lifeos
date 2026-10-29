# Story E1.5 — Registro Diário, Pisos, Modos e Painel (Item 45)

**Story ID:** E1.5  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @dev  
**Quality Gate:** @po  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-04, INV-11  
**Dependências:** E1.3, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @dev
- **Quero:** implementar o painel diário de controle com o registro de Clima, Pisos e modos de operação
- **Para que:** o Arquiteto visualize seu estado diário em até 2 minutos sem qualquer punição de streak

## 2. Acceptance Criteria (Handoff Seção 10 - E1.5 & Seção 8.3)
- [ ] AC1: Interface para os rituais matinal (Item 36) e noturno (Item 37) com tempo de resposta < 2 minutos. (Handoff 10 - E1.5)
- [ ] AC2: Registro de Clima (1 a 10), Bioma e verificação dos seis Pisos da Fase 0. (Handoff 10 - E1.5)
- [ ] AC3: Implementação estrita das regras R-P1 a R-P3: nenhum Piso gera XP nem aparece na loja (INV-04). (Handoff 8.3, 10 - E1.5)
- [ ] AC4: Alternância de modos de operação (`normal`, `minimo`, `sobrev`) com diálogo de confirmação. (Handoff 10 - E1.5)
- [ ] AC5: Painel com as 3 métricas do Item 45 (Clima, Cumprimento de Pisos, Missão do Dia). (Handoff 10 - E1.5)
- [ ] AC6: Journal curto com modelo do Item 49 e funcionamento offline completo. (Handoff 10 - E1.5)
- [ ] AC7: Falha em cumprir Pisos nunca exibe linguagem punitiva ou quebra de streak artificial (INV-11). (Handoff 10 - E1.5)

## 3. Tasks / Subtasks
- [ ] Criar página e componentes `M2GDashboard.tsx`, `DailyCheckinModal.tsx`
- [ ] Implementar store de estado diário sincronizada com `m2g_settings`
- [ ] Validar UX em modo mobile e desktop
