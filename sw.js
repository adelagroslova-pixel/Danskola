// Vždy zkusí načíst nejnovější verzi z internetu; bez signálu použije poslední uloženou.
const CACHE = 'uceni-v6';
const FILES = ['./', './index.html', './chemie-skupiny.html', './chemie-s-prvky.html', './biologie-mnohobunecni.html', './dejepis-novovek.html', './sync.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './obr-bio-cyklus-motolice.jpg', './obr-bio-cyklus-tasemnice.jpg', './obr-bio-houba-schema.jpg', './obr-bio-houba-stena.jpg', './obr-bio-houba-typy.jpg', './obr-bio-houby-druhy.jpg', './obr-bio-meduza-schema.jpg', './obr-bio-motolice-jaterni.jpg', './obr-bio-plostenka.jpg', './obr-bio-polyp-schema.jpg', './obr-bio-polyp-stena.jpg', './obr-bio-protonefridie.jpg', './obr-bio-rodozmena.jpg', './obr-bio-trubys.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, {cache: 'no-store'}).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
