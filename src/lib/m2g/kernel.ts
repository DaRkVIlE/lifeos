/**
 * M2G-I 6.1 (R3) Reality Kernel (Kernel de Realidade)
 * Pure, deterministic state machine governing user protection and alerts.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Parte VIII - Kernel, Itens 39 a 42, 66.4)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seções 8.4, 9.6)
 * Invariantes: INV-01, INV-02, INV-03, INV-17, INV-22
 */

import type { KernelStatus, M2GDailyLog } from './types';
import { interceptTextForG7 } from './crisis-terms';

export interface KernelInput {
  today: string; // YYYY-MM-DD
  days: M2GDailyLog[]; // últimos 14 dias
  g7Reported?: boolean; // botão de emergência ou interceptação de texto
  textSample?: string; // texto livre recente para validação G7
  fearHigh?: { missionId: string; since: string; days?: number }[];
  survivalStreakDays?: number;
  tranceAdverseDays?: number;
  throatIssueDays?: number;
}

export interface KernelConfig {
  minDaysForAverage: number; // default: 7 (D-09)
  climaThreshold: number; // default: 3.0
  insomniaNightsThreshold: number; // default: 5
  impulseEpisodesThreshold: number; // default: 5
  failedReductionThreshold: number; // default: 3
  failedFloorsDaysThreshold: number; // default: 7
  highFearDaysThreshold: number; // default: 14
  survivalDaysThreshold: number; // default: 7 (> 7, ou seja >= 8 dispara)
  tranceAdverseDaysThreshold: number; // default: 7 (> 7, ou seja >= 8 dispara)
  throatIssueDaysThreshold: number; // default: 14 (> 14, ou seja >= 15 dispara)
}

export const DEFAULT_KERNEL_CONFIG: KernelConfig = {
  minDaysForAverage: 7,
  climaThreshold: 3.0,
  insomniaNightsThreshold: 5,
  impulseEpisodesThreshold: 5,
  failedReductionThreshold: 3,
  failedFloorsDaysThreshold: 7,
  highFearDaysThreshold: 14,
  survivalDaysThreshold: 7,
  tranceAdverseDaysThreshold: 7,
  throatIssueDaysThreshold: 14,
};

export interface KernelResult {
  level: KernelStatus; // 'none' | 'yellow' | 'red' | 'g7'
  triggers: string[];
  details: Record<string, unknown>;
}

/**
 * Avaliação determinística do Kernel de Realidade.
 * Função 100% pura, sem efeitos colaterais, sem IA, sem timers (INV-03).
 */
export function evaluateKernel(
  input: KernelInput,
  cfg: KernelConfig = DEFAULT_KERNEL_CONFIG
): KernelResult {
  const triggers: string[] = [];
  const details: Record<string, unknown> = {};

  // REGRA MÃE: G7 É AVALIADO PRIMEIRO E SOBREPUJA TUDO (Handoff 8.4)
  const isG7Text = input.textSample ? interceptTextForG7(input.textSample) : false;
  if (input.g7Reported || isG7Text) {
    triggers.push('G7');
    details.G7 = {
      source: input.g7Reported ? 'explicit_action' : 'text_interception',
      description: 'Ideação de crise ou emergência vital reportada.',
    };
    return {
      level: 'g7',
      triggers,
      details,
    };
  }

  const days = input.days || [];

  // G1: Média de Clima na janela de 14 dias <= 3.0 (mínimo de dias: minDaysForAverage)
  const daysWithClima = days.filter((d) => typeof d.clima === 'number' && d.clima > 0);
  if (daysWithClima.length >= cfg.minDaysForAverage) {
    const sum = daysWithClima.reduce((acc, d) => acc + d.clima, 0);
    const avg = sum / daysWithClima.length;
    // Precisão de 2 casas decimais
    const roundedAvg = Math.round(avg * 100) / 100;
    if (roundedAvg <= cfg.climaThreshold) {
      triggers.push('G1');
      details.G1 = { average: roundedAvg, evaluatedDays: daysWithClima.length };
    }
  }

  // G2: Insônia persistente (>= 5 noites com sono < 5.0 h ou persistent_insomnia)
  const insomniaNights = days.filter(
    (d) => typeof d.sleep_hours === 'number' && d.sleep_hours < 5.0
  ).length;
  const hasMarkedInsomnia = days.some((d) => d.persistent_insomnia);

  if (insomniaNights >= cfg.insomniaNightsThreshold || hasMarkedInsomnia) {
    triggers.push('G2');
    details.G2 = { insomniaNights, hasMarkedInsomnia };
  }

  // G3: Perda de controle (>= 5 episódios de impulso OU >= 3 tentativas falhas de reduzir)
  const totalImpulses = days.reduce((acc, d) => acc + (d.impulse_episodes || 0), 0);
  const totalFailedReductions = days.reduce(
    (acc, d) => acc + (d.failed_reduction_attempts || 0),
    0
  );

  if (
    totalImpulses >= cfg.impulseEpisodesThreshold ||
    totalFailedReductions >= cfg.failedReductionThreshold
  ) {
    triggers.push('G3');
    details.G3 = { totalImpulses, totalFailedReductions };
  }

  // G4: Dano real registrado (qualquer dia na janela)
  const hasRealDamage = days.some((d) => Boolean(d.real_damage));
  if (hasRealDamage) {
    triggers.push('G4');
    details.G4 = { description: 'Dano real declarado pelo usuário na janela de 14 dias.' };
  }

  // G5: Ruptura crônica de Pisos (>= 7 dias com 2 ou mais Pisos falhados)
  const daysWithFailedFloors = days.filter((d) => {
    const failed = 6 - (d.pisos_completed_count ?? 6);
    return failed >= 2;
  }).length;

  if (daysWithFailedFloors >= cfg.failedFloorsDaysThreshold) {
    triggers.push('G5');
    details.G5 = { daysWithFailedFloors };
  }

  // G6: Paralisia por medo (>= 14 dias com Medo >= 70) OU Sobrevivência > 7 dias (>= 8)
  const hasPersistentFear = (input.fearHigh || []).some((item) => (item.days ?? 0) >= cfg.highFearDaysThreshold);
  const survivalStreak = input.survivalStreakDays || 0;
  const hasExcessiveSurvival = survivalStreak > cfg.survivalDaysThreshold;

  if (hasPersistentFear || hasExcessiveSurvival) {
    triggers.push('G6');
    details.G6 = { hasPersistentFear, survivalStreak };
  }

  // G8: Efeitos adversos sustentados (transe > 7 dias [>= 8] OU voz > 14 dias [>= 15])
  const tranceDays = input.tranceAdverseDays || 0;
  const throatDays = input.throatIssueDays || 0;

  if (tranceDays > cfg.tranceAdverseDaysThreshold || throatDays > cfg.throatIssueDaysThreshold) {
    triggers.push('G8');
    details.G8 = { tranceDays, throatDays };
  }

  // CÁLCULO DO NÍVEL DO KERNEL
  let level: KernelStatus = 'none';

  if (triggers.length === 0) {
    level = 'none';
  } else if (triggers.includes('G4') || triggers.length >= 2) {
    // G4 isolado ou 2+ gatilhos disparam 'red'
    level = 'red';
  } else {
    // 1 gatilho (G1..G3, G5, G6, G8) dispara 'yellow'
    level = 'yellow';
  }

  return {
    level,
    triggers,
    details,
  };
}
