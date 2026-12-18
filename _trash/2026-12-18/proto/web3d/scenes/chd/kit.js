// ch-d kit: helpers shared by c07.js, c08.js, c09.js (absorb_touch). Include after the sets and kmat, after CK and FX exist:
//   //#include scenes/chd/lips.js   //#include scenes/chd/kit.js   then  chdInit(CK, FX)
// - faces: every face is a track of shot-table words [[t, 'rage, frown, zigzag', blend], ...] + blinks + darts (CK.faceAt);
//   Kirito's core face is redrawn with the cast's mouths (zigzag anger, sad, o) and a lip-sync mouth while he speaks.
// - lip-sync: talk(clip, tStart, from, to) -> a speaking window; mouth shapes from CHD_LIPS (tools/lips.py, 30 fps).
// - steam puffs, screen rain, drips, a ghost (time-lapse) accumulator, shot runner helpers.
let CHD_CK = null, CHD_FX = null;
const CHD = { kFace: [[[0, 'normal, level, dash']], [], []], kTalk: [], vis: new Map() };
function chdInit(CK, FX) { CHD_CK = CK; CHD_FX = FX; }

// ---------------------------------------------------------------- lip-sync
// a talk window: clip name, chunk time when the clip's 'from' second plays, clip seconds [from, to)
const talk = (clip, t0, from, to) => ({ clip, t0, from, to });
function lipAt(list, t) {
  for (const w of list) { const k = t - w.t0; if (k < 0 || k >= w.to - w.from) continue; const s = CHD_LIPS[w.clip]; const i = Math.floor((w.from + k) * 30); return s[Math.min(i, s.length - 1)] || '_'; }
  return null;
}
// shapes in head-face units (white rim = mat 0, dark mouth = 2, tongue = 3)
function talkMouth(F, ch, G2) {
  const my = -0.1, base = G2.mouth0 || 'line';
  if (ch === '_') return false;
  const S = { e: [0.032, 0.016], a: [0.04, 0.036], o: [0.026, 0.032], u: [0.017, 0.02] }[ch] || [0.03, 0.02];
  let [rx, ry] = S; rx *= G2.talkK || 1; ry *= G2.talkK || 1; if (base === 'zigzag' || base === 'shout') { rx *= 1.15; ry *= 1.1; } if (base === 'sad') ry *= 0.9;
  const sh = ell(0, my - ry * 0.4, rx, ry, 22).map(([u, v]) => [u, v + (base === 'sad' ? 0.25 : base === 'smile' ? -0.25 : 0) * (u * u) / rx * 0.4]);
  F.fan(sh.map(([u, v]) => [u * 1.18, my - ry * 0.4 + (v - my + ry * 0.4) * 1.22]), 0, 0.0025); F.fan(sh, 2, 0.004);
  if (ch === 'a' || ch === 'e') F.fan(ell(0, my - ry * 0.4 - ry * 0.55, rx * 0.55, ry * 0.32, 14), 3, 0.0048);
  if ((base === 'zigzag') && ch !== 'u') { const n = 6; F.stroke(Array.from({ length: n }, (_, i) => [-rx * 0.8 + i * rx * 1.6 / (n - 1), my - ry * 0.4 + ry * 0.62 + (i % 2 ? -0.006 : 0.004)]), 0.006, 0.006, 0, 0.0052); }
  return true;
}
// face params at t from a words track and a talk list
// neutral mouths (lead, main 4854288): the words 'dash' give 'line', which has a slight smile and reads smug; use 'flat', or 'down' under sad brows
function neutralMouth(G2) { if (G2.mouth === 'line' || G2.mouth === 'flat') G2.mouth = (G2.bout ?? 0) < -0.006 ? 'down' : 'flat'; return G2; }
function faceG(track, tl, t) {
  const G2 = neutralMouth(CHD_CK.faceAt(track, t)); G2.mouth0 = G2.mouth;
  const c = lipAt(tl || [], t); if (c && c !== '_') G2.mouth = 'talk_' + c;
  return G2;
}
// Kirito: core face redrawn with words-faces and lip-sync (core buildFace has no zigzag; user rule: anger = zigzag)
buildFace = function (who, t) {
  const F = new Face();
  F.stroke(Array.from({ length: 16 }, (_, i) => { const a = 0.15 + i * 0.07; return [0.05 + 0.13 * Math.cos(a), 0.06 + 0.13 * Math.sin(a)]; }), 0.012, 0.004, 8, 0.003);
  F.fan(ell(0.118, 0.14, 0.018, 0.01, 10), 8, 0.003);
  const G2 = faceG(CHD.kFace, CHD.kTalk, t);
  for (const s of [-1, 1]) { brow(F, s, G2); eye(F, s, G2, t); }
  if (G2.mouth.startsWith('talk_')) talkMouth(F, G2.mouth.slice(5), G2); else CHD_CK.mouthX(F, G2, t, -1);
  if (G2.tears) CHD_CK.tears(F, t);
  if (CHD.kWet) chdWetEyes(F, t, CHD.kWet);
  plaster(F);
  return F;
};
function chdWetEyes(F, t, k) { for (const s of [-1, 1]) F.fan(ell(s * 0.074 + 0.012, -0.03, 0.012 * k, 0.006 * k, 10), 4, 0.0052); }
// cast: words-face + talk mouth (wraps the person's faceFg)
// Bram: the shared chin stubble is one long curved stroke that reads as a second mouth (critic): draw it as a field of short grey dots instead
function bramFg(F, G2, t) {
  for (const s of [-1, 1]) { const cx = s * 0.074, y = G2.by + 0.006; F.stroke(quad([cx - s * 0.05, y + G2.bin], [cx, y + 0.012 + G2.arch], [cx + s * 0.05, y + G2.bout - 0.004]), 0.03, 0.014, 0, 0.0062); }
  const r = rng(77); for (let i = 0; i < 40; i++) { const u = (r() - 0.5) * 0.16, v = -0.148 - 0.028 * r() + 0.9 * u * u; F.fan(ell(u, v, 0.0026, 0.002, 5), 9, 0.0048); }
  for (const s of [-1, 1]) { F.stroke([[s * 0.118, 0.02], [s * 0.135, 0.008]], 0.004, 0.003, 8, 0.0046); F.stroke([[s * 0.118, 0.032], [s * 0.138, 0.034]], 0.004, 0.003, 8, 0.0046); F.stroke(quad([s * 0.06, -0.04], [s * 0.085, -0.07], [s * 0.08, -0.1]), 0.005, 0.003, 8, 0.0046); }
}
// Vey: the shared stone brows sit at a fixed height and hide the "wide" eyes; lift them with the brow height and drop them inward for rage
function veyBg(F, G2) {
  const lift = clamp(((G2.by || 0.1) - 0.1) * 1.6 + ((G2.open || 1) > 1.05 ? 0.022 : 0), -0.02, 0.06);
  for (const s of [-1, 1]) { F.fan(ell(s * 0.074, 0.02, 0.05, 0.058 + Math.max(0, lift) * 0.4, 20), 1, 0.0022); F.stroke(quad([s * 0.025, 0.088 + lift + (G2.bin || 0) * 0.6], [s * 0.075, 0.1 + lift + (G2.arch || 0)], [s * 0.125, 0.082 + lift + (G2.bout || 0)]), 0.03, 0.02, 9, 0.0035); }
}
function castFaceSetup(ch) {
  if (/^vey/.test(ch.name) && ch.spec.faceBg) ch.spec = Object.assign({}, ch.spec, { faceBg: veyBg });
  const fg = ch.name === 'bram' ? bramFg : ch.spec.faceFg;
  ch.spec = Object.assign({}, ch.spec, { faceFg(F, G2, t, c) { if (fg) fg(F, G2, t, c); if (G2.mouth0 && G2.talkC) talkMouth(F, G2.talkC, G2); } });
}
function castFace(ch, track, tl, t) {
  const G2 = neutralMouth(CHD_CK.faceAt(track, t)), m0 = G2.mouth, c = lipAt(tl || [], t);
  if (c && c !== '_') { G2.mouth0 = m0; G2.talkC = c; G2.mouth = 'none_talk'; G2.talkK = ch.talkK || 1; }
  ch.face = [[[0, G2]], [], []];
}

// ---------------------------------------------------------------- visibility
function chdVisK(KC, v) { for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = v; if (v) { for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false;
  for (const s of ['L', 'R']) { const b = !!KC.o['bare' + s]; for (let i = 0; i < 4; i++) if (KC.o['nl' + i + s]) KC.o['nl' + i + s].visible = b; if (KC.o['gcf' + s]) KC.o['gcf' + s].visible = !b; } } }
function chdVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held) if (ch.held[k]) ch.held[k].visible = v;
  if (v && ch.gloveH) for (const sn of ['L', 'R']) { const gs = ch.gl[sn], on = typeof gs.on === 'function' ? 1 : gs.on; if (!on) CHD_CK.handVisible(ch.gloveH[sn], false); } }

// ---------------------------------------------------------------- steam puffs (soft sprites), world space
const CHD_PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.85)'); gg.addColorStop(0.45, 'rgba(255,255,255,.32)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const CHD_STM = [];
// emitters: [{ p: V3 or () => V3, n, rate (puffs/s), life, rise, spread, size, op, col }]
function chdSteam(t, emitters) {
  let i = 0;
  for (const e of emitters) { const r = rng(e.seed || 7), life = e.life || 1.6, n = e.n || 14, P = typeof e.p === 'function' ? e.p(t) : e.p;
    for (let k = 0; k < n; k++) { const ph = r(), age = ((t / life + ph) % 1) * life, born = t - age; if (e.t0 != null && born < e.t0) continue;
      let m = CHD_STM[i]; if (!m) { m = new THREE.Sprite(new THREE.SpriteMaterial({ map: CHD_PUFF, color: hex('#e8eef4'), transparent: true, opacity: 0.4, depthWrite: false, fog: true })); m.visible = false; scene.add(m); CHD_STM.push(m); }
      i++; const u = age / life, a = r() * 6.283, sp = (e.spread || 0.06) * (0.4 + r());
      const Pk = typeof e.p === 'function' ? e.p(born) : P; const ox = (r() - 0.5) * (e.jit || 0.1), oy = (r() - 0.5) * (e.jit || 0.1);
      m.position.set(Pk.x + ox + Math.cos(a) * sp * u * 3 + (e.wind || 0) * u, Pk.y + oy + Math.sin(a) * sp * u * 3, Pk.z + (e.rise || 0.5) * u * (0.7 + r() * 0.6));
      m.scale.setScalar((e.size || 0.12) * (0.5 + u * 1.6)); m.material.color.set(e.col || '#e8eef4'); m.material.opacity = (e.op || 0.35) * Math.sin(Math.PI * Math.min(1, u * 1.3)) ** 0.8; m.visible = true; } }
  for (; i < CHD_STM.length; i++) CHD_STM[i].visible = false;
}

// ---------------------------------------------------------------- screen rain (2D), drips
function chdRain(t, n, seed, a = 0.3, slant = 10, col = '#c8d8ff', len = 60) { const r = rng(seed); g.save(); g.strokeStyle = col; g.lineWidth = 2; for (let i = 0; i < n; i++) { const sp = 2200 + r() * 1400, x0 = r() * (W + 200), y = ((r() * H + t * sp) % (H + 200)) - 100; const x = ((x0 + y * slant / 60) % (W + 200)) - 100; g.globalAlpha = a * (0.35 + r() * 0.65); g.beginPath(); g.moveTo(x, y); g.lineTo(x - slant, y - len * (0.7 + r() * 0.6)); g.stroke(); } g.restore(); }

// ---------------------------------------------------------------- render helpers
function chdOut() { gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); }
// time-lapse ghosts: render n passes (each pass sets the world up with setup(i)) and average them; the parts that do not change stay crisp
const CHD_ACC = document.createElement('canvas'); CHD_ACC.width = W; CHD_ACC.height = H; const chdAg = CHD_ACC.getContext('2d');
function chdGhosts(n, setup, weights) {
  chdAg.globalCompositeOperation = 'source-over'; chdAg.globalAlpha = 1; chdAg.clearRect(0, 0, W, H);
  let acc = 0;
  for (let i = 0; i < n; i++) { setup(i); gl.render(scene, cam); const w = weights ? weights[i] : 1; acc += w; chdAg.globalAlpha = w / acc; chdAg.drawImage(gl.domElement, 0, 0); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(CHD_ACC, 0, 0);
}
// depth-of-field look for close shots: blur the frame outside an ellipse (cheap, 2D)
const CHD_TMP = document.createElement('canvas'); CHD_TMP.width = W; CHD_TMP.height = H; const chdTg = CHD_TMP.getContext('2d');
function chdDOF(cx, cy, rx, ry, px = 6) {
  chdTg.globalCompositeOperation = 'copy'; chdTg.filter = `blur(${px}px)`; chdTg.drawImage(cv, 0, 0); chdTg.filter = 'none';
  chdTg.globalCompositeOperation = 'destination-out'; const gr = chdTg.createRadialGradient(cx, cy, 0, cx, cy, 1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  chdTg.save(); chdTg.translate(cx, cy); chdTg.scale(rx, ry); chdTg.translate(-cx, -cy); chdTg.fillStyle = gr; chdTg.fillRect(cx - 1, cy - 1, 2, 2); chdTg.restore();
  chdTg.globalCompositeOperation = 'source-over'; g.drawImage(CHD_TMP, 0, 0);
}
// screen-space point of a world point
function chdXY(p) { const q = p.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }
// handheld camera wobble (only where the shot asks for it)
function chdHand(t, k = 1) { return V3(0.006 * Math.sin(t * 3.1) + 0.004 * Math.sin(t * 7.3 + 1), 0.004 * Math.sin(t * 2.3 + 2), 0.005 * Math.sin(t * 4.1 + 0.5)).multiplyScalar(k); }
// shot table: [[t0, id, fn], ...] sorted; returns [index, local time]
function chdShot(S, t) { let i = 0; while (i + 1 < S.length && S[i + 1][0] <= t) i++; return [i, t - S[i][0]]; }
// a key track builder: keys in absolute chunk time from [[t, pose, ease], ...]
const kk = (...keys) => keys;
