# Story E0.3 — Baseline Técnico do LifeOS

**Story ID:** E0.3  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @dev
- **Quero:** executar os testes e validações estáticas de lint, typecheck, build e vitest no repositório
- **Para que:** o estado inicial e falhas pré-existentes fiquem catalogados sem culpar futuras stories

## 2. Acceptance Criteria
- [x] AC1: Executar ou verificar status de `npm ci`, `npm run build`, `npm run lint`, `npx tsc --noEmit`, `npx vitest run`. (Handoff 7.3)
- [x] AC2: Registrar detalhadamente erros pré-existentes, avisos e status das suítes de teste em `docs/m2g/BASELINE-TECNICO.md`. (Handoff 7.3)
- [x] AC3: Verificar e documentar a política de branches do `DEVELOPMENT.md` (garantir branch `develop`). (Handoff 7.3)

## 3. Tasks / Subtasks
- [x] Analisar package.json e scripts disponíveis
- [x] Rodar typecheck (`npx tsc --noEmit`) e catalogar erros
- [x] Rodar linter e catalogar violações existentes
- [x] Rodar testes unitários via Vitest e catalogar resultados
- [x] Gerar `docs/m2g/BASELINE-TECNICO.md`

## 4. File List
- Leitura: `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`
- Saída: `docs/m2g/BASELINE-TECNICO.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Baseline técnico executado e documentado; build de produção verde; falhas pré-existentes de lint, typecheck e 2 testes unitários catalogadas.

