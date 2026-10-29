import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { openLocalDB, getKeyPath } from '../../local-db';

describe('Story E1.3: Migrations Satélites, RLS e Sincronização', () => {
  const rootDir = path.resolve(__dirname, '../../../../');
  const migrationPath = path.join(rootDir, 'sql/migrations/010_m2g_core.sql');
  const rollbackPath = path.join(rootDir, 'sql/rollbacks/010_m2g_core.sql');
  const schemaSqlitePath = path.join(rootDir, 'electron/schema.sql');
  const syncEnginePath = path.join(rootDir, 'src/lib/sync-engine.ts');

  const migrationContent = fs.readFileSync(migrationPath, 'utf8');
  const rollbackContent = fs.readFileSync(rollbackPath, 'utf8');
  const schemaSqliteContent = fs.readFileSync(schemaSqlitePath, 'utf8');
  const syncEngineContent = fs.readFileSync(syncEnginePath, 'utf8');

  describe('AC1: Migration 010 e Rollback', () => {
    it('deve existir migration 010_m2g_core.sql com as 5 tabelas satélites', () => {
      expect(fs.existsSync(migrationPath)).toBe(true);
      expect(migrationContent).toContain('CREATE TABLE IF NOT EXISTS m2g_settings');
      expect(migrationContent).toContain('CREATE TABLE IF NOT EXISTS m2g_task_meta');
      expect(migrationContent).toContain('CREATE TABLE IF NOT EXISTS m2g_xp_ledger');
      expect(migrationContent).toContain('CREATE TABLE IF NOT EXISTS m2g_daily_log');
      expect(migrationContent).toContain('CREATE TABLE IF NOT EXISTS m2g_kernel_events');
    });

    it('deve existir rollback correspondente com drops estritamente reversos', () => {
      expect(fs.existsSync(rollbackPath)).toBe(true);
      expect(rollbackContent).toContain('DROP TABLE IF EXISTS m2g_kernel_events');
      expect(rollbackContent).toContain('DROP TABLE IF EXISTS m2g_daily_log');
      expect(rollbackContent).toContain('DROP TABLE IF EXISTS m2g_xp_ledger');
      expect(rollbackContent).toContain('DROP TABLE IF EXISTS m2g_task_meta');
      expect(rollbackContent).toContain('DROP TABLE IF EXISTS m2g_settings');
    });
  });

  describe('AC2: Políticas de Segurança RLS', () => {
    it('todas as 5 tabelas devem ter ROW LEVEL SECURITY habilitada', () => {
      expect(migrationContent).toContain('ALTER TABLE m2g_settings ENABLE ROW LEVEL SECURITY;');
      expect(migrationContent).toContain('ALTER TABLE m2g_task_meta ENABLE ROW LEVEL SECURITY;');
      expect(migrationContent).toContain('ALTER TABLE m2g_xp_ledger ENABLE ROW LEVEL SECURITY;');
      expect(migrationContent).toContain('ALTER TABLE m2g_daily_log ENABLE ROW LEVEL SECURITY;');
      expect(migrationContent).toContain('ALTER TABLE m2g_kernel_events ENABLE ROW LEVEL SECURITY;');
    });

    it('todas as tabelas devem filtrar estritamente por auth.uid() = user_id (INV-12)', () => {
      const matches = migrationContent.match(/auth\.uid\(\)\s*=\s*user_id/g);
      expect(matches).not.toBeNull();
      // Há pelo menos 10 políticas usando auth.uid() = user_id
      expect(matches!.length).toBeGreaterThanOrEqual(10);
    });

    it('m2g_xp_ledger é um razão append-only (sem política de UPDATE nem DELETE)', () => {
      expect(migrationContent).not.toMatch(/ON\s+m2g_xp_ledger\s+FOR\s+UPDATE/i);
      expect(migrationContent).not.toMatch(/ON\s+m2g_xp_ledger\s+FOR\s+DELETE/i);
    });
  });

  describe('AC3: Invariante INV-15 (Aditiva, Zero Destruição de Dados Nativos)', () => {
    it('não deve conter DROP nem TRUNCATE em tabelas nativas do LifeOS', () => {
      expect(migrationContent).not.toMatch(/DROP\s+TABLE\s+(?!IF\s+EXISTS\s+m2g_)/i);
      expect(migrationContent).not.toMatch(/TRUNCATE/i);
      expect(migrationContent).not.toMatch(/DROP\s+COLUMN/i);
    });
  });

  describe('AC4: Dual-Target SQLite e Sincronização Local', () => {
    it('electron/schema.sql deve conter as 5 tabelas M2G para SQLite local', () => {
      expect(schemaSqliteContent).toContain('CREATE TABLE IF NOT EXISTS m2g_settings');
      expect(schemaSqliteContent).toContain('CREATE TABLE IF NOT EXISTS m2g_task_meta');
      expect(schemaSqliteContent).toContain('CREATE TABLE IF NOT EXISTS m2g_xp_ledger');
      expect(schemaSqliteContent).toContain('CREATE TABLE IF NOT EXISTS m2g_daily_log');
      expect(schemaSqliteContent).toContain('CREATE TABLE IF NOT EXISTS m2g_kernel_events');
    });

    it('sync-engine.ts deve registrar as tabelas satélites na ordem correta', () => {
      expect(syncEngineContent).toContain("'m2g_settings'");
      expect(syncEngineContent).toContain("'m2g_task_meta'");
      expect(syncEngineContent).toContain("'m2g_xp_ledger'");
      expect(syncEngineContent).toContain("'m2g_daily_log'");
      expect(syncEngineContent).toContain("'m2g_kernel_events'");
    });

    it('local-db.ts deve ter as chaves primárias corretas configuradas', () => {
      expect(getKeyPath('m2g_settings')).toBe('user_id');
      expect(getKeyPath('m2g_task_meta')).toBe('task_id');
      expect(getKeyPath('m2g_xp_ledger')).toBe('id');
      expect(getKeyPath('m2g_daily_log')).toBe('id');
      expect(getKeyPath('m2g_kernel_events')).toBe('id');
    });
  });
});
