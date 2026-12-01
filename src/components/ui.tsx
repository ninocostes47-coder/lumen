import { useEffect, useState, type ReactNode } from 'react';
import type { Difficulty, Format, GroupId, PlayLevel } from '../game/types';
import { PLAY_LEVELS } from '../game/engine';
import { DIFFICULTY_INFO, FORMAT_LABEL, GROUP_MAP, PARCOURS_MAP } from '../data/taxonomy';
import { levelProgress } from '../game/levels';
import { Icon, ICONS } from './Icon';

export function GroupTag({ id }: { id: GroupId }) {
  const g = GROUP_MAP[id];
  const par = PARCOURS_MAP[g.parcours];
  return (
    <span className="cat-tag" style={{ ['--cat' as string]: par.color }}>
      <Icon d={par.icon} size={14} stroke={1.7} />
      {g.name}
    </span>
  );
}

export function FormatTag({ format }: { format: Format }) {
  return <span className="format-tag">{FORMAT_LABEL[format]}</span>;
}

export function DifficultyPips({ difficulty }: { difficulty: Difficulty }) {
  const info = DIFFICULTY_INFO[difficulty];
  return (
    <span className={`diff diff-${difficulty}`} aria-label={`Difficulté : ${info.label}`}>
      <span className="pips">
        {[1, 2, 3, 4].map((i) => (
          <i key={i} className={i <= info.rank ? 'on' : ''} />
        ))}
      </span>
      {info.label}
    </span>
  );
}

export function ScreenHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: ReactNode }) {
  return (
    <header className="screen-header">
      <button className="icon-btn" onClick={onBack} aria-label="Retour">
        <Icon d={ICONS.back} />
      </button>
      <h1>{title}</h1>
      <div className="screen-header-right">{right}</div>
    </header>
  );
}

/** Anime un nombre de `from` vers `to`. */
export function useCountUp(to: number, from = 0, duration = 900, delay = 0) {
  const [v, setV] = useState(from);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setV(to);
      return;
    }
    let raf = 0;
    let start = 0;
    const timer = window.setTimeout(() => {
      const tick = (t: number) => {
        if (!start) start = t;
        const k = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        setV(Math.round(from + (to - from) * eased));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, from, duration, delay]);
  return v;
}

/** Barre d'XP animée : se remplit à l'affichage. */
export function XPBar({ xp, compact = false }: { xp: number; compact?: boolean }) {
  const lp = levelProgress(xp);
  const [ratio, setRatio] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setRatio(lp.ratio));
    return () => cancelAnimationFrame(id);
  }, [lp.ratio]);
  return (
    <div className={`xpbar ${compact ? 'compact' : ''}`}>
      <div className="xpbar-track">
        <div className="xpbar-fill" style={{ transform: `scaleX(${ratio})` }} />
      </div>
      <div className="xpbar-legend">
        <span>
          {lp.isMax ? 'Niveau maximum atteint' : <><b>{lp.current}</b> / {lp.needed} XP</>}
        </span>
        {!lp.isMax && <span className="muted">{lp.needed - lp.current} XP avant le niveau {lp.level + 1}</span>}
      </div>
    </div>
  );
}

export function ProgressLine({ value, goal, color }: { value: number; goal: number; color?: string }) {
  const r = goal ? Math.min(1, value / goal) : 0;
  return (
    <div className="pline" style={color ? { ['--cat' as string]: color } : undefined}>
      <div className="pline-fill" style={{ transform: `scaleX(${r})` }} />
    </div>
  );
}

export function ConfirmDialog({
  title,
  body,
  confirmLabel,
  danger,
  onConfirm,
  onCancel,
  secondary,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  secondary?: { label: string; onClick: () => void };
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);
  return (
    <div className="overlay" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="dialog card" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <p>{body}</p>
        <div className="dialog-actions">
          <button className="btn ghost" onClick={onCancel}>Annuler</button>
          {secondary && (
            <button className="btn" onClick={secondary.onClick}>{secondary.label}</button>
          )}
          <button className={`btn ${danger ? 'danger' : 'primary'}`} onClick={onConfirm} autoFocus>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Emblème du jeu : une carte-losange lumineuse. */
export function Emblem({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="emblem" aria-hidden="true">
      <defs>
        <linearGradient id="em-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-soft)" />
        </linearGradient>
      </defs>
      <path d="M32 4 56 32 32 60 8 32z" fill="none" stroke="url(#em-g)" strokeWidth="2" />
      <path d="M32 14 47 32 32 50 17 32z" fill="url(#em-g)" opacity="0.18" />
      <path d="M32 21v22M21 32h22" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3" fill="var(--accent)" />
    </svg>
  );
}

/** Sélecteur de niveau de jeu : Facile / Normal / Difficile, avec le multiplicateur d'XP. */
export function LevelPicker({ value, onChange }: { value: PlayLevel; onChange: (l: PlayLevel) => void }) {
  return (
    <div className="level-picker" role="radiogroup" aria-label="Niveau de difficulté">
      {(Object.keys(PLAY_LEVELS) as PlayLevel[]).map((l) => (
        <button key={l} role="radio" aria-checked={value === l} className={`lp-${l} ${value === l ? 'on' : ''}`} onClick={() => onChange(l)}>
          <b>{PLAY_LEVELS[l].label}</b>
          <span>XP {PLAY_LEVELS[l].multLabel}</span>
        </button>
      ))}
    </div>
  );
}
