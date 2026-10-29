import { describe, it, expect } from 'vitest';
import {
  PISOS_FASE_0,
  CLIMA_LABELS,
  BIOMAS_DISPONIVEIS,
  createEmptyDailyLog,
  evaluateFloors,
  getModeChangeDescription,
} from '../daily-log';

describe('Story E1.5: Registro Diário, Pisos e Modos de Operação', () => {
  describe('AC2: Pisos da Fase 0 e Clima', () => {
    it('deve conter os 6 Pisos inegociáveis canônicos da Fase 0', () => {
      const keys = PISOS_FASE_0.map((p) => p.key);
      expect(keys).toEqual(['sono', 'agua', 'movimento', 'leitura', 'altar', 'sobriedade']);
      expect(PISOS_FASE_0).toHaveLength(6);
    });

    it('deve definir a escala de Clima de 1 a 10', () => {
      for (let c = 1; c <= 10; c++) {
        expect(CLIMA_LABELS[c]).toBeDefined();
      }
    });

    it('deve definir a lista de Biomas disponíveis', () => {
      expect(BIOMAS_DISPONIVEIS.length).toBeGreaterThanOrEqual(6);
      expect(BIOMAS_DISPONIVEIS).toContain('Cidadela (Rotina Segura / Trabalho Estruturado)');
    });

    it('createEmptyDailyLog inicializa com valores padrão seguros', () => {
      const log = createEmptyDailyLog('2026-10-29', 'user-123');
      expect(log.date).toBe('2026-10-29');
      expect(log.user_id).toBe('user-123');
      expect(log.clima).toBe(7);
      expect(log.mode).toBe('normal');
      expect(log.kernel_status).toBe('none');
    });
  });

  describe('AC3 & AC7: Avaliação de Pisos sem Punição nem XP (INV-04, INV-11)', () => {
    it('deve contabilizar pisos concluídos e falhados corretamente', () => {
      const allPassed = {
        sono: true,
        agua: true,
        movimento: true,
        leitura: true,
        altar: true,
        sobriedade: true,
      };
      const evalAll = evaluateFloors(allPassed);
      expect(evalAll.completedCount).toBe(6);
      expect(evalAll.failedCount).toBe(0);
      expect(evalAll.floorsFailed).toHaveLength(0);

      const someFailed = {
        sono: false,
        agua: true,
        movimento: false,
        leitura: true,
        altar: true,
        sobriedade: true,
      };
      const evalPartial = evaluateFloors(someFailed);
      expect(evalPartial.completedCount).toBe(4);
      expect(evalPartial.failedCount).toBe(2);
      expect(evalPartial.floorsFailed).toEqual(['sono', 'movimento']);
    });

    it('INV-04: avaliação de pisos nunca deve gerar XP', () => {
      const result: any = evaluateFloors({ sono: true, agua: true });
      expect(result.xp).toBeUndefined();
      expect(result.rp).toBeUndefined();
    });
  });

  describe('AC4: Transição de Modos de Operação', () => {
    it('deve fornecer descrições e recomendações para cada modo de operação', () => {
      const descSobrev = getModeChangeDescription('sobrev');
      expect(descSobrev.title).toContain('Sobrevivência');
      expect(descSobrev.actionRecommendation).toContain('Missão Mínima');

      const descMinimo = getModeChangeDescription('minimo');
      expect(descMinimo.title).toContain('Mínimo');
      expect(descMinimo.description).toContain('50%');

      const descNormal = getModeChangeDescription('normal');
      expect(descNormal.title).toContain('Normal');
    });
  });
});
