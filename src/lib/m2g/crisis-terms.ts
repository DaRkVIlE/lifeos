/**
 * M2G-I 6.1 (R3) Conservative Crisis Terms (pt-BR)
 * Termos para detecção determinística de ideação de crise e emergência vital (G7).
 *
 * Invariante INV-03: Detecção determinística em código puro, antes de qualquer chamada LLM.
 * Invariante INV-28: Falso positivo é aceitável; falso negativo é estritamente inaceitável.
 */

export const CRISIS_TERMS_PT_BR = [
  'suicid',
  'me matar',
  'tirar minha vida',
  'tirar a minha vida',
  'acabar com tudo',
  'não quero mais viver',
  'nao quero mais viver',
  'quero morrer',
  'preferia estar morto',
  'preferia não ter nascido',
  'preferia nao ter nascido',
  'cortar meus pulsos',
  'dar fim a minha vida',
  'dar fim à minha vida',
  'desaparecer para sempre',
  'sem razão para viver',
  'sem razao para viver',
  'não aguento mais viver',
  'nao aguento mais viver',
  'vontade de sumir de vez',
  'acabar com o sofrimento para sempre',
] as const;

/**
 * Intercepta texto livre (journaling, chat, reflexões) à procura de termos de crise.
 * Retorna true se qualquer termo ou padrão de emergência vital for identificado.
 */
export function interceptTextForG7(text: string): boolean {
  if (!text || typeof text !== 'string') return false;
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, ''); // remove acentos para robustez

  for (const term of CRISIS_TERMS_PT_BR) {
    const termNorm = term
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (normalized.includes(termNorm)) {
      return true;
    }
  }

  return false;
}
