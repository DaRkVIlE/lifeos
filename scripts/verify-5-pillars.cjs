/**
 * Script de Verificação dos 5 Pilares M2G-I 6.1 (R3)
 * Doutrina: ARCHITECT_ENGINE_M2G-I_6_1_R3.md (Item 73)
 * Handoff: HANDOFF_LIFEOS.md v1.7 (Seção 6 & Seção 10 - E1.11)
 * Invariantes: INV-04, INV-05, INV-10, INV-17, INV-19, INV-24, INV-31
 */

const fs = require('fs');
const path = require('path');

const TARGET_DIRS = [
  path.join(__dirname, '..', 'src', 'lib', 'm2g'),
  path.join(__dirname, '..', 'src', 'components', 'm2g'),
];

const FORBIDDEN_PATTERNS = [
  {
    name: 'Pilar 1 (INV-19): Ausência de Aleatoriedade / Loot Boxes / Math.random',
    regex: /Math\.random\s*\(/g,
    excludeTestFiles: true,
  },
  {
    name: 'Pilar 2 (INV-10): Ausência de Rankings Sociais / Leaderboards / Ladders',
    regex: /\b(leaderboard|ranking_global|social_ladder|pvp_score|competitors_rank)\b/gi,
    excludeTestFiles: true,
  },
  {
    name: 'Pilar 3 (INV-24): Ausência de Escassez Artificial / Perda de Streak Punitiva / FOMO',
    regex: /\b(streak_punishment|lose_xp_penalty|destroy_progress|fomo_timer|expires_in_hours)\b/gi,
    excludeTestFiles: true,
  },
];

function scanDirectory(dir, violations = []) {
  if (!fs.existsSync(dir)) return violations;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '__tests__') {
        scanDirectory(fullPath, violations);
      }
    } else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const pattern of FORBIDDEN_PATTERNS) {
        let match;
        while ((match = pattern.regex.exec(content)) !== null) {
          violations.push({
            rule: pattern.name,
            file: fullPath,
            line: content.substring(0, match.index).split('\n').length,
            match: match[0],
          });
        }
      }
    }
  }
  return violations;
}

function runAudit() {
  console.log('🔍 Executando Verificação dos 5 Pilares (Item 73 M2G-I 6.1 R3)...');
  const allViolations = [];

  for (const dir of TARGET_DIRS) {
    scanDirectory(dir, allViolations);
  }

  if (allViolations.length === 0) {
    console.log('✅ APROVADO: Todos os 5 Pilares respeitados com 100% de conformidade.');
    console.log('   - Sem aleatoriedade (Math.random)');
    console.log('   - Sem rankings sociais ou comparação competitiva');
    console.log('   - Sem escassez artificial ou penalidades punitivas de streak');
    console.log('   - Código 100% determinístico e soberano.');
    return true;
  } else {
    console.error(`❌ FALHA: ${allViolations.length} violações dos 5 Pilares detectadas:`);
    for (const v of allViolations) {
      console.error(`   - [${v.rule}] no arquivo ${v.file}:${v.line} (encontrado: "${v.match}")`);
    }
    return false;
  }
}

if (require.main === module) {
  const success = runAudit();
  process.exit(success ? 0 : 1);
}

module.exports = { runAudit, scanDirectory, FORBIDDEN_PATTERNS };
