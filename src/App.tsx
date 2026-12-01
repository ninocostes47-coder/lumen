import { useCallback, useEffect, useState } from 'react';
import type { ActiveGame, GameMode, GameSummary, PlayLevel, Profile } from './game/types';
import { loadActiveGame, loadProfile, saveActiveGame, saveProfile, clearAll, createProfile, importProgress } from './game/storage';
import { buildExam, buildPractice, buildSession, finishGame, grantXp } from './game/engine';
import { THEMES } from './data/rewards';
import { Home } from './screens/Home';
import { Game } from './screens/Game';
import { Results } from './screens/Results';
import { Progress } from './screens/Progress';
import { Rewards } from './screens/Rewards';
import { Parcours } from './screens/Parcours';
import { Library } from './screens/Library';
import { Challenges } from './screens/Challenges';
import { Settings } from './screens/Settings';

export type Route = 'accueil' | 'partie' | 'resultats' | 'progression' | 'recompenses' | 'parcours' | 'bibliotheque' | 'defis' | 'reglages';
const ROUTES: Route[] = ['accueil', 'partie', 'resultats', 'progression', 'recompenses', 'parcours', 'bibliotheque', 'defis', 'reglages'];

function readRoute(): Route {
  const r = window.location.hash.replace(/^#\/?/, '') as Route;
  return ROUTES.includes(r) ? r : 'accueil';
}

export default function App() {
  const [profile, setProfile] = useState<Profile>(loadProfile);
  const [game, setGame] = useState<ActiveGame | null>(loadActiveGame);
  const [summary, setSummary] = useState<GameSummary | null>(null);
  const [route, setRoute] = useState<Route>(readRoute);

  // Navigation par l'URL (#/progression…) : le bouton « retour » du navigateur fonctionne.
  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = useCallback((r: Route, replace = false) => {
    const url = `#/${r}`;
    if (replace) history.replaceState(null, '', url);
    else history.pushState(null, '', url);
    setRoute(r);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (route === 'partie' && !game) go('accueil', true);
    if (route === 'resultats' && !summary) go('accueil', true);
  }, [route, game, summary, go]);

  // Sauvegarde automatique.
  useEffect(() => saveProfile(profile), [profile]);
  useEffect(() => saveActiveGame(game), [game]);

  // Thème et fond d'écran équipés.
  useEffect(() => {
    const theme = THEMES.find((t) => t.id === profile.equipped.theme) ?? THEMES[0];
    const root = document.documentElement;
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-soft', theme.accentSoft);
    root.dataset.bg = profile.equipped.background;
  }, [profile.equipped.theme, profile.equipped.background]);

  const startGame = (mode: GameMode) => {
    const g = mode === 'seance' ? buildSession(profile) : mode === 'examen' ? buildExam(profile) : buildPractice(profile, mode);
    if (!g) return;
    setGame(g);
    setSummary(null);
    go('partie');
  };

  const endGame = (finished: ActiveGame) => {
    const res = finishGame(profile, finished);
    setProfile(res.profile);
    setSummary(res.summary);
    setGame(null);
    go('resultats', true);
  };

  const abandonGame = () => {
    setGame(null);
    go('accueil', true);
  };

  const equip = (kind: 'title' | 'theme' | 'background', id: string) =>
    setProfile((p) => ({ ...p, equipped: { ...p.equipped, [kind]: id } }));

  const toggleFlag = (id: string) =>
    setProfile((p) => ({ ...p, flagged: p.flagged.includes(id) ? p.flagged.filter((x) => x !== id) : [...p.flagged, id] }));

  const setNote = (authorId: string, text: string) =>
    setProfile((p) => ({ ...p, notes: { ...p.notes, [authorId]: text } }));

  const toggleFavorite = (authorId: string) =>
    setProfile((p) => ({
      ...p,
      favorites: p.favorites.includes(authorId) ? p.favorites.filter((x) => x !== authorId) : [...p.favorites, authorId],
    }));

  const setDailyGoal = (n: number) => setProfile((p) => ({ ...p, settings: { ...p.settings, dailyGoal: n } }));

  const setLevel = (level: PlayLevel) => setProfile((p) => ({ ...p, settings: { ...p.settings, level } }));

  /** Mini-jeux : ajoute l'XP gagnée et renvoie les montées de niveau et récompenses à afficher. */
  const gainXp = (xp: number, mode: string, correct: number, total: number) => {
    const res = grantXp(profile, xp, mode, correct, total);
    setProfile(res.profile);
    return res;
  };

  const doImport = (code: string) => {
    const p = importProgress(code);
    if (!p) return false;
    setProfile(p);
    setGame(null);
    return true;
  };

  const reset = () => {
    clearAll();
    setProfile(createProfile());
    setGame(null);
    setSummary(null);
    go('accueil', true);
  };

  return (
    <div className="app">
      <div className="backdrop" aria-hidden="true" />
      <main className="stage" key={route}>
        {route === 'accueil' && (
          <Home profile={profile} game={game} onSetLevel={setLevel} onStart={startGame} onResume={() => go('partie')} go={go} />
        )}
        {route === 'partie' && game && (
          <Game
            game={game}
            flagged={profile.flagged}
            onToggleFlag={toggleFlag}
            onChange={setGame}
            onFinish={endGame}
            onAbandon={abandonGame}
            onPause={() => go('accueil')}
          />
        )}
        {route === 'resultats' && summary && (
          <Results summary={summary} onReplay={() => startGame(summary.record.mode)} onHome={() => go('accueil')} go={go} />
        )}
        {route === 'progression' && (
          <Progress profile={profile} onBack={() => go('accueil')} onToggleFlag={toggleFlag} />
        )}
        {route === 'defis' && (
          <Challenges profile={profile} onBack={() => go('accueil')} onPlay={startGame} onGainXp={gainXp} hasActiveGame={!!game} />
        )}
        {route === 'reglages' && (
          <Settings profile={profile} onBack={() => go('accueil')} onSetGoal={setDailyGoal} onSetLevel={setLevel} onImport={doImport} onReset={reset} />
        )}
        {route === 'recompenses' && <Rewards profile={profile} onBack={() => go('accueil')} onEquip={equip} />}
        {route === 'parcours' && (
          <Parcours profile={profile} onBack={() => go('accueil')} onPlay={startGame} hasActiveGame={!!game} />
        )}
        {route === 'bibliotheque' && (
          <Library
            profile={profile}
            onBack={() => go('accueil')}
            onPlay={startGame}
            hasActiveGame={!!game}
            onToggleFavorite={toggleFavorite}
            onSetNote={setNote}
          />
        )}
      </main>
    </div>
  );
}
