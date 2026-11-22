/* Zoe's Mermaid Lagoon — original soft WebAudio music + gentle SFX.
   No sound on ordinary swimming. Pops are quiet and throttled. */
(function (W) {
  'use strict';
  function LagoonAudio(S) {
    var self = this;
    this.S = S;
    this._on = false;
    this._nodes = [];
    this._tunes = [];
    this._mood = 'title';
    this._speakUntil = 0;
    this._lastPop = 0;
    this._timer = 0;
    this._bar = 0;
    this._bgmBuf = {};
    this._bgmSrc = null;
    this._bgmGain = null;
    this._bgmName = null;
    this._procOn = false;
    this._introBuf = null;
    this._introSrc = null;
    this._introDone = false;
  }
  LagoonAudio.prototype._ctx = function () { return this.S.ctx(); };
  LagoonAudio.prototype._out = function () { return this.S.out(); };
  LagoonAudio.prototype._live = function () {
    var c = this._ctx();
    return c && c.state === 'running' && !this.S.muted && !this.S.paused;
  };
  LagoonAudio.prototype.unlock = function () { this.S.unlock(); this.start(); };

  LagoonAudio.prototype.start = function () {
    if (this._on) return;
    var c = this._ctx(), o = this._out();
    if (!c || !o) return;
    this.S.unlock();
    this._on = true;
    // master music bus (ducks under voice)
    this._bus = c.createGain();
    this._bus.gain.value = 0.0;
    this._bus.connect(o);
    this._padG = c.createGain(); this._padG.gain.value = 0.045; this._padG.connect(this._bus);
    this._arpG = c.createGain(); this._arpG.gain.value = 0.055; this._arpG.connect(this._bus);
    this._twkG = c.createGain(); this._twkG.gain.value = 0.03; this._twkG.connect(this._bus);
    // fade in
    this._bus.gain.setTargetAtTime(1, c.currentTime, 1.2);
    this._bgmGain = c.createGain();
    this._bgmGain.gain.value = 0.42;
    this._bgmGain.connect(this._bus);
    this._loadBgm();
    this._applyMoodMusic();
    var self = this;
    this._timer = setInterval(function () { self._tickDuck(); }, 120);
  };

  LagoonAudio.prototype._tickDuck = function () {
    if (!this._bus) return;
    var c = this._ctx(); if (!c) return;
    var duck = (performance.now() < this._speakUntil) ? 0.28 : 1;
    this._bus.gain.setTargetAtTime(duck, c.currentTime, 0.18);
  };

  LagoonAudio.prototype.speaking = function (sec) {
    this._speakUntil = performance.now() + (sec || 1.4) * 1000;
  };

  LagoonAudio.prototype.setMood = function (m) {
    var next = m || 'play';
    if (next !== 'title' && !this._introDone) this.skipIntro();
    this._mood = next;
    if (this._on) this._applyMoodMusic();
  };

  LagoonAudio.prototype.skipIntro = function () {
    this._introDone = true;
    this._stopIntro(true);
  };

  LagoonAudio.prototype._stopIntro = function (fade) {
    var src = this._introSrc;
    this._introSrc = null;
    if (!src) return;
    try {
      var c = this._ctx();
      if (fade && c && src._g) {
        var tm = c.currentTime;
        src._g.gain.cancelScheduledValues(tm);
        src._g.gain.setValueAtTime(src._g.gain.value, tm);
        src._g.gain.linearRampToValueAtTime(0.0001, tm + 0.35);
        try { src.stop(tm + 0.4); } catch (e) {}
      } else {
        try { src.stop(); } catch (e) {}
      }
    } catch (e) {}
  };

  LagoonAudio.prototype._startIntro = function () {
    if (this._introDone || this._introSrc || !this._on) return;
    var buf = this._introBuf || this._bgmBuf.intro;
    if (!buf) return;
    var c = this._ctx();
    if (!c || !this._bgmGain) return;
    this._stopProc();
    this._stopBgmSrc(true);
    var g = c.createGain();
    g.gain.value = 0.0001;
    g.gain.linearRampToValueAtTime(0.85, c.currentTime + 0.12);
    g.connect(this._bgmGain);
    var src = c.createBufferSource();
    src.buffer = buf;
    src.connect(g);
    src._g = g;
    var self = this;
    src.onended = function () {
      if (self._introSrc !== src) return;
      self._introSrc = null;
      self._introDone = true;
      if (self._on) self._applyMoodMusic();
    };
    try { src.start(); } catch (e) { this._introDone = true; return; }
    this._introSrc = src;
  };

  LagoonAudio.prototype._trackFor = function (mood) {
    if (mood === 'trip') return 'trip';
    if (mood === 'palace' || mood === 'dance') return 'palace';
    return 'lagoon';
  };

  LagoonAudio.prototype._loadBgm = function () {
    var self = this;
    var c = this._ctx();
    if (!c) return;
    var files = { lagoon: 'clips/bg_lagoon.mp3', palace: 'clips/bg_palace.mp3', trip: 'clips/bg_trip.mp3', intro: 'clips/intro.mp3' };
    Object.keys(files).forEach(function (name) {
      if (self._bgmBuf[name] || self._bgmBuf[name + '_load']) return;
      self._bgmBuf[name + '_load'] = 1;
      fetch(files[name]).then(function (r) { return r.ok ? r.arrayBuffer() : Promise.reject(new Error('bgm ' + name)); })
        .then(function (ab) { return c.decodeAudioData(ab.slice(0)); })
        .then(function (buf) {
          self._bgmBuf[name] = buf;
          if (name === 'intro') self._introBuf = buf;
          if (self._trackFor(self._mood) === name || (name === 'intro' && self._mood === 'title' && !self._introDone)) self._applyMoodMusic();
        })
        .catch(function () { self._bgmBuf[name + '_fail'] = 1; });
    });
  };

  LagoonAudio.prototype._stopBgmSrc = function (fade) {
    var src = this._bgmSrc, c = this._ctx();
    var g = src && src._g;
    this._bgmSrc = null;
    this._bgmName = null;
    if (!src) return;
    try {
      if (fade && g && c) {
        var now = c.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.45);
        src.stop(now + 0.5);
      } else {
        src.stop();
      }
    } catch (e) {}
  };

  LagoonAudio.prototype._stopProc = function () {
    this._procOn = false;
    if (this._schedTO) { clearTimeout(this._schedTO); this._schedTO = 0; }
    this._tunes.forEach(function (n) { try { n.stop(); } catch (e) {} });
    this._tunes = [];
  };

  LagoonAudio.prototype._applyMoodMusic = function () {
    if (!this._on) return;
    if (this._mood === 'title' && !this._introDone) {
      this._startIntro();
      return;
    }
    if (this._introSrc) this._stopIntro(true);
    var name = this._trackFor(this._mood);
    var buf = this._bgmBuf[name];
    if (buf) {
      if (this._bgmName === name && this._bgmSrc) return;
      this._stopProc();
      this._stopBgmSrc(true);
      var c = this._ctx();
      if (!c || !this._bgmGain) return;
      var g = c.createGain();
      g.gain.value = 0.0001;
      g.gain.linearRampToValueAtTime(0.42, c.currentTime + 0.7);
      g.connect(this._bgmGain);
      var src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(g);
      src._g = g;
      try { src.start(); } catch (e) { return; }
      this._bgmSrc = src;
      this._bgmName = name;
      return;
    }
    this._stopBgmSrc(true);
    this._stopProc();
    // Recorded loops only. Do not fall back to the old WebAudio synth.
  };

  LagoonAudio.prototype.stop = function () {
    this._on = false;
    if (this._timer) clearInterval(this._timer);
    this._stopProc();
    this._stopBgmSrc(false);
  };

  // C major-ish pastel: C E G, F A C, Am C E, G B D — slow
  var CHORDS = [
    [261.63, 329.63, 392.00],
    [349.23, 440.00, 523.25],
    [220.00, 261.63, 329.63],
    [196.00, 246.94, 293.66]
  ];
  var ARP = [
    523.25, 659.25, 783.99, 659.25, 523.25, 392.00, 523.25, 659.25,
    698.46, 880.00, 1046.5, 880.00, 698.46, 523.25, 698.46, 880.00,
    440.00, 523.25, 659.25, 523.25, 440.00, 329.63, 440.00, 523.25,
    392.00, 493.88, 587.33, 493.88, 392.00, 293.66, 392.00, 493.88
  ];

  LagoonAudio.prototype._osc = function (type, freq, dest, t0, dur, a, peak, r) {
    var c = this._ctx(); if (!c || !this._live()) return;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest);
    o.start(t0); o.stop(t0 + dur + 0.05);
    this._tunes.push(o);
    return o;
  };

  LagoonAudio.prototype._schedule = function () { return; /* synth disabled */
    if (!this._on || !this._procOn) return;
    var c = this._ctx(); if (!c) { var self = this; setTimeout(function () { self._schedule(); }, 400); return; }
    var t0 = Math.max(c.currentTime + 0.05, this._bar);
    var beat = (this._mood === 'dance') ? 0.42 : 0.62;
    var chord = CHORDS[Math.floor((t0 * 0.2) % CHORDS.length)];
    // soft pad (slightly detuned sines)
    for (var i = 0; i < chord.length; i++) {
      this._osc('sine', chord[i], this._padG, t0, beat * 8, 0.8, 0.22, 1.6);
      this._osc('sine', chord[i] * 1.003, this._padG, t0, beat * 8, 0.8, 0.12, 1.6);
    }
    // harp-like arpeggio, every other note skipped when quiet
    var step = (this._mood === 'title') ? 2 : 1;
    for (var k = 0; k < 8; k += step) {
      var f = ARP[(Math.floor(t0 * 2) + k) % ARP.length];
      var tt = t0 + k * beat;
      this._osc('triangle', f, this._arpG, tt, 0.9, 0.02, 0.18, 0.7);
      this._osc('sine', f * 2, this._twkG, tt + 0.02, 0.5, 0.01, 0.07, 0.4);
    }
    // occasional high twinkle
    if (Math.random() < 0.45) {
      var tw = t0 + beat * (2 + Math.random() * 5);
      this._osc('sine', 1318.5, this._twkG, tw, 0.7, 0.01, 0.1, 0.5);
      this._osc('sine', 1568.0, this._twkG, tw + 0.12, 0.55, 0.01, 0.07, 0.4);
    }
    this._bar = t0 + beat * 8;
    var self = this;
    var wait = Math.max(200, (this._bar - c.currentTime) * 1000 - 250);
    this._schedTO = setTimeout(function () { self._schedule(); }, wait);
  };

  LagoonAudio.prototype._tone = function (freq, dur, opts) {
    opts = opts || {};
    if (!this._live()) return;
    var c = this._ctx(), o = this._out(); if (!c || !o) return;
    var peak = opts.vol == null ? 0.12 : opts.vol;
    this.S.tone(freq, dur, { type: opts.type || 'sine', vol: peak, to: opts.to || freq });
  };

  LagoonAudio.prototype.chime = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    var notes = [523.25, 659.25, 783.99];
    for (var i = 0; i < notes.length; i++) {
      this._osc('sine', notes[i], dest, t + i * 0.1, 0.7, 0.01, 0.11, 0.5);
    }
  };
  LagoonAudio.prototype.heart = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    this._osc('sine', 880, dest, t, 0.45, 0.01, 0.1, 0.35);
    this._osc('sine', 1320, dest, t + 0.08, 0.4, 0.01, 0.07, 0.3);
  };
  LagoonAudio.prototype.pearl = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    this._osc('triangle', 698.46, dest, t, 0.5, 0.01, 0.1, 0.4);
    this._osc('sine', 1046.5, dest, t + 0.1, 0.55, 0.01, 0.08, 0.4);
  };
  LagoonAudio.prototype.letter = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    this._osc('sine', 587.33, dest, t, 0.4, 0.01, 0.09, 0.35);
    this._osc('sine', 783.99, dest, t + 0.09, 0.45, 0.01, 0.08, 0.35);
  };
  LagoonAudio.prototype.dress = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    this._osc('triangle', 784, dest, t, 0.28, 0.005, 0.08, 0.22);
  };
  LagoonAudio.prototype.hug = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    this._osc('sine', 392, dest, t, 0.8, 0.02, 0.1, 0.6);
    this._osc('sine', 494, dest, t + 0.05, 0.8, 0.02, 0.08, 0.6);
    this._osc('sine', 587, dest, t + 0.12, 0.7, 0.02, 0.07, 0.5);
  };
  LagoonAudio.prototype.yay = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(), t = c.currentTime;
    [523, 659, 784, 1047].forEach(function (f, i) {
      this._osc('sine', f, dest, t + i * 0.08, 0.45, 0.01, 0.09, 0.35);
    }, this);
  };
  LagoonAudio.prototype.boing = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(); if (!c || !dest) return;
    var t = c.currentTime;
    this._osc('sine', 220, dest, t, 0.28, 0.01, 0.08, 0.22);
    this._osc('sine', 330, dest, t + 0.05, 0.22, 0.01, 0.06, 0.18);
  };
  LagoonAudio.prototype.whoosh = function () {
    if (!this._live()) return;
    var c = this._ctx(), dest = this._out(); if (!c || !dest) return;
    var t = c.currentTime;
    this._osc('sine', 392, dest, t, 0.4, 0.02, 0.05, 0.3);
    this._osc('sine', 523, dest, t + 0.08, 0.35, 0.02, 0.04, 0.28);
  };
  LagoonAudio.prototype.pop = function () {
    if (!this._live()) return;
    var now = performance.now();
    if (now - this._lastPop < 140) return;
    this._lastPop = now;
    var c = this._ctx(), dest = this._out(); if (!c || !dest) return;
    var t = c.currentTime;
    try {
      var b = c.createBuffer(1, Math.floor(c.sampleRate * 0.08), c.sampleRate);
      var d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      var src = c.createBufferSource(); src.buffer = b;
      var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.8;
      var g = c.createGain(); g.gain.value = 0.07;
      src.connect(f); f.connect(g); g.connect(dest);
      src.start(t); src.stop(t + 0.08);
    } catch (e) {}
  };

  W.LagoonAudio = LagoonAudio;
})(window);
