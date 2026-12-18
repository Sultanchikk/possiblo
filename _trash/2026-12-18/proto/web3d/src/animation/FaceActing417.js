// src/animation/FaceActing417.js: live faces for 417-style characters, driven by the shot table and the voice.
// Plain includable JS. Include after the SYNC data, src/audio/AudioSyncDirector.js, src/animation/AnimeLipSyncController.js
// and characters/protagonist417.js (kiritoLooks417, face417).
//
//   const KF = new FaceActing417(SYNC_TARTARUS_C01, 'kirito', { director: AS });
//   const KL = new AnimeLipSyncController(SYNC_TARTARUS_C01, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) });
//   KF.o.lips = KL;
//   face417(mesh, KF.sample(t));            // { state, open, brow, look, mouth }
//   KF.at(t, 'rage, frown, zigzag', 0.3)    // optional extra keys inside a shot: [{ t, face }] via opt.keys or this.add(t, face)
//
// Plan (docs/MODULE_RULES.md):
//  a) face string 'eyes, brows, mouth' (shot table) -> a kiritoLooks417 preset + numeric overrides; between two expressions:
//     1 frame of anticipation (brows push 25 % the opposite way, lids squeeze), then ease-out with spring overshoot
//     x(u) = 1 - e^(-6u)(cos 9u + 0.66 sin 9u) over 8 frames, sampled on twos (stepped), mouth shape swaps on the 2nd frame.
//  b) only face417 parameters change: lid, lt, er, brow[0..2], mw, mh, mc, ma, mouth (via anim.look / anim.mouth), anim.open, anim.brow.
//  c) faces have no feet or bones: no sliding risk; pure function of t (seekable, render_par safe); never linear,
//     and a held face keeps living (blinks from director.idleAt, brow lift before lines, accent squash on the stressed word).
const FACE417_NUM = ['lid', 'lt', 'er', 'mw', 'mh', 'mc', 'ma'];
const FACE417_SMILE = { mouth: 'curve', mw: 0.03, mc: 0.016 };

class FaceActing417 {
  constructor(sync, who, opt = {}) {
    this.S = sync; this.who = who; this.fps = sync.fps || 30;
    this.o = Object.assign({ director: null, lips: null, keys: [], blend: 8, seed: who.length }, opt);
    this.keys = [];
    for (const sh of sync.shots) { const c = (sh.cast || []).find(m => m.who === who); if (c) this.keys.push({ t: sh.t0, face: c.face }); }
    for (const k of this.o.keys) this.keys.push(k);
    this.keys.sort((a, b) => a.t - b.t);
    if (!this.keys.length || this.keys[0].t > 0) this.keys.unshift({ t: 0, face: 'normal, level, dash' });
    // a key at a cut snaps (no blend across a cut: the new shot shows the new face at once)
    const cuts = new Set(sync.shots.map(s => s.t0.toFixed(3)));
    for (const k of this.keys) if (k.snap == null) k.snap = cuts.has(k.t.toFixed(3));
  }
  add(t, face, snap = false) { this.keys.push({ t, face, snap }); this.keys.sort((a, b) => a.t - b.t); return this; }
  // 'eyes, brows, mouth' -> { state, look, emotion, closed }
  parse(face) {
    const [eyes = 'normal', brows = 'level', mouth = 'dash'] = String(face || '').split(',').map(x => x.trim());
    let state = 'serious';
    if (eyes === 'rage') state = 'angry';
    else if (brows === 'sad') state = 'sad';
    else if (brows === 'raised') state = /o|shout/.test(mouth) ? 'surprised' : 'worried';
    else if (brows === 'frown') state = 'determined';
    else if (eyes === 'happy') state = 'smug';
    const P = kiritoLooks417[state], look = {};
    if (state === 'worried' && brows === 'raised') look.brow = [0.088, -0.012, 0.008];
    if (eyes === 'happy') { look.lid = 0.42; look.lt = -0.2; }
    if (mouth === 'smile') Object.assign(look, FACE417_SMILE);
    else if (mouth === 'smirk') Object.assign(look, { mouth: 'smirk', mw: 0.036 });
    else if (mouth === 'grim') Object.assign(look, { mouth: 'line', mw: 0.03, solid: 1, ma: 0 });
    else if (mouth === 'o') Object.assign(look, { mouth: 'o', mw: 0.013, mh: 0.018 });
    else if (mouth === 'frown') Object.assign(look, { mouth: 'curve', mw: 0.03, mc: -0.016 });
    else if (mouth === 'shout') Object.assign(look, { mouth: 'o', mw: 0.03, mh: 0.022 });
    else if (/teeth|zigzag|snarl/.test(mouth)) Object.assign(look, { mouth: 'wavy', mw: 0.036 });   // anger = jagged mouth (user rule), no teeth on 417 faces
    else if (mouth === 'dash' && state === 'worried') Object.assign(look, { mouth: 'line', mw: 0.03 });
    const emotion = /shout/.test(mouth) ? 'shout' : /zigzag|snarl|teeth/.test(mouth) || eyes === 'rage' ? 'anger' : /o/.test(mouth) && brows === 'raised' ? 'fear' : null;
    return { state, look: this._full(P, look), emotion, closed: eyes === 'closed', blink: eyes === 'blink' };
  }
  _full(P, look) {
    const r = Object.assign({ lid: 0, lt: 0, er: 1, mw: 0.03, mh: 0.018, mc: 0, ma: 0, brow: [0.078, 0, 0.006] }, P, look);
    r.brow = (look.brow || P.brow || [0.078, 0, 0.006]).slice(); return r;
  }
  _keyAt(t) { let i = 0; for (let k = 0; k < this.keys.length; k++) if (this.keys[k].t <= t + 1e-6) i = k; return i; }
  // spring settle, finite and seekable: 0 at u=0, overshoots ~8 %, 1 at u>=1
  static spring(u) { if (u <= 0) return 0; if (u >= 1) return 1; const x = u * 1.6; return 1 - Math.exp(-6 * x) * (Math.cos(9 * x) + 0.66 * Math.sin(9 * x)); }
  emotionAt(t) { return this.parse(this.keys[this._keyAt(t)].face).emotion; }
  sample(t) {
    const i = this._keyAt(t), K = this.keys[i], cur = this.parse(K.face), prev = i ? this.parse(this.keys[i - 1].face) : cur;
    const f = Math.floor((t - K.t) * this.fps + 1e-6), fs = f - (f % 2);           // on twos
    let look = cur.look, state = cur.state;
    if (!K.snap && i && f < this.o.blend) {
      const A = prev.look, B = cur.look, look2 = {};
      if (f < 1) {                                                                 // anticipation frame: squash the other way
        Object.assign(look2, A, { brow: A.brow.map((v, j) => v + (A.brow[j] - B.brow[j]) * 0.25), lid: Math.min(0.8, (A.lid || 0) + 0.15) });
        state = prev.state;
      } else {
        const w = FaceActing417.spring((fs) / this.o.blend);
        Object.assign(look2, fs < 2 ? A : B);                                      // non-numeric fields swap on the 2nd frame
        for (const n of FACE417_NUM) look2[n] = (A[n] ?? 0) + ((B[n] ?? 0) - (A[n] ?? 0)) * w;
        look2.brow = A.brow.map((v, j) => v + (B.brow[j] - v) * w);
        state = fs < 2 ? prev.state : cur.state;
      }
      look = look2;
    } else look = Object.assign({}, look, { brow: look.brow.slice() });
    // living hold: brow lift before a line, accent squash, blinks, a slow breath in the lids
    let open = cur.closed ? 0 : 1, brow = 0;
    const d = this.o.director;
    if (d) {
      const a = d.acting(this.who, t);
      look.brow = look.brow.map((v, j) => j === 0 ? v + 0.012 * a.brow + 0.008 * a.accent : v);
      if (a.accent > 0) look.lid = Math.max(0, (look.lid || 0) - 0.12 * a.accent);  // eyes widen on the stressed word
      brow = 0.006 * a.headTurn;                                                    // a touch of asymmetry toward the listener
      const idle = d.idleAt(t, this.o.seed);
      if (idle.blink || (cur.blink && f % 40 < 4)) open = 0;
      look.lid = (look.lid || 0) + 0.02 * (0.5 + 0.5 * idle.breath);
    }
    const L0 = this.o.lips ? this.o.lips.paramsAt(t) : null, lip = L0 && Object.assign({}, L0);
    if (lip && this.o.lips.stateAt(t) === 'EMOTION_ALT' && cur.emotion === 'fear') lip.mw = 0.012;
    return { state, open, brow, look, mouth: lip };
  }
}
if (typeof module !== 'undefined') module.exports = { FaceActing417 };
