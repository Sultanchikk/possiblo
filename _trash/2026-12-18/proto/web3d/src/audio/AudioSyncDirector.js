// src/audio/AudioSyncDirector.js: drives a chunk's camera, action, word cues, dialogue acting and idle life from its voice track.
// Plain includable JS (no imports): `//#include src/audio/AudioSyncDirector.js` after `//#include scenes/data/sync_<film>_cNN.js`.
// Data: the SYNC object from tools/audio_sync.py (schema in that file's docstring). Every query is a pure function of t
// (chunk seconds), so frames render in any order (render_par.sh) and reverse seeks give the same picture.
//
//   const AS = new AudioSyncDirector(SYNC_TARTARUS_C01, {
//     wordTriggers: [
//       { match: 'fourteen thousand', fire: 'counter', to: 14000, hold: 1.6 },   // a phrase: fires on its first word
//       { match: /^\d+$|NUMBER/, fire: 'odometer' },                             // a regex, or 'NUMBER' for any number word
//       { match: 'galaxy', speaker: 'narrator', fire: 'snap', offset: -0.03 },   // offset: seconds before the word
//     ],
//     stress: { 'c01_s009': 'guarded' },                                         // optional: force the stressed word of a line
//   });
//   AS.beatAt(t)      -> { beat, index, age, progress }   camera / action beat, every 1.5-4.0 s (cut or move on beat change)
//   AS.fired(t)       -> [{ trigger, word, at, age, k }]   word cues that are live now (k: 0..1 through their hold)
//   AS.speakerAt(t)   -> 'narrator' | 'kael' | ... | null;  AS.sentenceAt(who, t) -> the sentence `who` is saying, or null
//   AS.acting(who, t) -> { antic, inhale, headTurn, brow, accent, accentWord, line }   dialogue acting, see below
//   AS.idleAt(t)      -> { amount, camDrift: [x, y, roll], breath, blink }        dead-air life (narration gaps > 0.5 s)
const AUDIO_SYNC_STOP = new Set('a an the and or but so of to in on at by for with from as is are was were be been it its this that these those i you he she we they me him her us them my your his our their not no do does did have has had will would can could just then than there here what who'.split(' '));
const AUDIO_SYNC_NUM = /^(\d[\d,.]*|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|trillion|first|second|third)$/i;

class AudioSyncDirector {
  constructor(sync, opt = {}) {
    this.S = sync; this.fps = sync.fps || 30;
    this.o = Object.assign({ beatMin: 1.5, beatMax: 4.0, deadAir: 0.5, anticipation: 0.2, accentLen: 0.45, wordTriggers: [], stress: {} }, opt);
    this.words = sync.words; this.sentences = sync.sentences;
    this.beats = this._beats();
    this.triggers = this._triggers(this.o.wordTriggers);
    this.gaps = this._gaps();
    this.lines = this.sentences.map((s, i) => this._line(s, i)).filter(Boolean);
  }
  // ---- loudness of one speaker at time t (0..1), linear between frames
  rms(who, t) { const a = this.S.rms[who]; if (!a) return 0; const f = t * this.fps, i = Math.floor(f), u = f - i; const v0 = a[i] || 0, v1 = a[i + 1] || 0; return (v0 + (v1 - v0) * u) / 99; }
  // ---- 1. beat schedule: one camera/action beat every 1.5-4.0 s, never across a cut
  _beats() {
    const out = [], { beatMin, beatMax } = this.o;
    for (const sh of this.S.shots) {
      // split points: sentence starts inside the shot, plus comma ends of long sentences
      const marks = [];
      for (const s of this.sentences) if (s.start > sh.t0 + 0.05 && s.start < sh.t1 - 0.05) marks.push(s.start);
      for (const w of this.words) if (/[,;:—–-]/.test(w.p || '') && w.end > sh.t0 && w.end < sh.t1) marks.push(w.end);
      marks.sort((a, b) => a - b);
      let cuts = [sh.t0];
      for (const m of marks) if (m - cuts[cuts.length - 1] >= beatMin && sh.t1 - m >= beatMin) cuts.push(m);
      cuts.push(sh.t1);
      // a span still longer than beatMax: split at the word start nearest its middle (or evenly in silence)
      for (let k = 0; k < cuts.length - 1; k++) {
        const a = cuts[k], b = cuts[k + 1]; if (b - a <= beatMax) continue;
        const n = Math.ceil((b - a) / beatMax), extra = [];
        for (let j = 1; j < n; j++) { const want = a + (b - a) * j / n; let best = want, d = 0.6;
          for (const w of this.words) if (Math.abs(w.start - want) < d && w.start - a >= beatMin * 0.8 && b - w.start >= beatMin * 0.8) { best = w.start; d = Math.abs(w.start - want); }
          extra.push(best); }
        cuts.splice(k + 1, 0, ...extra); k += extra.length;
      }
      for (let k = 0; k < cuts.length - 1; k++) {
        const t0 = cuts[k], t1 = cuts[k + 1];
        out.push({ index: out.length, shot: sh.id, sub: k, t0: +t0.toFixed(3), t1: +t1.toFixed(3), kind: k ? 'action' : 'camera',
          words: this.words.filter(w => w.start >= t0 && w.start < t1).map(w => w.word).join(' ') });
      }
    }
    return out;
  }
  beatAt(t) { const B = this.beats; let lo = 0, hi = B.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (B[m].t0 <= t) lo = m; else hi = m - 1; }
    const b = B[lo]; return { beat: b, index: lo, age: t - b.t0, progress: Math.min(1, Math.max(0, (t - b.t0) / (b.t1 - b.t0))) }; }
  // ---- 2. word triggers, resolved once to absolute times (fire at word.start + offset)
  _triggers(list) {
    const W = this.words, low = w => w.word.toLowerCase(), out = [];
    for (const tr of list) {
      let hits = [];
      if (typeof tr.match === 'string' && tr.match !== 'NUMBER') {
        const ph = tr.match.toLowerCase().split(/\s+/);
        for (let i = 0; i + ph.length <= W.length; i++) if (ph.every((p, j) => low(W[i + j]) === p)) hits.push(W[i]);
      } else {
        const re = tr.match === 'NUMBER' ? AUDIO_SYNC_NUM : tr.match;
        for (let i = 0; i < W.length; i++) if (re.test(W[i].word) || (tr.match === 'NUMBER' && AUDIO_SYNC_NUM.test(W[i].word))) {
          if (i && (AUDIO_SYNC_NUM.test(W[i - 1].word)) && W[i].start - W[i - 1].end < 0.25 && tr.match === 'NUMBER') continue;   // "fourteen thousand" = one number
          hits.push(W[i]); }
      }
      if (tr.speaker) hits = hits.filter(w => w.speaker === tr.speaker);
      if (tr.after != null) hits = hits.filter(w => w.start >= tr.after);
      if (!tr.all) hits = hits.slice(0, 1);
      for (const w of hits) out.push({ trigger: tr, word: w, at: +(w.start + (tr.offset || 0)).toFixed(3) });
    }
    return out.sort((a, b) => a.at - b.at);
  }
  fired(t) { return this.triggers.filter(x => t >= x.at && t < x.at + (x.trigger.hold ?? 1.2)).map(x => Object.assign({ age: t - x.at, k: (t - x.at) / (x.trigger.hold ?? 1.2) }, x)); }
  firstFire(name) { const x = this.triggers.find(x => x.trigger.fire === name || x.trigger.id === name); return x ? x.at : null; }
  // ---- who speaks
  sentenceAt(who, t) { for (const s of this.sentences) if ((!who || s.speaker === who) && t >= s.start && t < s.end) return s; return null; }
  speakerAt(t) { let best = null, v = 0.02; for (const s of this.sentences) if (t >= s.start && t < s.end) { const r = this.rms(s.speaker, t) + (s.speaker === 'narrator' ? 0 : 0.05); if (!best || r > v) { best = s.speaker; v = r; } } return best; }
  // ---- 3. dialogue acting: anticipation before the line, one accent on the stressed word
  _line(s, i) {
    if (s.speaker === 'narrator') return null;
    const W = this.words.filter(w => w.sentence === i);
    if (!W.length) return null;
    const forced = this.o.stress[s.shot] || this.o.stress[s.text];
    let acc = forced ? W.find(w => w.word.toLowerCase() === String(forced).toLowerCase()) : null;
    if (!acc) { let sc = -1;
      for (const w of W) { if (AUDIO_SYNC_STOP.has(w.word.toLowerCase())) continue;
        let r = 0, n = 0; for (let x = w.start; x < w.end; x += 1 / this.fps) { r += this.rms(s.speaker, x); n++; }
        const v = (w.end - w.start) * (n ? r / n : 0) * (w.word.length > 3 ? 1.15 : 1);
        if (v > sc) { sc = v; acc = w; } } }
    return { speaker: s.speaker, sentence: i, shot: s.shot, start: s.start, end: s.end, text: s.text, accent: acc || W[0], side: i % 2 ? 1 : -1 };
  }
  acting(who, t) {
    const A = this.o.anticipation, r = { antic: 0, inhale: 0, headTurn: 0, brow: 0, accent: 0, accentWord: null, line: null, talking: false };
    for (const L of this.lines) {
      if (L.speaker !== who || t < L.start - A - 0.25 || t > L.end + 0.4) continue;
      r.line = L; r.talking = t >= L.start && t < L.end;
      // anticipation: rises over the 0.2 s before the first word, settles over 0.3 s after it
      const u = t < L.start ? 1 - (L.start - t) / A : 1 - (t - L.start) / 0.3;
      const a = Math.max(0, Math.min(1, u)); r.antic = a * a * (3 - 2 * a);
      r.inhale = t < L.start ? r.antic : 0;                     // chest up / shoulders lift before speaking
      r.headTurn = L.side * r.antic;                              // small head turn toward the listener
      r.brow = r.antic;                                          // brows lift
      // accent: fast rise at the stressed word (2 frames), slow settle (accentLen)
      const w = L.accent, k = t - w.start + 2 / this.fps;
      if (k >= 0 && k < this.o.accentLen + 2 / this.fps) { r.accent = k < 2 / this.fps ? k * this.fps / 2 : Math.max(0, 1 - (k - 2 / this.fps) / this.o.accentLen); r.accentWord = w.word; }
      break;
    }
    return r;
  }
  // ---- 4. dead air: narration gaps longer than 0.5 s keep the frame alive
  _gaps() {
    const S = this.sentences.slice().sort((a, b) => a.start - b.start), out = [];
    let end = 0;
    for (const s of S) { if (s.start - end > this.o.deadAir) out.push([end, s.start]); end = Math.max(end, s.end); }
    if (this.S.duration - end > this.o.deadAir) out.push([end, this.S.duration]);
    return out;
  }
  idleAt(t, seed = 0) {
    let amount = 0;
    for (const [a, b] of this.gaps) if (t > a - 0.2 && t < b + 0.2) amount = Math.max(amount, Math.min(1, (t - a + 0.2) / 0.35, (b + 0.2 - t) / 0.35));
    // handheld drift: always a little, fuller in dead air (cameras never freeze)
    const d = 0.35 + 0.65 * amount, s = seed * 1.7;
    const camDrift = [d * (Math.sin(t * 0.9 + s) * 0.6 + Math.sin(t * 2.3 + 1 + s) * 0.25), d * (Math.sin(t * 1.1 + 2 + s) * 0.5 + Math.sin(t * 2.9 + s) * 0.2), d * 0.3 * Math.sin(t * 0.7 + 4 + s)];
    const breath = Math.sin(t * 2 * Math.PI / (3.6 - 0.6 * amount) + s);
    // blinks: one every 2.2-4.6 s (seeded, seekable), 4 frames long; an extra one 0.15 s into every dead-air gap
    let blink = false; const per = 3.4, ph = ((t + s * 0.37) / per), i = Math.floor(ph), jit = (Math.sin(i * 12.9898 + seed) * 43758.5453) % 1;
    const bt = (i + Math.abs(jit) * 0.6) * per - s * 0.37; if (t >= bt && t < bt + 4 / this.fps) blink = true;
    for (const [a] of this.gaps) if (t >= a + 0.15 && t < a + 0.15 + 4 / this.fps) blink = true;
    return { amount, camDrift, breath, blink };
  }
}
if (typeof module !== 'undefined') module.exports = { AudioSyncDirector };
