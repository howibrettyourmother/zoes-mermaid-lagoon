/* Zoe's Mermaid Lagoon — gentle open exploration for Zoe. No enemies, no fail states. */
(function (W) {
  'use strict';
  var D = document, TAU = Math.PI * 2;
  var STORE, SND, AUD, CV, CX, UI = {};
  var WW = 4200, WH = 2800;
  var viewW = 1180, viewH = 820, dpr = 1;
  var camX = 0, camY = 0, camTX = 0, camTY = 0;
  var mode = 'title'; // title | play | dress | palace | trip | mini
  var t0 = 0, time = 0, lastTs = 0;
  var pointer = { down: false, x: 0, y: 0, id: null };
  var player, npcs = [], decor = [], pearls = [], letters = [], schools = [], particles = [];
  var trail = []; // sparkle path to a friend
  var activity = null, greet = null, bubbles = [];
  var sparkTrail = [], clams = [], currents = [], boings = [], followers = [], tricks = null;
  var chestToy, grotto, carnival, visitor = null, sandCvs = null, farCvs = null, castleCvs = null;
  var doodle = null, palace = null, lagoonReturn = null, palaceExitUntil = 0, trip = null, tripReturn = null, tripExitUntil = 0, mini = null, miniReturn = null, miniExitUntil = 0;
  var bubbleRings = [], wishClam = null, fireworks = { until: 0, bursts: [], lastChime: 0 };
  var friendTab = 'family', friendPage = 0;
  var mutedBtn, dressBtn;
  var save = {};
  var ready = false;

  var TAILS = [
    { id: 'pink', c: '#ff7eb6', c2: '#ff4f9a' },
    { id: 'rose', c: '#ff5a8a', c2: '#d42a6e' },
    { id: 'lavender', c: '#c9a0ff', c2: '#9b6bff' },
    { id: 'purple', c: '#a56bff', c2: '#6e3ad6' },
    { id: 'teal', c: '#3ad4c8', c2: '#1598a8' },
    { id: 'mint', c: '#7aefc2', c2: '#2bb88a' },
    { id: 'peach', c: '#ffb38a', c2: '#ff7a4a' },
    { id: 'gold', c: '#ffd56a', c2: '#f0a020' },
    { id: 'pearl', c: '#fff4fb', c2: '#e8c4e0' },
    { id: 'rainbow', c: 'rainbow', c2: 'rainbow' }
  ];
  var HAIRS = [
    { id: 'pink', c: '#ff7ab6', c2: '#ff4f9a' },
    { id: 'blonde', c: '#ffe08a', c2: '#f0b84a' },
    { id: 'purple', c: '#b07aff', c2: '#7a3ad6' },
    { id: 'teal', c: '#5ad4d0', c2: '#2a8aaa' },
    { id: 'brown', c: '#c48a58', c2: '#8a5530' },
    { id: 'auburn', c: '#e07040', c2: '#a04020' },
    { id: 'silver', c: '#f0f4ff', c2: '#c0c8e0' },
    { id: 'rainbow', c: 'rainbow', c2: 'rainbow' }
  ];
  var PATS = [
    { id: 'solid', icon: '●' },
    { id: 'scales', icon: '◍' },
    { id: 'hearts', icon: '♥' },
    { id: 'stars', icon: '★' },
    { id: 'stripes', icon: '☰' },
    { id: 'glitter', icon: '✦' }
  ];
  var STYLES = [
    { id: 'curly', icon: '➰' },
    { id: 'long', icon: '🌊' },
    { id: 'twins', icon: '🎀' },
    { id: 'braid', icon: '🧵' },
    { id: 'bun', icon: '🌸' }
  ];
  var ACCS = [
    { id: 'none', icon: '✕' },
    { id: 'crown', icon: '👑' },
    { id: 'flowers', icon: '🌺' },
    { id: 'pearls', icon: '∘' },
    { id: 'starfish', icon: '⭐' },
    { id: 'bow', icon: '🎀' },
    { id: 'heart', icon: '💖' },
    { id: 'cupcake', icon: '🧁' }
  ];
  var DEFAULT_CUSTOM = { tail: 'pink', pat: 'scales', hair: 'brown', style: 'curly', acc: 'bow' };

  var FRIENDS = [
    { id: 'mom', kind: 'mermaid', name: 'Mom', emoji: '👩', x: 530, y: 1060, custom: { tail: 'lavender', pat: 'hearts', hair: 'auburn', style: 'long', acc: 'flowers' }, scale: 1.12, lines: ['hi_zoe', 'love', 'hugs'], acts: ['hug', 'dance', 'shell'], bubble: '💖' },
    { id: 'dad', kind: 'merman', name: 'Dad', emoji: '👨', x: 1580, y: 860, custom: { tail: 'teal', pat: 'solid', hair: 'auburn', style: 'short', acc: 'none' }, scale: 1.18, lines: ['hi_zoe', 'come', 'love'], acts: ['hug', 'follow', 'play'], bubble: '🌟' },
    { id: 'alex', kind: 'merboy', name: 'Alex', emoji: '👦', x: 1500, y: 1160, custom: { tail: 'mint', pat: 'stripes', hair: 'brown', style: 'short', acc: 'none' }, scale: 0.92, lines: ['hi_zoe', 'play', 'follow'], acts: ['follow', 'dance', 'bubbles'], bubble: '😄' },
    { id: 'dolphin', kind: 'dolphin', name: 'Pinky', emoji: '🐬', x: 3100, y: 520, scale: 1, lines: ['hi_zoe', 'come', 'play'], acts: ['follow', 'dance', 'bubbles'], bubble: '🐬' },
    { id: 'turtle', kind: 'turtle', name: 'Shelly', emoji: '🐢', x: 3500, y: 1500, scale: 1, lines: ['hi_zoe', 'shell', 'hugs'], acts: ['shell', 'hug', 'play'], bubble: '🐢' },
    { id: 'seahorse', kind: 'seahorse', name: 'Pip', emoji: '🦄', x: 3680, y: 1180, scale: 0.95, lines: ['hi_zoe', 'pretty', 'dance'], acts: ['dance', 'follow', 'bubbles'], bubble: '🌈' },
    { id: 'octopus', kind: 'octopus', name: 'Ink', emoji: '🐙', x: 2060, y: 2140, scale: 1, lines: ['hi_zoe', 'play', 'shell'], acts: ['shell', 'bubbles', 'dance'], bubble: '💜' },
    { id: 'shark', kind: 'shark', name: 'Bubbles', emoji: '🌸', x: 3480, y: 2140, scale: 1.05, lines: ['hi_zoe', 'hugs', 'play'], acts: ['hug', 'dance', 'bubbles'], bubble: '💕' },
    { id: 'glow', kind: 'jelly', name: 'Glow', emoji: '🎐', x: 680, y: 1980, scale: 1, lines: ['hi_zoe', 'pretty', 'bubbles'], acts: ['bubbles', 'dance', 'hug'], bubble: '✨' },
    { id: 'whale', kind: 'whale', name: 'Wavy', emoji: '🐋', x: 1600, y: 420, scale: 1.15, lines: ['hi_zoe', 'come', 'love'], acts: ['follow', 'hug', 'play'], bubble: '💙' },
    { id: 'crab', kind: 'crab', name: 'Pearl', emoji: '🦀', x: 1980, y: 1680, scale: 1, lines: ['hi_zoe', 'pretty', 'hugs'], acts: ['hug', 'dance', 'play'], bubble: '🎀' },
    { id: 'bunny', kind: 'bunny', name: 'Mochi', emoji: '🐰', x: 480, y: 1650, scale: 1, lines: ['hi_zoe', 'hugs', 'pretty'], acts: ['hug', 'bubbles', 'follow'], bubble: '🌸' }
  ];

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function dist(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mulberry(seed) {
    var s = seed | 0;
    return function () {
      s = s + 0x6D2B79F5 | 0;
      var t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hexRgb(h) {
    h = (h || '#ffffff').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  function rgba(h, a) {
    if (h === 'rainbow') h = rainbow(time * 0.2);
    var c = hexRgb(h);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
  }
  function shade(h, amt) {
    if (h === 'rainbow') h = rainbow(time * 0.2);
    var c = hexRgb(h);
    return 'rgb(' + clamp((c.r + 255 * amt) | 0, 0, 255) + ',' + clamp((c.g + 255 * amt) | 0, 0, 255) + ',' + clamp((c.b + 255 * amt) | 0, 0, 255) + ')';
  }
  function rainbow(t) {
    var x = ((t % 1) + 1) % 1, h = x * 6, i = h | 0, f = h - i;
    var v = 255, p = 80, q = 255 * (1 - f * 0.7) | 0, u = 80 + 175 * f | 0;
    var r = [v, q, p, p, u, v][i % 6], g = [u, v, v, q, p, p][i % 6], b = [p, p, u, v, v, q][i % 6];
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function colorAt(spec, u) {
    if (spec === 'rainbow' || (spec && spec.c === 'rainbow')) return rainbow(u);
    return spec;
  }
  function tailPair(id) {
    for (var i = 0; i < TAILS.length; i++) if (TAILS[i].id === id) return TAILS[i];
    return TAILS[0];
  }
  function hairPair(id) {
    for (var i = 0; i < HAIRS.length; i++) if (HAIRS[i].id === id) return HAIRS[i];
    return HAIRS[0];
  }

  function heartPath(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y + r * 0.3);
    ctx.bezierCurveTo(x, y - r * 0.4, x - r, y - r * 0.4, x - r, y + r * 0.15);
    ctx.bezierCurveTo(x - r, y + r * 0.7, x, y + r * 1.05, x, y + r * 1.35);
    ctx.bezierCurveTo(x, y + r * 1.05, x + r, y + r * 0.7, x + r, y + r * 0.15);
    ctx.bezierCurveTo(x + r, y - r * 0.4, x, y - r * 0.4, x, y + r * 0.3);
    ctx.closePath();
  }
  function starPath(ctx, x, y, r, n) {
    n = n || 5;
    ctx.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * 0.42 : r;
      var fn = i ? 'lineTo' : 'moveTo';
      ctx[fn](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
  }

  /* ---------- save ---------- */
  function loadSave() {
    var s = STORE.json('save', null) || {};
    if (!s.custom) s.custom = Object.assign({}, DEFAULT_CUSTOM);
    ['tail', 'pat', 'hair', 'style', 'acc'].forEach(function (k) {
      if (!s.custom[k]) s.custom[k] = DEFAULT_CUSTOM[k];
    });
    if (s.custom.style==='long'&&s.custom.hair==='brown'&&s.custom.acc==='bow') s.custom.style='curly';
    if (!s.friends) s.friends = {};
    if (!s.pearls) s.pearls = [];
    if (!s.letters) s.letters = {};
    if (!s.discoveries) s.discoveries = {};
    if (!s.parade) s.parade = [];
    if (!s.celebrated) s.celebrated = [];
    if (!s.home) s.home = { wall: 'pink', items: [] };
    if (!s.home.items) s.home.items = [];
    if (!s.home.wall) s.home.wall = 'pink';
    save = s;
    return s;
  }
  function persist() {
    try { STORE.setJSON('save', save); } catch (e) {}
  }
  W.hubSave = persist;

  /* ---------- voice ---------- */
  var clips = {}, clipLoading = false;
  var VOICE_FILES = ['title', 'hi_zoe', 'hi_zoe2', 'love', 'dance', 'follow', 'shell', 'bubbles', 'pretty', 'hugs', 'come', 'yay', 'hi_mom', 'hi_dad', 'hi_alex', 'friends', 'play', 'found', 'pearl', 'bye'];
  function loadClips() {
    if (clipLoading) return;
    clipLoading = true;
    VOICE_FILES.forEach(function (n) { SND.load(n, 'clips/' + n + '.mp3'); });
  }
  var lastVoiceAt = 0;
  function say(name, seconds) {
    if (SND.muted) return;
    var now = performance.now();
    if (now - lastVoiceAt < 500) return;
    lastVoiceAt = now;
    SND.unlock();
    if (AUD) AUD.speaking(seconds || 1.5);
    var url = 'clips/' + name + '.mp3';
    SND.load(name, url).then(function () { try { SND.play(name, { vol: 0.85 }); } catch (e) {} });
  }

  /* ---------- particles ---------- */
  function burst(x, y, kind, n) {
    n = n || 8;
    for (var i = 0; i < n; i++) {
      var ang = rand(0, TAU), sp = rand(0.4, 2.4);
      particles.push({
        kind: kind || 'spark',
        x: x, y: y,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - rand(0, 0.6),
        life: rand(0.6, 1.3), max: 1.1,
        r: rand(3, 8),
        col: kind === 'heart' ? pick(['#ff6fa8', '#ff9cc8', '#ffd1e8']) : pick(['#fff', '#ffe08a', '#ff9cc8', '#9be7ff', '#e0c4ff'])
      });
    }
  }
  function stepParticles(dt) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.life -= dt;
      p.x += p.vx * 40 * dt;
      p.y += p.vy * 40 * dt;
      p.vy -= 4 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }
  function drawParticles(ctx) {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i], a = clamp(p.life / (p.max || 1), 0, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.col;
      if (p.kind === 'heart') { heartPath(ctx, p.x, p.y, p.r); ctx.fill(); }
      else if (p.kind === 'star') { starPath(ctx, p.x, p.y, p.r); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * a, 0, TAU); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- mermaid ---------- */
  function hairCols(hp, t) {
    if (hp.c === 'rainbow') return { c: rainbow(t * 0.08), c2: rainbow(t * 0.08 + 0.22), hi: 'rgba(255,255,255,.4)' };
    return { c: hp.c, c2: hp.c2 || hp.c, hi: 'rgba(255,255,255,.38)' };
  }
  function kawaiiFace(ctx, x, y, s, t, ph) {
    var blink = ((((t || 0) + (ph || 0)) % 3.6) < 0.14) ? 0.16 : 1;
    ctx.fillStyle = 'rgba(255,130,160,.5)';
    ctx.beginPath(); ctx.ellipse(x - s * 0.55, y + s * 0.12, s * 0.32, s * 0.18, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + s * 0.55, y + s * 0.12, s * 0.32, s * 0.18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(x - s * 0.35, y - s * 0.18, s * 0.28, s * 0.34 * blink, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + s * 0.35, y - s * 0.18, s * 0.28, s * 0.34 * blink, 0, 0, TAU); ctx.fill();
    if (blink > 0.4) {
      ctx.fillStyle = '#3a2a60';
      ctx.beginPath(); ctx.arc(x - s * 0.32, y - s * 0.16, s * 0.13, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(x + s * 0.38, y - s * 0.16, s * 0.13, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x - s * 0.26, y - s * 0.24, s * 0.07, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(x + s * 0.44, y - s * 0.24, s * 0.07, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = '#c2185b';
    ctx.lineWidth = Math.max(1.2, s * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y + s * 0.22, s * 0.28, 0.15, Math.PI - 0.15); ctx.stroke();
  }

  function drawHair(ctx, custom, t, layer, opt) {
    var hp = hairPair(custom.hair);
    var style = custom.style || 'long';
    var C = hairCols(hp, t);
    var sway = Math.sin(t * 1.35) * 9;
    var sway2 = Math.sin(t * 1.05 + 1.2) * 7;
    if (style === 'short') {
      if (layer === 'back') {
        ctx.fillStyle = C.c2;
        ctx.beginPath(); ctx.ellipse(1, -80, 26, 22, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(1, -82, 24, 20, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-19, -68, 9, 14, 0.25, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(21, -68, 9, 14, -0.25, 0, TAU); ctx.fill();
        ctx.fillStyle = C.hi;
        ctx.beginPath(); ctx.ellipse(6, -94, 10, 5, -0.2, 0, TAU); ctx.fill();
      } else {
        // bangs sit on the forehead, above the eyes at y=-70
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(-20, -82);
        ctx.quadraticCurveTo(-16, -74 + Math.sin(t * 2) * 1.2, -8, -76);
        ctx.quadraticCurveTo(0, -72, 8, -76);
        ctx.quadraticCurveTo(18, -74 + Math.sin(t * 2 + 1) * 1.2, 22, -82);
        ctx.quadraticCurveTo(8, -98, 0, -100);
        ctx.quadraticCurveTo(-10, -98, -20, -82);
        ctx.fill();
      }
      return;
    }
    if (layer === 'back') {
      if (style === 'curly') {
        ctx.fillStyle = C.c2;
        [[-16, -70, 10], [-20, -52, 9], [-18, -34, 8], [16, -70, 10], [20, -52, 9], [18, -34, 8], [-8, -22, 7], [8, -22, 7], [0, -88, 12], [-12, -84, 8], [12, -84, 8]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], p[2], 0, TAU); ctx.fill(); });
        ctx.fillStyle = C.c;
        [[-14, -72, 9], [-18, -54, 8], [-16, -36, 7], [14, -72, 9], [18, -54, 8], [16, -36, 7], [0, -90, 11], [-10, -86, 7], [10, -86, 7], [-6, -24, 6], [6, -24, 6]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], p[2], 0, TAU); ctx.fill(); });
        ctx.fillStyle = C.hi;
        ctx.beginPath(); ctx.arc(-6, -92, 4, 0, TAU); ctx.fill();
      } else if (style === 'bun') {
        ctx.fillStyle = C.c2;
        ctx.beginPath(); ctx.arc(-8, -80, 13, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(10, -78, 12, 0, TAU); ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.arc(-8, -81, 11, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(10, -79, 10, 0, TAU); ctx.fill();
        ctx.fillStyle = C.hi;
        ctx.beginPath(); ctx.arc(-11, -85, 4, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(7, -83, 3.5, 0, TAU); ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(0, -68, 18, 12, 0, 0, TAU); ctx.fill();
        // short soft wisps
        ctx.beginPath();
        ctx.moveTo(-16, -64);
        ctx.quadraticCurveTo(-28, -50 + sway * 0.4, -24, -36 + sway2 * 0.3);
        ctx.quadraticCurveTo(-14, -48, -8, -62);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(14, -64);
        ctx.quadraticCurveTo(28, -50 + sway * 0.4, 22, -38);
        ctx.quadraticCurveTo(12, -50, 6, -62);
        ctx.closePath(); ctx.fill();
      } else if (style === 'twins') {
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(0, -68, 17, 14, 0, 0, TAU); ctx.fill();
        function pony(sx, dir) {
          var sw = sway * dir;
          ctx.fillStyle = C.c2;
          ctx.beginPath();
          ctx.moveTo(sx, -62);
          ctx.bezierCurveTo(sx + dir * 8, -40, sx + dir * 22 + sw, -10, sx + dir * 18 + sw, 36 + sway2);
          ctx.bezierCurveTo(sx + dir * 4 + sw, 44, sx - dir * 6, 20, sx - dir * 2, -20);
          ctx.quadraticCurveTo(sx - dir * 2, -50, sx, -62);
          ctx.fill();
          ctx.fillStyle = C.c;
          ctx.beginPath();
          ctx.moveTo(sx, -64);
          ctx.bezierCurveTo(sx + dir * 6, -42, sx + dir * 16 + sw, -8, sx + dir * 14 + sw, 28 + sway2);
          ctx.bezierCurveTo(sx + dir * 4 + sw, 34, sx - dir * 2, 10, sx + dir * 1, -24);
          ctx.quadraticCurveTo(sx, -52, sx, -64);
          ctx.fill();
          ctx.fillStyle = C.hi;
          ctx.beginPath();
          ctx.moveTo(sx + dir * 2, -58);
          ctx.bezierCurveTo(sx + dir * 8, -30, sx + dir * 12 + sw * 0.5, 0, sx + dir * 10 + sw * 0.5, 16);
          ctx.bezierCurveTo(sx + dir * 6, 4, sx + dir * 4, -30, sx + dir * 2, -58);
          ctx.fill();
          // bow
          ctx.fillStyle = '#ff7ab6';
          ctx.beginPath(); ctx.ellipse(sx + dir * 4, -60, 6, 4, dir * 0.4, 0, TAU); ctx.fill();
        }
        pony(-12, -1); pony(12, 1);
      } else if (style === 'braid') {
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(0, -68, 17, 13, 0, 0, TAU); ctx.fill();
        var bx = -8, by = -54;
        for (var i = 0; i < 8; i++) {
          var u = i / 7;
          var x = bx - u * 70 + Math.sin(t * 1.2 + u * 2) * 8;
          var y = by + u * 70 + Math.sin(t * 1.4 + u * 3) * 5;
          ctx.fillStyle = i % 2 ? C.c : C.c2;
          ctx.beginPath(); ctx.ellipse(x, y, 11 - u * 3, 9 - u * 2, 0.4, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = C.hi;
        ctx.beginPath(); ctx.ellipse(bx - 8, by + 6, 4, 2.5, 0.4, 0, TAU); ctx.fill();
      } else {
        // long hair sits on the crown and flows behind the shoulders — not a hood
        ctx.fillStyle = C.c2;
        ctx.beginPath();
        ctx.moveTo(-20, -78);
        ctx.bezierCurveTo(-32, -50 + sway * 0.2, -38, -6 + sway, -28, 28 + sway2);
        ctx.quadraticCurveTo(-16, 36, -8, 14);
        ctx.bezierCurveTo(-16, -10, -14, -48, -8, -74);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(-18, -80);
        ctx.bezierCurveTo(-28, -50 + sway * 0.2, -32, -4 + sway, -22, 20 + sway2);
        ctx.quadraticCurveTo(-12, 26, -6, 8);
        ctx.bezierCurveTo(-12, -16, -10, -50, -4, -76);
        ctx.closePath();
        ctx.fill();
        // crown only (stays above the eyes at -70)
        ctx.fillStyle = C.c2;
        ctx.beginPath(); ctx.ellipse(1, -90, 20, 12, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(1, -91, 18, 11, 0, 0, TAU); ctx.fill();
        // right lock behind the ear
        ctx.fillStyle = C.c2;
        ctx.beginPath();
        ctx.moveTo(18, -76);
        ctx.bezierCurveTo(28, -48 + sway * 0.3, 24, -4, 14, 22 + sway2 * 0.3);
        ctx.quadraticCurveTo(8, 4, 10, -44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(16, -78);
        ctx.bezierCurveTo(24, -48, 20, -4, 12, 12);
        ctx.quadraticCurveTo(8, -10, 10, -50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.hi;
        ctx.beginPath();
        ctx.moveTo(-14, -78);
        ctx.bezierCurveTo(-24, -50, -26, -8 + sway * 0.3, -20, 8);
        ctx.bezierCurveTo(-14, -10, -12, -50, -6, -82);
        ctx.fill();
        ctx.beginPath(); ctx.ellipse(6, -96, 8, 3.2, -0.25, 0, TAU); ctx.fill();
      }
    } else {
      // three rounded bangs on the forehead only
      ctx.fillStyle = C.c;
      ctx.beginPath(); ctx.ellipse(-10, -80, 8, 7, 0.15, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(1, -82, 8, 7.5, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12, -80, 8, 7, -0.15, 0, TAU); ctx.fill();
      ctx.fillStyle = C.hi;
      ctx.beginPath(); ctx.ellipse(-8, -84, 3.2, 2, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(4, -86, 3.4, 2, 0.2, 0, TAU); ctx.fill();
    }
  }

  function fillTailPattern(ctx, custom, t, wag) {
    var pat = custom.pat || 'solid';
    if (pat === 'solid') return;
    ctx.save();
    ctx.clip();
    if (pat === 'scales' || pat === 'glitter') {
      for (var i = 0; i < 9; i++) {
        for (var j = 0; j < 5; j++) {
          var x = -8 - i * 8, y = 10 + j * 7 + (i % 2) * 3.5 + wag * 0.15;
          ctx.beginPath();
          ctx.arc(x, y, 4.2, Math.PI, 0);
          ctx.strokeStyle = 'rgba(255,255,255,.35)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    if (pat === 'hearts') {
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      for (var i = 0; i < 6; i++) {
        heartPath(ctx, -16 - i * 10, 16 + (i % 2) * 8 + wag * 0.1, 4);
        ctx.fill();
      }
    }
    if (pat === 'stars') {
      ctx.fillStyle = 'rgba(255,255,230,.55)';
      for (var i = 0; i < 6; i++) {
        starPath(ctx, -18 - i * 10, 16 + (i % 2) * 7 + wag * 0.1, 4.5);
        ctx.fill();
      }
    }
    if (pat === 'stripes') {
      ctx.strokeStyle = 'rgba(255,255,255,.35)';
      ctx.lineWidth = 3;
      for (var i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(-6 - i * 9, 6);
        ctx.lineTo(-18 - i * 9, 36 + wag * 0.2);
        ctx.stroke();
      }
    }
    if (pat === 'glitter') {
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      for (var i = 0; i < 10; i++) {
        var gx = -12 - ((i * 17 + t * 30) % 80), gy = 12 + (i * 13) % 28;
        ctx.beginPath(); ctx.arc(gx, gy, 1.3, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawTail(ctx, custom, t, wag, swim) {
    var tp = tailPair(custom.tail);
    var c1 = tp.c === 'rainbow' ? rainbow(t * 0.08) : tp.c;
    var c2 = tp.c === 'rainbow' ? rainbow(t * 0.08 + 0.3) : tp.c2;
    var grd = ctx.createLinearGradient(8, 8, -100, 40 + wag);
    grd.addColorStop(0, c1);
    grd.addColorStop(1, c2);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.moveTo(6, 8);
    ctx.bezierCurveTo(-8, 16, -36, 14 + wag * 0.25, -72, 22 + wag);
    ctx.bezierCurveTo(-86, 28 + wag, -90, 36 + wag, -96, 40 + wag);
    ctx.bezierCurveTo(-70, 44 + wag * 0.6, -20, 32, 8, 16);
    ctx.closePath();
    ctx.fill();
    fillTailPattern(ctx, custom, t, wag);
    // shine
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, 12);
    ctx.bezierCurveTo(-24, 16, -50, 18 + wag * 0.2, -78, 26 + wag);
    ctx.stroke();
    // fluke
    var fx = -96, fy = 40 + wag;
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.quadraticCurveTo(fx - 28, fy - 22 - swim * 4, fx - 38, fy - 6);
    ctx.quadraticCurveTo(fx - 16, fy + 2, fx, fy);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.quadraticCurveTo(fx - 26, fy + 28 + swim * 4, fx - 36, fy + 10);
    ctx.quadraticCurveTo(fx - 14, fy + 4, fx, fy);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath();
    ctx.moveTo(fx - 4, fy - 2);
    ctx.quadraticCurveTo(fx - 20, fy - 14, fx - 28, fy - 6);
    ctx.quadraticCurveTo(fx - 12, fy, fx - 4, fy - 2);
    ctx.fill();
  }

  function drawAccessory(ctx, custom, t) {
    var acc = custom.acc || 'none';
    if (acc === 'none') return;
    if (acc === 'crown') {
      ctx.fillStyle = '#ffd56a';
      ctx.strokeStyle = '#f0b430';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-12, -86);
      ctx.lineTo(-12, -94);
      ctx.lineTo(-6, -86);
      ctx.lineTo(0, -100);
      ctx.lineTo(6, -86);
      ctx.lineTo(12, -94);
      ctx.lineTo(12, -82);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff6fa8';
      ctx.beginPath(); ctx.arc(0, -98, 3, 0, TAU); ctx.fill();
    } else if (acc === 'flowers') {
      var cols = ['#ff7ab6', '#ffe08a', '#c9a0ff', '#7aefc2'];
      for (var i = 0; i < 4; i++) {
        var a = -0.9 + i * 0.55;
        var x = Math.cos(a) * 16, y = -88 + Math.sin(a) * 6;
        ctx.fillStyle = cols[i];
        for (var p = 0; p < 5; p++) {
          var pa = p * TAU / 5;
          ctx.beginPath();
          ctx.ellipse(x + Math.cos(pa) * 3.2, y + Math.sin(pa) * 3.2, 3.1, 2.1, pa, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = '#ffe08a';
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, TAU); ctx.fill();
      }
    } else if (acc === 'pearls') {
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = 'rgba(230,200,220,.8)';
      for (var i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.arc(i * 6, -86, 3.1, 0, TAU); ctx.fill(); ctx.stroke();
      }
    } else if (acc === 'starfish') {
      ctx.fillStyle = '#ffb38a';
      starPath(ctx, 10, -90, 8, 5); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath(); ctx.arc(10, -90, 2, 0, TAU); ctx.fill();
    } else if (acc === 'bow') {
      var bx = -10, by = -94;
      ctx.fillStyle = '#ff8fc8';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - 12, by - 8); ctx.lineTo(bx - 12, by + 8);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + 12, by - 8); ctx.lineTo(bx + 12, by + 8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(bx, by, 4, 0, TAU); ctx.fill();
    } else if (acc === 'heart') {
      ctx.fillStyle = '#ff5a8a';
      heartPath(ctx, 0, -98, 6); ctx.fill();
    } else if (acc === 'cupcake') {
      ctx.fillStyle = '#ffd0ea';
      ctx.beginPath(); ctx.ellipse(0, -90, 11, 5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff4f0';
      ctx.beginPath(); ctx.ellipse(0, -96, 9, 7, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff8fc8';
      ctx.beginPath(); ctx.arc(0, -104, 5.5, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff5a8a';
      ctx.beginPath(); ctx.arc(0, -110, 3.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath(); ctx.arc(0, -114, 2, 0, TAU); ctx.fill();
    }
  }

  function drawMermaid(ctx, o) {
    var custom = o.custom || DEFAULT_CUSTOM;
    var t = o.t != null ? o.t : time;
    var scale = o.scale || 1;
    var flip = o.flip == null ? 1 : o.flip;
    var swim = o.swim || 0;
    var wag = Math.sin(t * (6 + swim * 8)) * (9 + swim * 16);
    var bob = Math.sin(t * 2.1 + (o.phase || 0)) * 4.5;
    var pose = o.pose || 'idle';
    var arm = 0;
    if (pose === 'wave') arm = -0.9 + Math.sin(t * 8) * 0.5;
    else if (pose === 'hug') arm = 0.8;
    else if (pose === 'dance') { arm = Math.sin(t * 7) * 1.1; wag += Math.sin(t * 10) * 10; }
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale(scale * flip * (o.squash || 1), scale * (o.stretch || 1));
    ctx.rotate((o.tilt || 0) * (flip >= 0 ? 1 : -1) + (pose === 'dance' ? Math.sin(t * 6) * 0.25 : 0) + (o.twirl || 0));

    drawHair(ctx, custom, t, 'back', o);
    drawTail(ctx, custom, t, wag, swim);

    // torso — shorter chibi body, Zoe peach skin
    var skin = o.skin || '#f7d5bf';
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.bezierCurveTo(-11, -2, -10, -24, -7, -36);
    ctx.bezierCurveTo(-4, -44, 6, -44, 9, -36);
    ctx.bezierCurveTo(12, -24, 12, -2, 7, 10);
    ctx.closePath();
    ctx.fill();

    // shell top (or sash for merman)
    if (o.kind === 'merman' || o.kind === 'merboy') {
      ctx.fillStyle = shade((tailPair(custom.tail).c === 'rainbow' ? rainbow(0.4) : tailPair(custom.tail).c2), -0.1);
      ctx.fillRect(-8, -18, 16, 6);
      ctx.beginPath(); ctx.arc(0, -15, 3, 0, TAU); ctx.fill();
    } else {
      var sc = tailPair(custom.tail).c === 'rainbow' ? rainbow(0.15) : tailPair(custom.tail).c;
      // modest sparkly bodice covering the torso down to the tail, plus flutter sleeves
      ctx.fillStyle = sc;
      ctx.beginPath();
      ctx.moveTo(-9, -36);
      ctx.bezierCurveTo(-12, -20, -11, -4, -8, 8);
      ctx.lineTo(8, 8);
      ctx.bezierCurveTo(11, -4, 12, -20, 9, -36);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath(); ctx.ellipse(-13, -26, 8, 5, 0.4, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(13, -26, 8, 5, -0.4, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.ellipse(-3, -24, 3, 2, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(2, -12, 2, 1.4, 0, 0, TAU); ctx.fill();
    }

    // arms
    ctx.strokeStyle = skin;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -22);
    ctx.quadraticCurveTo(-16, -10 + Math.sin(t * 2) * 2, -18, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -22);
    var ax = 16 + Math.sin(arm + t) * 2, ay = -8 - arm * 16;
    ctx.quadraticCurveTo(14, -16 - arm * 8, ax, ay);
    ctx.stroke();
    // hands
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(-18, 3, 3.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(ax, ay, 3.4, 0, TAU); ctx.fill();

    // neck + oversized chibi head (Doodle & Zoe vibes)
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(0, -42, 5, 6, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1, -66, 24, 26, 0, 0, TAU); ctx.fill();

    // rosy cheeks
    ctx.fillStyle = 'rgba(255,130,160,.55)';
    ctx.beginPath(); ctx.ellipse(-13, -57, 7.4, 4.4, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(15, -57, 7.4, 4.4, 0, 0, TAU); ctx.fill();

    // big sparkly eyes + periodic blink
    var blink = (((t + (o.phase || 0)) % 3.5) < 0.15) ? 0.14 : 1;
    if (o.blink) blink = 0.14;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-8, -70, 8.2, 9.2 * blink, 0.08, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(11.5, -70, 8.2, 9.2 * blink, -0.08, 0, TAU); ctx.fill();
    if (blink > 0.4) {
      ctx.fillStyle = o.eye || '#4a3030';
      ctx.beginPath(); ctx.ellipse(-7, -69, 4.2, 5.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12.5, -69, 4.2, 5.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a1810';
      ctx.beginPath(); ctx.arc(-6.5, -68.2, 2.5 * blink, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(13, -68.2, 2.5 * blink, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-4.6, -72.2, 2.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(14.8, -72.2, 2.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-8.2, -66.8, 1.0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(11.2, -66.8, 1.0, 0, TAU); ctx.fill();
    }
    // warm smile like Zoe
    ctx.strokeStyle = '#c2185b';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1.5, -53, 6.2, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,150,175,.4)';
    ctx.beginPath(); ctx.arc(1.5, -52, 4, 0.2, Math.PI - 0.2); ctx.fill();

    drawHair(ctx, custom, t, 'front', o);
    drawAccessory(ctx, custom, t);

    // sparkles near tail when swimming
    if (swim > 0.25 && (o.spark !== false)) {
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      for (var i = 0; i < 3; i++) {
        var sx = -40 - i * 16 - (t * 40 + i * 10) % 20, sy = 20 + wag * 0.3 + Math.sin(t * 4 + i) * 4;
        ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawDolphin(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 2.4 + (o.phase || 0)) * 4;
    var wag = Math.sin(t * 6) * 10;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    ctx.rotate(o.tilt || 0);
    var body = ctx.createLinearGradient(-50, -20, 40, 20);
    body.addColorStop(0, '#7ad8ff'); body.addColorStop(0.5, '#ffb0d8'); body.addColorStop(1, '#c9a0ff');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 20, 0, 0, TAU);
    ctx.fill();
    // snout
    ctx.beginPath();
    ctx.ellipse(40, 4, 16, 8, 0.15, 0, TAU);
    ctx.fill();
    // belly
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath(); ctx.ellipse(6, 8, 26, 10, 0.05, 0, TAU); ctx.fill();
    // dorsal
    ctx.fillStyle = '#c9a0ff';
    ctx.beginPath(); ctx.moveTo(-6, -18); ctx.quadraticCurveTo(2, -38, 14, -16); ctx.closePath(); ctx.fill();
    // tail
    ctx.fillStyle = '#ff9cc8';
    ctx.beginPath();
    ctx.moveTo(-40, 0);
    ctx.quadraticCurveTo(-62, -18 + wag * 0.2, -74, -8 + wag);
    ctx.quadraticCurveTo(-58, 0, -40, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-40, 0);
    ctx.quadraticCurveTo(-62, 20 + wag * 0.2, -72, 12 + wag);
    ctx.quadraticCurveTo(-56, 4, -40, 0);
    ctx.fill();
    // flipper
    ctx.fillStyle = '#e0a0ff';
    ctx.beginPath(); ctx.ellipse(-4, 14, 12, 6, 0.6, 0, TAU); ctx.fill();
    // smile + eye
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(22, -6, 6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(23, -6, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(24.5, -7.5, 1.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#d07090';
    ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(36, 6, 5, 0.1, 1.2); ctx.stroke();
    // flower
    ctx.fillStyle = '#ff7ab6';
    heartPath(ctx, 8, -22, 5); ctx.fill();
    ctx.restore();
  }

  function drawTurtle(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 1.6 + (o.phase || 1)) * 3;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    // fins
    ctx.fillStyle = '#8ad4c8';
    ctx.beginPath(); ctx.ellipse(-18, 10, 16, 8, -0.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(18, 10, 16, 8, 0.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-8, -16, 12, 7, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, -10, 12, 7, 0.5, 0, TAU); ctx.fill();
    // shell
    var g = ctx.createRadialGradient(-6, -6, 4, 0, 0, 34);
    g.addColorStop(0, '#c6f7c0'); g.addColorStop(0.5, '#7ed67a'); g.addColorStop(1, '#3fa06a');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 32, 24, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 14, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.moveTo(-16, -6); ctx.lineTo(16, -6); ctx.moveTo(-16, 6); ctx.lineTo(16, 6); ctx.stroke();
    // flowers on shell
    [['#ff7ab6', -8, -4], ['#ffe08a', 8, 2], ['#c9a0ff', 0, 8]].forEach(function (f) {
      ctx.fillStyle = f[0];
      ctx.beginPath(); ctx.arc(f[1], f[2], 4, 0, TAU); ctx.fill();
    });
    // head
    ctx.fillStyle = '#b8e0a0';
    ctx.beginPath(); ctx.ellipse(30, -4, 12, 10, 0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(34, -7, 3.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a60';
    ctx.beginPath(); ctx.arc(34.6, -7, 1.8, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(35.4, -7.8, 0.8, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawSeahorse(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 2.2 + (o.phase || 0)) * 5;
    var col = o.col || rainbow(t * 0.07);
    var col2 = o.col2 || shade(typeof col === 'string' ? col : '#ff9cc8', 0.15);
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    // curled tail — thick and round
    ctx.strokeStyle = col2;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, 18);
    ctx.bezierCurveTo(-20, 28, 18, 40, -6, 50);
    ctx.bezierCurveTo(-20, 56, 8, 62, -2, 64);
    ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 11;
    ctx.stroke();
    // very chubby upright body
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 4, 22, 28, 0.06, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)';
    ctx.beginPath(); ctx.ellipse(-6, 4, 10, 15, 0.1, 0, TAU); ctx.fill();
    // belly rings
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    ctx.lineWidth = 2;
    for (var r = -6; r <= 16; r += 9) {
      ctx.beginPath(); ctx.ellipse(2, r, 14, 5, 0.05, 0, Math.PI); ctx.stroke();
    }
    // dorsal fin
    ctx.fillStyle = col2;
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.quadraticCurveTo(-30, -2, -18, 14);
    ctx.quadraticCurveTo(-12, 4, -8, 10);
    ctx.closePath(); ctx.fill();
    // head + short cute snout
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(2, -28, 18, 16, -0.12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, -26, 10, 7, 0.08, 0, TAU); ctx.fill();
    ctx.fillStyle = col2;
    ctx.beginPath(); ctx.ellipse(24, -25, 4.5, 3.4, 0, 0, TAU); ctx.fill();
    // blush
    ctx.fillStyle = 'rgba(255,130,160,.45)';
    ctx.beginPath(); ctx.ellipse(-6, -24, 5, 3, 0, 0, TAU); ctx.fill();
    // crest
    ctx.fillStyle = '#ffe08a';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-6 + i * 6, -38);
      ctx.quadraticCurveTo(-4 + i * 6, -54 - (i % 2) * 3, 2 + i * 6, -38);
      ctx.fill();
    }
    // pec fin
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.beginPath(); ctx.ellipse(12, -8, 10, 6, 0.55, 0, TAU); ctx.fill();
    kawaiiFace(ctx, 2, -30, 11, t, o.phase || 0);
    ctx.restore();
  }

  function drawOctopus(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 1.8) * 4;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    var col = '#e09aff';
    // tentacles
    for (var i = 0; i < 8; i++) {
      var a = (i - 3.5) * 0.32, len = 48 + (i % 3) * 8;
      var wave = Math.sin(t * 2.4 + i) * 14;
      ctx.strokeStyle = i % 2 ? '#c9a0ff' : col;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(Math.sin(a) * 8, 10);
      ctx.bezierCurveTo(Math.sin(a) * 20, 24, Math.sin(a) * 30 + wave, 40, Math.sin(a) * 36 + wave, len);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,180,220,.5)';
      ctx.beginPath(); ctx.arc(Math.sin(a) * 36 + wave, len, 4, 0, TAU); ctx.fill();
    }
    // head
    var g = ctx.createRadialGradient(-6, -10, 4, 0, 0, 32);
    g.addColorStop(0, '#ffe0ff'); g.addColorStop(1, '#c070ff');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, -4, 28, 26, 0, 0, TAU); ctx.fill();
    // blush + eyes
    ctx.fillStyle = 'rgba(255,120,160,.35)';
    ctx.beginPath(); ctx.ellipse(-12, 2, 6, 4, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, 2, 6, 4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-9, -6, 7, 8, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, -6, 7, 8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(-8, -5, 3.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(10, -5, 3.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-6.5, -7, 1.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(11.5, -7, 1.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#d07090';
    ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 4, 6, 0.2, Math.PI - 0.2); ctx.stroke();
    // bow
    ctx.fillStyle = '#ff7ab6';
    ctx.beginPath(); ctx.ellipse(-8, -28, 8, 5, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -28, 8, 5, 0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -28, 3.5, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawShark(ctx, o) {
    // Friendly, round, flower on head — never mean.
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 2 + (o.phase || 2)) * 4;
    var wag = Math.sin(t * 5) * 8;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    ctx.fillStyle = '#b8d8f0';
    ctx.beginPath(); ctx.ellipse(0, 0, 50, 28, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff0f6';
    ctx.beginPath(); ctx.ellipse(4, 10, 34, 16, 0.05, 0, TAU); ctx.fill();
    // snout
    ctx.fillStyle = '#c8e4f8';
    ctx.beginPath(); ctx.ellipse(46, 4, 14, 12, 0.1, 0, TAU); ctx.fill();
    // dorsal — small and cute
    ctx.fillStyle = '#9cc8e8';
    ctx.beginPath(); ctx.moveTo(-4, -26); ctx.quadraticCurveTo(4, -44, 16, -24); ctx.closePath(); ctx.fill();
    // tail
    ctx.fillStyle = '#9cc8e8';
    ctx.beginPath();
    ctx.moveTo(-48, 0);
    ctx.quadraticCurveTo(-70, -16 + wag * 0.2, -80, -4 + wag);
    ctx.quadraticCurveTo(-62, 0, -48, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-48, 0);
    ctx.quadraticCurveTo(-68, 20, -76, 10 + wag);
    ctx.quadraticCurveTo(-60, 4, -48, 0);
    ctx.fill();
    // fin
    ctx.beginPath(); ctx.ellipse(-6, 16, 14, 7, 0.5, 0, TAU); ctx.fill();
    // face
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-6, -6, 8, 9, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, -6, 8, 9, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(-5, -5, 4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(17, -5, 4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-3.2, -7, 1.8, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(18.8, -7, 1.8, 0, TAU); ctx.fill();
    // blush
    ctx.fillStyle = 'rgba(255,140,170,.4)';
    ctx.beginPath(); ctx.ellipse(-14, 4, 7, 4, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(24, 4, 7, 4, 0, 0, TAU); ctx.fill();
    // smile, no teeth
    ctx.strokeStyle = '#d07090';
    ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(8, 6, 10, 0.15, Math.PI - 0.15); ctx.stroke();
    // flower
    var cols = ['#ff7ab6', '#ffe08a', '#c9a0ff', '#7aefc2', '#ffb38a'];
    for (var i = 0; i < 5; i++) {
      var a = i * TAU / 5 + t * 0.3;
      ctx.fillStyle = cols[i];
      ctx.beginPath(); ctx.ellipse(6 + Math.cos(a) * 8, -30 + Math.sin(a) * 8, 6, 4, a, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.arc(6, -30, 4, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawJelly(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 1.7) * 6;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale(o.scale || 1, o.scale || 1);
    ctx.globalAlpha = 0.88;
    var g = ctx.createRadialGradient(0, -6, 2, 0, 0, 28);
    g.addColorStop(0, 'rgba(255,220,255,.95)');
    g.addColorStop(0.5, 'rgba(200,160,255,.8)');
    g.addColorStop(1, 'rgba(255,140,220,.15)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 26, Math.PI, 0);
    ctx.bezierCurveTo(24, 14, -24, 14, -26, 0);
    ctx.fill();
    // glow
    ctx.fillStyle = 'rgba(255,180,255,.25)';
    ctx.beginPath(); ctx.arc(0, 0, 34 + Math.sin(t * 2) * 3, 0, TAU); ctx.fill();
    // tentacles
    ctx.strokeStyle = 'rgba(230,160,255,.7)';
    ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (var i = 0; i < 7; i++) {
      var x = -15 + i * 5;
      ctx.beginPath();
      ctx.moveTo(x, 10);
      ctx.bezierCurveTo(x + Math.sin(t * 2 + i) * 8, 28, x - Math.sin(t * 2.2 + i) * 8, 44, x + Math.sin(t * 1.8 + i) * 6, 58);
      ctx.stroke();
    }
    // face
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(-7, -2, 2.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(7, -2, 2.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#d07090';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 4, 5, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.restore();
  }

  function drawWhale(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 1.3) * 5;
    var wag = Math.sin(t * 3) * 8;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1) * 1.15, (o.scale || 1) * 1.15);
    var g = ctx.createLinearGradient(-60, -20, 50, 20);
    g.addColorStop(0, '#9ad8ff'); g.addColorStop(1, '#c9b0ff');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 30, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.ellipse(8, 10, 36, 14, 0.05, 0, TAU); ctx.fill();
    // tail
    ctx.fillStyle = '#b0c4ff';
    ctx.beginPath();
    ctx.moveTo(-58, 0);
    ctx.quadraticCurveTo(-86, -22 + wag * 0.2, -100, -8 + wag);
    ctx.quadraticCurveTo(-78, 0, -58, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-58, 0);
    ctx.quadraticCurveTo(-86, 24, -98, 10 + wag);
    ctx.quadraticCurveTo(-76, 4, -58, 0);
    ctx.fill();
    // water puff
    ctx.fillStyle = 'rgba(200,240,255,.45)';
    ctx.beginPath(); ctx.arc(10, -36 - Math.sin(t * 3) * 4, 6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(16, -46, 4, 0, TAU); ctx.fill();
    // face
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(28, -8, 7, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(29, -8, 3.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(31, -10, 1.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#d07090';
    ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(36, 4, 8, 0.1, 1.3); ctx.stroke();
    // heart spot
    ctx.fillStyle = '#ff9cc8';
    heartPath(ctx, -10, 4, 6); ctx.fill();
    ctx.restore();
  }


  function drawBowCrab(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 3.2 + (o.phase || 0)) * 2;
    var scuttle = Math.sin(t * 6 + (o.phase || 0)) * 3;
    ctx.save();
    ctx.translate(o.x + scuttle, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    ctx.fillStyle = '#ff9ab8';
    for (var i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.ellipse(-16 - i, 10 + i * 5, 10, 3.2, -0.35, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(16 + i, 10 + i * 5, 10, 3.2, 0.35, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ff7aa8';
    ctx.beginPath(); ctx.ellipse(-26, 2, 9, 6, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(26, 2, 9, 6, 0.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd0e0';
    ctx.beginPath(); ctx.ellipse(-30, -4, 6, 5, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(30, -4, 6, 5, 0, 0, TAU); ctx.fill();
    var g = ctx.createRadialGradient(-4, -4, 4, 0, 4, 26);
    g.addColorStop(0, '#ffe0ec'); g.addColorStop(0.55, '#ff8fb8'); g.addColorStop(1, '#f06292');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 6, 22, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.ellipse(-6, 0, 8, 5, -0.3, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff5e9a';
    ctx.beginPath(); ctx.ellipse(-8, -16, 8, 6, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -16, 8, 6, 0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -14, 5, 5, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.ellipse(-9, -17, 3, 2, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    kawaiiFace(ctx, 0, 2, 9, t, o.phase || 2);
    ctx.restore();
  }

  function drawSeaBunny(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 1.8 + (o.phase || 1)) * 3;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    ctx.fillStyle = '#ffe6f2';
    ctx.beginPath(); ctx.ellipse(-10, 16, 8, 5, 0.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, 16, 8, 5, -0.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(20, 4, 10, 6, 0.2, 0, TAU); ctx.fill();
    var g = ctx.createRadialGradient(-6, -4, 4, 0, 4, 28);
    g.addColorStop(0, '#fff'); g.addColorStop(0.65, '#ffe8f4'); g.addColorStop(1, '#ffc1dc');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe0ee';
    ctx.beginPath(); ctx.ellipse(-9, -22, 6, 16, -0.12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, -22, 6, 16, 0.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff9cc8';
    ctx.beginPath(); ctx.ellipse(-9, -24, 3, 10, -0.12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, -24, 3, 10, 0.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff5e9a';
    ctx.beginPath(); ctx.ellipse(-8, -28, 5, 4, -0.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -26, 5, 4, 0.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-4, -24, 3.4, 3.4, 0, 0, TAU); ctx.fill();
    kawaiiFace(ctx, 0, 0, 10, t, o.phase || 3);
    ctx.restore();
  }

  function drawBubbleRings(ctx) {
    if (!bubbleRings) return;
    for (var i = 0; i < bubbleRings.length; i++) {
      var r = bubbleRings[i];
      if (!inView(r.x, r.y, r.r + 20)) continue;
      if (r.hideUntil && time < r.hideUntil && r.got) continue;
      var pulse = 1 + Math.sin(time * 2.4 + r.phase) * 0.1;
      var rr = r.r * pulse;
      ctx.save();
      ctx.translate(r.x, r.y);
      var glow = ctx.createRadialGradient(0, 0, rr * 0.2, 0, 0, rr * 1.25);
      glow.addColorStop(0, r.got ? 'rgba(255,200,230,.08)' : 'rgba(255,180,230,.28)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.ellipse(0, 0, rr * 1.25, rr * 0.95, 0.2, 0, TAU); ctx.fill();
      ctx.strokeStyle = r.got ? 'rgba(255,200,230,.45)' : 'rgba(255,255,255,.95)';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * 0.72, 0.2, 0, TAU); ctx.stroke();
      ctx.strokeStyle = r.got ? 'rgba(200,230,255,.35)' : 'rgba(160,220,255,.95)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(0, 0, rr * 0.78, rr * 0.55, 0.2, 0, TAU); ctx.stroke();
      ctx.strokeStyle = r.got ? 'rgba(255,150,200,.25)' : 'rgba(255,150,210,.8)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, rr * 1.08, rr * 0.82, 0.2, 0, TAU); ctx.stroke();
      if (!r.got) {
        for (var k = 0; k < 8; k++) {
          var a = time * 1.6 + r.phase + k * (Math.PI / 4);
          ctx.fillStyle = k % 2 ? '#ffe08a' : '#fff';
          ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr * 0.7, 3.4, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.font = '20px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('💫', 0, 0);
      }
      ctx.restore();
    }
  }

  function drawWishClam(ctx) {
    if (!wishClam || !inView(wishClam.x, wishClam.y, 70)) return;
    var c = wishClam;
    var bob = Math.sin(time * 1.8) * 4;
    var open = c.open && (!c.cool || time < c.cool + 1.2);
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    var glow = ctx.createRadialGradient(0, -16, 6, 0, 0, 110);
    glow.addColorStop(0, 'rgba(255,230,160,.6)');
    glow.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e889b8';
    ctx.beginPath(); ctx.ellipse(0, 18, 54, 28, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = open ? '#fff6e0' : '#ffd0e8';
    ctx.beginPath();
    if (open) ctx.ellipse(0, -36, 48, 26, -0.18, 0, TAU);
    else ctx.ellipse(0, 0, 50, 26, -0.08, 0, TAU);
    ctx.fill();
    if (open) {
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      for (var i = 0; i < 5; i++) {
        var a = -Math.PI / 2 + i * TAU / 5;
        var r1 = i % 2 ? 12 : 24;
        ctx.lineTo(Math.cos(a) * r1, -44 + Math.sin(a) * r1);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath(); ctx.arc(-8, -48, 5, 0, TAU); ctx.fill();
    } else {
      ctx.strokeStyle = 'rgba(180,70,110,.4)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 50, 26, -0.08, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      ctx.font = '22px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨', 0, -6);
    }
    ctx.restore();
  }


  function startFireworks() {
    if (fireworks.until > time + 1.5) return;
    fireworks.until = time + 8;
    fireworks.bursts = fireworks.bursts || [];
    if (!save.discoveries.fireworks) discover('fireworks');
    else if (AUD) AUD.chime();
  }
  function stepFireworks(dt) {
    if (time >= fireworks.until) { fireworks.bursts = []; return; }
    if (Math.random() < 3.6 * dt) {
      fireworks.bursts.push({
        x: 500 + Math.random() * 560,
        y: 160 + Math.random() * 300,
        col: pick(['#ff6fa8', '#ffe08a', '#c9a0ff', '#7ad4ff', '#ffb38a', '#7aefc2', '#fff']),
        t: 0,
        life: 1.3 + Math.random() * 0.5,
        n: 14 + ((Math.random() * 8) | 0)
      });
      if (AUD && time > (fireworks.lastChime || 0) + 0.85) {
        AUD.chime();
        fireworks.lastChime = time;
      }
    }
    for (var i = fireworks.bursts.length - 1; i >= 0; i--) {
      fireworks.bursts[i].t += dt;
      if (fireworks.bursts[i].t >= fireworks.bursts[i].life) fireworks.bursts.splice(i, 1);
    }
  }
  function drawFireworkBurst(ctx, b, scale) {
    var u = b.t / b.life;
    var rad = (28 + u * 100) * (scale || 1);
    var a = 1 - u;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.globalAlpha = a;
    for (var i = 0; i < b.n; i++) {
      var ang = (i / b.n) * TAU + u * 0.6;
      var x = Math.cos(ang) * rad, y = Math.sin(ang) * rad * 0.85;
      ctx.fillStyle = b.col;
      if (i % 3 === 0) { heartPath(ctx, x, y, 5 * (scale || 1)); ctx.fill(); }
      else { starPath(ctx, x, y, 4 * (scale || 1), 5); ctx.fill(); }
    }
    ctx.fillStyle = '#fff6c8';
    ctx.beginPath(); ctx.arc(0, 0, 4 * (1 - u) * (scale || 1) + 2, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function drawFireworks(ctx) {
    if (time >= fireworks.until && !(fireworks.bursts && fireworks.bursts.length)) return;
    if (inView(780, 500, 700)) {
      var dusk = ctx.createLinearGradient(400, 80, 400, 780);
      dusk.addColorStop(0, 'rgba(40,20,70,.38)');
      dusk.addColorStop(0.7, 'rgba(40,20,70,.12)');
      dusk.addColorStop(1, 'rgba(40,20,70,0)');
      ctx.fillStyle = dusk;
      ctx.fillRect(400, 80, 900, 720);
    }
    (fireworks.bursts || []).forEach(function (b) { drawFireworkBurst(ctx, b, 1); });
  }
  function drawPalaceLanterns(ctx) {
    [[560, 680], [1080, 680]].forEach(function (p, i) {
      if (!inView(p[0], p[1], 50)) return;
      var bob = Math.sin(time * 2.2 + i) * 3;
      ctx.save();
      ctx.translate(p[0], p[1] + bob);
      ctx.strokeStyle = '#c48a4a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 36); ctx.stroke();
      var g = ctx.createRadialGradient(-4, -8, 2, 0, 0, 22);
      g.addColorStop(0, '#fff6c8');
      g.addColorStop(0.5, i ? '#ffb38a' : '#ff9cc8');
      g.addColorStop(1, 'rgba(255,160,180,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffd1a8';
      ctx.beginPath(); ctx.ellipse(0, 0, 12, 16, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath(); ctx.ellipse(-3, -4, 4, 5, 0, 0, TAU); ctx.fill();
      ctx.restore();
    });
  }
  function drawNightPalaceFireworks(ctx) {
    // distant palace silhouette + tiny fireworks in the night lagoon sky
    if (camX > 1500 || camY + viewH < 1500 || camY > 2000) return;
    ctx.save();
    ctx.translate(640, 1580);
    ctx.fillStyle = 'rgba(40,20,70,.55)';
    ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-70, -30); ctx.lineTo(-50, 10); ctx.lineTo(-20, -80); ctx.lineTo(0, 10); ctx.lineTo(30, -50); ctx.lineTo(50, 10); ctx.lineTo(80, -24); ctx.lineTo(100, 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,200,230,.35)';
    ctx.beginPath(); ctx.ellipse(0, 8, 28, 16, 0, 0, TAU); ctx.fill();
    ctx.restore();
    for (var i = 0; i < 3; i++) {
      var life = 1.6;
      var tt = (time * 0.7 + i * 0.55) % life;
      drawFireworkBurst(ctx, { x: 520 + i * 120, y: 1520 + Math.sin(time + i) * 16, col: ['#ff9cc8', '#ffe08a', '#c9a0ff'][i], t: tt, life: life, n: 8 }, 0.55);
    }
  }

  /* ---------- scenery ---------- */
  function drawCoral(ctx, d) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot || 0);
    var cols = d.pal || ['#ff7ab6', '#c9a0ff', '#7ad4d0'];
    for (var i = 0; i < (d.arms || 5); i++) {
      var a = -Math.PI / 2 + (i - (d.arms || 5) / 2) * 0.35;
      ctx.strokeStyle = cols[i % cols.length];
      ctx.lineWidth = d.s * 0.18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      var len = d.s * (0.7 + (i % 3) * 0.15);
      ctx.bezierCurveTo(Math.cos(a) * len * 0.3, -len * 0.35, Math.cos(a) * len * 0.8, -len * 0.7, Math.cos(a) * len, -len);
      ctx.stroke();
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath(); ctx.arc(Math.cos(a) * len, -len, d.s * 0.1, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  function drawFan(ctx, d) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.fillStyle = d.col || '#ff9cc8';
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-d.s * 0.7, -d.s * 0.2, -d.s * 0.9, -d.s, 0, -d.s);
    ctx.bezierCurveTo(d.s * 0.9, -d.s, d.s * 0.7, -d.s * 0.2, 0, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.lineWidth = 1;
    for (var i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(i * d.s * 0.12, -d.s * 0.5, i * d.s * 0.08, -d.s * 0.9);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function drawKelp(ctx, d, t) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.strokeStyle = d.col || '#2f8a6a';
    ctx.lineWidth = d.w || 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    var h = d.s;
    for (var i = 1; i <= 6; i++) {
      var u = i / 6;
      var x = Math.sin(t * 0.8 + d.phase + u * 3) * (8 + u * 16);
      ctx.lineTo(x, -h * u);
    }
    ctx.stroke();
    // leaves
    ctx.fillStyle = d.col2 || '#4cbf88';
    for (var i = 1; i <= 5; i++) {
      var u = i / 6, x = Math.sin(t * 0.8 + d.phase + u * 3) * (8 + u * 16), y = -h * u;
      ctx.beginPath();
      ctx.ellipse(x + 10, y, 12, 5, 0.4, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawRock(ctx, d) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot || 0);
    var s = d.s || 18, seed = d.seed || 1;
    var g = ctx.createRadialGradient(-s * 0.25, -s * 0.2, 2, 0, 0, s);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.35, d.col || '#f7c6d8');
    g.addColorStop(1, shade(d.col || '#f7c6d8', -0.18));
    ctx.fillStyle = g;
    ctx.globalAlpha = d.glass ? 0.88 : 1;
    ctx.beginPath();
    var n = 7;
    for (var i = 0; i <= n; i++) {
      var a = i / n * TAU;
      var wob = 0.75 + 0.25 * Math.sin(a * 3 + seed * 1.7);
      var rx = Math.cos(a) * s * wob, ry = Math.sin(a) * s * 0.62 * wob;
      if (i) ctx.lineTo(rx, ry); else ctx.moveTo(rx, ry);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(-s * 0.22, -s * 0.18, s * 0.28, s * 0.12, -0.4, 0, TAU); ctx.fill();
    if (d.glass) {
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath(); ctx.arc(s * 0.15, -s * 0.05, 1.8, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  function drawShellDecor(ctx, d) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot || 0);
    ctx.fillStyle = d.col || '#ffe0f0';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-d.s, -d.s * 0.2, -d.s * 0.2, -d.s, d.s * 0.2, -d.s * 0.85);
    ctx.bezierCurveTo(d.s, -d.s * 0.2, d.s * 0.4, 0.1, 0, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,120,160,.35)';
    ctx.lineWidth = 1;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo((i - 2) * d.s * 0.15, -d.s * 0.4, (i - 2) * d.s * 0.08, -d.s * 0.75);
      ctx.stroke();
    }
    if ((d.s || 10) > 12) kawaiiFace(ctx, 0, -d.s * 0.35, Math.max(3.5, d.s * 0.22), time, d.x || 0);
    ctx.restore();
  }
  function drawChest(ctx, d, t) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.fillStyle = '#c9893a';
    ctx.beginPath();
    var x=-36,y=-8,w=72,h=36,r=6;
    ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
    ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e0a84a';
    ctx.beginPath();
    if (d.open) {
      ctx.ellipse(0, -36, 36, 16, -0.6, Math.PI, 0);
    } else {
      ctx.ellipse(0, -8, 36, 16, 0, Math.PI, 0);
    }
    ctx.fill();
    ctx.fillStyle = '#ffd56a';
    ctx.fillRect(-4, 2, 8, 18);
    ctx.beginPath(); ctx.arc(0, 2, 6, 0, TAU); ctx.fill();
    // glow pearls
    for (var i = 0; i < 5; i++) {
      var a = t * 0.8 + i * 1.2;
      ctx.fillStyle = pickGlow(i);
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.arc(Math.sin(a) * 20, -28 - (i % 3) * 6 - Math.sin(t + i) * 3, 4, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function pickGlow(i) { return ['#ff9cc8', '#ffe08a', '#c9a0ff', '#7ad4d0', '#fff'][i % 5]; }

  function ensureEnvCanvases() {
    if (farCvs) return;
    farCvs = D.createElement('canvas');
    farCvs.width = 1024; farCvs.height = 512;
    var fx = farCvs.getContext('2d');
    fx.clearRect(0, 0, 1024, 512);
    var R = mulberry(21);
    for (var i = 0; i < 28; i++) {
      var x = R() * 1024, h = 120 + R() * 280, w = 10 + R() * 16;
      fx.strokeStyle = 'rgba(20,60,80,' + (0.22 + R() * 0.2) + ')';
      fx.lineWidth = w;
      fx.lineCap = 'round';
      fx.beginPath();
      fx.moveTo(x, 512);
      var mid = x + (R() - 0.5) * 40;
      fx.bezierCurveTo(mid, 512 - h * 0.4, mid + (R() - 0.5) * 30, 512 - h * 0.75, x + (R() - 0.5) * 20, 512 - h);
      fx.stroke();
    }
    sandCvs = D.createElement('canvas');
    sandCvs.width = 2048; sandCvs.height = 220;
    var sx = sandCvs.getContext('2d');
    var sg = sx.createLinearGradient(0, 0, 0, 220);
    sg.addColorStop(0, 'rgba(236,214,150,0)');
    sg.addColorStop(0.25, 'rgba(236,214,150,.95)');
    sg.addColorStop(1, '#d4b86a');
    sx.fillStyle = sg;
    sx.beginPath();
    sx.moveTo(0, 80);
    for (var i = 0; i <= 32; i++) {
      var x = i * 64;
      sx.quadraticCurveTo(x + 32, 50 + ((i % 2) ? 28 : 4), x + 64, 80);
    }
    sx.lineTo(2048, 220); sx.lineTo(0, 220); sx.closePath(); sx.fill();
    var cols = ['#ffe0f0', '#fff4d0', '#ffb38a', '#e0f0ff', '#f0e0ff'];
    for (var i = 0; i < 22; i++) {
      var x = 40 + (i * 93) % 2000, y = 110 + (i * 17) % 70, s = 10 + (i % 5) * 3;
      sx.fillStyle = cols[i % cols.length];
      sx.beginPath();
      sx.moveTo(x, y);
      sx.bezierCurveTo(x - s, y - 2, x - s * 0.2, y - s, x + 2, y - s * 0.8);
      sx.bezierCurveTo(x + s, y - 2, x + s * 0.3, y, x, y);
      sx.fill();
    }
    for (var i = 0; i < 8; i++) {
      var x = 120 + i * 240, y = 140 + (i % 3) * 16;
      sx.fillStyle = '#ff9a6a';
      sx.save(); sx.translate(x, y);
      sx.beginPath();
      for (var k = 0; k < 10; k++) {
        var a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 5 : 11;
        if (k) sx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else sx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      sx.closePath(); sx.fill();
      // tiny sleepy smile so the sand feels friendly
      sx.fillStyle = '#3a2a60';
      sx.beginPath(); sx.arc(-3, -1, 1.2, 0, TAU); sx.arc(3, -1, 1.2, 0, TAU); sx.fill();
      sx.strokeStyle = '#c2185b'; sx.lineWidth = 1; sx.lineCap = 'round';
      sx.beginPath(); sx.arc(0, 2, 2.4, 0.2, Math.PI - 0.2); sx.stroke();
      sx.restore();
    }
  }

  function drawSpiralShell(ctx, x, y, r, col, col2, t, spin) {
    var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.35, col);
    g.addColorStop(1, col2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,60,110,.28)';
    ctx.lineWidth = Math.max(1.2, r * 0.08);
    ctx.beginPath();
    var turns = 3.2;
    for (var i = 0; i <= 40; i++) {
      var u = i / 40, a = u * turns * TAU + (spin || 0), rr = r * (0.15 + u * 0.82);
      var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.92;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(x - r * 0.28, y - r * 0.3, r * 0.22, r * 0.14, -0.4, 0, TAU); ctx.fill();
  }

  function drawCastle(ctx, t) {
    var x = 780, y = 760;
    ctx.save();
    ctx.translate(x, y);
    // grand glow
    var glow = ctx.createRadialGradient(0, -80, 40, 0, -40, 460);
    glow.addColorStop(0, 'rgba(255,220,160,.45)');
    glow.addColorStop(0.4, 'rgba(255,170,210,.22)');
    glow.addColorStop(1, 'rgba(255,170,220,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -40, 460, 0, TAU); ctx.fill();
    // glowing coral garden at the base
    [[-210, 88, '#ff8ec4'], [-160, 100, '#ffe08a'], [170, 96, '#c9a0ff'], [220, 88, '#7aefc2'], [-40, 108, '#ffb38a'], [40, 110, '#ff9cc8']].forEach(function (c, i) {
      var pulse = 0.75 + 0.25 * Math.sin(t * 2 + i);
      ctx.globalAlpha = 0.55 + 0.35 * pulse;
      ctx.fillStyle = c[2];
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = -Math.PI / 2 + k * TAU / 6;
        ctx.ellipse(c[0] + Math.cos(a) * 10, c[1] + Math.sin(a) * 8, 7, 11 * pulse, a, 0, TAU);
      }
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,210,.7)';
      ctx.beginPath(); ctx.arc(c[0], c[1], 3.5, 0, TAU); ctx.fill();
    });
    ctx.globalAlpha = 1;
    // sandy mound
    ctx.fillStyle = '#ecd696';
    ctx.beginPath(); ctx.ellipse(0, 100, 280, 62, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,230,.35)';
    ctx.beginPath(); ctx.ellipse(-50, 88, 90, 18, -0.1, 0, TAU); ctx.fill();

    function goldSpire(sx, sy, h, w, domeCol, domeCol2, spin) {
      var g = ctx.createLinearGradient(sx, sy - h, sx, sy + 20);
      g.addColorStop(0, '#ffe9a0');
      g.addColorStop(0.5, '#f0c45a');
      g.addColorStop(1, '#e89840');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(sx - w, sy + 16);
      ctx.lineTo(sx - w * 0.55, sy - h * 0.72);
      ctx.lineTo(sx, sy - h);
      ctx.lineTo(sx + w * 0.55, sy - h * 0.72);
      ctx.lineTo(sx + w, sy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,220,.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      drawSpiralShell(ctx, sx, sy - h + 6, w * 0.72, domeCol, domeCol2, t, spin || 0);
      // pearl tip
      var pg = ctx.createRadialGradient(sx - 3, sy - h - w * 0.7 - 3, 1, sx, sy - h - w * 0.7, 8);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#ffe08a');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(sx, sy - h - w * 0.7, 7, 0, TAU); ctx.fill();
    }

    // side coral towers
    goldSpire(-200, 40, 210, 36, '#ffd0ea', '#e070b0', -0.2);
    goldSpire(200, 50, 200, 34, '#e8d0ff', '#b070d0', 0.25);
    goldSpire(-120, 30, 270, 30, '#ffe9a0', '#ffb0d0', 0.1);
    goldSpire(120, 28, 290, 32, '#ffe08a', '#ff8ec4', -0.15);
    // tall central spire
    goldSpire(0, 10, 360, 44, '#fff4c8', '#f0c45a', 0.05);

    // main keep — shell-pink hall with gold trim
    var keep = ctx.createLinearGradient(0, -160, 0, 100);
    keep.addColorStop(0, '#fff0fa');
    keep.addColorStop(0.45, '#ffb3dc');
    keep.addColorStop(1, '#f080c0');
    ctx.fillStyle = keep;
    ctx.beginPath();
    ctx.moveTo(-150, 96);
    ctx.lineTo(-150, -40);
    for (var i = 0; i <= 10; i++) {
      var a = Math.PI + i * Math.PI / 10;
      ctx.lineTo(Math.cos(a) * 160, -40 + Math.sin(a) * 150);
    }
    ctx.lineTo(150, 96);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,140,.7)';
    ctx.lineWidth = 5;
    ctx.stroke();
    // scallop ribs
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    ctx.lineWidth = 3;
    for (var i = 1; i < 10; i++) {
      var a = Math.PI + i * Math.PI / 10;
      ctx.beginPath();
      ctx.moveTo(0, 80);
      ctx.quadraticCurveTo(Math.cos(a) * 50, -10, Math.cos(a) * 150, -40 + Math.sin(a) * 140);
      ctx.stroke();
    }
    // connecting stems
    ctx.fillStyle = '#f0c45a';
    ctx.fillRect(-212, 10, 22, 90);
    ctx.fillRect(190, 16, 22, 86);
    ctx.fillStyle = '#ffb0d8';
    ctx.fillRect(-132, -40, 20, 130);
    ctx.fillRect(112, -50, 20, 140);

    // shimmering arched windows
    function archWin(wx, wy, wr, glowOn) {
      var lg = ctx.createLinearGradient(wx, wy - wr, wx, wy + wr);
      lg.addColorStop(0, 'rgba(255,255,210,1)');
      lg.addColorStop(1, glowOn ? 'rgba(255,210,120,.95)' : 'rgba(255,230,160,.85)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(wx - wr, wy + wr * 0.9);
      ctx.lineTo(wx - wr, wy);
      ctx.quadraticCurveTo(wx, wy - wr * 1.6, wx + wr, wy);
      ctx.lineTo(wx + wr, wy + wr * 0.9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(240,180,80,.7)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (glowOn) {
        ctx.fillStyle = 'rgba(255,240,180,' + (0.25 + 0.2 * Math.sin(t * 2 + wx)) + ')';
        ctx.beginPath(); ctx.arc(wx, wy, wr * 1.3, 0, TAU); ctx.fill();
      }
    }
    [[-80, -10, 14], [80, -10, 14], [0, -70, 16], [-80, 40, 13], [80, 40, 13], [-40, -40, 10], [40, -40, 10]].forEach(function (w, i) {
      archWin(w[0], w[1], w[2], i % 2 === 0);
    });

    // grand shell door — obvious and tappable
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath();
    ctx.moveTo(-36, 96); ctx.lineTo(-36, 28); ctx.quadraticCurveTo(0, -8, 36, 28); ctx.lineTo(36, 96);
    ctx.fill();
    ctx.strokeStyle = '#e89840';
    ctx.lineWidth = 4;
    ctx.stroke();
    // inner door panels
    ctx.fillStyle = '#ffd56a';
    ctx.beginPath();
    ctx.moveTo(-28, 96); ctx.lineTo(-28, 34); ctx.quadraticCurveTo(0, 6, 28, 34); ctx.lineTo(28, 96);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,230,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 96); ctx.stroke();
    // pearl handles
    var hg = ctx.createRadialGradient(12, 62, 1, 16, 64, 7);
    hg.addColorStop(0, '#fff'); hg.addColorStop(1, '#ffd0ea');
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(16, 64, 6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-16, 64, 6, 0, TAU); ctx.fill();
    // tiny hearts on the door so it invites you in
    ctx.fillStyle = 'rgba(255,110,160,.7)';
    heartPath(ctx, 0, 44, 5); ctx.fill();

    // pearls along the ridge
    [[-70, -120], [-40, -155], [40, -155], [70, -120], [-200, -178], [200, -158], [0, -354], [-120, -248], [120, -270]].forEach(function (p, i) {
      var pg = ctx.createRadialGradient(p[0] - 3, p[1] - 3, 1, p[0], p[1], 10);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, i % 2 ? '#ffe08a' : '#ffd0f0');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(p[0], p[1], 8 + (i === 6 ? 5 : 0), 0, TAU); ctx.fill();
    });

    // shimmer sparkles
    ctx.fillStyle = 'rgba(255,255,230,.95)';
    for (var i = 0; i < 18; i++) {
      var a = t * 0.7 + i * 0.7;
      var sx = Math.sin(a) * 200, sy = -60 - (i * 24) % 280 + Math.cos(a * 1.3) * 10;
      starPath(ctx, sx, sy, 3 + (i % 3), 4); ctx.fill();
    }
    ctx.restore();
  }

  function drawLightRays(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    var x0 = camX, x1 = camX + viewW;
    for (var i = 0; i < 8; i++) {
      var x = ((200 + i * 520 + Math.sin(time * 0.15 + i) * 40 - x0) % (viewW + 400) + viewW + 400) % (viewW + 400) + x0 - 200;
      var sway = Math.sin(time * 0.2 + i * 0.7) * 70;
      ctx.fillStyle = 'rgba(255,255,230,' + (0.045 + (i % 2) * 0.02) + ')';
      ctx.beginPath();
      ctx.moveTo(x, Math.max(0, camY - 10));
      ctx.lineTo(x + 70 + sway, camY + viewH + 10);
      ctx.lineTo(x + 180 + sway, camY + viewH + 10);
      ctx.lineTo(x + 80, Math.max(0, camY - 10));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWater(ctx) {
    ensureEnvCanvases();
    var g = ctx.createLinearGradient(0, 0, 0, WH);
    g.addColorStop(0, '#dff8ff');
    g.addColorStop(0.08, '#b8f0ff');
    g.addColorStop(0.22, '#7ad8ef');
    g.addColorStop(0.42, '#3eb8d6');
    g.addColorStop(0.68, '#2a7eb8');
    g.addColorStop(0.85, '#3550a0');
    g.addColorStop(1, '#2a2a6a');
    ctx.fillStyle = g;
    ctx.fillRect(camX - 20, camY - 20, viewW + 40, viewH + 40);
    // sunny shallows gold
    var sh = ctx.createLinearGradient(0, 0, 0, 620);
    sh.addColorStop(0, 'rgba(255,230,140,.28)');
    sh.addColorStop(1, 'rgba(255,230,140,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(camX - 20, 0, viewW + 40, 620);
    // pink wash near castle
    var cg = ctx.createRadialGradient(780, 700, 40, 780, 700, 620);
    cg.addColorStop(0, 'rgba(255,160,210,.32)');
    cg.addColorStop(1, 'rgba(255,160,210,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(780 - 620, 700 - 620, 1240, 1240);
    // teal wash in kelp
    var kg = ctx.createRadialGradient(3500, 1400, 40, 3500, 1400, 550);
    kg.addColorStop(0, 'rgba(80,200,160,.22)');
    kg.addColorStop(1, 'rgba(80,200,160,0)');
    ctx.fillStyle = kg;
    ctx.fillRect(3500 - 550, 1400 - 550, 1100, 1100);
    // night-sky lagoon
    var jg = ctx.createRadialGradient(700, 2100, 40, 700, 2100, 700);
    jg.addColorStop(0, 'rgba(40,20,90,.45)');
    jg.addColorStop(0.55, 'rgba(80,40,140,.22)');
    jg.addColorStop(1, 'rgba(80,40,140,0)');
    ctx.fillStyle = jg;
    ctx.fillRect(700 - 700, 2100 - 700, 1400, 1400);
    // carnival wash — warmer and more festive
    var cw = ctx.createRadialGradient(2750, 1950, 40, 2750, 1950, 560);
    cw.addColorStop(0, 'rgba(255,170,210,.38)');
    cw.addColorStop(0.45, 'rgba(255,200,140,.16)');
    cw.addColorStop(1, 'rgba(255,140,200,0)');
    ctx.fillStyle = cw;
    ctx.fillRect(2750 - 560, 1950 - 560, 1120, 1120);
    // far parallax silhouettes
    var px = camX * 0.35, py = camY * 0.2;
    ctx.globalAlpha = 0.85;
    ctx.drawImage(farCvs, 0, 0, 1024, 512, camX - (px % 1024) - 1024, WH - 980 - py * 0.1, 1024, 560);
    ctx.drawImage(farCvs, 0, 0, 1024, 512, camX - (px % 1024), WH - 980 - py * 0.1, 1024, 560);
    ctx.drawImage(farCvs, 0, 0, 1024, 512, camX - (px % 1024) + 1024, WH - 980 - py * 0.1, 1024, 560);
    ctx.globalAlpha = 1;
  }

  function drawNightStars(ctx) {
    // only when the night lagoon is on screen
    if (camX > 1500 || camY + viewH < 1500 || camY > 2700) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 36; i++) {
      var x = 200 + (i * 173) % 1100, y = 1700 + (i * 97) % 900;
      if (!inView(x, y, 10)) continue;
      var a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 1.6 + i));
      ctx.fillStyle = 'rgba(255,230,255,' + a + ')';
      starPath(ctx, x, y, 2 + (i % 3), 4); ctx.fill();
    }
    ctx.restore();
  }

  function drawSandFloor(ctx) {
    if (camY + viewH < WH - 260) return;
    ensureEnvCanvases();
    var y = WH - 200;
    var ox = camX * 0.85;
    ctx.drawImage(sandCvs, 0, 0, 2048, 220, -(ox % 2048) - 2048, y, 2048, 220);
    ctx.drawImage(sandCvs, 0, 0, 2048, 220, -(ox % 2048), y, 2048, 220);
    ctx.drawImage(sandCvs, 0, 0, 2048, 220, -(ox % 2048) + 2048, y, 2048, 220);
  }

  function drawCaustics(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(200,240,255,.05)';
    ctx.lineWidth = 2;
    var ox = camX, oy = camY;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      var y = oy + (i * 160 + time * 14) % (viewH + 100) - 40;
      for (var x = 0; x <= viewW + 40; x += 28) {
        var yy = y + Math.sin(x * 0.015 + time * 0.55 + i) * 11;
        if (x === 0) ctx.moveTo(ox + x, yy); else ctx.lineTo(ox + x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAmbientBubbles(ctx) {
    for (var i = 0; i < 32; i++) {
      var bx = (i * 157 + 40) % WW;
      var by = (WH - ((time * 22 + i * 97) % (WH + 80)));
      if (bx < camX - 20 || bx > camX + viewW + 20 || by < camY - 20 || by > camY + viewH + 20) continue;
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.28 + (i % 3) * 0.12) + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(bx, by, 3 + (i % 5), 0, TAU);
      ctx.stroke();
    }
  }

  function drawForegroundKelp(ctx) {
    // a few near-camera stems for depth, cheap
    var Rseeds = [90, 420, 800, 1100];
    for (var i = 0; i < Rseeds.length; i++) {
      var x = ((Rseeds[i] + camX * 1.15) % (viewW + 200)) + camX - 80;
      var y = camY + viewH + 10;
      if (y < WH - 400) continue;
      ctx.strokeStyle = 'rgba(20,90,70,.45)';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      var h = 160 + (i % 3) * 40;
      ctx.bezierCurveTo(x + Math.sin(time * 0.8 + i) * 20, y - h * 0.4, x - Math.sin(time * 0.9 + i) * 24, y - h * 0.75, x + Math.sin(time * 0.7 + i) * 12, y - h);
      ctx.stroke();
    }
  }

  /* ---------- world gen ---------- */
  function buildWorld() {
    var R = mulberry(7);
    decor = [];
    function add(kind, x, y, extra) {
      var d = Object.assign({ kind: kind, x: x, y: y }, extra || {});
      decor.push(d);
    }
    // coral reef around start
    for (var i = 0; i < 28; i++) {
      add('coral', 1600 + R() * 900, 1000 + R() * 600, {
        s: 28 + R() * 36, rot: (R() - 0.5) * 0.3, arms: 4 + (R() * 4) | 0,
        pal: [['#ff7ab6', '#c9a0ff', '#7ad4d0'], ['#ffe08a', '#ff9cc8', '#fff'], ['#ffb38a', '#ff7ab6', '#c9a0ff']][(R() * 3) | 0]
      });
    }
    for (var i = 0; i < 16; i++) add('fan', 1500 + R() * 1100, 1100 + R() * 700, { s: 24 + R() * 28, col: ['#ff9cc8', '#c9a0ff', '#7ad4d0', '#ffe08a'][(R() * 4) | 0] });
    // kelp forest
    for (var i = 0; i < 22; i++) add('kelp', 3200 + R() * 700, 1100 + R() * 800, { s: 140 + R() * 220, w: 7 + R() * 6, phase: R() * 10, col: R() > 0.5 ? '#2f8a6a' : '#3aaa7a', col2: '#5ed09a' });
    // sea-glass / pastel coral stones (keep the carnival and palace lawn clear)
    var rockCols = ['#f7c6d8', '#c9f0e6', '#e6d4ff', '#ffe6b3', '#c8e6ff', '#ffd4c4', '#d8f0c8', '#ffd0ea'];
    var nRocks = 0, guard = 0;
    while (nRocks < 18 && guard < 90) {
      guard++;
      var rx = 200 + R() * (WW - 400), ry = 400 + R() * (WH - 500);
      if (dist(rx, ry, 2750, 1950) < 540) continue;
      if (dist(rx, ry, 780, 760) < 300) continue;
      add('rock', rx, ry, { s: 14 + R() * 24, col: rockCols[nRocks % rockCols.length], glass: R() > 0.4, rot: R() * TAU, seed: nRocks + 3 });
      nRocks++;
    }
    for (var i = 0; i < 36; i++) add('shell', 200 + R() * (WW - 400), 400 + R() * (WH - 500), { s: 10 + R() * 16, rot: R() * TAU, col: ['#ffe0f0', '#fff4d0', '#e0f0ff', '#f0e0ff'][(R() * 4) | 0] });
    add('chest', 2080, 2280, {});
    add('castle', 780, 760, {});

    // fish schools
    schools = [];
    for (var s = 0; s < 8; s++) {
      var sch = { x: 400 + R() * 3400, y: 300 + R() * 2000, vx: (R() * 2 - 1) * 18, vy: (R() - 0.5) * 6, col: ['#ff9cc8', '#ffe08a', '#7ad4d0', '#c9a0ff', '#ffb38a'][s % 5], fish: [] };
      for (var f = 0; f < 7; f++) sch.fish.push({ ox: (R() - 0.5) * 50, oy: (R() - 0.5) * 28, ph: R() * 10, hx: 0, hy: 0 });
      schools.push(sch);
    }
    // a pink school right by the palace so the first minute feels alive
    var startSch = { x: 1280, y: 760, vx: 22, vy: 4, col: '#ff9cc8', fish: [] };
    for (var f = 0; f < 8; f++) startSch.fish.push({ ox: (R() - 0.5) * 50, oy: (R() - 0.5) * 28, ph: R() * 10, hx: 0, hy: 0 });
    schools.push(startSch);

    // pearls 1-10
    var pspots = [
      [1160, 680], [2400, 1000], [2600, 1400], [1800, 1600], [2200, 1800],
      [1200, 1200], [3000, 900], [3400, 1700], [900, 1600], [2500, 2200]
    ];
    pearls = pspots.map(function (p, i) {
      return { n: i + 1, x: p[0], y: p[1], got: save.pearls.indexOf(i + 1) >= 0, phase: i };
    });
    // letter shells A-Z
    var lspots = [
      [1000, 900, 'A'], [1600, 700, 'B'], [2300, 600, 'C'], [3000, 700, 'D'], [3700, 1000, 'E'],
      [600, 1400, 'F'], [1500, 2000, 'G'], [2700, 2000, 'H'], [3600, 2300, 'I'], [1100, 2300, 'J'],
      [520, 520, 'K'], [2000, 350, 'L'], [2800, 400, 'M'], [3500, 500, 'N'], [500, 1800, 'O'],
      [900, 2300, 'P'], [400, 2480, 'Q'], [2500, 1700, 'R'], [2900, 2000, 'S'], [3100, 2300, 'T'],
      [1800, 2400, 'U'], [1400, 1500, 'V'], [3200, 800, 'W'], [600, 800, 'X'], [4000, 1600, 'Y'], [2200, 500, 'Z']
    ];
    letters = lspots.map(function (p, i) {
      return { L: p[2], x: p[0], y: p[1], got: !!save.letters[p[2]], phase: i };
    });

    // toys / discoveries
    clams = [
      { x: 920, y: 820, open: !!save.discoveries.clam0, id: 'clam0' },
      { x: 1120, y: 860, open: !!save.discoveries.clam1, id: 'clam1' },
      { x: 1240, y: 740, open: !!save.discoveries.clam2, id: 'clam2' },
      { x: 1900, y: 1100, open: !!save.discoveries.clam3, id: 'clam3' },
      { x: 2600, y: 1300, open: !!save.discoveries.clam4, id: 'clam4' },
      { x: 3400, y: 1600, open: !!save.discoveries.clam5, id: 'clam5' },
      { x: 700, y: 1900, open: !!save.discoveries.clam6, id: 'clam6' },
      { x: 2750, y: 2000, open: !!save.discoveries.clam7, id: 'clam7' },
      { x: 2100, y: 400, open: !!save.discoveries.clam8, id: 'clam8' },
      { x: 3600, y: 700, open: !!save.discoveries.clam9, id: 'clam9' }
    ];
    currents = [
      { pts: [[1180, 780], [1500, 820], [1850, 900], [2200, 1000], [2500, 1100]] },
      { pts: [[3000, 600], [3200, 500], [3500, 520], [3800, 600]] },
      { pts: [[900, 1800], [1100, 2000], [1300, 2200], [1500, 2300]] }
    ];
    boings = [
      { x: 1080, y: 620, r: 28, t: 0 },
      { x: 1320, y: 680, r: 24, t: 1.2 },
      { x: 960, y: 980, r: 26, t: 0.6 },
      { x: 2000, y: 400, r: 30, t: 0.3 },
      { x: 2400, y: 450, r: 22, t: 1.5 },
      { x: 2700, y: 1850, r: 32, t: 0.2 },
      { x: 2550, y: 2050, r: 36, t: 0.8 },
      { x: 2900, y: 1950, r: 28, t: 1.1 },
      { x: 800, y: 2100, r: 26, t: 0.4 },
      { x: 3300, y: 1200, r: 24, t: 0.9 }
    ];
    chestToy = { x: 2080, y: 2280, open: !!save.discoveries.chest };
    grotto = { x: 420, y: 2280, found: !!save.discoveries.grotto };
    carnival = {
      x: 2750, y: 1950, found: !!save.discoveries.carnival,
      slide: [[2640, 1680], [2720, 1740], [2820, 1780], [2900, 1860], [2880, 1980], [2760, 2080], [2680, 2160], [2780, 2240], [2900, 2280]],
      tramp: { x: 2500, y: 2080, r: 52 },
      carousel: { x: 3040, y: 1880, r: 78 },
      tent: { x: 2720, y: 1680 }
    };
    // carnival decor
    add('fan', 2460, 2200, { s: 40, col: '#ff9cc8' });
    add('fan', 2920, 2160, { s: 36, col: '#ffe08a' });
    add('fan', 2620, 2260, { s: 44, col: '#c9a0ff' });
    add('coral', 2380, 2160, { s: 40, arms: 6, pal: ['#ff7ab6', '#ffe08a', '#c9a0ff'] });

    bubbleRings = [
      { x: 1420, y: 1080, r: 46 },
      { x: 1540, y: 1180, r: 52 },
      { x: 1660, y: 1260, r: 48 },
      { x: 1780, y: 1360, r: 54 },
      { x: 1900, y: 1480, r: 46 }
    ].map(function (r, i) {
      r.got = false;
      r.phase = i * 0.8;
      r.hideUntil = 0;
      return r;
    });
    wishClam = { x: 3020, y: 980, open: !!save.discoveries.wish, cool: 0 };

    // daily visitor near the castle
    var day = '';
    try { day = new Date().toISOString().slice(0, 10); } catch (e) { day = 'x'; }
    var guests = [
      { id: 'guest', kind: 'star', name: 'Twinkle', emoji: '⭐', bubble: '✨' },
      { id: 'guest', kind: 'seal', name: 'Nuzzle', emoji: '🦭', bubble: '💙' },
      { id: 'guest', kind: 'crab', name: 'Pebble', emoji: '🦀', bubble: '🧡' },
      { id: 'guest', kind: 'narwhal', name: 'Nori', emoji: '🦄', bubble: '💜' }
    ];
    var gi = 0;
    for (var ci = 0; ci < day.length; ci++) gi += day.charCodeAt(ci);
    visitor = Object.assign({ x: 1760, y: 680, homeX: 1760, homeY: 680, scale: 1, flip: 1, pose: 'idle', phase: 2, lines: ['hi_zoe', 'play', 'pretty'], acts: ['hug', 'dance', 'follow'], visited: !!save.friends.guest, lastGreet: 0, waveUntil: 0, custom: DEFAULT_CUSTOM }, guests[gi % guests.length]);

    npcs = FRIENDS.map(function (f) {
      return {
        id: f.id, kind: f.kind, name: f.name, emoji: f.emoji,
        x: f.x, y: f.y, homeX: f.x, homeY: f.y,
        vx: 0, vy: 0, flip: 1, scale: f.scale, custom: f.custom,
        lines: f.lines, acts: f.acts, bubble: f.bubble,
        pose: 'idle', phase: Math.random() * 10, visited: !!save.friends[f.id],
        lastGreet: 0, waveUntil: 0
      };
    });
    if (visitor) npcs.push(visitor);
    followers = (save.parade || []).slice();
    npcs.forEach(function (n) { if (followers.indexOf(n.id) >= 0) n.following = true; });
  }

  function drawSchool(ctx, sch) {
    sch.x += sch.vx * 0.016;
    sch.y += sch.vy * 0.016;
    if (sch.x < 200 || sch.x > WW - 200) sch.vx *= -1;
    if (sch.y < 200 || sch.y > WH - 200) sch.vy *= -1;
    if (player && dist(player.x, player.y, sch.x, sch.y) < 90) {
      sch.scatter = time + 1.15;
    }
    var scattering = sch.scatter && time < sch.scatter;
    var flip = sch.vx >= 0 ? 1 : -1;
    ctx.fillStyle = sch.col;
    for (var i = 0; i < sch.fish.length; i++) {
      var f = sch.fish[i];
      if (scattering) {
        var ang = f.ph + time * 6;
        f.hx = lerp(f.hx || 0, Math.cos(ang) * 46, 0.12);
        f.hy = lerp(f.hy || 0, Math.sin(ang) * 34, 0.12);
      } else {
        f.hx = lerp(f.hx || 0, 0, 0.06);
        f.hy = lerp(f.hy || 0, 0, 0.06);
      }
      var x = sch.x + f.ox + f.hx + Math.sin(time * 2 + f.ph) * 6;
      var y = sch.y + f.oy + f.hy + Math.cos(time * 2.2 + f.ph) * 4;
      if (x < camX - 20 || x > camX + viewW + 20 || y < camY - 20 || y > camY + viewH + 20) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip, 1);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 3.5, 0, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, 0); ctx.lineTo(-12, -4); ctx.lineTo(-12, 4); ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawFunGem(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, -14); ctx.lineTo(12, -2); ctx.lineTo(0, 14); ctx.lineTo(-12, -2);
    ctx.closePath();
    var g = ctx.createLinearGradient(0, -14, 0, 14);
    g.addColorStop(0, '#fff'); g.addColorStop(0.4, '#c9a0ff'); g.addColorStop(1, '#7b4dff');
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(5, -2); ctx.lineTo(0, 0); ctx.lineTo(-5, -2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function drawFunHeart(ctx, x, y, s, fill) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 16, s / 16);
    ctx.beginPath(); ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-16, -4, -9, -17, 0, -8);
    ctx.bezierCurveTo(9, -17, 16, -4, 0, 6);
    ctx.closePath(); ctx.fillStyle = fill || '#ff5fa8'; ctx.fill(); ctx.restore();
  }
  function drawFunSparkle(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? s * 0.45 : s;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fillStyle = '#ffe066'; ctx.fill();
    ctx.fillStyle = '#fff8c0'; ctx.beginPath(); ctx.arc(-2, -2, s * 0.28, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function drawPearl(ctx, p) {
    if (p.got) return;
    var bob = Math.sin(time * 2 + p.phase) * 6;
    var x = p.x, y = p.y + bob;
    var kind = (p.n - 1) % 3;
    ctx.fillStyle = 'rgba(255,160,200,'.concat(0.18 + Math.sin(time * 3 + p.phase) * 0.08, ')');
    ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.fill();
    if (kind === 0) {
      var g = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 14);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.4, '#ffd1ea');
      g.addColorStop(1, '#ff6fa8');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath(); ctx.arc(x - 3, y - 4, 3.2, 0, TAU); ctx.fill();
    } else if (kind === 1) {
      drawFunHeart(ctx, x, y, 22, '#ff5fa8');
    } else {
      drawFunGem(ctx, x, y, 1.05);
    }
  }

  function drawLetterShell(ctx, L) {
    if (L.got) return;
    var bob = Math.sin(time * 1.8 + L.phase) * 5;
    var kind = (L.phase || 0) % 3;
    ctx.save();
    ctx.translate(L.x, L.y + bob);
    ctx.rotate(Math.sin(time * 0.6 + L.phase) * 0.15);
    ctx.fillStyle = kind === 0 ? '#fff4d8' : kind === 1 ? '#ffe0ef' : '#e8dcff';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-18, 6, -16, -16, 0, -20);
    ctx.bezierCurveTo(16, -16, 18, 6, 0, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,150,80,.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    if (kind === 0) drawFunSparkle(ctx, 0, -2, 9, time * 0.8 + L.phase);
    else if (kind === 1) drawFunHeart(ctx, 0, -1, 14, '#ff5fa8');
    else drawFunGem(ctx, 0, -1, 0.72);
    ctx.restore();
  }

  function inView(x, y, m) {
    m = m || 80;
    return x > camX - m && x < camX + viewW + m && y > camY - m && y < camY + viewH + m;
  }

  function drawClam(ctx, c) {
    var bob = Math.sin(time * 2 + (c.x || 0)) * 3;
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    ctx.fillStyle = '#e89ab8';
    ctx.beginPath();
    ctx.ellipse(0, 5, 20, 12, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = c.open ? '#ffe8f4' : '#f4c0d6';
    ctx.beginPath();
    if (c.open) {
      ctx.ellipse(0, -12, 18, 10, -0.2, 0, TAU);
    } else {
      ctx.ellipse(0, 0, 19, 11, -0.08, 0, TAU);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(180,70,110,.4)';
    ctx.lineWidth = 1.4;
    if (!c.open) {
      ctx.beginPath(); ctx.ellipse(0, 0, 19, 11, -0.08, 0, TAU); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-14, -2); ctx.quadraticCurveTo(0, 8, 14, -2);
      ctx.moveTo(-10, -6); ctx.quadraticCurveTo(0, 2, 10, -6);
      ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, -12, 18, 10, -0.2, 0, TAU); ctx.stroke();
    }
    if (c.open) {
      var pg = ctx.createRadialGradient(-2, 0, 1, 0, 2, 8);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#ff8ec4');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(0, 2, 6, 0, TAU); ctx.fill();
      kawaiiFace(ctx, 0, -10, 5.5, time, c.x);
    } else {
      kawaiiFace(ctx, 0, -1, 6, time, c.x);
    }
    ctx.restore();
  }
  function pathPoint(pts, u) {
    var total = 0, segs = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var L = dist(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      segs.push(L); total += L;
    }
    var t = clamp(u, 0, 1) * total, acc = 0;
    for (var i = 0; i < segs.length; i++) {
      if (acc + segs[i] >= t || i === segs.length - 1) {
        var f = segs[i] ? (t - acc) / segs[i] : 0;
        var dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        return { x: pts[i][0] + dx * f, y: pts[i][1] + dy * f, dx: dx / len, dy: dy / len };
      }
      acc += segs[i];
    }
    return { x: pts[0][0], y: pts[0][1], dx: 1, dy: 0 };
  }
  function wobblePts(pts, amt, phase) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      out.push([pts[i][0], pts[i][1] + Math.sin(time * 1.6 + i + phase) * amt]);
    }
    return out;
  }
  function strokePts(ctx, pts) {
    if (!pts.length) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    ctx.stroke();
  }
  function drawCurrent(ctx, cu) {
    var pts = cu.pts;
    if (!pts || pts.length < 2) return;
    var mid = pts[(pts.length / 2) | 0];
    if (!inView(pts[0][0], pts[0][1], 240) && !inView(pts[pts.length - 1][0], pts[pts.length - 1][1], 240) && !inView(mid[0], mid[1], 240)) return;
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var glow = wobblePts(pts, 5, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.28)';
    ctx.lineWidth = 54;
    ctx.globalAlpha = 0.7;
    strokePts(ctx, glow);
    var cols = ['#ff6fa8', '#ffd56a', '#7aefc2', '#7ad4ff', '#c9a0ff'];
    for (var k = 0; k < 5; k++) {
      ctx.strokeStyle = cols[k];
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 36 - k * 5;
      strokePts(ctx, wobblePts(pts, 4 + k * 0.6, k * 0.4));
    }
    // bright core
    ctx.strokeStyle = 'rgba(255,255,255,.65)';
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 8;
    strokePts(ctx, wobblePts(pts, 3, 1.2));
    ctx.globalAlpha = 1;
    // flowing sparkles + chevron arrows
    for (var i = 0; i < 14; i++) {
      var u = (i / 14 + time * 0.12) % 1;
      var p = pathPoint(pts, u);
      var shimmer = 0.45 + 0.55 * Math.sin(time * 6 + i);
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,' + (0.7 * shimmer) + ')' : cols[i % cols.length];
      ctx.globalAlpha = 0.5 + 0.5 * shimmer;
      starPath(ctx, p.x + Math.sin(time * 3 + i) * 6, p.y + Math.cos(time * 2.4 + i) * 5, 4 + (i % 3), 5);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    for (var i = 0; i < 6; i++) {
      var u = (i / 6 + time * 0.18) % 1;
      var p = pathPoint(pts, u);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(p.dy, p.dx));
      ctx.beginPath();
      ctx.moveTo(10, 0); ctx.lineTo(-6, -7); ctx.lineTo(-2, 0); ctx.lineTo(-6, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function drawBoing(ctx, b) {
    if (b.hideUntil && time < b.hideUntil) return;
    var pulse = 1 + Math.sin(time * 3 + b.t) * 0.06;
    var r = b.r * pulse;
    if (!inView(b.x, b.y, r + 8)) return;
    ctx.save();
    var g = ctx.createRadialGradient(b.x - r * 0.3, b.y - r * 0.3, 2, b.x, b.y, r);
    g.addColorStop(0, 'rgba(255,255,255,.65)');
    g.addColorStop(0.4, 'rgba(200,240,255,.2)');
    g.addColorStop(1, 'rgba(255,160,220,.35)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  function drawGrotto(ctx) {
    if (!grotto || !inView(grotto.x, grotto.y, 160)) return;
    ctx.save();
    ctx.translate(grotto.x, grotto.y);
    ctx.fillStyle = '#4a3a6a';
    ctx.beginPath();
    ctx.moveTo(-80, 50);
    ctx.bezierCurveTo(-90, -20, -40, -90, 0, -100);
    ctx.bezierCurveTo(40, -90, 90, -20, 80, 50);
    ctx.closePath();
    ctx.fill();
    var g = ctx.createRadialGradient(0, 0, 4, 0, 10, 70);
    g.addColorStop(0, 'rgba(255,200,230,.7)');
    g.addColorStop(0.4, 'rgba(160,80,180,.45)');
    g.addColorStop(1, 'rgba(30,10,50,.95)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 5, 42, 55, 0, 0, TAU);
    ctx.fill();
    if (grotto.found) {
      ctx.fillStyle = 'rgba(255,230,255,.8)';
      for (var i = 0; i < 6; i++) {
        starPath(ctx, Math.sin(time + i) * 20, -20 + i * 8, 3, 4); ctx.fill();
      }
    }
    ctx.restore();
  }
  function drawCarnival(ctx) {
    if (!carnival || !inView(carnival.x, carnival.y, 460)) return;
    ctx.save();
    drawCarnivalTent(ctx, carnival.tent || { x: carnival.x, y: carnival.y - 260 });
    drawCarnivalArch(ctx, carnival.x + 10, carnival.y - 40);
    drawCarnivalSlide(ctx, carnival.slide);
    drawJellyTramp(ctx, carnival.tramp);
    if (carnival.carousel) drawSeahorseCarousel(ctx, carnival.carousel);
    drawCarnivalLights(ctx);
    ctx.restore();
  }
  function drawCarnivalTent(ctx, tent) {
    var x = tent.x, y = tent.y;
    ctx.save();
    ctx.translate(x, y);
    // soft glow
    var glow = ctx.createRadialGradient(0, 20, 20, 0, 20, 200);
    glow.addColorStop(0, 'rgba(255,200,80,.28)');
    glow.addColorStop(1, 'rgba(255,200,80,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 20, 200, 0, TAU); ctx.fill();
    // stripes
    var w = 170, h = 150;
    ctx.beginPath();
    ctx.moveTo(-w, 80);
    ctx.lineTo(-w * 0.7, -10);
    ctx.lineTo(0, -h);
    ctx.lineTo(w * 0.7, -10);
    ctx.lineTo(w, 80);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    var stripes = ['#fff6fb', '#ff8ec4', '#ffe08a', '#ff8ec4'];
    for (var i = -6; i < 8; i++) {
      ctx.fillStyle = stripes[(i + 8) % stripes.length];
      ctx.beginPath();
      ctx.moveTo(i * 28 - 20, -h - 10);
      ctx.lineTo(i * 28 + 18, -h - 10);
      ctx.lineTo(i * 28 + 18, 90);
      ctx.lineTo(i * 28 - 20, 90);
      ctx.fill();
    }
    ctx.restore();
    // outline + scalloped hem
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-w, 80);
    ctx.lineTo(-w * 0.7, -10);
    ctx.lineTo(0, -h);
    ctx.lineTo(w * 0.7, -10);
    ctx.lineTo(w, 80);
    ctx.stroke();
    ctx.fillStyle = '#ff9cc8';
    ctx.beginPath();
    ctx.moveTo(-w, 80);
    for (var i = 0; i <= 10; i++) {
      var sx = -w + i * (w * 2 / 10);
      ctx.quadraticCurveTo(sx + w / 10, 80 + ((i % 2) ? 16 : 4), sx + w * 2 / 10, 80);
    }
    ctx.lineTo(w, 88); ctx.lineTo(-w, 88); ctx.closePath();
    ctx.fill();
    // flag
    ctx.strokeStyle = '#ffe08a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(0, -h - 28); ctx.stroke();
    ctx.fillStyle = '#ff6fa8';
    ctx.beginPath(); ctx.moveTo(0, -h - 28); ctx.lineTo(22, -h - 20); ctx.lineTo(0, -h - 12); ctx.fill();
    ctx.restore();
  }
  function drawCarnivalArch(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    // pillars
    drawSpiralShell(ctx, -130, 50, 28, '#ffe08a', '#ff8ec4', time, 0.2);
    drawSpiralShell(ctx, 130, 50, 28, '#e8d0ff', '#b070d0', time, -0.2);
    ctx.strokeStyle = '#ffb3dc';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-130, 30);
    ctx.bezierCurveTo(-120, -80, 120, -80, 130, 30);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 5;
    ctx.stroke();
    // bunting
    var flags = ['#ff6fa8', '#ffe08a', '#7ad4ff', '#c9a0ff', '#7aefc2', '#ffb38a'];
    for (var i = 0; i < 8; i++) {
      var u = (i + 0.5) / 8;
      var bx = -120 + u * 240;
      var by = -20 - Math.sin(u * Math.PI) * 55;
      ctx.fillStyle = flags[i % flags.length];
      ctx.beginPath();
      ctx.moveTo(bx - 10, by);
      ctx.lineTo(bx + 10, by);
      ctx.lineTo(bx, by + 18 + Math.sin(time * 3 + i) * 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  function drawCarnivalSlide(ctx, pts) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // shell body
    ctx.strokeStyle = '#e070b0';
    ctx.lineWidth = 44;
    strokePts(ctx, pts);
    ctx.strokeStyle = '#ff9cc8';
    ctx.lineWidth = 36;
    strokePts(ctx, pts);
    // pearly inner
    ctx.strokeStyle = 'rgba(255,240,250,.45)';
    ctx.lineWidth = 22;
    strokePts(ctx, pts);
    // rainbow stripe
    var rcols = ['#ff6fa8', '#ffd56a', '#7aefc2', '#7ad4ff', '#c9a0ff'];
    for (var k = 0; k < 5; k++) {
      ctx.strokeStyle = rcols[k];
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 12 - k * 1.6;
      strokePts(ctx, wobblePts(pts, 1.2, k * 0.2));
    }
    ctx.globalAlpha = 1;
    // glitter
    for (var i = 0; i < 18; i++) {
      var p = pathPoint(pts, (i / 18 + time * 0.08) % 1);
      ctx.fillStyle = i % 2 ? '#fff' : rcols[i % 5];
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 7 + i);
      starPath(ctx, p.x + Math.sin(time * 4 + i) * 5, p.y, 3 + (i % 3), 5);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    drawSpiralShell(ctx, pts[0][0], pts[0][1] - 8, 34, '#ffe08a', '#ff8ec4', time, 0.15);
    drawSpiralShell(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1] + 6, 18, '#e8d0ff', '#ff9cc8', time, -0.2);
    ctx.restore();
  }
  function drawJellyTramp(ctx, tr) {
    if (!tr) return;
    var squish = 1 + Math.sin(time * 3.2) * 0.08;
    ctx.save();
    ctx.translate(tr.x, tr.y);
    ctx.scale(1, squish);
    // tentacles
    ctx.strokeStyle = '#e0b0ff';
    ctx.lineCap = 'round';
    ctx.lineWidth = 5;
    for (var i = 0; i < 7; i++) {
      var a = (i - 3) * 0.22;
      ctx.beginPath();
      ctx.moveTo(a * 40, 8);
      ctx.quadraticCurveTo(a * 50 + Math.sin(time * 2 + i) * 8, 28, a * 36 + Math.sin(time * 2.4 + i) * 10, 46);
      ctx.stroke();
    }
    // bounce cap
    var g = ctx.createRadialGradient(-12, -16, 4, 0, 0, tr.r);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.35, '#ffe0ff');
    g.addColorStop(1, '#c070ff');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, tr.r, tr.r * 0.62, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.ellipse(-10, -12, tr.r * 0.4, tr.r * 0.22, -0.3, 0, TAU); ctx.fill();
    // face
    ctx.fillStyle = 'rgba(255,120,170,.4)';
    ctx.beginPath(); ctx.ellipse(-16, 4, 7, 4, 0, 0, TAU); ctx.ellipse(16, 4, 7, 4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a60';
    ctx.beginPath(); ctx.arc(-12, -2, 3.2, 0, TAU); ctx.arc(12, -2, 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-11, -3.2, 1.2, 0, TAU); ctx.arc(13, -3.2, 1.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#3a2a60';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 6, 8, 0.15, Math.PI - 0.15); ctx.stroke();
    ctx.restore();
  }
  function drawSeahorseCarousel(ctx, c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    // canopy
    var canopy = ctx.createRadialGradient(0, -36, 4, 0, -20, 70);
    canopy.addColorStop(0, '#fff6c8');
    canopy.addColorStop(1, '#ff9cc8');
    ctx.fillStyle = canopy;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    for (var i = 0; i <= 8; i++) {
      var a = Math.PI + i * Math.PI / 8;
      ctx.lineTo(Math.cos(a) * 72, -28 + Math.sin(a) * 36);
    }
    ctx.closePath();
    ctx.fill();
    var stripes = ['#fff', '#ff8ec4', '#ffe08a'];
    for (var i = 0; i < 8; i++) {
      ctx.fillStyle = stripes[i % 3];
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      var a0 = Math.PI + i * Math.PI / 8, a1 = a0 + Math.PI / 8;
      ctx.lineTo(Math.cos(a0) * 72, -28 + Math.sin(a0) * 36);
      ctx.lineTo(Math.cos(a1) * 72, -28 + Math.sin(a1) * 36);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // pole + pearl
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(-5, -20, 10, 70);
    var pg = ctx.createRadialGradient(-3, -40, 1, 0, -36, 14);
    pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#ffd0ea');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.arc(0, -36, 14, 0, TAU); ctx.fill();
    ctx.restore();
    for (var i = 0; i < 3; i++) {
      var a = time * 0.85 + i * TAU / 3;
      var sx = c.x + Math.cos(a) * c.r;
      var sy = c.y + Math.sin(a) * c.r * 0.42;
      drawSeahorse(ctx, { x: sx, y: sy, t: time, flip: Math.cos(a) >= 0 ? 1 : -1, scale: 0.92, phase: i });
    }
  }
  function drawCarnivalLights(ctx) {
    var lights = [
      [2620, 1600], [2700, 1540], [2780, 1520], [2860, 1560], [2940, 1640],
      [2480, 1980], [2560, 1900], [3000, 1760], [3100, 1840], [2880, 2100],
      [2660, 2000], [2920, 1960]
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < lights.length; i++) {
      var a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 3.5 + i * 1.1));
      var col = ['#ffe08a', '#ff9cc8', '#7ad4ff', '#c9a0ff'][i % 4];
      ctx.fillStyle = col;
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(lights[i][0], lights[i][1], 5, 0, TAU); ctx.fill();
      ctx.globalAlpha = a * 0.35;
      ctx.beginPath(); ctx.arc(lights[i][0], lights[i][1], 12, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function drawSparkTrail(ctx) {
    for (var i = 0; i < sparkTrail.length; i++) {
      var p = sparkTrail[i], a = clamp(p.life / p.max, 0, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.col;
      if (p.kind === 'heart') { heartPath(ctx, p.x, p.y, p.r); ctx.fill(); }
      else if (p.kind === 'star') { starPath(ctx, p.x, p.y, p.r); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * a, 0, TAU); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function drawWorld(ctx) {
    drawWater(ctx);
    drawLightRays(ctx);
    drawCaustics(ctx);
    drawNightStars(ctx);
    drawNightPalaceFireworks(ctx);
    drawAmbientBubbles(ctx);
    if (inView(780, 700, 520)) drawCastle(ctx, time);
    drawPalaceLanterns(ctx);
    drawFireworks(ctx);
    drawGrotto(ctx);
    drawCarnival(ctx);
    for (var i = 0; i < currents.length; i++) drawCurrent(ctx, currents[i]);
    for (var i = 0; i < decor.length; i++) {
      var d = decor[i];
      if (d.kind === 'castle') continue;
      if (!inView(d.x, d.y, 80 + (d.s || 0))) continue;
      if (d.kind === 'coral') drawCoral(ctx, d);
      else if (d.kind === 'fan') drawFan(ctx, d);
      else if (d.kind === 'kelp') drawKelp(ctx, d, time);
      else if (d.kind === 'rock') drawRock(ctx, d);
      else if (d.kind === 'shell') drawShellDecor(ctx, d);
      else if (d.kind === 'chest') { d.open = chestToy && chestToy.open; d._t = time; drawChest(ctx, d, time); }
    }
    for (var i = 0; i < clams.length; i++) if (inView(clams[i].x, clams[i].y, 30)) drawClam(ctx, clams[i]);
    for (var i = 0; i < boings.length; i++) drawBoing(ctx, boings[i]);
    for (var i = 0; i < schools.length; i++) drawSchool(ctx, schools[i]);
    for (var i = 0; i < pearls.length; i++) if (inView(pearls[i].x, pearls[i].y, 30)) drawPearl(ctx, pearls[i]);
    for (var i = 0; i < letters.length; i++) if (inView(letters[i].x, letters[i].y, 30)) drawLetterShell(ctx, letters[i]);
    drawSandFloor(ctx);
    drawLagoonGates(ctx);
    drawLagoonMiniSpots(ctx);
    drawBubbleRings(ctx);
    drawWishClam(ctx);
    drawSparkTrail(ctx);
  }

  /* ---------- unlocks, parade, discoveries ---------- */
  var UNLOCK = {
    tail: { pink: 0, rose: 0, lavender: 0, peach: 0, purple: 3, teal: 4, mint: 5, gold: 8, pearl: 10, rainbow: 14 },
    pat: { solid: 0, scales: 0, hearts: 0, stars: 4, stripes: 6, glitter: 10 },
    hair: { pink: 0, blonde: 0, brown: 0, auburn: 0, purple: 3, teal: 5, silver: 8, rainbow: 14 },
    style: { curly: 0, long: 0, twins: 2, bun: 4, braid: 6, short: 0 },
    acc: { none: 0, flowers: 0, bow: 0, starfish: 4, pearls: 7, crown: 10, heart: 14, cupcake: 99 }
  };
  function starScore() { return (save.pearls || []).length + Object.keys(save.letters || {}).length; }
  function miniStars() {
    var ids = ['bubbles', 'match', 'cake', 'feed', 'bounce', 'dolphin'], n = 0, i;
    for (i = 0; i < ids.length; i++) if (save.discoveries && save.discoveries['mini_' + ids[i]]) n++;
    return n;
  }
  function isUnlocked(tab, id) {
    if (tab === 'acc' && id === 'cupcake') return miniStars() >= 3 || (save.custom && save.custom.acc === 'cupcake');
    var need = (UNLOCK[tab] && UNLOCK[tab][id]) || 0;
    return starScore() >= need || (save.custom && save.custom[tab === 'pat' ? 'pat' : tab] === id);
  }
  function stickerCount() {
    var n = 0, k;
    for (k in (save.friends || {})) if (save.friends[k]) n++;
    for (k in (save.discoveries || {})) if (save.discoveries[k]) n++;
    n += (save.pearls || []).length;
    n += Object.keys(save.letters || {}).length;
    return n;
  }
  function discover(key) {
    if (save.discoveries[key]) return;
    save.discoveries[key] = 1;
    persist();
    celebrate(key);
  }
  function celebrate(why) {
    burst(player.x, player.y - 20, 'heart', 16);
    burst(player.x, player.y - 10, 'star', 14);
    if (AUD) AUD.yay();
    say('yay', 1);
    checkMilestones();
    updateHud();
  }
  function checkMilestones() {
    var tot = stickerCount();
    var marks = [8, 16, 28, 40];
    for (var i = 0; i < marks.length; i++) {
      if (tot >= marks[i] && save.celebrated.indexOf(marks[i]) < 0) {
        save.celebrated.push(marks[i]);
        persist();
        burst(player.x, player.y - 20, 'heart', 20);
        burst(player.x, player.y - 10, 'star', 16);
        if (AUD) AUD.yay();
        showMilestone(marks[i]);
        break;
      }
    }
  }
  function showMilestone(n) {
    var box = UI.milestone;
    if (!box) return;
    box.innerHTML = '<div style="font-size:72px;line-height:1">🎉</div><div style="font:800 36px Baloo2Z,system-ui;color:#c2185b;text-align:center">✨ ' + n + ' ✨</div>';
    box.style.display = 'flex';
    clearTimeout(box._to);
    box._to = setTimeout(function () { box.style.display = 'none'; }, 2800);
  }

  function joinParade(n) {
    if (followers.indexOf(n.id) < 0) followers.push(n.id);
    n.following = true;
    save.parade = followers.slice();
    persist();
    burst(n.x, n.y, 'heart', 10);
    if (AUD) AUD.chime();
    say('come', 1.2);
  }
  function startTrick(n) {
    tricks = { npc: n, kind: n.kind, t: time, until: time + 3.2 };
    n.pose = 'dance';
    if (AUD) AUD.yay();
    if (n.kind === 'dolphin') say('play', 1);
    else if (n.kind === 'whale') say('pretty', 1);
    else if (n.kind === 'octopus') say('yay', 1);
    else if (n.kind === 'turtle') say('come', 1);
    else say('play', 1);
    if (n.kind === 'turtle') {
      player.riding = n;
      n.wx = n.x + n.flip * 260; n.wy = n.y;
    }
  }
  function stepTricks(dt) {
    if (!tricks) {
      if (player.riding) { player.riding = null; }
      return;
    }
    var n = tricks.npc;
    if (tricks.kind === 'dolphin') {
      var a = (time - tricks.t) * 5;
      n.x = player.x + Math.cos(a) * 90;
      n.y = player.y + Math.sin(a) * 50;
      n.flip = Math.cos(a) < 0 ? -1 : 1;
      n.tilt = Math.sin(a) * 0.8;
      if (Math.random() < 0.3) burst(n.x, n.y, 'spark', 2);
    } else if (tricks.kind === 'whale') {
      if (Math.random() < 0.35) burst(n.x + 10, n.y - 40, 'spark', 3);
      if (Math.random() < 0.12) boings.push({ x: n.x + rand(-16, 16), y: n.y - 50, r: 10, t: time, hideUntil: 0, _tmp: 1, vy: -80, life: 1.1 });
    } else if (tricks.kind === 'octopus') {
      if (Math.random() < 0.4) burst(n.x + rand(-30, 30), n.y, 'heart', 2);
    } else if (tricks.kind === 'turtle' && player.riding === n) {
      n.x += n.flip * 140 * dt;
      n.y += Math.sin(time * 3) * 10 * dt;
      player.x = n.x; player.y = n.y - 36;
      player.tx = player.x; player.ty = player.y;
      player.flip = n.flip;
    } else {
      n.pose = 'dance';
      if (Math.random() < 0.2) burst(n.x, n.y - 20, 'heart', 1);
    }
    if (time > tricks.until) {
      n.pose = 'idle'; n.tilt = 0;
      if (player.riding === n) player.riding = null;
      tricks = null;
    }
  }

  function emitSpark() {
    if (sparkTrail.length > 28) sparkTrail.shift();
    var ang = player.flip < 0 ? 0.3 : Math.PI - 0.3;
    sparkTrail.push({
      x: player.x - player.flip * 50, y: player.y + 18,
      vx: -player.flip * rand(10, 30), vy: rand(-20, 10),
      life: 0.7, max: 0.7, r: rand(3, 6),
      kind: Math.random() < 0.3 ? 'star' : 'spark',
      col: pick(['#fff', '#ffe08a', '#ff9cc8', '#c9a0ff', '#7ad4ff'])
    });
  }
  function stepSpark(dt) {
    for (var i = sparkTrail.length - 1; i >= 0; i--) {
      var p = sparkTrail[i];
      p.life -= dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.life <= 0) sparkTrail.splice(i, 1);
    }
  }

  function nearestOnCurrent() {
    for (var c = 0; c < currents.length; c++) {
      var pts = currents[c].pts;
      for (var i = 0; i < pts.length - 1; i++) {
        var ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
        var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
        var u = clamp(((player.x - ax) * dx + (player.y - ay) * dy) / l2, 0, 1);
        var px = ax + dx * u, py = ay + dy * u;
        if (dist(player.x, player.y, px, py) < 52) {
          var len = Math.sqrt(l2);
          return { dx: dx / len, dy: dy / len, cu: currents[c] };
        }
      }
    }
    return null;
  }

  /* ---------- player ---------- */
  function makePlayer() {
    player = {
      x: 1040, y: 750, vx: 0, vy: 0, tx: 1040, ty: 750,
      flip: 1, tilt: 0, swim: 0, pose: 'idle',
      custom: save.custom, scale: 1.32,
      squash: 1, stretch: 1, twirl: 0, boostT: 0, riding: null
    };
    camX = player.x - viewW / 2;
    camY = player.y - viewH / 2;
    makeDoodle();
  }

  function stepPlayer(dt) {
    if (player.twirlT && time < player.twirlT) {
      player.twirl += 10 * dt;
      player.pose = 'dance';
      if (Math.random() < 0.4) burst(player.x, player.y - 20, 'spark', 2);
    } else if (player.twirlT && time >= player.twirlT) {
      player.twirl = 0; player.twirlT = 0;
      if (player.pose === 'dance' && !(activity && activity.type === 'dance')) player.pose = 'idle';
    }
    if (!player.riding) {
      var dx = player.tx - player.x, dy = player.ty - player.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      var maxSp = player.boostT > time ? 420 : 230;
      if (d > 8) {
        var sp = Math.min(maxSp, 60 + d * 0.8);
        player.vx = lerp(player.vx, dx / d * sp, 0.12);
        player.vy = lerp(player.vy, dy / d * sp, 0.12);
        player.swim = lerp(player.swim, 1, 0.15);
        if (Math.abs(dx) > 6) player.flip = dx >= 0 ? 1 : -1;
      } else {
        player.vx *= 0.9; player.vy *= 0.9;
        player.swim = lerp(player.swim, 0, 0.08);
      }
      var cur = (mode === 'play' || mode === 'title') ? nearestOnCurrent() : null;
      if (cur) {
        player.vx += cur.dx * 420 * dt * 8;
        player.vy += cur.dy * 420 * dt * 8;
        player.boostT = time + 0.35;
        if (!save.discoveries.current) { discover('current'); if (AUD) AUD.whoosh(); }
        if (Math.random() < 0.5) {
          sparkTrail.push({ x: player.x, y: player.y, vx: 0, vy: 0, life: 0.6, max: 0.6, r: 6, kind: 'spark', col: pick(['#ff6fa8', '#ffd56a', '#7aefc2', '#7ad4ff', '#c9a0ff']) });
        }
      }
      player.x += player.vx * dt;
      player.y += player.vy * dt;
    }
    player.x = clamp(player.x, 80, WW - 80);
    player.y = clamp(player.y, 80, WH - 80);
    player.tilt = clamp(player.vy / 600, -0.35, 0.35);
    // squash & stretch settle
    var wantSq = player.boostT > time ? 1.12 : 1 + Math.min(0.1, Math.abs(player.vx) / 2000);
    var wantSt = player.boostT > time ? 0.92 : 1;
    if (player.boingT && time < player.boingT) { wantSq = 0.82; wantSt = 1.2; }
    player.squash = lerp(player.squash || 1, wantSq, 0.15);
    player.stretch = lerp(player.stretch || 1, wantSt, 0.15);
    if (player.swim > 0.35 && (mode === 'play' || mode === 'palace' || mode === 'trip')) emitSpark();
    // camera
    var look = 70;
    camTX = player.x - viewW / 2 + player.flip * look * player.swim;
    camTY = player.y - viewH / 2;
    camX = lerp(camX, camTX, 0.08);
    camY = lerp(camY, camTY, 0.08);
    camX = clamp(camX, 0, Math.max(0, WW - viewW));
    camY = clamp(camY, 0, Math.max(0, WH - viewH));
  }

  function collectNear() {
    for (var i = 0; i < pearls.length; i++) {
      var p = pearls[i];
      if (!p.got && dist(player.x, player.y, p.x, p.y) < 40) {
        p.got = true;
        if (save.pearls.indexOf(p.n) < 0) save.pearls.push(p.n);
        persist();
        burst(p.x, p.y, 'heart', 12);
        burst(p.x, p.y, 'spark', 10);
        if (AUD) AUD.pearl();
        checkMilestones();
        updateHud();
      }
    }
    for (var i = 0; i < letters.length; i++) {
      var L = letters[i];
      if (!L.got && dist(player.x, player.y, L.x, L.y) < 42) {
        L.got = true;
        save.letters[L.L] = 1;
        persist();
        burst(L.x, L.y, 'star', 12);
        burst(L.x, L.y, 'heart', 8);
        if (AUD) AUD.letter();
        checkMilestones();
        updateHud();
      }
    }
    if (activity && activity.type === 'shell' && activity.shell && !activity.held) {
      if (dist(player.x, player.y, activity.shell.x, activity.shell.y) < 42) {
        activity.held = true;
        if (AUD) AUD.chime();
        say('found', 1.2);
        burst(activity.shell.x, activity.shell.y, 'spark', 14);
      }
    }
    collectToys();
  }

  function bounceUp(power, src) {
    player.vy = -power;
    player.ty = player.y - power * 0.7;
    player.boingT = time + 0.4;
    player.squash = 0.72;
    player.stretch = 1.28;
    if (AUD) AUD.boing();
    burst(src.x, src.y, 'spark', 10);
    burst(src.x, src.y, 'heart', 4);
  }

  function collectToys() {
    var i;
    for (i = 0; i < clams.length; i++) {
      var c = clams[i];
      if (!c.open && dist(player.x, player.y, c.x, c.y) < 42) openClam(c);
    }
    if (chestToy && !chestToy.open && dist(player.x, player.y, chestToy.x, chestToy.y) < 56) openChest();
    if (grotto && !grotto.found && dist(player.x, player.y, grotto.x, grotto.y) < 80) {
      grotto.found = true;
      discover('grotto');
    }
    if (carnival && !carnival.found && dist(player.x, player.y, carnival.x, carnival.y) < 220) {
      carnival.found = true;
      discover('carnival');
    }
    if (carnival && carnival.tramp && dist(player.x, player.y, carnival.tramp.x, carnival.tramp.y) < carnival.tramp.r + 8) {
      if (!player.boingT || time > player.boingT) bounceUp(340, carnival.tramp);
      if (!save.discoveries.tramp) discover('tramp');
    }
    if (carnival) maybeRideSlide();
    for (i = 0; i < boings.length; i++) {
      var b = boings[i];
      if (b.hideUntil && time < b.hideUntil) continue;
      if (dist(player.x, player.y, b.x, b.y) < b.r + 16) {
        bounceUp(260 + b.r * 2, b);
        b.hideUntil = time + 0.85;
        if (!save.discoveries.boing) discover('boing');
      }
    }
    for (i = 0; i < schools.length; i++) {
      if (schools[i].scatter && time < schools[i].scatter && !save.discoveries.school) discover('school');
    }
    var ringGot = 0;
    for (i = 0; i < bubbleRings.length; i++) {
      var rg = bubbleRings[i];
      if (rg.hideUntil && time < rg.hideUntil) continue;
      if (rg.got) { ringGot++; continue; }
      if (dist(player.x, player.y, rg.x, rg.y) < rg.r + 18) {
        rg.got = true;
        rg.hideUntil = time + 4.5;
        ringGot++;
        burst(rg.x, rg.y, 'spark', 12);
        burst(rg.x, rg.y, 'heart', 4);
        if (AUD) AUD.chime();
      }
    }
    if (ringGot >= bubbleRings.length) {
      bubbleRings.forEach(function (rg) {
        rg.got = false;
        rg.hideUntil = time + 2.2;
      });
      if (!save.discoveries.rings) discover('rings');
      if (AUD) AUD.yay();
      burst(player.x, player.y, 'star', 16);
    }
    if (wishClam && dist(player.x, player.y, wishClam.x, wishClam.y) < 78) {
      if (player.y > wishClam.y - 46) {
        player.y = wishClam.y - 58;
        player.ty = wishClam.y - 70;
        player.vy = Math.min(player.vy, 0);
      }
      if (!wishClam.cool || time > wishClam.cool) {
        wishClam.open = true;
        wishClam.cool = time + 3.2;
        burst(wishClam.x, wishClam.y - 36, 'star', 18);
        burst(wishClam.x, wishClam.y, 'heart', 10);
        burst(wishClam.x, wishClam.y, 'spark', 12);
        if (AUD) AUD.chime();
        if (!save.discoveries.wish) {
          discover('wish');
          if (AUD) AUD.yay();
        }
      }
    }
    // lanterns beside the palace start a night fireworks show
    if (mode === 'play' && dist(player.x, player.y, 560, 680) < 70) startFireworks();
    if (mode === 'play' && dist(player.x, player.y, 1080, 680) < 70) startFireworks();
  }
  function openClam(c) {
    c.open = true;
    discover(c.id);
    burst(c.x, c.y, 'spark', 14);
    burst(c.x, c.y, 'star', 8);
    if (AUD) AUD.pearl();
    say('pretty', 0.9);
  }
  function openChest() {
    chestToy.open = true;
    discover('chest');
    burst(chestToy.x, chestToy.y - 10, 'star', 22);
    burst(chestToy.x, chestToy.y - 10, 'heart', 16);
    burst(chestToy.x, chestToy.y - 20, 'spark', 18);
    if (AUD) AUD.yay();
    say('yay', 1.1);
  }
  function maybeRideSlide() {
    var pts = carnival.slide;
    for (var i = 0; i < pts.length - 1; i++) {
      var ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
      var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
      var u = clamp(((player.x - ax) * dx + (player.y - ay) * dy) / l2, 0, 1);
      var px = ax + dx * u, py = ay + dy * u;
      if (dist(player.x, player.y, px, py) < 28) {
        var len = Math.sqrt(l2);
        player.vx += dx / len * 26;
        player.vy += dy / len * 26;
        player.tx = bx; player.ty = by;
        player.boostT = time + 0.25;
        if (Math.random() < 0.3) burst(player.x, player.y, 'spark', 2);
        return;
      }
    }
  }

  function stepToys(dt) {
    for (var i = boings.length - 1; i >= 0; i--) {
      var b = boings[i];
      if (b._tmp) {
        b.y += (b.vy || -80) * dt;
        b.life = (b.life || 1.2) - dt;
        if (b.life <= 0) boings.splice(i, 1);
      }
    }
  }

  /* ---------- NPCs + activities ---------- */
  function npcDraw(n) {
    var o = { x: n.x, y: n.y, t: time, flip: n.flip, scale: n.scale, custom: n.custom, pose: n.pose, phase: n.phase, swim: n.swim || 0, tilt: n.tilt || 0, kind: n.kind };
    if (n.kind === 'mermaid' || n.kind === 'merman' || n.kind === 'merboy') drawMermaid(CX, o);
    else if (n.kind === 'dolphin') drawDolphin(CX, o);
    else if (n.kind === 'turtle') drawTurtle(CX, o);
    else if (n.kind === 'seahorse') drawSeahorse(CX, o);
    else if (n.kind === 'octopus') drawOctopus(CX, o);
    else if (n.kind === 'shark') drawShark(CX, o);
    else if (n.kind === 'jelly') drawJelly(CX, o);
    else if (n.kind === 'whale') drawWhale(CX, o);
    else if (n.kind === 'crab') drawBowCrab(CX, o);
    else if (n.kind === 'bunny') drawSeaBunny(CX, o);
    else drawGuest(CX, o);
  }
  function drawGuest(ctx, o) {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.scale((o.flip || 1) * (o.scale || 1), o.scale || 1);
    var bob = Math.sin((o.t || 0) * 2 + (o.phase || 0)) * 4;
    ctx.translate(0, bob);
    if (o.kind === 'star') {
      ctx.fillStyle = '#ffe08a';
      starPath(ctx, 0, -8, 22, 6); ctx.fill();
      ctx.fillStyle = '#fff6c8';
      starPath(ctx, 0, -8, 12, 6); ctx.fill();
      ctx.fillStyle = '#6a4dff';
      ctx.beginPath(); ctx.arc(-5, -12, 3, 0, TAU); ctx.arc(5, -12, 3, 0, TAU); ctx.fill();
    } else if (o.kind === 'seal') {
      ctx.fillStyle = '#d9e4f0';
      ctx.beginPath(); ctx.ellipse(0, 4, 28, 16, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(18, -8, 14, 12, 0.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a2038';
      ctx.beginPath(); ctx.arc(22, -10, 2.4, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff8aa8';
      ctx.beginPath(); ctx.arc(28, -6, 3, 0, TAU); ctx.fill();
    } else if (o.kind === 'crab') {
      ctx.fillStyle = '#ff8a6a';
      ctx.beginPath(); ctx.ellipse(0, 6, 20, 12, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-12, -4, 8, 0, TAU); ctx.arc(12, -4, 8, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#ff8a6a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.lineTo(-26, 18); ctx.moveTo(16, 8); ctx.lineTo(26, 18); ctx.stroke();
      ctx.fillStyle = '#2a2038';
      ctx.beginPath(); ctx.arc(-10, -6, 2, 0, TAU); ctx.arc(10, -6, 2, 0, TAU); ctx.fill();
    } else {
      // narwhal
      ctx.fillStyle = '#cfe8ff';
      ctx.beginPath(); ctx.ellipse(0, 4, 30, 16, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath(); ctx.moveTo(26, -6); ctx.lineTo(52, -22); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2a2038';
      ctx.beginPath(); ctx.arc(10, -2, 2.4, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function stepNpcs(dt) {
    npcs.forEach(function (n) {
      if (tricks && tricks.npc === n) {
        // driven by trick
      } else if (n.following && mode === 'play') {
        var idx = Math.max(0, followers.indexOf(n.id));
        n.wx = player.x - player.flip * (110 + idx * 90);
        n.wy = player.y + Math.sin(time * 2.2 + idx) * 18 + (idx % 2 ? 42 : -38);
        var dx = n.wx - n.x, dy = n.wy - n.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d > 6) {
          var sp = Math.min(260, 80 + d * 1.4);
          n.x += dx / d * sp * dt;
          n.y += dy / d * sp * dt;
          if (Math.abs(dx) > 2) n.flip = dx >= 0 ? 1 : -1;
          n.swim = 1;
        } else n.swim = 0.3;
      } else if (activity && activity.npc === n && (activity.type === 'follow' || activity.type === 'dance')) {
        // driven by activity
      } else {
        // gentle wander near home
        if (!n.wanderT || n.wanderT <= 0) {
          n.wanderT = 2 + Math.random() * 4;
          n.wx = n.homeX + rand(-70, 70);
          n.wy = n.homeY + rand(-50, 50);
        }
        n.wanderT -= dt;
        var dx = n.wx - n.x, dy = n.wy - n.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d > 4) {
          n.x += dx / d * 18 * dt;
          n.y += dy / d * 18 * dt;
          if (Math.abs(dx) > 2) n.flip = dx >= 0 ? 1 : -1;
          n.swim = 0.3;
        } else n.swim = 0;
      }
      if (n.waveUntil > time) n.pose = activity && activity.npc === n ? (activity.type === 'dance' ? 'dance' : activity.type === 'hug' ? 'hug' : 'wave') : 'wave';
      else if (!(activity && activity.npc === n) && !(tricks && tricks.npc === n)) n.pose = 'idle';

      var dP = dist(player.x, player.y, n.x, n.y);
      if (dP < 110 && mode === 'play') {
        if (time - n.lastGreet > 6) {
          greetNpc(n);
        }
      }
    });
    // keep friends from stacking when they gather
    for (var i = 0; i < npcs.length; i++) {
      var a = npcs[i];
      if (tricks && tricks.npc === a) continue;
      if (activity && activity.npc === a && (activity.type === 'hug' || activity.type === 'dance')) continue;
      for (var j = i + 1; j < npcs.length; j++) {
        var b = npcs[j];
        if (tricks && tricks.npc === b) continue;
        if (activity && activity.npc === b && (activity.type === 'hug' || activity.type === 'dance')) continue;
        var d = dist(a.x, a.y, b.x, b.y);
        var minD = 120 * (((a.scale || 1) + (b.scale || 1)) * 0.5);
        if (d < minD && d > 0.1) {
          var px = (a.x - b.x) / d, py = (a.y - b.y) / d, push = (minD - d) * 0.5;
          a.x += px * push; a.y += py * push;
          b.x -= px * push; b.y -= py * push;
        }
      }
      if (mode === 'play' && player && !player.riding && !(activity && activity.npc === a && activity.type === 'hug')) {
        var dP2 = dist(player.x, player.y, a.x, a.y);
        var minP = 115 * (a.scale || 1);
        if (dP2 < minP && dP2 > 0.1) {
          var qx = (a.x - player.x) / dP2, qy = (a.y - player.y) / dP2;
          a.x += qx * (minP - dP2);
        }
      }
    }
  }

  function greetNpc(n) {
    n.lastGreet = time;
    n.waveUntil = time + 2.4;
    n.visited = true;
    var first = !save.friends[n.id];
    if (first) {
      save.friends[n.id] = 1;
      persist();
      celebrate(n.id);
    }
    burst(n.x, n.y - 40, 'heart', 10);
    if (AUD) AUD.chime();
    var line = pick(n.lines);
    if (n.id === 'mom') line = pick(['hi_zoe', 'hi_zoe2', 'love', 'hugs', 'hi_mom']);
    if (n.id === 'dad') line = pick(['hi_zoe', 'hi_zoe2', 'love', 'hi_dad']);
    if (n.id === 'alex') line = pick(['hi_zoe', 'hi_zoe2', 'play', 'hi_alex']);
    say(line, 1.4);
    greet = { npc: n, t: time, line: line, acts: n.acts.slice(), bubble: n.bubble };
    showGreet(n);
    updateHud();
  }

  function startActivity(type, n) {
    hideGreet();
    activity = { type: type, npc: n, t: time, held: false };
    n.waveUntil = time + 20;
    if (type === 'hug') {
      if (AUD) AUD.hug();
      say('hugs', 1.2);
      player.pose = 'hug';
      n.pose = 'hug';
      burst((player.x + n.x) / 2, (player.y + n.y) / 2 - 20, 'heart', 20);
      activity.until = time + 2.2;
    } else if (type === 'dance') {
      if (AUD) { AUD.setMood('dance'); AUD.yay(); }
      say('dance', 1.2);
      player.pose = 'dance';
      n.pose = 'dance';
      activity.until = time + 8;
    } else if (type === 'follow') {
      say('follow', 1.2);
      if (AUD) AUD.chime();
      activity.path = [];
      var base = Math.random() * TAU;
      for (var i = 0; i <= 8; i++) {
        var a = base + i * 0.7;
        activity.path.push({ x: n.homeX + Math.cos(a) * 180, y: n.homeY + Math.sin(a) * 110 });
      }
      activity.path.push({ x: n.homeX, y: n.homeY });
      activity.pi = 0;
      n.wx = activity.path[0].x; n.wy = activity.path[0].y;
    } else if (type === 'shell') {
      say('shell', 1.6);
      var ang = Math.random() * TAU;
      activity.shell = { x: n.x + Math.cos(ang) * 280, y: n.y + Math.sin(ang) * 180 };
      activity.shell.x = clamp(activity.shell.x, 80, WW - 80);
      activity.shell.y = clamp(activity.shell.y, 80, WH - 80);
      leadTo(activity.shell.x, activity.shell.y);
    } else if (type === 'bubbles' || type === 'play') {
      if (type === 'play') type = 'bubbles';
      activity.type = 'bubbles';
      say('bubbles', 1.3);
      if (AUD) AUD.yay();
      activity.pops = [];
      for (var i = 0; i < 28; i++) {
        activity.pops.push({
          x: player.x + rand(-220, 220),
          y: player.y + rand(40, 260),
          r: rand(16, 34),
          vx: rand(-10, 10),
          vy: rand(-28, -12),
          col: pick(['#ff9cc8', '#c9a0ff', '#7ad4d0', '#ffe08a', '#fff', '#ffb38a']),
          alive: true
        });
      }
      activity.until = time + 16;
    }
  }

  function stepActivity(dt) {
    if (!activity) return;
    var n = activity.npc;
    if (activity.type === 'hug') {
      // drift together
      player.tx = lerp(player.tx, n.x - 30 * player.flip, 0.1);
      player.ty = lerp(player.ty, n.y, 0.1);
      if (time > activity.until) endActivity(true);
    } else if (activity.type === 'dance') {
      if (Math.random() < 0.08) burst(player.x, player.y - 40, 'spark', 3);
      if (Math.random() < 0.08) burst(n.x, n.y - 40, 'heart', 2);
      n.x = n.homeX + Math.sin(time * 3) * 20;
      n.y = n.homeY + Math.cos(time * 3) * 12;
      if (time > activity.until) endActivity(true);
    } else if (activity.type === 'follow') {
      var tgt = activity.path[activity.pi];
      if (tgt) {
        var dx = tgt.x - n.x, dy = tgt.y - n.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 16) {
          activity.pi++;
          trailSpark(n.x, n.y);
          if (dist(player.x, player.y, n.x, n.y) < 140) burst(player.x, player.y, 'heart', 4);
        } else {
          n.x += dx / d * 90 * dt;
          n.y += dy / d * 90 * dt;
          if (Math.abs(dx) > 2) n.flip = dx >= 0 ? 1 : -1;
          n.swim = 1;
          n.pose = 'idle';
          if (Math.random() < 0.2) trailSpark(n.x, n.y);
        }
      } else endActivity(true);
    } else if (activity.type === 'shell') {
      if (activity.held && activity.shell) {
        activity.shell.x = lerp(activity.shell.x, player.x, 0.2);
        activity.shell.y = lerp(activity.shell.y, player.y + 30, 0.2);
        if (dist(player.x, player.y, n.x, n.y) < 80) {
          burst(n.x, n.y, 'heart', 18);
          say('yay', 1);
          if (AUD) AUD.hug();
          endActivity(true);
        }
      }
    } else if (activity.type === 'bubbles') {
      var live = 0;
      activity.pops.forEach(function (b) {
        if (!b.alive) return;
        live++;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < camY - 40) b.alive = false;
      });
      if (live === 0 || time > activity.until) endActivity(true);
    }
  }

  function endActivity(ok) {
    if (!activity) return;
    var n = activity.npc;
    if (ok) {
      burst(n ? n.x : player.x, (n ? n.y : player.y) - 20, 'star', 14);
      if (AUD) AUD.yay();
    }
    if (AUD) AUD.setMood('play');
    player.pose = 'idle';
    if (n) n.pose = 'idle';
    activity = null;
    trail = [];
  }

  function trailSpark(x, y) {
    trail.push({ x: x, y: y, life: 1.6 });
    if (trail.length > 40) trail.shift();
  }
  function leadTo(x, y) {
    trail = [];
    var steps = 18, x0 = player.x, y0 = player.y;
    for (var i = 1; i <= steps; i++) trail.push({ x: lerp(x0, x, i / steps), y: lerp(y0, y, i / steps), life: 2 });
  }
  function stepTrail(dt) {
    for (var i = trail.length - 1; i >= 0; i--) {
      trail[i].life -= dt * 0.35;
      if (trail[i].life <= 0) trail.splice(i, 1);
    }
  }
  function drawTrail(ctx) {
    for (var i = 0; i < trail.length; i++) {
      var p = trail[i];
      ctx.globalAlpha = clamp(p.life, 0, 1) * 0.85;
      ctx.fillStyle = i % 2 ? '#ff9cc8' : '#ffe08a';
      if (i % 3 === 0) { heartPath(ctx, p.x, p.y, 6); ctx.fill(); }
      else { starPath(ctx, p.x, p.y, 5); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function drawLostShell(ctx) {
    if (!activity || activity.type !== 'shell' || !activity.shell) return;
    var s = activity.shell;
    var bob = Math.sin(time * 3) * 4;
    ctx.save();
    ctx.translate(s.x, s.y + bob);
    ctx.fillStyle = 'rgba(255,220,120,'.concat(0.35 + Math.sin(time * 4) * 0.15, ')');
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-16, 8, -14, -14, 0, -18);
    ctx.bezierCurveTo(14, -14, 16, 8, 0, 12);
    ctx.fill();
    ctx.fillStyle = '#c9893a';
    ctx.font = 'bold 14px Baloo2Z, system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('🐚', 0, 2);
    ctx.restore();
  }

  function drawPartyBubbles(ctx) {
    if (!activity || activity.type !== 'bubbles' || !activity.pops) return;
    activity.pops.forEach(function (b) {
      if (!b.alive) return;
      ctx.strokeStyle = b.col;
      ctx.fillStyle = rgba(b.col, 0.2);
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.6)';
      ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.2, 0, TAU); ctx.fill();
    });
  }

  function tryPopBubbles(wx, wy) {
    if (!activity || activity.type !== 'bubbles' || !activity.pops) return false;
    var hit = false;
    activity.pops.forEach(function (b) {
      if (!b.alive) return;
      if (dist(wx, wy, b.x, b.y) < b.r + 8) {
        b.alive = false;
        hit = true;
        burst(b.x, b.y, 'spark', 8);
        if (AUD) AUD.pop();
      }
    });
    return hit;
  }

  /* ---------- UI ---------- */
  function el(tag, css, parent, html, cls) {
    var e = D.createElement(tag);
    if (css) e.style.cssText = css;
    if (html != null) e.innerHTML = html;
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  var BTN = 'position:relative;border:0;border-radius:48px;background:linear-gradient(#fff 0%,#fff 36%,#ffe3f4 100%);box-shadow:0 6px 0 #e58cc4,0 12px 22px rgba(120,40,100,.22);font:800 28px Baloo2Z,system-ui,sans-serif;color:#b03a8a;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:20;-webkit-tap-highlight-color:transparent;';


  /* ---------- Doodle, Zoe's underwater buddy ---------- */
  function makeDoodle() {
    doodle = {
      x: (player && player.x || 1040) - 80,
      y: (player && player.y || 750) + 24,
      vx: 0, vy: 0, flip: 1, scale: 0.9, phase: 1.2,
      reactUntil: 0, spin: 0, love: 0
    };
  }
  function stepDoodle(dt) {
    if (!doodle || !player) return;
    var follow = mode === 'play' || mode === 'title' || mode === 'palace' || mode === 'trip';
    if (!follow) return;
    if (doodle.snuggleUntil && time < doodle.snuggleUntil) {
      var sx = player.x + (player.flip || 1) * 26;
      var sy = player.y + 10;
      doodle.x += (sx - doodle.x) * 0.22;
      doodle.y += (sy - doodle.y) * 0.22;
      doodle.spin = 0;
      if (player) player.pose = 'hug';
      return;
    }
    if (doodle.snuggleUntil && time >= doodle.snuggleUntil) {
      doodle.snuggleUntil = 0;
      if (player && player.pose === 'hug') player.pose = 'idle';
    }
    var tx = player.x - player.flip * 86;
    var ty = player.y + 28 + Math.sin(time * 2.4) * 8;
    var dx = tx - doodle.x, dy = ty - doodle.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d > 6) {
      var sp = Math.min(280, 70 + d * 1.6);
      doodle.x += dx / d * sp * dt;
      doodle.y += dy / d * sp * dt;
      if (Math.abs(dx) > 3) doodle.flip = dx >= 0 ? 1 : -1;
    }
    if (doodle.reactUntil && time < doodle.reactUntil) {
      doodle.spin += 8 * dt;
      if (Math.random() < 0.3) burst(doodle.x, doodle.y - 24, 'heart', 1);
    } else doodle.spin = 0;
  }
  function doodleReact() {
    if (!doodle) return;
    var close = player && (mode === 'play' || mode === 'palace' || mode === 'trip' || mode === 'mini') && dist(player.x, player.y, doodle.x, doodle.y) < 120;
    if (close) {
      doodle.snuggleUntil = time + 2.5;
      doodle.reactUntil = 0;
      doodle.spin = 0;
      if (player) player.pose = 'hug';
      burst(player.x, player.y - 20, 'heart', 16);
      burst(doodle.x, doodle.y - 10, 'spark', 8);
      if (AUD) AUD.hug();
      say('hugs', 1);
      if (!save.discoveries.snuggle) discover('snuggle');
      return;
    }
    doodle.reactUntil = time + 1.1;
    doodle.spin = 0;
    burst(doodle.x, doodle.y - 20, 'heart', 12);
    burst(doodle.x, doodle.y - 10, 'spark', 8);
    if (AUD) AUD.chime();
    say('play', 0.8);
  }
  function drawDoodle(ctx, o) {
    var t = o.t != null ? o.t : time;
    var bob = Math.sin(t * 2.6 + (o.phase || 0)) * 5;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 0.9) * (o.flip || 1), o.scale || 0.9);
    if (o.spin) ctx.rotate(o.spin);
    // air bubble helmet
    var br = 54;
    var g = ctx.createRadialGradient(-14, -20, 4, 0, -6, br);
    g.addColorStop(0, 'rgba(255,255,255,.5)');
    g.addColorStop(0.5, 'rgba(180,230,255,.12)');
    g.addColorStop(1, 'rgba(140,200,255,.4)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -8, br, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-16, -26, 16, -2.2, -0.55); ctx.stroke();
    // Doodle — chubby orange-and-white tabby, pink nose, matching Doodle & Zoe
    var OR = '#f5a142', ORD = '#dc7f2a', WH = '#fffaf3', PN = '#ff9fb8';
    var tw = Math.sin(t * 2.6) * 5;
    ctx.strokeStyle = OR;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, -8);
    ctx.quadraticCurveTo(-36, -16, -34 + tw * 0.4, -36 + tw);
    ctx.stroke();
    ctx.strokeStyle = ORD;
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-28, -22); ctx.lineTo(-31, -26); ctx.stroke();
    ctx.fillStyle = WH;
    ctx.beginPath(); ctx.arc(-34 + tw * 0.4, -36 + tw, 5, 0, TAU); ctx.fill();
    // paws
    [[-14, 14], [-2, 16], [10, 16], [20, 14]].forEach(function (p, i) {
      var lift = Math.max(0, Math.sin(t * 6 + i) * 3);
      ctx.strokeStyle = i % 2 ? ORD : OR;
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(p[0], 2); ctx.lineTo(p[0], 14 - lift); ctx.stroke();
      ctx.fillStyle = WH;
      ctx.beginPath(); ctx.ellipse(p[0] + 1, 15 - lift, 5.5, 4, 0, 0, TAU); ctx.fill();
    });
    // body
    ctx.fillStyle = OR;
    ctx.beginPath(); ctx.ellipse(2, -6, 28, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = WH;
    ctx.beginPath(); ctx.ellipse(8, 0, 16, 10, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = ORD;
    ctx.lineWidth = 3;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(-12 + i * 8, -18, 7, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
    }
    // head
    ctx.fillStyle = OR;
    ctx.beginPath(); ctx.arc(18, -26, 18, 0, TAU); ctx.fill();
    ctx.fillStyle = WH;
    ctx.beginPath(); ctx.ellipse(24, -22, 8, 7, 0, 0, TAU); ctx.fill();
    // ears
    ctx.fillStyle = OR;
    ctx.beginPath(); ctx.moveTo(8, -38); ctx.lineTo(10, -52); ctx.lineTo(20, -40); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(22, -42); ctx.lineTo(32, -54); ctx.lineTo(34, -38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd0e0';
    ctx.beginPath(); ctx.moveTo(11, -40); ctx.lineTo(12, -48); ctx.lineTo(17, -40); ctx.closePath(); ctx.fill();
    // face
    var blink = (((t + 0.8) % 3.6) < 0.14) ? 0.15 : 1;
    ctx.fillStyle = '#3a2b2b';
    if (blink > 0.4) {
      ctx.beginPath(); ctx.ellipse(16, -28, 2.6, 3.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(28, -30, 2.6, 3.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(17, -29.4, 1, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(29, -31.4, 1, 0, TAU); ctx.fill();
    } else {
      ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.strokeStyle = '#3a2b2b';
      ctx.beginPath(); ctx.moveTo(14, -28); ctx.lineTo(18, -28); ctx.moveTo(26, -30); ctx.lineTo(30, -30); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,130,160,.45)';
    ctx.beginPath(); ctx.ellipse(14, -22, 3.4, 2, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(30, -23, 3.4, 2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = PN;
    ctx.beginPath(); ctx.moveTo(22, -20); ctx.lineTo(26, -20); ctx.lineTo(24, -17.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4a3a3a';
    ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(24, -18, 4, 0.3, Math.PI - 0.3); ctx.stroke();
    // pink bow, just like Doodle in Doodle & Zoe
    ctx.fillStyle = '#ff8fc8';
    ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(2, -50); ctx.lineTo(2, -38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(18, -50); ctx.lineTo(18, -38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(10, -44, 3, 0, TAU); ctx.fill();
    if ((o && o.hat === 'chef') || (mini && mini.id === 'cake' && mode === 'mini')) {
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(0, -62, 16, 6, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff8fb';
      ctx.beginPath(); ctx.ellipse(0, -74, 14, 14, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff6fa8';
      ctx.beginPath(); ctx.arc(0, -88, 4, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- Palace home ---------- */
  var ROOMW = 1400, ROOMH = 920;
  var WALLS = {
    pink: ['#ffe4f2', '#ffc0e0'],
    lavender: ['#efe4ff', '#d7c4ff'],
    peach: ['#ffe8d6', '#ffd0b0'],
    mint: ['#d8f8ee', '#b4eedc'],
    sky: ['#d6f1ff', '#b4e0ff']
  };
  var HOME_ITEMS = [
    { t: 'lamp', icon: '🪔' },
    { t: 'rug', icon: '⭐' },
    { t: 'mirror', icon: '🪞' },
    { t: 'plush', icon: '🎀' },
    { t: 'plant', icon: '🌿' },
    { t: 'pillow', icon: '💖' },
    { t: 'shelf', icon: '📦' }
  ];
  var HOME_COLS = ['#ff9cc8', '#ffe08a', '#c9a0ff', '#7ad4d0', '#ffb38a'];

  function palaceDoors(room) {
    if (room === 'hall') {
      return [
        { to: 'bedroom', x: 220, y: 430, icon: '🛏️' },
        { to: 'treasure', x: 1180, y: 430, icon: '💎' },
        { to: 'ballroom', x: 700, y: 260, icon: '💃' },
        { to: 'garden', x: 980, y: 320, icon: '🌸' },
        { to: 'exit', x: 700, y: 800, icon: '🚪' }
      ];
    }
    return [{ to: 'hall', x: 700, y: 820, icon: '🚪' }];
  }

  function enterPalace(room) {
    if (mode !== 'palace') {
      lagoonReturn = { x: player.x, y: player.y, camX: camX, camY: camY };
    }
    hideGreet();
    activity = null;
    if (player) { player.riding = null; player.twirl = 0; }
    tricks = null;
    if (!palace) {
      palace = { room: 'hall', party: false, sel: null, drag: null, decorMode: false, anemones: [], confetti: 0 };
    }
    goPalaceRoom(room || 'hall', true);
    setMode('palace');
    if (!save.discoveries.palace) discover('palace');
    if (AUD) AUD.setMood('palace');
    if (AUD) AUD.chime();
    say('pretty', 1);
    updateHud();
  }
  function exitPalace() {
    var r = lagoonReturn || { x: 1040, y: 840, camX: 1040 - viewW / 2, camY: 840 - viewH / 2 };
    if (player) {
      player.x = r.x; player.y = r.y; player.tx = r.x; player.ty = r.y; player.vx = 0; player.vy = 0;
    }
    camX = r.camX; camY = r.camY;
    if (player && dist(player.x, player.y, 780, 840) < 130) {
      player.x = 780; player.y = 960; player.tx = 780; player.ty = 960;
      camX = player.x - viewW / 2; camY = player.y - viewH / 2;
    }
    palaceExitUntil = time + 1.6;
    if (palace) { palace.party = false; palace.decorMode = false; palace.sel = null; palace.drag = null; }
    setMode('play');
    if (AUD) AUD.setMood('play');
    if (AUD) AUD.chime();
  }
  function goPalaceRoom(name, snap) {
    palace.room = name || 'hall';
    palace.sel = null; palace.drag = null;
    if (name !== 'bedroom') palace.decorMode = false;
    if (name !== 'ballroom') palace.party = false;
    var doors = palaceDoors(name);
    var start = doors.filter(function (d) { return d.to === 'hall' || d.to === 'exit'; })[0];
    var px = 700, py = 540;
    if (player) {
      player.x = px; player.y = py; player.tx = px; player.ty = py; player.vx = 0; player.vy = 0;
    }
    if (doodle) { doodle.x = px - 70; doodle.y = py + 20; }
    camX = clamp(px - viewW / 2, 0, Math.max(0, ROOMW - viewW));
    camY = 0;
    if (name === 'garden' && (!palace.anemones || !palace.anemones.length)) {
      palace.anemones = [];
      var cols = ['#ff9cc8', '#c9a0ff', '#ffe08a', '#7ad4d0', '#ffb38a'];
      for (var i = 0; i < 8; i++) {
        palace.anemones.push({ x: 220 + (i % 4) * 260 + (i > 3 ? 80 : 0), y: 520 + (i % 3) * 110, col: cols[i % 5], phase: i, glow: 0 });
      }
    }
    if (AUD) {
      if (name === 'ballroom' && palace.party) AUD.setMood('dance');
      else AUD.setMood('palace');
    }
    if (UI.decoBtn) UI.decoBtn.style.display = name === 'bedroom' ? 'flex' : 'none';
    if (UI.decoPal && name !== 'bedroom') {
      palace.decorMode = false;
      UI.decoPal.style.display = 'none';
      if (UI.decoBtn) UI.decoBtn.style.outline = 'none';
    }
  }

  function palaceOccupants() {
    var list = [];
    if (!palace) return list;
    function add(id, x, y) {
      var n = npcs.filter(function (q) { return q.id === id; })[0];
      if (!n) return;
      list.push({ npc: n, x: x, y: y });
    }
    var r = palace.room;
    if (r === 'hall') { add('mom', 500, 600); add('dad', 900, 600); }
    if (r === 'treasure') add('alex', 500, 620);
    if (r === 'ballroom') { add('mom', 480, 600); add('dad', 900, 600); add('alex', 700, 540); }
    if (r === 'garden') {
      add('glow', 400, 640);
      if (visitor) add('guest', 1100, 620);
    }
    if (r === 'ballroom' && palace.party) {
      ['dolphin', 'turtle', 'seahorse'].forEach(function (id, i) { add(id, 360 + i * 260, 720); });
    }
    return list;
  }

  function startPalaceParty() {
    if (!palace) return;
    palace.party = true;
    palace.confetti = time + 8;
    if (AUD) { AUD.setMood('dance'); AUD.yay(); }
    say('dance', 1.2);
    burst(player.x, player.y - 20, 'heart', 16);
    burst(player.x, player.y, 'star', 16);
  }

  function stepPalace(dt) {
    if (!palace) return;
    // keep player in the room
    if (player && !player.riding) {
      player.x = clamp(player.x, 80, ROOMW - 80);
      player.y = clamp(player.y, 80, ROOMH - 80);
      player.tx = clamp(player.tx, 80, ROOMW - 80);
      player.ty = clamp(player.ty, 80, ROOMH - 80);
    }
    camTX = player.x - viewW / 2;
    camTY = player.y - viewH * 0.58;
    camX = lerp(camX, camTX, 0.1);
    camY = lerp(camY, camTY, 0.1);
    camX = clamp(camX, 0, Math.max(0, ROOMW - viewW));
    camY = clamp(camY, 0, Math.max(0, ROOMH - viewH));
    if (palace.party) {
      if (Math.random() < 0.35) {
        burst(200 + Math.random() * 1000, 200 + Math.random() * 400, Math.random() < 0.5 ? 'heart' : 'star', 1);
      }
      if (player) player.pose = 'dance';
    } else if (player && player.pose === 'dance' && !(player.twirlT && time < player.twirlT)) {
      player.pose = 'idle';
    }
    if (palace.anemones) {
      palace.anemones.forEach(function (a) {
        if (a.glow > 0) a.glow -= dt;
      });
    }
    // auto-enter a door if swimming into it
    var doors = palaceDoors(palace.room);
    if (player && !palace.drag) {
      for (var i = 0; i < doors.length; i++) {
        if (dist(player.x, player.y, doors[i].x, doors[i].y) < 46 && player.swim > 0.4) {
          if (doors[i].to === 'exit') exitPalace();
          else goPalaceRoom(doors[i].to);
          break;
        }
      }
    }
  }

  function drawPalaceFloor(ctx, col1, col2) {
    var g = ctx.createLinearGradient(0, 0, 0, ROOMH);
    g.addColorStop(0, col1);
    g.addColorStop(1, col2);
    ctx.fillStyle = g;
    ctx.fillRect(-20, -20, ROOMW + 40, ROOMH + 40);
    // pearly floor
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    ctx.beginPath(); ctx.ellipse(ROOMW / 2, ROOMH - 40, ROOMW * 0.48, 90, 0, 0, TAU); ctx.fill();
  }
  function drawShellColumn(ctx, x, y, h, col, col2) {
    ctx.fillStyle = col2 || '#ffb0d8';
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x - 22, y - h + 30, 44, h - 16, 14); ctx.fill(); }
    else ctx.fillRect(x - 22, y - h + 30, 44, h - 16);
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    ctx.fillRect(x - 14, y - h + 40, 8, h - 40);
    drawSpiralShell(ctx, x, y - h, 36, col || '#ffe08a', col2 || '#ff8ec4', time, 0.1);
  }
  function drawInteriorDoor(ctx, d, lit) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.fillStyle = lit ? '#ffe08a' : '#ffd0ea';
    ctx.beginPath();
    ctx.moveTo(-34, 28); ctx.lineTo(-34, -40); ctx.quadraticCurveTo(0, -78, 34, -40); ctx.lineTo(34, 28);
    ctx.fill();
    ctx.strokeStyle = '#e89840';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '800 28px Baloo2Z,system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.icon, 0, -18);
    ctx.restore();
  }

  function drawPalaceHall(ctx) {
    drawPalaceFloor(ctx, '#ffe8f6', '#f0c8e8');
    // stained windows
    [[200, 200], [700, 140], [1200, 200]].forEach(function (w, i) {
      var lg = ctx.createLinearGradient(w[0], w[1] - 60, w[0], w[1] + 50);
      lg.addColorStop(0, ['#ffe08a', '#c9a0ff', '#7ad4ff'][i]);
      lg.addColorStop(1, 'rgba(255,255,255,.3)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(w[0] - 36, w[1] + 50); ctx.lineTo(w[0] - 36, w[1]); ctx.quadraticCurveTo(w[0], w[1] - 80, w[0] + 36, w[1]); ctx.lineTo(w[0] + 36, w[1] + 50);
      ctx.fill();
    });
    drawShellColumn(ctx, 360, 520, 280, '#ffe08a', '#ff8ec4');
    drawShellColumn(ctx, 1040, 520, 280, '#e8d0ff', '#b070d0');
    // chandelier pearls
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(700, 0); ctx.lineTo(700, 80); ctx.stroke();
    for (var i = -3; i <= 3; i++) {
      var pg = ctx.createRadialGradient(700 + i * 22 - 2, 110, 1, 700 + i * 22, 112, 8);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, i % 2 ? '#ffe08a' : '#ffd0ea');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(700 + i * 22, 112, 7, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ffb0d8';
    ctx.beginPath(); ctx.ellipse(700, 680, 260, 70, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe8f4';
    ctx.beginPath(); ctx.ellipse(700, 680, 180, 44, 0, 0, TAU); ctx.fill();
    palaceDoors('hall').forEach(function (d) { drawInteriorDoor(ctx, d, true); });
    ctx.fillStyle = '#c2185b';
    ctx.font = '800 42px Baloo2Z,system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('💖', 700, 200);
  }

  function drawClamBed(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#e070a0';
    ctx.beginPath(); ctx.ellipse(0, 34, 168, 42, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff0f8';
    ctx.beginPath(); ctx.ellipse(0, 12, 152, 44, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffb0d4';
    ctx.beginPath(); ctx.ellipse(0, 8, 120, 28, 0, 0, TAU); ctx.fill();
    // open lid
    ctx.fillStyle = '#ff8ec4';
    ctx.beginPath(); ctx.ellipse(0, -56, 148, 54, -0.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe0f0';
    ctx.beginPath(); ctx.ellipse(0, -52, 128, 42, -0.12, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(200,80,130,.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -50, 130, 48, -0.15, 0, TAU); ctx.stroke();
    // pearl pillows
    var pg = ctx.createRadialGradient(-40, 0, 4, -30, 8, 28);
    pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#ffd0ea');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.ellipse(-40, 4, 36, 22, -0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(30, 6, 28, 18, 0.15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff8fc8';
    heartPath(ctx, 30, 4, 8); ctx.fill();
    ctx.restore();
  }
  function drawVanity(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    // table
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(-50, 10, 100, 16);
    ctx.fillRect(-40, 26, 12, 24);
    ctx.fillRect(28, 26, 12, 24);
    // sea-glass mirror
    var g = ctx.createLinearGradient(0, -80, 0, 10);
    g.addColorStop(0, '#e8fff8');
    g.addColorStop(1, '#b8e8ff');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -40, 44, 54, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#c9a0ff';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(-12, -54, 12, 18, -0.3, 0, TAU); ctx.fill();
    // sparkle so it reads as dress-up
    ctx.fillStyle = '#ffe08a';
    starPath(ctx, 30, -80, 7, 5); ctx.fill();
    ctx.restore();
  }
  function drawHomeItem(ctx, it) {
    var col = HOME_COLS[it.col || 0];
    ctx.save();
    ctx.translate(it.x, it.y);
    if (it.t === 'lamp') {
      ctx.fillStyle = '#ffe08a';
      ctx.fillRect(-6, 0, 12, 36);
      var g = ctx.createRadialGradient(-4, -16, 2, 0, -10, 22);
      g.addColorStop(0, '#fff'); g.addColorStop(1, col);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, -12, 18, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,180,.35)';
      ctx.beginPath(); ctx.arc(0, -12, 28, 0, TAU); ctx.fill();
    } else if (it.t === 'rug') {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (var k = 0; k < 10; k++) {
        var a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 18 : 38;
        if (k) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.55);
        else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.55);
      }
      ctx.closePath(); ctx.fill();
      kawaiiFace(ctx, 0, 0, 8, time, it.x);
    } else if (it.t === 'mirror') {
      ctx.fillStyle = '#d0fff4';
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 34, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 5; ctx.stroke();
    } else if (it.t === 'plush') {
      // little mer-cat plush
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(0, 0, 22, 16, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(16, -10, 12, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(13, -12, 2.4, 0, TAU); ctx.arc(20, -12, 2.4, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3a2a60';
      ctx.beginPath(); ctx.arc(13.4, -12, 1.2, 0, TAU); ctx.arc(20.4, -12, 1.2, 0, TAU); ctx.fill();
    } else if (it.t === 'plant') {
      ctx.fillStyle = '#e8d0a0';
      ctx.fillRect(-10, 8, 20, 16);
      ctx.fillStyle = col;
      for (var i = 0; i < 5; i++) {
        var a = -1.2 + i * 0.6;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 8, -8 + Math.sin(a) * 4, 7, 16, a, 0, TAU); ctx.fill();
      }
    } else if (it.t === 'pillow') {
      ctx.fillStyle = col;
      heartPath(ctx, 0, 0, 22); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)';
      heartPath(ctx, -4, -4, 10); ctx.fill();
    } else if (it.t === 'shelf') {
      ctx.fillStyle = col;
      ctx.fillRect(-36, -6, 72, 10);
      ctx.fillRect(-34, 0, 8, 20);
      ctx.fillRect(26, 0, 8, 20);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-12, -14, 6, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(10, -14, 6, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function drawPalaceBedroom(ctx) {
    var wall = WALLS[save.home.wall] || WALLS.pink;
    drawPalaceFloor(ctx, wall[0], wall[1]);
    // scalloped wallpaper dots
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    for (var i = 0; i < 18; i++) {
      ctx.beginPath(); ctx.arc(80 + (i * 97) % 1240, 80 + (i * 53) % 260, 8, 0, TAU); ctx.fill();
    }
    // window + curtains
    ctx.fillStyle = '#b8e8ff';
    ctx.beginPath(); ctx.ellipse(700, 180, 70, 80, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(680, 160, 20, 28, -0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff8ec4';
    ctx.beginPath(); ctx.moveTo(620, 100); ctx.quadraticCurveTo(640, 220, 620, 280); ctx.lineTo(660, 280); ctx.quadraticCurveTo(660, 180, 700, 110); ctx.fill();
    ctx.beginPath(); ctx.moveTo(780, 100); ctx.quadraticCurveTo(760, 220, 780, 280); ctx.lineTo(740, 280); ctx.quadraticCurveTo(740, 180, 700, 110); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(630, 96, 140, 14);
    drawShellColumn(ctx, 160, 560, 300, '#ffe08a', '#ff8ec4');
    drawShellColumn(ctx, 1240, 560, 300, '#e8d0ff', '#b070d0');
    // starfish rug
    ctx.fillStyle = '#ff9cc8';
    ctx.save(); ctx.translate(700, 680);
    starPath(ctx, 0, 0, 120, 5); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    starPath(ctx, 0, 0, 70, 5); ctx.fill();
    ctx.restore();
    drawClamBed(ctx, 700, 500);
    drawVanity(ctx, 1140, 540);
    // bedside pearl lamps
    [[460, 500], [940, 500]].forEach(function (lp) {
      ctx.fillStyle = '#ffe08a';
      ctx.fillRect(lp[0] - 6, lp[1], 12, 36);
      var lg = ctx.createRadialGradient(lp[0] - 4, lp[1] - 16, 2, lp[0], lp[1] - 10, 22);
      lg.addColorStop(0, '#fff'); lg.addColorStop(1, '#ffd0ea');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(lp[0], lp[1] - 12, 18, 0, TAU); ctx.fill();
    });
    (save.home.items || []).forEach(function (it) { drawHomeItem(ctx, it); });
    if (palace.sel) {
      ctx.strokeStyle = '#ff5fb4';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(palace.sel.x, palace.sel.y, 36, 0, TAU); ctx.stroke();
    }
    palaceDoors('bedroom').forEach(function (d) { drawInteriorDoor(ctx, d, true); });
  }

  function drawPalaceTreasure(ctx) {
    drawPalaceFloor(ctx, '#fff4d8', '#e8c878');
    // shelves
    [[280, 280], [700, 240], [1120, 280], [280, 520], [700, 500], [1120, 520]].forEach(function (s) {
      ctx.fillStyle = 'rgba(255,244,216,.7)';
      ctx.fillRect(s[0] - 150, s[1] - 70, 300, 70);
      ctx.strokeStyle = 'rgba(200,140,60,.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(s[0] - 150, s[1] - 70, 300, 70);
      ctx.fillStyle = '#e8b86a';
      ctx.fillRect(s[0] - 150, s[1], 300, 16);
      ctx.fillRect(s[0] - 140, s[1] + 16, 14, 28);
      ctx.fillRect(s[0] + 126, s[1] + 16, 14, 28);
    });
    // cute starter treasures so shelves never look bare
    function shelfToy(kind, x, y, col) {
      ctx.save(); ctx.translate(x, y);
      if (kind === 'conch') {
        ctx.fillStyle = col || '#ffe0d0';
        ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, -0.3, 0, TAU); ctx.fill();
        ctx.fillStyle = '#ffb0c8';
        ctx.beginPath(); ctx.ellipse(6, 0, 8, 6, -0.3, 0, TAU); ctx.fill();
      } else if (kind === 'star') {
        ctx.fillStyle = col || '#ffb38a';
        starPath(ctx, 0, 0, 16, 5); ctx.fill();
        kawaiiFace(ctx, 0, 0, 6, time, x);
      } else if (kind === 'jar') {
        ctx.fillStyle = 'rgba(180,230,255,.55)';
        ctx.beginPath(); ctx.ellipse(0, 6, 12, 14, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = col || '#ff9cc8';
        ctx.beginPath(); ctx.arc(0, 8, 5, 0, TAU); ctx.fill();
        ctx.fillStyle = '#ffe08a';
        ctx.fillRect(-8, -8, 16, 6);
      } else if (kind === 'crown') {
        ctx.fillStyle = '#ffd56a';
        ctx.beginPath();
        ctx.moveTo(-14, 8); ctx.lineTo(-14, -4); ctx.lineTo(-6, 4); ctx.lineTo(0, -10); ctx.lineTo(6, 4); ctx.lineTo(14, -4); ctx.lineTo(14, 8);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ff6fa8';
        ctx.beginPath(); ctx.arc(0, -10, 3, 0, TAU); ctx.fill();
      } else if (kind === 'plant') {
        ctx.fillStyle = '#e8d0a0';
        ctx.fillRect(-8, 6, 16, 10);
        ctx.fillStyle = col || '#7aefc2';
        for (var i = 0; i < 4; i++) {
          var a = -1.1 + i * 0.7;
          ctx.beginPath(); ctx.ellipse(Math.cos(a) * 6, -4 + Math.sin(a) * 3, 5, 12, a, 0, TAU); ctx.fill();
        }
      } else if (kind === 'frame') {
        ctx.fillStyle = '#e8c878';
        ctx.fillRect(-16, -16, 32, 28);
        ctx.fillStyle = '#c8f0ff';
        ctx.fillRect(-12, -12, 24, 20);
        ctx.fillStyle = '#ff6fa8';
        heartPath(ctx, 0, -2, 7); ctx.fill();
      } else if (kind === 'coins') {
        ctx.fillStyle = '#ffd56a';
        ctx.beginPath(); ctx.ellipse(-6, 4, 10, 7, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(6, 0, 10, 7, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff0b0';
        ctx.beginPath(); ctx.ellipse(6, -1, 6, 3, 0, 0, TAU); ctx.fill();
      } else if (kind === 'scroll') {
        ctx.fillStyle = '#ffe9c4';
        ctx.fillRect(-14, -8, 28, 16);
        ctx.fillStyle = '#e8c878';
        ctx.beginPath(); ctx.ellipse(-14, 0, 4, 8, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(14, 0, 4, 8, 0, 0, TAU); ctx.fill();
      } else if (kind === 'comb') {
        ctx.fillStyle = col || '#c9a0ff';
        ctx.fillRect(-14, -4, 28, 6);
        for (var i = 0; i < 6; i++) ctx.fillRect(-12 + i * 5, 2, 3, 10);
      } else if (kind === 'plush') {
        ctx.fillStyle = col || '#ff9cc8';
        ctx.beginPath(); ctx.ellipse(0, 2, 14, 10, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(10, -6, 8, 0, TAU); ctx.fill();
        kawaiiFace(ctx, 10, -6, 6, time, y);
      } else {
        ctx.fillStyle = col || '#e0f0ff';
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 10, 0, 0, TAU); ctx.fill();
        kawaiiFace(ctx, 0, 0, 6, time, x);
      }
      ctx.restore();
    }
    shelfToy('conch', 170, 250, '#ffe0d0');
    shelfToy('star', 320, 248);
    shelfToy('jar', 390, 246, '#7ad4ff');
    shelfToy('crown', 1060, 250);
    shelfToy('plant', 1140, 248, '#7aefc2');
    shelfToy('frame', 1220, 244);
    shelfToy('scroll', 1300, 250);
    shelfToy('plush', 620, 470, '#ff9cc8');
    shelfToy('coins', 700, 474);
    shelfToy('comb', 780, 470, '#c9a0ff');
    shelfToy('jar', 1060, 490, '#ffd0ea');
    shelfToy('star', 1140, 488, '#ffe08a');
    shelfToy('conch', 1220, 492, '#fff4d0');
    shelfToy('plant', 1300, 490, '#c9a0ff');
    // pearls
    (pearls || []).forEach(function (p, i) {
      var x = 200 + (i % 5) * 70, y = 250 + Math.floor(i / 5) * 50;
      if (!p.got) { ctx.globalAlpha = 0.25; }
      var pg = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 12);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#ff6fa8');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
      if (p.got) {
        ctx.fillStyle = '#ff8fc8';
        ctx.beginPath();
        ctx.arc(x, y + 22, 3, 0, TAU);
        ctx.fill();
      }
    });
    // letters
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L, i) {
      var x = 620 + (i % 9) * 46, y = 210 + Math.floor(i / 9) * 52;
      var got = save.letters && save.letters[L];
      ctx.globalAlpha = got ? 1 : 0.22;
      ctx.fillStyle = got ? '#ffe8f4' : '#eee';
      ctx.beginPath(); ctx.ellipse(x, y, 16, 13, 0, 0, TAU); ctx.fill();
      var kind = i % 3;
      if (kind === 0) drawFunSparkle(ctx, x, y, 8, 0);
      else if (kind === 1) drawFunHeart(ctx, x, y, 12, '#ff5fa8');
      else drawFunGem(ctx, x, y, 0.65);
      ctx.globalAlpha = 1;
    });
    // found treasures
    var finds = [
      ['chest', '📦', 240, 500], ['grotto', '🕳️', 340, 500], ['carnival', '🎡', 440, 500],
      ['current', '🌈', 240, 600], ['boing', '🫧', 340, 600], ['palace', '🏰', 440, 600]
    ];
    finds.forEach(function (f) {
      var on = save.discoveries && save.discoveries[f[0]];
      ctx.globalAlpha = on ? 1 : 0.25;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(f[2], f[3], 28, 0, TAU); ctx.fill();
      ctx.font = '28px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(f[1], f[2], f[3] + 1);
      ctx.globalAlpha = 1;
    });
    // a little open chest on the floor
    ctx.save();
    ctx.translate(1100, 700);
    ctx.fillStyle = '#c9893a';
    ctx.fillRect(-40, -10, 80, 36);
    ctx.fillStyle = '#e0a84a';
    ctx.beginPath(); ctx.ellipse(0, -36, 40, 16, -0.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    for (var i = 0; i < 5; i++) { starPath(ctx, -16 + i * 8, -8, 5, 5); ctx.fill(); }
    ctx.restore();
    palaceDoors('treasure').forEach(function (d) { drawInteriorDoor(ctx, d, true); });
  }

  function drawPalaceBallroom(ctx) {
    drawPalaceFloor(ctx, '#ffe0f4', '#e8b8dc');
    // dance floor
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 12; c++) {
        ctx.fillStyle = (r + c) % 2 ? 'rgba(255,180,220,.35)' : 'rgba(255,255,255,.28)';
        ctx.fillRect(280 + c * 70, 420 + r * 36, 70, 36);
      }
    }
    // two shell thrones
    function throne(x, y, col) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(-40, 40); ctx.lineTo(-40, -20);
      for (var i = 0; i <= 6; i++) {
        var a = Math.PI + i * Math.PI / 6;
        ctx.lineTo(Math.cos(a) * 48, -20 + Math.sin(a) * 60);
      }
      ctx.lineTo(40, 40); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath(); ctx.ellipse(0, 28, 36, 12, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    throne(400, 340, '#c9a0ff');
    throne(1000, 340, '#ff9cc8');
    drawSeahorse(ctx, { x: 250, y: 370, t: time, flip: 1, scale: 1.35, phase: 0.2, col: '#ff9cc8', col2: '#ff6fa8' });
    drawSeahorse(ctx, { x: 1150, y: 370, t: time, flip: -1, scale: 1.35, phase: 1.1, col: '#ffd1a8', col2: '#ff9a6a' });
    // chandeliers
    [500, 700, 900].forEach(function (x, i) {
      ctx.strokeStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 70); ctx.stroke();
      for (var k = -2; k <= 2; k++) {
        ctx.fillStyle = k % 2 ? '#ffe08a' : '#fff';
        ctx.beginPath(); ctx.arc(x + k * 16, 88, 6, 0, TAU); ctx.fill();
      }
    });
    palaceDoors('ballroom').forEach(function (d) { drawInteriorDoor(ctx, d, true); });
  }

  function drawPalaceGarden(ctx) {
    drawPalaceFloor(ctx, '#d8f8ee', '#b8e0d0');
    // sandy beds
    ctx.fillStyle = 'rgba(236,214,150,.7)';
    ctx.beginPath(); ctx.ellipse(400, 700, 260, 70, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1000, 720, 240, 64, 0, 0, TAU); ctx.fill();
    // coral clumps
    [[220, 660, '#ff9cc8'], [320, 740, '#c9a0ff'], [1080, 680, '#ffe08a'], [1220, 740, '#7ad4d0']].forEach(function (c) {
      ctx.fillStyle = c[2];
      for (var i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(c[0] + (i - 1.5) * 10, c[1] - 18 - (i % 2) * 8, 7, 22, (i - 1.5) * 0.2, 0, TAU);
        ctx.fill();
      }
    });
    (palace.anemones || []).forEach(function (a) {
      var pulse = 1 + (a.glow > 0 ? 0.2 : 0) + Math.sin(time * 2 + a.phase) * 0.08;
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.globalAlpha = 0.85;
      for (var k = 0; k < 7; k++) {
        var ang = -Math.PI / 2 + k * TAU / 7 + Math.sin(time * 1.6 + k) * 0.15;
        ctx.fillStyle = a.col;
        ctx.beginPath();
        ctx.ellipse(Math.cos(ang) * 10, Math.sin(ang) * 8, 8, 22 * pulse, ang, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      var lg = ctx.createRadialGradient(-3, -4, 1, 0, 0, 14);
      lg.addColorStop(0, '#fff'); lg.addColorStop(1, a.col);
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.fill();
      if (a.glow > 0) {
        ctx.globalAlpha = a.glow;
        ctx.fillStyle = 'rgba(255,255,200,.6)';
        ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.fill();
        ctx.globalAlpha = 1;
      }
      kawaiiFace(ctx, 0, -2, 6, time, a.phase);
      ctx.restore();
    });
    // twinkle
    ctx.fillStyle = 'rgba(255,255,230,.85)';
    for (var i = 0; i < 12; i++) {
      var a = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * 2 + i));
      ctx.globalAlpha = a;
      starPath(ctx, 180 + (i * 173) % 1100, 180 + (i * 67) % 280, 3 + i % 3, 4); ctx.fill();
    }
    ctx.globalAlpha = 1;
    palaceDoors('garden').forEach(function (d) { drawInteriorDoor(ctx, d, true); });
  }

  function drawPalace(ctx) {
    if (!palace) return;
    ctx.save();
    ctx.translate(-camX, -camY);
    var r = palace.room;
    if (r === 'bedroom') drawPalaceBedroom(ctx);
    else if (r === 'treasure') drawPalaceTreasure(ctx);
    else if (r === 'ballroom') drawPalaceBallroom(ctx);
    else if (r === 'garden') drawPalaceGarden(ctx);
    else drawPalaceHall(ctx);
    // occupants
    var occ = palaceOccupants();
    occ.forEach(function (o) {
      var n = o.npc;
      var oldx = n.x, oldy = n.y;
      n.x = o.x; n.y = o.y;
      if (palace.party) { n.pose = 'dance'; n.waveUntil = time + 1; }
      else n.pose = (n.waveUntil > time) ? 'wave' : 'idle';
      npcDraw(n);
      n.x = oldx; n.y = oldy;
    });
    if (doodle) drawDoodle(ctx, doodle);
    if (player) drawMermaid(ctx, playerObj());
    drawSparkTrail(ctx);
    drawParticles(ctx);
    ctx.restore();
  }

  function homeItemAt(wx, wy) {
    var items = (save.home && save.home.items) || [];
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      if (dist(wx, wy, it.x, it.y) < 40) return it;
    }
    return null;
  }
  function addHomeItem(kind) {
    if (!save.home.items) save.home.items = [];
    if (save.home.items.length >= 24) { if (AUD) AUD.chime(); return; }
    var it = { t: kind, x: 500 + Math.random() * 400, y: 400 + Math.random() * 200, col: 0 };
    save.home.items.push(it);
    persist();
    if (AUD) AUD.chime();
    burst(it.x, it.y, 'spark', 6);
    palace.sel = it;
  }
  function removeHomeItem(it) {
    var a = save.home.items, i = a.indexOf(it);
    if (i >= 0) a.splice(i, 1);
    persist();
    if (palace.sel === it) palace.sel = null;
    if (AUD) AUD.whoosh();
  }

  function palaceOnDown(w) {
    // doors
    var doors = palaceDoors(palace.room);
    for (var i = 0; i < doors.length; i++) {
      if (dist(w.x, w.y, doors[i].x, doors[i].y) < 56) {
        if (doors[i].to === 'exit') exitPalace();
        else goPalaceRoom(doors[i].to);
        if (AUD) AUD.chime();
        return true;
      }
    }
    if (doodle && dist(w.x, w.y, doodle.x, doodle.y) < 60) { doodleReact(); return true; }
    if (dist(w.x, w.y, player.x, player.y) < 64) {
      player.twirlT = time + 0.9; player.twirl = 0;
      burst(player.x, player.y - 20, 'heart', 10);
      if (AUD) AUD.yay();
      return true;
    }
    // occupants
    var occ = palaceOccupants();
    for (var i = 0; i < occ.length; i++) {
      if (dist(w.x, w.y, occ[i].x, occ[i].y) < 70) {
        var n = occ[i].npc;
        n.x = occ[i].x; n.y = occ[i].y;
        greetNpc(n);
        return true;
      }
    }
    if (palace.room === 'bedroom') {
      if (dist(w.x, w.y, 1140, 520) < 70) {
        dressFrom = 'palace';
        setMode('dress');
        if (AUD) AUD.dress();
        return true;
      }
      if (dist(w.x, w.y, 700, 520) < 90) {
        burst(700, 500, 'heart', 12);
        if (AUD) AUD.hug();
        say('love', 0.8);
        return true;
      }
      if (palace.decorMode) {
        var it = homeItemAt(w.x, w.y);
        if (it) {
          palace.drag = { it: it, ox: w.x - it.x, oy: w.y - it.y, moved: false, sx: w.x, sy: w.y };
          palace.sel = it;
          return true;
        } else if (palace.sel && dist(w.x, w.y, palace.sel.x, palace.sel.y - 44) < 28) {
          removeHomeItem(palace.sel);
          return true;
        } else palace.sel = null;
      }
    }
    if (palace.room === 'ballroom') {
      if (dist(w.x, w.y, 400, 340) < 70 || dist(w.x, w.y, 1000, 340) < 70 || (w.y > 420 && w.y < 720 && w.x > 280 && w.x < 1120)) {
        startPalaceParty();
        return true;
      }
    }
    if (palace.room === 'garden' && palace.anemones) {
      for (var i = 0; i < palace.anemones.length; i++) {
        var a = palace.anemones[i];
        if (dist(w.x, w.y, a.x, a.y) < 40) {
          a.glow = 1.2;
          burst(a.x, a.y - 10, 'spark', 8);
          burst(a.x, a.y, 'heart', 4);
          if (AUD) AUD.chime();
          return true;
        }
      }
    }
    if (palace.room === 'treasure') {
      burst(w.x, w.y, 'spark', 6);
      if (AUD) AUD.chime();
    }
    pointer.down = true;
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    return true;
  }
  function palaceOnMove(w) {
    if (palace && palace.drag) {
      if (dist(w.x, w.y, palace.drag.sx, palace.drag.sy) > 10) palace.drag.moved = true;
      if (palace.drag.moved) {
        palace.drag.it.x = clamp(w.x - palace.drag.ox, 80, ROOMW - 80);
        palace.drag.it.y = clamp(w.y - palace.drag.oy, 80, ROOMH - 80);
      }
      return true;
    }
    if (!pointer.down) return false;
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    return true;
  }
  function palaceOnUp() {
    if (palace && palace.drag) {
      if (!palace.drag.moved && palace.sel === palace.drag.it) {
        // tap to recolor
        palace.sel.col = ((palace.sel.col || 0) + 1) % HOME_COLS.length;
        if (AUD) AUD.dress();
      }
      persist();
      palace.drag = null;
    }
    pointer.down = false;
  }


  /* ---------- travel: Michigan lake & Florida beach ---------- */
  var TRIPW = 1400, TRIPH = 920;
  var TRIP_GATES = {
    michigan: { x: 3450, y: 480, icon: '🌲' },
    florida: { x: 3600, y: 2320, icon: '🌴' }
  };
  var TRIP_SPAWN = { michigan: { x: 820, y: 640 }, florida: { x: 780, y: 660 } };
  var TRIP_FAMILY = {
    michigan: {
      mom:  { who: 'mom',  x: 390, y: 368, wade: false, phase: 0.2 },
      dad:  { who: 'dad',  x: 560, y: 530, wade: true,  phase: 1.1 },
      alex: { who: 'alex', x: 610, y: 390, wade: false, phase: 2.0 }
    },
    florida: {
      mom:  { who: 'mom',  x: 580, y: 408, wade: true,  phase: 0.4 },
      dad:  { who: 'dad',  x: 360, y: 318, wade: false, phase: 1.4 },
      alex: { who: 'alex', x: 880, y: 330, wade: false, phase: 2.3 }
    }
  };

  function tripExitSpot() {
    return { x: 180, y: 800 };
  }

  function enterTrip(place) {
    if (place !== 'michigan' && place !== 'florida') place = 'michigan';
    if (mode === 'palace') {
      if (palace) { palace.party = false; palace.decorMode = false; palace.sel = null; palace.drag = null; }
      tripReturn = lagoonReturn || { x: 1040, y: 840, camX: 1040 - viewW / 2, camY: 840 - viewH / 2 };
    } else if (mode === 'play') {
      tripReturn = { x: player.x, y: player.y, camX: camX, camY: camY };
    } else if (mode !== 'trip') {
      tripReturn = { x: 1040, y: 750, camX: 1040 - viewW / 2, camY: 750 - viewH / 2 };
    }
    hideGreet();
    activity = null;
    if (player) { player.riding = null; player.twirl = 0; player.pose = 'idle'; }
    tricks = null;
    var sp = TRIP_SPAWN[place];
    trip = { place: place, act: null, actUntil: 0, loonA: 0, boat: 0, splash: [], friends: {} };
    if (player) {
      player.x = sp.x; player.y = sp.y; player.tx = sp.x; player.ty = sp.y;
      player.vx = 0; player.vy = 0;
    }
    if (doodle) { doodle.x = sp.x - 70; doodle.y = sp.y + 22; }
    camX = clamp(sp.x - viewW / 2, 0, Math.max(0, TRIPW - viewW));
    camY = clamp(sp.y - viewH / 2, 0, Math.max(0, TRIPH - viewH));
    setMode('trip');
    if (!save.discoveries[place]) discover(place);
    if (AUD) { AUD.setMood('trip'); AUD.chime(); }
    say('come', 1);
    updateHud();
    if (UI.travelMap) UI.travelMap.style.display = 'none';
  }

  function exitTrip() {
    var r = tripReturn || { x: 1040, y: 840, camX: 1040 - viewW / 2, camY: 840 - viewH / 2 };
    if (player) {
      player.x = r.x; player.y = r.y; player.tx = r.x; player.ty = r.y; player.vx = 0; player.vy = 0; player.pose = 'idle';
    }
    camX = r.camX; camY = r.camY;
    var gates = TRIP_GATES;
    if (player) {
      ['michigan', 'florida'].forEach(function (k) {
        if (dist(player.x, player.y, gates[k].x, gates[k].y) < 130) {
          player.x = gates[k].x; player.y = gates[k].y + 130;
          player.tx = player.x; player.ty = player.y;
          camX = player.x - viewW / 2; camY = player.y - viewH / 2;
        }
      });
    }
    tripExitUntil = time + 1.6;
    trip = null;
    setMode('play');
    if (AUD) { AUD.setMood('play'); AUD.chime(); }
    if (UI.travelMap) UI.travelMap.style.display = 'none';
  }

  function toggleTravelMap() {
    if (!UI.travelMap) return;
    if (mode === 'title' || mode === 'dress') return;
    var on = UI.travelMap.style.display === 'flex';
    UI.travelMap.style.display = on ? 'none' : 'flex';
    if (!on && UI.miniMenu) UI.miniMenu.style.display = 'none';
    if (!on && AUD) AUD.chime();
  }

  function stepTrip(dt) {
    if (!trip || !player) return;
    player.x = clamp(player.x, 80, TRIPW - 80);
    player.y = clamp(player.y, 80, TRIPH - 80);
    player.tx = clamp(player.tx, 80, TRIPW - 80);
    player.ty = clamp(player.ty, 80, TRIPH - 80);
    camTX = player.x - viewW / 2;
    camTY = player.y - viewH / 2;
    camX = lerp(camX, camTX, 0.1);
    camY = lerp(camY, camTY, 0.1);
    camX = clamp(camX, 0, Math.max(0, TRIPW - viewW));
    camY = clamp(camY, 0, Math.max(0, TRIPH - viewH));
    trip.loonA += dt;
    trip.boat += dt;
    if (trip.act && time > trip.actUntil) {
      trip.act = null;
      if (player.pose === 'hug' || player.pose === 'wave') player.pose = 'idle';
    }
    for (var i = trip.splash.length - 1; i >= 0; i--) {
      var s = trip.splash[i];
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 220 * dt;
      if (s.life <= 0) trip.splash.splice(i, 1);
    }
    var ex = tripExitSpot();
    if (!trip.act && dist(player.x, player.y, ex.x, ex.y) < 46 && player.swim > 0.4) {
      exitTrip();
    }
  }

  function tripFolks() {
    if (!trip) return [];
    var src = TRIP_FAMILY[trip.place];
    return ['mom', 'dad', 'alex'].map(function (id) {
      var f = src[id];
      return { id: id, who: f.who, x: f.x, y: f.y, wade: f.wade, phase: f.phase };
    });
  }

  function greetTripFamily(f) {
    var key = (trip.place === 'michigan' ? 'mi_' : 'fl_') + f.id;
    if (!save.discoveries[key]) discover(key);
    var act = f.id === 'mom' ? 'hug' : (f.id === 'dad' ? 'highfive' : 'splash');
    trip.act = { id: f.id, kind: act };
    trip.actUntil = time + 1.8;
    player.tx = player.x; player.ty = player.y; player.vx = 0; player.vy = 0;
    if (act === 'hug') {
      player.pose = 'hug';
      burst((player.x + f.x) / 2, (player.y + f.y) / 2 - 24, 'heart', 18);
      if (AUD) AUD.hug();
      say(pick(['hugs', 'love', 'hi_mom', 'hi_zoe', 'hi_zoe2']), 1.2);
    } else if (act === 'highfive') {
      player.pose = 'wave';
      burst((player.x + f.x) / 2, Math.min(player.y, f.y) - 36, 'star', 14);
      burst((player.x + f.x) / 2, Math.min(player.y, f.y) - 20, 'spark', 8);
      if (AUD) AUD.yay();
      say(pick(['hi_dad', 'hi_zoe', 'hi_zoe2', 'love', 'play']), 1.2);
    } else {
      player.pose = 'wave';
      splashBurst((player.x + f.x) / 2, Math.max(player.y, f.y) + 8, 16);
      burst((player.x + f.x) / 2, Math.max(player.y, f.y) - 10, 'spark', 6);
      if (AUD) AUD.whoosh();
      say(pick(['hi_alex', 'play', 'hi_zoe', 'hi_zoe2']), 1.2);
    }
  }

  function splashBurst(x, y, n) {
    n = n || 10;
    for (var i = 0; i < n; i++) {
      trip.splash.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 160,
        vy: -80 - Math.random() * 160,
        life: 0.5 + Math.random() * 0.5,
        r: 3 + Math.random() * 4
      });
    }
  }

  function greetTripCritter(kind, x, y) {
    var key = kind; // 'loon' | 'pelican' | 'manatee'
    if (!save.discoveries[key]) discover(key);
    burst(x, y - 16, 'heart', 8);
    burst(x, y, 'spark', 8);
    if (AUD) AUD.chime();
    say(pick(['friends', 'play', 'hi_zoe', 'hi_zoe2']), 1);
    if (kind === 'manatee' || kind === 'loon') splashBurst(x, y + 10, 8);
  }

  function drawHuman(ctx, o) {
    var t = o.t != null ? o.t : time;
    var who = o.who || 'mom';
    var scale = o.scale || (who === 'dad' ? 1.16 : who === 'alex' ? 0.84 : 1.04);
    var bob = Math.sin(t * 2.2 + (o.phase || 0)) * 2.4;
    var blink = (((t + (o.phase || 0)) % 3.6) < 0.15) ? 0.14 : 1;
    var pose = o.pose || 'idle';
    var skin = '#f7d5bf';
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale(scale * (o.flip || 1), scale);

    var armL = -0.15, armR = 0.15;
    if (pose === 'hug') { armL = 0.85; armR = 0.85; }
    else if (pose === 'highfive') { armR = -1.15; }
    else if (pose === 'splash') { armL = -0.6; armR = 0.7; }
    else { armL = -0.15 + Math.sin(t * 2 + (o.phase || 0)) * 0.08; armR = 0.15 + Math.cos(t * 2 + (o.phase || 0)) * 0.08; }

    // legs
    ctx.strokeStyle = skin;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    var legY = o.wade ? 18 : 36;
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(-9, legY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 8); ctx.lineTo(8, legY); ctx.stroke();
    if (!o.wade) {
      // little shoes / bare feet
      ctx.fillStyle = who === 'mom' ? '#ff8fc8' : (who === 'dad' ? '#3a8aaa' : '#5ad4b0');
      ctx.beginPath(); ctx.ellipse(-10, legY + 3, 7, 3.2, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(10, legY + 3, 7, 3.2, 0, 0, TAU); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.ellipse(0, 22, 22, 7, 0, 0, TAU); ctx.fill();
    }

    // torso / clothes
    if (who === 'mom') {
      ctx.fillStyle = '#ff9cc8';
      ctx.beginPath();
      ctx.moveTo(-14, -8);
      ctx.quadraticCurveTo(-16, 16, 0, 20);
      ctx.quadraticCurveTo(16, 16, 14, -8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath(); ctx.arc(0, 4, 4, 0, TAU); ctx.fill();
    } else if (who === 'dad') {
      ctx.fillStyle = '#3ad4c8';
      ctx.beginPath();
      ctx.roundRect ? (ctx.roundRect(-13, -12, 26, 22, 8), ctx.fill()) : (ctx.fillRect(-13, -12, 26, 22));
      ctx.fillStyle = '#2a9aaa';
      ctx.fillRect(-13, 8, 26, 8);
    } else {
      ctx.fillStyle = '#7aefc2';
      ctx.beginPath();
      ctx.roundRect ? (ctx.roundRect(-11, -8, 22, 18, 7), ctx.fill()) : (ctx.fillRect(-11, -8, 22, 18));
    }

    // arms
    ctx.strokeStyle = skin;
    ctx.lineWidth = 6;
    function arm(side, a) {
      var sx = side * 8, sy = -16;
      var ax = side * (14 + Math.cos(a) * 2);
      var ay = -8 + Math.sin(a) * 16;
      if (a < -0.7) { ax = side * 10; ay = -36 + Math.sin(a) * 4; }
      if (a > 0.6) { ax = side * 16; ay = 4; }
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(side * 16, sy + 6, ax, ay); ctx.stroke();
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.arc(ax, ay, 3.4, 0, TAU); ctx.fill();
    }
    arm(-1, armL); arm(1, armR);

    // hair cap + side falls behind the face
    var C = hairCols(hairPair('auburn'), t);
    ctx.fillStyle = C.c2;
    ctx.beginPath(); ctx.ellipse(1, -68, 26, 20, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.c;
    ctx.beginPath(); ctx.ellipse(1, -70, 24, 18, 0, 0, TAU); ctx.fill();
    if (who === 'mom') {
      ctx.fillStyle = C.c2;
      ctx.beginPath(); ctx.moveTo(-22, -58); ctx.quadraticCurveTo(-30, -16, -16, 8); ctx.quadraticCurveTo(-8, -24, -8, -52); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(22, -58); ctx.quadraticCurveTo(30, -16, 14, 8); ctx.quadraticCurveTo(8, -24, 8, -52); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.c;
      ctx.beginPath(); ctx.moveTo(-20, -60); ctx.quadraticCurveTo(-26, -14, -14, 2); ctx.quadraticCurveTo(-6, -26, -6, -54); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.ellipse(-18, -56, 8, 12, 0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(20, -56, 8, 12, -0.3, 0, TAU); ctx.fill();
    }

    // neck + chibi head (same as mermaid facelift)
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(0, -28, 5, 6, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1, -52, 24, 26, 0, 0, TAU); ctx.fill();

    ctx.fillStyle = 'rgba(255,130,160,.55)';
    ctx.beginPath(); ctx.ellipse(-13, -43, 7.4, 4.4, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(15, -43, 7.4, 4.4, 0, 0, TAU); ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-8, -56, 8.2, 9.2 * blink, 0.08, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(11.5, -56, 8.2, 9.2 * blink, -0.08, 0, TAU); ctx.fill();
    if (blink > 0.4) {
      ctx.fillStyle = '#4a3030';
      ctx.beginPath(); ctx.ellipse(-7, -55, 4.2, 5.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12.5, -55, 4.2, 5.2 * blink, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a1810';
      ctx.beginPath(); ctx.arc(-6.5, -54.2, 2.5 * blink, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(13, -54.2, 2.5 * blink, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-4.6, -58.2, 2.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(14.8, -58.2, 2.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-8.2, -52.8, 1.0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(11.2, -52.8, 1.0, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = '#c2185b';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1.5, -39, 6.2, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // bangs + flowers in front of the face (cap already drawn behind)
    ctx.fillStyle = C.c;
    ctx.beginPath();
    ctx.moveTo(-20, -66);
    ctx.quadraticCurveTo(-8, -62, 0, -66);
    ctx.quadraticCurveTo(12, -62, 20, -66);
    ctx.quadraticCurveTo(8, -86, 0, -88);
    ctx.quadraticCurveTo(-10, -86, -20, -66);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.hi;
    ctx.beginPath(); ctx.ellipse(4, -80, 8, 3.5, -0.2, 0, TAU); ctx.fill();
    if (who === 'mom') {
      var fcols = ['#ff7ab6', '#ffe08a', '#c9a0ff'];
      for (var fi = 0; fi < 3; fi++) {
        var fa = -0.9 + fi * 0.9, fx = Math.cos(fa) * 16, fy = -76 + Math.sin(fa) * 5;
        ctx.fillStyle = fcols[fi];
        for (var fp = 0; fp < 5; fp++) {
          var pa = fp * TAU / 5;
          ctx.beginPath(); ctx.ellipse(fx + Math.cos(pa) * 3, fy + Math.sin(pa) * 3, 2.8, 1.8, pa, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = '#ffe08a';
        ctx.beginPath(); ctx.arc(fx, fy, 1.6, 0, TAU); ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawPine(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#8a5530';
    ctx.fillRect(-s * 0.08, 0, s * 0.16, s * 0.28);
    var cols = ['#2f6b45', '#3d8a58', '#4aa868'];
    for (var i = 0; i < 3; i++) {
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      var top = -s * (0.95 - i * 0.22);
      var w = s * (0.28 + i * 0.16);
      var bot = -s * (0.55 - i * 0.22);
      ctx.moveTo(0, top);
      ctx.lineTo(-w, bot);
      ctx.lineTo(w, bot);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawPalm(ctx, x, y, s, ph) {
    var t = time;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#c48a58';
    ctx.lineWidth = s * 0.12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.15);
    ctx.quadraticCurveTo(s * 0.08, -s * 0.2, Math.sin(t * 0.8 + ph) * s * 0.06, -s * 0.7);
    ctx.stroke();
    var tipX = Math.sin(t * 0.8 + ph) * s * 0.06, tipY = -s * 0.7;
    for (var i = 0; i < 6; i++) {
      var a = -1.2 + i * 0.48 + Math.sin(t * 1.4 + i + ph) * 0.08;
      ctx.fillStyle = i % 2 ? '#3aaa5a' : '#2f8a4a';
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.quadraticCurveTo(tipX + Math.cos(a) * s * 0.25, tipY + Math.sin(a) * s * 0.18, tipX + Math.cos(a) * s * 0.55, tipY + Math.sin(a) * s * 0.42);
      ctx.quadraticCurveTo(tipX + Math.cos(a) * s * 0.2, tipY + Math.sin(a) * s * 0.08, tipX, tipY);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLighthouse(ctx, x, y, t) {
    ctx.save();
    ctx.translate(x, y);
    // rocks
    ctx.fillStyle = '#c8c0b8';
    ctx.beginPath(); ctx.ellipse(0, 20, 70, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#b0a8a0';
    ctx.beginPath(); ctx.ellipse(-30, 16, 24, 12, -0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(28, 18, 22, 11, 0.2, 0, TAU); ctx.fill();
    // tower
    var g = ctx.createLinearGradient(-28, -160, 28, 20);
    g.addColorStop(0, '#fff6f0');
    g.addColorStop(1, '#f0d8d0');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-26, 16); ctx.lineTo(-16, -150); ctx.lineTo(16, -150); ctx.lineTo(26, 16);
    ctx.closePath(); ctx.fill();
    // cute red stripes
    ctx.fillStyle = '#ff6f8a';
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-26, 16); ctx.lineTo(-16, -150); ctx.lineTo(16, -150); ctx.lineTo(26, 16);
    ctx.closePath(); ctx.clip();
    for (var i = 0; i < 5; i++) ctx.fillRect(-30, -20 - i * 28, 60, 12);
    ctx.restore();
    // lantern
    ctx.fillStyle = '#fff4b0';
    ctx.fillRect(-14, -176, 28, 26);
    var glow = 0.45 + Math.sin(t * 2.2) * 0.2;
    ctx.fillStyle = 'rgba(255,230,120,' + glow + ')';
    ctx.beginPath(); ctx.arc(0, -163, 36, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd56a';
    ctx.beginPath(); ctx.arc(0, -163, 10, 0, TAU); ctx.fill();
    // roof
    ctx.fillStyle = '#c2185b';
    ctx.beginPath(); ctx.moveTo(-20, -176); ctx.lineTo(0, -200); ctx.lineTo(20, -176); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(0, -202, 4, 0, TAU); ctx.fill();
    // door + heart window
    ctx.fillStyle = '#8a5530';
    ctx.beginPath(); ctx.roundRect ? (ctx.roundRect(-8, -8, 16, 22, 6), ctx.fill()) : ctx.fillRect(-8, -8, 16, 22);
    ctx.fillStyle = '#7ad4ff';
    ctx.beginPath(); ctx.arc(0, -60, 7, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff6fa8';
    heartPath(ctx, 0, -92, 5); ctx.fill();
    ctx.restore();
  }

  function drawDock(ctx) {
    // pilings
    ctx.fillStyle = '#8a5530';
    [[220, 430], [320, 430], [420, 430], [520, 430], [600, 430]].forEach(function (p) {
      ctx.fillRect(p[0] - 7, p[1], 14, 70);
      ctx.fillStyle = 'rgba(40,80,120,.18)';
      ctx.beginPath(); ctx.ellipse(p[0], p[1] + 70, 16, 6, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#8a5530';
    });
    // planks
    ctx.fillStyle = '#c48a58';
    ctx.fillRect(180, 360, 460, 70);
    ctx.fillStyle = '#a87540';
    for (var i = 0; i < 12; i++) ctx.fillRect(186 + i * 38, 362, 6, 66);
    ctx.fillStyle = '#d4a06a';
    ctx.fillRect(180, 360, 460, 8);
    // little life ring
    ctx.strokeStyle = '#ff6f8a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(240, 396, 12, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(240, 396, 12, 0.2, 1.2); ctx.stroke();
    ctx.beginPath(); ctx.arc(240, 396, 12, 3.3, 4.3); ctx.stroke();
  }

  function drawSailboat(ctx, x, y, t) {
    var bob = Math.sin(t * 1.4) * 5;
    var tilt = Math.sin(t * 0.9) * 0.08;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.rotate(tilt);
    ctx.fillStyle = 'rgba(40,80,120,.15)';
    ctx.beginPath(); ctx.ellipse(0, 16, 34, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff4f0';
    ctx.beginPath();
    ctx.moveTo(-36, 4); ctx.quadraticCurveTo(0, 22, 36, 4); ctx.lineTo(28, 0); ctx.lineTo(-28, 0);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c48a58';
    ctx.fillRect(-2, -56, 4, 58);
    ctx.fillStyle = '#ff9cc8';
    ctx.beginPath(); ctx.moveTo(2, -54); ctx.lineTo(34, -8); ctx.lineTo(2, -8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(-2, -48); ctx.lineTo(-20, -10); ctx.lineTo(-2, -10); ctx.closePath(); ctx.fill();
    // kawaii face on the hull
    kawaiiFace(ctx, 0, 2, 0.7, t, 0.4);
    ctx.fillStyle = '#ffd56a';
    ctx.beginPath(); ctx.arc(2, -56, 3, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawLoon(ctx, x, y, t, ph, baby) {
    var bob = Math.sin(t * 2.1 + ph) * 4;
    var sc = (baby ? 0.7 : 1.35);
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(40,80,120,.16)';
    ctx.beginPath(); ctx.ellipse(0, 14, 28, 6, 0, 0, TAU); ctx.fill();
    // body
    ctx.fillStyle = '#2d3a4c';
    ctx.beginPath(); ctx.ellipse(-2, 2, 24, 12, -0.08, 0, TAU); ctx.fill();
    // white chest + neck ring
    ctx.fillStyle = '#fff7ee';
    ctx.beginPath(); ctx.ellipse(8, 5, 14, 8, 0.15, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, -2, 8, 5, 0.2, 0, TAU); ctx.fill();
    // checkered back
    ctx.fillStyle = '#d8dee8';
    for (var i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(-14 + i * 5, -2 + (i % 2) * 3, 2.4, 2, -0.3, 0, TAU);
      ctx.fill();
    }
    // head
    ctx.fillStyle = '#2d3a4c';
    ctx.beginPath(); ctx.arc(18, -10, 10, 0, TAU); ctx.fill();
    // cute bill
    ctx.fillStyle = '#f0b090';
    ctx.beginPath();
    ctx.moveTo(26, -10); ctx.lineTo(38, -8); ctx.lineTo(26, -5);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d48868';
    ctx.fillRect(26, -8.2, 10, 1.2);
    kawaiiFace(ctx, 18, -10, 8, t, ph);
    // tiny crest
    ctx.fillStyle = '#2d3a4c';
    ctx.beginPath(); ctx.ellipse(14, -18, 4, 3, -0.5, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawPelican(ctx, x, y, t) {
    var bob = Math.sin(t * 2.4) * 3;
    ctx.save();
    ctx.translate(x, y + bob);
    // feet
    ctx.fillStyle = '#ff9a5a';
    ctx.beginPath(); ctx.ellipse(-8, 16, 6, 3, -0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(4, 16, 6, 3, 0.2, 0, TAU); ctx.fill();
    // wing
    ctx.fillStyle = '#e8dcb0';
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.quadraticCurveTo(-36, -18, -18, 8);
    ctx.quadraticCurveTo(-22, 12, -4, 8);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(180,150,80,.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-12, -2); ctx.quadraticCurveTo(-28, -10, -16, 6); ctx.stroke();
    // body
    ctx.fillStyle = '#fff6dc';
    ctx.beginPath(); ctx.ellipse(0, 2, 22, 15, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,200,160,.35)';
    ctx.beginPath(); ctx.ellipse(2, 6, 12, 7, 0, 0, TAU); ctx.fill();
    // head
    ctx.fillStyle = '#fff6dc';
    ctx.beginPath(); ctx.arc(18, -12, 12, 0, TAU); ctx.fill();
    // big cute pouch
    ctx.fillStyle = '#ffb07a';
    ctx.beginPath();
    ctx.ellipse(32, 2, 18, 12, 0.15, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#ffc8a0';
    ctx.beginPath(); ctx.ellipse(32, 0, 12, 7, 0.15, 0, TAU); ctx.fill();
    // upper bill
    ctx.fillStyle = '#f0a060';
    ctx.beginPath();
    ctx.moveTo(24, -10); ctx.lineTo(46, -6); ctx.lineTo(28, -2);
    ctx.closePath(); ctx.fill();
    kawaiiFace(ctx, 18, -12, 9, t, 0.4);
    // tuft
    ctx.fillStyle = '#fff6dc';
    ctx.beginPath(); ctx.ellipse(12, -22, 5, 4, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawManatee(ctx, x, y, t) {
    var bob = Math.sin(t * 1.6) * 5;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.fillStyle = 'rgba(40,80,120,.14)';
    ctx.beginPath(); ctx.ellipse(0, 28, 48, 9, 0, 0, TAU); ctx.fill();
    // paddle tail
    ctx.fillStyle = '#8ea0b0';
    ctx.beginPath();
    ctx.ellipse(-48, 4, 18, 12, -0.2, 0, TAU);
    ctx.fill();
    ctx.beginPath(); ctx.ellipse(-56, 0, 10, 8, -0.3, 0, TAU); ctx.fill();
    // body
    ctx.fillStyle = '#a8b6c4';
    ctx.beginPath(); ctx.ellipse(0, 2, 44, 24, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#c4d0da';
    ctx.beginPath(); ctx.ellipse(6, 8, 26, 14, 0, 0, TAU); ctx.fill();
    // flippers
    ctx.fillStyle = '#8ea0b0';
    ctx.beginPath(); ctx.ellipse(-6, 20, 16, 8, 0.45, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, 20, 14, 7, 0.3, 0, TAU); ctx.fill();
    // snout
    ctx.fillStyle = '#9aabba';
    ctx.beginPath(); ctx.ellipse(38, 6, 16, 12, 0.1, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff9cc8';
    ctx.beginPath(); ctx.ellipse(44, 10, 6, 4, 0, 0, TAU); ctx.fill();
    // whisker dots
    ctx.fillStyle = 'rgba(60,70,80,.45)';
    ctx.beginPath(); ctx.arc(40, 10, 1.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(46, 8, 1.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(42, 14, 1.1, 0, TAU); ctx.fill();
    // heart freckle
    ctx.fillStyle = '#ff8fc8';
    heartPath(ctx, 8, -4, 5); ctx.fill();
    kawaiiFace(ctx, 28, -4, 12, t, 1.2);
    ctx.restore();
  }

  function drawTripPortal(ctx, x, y, icon) {
    var pulse = 1 + Math.sin(time * 2.4) * 0.06;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(pulse, pulse);
    var g = ctx.createRadialGradient(0, -10, 4, 0, 0, 54);
    g.addColorStop(0, 'rgba(255,255,255,.85)');
    g.addColorStop(0.45, 'rgba(200,160,255,.45)');
    g.addColorStop(1, 'rgba(255,150,210,.1)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 36, 48, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ff8fc8';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.arc(-22, -28, 6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(22, -24, 5, 0, TAU); ctx.fill();
    heartPath(ctx, 0, 28, 6); ctx.fillStyle = '#ff6fa8'; heartPath(ctx, 0, 28, 6); ctx.fill();
    ctx.font = '800 28px Baloo2Z,system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(icon || '🐚', 0, -4);
    ctx.restore();
    if (Math.sin(time * 6) > 0.4) {
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath(); ctx.arc(x + Math.sin(time * 3) * 28, y - 40 + Math.cos(time * 2) * 8, 2.2, 0, TAU); ctx.fill();
    }
  }

  function drawLagoonGates(ctx) {
    drawTripPortal(ctx, TRIP_GATES.michigan.x, TRIP_GATES.michigan.y, '🌲');
    drawTripPortal(ctx, TRIP_GATES.florida.x, TRIP_GATES.florida.y, '🌴');
  }

  function drawMichigan(ctx) {
    // sky
    var sky = ctx.createLinearGradient(0, 0, 0, 300);
    sky.addColorStop(0, '#c8e8ff');
    sky.addColorStop(1, '#eaf6ff');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, -20, TRIPW + 40, 340);
    // fluffy clouds
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    [[180, 70], [520, 50], [900, 80], [1200, 60]].forEach(function (c, i) {
      var bx = c[0] + Math.sin(time * 0.15 + i) * 10;
      ctx.beginPath(); ctx.ellipse(bx, c[1], 50, 18, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(bx + 28, c[1] + 4, 34, 14, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(bx - 26, c[1] + 6, 28, 12, 0, 0, TAU); ctx.fill();
    });
    // hills / far shore
    ctx.fillStyle = '#8fbf88';
    ctx.beginPath();
    ctx.moveTo(-20, 280);
    ctx.quadraticCurveTo(200, 220, 480, 260);
    ctx.quadraticCurveTo(800, 200, 1100, 250);
    ctx.quadraticCurveTo(1300, 230, 1440, 260);
    ctx.lineTo(1440, 340); ctx.lineTo(-20, 340); ctx.closePath(); ctx.fill();
    // freshwater
    var wat = ctx.createLinearGradient(0, 280, 0, TRIPH);
    wat.addColorStop(0, '#9fd4ea');
    wat.addColorStop(0.35, '#6eb6d8');
    wat.addColorStop(1, '#3a8aba');
    ctx.fillStyle = wat;
    ctx.fillRect(-20, 300, TRIPW + 40, TRIPH);
    // sparkle strips
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    for (var i = 0; i < 6; i++) {
      var yy = 360 + i * 80 + Math.sin(time * 1.2 + i) * 6;
      ctx.fillRect(-20, yy, TRIPW + 40, 10);
    }
    // grassy bank
    ctx.fillStyle = '#7ec87a';
    ctx.beginPath();
    ctx.moveTo(-20, 300);
    ctx.quadraticCurveTo(200, 270, 500, 310);
    ctx.quadraticCurveTo(700, 290, 900, 250);
    ctx.lineTo(-20, 250); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8fd88a';
    ctx.fillRect(-20, 230, 920, 40);

    drawPine(ctx, 80, 250, 140);
    drawPine(ctx, 160, 260, 110);
    drawPine(ctx, 250, 248, 160);
    drawPine(ctx, 70, 270, 90);
    drawPine(ctx, 820, 240, 120);
    drawPine(ctx, 900, 230, 150);
    drawPine(ctx, 980, 250, 100);

    drawLighthouse(ctx, 1200, 300, time);
    drawDock(ctx);
    drawSailboat(ctx, 980, 620, time);
    drawLoon(ctx, 860, 700, time, 0);
    drawLoon(ctx, 940, 760, time, 1.4, true);

    // lily hearts
    for (var i = 0; i < 4; i++) {
      var lx = 240 + i * 80, ly = 640 + Math.sin(time + i) * 4;
      ctx.fillStyle = '#c0f0b8';
      ctx.beginPath(); ctx.ellipse(lx, ly, 14, 7, 0.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff8fc8';
      heartPath(ctx, lx, ly - 2, 3); ctx.fill();
    }
    drawTripPortal(ctx, tripExitSpot().x, tripExitSpot().y, '🐚');
  }

  function drawFlorida(ctx) {
    // sky
    var sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#9ad8ff');
    sky.addColorStop(1, '#ffe9c4');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, -20, TRIPW + 40, 300);
    // sun
    ctx.fillStyle = 'rgba(255,230,120,.45)';
    ctx.beginPath(); ctx.arc(1180, 70, 70, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.arc(1180, 70, 36, 0, TAU); ctx.fill();
    // sandy beach
    var sand = ctx.createLinearGradient(0, 220, 0, 430);
    sand.addColorStop(0, '#ffe6b0');
    sand.addColorStop(1, '#f5d089');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(-20, 220);
    ctx.lineTo(TRIPW + 20, 220);
    ctx.lineTo(TRIPW + 20, 420);
    ctx.quadraticCurveTo(900, 400, 600, 430);
    ctx.quadraticCurveTo(300, 450, -20, 410);
    ctx.closePath(); ctx.fill();
    // turquoise water
    var wat = ctx.createLinearGradient(0, 400, 0, TRIPH);
    wat.addColorStop(0, '#7ef0e0');
    wat.addColorStop(0.25, '#4ad4d0');
    wat.addColorStop(1, '#2aa0c8');
    ctx.fillStyle = wat;
    ctx.beginPath();
    ctx.moveTo(-20, 410);
    ctx.quadraticCurveTo(300, 450, 600, 430);
    ctx.quadraticCurveTo(900, 400, TRIPW + 20, 420);
    ctx.lineTo(TRIPW + 20, TRIPH + 20);
    ctx.lineTo(-20, TRIPH + 20);
    ctx.closePath(); ctx.fill();
    // foam line
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-20, 414 + Math.sin(time * 1.6) * 3);
    ctx.quadraticCurveTo(300, 454, 600, 434);
    ctx.quadraticCurveTo(900, 404, TRIPW + 20, 424 + Math.cos(time * 1.6) * 3);
    ctx.stroke();
    // sparkle
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    for (var i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(120 + i * 160 + Math.sin(time + i) * 10, 520 + (i % 3) * 80, 3, 0, TAU);
      ctx.fill();
    }

    drawPalm(ctx, 140, 300, 160, 0);
    drawPalm(ctx, 260, 310, 130, 1);
    drawPalm(ctx, 1160, 290, 150, 2);
    drawPalm(ctx, 1280, 305, 110, 0.6);

    // beach umbrella
    ctx.save();
    ctx.translate(1040, 300);
    ctx.strokeStyle = '#c48a58';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -40); ctx.stroke();
    ctx.fillStyle = '#ff8fc8';
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(-50, -10, -54, 0); ctx.lineTo(0, -8); ctx.fill();
    ctx.fillStyle = '#fff4b0';
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(0, -10, 0, 0); ctx.lineTo(0, -8); ctx.quadraticCurveTo(-25, -10, 0, -40); ctx.fill();
    ctx.fillStyle = '#7ad4ff';
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(50, -10, 54, 0); ctx.lineTo(0, -8); ctx.fill();
    ctx.restore();

    // kawaii seashells on the sand
    [[200, 340], [300, 360], [480, 350], [700, 338], [820, 355], [980, 348]].forEach(function (s, i) {
      ctx.save();
      ctx.translate(s[0], s[1] + Math.sin(time * 2 + i) * 1.2);
      ctx.rotate((i % 2 ? -0.2 : 0.15));
      ctx.fillStyle = ['#ffe0f0', '#fff4d0', '#e0f0ff', '#f0e0ff'][i % 4];
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 10, 0, 0, TAU); ctx.fill();
      kawaiiFace(ctx, 0, 0, 0.55, time, i);
      ctx.restore();
    });

    // piling + pelican
    ctx.fillStyle = '#8a5530';
    ctx.fillRect(200, 480, 14, 80);
    ctx.fillStyle = 'rgba(20,80,90,.15)';
    ctx.beginPath(); ctx.ellipse(207, 562, 18, 6, 0, 0, TAU); ctx.fill();
    drawPelican(ctx, 210, 468, time);
    drawManatee(ctx, 1120, 700, time);

    // Alex's sandcastle
    ctx.save();
    ctx.translate(820, 345);
    ctx.fillStyle = '#f0d090';
    ctx.fillRect(-28, -8, 56, 24);
    ctx.fillRect(-16, -28, 18, 22);
    ctx.fillRect(6, -36, 16, 30);
    ctx.fillStyle = '#ff8fc8';
    ctx.beginPath(); ctx.moveTo(-16, -28); ctx.lineTo(-7, -40); ctx.lineTo(2, -28); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6, -36); ctx.lineTo(14, -50); ctx.lineTo(22, -36); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(12, -50, 3, 10);
    ctx.restore();

    drawTripPortal(ctx, tripExitSpot().x, tripExitSpot().y, '🐚');
  }

  function drawTrip(ctx) {
    if (!trip) return;
    ctx.save();
    ctx.translate(-camX, -camY);
    if (trip.place === 'florida') drawFlorida(ctx);
    else drawMichigan(ctx);
    // family
    var folks = tripFolks();
    folks.forEach(function (f) {
      var pose = 'idle';
      if (trip.act && trip.act.id === f.id) pose = trip.act.kind === 'highfive' ? 'highfive' : trip.act.kind;
      drawHuman(ctx, { who: f.who, x: f.x, y: f.y, wade: f.wade, phase: f.phase, pose: pose, t: time });
    });
    // splash drops
    ctx.fillStyle = 'rgba(180,230,255,.85)';
    trip.splash.forEach(function (s) {
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r, s.r * 1.3, 0, 0, TAU); ctx.fill();
    });
    if (doodle) drawDoodle(ctx, doodle);
    if (player) drawMermaid(ctx, playerObj());
    drawSparkTrail(ctx);
    drawParticles(ctx);
    ctx.restore();
  }

  function tripOnDown(w) {
    var ex = tripExitSpot();
    if (dist(w.x, w.y, ex.x, ex.y) < 56) { exitTrip(); return true; }
    if (doodle && dist(w.x, w.y, doodle.x, doodle.y) < 60) { doodleReact(); return true; }
    if (dist(w.x, w.y, player.x, player.y) < 64) {
      player.twirlT = time + 0.9; player.twirl = 0;
      burst(player.x, player.y - 20, 'heart', 10);
      if (AUD) AUD.yay();
      return true;
    }
    var folks = tripFolks();
    for (var i = 0; i < folks.length; i++) {
      if (dist(w.x, w.y, folks[i].x, folks[i].y - 20) < 70) {
        greetTripFamily(folks[i]);
        return true;
      }
    }
    if (trip.place === 'michigan') {
      if (dist(w.x, w.y, 860, 700) < 50 || dist(w.x, w.y, 940, 760) < 50) {
        greetTripCritter('loon', w.x, w.y);
        return true;
      }
      if (dist(w.x, w.y, 980, 620) < 60) {
        burst(980, 600, 'spark', 10);
        if (AUD) AUD.chime();
        return true;
      }
    }
    if (trip.place === 'florida') {
      if (dist(w.x, w.y, 210, 468) < 56) { greetTripCritter('pelican', 210, 460); return true; }
      if (dist(w.x, w.y, 1120, 700) < 70) { greetTripCritter('manatee', 1120, 700); return true; }
    }
    pointer.down = true;
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    return true;
  }

  function gateAt(wx, wy) {
    for (var k in TRIP_GATES) {
      if (dist(wx, wy, TRIP_GATES[k].x, TRIP_GATES[k].y) < 70) return k;
    }
    return null;
  }


  /* ---------- mini games: pure play, no fail, no timers, no drills ---------- */
  var MINI_LIST = [
    { id: 'bubbles', icon: '🫧', name: 'Bubbles' },
    { id: 'match', icon: '🐚', name: 'Shells' },
    { id: 'cake', icon: '🎂', name: 'Cake' },
    { id: 'feed', icon: '🍪', name: 'Snacks' },
    { id: 'bounce', icon: '🪼', name: 'Bounce' },
    { id: 'dolphin', icon: '🐬', name: 'Ride' }
  ];
  var MINI_SPOTS = {
    bubbles: { x: 1320, y: 640, icon: '🫧' },
    match: { x: 1880, y: 420, icon: '🐚' },
    cake: { x: 980, y: 1480, icon: '🎂' },
    feed: { x: 2550, y: 1300, icon: '🍪' },
    bounce: { x: 2360, y: 1980, icon: '🪼' },
    dolphin: { x: 1120, y: 740, icon: '🐬' }
  };

  function miniSpotAt(wx, wy) {
    for (var k in MINI_SPOTS) {
      if (dist(wx, wy, MINI_SPOTS[k].x, MINI_SPOTS[k].y) < 70) return k;
    }
    return null;
  }
  function drawLagoonMiniSpots(ctx) {
    for (var k in MINI_SPOTS) drawTripPortal(ctx, MINI_SPOTS[k].x, MINI_SPOTS[k].y, MINI_SPOTS[k].icon);
  }

  function rewardMini(id) {
    var key = 'mini_' + id;
    if (!save.discoveries[key]) discover(key);
    if (miniStars() >= 3 && !save.discoveries.acc_cupcake) {
      save.discoveries.acc_cupcake = 1;
      persist();
      celebrate('acc_cupcake');
    }
    startMiniFinale();
  }
  function startMiniFinale() {
    if (!mini || mini.finale) return;
    mini.finale = time + 3.4;
    if (doodle) { doodle.reactUntil = time + 3.2; doodle.spin = 0; doodle.dance = true; }
    burst(viewW / 2, viewH / 2, 'heart', 22);
    burst(viewW / 2, viewH / 3, 'star', 18);
    burst(viewW / 2 + 120, 280, 'spark', 14);
    burst(viewW / 2 - 120, 300, 'spark', 14);
    if (AUD) AUD.yay();
    say('yay', 1);
  }

  function enterMini(id) {
    var ok = false;
    for (var i = 0; i < MINI_LIST.length; i++) if (MINI_LIST[i].id === id) ok = true;
    if (!ok) id = 'bubbles';
    if (mode === 'palace') {
      if (palace) { palace.party = false; palace.decorMode = false; }
      miniReturn = { kind: 'palace', room: palace && palace.room, lagoon: lagoonReturn };
    } else if (mode === 'trip') {
      miniReturn = { kind: 'trip', place: trip && trip.place, lagoon: tripReturn };
    } else if (mode === 'play') {
      miniReturn = { kind: 'play', x: player.x, y: player.y, camX: camX, camY: camY };
    } else if (mode !== 'mini') {
      miniReturn = { kind: 'play', x: 1040, y: 750, camX: 1040 - viewW / 2, camY: 750 - viewH / 2 };
    }
    hideGreet();
    activity = null;
    tricks = null;
    if (player) { player.riding = null; player.twirl = 0; player.pose = 'idle'; }
    camX = 0; camY = 0;
    mini = { id: id, t: 0, joy: 0 };
    setupMini(id);
    setMode('mini');
    if (AUD) { AUD.setMood('play'); AUD.chime(); }
    say('play', 0.9);
    if (UI.miniMenu) UI.miniMenu.style.display = 'none';
    updateHud();
  }

  function exitMini() {
    var r = miniReturn || { kind: 'play', x: 1040, y: 840, camX: 1040 - viewW / 2, camY: 840 - viewH / 2 };
    miniExitUntil = time + 1.4;
    mini = null;
    if (r.kind === 'palace') {
      lagoonReturn = r.lagoon || lagoonReturn;
      enterPalace(r.room || 'hall');
      return;
    }
    if (r.kind === 'trip') {
      tripReturn = r.lagoon || tripReturn;
      enterTrip(r.place || 'michigan');
      return;
    }
    if (player) {
      player.x = r.x; player.y = r.y; player.tx = r.x; player.ty = r.y; player.vx = 0; player.vy = 0; player.pose = 'idle'; player.scale = 1;
    }
    camX = r.camX; camY = r.camY;
    if (doodle) { doodle.x = (player.x || 1040) - 70; doodle.y = (player.y || 750) + 20; }
    setMode('play');
    if (AUD) { AUD.setMood('play'); AUD.chime(); }
    if (UI.miniMenu) UI.miniMenu.style.display = 'none';
  }

  function toggleMiniMenu() {
    if (!UI.miniMenu) return;
    if (mode === 'title' || mode === 'dress') return;
    var on = UI.miniMenu.style.display === 'flex';
    UI.miniMenu.style.display = on ? 'none' : 'flex';
    if (!on && UI.travelMap) UI.travelMap.style.display = 'none';
    if (!on && AUD) AUD.chime();
  }

  function setupMini(id) {
    if (id === 'bubbles') {
      mini.bubbles = [];
      mini.pops = 0;
      if (doodle) { doodle.x = 400; doodle.y = 520; }
      for (var i = 0; i < 8; i++) mini.bubbles.push(makeMiniBubble(true));
    } else if (id === 'match') {
      var kinds = ['star', 'pearl', 'heart', 'fish', 'flower', 'moon'];
      var deck = kinds.concat(kinds);
      for (var i = deck.length - 1; i > 0; i--) {
        var j = (Math.random() * (i + 1)) | 0, tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
      }
      mini.cards = deck.map(function (k, n) {
        var col = n % 4, row = (n / 4) | 0;
        return { k: k, x: 250 + col * 180, y: 180 + row * 180, open: false, done: false, flip: 0 };
      });
      mini.pick = null;
      mini.matches = 0;
      mini.lock = 0;
    } else if (id === 'cake') {
      if (!save.cake) save.cake = { frosting: 0, bits: [] };
      mini.tool = 'dot';
      mini.cols = ['#ff8fc8', '#ffe08a', '#c9a0ff', '#7ad4ff', '#7aefc2', '#fff4f0'];
      mini.col = 0;
      if (doodle) { doodle.x = 300; doodle.y = 500; }
    } else if (id === 'feed') {
      mini.fish = [];
      mini.snacks = [];
      mini.fed = 0;
      mini.snackKind = 'cookie';
      for (var i = 0; i < 7; i++) {
        mini.fish.push({
          x: 200 + Math.random() * 800, y: 220 + Math.random() * 400,
          vx: (Math.random() * 2 - 1) * 40, vy: (Math.random() * 2 - 1) * 20,
          col: ['#ff9cc8', '#ffe08a', '#7ad4ff', '#c9a0ff', '#7aefc2'][i % 5],
          phase: i, scale: 0.8 + Math.random() * 0.4
        });
      }
      if (doodle) { doodle.x = 200; doodle.y = 640; }
    } else if (id === 'bounce') {
      mini.jellies = [
        { x: 220, y: 620, col: '#ff9cc8', phase: 0, s: 1.1 },
        { x: 460, y: 520, col: '#c9a0ff', phase: 1, s: 1 },
        { x: 700, y: 640, col: '#7ad4ff', phase: 2, s: 1.2 },
        { x: 920, y: 500, col: '#ffe08a', phase: 0.5, s: 1 },
        { x: 1080, y: 640, col: '#7aefc2', phase: 1.4, s: 1.1 },
        { x: 340, y: 720, col: '#ffb38a', phase: 2.2, s: 0.9 }
      ];
      mini.zx = 700; mini.zy = 200; mini.zvx = 0; mini.zvy = 40;
      mini.bounces = 0;
      if (doodle) { doodle.x = 160; doodle.y = 700; }
    } else if (id === 'dolphin') {
      mini.pathT = 0;
      mini.sparkles = [];
      for (var i = 0; i < 14; i++) {
        mini.sparkles.push({ a: i / 14, got: false, kind: i % 2 ? 'heart' : 'star' });
      }
      mini.got = 0;
      mini.yOff = 0;
      mini.ty = 0;
    }
  }

  function makeMiniBubble(anyY) {
    var r = 28 + Math.random() * 36;
    return {
      x: 80 + Math.random() * (viewW - 160),
      y: anyY ? (100 + Math.random() * (viewH - 180)) : (viewH + r + Math.random() * 80),
      r: r, vy: -(30 + Math.random() * 40),
      ph: Math.random() * 10,
      col: pick(['#c8f4ff', '#ffe0f4', '#fff4c8', '#e0ffd8', '#f0e0ff'])
    };
  }

  function stepMini(dt) {
    if (!mini) return;
    mini.t += dt;
    camX = 0; camY = 0;
    var id = mini.id;
    if (id === 'bubbles') {
      if (mini.bubbles.length < 10 && Math.random() < 0.8 * dt + 0.02) mini.bubbles.push(makeMiniBubble(false));
      for (var i = mini.bubbles.length - 1; i >= 0; i--) {
        var b = mini.bubbles[i];
        b.y += b.vy * dt;
        b.x += Math.sin(time * 1.4 + b.ph) * 18 * dt;
        if (b.y < -b.r - 10) mini.bubbles.splice(i, 1);
      }
      if (doodle) {
        var tgt = mini.bubbles[0];
        if (tgt) {
          doodle.x += (tgt.x - 40 - doodle.x) * 0.03;
          doodle.y += (tgt.y - doodle.y) * 0.03;
        }
      }
    } else if (id === 'match') {
      if (mini.lock && time > mini.lock) {
        mini.cards.forEach(function (c) { if (!c.done) c.open = false; });
        mini.lock = 0;
        mini.pick = null;
        mini.hold = null;
      }
    } else if (id === 'feed') {
      mini.snacks.forEach(function (s) {
        s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 90 * dt; s.life -= dt;
      });
      mini.snacks = mini.snacks.filter(function (s) { return s.life > 0 && s.y < viewH + 20; });
      mini.fish.forEach(function (f) {
        var snack = null, best = 1e9;
        mini.snacks.forEach(function (s) {
          var d = dist(f.x, f.y, s.x, s.y);
          if (d < best) { best = d; snack = s; }
        });
        if (snack && best < 260) {
          var dx = snack.x - f.x, dy = snack.y - f.y, L = Math.sqrt(dx * dx + dy * dy) || 1;
          f.vx = dx / L * 140; f.vy = dy / L * 140;
          if (best < 28) {
            snack.life = 0;
            mini.fed++;
            burst(f.x, f.y, 'heart', 8);
            if (AUD) AUD.chime();
            if (mini.fed >= 4) rewardMini('feed');
          }
        } else {
          f.vx += (Math.random() - 0.5) * 30 * dt * 20;
          f.vy += (Math.random() - 0.5) * 20 * dt * 20;
          f.vx *= 0.99; f.vy *= 0.99;
        }
        f.x = clamp(f.x + f.vx * dt, 40, viewW - 40);
        f.y = clamp(f.y + f.vy * dt, 80, viewH - 80);
        if (Math.abs(f.vx) > 4) f.flip = f.vx >= 0 ? 1 : -1;
      });
    } else if (id === 'bounce') {
      mini.zvy += 520 * dt;
      mini.zx += mini.zvx * dt;
      mini.zy += mini.zvy * dt;
      mini.zvx *= 0.995;
      if (mini.zx < 60) { mini.zx = 60; mini.zvx = Math.abs(mini.zvx) * 0.4; }
      if (mini.zx > viewW - 60) { mini.zx = viewW - 60; mini.zvx = -Math.abs(mini.zvx) * 0.4; }
      if (mini.zy > viewH - 40) { mini.zy = viewH - 40; mini.zvy = -220; if (AUD) AUD.boing(); }
      mini.jellies.forEach(function (j) {
        var jy = j.y + Math.sin(time * 2 + j.phase) * 8;
        if (dist(mini.zx, mini.zy, j.x, jy) < 50 * j.s && mini.zvy > 40) {
          mini.zvy = -420 - Math.random() * 80;
          mini.zvx += (mini.zx - j.x) * 0.8;
          mini.bounces++;
          burst(j.x, jy - 10, 'spark', 10);
          burst(j.x, jy, 'heart', 6);
          if (AUD) AUD.boing();
          if (mini.bounces >= 5) rewardMini('bounce');
        }
      });
    } else if (id === 'dolphin') {
      mini.pathT += dt * 0.18;
      mini.yOff += (mini.ty - mini.yOff) * 0.08;
      mini.sparkles.forEach(function (s) {
        if (s.got) return;
        var pos = dolphinPos(s.a);
        var me = dolphinPos((mini.pathT % 1 + 1) % 1);
        if (dist(me.x, me.y + mini.yOff, pos.x, pos.y) < 46) {
          s.got = true;
          mini.got++;
          burst(pos.x, pos.y, s.kind === 'heart' ? 'heart' : 'star', 8);
          if (AUD) AUD.chime();
          if (mini.got >= 4) rewardMini('dolphin');
        }
      });
      if (mini.t > 3 && mini.got === 0) rewardMini('dolphin');
    }
    if (doodle && (id === 'bubbles' || id === 'feed' || id === 'bounce')) {
      doodle.flip = 1;
    }
  }

  function dolphinPos(u) {
    var x = 80 + (u * (viewW + 160)) % (viewW + 160);
    var y = 360 + Math.sin(u * TAU * 2) * 140;
    return { x: x, y: y };
  }

  function popMiniBubble(b) {
    var i = mini.bubbles.indexOf(b);
    if (i >= 0) mini.bubbles.splice(i, 1);
    burst(b.x, b.y, 'spark', 10);
    burst(b.x, b.y, 'heart', 6);
    mini.pops++;
    if (AUD) AUD.pop();
    if (mini.pops >= 6) rewardMini('bubbles');
  }

  function drawMini(ctx) {
    if (!mini) return;
    ctx.save();
    var id = mini.id;
    if (id === 'bubbles') drawMiniBubbles(ctx);
    else if (id === 'match') drawMiniMatch(ctx);
    else if (id === 'cake') drawMiniCake(ctx);
    else if (id === 'feed') drawMiniFeed(ctx);
    else if (id === 'bounce') drawMiniBounce(ctx);
    else if (id === 'dolphin') drawMiniDolphin(ctx);
    drawParticles(ctx);
    drawMiniFinale(ctx);
    ctx.restore();
  }

  function drawMiniSky(ctx, top, bot) {
    var g = ctx.createLinearGradient(0, 0, 0, viewH);
    g.addColorStop(0, top);
    g.addColorStop(1, bot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  function miniSparkles(ctx, n, seed) {
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (var i = 0; i < n; i++) {
      var x = (i * 137 + seed * 40) % viewW, y = (i * 89 + seed * 20) % (viewH - 80);
      var a = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(time * 2 + i));
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(x, y, 1.6 + i % 3, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function drawMiniRays(ctx, x, y) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255,255,210,.16)';
    ctx.lineWidth = 18;
    for (var i = 0; i < 7; i++) {
      var a = -0.9 + i * 0.26 + Math.sin(time * 0.4 + i) * 0.04;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 900, y + Math.sin(a) * 900); ctx.stroke();
    }
    ctx.restore();
  }
  function rounded(ctx, x, y, w, h, r) {
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
    else { ctx.beginPath(); ctx.rect(x, y, w, h); }
  }
  function drawMiniFinale(ctx) {
    if (!mini || !mini.finale || time > mini.finale) {
      if (doodle && doodle.dance && (!mini || !mini.finale || time > mini.finale)) doodle.dance = false;
      return;
    }
    var u = 1 - Math.max(0, (mini.finale - time) / 3.4);
    // confetti already via particles; add falling ribbons
    for (var i = 0; i < 28; i++) {
      var x = (i * 97 + 40) % viewW;
      var y = ((time * 80 + i * 50) % (viewH + 40)) - 20;
      ctx.fillStyle = ['#ff6fa8', '#ffe08a', '#c9a0ff', '#7ad4ff', '#7aefc2'][i % 5];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 2 + i);
      ctx.fillRect(-5, -2, 10, 4);
      ctx.restore();
    }
    // polaroid photo-frame moment
    var fw = 280, fh = 300, fx = viewW - fw - 36, fy = 90;
    ctx.save();
    ctx.translate(fx + fw / 2, fy + fh / 2);
    ctx.rotate(-0.04);
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    rounded(ctx, -fw / 2, -fh / 2, fw, fh, 12); ctx.fill();
    ctx.fillStyle = 'rgba(180,230,255,.5)';
    rounded(ctx, -fw / 2 + 16, -fh / 2 + 16, fw - 32, fh - 70, 8); ctx.fill();
    // peek of doodle + sparkles in the frame
    ctx.save();
    ctx.beginPath(); rounded(ctx, -fw / 2 + 16, -fh / 2 + 16, fw - 32, fh - 70, 8); ctx.clip();
    ctx.translate(0, -20);
    ctx.scale(0.7, 0.7);
    if (doodle) drawDoodle(ctx, { x: -20, y: 20, t: time, flip: 1, scale: 1, hat: mini.id === 'cake' ? 'chef' : undefined, spin: time * 2 });
    ctx.fillStyle = '#ff6fa8';
    heartPath(ctx, 50, -10, 10); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#c2185b';
    ctx.font = '800 26px Baloo2Z,system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💕 Yay! 💕', 0, fh / 2 - 28);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawMiniBubbles(ctx) {
    drawMiniSky(ctx, '#9ee7ff', '#ffd0ea');
    drawMiniRays(ctx, 200, -20);
    // sandy floor + coral garden
    ctx.fillStyle = '#ffe6b0';
    ctx.beginPath(); ctx.ellipse(viewW / 2, viewH + 40, 900, 180, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd48a';
    ctx.beginPath(); ctx.ellipse(200, viewH - 20, 260, 70, 0, 0, TAU); ctx.fill();
    [[80, 760, 50], [200, 790, 40], [1000, 780, 46], [1120, 800, 38]].forEach(function (c) {
      drawCoral(ctx, { x: c[0], y: c[1], s: c[2], arms: 6, pal: ['#ff7ab6', '#ffe08a', '#c9a0ff'] });
    });
    // distant castle silhouette
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath();
    ctx.moveTo(820, 260); ctx.lineTo(850, 140); ctx.lineTo(880, 220);
    ctx.lineTo(930, 90); ctx.lineTo(970, 220); ctx.lineTo(1020, 150); ctx.lineTo(1050, 280);
    ctx.lineTo(820, 280); ctx.fill();
    miniSparkles(ctx, 20, 1);
    mini.bubbles.forEach(function (b) {
      var g = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.35, 2, b.x, b.y, b.r);
      g.addColorStop(0, 'rgba(255,255,255,.95)');
      g.addColorStop(0.5, b.col);
      g.addColorStop(1, 'rgba(255,255,255,.18)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.8)';
      ctx.lineWidth = 3;
      ctx.stroke();
      kawaiiFace(ctx, b.x, b.y, Math.max(8, b.r * 0.35), time, b.ph);
    });
    if (doodle) drawDoodle(ctx, doodle);
  }

  function drawMiniMatch(ctx) {
    drawMiniSky(ctx, '#f3e0ff', '#ffe8c8');
    // treasure-room walls + shelves
    ctx.fillStyle = '#f6d9a8';
    ctx.fillRect(0, 0, 90, viewH);
    ctx.fillRect(viewW - 90, 0, 90, viewH);
    ctx.fillStyle = '#e8c878';
    [[40, 200], [40, 420], [viewW - 40, 200], [viewW - 40, 420]].forEach(function (s) {
      ctx.fillRect(s[0] - 36, s[1], 72, 12);
    });
    // jars
    [['#ff9cc8', 40, 180], ['#7ad4ff', 40, 400], ['#ffe08a', viewW - 40, 180], ['#c9a0ff', viewW - 40, 400]].forEach(function (j) {
      ctx.fillStyle = j[0];
      ctx.beginPath(); ctx.ellipse(j[1], j[2], 16, 22, 0, 0, TAU); ctx.fill();
    });
    // sandy floor + chest
    ctx.fillStyle = '#ffe6b0';
    ctx.fillRect(0, viewH - 90, viewW, 90);
    ctx.fillStyle = '#c48a4a';
    rounded(ctx, viewW / 2 - 50, viewH - 80, 100, 46, 8); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.arc(viewW / 2, viewH - 70, 8, 0, TAU); ctx.fill();
    miniSparkles(ctx, 16, 2);
    var icons = { star: '⭐', pearl: '🩷', heart: '💖', fish: '🐟', flower: '🌸', moon: '🌙' };
    mini.cards.forEach(function (c) {
      var show = c.open || c.done;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.shadowColor = 'rgba(120,40,80,.18)';
      ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
      ctx.fillStyle = c.done ? '#fff6c8' : (show ? '#fff' : '#ff9cc8');
      rounded(ctx, -70, -70, 140, 140, 28); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = c.done ? '#ffe08a' : '#fff';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.font = '800 68px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(show ? (icons[c.k] || '🐚') : '✨', 0, 4);
      ctx.restore();
    });
  }

  function drawMiniCake(ctx) {
    // palace kitchen
    var wall = ctx.createLinearGradient(0, 0, 0, viewH);
    wall.addColorStop(0, '#ffe4f2');
    wall.addColorStop(0.55, '#ffe9d2');
    wall.addColorStop(1, '#f7d7b0');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, viewW, viewH);
    // tiles
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 2;
    for (var tx = 0; tx < viewW; tx += 56) {
      for (var ty = 0; ty < 280; ty += 56) {
        rounded(ctx, tx + 2, ty + 2, 52, 52, 6);
        ctx.stroke();
      }
    }
    // window with lagoon + castle
    rounded(ctx, 820, 36, 300, 200, 16);
    ctx.fillStyle = '#b9e8ff'; ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(820, 150, 300, 86);
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath(); ctx.moveTo(860, 150); ctx.lineTo(900, 80); ctx.lineTo(930, 150); ctx.lineTo(980, 50); ctx.lineTo(1020, 150); ctx.lineTo(1070, 90); ctx.lineTo(1100, 150); ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 10;
    rounded(ctx, 820, 36, 300, 200, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(970, 36); ctx.lineTo(970, 236); ctx.moveTo(820, 136); ctx.lineTo(1120, 136); ctx.stroke();
    // shelves
    ctx.fillStyle = '#e8c878';
    ctx.fillRect(40, 160, 280, 16);
    ctx.fillRect(40, 280, 280, 16);
    [['🧁', 70, 150], ['🍯', 130, 150], ['🥛', 190, 150], ['🍓', 250, 150], ['🫖', 80, 270], ['🍩', 150, 270], ['🍪', 220, 270]].forEach(function (it) {
      ctx.font = '32px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(it[0], it[1], it[2]);
    });
    // oven
    rounded(ctx, 60, 360, 160, 150, 16);
    ctx.fillStyle = '#d8b0c8'; ctx.fill();
    rounded(ctx, 80, 390, 120, 80, 10);
    ctx.fillStyle = '#ffc0a0'; ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(140, 520, 8, 0, TAU); ctx.fill();
    // table
    ctx.fillStyle = '#f4c890';
    ctx.fillRect(280, 560, 700, 24);
    ctx.fillStyle = '#e8b070';
    ctx.fillRect(320, 584, 24, 80);
    ctx.fillRect(900, 584, 24, 80);
    ctx.fillStyle = '#ffd0ea';
    ctx.beginPath(); ctx.ellipse(viewW / 2, 568, 240, 18, 0, 0, TAU); ctx.fill();
    miniSparkles(ctx, 12, 3);
    var bits = save.cake.bits || [];
    var frost = mini.cols[save.cake.frosting % mini.cols.length];
    ctx.save();
    ctx.translate(viewW / 2, 360);
    // stand
    ctx.fillStyle = '#e8c878';
    ctx.beginPath(); ctx.ellipse(0, 170, 180, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff4d0';
    ctx.fillRect(-18, 80, 36, 90);
    // layers with shine
    ctx.fillStyle = '#ffd0ea';
    rounded(ctx, -160, 40, 320, 58, 18); ctx.fill();
    ctx.fillStyle = frost;
    rounded(ctx, -126, -12, 252, 62, 18); ctx.fill();
    ctx.fillStyle = '#fff4f0';
    rounded(ctx, -86, -66, 172, 62, 18); ctx.fill();
    // drip frosting
    ctx.fillStyle = frost;
    for (var i = -4; i <= 4; i++) {
      ctx.beginPath(); ctx.ellipse(i * 26, 8, 13, 18, 0, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(-40, -50, 30, 10, -0.3, 0, TAU); ctx.fill();
    bits.forEach(function (b) { drawCakeBit(ctx, b); });
    ctx.restore();
    if (doodle) {
      doodle.x = doodle.x || 280;
      doodle.y = doodle.y || 500;
      drawDoodle(ctx, doodle);
    }
    // palette
    var tools = [
      { id: 'dot', icon: '🧁' }, { id: 'berry', icon: '🍓' }, { id: 'star', icon: '⭐' },
      { id: 'heart', icon: '💖' }, { id: 'pearl', icon: '🩷' }, { id: 'flower', icon: '🌸' },
      { id: 'candle', icon: '🕯️' }, { id: 'broom', icon: '🧹' }
    ];
    tools.forEach(function (t, i) {
      var x = 130 + i * 118, y = 650;
      ctx.fillStyle = mini.tool === t.id ? '#fff6c8' : '#fff';
      ctx.beginPath(); ctx.arc(x, y, 44, 0, TAU); ctx.fill();
      ctx.strokeStyle = mini.tool === t.id ? '#ff5fb4' : '#ffd0ea';
      ctx.lineWidth = 5; ctx.stroke();
      ctx.font = '36px system-ui';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(t.icon, x, y + 2);
    });
    mini.cols.forEach(function (c, i) {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(viewW / 2 - 140 + i * 56, 138, 18, 0, TAU); ctx.fill();
      if (mini.col === i) { ctx.strokeStyle = '#c2185b'; ctx.lineWidth = 3; ctx.stroke(); }
    });
  }

  function drawCakeBit(ctx, b) {
    ctx.save(); ctx.translate(b.x, b.y);
    if (b.k === 'berry') {
      ctx.fillStyle = '#ff5a7a';
      ctx.beginPath(); ctx.ellipse(0, 4, 10, 12, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3aaa5a';
      ctx.beginPath(); ctx.ellipse(0, -8, 6, 4, 0, 0, TAU); ctx.fill();
    } else if (b.k === 'star') {
      ctx.fillStyle = b.col || '#ffe08a';
      starPath(ctx, 0, 0, 12, 5); ctx.fill();
    } else if (b.k === 'heart') {
      ctx.fillStyle = b.col || '#ff6fa8';
      heartPath(ctx, 0, 0, 10); ctx.fill();
    } else if (b.k === 'pearl') {
      var g = ctx.createRadialGradient(-3, -3, 1, 0, 0, 8);
      g.addColorStop(0, '#fff'); g.addColorStop(1, '#ff9cc8');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, 8, 0, TAU); ctx.fill();
    } else if (b.k === 'flower') {
      ctx.fillStyle = b.col || '#ff9cc8';
      for (var i = 0; i < 5; i++) {
        var a = i * TAU / 5;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 7, Math.sin(a) * 7, 5, 3.5, a, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath(); ctx.arc(0, 0, 3, 0, TAU); ctx.fill();
    } else if (b.k === 'candle') {
      ctx.fillStyle = '#fff4f0';
      ctx.fillRect(-3, -2, 6, 18);
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath(); ctx.ellipse(0, -8, 4, 7, 0, 0, TAU); ctx.fill();
    } else {
      ctx.fillStyle = b.col || '#ff8fc8';
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function drawMiniFeed(ctx) {
    drawMiniSky(ctx, '#7ecfff', '#b9f0ff');
    drawMiniRays(ctx, 900, -40);
    // coral picnic garden
    ctx.fillStyle = '#ffe6b0';
    ctx.beginPath(); ctx.ellipse(viewW / 2, viewH - 10, 800, 120, 0, 0, TAU); ctx.fill();
    [[80, 740, 44], [200, 780, 36], [980, 750, 50], [1100, 790, 40]].forEach(function (c) {
      drawCoral(ctx, { x: c[0], y: c[1], s: c[2], arms: 5, pal: ['#ff7ab6', '#7ad4d0', '#c9a0ff'] });
    });
    // picnic blanket
    ctx.save();
    ctx.translate(200, 700);
    ctx.rotate(-0.1);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) {
      ctx.fillStyle = (r + c) % 2 ? '#ff9cc8' : '#fff';
      ctx.fillRect(c * 28, r * 22, 28, 22);
    }
    ctx.restore();
    ctx.font = '40px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('🧺', 160, 690);
    miniSparkles(ctx, 16, 4);
    mini.fish.forEach(function (f) {
      ctx.save();
      ctx.translate(f.x, f.y + Math.sin(time * 3 + f.phase) * 4);
      ctx.scale((f.scale || 1) * (f.flip || 1), f.scale || 1);
      ctx.fillStyle = f.col;
      ctx.beginPath(); ctx.ellipse(0, 0, 26, 15, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-36, -12); ctx.lineTo(-36, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)';
      ctx.beginPath(); ctx.ellipse(4, -4, 8, 4, -0.3, 0, TAU); ctx.fill();
      kawaiiFace(ctx, 8, -1, 8, time, f.phase);
      ctx.restore();
    });
    mini.snacks.forEach(function (s) {
      ctx.font = '32px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(s.icon, s.x, s.y);
    });
    if (doodle) drawDoodle(ctx, doodle);
    [['cookie','🍪'],['berry','🍓'],['pearl','🩷'],['kelp','🌿']].forEach(function (t, i) {
      var x = 250 + i * 180, y = 700;
      ctx.fillStyle = mini.snackKind === t[0] ? '#fff6c8' : '#fff';
      ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill();
      ctx.strokeStyle = mini.snackKind === t[0] ? '#ff5fb4' : '#ffd0ea';
      ctx.lineWidth = 4; ctx.stroke();
      ctx.font = '32px system-ui';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(t[1], x, y + 2);
    });
  }

  function drawMiniBounce(ctx) {
    drawMiniSky(ctx, '#c8e8ff', '#ffe0f4');
    // carnival banners + tents
    ctx.fillStyle = '#ffe6b0';
    ctx.beginPath(); ctx.ellipse(viewW / 2, viewH + 20, 900, 160, 0, 0, TAU); ctx.fill();
    [[180, 220, '#ff9cc8'], [500, 180, '#ffe08a'], [820, 200, '#c9a0ff'], [1060, 170, '#7ad4ff']].forEach(function (b) {
      ctx.fillStyle = b[2];
      ctx.beginPath();
      ctx.moveTo(b[0] - 70, b[1]);
      for (var i = 0; i < 5; i++) ctx.lineTo(b[0] - 70 + i * 28, b[1] + (i % 2 ? 22 : 0));
      ctx.lineTo(b[0] + 70, b[1]);
      ctx.lineTo(b[0] + 70, b[1] - 16);
      ctx.lineTo(b[0] - 70, b[1] - 16);
      ctx.fill();
    });
    // tents
    [[80, 520, '#ff9cc8'], [1080, 500, '#c9a0ff']].forEach(function (tn) {
      ctx.fillStyle = tn[2];
      ctx.beginPath(); ctx.moveTo(tn[0], tn[1] - 90); ctx.lineTo(tn[0] + 80, tn[1] + 40); ctx.lineTo(tn[0] - 80, tn[1] + 40); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.fillRect(tn[0] - 16, tn[1] - 10, 32, 50);
    });
    miniSparkles(ctx, 18, 5);
    mini.jellies.forEach(function (j) {
      var y = j.y + Math.sin(time * 2 + j.phase) * 8;
      ctx.save();
      ctx.translate(j.x, y);
      ctx.scale(j.s, j.s);
      var g = ctx.createRadialGradient(-8, -10, 4, 0, 0, 44);
      g.addColorStop(0, '#fff');
      g.addColorStop(1, j.col);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(0, 0, 42, 36, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      for (var tt = 0; tt < 6; tt++) {
        var a = tt * TAU / 6 + time;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 10, 28, 4, 10, 0, 0, TAU); ctx.fill();
      }
      kawaiiFace(ctx, 0, -4, 12, time, j.phase);
      ctx.restore();
    });
    if (doodle) drawDoodle(ctx, doodle);
    if (player) {
      drawMermaid(ctx, {
        x: mini.zx, y: mini.zy, t: time, flip: mini.zvx >= 0 ? 1 : -1,
        scale: 1, custom: player.custom, swim: 0.4, pose: 'idle',
        squash: mini.zvy > 80 ? 0.85 : 1, stretch: mini.zvy > 80 ? 1.15 : 1
      });
    }
  }

  function drawMiniDolphin(ctx) {
    // sunset lagoon
    var g = ctx.createLinearGradient(0, 0, 0, viewH);
    g.addColorStop(0, '#ffc1dc');
    g.addColorStop(0.35, '#ffd8a8');
    g.addColorStop(0.7, '#7ad4ff');
    g.addColorStop(1, '#4eb8d8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);
    // sun
    var sg = ctx.createRadialGradient(160, 120, 10, 160, 120, 90);
    sg.addColorStop(0, '#fff6c8');
    sg.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(160, 120, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.arc(160, 120, 34, 0, TAU); ctx.fill();
    // far coral islands
    ctx.fillStyle = 'rgba(80,160,150,.45)';
    ctx.beginPath(); ctx.ellipse(980, 280, 160, 40, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.moveTo(900, 270); ctx.lineTo(930, 200); ctx.lineTo(960, 270); ctx.fill();
    drawMiniRays(ctx, 160, 120);
    miniSparkles(ctx, 20, 6);
    // rainbow path
    ctx.lineCap = 'round';
    var cols = ['#ff6fa8', '#ffb38a', '#ffe08a', '#7aefc2', '#7ad4ff', '#c9a0ff'];
    for (var w = 0; w < 6; w++) {
      ctx.strokeStyle = cols[w];
      ctx.lineWidth = 28 - w * 4;
      ctx.globalAlpha = 0.62;
      ctx.beginPath();
      for (var u = 0; u <= 1.01; u += 0.02) {
        var p = dolphinPos(u);
        if (u === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    mini.sparkles.forEach(function (s) {
      if (s.got) return;
      var p = dolphinPos(s.a);
      ctx.fillStyle = s.kind === 'heart' ? '#ff6fa8' : '#ffe08a';
      if (s.kind === 'heart') { heartPath(ctx, p.x, p.y, 10); ctx.fill(); }
      else { starPath(ctx, p.x, p.y, 9, 5); ctx.fill(); }
    });
    var me = dolphinPos((mini.pathT % 1 + 1) % 1);
    var dol = { x: me.x - 50, y: me.y + mini.yOff + 8, t: time, flip: 1, scale: 1.1 };
    drawDolphin(ctx, dol);
    if (player) {
      drawMermaid(ctx, {
        x: me.x + 10, y: me.y + mini.yOff - 20, t: time, flip: 1,
        scale: 1, custom: player.custom, swim: 0.8, pose: 'idle', tilt: Math.sin(mini.pathT * TAU * 2) * 0.2
      });
    }
  }
  function miniOnDown(w) {
    if (!mini) return;
    var id = mini.id;
    if (id === 'bubbles') {
      if (doodle && dist(w.x, w.y, doodle.x, doodle.y) < 60) {
        doodleReact();
        var near = null, best = 90;
        mini.bubbles.forEach(function (b) {
          var d = dist(doodle.x, doodle.y, b.x, b.y);
          if (d < best) { best = d; near = b; }
        });
        if (near) popMiniBubble(near);
        return;
      }
      for (var i = mini.bubbles.length - 1; i >= 0; i--) {
        if (dist(w.x, w.y, mini.bubbles[i].x, mini.bubbles[i].y) < mini.bubbles[i].r + 8) {
          popMiniBubble(mini.bubbles[i]);
          return;
        }
      }
    } else if (id === 'match') {
      if (mini.lock) return;
      for (var i = 0; i < mini.cards.length; i++) {
        var c = mini.cards[i];
        if (!c.done && dist(w.x, w.y, c.x, c.y) < 70) {
          if (c.open) return;
          c.open = true;
          if (AUD) AUD.chime();
          if (!mini.pick) { mini.pick = c; return; }
          if (mini.pick.k === c.k) {
            mini.pick.done = true; c.done = true;
            mini.matches++;
            burst(c.x, c.y, 'star', 10);
            burst(mini.pick.x, mini.pick.y, 'heart', 8);
            if (AUD) AUD.yay();
            mini.pick = null;
            if (mini.matches >= 6) {
              rewardMini('match');
              burst(viewW / 2, viewH / 2, 'heart', 24);
            }
          } else {
            mini.hold = mini.pick;
            mini.lock = time + 0.7;
            if (AUD) AUD.whoosh();
          }
          return;
        }
      }
    } else if (id === 'cake') {
      // palette tools
      var tools = ['dot', 'berry', 'star', 'heart', 'pearl', 'flower', 'candle', 'broom'];
      for (var i = 0; i < tools.length; i++) {
        if (dist(w.x, w.y, 130 + i * 118, 650) < 46) {
          if (tools[i] === 'broom') {
            save.cake.bits = [];
            persist();
            if (AUD) AUD.whoosh();
          } else { mini.tool = tools[i]; if (AUD) AUD.dress(); }
          return;
        }
      }
      for (var i = 0; i < mini.cols.length; i++) {
        if (dist(w.x, w.y, viewW / 2 - 140 + i * 56, 138) < 22) {
          mini.col = i;
          save.cake.frosting = i;
          persist();
          if (AUD) AUD.dress();
          return;
        }
      }
      // place on cake
      var cx = viewW / 2, cy = 360;
      if (w.x > cx - 160 && w.x < cx + 160 && w.y > cy - 90 && w.y < cy + 110) {
        if (!save.cake.bits) save.cake.bits = [];
        if (save.cake.bits.length < 40) {
          save.cake.bits.push({ k: mini.tool === 'dot' ? 'dot' : mini.tool, x: w.x - cx, y: w.y - cy, col: mini.cols[mini.col] });
          persist();
          burst(w.x, w.y, 'spark', 12);
          burst(w.x, w.y, 'heart', 6);
          if (AUD) AUD.pearl();
          if (save.cake.bits.length >= 3) rewardMini('cake');
        }
      }
    } else if (id === 'feed') {
      var kinds = [['cookie','🍪'],['berry','🍓'],['pearl','🩷'],['kelp','🌿']];
      for (var i = 0; i < kinds.length; i++) {
        if (dist(w.x, w.y, 250 + i * 180, 700) < 44) { mini.snackKind = kinds[i][0]; if (AUD) AUD.dress(); return; }
      }
      if (doodle && dist(w.x, w.y, doodle.x, doodle.y) < 60) { doodleReact(); return; }
      var icons = { cookie: '🍪', berry: '🍓', pearl: '🩷', kelp: '🌿' };
      mini.snacks.push({
        x: doodle ? doodle.x : 200, y: doodle ? doodle.y : 640,
        vx: (w.x - (doodle ? doodle.x : 200)) * 1.4,
        vy: (w.y - (doodle ? doodle.y : 640)) * 1.2 - 80,
        life: 3, icon: icons[mini.snackKind] || '🍪'
      });
      if (AUD) AUD.whoosh();
    } else if (id === 'bounce') {
      mini.jellies.forEach(function (j) {
        var jy = j.y + Math.sin(time * 2 + j.phase) * 8;
        if (dist(w.x, w.y, j.x, jy) < 56 * j.s) {
          mini.zvx += (j.x - mini.zx) * 0.15;
          if (dist(mini.zx, mini.zy, j.x, jy) < 120) {
            mini.zvy = -480;
            mini.bounces++;
            burst(j.x, jy, 'spark', 8);
            if (AUD) AUD.boing();
            if (mini.bounces >= 5) rewardMini('bounce');
          }
        }
      });
      // tap mermaid for a little hop
      if (dist(w.x, w.y, mini.zx, mini.zy) < 70) {
        mini.zvy = -380;
        if (AUD) AUD.whoosh();
      }
    } else if (id === 'dolphin') {
      mini.ty = clamp(w.y - 360, -160, 160);
      pointer.down = true;
    }
    pointer.down = true;
    pointer.x = w.x; pointer.y = w.y;
  }

  function miniOnMove(w) {
    if (!mini || !pointer.down) return;
    if (mini.id === 'dolphin') mini.ty = clamp(w.y - 360, -160, 160);
    pointer.x = w.x; pointer.y = w.y;
  }

  function buildUI() {
    var root = D.getElementById('ui');
    root.innerHTML = '';
    // title
    var title = el('div', 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(40px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));pointer-events:none;z-index:30;', root);
    title.id = 'titleUI';
    var head = el('div', 'display:flex;flex-direction:column;align-items:center;pointer-events:none;', title);
    el('div', 'font:800 64px/1 Baloo2Z,system-ui,sans-serif;color:#fff;text-shadow:0 4px 0 #e0559c,0 8px 18px rgba(80,0,60,.35);text-align:center;padding:8px 24px 0;pointer-events:none;max-width:96vw;', head, "Zoe's Mermaid Lagoon");
    el('div', 'font:800 22px/1 Baloo2Z,system-ui;color:#fff;text-shadow:0 2px 0 #e0559c;margin-top:6px;pointer-events:none;', head, '💖 with Doodle 🐱');
    var row = el('div', 'display:flex;gap:28px;pointer-events:auto;margin-bottom:4px;', title);
    var playB = el('button', BTN + 'width:132px;height:132px;font-size:64px;flex-direction:column;', row, '🏊<small style="font-size:22px;margin-top:0">Play</small>');
    playB.id = 'playBtn'; playB.className = 'bounce';
    var dressB = el('button', BTN + 'width:132px;height:132px;font-size:64px;flex-direction:column;', row, '👑<small style="font-size:22px;margin-top:0">Dress</small>');
    dressB.className = 'bounce';
    dressB.id = 'dressTitleBtn';
    playB.addEventListener('click', function (e) { e.stopPropagation(); startPlay(); });
    dressB.addEventListener('click', function (e) { e.stopPropagation(); openDress(); });

    // dress screen
    var dress = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;background:linear-gradient(#b9f0ff,#ffd0ea 70%,#ffb0d8);z-index:40;padding:calc(12px + env(safe-area-inset-top)) 12px 12px;', root);
    dress.id = 'dressUI';
    var dtop = el('div', 'display:flex;align-items:center;width:100%;max-width:1100px;gap:12px;', dress);
    var done = el('button', BTN + 'position:relative;width:88px;height:88px;font-size:48px;flex:none;', dtop, '✔');
    done.addEventListener('click', closeDress);
    el('div', 'flex:1;text-align:center;font:800 6vmin/1 Baloo2Z,system-ui;color:#fff;text-shadow:0 3px 0 #e0559c;', dtop, '✨');
    var dprev = el('canvas', 'width:280px;height:240px;margin:4px auto 0;', dress);
    dprev.id = 'dressPrev';
    var tabs = el('div', 'display:flex;gap:10px;margin-top:4px;', dress);
    var pans = el('div', 'flex:1;width:100%;max-width:1100px;overflow:auto;-webkit-overflow-scrolling:touch;display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-start;gap:10px;padding:8px 8px 20px;', dress);
    pans.id = 'dressPane';
    UI.dressTabs = tabs; UI.dressPane = pans; UI.dressPrev = dprev; UI.dressTab = 'tail';
    [['tail', '🧜'], ['pat', '✦'], ['hair', '💇'], ['style', '🌊'], ['acc', '👑']].forEach(function (tb) {
      var b = el('button', BTN + 'position:relative;width:76px;height:76px;font-size:36px;', tabs, tb[1]);
      b.dataset.tab = tb[0];
      b.addEventListener('click', function () { UI.dressTab = tb[0]; renderDress(); if (AUD) AUD.dress(); });
    });

    // play HUD
    var hud = el('div', 'position:absolute;inset:0;display:none;pointer-events:none;z-index:25;', root);
    hud.id = 'playUI';
    var mute = el('button', BTN + 'position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '🔊');
    mute.id = 'muteBtn';
    mute.addEventListener('click', function (e) { e.stopPropagation(); toggleMute(); });
    var dressH = el('button', BTN + 'position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(90px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '👑');
    dressH.addEventListener('click', function (e) { e.stopPropagation(); openDress(); });
    var pearlsHud = el('div', 'position:absolute;left:50%;top:calc(44px + env(safe-area-inset-top));transform:translateX(-50%);background:rgba(255,255,255,.82);border-radius:28px;padding:8px 16px;font:800 26px Baloo2Z,system-ui;color:#c2185b;display:flex;gap:12px;align-items:center;box-shadow:0 4px 12px rgba(80,0,60,.15);', hud);
    pearlsHud.id = 'countHud';
    var bookB = el('button', BTN + 'position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(172px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '🌟');
    bookB.addEventListener('click', function (e) { e.stopPropagation(); toggleStickers(); });
    var homeB = el('button', BTN + 'position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(254px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '🏰');
    homeB.addEventListener('click', function (e) { e.stopPropagation(); enterPalace('hall'); });
    UI.homeB = homeB;
    var mapB = el('button', BTN + 'position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(90px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '🗺️');
    mapB.id = 'mapBtn';
    mapB.className = 'bounce';
    mapB.addEventListener('click', function (e) { e.stopPropagation(); toggleTravelMap(); });
    UI.mapB = mapB;
    var gamesB = el('button', BTN + 'position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(172px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;', hud, '🎮');
    gamesB.id = 'gamesBtn';
    gamesB.className = 'bounce';
    gamesB.addEventListener('click', function (e) { e.stopPropagation(); toggleMiniMenu(); });
    UI.gamesB = gamesB;
    var exitB = el('button', BTN + 'position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(254px + env(safe-area-inset-top));width:72px;height:72px;font-size:36px;pointer-events:auto;display:none;', hud, '🚪');
    exitB.id = 'exitBtn';
    exitB.addEventListener('click', function (e) { e.stopPropagation(); if (mode === 'mini') exitMini(); });
    UI.exitB = exitB;
    var miniBar = el('div', 'position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;background:rgba(255,255,255,.72);padding:8px 10px;border-radius:40px;box-shadow:0 4px 16px rgba(80,0,60,.15);align-items:center;', hud);
    miniBar.id = 'miniBar';
    var miniMenuB = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;', miniBar, '🎮');
    miniMenuB.addEventListener('click', function (e) { e.stopPropagation(); toggleMiniMenu(); });
    var miniExitB = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;', miniBar, '🚪');
    miniExitB.addEventListener('click', function (e) { e.stopPropagation(); exitMini(); });
    UI.miniBar = miniBar;
    var miniMenu = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(200,236,255,.84);z-index:38;padding:calc(16px + env(safe-area-inset-top)) 16px;pointer-events:auto;gap:18px;', root);
    miniMenu.id = 'miniMenu';
    el('div', 'font:800 40px/1 Baloo2Z,system-ui;color:#c2185b;text-shadow:0 3px 0 #fff;pointer-events:none;', miniMenu, '🎮 Let’s play! 🎮');
    var miniCards = el('div', 'display:flex;gap:16px;flex-wrap:wrap;justify-content:center;max-width:96vw;', miniMenu);
    MINI_LIST.forEach(function (g) {
      var b = el('button', BTN + 'width:150px;height:150px;font-size:64px;flex-direction:column;', miniCards, g.icon + '<small style="font-size:20px;margin-top:4px">' + g.name + '</small>');
      b.className = 'bounce';
      b.addEventListener('click', function (e) { e.stopPropagation(); enterMini(g.id); });
    });
    var miniClose = el('button', BTN + 'width:88px;height:72px;font-size:36px;', miniMenu, '💕');
    miniClose.addEventListener('click', function (e) { e.stopPropagation(); UI.miniMenu.style.display = 'none'; });
    UI.miniMenu = miniMenu;

    var tripBar = el('div', 'position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;background:rgba(255,255,255,.72);padding:8px 10px;border-radius:40px;box-shadow:0 4px 16px rgba(80,0,60,.15);align-items:center;', hud);
    tripBar.id = 'tripBar';
    var tripMapB = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;', tripBar, '🗺️');
    tripMapB.addEventListener('click', function (e) { e.stopPropagation(); toggleTravelMap(); });
    var tripExitB = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;', tripBar, '🚪');
    tripExitB.addEventListener('click', function (e) { e.stopPropagation(); exitTrip(); });
    UI.tripBar = tripBar;

    var travelMap = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,214,240,.82);z-index:38;padding:calc(16px + env(safe-area-inset-top)) 16px;pointer-events:auto;gap:18px;', root);
    travelMap.id = 'travelMap';
    el('div', 'font:800 40px/1 Baloo2Z,system-ui;color:#c2185b;text-shadow:0 3px 0 #fff;pointer-events:none;', travelMap, '💖 Let’s go! 💖');
    var cards = el('div', 'display:flex;gap:18px;flex-wrap:wrap;justify-content:center;max-width:96vw;', travelMap);
    function travelCard(icon, tint, go) {
      var b = el('button', BTN + 'width:160px;height:160px;font-size:72px;flex-direction:column;background:linear-gradient(#fff 0%,#fff 34%,' + tint + ' 100%);', cards, icon);
      b.className = 'bounce';
      b.addEventListener('click', function (e) { e.stopPropagation(); go(); });
      return b;
    }
    travelCard('🌲', '#c8f0d8', function () { enterTrip('michigan'); });
    travelCard('🌴', '#c8f4ff', function () { enterTrip('florida'); });
    travelCard('🏰', '#ffd0ea', function () { if (UI.travelMap) UI.travelMap.style.display = 'none'; if (mode !== 'palace') enterPalace('hall'); });
    travelCard('🐚', '#ffe9c4', function () {
      if (UI.travelMap) UI.travelMap.style.display = 'none';
      if (mode === 'trip') exitTrip();
      else if (mode === 'palace') exitPalace();
    });
    var mapClose = el('button', BTN + 'width:88px;height:72px;font-size:36px;', travelMap, '💕');
    mapClose.addEventListener('click', function (e) { e.stopPropagation(); UI.travelMap.style.display = 'none'; });
    UI.travelMap = travelMap;
    var bar = el('div', 'position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:10px;pointer-events:auto;background:rgba(255,255,255,.78);padding:8px 12px;border-radius:44px;box-shadow:0 4px 16px rgba(80,0,60,.15);max-width:96vw;align-items:center;', hud);
    bar.id = 'friendBar';
    var FRIEND_FAM = ['mom', 'dad', 'alex'];
    var FRIEND_PAGE = 5;
    var FBTN = 'border:3px solid #fff;width:72px;height:72px;min-width:72px;border-radius:50%;font-size:34px;background:linear-gradient(#fff,#ffe8f4);box-shadow:0 3px 0 #e58cc4;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;';
    function tabBtn(label, tab) {
      var b = el('button', FBTN, bar, label);
      b.dataset.ftab = tab;
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        friendTab = tab; friendPage = 0;
        renderFriendDock();
        if (AUD) AUD.chime();
      });
      return b;
    }
    UI.tabFam = tabBtn('👪', 'family');
    UI.tabSea = tabBtn('🐠', 'sea');
    var prev = el('button', FBTN + 'font-size:28px;', bar, '◀');
    prev.addEventListener('click', function (e) { e.stopPropagation(); friendPage = Math.max(0, friendPage - 1); renderFriendDock(); });
    UI.friendPrev = prev;
    var dock = el('div', 'display:flex;gap:10px;align-items:center;', bar);
    dock.id = 'friendDock';
    UI.friendDock = dock;
    var next = el('button', FBTN + 'font-size:28px;', bar, '▶');
    next.addEventListener('click', function (e) { e.stopPropagation(); friendPage += 1; renderFriendDock(); });
    UI.friendNext = next;
    function friendMeta(id) {
      if (id === 'guest') return visitor;
      for (var i = 0; i < FRIENDS.length; i++) if (FRIENDS[i].id === id) return FRIENDS[i];
      return null;
    }
    function renderFriendDock() {
      if (!UI.friendDock) return;
      UI.friendDock.innerHTML = '';
      var ids;
      if (friendTab === 'family') ids = FRIEND_FAM.slice();
      else {
        ids = [];
        FRIENDS.forEach(function (f) { if (FRIEND_FAM.indexOf(f.id) < 0) ids.push(f.id); });
        if (visitor) ids.push('guest');
      }
      var pages = Math.max(1, Math.ceil(ids.length / FRIEND_PAGE));
      if (friendPage > pages - 1) friendPage = pages - 1;
      if (friendPage < 0) friendPage = 0;
      var slice = ids.slice(friendPage * FRIEND_PAGE, (friendPage + 1) * FRIEND_PAGE);
      slice.forEach(function (id) {
        var f = friendMeta(id);
        if (!f) return;
        var b = el('button', FBTN, UI.friendDock, id === 'seahorse' ? '' : (f.emoji || '⭐'));
        b.title = f.name || 'Friend';
        b.dataset.fid = id;
        if (id === 'seahorse') b.innerHTML = seahorseIconSvg();
        b.addEventListener('click', function (e) { e.stopPropagation(); seekFriend(id); });
      });
      if (UI.tabFam) UI.tabFam.style.outline = friendTab === 'family' ? '4px solid #ff5fb4' : 'none';
      if (UI.tabSea) UI.tabSea.style.outline = friendTab === 'sea' ? '4px solid #ff5fb4' : 'none';
      var showNav = friendTab === 'sea' && pages > 1;
      if (UI.friendPrev) UI.friendPrev.style.display = showNav ? 'flex' : 'none';
      if (UI.friendNext) UI.friendNext.style.display = showNav ? 'flex' : 'none';
      if (UI.friendPrev) UI.friendPrev.style.visibility = (showNav && friendPage > 0) ? 'visible' : 'hidden';
      if (UI.friendNext) UI.friendNext.style.visibility = (showNav && friendPage < pages - 1) ? 'visible' : 'hidden';
      paintFriendDock();
    }
    function paintFriendDock() {
      if (!UI.friendBar) return;
      Array.prototype.forEach.call(UI.friendBar.querySelectorAll('button[data-fid]'), function (b) {
        var n = npcs.filter(function (x) { return x.id === b.dataset.fid; })[0];
        b.style.outline = (n && n.following) ? '4px solid #ffe08a' : (n && n.visited) ? '3px solid #ff7ab6' : 'none';
      });
    }
    UI.renderFriendDock = renderFriendDock;
    UI.paintFriendDock = paintFriendDock;
    renderFriendDock();
    var greetBox = el('div', 'position:absolute;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:10px;pointer-events:auto;z-index:26;', hud);
    greetBox.id = 'greetBox';
    var milestone = el('div', 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;pointer-events:none;z-index:28;background:rgba(255,200,230,.28);', hud);
    milestone.id = 'milestone';
    var stickers = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;background:linear-gradient(#b9f0ff,#ffd0ea 70%,#ffb0d8);z-index:35;padding:calc(12px + env(safe-area-inset-top)) 12px 12px;pointer-events:auto;', root);
    stickers.id = 'stickerUI';
    // palace room bar
    var pbar = el('div', 'position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;background:rgba(255,255,255,.72);padding:8px 10px;border-radius:40px;box-shadow:0 4px 16px rgba(80,0,60,.15);align-items:center;', hud);
    pbar.id = 'palaceBar';
    [['hall','🏰'],['bedroom','🛏️'],['treasure','💎'],['ballroom','💃'],['garden','🌸'],['exit','🚪']].forEach(function (rm) {
      var b = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;', pbar, rm[1]);
      b.dataset.room = rm[0];
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (rm[0] === 'exit') exitPalace();
        else goPalaceRoom(rm[0]);
      });
    });
    var decoB = el('button', BTN + 'position:relative;width:64px;height:64px;font-size:30px;display:none;', pbar, '🎨');
    decoB.id = 'decoBtn';
    decoB.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!palace) return;
      palace.decorMode = !palace.decorMode;
      decoB.style.outline = palace.decorMode ? '4px solid #ff5fb4' : 'none';
      if (UI.decoPal) UI.decoPal.style.display = palace.decorMode ? 'flex' : 'none';
      if (AUD) AUD.chime();
    });
    var decoPal = el('div', 'position:absolute;left:50%;bottom:calc(88px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;gap:8px;pointer-events:auto;background:rgba(255,255,255,.86);padding:8px 10px;border-radius:32px;box-shadow:0 4px 16px rgba(80,0,60,.15);align-items:center;', hud);
    HOME_ITEMS.forEach(function (it) {
      var b = el('button', BTN + 'position:relative;width:56px;height:56px;font-size:26px;', decoPal, it.icon);
      b.addEventListener('click', function (e) { e.stopPropagation(); addHomeItem(it.t); });
    });
    ['pink','lavender','peach','mint','sky'].forEach(function (w) {
      var bg = { pink:'#ffc0e0', lavender:'#d7c4ff', peach:'#ffd0b0', mint:'#b4eedc', sky:'#b4e0ff' }[w];
      var b = el('button', BTN + 'position:relative;width:40px;height:40px;background:' + bg + ';', decoPal, '');
      b.addEventListener('click', function (e) { e.stopPropagation(); save.home.wall = w; persist(); if (AUD) AUD.dress(); });
    });
    var broom = el('button', BTN + 'position:relative;width:56px;height:56px;font-size:26px;', decoPal, '🧹');
    broom.addEventListener('click', function (e) { e.stopPropagation(); save.home.items = []; persist(); if (palace) palace.sel = null; if (AUD) AUD.whoosh(); });

    UI.mute = mute; UI.countHud = pearlsHud; UI.friendBar = bar; UI.greetBox = greetBox;
    UI.title = title; UI.dress = dress; UI.hud = hud; UI.milestone = milestone; UI.stickers = stickers; UI.bookB = bookB;
    UI.palaceBar = pbar; UI.decoBtn = decoB; UI.decoPal = decoPal;
    UI.mapB = mapB; UI.tripBar = tripBar; UI.travelMap = travelMap;
    UI.gamesB = gamesB; UI.exitB = exitB; UI.miniBar = miniBar; UI.miniMenu = miniMenu;
  }
  function seahorseIconSvg() {
    return '<svg viewBox="0 0 62 62" width="40" height="40" aria-hidden="true"><ellipse cx="32" cy="34" rx="11" ry="16" fill="#ff9cc8"/><circle cx="36" cy="16" r="10" fill="#ffb3d4"/><circle cx="39" cy="14" r="2.4" fill="#3a2060"/><circle cx="40" cy="12" r="1.2" fill="#fff"/><path d="M28 46 q5 10 -1 16" stroke="#ff8ec4" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M22 26 q-9 0 -9 9" stroke="#ffd0e8" fill="none" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="30" r="3" fill="#ffe08a"/></svg>';
  }

  function toggleMute() {
    SND.setMuted(!SND.muted);
    refreshMute();
  }
  function refreshMute() {
    if (UI.mute) UI.mute.textContent = SND.muted ? '🔇' : '🔊';
  }

  function updateHud() {
    if (!UI.countHud) return;
    var p = save.pearls.length;
    UI.countHud.innerHTML = '<span>🩷 ' + p + '</span><span>⭐ ' + stickerCount() + '</span>';
    if (UI.renderFriendDock) UI.renderFriendDock();
    else if (UI.paintFriendDock) UI.paintFriendDock();
  }
  function toggleStickers() {
    if (!UI.stickers) return;
    if (UI.stickers.style.display === 'flex') { UI.stickers.style.display = 'none'; return; }
    renderStickers();
    UI.stickers.style.display = 'flex';
    if (AUD) AUD.chime();
  }
  function renderStickers() {
    var box = UI.stickers;
    box.innerHTML = '';
    var top = el('div', 'display:flex;align-items:center;width:100%;max-width:1100px;gap:12px;', box);
    var done = el('button', BTN + 'position:relative;width:88px;height:88px;font-size:48px;flex:none;', top, '✔');
    done.addEventListener('click', function (e) { e.stopPropagation(); box.style.display = 'none'; });
    el('div', 'flex:1;text-align:center;font:800 42px Baloo2Z,system-ui;color:#fff;text-shadow:0 3px 0 #e0559c;', top, '✨ ' + stickerCount() + ' ✨');
    var grid = el('div', 'flex:1;width:100%;max-width:1100px;overflow:auto;display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-start;gap:12px;padding:12px;', box);
    function tile(icon, on, glow) {
      var t = el('div', 'width:84px;height:84px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:40px;background:' + (on ? 'linear-gradient(#fff,#ffe8f4)' : 'rgba(255,255,255,.35)') + ';box-shadow:' + (on ? '0 4px 0 #e58cc4' : 'none') + ';opacity:' + (on ? '1' : '.4') + ';outline:' + (glow ? '4px solid #ffe08a' : 'none') + ';', grid, on ? icon : '○');
    }
    FRIENDS.forEach(function (f) { tile(f.id === 'seahorse' ? '🐠' : f.emoji, !!save.friends[f.id]); });
    if (visitor) tile(visitor.emoji || '⭐', !!save.friends.guest);
    [['clam0', '🦪'], ['clam1', '🦪'], ['clam2', '🦪'], ['chest', '📦'], ['grotto', '🕳️'], ['carnival', '🎡'], ['current', '🌈'], ['boing', '🫧'], ['school', '🐟'], ['tramp', '🌸'], ['palace', '🏰'],
      ['michigan', '🌲'], ['florida', '🌴'], ['mi_mom', '💖'], ['mi_dad', '🌟'], ['mi_alex', '😄'], ['fl_mom', '💗'], ['fl_dad', '🙌'], ['fl_alex', '🏖️'], ['loon', '🦆'], ['pelican', '🪿'], ['manatee', '🫧'], ['mini_bubbles', '🫧'], ['mini_match', '🐚'], ['mini_cake', '🎂'], ['mini_feed', '🍪'], ['mini_bounce', '🪼'], ['mini_dolphin', '🐬'], ['rings', '💫'], ['wish', '✨'], ['fireworks', '🎆'], ['snuggle', '🐱'], ['acc_cupcake', '🧁']
    ].forEach(function (d) {
      tile(d[1], !!save.discoveries[d[0]]);
    });
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L, i) { tile(['✨','💖','💎'][i % 3], !!save.letters[L]); });
    for (var n = 1; n <= 10; n++) tile(['🩷','💖','💎'][(n - 1) % 3], save.pearls.indexOf(n) >= 0);
    [8, 16, 28, 40].forEach(function (m) { tile('🎉', save.celebrated.indexOf(m) >= 0, save.celebrated.indexOf(m) >= 0); });
  }

  function showGreet(n) {
    var box = UI.greetBox;
    if (!box) return;
    box.innerHTML = '';
    var bub = el('div', 'background:#fff;border-radius:24px;padding:10px 18px;font:800 32px Baloo2Z,system-ui;color:#c2185b;box-shadow:0 4px 0 #e58cc4,0 8px 18px rgba(80,0,60,.2);', box, n.bubble + ' ' + (n.id === 'mom' ? '💕' : n.id === 'dad' ? '🌟' : '✨'));
    var acts = el('div', 'display:flex;gap:12px;', box);
    var icons = { hug: '🤗', dance: '💃', follow: '➡️', shell: '🐚', bubbles: '🫧', play: '🫧' };
    n.acts.forEach(function (a) {
      var b = el('button', BTN + 'position:relative;width:84px;height:84px;font-size:42px;', acts, icons[a] || '✨');
      b.addEventListener('click', function (e) { e.stopPropagation(); startActivity(a, n); });
    });
    var joinB = el('button', BTN + 'position:relative;width:84px;height:84px;font-size:42px;', acts, n.following ? '💕' : '💞');
    joinB.addEventListener('click', function (e) { e.stopPropagation(); hideGreet(); joinParade(n); });
    if (n.kind === 'dolphin' || n.kind === 'whale' || n.kind === 'octopus' || n.kind === 'turtle') {
      var trB = el('button', BTN + 'position:relative;width:84px;height:84px;font-size:42px;', acts, '✨');
      trB.addEventListener('click', function (e) { e.stopPropagation(); hideGreet(); startTrick(n); });
    }
    box.style.display = 'flex';
    clearTimeout(box._to);
    box._to = setTimeout(function () { if (box === UI.greetBox) box.style.display = 'none'; }, 7000);
  }
  function hideGreet() {
    if (UI.greetBox) UI.greetBox.style.display = 'none';
  }

  function seekFriend(id) {
    var n = npcs.filter(function (x) { return x.id === id; })[0];
    if (!n) return;
    if (n.following && (n.kind === 'dolphin' || n.kind === 'whale' || n.kind === 'octopus' || n.kind === 'turtle')) {
      startTrick(n);
      return;
    }
    leadTo(n.x, n.y);
    player.tx = n.x; player.ty = n.y;
    if (AUD) AUD.chime();
    say('come', 1.2);
  }

  function renderDress() {
    var pane = UI.dressPane;
    pane.innerHTML = '';
    var tab = UI.dressTab, list;
    if (tab === 'tail') list = TAILS.map(function (t) { return { id: t.id, bg: t.c === 'rainbow' ? 'linear-gradient(90deg,#ff7ab6,#ffe08a,#7ad4d0,#c9a0ff)' : t.c, ring: t.c2 }; });
    else if (tab === 'hair') list = HAIRS.map(function (t) { return { id: t.id, bg: t.c === 'rainbow' ? 'linear-gradient(90deg,#ff7ab6,#ffe08a,#7ad4d0,#c9a0ff)' : t.c }; });
    else if (tab === 'pat') list = PATS.map(function (t) { return { id: t.id, icon: t.icon }; });
    else if (tab === 'style') list = STYLES.map(function (t) { return { id: t.id, icon: t.icon }; });
    else list = ACCS.map(function (t) { return { id: t.id, icon: t.icon }; });
    var cur = save.custom[tab === 'pat' ? 'pat' : tab];
    list.forEach(function (it) {
      var sel = it.id === cur;
      var open = isUnlocked(tab, it.id);
      var need = (UNLOCK[tab] && UNLOCK[tab][it.id]) || 0;
      var b = el('button', BTN + 'position:relative;width:84px;height:84px;min-width:84px;font-size:36px;' + (sel ? 'outline:5px solid #ff5fb4;outline-offset:2px;' : '') + (it.bg ? 'background:' + it.bg + ';' : '') + (open ? '' : 'opacity:.55;'), pane, it.icon || '');
      if (!open) {
        var lock = el('div', 'position:absolute;inset:auto 4px 4px auto;font-size:18px;background:rgba(255,255,255,.9);border-radius:12px;padding:0 6px;color:#c2185b;', b, it.id === 'cupcake' ? '🎮3' : ('⭐' + need));
      }
      b.addEventListener('click', function () {
        if (!isUnlocked(tab, it.id)) { if (AUD) AUD.chime(); return; }
        var key = tab === 'pat' ? 'pat' : tab;
        save.custom[key] = it.id;
        if (player) player.custom = save.custom;
        persist();
        if (AUD) AUD.dress();
        burst(viewW / 2 + camX, viewH / 2 + camY, 'spark', 6);
        renderDress();
      });
    });
    Array.prototype.forEach.call(UI.dressTabs.querySelectorAll('button'), function (b) {
      b.style.outline = b.dataset.tab === tab ? '4px solid #ff5fb4' : 'none';
    });
    paintDressPreview();
  }

  function paintDressPreview() {
    var c = UI.dressPrev; if (!c) return;
    var dpr2 = Math.min(2, W.devicePixelRatio || 1);
    c.width = 280 * dpr2; c.height = 240 * dpr2;
    c.style.width = '280px'; c.style.height = '240px';
    var x = c.getContext('2d');
    x.setTransform(dpr2, 0, 0, dpr2, 0, 0);
    var g = x.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#b9f0ff'); g.addColorStop(1, '#7ad0e8');
    x.fillStyle = g; x.fillRect(0, 0, 280, 240);
    // pedestal
    x.fillStyle = 'rgba(255,255,255,.4)';
    x.beginPath(); x.ellipse(140, 210, 70, 14, 0, 0, TAU); x.fill();
    drawMermaid(x, { x: 160, y: 150, t: time, flip: 1, scale: 1.35, custom: save.custom, swim: 0.2, pose: 'idle' });
  }

  function setMode(m) {
    mode = m;
    UI.title.style.display = m === 'title' ? 'flex' : 'none';
    UI.dress.style.display = m === 'dress' ? 'flex' : 'none';
    UI.hud.style.display = (m === 'play' || m === 'palace' || m === 'trip' || m === 'mini') ? 'block' : 'none';
    if (UI.stickers && m !== 'play' && m !== 'palace' && m !== 'trip' && m !== 'mini') UI.stickers.style.display = 'none';
    if (UI.friendBar) UI.friendBar.style.display = m === 'play' ? 'flex' : 'none';
    if (UI.palaceBar) UI.palaceBar.style.display = m === 'palace' ? 'flex' : 'none';
    if (UI.decoPal) UI.decoPal.style.display = (m === 'palace' && palace && palace.decorMode) ? 'flex' : 'none';
    if (UI.decoBtn) UI.decoBtn.style.display = (m === 'palace' && palace && palace.room === 'bedroom') ? 'flex' : 'none';
    if (UI.homeB) UI.homeB.style.display = m === 'play' ? 'flex' : 'none';
    if (UI.mapB) UI.mapB.style.display = (m === 'play' || m === 'palace' || m === 'trip') ? 'flex' : 'none';
    if (UI.tripBar) UI.tripBar.style.display = m === 'trip' ? 'flex' : 'none';
    if (UI.gamesB) UI.gamesB.style.display = (m === 'play' || m === 'palace' || m === 'trip' || m === 'mini') ? 'flex' : 'none';
    if (UI.miniBar) UI.miniBar.style.display = 'none';
    if (UI.exitB) UI.exitB.style.display = m === 'mini' ? 'flex' : 'none';
    if (UI.travelMap && m !== 'play' && m !== 'palace' && m !== 'trip') UI.travelMap.style.display = 'none';
    if (UI.miniMenu && m !== 'play' && m !== 'palace' && m !== 'trip' && m !== 'mini') UI.miniMenu.style.display = 'none';
    if (m === 'dress') { renderDress(); if (AUD) AUD.setMood('title'); if (UI.travelMap) UI.travelMap.style.display = 'none'; if (UI.miniMenu) UI.miniMenu.style.display = 'none'; }
    if (m === 'play') { hideGreet(); updateHud(); if (AUD) AUD.setMood('play'); }
    if (m === 'palace') { hideGreet(); updateHud(); if (AUD && !(palace && palace.party)) AUD.setMood('palace'); if (UI.decoBtn) UI.decoBtn.style.display = palace && palace.room === 'bedroom' ? 'flex' : 'none'; }
    if (m === 'trip') { hideGreet(); updateHud(); if (AUD) AUD.setMood('trip'); }
    if (m === 'mini') { hideGreet(); updateHud(); if (AUD) AUD.setMood('play'); }
    if (m === 'title') { if (AUD) AUD.setMood('title'); }
  }

  function startPlay() {
    SND.unlock();
    if (AUD) AUD.unlock();
    if (!saidTitle) { say('title', 2); saidTitle = true; }
    setMode('play');
    if (player._titleSet) {
      player.x = 1040; player.y = 750; player.vx = 0; player.vy = 0;
      player._titleSet = false;
      camX = player.x - viewW / 2; camY = player.y - viewH / 2;
      if (doodle) { doodle.x = player.x - 80; doodle.y = player.y + 24; }
    }
    player.tx = player.x; player.ty = player.y;
  }
  var saidTitle = false;
  var dressFrom = 'title';
  function openDress() {
    SND.unlock();
    if (AUD) AUD.unlock();
    dressFrom = (mode === 'palace' || mode === 'trip' || mode === 'mini') ? mode : (mode === 'play' ? 'play' : 'title');
    setMode('dress');
    if (AUD) AUD.dress();
  }
  function closeDress() {
    if (dressFrom === 'palace') { setMode('palace'); return; }
    if (dressFrom === 'trip') { setMode('trip'); return; }
    if (dressFrom === 'mini') { setMode('mini'); return; }
    setMode(dressFrom === 'play' ? 'play' : 'title');
  }

  /* ---------- input ---------- */
  function canvasToWorld(cx, cy) {
    var r = CV.getBoundingClientRect();
    var x = (cx - r.left) / r.width * viewW + camX;
    var y = (cy - r.top) / r.height * viewH + camY;
    return { x: x, y: y };
  }
  function onDown(e) {
    if (mode !== 'play' && mode !== 'palace' && mode !== 'trip' && mode !== 'mini') return;
    if (e.target && e.target.closest && e.target.closest('#ui button, #greetBox, #friendBar, #playUI button, #stickerUI, #milestone, #palaceBar, #tripBar, #travelMap, #mapBtn, #miniBar, #miniMenu, #gamesBtn, #exitBtn')) return;
    var pt = e.touches ? e.touches[0] : e;
    var w = canvasToWorld(pt.clientX, pt.clientY);
    if (mode === 'palace') { palaceOnDown(w); e.preventDefault(); return; }
    if (mode === 'trip') { tripOnDown(w); e.preventDefault(); return; }
    if (mode === 'mini') { miniOnDown(w); e.preventDefault(); return; }
    if (tryPopBubbles(w.x, w.y)) { e.preventDefault(); return; }
    if (dist(w.x, w.y, 780, 840) < 70) {
      enterPalace('hall');
      e.preventDefault(); return;
    }
    var gk = gateAt(w.x, w.y);
    if (gk) { enterTrip(gk); e.preventDefault(); return; }
    var mk = miniSpotAt(w.x, w.y);
    if (mk) { enterMini(mk); e.preventDefault(); return; }
    if (doodle && dist(w.x, w.y, doodle.x, doodle.y) < 60) {
      doodleReact();
      e.preventDefault(); return;
    }
    if (dist(w.x, w.y, player.x, player.y) < 64) {
      player.twirlT = time + 0.9;
      player.twirl = 0;
      burst(player.x, player.y - 20, 'heart', 12);
      burst(player.x, player.y - 10, 'spark', 10);
      if (AUD) AUD.yay();
      say('yay', 0.8);
      e.preventDefault();
      return;
    }
    for (var i = 0; i < clams.length; i++) {
      if (dist(w.x, w.y, clams[i].x, clams[i].y) < 40) {
        if (!clams[i].open) openClam(clams[i]);
        player.tx = clams[i].x; player.ty = clams[i].y;
        e.preventDefault(); return;
      }
    }
    if (chestToy && dist(w.x, w.y, chestToy.x, chestToy.y) < 56) {
      if (!chestToy.open) openChest();
      player.tx = chestToy.x; player.ty = chestToy.y;
      e.preventDefault(); return;
    }
    if (grotto && dist(w.x, w.y, grotto.x, grotto.y) < 80) {
      if (!grotto.found) { grotto.found = true; discover('grotto'); }
      player.tx = grotto.x; player.ty = grotto.y;
      e.preventDefault(); return;
    }
    // tap an npc?
    for (var i = 0; i < npcs.length; i++) {
      if (dist(w.x, w.y, npcs[i].x, npcs[i].y) < 70) {
        greetNpc(npcs[i]);
        player.tx = npcs[i].x; player.ty = npcs[i].y;
        e.preventDefault();
        return;
      }
    }
    pointer.down = true;
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    e.preventDefault();
  }
  function onMove(e) {
    if (mode === 'palace') {
      var pt = e.touches ? e.touches[0] : e;
      var w = canvasToWorld(pt.clientX, pt.clientY);
      palaceOnMove(w);
      e.preventDefault();
      return;
    }
    if (mode === 'trip') {
      if (!pointer.down) return;
      var pt = e.touches ? e.touches[0] : e;
      var w = canvasToWorld(pt.clientX, pt.clientY);
      pointer.x = w.x; pointer.y = w.y;
      player.tx = w.x; player.ty = w.y;
      e.preventDefault();
      return;
    }
    if (mode === 'mini') {
      var pt = e.touches ? e.touches[0] : e;
      var w = canvasToWorld(pt.clientX, pt.clientY);
      miniOnMove(w);
      e.preventDefault();
      return;
    }
    if (!pointer.down || mode !== 'play') return;
    var pt = e.touches ? e.touches[0] : e;
    var w = canvasToWorld(pt.clientX, pt.clientY);
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    e.preventDefault();
  }
  function onUp() {
    if (mode === 'palace') palaceOnUp();
    else pointer.down = false;
  }

  /* ---------- loop / resize ---------- */
  function resize() {
    var w = W.innerWidth, h = W.innerHeight;
    dpr = Math.min(2, W.devicePixelRatio || 1);
    viewW = w; viewH = h;
    CV.width = Math.floor(w * dpr);
    CV.height = Math.floor(h * dpr);
    CV.style.width = w + 'px';
    CV.style.height = h + 'px';
    CX.setTransform(dpr, 0, 0, dpr, 0, 0);
    camX = clamp(camX, 0, Math.max(0, WW - viewW));
    camY = clamp(camY, 0, Math.max(0, WH - viewH));
  }

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    var dt = clamp((ts - lastTs) / 1000, 0.001, 0.05);
    lastTs = ts;
    time = (ts - t0) / 1000;
    if (mode === 'play' || mode === 'title' || mode === 'palace' || mode === 'trip' || mode === 'mini') {
      if (mode === 'title') {
        // lazy swim in front of the shell castle, with Doodle
        if (!player._titleSet) {
          player.x = 1000; player.y = 720; player._titleSet = true;
          camX = player.x - viewW / 2; camY = player.y - viewH / 2 + 20;
        }
        player.tx = 1000 + Math.sin(time * 0.22) * 120;
        player.ty = 720 + Math.cos(time * 0.18) * 40;
      }
      if (mode === 'palace') {
        stepPlayer(dt);
        stepPalace(dt);
      } else if (mode === 'trip') {
        stepPlayer(dt);
        stepTrip(dt);
      } else if (mode === 'mini') {
        stepMini(dt);
      } else {
        stepPlayer(dt);
        stepNpcs(dt);
        stepTricks(dt);
        stepToys(dt);
        if (mode === 'play') {
          stepActivity(dt);
          collectNear();
          if (time > palaceExitUntil && dist(player.x, player.y, 780, 840) < 52 && player.swim > 0.28) {
            enterPalace('hall');
          }
          if (time > tripExitUntil) {
            var gk = gateAt(player.x, player.y);
            if (gk && player.swim > 0.28) enterTrip(gk);
          }
          if (time > miniExitUntil) {
            var mk = miniSpotAt(player.x, player.y);
            if (mk && player.swim > 0.28) enterMini(mk);
          }
          stepFireworks(dt);
        }
        stepTrail(dt);
      }
      stepSpark(dt);
      stepDoodle(dt);
      stepParticles(dt);
    }
    // draw
    CX.clearRect(0, 0, viewW, viewH);
    if (mode === 'palace') {
      drawPalace(CX);
    } else if (mode === 'trip') {
      drawTrip(CX);
    } else if (mode === 'mini') {
      drawMini(CX);
    } else {
      CX.save();
      CX.translate(-camX, -camY);
      drawWorld(CX);
      drawTrail(CX);
      drawLostShell(CX);
      drawPartyBubbles(CX);
      // npcs, doodle, then player
      var list = npcs.filter(function (n) { return inView(n.x, n.y, 120); });
      list.sort(function (a, b) { return a.y - b.y; });
      var drawnP = false, drawnD = false;
      function maybeDoodle() {
        if (!drawnD && doodle && doodle.y <= (drawnP ? 1e9 : player.y)) { drawDoodle(CX, doodle); drawnD = true; }
      }
      for (var i = 0; i < list.length; i++) {
        if (doodle && !drawnD && doodle.y < list[i].y && doodle.y < player.y) { drawDoodle(CX, doodle); drawnD = true; }
        if (!drawnP && player.y < list[i].y) { drawMermaid(CX, playerObj()); drawnP = true; }
        npcDraw(list[i]);
        if (list[i].waveUntil > time && mode === 'play') drawBubbleOver(list[i]);
      }
      if (!drawnP) drawMermaid(CX, playerObj());
      if (!drawnD && doodle) drawDoodle(CX, doodle);
      if (wishClam && player && dist(player.x, player.y, wishClam.x, wishClam.y) < 120) drawWishClam(CX);
      drawParticles(CX);
      drawForegroundKelp(CX);
      CX.restore();
    }
    if (mode === 'dress') paintDressPreview();
    W.requestAnimationFrame(frame);
  }

  function playerObj() {
    return { x: player.x, y: player.y, t: time, flip: player.flip, scale: player.scale, custom: player.custom, swim: player.swim, tilt: player.tilt, pose: player.pose, kind: 'mermaid', squash: player.squash, stretch: player.stretch, twirl: player.twirl };
  }
  function drawBubbleOver(n) {
    var y = n.y - 118 * (n.scale || 1);
    CX.fillStyle = 'rgba(255,255,255,.92)';
    CX.beginPath();
    CX.ellipse(n.x, y, 28, 20, 0, 0, TAU);
    CX.fill();
    CX.font = '22px system-ui';
    CX.textAlign = 'center';
    CX.textBaseline = 'middle';
    CX.fillText(n.bubble || '💖', n.x, y + 1);
  }

  /* ---------- boot ---------- */
  function boot() {
    CV = D.getElementById('game');
    CX = CV.getContext('2d');
    STORE = KIDS.store('zml', { kid: 'zoe' });
    SND = KIDS.sound('zml');
    AUD = new LagoonAudio(SND);
    loadSave();
    loadClips();
    buildWorld();
    makePlayer();
    buildUI();
    refreshMute();
    updateHud();
    resize();
    setMode('title');
    // deep links for tests/screenshots
    var q = {};
    try { q = Object.fromEntries(new URLSearchParams(location.search)); } catch (e) {}
    if (q.screen === 'play' || q.shot === 'play') startPlay();
    if (q.screen === 'dress' || q.shot === 'dress') openDress();
    if (q.screen === 'palace' || q.shot === 'palace') { startPlay(); enterPalace(q.room || 'hall'); }
    if (q.screen === 'trip' || q.shot === 'trip') { startPlay(); enterTrip(q.place || 'michigan'); }
    if (q.screen === 'mini' || q.shot === 'mini') { startPlay(); enterMini(q.game || 'bubbles'); }
    if (q.goto) {
      startPlay();
      var n = npcs.filter(function (x) { return x.id === q.goto; })[0];
      if (n) { player.x = n.x - 50; player.y = n.y; player.tx = n.x; player.ty = n.y; camX = player.x - viewW / 2; camY = player.y - viewH / 2; greetNpc(n); }
    }
    t0 = performance.now();
    W.addEventListener('resize', resize);
    CV.addEventListener('pointerdown', onDown);
    CV.addEventListener('pointermove', onMove);
    W.addEventListener('pointerup', onUp);
    W.addEventListener('pointercancel', onUp);
    CV.addEventListener('touchstart', onDown, { passive: false });
    CV.addEventListener('touchmove', onMove, { passive: false });
    CV.addEventListener('touchend', onUp);
    D.addEventListener('touchstart', function () { SND.unlock(); if (AUD) AUD.unlock(); }, { once: true, passive: true });
    ready = true;
    W.requestAnimationFrame(frame);
  }

  // test hooks
  W.__ZML = {
    get mode() { return mode; },
    get player() { return player; },
    get npcs() { return npcs; },
    get save() { return save; },
    get activity() { return activity; },
    startPlay: function () { startPlay(); },
    openDress: function () { openDress(); },
    closeDress: function () { closeDress(); },
    swimTo: function (x, y) { player.tx = x; player.ty = y; },
    goToFriend: function (id) { seekFriend(id); var n = npcs.filter(function (x) { return x.id === id; })[0]; if (n) { player.x = n.x - 60; player.y = n.y; player.tx = n.x; player.ty = n.y; } },
    greet: function (id) { var n = npcs.filter(function (x) { return x.id === id; })[0]; if (n) greetNpc(n); },
    startActivity: function (type, id) { var n = npcs.filter(function (x) { return x.id === id; })[0] || npcs[0]; startActivity(type, n); },
    joinParade: function (id) { var n = npcs.filter(function (x) { return x.id === id; })[0]; if (n) joinParade(n); },
    startTrick: function (id) { var n = npcs.filter(function (x) { return x.id === id; })[0]; if (n) startTrick(n); },
    openStickers: function () { if (mode !== 'play') startPlay(); toggleStickers(); },
    get clams() { return clams; },
    get chest() { return chestToy; },
    get grotto() { return grotto; },
    get carnival() { return carnival; },
    get letters() { return letters; },
    get pearls() { return pearls; },
    get visitor() { return visitor; },
    get doodle() { return doodle; },
    get palace() { return palace; },
    enterPalace: function (room) { if (mode !== 'play' && mode !== 'palace') startPlay(); enterPalace(room || 'hall'); },
    exitPalace: function () { exitPalace(); },
    goRoom: function (r) { if (!palace) enterPalace(r); else goPalaceRoom(r); },
    startParty: function () { if (!palace || palace.room !== 'ballroom') { if (mode !== 'palace') { startPlay(); enterPalace('ballroom'); } else goPalaceRoom('ballroom'); } startPalaceParty(); },
    get trip() { return trip; },
    enterTrip: function (place) { if (mode !== 'play' && mode !== 'palace' && mode !== 'trip') startPlay(); enterTrip(place || 'michigan'); },
    exitTrip: function () { if (mode === 'trip') exitTrip(); },
    get mini() { return mini; },
    enterMini: function (id) { if (mode !== 'play' && mode !== 'palace' && mode !== 'trip' && mode !== 'mini') startPlay(); enterMini(id || 'bubbles'); },
    exitMini: function () { if (mode === 'mini') exitMini(); },
    startFireworks: function () { startFireworks(); },
    setCam: function (x, y) { camX = x; camY = y; }
  };

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
