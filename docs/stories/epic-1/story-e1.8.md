# Story E1.8 — Suíte de Testes Automatizados M2G (Vitest)

**Story ID:** E1.8  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @qa  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-01, INV-02, INV-03  
**Dependências:** E1.2 a E1.7, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @qa
- **Quero:** construir a suíte de testes unitários e de integração em Vitest para todo o módulo M2G
- **Para que:** o sistema possua validação contínua e garantia matemática de conformidade com todos os vetores da doutrina

## 2. Acceptance Criteria (Handoff Seção 10 - E1.8 & Seção 9)
- [ ] AC1: Implementar testes para todos os vetores da Seção 9 do Handoff:
  - 9.1 Fórmulas e arredondamento (half-up, monotonicidade). (Handoff 9.1)
  - 9.2 Split de atributos (70/30). (Handoff 9.2)
  - 9.3 Tabela de níveis base 100. (Handoff 9.3)
  - 9.4 Preço de itens da loja e RP. (Handoff 9.4)
  - 9.5 Validação e recalibração de missões. (Handoff 9.5)
  - 9.6 Kernel de Realidade e máquina de estados. (Handoff 9.6)
  - 9.7 Transições de modo e regras de Pisos. (Handoff 9.7)
  - 9.8 Minimzação de payload do Companion. (Handoff 9.8)
  - 9.9 Integridade de hash dos textos de crise. (Handoff 9.9, INV-17)
- [ ] AC2: Cobertura de testes superior a 95% em todo o diretório `src/lib/m2g/`. (Handoff 10 - E1.8)
- [ ] AC3: Todas as suítes M2G rodando em < 5 segundos sem chamadas de rede externas. (Handoff 10 - E1.8)

## 3. Tasks / Subtasks
- [ ] Criar estrutura de testes sob `src/lib/m2g/__tests__/`
- [ ] Implementar geradores de casos de teste para propriedades matemáticas
- [ ] Configurar execução no script `npm test`
