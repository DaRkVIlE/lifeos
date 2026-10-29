# Story E1.2 — Motor Matemático de XP, RP, Níveis e Preços

**Story ID:** E1.2  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @architect  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-05, INV-06, INV-07, INV-08, INV-09, INV-11  
**Dependências:** E1.1, Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** implementar o motor determinístico de economia de XP e RP em TypeScript puro
- **Para que:** o cálculo de pontuação obedeça rigorosamente às fórmulas da doutrina (D × U × F, split 70/30 e monotonicidade)

## 2. Acceptance Criteria (Handoff Seção 10 - E1.2 & Seção 8.2)
- [x] AC1: Implementar `src/lib/m2g/economy.ts` com funções puras: `computeXp(d, u, f)`, `computeRp(input)`, `splitXp(xp, hasSecondary)`, `levelFromXp(xp, base)`, `bossBonus(xp)`, `engineeringCredit(...)`, `shopPrice(...)`. (Handoff 8.2, 10 - E1.2)
- [x] AC2: Aritmética inteira half-up: `Math.floor((num + 5000) / 10000)` para XP e `Math.floor((xp * 70 + 50) / 100)` para split (D-02; garante perk P5 = 53 XP). (Handoff 8.2)
- [x] AC3: Cobertura de 100% de testes unitários para todos os vetores matemáticos formais (Handoff 9.1 a 9.5). (Handoff 10 - E1.2)
- [x] AC4: Prova de propriedade: `splitXp` sempre preserva a soma exata (`primary + secondary === xp`) e `computeXp` é estritamente monotônico em D, U e F. (Handoff 10 - E1.2)
- [x] AC5: Zero dependências externas de React, Supabase ou relógio do sistema dentro de `economy.ts`. (Handoff 10 - E1.2)

## 3. Tasks / Subtasks
- [x] Implementar `economy.ts` com validação de escala (`assertScale`), salvaguarda de medo F <= 70 (INV-06), split 70/30 (INV-07), teto de engenharia (INV-11) e validação de categorias proibidas na loja (INV-05)
- [x] Exportar funções puras em `src/lib/m2g/index.ts`
- [x] Implementar suíte de testes unitários `src/lib/m2g/__tests__/economy.test.ts` cobrindo 100% dos vetores das seções 9.1, 9.2, 9.3, 9.4 e 9.5 (54/54 testes PASS)
- [x] Validar tabela de progressão de níveis base 100 e base 50

## 4. File List
- `src/lib/m2g/economy.ts` (novo)
- `src/lib/m2g/index.ts` (modificado)
- `src/lib/m2g/__tests__/economy.test.ts` (novo)

## 5. Quality Gate & Veredito (@architect)
- **Veredito:** `PASS`
- **Fidelidade à Doutrina:** Todas as 18 linhas da tabela de vetores 9.1 conferidas com tolerância zero. O caso de perk P5 gerou exatamente 53 XP (confirmando o arredondamento half-up de 52,5).
- **Invariantes Provadas:**
  - INV-05: 10 categorias biológicas e de saúde proibidas na Loja testadas com rejeição obrigatória.
  - INV-06: Salvaguarda do Medo limita $F$ efetivo a 70, comprovada pelo vetor $100 \times 100 \times 100 \to 170\text{ XP}$.
  - INV-07: Conservação de XP comprovada exaustivamente para $0 \le \text{XP} \le 200$.
  - INV-09: Missão-filha marcada como conclusão de épico bloqueada em código e teste.
  - INV-11: Teto de engenharia aplicado estritamente na concessão sem ajuste retroativo.
- **Pureza Funcional:** Nenhuma chamada a I/O, timers, DB ou React. Módulo 100% determinístico e portável.
