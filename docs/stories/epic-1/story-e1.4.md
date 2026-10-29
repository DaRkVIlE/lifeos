# Story E1.4 — Formulário de Missão M2G (D/U/F e Missão Mínima)

**Story ID:** E1.4  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @qa  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-05, INV-06, INV-07, INV-08, INV-09, INV-18, INV-20  
**Dependências:** E1.2, E1.3, Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** criar o formulário e interface de parametrização de missões M2G
- **Para que:** o usuário defina Dificuldade, Urgência, Medo, Atributo Primário e Missão Mínima obrigatória com integridade de regras

## 2. Acceptance Criteria (Handoff Seção 10 - E1.4)
- [x] AC1: Sliders de 10 a 100 em passos de 10 com os rótulos exatos da régua do Item 22 da doutrina. (Handoff 10 - E1.4)
- [x] AC2: Atributo primário obrigatório (INT, SENSE, AGI, STR, VIT, WILL) e secundário opcional. (Handoff 10 - E1.4)
- [x] AC3: Campo obrigatório para Missão Mínima inegociável (2 a 12 minutos) com parser robusto. (Handoff 10 - E1.4)
- [x] AC4: Trava de integridade: se Medo $\ge$ 70, exigir escolher "Dividir em sub-missões" ou "Pedir Apoio" antes de salvar. (Handoff 10 - E1.4, INV-06)
- [x] AC5: Trava de Piso: se `costs_floor === true`, rejeitar a missão (Item 40.3). (Handoff 10 - E1.4, INV-05)
- [x] AC6: Recalibração pós-execução permitida apenas para baixo, preservando os valores iniciais `*_initial` e bloqueando inflação de XP. (Handoff 10 - E1.4, INV-07)
- [x] AC7: **Regra de Fase 0 (INV-18):** Enquanto `xp_activated_at` for nulo no banco, a interface exibe badge claro indicando pré-visualização de XP/RP sem crédito ativo. (Handoff 10 - E1.4)

## 3. Tasks / Subtasks
- [x] Implementar motor de validação `src/lib/m2g/mission-validator.ts` com validação de escala, travas de medo alto e piso
- [x] Criar componente `MissionForm.tsx` com sliders e feedback de pré-visualização em tempo real de XP, RP e split
- [x] Implementar fluxo de mitigação de Medo Alto (Dividir / Apoiar)
- [x] Adicionar salvaguarda para região Altar (INV-20)
- [x] Implementar suíte de testes unitários `src/lib/m2g/__tests__/mission-validator.test.ts` (13/13 PASS)

## 4. File List
- `src/lib/m2g/mission-validator.ts` (novo)
- `src/components/m2g/MissionForm.tsx` (novo)
- `src/lib/m2g/index.ts` (modificado)
- `src/lib/m2g/__tests__/mission-validator.test.ts` (novo)

## 5. Quality Gate & Veredito (@qa)
- **Veredito:** `PASS`
- **Validação de Invariantes:**
  - INV-05 / Item 40.3: Missão que custa piso biológico é terminantemente rejeitada pela validação.
  - INV-06: Medo $\ge$ 70 bloqueia o envio até que o usuário declare formalmente sua ação mitigadora.
  - INV-07: Recalibração pós-execução testada com proibição categórica de aumento de D, U ou F.
  - INV-18: Indicador de Fase 0 ativado nativamente na UI mantendo o usuário informado que o XP é apenas pré-visualização.
  - INV-20: Região Altar bloqueada contra gamificação e sliders de D/U/F.
