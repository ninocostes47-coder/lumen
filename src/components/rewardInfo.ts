import type { RewardKind } from '../game/types';
import { BACKGROUNDS, BADGES, THEMES, TITLES } from '../data/rewards';

export const KIND_LABEL: Record<RewardKind, string> = {
  badge: 'Badge',
  title: 'Titre',
  theme: 'Thème',
  background: 'Fond d’écran',
};

export function rewardName(kind: RewardKind, id: string): string {
  const list = { badge: BADGES, title: TITLES, theme: THEMES, background: BACKGROUNDS }[kind] as { id: string; name: string }[];
  return list.find((r) => r.id === id)?.name ?? id;
}
