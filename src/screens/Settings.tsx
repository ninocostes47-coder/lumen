import { useRef, useState } from 'react';
import type { PlayLevel, Profile } from '../game/types';
import { DAILY_GOALS, PLAY_LEVELS } from '../game/engine';
import { exportProgress } from '../game/storage';
import { ConfirmDialog, LevelPicker, ScreenHeader } from '../components/ui';
import { Icon, ICONS } from '../components/Icon';

interface Props {
  profile: Profile;
  onBack: () => void;
  onSetGoal: (n: number) => void;
  onSetLevel: (l: PlayLevel) => void;
  onImport: (code: string) => boolean;
  onReset: () => void;
}

const GOAL_HINT: Record<number, string> = { 5: 'Quelques minutes', 12: 'Environ 10 minutes', 20: 'Séance intensive' };

export function Settings({ profile: p, onBack, onSetGoal, onSetLevel, onImport, onReset }: Props) {
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pasted, setPasted] = useState('');
  const [confirmImport, setConfirmImport] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const flash = (ok: boolean, text: string) => {
    setMessage({ ok, text });
    window.setTimeout(() => setMessage(null), 4000);
  };

  const download = () => {
    const blob = new Blob([exportProgress(p)], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumen-progression-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    flash(true, 'Fichier de progression enregistré.');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exportProgress(p));
      flash(true, 'Code copié. Colle-le sur ton autre appareil, dans Réglages → Importer.');
    } catch {
      flash(false, 'Copie impossible ici : utilise plutôt « Enregistrer un fichier ».');
    }
  };

  const readFile = (f: File) => {
    const reader = new FileReader();
    reader.onload = () => setConfirmImport(String(reader.result ?? ''));
    reader.readAsText(f);
  };

  return (
    <div className="page">
      <ScreenHeader title="Réglages" onBack={onBack} />

      <section className="card enter">
        <h2 className="section-title">Objectif quotidien</h2>
        <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>Nombre de questions de la séance du jour.</p>
        <div className="goal-row">
          {DAILY_GOALS.map((n) => (
            <button key={n} className={`goal ${p.settings.dailyGoal === n ? 'on' : ''}`} onClick={() => onSetGoal(n)}>
              <b>{n}</b>
              <span>{GOAL_HINT[n]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card enter" style={{ animationDelay: '30ms' }}>
        <h2 className="section-title">Difficulté</h2>
        <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>
          Oriente le choix des nouvelles questions dans les séances et les entraînements. Les révisions prévues reviennent quel que soit le niveau. L’examen blanc et les mini-jeux ne sont pas concernés.
        </p>
        <LevelPicker value={p.settings.level ?? 'normal'} onChange={onSetLevel} />
        <p className="muted small" style={{ marginTop: 10 }}>{PLAY_LEVELS[p.settings.level ?? 'normal'].hint}.</p>
      </section>

      <section className="card enter" style={{ animationDelay: '60ms' }}>
        <h2 className="section-title">Transférer ma progression</h2>
        <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>
          Ta progression est enregistrée sur chaque appareil séparément. Pour passer du Mac à l’iPhone (ou l’inverse), exporte-la ici puis importe-la sur l’autre appareil. L’import remplace la progression de l’appareil qui la reçoit.
        </p>
        <div className="settings-actions">
          <button className="btn" onClick={copy}><Icon d={ICONS.link} size={16} /> Copier mon code</button>
          <button className="btn" onClick={download}><Icon d={ICONS.arrow} size={16} /> Enregistrer un fichier</button>
        </div>

        <div className="import-box">
          <span className="eyebrow">Importer</span>
          <textarea
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            placeholder="Colle ici le code copié sur ton autre appareil…"
            rows={3}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
          />
          <div className="settings-actions">
            <button className="btn primary" disabled={!pasted.trim()} onClick={() => setConfirmImport(pasted)}>Importer ce code</button>
            <button className="btn ghost" onClick={() => fileRef.current?.click()}>Choisir un fichier</button>
            <input ref={fileRef} type="file" accept=".txt,.json,text/plain" hidden onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])} />
          </div>
        </div>
        {message && <p className={`settings-msg ${message.ok ? 'ok' : 'ko'}`}>{message.text}</p>}
      </section>

      <div className="danger-zone">
        <button className="btn ghost danger-text" onClick={() => setConfirmReset(true)}>Réinitialiser la progression</button>
      </div>

      {confirmImport !== null && (
        <ConfirmDialog
          title="Remplacer la progression ?"
          body="La progression de cet appareil sera remplacée par celle du code importé. Cette action est irréversible."
          confirmLabel="Importer"
          onCancel={() => setConfirmImport(null)}
          onConfirm={() => {
            const ok = onImport(confirmImport);
            setConfirmImport(null);
            if (ok) setPasted('');
            flash(ok, ok ? 'Progression importée.' : 'Code invalide : vérifie qu’il a été copié en entier.');
          }}
        />
      )}
      {confirmReset && (
        <ConfirmDialog
          title="Tout effacer ?"
          body="Ton niveau, ton XP, tes révisions, tes cartes, tes notes et tes récompenses seront définitivement supprimés de cet appareil. Cette action est irréversible."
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
