/**
 * Vérification tolérante des réponses saisies au clavier.
 * Ignore : majuscules, accents, ponctuation, espaces superflus, articles en début de réponse.
 * Tolère une petite faute de frappe sur les réponses longues (jamais sur les nombres).
 */

const LEADING_ARTICLES = /^(le|la|les|l|un|une|des|du|the)\s+/;

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(LEADING_ARTICLES, '')
    .trim();
}

const compact = (s: string) => s.replace(/\s+/g, '');

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

function allowedTypos(answer: string): number {
  if (/\d/.test(answer)) return 0;
  if (answer.length >= 10) return 2;
  if (answer.length >= 5) return 1;
  return 0;
}

export type CheckResult = { correct: boolean; approximate: boolean };

export function checkAnswer(given: string, accepted: string[]): CheckResult {
  const g = compact(normalize(given));
  if (!g) return { correct: false, approximate: false };

  for (const a of accepted) {
    if (compact(normalize(a)) === g) return { correct: true, approximate: false };
  }
  for (const a of accepted) {
    const n = compact(normalize(a));
    if (levenshtein(n, g) <= allowedTypos(n)) return { correct: true, approximate: true };
  }
  return { correct: false, approximate: false };
}
