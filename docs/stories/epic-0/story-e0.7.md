# Story E0.7 — Matriz de Paridade e Resolução de U16 a U31

**Story ID:** E0.7  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @analyst  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @analyst com apoio de @architect e @ux-design-expert
- **Quero:** comparar os recursos do LifeOS open source local com a versão live (app.runlifeos.com)
- **Para que:** possamos responder U16 a U31 e mapear lacunas funcionais e estruturais

## 2. Acceptance Criteria
- [x] AC1: Comparar recursos locais vs live descritos na Seção 16 do Handoff (U16 a U30). (Handoff 16.5)
- [x] AC2: Resolver U31 definindo o schema base e migrations correspondentes. (Handoff 16.5, U31)
- [x] AC3: Mapear diferenças em offline mode, sync engine, onboarding e IA.
- [x] AC4: Gerar `docs/m2g/PARITY-MATRIX.md`. (Prompt 6)

## 3. Tasks / Subtasks
- [x] Auditar componentes de rotas e navegação em `src/`
- [x] Comparar tabelas existentes no open source com as da versão live (citadas na Seção 16)
- [x] Documentar gaps e criar `docs/m2g/PARITY-MATRIX.md`

## 4. File List
- Leitura: `src/`, `sql/`, `supabase/`, Seção 16 do Handoff
- Saída: `docs/m2g/PARITY-MATRIX.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Matriz de paridade gerada com precisão; todas as incógnitas U16 a U31 respondidas com evidências locais. Schema base U31 confirmado em electron/schema.sql.

