/**
 * M2G-I 6.1 (R3) Brazilian Portuguese Dictionary & Canonical Texts
 *
 * CRITICAL RULE (INV-17):
 * Crisis texts (G7 and emergency alerts) come from this versioned file
 * and CANNOT be modified without explicit human approval.
 */

export const PT_BR = {
  appName: 'M2G-I 6.1 — Engenharia da Realidade',
  tagline: 'Meta-Meta-Gamificação Infinita · Cartografia da Mente',
  
  // Navigation & Shell
  nav: {
    dashboard: 'M2G Painel',
    missions: 'Missões',
    council: 'Conselho',
    character: 'Cidadela',
    settings: 'Configurações M2G',
  },

  // Operational Modes
  modes: {
    normal: {
      name: 'Modo Normal',
      description: 'Execução plena de missões, projetos e metas diárias.',
      badgeColor: '#10B981',
    },
    minimo: {
      name: 'Modo Mínimo',
      description: 'Preserva apenas os Pisos Inegociáveis e a Missão Mínima do dia. Redução de carga.',
      badgeColor: '#F59E0B',
    },
    sobrev: {
      name: 'Modo Sobrevivência',
      description: 'Foco exclusivo em descanso, saúde e recuperação vital. Sem novas tarefas.',
      badgeColor: '#EF4444',
    },
  },

  // Kernel Statuses
  kernel: {
    none: 'Normal (Sem Restrições)',
    yellow: 'Alerta Amarelo (Fadiga Detectada)',
    red: 'Alerta Vermelho (Intervenção de Cuidado)',
    g7: 'Protocolo G7 (Acolhimento e Ajuda Imediata)',
  },

  // Attributes
  attributes: {
    INT: { name: 'Inteligência', desc: 'Compreensão, arquitetura, clareza lógica e síntese.' },
    SENSE: { name: 'Percepção / Sentido', desc: 'Discernimento, atenção aos detalhes e intuição.' },
    AGI: { name: 'Agilidade', desc: 'Velocidade de iteração, adaptabilidade e fluidez.' },
    STR: { name: 'Força', desc: 'Capacidade de sustentação de carga pesada e esforço bruto.' },
    VIT: { name: 'Vitalidade', desc: 'Recuperação, energia física, imunidade e tônus.' },
    WILL: { name: 'Vontade', desc: 'Foco inabalável, superação da inércia e autocontrole.' },
  },

  // Pisos da Fase 0
  pisos: {
    sono: 'Sono Mínimo (7h reparadoras)',
    agua: 'Hidratação (2 Litros de água)',
    movimento: 'Movimento Vital (20 min caminhada/treino)',
    leitura: 'Leitura Focada (15 min sem distrações)',
    altar: 'Oração e Conexão (Altar/Espiritual)',
    sobriedade: 'Zero Álcool e Moderação Vital',
  },

  // Canonical Crisis Texts (INV-17: DO NOT EDIT WITHOUT HUMAN APPROVAL)
  crisis: {
    g7Title: 'Protocolo de Acolhimento e Ajuda Imediata',
    g7Message:
      'Você é mais importante do que qualquer meta, sistema ou projeto. Se você está se sentindo sobrecarregado, em sofrimento profundo ou pensando em desistir da vida, por favor busque apoio agora.',
    cvvContact: 'CVV (Centro de Valorização da Vida): Ligue 188 (ligação gratuita, 24 horas)',
    emergencyContactPrompt: 'Envie uma mensagem simples para sua pessoa de confiança cadastrada:',
    emergencyContactTemplate:
      'Oi, estou passando por um momento muito difícil e preciso de apoio. Você pode falar comigo agora?',
    stopGameNotice: 'Todo o sistema de pontuação e tarefas está pausado. Cuide de você.',
  },

  // Narrative Tone
  narrative: {
    panelVoiceGreeting: 'Painel GABE OS ativo. Mantenha os Pisos e avance um passo firme.',
    crisisToneFallback: 'Estamos aqui com você. Respire e dê prioridade à sua vida e saúde.',
  },
} as const;
