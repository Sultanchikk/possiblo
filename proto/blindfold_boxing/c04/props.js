// =================== c04..c09 shared props: hands with any finger pose, the black wrap roll, chalkboard drawings ===================
// hand(ctx, x, y, s, ang, o): Nana's hand (or anyone's: o.sleeve, o.skin) with a finger set:
//   o.pose 'open' | 'pinch' | 'point' (index out, others curled) | 'tap' (index + middle out) | 'up' (index up, for "one rule") | 'fist'
// local units: 1 ≈ hand length, x from wrist to fingertips. Returns the fingertip of the index in screen px.
const HAND_POSES = {
  open:  { f: [[0.46, -0.17, 0.42, 0.18, 0.12], [0.5, -0.05, 0.46, 0.3, 0.12], [0.49, 0.07, 0.42, 0.42, 0.115], [0.43, 0.18, 0.34, 0.55, 0.105]], th: -0.75 },
  pinch: { f: [[0.46, -0.16, 0.34, -0.9, 0.12], [0.5, -0.04, 0.3, 0.55, 0.115], [0.47, 0.08, 0.26, 1.15, 0.11], [0.4, 0.18, 0.22, 1.6, 0.1]], th: -0.55 },
  point: { f: [[0.46, -0.16, 0.5, -0.05, 0.12], [0.5, -0.02, 0.22, 1.2, 0.115], [0.47, 0.09, 0.2, 1.35, 0.11], [0.4, 0.18, 0.18, 1.6, 0.1]], th: -0.3 },
  tap:   { f: [[0.46, -0.16, 0.48, 0.0, 0.12], [0.5, -0.04, 0.46, 0.12, 0.12], [0.47, 0.09, 0.2, 1.35, 0.11], [0.4, 0.18, 0.18, 1.6, 0.1]], th: -0.3 },
  fist:  { f: [[0.46, -0.16, 0.2, 1.3, 0.12], [0.5, -0.04, 0.2, 1.35, 0.12], [0.47, 0.08, 0.19, 1.4, 0.115], [0.4, 0.18, 0.17, 1.55, 0.1]], th: 0.2 },
};
HAND_POSES.up = HAND_POSES.point;
function hand(ctx, x, y, s, ang, o = {}) {
  const HP = typeof o.pose === 'object' ? o.pose : HAND_POSES[o.pose || 'open'], fingers = HP.f, thumbA = HP.th;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (o.sleeve !== false) {
    const SLL = o.sleeveLen || 1.7, sleeve = c => { c.moveTo(-SLL, -0.44 - (SLL - 1.7) * 0.03); c.quadraticCurveTo(-1.1, -0.4, -0.58, -0.32); c.quadraticCurveTo(-0.52, 0, -0.58, 0.32); c.quadraticCurveTo(-1.1, 0.42, -SLL, 0.47 + (SLL - 1.7) * 0.03); c.closePath(); };
    const SL = o.sleeve || ['#4bb3ac', '#2f8a86', '#1c5856', '#3c9f99', '#1d5a58', 'rgba(8,46,46,.35)', 'rgba(210,255,245,.12)', 'rgba(6,36,36,.6)'];
    ctx.beginPath(); sleeve(ctx); ctx.fillStyle = grad(ctx, 0, -0.6, 0, 0.6, [[0, SL[0]], [0.45, SL[1]], [1, SL[2]]]); ctx.fill();
    ctx.save(); ctx.clip(); ctx.lineWidth = 0.022; for (let k = -6; k <= 6; k++) { ctx.strokeStyle = k % 2 ? SL[5] : SL[6]; ctx.beginPath(); ctx.moveTo(-SLL - 0.2, k * 0.1); ctx.quadraticCurveTo(-1.2, k * 0.085 - 0.02, -0.6, k * 0.07); ctx.stroke(); }
    ctx.fillStyle = grad(ctx, 0, -0.5, 0, 0.5, [[0, SL[3]], [1, SL[4]]]); ctx.fillRect(-0.8, -0.6, 0.3, 1.2);
    ctx.lineWidth = 0.02; ctx.strokeStyle = SL[7]; for (let k = 0; k < 7; k++) { const yy = -0.33 + k * 0.11; ctx.beginPath(); ctx.moveTo(-0.79, yy); ctx.lineTo(-0.56, yy * 0.95); ctx.stroke(); }
    ctx.restore(); ctx.beginPath(); sleeve(ctx); ctx.lineWidth = 0.05; ctx.strokeStyle = C.line; ctx.stroke();
  }
  const shapes = c => {
    c.beginPath(); c.moveTo(-0.62, -0.19); c.quadraticCurveTo(-0.2, -0.24, 0.1, -0.26); c.quadraticCurveTo(0.5, -0.26, 0.55, -0.02); c.quadraticCurveTo(0.52, 0.26, 0.15, 0.27); c.quadraticCurveTo(-0.2, 0.24, -0.62, 0.2); c.closePath(); c.fill(); c.stroke();
    for (const [fx, fy, L, a, w] of fingers) { c.save(); c.translate(fx, fy); c.rotate(a); c.beginPath(); c.roundRect(-0.06, -w / 2, L, w, w / 2); c.fill(); c.stroke(); c.restore(); }
    c.save(); c.translate(0.12, -0.2); c.rotate(thumbA); c.beginPath(); c.roundRect(-0.05, -0.065, 0.42, 0.13, 0.065); c.fill(); c.stroke(); c.restore();
  };
  ctx.fillStyle = C.line; ctx.strokeStyle = C.line; ctx.lineWidth = 0.09; shapes(ctx);
  ctx.fillStyle = grad(ctx, 0, -0.3, 0, 0.3, o.skin || [[0, '#3a3644'], [1, '#1d1b24']]); ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 0.001; shapes(ctx);
  ctx.lineWidth = 0.016; ctx.strokeStyle = 'rgba(8,6,12,.9)';
  for (const [fx, fy, L, a] of fingers.slice(1)) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-0.02, -0.058); ctx.lineTo(L * 0.55, -0.058); ctx.stroke(); ctx.restore(); }
  ctx.strokeStyle = 'rgba(170,150,195,.5)'; ctx.lineWidth = 0.012;
  for (const [fx, fy, L, a] of fingers) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); for (const k of [0.38, 0.7]) { if (L < 0.25 && k > 0.5) continue; ctx.beginPath(); ctx.moveTo(L * k - 0.012, -0.035); ctx.quadraticCurveTo(L * k + 0.012, 0, L * k - 0.012, 0.035); ctx.stroke(); } ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-0.3, -0.1); ctx.quadraticCurveTo(-0.05, -0.13, 0.25, -0.08); ctx.moveTo(-0.25, 0.02); ctx.quadraticCurveTo(0, 0.0, 0.3, 0.06); ctx.lineWidth = 0.014; ctx.strokeStyle = 'rgba(150,135,175,.35)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.5, -0.2); ctx.quadraticCurveTo(0.1, -0.27, 0.46, -0.2); ctx.lineWidth = 0.03; ctx.strokeStyle = o.rim || 'rgba(255,180,130,.55)'; ctx.stroke();
  const f0 = fingers[0], tip = P(f0[0] + Math.cos(f0[3]) * (f0[2] - 0.06), f0[1] + Math.sin(f0[3]) * (f0[2] - 0.06));
  const m = ctx.getTransform(); ctx.restore();
  return P(m.a * tip.x + m.c * tip.y + m.e, m.b * tip.x + m.d * tip.y + m.f);
}
// a boy's fist resting on his knee, seen close (insert): black skin, four knuckles, creases; open 0..1 spreads the fingers
function kidFist(ctx, x, y, s, ang, open = 0, o = {}) {   // side view of a loose boy's fist resting on his knee: back of the hand, curled fingers, thumb on top
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const palm = c => { c.moveTo(-0.3, -0.22); c.quadraticCurveTo(-0.05, -0.3, 0.22, -0.27); c.quadraticCurveTo(0.42, -0.25, 0.44, -0.08); c.lineTo(0.4, 0.2); c.quadraticCurveTo(0.1, 0.3, -0.3, 0.26); c.closePath(); };
  const fingers = c => { for (let i = 0; i < 4; i++) { const cy = -0.17 + i * 0.12; c.beginPath(); c.ellipse(0.44 - i * 0.015, cy, 0.11, 0.065, 0.15, 0, 7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0.32, -0.19, 0.2, 0.065, -0.25, 0, 7); c.fill(); c.stroke(); };   // the thumb across the top
  const both = c => { c.beginPath(); palm(c); c.fill(); c.stroke(); fingers(c); };
  ctx.fillStyle = C.line; ctx.strokeStyle = C.line; ctx.lineWidth = 0.07; both(ctx);
  ctx.fillStyle = grad(ctx, 0, -0.3, 0, 0.3, [[0, '#3e3a48'], [1, '#17151d']]); ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 0.001; both(ctx);
  ctx.lineWidth = 0.016; ctx.strokeStyle = 'rgba(8,6,12,.9)'; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0.36, -0.17 + i * 0.12 - 0.06); ctx.lineTo(0.52, -0.17 + i * 0.12 - 0.065); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,196,150,.55)'; ctx.lineWidth = 0.02; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0.44 - i * 0.015, -0.17 + i * 0.12, 0.08, -1.9, -0.5); ctx.stroke(); }   // knuckle highlights
  ctx.strokeStyle = 'rgba(150,135,175,.35)'; ctx.lineWidth = 0.012; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-0.45, -0.12 + i * 0.1); ctx.quadraticCurveTo(-0.05, -0.16 + i * 0.12, 0.28, -0.12 + i * 0.12); ctx.stroke(); }   // tendons
  ctx.beginPath(); ctx.moveTo(-0.6, -0.2); ctx.quadraticCurveTo(-0.1, -0.31, 0.3, -0.27); ctx.lineWidth = 0.03; ctx.strokeStyle = o.rim || 'rgba(255,200,150,.6)'; ctx.stroke();
  // purple hoodie cuff over the wrist
  ctx.beginPath(); ctx.roundRect(-0.62, -0.31, 0.38, 0.62, 0.08); ctx.fillStyle = '#5a33a8'; ctx.fill(); ctx.lineWidth = 0.04; ctx.strokeStyle = C.line; ctx.stroke();
  ctx.lineWidth = 0.012; ctx.strokeStyle = 'rgba(20,6,50,.6)'; for (let k = 0; k < 6; k++) line2(ctx, -0.57 + k * 0.055, -0.27, -0.57 + k * 0.055, 0.27);
  ctx.restore();
}
// the black wrap as a strip of cloth between two points (sagging, with a soft fold line); w in px
function clothStrip(ctx, a, b, sag, w, t = 0) {
  const n = 16, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(P(lerp(a.x, b.x, u) + Math.sin(u * 7 + t * 3) * 3, lerp(a.y, b.y, u) + sag * 4 * u * (1 - u))); }
  ctx.save(); ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); wl(ctx, w + 6, '#050407'); ctx.stroke(); wl(ctx, w, '#2a2532'); ctx.stroke();
  ctx.translate(0, -w * 0.28); wl(ctx, w * 0.14, 'rgba(255,190,140,.5)'); ctx.stroke(); ctx.translate(0, w * 0.45); wl(ctx, w * 0.08, 'rgba(110,100,130,.45)'); ctx.stroke();
  ctx.restore();
}
function wrapRoll(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 1.05, 0, 0, 7); ctx.fillStyle = '#2a2632'; ctx.fill(); wl(ctx, r * 0.12, '#050407'); ctx.stroke();
  wl(ctx, r * 0.05, 'rgba(120,105,140,.45)'); for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.arc(0, 0, r * k / 5.2, 0, 7); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.3, r * 0.75, 3.4, 4.9); wl(ctx, r * 0.1, 'rgba(255,190,140,.7)'); ctx.stroke();
  ctx.restore();
}
// ---------------------------------------------------------------- chalkboard
const BOARD = {};
function chalkBoard(ctx, t, o = {}) {   // a real slate blackboard: eraser swirls, ghost of old writing, wooden frame and chalk tray at the bottom
  if (!BOARD.c) { const c = document.createElement('canvas'); c.width = W + 400; c.height = H + 400; const x = c.getContext('2d'), r = rng(2008); x.translate(200, 200);
    x.fillStyle = '#16211d'; x.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 26; i++) { const y = r() * H, x0 = r() * W; x.fillStyle = `rgba(200,210,205,${0.012 + r() * 0.02})`; x.beginPath(); x.ellipse(x0, y, 300 + r() * 500, 18 + r() * 30, (r() - 0.5) * 0.08, 0, 7); x.fill(); }   // eraser smudges, horizontal
    for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(230,235,230,${r() * 0.05})`; x.fillRect(r() * W, r() * H, 1 + r() * 2, 1); }
    // frame + tray
    x.fillStyle = '#5a3a22'; x.fillRect(-200, H - 60, W + 400, 260); x.fillStyle = '#7a5232'; x.fillRect(-200, H - 60, W + 400, 14); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-200, H - 46, W + 400, 10);
    BOARD.c = c; }
  const z = o.z ?? 1; ctx.setTransform(z, 0, 0, z, 960 * (1 - z) + (o.dx || 0), 540 * (1 - z) + (o.dy || 0)); ctx.drawImage(BOARD.c, -200, -200);
  ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createRadialGradient(960, 520, 300, 960, 540, 1200); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(2,6,6,.6)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
}
// chalk stick figure (head + band over the eyes + body + arms + legs); upto 0..1 draws it on; band 0..1 the blindfold
function chalkStick(ctx, x, y, s, upto, seed, band = 1) {
  const head = chalkArc(x, y - s * 0.82, s * 0.12, -Math.PI / 2, Math.PI * 1.5, 18);
  const parts = [head, [P(x, y - s * 0.7), P(x + s * 0.01, y - s * 0.32)], [P(x - s * 0.17, y - s * 0.5), P(x, y - s * 0.62), P(x + s * 0.17, y - s * 0.48)], [P(x - s * 0.12, y), P(x + s * 0.01, y - s * 0.32), P(x + s * 0.13, y)]];
  parts.forEach((p, i) => chalk(ctx, p, seg(upto, i / 4, (i + 1) / 4), Math.max(3, s * 0.03), seed * 10 + i));
  if (band > 0 && upto >= 1) { const by = y - s * 0.84; chalk(ctx, [P(x - s * 0.14, by), P(x + s * 0.15, by - s * 0.01)], band, s * 0.06, seed * 10 + 7); chalk(ctx, [P(x - s * 0.14, by), P(x - s * 0.22, by + s * 0.05)], band, s * 0.025, seed * 10 + 8); }
}
// chalk brain in side view: front (left) with an eye, the visual cortex at the back (right) that glows; fingertip + touch line
// k = { draw 0..1, eye 0..1, touch 0..1 (line from the finger dot to the back), glow 0..1, ear 0..1 (line from the ear) }
function chalkBrain(ctx, cx, cy, s, k = {}) {
  const P2 = (x, y) => P(cx + x * s, cy + y * s);
  const outline = [[-0.95, 0.15], [-1.0, -0.2], [-0.85, -0.55], [-0.5, -0.8], [0.0, -0.88], [0.45, -0.78], [0.8, -0.52], [0.98, -0.15], [0.92, 0.18], [0.7, 0.34], [0.35, 0.36], [0.1, 0.5], [-0.25, 0.42], [-0.6, 0.4], [-0.9, 0.3], [-0.95, 0.15]].map(([x, y]) => P2(x, y)); const outlineS = smooth(outline);
  const cereb = [[0.62, 0.36], [0.82, 0.38], [0.95, 0.5], [0.8, 0.62], [0.55, 0.58], [0.45, 0.45]].map(([x, y]) => P2(x, y));
  const stem = [[0.32, 0.4], [0.3, 0.75], [0.18, 0.95]].map(([x, y]) => P2(x, y)), stem2 = [[0.12, 0.5], [0.1, 0.78], [0.02, 0.95]].map(([x, y]) => P2(x, y));
  const gyri = [[[-0.7, -0.4], [-0.5, -0.5], [-0.35, -0.35], [-0.15, -0.55], [0.05, -0.4]], [[-0.75, 0.0], [-0.55, -0.1], [-0.4, 0.05], [-0.2, -0.12], [0.0, 0.02], [0.2, -0.15]], [[0.1, -0.62], [0.3, -0.5], [0.45, -0.62], [0.62, -0.4]], [[0.3, -0.2], [0.5, -0.05], [0.7, -0.2], [0.82, 0.0]], [[-0.5, 0.25], [-0.25, 0.15], [0.0, 0.28], [0.25, 0.18]]].map(l => l.map(([x, y]) => P2(x, y)));
  const sulcus = [[-0.05, -0.85], [0.05, -0.55], [-0.02, -0.25], [0.08, 0.05]].map(([x, y]) => P2(x, y));
  const d = k.draw ?? 1;
  chalk(ctx, outlineS, seg(d, 0, 0.45), 6, 61); chalk(ctx, smooth(cereb), seg(d, 0.4, 0.55), 5, 62); chalk(ctx, stem, seg(d, 0.5, 0.6), 5, 63); chalk(ctx, stem2, seg(d, 0.5, 0.6), 5, 64);
  gyri.forEach((l, i) => chalk(ctx, smooth(l), seg(d, 0.55 + i * 0.06, 0.65 + i * 0.06), 3.5, 70 + i, 0.75)); chalk(ctx, smooth(sulcus), seg(d, 0.85, 1), 4, 79, 0.8);
  // the visual cortex at the back: a hatched patch that can glow
  const vc = P2(0.78, -0.12);
  if (d >= 1) { const hat = []; for (let i = 0; i < 7; i++) hat.push([P2(0.62 + i * 0.045, -0.36 + i * 0.02), P2(0.66 + i * 0.045, 0.1 - i * 0.03)]); hat.forEach((l, i) => chalk(ctx, l, seg(k.vc ?? 1, i / 7, (i + 1) / 7), 3, 90 + i, 0.6)); }
  if (k.glow > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(vc.x, vc.y, 0, vc.x, vc.y, s * 0.6); gr.addColorStop(0, `rgba(190,150,255,${0.75 * k.glow})`); gr.addColorStop(0.4, `rgba(150,110,255,${0.35 * k.glow})`); gr.addColorStop(1, 'rgba(120,80,255,0)'); ctx.fillStyle = gr; ctx.fillRect(vc.x - s, vc.y - s, s * 2, s * 2); ctx.restore(); }
  // eye at the front (outside the skull outline) with a dotted line to the back (the usual road)
  if (k.eye > 0) { const e = P2(-1.25, -0.12); chalk(ctx, chalkArc(e.x, e.y, s * 0.13, -Math.PI / 2, Math.PI * 1.5, 20), k.eye, 4, 81); chalk(ctx, chalkArc(e.x + s * 0.04, e.y, s * 0.05, -Math.PI / 2, Math.PI * 1.5, 12), k.eye, 4, 82);
    if (k.eyeX) { chalk(ctx, [P(e.x - s * 0.18, e.y - s * 0.18), P(e.x + s * 0.18, e.y + s * 0.18)], k.eyeX, 7, 83); chalk(ctx, [P(e.x + s * 0.18, e.y - s * 0.18), P(e.x - s * 0.18, e.y + s * 0.18)], k.eyeX, 7, 84); } }
  if (k.touch > 0) { const f = P2(-0.35, 1.18);
    chalk(ctx, smooth([P(f.x - s * 0.03, f.y + s * 0.02), P(f.x - s * 0.035, f.y - s * 0.12), P(f.x, f.y - s * 0.16), P(f.x + s * 0.035, f.y - s * 0.12), P(f.x + s * 0.03, f.y + s * 0.03), P(f.x + s * 0.13, f.y + s * 0.02), P(f.x + s * 0.15, f.y + s * 0.1), P(f.x + s * 0.12, f.y + s * 0.24), P(f.x - s * 0.08, f.y + s * 0.26), P(f.x - s * 0.1, f.y + s * 0.1), P(f.x - s * 0.03, f.y + s * 0.02)]), 1, 5, 85);
    for (const dx of [0.05, 0.09]) chalk(ctx, [P(f.x + s * dx, f.y + s * 0.04), P(f.x + s * dx, f.y + s * 0.1)], 1, 3, Math.round(86 + dx * 100));
    const path = [P(f.x, f.y - s * 0.17), P2(-0.25, 0.7), P2(0.15, 0.3), P2(0.45, 0.05), vc]; chalk(ctx, path, k.touch, 5, 88, 1, true); }
  if (k.ear > 0) { const e = P2(0.15, 0.95); chalk(ctx, [P(e.x - s * 0.08, e.y), P(e.x, e.y - s * 0.12), P(e.x + s * 0.08, e.y), P(e.x, e.y + s * 0.1)], 1, 5, 89);
    const path = [P(e.x, e.y - s * 0.12), P2(0.3, 0.55), P2(0.5, 0.2), vc]; chalk(ctx, path, k.ear, 5, 91, 1, true); }
  return { vc };
}
