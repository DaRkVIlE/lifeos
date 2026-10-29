# Story E1.4 — Formulário de Missão M2G (D/U/F e Missão Mínima)

**Story ID:** E1.4  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @dev  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-05, INV-06, INV-07, INV-08, INV-09, INV-18  
**Dependências:** E1.2, E1.3, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @dev
- **Quero:** criar o formulário e interface de parametrização de missões M2G
- **Para que:** o usuário defina Dificuldade, Urgência, Medo, Atributo Primário e Missão Mínima obrigatória

## 2. Acceptance Criteria (Handoff Seção 10 - E1.4)
- [ ] AC1: Sliders de 10 a 100 em passos de 10 com os rótulos exatos da régua do Item 22 da doutrina. (Handoff 10 - E1.4)
- [ ] AC2: Atributo primário obrigatório (INT, SENSE, AGI, STR, VIT, WILL) e secundário opcional. (Handoff 10 - E1.4)
- [ ] AC3: Campo obrigatório para Missão Mínima inegociável (2 a 12 minutos). (Handoff 10 - E1.4)
- [ ] AC4: Trava de integridade: se Medo = 70, exigir escolher "Dividir" ou "Apoiar" antes de salvar. (Handoff 10 - E1.4)
- [ ] AC5: Trava de Piso: se `costs_floor === true`, rejeitar a missão (Item 40.3). (Handoff 10 - E1.4, INV-05)
- [ ] AC6: Recalibração pós-execução permitida apenas para baixo, preservando os valores iniciais `*_initial`. (Handoff 10 - E1.4, INV-07)
- [ ] AC7: **Regra de Fase 0 (INV-18):** Enquanto `xp_activated_at` for nulo no banco, a conclusão registra a missão e exibe apenas pré-visualização de XP/RP sem creditar saldo. (Handoff 10 - E1.4)

## 3. Tasks / Subtasks
- [ ] Criar componente `MissionForm.tsx` com sliders e validações
- [ ] Implementar fluxo de divisão de tarefa com Medo alto
- [ ] Integrar persistência com `m2g_task_meta`
