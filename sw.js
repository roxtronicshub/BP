// CareTech service worker: app shell offline fallback. GitHub API / clients.json hamesha network se (kabhi cache nahi).
const CACHE = 'caretech-shell-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/clients.json')) return;
  // network-first: hamesha nayi version, net na ho to purani cached
  e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r, c)); return res; }).catch(() => caches.match(r)));
});
