import type { CardState, Grade, Profile, Question } from './types';
import { QUESTIONS } from '../data/questions';
import { AUTHORS } from '../data/authors';

/**
 * RÉPÉTITION ESPACÉE (système de Leitner)
 * Une question réussie monte d'une boîte et revient de plus en plus tard ;
 * une question ratée retourne en boîte 1 et revient dès le lendemain.
 */

/** Délai en jours avant la prochaine révision, selon la boîte (index = boîte). */
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = 5;
/** À partir de cette boîte, une question est considérée comme maîtrisée. */
export const MASTERED_BOX = 4;

/** Date locale du jour au format AAAA-MM-JJ. */
export function today(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function schedule(card: CardState | undefined, grade: Grade): CardState {
  const prev = card ?? { box: 0, due: today(), seen: 0, correct: 0, lapses: 0 };
  let box: number;
  if (grade === 'ok') box = prev.box === 0 ? 2 : Math.min(prev.box + 1, MAX_BOX);
  else if (grade === 'half') box = Math.max(prev.box, 1);
  else box = 1;
  return {
    box,
    due: today(INTERVALS[box]),
    seen: prev.seen + 1,
    correct: prev.correct + (grade === 'ok' ? 1 : 0),
    lapses: prev.lapses + (grade === 'ko' && prev.box > 0 ? 1 : 0),
  };
}

export const isDue = (c: CardState | undefined) => !!c && c.due <= today();
export const isMastered = (c: CardState | undefined) => !!c && c.box >= MASTERED_BOX;
/** Carnet d'erreurs : questions vues dont la dernière réponse n'était pas juste. */
export const isMistake = (c: CardState | undefined) => !!c && c.seen > 0 && c.box <= 1;

export function dueQuestions(p: Profile): Question[] {
  return QUESTIONS.filter((q) => isDue(p.cards[q.id])).sort((a, b) => {
    const ca = p.cards[a.id];
    const cb = p.cards[b.id];
    return ca.due === cb.due ? ca.box - cb.box : ca.due < cb.due ? -1 : 1;
  });
}

export const mistakes = (p: Profile) => QUESTIONS.filter((q) => isMistake(p.cards[q.id]));

export interface Mastery {
  total: number;
  seen: number;
  mastered: number;
}

export function mastery(p: Profile, qs: Question[]): Mastery {
  let seen = 0;
  let mastered = 0;
  for (const q of qs) {
    const c = p.cards[q.id];
    if (c) seen++;
    if (isMastered(c)) mastered++;
  }
  return { total: qs.length, seen, mastered };
}

/** Questions d'un groupe : pour une notion, on inclut aussi les questions qui la mobilisent ailleurs. */
export function questionsOfGroup(group: string): Question[] {
  return QUESTIONS.filter((q) => q.group === group || q.notions?.includes(group as never));
}

export const questionsOfAuthor = (id: string) => QUESTIONS.filter((q) => q.authors?.includes(id));

export type Tier = 0 | 1 | 2 | 3;
export const TIER_NAME = ['Inconnue', 'Bronze', 'Argent', 'Or'] as const;

/** Niveau d'une carte de philosophe : bronze (une bonne réponse), argent (la moitié retenue), or (tout maîtrisé). */
export function authorTier(p: Profile, authorId: string): Tier {
  const qs = questionsOfAuthor(authorId);
  if (!qs.length) return 0;
  const cards = qs.map((q) => p.cards[q.id]);
  if (!cards.some((c) => c && c.correct > 0)) return 0;
  if (cards.every((c) => isMastered(c))) return 3;
  const retained = cards.filter((c) => c && c.box >= 3).length;
  if (retained >= Math.ceil(qs.length / 2)) return 2;
  return 1;
}

export function tierCounts(p: Profile): [number, number, number, number] {
  const counts: [number, number, number, number] = [0, 0, 0, 0];
  for (const a of AUTHORS) {
    const t = authorTier(p, a.id);
    for (let k = 1; k <= t; k++) counts[k]++;
  }
  counts[0] = AUTHORS.length;
  return counts;
}

/** Nombre de jours consécutifs d'étude, jusqu'à aujourd'hui (ou hier si rien encore aujourd'hui). */
export function studyStreak(p: Profile): number {
  const days = new Set(p.studyDays);
  let offset = days.has(today()) ? 0 : -1;
  let n = 0;
  while (days.has(today(offset))) {
    n++;
    offset--;
  }
  return n;
}

/** Une citation est révélée (carte et carnet) dès que la question « Qui a dit ? » correspondante a été réussie. */
export const citationKnown = (p: Profile, authorId: string, index: number) => (p.cards[`cit-${authorId}-${index + 1}`]?.correct ?? 0) > 0;

/** Nombre de questions réussies au moins une fois sur une notion (pour débloquer sa fiche). */
export const notionCorrect = (p: Profile, notion: string) => questionsOfGroup(notion).filter((q) => (p.cards[q.id]?.correct ?? 0) > 0).length;
