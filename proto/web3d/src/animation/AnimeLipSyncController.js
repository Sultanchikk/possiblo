// src/animation/AnimeLipSyncController.js: 2D anime lip-sync from the voice loudness (SYNC.rms), four mouth states, on twos.
// Plain includable JS (no imports). Include after the SYNC data and src/audio/AudioSyncDirector.js.
//
//   const KL = new AnimeLipSyncController(SYNC_TARTARUS_C01, 'kirito', { director: AS, emotion: t => 'shout' | null });
//   K_LIPS = KL.engineMouth();                 // core/engine.js faces (Kirito): t => mouth name or null
//   ch.lips = KL.lipsTrack();                  // scenes/lib/cast.js and lib/Kirito.js cast: [{t0, fps, mouth: [...]}] with LIP names
//   KL.stateAt(t)                              // 'CLOSED' | 'HALF_OPEN' | 'OPEN_WIDE' | 'EMOTION_ALT'
//   KL.paramsAt(t)                             // characters/protagonist417.js face417: { mouth, mw, mh } overrides, or null
//
// Rules (user prompt 2026-12-16):
//  - CLOSED below the low threshold, HALF_OPEN in the middle, OPEN_WIDE on loud frames; EMOTION_ALT replaces OPEN_WIDE on the stressed
//    word of a line (director.acting accent) or while opt.emotion(t) names an emotion (shout, joy, anger, pain, fear).
//  - Holds of 2-3 frames ("on twos"): a state, once shown, stays at least 2 frames; changes land on the cadence, except the first
//    open frame of a word after a closed mouth, which snaps at once so the attack is never late.
//  - Gaps between words longer than 120 ms snap to CLOSED (no mouth hanging open between words).
//  - Seekable: the whole chunk is precomputed once; stateAt(t) only reads the table.
const LIP_STATES = ['CLOSED', 'HALF_OPEN', 'OPEN_WIDE', 'EMOTION_ALT'];
const LIP_ENGINE = { CLOSED: 'line', HALF_OPEN: 'half', OPEN_WIDE: 'wide', alt: { shout: 'teeth', anger: 'zigzag', joy: 'grin', pain: 'ouch', fear: 'o', default: 'teeth' } };
const LIP_417 = { CLOSED: { mouth: 'line', mw: 0.026 }, HALF_OPEN: { mouth: 'o', mw: 0.016, mh: 0.007 }, OPEN_WIDE: { mouth: 'o', mw: 0.019, mh: 0.019 },
  alt: { default: { mouth: 'o', mw: 0.03, mh: 0.021 }, fear: { mouth: 'o', mw: 0.012, mh: 0.026 } } };

class AnimeLipSyncController {
  constructor(sync, who, opt = {}) {
    this.S = sync; this.who = who; this.fps = sync.fps || 30;
    this.o = Object.assign({ low: 0.30, high: 0.62, gap: 0.12, minHold: 2, maxHold: 3, pad: 0.03, director: null, emotion: null, map: LIP_ENGINE }, opt);
    this.words = sync.words.filter(w => w.speaker === who);
    this.frames = this._build();
  }
  _build() {
    const fps = this.fps, n = Math.ceil(this.S.duration * fps) + 1, rms = this.S.rms[this.who] || [], o = this.o;
    // 1. talk mask: frames inside a word (padded), bridging gaps between words shorter than 120 ms
    const talk = new Uint8Array(n);
    for (let i = 0; i < this.words.length; i++) {
      const w = this.words[i], nx = this.words[i + 1];
      const end = nx && nx.start - w.end <= o.gap ? nx.start : w.end;
      for (let f = Math.floor((w.start - o.pad) * fps); f < Math.ceil((end + o.pad) * fps); f++) if (f >= 0 && f < n) talk[f] = 1;
    }
    // 2. raw state per frame from the loudness
    const raw = new Array(n);
    for (let f = 0; f < n; f++) {
      if (!talk[f]) { raw[f] = 'CLOSED'; continue; }
      const v = (rms[f] || 0) / 99;
      let s = v < o.low ? 'CLOSED' : v < o.high ? 'HALF_OPEN' : 'OPEN_WIDE';
      if (s === 'OPEN_WIDE' && this._alt(f / fps)) s = 'EMOTION_ALT';
      raw[f] = s;
    }
    // 3. holds on twos: keep each shown state >= minHold frames; a held state re-reads the raw track after maxHold
    const out = new Array(n); let cur = 'CLOSED', held = 99;
    for (let f = 0; f < n; f++) {
      const want = raw[f];
      const attack = cur === 'CLOSED' && want !== 'CLOSED' && talk[f] && (f === 0 || !talk[f - 1] || held >= 1);
      if (want !== cur && (held >= o.minHold || attack)) { cur = want; held = 0; }
      else if (want === cur && held >= o.maxHold && talk[f]) held = 0; // re-start the hold count (a long vowel stays open)
      out[f] = cur; held++;
    }
    return out;
  }
  _alt(t) {
    if (this.o.emotion && this.o.emotion(t)) return true;
    const d = this.o.director; if (!d) return false;
    const a = d.acting(this.who, t); return a.accent > 0.5;
  }
  stateAt(t) { const f = Math.floor(t * this.fps + 1e-6); return this.frames[f] || 'CLOSED'; }
  talking(t) { const f = Math.floor(t * this.fps + 1e-6); for (let k = f - 1; k <= f + 1; k++) if (this.frames[k] && this.frames[k] !== 'CLOSED') return true; return false; }
  _emo(t) { return (this.o.emotion && this.o.emotion(t)) || 'default'; }
  // mouth name for core/engine.js faces; null while not speaking, so the face's own emotion mouth shows
  engineMouth(map = this.o.map) {
    return t => { if (!this._inLine(t)) return null; const s = this.stateAt(t); if (s === 'EMOTION_ALT') { const e = this._emo(t); return map.alt[e] || map.alt.default; } return map[s]; };
  }
  paramsAt(t, map = LIP_417) {
    if (!this._inLine(t)) return null; const s = this.stateAt(t);
    if (s === 'EMOTION_ALT') { const e = this._emo(t); return map.alt[e] || map.alt.default; } return map[s];
  }
  _inLine(t) { for (const w of this.words) if (t >= w.start - 0.25 && t < w.end + 0.15) return true; return false; }
  // a ch.lips track for the cast faces (LIP names: mm/eh/ah/o); one segment per sentence of this speaker
  lipsTrack() {
    const name = { CLOSED: 'mm', HALF_OPEN: 'eh', OPEN_WIDE: 'ah', EMOTION_ALT: 'o' }, out = [];
    for (const s of this.S.sentences) if (s.speaker === this.who) {
      const f0 = Math.floor(s.start * this.fps), f1 = Math.ceil(s.end * this.fps);
      out.push({ t0: f0 / this.fps, fps: this.fps, mouth: this.frames.slice(f0, f1).map(x => name[x]) });
    }
    return out;
  }
  // QA numbers: shortest hold while talking, longest open run, frames open in gaps > 120 ms
  stats() {
    const F = this.frames; let minHold = 99, run = 0, open = 0, inGap = 0;
    for (let f = 1; f <= F.length; f++) {
      run++;
      if (F[f] !== F[f - 1]) { if (F[f - 1] !== 'CLOSED' && f < F.length) minHold = Math.min(minHold, run); run = 0; }
      if (F[f - 1] !== 'CLOSED') open++;
    }
    for (let i = 0; i + 1 < this.words.length; i++) {
      const a = this.words[i].end + this.o.pad + 1 / this.fps, b = this.words[i + 1].start - this.o.pad - 1 / this.fps;
      if (b - a > this.o.gap) for (let f = Math.ceil(a * this.fps); f < Math.floor(b * this.fps); f++) if (F[f] !== 'CLOSED') inGap++;
    }
    const count = {}; for (const s of F) count[s] = (count[s] || 0) + 1;
    return { minHold, openFrames: open, openInGaps: inGap, count };
  }
}
if (typeof module !== 'undefined') module.exports = { AnimeLipSyncController, LIP_ENGINE, LIP_417 };
