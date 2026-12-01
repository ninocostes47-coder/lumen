import type { Question } from '../game/types';
import { HISTOIRE } from './questions-histoire';
import { NOTIONS_Q } from './questions-notions';
import { ESTHETIQUE } from './questions-esthetique';
import { GROUP_MAP } from './taxonomy';

/**
 * BANQUE DE QUESTIONS
 * Les questions sont réparties dans trois fichiers, un par parcours :
 *   questions-histoire.ts · questions-notions.ts · questions-esthetique.ts
 * Les raccourcis W (écrite), M (choix multiple) et K (carte) sont décrits dans q.ts.
 * Ne jamais réutiliser l'identifiant d'une question supprimée : ta progression y est liée.
 */
export const QUESTIONS: Question[] = [...HISTOIRE, ...NOTIONS_Q, ...ESTHETIQUE];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export const parcoursOf = (q: Question) => GROUP_MAP[q.group].parcours;
