# Story E1.2 — Motor Matemático de XP, RP, Níveis e Preços

**Story ID:** E1.2  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @dev  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-05, INV-06, INV-07, INV-08, INV-09  
**Dependências:** E1.1, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @dev
- **Quero:** implementar o motor determinístico de economia de XP e RP em TypeScript puro
- **Para que:** o cálculo de pontuação obedeça rigorosamente às fórmulas da doutrina (D × U × F, split 70/30 e monotonicidade)

## 2. Acceptance Criteria (Handoff Seção 10 - E1.2 & Seção 8.2)
- [ ] AC1: Implementar `src/lib/m2g/economy.ts` com funções puras: `missionXp(d, u, f)`, `missionRp(d, u, f)`, `splitXp(xp, hasSecondary)`, `levelFromXp(xp, base)`. (Handoff 8.2, 10 - E1.2)
- [ ] AC2: Aritmética inteira half-up: `Math.floor(x + 0.5)` para arredondamento (D-02; garante perk P5 = 53 XP). (Handoff 8.2)
- [ ] AC3: Cobertura de 100% de testes unitários para todos os vetores matemáticos formais (Handoff 9.1 a 9.5). (Handoff 10 - E1.2)
- [ ] AC4: Prova de propriedade: `splitXp` sempre preserva a soma exata (`primary + secondary === xp`) e `missionXp` é estritamente monotônico em D, U e F. (Handoff 10 - E1.2)
- [ ] AC5: Zero dependências externas de React, Supabase ou relógio do sistema dentro de `economy.ts`. (Handoff 10 - E1.2)

## 3. Tasks / Subtasks
- [ ] Implementar `economy.ts`
- [ ] Implementar suíte de testes unitários `src/lib/m2g/__tests__/economy.test.ts`
- [ ] Validar tabela de progressão de níveis base 100
