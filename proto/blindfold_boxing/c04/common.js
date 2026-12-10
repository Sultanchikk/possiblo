// =================== c04..c09 shared helpers (chunk-session copy of the c01 shot helpers + new cast pieces) ===================
// Loaded by every chunk c04..c09 (build.json lists "../c04/common.js"). Nothing here edits proto/lib.
window.NO_EMO_DECOR = true;   // style: anger = clean zigzag mouth, no steam dashes
let QA_MODE = false, QA_REG = [];
function reg(shot, list, o = {}) { if (!QA_MODE) return false; for (const [who, F] of list) QA_REG.push(Object.assign({ who, shot, X: F.x, Y: F.y, S: F.s }, F, typeof o === 'function' ? o(who) : o)); return true; }
const camTo = c => Object.assign(CAM, { x: 960, y: 540, z: 1, rot: 0, sx: 0, sy: 0 }, c);
const camLerp = (a, b, u) => camTo({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), rot: lerp(a.rot || 0, b.rot || 0, u) });
function handheld(tl, amt, seed = 3) { CAM.sx += (Math.sin(tl * 2.3 + seed) + 0.5 * Math.sin(tl * 5.1 + seed * 2)) * amt; CAM.sy += (Math.cos(tl * 1.9 + seed) + 0.5 * Math.sin(tl * 4.3)) * amt * 0.7; }
function shake(tl, t0, amp, seed = 1) { const k = tl - t0; if (k < 0 || k > 0.3) return; const a = amp * Math.exp(-k * 9), r = rng(Math.floor(tl * 30) + seed); CAM.sx += (r() - 0.5) * 2 * a; CAM.sy += (r() - 0.5) * 2 * a; }
function drawFigs(ctx, figs, st, o = {}) {
  // a figure cut by the frame edge: light3d would read the frame edge as a silhouette edge and paint a rim stripe there
  const cut = figs.some(F => { const hc = rigHead(F.pose), c = F.screen ? P(F.x + (F.mir ? -hc.x : hc.x) * F.s, F.y + hc.y * F.s) : worldToScreen(F.x + (F.mir ? -hc.x : hc.x) * F.s, F.y + hc.y * F.s, F.par ?? 1), R = 0.135 * F.s * (F.screen ? 1 : CAM.z) * 1.6;
    return c.x - R < 0 || c.x + R > W || c.y - R < 0; });
  if (cut) { figs.forEach(F => { if ((F.screen ? 1 : CAM.z) * F.s / 400 > 5) F.relight = false; }); const keep = LIT.backK; LIT.backK = 0; try { return drawFigs0(ctx, figs, st, o); } finally { LIT.backK = keep; } }
  return drawFigs0(ctx, figs, st, o);
}
function drawFigs0(ctx, figs, st, o = {}) {
  return litFigures(ctx, figs.map(F => ({
    draw: c => { if (F.screen) c.setTransform(1, 0, 0, 1, 0, 0); else camSet(c, F.par ?? 1); if (F.before) F.before(c); drawFig(c, F, F.st ?? st); if (F.after) F.after(c); },
    z: (F.screen ? 1 : CAM.z) * F.s / 400, foot: (F.noFoot || F.screen) ? null : worldToScreen(F.x, F.footY ?? F.y, F.par ?? 1),
    blur: F.blur, k: F.lk, alpha: F.alpha, shadow: F.shadow, shadowA: F.shadowA ?? F.alpha, ao: F.ao, relight: F.relight })), o);
}
const W2S = (p, f = 1) => worldToScreen(p.x, p.y, f);
function cutIdx(tl, cuts) { const i = Math.max(0, cuts.findIndex((c, j) => tl >= c && tl < (cuts[j + 1] ?? 1e9))); return [i, tl - cuts[i], seg(tl, cuts[i], cuts[i + 1] ?? cuts[i] + 1)]; }
// warm soft flashback grade (BIBLE: chunks 2-9 warmer and softer than the fight)
function flashGrade(ctx, t, warm = 1) {
  // like lib grade(), tuned for the flashback chunks: bloom, a BLACK vignette (keeps night blacks deep), warm soft light, soft halation, grain
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  bg4.setTransform(1, 0, 0, 1, 0, 0); bg4.filter = 'blur(6px) brightness(1.1)'; bg4.clearRect(0, 0, W / 4, H / 4); bg4.drawImage(cv, 0, 0, W / 4, H / 4); bg4.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.13; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.filter = 'contrast(1.16) saturate(1.06)'; tg.drawImage(cv, 0, 0); tg.filter = 'none'; ctx.drawImage(tmpC, 0, 0);
  const gr = ctx.createRadialGradient(960, 520, 380, 960, 540, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,4,12,.55)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(255,176,110,${0.3 * warm})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.07; const f = Math.floor(t * 30); ctx.translate(-((f * 73) % 256), -((f * 151) % 256)); ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
}
function finish(tl, T, warm = (window.FINISH_WARM ?? ((typeof GYM !== 'undefined' && GYM.mood === 'evening') ? 0.45 : 1))) { flashGrade(g, T, warm); letterbox(); }
// lip shapes from the per-frame loudness the build injects (LIPS[shot][speaker])
function lipAt(shot, who, tl) { const a = (LIPS[shot]?.[who] || []); return a[Math.round(tl * 30)] || 0; }
function viseme(v, f) { if (v < 0.1) return 'M'; if (v > 0.72) return 'A'; if (v > 0.45) return ['E', 'O', 'A'][f % 3]; if (v > 0.22) return ['E', 'U', 'O'][f % 3]; return 'U'; }
// ---- faces built on the approved RUBBER set ----
// talk with any eyes/brows: emo gives eyes + brows, v gives the mouth (viseme or a held emo mouth when quiet)
function faceTalk(emo, v, f) { return (ctx, R, e, t) => { const G = EMO_G[emo]; EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, G, RUBBER); });
  if (v < 0.1) mouthV2(ctx, G, RUBBER); else mouthTalk(ctx, viseme(v, f), RUBBER); }; }
// bandaged boy: brows + mouth only (the eyes are under the gauze); mouth talks or holds the emo mouth
function faceBand(emo, v = 0, f = 0, grim = false) { return (ctx, R, e, t) => { const G = EMO_G[emo]; EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, Object.assign({}, G, { brow: Object.assign({}, G.brow, { y: G.brow.y - 0.012 }) }), RUBBER); });
  if (v < 0.1) mouthV2(ctx, G, RUBBER); else mouthTalk(ctx, grim ? (v > 0.5 ? 'O' : v > 0.2 ? ['U', 'O'][f % 2] : 'M') : viseme(v, f), RUBBER); }; }
Object.assign(EMO_G, {
  bandGrim:  { shut: 1, brow: { y: -0.05, inner: 0.014, outer: -0.006, arch: 0 }, mouth: 'grim' },
  bandFlat:  { shut: 1, brow: { y: -0.052, inner: 0.002, outer: 0, arch: 0.004 }, mouth: 'line' },
  bandRaise: { shut: 1, brow: { y: -0.062, inner: -0.012, outer: 0.002, arch: 0.012 }, mouth: 'o' },
  bandRaiseC: { shut: 1, brow: { y: -0.062, inner: -0.012, outer: 0.002, arch: 0.012 }, mouth: 'line' },
  bandRage:  { shut: 1, brow: { y: -0.044, inner: 0.02, outer: -0.012, arch: -0.002 }, mouth: 'zigzag' },
  nanaShut:  { shut: 1, brow: { y: -0.054, inner: 0.0, outer: 0.002, arch: 0.006 }, mouth: 'line' },
  nanaShutSmile: { shut: 1, brow: { y: -0.056, inner: -0.002, outer: 0.002, arch: 0.008 }, mouth: 'smirk' },
  nanaLook:  { lid: [-0.55, -0.55], open: 0.95, pupil: 0.9, look: [0.2, 0.1], brow: { y: -0.054, inner: 0.0, outer: 0, arch: 0.006 }, mouth: 'line' },
  nanaSad:   { lid: [-0.75, -0.3], open: 0.95, pupil: 1.0, look: [0.3, 0.2], brow: { y: -0.054, inner: -0.014, outer: 0.006, arch: 0.004 }, mouth: 'line' },
});
// gauze bandage over both eyes (hospital wrap): wide off-white band, two crossing turns, medical tape, a tucked end at the back
function bandageFx(o = {}) { return (ctx, R, t, oo) => {
  const y0 = EY - 0.05, y1 = EY + 0.046;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const band = (c, a, b, dy) => { c.moveTo(-R * 1.1, a + dy); c.quadraticCurveTo(0, a - 0.016 + dy, R * 1.1, a + dy * 0.4); c.lineTo(R * 1.1, b + dy * 0.4); c.quadraticCurveTo(0, b + 0.016 + dy, -R * 1.1, b + dy); c.closePath(); };
  ctx.beginPath(); band(ctx, y0, y1, 0); ctx.fillStyle = '#ece6dc'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx, y0, y1, 0); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, [[0, 'rgba(255,255,255,.25)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(120,100,90,.35)']]); ctx.fillRect(-R * 1.2, y0 - 0.02, R * 2.4, y1 - y0 + 0.04);
  wl(ctx, 0.0028, 'rgba(150,135,120,.55)'); for (const k of [0.22, 0.48, 0.74]) { ctx.beginPath(); ctx.moveTo(-R * 1.1, lerp(y0, y1, k) + 0.006); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.008, R * 1.1, lerp(y0, y1, k) + 0.004); ctx.stroke(); }
  // gauze weave: faint cross-hatch
  wl(ctx, 0.0012, 'rgba(160,150,140,.35)'); for (let k = -12; k < 12; k++) line2(ctx, k * 0.012, y0 - 0.01, k * 0.012 + 0.02, y1 + 0.01);
  ctx.restore();
  // a second turn crossing on the slant over the far eye
  ctx.beginPath(); ctx.moveTo(-R * 0.2, y0 - 0.006); ctx.lineTo(R * 1.1, y0 + 0.03); ctx.lineTo(R * 1.1, y0 + 0.062); ctx.lineTo(-R * 0.25, y0 + 0.03); ctx.closePath(); ctx.fillStyle = '#f3eee6'; ctx.fill(); wl(ctx, 0.004, 'rgba(70,60,60,.6)'); ctx.stroke();
  // medical tape strip
  ctx.save(); ctx.translate(R * 0.45, y0 + 0.004); ctx.rotate(-0.5); ctx.fillStyle = 'rgba(250,246,236,.95)'; ctx.fillRect(-0.012, -0.03, 0.024, 0.06); wl(ctx, 0.002, 'rgba(120,110,100,.6)'); ctx.strokeRect(-0.012, -0.03, 0.024, 0.06); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip(); wl(ctx, (oo || 0.0105) * 0.85, C.line);
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0); ctx.quadraticCurveTo(0, y0 - 0.016, R * 1.1, y0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-R * 1.1, y1); ctx.quadraticCurveTo(0, y1 + 0.016, R * 1.1, y1); ctx.stroke(); ctx.restore();
  // tucked end at the back of the head
  ctx.beginPath(); ctx.moveTo(-R * 0.98, y0 + 0.01); ctx.lineTo(-R * 1.12, y0 + 0.03); ctx.lineTo(-R * 1.08, y1 - 0.004); ctx.lineTo(-R * 0.97, y1 - 0.01); ctx.closePath(); ctx.fillStyle = '#e4ddd2'; ctx.fill(); wl(ctx, 0.0045, C.line); ctx.stroke();
  if (o.wrap) { ctx.save(); if (o.wrap < 1) { ctx.beginPath(); ctx.rect(-R * 1.3, -R * 2, R * 2.6 * o.wrap, R * 4); ctx.clip(); } wrapBand(ctx, R, t, oo || 0.0105, o.flap ?? 0.3, o.tails ?? 1); ctx.restore(); }
  if (o.after) o.after(ctx, R, t, oo);
}; }
// ---- Kirito at 13: the approved hoodie rig at 0.84 of his 18-year-old size (as c01's ghost) ----
const KIDS = 0.84;
function kidPose(q, o = {}) { return toPose(q, Object.assign({ faceFn: faceBand('bandGrim'), yaw: 0.3, plaster: 'cheekStars', noContact: true, armFOver: true, armBOver: false, headFx: bandageFx({}) }, o)); }
// sitting on a ledge: figure origin = the seat edge under the hips; feet hang (y > 0 = below the seat)
const SITQ = { hx: 0.0, hy: -0.035, lean: 0.07, fFx: 0.2, fFy: 0.33, fBx: 0.24, fBy: 0.34, hFx: 0.2, hFy: -0.11, hBx: 0.25, hBy: -0.1, tilt: 0.04, dy: 0, angF: 0.25, angB: 0.3 };
// Nana (0.76 of an adult): front (profile, soft only before c13) or back view. No hearing aid before c09, no wrist wrap before c10.
// the back of Nana's cardigan (no button band or pockets): centre-back seam, shoulder seams, knit ribs, ribbed hem, soft folds at the waist
function nanaBodyBack(ctx, n, h, o, shF, shB) {
  wl(ctx, 0.003, 'rgba(8,40,40,.6)'); ctx.beginPath(); ctx.moveTo(n.x, n.y + 0.03); ctx.quadraticCurveTo((n.x + h.x) / 2 + 0.003, (n.y + h.y) / 2, h.x, h.y - 0.01); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(n.x + sd * 0.03, n.y + 0.025); ctx.quadraticCurveTo(n.x + sd * 0.06, n.y + 0.03, n.x + sd * 0.085, n.y + 0.05); ctx.stroke(); }
  wl(ctx, 0.0015, 'rgba(255,255,255,.08)'); for (let k = -6; k <= 6; k++) line2(ctx, n.x + k * 0.012, n.y + 0.05, h.x + k * 0.012, h.y - 0.03);
  ctx.fillStyle = 'rgba(8,40,40,.35)'; ctx.fillRect(h.x - 0.075, h.y - 0.035, 0.15, 0.02); wl(ctx, 0.0015, 'rgba(255,255,255,.1)'); for (let k = -7; k <= 7; k++) line2(ctx, h.x + k * 0.01, h.y - 0.035, h.x + k * 0.01, h.y - 0.015);
  wl(ctx, 0.0025, 'rgba(8,40,40,.4)'); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(h.x + sd * 0.05, h.y - 0.09); ctx.quadraticCurveTo(h.x + sd * 0.035, h.y - 0.06, h.x + sd * 0.045, h.y - 0.04); ctx.stroke(); }
}
function nanaF(x, y, s, o = {}) {
  const q0 = o.back ? Object.assign({}, o.q || {}, { lean: Math.min((o.q || {}).lean ?? 0.03, 0.03), fFx: -0.06, fBx: 0.06, hx: 0 }) : o.q;   // from behind: square to camera, weight even
  const f = nanaFig(0, 0, 1, { back: !!o.back, q: q0, head: Object.assign({ aid: o.aid ?? false }, o.head || {}) });
  Object.assign(f, { x, y, s: s * 0.76, mir: !!o.mir }); f.pose.headFx = nanaHead(Object.assign({ back: !!o.back, aid: o.aid ?? false }, o.head || {}));
  if (o.back) { f.pose.bodyFx = nanaBodyBack; f.pose.headUnder = () => {}; f.pose.yaw = 0; }   // seen from behind: the back of the cardigan too, not just the head
  if (o.faceFn) f.pose.faceFn = o.faceFn; if (o.emo) f.pose.emo = o.emo; if (o.yaw != null) f.pose.yaw = o.yaw; if (o.gaze) f.pose.gaze = o.gaze;
  Object.assign(f.pose, o.pose || {}); return f;
}
// dust motes in a light cone (screen space): cone apex a, half-width at the bottom w, height h
function motes(ctx, t, a, w, h, n = 90, seed = 5, alpha = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const r = rng(seed);
  for (let i = 0; i < n; i++) { const v = (r() + t * (0.006 + r() * 0.012)) % 1, u = (r() - 0.5) * 2, x = a.x + u * w * v + Math.sin(t * 0.6 + i) * 6, y = a.y + v * h, s = 0.8 + r() * 2.2;
    ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fillStyle = `rgba(255,236,200,${(0.15 + r() * 0.35) * alpha * (1 - Math.abs(u) * 0.6)})`; ctx.fill(); }
  ctx.restore();
}
// pop text (diegetic-feel counter) in screen space: big letter-spaced white with an ink outline, punched in
function popText(ctx, txt, x, y, k, size = 96, col = '#ffffff') {
  if (k <= 0) return; const s = 1 + 0.35 * (1 - EASE.out(clamp(k * 4, 0, 1))), a = clamp(k * 6, 0, 1);
  ctx.save(); ctx.setTransform(s, 0, 0, s, x * (1 - s), y * (1 - s)); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `900 ${size}px "Helvetica Neue", Helvetica, "DejaVu Sans", Arial, sans-serif`; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#0d0b11'; ctx.strokeText(txt, x, y);
  ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
}
// shot dispatcher + QA hook (same contract as c01)
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); CAST.tally = false; LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); }
}
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG; }
const SHOT = {};

// the black hand wrap tied over the eyes: a wide cloth band, a fat knot at the back, two short tails that hang (gravity) and sway a little
function wrapBand(ctx, R, t, o, flap = 0.3, tails = 1) {
  const y0 = EY - 0.04, y1 = EY + 0.038;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const band = c => { c.moveTo(-R * 1.1, y0 + 0.012); c.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); c.lineTo(R * 1.1, y1 + 0.006); c.quadraticCurveTo(0, y1 + 0.02, -R * 1.1, y1 + 0.006); c.closePath(); };
  ctx.beginPath(); band(ctx); ctx.fillStyle = '#1a1720'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, [[0, 'rgba(255,200,150,.18)'], [0.35, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.35)']]); ctx.fillRect(-R * 1.2, y0 - 0.02, R * 2.4, 0.12);
  wl(ctx, 0.003, 'rgba(120,100,150,.45)'); for (const k of [0.3, 0.62]) { ctx.beginPath(); ctx.moveTo(-R, lerp(y0, y1, k) + 0.01); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.006, R, lerp(y0, y1, k) + 0.01); ctx.stroke(); }
  wl(ctx, 0.001, 'rgba(70,62,86,.22)'); for (let k = -14; k < 14; k += 2) line2(ctx, k * 0.01, y0 - 0.01, k * 0.01 + 0.006, y1 + 0.02);   // weave
  ctx.restore(); wl(ctx, o * 0.85, C.line); ctx.beginPath(); ctx.moveTo(-R * 1.1, y0 + 0.012); ctx.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y1 + 0.006); ctx.quadraticCurveTo(0, y1 + 0.02, R * 1.1, y1 + 0.006); ctx.stroke(); ctx.restore();
  const kx = -R * 0.98, ky = (y0 + y1) / 2;
  if (tails) for (const [len, ph, dx] of [[0.12, 0, -0.012], [0.095, 1.7, 0.01]]) {   // hang down and back from the knot
    const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8, sw = Math.sin(t * 5 * flap + ph - u * 3) * 0.012 * u * (0.3 + flap); pts.push(P(kx + dx - u * 0.035 + sw, ky + 0.01 + u * len)); }
    const tail = c => { const L = [], Rr = []; pts.forEach((q, i) => { const w = lerp(0.03, 0.022, i / 8); L.push(P(q.x - w / 2, q.y)); Rr.push(P(q.x + w / 2, q.y)); }); c.moveTo(L[0].x, L[0].y); L.forEach(q => c.lineTo(q.x, q.y)); c.lineTo(pts[8].x, pts[8].y + 0.008); for (let i = Rr.length - 1; i >= 0; i--) c.lineTo(Rr[i].x, Rr[i].y); c.closePath(); };
    part(ctx, tail, o * 0.9, '#1d1a24', '#0b0a0e', '#c98a63', 0.008, 0.003);
    wl(ctx, 0.0025, 'rgba(70,60,85,.9)'); const e = pts[8]; for (let k = -1; k <= 1; k++) line2(ctx, e.x + k * 0.006, e.y + 0.004, e.x + k * 0.008, e.y + 0.016);   // frayed end
  }
  const knot = c => c.ellipse(kx + 0.004, ky, 0.026, 0.032, 0.3, 0, 7); part(ctx, knot, o * 0.9, '#1f1c26', '#0b0a0e', '#c98a63', 0.01, 0.004);
  wl(ctx, 0.0025, 'rgba(0,0,0,.65)'); ctx.beginPath(); ctx.moveTo(kx - 0.016, ky - 0.012); ctx.quadraticCurveTo(kx + 0.004, ky - 0.002, kx + 0.022, ky - 0.014); ctx.stroke(); ctx.beginPath(); ctx.moveTo(kx - 0.014, ky + 0.012); ctx.quadraticCurveTo(kx + 0.004, ky + 0.02, kx + 0.02, ky + 0.01); ctx.stroke();
}
// smooth a polyline through its points (Catmull-Rom), n samples per span
function smooth(pts, n = 6) { const o = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push(P(0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3), 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3))); } }
  o.push(pts.at(-1)); return o; }

// Kirito by age (BIBLE): 13 = 0.84 of the 18-year-old; the 18 rig slightly smaller for 15-17. KSIZE = his 18-year-old height in the gym.
const AGE_S = { 13: 0.84, 14: 0.87, 15: 0.9, 16: 0.93, 17: 0.96, 18: 1 }, KSIZE = 357;
const wrapFx = (o = {}) => (ctx, R, t, oo) => { wrapBand(ctx, R, t, oo || 0.0105, o.flap ?? 0.3, o.tails ?? 1); if (o.after) o.after(ctx, R, t, oo); };
// wrap-only face: brows above the band + mouth (eyes hidden)
const faceWrap = faceBand;
// a pointing hand on the rig's far arm (handB): index finger out of the fist along the forearm
function pointFx(k = 1) { return (ctx, fc, fu, o, back) => { if (!back || k <= 0) return; const a = Math.atan2(fu.y, fu.x); ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(a);
  ctx.beginPath(); ctx.roundRect(0.008, -0.014, 0.012 + 0.045 * k, 0.011, 0.0055); ctx.fillStyle = '#1f1c25'; ctx.fill(); ctx.lineWidth = o * 0.8; ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore(); }; }
// standing pose, straight and quiet (planted feet); breathing is in the rig
const STANDQ = { hx: 0, hy: -0.412, lean: 0.03, fFx: -0.085, fBx: 0.09, hFx: -0.05, hFy: -0.4, hBx: 0.08, hBy: -0.4, tilt: 0.0 };

// chalk lettering (no handwriting font in the cloud): the word drawn twice with a jitter, then speckled away like chalk on slate
const [CKC, ckg] = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; })();
function chalkWord(ctx, txt, x, y, size, a = 1, align = 'center') {
  if (a <= 0) return; ckg.setTransform(1, 0, 0, 1, 0, 0); ckg.globalCompositeOperation = 'source-over'; ckg.clearRect(0, 0, W, H);
  ckg.font = `500 ${size}px "Inter Display", Inter, sans-serif`; ckg.textAlign = align; ckg.textBaseline = 'alphabetic'; const r = rng(txt.length * 31 + Math.round(x));
  for (let k = 0; k < 3; k++) { ckg.save(); ckg.translate(x + (r() - 0.5) * size * 0.03, y + (r() - 0.5) * size * 0.03); ckg.rotate((r() - 0.5) * 0.015); ckg.fillStyle = `rgba(245,243,236,${0.55 - k * 0.12})`; ckg.fillText(txt, 0, 0); ckg.restore(); }
  const w = ckg.measureText(txt).width, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  ckg.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w * size * 0.025; i++) { ckg.fillStyle = `rgba(0,0,0,${0.4 + r() * 0.6})`; ckg.fillRect(x0 + r() * w, y - size * 0.8 + r() * size, 1 + r() * 2.5, 1 + r() * 1.5); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(CKC, 0, 0); ctx.restore();
}
