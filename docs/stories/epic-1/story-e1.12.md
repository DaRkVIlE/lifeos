# Story E1.12 — Pacote Narrativo, Voz do Painel e Interruptor de Tom

**Story ID:** E1.12  
**Epic:** EPIC-1  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-30, INV-31, INV-32, INV-20  
**Dependências:** E1.6, E1.7, Aprovação do [GATE-H0]  
**Quality Gate Verdict:** PASS  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** implementar a camada narrativa do Prólogo GABE OS (Parte 0.5 da Doutrina R3) com interruptor estrito de tom
- **Para que:** o sistema use linguagem de missão e coragem em estado normal, mas desative imediatamente todo tom gamificado sob Alerta Vermelho ou crise G7

## 2. Acceptance Criteria (Handoff Seção 10 - E1.12 & Seção 19)
- [x] AC1: Implementar dicionário de termos narrativos em `src/lib/m2g/narrative.ts` refletindo o glossário da Seção 19.2 (Ato, Patente/Rank, Inerte, Sombra). (Handoff 19.2, 10 - E1.12)
- [x] AC2: Suporte a alternância entre modo `painel` (tom dinâmico) e modo `neutro` (linguagem direta de produtividade). (Handoff 10 - E1.12)
- [x] AC3: **Interruptor de Tom Obrigatório (INV-31):** Se `KERNEL_STATUS` for `red` ou `g7`, ou modo for `sobrev`, a função `narrativeToneAllowed()` retorna `false` incondicionalmente, desligando o tom e injetando linguagem simples de acolhimento. (Handoff 10 - E1.12, INV-31)
- [x] AC4: A camada narrativa não cria novas fórmulas de XP, atributos ou penalidades; toda figura narrativa traduz uma regra real já existente (INV-30). (Handoff 10 - E1.12)
- [x] AC5: O Altar e telas de crise nunca usam o pacote narrativo (INV-20, INV-30). (Handoff 10 - E1.12)

## 3. Tasks / Subtasks
- [x] Implementar `src/lib/m2g/narrative.ts` com pacotes `NEUTRAL_TERMS` e `PANEL_TERMS` com paridade 1:1 de chaves (ADR-18)
- [x] Implementar função pura `narrativeToneAllowed` e mapeamento de Atos `actLabel` (Handoff 19.5)
- [x] Adicionar seletor de tom interativo com trava de Kernel na interface do `M2GPage.tsx`
- [x] Escrever testes unitários e de corte de tom em `src/lib/m2g/__tests__/narrative.test.ts` (11 testes aprovados)
