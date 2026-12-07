/* Service worker: precarga la app y la sirve desde caché (offline total).
   Solo maneja peticiones del mismo origen; nunca contacta a terceros. */
const CACHE = 'misfinanzas-v1.3.0';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Cache-first: la app abre sin red. Las actualizaciones llegan al cambiar CACHE.
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')));
});
