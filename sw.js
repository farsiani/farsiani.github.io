/* Offline support: keeps the app and its pictures on the device. */
const CACHE = 'sudoku-maman-v57';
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
  "slide/index.html",
  "stamp/index.html",
  "quill/index.html",
  "shear/index.html",
  "cipher/index.html", "falling/index.html", "img/fox/scribe.webp", "img/ck/cake0.webp", "img/ck/cake1.webp", "img/ck/cakef0.webp", "img/ck/cakef1.webp", "img/ck/frame.webp", "img/ck/mcm.svg", "img/ck/tile.webp", "img/ft/e1.webp", "img/ft/e10.webp", "img/ft/e11.webp", "img/ft/e12.webp", "img/ft/e2.webp", "img/ft/e3.webp", "img/ft/e4.webp", "img/ft/e5.webp", "img/ft/e6.webp", "img/ft/e7.webp", "img/ft/e8.webp", "img/ft/e9.webp", "img/ft/f1.webp", "img/ft/f10.webp", "img/ft/f11.webp", "img/ft/f12.webp", "img/ft/f2.webp", "img/ft/f3.webp", "img/ft/f4.webp", "img/ft/f5.webp", "img/ft/f6.webp", "img/ft/f7.webp", "img/ft/f8.webp", "img/ft/f9.webp", "img/ft/press.webp", "img/ft/pressf.webp", "img/fox/v/gardener.webp", "img/fox/v/judge.webp", "img/fox/v/magician.webp", "img/fox/v/painter.webp", "img/fox/v/postman.webp", "img/fox/v/printer.webp", "img/fox/r_tailor.webp", "img/fox/v/scribe.webp", "img/fox/v/stargazer.webp", "img/fox/v/waiter.webp", "img/fox/v/weaver.webp", "img/fox/v/wizard.webp", "img/fox/v/writer.webp",
  "jadval/index.html", "beyt/index.html", "beyt/naskh.woff2", "bz/bz.css", "bz/bz.js", "img/fox/daf.webp", "bz/fonts/bz3-display-i.woff2", "bz/fonts/bz3-display.woff2", "bz/fonts/bz3-fa-display.woff2", "bz/fonts/bz3-fa-title.woff2", "bz/fonts/bz3-text-i.woff2", "bz/fonts/bz3-text.woff2", "bz/fonts/bz3-title.woff2", "bz/fonts/bzs-la-bold.woff2", "bz/fonts/bzs-la-medium.woff2", "bz/fonts/bzs-la-regular.woff2", "bz/fonts/bzs-la-semibold.woff2", "bz/fonts/bzs2-fa-bold.woff2", "bz/fonts/bzs2-fa-medium.woff2", "bz/fonts/bzs2-fa-regular.woff2", "bz/fonts/bzs2-fa-semibold.woff2", "jadval/art/e1.webp", "jadval/art/e10.webp", "jadval/art/e11.webp", "jadval/art/e12.webp", "jadval/art/e2.webp", "jadval/art/e3.webp", "jadval/art/e4.webp", "jadval/art/e5.webp", "jadval/art/e6.webp", "jadval/art/e7.webp", "jadval/art/e8.webp", "jadval/art/e9.webp", "jadval/art/f1.webp", "jadval/art/f10.webp", "jadval/art/f11.webp", "jadval/art/f12.webp", "jadval/art/f2.webp", "jadval/art/f3.webp", "jadval/art/f4.webp", "jadval/art/f5.webp", "jadval/art/f6.webp", "jadval/art/f7.webp", "jadval/art/f8.webp", "jadval/art/f9.webp", "beyt/art/p1.webp", "beyt/art/p10.webp", "beyt/art/p11.webp", "beyt/art/p12.webp", "beyt/art/p2.webp", "beyt/art/p3.webp", "beyt/art/p4.webp", "beyt/art/p5.webp", "beyt/art/p6.webp", "beyt/art/p7.webp", "beyt/art/p8.webp", "beyt/art/p9.webp",
  "hafez.json",
  "khayyam.json",
  "manifest.webmanifest",
  "img/apple-touch-icon.png",
  "img/favicon.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "fox.js",
  "img/fox/astronaut.webp",
  "img/fox/beach.webp",
  "img/fox/card_shark.webp",
  "img/fox/cat_burglar.webp",
  "img/fox/cheese_nap.webp",
  "img/fox/chef.webp",
  "img/fox/confetti.webp",
  "img/fox/correct.webp",
  "img/fox/cowboy.webp",
  "img/fox/detective.webp",
  "img/fox/fake_king.webp",
  "img/fox/gym.webp",
  "img/fox/innocent_shrug.webp",
  "img/fox/mad_scholar.webp",
  "img/fox/magician.webp",
  "img/fox/new_record.webp",
  "img/fox/no_connection.webp",
  "img/fox/nowruz_fire_leap.webp",
  "img/fox/nowruz_goldfish.webp",
  "img/fox/nowruz_haft_sin.webp",
  "img/fox/nowruz_sabzeh.webp",
  "img/fox/oops.webp",
  "img/fox/pajamas.webp",
  "img/fox/paused.webp",
  "img/fox/pirate.webp",
  "img/fox/rock_star.webp",
  "img/fox/santa.webp",
  "img/fox/scheming_idea.webp",
  "img/fox/sneaking.webp",
  "img/fox/stolen_pie.webp",
  "img/fox/superhero.webp",
  "img/fox/time_running_out.webp",
  "img/fox/used_car_salesman.webp",
  "img/fox/waiter.webp",
  "img/fox/welcome.webp",
  "img/fox/winner.webp",
  "img/fox/wizard.webp",
  "img/fox/f/cackling-b.webp",
  "img/fox/f/cackling-n.webp",
  "img/fox/f/cackling-s.webp",
  "img/fox/f/calculating-b.webp",
  "img/fox/f/calculating-n.webp",
  "img/fox/f/calculating-s.webp",
  "img/fox/f/cheering-b.webp",
  "img/fox/f/cheering-n.webp",
  "img/fox/f/cheering-s.webp",
  "img/fox/f/confused-b.webp",
  "img/fox/f/confused-n.webp",
  "img/fox/f/confused-s.webp",
  "img/fox/f/curious-b.webp",
  "img/fox/f/curious-n.webp",
  "img/fox/f/curious-s.webp",
  "img/fox/f/eureka-b.webp",
  "img/fox/f/eureka-n.webp",
  "img/fox/f/eureka-s.webp",
  "img/fox/f/evil_laugh-b.webp",
  "img/fox/f/evil_laugh-n.webp",
  "img/fox/f/evil_laugh-s.webp",
  "img/fox/f/explaining-b.webp",
  "img/fox/f/explaining-n.webp",
  "img/fox/f/explaining-s.webp",
  "img/fox/f/eyes_popping-b.webp",
  "img/fox/f/eyes_popping-n.webp",
  "img/fox/f/eyes_popping-s.webp",
  "img/fox/f/flattered-b.webp",
  "img/fox/f/flattered-n.webp",
  "img/fox/f/flattered-s.webp",
  "img/fox/f/focused-b.webp",
  "img/fox/f/focused-n.webp",
  "img/fox/f/focused-s.webp",
  "img/fox/f/greeting-b.webp",
  "img/fox/f/greeting-n.webp",
  "img/fox/f/greeting-s.webp",
  "img/fox/f/happy_tears-b.webp",
  "img/fox/f/happy_tears-n.webp",
  "img/fox/f/happy_tears-s.webp",
  "img/fox/f/innocent-b.webp",
  "img/fox/f/innocent-n.webp",
  "img/fox/f/innocent-s.webp",
  "img/fox/f/jaw_drop-b.webp",
  "img/fox/f/jaw_drop-n.webp",
  "img/fox/f/jaw_drop-s.webp",
  "img/fox/f/mind_blown-b.webp",
  "img/fox/f/mind_blown-n.webp",
  "img/fox/f/mind_blown-s.webp",
  "img/fox/f/proud-b.webp",
  "img/fox/f/proud-n.webp",
  "img/fox/f/proud-s.webp",
  "img/fox/f/scheming-b.webp",
  "img/fox/f/scheming-n.webp",
  "img/fox/f/scheming-s.webp",
  "img/fox/f/sleepy-b.webp",
  "img/fox/f/sleepy-n.webp",
  "img/fox/f/sleepy-s.webp",
  "img/fox/f/smitten-b.webp",
  "img/fox/f/smitten-n.webp",
  "img/fox/f/smitten-s.webp",
  "img/fox/f/smug-b.webp",
  "img/fox/f/smug-n.webp",
  "img/fox/f/smug-s.webp",
  "img/fox/f/starstruck-b.webp",
  "img/fox/f/starstruck-n.webp",
  "img/fox/f/starstruck-s.webp",
  "img/fox/f/thinking-b.webp",
  "img/fox/f/thinking-n.webp",
  "img/fox/f/thinking-s.webp",
  "img/fox/f/thrilled-b.webp",
  "img/fox/f/thrilled-n.webp",
  "img/fox/f/thrilled-s.webp",
  "img/fox/f/winking-b.webp",
  "img/fox/f/winking-n.webp",
  "img/fox/f/winking-s.webp",
  "img/fox/traveller.webp",
  "img/fox/writer.webp",
  "img/fox/printer.webp",
  "img/fox/judge.webp",
  "slide/art/t/orange-county-en.webp",
  "slide/art/t/orange-county-fa.webp",
  "slide/art/t/los-angeles-en.webp",
  "slide/art/t/los-angeles-fa.webp",
  "slide/art/t/san-francisco-en.webp",
  "slide/art/t/san-francisco-fa.webp",
  "slide/art/t/yosemite-en.webp",
  "slide/art/t/yosemite-fa.webp",
  "slide/art/t/new-york-en.webp",
  "slide/art/t/new-york-fa.webp",
  "slide/art/t/miami-en.webp",
  "slide/art/t/miami-fa.webp",
  "slide/art/t/chicago-en.webp",
  "slide/art/t/chicago-fa.webp",
  "slide/art/t/hawaii-en.webp",
  "slide/art/t/hawaii-fa.webp",
  "slide/art/t/isfahan-en.webp",
  "slide/art/t/isfahan-fa.webp",
  "slide/art/t/persepolis-en.webp",
  "slide/art/t/persepolis-fa.webp",
  "slide/art/t/ramsar-en.webp",
  "slide/art/t/ramsar-fa.webp",
  "slide/art/t/qazvin-en.webp",
  "slide/art/t/qazvin-fa.webp"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); })); /* always fresh copies, never the browser's older ones */ }).then(function () { return self.skipWaiting(); }));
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
    const key = url.pathname.indexOf('/sudoku/') !== -1 ? 'sudoku/index.html' : url.pathname.indexOf('/letters/') !== -1 ? 'letters/index.html' : url.pathname.indexOf('/colors/') !== -1 ? 'colors/index.html' : url.pathname.indexOf('/ten/') !== -1 ? 'ten/index.html' : url.pathname.indexOf('/2048/') !== -1 ? '2048/index.html' : url.pathname.indexOf('/pasur/') !== -1 ? 'pasur/index.html' : url.pathname.indexOf('/akari/') !== -1 ? 'akari/index.html' : url.pathname.indexOf('/words/') !== -1 ? 'words/index.html' : url.pathname.indexOf('/grid/') !== -1 ? 'grid/index.html' : url.pathname.indexOf('/ladder/') !== -1 ? 'ladder/index.html' : url.pathname.indexOf('/fuse/') !== -1 ? 'fuse/index.html' : url.pathname.indexOf('/drum/') !== -1 ? 'drum/index.html' : url.pathname.indexOf('/mahjong/') !== -1 ? 'mahjong/index.html' : url.pathname.indexOf('/marble/') !== -1 ? 'marble/index.html' : url.pathname.indexOf('/notera/') !== -1 ? 'notera/index.html' : url.pathname.indexOf('/bricks/') !== -1 ? 'bricks/index.html' : url.pathname.indexOf('/towers/') !== -1 ? 'towers/index.html' : url.pathname.indexOf('/prism/') !== -1 ? 'prism/index.html' : url.pathname.indexOf('/clockwork/') !== -1 ? 'clockwork/index.html' : url.pathname.indexOf('/triads/') !== -1 ? 'triads/index.html' : url.pathname.indexOf('/slide/') !== -1 ? 'slide/index.html' : url.pathname.indexOf('/quill/') !== -1 ? 'quill/index.html' : url.pathname.indexOf('/stamp/') !== -1 ? 'stamp/index.html' : url.pathname.indexOf('/shear/') !== -1 ? 'shear/index.html' : url.pathname.indexOf('/jadval/') !== -1 ? 'jadval/index.html' : url.pathname.indexOf('/beyt/') !== -1 ? 'beyt/index.html' : url.pathname.indexOf('/cipher/') !== -1 ? 'cipher/index.html' : url.pathname.indexOf('/falling/') !== -1 ? 'falling/index.html' : 'index.html';
    e.respondWith(fetch(req).then(function (res) {
      const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); return res;
    }).catch(function () { return caches.match(key); }));
    return;
  }
  /* the shared fox script: newest version when online, so a new game's costume shows on the first visit */
  if (url.origin === location.origin && url.pathname === '/fox.js') {
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw 0;
      const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put('fox.js', copy); }); return res;
    }).catch(function () { return caches.match('fox.js'); }));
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
