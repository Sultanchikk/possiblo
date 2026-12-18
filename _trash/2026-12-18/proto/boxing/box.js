// =================== BOXING: Kirito vs Dex, epic 10 s ===================
// ---- rig add-ons: gloves + blindfold ----
const GLOVES = {
  kirito: { base: '#f3f0f7', sh: '#b9b0c9', rim: '#ffd9c2', cuff: '#6b40c9', lace: '#2c1760' },
  dex:    { base: '#d8283a', sh: '#8e1022', rim: '#ffb0a0', cuff: '#1d1a26', lace: '#f3f0f7' },
};
function glove(ctx, fc, fu, o, back, kind) {
  const G = GLOVES[kind]; const ang = Math.atan2(fu.y, fu.x);
  ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(ang);
  const cuff = c => c.roundRect(-0.062, -0.03, 0.036, 0.06, 0.01);
  part(ctx, cuff, o, G.cuff, C.line, G.rim, 0.012, 0.004);
  wl(ctx, 0.003, G.lace); line2(ctx, -0.05, -0.02, -0.04, 0.02); line2(ctx, -0.04, -0.02, -0.05, 0.02);
  const body = c => { c.moveTo(-0.03, -0.036); c.bezierCurveTo(0.0, -0.058, 0.05, -0.05, 0.056, -0.008); c.bezierCurveTo(0.06, 0.036, 0.02, 0.05, -0.008, 0.046); c.bezierCurveTo(-0.03, 0.044, -0.036, 0.02, -0.03, -0.036); c.closePath(); };
  part(ctx, body, o, back ? G.sh : G.base, G.sh, G.rim, 0.026, 0.008);
  const thumb = c => c.ellipse(0.0, 0.034, 0.022, 0.013, 0.25, 0, 7);
  part(ctx, thumb, o * 0.8, back ? G.sh : G.base, G.sh, G.rim, 0.01, 0.004);
  ctx.beginPath(); ctx.ellipse(0.022, -0.03, 0.018, 0.007, 0.2, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  wl(ctx, 0.004, 'rgba(0,0,0,.35)'); ctx.beginPath(); ctx.arc(0.012, 0.0, 0.03, -1.0, 0.9); ctx.stroke();
  ctx.restore();
}
function blindfold(ctx, R, t, o, flap = 1) {
  const y0 = EY - 0.036, y1 = EY + 0.034;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
  const band = c => { c.moveTo(-R * 1.1, y0 + 0.012); c.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); c.lineTo(R * 1.1, y1 + 0.006); c.quadraticCurveTo(0, y1 + 0.02, -R * 1.1, y1 + 0.006); c.closePath(); };
  ctx.beginPath(); band(ctx); ctx.fillStyle = '#17141d'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx); ctx.clip();
  ctx.fillStyle = 'rgba(255,158,99,.55)'; ctx.fillRect(R * 0.86, y0 - 0.02, 0.03, 0.1);
  wl(ctx, 0.0035, 'rgba(120,100,150,.5)'); for (const k of [0.3, 0.62]) { ctx.beginPath(); ctx.moveTo(-R, lerp(y0, y1, k) + 0.01); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.006, R, lerp(y0, y1, k) + 0.01); ctx.stroke(); }
  ctx.restore(); ctx.restore();
  ctx.beginPath(); band(ctx); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0 + 0.012); ctx.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); wl(ctx, o * 0.8, C.line); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y1 + 0.006); ctx.quadraticCurveTo(0, y1 + 0.02, R * 1.1, y1 + 0.006); ctx.stroke(); ctx.restore();
  // knot + two tails at the back of the head (screen left), flowing back
  const kx = -R * 0.97, ky = (y0 + y1) / 2;
  for (const [len, ph, dy] of [[0.26, 0, -0.01], [0.21, 1.7, 0.03]]) {
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(P(kx - u * len, ky + dy * u * 3 + u * 0.03 + Math.sin(t * 9 * flap + ph - u * 5) * 0.022 * u * flap)); }
    const tail = c => { const L = [], Rr = []; pts.forEach((q, i) => { const w = lerp(0.022, 0.012, i / 10); L.push(P(q.x, q.y - w / 2)); Rr.push(P(q.x, q.y + w / 2)); }); c.moveTo(L[0].x, L[0].y); L.forEach(q => c.lineTo(q.x, q.y)); c.lineTo(pts[10].x - 0.008, pts[10].y + 0.004); for (let i = Rr.length - 1; i >= 0; i--) c.lineTo(Rr[i].x, Rr[i].y); c.closePath(); };
    part(ctx, tail, o * 0.9, '#1d1a24', '#0b0a0e', '#ff9e63', 0.008, 0.004);
  }
  const knot = c => c.ellipse(kx + 0.004, ky, 0.02, 0.026, 0.3, 0, 7); part(ctx, knot, o * 0.9, '#1d1a24', '#0b0a0e', '#ff9e63', 0.01, 0.004);
}
function withPalette(over, fn) { const keep = {}; for (const k in over) { keep[k] = C[k]; C[k] = over[k]; } try { return fn(); } finally { Object.assign(C, keep); } }
const DEX_PAL = { hood: '#2a2733', hoodSh: '#16141c', hoodRim: '#ff8a6a', hoodRib: '#d8283a', hoodLine: 'rgba(0,0,0,.6)', hoodHi: 'rgba(255,140,140,.35)', hoodPocket: '#24212c', hoodIn: '#0c0b10', jean: '#8e1022', jeanSh: '#5a0a16', jeanRim: '#ff9a8a', shoe: '#2a2733', shoeSh: '#16141c', sole: '#d8283a' };

// ---- set ----
const CROWD = (() => { const r = rng(909), o = []; for (let row = 0; row < 5; row++) for (let i = 0; i < 46; i++) o.push({ x: -260 + i * 54 + r() * 30 + (row % 2) * 27, row, s: 0.8 + r() * 0.35, ph: r() * 7, hue: r(), sign: r() < 0.06 }); return o; })();
const FLASHES = (() => { const r = rng(77); return Array.from({ length: 40 }, () => ({ x: -100 + r() * 2100, y: 330 + r() * 330, t: r() * 10.5, s: 0.6 + r() * 0.8 })); })();
function camSet(ctx, f) {
  const z = 1 + (CAM.z - 1) * f, cx = 960 + (CAM.x - 960) * f, cy = 540 + (CAM.y - 540) * f;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(960 + CAM.sx * f, 540 + CAM.sy * f); ctx.rotate(CAM.rot || 0); ctx.scale(z, z); ctx.translate(-cx, -cy);
}
function arenaBG(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#07060d'); gr.addColorStop(0.55, '#1a1230'); gr.addColorStop(1, '#2a1a3a'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.25);
  // rig of lamps
  wl(ctx, 10, '#0d0b14'); line2(ctx, -400, 120, 2400, 120);
  for (let i = 0; i < 9; i++) { const x = 0 + i * 240; ctx.save(); ctx.shadowColor = '#ffd9a0'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.ellipse(x, 140, 34, 14, 0, 0, 7); ctx.fillStyle = '#fff2d8'; ctx.fill(); ctx.restore(); }
  camSet(ctx, 0.45);
  // crowd: 5 rows, farther = darker and smaller
  for (let row = 4; row >= 0; row--) {
    const y = 700 - row * 62, sc = 1 - row * 0.1, dark = row / 5;
    for (const p of CROWD) if (p.row === row) {
      const bob = Math.sin(t * 3 + p.ph) * 3 * (t > T_HIT ? 3 : 1);
      const x = p.x, hy = y - 74 * sc * p.s + bob;
      ctx.beginPath(); ctx.ellipse(x, y + 10, 30 * sc * p.s, 34 * sc * p.s, 0, Math.PI, 0); ctx.fillStyle = `hsl(${260 + p.hue * 60},${25 - dark * 10}%,${16 - dark * 8}%)`; ctx.fill();
      ctx.beginPath(); ctx.arc(x, hy + 14 * sc, 17 * sc * p.s, 0, 7); ctx.fillStyle = `hsl(260,15%,${10 - dark * 5}%)`; ctx.fill();
      ctx.beginPath(); ctx.arc(x + 3, hy + 12 * sc, 17 * sc * p.s, -1.1, 0.4); ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(255,170,120,.35)'; ctx.stroke();
      if (t > T_HIT + 0.2 && p.hue > 0.6) { const a = ss(seg(t, T_HIT + 0.2, T_HIT + 0.6)); wl(ctx, 7 * sc, `hsl(260,15%,${12 - dark * 5}%)`); line2(ctx, x + 12, y - 10, x + 22, y - 10 - 60 * a * sc); }
      if (p.sign) { ctx.fillStyle = '#f2c531'; ctx.fillRect(x - 22, hy - 30, 44, 24); }
    }
  }
  // camera flashes
  for (const f of FLASHES) { const k = (t - f.t); const rate = t > T_HIT ? 1 : 0.4; if (k > 0 && k < 0.12 && (f.s < 0.6 + rate)) { const a = 1 - k / 0.12; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 60 * f.s); rg.addColorStop(0, `rgba(255,255,255,${a})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(f.x - 70, f.y - 70, 140, 140); star4(ctx, f.x, f.y, 26 * f.s * a, `rgba(255,255,255,${a})`); ctx.restore(); } }
  // haze over the crowd
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const hz = ctx.createLinearGradient(0, 300, 0, 800); hz.addColorStop(0, 'rgba(80,50,110,0)'); hz.addColorStop(1, 'rgba(110,70,140,.35)'); ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);
}
function ropes(ctx, y0, x0, x1, bowAt, bow, tau) {
  const cols = ['#d8283a', '#f3f0f7', '#3d5bd8'];
  for (let i = 0; i < 3; i++) {
    const y = y0 - i * 0.2 * SK;
    ctx.beginPath(); ctx.moveTo(x0, y);
    if (bow) ctx.quadraticCurveTo(bowAt, y + bow * (0.5 + i * 0.25) * 0.4, x1, y); else ctx.lineTo(x1, y);
    wl(ctx, 13, C.line); ctx.stroke(); wl(ctx, 7, cols[i]); ctx.stroke(); wl(ctx, 2, 'rgba(255,255,255,.5)'); ctx.save(); ctx.translate(0, -2); ctx.stroke(); ctx.restore();
  }
}
function post(ctx, x, yb, h, w) {
  const pp = c => c.roundRect(x - w / 2, yb - h, w, h, 6); ctx.beginPath(); pp(ctx); ctx.fillStyle = '#c8ccd6'; ctx.fill(); wl(ctx, 5, C.line); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - w / 2, yb - h, w * 0.35, h);
  for (let i = 0; i < 3; i++) { const y = yb - 0.2 * SK * (i + 0.9); ctx.beginPath(); ctx.roundRect(x - w / 2 - 6, y - 16, w + 12, 30, 8); ctx.fillStyle = '#d8283a'; ctx.fill(); wl(ctx, 4, C.line); ctx.stroke(); }
}
function ring(ctx, t, tau) {
  camSet(ctx, 0.85);
  // back ropes + posts
  post(ctx, 180, 780, 330, 34); post(ctx, 1700, 780, 330, 34);
  ropes(ctx, 780 - 0.38 * SK * 0.75, 180, 1700, 0, 0, tau);
  camSet(ctx, 1);
  // floor canvas
  ctx.beginPath(); ctx.moveTo(-600, 790); ctx.lineTo(2600, 790); ctx.lineTo(2600, 1500); ctx.lineTo(-600, 1500); ctx.closePath();
  const fg = ctx.createLinearGradient(0, 790, 0, 1100); fg.addColorStop(0, '#6d6a86'); fg.addColorStop(1, '#a9a3bd'); ctx.fillStyle = fg; ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.18; const r = rng(31); for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.ellipse(r() * 2200 - 100, 800 + r() * 300, 10 + r() * 50, 2 + r() * 5, 0, 0, 7); ctx.fillStyle = r() < 0.5 ? '#3c3850' : '#d9d3ea'; ctx.fill(); } ctx.restore();
  // center logo
  ctx.save(); ctx.translate(980, 930); ctx.scale(1, 0.22); ctx.beginPath(); ctx.arc(0, 0, 230, 0, 7); ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(107,64,201,.45)'; ctx.stroke(); ctx.font = 'bold 150px -apple-system, Helvetica'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(107,64,201,.35)'; ctx.fillText('P', 0, 55); ctx.restore();
  // spotlight pool
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sp = ctx.createRadialGradient(1000, 900, 20, 1000, 900, 620); sp.addColorStop(0, 'rgba(255,220,180,.35)'); sp.addColorStop(1, 'rgba(255,220,180,0)'); ctx.fillStyle = sp; ctx.save(); ctx.translate(1000, 900); ctx.scale(1, 0.3); ctx.translate(-1000, -900); ctx.fillRect(300, 300, 1400, 1200); ctx.restore(); ctx.restore();
  // side ropes on the right (Dex hits these)
  const bw = ropeBow(tau);
  ctx.save(); for (let i = 0; i < 3; i++) { const yb = 790 - 0.3 * SK * 0.75 - i * 0.2 * SK * 0.8; const x0 = 1700, y0 = yb, x1 = 2300, y1 = yb + 520; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(lerp(x0, x1, 0.25) + bw, lerp(y0, y1, 0.25), x1, y1); wl(ctx, 13, C.line); ctx.stroke(); wl(ctx, 7, ['#d8283a', '#f3f0f7', '#3d5bd8'][i]); ctx.stroke(); } ctx.restore();
}
function beams(ctx, t) {
  camSet(ctx, 0.5); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, w, a] of [[1000, 520, 0.12], [760, 260, 0.06], [1260, 260, 0.06]]) {
    const bg = ctx.createLinearGradient(0, 100, 0, 950); bg.addColorStop(0, `rgba(255,230,190,${a})`); bg.addColorStop(1, 'rgba(255,230,190,0)'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(x - 40, 100); ctx.lineTo(x + 40, 100); ctx.lineTo(x + w, 1000); ctx.lineTo(x - w, 1000); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // dust motes in the beam
  camSet(ctx, 0.9); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(5);
  for (let i = 0; i < 70; i++) { const x = 600 + r() * 800 + Math.sin(t * 0.7 + i) * 20, y = ((r() * 900 + t * (8 + r() * 14)) % 900) + 100; ctx.beginPath(); ctx.arc(x, y, 1 + r() * 2.2, 0, 7); ctx.fillStyle = `rgba(255,235,200,${0.25 + r() * 0.3})`; ctx.fill(); }
  ctx.restore();
}
function frontRope(ctx) { camSet(ctx, 1.25); ctx.save(); ctx.filter = 'blur(6px)'; wl(ctx, 30, '#0c0a12'); line2(ctx, -800, 1075, 2800, 1060); wl(ctx, 16, '#8e1022'); line2(ctx, -800, 1072, 2800, 1057); ctx.restore(); }

function smear(ctx, fn, tau, span, col, w) {
  camSet(ctx, 1); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) { const a = fn(tau - span * i / 12), b = fn(tau - span * (i + 1) / 12); ctx.globalAlpha = (1 - i / 12) * 0.55; wl(ctx, w * (1 - i / 14), col); line2(ctx, a.x, a.y, b.x, b.y); }
  ctx.restore();
}
function speedLines(ctx, cx, cy, amt, seed, t) {
  if (amt <= 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); const r = rng(seed + Math.floor(t * 15));
  ctx.save(); ctx.globalAlpha = amt;
  for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, r0 = 380 + r() * 300, r1 = r0 + 300 + r() * 600; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a - 0.004) * r1, cy + Math.sin(a - 0.004) * r1); ctx.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a + 0.004) * r1, cy + Math.sin(a + 0.004) * r1); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
  ctx.restore();
}
// sweat / spit spray after the hit (story time)
const SPRAY = (() => { const r = rng(4242); return Array.from({ length: 34 }, () => ({ vx: 150 + r() * 900, vy: -650 + r() * 600, s: 1.5 + r() * 4, k: r() })); })();
function spray(ctx, tau, at) {
  const k = tau - TAU_HIT; if (k < 0 || k > 1.6) return; camSet(ctx, 1);
  for (const d of SPRAY) { const x = at.x + d.vx * k, y = at.y + d.vy * k + 700 * k * k; ctx.beginPath(); ctx.ellipse(x, y, d.s * 1.6, d.s, Math.atan2(d.vy + 1400 * k, d.vx), 0, 7); ctx.fillStyle = `rgba(200,235,255,${0.9 * (1 - k / 1.6)})`; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(20,30,60,.5)'; ctx.stroke(); }
}
function impactFX(ctx, t, at) {
  const k = t - T_HIT; if (k < 0 || k > 2.2) return; camSet(ctx, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  // shockwave rings
  for (const [d, col] of [[0, '255,240,210'], [0.12, '170,140,255']]) { const kk = k - d; if (kk < 0) continue; const R = 40 + kk * 900 * (1 - Math.min(kk, 1) * 0.4), a = Math.max(0, 1 - kk / 0.9); ctx.save(); ctx.translate(at.x, at.y); ctx.scale(1, 0.62); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); wl(ctx, 26 * a + 2, `rgba(${col},${a * 0.8})`); ctx.stroke(); ctx.restore(); }
  // spark spikes
  const r = rng(99); const a0 = Math.max(0, 1 - k / 0.5);
  for (let i = 0; i < 22; i++) { const a = -Math.PI * 0.5 + (r() - 0.5) * 3.2, L = (90 + r() * 260) * (0.4 + k * 2.2); const w = (4 + r() * 8) * a0; if (w <= 0) continue; ctx.beginPath(); ctx.moveTo(at.x + Math.cos(a + 0.05) * L * 0.25, at.y + Math.sin(a + 0.05) * L * 0.25); ctx.lineTo(at.x + Math.cos(a) * L, at.y + Math.sin(a) * L); ctx.lineTo(at.x + Math.cos(a - 0.05) * L * 0.25, at.y + Math.sin(a - 0.05) * L * 0.25); ctx.closePath(); ctx.fillStyle = `rgba(255,${200 + r() * 55},${150 + r() * 80},${a0})`; ctx.fill(); }
  const fl = ctx.createRadialGradient(at.x, at.y, 0, at.x, at.y, 260); fl.addColorStop(0, `rgba(255,250,235,${a0})`); fl.addColorStop(1, 'rgba(255,200,150,0)'); ctx.fillStyle = fl; ctx.fillRect(at.x - 300, at.y - 300, 600, 600);
  ctx.restore();
}

// =================== choreography v2: pose-to-pose like the reference ===================
// Rules taken from the reference (bar swing, gate shove, javelin throw):
// long slow wind-up drift -> 2-frame strike -> 1 flash frame -> long hold where only debris moves;
// the hero barely moves; speed is sold by an insert with wind streaks; static camera with slight drift;
// a thrown body flies straight as a plank over a streaked background.
const FL = 900, SK = 400, SD = 460, KX = 820, DX0 = KX + 0.72 * SK;
const X_R = 1560;                 // Dex's feet when his back meets the side ropes
const T_HOOK = 3.5, T_HIT = 5.62, TAU_HIT = T_HIT;
const T_FLY = 6.6, T_ROPE = 7.25, T_FLOOR = 7.85;
const F1 = 1 / 30;

// ---- keyframes: [time, {params}, ease]; ease of the segment that ARRIVES at the key ----
const EASE = { io: eio, out: t => 1 - (1 - t) ** 3, in: t => t * t * t, lin: t => t, back: backOut,
  snap: t => clamp(t * 1.0, 0, 1), hold: t => (t >= 1 ? 1 : 0) };
function keyed(t, K) {
  if (t <= K[0][0]) return { ...K[0][1] };
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) {
    const [a, A] = K[i - 1], [b, B, e] = K[i]; const u = EASE[e || 'io'](clamp((t - a) / (b - a), 0, 1));
    const o = { ...A }; for (const k in B) o[k] = k in A ? lerp(A[k], B[k], u) : B[k]; return o;
  }
  return { ...K.at(-1)[1] };
}
const toPose = (q, extra) => fitLegs(toPose0(q, extra), 0.97, false);
const toPose0 = (q, extra) => Object.assign({
  hip: P(q.hx, q.hy), lean: q.lean, footF: P(q.fFx, q.fFy ?? 0), footB: P(q.fBx, q.fBy ?? 0),
  handF: P(q.hFx, q.hFy), handB: P(q.hBx, q.hBy), headTilt: q.tilt ?? 0, headDy: q.dy ?? 0, angF: q.angF ?? 0, angB: q.angB ?? 0 }, extra);

// Kirito: stoic. Breath only, then two snaps (duck, uppercut).
const KG = { hx: 0, hy: -0.4, lean: 0.05, fFx: -0.17, fBx: 0.17, hFx: 0.15, hFy: -0.79, hBx: 0.24, hBy: -0.88, tilt: 0, dy: 0, angF: 0 };
const KD = { hx: -0.03, hy: -0.25, lean: 0.3, fFx: -0.2, fBx: 0.17, hFx: 0.17, hFy: -0.6, hBx: 0.23, hBy: -0.69, tilt: 0.1, dy: 0.05, angF: 0 };
const KC = { ...KD, hy: -0.25, hFx: 0.04, hFy: -0.36, tilt: 0.06 };
const KU = { hx: 0.14, hy: -0.46, lean: 0.18, fFx: -0.04, fBx: 0.12, hFx: 0.38, hFy: -0.97, hBx: 0.22, hBy: -0.72, tilt: -0.12, dy: 0, angF: -0.4 };
const KR = { ...KU, hFx: 0.12, hFy: -0.46, hBx: 0.2, hBy: -0.5, tilt: 0.02, angF: 0, lean: 0.08, hy: -0.44 };
const K_KEYS = [[0, KG], [T_HOOK - F1, KG], [T_HOOK + F1, KD, 'out'], [4.4, KD], [4.75, KC, 'io'], [5.55, KC], [T_HIT, KU, 'out'], [6.4, KU], [7.0, KR, 'io']];
function poseKkeys(t) {
  const q = keyed(t, K_KEYS);
  const br = Math.sin(t * 2.2) * 0.004 * (t < T_HOOK ? 1 : 0.5); q.hy += br; q.hFy += br; q.hBy += br;
  const up = t >= T_HIT - F1;
  const emo = t < 5.0 ? 'calm' : 'smug';   // stoic: no anger even while ducking
  return toPose(q, { faceFn: faceRubber, emo, plaster: 'cheekStars', gloves: 'kirito', blindfold: true, noContact: true,
    armFOver: t < 9.3, armBOver: t < 9.3, sway: Math.sin(t * 3) * 0.2 });
}

// Dex: cocky bounce, slow wind-up drift, 2-frame hook, holds the miss, snaps back on the hit.
const DG = { hx: 0, hy: -0.4, lean: 0.06, fFx: -0.18, fBx: 0.18, hFx: 0.15, hFy: -0.79, hBx: 0.24, hBy: -0.88, tilt: 0 };
const DJ = { ...DG, hBx: 0.42, hBy: -0.86, lean: 0.12 };
const DW0 = { ...DG, hx: -0.03, lean: 0.0, hFx: 0.14, hFy: -0.8, hBx: 0.08, hBy: -0.62, tilt: 0.03 };
const DW = { ...DG, hx: -0.07, hy: -0.37, lean: -0.05, fBx: 0.2, hFx: 0.12, hFy: -0.8, hBx: -0.02, hBy: -0.56, tilt: 0.07 };
const DH = { hx: 0.24, hy: -0.4, lean: 0.32, fFx: -0.1, fBx: 0.36, hFx: 0.3, hFy: -0.82, hBx: 0.6, hBy: -0.84, tilt: -0.05 };
const DX = { ...DH, hx: 0.27, hy: -0.42, lean: -0.34, tilt: -0.42, hFx: -0.12, hFy: -0.62, hBx: -0.04, hBy: -0.66, fBx: 0.36 };
const DF = { hx: 0.0, hy: -0.45, lean: -0.12, fFx: 0.06, fFy: -0.02, fBx: 0.16, fBy: -0.04, hFx: -0.1, hFy: -0.5, hBx: -0.02, hBy: -0.56, tilt: -0.3 };
const DL = { hx: 0.0, hy: -0.45, lean: 0.12, fFx: -0.04, fBx: 0.08, hFx: 0.3, hFy: -0.6, hBx: 0.36, hBy: -0.55, tilt: 0.25 };
const D_KEYS = [[0, DG], [0.9, DG], [1.0, DJ, 'out'], [1.25, DJ], [1.45, DG, 'io'], [1.7, DW0, 'io'], [2.95, DW, 'io'], [T_HOOK - F1, DW, 'lin'],
  [T_HOOK + F1, DH, 'out'], [T_HIT - F1, DH], [T_HIT + F1, DX, 'out'], [T_FLY, DX], [T_FLY + 0.15, DF, 'out'], [T_ROPE + 0.12, DF], [T_ROPE + 0.3, DL, 'io']];
function poseDkeys(t) {
  const q = keyed(t, D_KEYS);
  const b = Math.abs(Math.sin(t * Math.PI * 1.6)) * 0.018 * (1 - ss(seg(t, 1.5, 1.8))); q.hy -= b; q.hFy -= b; q.hBy -= b;
  const emo = t < 1.7 ? 'smug' : t < T_HIT ? 'angry' : t < T_FLOOR + 0.4 ? 'hit' : 'sad';
  return toPose(q, { armBOver: t < 1.62, armFOver: t < T_HIT, faceFn: (t >= T_HIT && t < T_FLOOR + 0.4) ? faceHit : faceRubber, emo, acc: 'band', gloves: 'dex', noContact: true, sway: Math.sin(t * 3 + 1) * 0.3 });
}
// Dex body in world: x, lift, rotation about a local pivot (units)
function dexXformKeys(t) {
  const out = { x: DX0, y: FL, rot: 0, px: 0, py: 0 };
  if (t < T_HIT) return out;
  // hit: head snaps, body lifts a hair and drifts back during the hold
  const k = t - T_HIT;
  out.x = DX0 + 40 * EASE.out(clamp(k / 0.9, 0, 1));
  out.y = FL - 12 * Math.sin(Math.PI * clamp(k / 0.9, 0, 1));
  if (t >= T_FLY) { // flies straight as a plank, head first towards the ropes
    const u = clamp((t - T_FLY) / (T_ROPE - T_FLY), 0, 1);
    out.x = lerp(DX0 + 40, X_R, EASE.out(u) * 0.3 + u * 0.7); out.y = FL - 160 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)) * (1 - u * 0.6) - 60 * u;
    out.rot = -1.35 * EASE.out(clamp(u * 3, 0, 1)); out.px = 0; out.py = -0.45;
  }
  if (t >= T_ROPE) { // ropes catch him, throw him back upright, he folds forward onto the canvas
    const r = clamp((t - T_ROPE) / 0.22, 0, 1), f = clamp((t - T_ROPE - 0.3) / (T_FLOOR - T_ROPE - 0.3), 0, 1);
    out.x = X_R + 22 * Math.sin(r * Math.PI) - 70 * EASE.out(r) ; out.y = lerp(FL - 96, FL, EASE.in(r));
    out.rot = lerp(-1.35, 0, EASE.out(r)); out.px = 0; out.py = -0.45;
    if (f > 0) { out.rot = 1.52 * (f < 1 ? f * f : 1) - (f >= 1 ? 0.05 * Math.sin(Math.min(1, (t - T_FLOOR) / 0.25) * Math.PI) : 0); out.px = 0.05; out.py = 0; out.y = FL; out.x = X_R - 70; }
  }
  return out;
}
function ropeBow(t) { const k = t - T_ROPE; if (k < -0.05) return 0; return 70 * Math.max(0, 1 - Math.abs(k - 0.08) / 0.18) + 18 * Math.sin(k * 26) * Math.exp(-k * 5) * (k > 0.2 ? 1 : 0); }

// wince after the hit: eyes squeezed shut (> <), mouth open and skewed, a spit drop
function faceHit(ctx, R, emo, t) {   // pain: eyes squeezed shut with creases, brows knotted, mouth open and dragged down to one side
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  EX.forEach((ex, i) => { const s = i ? 1 : -1;
    wl(ctx, 0.012, WH); ctx.beginPath(); ctx.moveTo(ex - 0.022, EY - 0.002 + s * 0.004); ctx.quadraticCurveTo(ex, EY + 0.006, ex + 0.022, EY - 0.002 - s * 0.004); ctx.stroke();
    wl(ctx, 0.005, WH); for (let k = 0; k < 2; k++) line2(ctx, ex + s * (0.028 + k * 0.004), EY - 0.012 + k * 0.014, ex + s * (0.04 + k * 0.004), EY - 0.016 + k * 0.02);
    wl(ctx, 0.009, WH); line2(ctx, ex - s * 0.024, EY - 0.03, ex + s * 0.02, EY - 0.044); });
  ctx.beginPath(); ctx.moveTo(-0.03, MY + 0.03); ctx.quadraticCurveTo(-0.004, MY - 0.022, 0.03, MY + 0.024); ctx.quadraticCurveTo(0.0, MY + 0.018, -0.03, MY + 0.03); ctx.closePath();
  ctx.fillStyle = '#2a0f14'; ctx.fill(); wl(ctx, 0.007, WH); ctx.stroke();
  ctx.restore();
}
// ---- fighters ----
function drawDex(ctx, t, pd, dx) {
  ctx.save(); ctx.translate(dx.x, dx.y); ctx.scale(-1, 1);
  ctx.translate(dx.px * SD, dx.py * SD); ctx.rotate(dx.rot); ctx.translate(-dx.px * SD, -dx.py * SD);
  withPalette(DEX_PAL, () => hero(ctx, 0, 0, SD, pd, t));
  ctx.restore();
}
function drawFighters(ctx, t) {
  camSet(ctx, 1);
  const pk = poseK(t), pd = poseD(t), dx = dexXform(t);
  const lift = Math.max(0, FL - dx.y), flat = Math.abs(Math.sin(dx.rot));
  ctx.beginPath(); ctx.ellipse(KX + 0.03 * SK, FL + 2, 0.22 * SK, 14, 0, 0, 7); ctx.fillStyle = 'rgba(25,15,40,.45)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(dx.x - (0.02 + flat * 0.45) * SD, FL + 2, (0.22 + flat * 0.4) * SD * (1 - lift / 400), 14, 0, 0, 7); ctx.fillStyle = `rgba(25,15,40,${0.45 * (1 - lift / 300)})`; ctx.fill();
  drawDex(ctx, t, pd, dx);
  hero(ctx, KX, FL, SK, pk, t);
}
// world position of the real (reach-clamped) hand
function realHand(p, which) {
  const n = P(p.hip.x + p.lean * 0.29, p.hip.y - 0.29), sh = which === 'handF' ? P(n.x - 0.07, n.y + 0.028) : P(n.x + 0.064, n.y + 0.032);
  const h = p[which], d = dist(sh, h), L = (UA + FA) * 0.98;
  const q = d > L ? P(sh.x + (h.x - sh.x) / d * L, sh.y + (h.y - sh.y) / d * L) : h; const u = d > 0 ? P((h.x - sh.x) / d, (h.y - sh.y) / d) : P(1, 0);
  return P(q.x + u.x * 0.03, q.y + u.y * 0.03);
}
const kHand = (t, w = 'handF') => { const q = realHand(poseK(t), w); return P(KX + q.x * SK, FL + q.y * SK); };
const dHand = (t, w = 'handF') => { const q = realHand(poseD(t), w), d = dexXform(t); return P(d.x - q.x * SD, d.y + q.y * SD); };

// ---- extra FX from the reference ----
// motion arc: a white swoosh that stays for a beat after a 2-frame strike
function swoosh(ctx, pts, age, col = '255,255,255') {
  if (age < 0 || age > 0.45) return; const a = 1 - age / 0.45; camSet(ctx, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); pts.forEach((q, i) => { const y = q.y + (k - 1) * 14; i ? ctx.lineTo(q.x, y) : ctx.moveTo(q.x, y); }); wl(ctx, (10 - k * 3) * a + 1, `rgba(${col},${a * (0.7 - k * 0.15)})`); ctx.stroke(); }
  ctx.restore();
}
const arcPts = (fn, t0, t1, n = 10) => Array.from({ length: n + 1 }, (_, i) => fn(lerp(t0, t1, i / n)));
// crowd throws towels and caps after the hit (like the stands in the reference)
const THROWN = (() => { const r = rng(616); return Array.from({ length: 16 }, () => ({ x: 200 + r() * 1600, t0: T_HIT + 0.25 + r() * 1.6, vx: (r() - 0.5) * 160, vy: -420 - r() * 260, rot: r() * 6, vr: (r() - 0.5) * 8, kind: r() < 0.5 ? 'towel' : 'cap', col: ['#f2c531', '#3d5bd8', '#f3f0f7', '#d8283a'][Math.floor(r() * 4)] })); })();
function thrown(ctx, t) {
  camSet(ctx, 0.7);
  for (const o of THROWN) { const k = t - o.t0; if (k < 0 || k > 3) continue; const x = o.x + o.vx * k, y = 640 + o.vy * k + 380 * k * k; if (y > 1200) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot + o.vr * k);
    if (o.kind === 'towel') { ctx.beginPath(); ctx.moveTo(-26, -10); ctx.quadraticCurveTo(0, -18 + Math.sin(k * 12) * 8, 26, -10); ctx.lineTo(22, 12); ctx.quadraticCurveTo(0, 4, -22, 12); ctx.closePath(); }
    else { ctx.beginPath(); ctx.arc(0, 0, 16, Math.PI, 0); ctx.lineTo(28, 2); ctx.lineTo(-16, 2); ctx.closePath(); }
    ctx.fillStyle = o.col; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.restore(); }
}
function dustPuff(ctx, x, y, age, size = 1) {
  if (age < 0 || age > 0.9) return; camSet(ctx, 1); const a = 1 - age / 0.9, r = rng(321);
  for (let i = 0; i < 9; i++) { const dir = (i / 8 - 0.5) * 2, R = (18 + r() * 22) * size * (0.5 + age * 1.6); ctx.beginPath(); ctx.arc(x + dir * 90 * size * EASE.out(age / 0.9), y - 10 - r() * 26 * size * age, R, 0, 7); ctx.fillStyle = `rgba(225,215,235,${0.55 * a})`; ctx.fill(); }
}
// streaked background for the flight shot and the glove insert
function streaks(ctx, t, dir, amt, seed) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const r = rng(seed);
  ctx.save(); ctx.globalAlpha = amt;
  for (let i = 0; i < 70; i++) { const y = r() * H, len = 200 + r() * 700, sp = 2600 + r() * 2200, w = 1 + r() * 4; let x = ((r() * 3000 - t * sp * dir) % 3000 + 3000) % 3000 - 500;
    const g2 = ctx.createLinearGradient(x, 0, x + len * dir, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,255,255,.85)'); ctx.fillStyle = g2; ctx.fillRect(Math.min(x, x + len * dir), y, len, w); }
  ctx.restore();
}

// ---- insert shots ----
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tg = tmpC.getContext('2d');
function blurBackdrop(t, px) { arenaBG(g, t); beams(g, t); tg.setTransform(1, 0, 0, 1, 0, 0); tg.filter = `blur(${px}px)`; tg.drawImage(cv, 0, 0); tg.filter = 'none'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmpC, 0, 0); }
function insertGlove(t) {   // the reference's "plates in the wind" insert, with Dex's glove
  const u = seg(t, 3.0, T_HOOK);
  Object.assign(CAM, { x: 960, y: 420, z: 1.4, rot: 0.12, sx: 0, sy: 0 });
  blurBackdrop(t, 14);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(20,10,40,.35)'; g.fillRect(0, 0, W, H);
  streaks(g, t, -1, 0.75, 51);
  g.save(); g.translate(lerp(1180, 860, u), lerp(600, 560, u)); g.rotate(lerp(0.15, 0.05, u)); g.scale(-3800, 3800);
  glove(g, P(0, 0), P(1, 0), 0.0045, false, 'dex'); g.restore();
  // wind lines hugging the glove
  g.save(); g.globalCompositeOperation = 'lighter'; const gx = lerp(1180, 860, u), gy = lerp(600, 560, u);
  for (let i = 0; i < 9; i++) { const y = gy - 120 + i * 30, x0 = gx + 120 + i * 9; wl(g, 3, `rgba(255,255,255,${0.5 - Math.abs(i - 4) * 0.08})`); g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(x0 + 260, y + (i - 4) * 6, x0 + 620, y + (i - 4) * 16); g.stroke(); }
  g.restore();
}
function insertFace(t) {    // reaction close-up: Kirito under the miss, the corner of a grin
  Object.assign(CAM, { x: 960, y: 520, z: 1.3, rot: 0, sx: 0, sy: 0 });
  blurBackdrop(t, 10);
  const u = seg(t, 5.0, 5.55), S = 1750;
  const pk = poseK(t); pk.legs = false; pk.rimK = 0.45; pk.o = 0.0075;
  g.setTransform(1, 0, 0, 1, 0, 0);
  hero(g, 900 - lerp(0, 20, u), 470 + 0.93 * S - (pk.hip.y + 0.4) * S * 0, S, Object.assign(pk, { hip: P(0, -0.4), lean: 0.06, handF: P(0.18, -0.6), handB: P(0.3, -0.66), headTilt: 0.05, headDy: 0 }), t);
}

// ---- cameras (one static framing per shot, slow drift; shake only on the hit) ----
function camAt(t) {
  const mid = (KX + DX0) / 2;
  const shots = [
    [0, 1.6, u => ({ x: lerp(1000, 1010, u), y: 600, z: lerp(1.0, 1.05, u), rot: 0 })],
    [1.6, 3.0, u => ({ x: mid + 40, y: 560, z: lerp(1.5, 1.62, u), rot: 0 })],
    [T_HOOK, 5.0, u => ({ x: mid + 10, y: 560, z: lerp(1.75, 1.8, u), rot: 0 })],
    [5.55, T_FLY, u => ({ x: mid + 20, y: 545, z: lerp(1.62, 1.66, u), rot: 0 })],
    [T_FLY, T_FLOOR + 0.1, u => { const d = dexXform(lerp(T_FLY, T_FLOOR + 0.1, u)); return { x: Math.min(d.x - 120, 1300), y: 560, z: 1.3, rot: 0 }; }],
    [T_FLOOR + 0.1, 10.5, u => ({ x: lerp(1150, 1080, u), y: 610, z: lerp(1.02, 1.12, u), rot: 0 })],
  ];
  for (const [a, b, f] of shots) if (t >= a && t < b) return f(seg(t, a, b));
  return shots.at(-1)[2](1);
}
function shake(t) {
  let a = 0; const k = t - T_HIT, kr = t - T_ROPE, kf = t - T_FLOOR;
  if (k >= 0) a += 26 * Math.exp(-k * 6); if (kr >= 0) a += 10 * Math.exp(-kr * 8); if (kf >= 0) a += 14 * Math.exp(-kf * 8);
  const r = rng(Math.floor(t * 30) + 9); return [(r() - 0.5) * 2 * a, (r() - 0.5) * 2 * a];
}

// ---- frame ----
function boxFrame(t) {
  if (t >= 3.0 && t < T_HOOK) { insertGlove(t); grade(g, t); letterbox(); return; }
  if (t >= 5.0 && t < 5.55) { insertFace(t); grade(g, t); letterbox(); return; }
  Object.assign(CAM, camAt(t)); const [sx, sy] = shake(t); CAM.sx = sx; CAM.sy = sy;
  const flying = t >= T_FLY && t < T_ROPE;
  arenaBG(g, t);
  beams(g, t);
  if (flying) { tg.setTransform(1, 0, 0, 1, 0, 0); tg.filter = 'blur(10px)'; tg.drawImage(cv, 0, 0); tg.filter = 'none'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmpC, 0, 0); streaks(g, t, 1, 0.55, 77); }
  ring(g, t, t);
  thrown(g, t);
  // hook swoosh over Kirito's head, uppercut swoosh up the middle
  swoosh(g, arcPts(q => dHand(q, 'handB'), T_HOOK - 0.35, T_HOOK + F1), t - T_HOOK, '255,190,190');
  swoosh(g, arcPts(q => kHand(q), T_HIT - 0.4, T_HIT + F1), t - T_HIT, '210,190,255');
  drawFightersLit(g, t);
  const at = kHand(T_HIT + F1);
  dustPuff(g, KX + 0.3 * SK, FL, t - T_HIT, 0.8);
  dustPuff(g, X_R - 70 + 0.5 * SD * 0, FL, t - T_FLOOR, 1.4);
  spray(g, t, P(at.x + 10, at.y - 10));
  impactFX(g, t, at);
  frontRope(g);
  grade(g, t);
  const fi = Math.round((t - T_HIT) * 30);
  if (fi === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'difference'; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); speedLines(g, 960, 540, 1, 3, t); }
  if (fi === 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,250,240,.6)'; g.fillRect(0, 0, W, H); }
  if (Math.round((t - T_HOOK) * 30) === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, W, H); }
  letterbox();
}
function letterbox() { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 70, W, 70); }
window.DUR = 10.5;
