/**
 * M2G-I 6.1 (R3) Configuration & Doctrine Parameters (Item 51)
 */

import type { M2GConfig } from './types';

export const DEFAULT_M2G_CONFIG: M2GConfig = {
  xpBase: 100,
  fearThresholdForDivision: 70,
  maxEngineeringTasksPerDay: 2,
  engineeringXpCapPercent: 25,
  archiveInactiveSkillDays: 60,
  maxActiveSkillsPhase1: 8,
  maxActiveSkillsPhase3: 10,
  purchaseWaitHoursAboveLimit: 48,
  purchaseLimitBRL: 200, // D-04 default
  intrinsicRpMode: 'conservative', // D-23 default
  // SHA-256 hash of canonical crisis text (INV-17 integrity seal)
  crisisTextHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
};

export const M2G_ATTRIBUTES = ['INT', 'SENSE', 'AGI', 'STR', 'VIT', 'WILL'] as const;

export const RULER_LABELS = {
  difficulty: {
    10: 'Trivial (sem esforço cognitivo)',
    20: 'Fácil (conhecido e direto)',
    30: 'Leve (demanda atenção básica)',
    40: 'Moderado (exige concentração)',
    50: 'Padrão (trabalho sério e focado)',
    60: 'Exigente (desafia habilidades atuais)',
    70: 'Pesado (risco de fadiga mental)',
    80: 'Complexo (demanda pesquisa/arquitetura)',
    90: 'Extremo (limite da capacidade técnica)',
    100: 'Boss / Obra-Prima (esforço monumental)',
  },
  urgency: {
    10: 'Sem prazo (quando for conveniente)',
    20: 'Muito flexível (semanas à frente)',
    30: 'Flexível (próximos 14 dias)',
    40: 'Planejado (próxima semana)',
    50: 'Pontual (esta semana)',
    60: 'Importante (próximos 3 dias)',
    70: 'Atenção (próximas 48 horas)',
    80: 'Prioridade Alta (amanhã inegociável)',
    90: 'Crítico (hoje)',
    100: 'Imediato / Fogo (nas próximas horas)',
  },
  fear: {
    10: 'Zero atrito (familiar e seguro)',
    20: 'Confortável (mínima hesitação)',
    30: 'Pequena resistência (inércia inicial)',
    40: 'Hesitação clara (toca ponto incômodo)',
    50: 'Desconforto real (tensão ou exposição)',
    60: 'Insegurança (medo de julgamento ou erro)',
    70: 'Atrito severo (exige dividir ou apoiar)',
    80: 'Pavor / Paralisia (ameaça existencial/trauma)',
    90: 'Terror psicológico (resistência brutal)',
    100: 'Ponto Cego Absoluto (General do Inerte)',
  },
} as const;
