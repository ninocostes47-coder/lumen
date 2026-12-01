import { useEffect } from 'react';
import type { RewardKind } from '../game/types';
import { rankFor } from '../game/levels';
import { KIND_LABEL, rewardName } from './rewardInfo';

interface Props {
  level: number;
  previousLevel: number;
  unlocks: { kind: RewardKind; id: string }[];
  onClose: () => void;
}

export function LevelUp({ level, previousLevel, unlocks, onClose }: Props) {
  const rank = rankFor(level);
  const newRank = rankFor(previousLevel).name !== rank.name;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => (e.key === 'Escape' || e.key === 'Enter') && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay levelup" role="dialog" aria-modal="true" aria-label={`Niveau ${level} atteint`}>
      <div className="levelup-rays" aria-hidden="true" />
      <div className="levelup-inner">
        <span className="eyebrow levelup-eyebrow">Niveau supérieur</span>
        <div className="levelup-card">
          <span className="levelup-corner tl">{level}</span>
          <span className="levelup-n">{level}</span>
          <span className="levelup-corner br">{level}</span>
        </div>
        <div className="levelup-rank">
          {newRank ? <>Nouveau rang : <b>{rank.name}</b></> : <>Rang <b>{rank.name}</b></>}
        </div>
        {unlocks.length > 0 && (
          <ul className="levelup-unlocks">
            {unlocks.map((u, i) => (
              <li key={`${u.kind}-${u.id}`} style={{ animationDelay: `${900 + i * 120}ms` }}>
                <span className="eyebrow">{KIND_LABEL[u.kind]}</span>
                <span>{rewardName(u.kind, u.id)}</span>
              </li>
            ))}
          </ul>
        )}
        <button className="btn primary" onClick={onClose} autoFocus>Continuer</button>
      </div>
    </div>
  );
}
