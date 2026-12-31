// Garde le jeu dans le téléphone : il s'ouvre aussitôt, même avec un mauvais réseau. La page vient toujours du réseau d'abord, donc une mise à jour arrive dès l'ouverture suivante.
const STORE = 'duel-1', HOME = new URL('./', self.location).href;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('duel-') && k !== STORE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Nouvelle page : on la garde seulement quand tous ses fichiers numérotés sont là (sinon l'ancienne reste, entière hors ligne), et on jette ceux que ni elle ni la précédente n'utilisent.
const keep = async res => {
  const c = await caches.open(STORE), old = await c.match(HOME), page = await res.clone().text(), html = page + (old ? await old.text() : '');
  await Promise.all([...page.matchAll(/\b(?:src|content)="([^"]*\?v=[^"]*)"/g)].map(async m => { const u = new URL(m[1], HOME).href; if (!await c.match(u)) await c.add(u); }));
  await c.put(HOME, res);
  for (const r of await c.keys()) { const u = new URL(r.url); if (u.search.startsWith('?v=') && !html.includes(u.search)) await c.delete(r); }
};
const page = async net => {
  const old = await caches.match(HOME, { cacheName: STORE }); if (!old) return net.then(l => l[0]);
  return Promise.race([net.then(l => l[0]).catch(() => old), new Promise(ok => setTimeout(ok, 2500, old))]);
};
const file = async req => { const c = await caches.open(STORE), hit = await c.match(req); if (hit) return hit; const r = await fetch(req); if (r.ok) c.put(req, r.clone()).catch(() => {}); return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(HOME)) return;
  if (e.request.mode === 'navigate') { if (/\/(index\.html)?$/.test(u.pathname)) {
    const net = fetch(HOME, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return [r, r.clone()]; });
    e.waitUntil(net.then(l => keep(l[1])).catch(() => {})); e.respondWith(page(net));
  } }
  else if (u.search.startsWith('?v=') || u.pathname.includes('/polices/')) e.respondWith(file(e.request));
});
