import { useEffect, useState } from 'react';
import type { GameMode, NotionId, PeriodId, Profile } from '../game/types';
import { AUTHORS, AUTHOR_MAP, type Author } from '../data/authors';
import { NOTIONS, PERIODS } from '../data/taxonomy';
import { FICHES, FICHE_UNLOCK } from '../data/notion-fiches';
import { TIER_NAME, authorTier, citationKnown, mastery, notionCorrect, questionsOfAuthor, questionsOfGroup, tierCounts, type Tier } from '../game/srs';
import { ConfirmDialog, ProgressLine, ScreenHeader } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  onBack: () => void;
  onPlay: (mode: GameMode) => void;
  hasActiveGame: boolean;
  onToggleFavorite: (authorId: string) => void;
  onSetNote: (authorId: string, text: string) => void;
}

type Tab = 'philosophes' | 'notions' | 'citations';
const TAB_KEY = 'lumen.libraryTab';

const UNLOCK_HINT: Record<Tier, string> = {
  0: 'Réussis une question sur cet auteur pour révéler ses œuvres et ses concepts.',
  1: 'Retiens la moitié de ses questions (ou réussis ses citations dans « Qui a dit ? ») pour débloquer ses citations.',
  2: 'Maîtrise toutes ses questions pour obtenir la carte en or.',
  3: 'Carte maîtrisée.',
};

const SHORT_PERIOD: Record<PeriodId, string> = {
  antiquite: 'Antiquité', medieval: 'Moyen Âge', classique: 'Âge classique', lumieres: 'Lumières', xixe: 'XIXe', xxe: 'XXe – XXIe',
};

function initials(name: string) {
  const parts = name.replace(/\(.*\)/, '').replace(/[.’']/g, ' ').split(/\s+/).filter((w) => /^[A-ZÀ-Ý]/.test(w));
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : name.slice(0, 2)).toUpperCase();
}

function AuthorCard({ a, tier, fav, onOpen }: { a: Author; tier: Tier; fav: boolean; onOpen: () => void }) {
  return (
    <button className={`pcard tier-${tier}`} onClick={onOpen}>
      <span className="pcard-corner">{TIER_NAME[tier]}</span>
      {fav && <span className="pcard-fav"><Icon d={ICONS.star} size={12} fill /></span>}
      <span className="pcard-mono">{initials(a.name)}</span>
      <b className="pcard-name">{a.name}</b>
      <span className="pcard-dates">{a.dates}</span>
    </button>
  );
}

export function Library({ profile: p, onBack, onPlay, hasActiveGame, onToggleFavorite, onSetNote }: Props) {
  const [tab, setTab] = useState<Tab>(() => {
    try {
      return (localStorage.getItem(TAB_KEY) as Tab) || 'philosophes';
    } catch {
      return 'philosophes';
    }
  });
  const [period, setPeriod] = useState<PeriodId | 'all' | 'fav'>('all');
  const [open, setOpen] = useState<string | null>(null);
  const [fiche, setFiche] = useState<NotionId | null>(null);
  const [pending, setPending] = useState<GameMode | null>(null);
  const counts = tierCounts(p);
  const play = (mode: GameMode) => (hasActiveGame ? setPending(mode) : onPlay(mode));
  const choose = (t: Tab) => {
    setTab(t);
    try {
      localStorage.setItem(TAB_KEY, t);
    } catch {
      /* rien */
    }
  };

  useEffect(() => {
    if (!open && !fiche) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      setFiche(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, fiche]);

  const list = AUTHORS.filter((a) => (period === 'all' ? true : period === 'fav' ? p.favorites.includes(a.id) : a.period === period));
  const sel = open ? AUTHOR_MAP[open] : null;
  const selTier = sel ? authorTier(p, sel.id) : 0;
  const selQs = sel ? questionsOfAuthor(sel.id) : [];
  const selM = mastery(p, selQs);

  const knownCitations = AUTHORS.flatMap((a) => a.citations.map((c, i) => ({ a, c, known: citationKnown(p, a.id, i) || authorTier(p, a.id) >= 2 })));
  const known = knownCitations.filter((x) => x.known);
  const ficheData = fiche ? FICHES[fiche] : null;
  const ficheName = fiche ? NOTIONS.find((n) => n.id === fiche)!.name : '';

  return (
    <div className="page">
      <ScreenHeader title="Bibliothèque" onBack={onBack} />

      <div className="tabs tabs-3" role="tablist">
        <button role="tab" aria-selected={tab === 'philosophes'} className={tab === 'philosophes' ? 'on' : ''} onClick={() => choose('philosophes')}>
          Philosophes<small>{counts[1]}/{AUTHORS.length}</small>
        </button>
        <button role="tab" aria-selected={tab === 'notions'} className={tab === 'notions' ? 'on' : ''} onClick={() => choose('notions')}>
          Notions<small>{NOTIONS.filter((n) => notionCorrect(p, n.id) >= FICHE_UNLOCK).length}/{NOTIONS.length}</small>
        </button>
        <button role="tab" aria-selected={tab === 'citations'} className={tab === 'citations' ? 'on' : ''} onClick={() => choose('citations')}>
          Citations<small>{known.length}/{knownCitations.length}</small>
        </button>
      </div>

      {tab === 'philosophes' && (
        <>
          <p className="muted page-intro">
            Chaque carte se révèle au fil de tes bonnes réponses : œuvres et concepts en bronze, citations en argent, or quand tout est maîtrisé.
          </p>
          <div className="collection-stats">
            <span><b>{counts[1]}</b>/{AUTHORS.length} cartes</span>
            <span className="t2"><b>{counts[2]}</b> argent</span>
            <span className="t3"><b>{counts[3]}</b> or</span>
          </div>
          <div className="chips">
            <button className={period === 'all' ? 'on' : ''} onClick={() => setPeriod('all')}>Toutes</button>
            <button className={period === 'fav' ? 'on' : ''} onClick={() => setPeriod('fav')}><Icon d={ICONS.star} size={12} fill /> Favoris</button>
            {PERIODS.map((per) => (
              <button key={per.id} className={period === per.id ? 'on' : ''} onClick={() => setPeriod(per.id)}>{SHORT_PERIOD[per.id]}</button>
            ))}
          </div>
          {list.length ? (
            <div className="pcard-grid enter" key={period}>
              {list.map((a) => (
                <AuthorCard key={a.id} a={a} tier={authorTier(p, a.id)} fav={p.favorites.includes(a.id)} onOpen={() => setOpen(a.id)} />
              ))}
            </div>
          ) : (
            <p className="muted center empty-line">Aucun favori pour l’instant : ouvre une carte et touche l’étoile.</p>
          )}
        </>
      )}

      {tab === 'notions' && (
        <>
          <p className="muted page-intro">
            L’essentiel de chaque notion pour la dissertation : définition, distinctions, problématiques et références. Une fiche se débloque après {FICHE_UNLOCK} bonnes réponses sur la notion.
          </p>
          <ul className="group-list">
            {NOTIONS.map((n, i) => {
              const c = notionCorrect(p, n.id);
              const unlocked = c >= FICHE_UNLOCK;
              return (
                <li key={n.id} className="enter" style={{ animationDelay: `${i * 20}ms` }}>
                  <button className={`card group-row ${unlocked ? '' : 'locked'}`} onClick={() => (unlocked ? setFiche(n.id) : play(`g:${n.id}`))} style={{ ['--cat' as string]: '#a99bd6' }}>
                    <div className="group-body">
                      <div className="obj-line">
                        <b>{n.name}</b>
                        <span className="muted small">{unlocked ? 'Fiche disponible' : `${c}/${FICHE_UNLOCK}`}</span>
                      </div>
                      {!unlocked && <span className="muted small">Touche pour t’entraîner sur cette notion ({questionsOfGroup(n.id).length} questions)</span>}
                      {!unlocked && <ProgressLine value={c} goal={FICHE_UNLOCK} color="#a99bd6" />}
                    </div>
                    <span className="cat-play"><Icon d={unlocked ? ICONS.arrow : ICONS.play} size={12} fill={!unlocked} /></span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {tab === 'citations' && (
        <>
          <p className="muted page-intro">
            Ton carnet de citations, avec leurs sources, à réutiliser en dissertation. Une citation y entre quand tu la reconnais dans « Qui a dit ? » ou quand la carte de son auteur passe en argent.
          </p>
          <button className="btn primary" onClick={() => play('citations')}><Icon d={ICONS.quote} size={16} /> Jouer à « Qui a dit ? »</button>
          {known.length === 0 ? (
            <p className="muted center empty-line">Ton carnet est vide pour l’instant.</p>
          ) : (
            <div className="quote-list">
              {known.map(({ a, c }) => (
                <blockquote key={a.id + c.text} className="card quote-card">
                  « {c.text} »
                  <cite><b>{a.name}</b> — {c.source}</cite>
                </blockquote>
              ))}
            </div>
          )}
          {knownCitations.length > known.length && (
            <p className="muted small center">{knownCitations.length - known.length} citations restent à découvrir.</p>
          )}
        </>
      )}

      {sel && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={sel.name} onClick={() => setOpen(null)}>
          <div className={`pdetail card tier-${selTier}`} onClick={(e) => e.stopPropagation()}>
            <div className="pdetail-tools">
              <button
                className={`icon-btn ${p.favorites.includes(sel.id) ? 'fav-on' : ''}`}
                onClick={() => onToggleFavorite(sel.id)}
                aria-label={p.favorites.includes(sel.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              >
                <Icon d={ICONS.star} fill={p.favorites.includes(sel.id)} />
              </button>
              <button className="icon-btn" onClick={() => setOpen(null)} aria-label="Fermer"><Icon d={ICONS.close} /></button>
            </div>
            <span className="eyebrow pdetail-tier">Carte {TIER_NAME[selTier].toLowerCase()}</span>
            <h2 className="pdetail-name">{sel.name}</h2>
            <span className="muted small">{sel.dates} · {PERIODS.find((x) => x.id === sel.period)?.name}</span>

            <div className="pdetail-progress">
              <span className="muted small">{selM.mastered}/{selM.total} questions maîtrisées</span>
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
                {sel.citations.map((c, i) =>
                  selTier >= 2 || citationKnown(p, sel.id, i) ? (
                    <blockquote key={c.text}>
                      « {c.text} »<cite>{c.source}</cite>
                    </blockquote>
                  ) : (
                    <p key={c.text} className="locked-line"><Icon d={ICONS.lock} size={14} /> Citation à découvrir</p>
                  ),
                )}
              </section>
            )}
            <section className="pdetail-sec">
              <h3 className="eyebrow">Mes notes</h3>
              <textarea
                className="note-area"
                value={p.notes[sel.id] ?? ''}
                onChange={(e) => onSetNote(sel.id, e.target.value)}
                placeholder="Tes références de cours, un exemple, un lien avec une notion…"
                rows={3}
              />
            </section>

            <button className="btn primary" disabled={!selQs.length} onClick={() => { setOpen(null); play(`a:${sel.id}`); }}>
              <Icon d={ICONS.play} size={14} fill /> S’entraîner sur cet auteur ({selQs.length} question{selQs.length > 1 ? 's' : ''})
            </button>
          </div>
        </div>
      )}

      {ficheData && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={ficheName} onClick={() => setFiche(null)}>
          <div className="pdetail card fiche" onClick={(e) => e.stopPropagation()}>
            <div className="pdetail-tools">
              <button className="icon-btn" onClick={() => setFiche(null)} aria-label="Fermer"><Icon d={ICONS.close} /></button>
            </div>
            <span className="eyebrow pdetail-tier">Fiche de notion</span>
            <h2 className="pdetail-name">{ficheName}</h2>
            <p className="fiche-def">{ficheData.definition}</p>
            <section className="pdetail-sec">
              <h3 className="eyebrow">Distinctions</h3>
              <dl className="fiche-dl">
                {ficheData.distinctions.map((d) => (
                  <div key={d.terms}><dt>{d.terms}</dt><dd>{d.text}</dd></div>
                ))}
              </dl>
            </section>
            <section className="pdetail-sec">
              <h3 className="eyebrow">Problématiques</h3>
              <ul>{ficheData.problematiques.map((q) => <li key={q}>{q}</li>)}</ul>
            </section>
            <section className="pdetail-sec">
              <h3 className="eyebrow">Références</h3>
              <dl className="fiche-dl">
                {ficheData.references.map((r) => (
                  <div key={r.author + r.work}><dt>{r.author}, <i>{r.work}</i></dt><dd>{r.idea}</dd></div>
                ))}
              </dl>
            </section>
            <button className="btn primary" onClick={() => { const n = fiche!; setFiche(null); play(`g:${n}`); }}>
              <Icon d={ICONS.play} size={14} fill /> S’entraîner sur cette notion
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
