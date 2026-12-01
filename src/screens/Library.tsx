import { useEffect, useState } from 'react';
import type { GameMode, PeriodId, Profile } from '../game/types';
import { AUTHORS, AUTHOR_MAP, type Author } from '../data/authors';
import { PERIODS } from '../data/taxonomy';
import { TIER_NAME, authorTier, mastery, questionsOfAuthor, tierCounts, type Tier } from '../game/srs';
import { ConfirmDialog, ProgressLine, ScreenHeader } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  onBack: () => void;
  onPlay: (mode: GameMode) => void;
  hasActiveGame: boolean;
}

const UNLOCK_HINT: Record<Tier, string> = {
  0: 'Réussis une question sur cet auteur pour révéler ses œuvres et ses concepts.',
  1: 'Retiens la moitié de ses questions pour débloquer ses citations.',
  2: 'Maîtrise toutes ses questions pour obtenir la carte en or.',
  3: 'Carte maîtrisée.',
};

function initials(name: string) {
  const parts = name.replace(/[.’']/g, ' ').split(/\s+/).filter((w) => /^[A-ZÀ-Ý]/.test(w));
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : name.slice(0, 2)).toUpperCase();
}

function AuthorCard({ a, tier, onOpen }: { a: Author; tier: Tier; onOpen: () => void }) {
  return (
    <button className={`pcard tier-${tier}`} onClick={onOpen}>
      <span className="pcard-corner">{TIER_NAME[tier]}</span>
      <span className="pcard-mono">{initials(a.name)}</span>
      <b className="pcard-name">{a.name}</b>
      <span className="pcard-dates">{a.dates}</span>
    </button>
  );
}

export function Library({ profile: p, onBack, onPlay, hasActiveGame }: Props) {
  const [period, setPeriod] = useState<PeriodId | 'all'>('all');
  const [open, setOpen] = useState<string | null>(null);
  const [pending, setPending] = useState<GameMode | null>(null);
  const counts = tierCounts(p);
  const list = AUTHORS.filter((a) => period === 'all' || a.period === period);
  const play = (mode: GameMode) => (hasActiveGame ? setPending(mode) : onPlay(mode));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sel = open ? AUTHOR_MAP[open] : null;
  const selTier = sel ? authorTier(p, sel.id) : 0;
  const selQs = sel ? questionsOfAuthor(sel.id) : [];
  const selM = mastery(p, selQs);

  return (
    <div className="page">
      <ScreenHeader title="Bibliothèque" onBack={onBack} />
      <p className="muted page-intro">
        Chaque philosophe est une carte. Elle se révèle au fil de tes bonnes réponses : œuvres et concepts en bronze, citations en argent, or quand tout est maîtrisé.
      </p>

      <div className="collection-stats">
        <span><b>{counts[1]}</b>/{AUTHORS.length} cartes</span>
        <span className="t2"><b>{counts[2]}</b> argent</span>
        <span className="t3"><b>{counts[3]}</b> or</span>
      </div>

      <div className="chips" role="tablist">
        <button className={period === 'all' ? 'on' : ''} onClick={() => setPeriod('all')}>Toutes</button>
        {PERIODS.map((per) => (
          <button key={per.id} className={period === per.id ? 'on' : ''} onClick={() => setPeriod(per.id)}>
            {per.name.replace('Antiquité tardive et Moyen Âge', 'Moyen Âge').replace('Renaissance et âge classique', 'Âge classique').replace('XXe siècle et contemporain', 'XXe – XXIe')}
          </button>
        ))}
      </div>

      <div className="pcard-grid enter" key={period}>
        {list.map((a) => (
          <AuthorCard key={a.id} a={a} tier={authorTier(p, a.id)} onOpen={() => setOpen(a.id)} />
        ))}
      </div>

      {sel && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={sel.name} onClick={() => setOpen(null)}>
          <div className={`pdetail card tier-${selTier}`} onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn pdetail-close" onClick={() => setOpen(null)} aria-label="Fermer">
              <Icon d={ICONS.close} />
            </button>
            <span className="eyebrow pdetail-tier">Carte {TIER_NAME[selTier].toLowerCase()}</span>
            <h2 className="pdetail-name">{sel.name}</h2>
            <span className="muted small">{sel.dates} · {PERIODS.find((x) => x.id === sel.period)?.name}</span>

            <div className="pdetail-progress">
              <div className="obj-line"><span className="muted small">{selM.mastered}/{selM.total} questions maîtrisées</span></div>
              <ProgressLine value={selM.mastered} goal={selM.total} />
              <span className="muted small">{UNLOCK_HINT[selTier]}</span>
            </div>

            <section className="pdetail-sec">
              <h3 className="eyebrow">Œuvres</h3>
              {selTier >= 1 ? <ul>{sel.works.map((w) => <li key={w}>{w}</li>)}</ul> : <p className="locked-line"><Icon d={ICONS.lock} size={14} /> Verrouillé</p>}
            </section>
            <section className="pdetail-sec">
              <h3 className="eyebrow">Concepts clés</h3>
              {selTier >= 1 ? <ul>{sel.concepts.map((c) => <li key={c}>{c}</li>)}</ul> : <p className="locked-line"><Icon d={ICONS.lock} size={14} /> Verrouillé</p>}
            </section>
            {sel.citations.length > 0 && (
              <section className="pdetail-sec">
                <h3 className="eyebrow">Citations</h3>
                {selTier >= 2 ? (
                  sel.citations.map((c) => (
                    <blockquote key={c.text}>
                      « {c.text} »<cite>{c.source}</cite>
                    </blockquote>
                  ))
                ) : (
                  <p className="locked-line"><Icon d={ICONS.lock} size={14} /> {sel.citations.length} citation{sel.citations.length > 1 ? 's' : ''} à débloquer en argent</p>
                )}
              </section>
            )}

            <button className="btn primary" disabled={!selQs.length} onClick={() => { setOpen(null); play(`a:${sel.id}`); }}>
              <Icon d={ICONS.play} size={14} fill /> S’entraîner sur cet auteur ({selQs.length} question{selQs.length > 1 ? 's' : ''})
            </button>
          </div>
        </div>
      )}

      {pending && (
        <ConfirmDialog
          title="Commencer une nouvelle partie ?"
          body="Une partie est déjà en cours. Elle sera abandonnée et ses réponses ne seront pas comptées."
          confirmLabel="Commencer"
          onCancel={() => setPending(null)}
          onConfirm={() => {
            const m = pending;
            setPending(null);
            onPlay(m);
          }}
        />
      )}
    </div>
  );
}
