/**
 * M2G-I 6.1 Zustand Store
 * Manages M2G settings, operational mode, kernel status and local state.
 */

import { create } from 'zustand';
import { isFeatureEnabled } from '../lib/feature-flags';
import { DEFAULT_M2G_CONFIG } from '../lib/m2g/config';
import type {
  OperationalMode,
  KernelStatus,
  NarrativeMode,
  M2GConfig,
  M2GDailyLog,
  M2GSettings,
} from '../lib/m2g/types';

interface M2GState {
  enabled: boolean;
  phase: number;
  mode: OperationalMode;
  kernelStatus: KernelStatus;
  narrativeMode: NarrativeMode;
  config: M2GConfig;
  dailyLog: M2GDailyLog | null;
  settings: M2GSettings | null;

  // Actions
  setMode: (mode: OperationalMode) => void;
  setKernelStatus: (status: KernelStatus) => void;
  setNarrativeMode: (mode: NarrativeMode) => void;
  updateConfig: (updates: Partial<M2GConfig>) => void;
  setDailyLog: (log: M2GDailyLog) => void;
  initSettings: (settings: M2GSettings) => void;
}

const STORAGE_KEY = 'm2g_store_state_v1';

function loadPersistedState(): Partial<M2GState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback gracefully
  }
  return {};
}

function persistState(state: Partial<M2GState>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore localStorage errors
  }
}

const initial = loadPersistedState();

export const useM2GStore = create<M2GState>((set, get) => ({
  enabled: isFeatureEnabled('m2g'),
  phase: initial.phase ?? 0,
  mode: initial.mode ?? 'normal',
  kernelStatus: initial.kernelStatus ?? 'none',
  narrativeMode: initial.narrativeMode ?? 'painel',
  config: { ...DEFAULT_M2G_CONFIG, ...initial.config },
  dailyLog: initial.dailyLog ?? null,
  settings: initial.settings ?? null,

  setMode: (mode) => {
    set({ mode });
    persistState({ mode });
  },

  setKernelStatus: (kernelStatus) => {
    set({ kernelStatus });
    persistState({ kernelStatus });
  },

  setNarrativeMode: (narrativeMode) => {
    set({ narrativeMode });
    persistState({ narrativeMode });
  },

  updateConfig: (updates) => {
    const newConfig = { ...get().config, ...updates };
    set({ config: newConfig });
    persistState({ config: newConfig });
  },

  setDailyLog: (dailyLog) => {
    set({ dailyLog });
    persistState({ dailyLog });
  },

  initSettings: (settings) => {
    set({
      settings,
      phase: settings.phase,
      mode: settings.mode,
      narrativeMode: settings.narrative_mode,
      config: { ...DEFAULT_M2G_CONFIG, ...settings.config },
    });
    persistState({ settings });
  },
}));
