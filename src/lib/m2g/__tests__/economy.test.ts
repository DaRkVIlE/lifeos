import { describe, it, expect } from 'vitest';
import {
  computeXp,
  missionXp,
  levelFromXp,
  bossBonus,
  splitXp,
  computeRp,
  missionRp,
  engineeringCredit,
  shopPrice,
  PROHIBITED_SHOP_CATEGORIES,
  validateShopCategory,
  assertScale,
} from '../economy';

describe('Story E1.2: Motor Matemático de XP, RP, Níveis e Preços', () => {
  describe('9.1 Vetores Formais de XP — computeXp(D, U, F)', () => {
    const vectors = [
      { d: 10, u: 10, f: 10, expected: 1, label: 'Mínimo absoluto (item 23)' },
      { d: 100, u: 100, f: 70, expected: 170, label: 'Máximo com salvaguarda 70 (item 23)' },
      { d: 100, u: 100, f: 100, expected: 170, label: 'F efetivo limitado a 70 (INV-06)' },
      { d: 10, u: 20, f: 30, expected: 3, label: 'item 23' },
      { d: 30, u: 40, f: 50, expected: 18, label: 'item 23' },
      { d: 60, u: 60, f: 50, expected: 54, label: 'item 23' },
      { d: 70, u: 60, f: 70, expected: 71, label: 'item 23' },
      { d: 80, u: 90, f: 60, expected: 115, label: 'item 23' },
      { d: 20, u: 30, f: 30, expected: 8, label: 'item 27' },
      { d: 50, u: 50, f: 40, expected: 35, label: 'item 27' },
      { d: 30, u: 40, f: 40, expected: 17, label: 'item 27' },
      { d: 30, u: 30, f: 30, expected: 12, label: 'item 27' },
      { d: 30, u: 30, f: 20, expected: 11, label: 'perk P1 (56.1)' },
      { d: 40, u: 30, f: 30, expected: 16, label: 'perk P2' },
      { d: 50, u: 40, f: 40, expected: 28, label: 'perk P3' },
      { d: 60, u: 40, f: 50, expected: 36, label: 'perk P4' },
      { d: 70, u: 50, f: 50, expected: 53, label: 'perk P5 (half-up: 52.5 -> 53)' },
      { d: 80, u: 50, f: 60, expected: 64, label: 'perk P6' },
    ];

    vectors.forEach(({ d, u, f, expected, label }) => {
      it(`D=${d}, U=${u}, F=${f} deve resultar em XP=${expected} (${label})`, () => {
        expect(computeXp(d, u, f)).toBe(expected);
        expect(missionXp(d, u, f)).toBe(expected);
      });
    });

    it('deve rejeitar valores fora da escala 10..100 ou não inteiros', () => {
      expect(() => computeXp(9, 50, 50)).toThrow();
      expect(() => computeXp(101, 50, 50)).toThrow();
      expect(() => computeXp(50, 5, 50)).toThrow();
      expect(() => computeXp(50, 50, 105)).toThrow();
      expect(() => computeXp(50.5, 50, 50)).toThrow();
      expect(() => computeXp(NaN, 50, 50)).toThrow();
      expect(() => computeXp(50, Infinity, 50)).toThrow();
    });

    it('monotonicidade estrita: aumentar D, U ou F nunca diminui XP', () => {
      const steps = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
      for (let i = 0; i < steps.length - 1; i++) {
        expect(computeXp(steps[i + 1], 50, 50)).toBeGreaterThanOrEqual(computeXp(steps[i], 50, 50));
        expect(computeXp(50, steps[i + 1], 50)).toBeGreaterThanOrEqual(computeXp(50, steps[i], 50));
        expect(computeXp(50, 50, steps[i + 1])).toBeGreaterThanOrEqual(computeXp(50, 50, steps[i]));
      }
    });
  });

  describe('9.2 Progressão de Níveis — levelFromXp', () => {
    const base100 = [
      { xp: 99, expected: 0 },
      { xp: 100, expected: 1 },
      { xp: 900, expected: 3 },
      { xp: 2500, expected: 5 },
      { xp: 10000, expected: 10 },
      { xp: 22500, expected: 15 },
      { xp: 40000, expected: 20 },
    ];

    base100.forEach(({ xp, expected }) => {
      it(`Base 100: ${xp} XP deve ser Nível ${expected}`, () => {
        expect(levelFromXp(xp, 100)).toBe(expected);
      });
    });

    const base50 = [
      { xp: 49, expected: 0 },
      { xp: 50, expected: 1 },
      { xp: 450, expected: 3 },
      { xp: 1250, expected: 5 },
      { xp: 3200, expected: 8 },
      { xp: 7200, expected: 12 },
      { xp: 12800, expected: 16 },
    ];

    base50.forEach(({ xp, expected }) => {
      it(`Base 50: ${xp} XP deve ser Nível ${expected}`, () => {
        expect(levelFromXp(xp, 50)).toBe(expected);
      });
    });

    it('XP negativo ou zero deve resultar em nível 0', () => {
      expect(levelFromXp(0, 100)).toBe(0);
      expect(levelFromXp(-100, 100)).toBe(0);
    });
  });

  describe('9.3 Cálculo de RP — computeRp', () => {
    it('sem mãe, diária, qualquer XP vale 1 RP', () => {
      expect(computeRp({ xp: 10, isDaily: true, hasParent: false })).toBe(1);
      expect(computeRp({ xp: 170, isDaily: true, hasParent: false })).toBe(1);
    });

    it('filha diária ou semanal, qualquer XP vale 1 RP', () => {
      expect(computeRp({ xp: 5, isDaily: true, hasParent: true })).toBe(1);
      expect(computeRp({ xp: 100, isDaily: false, isWeekly: true, hasParent: true })).toBe(1);
    });

    it('sem mãe, não diária: faixas 30/70/120', () => {
      expect(computeRp({ xp: 30, isDaily: false, hasParent: false })).toBe(5);
      expect(computeRp({ xp: 31, isDaily: false, hasParent: false })).toBe(10);
      expect(computeRp({ xp: 70, isDaily: false, hasParent: false })).toBe(10);
      expect(computeRp({ xp: 71, isDaily: false, hasParent: false })).toBe(25);
      expect(computeRp({ xp: 120, isDaily: false, hasParent: false })).toBe(25);
      expect(computeRp({ xp: 121, isDaily: false, hasParent: false })).toBe(50);
    });

    it('filha, não diária nem semanal: faixas 50/90/140', () => {
      expect(computeRp({ xp: 50, isDaily: false, isWeekly: false, hasParent: true })).toBe(5);
      expect(computeRp({ xp: 51, isDaily: false, isWeekly: false, hasParent: true })).toBe(10);
      expect(computeRp({ xp: 90, isDaily: false, isWeekly: false, hasParent: true })).toBe(10);
      expect(computeRp({ xp: 91, isDaily: false, isWeekly: false, hasParent: true })).toBe(25);
      expect(computeRp({ xp: 140, isDaily: false, isWeekly: false, hasParent: true })).toBe(25);
      expect(computeRp({ xp: 141, isDaily: false, isWeekly: false, hasParent: true })).toBe(50);
    });

    it('conclusão de épico em raiz rende 100 RP', () => {
      expect(computeRp({ xp: 0, isDaily: false, hasParent: false, isEpicCompletion: true })).toBe(100);
    });

    it('missão-filha marcada como conclusão de épico LANÇA ERRO (INV-09)', () => {
      expect(() =>
        computeRp({ xp: 50, isDaily: false, hasParent: true, isEpicCompletion: true })
      ).toThrow(/INV-09/);
    });
  });

  describe('9.4 Preços da Loja — shopPrice', () => {
    const shopVectors = [
      { cost: 80, type: 'I' as const, stock: 1, expected: 40 },
      { cost: 150, type: 'II' as const, stock: 1, expected: 150 },
      { cost: 60, type: 'III' as const, stock: 4, expected: 15 },
      { cost: 200, type: 'IV' as const, stock: 1, expected: 400 },
      { cost: 120, type: 'IV' as const, stock: 1, expected: 240 },
      { cost: 39.9, type: 'III' as const, stock: 1, expected: 40 }, // arredonda para 40
      { cost: 118.98, type: 'III' as const, stock: 1, expected: 120 }, // arredonda para 120
    ];

    shopVectors.forEach(({ cost, type, stock, expected }) => {
      it(`Custo R$ ${cost}, Tipo ${type}, Estoque ${stock} deve custar ${expected} RP`, () => {
        expect(shopPrice(cost, type, stock)).toBe(expected);
      });
    });

    it('deve lançar erro para estoque menor ou igual a zero', () => {
      expect(() => shopPrice(100, 'I', 0)).toThrow();
      expect(() => shopPrice(100, 'I', -1)).toThrow();
    });

    it('deve lançar erro para custo em reais não positivo', () => {
      expect(() => shopPrice(0, 'I', 1)).toThrow();
      expect(() => shopPrice(-50, 'I', 1)).toThrow();
    });
  });

  describe('9.5 Bônus, Divisão de Atributos, Engenharia e Invariantes', () => {
    it('bossBonus (25% half-up)', () => {
      expect(bossBonus(54)).toBe(14); // 54 * 0.25 = 13.5 -> 14
      expect(bossBonus(71)).toBe(18); // 71 * 0.25 = 17.75 -> 18
      expect(bossBonus(8)).toBe(2);   // 8 * 0.25 = 2.0 -> 2
      expect(bossBonus(0)).toBe(0);
    });

    it('splitXp preserva soma exata (INV-07)', () => {
      const splitWithSecondary = splitXp(54, true);
      expect(splitWithSecondary.primary).toBe(38);
      expect(splitWithSecondary.secondary).toBe(16);
      expect(splitWithSecondary.primary + splitWithSecondary.secondary).toBe(54);

      const splitWithoutSecondary = splitXp(54, false);
      expect(splitWithoutSecondary.primary).toBe(54);
      expect(splitWithoutSecondary.secondary).toBe(0);

      // Property test: conservação total de XP em 0..200
      for (let xp = 0; xp <= 200; xp++) {
        const s = splitXp(xp, true);
        expect(s.primary + s.secondary).toBe(xp);
      }
    });

    it('engineeringCredit: teto semanal de 25% e máx 2 diárias', () => {
      // Semana com 120 de XP não engenharia e 0 creditado: teto = 120/3 = 40
      expect(engineeringCredit(55, 120, 0, 0)).toBe(40);
      expect(engineeringCredit(25, 120, 0, 0)).toBe(25);

      // Terceira missão de engenharia no dia deve zerar
      expect(engineeringCredit(50, 120, 0, 2)).toBe(0);
      expect(engineeringCredit(50, 120, 0, 3)).toBe(0);

      // Se teto já atingido
      expect(engineeringCredit(50, 120, 40, 0)).toBe(0);
    });

    it('INV-05: categorias proibidas na loja devem ser rejeitadas', () => {
      expect(PROHIBITED_SHOP_CATEGORIES.length).toBe(10);

      for (const cat of PROHIBITED_SHOP_CATEGORIES) {
        expect(() => validateShopCategory(cat)).toThrow(/INV-05/);
        expect(() => validateShopCategory(`  ${cat.toUpperCase()}  `)).toThrow(/INV-05/);
      }

      // Categoria permitida não deve lançar
      expect(() => validateShopCategory('livro')).not.toThrow();
      expect(() => validateShopCategory('software')).not.toThrow();
    });
  });
});
