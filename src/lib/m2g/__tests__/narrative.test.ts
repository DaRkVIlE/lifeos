import { describe, it, expect } from 'vitest';
import {
  NEUTRAL_TERMS,
  PANEL_TERMS,
  narrativeToneAllowed,
  actLabel,
  getNarrativePackage,
  MAKER_OFFICIAL_TITLE,
} from '../narrative';
import { computeXp, computeRp, splitXp } from '../economy';
import type { KernelStatus, OperationalMode } from '../types';

describe('Story E1.12: Camada Narrativa, Voz do Painel e Interruptor de Tom (INV-30, INV-31)', () => {
  describe('AC1: Paridade Estrita de Chaves entre Neutro e Painel (ADR-18)', () => {
    it('deve possuir exatamente as mesmas chaves nos dois dicionários', () => {
      const neutralKeys = Object.keys(NEUTRAL_TERMS).sort();
      const panelKeys = Object.keys(PANEL_TERMS).sort();

      expect(neutralKeys).toEqual(panelKeys);
      expect(neutralKeys.length).toBeGreaterThan(10);
    });

    it('deve possuir o termo "Ajuda Imediata" idêntico e sóbrio em ambos os pacotes', () => {
      expect(NEUTRAL_TERMS.supportAction).toBe('Ajuda Imediata');
      expect(PANEL_TERMS.supportAction).toBe('Ajuda Imediata');
    });

    it('deve conter o título oficial de Classe Maker conforme D-33', () => {
      expect(MAKER_OFFICIAL_TITLE).toBe(
        'Meta-gamification Architect, Kernel-Engineered Realms'
      );
    });
  });

  describe('AC3: Interruptor de Tom Obrigatório (INV-31)', () => {
    const activeModes: OperationalMode[] = ['normal', 'foco', 'recup'];

    it('deve permitir tom do painel sob kernel "none" ou "yellow" em modos operacionais normais', () => {
      for (const m of activeModes) {
        expect(narrativeToneAllowed('none', m)).toBe(true);
        expect(narrativeToneAllowed('yellow', m)).toBe(true);
      }
    });

    it('deve DESLIGAR o tom incondicionalmente sob KernelStatus "red" (Alerta Vermelho)', () => {
      for (const m of activeModes) {
        expect(narrativeToneAllowed('red', m)).toBe(false);
      }
    });

    it('deve DESLIGAR o tom incondicionalmente sob KernelStatus "g7" (Crise Vital / CVV 188)', () => {
      for (const m of activeModes) {
        expect(narrativeToneAllowed('g7', m)).toBe(false);
      }
    });

    it('deve DESLIGAR o tom incondicionalmente sob modo "sobrev" (Sobrevivência)', () => {
      const statuses: KernelStatus[] = ['none', 'yellow', 'red', 'g7'];
      for (const s of statuses) {
        expect(narrativeToneAllowed(s, 'sobrev')).toBe(false);
      }
    });

    it('deve forçar fallback para NEUTRAL_TERMS quando o tom for vetado pelo Kernel', () => {
      // Usuário configurou 'painel', mas o Kernel está em 'red'
      const pkgRed = getNarrativePackage('painel', 'red', 'normal');
      expect(pkgRed.appName).toBe(NEUTRAL_TERMS.appName);
      expect(pkgRed.task).toBe(NEUTRAL_TERMS.task);

      // Usuário configurou 'painel', mas o Kernel está em 'g7'
      const pkgG7 = getNarrativePackage('painel', 'g7', 'normal');
      expect(pkgG7.appName).toBe(NEUTRAL_TERMS.appName);

      // Usuário configurou 'painel' em modo normal com Kernel none -> usa PANEL_TERMS
      const pkgOk = getNarrativePackage('painel', 'none', 'normal');
      expect(pkgOk.appName).toBe(PANEL_TERMS.appName);
      expect(pkgOk.task).toBe('Missão');
    });

    it('deve respeitar a escolha do usuário se ele selecionar "neutro" mesmo sob Kernel saudável', () => {
      const pkg = getNarrativePackage('neutro', 'none', 'normal');
      expect(pkg.appName).toBe(NEUTRAL_TERMS.appName);
      expect(pkg.task).toBe(NEUTRAL_TERMS.task);
    });
  });

  describe('AC4: A Camada Narrativa Não Altera Números Matemáticos (INV-30)', () => {
    it('o cálculo de XP e RP deve ser rigorosamente o mesmo em qualquer modo narrativo', () => {
      const xp = computeXp(50, 50, 30);
      const rp = computeRp({ d: 50, u: 50, f: 30, completed: true });
      const split = splitXp(xp, true);

      // Valores numéricos determinísticos: 50 * 50 * 130 / 10000 = 32.5 -> 33
      expect(xp).toBe(33);
      expect(rp).toBe(50);
      expect(split.primary + split.secondary).toBe(xp);
    });
  });

  describe('AC5: Rótulos Derivados de Atos (Handoff 19.5)', () => {
    it('deve mapear corretamente a progressão de Atos a partir das Fases', () => {
      expect(actLabel(0)).toEqual({
        act: 'Ato 0',
        title: 'O Despertar',
        scene: 'Baseline de 14 dias e Expedições Iniciais',
      });

      expect(actLabel(1, false)).toEqual({
        act: 'Ato I',
        title: 'Treino Secreto',
        scene: 'Pisos, Missão Mínima, Janela e Ancoragem',
      });

      expect(actLabel(1, true)).toEqual({
        act: 'Ato II',
        title: 'A Primeira Dungeon',
        scene: 'Revisão de 30 dias · Resultado Continuar',
      });

      expect(actLabel(2)).toEqual({
        act: 'Ato III',
        title: 'A Cidade Urbanizada',
        scene: 'Cidadela e Estradas Estruturadas',
      });

      expect(actLabel(3)).toEqual({
        act: 'Ato IV',
        title: 'A Forja e os Portões',
        scene: 'Questlines, Skill Tree, Earthrealm e Primeiras Sombras',
      });

      expect(actLabel(4)).toEqual({
        act: 'Ato V',
        title: 'A Ascensão',
        scene: 'Operação Contínua e Extração sobre Generais Contidos',
      });
    });
  });
});
