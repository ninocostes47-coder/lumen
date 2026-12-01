import type { AestheticsId, Difficulty, GroupId, NotionId, ParcoursId, PeriodId } from '../game/types';

export interface Parcours {
  id: ParcoursId;
  name: string;
  tagline: string;
  color: string;
  icon: string;
  groups: GroupId[];
}

export interface Group {
  id: GroupId;
  parcours: ParcoursId;
  name: string;
  detail: string;
}

export const PERIODS: { id: PeriodId; name: string; detail: string }[] = [
  { id: 'antiquite', name: 'Antiquité', detail: 'Des présocratiques aux stoïciens' },
  { id: 'medieval', name: 'Antiquité tardive et Moyen Âge', detail: 'Augustin, la scolastique, les philosophes arabes et juifs' },
  { id: 'classique', name: 'Renaissance et âge classique', detail: 'XVIe – XVIIe siècle' },
  { id: 'lumieres', name: 'Lumières', detail: 'XVIIIe siècle' },
  { id: 'xixe', name: 'XIXe siècle', detail: 'De Hegel à Nietzsche, naissance des sciences humaines' },
  { id: 'xxe', name: 'XXe siècle et contemporain', detail: 'Phénoménologie, philosophie analytique, structuralisme…' },
];

/** Les 17 notions du programme de Terminale : la base des leçons et dissertations des concours. */
export const NOTIONS: { id: NotionId; name: string }[] = [
  { id: 'art', name: 'L’art' },
  { id: 'bonheur', name: 'Le bonheur' },
  { id: 'conscience', name: 'La conscience' },
  { id: 'devoir', name: 'Le devoir' },
  { id: 'etat', name: 'L’État' },
  { id: 'inconscient', name: 'L’inconscient' },
  { id: 'justice', name: 'La justice' },
  { id: 'langage', name: 'Le langage' },
  { id: 'liberte', name: 'La liberté' },
  { id: 'nature', name: 'La nature' },
  { id: 'raison', name: 'La raison' },
  { id: 'religion', name: 'La religion' },
  { id: 'science', name: 'La science' },
  { id: 'technique', name: 'La technique' },
  { id: 'temps', name: 'Le temps' },
  { id: 'travail', name: 'Le travail' },
  { id: 'verite', name: 'La vérité' },
];

export const AESTHETICS: { id: AestheticsId; name: string; detail: string }[] = [
  { id: 'philo-art', name: 'Philosophie de l’art', detail: 'Le beau, le sublime, l’œuvre, la reproductibilité' },
  { id: 'cinema', name: 'Philosophie du cinéma', detail: 'Bazin, Deleuze, Cavell, montage et image-temps' },
];

export const PARCOURS: Parcours[] = [
  {
    id: 'histoire',
    name: 'Histoire de la philosophie',
    tagline: 'Les auteurs, les œuvres et les courants, période par période.',
    color: '#cf9a6b',
    icon: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9M9.5 18h5',
    groups: PERIODS.map((p) => p.id),
  },
  {
    id: 'notions',
    name: 'Les notions',
    tagline: 'Les 17 notions du programme, socle des concours.',
    color: '#a99bd6',
    icon: 'M12 2.5l2.2 7.3 7.3 2.2-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2z',
    groups: NOTIONS.map((n) => n.id),
  },
  {
    id: 'esthetique',
    name: 'Esthétique et cinéma',
    tagline: 'Penser l’art et les images en mouvement.',
    color: '#d68a9a',
    icon: 'M3 9h18v11H3zM3 9l2.5-5 15 2.5-1 2.5M8.5 4.6 7 9M13.5 5.4 12 9M10 13.5v4l3.5-2z',
    groups: AESTHETICS.map((a) => a.id),
  },
];

export const PARCOURS_MAP = Object.fromEntries(PARCOURS.map((p) => [p.id, p])) as Record<ParcoursId, Parcours>;

export const GROUPS: Group[] = [
  ...PERIODS.map((p) => ({ id: p.id, parcours: 'histoire' as const, name: p.name, detail: p.detail })),
  ...NOTIONS.map((n) => ({ id: n.id, parcours: 'notions' as const, name: n.name, detail: '' })),
  ...AESTHETICS.map((a) => ({ id: a.id, parcours: 'esthetique' as const, name: a.name, detail: a.detail })),
];

export const GROUP_MAP = Object.fromEntries(GROUPS.map((g) => [g.id, g])) as Record<GroupId, Group>;

export const NOTION_NAME = Object.fromEntries(NOTIONS.map((n) => [n.id, n.name])) as Record<NotionId, string>;

export const DIFFICULTIES: Difficulty[] = ['facile', 'moyen', 'difficile', 'expert'];

export const DIFFICULTY_INFO: Record<Difficulty, { label: string; xp: number; rank: number }> = {
  facile: { label: 'Facile', xp: 10, rank: 1 },
  moyen: { label: 'Moyen', xp: 20, rank: 2 },
  difficile: { label: 'Difficile', xp: 35, rank: 3 },
  expert: { label: 'Expert', xp: 50, rank: 4 },
};

export const FORMAT_LABEL = { ecrite: 'Réponse écrite', qcm: 'Choix multiple', carte: 'Carte de révision' } as const;
