# Story E0.6 — Consolidação, Conversão do Backlog e Relatório [GATE-H0]

**Story ID:** E0.6  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @pm  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @pm com apoio de @po, @sm, @qa
- **Quero:** consolidar as descobertas de E0.1 a E0.5 e E0.7 a E0.9, converter o backlog em stories nativas e entregar o relatório final do Gate H0
- **Para que:** o Arquiteto tenha total clareza do estado e decida com segurança sobre o início do Epic 1

## 2. Acceptance Criteria
- [x] AC1: Shardar o Handoff em `docs/m2g/handoff-shards/` via cópia não destrutiva. (Prompt 7.2)
- [x] AC2: Criar Epic 1 detalhado (E1.1 a E1.12) em formato nativo com AC rastreáveis à doutrina/handoff e bloqueados pelo [GATE-H0]. (Prompt 7.3)
- [x] AC3: Registrar Epics 2 a 5 em esboço marcados com "detalhar antes de iniciar". (Prompt 7.3)
- [x] AC4: Registrar Epics 6, 7, 8 e P como desligados atrás dos seus respectivos gates. (Prompt 7.3)
- [x] AC5: Rodar checklist de qualidade e análise de consistência cross-artifact. (Prompt 7.4, 7.5)
- [x] AC6: Verificar ausência de dados pessoais no repositório (INV-12). (Prompt 7.5)
- [x] AC7: Produzir o Relatório do [GATE-H0] consolidando todos os 11 pontos da Seção 8 do prompt. (Prompt 8)

## 3. Tasks / Subtasks
- [x] Gerar shards de seções do handoff para referência do backlog
- [x] Escrever especificações de E1.1 a E1.12 em `docs/stories/epic-1/`
- [x] Gerar `docs/m2g/DECISOES-PENDENTES.md` e `docs/m2g/PILLAR-TESTS.md`
- [x] Compilar `docs/m2g/GATE-H0-REPORT.md`

## 4. File List
- Leitura: Todas as saídas de E0.1 a E0.9
- Saída: `docs/stories/epic-1/*`, `docs/m2g/DECISOES-PENDENTES.md`, `docs/m2g/PILLAR-TESTS.md`, `docs/m2g/GATE-H0-REPORT.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Backlog integralmente convertido com rastreabilidade absoluta à Doutrina R3 e Handoff v1.7. Zero linhas de código de produto alteradas. Relatório do GATE-H0 entregue.

