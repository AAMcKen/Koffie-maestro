// Service worker: app-bestanden bewaren zodat de app ook offline werkt.
const VERSION = 'km-v27';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/app.css', './fonts/cormorant.woff2', './fonts/cormorant-italic.woff2', './fonts/inter.woff2',
  './icons/icon.svg', './icons/icon-192.png', './icons/apple-touch-icon.png',
  './js/app.js', './js/core.js', './js/store.js', './js/ui.js', './js/drawings.js', './js/avatar.js', './js/colors.js', './js/achievements.js', './js/tips.js', './js/prompts.js', './js/perfeziona.js', './js/melk.js',
  './js/data/machines.js', './js/data/quotes.js', './js/views/home.js', './js/views/devices.js', './js/views/scan.js', './js/views/beans.js', './js/views/perfeziona.js', './js/views/latteart.js', './js/views/barista.js', './js/views/menus.js', './js/views/ideaal.js', './js/map.js', './js/data/map.js', './js/data/types.js', './js/data/schoonmaak.js', './js/views/onderhoud.js', './js/views/nieuw.js', './js/views/marchi.js', './js/data/marchi.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Netwerk eerst (zodat updates direct binnenkomen), cache als je offline bent.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
