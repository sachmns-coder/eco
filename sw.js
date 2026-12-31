/* Garde le site sur l'appareil pour l'ouvrir sans réseau.
   La page est toujours redemandée au réseau d'abord : une nouvelle version arrive donc toute seule. */
const CACHE = 'mon-budget-v1';
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';
const LOCAUX = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-apple.png'];
const LOIN = [SDK + 'app.js', SDK + 'auth.js', SDK + 'firestore.js'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(LOCAUX);
  await Promise.allSettled(LOIN.map(u => c.add(new Request(u, { mode: 'cors' }))));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('mon-budget-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

async function page() {
  const c = await caches.open(CACHE), garde = await c.match('./');
  const reseau = fetch('./', { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put('./', r.clone()); return r; });
  if (!garde) return reseau;
  // Réseau lent ou coupé : on ouvre la copie au bout de 3 secondes.
  const attente = new Promise(r => setTimeout(r, 3000, garde));
  return Promise.race([reseau.then(r => r.ok ? r : garde, () => garde), attente]);
}
async function dabordCache(req) {
  const c = await caches.open(CACHE), g = await c.match(req.url);
  if (g) return g;
  const r = await fetch(req);
  if (r.ok) await c.put(req.url, r.clone());
  return r;
}
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url), base = new URL('./', self.location);
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') { if (u.origin === base.origin && [base.pathname, base.pathname + 'index.html'].includes(u.pathname)) e.respondWith(page()); return; }
  // Le reste (connexion Google, base Firestore) passe sans être touché.
  if (req.url.startsWith(SDK) || u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com' ||
      (u.origin === base.origin && LOCAUX.slice(1).some(f => u.pathname === base.pathname + f))) e.respondWith(dabordCache(req));
});
