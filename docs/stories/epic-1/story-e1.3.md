# Story E1.3 — Migrations Satélites, RLS e Sincronização

**Story ID:** E1.3  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @data-engineer  
**Quality Gate:** @architect  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-12, INV-15  
**Dependências:** E1.1, E0.5 (ADR-00), Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @data-engineer
- **Quero:** criar as migrations aditivas satélites e configurar as políticas RLS
- **Para que:** o M2G persista dados com segurança, isolamento por usuário e compatibilidade dual-target (Supabase e SQLite)

## 2. Acceptance Criteria (Handoff Seção 10 - E1.3 & Seção 8.1)
- [x] AC1: Escrever migration aditiva `sql/migrations/010_m2g_core.sql` e seu rollback `sql/rollbacks/010_m2g_core.sql` criando as 5 tabelas satélites (`m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger`, `m2g_daily_log`, `m2g_kernel_events`). (Handoff 8.1, 10 - E1.3)
- [x] AC2: Configurar RLS estrita por `user_id = auth.uid()` em todas as tabelas M2G no Supabase, garantindo que `m2g_xp_ledger` seja um razão imutável (apenas SELECT e INSERT). (Handoff 8.1, INV-12)
- [x] AC3: Nenhuma alteração destrutiva em tabelas nativas (`tasks`, `goals`, etc.); zero `DROP`, zero `TRUNCATE`. (Handoff 10 - E1.3, INV-15)
- [x] AC4: Registrar tabelas satélites no `src/lib/sync-engine.ts` e `src/lib/local-db.ts` respeitando integridade referencial. (Handoff 10 - E1.3)
- [x] AC5: Atualizar o Migration Log no `DEVELOPMENT.md`. (Handoff 10 - E1.3)

## 3. Tasks / Subtasks
- [x] Escrever migration SQL `sql/migrations/010_m2g_core.sql` e rollback `sql/rollbacks/010_m2g_core.sql`
- [x] Configurar tabelas no SQLite local (`electron/schema.sql`)
- [x] Configurar lojas no IndexedDB (`src/lib/local-db.ts`) com bump de `DB_VERSION` para 10
- [x] Configurar ordem de sincronização no `src/lib/sync-engine.ts` (Tier 4 após tarefas nativas) e mapeamento `STATIC_COLUMNS`
- [x] Atualizar log no `DEVELOPMENT.md`
- [x] Implementar suíte de testes de validação de migration e schema em `src/lib/m2g/__tests__/migration-schema.test.ts` (9/9 PASS)

## 4. File List
- `sql/migrations/010_m2g_core.sql` (novo)
- `sql/rollbacks/010_m2g_core.sql` (novo)
- `electron/schema.sql` (modificado)
- `src/lib/local-db.ts` (modificado)
- `src/lib/sync-engine.ts` (modificado)
- `DEVELOPMENT.md` (modificado)
- `src/lib/m2g/__tests__/migration-schema.test.ts` (novo)

## 5. Quality Gate & Veredito (@architect)
- **Veredito:** `PASS`
- **Isolamento de Dados:** 100% de conformidade com a arquitetura satélite de tabelas desacopladas (ADR-00). Zero colunas ou tabelas nativas do LifeOS foram alteradas destrutivamente (INV-15).
- **Segurança RLS:** RLS habilitada em todas as 5 tabelas. `m2g_xp_ledger` possui imutabilidade criptográfica por omissão deliberada de políticas de UPDATE e DELETE.
- **Dual-Target:** Modelagem perfeitamente espelhada entre Supabase (PostgreSQL) e modo local (SQLite + IndexedDB). Ordem de sync posicionada estrategicamente no Tier 4 para respeitar dependências de chaves estrangeiras.
- **Zero Execução Produtiva:** Nenhuma migration foi executada contra bancos de produção ou externos, preservando rigorosamente o mandato do Epic 1.
