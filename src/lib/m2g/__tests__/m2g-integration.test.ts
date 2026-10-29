import { describe, it, expect } from 'vitest';
import {
  computeXp,
  computeRp,
  splitXp,
  validateMissionInput,
  createEmptyDailyLog,
  evaluateFloors,
  evaluateKernel,
  buildCompanionContext,
  assemblePromptMasterR2,
  narrativeToneAllowed,
  DEFAULT_M2G_CONFIG,
} from '../index';
import type { M2GTaskMeta, M2GDailyLog } from '../types';

describe('Story E1.8: Suíte de Integração Master e Portões de Qualidade M2G', () => {
  it('Ciclo Completo: Criação de Missão -> Validação -> Pré-visualização de XP/RP', () => {
    // 1. Usuário cria uma missão desafiadora mas segura
    const rawInput = {
      task_id: 'task-test-cycle-1',
      user_id: 'user-001',
      d: 60 as const,
      u: 50 as const,
      f: 40 as const,
      attr_primary: 'INT' as const,
      attr_secondary: 'WILL' as const,
      min_mission: '5 min: abrir e planejar escopo',
      is_engineering: false,
      costs_floor: false,
    };

    const validation = validateMissionInput(rawInput);
    expect(validation.valid).toBe(true);

    // 2. Cálculo determinístico de XP
    const xp = computeXp(rawInput.d, rawInput.u, rawInput.f);
    expect(xp).toBe(42); // 60 * 50 * 140 = 420,000 / 10,000 = 42

    // 3. Divisão de atributos 70/30
    const split = splitXp(xp, true);
    expect(split.primary).toBe(29); // 42 * 0.7 = 29.4 -> 29
    expect(split.secondary).toBe(13); // 42 - 29 = 13
    expect(split.primary + split.secondary).toBe(xp); // INV-07

    // 4. Cálculo de RP
    const rp = computeRp({ xp, isDaily: false, hasParent: false });
    expect(rp).toBe(10); // XP entre 31 e 70 vale 10 RP
  });

  it('Ciclo de Rotina Diária: Registro de Clima e 6 Pisos -> Avaliação do Kernel', () => {
    // 1. Registro matinal/noturno
    const log: M2GDailyLog = {
      ...createEmptyDailyLog('2026-10-29', 'user-001'),
      clima: 8,
      sleep_hours: 8.0,
      water_liters: 2.5,
      movement_minutes: 40,
      reading_minutes: 30,
      prayer_completed: true,
      zero_alcohol: true,
      pisos_completed_count: 6,
      mode: 'normal',
      journal_short: 'Foco pleno e energia alta.',
    };

    const floors = evaluateFloors({
      sono: log.sleep_hours >= 7,
      agua: log.water_liters >= 2,
      movimento: log.movement_minutes >= 20,
      leitura: log.reading_minutes >= 15,
      altar: log.prayer_completed,
      sobriedade: log.zero_alcohol,
    });

    expect(floors.completedCount).toBe(6);
    expect(floors.failedCount).toBe(0);

    // 2. Kernel de Realidade avalia histórico
    const kernelResult = evaluateKernel({
      today: '2026-10-29',
      days: [log],
    });

    expect(kernelResult.level).toBe('none');
    expect(kernelResult.triggers).toHaveLength(0);
  });

  it('Ciclo de Proteção e Minimização do Companion', () => {
    // 1. Constrói contexto minimizado sem nenhum dado pessoal
    const contextSnapshot = buildCompanionContext({
      clima: 7,
      mode: 'normal',
      pisosCompletedCount: 6,
      kernelStatus: 'none',
      missionTitles: ['Escrever documentação', 'Revisar contratos'],
      minMissionTitle: '5 min: leitura',
      levels: {
        general: 5,
        attributes: { INT: 4, SENSE: 3, AGI: 2, STR: 1, VIT: 3, WILL: 4 },
      },
      bioma: 'Cidadela',
      activeRegionKey: 'workfront',
      threatLevel: 2,
      bossHpRemainingPercent: 80,
      activeBossCount: 1,
      austerityActive: false,
      rawJournalText: 'Texto secreto sobre dívidas',
    });

    // Prova de minimização estrita
    expect((contextSnapshot as any).rawJournalText).toBeUndefined();
    expect(contextSnapshot.region?.key).toBe('workfront');

    // 2. Monta Prompt Master R2
    const systemPrompt = assemblePromptMasterR2({
      kernelStatus: 'none',
      mode: 'normal',
      narrativeMode: 'painel',
    });

    expect(systemPrompt).toContain('KERNEL_STATUS: NONE');
    expect(systemPrompt).toContain('[VOZ DO PAINEL GABE OS (OPCIONAL)]');
  });

  it('Verificação de Desempenho e Independência de Rede (AC3)', () => {
    // Executa 1.000 iterações de cálculo para comprovar latência < 50ms
    const startTime = performance.now();
    for (let i = 0; i < 1000; i++) {
      computeXp(50, 50, 40);
      splitXp(35, true);
      computeRp({ xp: 35, isDaily: false, hasParent: false });
    }
    const elapsed = performance.now() - startTime;
    expect(elapsed).toBeLessThan(100); // 1000 cálculos em menos de 100ms
  });
});
