export const MAX_LEVEL = 50;

/** XP nécessaire pour passer du niveau `level` au niveau suivant. Augmente progressivement. */
export function xpToNext(level: number): number {
  const n = level - 1;
  return Math.round((100 + 25 * n + 1.2 * n * n) / 10) * 10;
}

/** XP totale nécessaire pour atteindre chaque niveau (index = niveau). */
export const LEVEL_THRESHOLDS: number[] = (() => {
  const t = [0, 0];
  for (let l = 1; l < MAX_LEVEL; l++) t.push(t[l] + xpToNext(l));
  return t;
})();

export function levelFromXp(xp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && xp >= LEVEL_THRESHOLDS[level + 1]) level++;
  return level;
}

export interface LevelProgress {
  level: number;
  /** XP accumulée dans le niveau courant. */
  current: number;
  /** XP nécessaire pour terminer le niveau courant (0 au niveau max). */
  needed: number;
  ratio: number;
  isMax: boolean;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelFromXp(xp);
  if (level >= MAX_LEVEL) return { level, current: xp - LEVEL_THRESHOLDS[MAX_LEVEL], needed: 0, ratio: 1, isMax: true };
  const base = LEVEL_THRESHOLDS[level];
  const needed = LEVEL_THRESHOLDS[level + 1] - base;
  const current = xp - base;
  return { level, current, needed, ratio: current / needed, isMax: false };
}

export interface Rank {
  name: string;
  from: number;
}

export const RANKS: Rank[] = [
  { name: 'Novice', from: 1 },
  { name: 'Curieux', from: 5 },
  { name: 'Apprenti', from: 10 },
  { name: 'Érudit', from: 15 },
  { name: 'Savant', from: 20 },
  { name: 'Lettré', from: 25 },
  { name: 'Sage', from: 30 },
  { name: 'Maître', from: 35 },
  { name: 'Oracle', from: 40 },
  { name: 'Lumière', from: 45 },
  { name: 'Légende', from: 50 },
];

export function rankFor(level: number): Rank {
  let r = RANKS[0];
  for (const rank of RANKS) if (level >= rank.from) r = rank;
  return r;
}
