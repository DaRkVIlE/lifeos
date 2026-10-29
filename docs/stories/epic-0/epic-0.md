# Epic 0 — Descoberta e Decisões de Dados (M2G-I 6.1 no LifeOS)

**Epic ID:** EPIC-0  
**Status:** Done  
**Fase da Doutrina:** Antes da Fase 0 (Preparação para Baseline de 29/10/2026)  
**Gate Final:** [GATE-H0] — Relatório Entregue (Aguardando Aprovação do Arquiteto)  
**Responsável Principal:** @analyst com @architect, @dev, @pm, @po, @qa  
**Alvo:** Fork local de `lifeos-app/lifeos` em `c:\Users\Usuario\Documents\My KAIROS\lifeos-hybrid\app`  
**Regra de Ouro:** Nenhuma linha de código de produto, nenhum push, nenhum PR, nenhuma migration aplicada, nenhuma ativação de flag.

---

## 1. Visão do Épico

O Epic 0 é a etapa preliminar de auditoria técnica, conciliação doutrinária e decisões de arquitetura e privacidade necessárias antes de qualquer implementação do M2G-I 6.1 (R3) no LifeOS.

Neste épico, investigamos o repositório existente (brownfield discovery), levantamos o baseline técnico, catalogamos colisões entre a doutrina e as mecânicas nativas do LifeOS, estabelecemos o ADR de dados e privacidade, investigamos o repositório conceitual externo (`danielmiessler/LifeOS`) e convertemos o backlog do Handoff v1.7 em stories nativas prontas para execução futura condicionada ao [GATE-H0].

---

## 2. Mapa de Stories do Epic 0

| Story ID | Título | Executor | Quality Gate | Status | Saída Principal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **E0.1** | Reconhecimento do framework AIOX local | @analyst | @qa | Ready | `docs/m2g/aiox-conventions.md` |
| **E0.2** | Auditoria do repositório LifeOS (U1-U15, U32-U35, U48-U55) | @analyst | @qa | Ready | `docs/m2g/DISCOVERY.md` |
| **E0.3** | Baseline técnico (lint, typecheck, test, build) | @dev | @qa | Ready | `docs/m2g/BASELINE-TECNICO.md` |
| **E0.4** | Mapa de colisões doutrina × LifeOS (INV-10, INV-11) | @architect | @qa | Ready | Tabela em `docs/m2g/DISCOVERY.md` |
| **E0.5** | Decisão de dados e privacidade (ADR-00 e U31) | @architect | @qa | Ready | `docs/m2g/ADR-00-DADOS-PRIVACIDADE.md` |
| **E0.6** | Consolidação do backlog e Relatório do [GATE-H0] | @pm | @qa | Ready | `docs/m2g/GATE-H0-REPORT.md` |
| **E0.7** | Matriz de paridade e U16-U31 | @analyst | @qa | Ready | `docs/m2g/PARITY-MATRIX.md` |
| **E0.8** | Referências visuais e design system | @analyst | @qa | Waived | `docs/m2g/UI-REFERENCE.md` |
| **E0.9** | Verificação do onboarding nativo e repositório conceitual | @analyst | @architect | Ready | `docs/m2g/ONBOARDING-NATIVO.md`, `docs/m2g/REPO-CONCEITUAL.md` |

---

## 3. Critérios de Conclusão do Epic 0 ([GATE-H0])

- [x] Todos os documentos de saída gerados em `docs/m2g/`
- [x] Todas as incógnitas U1 a U62 respondidas com caminho de arquivo, trecho e nível de confiança (U63 delegada ao Arquiteto)
- [x] Tabela de colisões preenchida com decisão proposta e esforço estimado
- [x] ADR de dados e privacidade assinado pelo @architect
- [x] Baseline técnico catalogado com erros pré-existentes
- [x] Backlog do Epic 1 convertido em stories nativas com Acceptance Criteria detalhados
- [x] Epics 2 a 8 e P registrados em esboço
- [x] Zero dados pessoais em repositório, logs, branches ou relatórios (INV-12)
- [x] Relatório consolidado entregue com pergunta objetiva de liberação do Epic 1
