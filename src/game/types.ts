export type ParcoursId = 'histoire' | 'notions' | 'esthetique';

export type PeriodId = 'antiquite' | 'medieval' | 'classique' | 'lumieres' | 'xixe' | 'xxe';

export type NotionId =
  | 'art' | 'bonheur' | 'conscience' | 'devoir' | 'etat' | 'inconscient' | 'justice' | 'langage' | 'liberte'
  | 'nature' | 'raison' | 'religion' | 'science' | 'technique' | 'temps' | 'travail' | 'verite';

export type AestheticsId = 'philo-art' | 'cinema';

export type GroupId = PeriodId | NotionId | AestheticsId;

export type Difficulty = 'facile' | 'moyen' | 'difficile' | 'expert';

/** Niveau de jeu choisi par le joueur : il oriente le choix des nouvelles questions et multiplie l'XP. */
export type PlayLevel = 'facile' | 'normal' | 'difficile';

/**
 * Trois formats de question :
 * - ecrite : le joueur tape la réponse (noms, titres, concepts précis) ;
 * - qcm    : quatre propositions, une seule juste ;
 * - carte  : le joueur réfléchit, retourne la carte et s'auto-évalue (définitions, distinctions).
 */
export type Format = 'ecrite' | 'qcm' | 'carte';

export interface Question {
  id: string;
  group: GroupId;
  format: Format;
  difficulty: Difficulty;
  question: string;
  /** écrite : réponses acceptées (la 1re est affichée) · qcm : la bonne réponse · carte : la réponse développée. */
  answers: string[];
  /** qcm uniquement : les trois mauvaises propositions. */
  wrong?: string[];
  explanation: string;
  /** Philosophes concernés (identifiants de src/data/authors.ts). */
  authors?: string[];
  /** Notions concernées, en plus du groupe principal. */
  notions?: NotionId[];
}

/** État de révision d'une question (répétition espacée, système de Leitner). */
export interface CardState {
  /** Boîte 1 à 5 : plus elle est haute, plus la question revient tard. */
  box: number;
  /** Date (AAAA-MM-JJ) à partir de laquelle la question est à réviser. */
  due: string;
  seen: number;
  correct: number;
  lapses: number;
}

export type Grade = 'ok' | 'half' | 'ko';

export interface GameRecord {
  date: string;
  mode: string;
  correct: number;
  total: number;
  xp: number;
  bestStreak: number;
  /** Examen blanc : note sur 20. */
  note?: number;
}

export interface LevelEvent {
  level: number;
  date: string;
}

export type RewardKind = 'badge' | 'title' | 'theme' | 'background';

export interface Unlocked {
  badges: string[];
  titles: string[];
  themes: string[];
  backgrounds: string[];
}

export interface Profile {
  version: 2;
  createdAt: string;
  xp: number;
  gamesPlayed: number;
  sessionsDone: number;
  perfectGames: number;
  totalAnswered: number;
  totalCorrect: number;
  runningStreak: number;
  bestStreak: number;
  parcoursCorrect: Record<ParcoursId, number>;
  cards: Record<string, CardState>;
  /** Jours où au moins une partie a été terminée (AAAA-MM-JJ). */
  studyDays: string[];
  /** Jours où la séance du jour a été terminée. */
  sessionDays: string[];
  flagged: string[];
  /** Philosophes mis en favoris et notes personnelles (par identifiant d'auteur). */
  favorites: string[];
  notes: Record<string, string>;
  settings: { dailyGoal: number; level: PlayLevel };
  history: GameRecord[];
  levelHistory: LevelEvent[];
  unlocked: Unlocked;
  equipped: { title: string; theme: string; background: string };
}

export interface AnswerRecord {
  questionId: string;
  given: string;
  grade: Grade;
  approximate: boolean;
  skipped: boolean;
  xp: number;
  streakBonus: number;
}

/** Mode de partie : 'seance', 'erreurs', 'faibles', 'citations', 'examen', 'g:<groupe>', 'p:<parcours>' ou 'a:<auteur>'. */
export type GameMode = string;

export interface ActiveGame {
  mode: GameMode;
  /** Niveau choisi au lancement (absent pour l'examen blanc). */
  level?: PlayLevel;
  questionIds: string[];
  index: number;
  answers: AnswerRecord[];
  streak: number;
  startedAt: string;
}

export interface ReviewInfo {
  questionId: string;
  box: number;
  inDays: number;
}

export interface GameSummary {
  record: GameRecord;
  answers: AnswerRecord[];
  reviews: ReviewInfo[];
  xpBefore: number;
  xpAfter: number;
  perfectBonus: number;
  sessionBonus: number;
  levelsGained: number[];
  newUnlocks: { kind: RewardKind; id: string }[];
}
