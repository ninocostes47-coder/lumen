#!/bin/zsh
# Double-clique sur ce fichier pour lancer le jeu Lumen.
cd "$(dirname "$0")"
export PATH="$HOME/.local/node/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js est introuvable. Installe-le depuis https://nodejs.org puis relance ce fichier."
  read -k1 "?Appuie sur une touche pour fermer…"
  exit 1
fi
[ -d node_modules ] || npm install
echo ""
echo "  Lumen démarre… Le jeu va s'ouvrir dans ton navigateur."
echo "  Sur iPhone (même Wi-Fi) : ouvre l'adresse « Network » affichée ci-dessous dans Safari."
echo "  Pour arrêter le jeu : ferme cette fenêtre (ou Ctrl + C)."
echo ""
(sleep 2 && open "http://localhost:5173") &
npm run dev -- --port 5173
