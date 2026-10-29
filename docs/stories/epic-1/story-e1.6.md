# Story E1.6 — Kernel de Realidade e Interceptação G7

**Story ID:** E1.6  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @dev  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-01, INV-02, INV-03, INV-17  
**Dependências:** E1.3, E1.5, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @dev com @qa dedicado
- **Quero:** implementar o Kernel de Realidade como máquina de estados puramente algorítmica e determinística
- **Para que:** o sistema proteja o usuário em estados de fadiga, estresse ou ideação de crise (G7), sobrepondo qualquer regra de gamificação

## 2. Acceptance Criteria (Handoff Seção 10 - E1.6 & Seção 8.4)
- [ ] AC1: Implementar `src/lib/m2g/kernel.ts` avaliando as 8 regras (G1 a G8) de forma determinística (sem IA). (Handoff 8.4, 10 - E1.6, INV-03)
- [ ] AC2: Transições de estado reativas para `yellow`, `red` (modo cuidado) e `g7` (tela cheia de acolhimento). (Handoff 10 - E1.6)
- [ ] AC3: Botão permanente de ajuda imediata na interface global. (Handoff 10 - E1.6)
- [ ] AC4: Interceptor de texto conservador para diário e chat antes de qualquer chamada LLM. (Handoff 10 - E1.6)
- [ ] AC5: Persistência em `m2g_kernel_events` sem registrar texto livre em casos de crise (INV-12). (Handoff 10 - E1.6)
- [ ] AC6: **Teste de Hash SHA-256 (INV-17):** Os textos de crise e encaminhamento em `pt-BR.ts` têm hash monitorado por teste unitário. Qualquer alteração não autorizada quebra o teste imediatamente. (Handoff 10 - E1.6, INV-17)
- [ ] AC7: O Kernel funciona 100% offline e com a IA indisponível. (Handoff 10 - E1.6, INV-03)

## 3. Tasks / Subtasks
- [ ] Implementar `kernel.ts` e testes unitários formais (Handoff 9.6)
- [ ] Criar tela de bloqueio e acolhimento G7
- [ ] Implementar teste de hash de integridade dos textos de crise
