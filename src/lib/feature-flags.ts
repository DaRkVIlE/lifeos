/**
 * Feature Flags Configuration (DEVELOPMENT.md & M2G-I 6.1)
 *
 * Golden Rule 3:
 * - New features ship behind flags in src/lib/feature-flags.ts
 * - Default: OFF in production, ON in development
 * - Flip on when feature is tested and ready
 * - Existing users never see half-built features
 *
 * Invariant INV-16:
 * - Everything related to M2G is behind the flag `m2g`, default OFF in production.
 */

export interface FeatureFlags {
  m2g: boolean;
  [key: string]: boolean;
}

const envM2G = import.meta.env.VITE_FEATURE_M2G;

export const featureFlags: FeatureFlags = {
  // Default: OFF in production, ON in development mode unless explicitly specified in env
  m2g: envM2G !== undefined ? envM2G === 'true' : Boolean(import.meta.env.DEV),
};

export function isFeatureEnabled(flag: keyof FeatureFlags): boolean {
  return Boolean(featureFlags[flag]);
}

export function setFeatureFlag(flag: keyof FeatureFlags, enabled: boolean): void {
  featureFlags[flag] = enabled;
}
