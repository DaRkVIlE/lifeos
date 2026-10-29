import { describe, it, expect } from 'vitest';
import {
  buildM2GJsonExport,
  buildM2GCsvExport,
  validateM2GExportPayload,
  sanitizeM2GData,
} from '../export';
import type {
  M2GSettings,
  M2GTaskMeta,
  M2GXpLedgerEntry,
  M2GDailyLog,
  M2GKernelEvent,
} from '../types';

describe('Story E1.9: Backup, Exportação e Portabilidade M2G (JSON / CSV)', () => {
  const mockSettings: M2GSettings = {
    id: 'set-1',
    user_id: 'usr-architect-001',
    phase: 0,
    mode: 'normal',
    narrative_mode: 'painel',
    created_at: '2026-10-28T12:00:00Z',
    updated_at: '2026-10-28T12:00:00Z',
  };

  const mockTasks: M2GTaskMeta[] = [
    {
      task_id: 'task-sec-1',
      user_id: 'usr-architect-001',
      d: 40,
      u: 50,
      f: 30,
      attr_primary: 'INT',
      min_mission: '5 min: abrir workspace',
      region_key: 'work',
      created_at: '2026-10-28T12:00:00Z',
      updated_at: '2026-10-28T12:00:00Z',
    },
    {
      task_id: 'task-altar-personal',
      user_id: 'usr-architect-001',
      d: 20,
      u: 20,
      f: 20,
      attr_primary: 'WILL',
      min_mission: '10 min',
      region_key: 'altar', // Sensitive Altar task
      created_at: '2026-10-28T12:00:00Z',
      updated_at: '2026-10-28T12:00:00Z',
    },
  ];

  const mockLedger: M2GXpLedgerEntry[] = [
    {
      id: 'led-1',
      user_id: 'usr-architect-001',
      task_id: 'task-sec-1',
      xp_amount: 30,
      attr_primary: 'INT',
      xp_primary: 30,
      mode_at_time: 'normal',
      is_engineering: false,
      created_at: '2026-10-28T13:00:00Z',
    },
  ];

  const mockLogs: M2GDailyLog[] = [
    {
      id: 'log-1',
      user_id: 'usr-architect-001',
      log_date: '2026-10-28',
      clima: 8,
      pisos: {
        sono: true,
        agua: true,
        movimento: true,
        leitura: true,
        altar: true,
        sobriedade: true,
      },
      pisos_completed_count: 6,
      all_floors_met: true,
      mode: 'normal',
      biome: 'oasis',
      micro_journal: 'Oracao pessoal e devocional no quarto.',
      created_at: '2026-10-28T22:00:00Z',
      updated_at: '2026-10-28T22:00:00Z',
    },
  ];

  const mockEvents: M2GKernelEvent[] = [
    {
      id: 'evt-1',
      user_id: 'usr-architect-001',
      event_type: 'clima_low',
      severity: 'yellow',
      reason: 'Clima 3 registrado',
      created_at: '2026-10-28T14:00:00Z',
    },
  ];

  const fullData = {
    m2g_settings: [mockSettings],
    m2g_task_meta: mockTasks,
    m2g_xp_ledger: mockLedger,
    m2g_daily_log: mockLogs,
    m2g_kernel_events: mockEvents,
  };

  describe('AC1 & AC2: Exportação Consolidada JSON', () => {
    it('deve gerar JSON válido com metadados de schema e timestamp', () => {
      const jsonStr = buildM2GJsonExport(fullData, { excludeAltar: false, maskUserId: false });
      const parsed = JSON.parse(jsonStr);

      expect(parsed._meta).toBeDefined();
      expect(parsed._meta.schema_version).toBe('1.0.0');
      expect(parsed._meta.doctrine_version).toBe('6.1.0-R3');
      expect(parsed._meta.tables_included).toContain('m2g_settings');
      expect(parsed._meta.tables_included).toContain('m2g_xp_ledger');
      expect(parsed.m2g_settings).toHaveLength(1);
      expect(parsed.m2g_xp_ledger).toHaveLength(1);
    });
  });

  describe('AC3: Exportação CSV Tabulada', () => {
    it('deve formatar todas as tabelas em CSV legível com cabeçalhos', () => {
      const csvStr = buildM2GCsvExport(fullData);

      expect(csvStr).toContain('=== M2G_SETTINGS ===');
      expect(csvStr).toContain('=== M2G_TASK_META ===');
      expect(csvStr).toContain('=== M2G_XP_LEDGER ===');
      expect(csvStr).toContain('=== M2G_DAILY_LOG ===');
      expect(csvStr).toContain('=== M2G_KERNEL_EVENTS ===');
      expect(csvStr).toContain('task-sec-1');
    });
  });

  describe('AC4: Proteção do Altar (INV-20) e Minimização de Dados Pessoais (INV-12)', () => {
    it('deve excluir tarefas de Altar e ofuscar journal quando excludeAltar for ativado', () => {
      const sanitized = sanitizeM2GData(fullData, { excludeAltar: true, maskUserId: true });

      // Tarefa do altar deve ter sido removida do export
      expect(sanitized.m2g_task_meta.some((t) => t.region_key === 'altar')).toBe(false);
      expect(sanitized.m2g_task_meta).toHaveLength(1);
      expect(sanitized.m2g_task_meta[0].task_id).toBe('task-sec-1');

      // User ID deve ter sido mascarado
      expect(sanitized.m2g_task_meta[0].user_id).toBe('[REDACTED]');
      expect(sanitized.m2g_settings[0].user_id).toBe('[REDACTED]');
      expect(sanitized.m2g_xp_ledger[0].user_id).toBe('[REDACTED]');

      // Micro journal do devocional deve ter sido ofuscado
      expect(sanitized.m2g_daily_log[0].micro_journal).toBe('[MICRO_JOURNAL_REDACTED]');
    });
  });

  describe('AC5: Validador de Integridade de Backup', () => {
    it('deve aprovar JSON de backup completo e legítimo', () => {
      const jsonStr = buildM2GJsonExport(fullData);
      const res = validateM2GExportPayload(jsonStr);

      expect(res.valid).toBe(true);
      expect(res.errors).toHaveLength(0);
    });

    it('deve acusar erro se faltar metadados ou tabelas essenciais', () => {
      const corrupted = JSON.stringify({ m2g_settings: [] });
      const res = validateM2GExportPayload(corrupted);

      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('_meta'))).toBe(true);
      expect(res.errors.some((e) => e.includes('m2g_task_meta'))).toBe(true);
    });
  });
});
