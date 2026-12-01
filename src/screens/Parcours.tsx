import { useState } from 'react';
import type { GameMode, ParcoursId, Profile } from '../game/types';
import { GROUP_MAP, PARCOURS, PARCOURS_MAP } from '../data/taxonomy';
import { QUESTIONS, parcoursOf } from '../data/questions';
import { mastery, mistakes, questionsOfGroup } from '../game/srs';
import { weakQuestions } from '../game/engine';
import { ConfirmDialog, ProgressLine, ScreenHeader } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  onBack: () => void;
  onPlay: (mode: GameMode) => void;
  hasActiveGame: boolean;
}

const TAB_KEY = 'lumen.parcoursTab';

export function Parcours({ profile: p, onBack, onPlay, hasActiveGame }: Props) {
  const [tab, setTab] = useState<ParcoursId>(() => {
    try {
      return (localStorage.getItem(TAB_KEY) as ParcoursId) || 'histoire';
    } catch {
      return 'histoire';
    }
  });
  const [pending, setPending] = useState<GameMode | null>(null);
  const play = (mode: GameMode) => (hasActiveGame ? setPending(mode) : onPlay(mode));
  const choose = (id: ParcoursId) => {
    setTab(id);
    try {
      localStorage.setItem(TAB_KEY, id);
    } catch {
      /* rien */
    }
  };

  const par = PARCOURS_MAP[tab] ?? PARCOURS[0];
  const parQs = QUESTIONS.filter((q) => parcoursOf(q) === par.id);
  const m = mastery(p, parQs);
  const errors = mistakes(p).length;
  const weak = weakQuestions(p).length;

  return (
    <div className="page">
      <ScreenHeader title="Parcours" onBack={onBack} />

      <div className="tabs tabs-3" role="tablist">
        {PARCOURS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => choose(t.id)}
            style={{ ['--cat' as string]: t.color }}>
            {t.id === 'histoire' ? 'Histoire' : t.id === 'notions' ? 'Notions' : 'Esthétique'}
            <small>{mastery(p, QUESTIONS.filter((q) => parcoursOf(q) === t.id)).seen}/{QUESTIONS.filter((q) => parcoursOf(q) === t.id).length}</small>
          </button>
        ))}
      </div>

      <section className="card par-hero enter" key={par.id} style={{ ['--cat' as string]: par.color }}>
        <div className="par-hero-top">
          <span className="cat-icon"><Icon d={par.icon} size={22} /></span>
          <div>
            <b className="cat-name">{par.name}</b>
            <p className="muted small">{par.tagline}</p>
          </div>
        </div>
        <div className="par-stats">
          <span><b>{m.seen}</b>/{m.total} découvertes</span>
          <span><b>{m.mastered}</b> maîtrisées</span>
        </div>
        <ProgressLine value={m.mastered} goal={m.total} color={par.color} />
        <button className="btn primary small-btn" onClick={() => play(`p:${par.id}`)}>
          <Icon d={ICONS.play} size={14} fill /> S’entraîner sur tout le parcours
        </button>
      </section>

      <ul className="group-list" key={`l-${par.id}`}>
        {par.groups.map((gid, i) => {
          const g = GROUP_MAP[gid];
          const qs = questionsOfGroup(gid);
          const gm = mastery(p, qs);
          return (
            <li key={gid} className="enter" style={{ animationDelay: `${i * 25}ms` }}>
              <button className="card group-row" onClick={() => play(`g:${gid}`)} style={{ ['--cat' as string]: par.color }} disabled={!qs.length}>
                <div className="group-body">
                  <div className="obj-line">
                    <b>{g.name}</b>
                    <span className="muted small">{gm.mastered}/{gm.total}</span>
                  </div>
                  {g.detail && <span className="muted small">{g.detail}</span>}
                  <ProgressLine value={gm.seen ? gm.mastered + (gm.seen - gm.mastered) * 0.35 : 0} goal={gm.total} color={par.color} />
                </div>
                <span className="cat-play"><Icon d={ICONS.play} size={12} fill /></span>
              </button>
            </li>
          );
        })}
      </ul>

      <section className="card errors-card">
        <div>
          <b>Carnet d’erreurs</b>
          <p className="muted small">
            {errors ? `${errors} question${errors > 1 ? 's' : ''} ratée${errors > 1 ? 's' : ''} à reprendre, tous parcours confondus.` : 'Aucune erreur en attente. Les questions ratées apparaîtront ici.'}
          </p>
        </div>
        <button className="btn ghost" disabled={!errors} onClick={() => play('erreurs')}>Reprendre</button>
      </section>

      <section className="card errors-card">
        <div>
          <b>Points faibles</b>
          <p className="muted small">
            {weak ? `${weak} question${weak > 1 ? 's' : ''} souvent ratée${weak > 1 ? 's' : ''} ou encore fragile${weak > 1 ? 's' : ''}.` : 'Rien à signaler pour l’instant : joue quelques séances pour les repérer.'}
          </p>
        </div>
        <button className="btn ghost" disabled={!weak} onClick={() => play('faibles')}>Renforcer</button>
      </section>

      {pending && (
        <ConfirmDialog
          title="Commencer une nouvelle partie ?"
          body="Une partie est déjà en cours. Elle sera abandonnée et ses réponses ne seront pas comptées."
          confirmLabel="Commencer"
          onCancel={() => setPending(null)}
          onConfirm={() => {
            const m2 = pending;
            setPending(null);
            onPlay(m2);
          }}
        />
      )}
    </div>
  );
}
