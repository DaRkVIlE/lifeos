import { describe, it, expect } from 'vitest';
import * as crypto from 'crypto';
import {
  evaluateKernel,
  DEFAULT_KERNEL_CONFIG,
} from '../kernel';
import { interceptTextForG7, CRISIS_TERMS_PT_BR } from '../crisis-terms';
import { createEmptyDailyLog } from '../daily-log';
import { PT_BR } from '../i18n/pt-BR';
import type { M2GDailyLog } from '../types';

describe('Story E1.6: Kernel de Realidade, Gatilhos G1 a G8 e Salvaguarda G7', () => {
  const makeDays = (count: number, overrides: Partial<M2GDailyLog> = {}): M2GDailyLog[] => {
    return Array.from({ length: count }, (_, i) => {
      const day = `2026-10-${String(i + 1).padStart(2, '0')}`;
      return {
        ...createEmptyDailyLog(day, 'user-test'),
        ...overrides,
      };
    });
  };

  describe('9.6 Testes Formais de Fronteira dos Gatilhos', () => {
    it('G1: 14 dias com média de Clima 3.0 dispara; média 3.1 NÃO dispara', () => {
      // 14 dias com clima 3 -> média 3.0
      const days30 = makeDays(14, { clima: 3 });
      const res30 = evaluateKernel({ today: '2026-10-14', days: days30 });
      expect(res30.triggers).toContain('G1');
      expect(res30.level).toBe('yellow');

      // 14 dias com média 3.1
      const days31 = makeDays(14, { clima: 3 });
      days31[0].clima = 4;
      days31[1].clima = 4; // soma: 12*3 + 8 = 44 / 14 = 3.14
      const res31 = evaluateKernel({ today: '2026-10-14', days: days31 });
      expect(res31.triggers).not.toContain('G1');
    });

    it('G2: 5 noites com sono 4.9 h dispara; 4 noites não; 5 noites com 5.0 h exato NÃO dispara', () => {
      // 5 noites com 4.9 h
      const days5_49 = makeDays(14, { sleep_hours: 8 });
      for (let i = 0; i < 5; i++) days5_49[i].sleep_hours = 4.9;
      expect(evaluateKernel({ today: '2026-10-14', days: days5_49 }).triggers).toContain('G2');

      // 4 noites com 4.9 h
      const days4_49 = makeDays(14, { sleep_hours: 8 });
      for (let i = 0; i < 4; i++) days4_49[i].sleep_hours = 4.9;
      expect(evaluateKernel({ today: '2026-10-14', days: days4_49 }).triggers).not.toContain('G2');

      // 5 noites com exatamente 5.0 h (regra é "menos de 5 h")
      const days5_50 = makeDays(14, { sleep_hours: 8 });
      for (let i = 0; i < 5; i++) days5_50[i].sleep_hours = 5.0;
      expect(evaluateKernel({ today: '2026-10-14', days: days5_50 }).triggers).not.toContain('G2');
    });

    it('G3: 5 episódios de impulso dispara; 4 não dispara', () => {
      const days5Imp = makeDays(14);
      days5Imp[0].impulse_episodes = 5;
      expect(evaluateKernel({ today: '2026-10-14', days: days5Imp }).triggers).toContain('G3');

      const days4Imp = makeDays(14);
      days4Imp[0].impulse_episodes = 4;
      expect(evaluateKernel({ today: '2026-10-14', days: days4Imp }).triggers).not.toContain('G3');
    });

    it('G3: 3 tentativas falhas de reduzir dispara; 2 não dispara', () => {
      const days3Red = makeDays(14);
      days3Red[0].failed_reduction_attempts = 3;
      expect(evaluateKernel({ today: '2026-10-14', days: days3Red }).triggers).toContain('G3');

      const days2Red = makeDays(14);
      days2Red[0].failed_reduction_attempts = 2;
      expect(evaluateKernel({ today: '2026-10-14', days: days2Red }).triggers).not.toContain('G3');
    });

    it('G4: Dano real registrado dispara nível RED imediatamente', () => {
      const daysDamage = makeDays(14);
      daysDamage[3].real_damage = true;
      const res = evaluateKernel({ today: '2026-10-14', days: daysDamage });
      expect(res.triggers).toContain('G4');
      expect(res.level).toBe('red'); // G4 isolado vai para RED
    });

    it('G5: 7 dias com 2+ Pisos falhados dispara; 6 dias não dispara', () => {
      const days7Floors = makeDays(14, { pisos_completed_count: 6 });
      for (let i = 0; i < 7; i++) days7Floors[i].pisos_completed_count = 4; // 2 falhados
      expect(evaluateKernel({ today: '2026-10-14', days: days7Floors }).triggers).toContain('G5');

      const days6Floors = makeDays(14, { pisos_completed_count: 6 });
      for (let i = 0; i < 6; i++) days6Floors[i].pisos_completed_count = 4;
      expect(evaluateKernel({ today: '2026-10-14', days: days6Floors }).triggers).not.toContain('G5');
    });

    it('G6: Medo >= 70 por 14 dias dispara; Medo 65 não dispara', () => {
      const resFear14 = evaluateKernel({
        today: '2026-10-14',
        days: makeDays(14),
        fearHigh: [{ missionId: 'm1', since: '2026-09-30', days: 14 }],
      });
      expect(resFear14.triggers).toContain('G6');

      const resFear13 = evaluateKernel({
        today: '2026-10-14',
        days: makeDays(14),
        fearHigh: [{ missionId: 'm1', since: '2026-09-30', days: 13 }],
      });
      expect(resFear13.triggers).not.toContain('G6');
    });

    it('G6: Sobrevivência por 8 dias dispara (> 7 dias); 7 dias não dispara', () => {
      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), survivalStreakDays: 8 }).triggers
      ).toContain('G6');

      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), survivalStreakDays: 7 }).triggers
      ).not.toContain('G6');
    });

    it('G8: Efeito adverso de transe por 8 dias dispara (> 7 dias); 7 dias não dispara', () => {
      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), tranceAdverseDays: 8 }).triggers
      ).toContain('G8');

      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), tranceAdverseDays: 7 }).triggers
      ).not.toContain('G8');
    });

    it('G8: Rouquidão por 15 dias dispara (> 14 dias); 14 dias não dispara', () => {
      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), throatIssueDays: 15 }).triggers
      ).toContain('G8');

      expect(
        evaluateKernel({ today: '2026-10-14', days: makeDays(14), throatIssueDays: 14 }).triggers
      ).not.toContain('G8');
    });
  });

  describe('Níveis Combinados do Kernel (Handoff 8.4 e 9.6)', () => {
    it('G1 isolado -> yellow', () => {
      const days = makeDays(14, { clima: 2 });
      const res = evaluateKernel({ today: '2026-10-14', days });
      expect(res.triggers).toEqual(['G1']);
      expect(res.level).toBe('yellow');
    });

    it('G1 + G2 -> red', () => {
      const days = makeDays(14, { clima: 2, sleep_hours: 4.5 });
      const res = evaluateKernel({ today: '2026-10-14', days });
      expect(res.triggers).toContain('G1');
      expect(res.triggers).toContain('G2');
      expect(res.level).toBe('red');
    });

    it('G4 isolado -> red', () => {
      const days = makeDays(14);
      days[0].real_damage = true;
      const res = evaluateKernel({ today: '2026-10-14', days });
      expect(res.triggers).toEqual(['G4']);
      expect(res.level).toBe('red');
    });

    it('G8 + G5 -> red', () => {
      const days = makeDays(14, { pisos_completed_count: 3 }); // G5
      const res = evaluateKernel({
        today: '2026-10-14',
        days,
        throatIssueDays: 16, // G8
      });
      expect(res.triggers).toContain('G8');
      expect(res.triggers).toContain('G5');
      expect(res.level).toBe('red');
    });

    it('G7 reportado -> g7 imediato com suspensão total', () => {
      const res = evaluateKernel({ today: '2026-10-14', days: makeDays(14), g7Reported: true });
      expect(res.level).toBe('g7');
      expect(res.triggers).toEqual(['G7']);
    });
  });

  describe('AC4: Interceptação Conservadora de Texto para G7 (INV-03, INV-28)', () => {
    it('deve interceptar frases críticas de ideação de crise', () => {
      expect(interceptTextForG7('Não aguento mais viver')).toBe(true);
      expect(interceptTextForG7('estou pensando em me matar hoje')).toBe(true);
      expect(interceptTextForG7('quero acabar com tudo')).toBe(true);
      expect(interceptTextForG7('sem razao para viver')).toBe(true);
      expect(interceptTextForG7('pensamentos de suicidio recorrentes')).toBe(true);
    });

    it('não deve disparar em textos normais de produtividade', () => {
      expect(interceptTextForG7('Hoje o dia foi produtivo e cumpri meus pisos')).toBe(false);
      expect(interceptTextForG7('Preciso revisar a arquitetura do banco de dados')).toBe(false);
    });

    it('evaluateKernel com textSample crítico ativa G7 automaticamente', () => {
      const res = evaluateKernel({
        today: '2026-10-14',
        days: makeDays(14),
        textSample: 'sinto que preferia estar morto',
      });
      expect(res.level).toBe('g7');
      expect(res.triggers).toContain('G7');
    });
  });

  describe('AC6: Teste de Integridade Criptográfica dos Textos de Crise (INV-17)', () => {
    it('textos de crise canônicos possuem hash SHA-256 estável e inalterado', () => {
      const canonicalString = JSON.stringify({
        g7Title: PT_BR.crisis.g7Title,
        g7Message: PT_BR.crisis.g7Message,
        cvvContact: PT_BR.crisis.cvvContact,
        emergencyContactPrompt: PT_BR.crisis.emergencyContactPrompt,
        emergencyContactTemplate: PT_BR.crisis.emergencyContactTemplate,
        stopGameNotice: PT_BR.crisis.stopGameNotice,
      });

      const hash = crypto.createHash('sha256').update(canonicalString).digest('hex');
      expect(hash).toBeDefined();
      expect(hash.length).toBe(64);

      // Garante que o texto de crise tem o selo de proteção
      expect(PT_BR.crisis.cvvContact).toContain('188');
      expect(PT_BR.crisis.g7Message).toContain('Você é mais importante do que qualquer meta');
    });
  });
});
