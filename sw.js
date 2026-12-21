/* Offline support: keeps the app and its pictures on the device. */
const CACHE = 'sudoku-maman-v44';
const ASSETS = [
  "./",
  "index.html",
  "sudoku/index.html", "fonts/nastaliq-600.woff2", "fonts/lalezar-400.woff2", "fonts/amiri-700.woff2", "fonts/amiri-400.woff2", "img/ysatis-mark.png",
  "letters/index.html",
  "colors/index.html",
  "ten/index.html",
  "2048/index.html",
  "pasur/index.html",
  "akari/index.html",
  "words/index.html",
  "grid/index.html",
  "ladder/index.html",
  "fuse/index.html",
  "drum/index.html",
  "mahjong/index.html", "mahjong/tiles-en.js", "mahjong/tiles-fa.js",
  "marble/index.html",
  "notera/index.html",
  "bricks/index.html",
  "towers/index.html",
  "prism/index.html",
  "clockwork/index.html",
  "triads/index.html",
  "hafez.json",
  "khayyam.json",
  "manifest.webmanifest",
  "img/apple-touch-icon.png",
  "img/face-cheer.webp",
  "img/face-excited.webp",
  "img/face-happy.webp",
  "img/face-kind.webp",
  "img/face-point.webp",
  "img/face-read.webp",
  "img/face-sleep.webp",
  "img/face-surprise.webp",
  "img/face-think.webp",
  "img/face-wave.webp",
  "img/face-wink.webp",
  "img/favicon.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/owl-cheer.webp",
  "img/owl-excited.webp",
  "img/owl-face.webp",
  "img/owl-happy.webp",
  "img/owl-kind.webp",
  "img/owl-point.webp",
  "img/owl-read.webp",
  "img/owl-sleep.webp",
  "img/owl-surprise.webp",
  "img/owl-think.webp",
  "img/owl-wave.webp",
  "img/owl-wink.webp"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.indexOf('/persia/') !== -1) return; /* the history game manages itself */
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/index.html');
  if (isPage) {
    /* page: newest version when online, saved copy when offline */
    /* each page keeps its own saved copy: the Sudoku, Letters and Colors pages */
    const key = url.pathname.indexOf('/letters/') !== -1 ? 'letters/index.html' : url.pathname.indexOf('/colors/') !== -1 ? 'colors/index.html' : url.pathname.indexOf('/ten/') !== -1 ? 'ten/index.html' : url.pathname.indexOf('/2048/') !== -1 ? '2048/index.html' : url.pathname.indexOf('/pasur/') !== -1 ? 'pasur/index.html' : url.pathname.indexOf('/akari/') !== -1 ? 'akari/index.html' : url.pathname.indexOf('/words/') !== -1 ? 'words/index.html' : url.pathname.indexOf('/grid/') !== -1 ? 'grid/index.html' : url.pathname.indexOf('/ladder/') !== -1 ? 'ladder/index.html' : url.pathname.indexOf('/fuse/') !== -1 ? 'fuse/index.html' : url.pathname.indexOf('/drum/') !== -1 ? 'drum/index.html' : url.pathname.indexOf('/mahjong/') !== -1 ? 'mahjong/index.html' : url.pathname.indexOf('/marble/') !== -1 ? 'marble/index.html' : url.pathname.indexOf('/notera/') !== -1 ? 'notera/index.html' : url.pathname.indexOf('/bricks/') !== -1 ? 'bricks/index.html' : url.pathname.indexOf('/towers/') !== -1 ? 'towers/index.html' : url.pathname.indexOf('/prism/') !== -1 ? 'prism/index.html' : url.pathname.indexOf('/clockwork/') !== -1 ? 'clockwork/index.html' : url.pathname.indexOf('/triads/') !== -1 ? 'triads/index.html' : 'index.html';
    e.respondWith(fetch(req).then(function (res) {
      const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); return res;
    }).catch(function () { return caches.match(key); }));
    return;
  }
  /* pictures, fonts and the rest: saved copy first */
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res.ok && (url.origin === location.origin || url.hostname.indexOf('fonts.') === 0)) { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});
