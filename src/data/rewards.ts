import type { ParcoursId, Profile } from '../game/types';
import { levelFromXp } from '../game/levels';
import { isMastered, studyStreak, tierCounts } from '../game/srs';

/**
 * RÉCOMPENSES
 * Chaque récompense a une condition calculée à partir du profil.
 * `progress` renvoie [valeur actuelle, objectif] pour afficher une barre d'avancement.
 */

export interface Condition {
  hint: string;
  progress: (p: Profile) => [number, number];
}

export interface Badge extends Condition {
  id: string;
  name: string;
  description: string;
  glyph: string;
  parcours?: ParcoursId;
}

export interface Title extends Condition {
  id: string;
  name: string;
}

export interface Theme extends Condition {
  id: string;
  name: string;
  accent: string;
  accentSoft: string;
}

export interface Background extends Condition {
  id: string;
  name: string;
  description: string;
}

const cap = (v: number, n: number): [number, number] => [Math.min(v, n), n];
const masteredCount = (p: Profile) => Object.values(p.cards).filter((c) => isMastered(c)).length;

const atLevel = (n: number): Condition => ({ hint: `Atteindre le niveau ${n}`, progress: (p) => cap(levelFromXp(p.xp), n) });
const always: Condition = { hint: 'Disponible dès le départ', progress: () => [1, 1] };

const G = {
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  crown: 'M4 18h16M5 15l-1-8 5 4 3-6 3 6 5-4-1 8z',
  flame: 'M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-5.5 3.5-10 3 1.5 5 4 5 7 1-1 1.5-2.5 1.5-3.5 2 1.8 3 4.2 3 6.5 0 3.4-2.5 6-6.5 6z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z',
  stack: 'M12 3 3 7.5 12 12l9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  cards: 'M7 4h10v16H7zM4 7v12M20 7v12',
  book: 'M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5M12 6.5C14 5 17 4.5 21 5v13c-4-.5-7 0-9 1.5M12 6.5v13',
  hourglass: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9',
  film: 'M3 9h18v11H3zM3 9l2.5-5 15 2.5-1 2.5M10 13.5v4l3.5-2z',
};

export const BADGES: Badge[] = [
  { id: 'premier-pas', name: 'Premier pas', description: 'Terminer une première partie.', glyph: G.spark,
    hint: 'Terminer une partie', progress: (p) => cap(p.gamesPlayed, 1) },
  { id: 'seance-1', name: 'Rituel', description: 'Terminer une première séance du jour.', glyph: G.calendar,
    hint: 'Terminer une séance du jour', progress: (p) => cap(p.sessionDays.length, 1) },
  { id: 'regularite-3', name: 'Constance', description: 'Étudier 3 jours d’affilée.', glyph: G.flame,
    hint: 'Étudier 3 jours de suite', progress: (p) => cap(studyStreak(p), 3) },
  { id: 'regularite-7', name: 'Discipline', description: 'Étudier 7 jours d’affilée.', glyph: G.flame,
    hint: 'Étudier 7 jours de suite', progress: (p) => cap(studyStreak(p), 7) },
  { id: 'regularite-30', name: 'Ascèse', description: 'Étudier 30 jours d’affilée.', glyph: G.flame,
    hint: 'Étudier 30 jours de suite', progress: (p) => cap(studyStreak(p), 30) },
  { id: 'serie-5', name: 'Sur la lancée', description: '5 bonnes réponses consécutives.', glyph: G.bolt,
    hint: '5 bonnes réponses d’affilée', progress: (p) => cap(p.bestStreak, 5) },
  { id: 'serie-15', name: 'Inarrêtable', description: '15 bonnes réponses consécutives.', glyph: G.bolt,
    hint: '15 bonnes réponses d’affilée', progress: (p) => cap(p.bestStreak, 15) },
  { id: 'parfait', name: 'Sans faute', description: 'Réussir toutes les questions d’une partie d’au moins 10 questions.', glyph: G.target,
    hint: 'Faire un sans-faute sur 10 questions ou plus', progress: (p) => cap(p.perfectGames, 1) },
  { id: 'questions-100', name: 'Centurion', description: 'Répondre à 100 questions.', glyph: G.stack,
    hint: 'Répondre à 100 questions', progress: (p) => cap(p.totalAnswered, 100) },
  { id: 'questions-500', name: 'Infatigable', description: 'Répondre à 500 questions.', glyph: G.stack,
    hint: 'Répondre à 500 questions', progress: (p) => cap(p.totalAnswered, 500) },
  { id: 'maitrise-25', name: 'Mémoire vive', description: 'Maîtriser 25 questions (retenues sur plus de deux semaines).', glyph: G.eye,
    hint: 'Maîtriser 25 questions', progress: (p) => cap(masteredCount(p), 25) },
  { id: 'maitrise-100', name: 'Mémoire longue', description: 'Maîtriser 100 questions.', glyph: G.eye,
    hint: 'Maîtriser 100 questions', progress: (p) => cap(masteredCount(p), 100) },
  { id: 'collection-10', name: 'Collectionneur', description: 'Obtenir 10 cartes de philosophes (bronze ou mieux).', glyph: G.cards,
    hint: '10 cartes de philosophes', progress: (p) => cap(tierCounts(p)[1], 10) },
  { id: 'collection-argent', name: 'Fines lames', description: 'Obtenir 10 cartes de philosophes en argent.', glyph: G.cards,
    hint: '10 cartes en argent', progress: (p) => cap(tierCounts(p)[2], 10) },
  { id: 'collection-or', name: 'Panthéon', description: 'Obtenir une carte de philosophe en or.', glyph: G.crown,
    hint: 'Une carte de philosophe en or', progress: (p) => cap(tierCounts(p)[3], 1) },
  { id: 'niveau-10', name: 'Ascension', description: 'Atteindre le niveau 10.', glyph: G.star, ...atLevel(10) },
  { id: 'niveau-25', name: 'Mi-parcours', description: 'Atteindre le niveau 25.', glyph: G.star, ...atLevel(25) },
  { id: 'niveau-50', name: 'Légende vivante', description: 'Atteindre le niveau 50, le sommet.', glyph: G.crown, ...atLevel(50) },
  { id: 'par-histoire', name: 'Mémoire de la pensée', description: '40 bonnes réponses en histoire de la philosophie.', glyph: G.hourglass, parcours: 'histoire',
    hint: '40 bonnes réponses en histoire de la philosophie', progress: (p) => cap(p.parcoursCorrect.histoire, 40) },
  { id: 'par-notions', name: 'Maître des notions', description: '30 bonnes réponses sur les notions.', glyph: G.book, parcours: 'notions',
    hint: '30 bonnes réponses sur les notions', progress: (p) => cap(p.parcoursCorrect.notions, 30) },
  { id: 'par-esthetique', name: 'Œil de cinéma', description: '25 bonnes réponses en esthétique et cinéma.', glyph: G.film, parcours: 'esthetique',
    hint: '25 bonnes réponses en esthétique et cinéma', progress: (p) => cap(p.parcoursCorrect.esthetique, 25) },
];

const badgeCond = (id: string): Condition => {
  const b = BADGES.find((x) => x.id === id)!;
  return { hint: `Obtenir le badge « ${b.name} »`, progress: (p) => (p.unlocked.badges.includes(id) ? [1, 1] : [0, 1]) };
};

export const TITLES: Title[] = [
  { id: 'novice', name: 'Novice', ...always },
  { id: 'curieux', name: 'Esprit curieux', ...atLevel(5) },
  { id: 'apprenti', name: 'Apprenti philosophe', ...atLevel(10) },
  { id: 'erudit', name: 'Érudit', ...atLevel(15) },
  { id: 'dialecticien', name: 'Dialecticien', ...atLevel(20) },
  { id: 'lettre', name: 'Grand lettré', ...atLevel(25) },
  { id: 'sage', name: 'Sage', ...atLevel(30) },
  { id: 'maitre', name: 'Maître de conférences', ...atLevel(35) },
  { id: 'oracle', name: 'Oracle', ...atLevel(40) },
  { id: 'lumiere', name: 'Porteur de lumière', ...atLevel(45) },
  { id: 'legende', name: 'Légende', ...atLevel(50) },
  { id: 'assidu', name: 'Esprit discipliné', ...badgeCond('regularite-7') },
  { id: 'stoique', name: 'Stoïque', ...badgeCond('regularite-30') },
  { id: 'perfectionniste', name: 'Perfectionniste', ...badgeCond('parfait') },
  { id: 'memoire', name: 'Mémoire de la pensée', ...badgeCond('par-histoire') },
  { id: 'notions', name: 'Maître des notions', ...badgeCond('par-notions') },
  { id: 'cinephile', name: 'Cinéphile', ...badgeCond('par-esthetique') },
  { id: 'pantheon', name: 'Gardien du Panthéon', ...badgeCond('collection-or') },
];

export const THEMES: Theme[] = [
  { id: 'or', name: 'Or ancien', accent: '#d8b46a', accentSoft: '#8a6f3a', ...always },
  { id: 'amethyste', name: 'Améthyste', accent: '#a98bf0', accentSoft: '#5f4a99', ...atLevel(3) },
  { id: 'saphir', name: 'Saphir électrique', accent: '#5aa8ff', accentSoft: '#2f5f99', ...atLevel(8) },
  { id: 'emeraude', name: 'Émeraude', accent: '#4fd1a5', accentSoft: '#2a7a61', ...badgeCond('regularite-7') },
  { id: 'cramoisi', name: 'Cramoisi', accent: '#ef6f7a', accentSoft: '#8f3a44', ...badgeCond('par-esthetique') },
  { id: 'platine', name: 'Platine', accent: '#d9e0ea', accentSoft: '#7c8696', ...atLevel(30) },
];

export const BACKGROUNDS: Background[] = [
  { id: 'nuit', name: 'Nuit', description: 'Un noir profond, tout en sobriété.', ...always },
  { id: 'velours', name: 'Velours', description: 'Un halo feutré aux couleurs du thème.', ...atLevel(5) },
  { id: 'constellation', name: 'Constellation', description: 'Un ciel d’étoiles discrètes.', ...badgeCond('regularite-3') },
  { id: 'aurore', name: 'Aurore', description: 'Des voiles de lumière en mouvement lent.', ...badgeCond('parfait') },
  { id: 'trame', name: 'Trame', description: 'Une grille fine, comme un plateau de jeu.', ...atLevel(15) },
  { id: 'abysse', name: 'Abysse', description: 'Des profondeurs bleutées et silencieuses.', ...atLevel(35) },
];

export const DEFAULT_EQUIPPED = { title: 'novice', theme: 'or', background: 'nuit' };

export const isMet = (c: Condition, p: Profile) => {
  const [cur, goal] = c.progress(p);
  return cur >= goal;
};
