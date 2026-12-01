import { useCallback, useEffect, useState } from 'react';
import type { ActiveGame, GameMode, GameSummary, Profile } from './game/types';
import { loadActiveGame, loadProfile, saveActiveGame, saveProfile, clearAll, createProfile } from './game/storage';
import { buildPractice, buildSession, finishGame } from './game/engine';
import { THEMES } from './data/rewards';
import { Home } from './screens/Home';
import { Game } from './screens/Game';
import { Results } from './screens/Results';
import { Progress } from './screens/Progress';
import { Rewards } from './screens/Rewards';
import { Parcours } from './screens/Parcours';
import { Library } from './screens/Library';

export type Route = 'accueil' | 'partie' | 'resultats' | 'progression' | 'recompenses' | 'parcours' | 'bibliotheque';
const ROUTES: Route[] = ['accueil', 'partie', 'resultats', 'progression', 'recompenses', 'parcours', 'bibliotheque'];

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
    const g = mode === 'seance' ? buildSession(profile) : buildPractice(profile, mode);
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
          <Home profile={profile} game={game} onStart={startGame} onResume={() => go('partie')} go={go} />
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
          <Progress profile={profile} onBack={() => go('accueil')} onReset={reset} onToggleFlag={toggleFlag} />
        )}
        {route === 'recompenses' && <Rewards profile={profile} onBack={() => go('accueil')} onEquip={equip} />}
        {route === 'parcours' && (
          <Parcours profile={profile} onBack={() => go('accueil')} onPlay={startGame} hasActiveGame={!!game} />
        )}
        {route === 'bibliotheque' && (
          <Library profile={profile} onBack={() => go('accueil')} onPlay={startGame} hasActiveGame={!!game} />
        )}
      </main>
    </div>
  );
}
