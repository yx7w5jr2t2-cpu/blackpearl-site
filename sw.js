// Black Pearl : site installable + consultable hors connexion (pages déjà vues)
var V = 'bp-20261229uu';
var BASE = ['index.html', 'catalogue.html', 'villetaneuse.html', 'pierrefitte.html', 'arrivage.html', 'infos.html',
  'assets/site.css?v=20261229uu', 'assets/site.js?v=20261229uu', 'assets/fonts/titre.woff2?v=20261229uu', 'assets/fonts/texte.woff2?v=20261229uu', 'assets/img/nom.webp?v=20261229uu'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || /\.mp4$/.test(u.pathname) || u.pathname.indexOf('/.netlify/') === 0 || /stats\.html$/.test(u.pathname)) return; // vidéos et compteur : jamais en cache
  if (r.mode === 'navigate') {
    // pages : réseau d'abord, cache si pas de connexion
    e.respondWith(fetch(r).then(function (res) {
      var copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); return res;
    }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('index.html'); }); }));
    return;
  }
  // images, styles, scripts : cache d'abord
  e.respondWith(caches.match(r).then(function (m) {
    return m || fetch(r).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); }
      return res;
    });
  }));
});
