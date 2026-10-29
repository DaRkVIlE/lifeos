import { describe, it, expect, beforeEach } from 'vitest';
import { featureFlags, isFeatureEnabled, setFeatureFlag } from '../../feature-flags';
import { DEFAULT_M2G_CONFIG, M2G_ATTRIBUTES, RULER_LABELS } from '../config';
import { getNavFeatures } from '../../feature-registry';
import { useM2GStore } from '../../../stores/useM2GStore';

describe('Story E1.1: M2G Feature Flag, Configuration & Isolation', () => {
  beforeEach(() => {
    // Reset flag to true for test suite baseline
    setFeatureFlag('m2g', true);
  });

  describe('AC1: Feature Flag Behavior', () => {
    it('should allow reading and modifying the m2g feature flag', () => {
      setFeatureFlag('m2g', true);
      expect(isFeatureEnabled('m2g')).toBe(true);

      setFeatureFlag('m2g', false);
      expect(isFeatureEnabled('m2g')).toBe(false);
    });
  });

  describe('AC2: Doctrine Item 51 Parameters & Core Config', () => {
    it('should have exact Item 51 doctrine default parameters', () => {
      expect(DEFAULT_M2G_CONFIG.xpBase).toBe(100);
      expect(DEFAULT_M2G_CONFIG.fearThresholdForDivision).toBe(70);
      expect(DEFAULT_M2G_CONFIG.maxEngineeringTasksPerDay).toBe(2);
      expect(DEFAULT_M2G_CONFIG.engineeringXpCapPercent).toBe(25);
      expect(DEFAULT_M2G_CONFIG.archiveInactiveSkillDays).toBe(60);
      expect(DEFAULT_M2G_CONFIG.maxActiveSkillsPhase1).toBe(8);
      expect(DEFAULT_M2G_CONFIG.maxActiveSkillsPhase3).toBe(10);
      expect(DEFAULT_M2G_CONFIG.purchaseWaitHoursAboveLimit).toBe(48);
      expect(DEFAULT_M2G_CONFIG.purchaseLimitBRL).toBe(200);
      expect(DEFAULT_M2G_CONFIG.intrinsicRpMode).toBe('conservative');
    });

    it('should define the 6 core attributes (INT, SENSE, AGI, STR, VIT, WILL)', () => {
      expect(M2G_ATTRIBUTES).toEqual(['INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL']);
    });

    it('should have 10-step rulers (10 to 100) for Difficulty, Urgency, and Fear', () => {
      const steps = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
      for (const step of steps) {
        expect(RULER_LABELS.difficulty[step as keyof typeof RULER_LABELS.difficulty]).toBeDefined();
        expect(RULER_LABELS.urgency[step as keyof typeof RULER_LABELS.urgency]).toBeDefined();
        expect(RULER_LABELS.fear[step as keyof typeof RULER_LABELS.fear]).toBeDefined();
      }
    });
  });

  describe('AC3 & AC5: Navigation Isolation via Feature Registry', () => {
    it('should include /m2g in sidebar nav features when flag is enabled', () => {
      setFeatureFlag('m2g', true);
      const nav = getNavFeatures('sidebar');
      const m2gNav = nav.find((item) => item.id === 'm2g');
      expect(m2gNav).toBeDefined();
      expect(m2gNav?.route).toBe('/m2g');
      expect(m2gNav?.icon).toBe('Compass');
    });

    it('should exclude /m2g completely from sidebar when flag is disabled (AC5)', () => {
      setFeatureFlag('m2g', false);
      const nav = getNavFeatures('sidebar');
      const m2gNav = nav.find((item) => item.id === 'm2g');
      expect(m2gNav).toBeUndefined();
    });
  });

  describe('AC4: Zustand Store useM2GStore', () => {
    it('should initialize store with default values', () => {
      const state = useM2GStore.getState();
      expect(state.phase).toBe(0);
      expect(state.mode).toBe('normal');
      expect(state.kernelStatus).toBe('none');
      expect(state.config.xpBase).toBe(100);
    });

    it('should allow changing operational mode', () => {
      useM2GStore.getState().setMode('minimo');
      expect(useM2GStore.getState().mode).toBe('minimo');

      useM2GStore.getState().setMode('sobrev');
      expect(useM2GStore.getState().mode).toBe('sobrev');

      useM2GStore.getState().setMode('normal');
      expect(useM2GStore.getState().mode).toBe('normal');
    });

    it('should allow updating config parameters', () => {
      useM2GStore.getState().updateConfig({ purchaseLimitBRL: 250 });
      expect(useM2GStore.getState().config.purchaseLimitBRL).toBe(250);

      // Restore
      useM2GStore.getState().updateConfig({ purchaseLimitBRL: 200 });
      expect(useM2GStore.getState().config.purchaseLimitBRL).toBe(200);
    });
  });
});
