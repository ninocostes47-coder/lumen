// Service worker minimal : permet de jouer hors ligne une fois le jeu ouvert une première fois.
const CACHE = 'lumen-v2';

self.addEventListener('install', (event) => {
  // Met en cache la page, puis les fichiers JS/CSS qu'elle référence (noms générés au build).
  event.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(['./', './index.html', './manifest.webmanifest', './icons/icon.svg', './icons/apple-touch-icon.png']);
      const html = await (await c.match('./index.html')).text();
      const assets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((m) => m[1]);
      await c.addAll(assets);
    }),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pages : réseau d'abord (pour recevoir les mises à jour), cache en secours.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          caches.open(CACHE).then((c) => c.put('./index.html', res.clone()));
          return res;
        })
        .catch(() => caches.match('./index.html')),
    );
    return;
  }

  // Fichiers (JS, CSS, polices, icônes) : cache d'abord.
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        }),
    ),
  );
});
