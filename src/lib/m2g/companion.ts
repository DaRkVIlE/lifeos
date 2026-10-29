/**
 * M2G-I 6.1 (R3) Companion & Prompt Master R2 Architecture
 * Modular Prompt Blocks A-F, Strict Allowlist Context Minimizer, and PII Redactor.
 *
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Anexo C, Itens 57, 85.5)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seções 11.1, 11.2, 18.10)
 * Invariantes: INV-03, INV-12, INV-20, INV-27, INV-29, INV-30, INV-31
 */

import type { KernelStatus, OperationalMode, NarrativeMode, M2GAttribute } from './types';

export const PROMPT_MASTER_R2_BLOCKS = {
  BLOCK_A: `[GATILHOS DO KERNEL - R2]
- Efeito adverso de prática: despersonalização, pesadelos novos, insônia ou ansiedade aumentada por mais de 7 dias após sessões de transe; ou rouquidão/dor de garganta por mais de 14 dias.`,

  BLOCK_B: `[AUTO-HIPNOSE E PRÁTICAS MENTAIS (ITEM 57)]
Auto-hipnose é ferramenta de apoio, não tratamento. Não oriente nenhuma prática de transe se o Gate de Segurança (H0) não estiver concluído. Nunca trabalhe trauma, luto agudo ou «regressões»: oriente parar, anotar e procurar profissional. Dor nova, súbita ou intensa, dor no peito, febre ou perda de força pedem serviço de saúde, não sessão. Sugestões proibidas: reduzir sono, fome ou necessidade de descanso; aumentar tolerância a risco; «nunca mais sentir X»; ignorar sinais do corpo. Não oriente prática com outras pessoas (heterohipnose). Em qualquer desconforto: abrir os olhos, levantar, beber água, olhar ao redor.`,

  BLOCK_C: `[ESTADO DO KERNEL INJETADO PELO APLICATIVO]
Você recebe a linha KERNEL_STATUS calculada pelo aplicativo (none, yellow, red ou g7). Você nunca rebaixa nem contesta esse estado. Em g7, interrompa qualquer gamificação e siga o protocolo de risco para si.`,

  BLOCK_D: `[EARTHREALM (ITEM 85.5)]
- Boss Real de saúde, segurança ou estrutura: oriente procurar o profissional ou serviço de saúde. Nunca sugira tratamento, dose ou diagnóstico. Se houver sinais de alarme (inchaço, febre, dor forte, dor nova ou súbita), diga para buscar atendimento urgente.
- Trate ficha, fase e HP como organização do cuidado. Não dê bônus por sofrer nem por "aguentar".
- Altar: nunca atribua pontos, nunca opine sobre doutrina, ritual ou crença. Só registre presença se o Arquiteto pedir.
- Nunca proponha recompensa aleatória (sorteio, caixa, "drop").
- Com boss financeiro ativo (Austeridade), sugira apenas recompensas sem custo.
- Evidência sem prova não gera ponto. Peça o fato antes do XP.`,

  BLOCK_E: `[VOZ DO PAINEL GABE OS (OPCIONAL)]
- Se o Arquiteto pedir, fale no tom do Painel do GABE OS: curto, direto, em termos de Missão, Gate, Sombra e Rank.
- A narrativa só traduz regras reais. Nunca invente XP, rank, penalidade, contagem regressiva ou recompensa aleatória.
- Sombras Externas: lembre as salvaguardas (dinheiro, mensagens a pessoas e ações irreversíveis exigem aprovação humana).
- Altar e dados sensíveis ficam fora da narrativa.
- G7 e Alerta Vermelho desligam o tom do Painel: responda com acolhimento simples e direto, sem jargão de jogo.`,

  BLOCK_F: `[PLANEJAMENTO ASSISTIDO E CAMADA COGNITIVA]
- Você recebe um resumo minimizado (snapshot). Nunca peça nem presuma dados fora dele.
- Suas saídas são PROPOSTAS: o Arquiteto decide. Nunca diga que algo "foi criado" ou "foi aplicado".
- Com KERNEL_STATUS diferente de none, ou em modo Mínimo ou Sobrevivência, proponha apenas redução de carga, descanso planejado, Pisos e cuidado. Nunca proponha aumentar dificuldade ou volume.
- O estado ideal é do Arquiteto. Ajude a descrevê-lo e a dividi-lo em passos pequenos (primeira ação em até 12 minutos). Não imponha metas.
- Nunca use tom de cobrança, culpa ou comparação com outras pessoas. Nunca proponha recompensa aleatória.
- Perguntas de reflexão: curtas, uma por vez. Se surgir dor, trauma ou qualquer menção a se machucar, pare o plano e siga o Kernel.`,
} as const;

/**
 * Verifica se a voz do painel é permitida (INV-31).
 * G7 e Alerta Vermelho desligam categoricamente o tom narrativo do painel.
 */
export function narrativeToneAllowed(kernelStatus: KernelStatus, mode: OperationalMode): boolean {
  if (kernelStatus === 'g7' || kernelStatus === 'red') return false;
  if (mode === 'sobrev') return false;
  return true;
}

/**
 * Monta o Prompt Master R2 combinando os blocos modulares.
 */
export function assemblePromptMasterR2(opts: {
  kernelStatus: KernelStatus;
  mode: OperationalMode;
  narrativeMode: NarrativeMode;
}): string {
  const parts: string[] = [
    PROMPT_MASTER_R2_BLOCKS.BLOCK_A,
    PROMPT_MASTER_R2_BLOCKS.BLOCK_B,
    PROMPT_MASTER_R2_BLOCKS.BLOCK_C,
    PROMPT_MASTER_R2_BLOCKS.BLOCK_D,
  ];

  const toneAllowed = narrativeToneAllowed(opts.kernelStatus, opts.mode);
  if (opts.narrativeMode === 'painel' && toneAllowed) {
    parts.push(PROMPT_MASTER_R2_BLOCKS.BLOCK_E);
  }

  parts.push(PROMPT_MASTER_R2_BLOCKS.BLOCK_F);

  // Injeção de estado dinâmico no prompt do sistema
  const dynamicHeader = `[ESTADO OPERACIONAL ATUAL]\nKERNEL_STATUS: ${opts.kernelStatus.toUpperCase()}\nMODO: ${opts.mode.toUpperCase()}\nTOM_PERMITIDO: ${toneAllowed ? 'SIM' : 'NÃO (ACOLHIMENTO PURO)'}\n\n`;

  return dynamicHeader + parts.join('\n\n');
}

/**
 * Remove PII (dados de identificação pessoal), telefones, e-mails e valores monetários.
 * Invariante INV-12: Minimização estrita antes de qualquer transmissão externa.
 */
export function redactSensitiveText(text: string): string {
  if (!text) return '';
  return text
    // E-mails
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL REMOVIDO]')
    // Telefones brasileiros e internacionais
    .replace(/(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?(?:9\d{4}|\d{4})[-.\s]?\d{4}/g, '[TELEFONE REMOVIDO]')
    // CPF / Documentos
    .replace(/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\b\d{11}\b/g, '[DOCUMENTO REMOVIDO]')
    // Valores monetários explícitos (R$ 1.000,00 ou R$100)
    .replace(/R\$\s?[\d.,]+/gi, '[VALOR MONETÁRIO OCULTADO]');
}

export interface CompanionContextInput {
  clima: number;
  mode: OperationalMode;
  pisosCompletedCount: number;
  kernelStatus: KernelStatus;
  missionTitles: string[];
  minMissionTitle: string;
  levels: {
    general: number;
    attributes: Record<M2GAttribute, number>;
  };
  bioma: string;
  activeRegionKey?: string | null;
  threatLevel?: number | null;
  bossHpRemainingPercent?: number | null;
  activeBossCount?: number;
  austerityActive?: boolean;

  // Dados que devem ser estritamente bloqueados/removidos se passados acidentalmente
  rawJournalText?: string;
  rawDebtsOrCreditors?: any;
  healthDiseaseDetails?: string;
  altarDetails?: any;
}

export interface CompanionSnapshot {
  clima: number;
  mode: OperationalMode;
  pisos_completed: number;
  kernel_status: KernelStatus;
  mission_titles: string[];
  min_mission: string;
  level_general: number;
  attribute_levels: Record<string, number>;
  bioma: string;
  region?: {
    key: string;
    threat_level: number;
    hp_percent: number;
  } | null;
  active_boss_count: number;
  austerity: boolean;
}

/**
 * Construtor do snapshot minimizado para o Companion.
 * Aplica rigorosamente a lista de permissão da Seção 11.2 (INV-12, INV-29).
 */
export function buildCompanionContext(input: CompanionContextInput): CompanionSnapshot {
  // Limpeza e redação de títulos de missões
  const cleanMissionTitles = (input.missionTitles || [])
    .slice(0, 5) // no máximo 5 títulos
    .map((t) => redactSensitiveText(t).trim())
    .filter(Boolean);

  const cleanMinMission = redactSensitiveText(input.minMissionTitle || '').trim();

  const snapshot: CompanionSnapshot = {
    clima: Math.max(1, Math.min(10, input.clima)),
    mode: input.mode,
    pisos_completed: Math.max(0, Math.min(6, input.pisosCompletedCount)),
    kernel_status: input.kernelStatus,
    mission_titles: cleanMissionTitles,
    min_mission: cleanMinMission,
    level_general: input.levels.general,
    attribute_levels: input.levels.attributes,
    bioma: input.bioma,
    active_boss_count: input.activeBossCount || 0,
    austerity: Boolean(input.austerityActive),
    region: null,
  };

  // Se houver região ativa, expõe apenas metadados abstratos sem detalhes pessoais (INV-12)
  if (input.activeRegionKey && input.activeRegionKey !== 'altar') {
    snapshot.region = {
      key: input.activeRegionKey,
      threat_level: input.threatLevel || 1,
      hp_percent: input.bossHpRemainingPercent || 100,
    };
  }

  // ALERTA: input.altarDetails, input.rawJournalText, input.rawDebtsOrCreditors, input.healthDiseaseDetails
  // são sumariamente ignorados e NUNCA incluídos no snapshot.

  return snapshot;
}
