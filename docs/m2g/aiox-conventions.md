# Convenções e Governança do Framework AIOX (M2G-I 6.1)

**Documento:** `docs/m2g/aiox-conventions.md`  
**Story Vinculada:** E0.1  
**Autor:** @analyst (verificado por @qa)  
**Data:** 28/10/2026  
**Fonte Primária:** `C:\Users\Usuario\Documents\My KAIROS\.aiox-core\constitution.md` e `core-config.yaml`  
**Canvas de Referência:** `docs/m2g/source/aiox-core-tasks-squads.canvas`

---

## 1. Identificação e Estrutura do Framework

O framework instalado no ambiente local é o **AIOX Core (v3.2)**:

- **Diretório Raiz do Framework:** `C:\Users\Usuario\Documents\My KAIROS\.aiox-core` (rebranding concluído de `.aios-core` para `.aiox-core`).
- **Alvo do Fork de Produto:** `C:\Users\Usuario\Documents\My KAIROS\lifeos-hybrid\app` (fork de `lifeos-app/lifeos`).
- **Local de Stories e Épicos (`devStoryLocation`):** `docs/stories` (conforme `core-config.yaml`).
- **Local de Backlog:** `docs/stories/backlog`.
- **Local de Documentos M2G:** `docs/m2g/` (isolado de código de produto).
- **Área Local Isolada para Dados Pessoais (INV-12):** `C:\Users\Usuario\Documents\My KAIROS\m2g-local/` (fora do versionamento git).

---

## 2. Matriz de Autoridade e Governança Constitucional

De acordo com o **Artigo II da Constituição do AIOX** (`constitution.md`), as autoridades são rigorosamente exclusivas e não podem ser usurpadas:

| Operação / Domínio | Agente Exclusivo | Regra no Epic 0 |
| :--- | :--- | :--- |
| `git push` para remote | **@devops** | **PROIBIDO** no Epic 0 (zero push) |
| Criação de PR | **@devops** | **PROIBIDO** no Epic 0 |
| Release / Tagging | **@devops** | **PROIBIDO** no Epic 0 |
| Criação de Stories | **@sm**, **@po** | Criação de E0.1–E0.9 e do backlog E1–E8 |
| Criação de Épicos | **@pm** | Estruturação de Epic 0, 1 a 8 e P |
| Decisões de Arquitetura | **@architect** | ADRs, modelo de dados, auditoria de invariantes |
| Decisões de Banco de Dados | **@data-engineer** | Schema satélite M2G, RLS, sync audit |
| Implementação de Código | **@dev** | **PROIBIDO** no Epic 0 (somente baseline técnico E0.3) |
| Veredito de Qualidade | **@qa** | PASS / CONCERNS / WAIVED / FAIL (InReview → Done) |
| Bookkeeping de Fechamento | **@po** | `*close-story` após aprovação do @qa |

### Regra de Ouro da Constituição (Artigo III — Story-Driven Development)
- **Nenhum trabalho de código sem uma story válida.**
- Toda story exige `executor` e `quality_gate` explicitamente declarados.
- **Invariante Crítico:** `executor != quality_gate`. Quem implementa nunca aprova o próprio trabalho.

### Regra de Rastreabilidade (Artigo IV — Sem Invenção)
- Nenhuma afirmação ou especificação técnica pode ser inventada.
- Toda linha deve rastrear para:
  1. Trecho de código auditado (`caminho/arquivo.ext:linha`).
  2. Seção da Doutrina (`ARCHITECT_ENGINE_M2G-I_6_1_R3.md`, itens 1 a 86).
  3. Seção do Handoff (`HANDOFF_LIFEOS.md`, seções 0 a 21).
  4. Decisão formal humana (`[D-nn]`).

---

## 3. Formato Oficial de Stories (Story Template v2.0)

Conforme especificado em `.aiox-core/product/templates/story-tmpl.yaml` e `.aiox-core/docs/standards/STORY-TEMPLATE-V2-SPECIFICATION.md`:

```yaml
id: story-id
title: "Título Conciso"
epic: epic-id
status: Draft | Ready | InProgress | Review | Done | Waived
executor: "@agente-executor"
quality_gate: "@agente-validador"

story_context:
  as_a: "persona"
  i_want: "capacidade desejada"
  so_that: "valor de negócio / doutrina atendido"

acceptance_criteria:
  - "Critério 1 com rastreabilidade explícita"
  - "Critério 2"

tasks:
  - "[ ] Subtarefa atômica"

files_touched:
  - caminho/arquivo.ts

qa_results:
  verdict: PASS | CONCERNS | WAIVED | FAIL
  notes: "Justificativa do veredito"
```

---

## 4. Política de Branches e Ciclo Git (Conforme DEVELOPMENT.md)

- **`master` / `main`:** branch de produção; intocável diretamente.
- **`develop`:** branch de integração ativa.
- **`feature/*`:** branches de features isoladas, criadas a partir de `develop` e mescladas de volta a `develop`.
- **Regra para o Epic 0:** Como não há código de produto e trabalhamos em modo de auditoria, toda documentação gerada fica em branch local `feature/m2g-e0-discovery` ou mantida localmente para aprovação do [GATE-H0]. **Zero push para repositório remoto.**

---

## 5. Projeções Derivadas e Portabilidade (Artigo XI)

O AIOX Core opera em arquitetura onde os diretórios `.claude/`, `.gemini/`, `.codex/` e `.grok/` são **projeções derivadas geradas pelo framework**.

- **Regra de Portabilidade:** Não editar manualmente arquivos nessas pastas de projeção.
- **Verificação de Impacto no Repositório:** A pasta `.aiox/` (logs de sessão, handoffs e runtime) e `.session-state.yaml` foram formalmente adicionadas ao `.gitignore` em conformidade com o **INV-12** (zero risco de vazamento de dados).

---

## 6. Mapeamento de Divergências: Canvas × Framework Local

Conforme auditoria do arquivo `docs/m2g/source/aiox-core-tasks-squads.canvas` comparado com `.aiox-core/development/`:

| Elemento no Canvas | Realidade no Framework Local | Ação Adotada |
| :--- | :--- | :--- |
| Task `add-tech-doc.md` referenciada pelo `@aiox-master` | Arquivo ausente em `development/tasks/` | Usar `create-doc.md` com template apropriado |
| Task `manage-story-backlog` no `@qa` | Na realidade é `po-manage-story-backlog.md` | Mapear comando para a task correta do `@po` |
| Comando `integrate-Squad` no `@ux` | Diferença de casing (quebra em Linux) | Usar minúsculas: `integrate-squad` |
| `health-check.yaml` listado como task no `@devops` | É um arquivo YAML de verificação, não task executável | Executar scripts de health check nativos |
| Tasks com `elicit: true` | Param para interação humana | Utilizar o default do Handoff v1.7 e registrar em `DECISOES-PENDENTES.md` |
| Workflow `brownfield-discovery` (12 passos) | Existe versão de 10 fases em `.aiox-core` | Usado como modelo estrutural de discovery, sem criação autônoma de stories de produto |

---

## 7. Conclusão da E0.1

As convenções do AIOX Core estão plenamente mapeadas e integradas às diretrizes do Handoff M2G-I v1.7. O framework está pronto para guiar as auditorias de E0.2 a E0.9 em total conformidade com a Constituição.
