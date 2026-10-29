# Story E0.1 — Reconhecimento do Framework AIOX Local

**Story ID:** E0.1  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @analyst  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @analyst
- **Quero:** auditar a estrutura do framework AIOX local, suas convenções, autoridade e templates
- **Para que:** o backlog do M2G-I seja convertido corretamente no formato nativo do ambiente sem inventar regras

## 2. Acceptance Criteria
- [x] AC1: Ler `constitution.md`, `core-config.yaml`, matriz de autoridade e templates de story/handoff/QA. (Handoff 7.1)
- [x] AC2: Registrar em `docs/m2g/aiox-conventions.md`: caminho do framework, local de stories/epics, formato exato, comandos, regra de git push/PR, política de branches. (Handoff 7.1)
- [x] AC3: Analisar projeções derivadas (`.claude/`, `.gemini/`, etc.) e verificar impactos no repositório. (Handoff 7.1, Art. XI)
- [x] AC4: Mapear divergências entre o `aiox-core-tasks-squads.canvas` e o framework local. (Prompt 4.4, 5.4)

## 3. Tasks / Subtasks
- [x] Mapear `.aiox-core/` em `C:\Users\Usuario\Documents\My KAIROS\.aiox-core`
- [x] Extrair matriz de autoridade da constituição (Art. II, III, IV, V, XI, XII)
- [x] Documentar templates oficiais e schemas de story
- [x] Gerar `docs/m2g/aiox-conventions.md`

## 4. File List
- Leitura: `C:\Users\Usuario\Documents\My KAIROS\.aiox-core\constitution.md`
- Leitura: `C:\Users\Usuario\Documents\My KAIROS\.aiox-core\core-config.yaml`
- Leitura: `C:\Users\Usuario\Documents\My KAIROS\.aiox-core\product\templates\story-tmpl.yaml`
- Saída: `docs/m2g/aiox-conventions.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Documento gerado em conformidade com as regras constitucionais e rastreabilidade rigorosa.

