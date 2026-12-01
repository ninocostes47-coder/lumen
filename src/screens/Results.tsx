import { useEffect, useState } from 'react';
import type { GameSummary } from '../game/types';
import type { Route } from '../App';
import { QUESTION_MAP } from '../data/questions';
import { modeLabel } from '../game/engine';
import { levelFromXp, levelProgress } from '../game/levels';
import { useCountUp } from '../components/ui';
import { LevelUp } from '../components/LevelUp';
import { KIND_LABEL, rewardName } from '../components/rewardInfo';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  summary: GameSummary;
  onReplay: () => void;
  onHome: () => void;
  go: (r: Route) => void;
}

function verdict(correct: number, total: number) {
  const r = correct / total;
  if (r === 1) return 'Sans faute';
  if (r >= 0.8) return 'Remarquable';
  if (r >= 0.6) return 'Victoire';
  if (r >= 0.4) return 'Pas mal';
  return 'Continue d’apprendre';
}

const COUNT_DELAY = 700;
const COUNT_DURATION = 1400;

export function Results({ summary, onReplay, onHome, go }: Props) {
  const { record, answers, reviews, xpBefore, xpAfter, levelsGained, newUnlocks, perfectBonus, sessionBonus } = summary;
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpSeen, setLevelUpSeen] = useState(false);
  const [showRecap, setShowRecap] = useState(false);

  const xpShown = useCountUp(xpAfter, xpBefore, COUNT_DURATION, COUNT_DELAY);
  const gained = useCountUp(record.xp, 0, COUNT_DURATION, COUNT_DELAY);
  const lp = levelProgress(xpShown);
  const streakXp = answers.reduce((s, a) => s + a.streakBonus, 0);
  const baseXp = record.xp - streakXp - perfectBonus - sessionBonus;

  useEffect(() => {
    if (!levelsGained.length || levelUpSeen) return;
    const t = window.setTimeout(() => setShowLevelUp(true), COUNT_DELAY + COUNT_DURATION + 250);
    return () => clearTimeout(t);
  }, [levelsGained.length, levelUpSeen]);

  const ring = 2 * Math.PI * 52;
  const [ringOn, setRingOn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setRingOn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  
  return (
    <div className="results">
      <header className="results-head enter">
        <span className="eyebrow">{modeLabel(record.mode)} · terminée</span>
        <h1>{record.note !== undefined ? `${String(record.note).replace('.', ',')} / 20` : verdict(record.correct, record.total)}</h1>
      </header>

      <section className="score card enter" style={{ animationDelay: '80ms' }}>
        <div className="score-ring">
          <svg viewBox="0 0 120 120" width="132" height="132" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="ring-bg" />
            <circle
              cx="60" cy="60" r="52" className="ring-fg"
              strokeDasharray={ring}
              strokeDashoffset={ringOn ? ring * (1 - record.correct / record.total) : ring}
            />
          </svg>
          <div className="score-ring-label">
            <b>{record.correct}</b><span>/{record.total}</span>
          </div>
        </div>
        <div className="score-stats">
          <div><span className="stat-n ok">{record.correct}</span><span className="eyebrow">Bonnes</span></div>
          <div><span className="stat-n ko">{record.total - record.correct}</span><span className="eyebrow">À revoir</span></div>
          <div><span className="stat-n">{record.bestStreak}</span><span className="eyebrow">Meilleure série</span></div>
        </div>
      </section>

      <section className="card xp-card enter" style={{ animationDelay: '160ms' }}>
        <div className="xp-card-top">
          <div>
            <span className="eyebrow">XP gagnée</span>
            <div className="xp-big">+{gained}</div>
          </div>
          <ul className="xp-breakdown">
            <li><span>Réponses</span><b>+{baseXp}</b></li>
            {streakXp > 0 && <li><span>Bonus de série</span><b>+{streakXp}</b></li>}
            {perfectBonus > 0 && <li><span>Sans faute</span><b>+{perfectBonus}</b></li>}
            {sessionBonus > 0 && <li><span>Séance du jour</span><b>+{sessionBonus}</b></li>}
          </ul>
        </div>
        <div className="xp-level-row">
          <span className="level-chip">Niv. {lp.level}</span>
          <div className="xpbar-track">
            <div className="xpbar-fill no-anim" style={{ transform: `scaleX(${lp.ratio})` }} />
          </div>
          <span className="level-chip dim">{lp.isMax ? 'MAX' : `Niv. ${lp.level + 1}`}</span>
        </div>
        <div className="muted small center">
          {lp.isMax ? 'Niveau maximum atteint' : `${lp.needed - lp.current} XP avant le niveau ${lp.level + 1}`}
        </div>
      </section>

      {newUnlocks.length > 0 && (
        <section className="card unlocks enter" style={{ animationDelay: '240ms' }}>
          <h2 className="section-title">Récompenses débloquées</h2>
          <ul>
            {newUnlocks.map((u) => (
              <li key={`${u.kind}-${u.id}`}>
                <Icon d={ICONS.spark} size={16} />
                <span className="eyebrow">{KIND_LABEL[u.kind]}</span>
                <span>{rewardName(u.kind, u.id)}</span>
              </li>
            ))}
          </ul>
          <button className="btn ghost small-btn" onClick={() => go('recompenses')}>Voir mes récompenses</button>
        </section>
      )}

      <section className="card recap enter" style={{ animationDelay: '300ms' }}>
        <button className="recap-toggle" onClick={() => setShowRecap((v) => !v)} aria-expanded={showRecap}>
          <span>Revoir les questions</span>
          <Icon d={ICONS.back} size={16} className={showRecap ? 'rot-up' : 'rot-down'} />
        </button>
        {showRecap && (
          <ol className="recap-list">
            {answers.map((a, i) => {
              const q = QUESTION_MAP[a.questionId];
              const r = reviews[i];
              return (
                <li key={a.questionId} className={a.grade}>
                  <Icon d={a.grade === 'ko' ? ICONS.cross : ICONS.check} size={16} stroke={2} />
                  <div>
                    <p>{q.question}</p>
                    <p className="recap-answer">
                      {q.answers[0]}
                      {a.grade === 'ko' && a.given && q.format !== 'carte' && <span className="muted"> — ta réponse : {a.given}</span>}
                    </p>
                    <p className="recap-next">Prochaine révision {r.inDays <= 1 ? 'demain' : `dans ${r.inDays} jours`}</p>
                  </div>
                  <span className="recap-xp">{a.xp ? `+${a.xp}` : '0'}</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <footer className="results-actions enter" style={{ animationDelay: '360ms' }}>
        <button className="btn ghost" onClick={onHome}>
          <Icon d={ICONS.home} size={18} /> Accueil
        </button>
        <button className="btn primary" onClick={onReplay}>
          <Icon d={ICONS.restart} size={18} /> Rejouer
        </button>
      </footer>

      {showLevelUp && (
        <LevelUp
          level={levelsGained[levelsGained.length - 1]}
          previousLevel={levelFromXp(xpBefore)}
          unlocks={newUnlocks.slice(0, 6)}
          onClose={() => {
            setShowLevelUp(false);
            setLevelUpSeen(true);
          }}
        />
      )}
    </div>
  );
}
