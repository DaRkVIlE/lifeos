/**
 * M2G-I 6.1 (R3) Mission Validation & Integrity Rules
 * Governs task creation, rulers, min-mission, fear mitigations, and recalibration.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Itens 22, 23, 40.3, 51)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seção 10 - E1.4)
 * Invariantes: INV-05, INV-06, INV-07, INV-18
 */

import { M2G_ATTRIBUTES } from './config';
import type { M2GAttribute, DifficultyRuler, UrgencyRuler, FearRuler } from './types';

export interface MissionInput {
  task_id: string;
  user_id: string;
  d: DifficultyRuler;
  u: UrgencyRuler;
  f: FearRuler;
  attr_primary: M2GAttribute;
  attr_secondary?: M2GAttribute | null;
  min_mission: string; // 2 to 12 minutes
  is_engineering?: boolean;
  costs_floor?: boolean;
  fear_action?: 'dividir' | 'apoiar';
  skills?: string[];
  tags?: string[];
  region_key?: string | null;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function parseMinMissionMinutes(val: string): number | null {
  if (!val || typeof val !== 'string') return null;
  const match = val.trim().match(/^(\d+)\s*(?:min|minutos|m)?(?:\s*[:\-–].*)?$/i);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  return Number.isNaN(num) ? null : num;
}

export function validateMissionInput(input: Partial<MissionInput>): ValidationResult {
  const errors: string[] = [];

  // Trava de Piso (Item 40.3 / INV-05): se custa piso biológico, rejeita
  if (input.costs_floor) {
    errors.push(
      'Violação de Invariante (INV-05 / Item 40.3): Missões que sacrificam sono, água, alimentação ou pisos vitais são terminantemente proibidas.'
    );
  }

  // Regra Altar (INV-20 / Seção 8.1.1): region_key = 'altar' proíbe gamificação
  if (input.region_key === 'altar') {
    errors.push(
      'Violação de Invariante (INV-20): O Altar/Devocional é sagrado e não admite pontuação, réguas D/U/F nem geração de XP.'
    );
  }

  // Validação de D, U, F
  const validSteps = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  if (!input.d || !validSteps.includes(input.d)) {
    errors.push('Dificuldade (D) deve ser um passo entre 10 e 100.');
  }

  if (!input.u || !validSteps.includes(input.u)) {
    errors.push('Urgência (U) deve ser um passo entre 10 e 100.');
  }

  if (!input.f || !validSteps.includes(input.f)) {
    errors.push('Medo (F) deve ser um passo entre 10 e 100.');
  }

  // Trava de Medo Alto (Item 22 / INV-06): Medo >= 70 exige escolher 'dividir' ou 'apoiar'
  if (input.f && input.f >= 70 && !input.fear_action) {
    errors.push(
      'Atrito Severo de Medo (F >= 70): É obrigatório selecionar uma estratégia de enfrentamento ("Dividir em sub-missões" ou "Pedir Apoio") antes de salvar.'
    );
  }

  // Atributo Primário
  if (!input.attr_primary || !M2G_ATTRIBUTES.includes(input.attr_primary)) {
    errors.push('Atributo primário é obrigatório e deve ser um dos 6 canônicos (INT, SENSE, AGI, STR, VIT, WILL).');
  }

  // Atributo Secundário
  if (input.attr_secondary) {
    if (!M2G_ATTRIBUTES.includes(input.attr_secondary)) {
      errors.push('Atributo secundário inválido.');
    } else if (input.attr_secondary === input.attr_primary) {
      errors.push('Atributo secundário não pode ser idêntico ao primário.');
    }
  }

  // Missão Mínima (2 a 12 minutos)
  if (!input.min_mission) {
    errors.push('Missão Mínima inegociável é obrigatória para combater paralisia e inércia.');
  } else {
    const minutes = parseMinMissionMinutes(input.min_mission);
    if (minutes === null || minutes < 2 || minutes > 12) {
      errors.push(
        `Missão Mínima deve ter duração entre 2 e 12 minutos (recebido: "${input.min_mission}"). Exemplo: "5 min".`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validação de recalibração pós-execução (Handoff 10 - E1.4, INV-07).
 * Só é permitido diminuir o valor; nunca aumentá-lo após a criação.
 */
export function validateRecalibration(
  initial: { d: number; u: number; f: number },
  updated: { d: number; u: number; f: number }
): ValidationResult {
  const errors: string[] = [];

  if (updated.d > initial.d) {
    errors.push(`Dificuldade não pode ser aumentada na recalibração (${initial.d} -> ${updated.d}). INV-07.`);
  }

  if (updated.u > initial.u) {
    errors.push(`Urgência não pode ser aumentada na recalibração (${initial.u} -> ${updated.u}). INV-07.`);
  }

  if (updated.f > initial.f) {
    errors.push(`Medo não pode ser aumentado na recalibração (${initial.f} -> ${updated.f}). INV-07.`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
