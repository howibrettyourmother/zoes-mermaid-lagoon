/* Zoe's Mermaid Lagoon — gentle open exploration for Zoe. No enemies, no fail states. */
(function (W) {
  'use strict';
  var D = document, TAU = Math.PI * 2;
  var STORE, SND, AUD, CV, CX, UI = {};
  var WW = 4200, WH = 2800;
  var viewW = 1180, viewH = 820, dpr = 1;
  var camX = 0, camY = 0, camTX = 0, camTY = 0;
  var mode = 'title'; // title | play | dress
  var t0 = 0, time = 0, lastTs = 0;
  var pointer = { down: false, x: 0, y: 0, id: null };
  var player, npcs = [], decor = [], pearls = [], letters = [], schools = [], particles = [];
  var trail = []; // sparkle path to a friend
  var activity = null, greet = null, bubbles = [];
  var sparkTrail = [], clams = [], currents = [], boings = [], followers = [], tricks = null;
  var chestToy, grotto, carnival, visitor = null, sandCvs = null, farCvs = null, castleCvs = null;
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
    { id: 'heart', icon: '💖' }
  ];
  var DEFAULT_CUSTOM = { tail: 'pink', pat: 'scales', hair: 'pink', style: 'long', acc: 'flowers' };

  var FRIENDS = [
    { id: 'mom', kind: 'mermaid', name: 'Mom', emoji: '👩', x: 530, y: 1060, custom: { tail: 'lavender', pat: 'hearts', hair: 'auburn', style: 'long', acc: 'flowers' }, scale: 1.12, lines: ['hi_zoe', 'love', 'hugs'], acts: ['hug', 'dance', 'shell'], bubble: '💖' },
    { id: 'dad', kind: 'merman', name: 'Dad', emoji: '👨', x: 1580, y: 860, custom: { tail: 'teal', pat: 'solid', hair: 'auburn', style: 'short', acc: 'none' }, scale: 1.18, lines: ['hi_zoe', 'come', 'love'], acts: ['hug', 'follow', 'play'], bubble: '🌟' },
    { id: 'alex', kind: 'merboy', name: 'Alex', emoji: '👦', x: 1500, y: 1160, custom: { tail: 'mint', pat: 'stripes', hair: 'auburn', style: 'short', acc: 'none' }, scale: 0.92, lines: ['hi_zoe', 'play', 'follow'], acts: ['follow', 'dance', 'bubbles'], bubble: '😄' },
    { id: 'dolphin', kind: 'dolphin', name: 'Pinky', emoji: '🐬', x: 3100, y: 520, scale: 1, lines: ['hi_zoe', 'come', 'play'], acts: ['follow', 'dance', 'bubbles'], bubble: '🐬' },
    { id: 'turtle', kind: 'turtle', name: 'Shelly', emoji: '🐢', x: 3500, y: 1500, scale: 1, lines: ['hi_zoe', 'shell', 'hugs'], acts: ['shell', 'hug', 'play'], bubble: '🐢' },
    { id: 'seahorse', kind: 'seahorse', name: 'Pip', emoji: '🦄', x: 3680, y: 1180, scale: 0.95, lines: ['hi_zoe', 'pretty', 'dance'], acts: ['dance', 'follow', 'bubbles'], bubble: '🌈' },
    { id: 'octopus', kind: 'octopus', name: 'Ink', emoji: '🐙', x: 2060, y: 2140, scale: 1, lines: ['hi_zoe', 'play', 'shell'], acts: ['shell', 'bubbles', 'dance'], bubble: '💜' },
    { id: 'shark', kind: 'shark', name: 'Bubbles', emoji: '🌸', x: 3480, y: 2140, scale: 1.05, lines: ['hi_zoe', 'hugs', 'play'], acts: ['hug', 'dance', 'bubbles'], bubble: '💕' },
    { id: 'glow', kind: 'jelly', name: 'Glow', emoji: '🎐', x: 680, y: 1980, scale: 1, lines: ['hi_zoe', 'pretty', 'bubbles'], acts: ['bubbles', 'dance', 'hug'], bubble: '✨' },
    { id: 'whale', kind: 'whale', name: 'Wavy', emoji: '🐋', x: 1600, y: 420, scale: 1.15, lines: ['hi_zoe', 'come', 'love'], acts: ['follow', 'hug', 'play'], bubble: '💙' }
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
    if (!s.friends) s.friends = {};
    if (!s.pearls) s.pearls = [];
    if (!s.letters) s.letters = {};
    if (!s.discoveries) s.discoveries = {};
    if (!s.parade) s.parade = [];
    if (!s.celebrated) s.celebrated = [];
    save = s;
    return s;
  }
  function persist() {
    try { STORE.setJSON('save', save); } catch (e) {}
  }
  W.hubSave = persist;

  /* ---------- voice ---------- */
  var clips = {}, clipLoading = false;
  var VOICE_FILES = ['title', 'hi_zoe', 'love', 'dance', 'follow', 'shell', 'bubbles', 'pretty', 'hugs', 'come', 'yay', 'hi_mom', 'hi_dad', 'hi_alex', 'friends', 'play', 'found', 'pearl', 'bye'];
  function loadClips() {
    if (clipLoading) return;
    clipLoading = true;
    VOICE_FILES.forEach(function (n) { SND.load(n, 'clips/' + n + '.mp3'); });
    for (var i = 1; i <= 10; i++) SND.load('n' + i, 'clips/n' + i + '.mp3');
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L) { SND.load('ln_' + L, 'clips/ln_' + L + '.mp3'); });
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
  function drawHair(ctx, custom, t, layer, opt) {
    var hp = hairPair(custom.hair);
    var style = custom.style || 'long';
    var C = hairCols(hp, t);
    var sway = Math.sin(t * 1.35) * 9;
    var sway2 = Math.sin(t * 1.05 + 1.2) * 7;
    if (style === 'short') {
      if (layer === 'back') {
        ctx.fillStyle = C.c2;
        ctx.beginPath(); ctx.ellipse(0, -66, 20, 16, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath(); ctx.ellipse(1, -68, 18, 15, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-15, -60, 8, 12, 0.3, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(16, -60, 8, 12, -0.3, 0, TAU); ctx.fill();
        ctx.fillStyle = C.hi;
        ctx.beginPath(); ctx.ellipse(4, -76, 9, 4, -0.2, 0, TAU); ctx.fill();
      } else {
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(-16, -68);
        ctx.quadraticCurveTo(-12, -54 + Math.sin(t * 2) * 1.5, -6, -56);
        ctx.quadraticCurveTo(0, -52, 6, -56);
        ctx.quadraticCurveTo(14, -54 + Math.sin(t * 2 + 1) * 1.5, 17, -68);
        ctx.quadraticCurveTo(8, -74, 0, -76);
        ctx.quadraticCurveTo(-10, -74, -16, -68);
        ctx.fill();
      }
      return;
    }
    if (layer === 'back') {
      if (style === 'bun') {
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
        // long flowing mane — soft vertical volumes behind the shoulders
        ctx.fillStyle = C.c2;
        ctx.beginPath();
        ctx.moveTo(-16, -70);
        ctx.bezierCurveTo(-34, -58 + sway * 0.2, -46, -8 + sway, -40, 24 + sway2);
        ctx.quadraticCurveTo(-26, 34 + sway * 0.25, -12, 16);
        ctx.bezierCurveTo(-20, -10, -10, -42, -2, -66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(-10, -72);
        ctx.bezierCurveTo(-26, -60 + sway * 0.2, -36, -6 + sway, -30, 16 + sway2);
        ctx.quadraticCurveTo(-18, 24, -8, 6);
        ctx.bezierCurveTo(-14, -22, -6, -50, 6, -68);
        ctx.closePath();
        ctx.fill();
        // crown cap
        ctx.beginPath();
        ctx.ellipse(0, -70, 20, 16, 0, 0, TAU);
        ctx.fill();
        // near-shoulder lock
        ctx.fillStyle = C.c2;
        ctx.beginPath();
        ctx.moveTo(12, -62);
        ctx.bezierCurveTo(22, -42 + sway * 0.3, 18, -6, 8, 12 + sway2 * 0.3);
        ctx.quadraticCurveTo(4, -8, 6, -44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.c;
        ctx.beginPath();
        ctx.moveTo(10, -64);
        ctx.bezierCurveTo(18, -44, 14, -8, 8, 4);
        ctx.quadraticCurveTo(6, -18, 6, -48);
        ctx.closePath();
        ctx.fill();
        // highlight ribbon
        ctx.fillStyle = C.hi;
        ctx.beginPath();
        ctx.moveTo(-10, -74);
        ctx.bezierCurveTo(-22, -58, -30, -16 + sway * 0.3, -26, 4);
        ctx.bezierCurveTo(-18, -16, -12, -50, -6, -72);
        ctx.fill();
        ctx.beginPath(); ctx.ellipse(6, -78, 8, 3.5, -0.3, 0, TAU); ctx.fill();
      }
    } else {
      // soft filled bangs framing the face
      ctx.fillStyle = C.c;
      ctx.beginPath();
      ctx.moveTo(-18, -70);
      ctx.quadraticCurveTo(-16, -50 + Math.sin(t * 2.1) * 2, -8, -51);
      ctx.quadraticCurveTo(-2, -47, 2, -51);
      ctx.quadraticCurveTo(8, -47, 14, -52 + Math.sin(t * 2.1 + 1) * 2);
      ctx.quadraticCurveTo(20, -70, 12, -78);
      ctx.quadraticCurveTo(0, -82, -12, -78);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = C.hi;
      ctx.beginPath(); ctx.ellipse(-4, -62, 4, 2.2, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(8, -64, 3.2, 1.8, 0.3, 0, TAU); ctx.fill();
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
      ctx.moveTo(-12, -76);
      ctx.lineTo(-12, -84);
      ctx.lineTo(-6, -76);
      ctx.lineTo(0, -90);
      ctx.lineTo(6, -76);
      ctx.lineTo(12, -84);
      ctx.lineTo(12, -72);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff6fa8';
      ctx.beginPath(); ctx.arc(0, -88, 3, 0, TAU); ctx.fill();
    } else if (acc === 'flowers') {
      var cols = ['#ff7ab6', '#ffe08a', '#c9a0ff', '#7aefc2'];
      for (var i = 0; i < 4; i++) {
        var a = -0.9 + i * 0.55;
        var x = Math.cos(a) * 14, y = -74 + Math.sin(a) * 6;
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
        ctx.beginPath(); ctx.arc(i * 6, -74, 3.1, 0, TAU); ctx.fill(); ctx.stroke();
      }
    } else if (acc === 'starfish') {
      ctx.fillStyle = '#ffb38a';
      starPath(ctx, 10, -76, 8, 5); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath(); ctx.arc(10, -76, 2, 0, TAU); ctx.fill();
    } else if (acc === 'heart') {
      ctx.fillStyle = '#ff5a8a';
      heartPath(ctx, 0, -88, 6); ctx.fill();
    }
  }

  function drawMermaid(ctx, o) {
    var custom = o.custom || DEFAULT_CUSTOM;
    var t = o.t != null ? o.t : time;
    var scale = o.scale || 1;
    var flip = o.flip == null ? 1 : o.flip;
    var swim = o.swim || 0;
    var wag = Math.sin(t * (7 + swim * 8)) * (7 + swim * 14);
    var bob = Math.sin(t * 2.1 + (o.phase || 0)) * 3;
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

    // torso
    var skin = o.skin || '#f6c4a8';
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.bezierCurveTo(-11, -4, -10, -28, -7, -40);
    ctx.bezierCurveTo(-4, -48, 6, -48, 9, -40);
    ctx.bezierCurveTo(12, -28, 12, -4, 7, 10);
    ctx.closePath();
    ctx.fill();

    // shell top (or sash for merman)
    if (o.kind === 'merman' || o.kind === 'merboy') {
      ctx.fillStyle = shade((tailPair(custom.tail).c === 'rainbow' ? rainbow(0.4) : tailPair(custom.tail).c2), -0.1);
      ctx.fillRect(-8, -18, 16, 6);
      ctx.beginPath(); ctx.arc(0, -15, 3, 0, TAU); ctx.fill();
    } else {
      var sc = tailPair(custom.tail).c === 'rainbow' ? rainbow(0.15) : tailPair(custom.tail).c;
      ctx.fillStyle = sc;
      ctx.beginPath(); ctx.ellipse(-5, -16, 6, 5.2, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5, -16, 6, 5.2, 0.3, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.ellipse(-6.5, -17.5, 2, 1.5, -0.3, 0, TAU); ctx.fill();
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

    // neck + bigger cute head
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(0, -44, 4.5, 5.5, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1, -62, 20, 21, 0, 0, TAU); ctx.fill();

    // blush
    ctx.fillStyle = 'rgba(255,110,150,.5)';
    ctx.beginPath(); ctx.ellipse(-10, -55, 6.2, 3.6, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -55, 6.2, 3.6, 0, 0, TAU); ctx.fill();

    // big sparkly eyes
    var blink = (Math.sin(t * 0.7 + (o.phase || 0)) > 0.97) ? 0.15 : 1;
    if (o.blink) blink = 0.15;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-7, -64, 6.6, 7.4 * blink, 0.08, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9.5, -64, 6.6, 7.4 * blink, -0.08, 0, TAU); ctx.fill();
    if (blink > 0.4) {
      ctx.fillStyle = o.eye || '#6a4dff';
      ctx.beginPath(); ctx.ellipse(-6.2, -63.2, 3.6, 4.4 * blink, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(10.3, -63.2, 3.6, 4.4 * blink, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1a1048';
      ctx.beginPath(); ctx.arc(-5.8, -62.4, 2.1 * blink, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(10.7, -62.4, 2.1 * blink, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-4.4, -65.2, 1.8, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(12.1, -65.2, 1.8, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-6.6, -61.2, 0.8, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(9.9, -61.2, 0.8, 0, TAU); ctx.fill();
    }
    // tiny smile
    ctx.strokeStyle = '#e07088';
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1.2, -51.5, 5.2, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,160,180,.35)';
    ctx.beginPath(); ctx.arc(1.2, -50.5, 3.2, 0.15, Math.PI - 0.15); ctx.fill();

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
    var bob = Math.sin(t * 2.2) * 5;
    ctx.save();
    ctx.translate(o.x, o.y + bob);
    ctx.scale((o.scale || 1) * (o.flip || 1), o.scale || 1);
    ctx.translate(0, 10);
    var col = rainbow(t * 0.07);
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.bezierCurveTo(12, -20, 10, -4, 0, 8);
    ctx.bezierCurveTo(-12, 20, 8, 28, 0, 40);
    ctx.stroke();
    // curly tail
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 40);
    ctx.bezierCurveTo(-16, 52, 10, 60, -4, 66);
    ctx.stroke();
    // head
    ctx.beginPath(); ctx.ellipse(4, -34, 12, 10, -0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = shade('#ffb0d0', 0.1);
    ctx.beginPath(); ctx.ellipse(16, -34, 8, 4, 0.1, 0, TAU); ctx.fill();
    // crest
    ctx.fillStyle = '#ffe08a';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-2 + i * 3, -42);
      ctx.lineTo(0 + i * 3, -54);
      ctx.lineTo(4 + i * 3, -42);
      ctx.fill();
    }
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(6, -36, 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2a80';
    ctx.beginPath(); ctx.arc(6.6, -36, 1.7, 0, TAU); ctx.fill();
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
      sx.closePath(); sx.fill(); sx.restore();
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
    // glow
    var glow = ctx.createRadialGradient(0, -40, 40, 0, -20, 340);
    glow.addColorStop(0, 'rgba(255,200,230,.4)');
    glow.addColorStop(0.5, 'rgba(255,170,220,.15)');
    glow.addColorStop(1, 'rgba(255,170,220,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -20, 340, 0, TAU); ctx.fill();
    // sandy mound
    ctx.fillStyle = '#ecd696';
    ctx.beginPath(); ctx.ellipse(0, 90, 240, 55, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,230,.35)';
    ctx.beginPath(); ctx.ellipse(-40, 80, 80, 16, -0.1, 0, TAU); ctx.fill();
    // main scallop palace
    var g = ctx.createLinearGradient(0, -210, 0, 90);
    g.addColorStop(0, '#fff0fa');
    g.addColorStop(0.45, '#ffb3dc');
    g.addColorStop(1, '#f080c0');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-120, 80);
    ctx.lineTo(-120, -40);
    // scallop top
    for (var i = 0; i <= 8; i++) {
      var a = Math.PI + i * Math.PI / 8;
      var rx = Math.cos(a) * 130, ry = -40 + Math.sin(a) * 180;
      ctx.lineTo(rx, ry);
    }
    ctx.lineTo(120, 80);
    ctx.closePath();
    ctx.fill();
    // scallop ribs
    ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.lineWidth = 3;
    for (var i = 1; i < 8; i++) {
      var a = Math.PI + i * Math.PI / 8;
      ctx.beginPath();
      ctx.moveTo(0, 70);
      ctx.quadraticCurveTo(Math.cos(a) * 40, -20, Math.cos(a) * 120, -40 + Math.sin(a) * 170);
      ctx.stroke();
    }
    // spiral shell towers
    drawSpiralShell(ctx, -150, -70, 52, '#ffd0ea', '#e070b0', t, -0.2);
    drawSpiralShell(ctx, 150, -90, 58, '#e8d0ff', '#b070d0', t, 0.3);
    drawSpiralShell(ctx, 0, -200, 64, '#ffe9a0', '#ffb0d0', t, 0.1);
    // connecting stems
    ctx.fillStyle = '#ffb0d8';
    ctx.fillRect(-160, -30, 24, 110);
    ctx.fillRect(138, -40, 24, 120);
    // pearls along the ridge
    var pearlsP = [[-70, -140], [-40, -175], [40, -175], [70, -140], [-150, -122], [150, -148], [0, -264]];
    pearlsP.forEach(function (p, i) {
      var pg = ctx.createRadialGradient(p[0] - 3, p[1] - 3, 1, p[0], p[1], 10);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, i % 2 ? '#ffe08a' : '#ffd0f0');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(p[0], p[1], 8 + (i === 6 ? 4 : 0), 0, TAU); ctx.fill();
    });
    // windows
    ctx.fillStyle = 'rgba(255,255,210,.9)';
    [[-70, -20], [70, -20], [0, -80], [0, -20], [-70, 30], [70, 30]].forEach(function (w) {
      ctx.beginPath();
      ctx.moveTo(w[0], w[1] + 16);
      ctx.bezierCurveTo(w[0] - 11, w[1] + 8, w[0] - 11, w[1] - 12, w[0], w[1] - 18);
      ctx.bezierCurveTo(w[0] + 11, w[1] - 12, w[0] + 11, w[1] + 8, w[0], w[1] + 16);
      ctx.fill();
    });
    // door
    ctx.fillStyle = '#ffd56a';
    ctx.beginPath();
    ctx.moveTo(-24, 80); ctx.lineTo(-24, 20); ctx.quadraticCurveTo(0, -6, 24, 20); ctx.lineTo(24, 80);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(14, 44, 4, 0, TAU); ctx.fill();
    // shimmer sparkles
    ctx.fillStyle = 'rgba(255,255,230,.95)';
    for (var i = 0; i < 14; i++) {
      var a = t * 0.7 + i * 0.7;
      var sx = Math.sin(a) * 170, sy = -50 - (i * 22) % 200 + Math.cos(a * 1.3) * 10;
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

  function drawPearl(ctx, p) {
    if (p.got) return;
    var bob = Math.sin(time * 2 + p.phase) * 6;
    var x = p.x, y = p.y + bob;
    var g = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 14);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.4, '#ffd1ea');
    g.addColorStop(1, '#ff6fa8');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath(); ctx.arc(x - 3, y - 4, 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Baloo2Z, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(p.n), x, y + 1);
    // soft glow
    ctx.fillStyle = 'rgba(255,160,200,'.concat(0.18 + Math.sin(time * 3 + p.phase) * 0.08, ')');
    ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill();
  }

  function drawLetterShell(ctx, L) {
    if (L.got) return;
    var bob = Math.sin(time * 1.8 + L.phase) * 5;
    ctx.save();
    ctx.translate(L.x, L.y + bob);
    ctx.rotate(Math.sin(time * 0.6 + L.phase) * 0.15);
    ctx.fillStyle = '#fff4d8';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-18, 6, -16, -16, 0, -20);
    ctx.bezierCurveTo(16, -16, 18, 6, 0, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,150,80,.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#c2185b';
    ctx.font = 'bold 16px Baloo2Z, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(L.L, 0, -2);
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
    drawAmbientBubbles(ctx);
    if (inView(780, 700, 360)) drawCastle(ctx, time);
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
    drawSparkTrail(ctx);
  }

  /* ---------- unlocks, parade, discoveries ---------- */
  var UNLOCK = {
    tail: { pink: 0, rose: 0, lavender: 0, peach: 0, purple: 3, teal: 4, mint: 5, gold: 8, pearl: 10, rainbow: 14 },
    pat: { solid: 0, scales: 0, hearts: 0, stars: 4, stripes: 6, glitter: 10 },
    hair: { pink: 0, blonde: 0, auburn: 0, purple: 3, teal: 5, silver: 8, rainbow: 14 },
    style: { long: 0, twins: 2, bun: 4, braid: 6, short: 0 },
    acc: { none: 0, flowers: 0, starfish: 4, pearls: 7, crown: 10, heart: 14 }
  };
  function starScore() { return (save.pearls || []).length + Object.keys(save.letters || {}).length; }
  function isUnlocked(tab, id) {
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
      var cur = nearestOnCurrent();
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
    if (player.swim > 0.35 && mode === 'play') emitSpark();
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
        say('n' + p.n, 0.8);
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
        say('ln_' + L.L, 0.8);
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
    if (n.id === 'mom') line = pick(['hi_zoe', 'love', 'hugs', 'hi_mom']);
    if (n.id === 'dad') line = pick(['hi_zoe', 'love', 'hi_dad']);
    if (n.id === 'alex') line = pick(['hi_zoe', 'play', 'hi_alex']);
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
  var BTN = 'position:relative;border:0;border-radius:40px;background:linear-gradient(#fff,#ffe3f4);box-shadow:0 6px 0 #e58cc4,0 10px 20px rgba(120,40,100,.25);font:800 28px Baloo2Z,system-ui,sans-serif;color:#b03a8a;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:20;-webkit-tap-highlight-color:transparent;';

  function buildUI() {
    var root = D.getElementById('ui');
    root.innerHTML = '';
    // title
    var title = el('div', 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(40px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));pointer-events:none;z-index:30;', root);
    title.id = 'titleUI';
    el('div', 'font:800 64px/1 Baloo2Z,system-ui,sans-serif;color:#fff;text-shadow:0 4px 0 #e0559c,0 8px 18px rgba(80,0,60,.35);text-align:center;padding:8px 24px 0;pointer-events:none;max-width:96vw;', title, "Zoe's Mermaid Lagoon");
    var row = el('div', 'display:flex;gap:28px;pointer-events:auto;margin-bottom:4px;', title);
    var playB = el('button', BTN + 'width:132px;height:132px;font-size:64px;flex-direction:column;', row, '🏊<small style="font-size:22px;margin-top:0">Play</small>');
    playB.id = 'playBtn';
    var dressB = el('button', BTN + 'width:132px;height:132px;font-size:64px;flex-direction:column;', row, '👑<small style="font-size:22px;margin-top:0">Dress</small>');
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
    var bar = el('div', 'position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:8px;pointer-events:auto;background:rgba(255,255,255,.55);padding:8px 10px;border-radius:40px;box-shadow:0 4px 16px rgba(80,0,60,.15);max-width:96vw;overflow-x:auto;', hud);
    bar.id = 'friendBar';
    FRIENDS.forEach(function (f) {
      var b = el('button', 'border:3px solid #fff;width:62px;height:62px;min-width:62px;border-radius:50%;font-size:30px;background:linear-gradient(#fff,#ffe8f4);box-shadow:0 3px 0 #e58cc4;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;', bar, f.id === 'seahorse' ? '' : f.emoji);
      b.title = f.name;
      b.dataset.fid = f.id;
      if (f.id === 'seahorse') b.innerHTML = seahorseIconSvg();
      b.addEventListener('click', function (e) { e.stopPropagation(); seekFriend(f.id); });
    });
    var greetBox = el('div', 'position:absolute;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:10px;pointer-events:auto;z-index:26;', hud);
    greetBox.id = 'greetBox';
    var milestone = el('div', 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;pointer-events:none;z-index:28;background:rgba(255,200,230,.28);', hud);
    milestone.id = 'milestone';
    var stickers = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;background:linear-gradient(#b9f0ff,#ffd0ea 70%,#ffb0d8);z-index:35;padding:calc(12px + env(safe-area-inset-top)) 12px 12px;pointer-events:auto;', root);
    stickers.id = 'stickerUI';
    UI.mute = mute; UI.countHud = pearlsHud; UI.friendBar = bar; UI.greetBox = greetBox;
    UI.title = title; UI.dress = dress; UI.hud = hud; UI.milestone = milestone; UI.stickers = stickers; UI.bookB = bookB;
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
    var p = save.pearls.length, L = Object.keys(save.letters).length;
    UI.countHud.innerHTML = '<span>🩷 ' + p + '/10</span><span>🔤 ' + L + '/26</span><span>⭐ ' + starScore() + '</span>';
    if (UI.friendBar) {
      // visitor button
      var visBtn = UI.friendBar.querySelector('[data-fid="guest"]');
      if (visitor && !visBtn) {
        visBtn = el('button', 'border:3px solid #fff;width:62px;height:62px;min-width:62px;border-radius:50%;font-size:30px;background:linear-gradient(#fff,#ffe8f4);box-shadow:0 3px 0 #e58cc4;cursor:pointer;line-height:1;', UI.friendBar, visitor.emoji || '⭐');
        visBtn.dataset.fid = 'guest';
        visBtn.title = visitor.name || 'Friend';
        visBtn.addEventListener('click', function (e) { e.stopPropagation(); seekFriend('guest'); });
      }
      Array.prototype.forEach.call(UI.friendBar.querySelectorAll('button'), function (b) {
        var n = npcs.filter(function (x) { return x.id === b.dataset.fid; })[0];
        b.style.outline = (n && n.following) ? '4px solid #ffe08a' : (n && n.visited) ? '3px solid #ff7ab6' : 'none';
        b.style.opacity = '1';
      });
    }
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
    [['clam0', '🦪'], ['clam1', '🦪'], ['clam2', '🦪'], ['chest', '📦'], ['grotto', '🕳️'], ['carnival', '🎡'], ['current', '🌈'], ['boing', '🫧'], ['school', '🐟'], ['tramp', '🌸']].forEach(function (d) {
      tile(d[1], !!save.discoveries[d[0]]);
    });
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L) { tile(L, !!save.letters[L]); });
    for (var n = 1; n <= 10; n++) tile('🩷', save.pearls.indexOf(n) >= 0);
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
        var lock = el('div', 'position:absolute;inset:auto 4px 4px auto;font-size:18px;background:rgba(255,255,255,.9);border-radius:12px;padding:0 6px;color:#c2185b;', b, '⭐' + need);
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
    UI.hud.style.display = m === 'play' ? 'block' : 'none';
    if (UI.stickers && m !== 'play') UI.stickers.style.display = 'none';
    if (m === 'dress') { renderDress(); if (AUD) AUD.setMood('title'); }
    if (m === 'play') { hideGreet(); updateHud(); if (AUD) AUD.setMood('play'); }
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
    }
    player.tx = player.x; player.ty = player.y;
  }
  var saidTitle = false;
  var dressFrom = 'title';
  function openDress() {
    SND.unlock();
    if (AUD) AUD.unlock();
    dressFrom = mode === 'play' ? 'play' : 'title';
    setMode('dress');
    if (AUD) AUD.dress();
  }
  function closeDress() {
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
    if (mode !== 'play') return;
    if (e.target && e.target.closest && e.target.closest('#ui button, #greetBox, #friendBar, #playUI button, #stickerUI, #milestone')) return;
    var pt = e.touches ? e.touches[0] : e;
    var w = canvasToWorld(pt.clientX, pt.clientY);
    if (tryPopBubbles(w.x, w.y)) { e.preventDefault(); return; }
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
    if (!pointer.down || mode !== 'play') return;
    var pt = e.touches ? e.touches[0] : e;
    var w = canvasToWorld(pt.clientX, pt.clientY);
    pointer.x = w.x; pointer.y = w.y;
    player.tx = w.x; player.ty = w.y;
    e.preventDefault();
  }
  function onUp() { pointer.down = false; }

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
    if (mode === 'play' || mode === 'title') {
      if (mode === 'title') {
        // lazy swim in front of the shell castle
        if (!player._titleSet) {
          player.x = 1040; player.y = 700; player._titleSet = true;
          camX = player.x - viewW / 2; camY = player.y - viewH / 2 + 40;
        }
        player.tx = 1040 + Math.sin(time * 0.22) * 140;
        player.ty = 700 + Math.cos(time * 0.18) * 50;
      }
      stepPlayer(dt);
      stepNpcs(dt);
      stepTricks(dt);
      stepSpark(dt);
      stepToys(dt);
      if (mode === 'play') {
        stepActivity(dt);
        collectNear();
      }
      stepParticles(dt);
      stepTrail(dt);
    }
    // draw
    CX.clearRect(0, 0, viewW, viewH);
    CX.save();
    CX.translate(-camX, -camY);
    drawWorld(CX);
    drawTrail(CX);
    drawLostShell(CX);
    drawPartyBubbles(CX);
    // npcs then player (player on top)
    var list = npcs.filter(function (n) { return inView(n.x, n.y, 120); });
    list.sort(function (a, b) { return a.y - b.y; });
    var drawnP = false;
    for (var i = 0; i < list.length; i++) {
      if (!drawnP && player.y < list[i].y) { drawMermaid(CX, playerObj()); drawnP = true; }
      npcDraw(list[i]);
      if (list[i].waveUntil > time && mode === 'play') drawBubbleOver(list[i]);
    }
    if (!drawnP) drawMermaid(CX, playerObj());
    drawParticles(CX);
    drawForegroundKelp(CX);
    CX.restore();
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
    get visitor() { return visitor; }
  };

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
