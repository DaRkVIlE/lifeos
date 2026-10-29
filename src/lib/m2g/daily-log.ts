/**
 * M2G-I 6.1 (R3) Daily Log & Floors Logic
 * Rituais matinal/noturno, Pisos da Fase 0 e Modos de Operação (Item 45)
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Itens 36, 37, 40, 45, 49)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seção 8.3, 10 - E1.5)
 * Invariantes: INV-04, INV-11
 */

import type { OperationalMode, KernelStatus, M2GDailyLog } from './types';

export interface PisoDefinition {
  key: string;
  name: string;
  description: string;
  metric: string;
}

export const PISOS_FASE_0: PisoDefinition[] = [
  {
    key: 'sono',
    name: 'Sono Protetivo',
    description: 'Descanso restaurador mínimo para preservação neurológica.',
    metric: '≥ 7 horas de sono',
  },
  {
    key: 'agua',
    name: 'Hidratação Vital',
    description: 'Ingestão consciente de água ao longo do dia.',
    metric: '≥ 2 litros de água',
  },
  {
    key: 'movimento',
    name: 'Movimento Corporal',
    description: 'Atividade física de baixa intensidade ou treino focado.',
    metric: '≥ 20 minutos de caminhada / mobilidade',
  },
  {
    key: 'leitura',
    name: 'Leitura e Foco',
    description: 'Nutrição intelectual profunda sem distração digital.',
    metric: '≥ 15 minutos de leitura formativa',
  },
  {
    key: 'altar',
    name: 'Altar e Devoção',
    description: 'Conexão sagrada, prece e alinhamento do coração.',
    metric: 'Momento de oração / contemplação',
  },
  {
    key: 'sobriedade',
    name: 'Sobriedade e Autodomínio',
    description: 'Zero substâncias nocivas e autocontrole de impulsos.',
    metric: 'Zero álcool e clareza mental',
  },
];

export const CLIMA_LABELS: Record<number, string> = {
  1: 'Tempestade Severa (Fadiga extrema / Crise)',
  2: 'Chuva Forte (Atrito elevado / Drenagem)',
  3: 'Nublado Pesado (Alerta do Kernel / Desgaste)',
  4: 'Neblina Baixa (Inércia / Lentidão)',
  5: 'Céu Parcial (Estável com esforço)',
  6: 'Aberturas de Sol (Ritmo funcional)',
  7: 'Céu Limpo (Fluxo produtivo consistente)',
  8: 'Ensolarado Forte (Alta energia e clareza)',
  9: 'Plenitude (Execução fluida sem fricção)',
  10: 'Zênite (Potência máxima / Obra-Prima)',
};

export const BIOMAS_DISPONIVEIS = [
  'Cidadela (Rotina Segura / Trabalho Estruturado)',
  'Metrópole (Exposição Social / Demandas Externas)',
  'Deserto (Solidão Focada / Escassez de Recursos)',
  'Floresta Antiga (Reflexão / Aprendizado Profundo)',
  'Mar Aberto (Navegação em Incerteza / Novos Projetos)',
  'Forja Subterrânea (Execução Técnica Pura)',
] as const;

export function createEmptyDailyLog(date: string, userId: string): M2GDailyLog {
  return {
    id: `log-${date}`,
    user_id: userId,
    date,
    clima: 7,
    bioma: BIOMAS_DISPONIVEIS[0],
    sleep_hours: 7.5,
    water_liters: 2.0,
    movement_minutes: 30,
    reading_minutes: 20,
    prayer_completed: true,
    zero_alcohol: true,
    pisos_completed_count: 6,
    mode: 'normal',
    kernel_status: 'none',
    journal_short: '',
  };
}

/**
 * Calcula o cumprimento dos Pisos.
 * Invariante INV-04: O cumprimento de Pisos NUNCA gera XP nem RP.
 */
export function evaluateFloors(floors: Record<string, boolean>): {
  completedCount: number;
  failedCount: number;
  floorsFailed: string[];
} {
  const allKeys = PISOS_FASE_0.map((p) => p.key);
  const floorsFailed: string[] = [];
  let completedCount = 0;

  for (const key of allKeys) {
    if (floors[key]) {
      completedCount++;
    } else {
      floorsFailed.push(key);
    }
  }

  return {
    completedCount,
    failedCount: floorsFailed.length,
    floorsFailed,
  };
}

/**
 * Descrição do impacto da mudança de modo de operação.
 */
export function getModeChangeDescription(targetMode: OperationalMode): {
  title: string;
  description: string;
  actionRecommendation: string;
} {
  switch (targetMode) {
    case 'sobrev':
      return {
        title: 'Ativação do Modo Sobrevivência',
        description:
          'Suspensão imediata de todas as metas secundárias e prazos agressivos. O foco exclusivo passa a ser a proteção biológica e a recuperação dos Pisos vitais.',
        actionRecommendation:
          'Mantenha apenas os 6 Pisos e, no máximo, a Missão Mínima de 2 a 12 minutos. O Companion desligará cobranças.',
      };
    case 'minimo':
      return {
        title: 'Ativação do Modo Mínimo',
        description:
          'Redução deliberada de 50% na carga de trabalho. Proteção contra burnout e atenuação de atritos.',
        actionRecommendation:
          'Priorize apenas 1 ou 2 tarefas essenciais no dia. Pisos continuam inegociáveis.',
      };
    case 'normal':
      return {
        title: 'Retorno ao Modo Normal',
        description:
          'Capacidade plena restabelecida. Execução regular do backlog com réguas D/U/F completas.',
        actionRecommendation: 'Mantenha o ritmo equilibrado sem overcommit.',
      };
  }
}
