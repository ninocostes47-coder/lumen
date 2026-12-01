import type { ActiveGame, AnswerRecord, GameMode, GameSummary, Grade, ParcoursId, PlayLevel, Profile, Question, RewardKind } from './types';
import { CITATION_QUESTIONS, QUESTIONS, QUESTION_MAP, isCitation, parcoursOf } from '../data/questions';
import { DIFFICULTY_INFO, GROUP_MAP, PARCOURS_MAP } from '../data/taxonomy';
import { AUTHOR_MAP } from '../data/authors';
import { BACKGROUNDS, BADGES, THEMES, TITLES, isMet } from '../data/rewards';
import { levelFromXp } from './levels';
import { checkAnswer } from './answer';
import { INTERVALS, dueQuestions, isDue, mistakes, questionsOfAuthor, questionsOfGroup, schedule, today } from './srs';

export const PRACTICE_SIZE = 10;
export const EXAM_SIZE = 20;
export const DAILY_GOALS = [5, 12, 20];
export const PERFECT_BONUS = 50;
export const SESSION_BONUS = 30;

/** Bonus de série : à partir de 3 bonnes réponses d'affilée (+5, +10, +15, puis +20 max). */
export function streakBonus(streak: number): number {
  if (streak < 3) return 0;
  return Math.min(streak - 2, 4) * 5;
}

export function modeLabel(mode: GameMode): string {
  if (mode === 'seance') return 'Séance du jour';
  if (mode === 'erreurs') return 'Carnet d’erreurs';
  if (mode === 'faibles') return 'Points faibles';
  if (mode === 'citations') return 'Qui a dit ?';
  if (mode === 'examen') return 'Examen blanc';
  const [kind, id] = mode.split(':');
  if (kind === 'g') return GROUP_MAP[id as keyof typeof GROUP_MAP]?.name ?? 'Entraînement';
  if (kind === 'p') return PARCOURS_MAP[id as ParcoursId]?.name ?? 'Entraînement';
  if (kind === 'a') return AUTHOR_MAP[id]?.name ?? 'Entraînement';
  return 'Entraînement';
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Les trois niveaux de jeu : difficulté visée des nouvelles questions et multiplicateur d'XP. */
export const PLAY_LEVELS: Record<PlayLevel, { label: string; mult: number; multLabel: string; target?: number; hint: string }> = {
  facile: { label: 'Facile', mult: 0.5, multLabel: '×0,5', target: 1.3, hint: 'Questions faciles et moyennes' },
  normal: { label: 'Normal', mult: 1, multLabel: '×1', hint: 'Adaptées à ton niveau' },
  difficile: { label: 'Difficile', mult: 1.5, multLabel: '×1,5', target: 3.55, hint: 'Questions difficiles et expert' },
};

/** Difficulté visée selon le niveau de jeu choisi (ou, en normal, selon le niveau atteint). */
function targetFor(p: Profile): number {
  return PLAY_LEVELS[p.settings.level ?? 'normal'].target ?? targetRank(levelFromXp(p.xp));
}

/** Difficulté visée pour les nouvelles questions, selon le niveau du joueur. */
function targetRank(level: number): number {
  if (level < 4) return 1.6;
  if (level < 10) return 2.1;
  if (level < 20) return 2.7;
  return 3.3;
}

/** Choisit des questions jamais vues, adaptées au niveau, en variant les parcours et les groupes. */
function pickNew(p: Profile, pool: Question[], count: number, exclude: Set<string>): Question[] {
  const target = targetFor(p);
  // Un peu de hasard pour mélanger les difficultés voisines de la cible.
  const score = new Map(pool.map((q) => [q.id, Math.abs(DIFFICULTY_INFO[q.difficulty].rank - target) + Math.random() * 0.9]));
  const candidates = pool.filter((q) => !p.cards[q.id] && !exclude.has(q.id)).sort((a, b) => score.get(a.id)! - score.get(b.id)!);
  const picked: Question[] = [];
  const perGroup: Record<string, number> = {};
  const perParcours: Record<string, number> = {};
  for (const pass of [1, 2]) {
    for (const q of candidates) {
      if (picked.length >= count) break;
      if (picked.includes(q)) continue;
      const par = parcoursOf(q);
      if (pass === 1 && ((perGroup[q.group] ?? 0) >= 2 || (perParcours[par] ?? 0) >= Math.ceil(count / 2))) continue;
      picked.push(q);
      perGroup[q.group] = (perGroup[q.group] ?? 0) + 1;
      perParcours[par] = (perParcours[par] ?? 0) + 1;
    }
  }
  return picked;
}

/** Ordonne une partie : difficulté croissante, en évitant deux questions du même groupe d'affilée. */
function order(qs: Question[]): string[] {
  const sorted = shuffle(qs).sort((a, b) => DIFFICULTY_INFO[a.difficulty].rank - DIFFICULTY_INFO[b.difficulty].rank);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].group !== sorted[i - 1].group) continue;
    const j = sorted.findIndex((q, k) => k > i && q.group !== sorted[i - 1].group);
    if (j > 0) [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
  }
  return sorted.map((q) => q.id);
}

const newGame = (mode: GameMode, ids: string[], level?: PlayLevel): ActiveGame => ({
  mode,
  ...(level ? { level } : {}),
  questionIds: ids,
  index: 0,
  answers: [],
  streak: 0,
  startedAt: new Date().toISOString(),
});

export interface SessionPreview {
  due: number;
  fresh: number;
}

export function sessionPreview(p: Profile): SessionPreview {
  const size = p.settings.dailyGoal;
  const due = Math.min(dueQuestions(p).length, size - Math.max(2, Math.round(size / 4)));
  const unseen = QUESTIONS.filter((q) => !p.cards[q.id]).length;
  return { due, fresh: Math.min(unseen, size - due) };
}

/** Points faibles : questions déjà vues, souvent ratées ou encore mal retenues. */
export function weakQuestions(p: Profile): Question[] {
  return QUESTIONS.filter((q) => {
    const c = p.cards[q.id];
    return c && c.box <= 3 && (c.lapses > 0 || c.correct < c.seen);
  }).sort((a, b) => {
    const ca = p.cards[a.id];
    const cb = p.cards[b.id];
    return cb.lapses - ca.lapses || ca.box - cb.box || ca.correct / ca.seen - cb.correct / cb.seen;
  });
}

/** Examen blanc : 20 questions variées, plutôt difficiles, mêlant questions vues et nouvelles. */
export function buildExam(p: Profile): ActiveGame {
  const pool = QUESTIONS.filter((q) => !isCitation(q));
  const score = (q: Question) => DIFFICULTY_INFO[q.difficulty].rank + (p.cards[q.id] ? 0.8 : 0) + Math.random() * 2.2;
  const picked: Question[] = [];
  const perGroup: Record<string, number> = {};
  for (const q of shuffle(pool).sort((a, b) => score(b) - score(a))) {
    if (picked.length >= EXAM_SIZE) break;
    if ((perGroup[q.group] ?? 0) >= 2) continue;
    picked.push(q);
    perGroup[q.group] = (perGroup[q.group] ?? 0) + 1;
  }
  return newGame('examen', shuffle(picked).map((q) => q.id));
}

/** Séance du jour : d'abord les révisions prévues, puis des questions nouvelles. */
export function buildSession(p: Profile): ActiveGame | null {
  const { due, fresh } = sessionPreview(p);
  const reviews = dueQuestions(p).slice(0, due);
  const news = pickNew(p, QUESTIONS, fresh, new Set(reviews.map((q) => q.id)));
  const all = [...reviews, ...news];
  return all.length ? newGame('seance', order(all), p.settings.level ?? 'normal') : null;
}

export function poolFor(mode: GameMode, p: Profile): Question[] {
  if (mode === 'erreurs') return mistakes(p);
  if (mode === 'faibles') return weakQuestions(p).slice(0, 25);
  if (mode === 'citations') return CITATION_QUESTIONS;
  const [kind, id] = mode.split(':');
  if (kind === 'g') return questionsOfGroup(id);
  if (kind === 'p') return QUESTIONS.filter((q) => parcoursOf(q) === id);
  if (kind === 'a') return questionsOfAuthor(id);
  return QUESTIONS;
}

/** Entraînement ciblé : révisions dues, puis nouvelles questions, puis les moins bien retenues. */
export function buildPractice(p: Profile, mode: GameMode): ActiveGame | null {
  const pool = poolFor(mode, p);
  const rank = (q: Question) => {
    const c = p.cards[q.id];
    if (isDue(c)) return 0;
    if (!c) return 1;
    return 2 + c.box;
  };
  const target = targetFor(p);
  const jitter = new Map(pool.map((q) => [q.id, Math.random() * 0.9]));
  const dist = (q: Question) => Math.abs(DIFFICULTY_INFO[q.difficulty].rank - target) + jitter.get(q.id)!;
  const picked = shuffle(pool).sort((a, b) => rank(a) - rank(b) || dist(a) - dist(b)).slice(0, PRACTICE_SIZE);
  return picked.length ? newGame(mode, order(picked), p.settings.level ?? 'normal') : null;
}

export interface AnswerInput {
  text?: string;
  choice?: string;
  grade?: Grade;
  skipped?: boolean;
}

/** Enregistre la réponse à la question courante. */
export function answerCurrent(game: ActiveGame, input: AnswerInput): ActiveGame {
  const q = QUESTION_MAP[game.questionIds[game.index]];
  let grade: Grade = 'ko';
  let approximate = false;
  if (!input.skipped) {
    if (q.format === 'ecrite') {
      const r = checkAnswer(input.text ?? '', q.answers);
      grade = r.correct ? 'ok' : 'ko';
      approximate = r.approximate;
    } else if (q.format === 'qcm') {
      grade = input.choice === q.answers[0] ? 'ok' : 'ko';
    } else {
      grade = input.grade ?? 'ko';
    }
  }
  const base = DIFFICULTY_INFO[q.difficulty].xp;
  const streak = grade === 'ok' ? game.streak + 1 : grade === 'half' ? game.streak : 0;
  const mult = PLAY_LEVELS[game.level ?? 'normal'].mult;
  const bonus = grade === 'ok' ? Math.round(streakBonus(streak) * mult) : 0;
  const record: AnswerRecord = {
    questionId: q.id,
    given: input.skipped ? '' : (input.text ?? input.choice ?? '').trim(),
    grade,
    approximate,
    skipped: !!input.skipped,
    xp: grade === 'ok' ? Math.round(base * mult) + bonus : grade === 'half' ? Math.round((base / 2) * mult) : 0,
    streakBonus: bonus,
  };
  return { ...game, answers: [...game.answers, record], streak };
}

export const nextQuestion = (game: ActiveGame): ActiveGame => ({ ...game, index: game.index + 1 });

function computeUnlocks(p: Profile): { kind: RewardKind; id: string }[] {
  const fresh: { kind: RewardKind; id: string }[] = [];
  // Les badges d'abord : certains titres, thèmes et fonds en dépendent.
  for (const b of BADGES) {
    if (!p.unlocked.badges.includes(b.id) && isMet(b, p)) {
      p.unlocked.badges.push(b.id);
      fresh.push({ kind: 'badge', id: b.id });
    }
  }
  const groups: [RewardKind, { id: string }[], string[]][] = [
    ['title', TITLES, p.unlocked.titles],
    ['theme', THEMES, p.unlocked.themes],
    ['background', BACKGROUNDS, p.unlocked.backgrounds],
  ];
  for (const [kind, list, owned] of groups) {
    for (const item of list as (typeof TITLES)[number][]) {
      if (!owned.includes(item.id) && isMet(item, p)) {
        owned.push(item.id);
        fresh.push({ kind, id: item.id });
      }
    }
  }
  return fresh;
}

/** Applique une partie terminée au profil. Renvoie le nouveau profil et le résumé à afficher. */
export function finishGame(profile: Profile, game: ActiveGame): { profile: Profile; summary: GameSummary } {
  const p: Profile = structuredClone(profile);
  const xpBefore = p.xp;
  const levelBefore = levelFromXp(xpBefore);
  const day = today();
  const correct = game.answers.filter((a) => a.grade === 'ok').length;
  const total = game.answers.length;
  const perfect = total >= PRACTICE_SIZE && correct === total;
  const halves = game.answers.filter((a) => a.grade === 'half').length;
  const perfectBonus = perfect ? PERFECT_BONUS : 0;
  const firstSessionToday = game.mode === 'seance' && !p.sessionDays.includes(day);
  const sessionBonus = firstSessionToday ? SESSION_BONUS : 0;
  const xpGained = game.answers.reduce((s, a) => s + a.xp, 0) + perfectBonus + sessionBonus;

  let bestInGame = 0;
  let run = 0;
  const reviews = game.answers.map((a) => {
    const q = QUESTION_MAP[a.questionId];
    p.totalAnswered++;
    if (a.grade === 'ok') {
      run++;
      p.totalCorrect++;
      p.parcoursCorrect[parcoursOf(q)]++;
      p.runningStreak++;
      p.bestStreak = Math.max(p.bestStreak, p.runningStreak);
    } else if (a.grade === 'ko') {
      run = 0;
      p.runningStreak = 0;
    }
    bestInGame = Math.max(bestInGame, run);
    const card = schedule(p.cards[q.id], a.grade);
    p.cards[q.id] = card;
    return { questionId: q.id, box: card.box, inDays: INTERVALS[card.box] };
  });

  p.xp += xpGained;
  p.gamesPlayed++;
  if (perfect) p.perfectGames++;
  if (!p.studyDays.includes(day)) p.studyDays.push(day);
  if (game.mode === 'seance') {
    p.sessionsDone++;
    if (firstSessionToday) p.sessionDays.push(day);
  }

  const levelAfter = levelFromXp(p.xp);
  const levelsGained: number[] = [];
  for (let l = levelBefore + 1; l <= levelAfter; l++) {
    levelsGained.push(l);
    p.levelHistory.push({ level: l, date: new Date().toISOString() });
  }

  const note = Math.round(((correct + halves / 2) / Math.max(total, 1)) * 20 * 2) / 2;
  const record = { date: new Date().toISOString(), mode: game.mode, correct, total, xp: xpGained, bestStreak: bestInGame, ...(game.mode === 'examen' ? { note } : {}) };
  p.history = [record, ...p.history].slice(0, 30);

  const newUnlocks = computeUnlocks(p);

  return {
    profile: p,
    summary: { record, answers: game.answers, reviews, xpBefore, xpAfter: p.xp, perfectBonus, sessionBonus, levelsGained, newUnlocks },
  };
}

/** XP gagnée hors des parties à questions (mini-jeux) : met à jour le profil, les niveaux et les récompenses. */
export function grantXp(profile: Profile, xp: number, mode: string, correct: number, total: number) {
  const p: Profile = structuredClone(profile);
  const levelBefore = levelFromXp(p.xp);
  p.xp += xp;
  p.gamesPlayed++;
  const day = today();
  if (!p.studyDays.includes(day)) p.studyDays.push(day);
  const levelsGained: number[] = [];
  for (let l = levelBefore + 1; l <= levelFromXp(p.xp); l++) {
    levelsGained.push(l);
    p.levelHistory.push({ level: l, date: new Date().toISOString() });
  }
  p.history = [{ date: new Date().toISOString(), mode, correct, total, xp, bestStreak: 0 }, ...p.history].slice(0, 30);
  const newUnlocks = computeUnlocks(p);
  return { profile: p, levelsGained, newUnlocks, levelBefore };
}
