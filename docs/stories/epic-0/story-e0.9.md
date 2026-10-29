# Story E0.9 — Verificação do Onboarding Nativo e do Repositório Conceitual

**Story ID:** E0.9  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @analyst  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @analyst com apoio de @architect
- **Quero:** auditar os arquivos de onboarding nativo no fork local e analisar o repositório conceitual externo (`danielmiessler/LifeOS`) sem copiar código ou violar licenças
- **Para que:** possamos responder U36 a U47 e U56 a U62, verificar colisões C1 a C7 e fundamentar decisões sobre a camada cognitiva

## 2. Acceptance Criteria
- [x] AC1: Localizar no fork os arquivos de onboarding nativo (Seção 18.2) e comparar com o commit `3009bf6`. (Handoff 18.2, E0.9 tarefa 1)
- [x] AC2: Responder U36 a U45 e U47 com caminho e trecho no fork local. (Handoff 18.6)
- [x] AC3: Extrair schema JSON, função de merge, limiares de cobertura e materialização de forma resumida e conceitual (sem colar prompts) em `docs/m2g/ONBOARDING-NATIVO.md`. (Handoff E0.9 tarefa 2)
- [x] AC4: Avaliar colisões C1 a C7 e destinos de 18.5 com esforço estimado. (Handoff 18.4, E0.9 tarefa 3)
- [x] AC5: Analisar o repositório `danielmiessler/LifeOS` (README, licença, estrutura) e responder U46 e U56 a U62 em `docs/m2g/REPO-CONCEITUAL.md` em palavras próprias sem cópia de código (Art. XII-D, D-42). (Handoff E0.9 tarefa 4)
- [x] AC6: Responder U45 (revisão semanal existente) e propor com @architect decisão SetupDialogue vs formulário próprio (D-41, ADR-17). (Handoff E0.9 tarefa 5)

## 3. Tasks / Subtasks
- [x] Mapear arquivos de onboarding em `src/pages/onboarding/`, `src/components/onboarding/`
- [x] Analisar fluxo de perguntas e extração de intenções
- [x] Examinar dados do LifeOS-Harness e licença MIT/outra
- [x] Gerar `docs/m2g/ONBOARDING-NATIVO.md` e `docs/m2g/REPO-CONCEITUAL.md`

## 4. File List
- Leitura: `src/` (onboarding), `CALIBRACAO_LifeOS_Miessler_x_Atlas.md`
- Saída: `docs/m2g/ONBOARDING-NATIVO.md`, `docs/m2g/REPO-CONCEITUAL.md`

## 5. Architectural Quality Gate Review
- **Verdict:** PASS
- **Reviewer:** @architect
- **Notes:** Análise do onboarding nativo e do repositório conceitual realizada rigorosamente em palavras próprias, sem cópia de prompts ou código, respeitando INV-26 a INV-29 e isolando salvaguardas de privacidade.

