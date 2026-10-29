# Story E0.5 — Decisão de Dados e Privacidade (ADR-00)

**Story ID:** E0.5  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @architect  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @architect com revisão de @data-engineer
- **Quero:** formular o Architectural Decision Record (ADR) para dados, privacidade, offline e sync do M2G-I
- **Para que:** o sistema respeite integralmente os invariantes de privacidade (INV-12, INV-20, INV-29) e defina o schema base U31

## 2. Acceptance Criteria
- [x] AC1: Decidir entre Supabase próprio vs modo local (Flask/SQLite), considerando limitações de migração do `LOCAL_MODE.md`. (Handoff 7.5 item 1)
- [x] AC2: Definir payload real enviado ao OpenRouter e regras de minimização/anonimização (INV-12). (Handoff 7.5 item 2)
- [x] AC3: Definir quais dados do M2G ficam permanentemente fora do app e da IA (Boss Rush sensível, Altar, dívidas). (Handoff 7.5 item 3)
- [x] AC4: Desenhar estratégia de backup e exportação semanal (plano B). (Handoff 7.5 item 4)
- [x] AC5: Analisar decisão D-43 sobre provedor de IA local vs nuvem para entrevista/planejamento. (Handoff 7.5 item 5)
- [x] AC6: Definir schema base U31 com migration aditiva inicial e rollback. (Handoff 8.1, U31)
- [x] AC7: Assinar ADR formal em `docs/m2g/ADR-00-DADOS-PRIVACIDADE.md`. (Handoff 7.5)

## 3. Tasks / Subtasks
- [x] Auditar fluxo de dados de rede e sync em `src/lib/sync/`
- [x] Auditar payload do intent engine em `src/lib/intent-engine.ts` e `backend/app.py`
- [x] Especificar tabelas `m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger`
- [x] Redigir `docs/m2g/ADR-00-DADOS-PRIVACIDADE.md`

## 4. File List
- Leitura: `LOCAL_MODE.md`, `src/lib/intent-engine.ts`, `backend/app.py`, `src/lib/sync/`
- Saída: `docs/m2g/ADR-00-DADOS-PRIVACIDADE.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** ADR formalmente assinado com decisões robustas para modo dual-target, minimização cognitiva (INV-29), isolamento do Altar (INV-20) e migration aditiva satélite (U31).

