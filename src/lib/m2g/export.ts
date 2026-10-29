/**
 * M2G-I 6.1 (R3) Data Export & Backup Tool
 * Generates structured, offline-first backups of all M2G satellite tables.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Itens 40.3, 51)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seção 8.5 & Seção 10 - E1.9)
 * Invariantes: INV-12, INV-20
 */

import type {
  M2GSettings,
  M2GTaskMeta,
  M2GXpLedgerEntry,
  M2GDailyLog,
  M2GKernelEvent,
} from './types';

export interface M2GExportPayload {
  _meta: {
    schema_version: string;
    doctrine_version: string;
    export_date: string;
    app_version: string;
    tables_included: string[];
    altar_sanitized: boolean;
  };
  m2g_settings: M2GSettings[];
  m2g_task_meta: M2GTaskMeta[];
  m2g_xp_ledger: M2GXpLedgerEntry[];
  m2g_daily_log: M2GDailyLog[];
  m2g_kernel_events: M2GKernelEvent[];
}

export interface M2GExportOptions {
  excludeAltar?: boolean;
  maskUserId?: boolean;
  indent?: number;
}

export interface ValidationExportResult {
  valid: boolean;
  errors: string[];
}

/**
 * Filter out or sanitize Altar items and personal credentials according to INV-12 & INV-20
 */
export function sanitizeM2GData(
  payload: Omit<M2GExportPayload, '_meta'>,
  options: M2GExportOptions = {}
): Omit<M2GExportPayload, '_meta'> {
  const excludeAltar = options.excludeAltar ?? true;
  const maskUserId = options.maskUserId ?? false;

  // Filter tasks: remove altar tasks if requested
  const sanitizedTasks = payload.m2g_task_meta
    .filter((task) => {
      if (excludeAltar && task.region_key === 'altar') {
        return false;
      }
      return true;
    })
    .map((task) => ({
      ...task,
      user_id: maskUserId ? '[REDACTED]' : task.user_id,
    }));

  // Daily log: if excludeAltar, sanitize micro_journal and altar floor values if sensitive
  const sanitizedLogs = payload.m2g_daily_log.map((log) => {
    const copy = { ...log };
    if (maskUserId) copy.user_id = '[REDACTED]';
    if (excludeAltar && copy.pisos) {
      // Preserve boolean completion without leaking personal spiritual content
      copy.micro_journal = copy.micro_journal ? '[MICRO_JOURNAL_REDACTED]' : '';
    }
    return copy;
  });

  const sanitizedLedger = payload.m2g_xp_ledger.map((entry) => ({
    ...entry,
    user_id: maskUserId ? '[REDACTED]' : entry.user_id,
  }));

  const sanitizedSettings = payload.m2g_settings.map((s) => ({
    ...s,
    user_id: maskUserId ? '[REDACTED]' : s.user_id,
  }));

  const sanitizedEvents = payload.m2g_kernel_events.map((e) => ({
    ...e,
    user_id: maskUserId ? '[REDACTED]' : e.user_id,
  }));

  return {
    m2g_settings: sanitizedSettings,
    m2g_task_meta: sanitizedTasks,
    m2g_xp_ledger: sanitizedLedger,
    m2g_daily_log: sanitizedLogs,
    m2g_kernel_events: sanitizedEvents,
  };
}

/**
 * Build consolidated JSON backup
 */
export function buildM2GJsonExport(
  data: Omit<M2GExportPayload, '_meta'>,
  options: M2GExportOptions = {}
): string {
  const sanitized = sanitizeM2GData(data, options);
  const payload: M2GExportPayload = {
    _meta: {
      schema_version: '1.0.0',
      doctrine_version: '6.1.0-R3',
      export_date: new Date().toISOString(),
      app_version: '1.19.78',
      tables_included: [
        'm2g_settings',
        'm2g_task_meta',
        'm2g_xp_ledger',
        'm2g_daily_log',
        'm2g_kernel_events',
      ],
      altar_sanitized: options.excludeAltar ?? true,
    },
    ...sanitized,
  };

  return JSON.stringify(payload, null, options.indent ?? 2);
}

/**
 * Build consolidated CSV backup for tabular spreadsheets
 */
export function buildM2GCsvExport(
  data: Omit<M2GExportPayload, '_meta'>,
  options: M2GExportOptions = {}
): string {
  const sanitized = sanitizeM2GData(data, options);
  const sections: string[] = [];

  for (const [table, rows] of Object.entries(sanitized)) {
    if (!rows || rows.length === 0) continue;
    let sectionStr = `=== ${table.toUpperCase()} ===\n`;
    const firstRow = rows[0] as Record<string, unknown>;
    const headers = Object.keys(firstRow);
    sectionStr += headers.join(',') + '\n';

    for (const row of rows) {
      const record = row as Record<string, unknown>;
      const values = headers.map((h) => {
        const val = record[h];
        if (val === null || val === undefined) return '';
        const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
        return str.includes(',') || str.includes('"') || str.includes('\n')
          ? `"${str.replace(/"/g, '""')}"`
          : str;
      });
      sectionStr += values.join(',') + '\n';
    }
    sections.push(sectionStr.trim());
  }

  return sections.join('\n\n');
}

/**
 * Validate backup JSON file integrity
 */
export function validateM2GExportPayload(jsonStr: string): ValidationExportResult {
  const errors: string[] = [];
  try {
    const parsed = JSON.parse(jsonStr);

    if (!parsed._meta) {
      errors.push('Metadados ausentes (_meta).');
    } else {
      if (!parsed._meta.schema_version) errors.push('Versão de schema não especificada.');
      if (!parsed._meta.doctrine_version) errors.push('Versão de doutrina não especificada.');
      if (!parsed._meta.export_date) errors.push('Data de exportação ausente.');
    }

    const requiredTables = [
      'm2g_settings',
      'm2g_task_meta',
      'm2g_xp_ledger',
      'm2g_daily_log',
      'm2g_kernel_events',
    ];

    for (const table of requiredTables) {
      if (!Array.isArray(parsed[table])) {
        errors.push(`Tabela obrigatória ausente ou em formato inválido: ${table}`);
      }
    }
  } catch (err) {
    errors.push(`Falha de parsing JSON: ${(err as Error).message}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Browser file download helper
 */
export function downloadM2GFile(
  content: string,
  format: 'json' | 'csv',
  date = new Date()
): void {
  const dateStr = date.toISOString().slice(0, 10);
  const filename = `lifeos-m2g-backup-${dateStr}.${format}`;
  const mimeType = format === 'json' ? 'application/json' : 'text/csv';

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
