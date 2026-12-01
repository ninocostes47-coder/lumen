import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';

function useElapsed(since: string, active: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  const s = Math.max(0, Math.floor((now - new Date(since).getTime()) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
import type { ActiveGame, Grade } from '../game/types';
import { QUESTION_MAP } from '../data/questions';
import { DIFFICULTY_INFO, GROUP_MAP, PARCOURS_MAP } from '../data/taxonomy';
import { AUTHOR_MAP } from '../data/authors';
import { PLAY_LEVELS, answerCurrent, nextQuestion, type AnswerInput } from '../game/engine';
import { ConfirmDialog, DifficultyPips, FormatTag, GroupTag } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  game: ActiveGame;
  flagged: string[];
  onToggleFlag: (id: string) => void;
  onChange: (g: ActiveGame) => void;
  onFinish: (g: ActiveGame) => void;
  onAbandon: () => void;
  onPause: () => void;
}

/** Mélange stable (même ordre après un rechargement de la page). */
function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const VERDICT: Record<Grade, string> = { ok: 'Bonne réponse', half: 'À moitié', ko: 'Pas tout à fait' };
const CARD_VERDICT: Record<Grade, string> = { ok: 'Je savais', half: 'À moitié', ko: 'À revoir' };

export function Game({ game, flagged, onToggleFlag, onChange, onFinish, onAbandon, onPause }: Props) {
  const [value, setValue] = useState('');
  const [nudge, setNudge] = useState(false);
  const [peek, setPeek] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const total = game.questionIds.length;
  const q = QUESTION_MAP[game.questionIds[game.index]];
  const color = PARCOURS_MAP[GROUP_MAP[q.group].parcours].color;
  const answer = game.answers[game.index];
  const revealed = !!answer;
  const flipped = revealed || (q.format === 'carte' && peek);
  const isLast = game.index === total - 1;
  const options = useMemo(
    () => (q.format === 'qcm' ? seededShuffle([q.answers[0], ...(q.wrong ?? [])], q.id + game.startedAt) : []),
    [q, game.startedAt],
  );

  useEffect(() => {
    setValue('');
    setPeek(false);
    if (!revealed && q.format === 'ecrite' && window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
  }, [game.index, revealed, q.format]);

  useEffect(() => {
    if (revealed) nextRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  const answerWith = (input: AnswerInput) => {
    if (revealed) return;
    inputRef.current?.blur();
    onChange(answerCurrent(game, input));
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!value.trim()) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 400);
      inputRef.current?.focus();
      return;
    }
    answerWith({ text: value });
  };

  const next = () => (isLast ? onFinish(game) : onChange(nextQuestion(game)));

  const xpTotal = game.answers.reduce((s, a) => s + a.xp, 0);
  const isExam = game.mode === 'examen';
  const elapsed = useElapsed(game.startedAt, isExam);
  const isFlagged = flagged.includes(q.id);
  const authors = (q.authors ?? []).map((id) => AUTHOR_MAP[id]?.name).filter(Boolean);

  return (
    <div className="game" style={{ ['--cat' as string]: color }}>
      <header className="game-top">
        <button className="icon-btn" onClick={() => setConfirmQuit(true)} aria-label="Quitter la partie">
          <Icon d={ICONS.close} />
        </button>
        <div className="segments" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }} aria-label={`Question ${game.index + 1} sur ${total}`}>
          {game.questionIds.map((id, i) => {
            const a = game.answers[i];
            const cls = a ? a.grade : i === game.index ? 'cur' : '';
            return <i key={id} className={cls} />;
          })}
        </div>
        <div className="game-counter">
          <b>{game.index + 1}</b>/{total}
        </div>
      </header>

      <div className="game-status">
        <span className="game-xp">
          {isExam ? `Examen blanc · ${elapsed}` : `${xpTotal} XP`}
          {game.level && game.level !== 'normal' && <span className={`level-tag lp-${game.level}`}>{PLAY_LEVELS[game.level].label} {PLAY_LEVELS[game.level].multLabel}</span>}
        </span>
        <span className={`streak-chip ${game.streak >= 2 ? 'hot' : 'idle'}`} aria-live="polite">
          <Icon d={ICONS.flame} size={14} /> Série {game.streak}
        </span>
      </div>

      <section className="game-table">
        <div className={`flip ${flipped ? 'flipped' : ''}`} key={q.id}>
          <article className="qcard face front card deal">
            <div className="qcard-meta">
              <GroupTag id={q.group} />
              <DifficultyPips difficulty={q.difficulty} />
            </div>
            <div className="qcard-num">
              Question {game.index + 1} · <FormatTag format={q.format} />
            </div>
            <h2 className="qcard-text">{q.question}</h2>
            <div className="qcard-foot">
              <span className="qcard-glyph"><Icon d={PARCOURS_MAP[GROUP_MAP[q.group].parcours].icon} size={18} /></span>
              <span className="muted">{Math.round(DIFFICULTY_INFO[q.difficulty].xp * PLAY_LEVELS[game.level ?? 'normal'].mult)} XP</span>
            </div>
          </article>

          <article className={`qcard face back card ${answer ? `is-${answer.grade}` : 'is-peek'}`} aria-live="polite">
            {answer && (
              <div className="verdict">
                <span className="verdict-icon">
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path d={answer.grade === 'ko' ? ICONS.cross : ICONS.check} pathLength={1} />
                  </svg>
                </span>
                <div>
                  <div className="verdict-title">
                    {answer.skipped ? 'Question passée' : q.format === 'carte' ? CARD_VERDICT[answer.grade] : VERDICT[answer.grade]}
                  </div>
                  {answer.xp > 0 ? (
                    <div className="xp-gain">
                      +{answer.xp} XP
                      {answer.streakBonus > 0 && <span className="bonus">dont {answer.streakBonus} de bonus série</span>}
                    </div>
                  ) : (
                    <div className="muted small">Aucune XP perdue · cette question reviendra demain</div>
                  )}
                </div>
              </div>
            )}

            <div className={`answer-block ${q.format === 'carte' ? 'long' : ''}`}>
              <span className="eyebrow">La réponse</span>
              <div className="answer-main">{q.answers[0]}</div>
              {answer && answer.grade === 'ko' && !answer.skipped && q.format !== 'carte' && (
                <div className="answer-given">Ta réponse : <s>{answer.given}</s></div>
              )}
              {answer?.approximate && <div className="answer-given">Acceptée malgré une petite faute : « {answer.given} »</div>}
            </div>

            <p className="explanation">{q.explanation}</p>

            <div className="back-foot">
              {authors.length > 0 && <span className="muted small">Carte{authors.length > 1 ? 's' : ''} : {authors.join(', ')}</span>}
              <button className={`flag-btn ${isFlagged ? 'on' : ''}`} onClick={() => onToggleFlag(q.id)}>
                <Icon d={ICONS.flag} size={14} /> {isFlagged ? 'Signalée' : 'Signaler une erreur'}
              </button>
            </div>
          </article>
        </div>
        {answer && answer.xp > 0 && <div className="float-xp" key={`xp-${q.id}`}>+{answer.xp}</div>}
      </section>

      <footer className="game-controls">
        {revealed ? (
          <button ref={nextRef} className="btn primary big next-btn" onClick={next}>
            {isLast ? 'Voir les résultats' : 'Question suivante'}
            <Icon d={ICONS.arrow} size={18} />
          </button>
        ) : q.format === 'ecrite' ? (
          <form className={`answer-form ${nudge ? 'nudge' : ''}`} onSubmit={submit}>
            <input
              ref={inputRef}
              className="answer-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Écris ta réponse…"
              aria-label="Ta réponse"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="done"
              maxLength={120}
            />
            <div className="answer-actions">
              <button type="button" className="btn ghost" onClick={() => answerWith({ skipped: true })}>
                <Icon d={ICONS.skip} size={16} /> Je ne sais pas
              </button>
              <button type="submit" className="btn primary">
                Valider <Icon d={ICONS.check} size={16} stroke={2} />
              </button>
            </div>
          </form>
        ) : q.format === 'qcm' ? (
          <div className="choices">
            {options.map((opt, i) => (
              <button key={opt} className="choice" onClick={() => answerWith({ choice: opt })} style={{ animationDelay: `${120 + i * 50}ms` }}>
                <span className="choice-key">{'ABCD'[i]}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        ) : !peek ? (
          <div className="card-actions">
            <p className="muted small center">Formule ta réponse dans ta tête (ou à voix haute), puis retourne la carte.</p>
            <button className="btn primary big" onClick={() => setPeek(true)}>
              Retourner la carte
            </button>
          </div>
        ) : (
          <div className="card-actions">
            <p className="muted small center">Sois honnête : c’est ce qui règle le moment où la carte reviendra.</p>
            <div className="grade-row">
              <button className="btn grade ko" onClick={() => answerWith({ grade: 'ko' })}>À revoir</button>
              <button className="btn grade half" onClick={() => answerWith({ grade: 'half' })}>À moitié</button>
              <button className="btn grade ok" onClick={() => answerWith({ grade: 'ok' })}>Je savais</button>
            </div>
          </div>
        )}
      </footer>

      {confirmQuit && (
        <ConfirmDialog
          title="Quitter la partie ?"
          body="Ta partie est sauvegardée : tu peux revenir à l’accueil et la reprendre plus tard. Tu peux aussi l’abandonner (ses réponses ne seront pas comptées)."
          confirmLabel="Abandonner"
          danger
          onCancel={() => setConfirmQuit(false)}
          onConfirm={onAbandon}
          secondary={{ label: 'Accueil', onClick: onPause }}
        />
      )}
    </div>
  );
}
