import { describe, it, expect } from 'vitest';
import {
  validateMissionInput,
  validateRecalibration,
  parseMinMissionMinutes,
} from '../mission-validator';

describe('Story E1.4: Validação de Missão M2G, Réguas e Invariantes', () => {
  const baseValidInput = {
    task_id: 'task-123',
    user_id: 'user-456',
    d: 30 as const,
    u: 40 as const,
    f: 30 as const,
    attr_primary: 'INT' as const,
    min_mission: '5 min',
    is_engineering: false,
    costs_floor: false,
  };

  describe('AC1: Validação de Escala D, U, F (10 a 100)', () => {
    it('deve aceitar passos válidos de 10 a 100', () => {
      const res = validateMissionInput(baseValidInput);
      expect(res.valid).toBe(true);
      expect(res.errors).toHaveLength(0);
    });

    it('deve rejeitar valores fora da escala de 10 a 100', () => {
      const res = validateMissionInput({ ...baseValidInput, d: 5 as any });
      expect(res.valid).toBe(false);
      expect(res.errors[0]).toContain('Dificuldade (D)');
    });
  });

  describe('AC2: Atributos Primário e Secundário', () => {
    it('deve exigir atributo primário canônico', () => {
      const res = validateMissionInput({ ...baseValidInput, attr_primary: undefined as any });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('Atributo primário'))).toBe(true);
    });

    it('deve aceitar secundário opcional válido diferente do primário', () => {
      const res = validateMissionInput({ ...baseValidInput, attr_secondary: 'WILL' });
      expect(res.valid).toBe(true);
    });

    it('deve rejeitar atributo secundário idêntico ao primário', () => {
      const res = validateMissionInput({ ...baseValidInput, attr_primary: 'INT', attr_secondary: 'INT' });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('não pode ser idêntico'))).toBe(true);
    });
  });

  describe('AC3: Missão Mínima Inegociável (2 a 12 min)', () => {
    it('deve analisar minutos corretamente com várias notações', () => {
      expect(parseMinMissionMinutes('5 min')).toBe(5);
      expect(parseMinMissionMinutes('12m')).toBe(12);
      expect(parseMinMissionMinutes('2 minutos')).toBe(2);
      expect(parseMinMissionMinutes('invalid')).toBeNull();
    });

    it('deve aceitar durações entre 2 e 12 minutos', () => {
      expect(validateMissionInput({ ...baseValidInput, min_mission: '2 min' }).valid).toBe(true);
      expect(validateMissionInput({ ...baseValidInput, min_mission: '12 min' }).valid).toBe(true);
    });

    it('deve rejeitar micro-missões menores que 2 min ou maiores que 12 min', () => {
      const tooShort = validateMissionInput({ ...baseValidInput, min_mission: '1 min' });
      expect(tooShort.valid).toBe(false);
      expect(tooShort.errors[0]).toContain('entre 2 e 12 minutos');

      const tooLong = validateMissionInput({ ...baseValidInput, min_mission: '15 min' });
      expect(tooLong.valid).toBe(false);
      expect(tooLong.errors[0]).toContain('entre 2 e 12 minutos');
    });
  });

  describe('AC4: Trava de Medo Alto (F >= 70)', () => {
    it('deve exigir escolher dividir ou apoiar quando Medo >= 70', () => {
      const resWithoutMitigation = validateMissionInput({ ...baseValidInput, f: 70 as any });
      expect(resWithoutMitigation.valid).toBe(false);
      expect(resWithoutMitigation.errors.some((e) => e.includes('Atrito Severo de Medo'))).toBe(true);

      const resDividir = validateMissionInput({ ...baseValidInput, f: 70 as any, fear_action: 'dividir' });
      expect(resDividir.valid).toBe(true);

      const resApoiar = validateMissionInput({ ...baseValidInput, f: 80 as any, fear_action: 'apoiar' });
      expect(resApoiar.valid).toBe(true);
    });
  });

  describe('AC5: Trava de Piso Biológico (INV-05 / Item 40.3)', () => {
    it('deve rejeitar missões que custem pisos biológicos', () => {
      const res = validateMissionInput({ ...baseValidInput, costs_floor: true });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('INV-05 / Item 40.3'))).toBe(true);
    });
  });

  describe('AC6: Recalibração Pós-Execução (INV-07)', () => {
    const initial = { d: 50, u: 50, f: 40 };

    it('deve permitir reduzir D, U ou F', () => {
      const reduced = { d: 40, u: 30, f: 20 };
      const res = validateRecalibration(initial, reduced);
      expect(res.valid).toBe(true);
    });

    it('deve PROIBIR aumentar D, U ou F após a criação', () => {
      const increasedD = { d: 60, u: 50, f: 40 };
      const resD = validateRecalibration(initial, increasedD);
      expect(resD.valid).toBe(false);
      expect(resD.errors[0]).toContain('Dificuldade não pode ser aumentada');

      const increasedU = { d: 50, u: 60, f: 40 };
      const resU = validateRecalibration(initial, increasedU);
      expect(resU.valid).toBe(false);

      const increasedF = { d: 50, u: 50, f: 50 };
      const resF = validateRecalibration(initial, increasedF);
      expect(resF.valid).toBe(false);
    });
  });

  describe('Invariante INV-20: Região Altar', () => {
    it('deve rejeitar criação de missão na região altar', () => {
      const res = validateMissionInput({ ...baseValidInput, region_key: 'altar' });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('INV-20'))).toBe(true);
    });
  });
});
