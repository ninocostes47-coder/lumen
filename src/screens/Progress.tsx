import { useState } from 'react';
import type { Profile } from '../game/types';
import { LEVEL_THRESHOLDS, MAX_LEVEL, RANKS, levelFromXp, rankFor } from '../game/levels';
import { NOTIONS, PARCOURS } from '../data/taxonomy';
import { BADGES } from '../data/rewards';
import { QUESTIONS, QUESTION_MAP, parcoursOf } from '../data/questions';
import { modeLabel } from '../game/engine';
import { MASTERED_BOX, dueQuestions, mastery, questionsOfGroup, studyStreak, today } from '../game/srs';
import { ConfirmDialog, ProgressLine, ScreenHeader, XPBar } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  onBack: () => void;
  onReset: () => void;
  onToggleFlag: (id: string) => void;
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });

export function Progress({ profile: p, onBack, onReset, onToggleFlag }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);
  const level = levelFromXp(p.xp);
  const rank = rankFor(level);
  const accuracy = p.totalAnswered ? Math.round((p.totalCorrect / p.totalAnswered) * 100) : 0;
  const all = mastery(p, QUESTIONS);
  const learning = all.seen - all.mastered;
  const fresh = all.total - all.seen;
  const tomorrow = QUESTIONS.filter((q) => p.cards[q.id] && p.cards[q.id].due <= today(1)).length - dueQuestions(p).length;

  const objectives = BADGES.filter((b) => !p.unlocked.badges.includes(b.id))
    .map((b) => {
      const [cur, goal] = b.progress(p);
      return { b, cur, goal, r: cur / goal };
    })
    .sort((a, b) => b.r - a.r)
    .slice(0, 4);

  const stats = [
    { n: studyStreak(p), l: 'Jours d’affilée' },
    { n: p.studyDays.length, l: 'Jours d’étude' },
    { n: p.totalAnswered, l: 'Réponses' },
    { n: `${accuracy} %`, l: 'Réussite' },
    { n: p.bestStreak, l: 'Meilleure série' },
    { n: dueQuestions(p).length, l: 'À réviser' },
  ];

  return (
    <div className="page">
      <ScreenHeader title="Progression" onBack={onBack} />

      <section className="card level-hero enter">
        <div className="level-hero-top">
          <div className="level-medal large"><span className="level-medal-n">{level}</span></div>
          <div>
            <span className="eyebrow">Rang actuel</span>
            <div className="level-hero-rank">{rank.name}</div>
            <div className="muted small">{p.xp.toLocaleString('fr-FR')} XP · niveau {level} sur {MAX_LEVEL}</div>
          </div>
        </div>
        <XPBar xp={p.xp} />
        <div className="overall">
          <span className="eyebrow">Vers le niveau {MAX_LEVEL}</span>
          <ProgressLine value={p.xp} goal={LEVEL_THRESHOLDS[MAX_LEVEL]} />
        </div>
      </section>

      <section className="card enter" style={{ animationDelay: '40ms' }}>
        <h2 className="section-title">Mémoire</h2>
        <div className="memory-bar" aria-label="Répartition des questions">
          <i className="m-mastered" style={{ flexGrow: all.mastered }} />
          <i className="m-learning" style={{ flexGrow: learning }} />
          <i className="m-new" style={{ flexGrow: fresh }} />
        </div>
        <div className="memory-legend">
          <span><i className="m-mastered" /> {all.mastered} maîtrisées</span>
          <span><i className="m-learning" /> {learning} en apprentissage</span>
          <span><i className="m-new" /> {fresh} à découvrir</span>
        </div>
        <p className="muted small memory-note">
          Une question est « maîtrisée » quand tu l’as réussie assez de fois pour qu’elle ne revienne que dans {MASTERED_BOX === 4 ? 'deux semaines' : 'plusieurs semaines'} ou plus.
          {tomorrow > 0 && ` Demain, ${tomorrow} question${tomorrow > 1 ? 's' : ''} de plus arriveront à échéance.`}
        </p>
      </section>

      <section className="stat-grid enter" style={{ animationDelay: '80ms' }}>
        {stats.map((s) => (
          <div key={s.l} className="card stat">
            <span className="stat-n">{s.n}</span>
            <span className="eyebrow">{s.l}</span>
          </div>
        ))}
      </section>

      <section className="card enter" style={{ animationDelay: '120ms' }}>
        <h2 className="section-title">Parcours</h2>
        <ul className="mastery">
          {PARCOURS.map((par) => {
            const m = mastery(p, QUESTIONS.filter((q) => parcoursOf(q) === par.id));
            return (
              <li key={par.id} style={{ ['--cat' as string]: par.color }}>
                <span className="mastery-icon"><Icon d={par.icon} size={16} /></span>
                <div className="obj-body">
                  <div className="obj-line"><b>{par.name}</b><span className="muted small">{m.mastered}/{m.total}</span></div>
                  <ProgressLine value={m.mastered} goal={m.total} color={par.color} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card enter" style={{ animationDelay: '160ms' }}>
        <h2 className="section-title">Les 17 notions</h2>
        <ul className="notion-grid">
          {NOTIONS.map((n) => {
            const m = mastery(p, questionsOfGroup(n.id));
            const r = m.total ? m.mastered / m.total : 0;
            return (
              <li key={n.id} title={`${m.mastered}/${m.total} maîtrisées`}>
                <span>{n.name}</span>
                <span className="notion-meter"><i style={{ transform: `scaleX(${r})` }} /></span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card enter" style={{ animationDelay: '200ms' }}>
        <h2 className="section-title">Objectifs</h2>
        {objectives.length === 0 ? (
          <p className="muted">Tous les badges sont débloqués. Impressionnant.</p>
        ) : (
          <ul className="objectives">
            {objectives.map(({ b, cur, goal }) => (
              <li key={b.id}>
                <span className="obj-glyph"><Icon d={b.glyph} size={18} /></span>
                <div className="obj-body">
                  <div className="obj-line"><b>{b.name}</b><span className="muted small">{cur}/{goal}</span></div>
                  <span className="muted small">{b.hint}</span>
                  <ProgressLine value={cur} goal={goal} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {p.flagged.length > 0 && (
        <section className="card enter">
          <h2 className="section-title">Questions signalées</h2>
          <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>
            Envoie cette liste à Claude pour qu’il vérifie et corrige ces questions.
          </p>
          <ul className="flag-list">
            {p.flagged.map((id) => {
              const q = QUESTION_MAP[id];
              return (
                <li key={id}>
                  <div>
                    <span className="eyebrow">{id}</span>
                    <p>{q.question}</p>
                    <p className="recap-answer">{q.answers[0]}</p>
                  </div>
                  <button className="icon-btn" onClick={() => onToggleFlag(id)} aria-label="Retirer le signalement">
                    <Icon d={ICONS.close} size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="card enter">
        <h2 className="section-title">Rangs</h2>
        <ol className="ranks">
          {RANKS.map((r) => {
            const reached = level >= r.from;
            const current = rank.name === r.name;
            return (
              <li key={r.name} className={`${reached ? 'reached' : ''} ${current ? 'current' : ''}`}>
                <span className="rank-dot" />
                <span className="rank-name">{r.name}</span>
                <span className="muted small">niv. {r.from}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card enter">
        <h2 className="section-title">Historique des niveaux</h2>
        <ol className="timeline">
          {[...p.levelHistory].reverse().slice(0, 15).map((e) => (
            <li key={e.level}>
              <span className="timeline-lvl">Niveau {e.level}</span>
              <span className="muted small">{e.level === 1 ? `Début · ${fmtDate(e.date)}` : fmtDate(e.date)}</span>
            </li>
          ))}
        </ol>
      </section>

      {p.history.length > 0 && (
        <section className="card enter">
          <h2 className="section-title">Dernières parties</h2>
          <ul className="games">
            {p.history.slice(0, 8).map((g, i) => (
              <li key={g.date + i}>
                <span>{modeLabel(g.mode)}</span>
                <span className="muted small">{fmtDate(g.date)}</span>
                <b>{g.correct}/{g.total}</b>
                <span className="games-xp">+{g.xp} XP</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="danger-zone">
        <button className="btn ghost danger-text" onClick={() => setConfirmReset(true)}>
          Réinitialiser la progression
        </button>
      </div>

      {confirmReset && (
        <ConfirmDialog
          title="Tout effacer ?"
          body="Ton niveau, ton XP, tes révisions, tes cartes et tes récompenses seront définitivement supprimés de cet appareil. Cette action est irréversible."
          confirmLabel="Tout effacer"
          danger
          onCancel={() => setConfirmReset(false)}
          onConfirm={() => {
            setConfirmReset(false);
            onReset();
          }}
        />
      )}
    </div>
  );
}
