# Story E1.11 — Teste dos 5 Pilares no Pipeline de Validação

**Story ID:** E1.11  
**Epic:** EPIC-1  
**Status:** Done  
**Executor:** @qa  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-10, INV-11, INV-19, INV-24, INV-30  
**Dependências:** E1.1 a E1.8, Aprovação do [GATE-H0]  
**Quality Gate Verdict:** PASS  

---

## 1. Story Context
- **Como:** @qa
- **Quero:** integrar o Teste dos 5 Pilares ao ciclo de revisão e QA de todas as stories e PRs
- **Para que:** nenhuma regra com recompensas aleatórias, perdas artificiais de streak ou rankings sociais seja introduzida

## 2. Acceptance Criteria (Handoff Seção 6, 10 - E1.11 & Doutrina Item 73)
- [x] AC1: Implementar script/linter em `scripts/verify-5-pillars.cjs` que verifica a ausência de `Math.random` em `src/lib/m2g/` e `src/components/m2g/` (INV-19). (Handoff 10 - E1.11)
- [x] AC2: Verificar que nenhum campo de contagem regressiva punitiva ou expiração horária existe nas rotas M2G (INV-24). (Handoff 10 - E1.11)
- [x] AC3: Bloquear qualquer referência a rankings de amigos, ladders ou scores competitivos (INV-10). (Handoff 10 - E1.11)
- [x] AC4: Toda story concluída deve anexar a seção de auditoria dos 5 Pilares no registro de QA e suíte de testes contínua (`src/lib/m2g/__tests__/pillars-verification.test.ts`). (Handoff 10 - E1.11)

## 3. Tasks / Subtasks
- [x] Criar checklist automatizado e script de validação de código (`scripts/verify-5-pillars.cjs`)
- [x] Integrar verificação automatizada na suíte Vitest (`src/lib/m2g/__tests__/pillars-verification.test.ts`)
- [x] Documentar política de bloqueio para o @qa e auditoria contínua de integridade
