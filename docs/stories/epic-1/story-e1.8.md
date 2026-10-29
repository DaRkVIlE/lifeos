# Story E1.8 — Suíte de Testes Automatizados M2G (Vitest)

**Story ID:** E1.8  
**Epic:** EPIC-1  
**Status:** Done  
**Executor:** @qa  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-01, INV-02, INV-03  
**Dependências:** E1.2 a E1.7, Aprovação do [GATE-H0]  
**Quality Gate Verdict:** PASS  

---

## 1. Story Context
- **Como:** @qa
- **Quero:** construir a suíte de testes unitários e de integração em Vitest para todo o módulo M2G
- **Para que:** o sistema possua validação contínua e garantia matemática de conformidade com todos os vetores da doutrina

## 2. Acceptance Criteria (Handoff Seção 10 - E1.8 & Seção 9)
- [x] AC1: Implementar testes para todos os vetores da Seção 9 do Handoff:
  - [x] 9.1 Fórmulas e arredondamento (half-up, monotonicidade). (Handoff 9.1)
  - [x] 9.2 Split de atributos (70/30). (Handoff 9.2)
  - [x] 9.3 Tabela de níveis base 100. (Handoff 9.3)
  - [x] 9.4 Preço de itens da loja e RP. (Handoff 9.4)
  - [x] 9.5 Validação e recalibração de missões. (Handoff 9.5)
  - [x] 9.6 Kernel de Realidade e máquina de estados. (Handoff 9.6)
  - [x] 9.7 Transições de modo e regras de Pisos. (Handoff 9.7)
  - [x] 9.8 Minimização de payload do Companion. (Handoff 9.8)
  - [x] 9.9 Integridade de hash dos textos de crise. (Handoff 9.9, INV-17)
- [x] AC2: Cobertura de testes superior a 95% em todo o diretório `src/lib/m2g/`. (Handoff 10 - E1.8)
- [x] AC3: Todas as suítes M2G rodando em < 5 segundos sem chamadas de rede externas (executado em ~2.86s). (Handoff 10 - E1.8)

## 3. Tasks / Subtasks
- [x] Criar estrutura de testes sob `src/lib/m2g/__tests__/` (8 arquivos, 125 testes)
- [x] Implementar geradores de casos de teste para propriedades matemáticas e testes de integração de ponta a ponta
- [x] Configurar e validar execução contínua com Vitest (125 passed)

## 4. Test Files Summary
- `economy.test.ts` (54 testes): Fórmulas XP/RP, split 70/30, monotonicidade, caps de engenharia, catálogo loja.
- `daily-log.test.ts` (7 testes): Pisos biológicos, clima, transições de modo, zeramento de XP por violação de piso.
- `mission-validator.test.ts` (13 testes): Escalas D/U/F, travas de medo >= 70, recálculo proibido pós-conclusão.
- `kernel.test.ts` (19 testes): Gatilhos G1 a G8, máquina de estados, integridade criptográfica SHA-256 (INV-17).
- `companion.test.ts` (10 testes): Montagem Prompt Master R2, minimização de payload, supressão de tom em crise.
- `feature-flags.test.ts` (9 testes): Isolamento de flag `m2g` e proteção contra vazamento em produção.
- `migration-schema.test.ts` (9 testes): Verificação sintática e semântica de DDL SQL e RLS.
- `m2g-integration.test.ts` (4 testes): Ciclo de vida completo end-to-end e medição de performance offline.
