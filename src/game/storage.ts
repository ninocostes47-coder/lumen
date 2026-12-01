import type { ActiveGame, Profile } from './types';
import { DEFAULT_EQUIPPED } from '../data/rewards';
import { QUESTION_MAP } from '../data/questions';

const PROFILE_KEY = 'lumen.profile.v2';
const GAME_KEY = 'lumen.activeGame.v2';

export function createProfile(): Profile {
  return {
    version: 2,
    createdAt: new Date().toISOString(),
    xp: 0,
    gamesPlayed: 0,
    sessionsDone: 0,
    perfectGames: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    runningStreak: 0,
    bestStreak: 0,
    parcoursCorrect: { histoire: 0, notions: 0, esthetique: 0 },
    cards: {},
    studyDays: [],
    sessionDays: [],
    flagged: [],
    favorites: [],
    notes: {},
    settings: { dailyGoal: 12, level: 'normal' },
    history: [],
    levelHistory: [{ level: 1, date: new Date().toISOString() }],
    unlocked: {
      badges: [],
      titles: [DEFAULT_EQUIPPED.title],
      themes: [DEFAULT_EQUIPPED.theme],
      backgrounds: [DEFAULT_EQUIPPED.background],
    },
    equipped: { ...DEFAULT_EQUIPPED },
  };
}

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible (navigation privée) : le jeu reste jouable */
  }
}

/** Charge le profil en complétant les champs manquants (compatibilité avec d'anciennes sauvegardes). */
export function loadProfile(): Profile {
  const saved = read<Partial<Profile>>(PROFILE_KEY);
  const base = createProfile();
  if (!saved || typeof saved !== 'object') return base;
  // On ignore l'état de révision de questions qui auraient été supprimées.
  const cards = Object.fromEntries(Object.entries(saved.cards ?? {}).filter(([id]) => QUESTION_MAP[id]));
  return {
    ...base,
    ...saved,
    cards,
    flagged: (saved.flagged ?? []).filter((id) => QUESTION_MAP[id]),
    parcoursCorrect: { ...base.parcoursCorrect, ...(saved.parcoursCorrect ?? {}) },
    settings: { ...base.settings, ...(saved.settings ?? {}) },
    notes: { ...(saved.notes ?? {}) },
    favorites: [...(saved.favorites ?? [])],
    unlocked: { ...base.unlocked, ...(saved.unlocked ?? {}) },
    equipped: { ...base.equipped, ...(saved.equipped ?? {}) },
  };
}

export const saveProfile = (p: Profile) => write(PROFILE_KEY, p);

export function loadActiveGame(): ActiveGame | null {
  const g = read<ActiveGame>(GAME_KEY);
  if (!g || !Array.isArray(g.questionIds) || g.questionIds.some((id) => !QUESTION_MAP[id])) return null;
  if (g.index >= g.questionIds.length) return null;
  return g;
}

export const saveActiveGame = (g: ActiveGame | null) => write(GAME_KEY, g);

export function clearAll() {
  write(PROFILE_KEY, null);
  write(GAME_KEY, null);
}

/** Code de transfert : la progression complète, encodée pour être copiée ou enregistrée dans un fichier. */
export function exportProgress(p: Profile): string {
  const json = JSON.stringify({ app: 'lumen', version: 2, exportedAt: new Date().toISOString(), profile: p });
  return btoa(unescape(encodeURIComponent(json)));
}

export function importProgress(code: string): Profile | null {
  try {
    const raw = code.trim().startsWith('{') ? code.trim() : decodeURIComponent(escape(atob(code.trim())));
    const data = JSON.parse(raw);
    if (data?.app !== 'lumen' || !data.profile || typeof data.profile.xp !== 'number') return null;
    localStorage.setItem(PROFILE_KEY, JSON.stringify(data.profile));
    return loadProfile();
  } catch {
    return null;
  }
}
