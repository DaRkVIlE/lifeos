# Story E1.3 — Migrations Satélites, RLS e Sincronização

**Story ID:** E1.3  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @data-engineer  
**Quality Gate:** @architect  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-12, INV-15  
**Dependências:** E1.1, E0.5 (ADR-00), Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @data-engineer
- **Quero:** criar as migrations aditivas satélites e configurar as políticas RLS
- **Para que:** o M2G persista dados com segurança, isolamento por usuário e compatibilidade dual-target (Supabase e SQLite)

## 2. Acceptance Criteria (Handoff Seção 10 - E1.3 & Seção 8.1)
- [ ] AC1: Escrever migration aditiva `sql/migrations/010_m2g_core.sql` e seu rollback `010_m2g_core.sql` criando `m2g_settings`, `m2g_task_meta` e `m2g_xp_ledger`. (Handoff 8.1, 10 - E1.3)
- [ ] AC2: Configurar RLS estrita por `user_id` em todas as tabelas M2G no Supabase. (Handoff 8.1, INV-12)
- [ ] AC3: Nenhuma alteração destrutiva em tabelas nativas (`tasks`, `goals`, etc.); zero `DROP`, zero `TRUNCATE`. (Handoff 10 - E1.3, INV-15)
- [ ] AC4: Registrar tabelas satélites no `src/lib/sync-engine.ts` respeitando integridade referencial. (Handoff 10 - E1.3)
- [ ] AC5: Atualizar o Migration Log no `DEVELOPMENT.md`. (Handoff 10 - E1.3)

## 3. Tasks / Subtasks
- [ ] Escrever migration SQL e rollback
- [ ] Configurar tabelas no SQLite local (`electron/schema.sql` e `backend/app.py`)
- [ ] Escrever testes de RLS garantindo que usuário A não acessa dados do usuário B
