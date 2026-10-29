/**
 * M2G-I 6.1 (R3) Core Type Definitions
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md
 * Handoff: HANDOFF_LIFEOS.md v1.7
 */

export type M2GAttribute = 'INT' | 'SENSE' | 'AGI' | 'STR' | 'VIT' | 'WILL';

export type OperationalMode = 'normal' | 'minimo' | 'sobrev';

export type KernelStatus = 'none' | 'yellow' | 'red' | 'g7';

export type NarrativeMode = 'painel' | 'neutro';

export type DifficultyRuler = 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
export type UrgencyRuler = 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
export type FearRuler = 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;

export interface M2GTaskMeta {
  task_id: string;
  user_id: string;
  d: DifficultyRuler;
  u: UrgencyRuler;
  f: FearRuler;
  d_initial: DifficultyRuler;
  u_initial: UrgencyRuler;
  f_initial: FearRuler;
  attr_primary: M2GAttribute;
  attr_secondary?: M2GAttribute | null;
  skills: string[];
  min_mission: string; // 2 to 12 minutes
  is_engineering: boolean;
  costs_floor: boolean;
  tags: string[];
  created_at?: string;
  updated_at?: string;
}

export type XpKind = 'mission' | 'boss_bonus' | 'care' | 'engineering';

export interface M2GXpLedgerEntry {
  id: string;
  user_id: string;
  task_id?: string | null;
  occurred_on: string; // YYYY-MM-DD
  kind: XpKind;
  xp: number;
  rp: number;
  attr_primary?: M2GAttribute | null;
  xp_primary: number;
  attr_secondary?: M2GAttribute | null;
  xp_secondary: number;
  created_at: string;
}

export interface M2GSettings {
  user_id: string;
  phase: number; // 0: baseline, 1: foundation, 2: citadel, 3: expansion, 4: continuous
  mode: OperationalMode;
  baseline_start: string | null; // YYYY-MM-DD
  xp_activated_at: string | null; // ISO timestamp, null until [GATE-H1]
  narrative_mode: NarrativeMode;
  config: M2GConfig;
  created_at?: string;
  updated_at?: string;
}

/**
 * Parameters from Item 51 of the Doctrine (sobrescritas dos parâmetros)
 */
export interface M2GConfig {
  xpBase: number;                           // default: 100
  fearThresholdForDivision: number;         // default: 70
  maxEngineeringTasksPerDay: number;        // default: 2
  engineeringXpCapPercent: number;          // default: 25
  archiveInactiveSkillDays: number;         // default: 60
  maxActiveSkillsPhase1: number;            // default: 8
  maxActiveSkillsPhase3: number;            // default: 10
  purchaseWaitHoursAboveLimit: number;      // default: 48
  purchaseLimitBRL: number;                 // default: 200 (D-04)
  intrinsicRpMode: 'conservative' | 'part12'; // default: 'conservative' (D-23)
  crisisTextHash: string;                   // SHA-256 hash for INV-17 integrity
}

export interface M2GDailyLog {
  id: string;
  user_id: string;
  date: string; // YYYY-MM-DD
  clima: number; // 1 to 10
  bioma: string;
  sleep_hours: number;
  water_liters: number;
  movement_minutes: number;
  reading_minutes: number;
  prayer_completed: boolean;
  zero_alcohol: boolean;
  pisos_completed_count: number;
  mode: OperationalMode;
  kernel_status: KernelStatus;
  journal_short?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CognitiveSnapshot {
  kernel_status: KernelStatus;
  mode: OperationalMode;
  clima: number;
  pisos_completed: number;
  total_pisos: number;
  overall_level: number;
  attr_levels: Record<M2GAttribute, number>;
  active_mission_title?: string;
  min_mission?: string;
  active_boss_count: number;
  highest_threat_level: number;
  narrative_mode: NarrativeMode;
}
