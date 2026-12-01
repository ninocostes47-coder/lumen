import type { Difficulty, GroupId, NotionId, Question } from '../game/types';

/**
 * Petits raccourcis pour écrire les questions de façon lisible.
 *   W(...) : réponse écrite      M(...) : choix multiple      K(...) : carte de révision
 * Difficulté : 'f' facile · 'm' moyen · 'd' difficile · 'e' expert
 * tags : { a: [auteurs], n: [notions] }
 */

type D = 'f' | 'm' | 'd' | 'e';
type Tags = { a?: string[]; n?: NotionId[] };

const DIFF: Record<D, Difficulty> = { f: 'facile', m: 'moyen', d: 'difficile', e: 'expert' };

const base = (id: string, group: GroupId, d: D, question: string, explanation: string, t: Tags) => ({
  id,
  group,
  difficulty: DIFF[d],
  question,
  explanation,
  authors: t.a,
  notions: t.n,
});

export const W = (id: string, group: GroupId, d: D, question: string, answers: string[], explanation: string, t: Tags = {}): Question => ({
  ...base(id, group, d, question, explanation, t),
  format: 'ecrite',
  answers,
});

export const M = (id: string, group: GroupId, d: D, question: string, correct: string, wrong: [string, string, string], explanation: string, t: Tags = {}): Question => ({
  ...base(id, group, d, question, explanation, t),
  format: 'qcm',
  answers: [correct],
  wrong,
});

export const K = (id: string, group: GroupId, d: D, question: string, answer: string, explanation: string, t: Tags = {}): Question => ({
  ...base(id, group, d, question, explanation, t),
  format: 'carte',
  answers: [answer],
});
