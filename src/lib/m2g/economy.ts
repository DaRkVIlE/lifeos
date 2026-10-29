/**
 * M2G-I 6.1 (R3) Deterministic Economy Engine
 * Pure mathematical functions for XP, RP, levels, and shop pricing.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Itens 22, 23, 24, 25, 26, 40, 51)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seções 8.2, 9.1 a 9.5)
 * Invariantes: INV-05, INV-06, INV-07, INV-08, INV-09, INV-11
 */

/**
 * Validates that D, U and F are integers within the 10..100 scale.
 */
export function assertScale(d: number, u: number, f: number): void {
  if (
    !Number.isFinite(d) ||
    !Number.isFinite(u) ||
    !Number.isFinite(f) ||
    !Number.isInteger(d) ||
    !Number.isInteger(u) ||
    !Number.isInteger(f) ||
    d < 10 ||
    d > 100 ||
    u < 10 ||
    u > 100 ||
    f < 10 ||
    f > 100
  ) {
    throw new Error(
      `Escala inválida: D, U e F devem ser inteiros entre 10 e 100. Recebido: D=${d}, U=${u}, F=${f}`
    );
  }
}

/**
 * Computes mission XP from Difficulty (D), Urgency (U), and Fear (F).
 * Formula: D * U * (100 + min(F, 70)) / 10,000, rounded half-up.
 *
 * INV-06: Fear cap at 70 prevents artificial anxiety farming.
 * Returns integer XP in range [1, 170].
 */
export function computeXp(d: number, u: number, f: number): number {
  assertScale(d, u, f);
  const fEff = Math.min(f, 70); // Salvaguarda do Medo (INV-06)
  const num = d * u * (100 + fEff); // máx: 100 * 100 * 170 = 1,700,000
  return Math.floor((num + 5000) / 10000); // half-up integer arithmetic
}

export const missionXp = computeXp;

/**
 * Computes Level from total cumulative XP.
 * Level n is the largest integer where n^2 * base <= XP.
 * base = 50 for attributes/skills/schools, base = 100 for general character.
 */
export function levelFromXp(xp: number, base: 50 | 100 = 100): number {
  if (xp < 0 || !Number.isFinite(xp)) return 0;
  let n = Math.floor(Math.sqrt(xp / base));
  while ((n + 1) * (n + 1) * base <= xp) n++;
  while (n > 0 && n * n * base > xp) n--;
  return n;
}

/**
 * Computes Boss completion bonus XP (25% of mission XP, half-up).
 */
export function bossBonus(xp: number): number {
  if (xp <= 0) return 0;
  return Math.floor((xp * 25 + 50) / 100);
}

/**
 * Splits XP between primary and optional secondary attribute.
 * Without secondary: 100% primary (primary: xp, secondary: 0).
 * With secondary: 70% primary, 30% secondary (half-up on primary).
 *
 * Invariant INV-07: primary + secondary strictly equals xp (no XP inflation or loss).
 */
export function splitXp(
  xp: number,
  hasSecondary: boolean
): { primary: number; secondary: number } {
  if (xp <= 0) return { primary: 0, secondary: 0 };
  if (!hasSecondary) return { primary: xp, secondary: 0 };

  const primary = Math.floor((xp * 70 + 50) / 100);
  return {
    primary,
    secondary: xp - primary,
  };
}

export interface RpCalculationInput {
  xp: number;
  isDaily: boolean;
  isWeekly?: boolean;
  hasParent: boolean;
  isEpicCompletion?: boolean;
}

/**
 * Computes RP reward based on task taxonomy and XP.
 *
 * Rules (Item 24 & Handoff 8.2):
 * - Epic completion (root task only): 100 RP.
 * - Epic completion on child task: Throws Error (INV-09).
 * - Root (no parent) daily: 1 RP.
 * - Root non-daily:
 *     XP <= 30: 5 RP
 *     XP <= 70: 10 RP
 *     XP <= 120: 25 RP
 *     XP > 120: 50 RP
 * - Child (has parent) daily or weekly: 1 RP.
 * - Child non-daily, non-weekly:
 *     XP <= 50: 5 RP
 *     XP <= 90: 10 RP
 *     XP <= 140: 25 RP
 *     XP > 140: 50 RP
 */
export function computeRp(input: RpCalculationInput): number {
  if (input.isEpicCompletion) {
    if (input.hasParent) {
      throw new Error('100 RP nunca para missão-filha (INV-09)');
    }
    return 100;
  }

  if (!input.hasParent) {
    if (input.isDaily) return 1;
    if (input.xp <= 30) return 5;
    if (input.xp <= 70) return 10;
    if (input.xp <= 120) return 25;
    return 50;
  }

  // Child task
  if (input.isDaily || input.isWeekly) return 1;
  if (input.xp <= 50) return 5;
  if (input.xp <= 90) return 10;
  if (input.xp <= 140) return 25;
  return 50;
}

export const missionRp = computeRp;

/**
 * Engineering XP weekly cap calculation (Item 25 & D-06).
 * Max 2 engineering tasks per day.
 * Engineering XP cannot exceed 25% of total weekly XP (eng <= non_eng / 3).
 * Zero retroactive adjustments (INV-11).
 */
export function engineeringCredit(
  raw: number,
  weekNonEngXp: number,
  weekEngCredited: number,
  engCountToday: number
): number {
  if (engCountToday >= 2) return 0; // Max 2 tasks per day
  const allowed = Math.max(0, Math.floor(weekNonEngXp / 3) - weekEngCredited);
  return Math.min(raw, allowed);
}

export type ShopItemType = 'I' | 'II' | 'III' | 'IV';

/**
 * Computes shop item price in RP from real currency cost and item tier.
 * Formula:
 * - Cost is rounded up to next ten (e.g. 39.90 -> 40, 118.98 -> 120).
 * - Multiplier 2 * mod: Type I = 1, Type II = 2, Type III = 2, Type IV = 4.
 * - Result: floor((cost * modTimes2 + stock) / (2 * stock)) [half-up in integers].
 */
export function shopPrice(
  costReais: number,
  type: ShopItemType,
  stock: number
): number {
  if (stock <= 0) throw new Error('O estoque deve ser maior que zero');
  if (costReais <= 0) throw new Error('O custo em reais deve ser positivo');

  const cost = Math.ceil(costReais / 10) * 10;
  const modTimes2: Record<ShopItemType, number> = {
    I: 1,   // mod 0.5 -> * 2 = 1
    II: 2,  // mod 1.0 -> * 2 = 2
    III: 2, // mod 1.0 -> * 2 = 2
    IV: 4,  // mod 2.0 -> * 2 = 4
  };

  const factor = modTimes2[type];
  return Math.floor((cost * factor + stock) / (2 * stock));
}

/**
 * Prohibited shop item categories (INV-05 & Item 26).
 * Basic biological needs and mental health support can NEVER be commercialized for RP.
 */
export const PROHIBITED_SHOP_CATEGORIES = [
  'sono',
  'descanso',
  'comida',
  'agua',
  'movimento',
  'luz',
  'pausa',
  'consulta_saude',
  'apoio_humano',
  'reforca_boss_ativo',
] as const;

export type ProhibitedCategory = (typeof PROHIBITED_SHOP_CATEGORIES)[number];

export function validateShopCategory(category: string): void {
  const norm = category.toLowerCase().trim();
  if (PROHIBITED_SHOP_CATEGORIES.includes(norm as ProhibitedCategory)) {
    throw new Error(
      `Violação de Invariante INV-05: Categoria '${category}' é proibida na Loja. Necessidades vitais e cuidados humanos nunca são recompensas artificiais.`
    );
  }
}
