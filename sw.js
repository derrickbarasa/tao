// Tao works offline. The page and its icons are cached on install, then every request is answered from the
// cache while a fresh copy is fetched for next time, so a new version shows up on the visit after it's published.
// Change VERSION when the list of files changes.
const VERSION = 'tao-1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  // ?jam, ?selftest and shared #links all open the same page
  const nav = req.mode === 'navigate', key = nav ? 'index.html' : req;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(key);
    const fresh = fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') c.put(key, r.clone());
      return r;
    });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  }));
});
