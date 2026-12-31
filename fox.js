/* The fox (Fox-01), shared by every page.
   - his neckwear changes every day: neckerchief, striped scarf, ruby bow tie
   - on the front page he wears a new costume every day, with special ones for Nowruz and Christmas
   - each game has its own costume; wins, pauses and hellos are animated
   Stills show at once; an animation takes over when it has loaded, and never when reduced motion is on. */
window.FOX = (function () {
  'use strict';
  const base = (document.currentScript && document.currentScript.getAttribute('src') || 'fox.js').replace(/fox\.js.*$/, '') + 'img/fox/';
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  const neck = ['n', 's', 'b'][day % 3];
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) || !!(navigator.connection && navigator.connection.saveData);

  /* mood -> faces; the first is the usual one */
  const FACES = {
    happy: ['greeting', 'innocent', 'proud'], wave: ['greeting'], wink: ['winking', 'smug'], kind: ['smitten', 'flattered'],
    point: ['explaining', 'eureka'], think: ['thinking', 'curious', 'confused'], cheer: ['cheering', 'happy_tears'],
    excited: ['starstruck', 'thrilled', 'mind_blown'], surprise: ['jaw_drop', 'eyes_popping'], sleep: ['sleepy'], read: ['focused'],
    sly: ['smug', 'scheming', 'calculating'], gloat: ['evil_laugh', 'cackling']
  };
  /* mood -> full figure; [name, animated] */
  const BODY = {
    happy: ['correct', 1], wave: ['welcome', 1], wink: ['correct', 1], kind: ['innocent_shrug', 0], point: ['detective', 0],
    think: ['innocent_shrug', 0], cheer: ['winner', 1], excited: ['new_record', 1], surprise: ['oops', 0], sleep: ['paused', 1], read: ['mad_scholar', 0]
  };
  const GAME = {
    sudoku: ['welcome', 1], letters: ['mad_scholar', 0], colors: ['beach', 0], ten: ['gym', 0], '2048': ['superhero', 0], pasur: ['card_shark', 0],
    akari: ['scheming_idea', 0], words: ['detective', 0], grid: ['magician', 0], ladder: ['astronaut', 0], fuse: ['no_connection', 1], drum: ['confetti', 0],
    mahjong: ['sneaking', 0], marble: ['cowboy', 0], notera: ['rock_star', 0], bricks: ['fake_king', 0], towers: ['waiter', 0], prism: ['wizard', 0],
    clockwork: ['time_running_out', 1], triads: ['pirate', 0], slide: ['traveller', 0], quill: ['writer', 0], stamp: ['printer', 0], shear: ['judge', 0], jadval: ['printer', 0], beyt: ['daf', 0], cipher: ['scribe', 0], falling: ['printer', 0]
  };
  const DAILY = ['chef', 'used_car_salesman', 'cowboy', 'superhero', 'pajamas', 'detective', 'pirate', 'stolen_pie', 'magician', 'astronaut', 'mad_scholar', 'rock_star',
    'cheese_nap', 'waiter', 'gym', 'card_shark', 'fake_king', 'beach', 'sneaking', 'wizard', 'cat_burglar'];
  const game = (location.pathname.match(/\/([a-z0-9]+)\/(?:index\.html)?$/) || [])[1];

  /* on dark pages a fine cream edge keeps his dark paws readable */
  const edge = 'filter:drop-shadow(0 0 1px rgba(255,233,201,.8))}';
  const css = document.createElement('style');
  css.textContent = '.mini .owl,.cface img,.fface img{transform:scale(1.08)}html[data-sky=night] .hub-fox img{' + edge +
    (game === 'drum' || game === 'mahjong' ? '.hero-owl .owl,.d-owl .owl,.g-owl .owl,.full .owl{' + edge : '');
  document.head.appendChild(css);

  let last = '';
  function pick(list) {
    /* mostly the usual face, sometimes another, never the same twice in a row when there is a choice */
    const pool = list.length > 1 ? list.filter(function (f) { return f !== last; }) : list;
    return (last = pool[Math.random() < .55 ? 0 : Math.floor(Math.random() * pool.length)]);
  }
  function faceSrc(f) { return base + 'f/' + f + '-' + neck + '.webp'; }
  function img(src, cls, size, more) { return '<img class="' + cls + '" src="' + src + '" alt="" width="' + size + '" height="' + size + '" draggable="false"' + (more || '') + '>'; }
  function face(mood) { return img(faceSrc(pick(FACES[mood] || FACES.happy)), 'owl', 400); }

  const ready = {};
  function wake() {
    [].forEach.call(document.querySelectorAll('img[data-fox-anim]'), function (el) {
      const n = el.getAttribute('data-fox-anim'); el.removeAttribute('data-fox-anim');
      load(n, function (src) { if (el.isConnected) el.src = src; });
    });
  }
  function load(n, done) {
    const src = base + 'a/' + n + '.webp';
    if (ready[n]) { if (done) done(src); return; }
    const im = new Image(); im.onload = function () { ready[n] = 1; if (done) done(src); }; im.src = src;
  }
  function figure(p) {
    if (p[1] && !calm) setTimeout(wake, 0);
    return img(base + p[0] + '.webp', 'owl', 640, p[1] && !calm ? ' data-fox-anim="' + p[0] + '"' : '');
  }
  function costume() {
    const m = now.getMonth() + 1, d = now.getDate();
    if (m === 12 && d >= 23 && d <= 25) return 'santa';
    if (m === 3 && d >= 14 && d <= 17) return 'nowruz_fire_leap';
    if (m === 3 && d >= 18 && d <= 19) return 'nowruz_sabzeh';
    if (m === 3 && d >= 20 && d <= 24) return 'nowruz_haft_sin';
    if ((m === 3 && d >= 25) || (m === 4 && d <= 2)) return ['nowruz_goldfish', 'nowruz_sabzeh', 'nowruz_haft_sin'][day % 3];
    return DAILY[day % DAILY.length];
  }
  let turn = 0;
  /* the suspects of the Cipher move: an animated picture is laid over the still one once it has loaded */
  const FILM = {"gardener":[0.7,-1.25,97.93,1.03],"judge":[-11.74,-24.11,117.48,1.0588],"magician":[0.48,3.8,100.29,0.9522],"painter":[4.34,0.41,83.58,1.1879],"postman":[-5.88,-0.34,124.2,0.875],"printer":[-8.68,-10.52,118.88,0.9344],"r_tailor":[2.41,-2.94,92.94,1.1021],"scribe":[12.38,-1.75,87.35,1.1656],"stargazer":[10.93,0.2,71.69,1.3897],"waiter":[11.35,1.05,79.95,1.1931],"weaver":[9.68,-0.72,78.69,1.2697],"wizard":[-0.67,-22.97,101.46,1.2069],"writer":[9.33,-11.48,82.17,1.3579]};
  function film(im, n) {
    if (calm || !im || !FILM[n]) return false; const f = FILM[n], el = new Image();
    el.alt = ''; el.setAttribute('aria-hidden', 'true');
    const lay = function () { if (!im.isConnected) { if (ro) ro.disconnect(); return; } const w = im.offsetWidth, h = im.offsetHeight, k = Math.min(w, h), set = function (p, v) { el.style.setProperty(p, v + 'px', 'important'); }; set('left', im.offsetLeft + (w - k) / 2 + k * f[0] / 100); set('top', im.offsetTop + h - k + k * f[1] / 100); set('width', k * f[2] / 100); set('height', k * f[2] * f[3] / 100); };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(lay) : null;
    el.onload = function () { const b = im.parentElement; if (!b) return; if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; el.style.cssText = 'position:absolute;display:block;margin:0;max-width:none;pointer-events:none'; lay(); im.after(el); im.style.opacity = 0; if (ro) ro.observe(im); };
    el.src = base + 'v/' + n + '_a.webp'; return true;
  }
  return {
    film: film, face: face,
    body: function (mood) { return figure(BODY[mood] || BODY.happy); },
    hero: function () { return figure(GAME[game] || GAME.sudoku); },
    today: function () { return figure([costume(), 0]); },
    /* the front page: every tap, he tries on something else */
    dressUp: function () {
      const now = costume(), l = DAILY.filter(function (c) { return c !== now; });
      const c = l[(day + turn++) % l.length]; new Image().src = base + l[(day + turn) % l.length] + '.webp';
      return figure([c, 0]);
    },
    /* once the page is quiet, fetch what the game will need */
    warm: function () {
      setTimeout(function () {
        Object.keys(FACES).forEach(function (m) { if (game === 'pasur' || (m !== 'sly' && m !== 'gloat')) FACES[m].forEach(function (f) { new Image().src = faceSrc(f); }); });
        if (!calm) ['new_record', 'winner'].forEach(function (n) { load(n); });
      }, 1800);
    }
  };
})();
