# Story E0.2 — Auditoria do Repositório LifeOS

**Story ID:** E0.2  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @analyst  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @analyst com apoio de @architect, @data-engineer, @ux-design-expert
- **Quero:** auditar a estrutura do código-fonte, banco de dados, auth e mecânicas nativas do LifeOS
- **Para que:** possamos responder com evidência todas as incógnitas U1 a U15, U32 a U35 e U48 a U55

## 2. Acceptance Criteria
- [x] AC1: Responder U1 a U15 com caminho de arquivo, trecho e nível de confiança (alto/médio/baixo). (Handoff 7.2)
- [x] AC2: Responder U32 a U35 (Earthrealm, anexos e armazenamento). (Handoff 16.5)
- [x] AC3: Responder U48 a U51 (camada narrativa, persistência e áudio). (Handoff 19.6)
- [x] AC4: Responder U52 a U55 (agenda, pop-ups, questlines nativas, valores). (Handoff 20.4)
- [x] AC5: Gerar `docs/m2g/DISCOVERY.md` compilando todas as descobertas. (Handoff 7.2)

## 3. Tasks / Subtasks
- [x] Mapear package.json, dependências, React 19, Vite, Zustand
- [x] Mapear estrutura de banco de dados (`sql/`, `supabase/migrations/`)
- [x] Mapear mecanismo de sync e offline (IndexedDB, Dexie, Supabase)
- [x] Investigar telemetria, IA atual (OpenRouter/intent-engine) e RLS
- [x] Consolidar respostas no documento `docs/m2g/DISCOVERY.md`

## 4. File List
- Leitura: `package.json`, `src/`, `sql/`, `supabase/`, `backend/app.py`, `LOCAL_MODE.md`
- Saída: `docs/m2g/DISCOVERY.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Todas as incógnitas respondidas com evidências reais de código e níveis de confiança declarados.

