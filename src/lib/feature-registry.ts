import { isFeatureEnabled } from './feature-flags';
import type { RuneGlyphName } from '../components/RuneGlyph';
/**
 * LifeOS Feature Registry — Single source of truth for navigation.
 *
 * Both Sidebar and MobileNav consume this registry so adding/removing
 * a feature only requires a change here.
 */

export type SidebarGroupId = 'character' | 'personality' | 'values';

export const SIDEBAR_GROUPS: { id: SidebarGroupId; label: string }[] = [
  { id: 'character', label: 'Character' },
  { id: 'personality', label: 'Personality' },
  { id: 'values', label: 'Values' },
];

export interface FeatureModule {
  id: string;
  name: string;
  route: string;
  icon: string;               // Lucide fallback icon name
  glyph?: RuneGlyphName;      // Sacred geometry RuneGlyph icon name (v1.50.99 parity)
  color: string;
  enabled: boolean;
  requiresAuth: boolean;
  showInSidebar: boolean;
  showInMobileNav: boolean;
  mobileNavGroup?: 'main' | 'more-life' | 'more-growth';
  sidebarGroup?: SidebarGroupId;
  sidebarOrder: number;
  mobileNavOrder: number;
  /**
   * Progressive disclosure: if set, this feature is hidden until the user
   * has completed onboarding AND used the app for at least N days.
   * 0 = always visible (default), 1 = show after onboarding, 3+ = delayed.
   */
  revealAfterDays?: number;
}

const FEATURES: FeatureModule[] = [
  {
    id: 'dashboard',
    name: 'Today',
    route: '/',
    icon: 'LayoutDashboard',
    glyph: 'today',
    color: '#00D4FF',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'main',
    sidebarOrder: 0,
    mobileNavOrder: 0,
  },
  {
    id: 'schedule',
    name: 'Schedule',
    route: '/schedule',
    icon: 'Calendar',
    glyph: 'schedule',
    color: '#A855F7',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'main',
    sidebarOrder: 1,
    mobileNavOrder: 1,
  },
  {
    id: 'goals',
    name: 'Goals',
    route: '/goals',
    icon: 'Target',
    glyph: 'goals',
    color: '#39FF14',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'main',
    sidebarGroup: 'values',
    sidebarOrder: 2,
    mobileNavOrder: 2,
  },
  {
    id: 'habits',
    name: 'Habits',
    route: '/habits',
    icon: 'Flame',
    glyph: 'habits',
    color: '#F97316',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'main',
    sidebarGroup: 'values',
    sidebarOrder: 3,
    mobileNavOrder: 3,
  },
  {
    id: 'finances',
    name: 'Finances',
    route: '/finances',
    icon: 'Wallet',
    glyph: 'finance',
    color: '#FACC15',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-life',
    sidebarGroup: 'values',
    sidebarOrder: 4,
    mobileNavOrder: 5,
  },
  {
    id: 'health',
    name: 'Health',
    route: '/health',
    icon: 'Heart',
    glyph: 'health',
    color: '#F43F5E',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-life',
    sidebarGroup: 'values',
    sidebarOrder: 5,
    mobileNavOrder: 4,
  },
  {
    id: 'social',
    name: 'Social',
    route: '/social',
    icon: 'Users',
    glyph: 'social',
    color: '#06B6D4',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-life',
    sidebarGroup: 'personality',
    sidebarOrder: 6,
    mobileNavOrder: 6,
  },
  {
    id: 'character',
    name: 'Character',
    route: '/character',
    icon: 'Swords',
    glyph: 'character',
    color: '#D4AF37',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'character',
    sidebarOrder: 7,
    mobileNavOrder: 7,
    revealAfterDays: 1, // Show after 1 day of use
  },
  {
    id: 'reflect',
    name: 'Reflect',
    route: '/reflect',
    icon: 'BookOpen',
    glyph: 'reflect',
    color: '#EC4899',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'personality',
    sidebarOrder: 8,
    mobileNavOrder: 8,
  },
  {
    id: 'academy',
    name: 'Academy',
    route: '/academy',
    icon: 'GraduationCap',
    glyph: 'academy',
    color: '#00D4FF',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'character',
    sidebarOrder: 9,
    mobileNavOrder: 9,
    revealAfterDays: 2, // Show after 2 days
  },
  {
    id: 'lessons',
    name: "Teddy's Lessons",
    route: '/lessons',
    icon: 'Music',
    glyph: 'rituals',
    color: '#FFD700',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'character',
    sidebarOrder: 10,
    mobileNavOrder: 10,
    revealAfterDays: 3, // Show after 3 days
  },
  {
    id: 'replicator',
    name: 'Replicator',
    route: '/replicator',
    icon: 'Package',
    glyph: 'bereket',
    color: '#10B981',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-life',
    sidebarGroup: 'values',
    sidebarOrder: 11,
    mobileNavOrder: 11,
    revealAfterDays: 2, // Show after 2 days
  },
  {
    id: 'sage',
    name: 'Holy Sage',
    route: '/sage',
    icon: 'Sparkles',
    glyph: 'selam',
    color: '#C084FC',
    enabled: true,
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'personality',
    sidebarOrder: 12,
    mobileNavOrder: 12,
    revealAfterDays: 0, // Always visible — the oracle is for everyone
  },
  {
    id: 'm2g',
    name: 'M2G-I 6.1',
    route: '/m2g',
    icon: 'Compass',
    glyph: 'menged',
    color: '#D4AF37',
    get enabled() {
      return isFeatureEnabled('m2g');
    },
    requiresAuth: true,
    showInSidebar: true,
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarGroup: 'character',
    sidebarOrder: 13,
    mobileNavOrder: 13,
  },
  {
    id: 'settings',
    name: 'Settings',
    route: '/settings',
    icon: 'Settings',
    color: '#64748B',
    enabled: true,
    requiresAuth: true,
    showInSidebar: false,  // Settings is in sidebar footer, not main nav
    showInMobileNav: true,
    mobileNavGroup: 'more-growth',
    sidebarOrder: 99,
    mobileNavOrder: 9,
  },
];

/** Get nav features for a given surface, sorted by appropriate order. */
export function getNavFeatures(surface: 'sidebar' | 'mobile', accountAgeDays?: number): FeatureModule[] {
  const key = surface === 'sidebar' ? 'showInSidebar' : 'showInMobileNav';
  const orderKey = surface === 'sidebar' ? 'sidebarOrder' : 'mobileNavOrder';
  const days = accountAgeDays ?? Infinity; // If unknown, show all (for existing users)
  return FEATURES
    .filter(f => f.enabled && f[key])
    .filter(f => {
      // Progressive disclosure: hide features that require more account age
      if (f.revealAfterDays && f.revealAfterDays > 0) {
        return days >= f.revealAfterDays;
      }
      return true;
    })
    .sort((a, b) => a[orderKey] - b[orderKey]);
}

/** Top-level ungrouped sidebar features. */
export function getUngroupedSidebarFeatures(accountAgeDays?: number): FeatureModule[] {
  return getNavFeatures('sidebar', accountAgeDays).filter(f => !f.sidebarGroup);
}

/** Grouped sidebar sections matching Domain pillars (Character, Personality, Values). */
export function getGroupedSidebarFeatures(accountAgeDays?: number): { id: SidebarGroupId; label: string; items: FeatureModule[] }[] {
  const features = getNavFeatures('sidebar', accountAgeDays);
  return SIDEBAR_GROUPS
    .map(g => ({ ...g, items: features.filter(f => f.sidebarGroup === g.id) }))
    .filter(g => g.items.length > 0);
}

/** Main tab bar items for mobile nav. */
export function getMobileMainTabs(accountAgeDays?: number): FeatureModule[] {
  const days = accountAgeDays ?? Infinity;
  return FEATURES
    .filter(f => f.enabled && f.showInMobileNav && f.mobileNavGroup === 'main')
    .filter(f => !f.revealAfterDays || days >= f.revealAfterDays)
    .sort((a, b) => a.mobileNavOrder - b.mobileNavOrder);
}

/** "More" menu groups for mobile nav. */
export function getMobileMoreGroups(accountAgeDays?: number): { life: FeatureModule[]; growth: FeatureModule[] } {
  const days = accountAgeDays ?? Infinity;
  const more = FEATURES.filter(f => f.enabled && f.showInMobileNav && f.mobileNavGroup?.startsWith('more-'))
    .filter(f => !f.revealAfterDays || days >= f.revealAfterDays);
  return {
    life: more.filter(f => f.mobileNavGroup === 'more-life').sort((a, b) => a.mobileNavOrder - b.mobileNavOrder),
    growth: more.filter(f => f.mobileNavGroup === 'more-growth').sort((a, b) => a.mobileNavOrder - b.mobileNavOrder),
  };
}
