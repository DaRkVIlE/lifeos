# Story E1.7 — Companion com Prompt Master R2 e Contexto Minimizado

**Story ID:** E1.7  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @architect  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-03, INV-12, INV-27, INV-29, INV-31  
**Dependências:** E1.6, E0.2, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @architect
- **Quero:** integrar o Prompt Master R2 e o construtor de contexto minimizado ao Companion
- **Para que:** o assistente de IA apoie o Arquiteto respeitando integralmente a soberania do Kernel e o sigilo de dados pessoais

## 2. Acceptance Criteria (Handoff Seção 10 - E1.7 & Seção 11)
- [ ] AC1: Implementar `src/lib/m2g/companion.ts` aplicando a estrutura modular de blocos do Prompt Master R2 (Blocos A a F). (Handoff 11, 10 - E1.7)
- [ ] AC2: Implementar `buildCompanionContext()` com a **lista de permissão estrita** da Seção 11.2 (INV-12, INV-29). (Handoff 11.2, 10 - E1.7)
- [ ] AC3: Redação automática: remoção de nomes próprios, e-mails, telefones, saldos financeiros e detalhes de saúde antes de gerar o payload. (Handoff 11.2, 10 - E1.7)
- [ ] AC4: O estado do Kernel é injetado pelo app; se `KERNEL_STATUS !== 'none'`, o Companion só pode propor redução de carga e cuidado (INV-27). (Handoff 10 - E1.7)
- [ ] AC5: Fallback total funcional: o Companion opera ou falha graciosamente se a IA estiver offline ou inacessível. (Handoff 10 - E1.7)
- [ ] AC6: Teste de snapshot validando que nenhum dado pessoal vaza no payload JSON enviado ao proxy. (Handoff 10 - E1.7)

## 3. Tasks / Subtasks
- [ ] Implementar os blocos de prompt A, B, C, D, E, F em `src/lib/m2g/prompts/`
- [ ] Implementar redator de contexto e construtor de snapshot minimizado
- [ ] Escrever testes de snapshot e mascaramento
