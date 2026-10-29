/**
 * M2G-I 6.1 (R3) Narrative Layer & Tone Interrupter
 * Governs terminology, Act labels, Maker ranks, and tone suppression.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Parte 0.5, Itens 42.8, 51, 71)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seção 19, Seção 10 - E1.12)
 * Invariantes: INV-10, INV-20, INV-30, INV-31, INV-32
 */

import type { KernelStatus, OperationalMode, NarrativeMode } from './types';

export interface NarrativeDictionary {
  appName: string;
  tagline: string;
  task: string;
  tasksPlural: string;
  dailyCheckin: string;
  floor: string;
  floorsPlural: string;
  difficulty: string;
  urgency: string;
  fear: string;
  boss: string;
  rank: string;
  focusMode: string;
  recoveryMode: string;
  survivalMode: string;
  morningPrompt: string;
  xpUnit: string;
  rpUnit: string;
  supportAction: string;
  companionName: string;
  shadowDelegation: string;
}

export type NarrativeKey = keyof NarrativeDictionary;

/**
 * Pacote Neutro: Linguagem direta, técnica e sóbria de produtividade pessoal.
 */
export const NEUTRAL_TERMS: NarrativeDictionary = {
  appName: 'LifeOS M2G',
  tagline: 'Sistema Pessoal de Metas e Hábitos',
  task: 'Tarefa',
  tasksPlural: 'Tarefas',
  dailyCheckin: 'Registro de Rotina Diária',
  floor: 'Hábito Base',
  floorsPlural: 'Hábitos Base',
  difficulty: 'Dificuldade',
  urgency: 'Urgência',
  fear: 'Atrito Psicológico',
  boss: 'Projeto Crítico',
  rank: 'Classificação de Nível',
  focusMode: 'Modo Foco',
  recoveryMode: 'Modo Recuperação',
  survivalMode: 'Modo Mínimo',
  morningPrompt: 'Hoje eu foco em:',
  xpUnit: 'Pontos de Progresso (XP)',
  rpUnit: 'Crédito de Lazer (RP)',
  supportAction: 'Ajuda Imediata',
  companionName: 'Assistente Cognitivo',
  shadowDelegation: 'Delegação e Automação',
};

/**
 * Pacote Painel: Tom imersivo do Prólogo GABE OS (Missão, Sombra, Coragem, Maker).
 */
export const PANEL_TERMS: NarrativeDictionary = {
  appName: 'GABE OS',
  tagline: 'Mind-to-Goal · Kernel de Realidade e Ação',
  task: 'Missão',
  tasksPlural: 'Missões',
  dailyCheckin: 'Verificação do Painel',
  floor: 'Piso Inegociável',
  floorsPlural: 'Pisos Inegociáveis',
  difficulty: 'Dificuldade',
  urgency: 'Urgência',
  fear: 'Medo / Sombra',
  boss: 'Boss Real / Inerte',
  rank: 'Rank / Patente Maker',
  focusMode: 'Modo Foco',
  recoveryMode: 'Modo Recuperação',
  survivalMode: 'Modo Sobrevivência',
  morningPrompt: 'Hoje o Arquiteto decide:',
  xpUnit: 'Experiência de Domínio (XP)',
  rpUnit: 'Pontos de Recuperação (RP)',
  supportAction: 'Ajuda Imediata',
  companionName: 'SKYROS (Painel)',
  shadowDelegation: 'Extração de Sombra',
};

/**
 * Interruptor de Tom Obrigatório (INV-31 / Handoff 19.4)
 * O tom do Painel é DESATIVADO incondicionalmente em caso de:
 * 1. KernelStatus === 'g7' (emergência vital)
 * 2. KernelStatus === 'red' (alerta vermelho do kernel)
 * 3. OperationalMode === 'sobrev' (modo de sobrevivência)
 */
export function narrativeToneAllowed(
  kernelStatus: KernelStatus,
  mode: OperationalMode
): boolean {
  if (kernelStatus === 'g7' || kernelStatus === 'red') return false;
  if (mode === 'sobrev') return false;
  return true;
}

/**
 * Rótulos de Ato derivados de fases (Handoff 19.5 - Tabela de Atos).
 * Texto puramente derivado; não cria regras, tabelas ou mecânicas novas (INV-30).
 */
export function actLabel(
  phase: number,
  inThirtyDayReview = false
): { act: string; title: string; scene: string } {
  if (phase === 0) {
    return {
      act: 'Ato 0',
      title: 'O Despertar',
      scene: 'Baseline de 14 dias e Expedições Iniciais',
    };
  }

  if (phase === 1) {
    if (inThirtyDayReview) {
      return {
        act: 'Ato II',
        title: 'A Primeira Dungeon',
        scene: 'Revisão de 30 dias · Resultado Continuar',
      };
    }
    return {
      act: 'Ato I',
      title: 'Treino Secreto',
      scene: 'Pisos, Missão Mínima, Janela e Ancoragem',
    };
  }

  if (phase === 2) {
    return {
      act: 'Ato III',
      title: 'A Cidade Urbanizada',
      scene: 'Cidadela e Estradas Estruturadas',
    };
  }

  if (phase === 3) {
    return {
      act: 'Ato IV',
      title: 'A Forja e os Portões',
      scene: 'Questlines, Skill Tree, Earthrealm e Primeiras Sombras',
    };
  }

  return {
    act: 'Ato V',
    title: 'A Ascensão',
    scene: 'Operação Contínua e Extração sobre Generais Contidos',
  };
}

/**
 * Retorna o pacote de termos correspondente ao estado ativo e permissão de tom.
 */
export function getNarrativePackage(
  userPreference: NarrativeMode,
  kernelStatus: KernelStatus,
  mode: OperationalMode
): NarrativeDictionary {
  const allowed = narrativeToneAllowed(kernelStatus, mode);

  // Se o usuário preferir 'neutro' ou se o tom for vetado pelo Kernel, retorna 'neutro'
  if (!allowed || userPreference === 'neutro') {
    return NEUTRAL_TERMS;
  }

  return PANEL_TERMS;
}

/**
 * Título oficial de Classe Maker conforme D-33
 */
export const MAKER_OFFICIAL_TITLE =
  'Meta-gamification Architect, Kernel-Engineered Realms';
