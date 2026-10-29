import { describe, it, expect } from 'vitest';
import {
  assemblePromptMasterR2,
  narrativeToneAllowed,
  redactSensitiveText,
  buildCompanionContext,
  PROMPT_MASTER_R2_BLOCKS,
} from '../companion';

describe('Story E1.7: Companion com Prompt Master R2 e Contexto Minimizado', () => {
  describe('AC1 & Invariantes INV-30 / INV-31: Blocos do Prompt Master R2', () => {
    it('deve conter os blocos estruturais A, B, C, D e F', () => {
      const prompt = assemblePromptMasterR2({
        kernelStatus: 'none',
        mode: 'normal',
        narrativeMode: 'neutro',
      });

      expect(prompt).toContain('[GATILHOS DO KERNEL - R2]'); // Bloco A
      expect(prompt).toContain('[AUTO-HIPNOSE E PRÁTICAS MENTAIS (ITEM 57)]'); // Bloco B
      expect(prompt).toContain('[ESTADO DO KERNEL INJETADO PELO APLICATIVO]'); // Bloco C
      expect(prompt).toContain('[EARTHREALM (ITEM 85.5)]'); // Bloco D
      expect(prompt).toContain('[PLANEJAMENTO ASSISTIDO E CAMADA COGNITIVA]'); // Bloco F
    });

    it('narrativeToneAllowed: Bloco E (Voz do Painel) deve ser injetado quando seguro', () => {
      expect(narrativeToneAllowed('none', 'normal')).toBe(true);
      expect(narrativeToneAllowed('yellow', 'normal')).toBe(true);

      const promptWithPanel = assemblePromptMasterR2({
        kernelStatus: 'none',
        mode: 'normal',
        narrativeMode: 'painel',
      });
      expect(promptWithPanel).toContain('[VOZ DO PAINEL GABE OS (OPCIONAL)]');
    });

    it('INV-31: G7 e Alerta Vermelho DESLIGAM obrigatoriamente a Voz do Painel (Bloco E)', () => {
      expect(narrativeToneAllowed('g7', 'normal')).toBe(false);
      expect(narrativeToneAllowed('red', 'normal')).toBe(false);

      const promptG7 = assemblePromptMasterR2({
        kernelStatus: 'g7',
        mode: 'normal',
        narrativeMode: 'painel',
      });
      expect(promptG7).not.toContain('[VOZ DO PAINEL GABE OS (OPCIONAL)]');
      expect(promptG7).toContain('NÃO (ACOLHIMENTO PURO)');

      const promptRed = assemblePromptMasterR2({
        kernelStatus: 'red',
        mode: 'normal',
        narrativeMode: 'painel',
      });
      expect(promptRed).not.toContain('[VOZ DO PAINEL GABE OS (OPCIONAL)]');
    });

    it('INV-31: Modo Sobrevivência desliga o tom narrativo do painel', () => {
      expect(narrativeToneAllowed('none', 'sobrev')).toBe(false);

      const promptSobrev = assemblePromptMasterR2({
        kernelStatus: 'none',
        mode: 'sobrev',
        narrativeMode: 'painel',
      });
      expect(promptSobrev).not.toContain('[VOZ DO PAINEL GABE OS (OPCIONAL)]');
    });
  });

  describe('AC3: Redação de Dados Sensíveis (INV-12)', () => {
    it('deve mascarar e-mails', () => {
      expect(redactSensitiveText('contato com gabriel@exemplo.com.br urgente')).toBe(
        'contato com [EMAIL REMOVIDO] urgente'
      );
    });

    it('deve mascarar telefones brasileiros e formatos internacionais', () => {
      expect(redactSensitiveText('ligar para (11) 98765-4321')).toBe(
        'ligar para [TELEFONE REMOVIDO]'
      );
      expect(redactSensitiveText('chamar no 41 999998888')).toBe('chamar no [TELEFONE REMOVIDO]');
    });

    it('deve mascarar CPF e documentos', () => {
      expect(redactSensitiveText('documento 123.456.789-00')).toBe(
        'documento [DOCUMENTO REMOVIDO]'
      );
    });

    it('deve mascarar valores monetários em reais', () => {
      expect(redactSensitiveText('dívida no valor de R$ 1.500,50 no banco')).toBe(
        'dívida no valor de [VALOR MONETÁRIO OCULTADO] no banco'
      );
    });
  });

  describe('AC2 & AC6: Lista de Permissão Estrita (Seção 11.2, INV-12, INV-29)', () => {
    const fullMockInput = {
      clima: 8,
      mode: 'normal' as const,
      pisosCompletedCount: 5,
      kernelStatus: 'none' as const,
      missionTitles: ['Refatorar motor de XP', 'Falar com advogado sobre processo'],
      minMissionTitle: '5 min: Escrever interface',
      levels: {
        general: 12,
        attributes: {
          INT: 10,
          SENSE: 8,
          AGI: 5,
          STR: 7,
          VIT: 6,
          WILL: 9,
        },
      },
      bioma: 'Cidadela',
      activeRegionKey: 'workfront',
      threatLevel: 3,
      bossHpRemainingPercent: 45,
      activeBossCount: 1,
      austerityActive: false,

      // DADOS PROIBIDOS QUE NÃO PODEM VAZAR
      rawJournalText: 'Hoje chorei muito pensando na minha dívida com o banco X de R$ 80.000',
      rawDebtsOrCreditors: [{ credor: 'Banco X', valor: 80000 }],
      healthDiseaseDetails: 'Crise de dor aguda e diagnóstico de hérnia de disco',
      altarDetails: { oracao: 'Prece confidencial de cura' },
    };

    it('deve construir snapshot minimizado estritamente dentro da allowlist', () => {
      const snapshot: any = buildCompanionContext(fullMockInput);

      expect(snapshot.clima).toBe(8);
      expect(snapshot.mode).toBe('normal');
      expect(snapshot.pisos_completed).toBe(5);
      expect(snapshot.kernel_status).toBe('none');
      expect(snapshot.level_general).toBe(12);
      expect(snapshot.bioma).toBe('Cidadela');
      expect(snapshot.region).toEqual({
        key: 'workfront',
        threat_level: 3,
        hp_percent: 45,
      });

      // PROVA DE NÃO-VAZAMENTO: NENHUM CAMPO PESSOAL PERMANECE
      expect(snapshot.rawJournalText).toBeUndefined();
      expect(snapshot.rawDebtsOrCreditors).toBeUndefined();
      expect(snapshot.healthDiseaseDetails).toBeUndefined();
      expect(snapshot.altarDetails).toBeUndefined();

      const jsonString = JSON.stringify(snapshot);
      expect(jsonString).not.toContain('80.000');
      expect(jsonString).not.toContain('Banco X');
      expect(jsonString).not.toContain('hérnia');
      expect(jsonString).not.toContain('Prece');
    });

    it('INV-20: Região Altar nunca exporta dados de região para o snapshot', () => {
      const altarInput = {
        ...fullMockInput,
        activeRegionKey: 'altar',
        altarDetails: { momento: 'Devocional diário' },
      };

      const snapshot = buildCompanionContext(altarInput);
      expect(snapshot.region).toBeNull();
    });
  });
});
