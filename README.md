# Lumen — Le jeu de la pensée

Jeu de révision en philosophie, en solo, pour acquérir une culture philosophique générale de concours :
histoire de la philosophie, les 17 notions du programme, esthétique.
492 questions en trois formats (réponse écrite, choix multiple, carte de révision), dont 82 « Qui a dit ? »,
répétition espacée, séance du jour, carnet d'erreurs, points faibles, 94 cartes de philosophes,
fiches des 17 notions, carnet de citations, mini-jeux (frise, associations, examen blanc),
XP, 50 niveaux, badges, titres, thèmes et fonds d'écran.
Toute la progression est sauvegardée automatiquement sur l'appareil (aucun compte, aucun serveur).

## Jouer en ligne (et hors ligne sur iPhone)

Le jeu est publié sur **https://ninocostes47-coder.github.io/lumen/**.
Sur iPhone : ouvre cette adresse dans Safari, puis Partager → « Sur l'écran d'accueil ».
Après une première ouverture, le jeu fonctionne entièrement hors ligne.
Le site est servi depuis la branche `gh-pages`, qui contient la version compilée (`npm run build`).

## Lancer le jeu sur le Mac

**Le plus simple :** double-clique sur `Lancer Lumen.command`.
(La première fois, macOS peut demander une confirmation : clic droit sur le fichier → Ouvrir.)

**Ou depuis le Terminal :**

```bash
cd "chemin/vers/le/dossier/du/jeu"
export PATH="$HOME/.local/node/bin:$PATH"
npm run dev
```

Puis ouvre http://localhost:5173 dans ton navigateur.

## Jouer sur l'iPhone

1. Lance le jeu sur le Mac (voir ci-dessus).
2. L'iPhone doit être sur le **même Wi-Fi** que le Mac.
3. Dans Safari sur l'iPhone, ouvre l'adresse « Network » affichée dans le Terminal
   (du type `http://192.168.x.x:5173`).
4. Bouton Partager → **Sur l'écran d'accueil** : Lumen s'ouvre alors en plein écran, comme une app.

La progression de l'iPhone et celle du Mac sont indépendantes (chacune est stockée sur son appareil).

Le mode hors ligne complet (jouer sans que le Mac soit allumé) nécessite que le jeu soit
hébergé en ligne en HTTPS — le projet est déjà prêt pour ça (voir « Mettre en ligne »).

## Mettre en ligne (plus tard)

```bash
npm run build
```

Le dossier `dist/` contient le jeu complet. Il suffit de le déposer sur un hébergeur statique
gratuit (Netlify Drop, GitHub Pages, Vercel…). Ouvert depuis Safari et ajouté à l'écran d'accueil,
il fonctionnera ensuite hors ligne.

## Où modifier quoi

| Ce que tu veux changer | Fichier |
| --- | --- |
| Questions d'histoire de la philosophie | `src/data/questions-histoire.ts` |
| Questions sur les notions | `src/data/questions-notions.ts` |
| Questions d'esthétique et de cinéma | `src/data/questions-esthetique.ts` |
| Questions complémentaires (culture générale) | `src/data/questions-complements.ts`, `src/data/questions-lot3.ts` |
| Fiches des 17 notions | `src/data/notion-fiches.ts` |
| Philosophes ajoutés, dates de naissance, variantes de noms | `src/data/authors-extra.ts` |
| Fiches des philosophes (œuvres, concepts, citations) | `src/data/authors.ts` |
| Parcours, périodes, notions | `src/data/taxonomy.ts` |
| Badges, titres, thèmes, fonds d'écran | `src/data/rewards.ts` |
| Délais de révision (répétition espacée) | `src/game/srs.ts` |
| Séances, XP, bonus | `src/game/engine.ts` |

## Transférer sa progression

Réglages → « Copier mon code » ou « Enregistrer un fichier » sur un appareil, puis « Importer » sur l'autre.

## Signaler une erreur

Au dos de chaque carte, le bouton « Signaler une erreur » ajoute la question à une liste visible
dans l'écran Progression. Il suffit de transmettre cette liste à Claude pour la faire corriger.

## Règles du jeu

- **Niveau de difficulté** (accueil ou Réglages) : Facile (XP ×0,5), Normal (×1) ou Difficile (×1,5). Il oriente le choix des nouvelles questions ; les révisions prévues reviennent quel que soit le niveau.
- **Séance du jour** : jusqu'à 12 questions, d'abord les révisions prévues, puis des nouvelles. +30 XP la première fois chaque jour.
- **Répétition espacée** : une question réussie revient de plus en plus tard (1, 3, 7, 16 puis 35 jours) ;
  ratée, elle revient le lendemain. Elle est « maîtrisée » quand elle ne revient plus avant 16 jours.
- **Cartes de révision** : on retourne la carte puis on s'auto-évalue (À revoir · À moitié · Je savais).
- XP par bonne réponse : Facile 10 · Moyen 20 · Difficile 35 · Expert 50 (moitié pour « À moitié »).
- Bonus de série dès 3 bonnes réponses d'affilée ; +50 XP pour un sans-faute (10 questions ou plus).
- **Cartes de philosophes** : bronze (œuvres et concepts), argent (citations), or (tout maîtrisé).
- Une mauvaise réponse ne fait jamais perdre d'XP.
