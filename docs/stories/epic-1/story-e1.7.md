# Story E1.7 — Companion com Prompt Master R2 e Contexto Minimizado

**Story ID:** E1.7  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @architect  
**Quality Gate:** @qa  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-03, INV-12, INV-20, INV-27, INV-29, INV-30, INV-31  
**Dependências:** E1.6, E0.2, Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @architect
- **Quero:** integrar o Prompt Master R2 e o construtor de contexto minimizado ao Companion
- **Para que:** o assistente de IA apoie o Arquiteto respeitando integralmente a soberania do Kernel e o sigilo de dados pessoais

## 2. Acceptance Criteria (Handoff Seção 10 - E1.7 & Seção 11)
- [x] AC1: Implementar `src/lib/m2g/companion.ts` aplicando a estrutura modular de blocos do Prompt Master R2 (Blocos A a F). (Handoff 11, 10 - E1.7)
- [x] AC2: Implementar `buildCompanionContext()` com a **lista de permissão estrita** da Seção 11.2 (INV-12, INV-29). (Handoff 11.2, 10 - E1.7)
- [x] AC3: Redação automática: remoção de nomes próprios, e-mails, telefones, documentos e saldos financeiros antes de gerar o payload (INV-12). (Handoff 11.2, 10 - E1.7)
- [x] AC4: O estado do Kernel é injetado pelo app; se `KERNEL_STATUS !== 'none'`, o Companion só pode propor redução de carga e cuidado (INV-27). (Handoff 10 - E1.7)
- [x] AC5: Fallback total funcional: o Companion opera com funções puras de minimização e pode operar 100% offline se a IA estiver inacessível (INV-03). (Handoff 10 - E1.7)
- [x] AC6: Teste de snapshot validando que nenhum dado pessoal vaza no payload JSON gerado (INV-12, INV-29). (Handoff 10 - E1.7)

## 3. Tasks / Subtasks
- [x] Implementar os blocos de prompt A, B, C, D, E, F em `src/lib/m2g/companion.ts`
- [x] Implementar redator de PII (`redactSensitiveText`) com suporte a e-mails, telefones, CPFs e moedas
- [x] Implementar construtor de snapshot minimizado (`buildCompanionContext`) com sanitização de campos não autorizados
- [x] Implementar desligamento automático da Voz do Painel em G7, Alerta Vermelho e Modo Sobrevivência (`narrativeToneAllowed`, INV-31)
- [x] Escrever testes unitários em `src/lib/m2g/__tests__/companion.test.ts` (10/10 PASS)

## 4. File List
- `src/lib/m2g/companion.ts` (novo)
- `src/lib/m2g/index.ts` (modificado)
- `src/lib/m2g/__tests__/companion.test.ts` (novo)

## 5. Quality Gate & Veredito (@qa)
- **Veredito:** `PASS`
- **Integridade de Sigilo (INV-12 / INV-29):** Comprovado por teste de snapshot que valores de dívidas, nomes de bancos, diagnósticos clínicos e termos do Altar são descartados antes da montagem do contexto do Companion.
- **Governança de Tom Narrativo (INV-31):** Bloco E (Voz do Painel) é estritamente removido sempre que o Kernel acusar alerta `red` ou `g7`, ou quando o modo for `sobrev`.
- **Soberania do Kernel (INV-27):** O cabeçalho de estado dinâmico injeta a linha mandatória `KERNEL_STATUS`, impedindo que a IA tente anular estados de proteção ou propor aumento de volume em dias de atrito.
