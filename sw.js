/* فرص service worker: keeps the app shell and visited pages so the site opens
   with no connection. Bump CACHE when the shell changes.

   Caching strategy:
   - pages (navigate): network first, cached copy as fallback
   - data that changes on every publish (data.js, all.html, opportunities.txt):
     network first, cached copy only as fallback, so a visitor never sees a
     card marked closed or a stale count while online
   - shell assets (styles, app.js, icons) and images: cache first, refresh in
     the background, which is what makes the site open fast and work offline */
var CACHE = 'forsa-v2026-12-22c16';
var SHELL = ['/', '/index.html', '/styles.css', '/app.js', '/data.js',
             '/all.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];
var LIVE = ['/data.js', '/all.html', '/opportunities.txt'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
                           .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;          /* analytics etc: leave alone */

  /* pages: network first, fall back to the cached copy, then to the shell */
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return r;
    }).catch(function () {
      return caches.match(req).then(function (r) {
        return r || caches.match('/index.html') || caches.match('/');
      });
    }));
    return;
  }

  /* images: cache first, then network */
  if (/\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname)) {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (r) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return r;
      });
    }));
    return;
  }

  /* live data: network first, cache only as the offline fallback */
  if (LIVE.indexOf(url.pathname) > -1) {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return r;
    }).catch(function () {
      return caches.match(req);
    }));
    return;
  }

  /* css, app js, other assets: serve cached immediately, refresh in the background */
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return r;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
