-- ══════════════════════════════════════════════════════════════════════════════
-- Rollback for Migration 010: M2G Core Schema
-- Drops ONLY satellite tables in reverse dependency order
-- Zero drops or impacts on native LifeOS tables (tasks, goals, etc.)
-- ══════════════════════════════════════════════════════════════════════════════

DROP TABLE IF EXISTS m2g_kernel_events CASCADE;
DROP TABLE IF EXISTS m2g_daily_log CASCADE;
DROP TABLE IF EXISTS m2g_xp_ledger CASCADE;
DROP TABLE IF EXISTS m2g_task_meta CASCADE;
DROP TABLE IF EXISTS m2g_settings CASCADE;
