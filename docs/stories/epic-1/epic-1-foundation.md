# Epic 1 — Fundação (M2G-I 6.1 no LifeOS)

**Epic ID:** EPIC-1  
**Status:** Draft (BLOQUEADO PELO [GATE-H0])  
**Fase da Doutrina:** Fase 0 (Baseline de 14 dias) e Fase 1 (Fundação)  
**Gate de Conclusão:** [GATE-H1] — 14 dias de baseline ininterrupto sem XP ativo  
**Bloqueio Prévio:** **ESTE ÉPICO NÃO INICIA SEM APROVAÇÃO EXPLÍCITA DO [GATE-H0] PELO ARQUITETO**  
**Responsável Principal:** @dev com @architect, @po, @qa

---

## 1. Visão do Épico

O Epic 1 constrói o núcleo fundacional do M2G-I 6.1 (R3) dentro do LifeOS, operando estritamente atrás da feature flag `m2g`.

Ele entrega:
1. Feature flag e isolamento total (`/m2g`).
2. Motor matemático de XP e RP (`economy.ts`) com aritmética inteira half-up e split 70/30.
3. Migrations satélites e persistência dual-target (`m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger`).
4. Cadastro de missões com D/U/F, atributo primário/secundário e Missão Mínima obrigatória (2 a 12 min).
5. Painel diário com as 3 métricas do Item 45 (Clima, Pisos, Missão do Dia), rituais e modos de operação.
6. **Kernel de Realidade determinístico** com interceptador de crise G7, protocolo de encaminhamento e teste de hash SHA-256.
7. Companion com Prompt Master R2 e contexto estritamente minimizado (`CognitiveSnapshot`).
8. Suíte de testes automatizados com vetores de teste formais (9.1 a 9.14).
9. Exportação completa dos dados satélites e Pacote Narrativo preliminar (Voz do Painel).

---

## 2. Mapa de Stories do Epic 1

| Story ID | Título | Executor | Quality Gate | Invariantes | Bloqueio |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **E1.1** | Esqueleto, Flag e Roteamento Isolado | @dev | @qa | INV-16, 18 | [GATE-H0] |
| **E1.2** | Motor Matemático de XP, RP, Níveis e Preços | @dev | @architect | INV-05 a 09 | E1.1 |
| **E1.3** | Migrations Satélites, RLS e Sincronização | @data-engineer | @architect | INV-12, 15 | E1.1, E0.5 |
| **E1.4** | Formulário de Missão M2G (D/U/F e Missão Mínima) | @dev | @qa | INV-05 a 09, 18 | E1.2, E1.3 |
| **E1.5** | Registro Diário, Pisos, Modos e Painel (Item 45) | @dev | @po | INV-04, 11 | E1.3 |
| **E1.6** | Kernel de Realidade e Interceptação G7 | @dev | @qa | INV-01 a 03, 17 | E1.3, E1.5 |
| **E1.7** | Companion com Prompt Master R2 e Minimização | @architect | @qa | INV-03, 12, 29 | E1.6, E0.2 |
| **E1.8** | Suíte de Testes Automatizados M2G (Vitest) | @qa | @architect | INV-01, 03 | E1.2 a E1.7 |
| **E1.9** | Exportação Completa e Ferramenta de Backup | @dev | @data-engineer | INV-12 | E1.3 |
| **E1.10** | Documentação e Manual Operacional do M2G | @analyst | @pm | INV-18 | E1.1 a E1.9 |
| **E1.11** | Teste dos 5 Pilares no Pipeline de Validação | @qa | @architect | INV-10, 11, 19, 24 | E1.1 a E1.8 |
| **E1.12** | Pacote Narrativo, Voz do Painel e Interruptor de Tom | @dev | @qa | INV-30, 31 | E1.6, E1.7 |
