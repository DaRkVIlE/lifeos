import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Story E1.11: Auditoria Contínua dos 5 Pilares (Item 73 M2G-I 6.1 R3)', () => {
  const m2gDir = path.resolve(__dirname, '..');
  const componentsDir = path.resolve(__dirname, '../../../components/m2g');

  function collectTsFiles(dir: string): string[] {
    if (!fs.existsSync(dir)) return [];
    const results: string[] = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== '__tests__') {
          results.push(...collectTsFiles(full));
        }
      } else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
        results.push(full);
      }
    }
    return results;
  }

  const allFiles = [...collectTsFiles(m2gDir), ...collectTsFiles(componentsDir)];

  it('Pilar 1 (INV-19): Não deve conter Math.random() em arquivos de produto M2G', () => {
    const mathRandomViolations: string[] = [];

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (content.includes('Math.random(')) {
        mathRandomViolations.push(path.basename(file));
      }
    }

    expect(mathRandomViolations).toHaveLength(0);
  });

  it('Pilar 2 (INV-10): Não deve conter menções a leaderboards sociais ou ranking competitivo', () => {
    const socialRankingViolations: string[] = [];
    const regex = /\b(leaderboard|ranking_global|social_ladder|pvp_score|competitors_rank)\b/i;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (regex.test(content)) {
        socialRankingViolations.push(path.basename(file));
      }
    }

    expect(socialRankingViolations).toHaveLength(0);
  });

  it('Pilar 3 (INV-24): Não deve conter temporizadores de escassez artificial ou destruição de streak', () => {
    const fomoViolations: string[] = [];
    const regex = /\b(streak_punishment|lose_xp_penalty|destroy_progress|fomo_timer|expires_in_hours)\b/i;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (regex.test(content)) {
        fomoViolations.push(path.basename(file));
      }
    }

    expect(fomoViolations).toHaveLength(0);
  });

  it('Pilar 4 & 5 (INV-04, INV-17, INV-31): Respeito a pisos vitais e supressão de voz em crise', () => {
    // Verifica que kernel.ts e companion.ts implementam as travas
    const kernelContent = fs.readFileSync(path.join(m2gDir, 'kernel.ts'), 'utf8');
    const companionContent = fs.readFileSync(path.join(m2gDir, 'companion.ts'), 'utf8');

    expect(kernelContent).toContain('g7');
    expect(kernelContent).toContain('none');
    expect(companionContent).toContain('narrativeToneAllowed');
    expect(companionContent).toContain('redactSensitiveText');
  });
});
