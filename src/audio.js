/*KFX-BEGIN*/
/* kfx.js v1 - recorded sound effects for the Wilson kids' games.
   One AAC sprite (audio/fx/fx.m4a + fx.json) of CC0 recordings (Kenney, OpenGameArt, Freesound CC0; see CREDITS-AUDIO.md).
   KFX.init({ctx:()=>AudioContext, out:()=>node, base:'audio/fx/', v:'ver', muted:()=>bool, duck:(depth,ms)=>{}})
   KFX.play('coin',{vol,rate})   KFX.bind(SFX,{gameName:'bankName'|['bankName',{opts}]|fn(args)->spec},{ok:fn})
   Keeps polyphony low (global + per-sound caps), gaps repeated triggers, varies pitch a little and never repeats the same take twice. */
(function(W){'use strict';
var K=W.KFX={stats:{play:0,drop:0,steal:0,decoded:0,err:0},ready:false};
var cfg={max:6},C=null,bus=null,ab=null,buf=null,idx=null,idxP=null,fetching=false,decoding=false,live=[],tlast={},lastI={},unlockedOnce=false;
var TONAL={chime:1,bell:1,star:1,correct:1,sparkle:1,magic:1,gem:1,coin:1,coins:1,pickup:1,power:1,shield:1,drip:1};
var JING={win:1,fanfare:1,levelup:1,sting:1,sad:1,fail:1,cheer:1,wow:1,airhorn:1,boom:1,roar:1,firework:1,rumble:1,stomp:1};
function prof(n){
  if(JING[n])return{gap:350,conc:1,jit:n==='boom'||n==='roar'||n==='stomp'?0.04:0,duck:n==='boom'||n==='stomp'||n==='rumble'?0.55:0.45,pri:3};
  if(TONAL[n])return{gap:70,conc:n==='coin'?3:2,jit:0.025,pri:2};
  if(n==='click'||n==='tap'||n==='tick'||n==='back'||n==='toggle'||n==='swipe'||n==='pop'||n==='squeak'||n==='pat'||n==='rustle')return{gap:55,conc:2,jit:0.06,pri:1};
  return{gap:80,conc:2,jit:0.05,pri:2};
}
function getC(){var c=null;try{c=cfg.ctx&&cfg.ctx()}catch(e){}if(c!==C){C=c;bus=null}return C}
function mkBus(){
  if(bus||!C)return bus;
  try{
    bus=C.createGain();bus.gain.value=cfg.gain==null?0.9:cfg.gain;
    var comp=C.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=8;comp.ratio.value=6;comp.attack.value=0.003;comp.release.value=0.14;
    bus.connect(comp);var o=typeof cfg.out==='function'?cfg.out():cfg.out;comp.connect(o||C.destination);
  }catch(e){bus=null}
  return bus;
}
function fetchSprite(){
  if(fetching||!cfg.base)return;fetching=true;var q=cfg.v?('?v='+cfg.v):'';
  try{
    fetch(cfg.base+'fx.json'+q).then(function(r){return r.json()}).then(function(j){idx=j}).catch(function(){K.stats.err++});
    fetch(cfg.base+'fx.m4a'+q).then(function(r){return r.arrayBuffer()}).then(function(a){ab=a;K.warm()}).catch(function(){K.stats.err++});
  }catch(e){K.stats.err++}
}
K.warm=function(){
  getC();if(!C||buf||decoding||!ab)return;decoding=true;
  var done=function(b){decoding=false;if(b){buf=b;K.ready=true;K.stats.decoded=1}else K.stats.err++};
  try{var p=C.decodeAudioData(ab.slice(0),done,function(){done(null)});if(p&&p.catch)p.catch(function(){})}catch(e){decoding=false}
};
K.init=function(o){
  for(var k in o)cfg[k]=o[k];
  fetchSprite();
  if(!unlockedOnce){unlockedOnce=true;
    ['pointerdown','touchend','click','keydown'].forEach(function(ev){W.addEventListener(ev,K.kick,{capture:true,passive:true})});
    document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(K.kick,60)});
    W.addEventListener('pageshow',function(){setTimeout(K.kick,60)});
  }
};
/* gesture/visibility: make sure the context is running and the sprite is decoded (iOS needs resume() inside a tap) */
K.kick=function(){getC();if(!C)return;try{if(C.state!=='running'&&!document.hidden){var p=C.resume();p&&p.catch&&p.catch(function(){})}}catch(e){}K.warm()};
function pick(n,len){
  if(len<2)return 0;var i,t=0;do{i=(Math.random()*len)|0}while(i===lastI[n]&&++t<6);lastI[n]=i;return i}
K.play=function(name,o){
  o=o||{};getC();
  if(!C||C.state!=='running'||document.hidden)return false;
  if(cfg.muted&&cfg.muted())return false;
  if(!buf||!idx){K.warm();return false}
  var v=idx[name];if(!v||!v.length){K.stats.miss=(K.stats.miss||0)+1;return false}
  mkBus();if(!bus)return false;
  var P=prof(name),t=C.currentTime;
  if(t-(tlast[name]||-9)<P.gap/1000){K.stats.drop++;return false}
  live=live.filter(function(x){return x.end>t});
  var same=live.filter(function(x){return x.name===name});
  if(same.length>=P.conc)steal(same[0],t);
  if(live.length>=(cfg.max||6)){var lo=live[0];for(var i=1;i<live.length;i++)if(live[i].pri<lo.pri||(live[i].pri===lo.pri&&live[i].t0<lo.t0))lo=live[i];
    if(lo.pri>P.pri){K.stats.drop++;return false}steal(lo,t)}
  var seg=v[pick(name,v.length)],rate=(o.rate||1)*(1+(Math.random()*2-1)*(o.jit==null?P.jit:o.jit));
  var s=C.createBufferSource(),g=C.createGain();s.buffer=buf;s.playbackRate.value=rate;
  g.gain.value=(o.vol==null?1:o.vol);s.connect(g);g.connect(bus);
  try{s.start(t,seg[0],seg[1])}catch(e){return false}
  var rec={name:name,s:s,g:g,t0:t,end:t+seg[1]/rate+0.03,pri:P.pri};live.push(rec);
  s.onended=function(){try{g.disconnect()}catch(e){}};
  tlast[name]=t;K.stats.play++;
  if(P.duck&&cfg.duck&&!o.noduck){try{cfg.duck(P.duck,seg[1]/rate*1000)}catch(e){}}
  return true;
};
function steal(x,t){try{x.g.gain.cancelScheduledValues(t);x.g.gain.setTargetAtTime(0,t,0.008);x.s.stop(t+0.05)}catch(e){}x.end=t;K.stats.steal++}
/* bind(SFX, MAP, {ok}) - replace the game's synth effects with recordings; unmapped names keep their old behavior */
K.bind=function(SFX,MAP,opt){
  opt=opt||{};var bound=[];
  Object.keys(MAP).forEach(function(k){
    if(!(k in SFX))return;var m=MAP[k];
    SFX[k]=function(){
      try{
        if(opt.ok&&!opt.ok())return;
        var spec=typeof m==='function'?m.apply(null,arguments):m;if(!spec)return;
        if(typeof spec==='string')K.play(spec);
        else if(spec instanceof Array)K.play(spec[0],spec[1]);
        else if(spec.n)K.play(spec.n,spec);
      }catch(e){}
    };bound.push(k);
  });
  K.bound=(K.bound||[]).concat(bound);return bound;
};
})(window);

/*KFX-END*/
/* Zoe's Mermaid Lagoon — original soft WebAudio music + gentle SFX.
   No sound on ordinary swimming. Pops are quiet and throttled. */
(function (W) {
  'use strict';
  function LagoonAudio(S) {
    var self = this;
    this.S = S;
    try { KFX.init({ ctx: function () { return S.ctx(); }, out: function () { return S.out(); }, muted: function () { return S.muted || S.paused; }, base: 'audio/fx/', v: '20261128audio', gain: 1.0, duck: function (d, ms) { self._sduck = { d: d, until: performance.now() + ms }; } });
      KFX.bind(this, {chime:'chime',heart:['chime',{rate:1.335,jit:0}],pearl:'bell',letter:['chime',{rate:.89,jit:0}],dress:'sparkle',hug:['magic',{vol:.9}],yay:'levelup',boing:'boing',whoosh:['whoosh',{vol:.8}],pop:['pop',{vol:.8}]}, { ok: function () { return self._live(); } }); } catch (e) {}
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
    this._bgmGain.gain.value = 0.5;
    this._bgmGain.connect(this._bus);
    this._loadBgm();
    this._applyMoodMusic();
    var self = this;
    this._timer = setInterval(function () { self._tickDuck(); }, 120);
  };

  LagoonAudio.prototype._tickDuck = function () {
    if (!this._bus) return;
    var c = this._ctx(); if (!c) return;
    var nw = performance.now(), duck = (nw < this._speakUntil) ? 0.28 : ((this._sduck && nw < this._sduck.until) ? this._sduck.d : 1);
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
