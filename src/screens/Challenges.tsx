import { useEffect, useMemo, useState } from 'react';
import type { GameMode, Profile, RewardKind } from '../game/types';
import { AUTHORS, type Author } from '../data/authors';
import { BORN } from '../data/authors-extra';
import { CITATION_QUESTIONS } from '../data/questions';
import { EXAM_SIZE } from '../game/engine';
import { mastery } from '../game/srs';
import { ConfirmDialog, ScreenHeader } from '../components/ui';
import { LevelUp } from '../components/LevelUp';
import { Icon, ICONS } from '../components/Icon';

type GainResult = { levelsGained: number[]; newUnlocks: { kind: RewardKind; id: string }[]; levelBefore: number };

interface Props {
  profile: Profile;
  onBack: () => void;
  onPlay: (mode: GameMode) => void;
  onGainXp: (xp: number, mode: string, correct: number, total: number) => GainResult;
  hasActiveGame: boolean;
}

const ROUNDS = 5;
const ROUND_XP = 15;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const fmtYear = (y: number) => (y < 0 ? `${-y} av. J.-C.` : `${y}`);

/** Quatre philosophes nés à au moins 15 ans d'écart, pour que l'ordre soit sans ambiguïté. */
function pickSpread(): Author[] {
  for (let tries = 0; tries < 200; tries++) {
    const four = shuffle(AUTHORS).slice(0, 4);
    const years = four.map((a) => BORN[a.id]).sort((x, y) => x - y);
    if (years.every((y, i) => i === 0 || y - years[i - 1] >= 15)) return four;
  }
  return AUTHORS.slice(0, 4);
}

const usableWorks = (a: Author) => a.works.filter((w) => !/^Aucune/.test(w));

/** Quatre auteurs et une œuvre chacun. */
function pickPairs(): { author: Author; work: string }[] {
  for (let tries = 0; tries < 50; tries++) {
    const four = shuffle(AUTHORS.filter((a) => usableWorks(a).length)).slice(0, 4);
    const pairs = four.map((author) => ({ author, work: shuffle(usableWorks(author))[0] }));
    if (new Set(pairs.map((x) => x.work)).size === 4) return pairs;
  }
  return AUTHORS.slice(0, 4).map((author) => ({ author, work: author.works[0] }));
}

/* ---------------- Frise chronologique ---------------- */

function Frise({ onDone }: { onDone: (score: number) => void }) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [set, setSet] = useState(pickSpread);
  const [order, setOrder] = useState<string[]>([]);
  const checked = order.length === 4;
  const correctOrder = [...set].sort((a, b) => BORN[a.id] - BORN[b.id]).map((a) => a.id);
  const ok = checked && order.every((id, i) => id === correctOrder[i]);

  const tap = (id: string) => {
    setOrder((prev) => (prev.length === 4 ? prev : prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  useEffect(() => {
    if (ok) setScore((s) => s + 1);
  }, [ok]);

  const next = () => {
    if (round + 1 >= ROUNDS) return onDone(score);
    setRound(round + 1);
    setSet(pickSpread());
    setOrder([]);
  };

  return (
    <div className="mini">
      <div className="mini-head">
        <span className="eyebrow">Frise · manche {round + 1}/{ROUNDS}</span>
        <span className="muted small">{score} réussie{score > 1 ? 's' : ''}</span>
      </div>
      <p className="mini-instr">Touche les philosophes du plus ancien au plus récent (date de naissance).</p>
      <div className="frise-list" key={round}>
        {set.map((a, i) => {
          const pos = order.indexOf(a.id);
          const good = checked && correctOrder.indexOf(a.id) === pos;
          return (
            <button
              key={a.id}
              className={`card frise-item ${pos >= 0 ? 'picked' : ''} ${checked ? (good ? 'good' : 'bad') : ''}`}
              onClick={() => tap(a.id)}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="frise-pos">{pos >= 0 ? pos + 1 : ''}</span>
              <span className="frise-name">{a.name}</span>
              {checked && <span className="frise-year">{fmtYear(BORN[a.id])}</span>}
            </button>
          );
        })}
      </div>
      {checked ? (
        <div className="mini-foot">
          <p className={`mini-verdict ${ok ? 'ok' : 'ko'}`}>{ok ? 'Ordre parfait !' : 'Pas tout à fait : voici les dates de naissance.'}</p>
          <button className="btn primary big" onClick={next}>{round + 1 >= ROUNDS ? 'Terminer' : 'Manche suivante'} <Icon d={ICONS.arrow} size={18} /></button>
        </div>
      ) : (
        <p className="muted small center">Touche à nouveau un nom pour l’annuler.</p>
      )}
    </div>
  );
}

/* ---------------- Associations auteur / œuvre ---------------- */

function Matching({ onDone }: { onDone: (perfect: number, done: number) => void }) {
  const [round, setRound] = useState(0);
  const [perfect, setPerfect] = useState(0);
  const [pairs, setPairs] = useState(pickPairs);
  const works = useMemo(() => shuffle(pairs.map((p) => p.work)), [pairs]);
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const finished = matched.length === pairs.length;

  const pickWork = (work: string) => {
    if (!selected || finished) return;
    const pair = pairs.find((p) => p.author.id === selected)!;
    if (pair.work === work) {
      const next = [...matched, selected];
      setMatched(next);
      setSelected(null);
      if (next.length === pairs.length && mistakes === 0) setPerfect((n) => n + 1);
    } else {
      setMistakes((m) => m + 1);
      setWrong(work);
      window.setTimeout(() => setWrong(null), 450);
    }
  };

  const next = () => {
    if (round + 1 >= ROUNDS) return onDone(perfect, ROUNDS);
    setRound(round + 1);
    setPairs(pickPairs());
    setMatched([]);
    setSelected(null);
    setMistakes(0);
  };

  const workOf = (id: string) => pairs.find((p) => p.author.id === id)!.work;

  return (
    <div className="mini">
      <div className="mini-head">
        <span className="eyebrow">Associations · manche {round + 1}/{ROUNDS}</span>
        <span className="muted small">{mistakes} erreur{mistakes > 1 ? 's' : ''}</span>
      </div>
      <p className="mini-instr">Touche un philosophe, puis l’œuvre qu’il a écrite.</p>
      <div className="match-grid" key={round}>
        <div className="match-col">
          {pairs.map(({ author }) => (
            <button
              key={author.id}
              className={`card match-item ${selected === author.id ? 'sel' : ''} ${matched.includes(author.id) ? 'done' : ''}`}
              disabled={matched.includes(author.id)}
              onClick={() => setSelected(author.id)}
            >
              {author.name}
            </button>
          ))}
        </div>
        <div className="match-col">
          {works.map((w) => {
            const done = matched.some((id) => workOf(id) === w);
            return (
              <button key={w} className={`card match-item work ${done ? 'done' : ''} ${wrong === w ? 'bad' : ''}`} disabled={done} onClick={() => pickWork(w)}>
                {w}
              </button>
            );
          })}
        </div>
      </div>
      {finished && (
        <div className="mini-foot">
          <p className={`mini-verdict ${mistakes === 0 ? 'ok' : 'ko'}`}>{mistakes === 0 ? 'Sans faute !' : `Terminé avec ${mistakes} erreur${mistakes > 1 ? 's' : ''}.`}</p>
          <button className="btn primary big" onClick={next}>{round + 1 >= ROUNDS ? 'Terminer' : 'Manche suivante'} <Icon d={ICONS.arrow} size={18} /></button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Écran Défis ---------------- */

export function Challenges({ profile: p, onBack, onPlay, onGainXp, hasActiveGame }: Props) {
  const [view, setView] = useState<'menu' | 'frise' | 'assoc'>('menu');
  const [end, setEnd] = useState<{ title: string; text: string; xp: number } | null>(null);
  const [levelUp, setLevelUp] = useState<GainResult | null>(null);
  const [pending, setPending] = useState<GameMode | null>(null);
  const cit = mastery(p, CITATION_QUESTIONS);
  const play = (mode: GameMode) => (hasActiveGame ? setPending(mode) : onPlay(mode));

  const finish = (title: string, text: string, xp: number, mode: string, correct: number) => {
    const res = onGainXp(xp, mode, correct, ROUNDS);
    setEnd({ title, text, xp });
    setView('menu');
    if (res.levelsGained.length) setLevelUp(res);
  };

  if (view === 'frise')
    return (
      <div className="page">
        <ScreenHeader title="Frise chronologique" onBack={() => setView('menu')} />
        <Frise onDone={(s) => finish('Frise terminée', `${s}/${ROUNDS} manches parfaites`, s * ROUND_XP + 5, 'frise', s)} />
      </div>
    );

  if (view === 'assoc')
    return (
      <div className="page">
        <ScreenHeader title="Associations" onBack={() => setView('menu')} />
        <Matching onDone={(perf, total) => finish('Associations terminées', `${perf}/${total} manches sans faute`, perf * ROUND_XP + (total - perf) * 6, 'associations', perf)} />
      </div>
    );

  const tiles = [
    { id: 'cit', icon: ICONS.quote, title: 'Qui a dit ?', text: `Retrouve l’auteur d’une citation. ${cit.seen}/${cit.total} citations découvertes : elles rejoignent ton carnet.`, action: () => play('citations') },
    { id: 'frise', icon: ICONS.timeline, title: 'Frise chronologique', text: 'Remets quatre philosophes dans l’ordre de leur naissance. 5 manches.', action: () => { setEnd(null); setView('frise'); } },
    { id: 'assoc', icon: ICONS.link, title: 'Associations', text: 'Relie chaque philosophe à l’une de ses œuvres. 5 manches.', action: () => { setEnd(null); setView('assoc'); } },
    { id: 'exam', icon: ICONS.exam, title: 'Examen blanc', text: `${EXAM_SIZE} questions variées et plutôt difficiles, chronométrées, avec une note sur 20.`, action: () => play('examen') },
  ];

  return (
    <div className="page">
      <ScreenHeader title="Défis" onBack={onBack} />
      <p className="muted page-intro">Des exercices courts pour varier les révisions. Ils rapportent de l’XP comme les parties.</p>

      {end && (
        <section className="card end-card enter">
          <span className="eyebrow">{end.title}</span>
          <b>{end.text}</b>
          <span className="xp-gain">+{end.xp} XP</span>
        </section>
      )}

      <div className="challenge-list">
        {tiles.map((t, i) => (
          <button key={t.id} className="card challenge enter" style={{ animationDelay: `${i * 50}ms` }} onClick={t.action}>
            <span className="challenge-icon"><Icon d={t.icon} size={22} /></span>
            <span className="challenge-body">
              <b>{t.title}</b>
              <span className="muted small">{t.text}</span>
            </span>
            <span className="cat-play"><Icon d={ICONS.play} size={12} fill /></span>
          </button>
        ))}
      </div>

      {levelUp && (
        <LevelUp
          level={levelUp.levelsGained[levelUp.levelsGained.length - 1]}
          previousLevel={levelUp.levelBefore}
          unlocks={levelUp.newUnlocks.slice(0, 6)}
          onClose={() => setLevelUp(null)}
        />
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
