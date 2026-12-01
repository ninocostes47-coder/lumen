import { useState } from 'react';
import type { ActiveGame, GameMode, PlayLevel, Profile } from '../game/types';
import type { Route } from '../App';
import { levelFromXp, rankFor } from '../game/levels';
import { TITLES, BADGES } from '../data/rewards';
import { AUTHORS } from '../data/authors';
import { QUESTIONS } from '../data/questions';
import { modeLabel, sessionPreview } from '../game/engine';
import { isMastered, mistakes, studyStreak, tierCounts, today } from '../game/srs';
import { ConfirmDialog, Emblem, LevelPicker, XPBar } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  game: ActiveGame | null;
  onStart: (mode: GameMode) => void;
  onSetLevel: (l: PlayLevel) => void;
  onResume: () => void;
  go: (r: Route) => void;
}

export function Home({ profile: p, game, onStart, onSetLevel, onResume, go }: Props) {
  const [confirmNew, setConfirmNew] = useState(false);
  const level = levelFromXp(p.xp);
  const rank = rankFor(level);
  const title = TITLES.find((t) => t.id === p.equipped.title)?.name ?? 'Novice';
  const preview = sessionPreview(p);
  const doneToday = p.sessionDays.includes(today());
  const streak = studyStreak(p);
  const cards = tierCounts(p);
  const mastered = Object.values(p.cards).filter((c) => isMastered(c)).length;
  const nothingLeft = preview.due + preview.fresh === 0;
  const errors = mistakes(p).length;

  const sessionSub = nothingLeft
    ? 'Tout est révisé — reviens demain'
    : [preview.due && `${preview.due} révision${preview.due > 1 ? 's' : ''}`, preview.fresh && `${preview.fresh} nouvelle${preview.fresh > 1 ? 's' : ''}`]
        .filter(Boolean)
        .join(' · ');

  return (
    <div className="home">
      <section className="home-hero enter">
        <Emblem size={64} />
        <h1 className="logo">LUMEN</h1>
        <p className="tagline">Le jeu de la pensée</p>
      </section>

      <section className="card profile-card enter" style={{ animationDelay: '80ms' }}>
        <div className="profile-top">
          <div className="level-medal" aria-label={`Niveau ${level}`}>
            <span className="level-medal-n">{level}</span>
          </div>
          <div className="profile-id">
            <span className="eyebrow">Niveau {level} · rang {rank.name}</span>
            <span className="profile-title">{title}</span>
          </div>
          <div className="profile-xp">
            <span className="profile-xp-n">{p.xp.toLocaleString('fr-FR')}</span>
            <span className="eyebrow">XP</span>
          </div>
        </div>
        <XPBar xp={p.xp} />
        <div className="profile-stats">
          <span className={streak ? 'on' : ''}><Icon d={ICONS.flame} size={14} /> {streak} jour{streak > 1 ? 's' : ''} d’affilée</span>
          <span><Icon d={ICONS.check} size={14} /> {mastered}/{QUESTIONS.length} maîtrisées</span>
        </div>
      </section>

      <section className="home-play enter" style={{ animationDelay: '160ms' }}>
        {!game && <LevelPicker value={p.settings.level ?? 'normal'} onChange={onSetLevel} />}
        {game ? (
          <>
            <button className="btn primary big" onClick={onResume}>
              <Icon d={ICONS.play} fill size={18} />
              Reprendre
              <span className="btn-sub">{modeLabel(game.mode)} · question {Math.min(game.index + 1, game.questionIds.length)}/{game.questionIds.length}</span>
            </button>
            <button className="btn ghost" onClick={() => setConfirmNew(true)}>Abandonner et commencer la séance du jour</button>
          </>
        ) : (
          <>
            <button className="btn primary big" onClick={() => onStart('seance')} disabled={nothingLeft}>
              <Icon d={doneToday ? ICONS.restart : ICONS.play} fill={!doneToday} size={18} />
              {doneToday ? 'Continuer à apprendre' : 'Séance du jour'}
              <span className="btn-sub">{doneToday && !nothingLeft ? `Séance faite ✓ · ${sessionSub}` : sessionSub}</span>
            </button>
            {errors > 0 && (
              <button className="btn ghost" onClick={() => onStart('erreurs')}>
                Carnet d’erreurs · {errors} à reprendre
              </button>
            )}
          </>
        )}
      </section>

      <nav className="home-nav enter" style={{ animationDelay: '240ms' }}>
        <button className="nav-tile card" onClick={() => go('parcours')}>
          <Icon d={ICONS.grid} size={22} />
          <span>Parcours</span>
          <small>Histoire, notions, esthétique</small>
        </button>
        <button className="nav-tile card" onClick={() => go('defis')}>
          <Icon d={ICONS.bolt} size={22} />
          <span>Défis</span>
          <small>Citations, frise, examen</small>
        </button>
        <button className="nav-tile card" onClick={() => go('bibliotheque')}>
          <Icon d={ICONS.cards} size={22} />
          <span>Bibliothèque</span>
          <small>{cards[1]}/{AUTHORS.length} philosophes · notions</small>
        </button>
        <button className="nav-tile card" onClick={() => go('progression')}>
          <Icon d={ICONS.chart} size={22} />
          <span>Progression</span>
          <small>{p.gamesPlayed} partie{p.gamesPlayed > 1 ? 's' : ''}</small>
        </button>
        <button className="nav-tile card" onClick={() => go('recompenses')}>
          <Icon d={ICONS.medal} size={22} />
          <span>Récompenses</span>
          <small>{p.unlocked.badges.length}/{BADGES.length} badges</small>
        </button>
        <button className="nav-tile card" onClick={() => go('reglages')}>
          <Icon d={ICONS.settings} size={22} />
          <span>Réglages</span>
          <small>Objectif : {p.settings.dailyGoal} / jour</small>
        </button>
      </nav>

      {confirmNew && (
        <ConfirmDialog
          title="Abandonner la partie en cours ?"
          body="L’XP et les réponses de la partie en cours ne seront pas comptabilisées."
          confirmLabel="Commencer la séance"
          onCancel={() => setConfirmNew(false)}
          onConfirm={() => {
            setConfirmNew(false);
            onStart('seance');
          }}
        />
      )}
    </div>
  );
}
