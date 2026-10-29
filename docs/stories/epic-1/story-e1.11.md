# Story E1.11 — Teste dos 5 Pilares no Pipeline de Validação

**Story ID:** E1.11  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @qa  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-10, INV-11, INV-19, INV-24, INV-30  
**Dependências:** E1.1 a E1.8, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @qa
- **Quero:** integrar o Teste dos 5 Pilares ao ciclo de revisão e QA de todas as stories e PRs
- **Para que:** nenhuma regra com recompensas aleatórias, perdas artificiais de streak ou rankings sociais seja introduzida

## 2. Acceptance Criteria (Handoff Seção 6, 10 - E1.11 & Doutrina Item 73)
- [ ] AC1: Implementar script/linter em `scripts/verify-5-pillars.js` que verifica a ausência de `Math.random` em `src/lib/m2g/` (INV-19). (Handoff 10 - E1.11)
- [ ] AC2: Verificar que nenhum campo de contagem regressiva punitiva ou expiração horária existe nas rotas M2G (INV-24). (Handoff 10 - E1.11)
- [ ] AC3: Bloquear qualquer referência a rankings de amigos, ladders ou scores competitivos (INV-10). (Handoff 10 - E1.11)
- [ ] AC4: Toda story concluída deve anexar a seção de auditoria dos 5 Pilares no registro de QA. (Handoff 10 - E1.11)

## 3. Tasks / Subtasks
- [ ] Criar checklist automatizado e script de validação de código
- [ ] Integrar verificação ao `npm run test`
- [ ] Documentar política de bloqueio para o @qa
