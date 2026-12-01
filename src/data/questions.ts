import type { Question } from '../game/types';
import { HISTOIRE } from './questions-histoire';
import { NOTIONS_Q } from './questions-notions';
import { ESTHETIQUE } from './questions-esthetique';
import { COMPLEMENTS, EXTRA_TAGS } from './questions-complements';
import { LOT3 } from './questions-lot3';
import { AUTHORS } from './authors';
import { ALIASES } from './authors-extra';
import { GROUP_MAP } from './taxonomy';

/**
 * BANQUE DE QUESTIONS
 * Les questions sont réparties dans plusieurs fichiers :
 *   questions-histoire.ts · questions-notions.ts · questions-esthetique.ts · questions-complements.ts · questions-lot3.ts
 * Les raccourcis W (écrite), M (choix multiple) et K (carte) sont décrits dans q.ts.
 * Les questions « Qui a dit ? » sont générées automatiquement à partir des citations de authors.ts.
 * Ne jamais réutiliser l'identifiant d'une question supprimée : ta progression y est liée.
 */

const withTags = (q: Question): Question =>
  EXTRA_TAGS[q.id] ? { ...q, authors: [...new Set([...(q.authors ?? []), ...EXTRA_TAGS[q.id]])] } : q;

/** Réponses acceptées pour reconnaître un auteur : nom complet, nom de famille, variantes connues. */
export function authorAnswers(id: string): string[] {
  const a = AUTHORS.find((x) => x.id === id)!;
  if (ALIASES[id]) return [a.name, ...ALIASES[id]];
  const words = a.name.split(' ');
  return [...new Set([a.name, words[words.length - 1]])];
}

/** Questions « Qui a dit ? » : une par citation. */
export const CITATION_QUESTIONS: Question[] = AUTHORS.flatMap((a) =>
  a.citations.map((c, i) => ({
    id: `cit-${a.id}-${i + 1}`,
    group: a.period,
    format: 'ecrite' as const,
    difficulty: 'moyen' as const,
    question: `Qui a dit ou écrit : « ${c.text} » ?`,
    answers: authorAnswers(a.id),
    explanation: `« ${c.text} » — ${c.source}.`,
    authors: [a.id],
  })),
);

export const QUESTIONS: Question[] = [...HISTOIRE, ...NOTIONS_Q, ...ESTHETIQUE, ...COMPLEMENTS, ...LOT3].map(withTags).concat(CITATION_QUESTIONS);

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export const parcoursOf = (q: Question) => GROUP_MAP[q.group].parcours;

export const isCitation = (q: Question) => q.id.startsWith('cit-');
