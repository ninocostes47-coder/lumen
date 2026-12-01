import { useState } from 'react';
import type { Profile } from '../game/types';
import { BACKGROUNDS, BADGES, THEMES, TITLES } from '../data/rewards';
import { PARCOURS_MAP } from '../data/taxonomy';
import { ProgressLine, ScreenHeader } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

type Tab = 'badges' | 'titres' | 'themes' | 'fonds';

interface Props {
  profile: Profile;
  onBack: () => void;
  onEquip: (kind: 'title' | 'theme' | 'background', id: string) => void;
}

export function Rewards({ profile: p, onBack, onEquip }: Props) {
  const [tab, setTab] = useState<Tab>('badges');
  const tabs: { id: Tab; label: string; count: string }[] = [
    { id: 'badges', label: 'Badges', count: `${p.unlocked.badges.length}/${BADGES.length}` },
    { id: 'titres', label: 'Titres', count: `${p.unlocked.titles.length}/${TITLES.length}` },
    { id: 'themes', label: 'Thèmes', count: `${p.unlocked.themes.length}/${THEMES.length}` },
    { id: 'fonds', label: 'Fonds', count: `${p.unlocked.backgrounds.length}/${BACKGROUNDS.length}` },
  ];

  return (
    <div className="page">
      <ScreenHeader title="Récompenses" onBack={onBack} />

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
            {t.label}
            <small>{t.count}</small>
          </button>
        ))}
      </div>

      {tab === 'badges' && (
        <div className="badge-grid enter" key="b">
          {BADGES.map((b) => {
            const owned = p.unlocked.badges.includes(b.id);
            const [cur, goal] = b.progress(p);
            const color = b.parcours ? PARCOURS_MAP[b.parcours].color : undefined;
            return (
              <div key={b.id} className={`card badge ${owned ? 'owned' : 'locked'}`} style={color ? { ['--cat' as string]: color } : undefined}>
                <div className="badge-gem">
                  <Icon d={owned ? b.glyph : ICONS.lock} size={22} />
                </div>
                <b>{b.name}</b>
                <span className="muted small">{owned ? b.description : b.hint}</span>
                {!owned && goal > 1 && (
                  <>
                    <ProgressLine value={cur} goal={goal} color={color} />
                    <span className="muted tiny">{cur}/{goal}</span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'titres' && (
        <div className="list enter" key="t">
          <p className="muted small hint-line">Le titre choisi s’affiche sur ton profil, à l’accueil.</p>
          {TITLES.map((t) => {
            const owned = p.unlocked.titles.includes(t.id);
            const on = p.equipped.title === t.id;
            return (
              <button
                key={t.id}
                className={`card row-item ${owned ? '' : 'locked'} ${on ? 'equipped' : ''}`}
                disabled={!owned}
                onClick={() => onEquip('title', t.id)}
              >
                <span className="row-title">{owned ? t.name : '• • •'}</span>
                <span className="muted small">{owned ? (on ? 'Affiché' : 'Choisir') : t.hint}</span>
                {on ? <Icon d={ICONS.check} size={18} stroke={2} /> : !owned && <Icon d={ICONS.lock} size={16} />}
              </button>
            );
          })}
        </div>
      )}

      {tab === 'themes' && (
        <div className="swatch-grid enter" key="th">
          {THEMES.map((t) => {
            const owned = p.unlocked.themes.includes(t.id);
            const on = p.equipped.theme === t.id;
            return (
              <button
                key={t.id}
                className={`card swatch ${owned ? '' : 'locked'} ${on ? 'equipped' : ''}`}
                disabled={!owned}
                onClick={() => onEquip('theme', t.id)}
                style={{ ['--sw' as string]: t.accent, ['--sw2' as string]: t.accentSoft }}
              >
                <span className="swatch-chip">{!owned && <Icon d={ICONS.lock} size={16} />}</span>
                <b>{t.name}</b>
                <span className="muted small">{owned ? (on ? 'Actif' : 'Appliquer') : t.hint}</span>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'fonds' && (
        <div className="swatch-grid enter" key="f">
          {BACKGROUNDS.map((b) => {
            const owned = p.unlocked.backgrounds.includes(b.id);
            const on = p.equipped.background === b.id;
            return (
              <button
                key={b.id}
                className={`card bg-tile ${owned ? '' : 'locked'} ${on ? 'equipped' : ''}`}
                disabled={!owned}
                onClick={() => onEquip('background', b.id)}
              >
                <span className={`bg-preview bg-${b.id}`}>{!owned && <Icon d={ICONS.lock} size={16} />}</span>
                <b>{b.name}</b>
                <span className="muted small">{owned ? b.description : b.hint}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
