// =================== proto/lib/fx.js: editing devices and effects (docs/MOTION_RULES.md §4) ===================
// swoosh arcs, impact frames, speed lines, wind streaks, dust, spray, chalk lines, pulse rings, sweat beads, bokeh, title card, flashes.
function swoosh(ctx, pts, age, col = '255,255,255', life = 0.45) {
  if (age < 0 || age > life) return; const a = 1 - age / life;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); pts.forEach((q, i) => { const y = q.y + (k - 1) * 14; i ? ctx.lineTo(q.x, y) : ctx.moveTo(q.x, y); }); wl(ctx, (10 - k * 3) * a + 1, `rgba(${col},${a * (0.7 - k * 0.15)})`); ctx.stroke(); }
  ctx.restore();
}
const arcPts = (fn, t0, t1, n = 10) => Array.from({ length: n + 1 }, (_, i) => fn(lerp(t0, t1, i / n)));
function speedLines(ctx, cx, cy, amt, seed, t, r0 = 380) {
  if (amt <= 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); const r = rng(seed + Math.floor(t * 15));
  ctx.save(); ctx.globalAlpha = amt;
  for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, a0 = r0 + r() * 300, a1 = a0 + 300 + r() * 600; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a - 0.004) * a1, cy + Math.sin(a - 0.004) * a1); ctx.lineTo(cx + Math.cos(a) * a0, cy + Math.sin(a) * a0); ctx.lineTo(cx + Math.cos(a + 0.004) * a1, cy + Math.sin(a + 0.004) * a1); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
  ctx.restore();
}
function streaks(ctx, t, dir, amt, seed, n = 70) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const r = rng(seed);
  ctx.save(); ctx.globalAlpha = amt;
  for (let i = 0; i < n; i++) { const y = r() * H, len = 200 + r() * 700, sp = 2600 + r() * 2200, w = 1 + r() * 4; const x = ((r() * 3000 - t * sp * dir) % 3000 + 3000) % 3000 - 500;
    const g2 = ctx.createLinearGradient(x, 0, x + len * dir, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,255,255,.85)'); ctx.fillStyle = g2; ctx.fillRect(Math.min(x, x + len * dir), y, len, w); }
  ctx.restore();
}
function dustPuff(ctx, x, y, age, size = 1) {
  if (age < 0 || age > 0.9) return; const a = 1 - age / 0.9, r = rng(321);
  for (let i = 0; i < 9; i++) { const dir = (i / 8 - 0.5) * 2, R = (18 + r() * 22) * size * (0.5 + age * 1.6); ctx.beginPath(); ctx.arc(x + dir * 90 * size * (1 - (1 - age / 0.9) ** 3), y - 10 - r() * 26 * size * age, R, 0, 7); ctx.fillStyle = `rgba(225,215,235,${0.55 * a})`; ctx.fill(); }
}
const SPRAY = (() => { const r = rng(4242); return Array.from({ length: 34 }, () => ({ vx: 150 + r() * 900, vy: -650 + r() * 600, s: 1.5 + r() * 4, k: r() })); })();
function spray(ctx, k, at, dir = 1, sc = 1) {
  if (k < 0 || k > 1.6) return;
  for (const d of SPRAY) { const x = at.x + d.vx * k * dir * sc, y = at.y + (d.vy * k + 700 * k * k) * sc; ctx.beginPath(); ctx.ellipse(x, y, d.s * 1.6 * sc, d.s * sc, Math.atan2(d.vy + 1400 * k, d.vx * dir), 0, 7); ctx.fillStyle = `rgba(200,235,255,${0.9 * (1 - k / 1.6)})`; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(20,30,60,.5)'; ctx.stroke(); }
}
function impactFX(ctx, k, at, sc = 1) {
  if (k < 0 || k > 2.2) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [d, col] of [[0, '255,240,210'], [0.12, '170,140,255']]) { const kk = k - d; if (kk < 0) continue; const R = (40 + kk * 900 * (1 - Math.min(kk, 1) * 0.4)) * sc, a = Math.max(0, 1 - kk / 0.9); ctx.save(); ctx.translate(at.x, at.y); ctx.scale(1, 0.62); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); wl(ctx, (26 * a + 2) * sc, `rgba(${col},${a * 0.8})`); ctx.stroke(); ctx.restore(); }
  const r = rng(99); const a0 = Math.max(0, 1 - k / 0.5);
  for (let i = 0; i < 22; i++) { const a = -Math.PI * 0.5 + (r() - 0.5) * 3.2, L = (90 + r() * 260) * (0.4 + k * 2.2) * sc; const w = (4 + r() * 8) * a0 * sc; if (w <= 0) continue; ctx.beginPath(); ctx.moveTo(at.x + Math.cos(a + 0.05) * L * 0.25, at.y + Math.sin(a + 0.05) * L * 0.25); ctx.lineTo(at.x + Math.cos(a) * L, at.y + Math.sin(a) * L); ctx.lineTo(at.x + Math.cos(a - 0.05) * L * 0.25, at.y + Math.sin(a - 0.05) * L * 0.25); ctx.closePath(); ctx.fillStyle = `rgba(255,${200 + r() * 55},${150 + r() * 80},${a0})`; ctx.fill(); }
  const fl = ctx.createRadialGradient(at.x, at.y, 0, at.x, at.y, 260 * sc); fl.addColorStop(0, `rgba(255,250,235,${a0})`); fl.addColorStop(1, 'rgba(255,200,150,0)'); ctx.fillStyle = fl; ctx.fillRect(at.x - 300 * sc, at.y - 300 * sc, 600 * sc, 600 * sc);
  ctx.restore();
}
// impact frame: f = frame index from the hit (0: inverted + desaturated + speed lines; 1: white 60 %)
function impactFrame(ctx, f, cx = 960, cy = 540, t = 0) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (f === 0) { ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); speedLines(ctx, cx, cy, 1, 3, t); }
  if (f === 1) { ctx.fillStyle = 'rgba(255,250,240,.6)'; ctx.fillRect(0, 0, W, H); }
}
function flashWhite(ctx, a, col = '255,252,246') { if (a <= 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); }
function fadeBlack(ctx, a) { if (a <= 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); }
function letterbox(ctx = g) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 70); ctx.fillRect(0, H - 70, W, 70); }

// ---- chalk: hand-drawn white lines that draw on (the reference's explainer lines) ----
function chalkPath(pts, upto) {   // polyline sampled up to fraction upto
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + dist(pts[i - 1], pts[i])); const T = L.at(-1) * clamp(upto, 0, 1), o = [pts[0]];
  for (let i = 1; i < pts.length; i++) { if (L[i] <= T) o.push(pts[i]); else { const u = (T - L[i - 1]) / (L[i] - L[i - 1] || 1); o.push(lerpP(pts[i - 1], pts[i], u)); break; } }
  return o;
}
function chalk(ctx, pts, upto, w = 6, seed = 1, a = 1, arrow = false) {
  if (upto <= 0 || a <= 0) return; const q = chalkPath(pts, upto); if (q.length < 2) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 0; k < 3; k++) { const r = rng(seed * 7 + k); ctx.beginPath(); q.forEach((p, i) => { const x = p.x + (r() - 0.5) * w * 0.5, y = p.y + (r() - 0.5) * w * 0.5; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.lineWidth = w * (1 - k * 0.25); ctx.strokeStyle = `rgba(245,243,236,${a * (0.55 - k * 0.12)})`; ctx.stroke(); }
  const r = rng(seed); ctx.fillStyle = `rgba(245,243,236,${0.5 * a})`;
  for (let i = 1; i < q.length; i++) for (let j = 0; j < 6; j++) { const p = lerpP(q[i - 1], q[i], r()); ctx.fillRect(p.x + (r() - 0.5) * w * 2.2, p.y + (r() - 0.5) * w * 2.2, 1.6, 1.6); }
  if (arrow && upto >= 0.98) { const b = q.at(-1), c = q.at(-2), ang = Math.atan2(b.y - c.y, b.x - c.x); for (const s of [-1, 1]) chalk(ctx, [b, P(b.x - Math.cos(ang + s * 0.5) * w * 5, b.y - Math.sin(ang + s * 0.5) * w * 5)], 1, w, seed + 5 + s, a); }
  ctx.restore();
}
function chalkArc(cx, cy, r, a0, a1, n = 30) { return Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return P(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }); }
let CHALK_GRIT = null;   // a tiled speckle mask: chalk letters are rough, with gaps where the stick skipped
function chalkText(ctx, txt, x, y, size, a = 1, align = 'center') {
  if (a <= 0) return;
  if (!CHALK_GRIT) { const c = document.createElement('canvas'); c.width = c.height = 256; const k = c.getContext('2d'), r = rng(777);
    for (let i = 0; i < 2600; i++) { k.fillStyle = `rgba(0,0,0,${0.35 + r() * 0.65})`; k.fillRect(r() * 256, r() * 256, 1 + r() * 2.5, 1 + r() * 1.5); } CHALK_GRIT = c; }
  const font = `${Math.round(size * 1.05)}px "Marker Felt", "Comic Sans MS", "DejaVu Sans Condensed", "DejaVu Sans", sans-serif`;
  const m = (() => { ctx.save(); ctx.font = font; const w = ctx.measureText(txt).width; ctx.restore(); return w; })();
  const pad = size, cw = Math.ceil(m + pad * 2), ch = Math.ceil(size * 2), c = document.createElement('canvas'); c.width = cw; c.height = ch; const k = c.getContext('2d');
  k.font = font; k.textAlign = 'left'; k.textBaseline = 'alphabetic'; k.fillStyle = 'rgba(245,243,236,1)'; k.strokeStyle = 'rgba(245,243,236,.55)'; k.lineWidth = size * 0.035;
  k.fillText(txt, pad, size * 1.35); k.strokeText(txt, pad + 1, size * 1.35 - 1);
  k.globalCompositeOperation = 'destination-out'; k.fillStyle = k.createPattern(CHALK_GRIT, 'repeat'); k.fillRect(0, 0, cw, ch);
  const x0 = align === 'center' ? x - m / 2 - pad : align === 'right' ? x - m - pad : x - pad;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * 0.92; ctx.drawImage(c, x0, y - size * 1.35); ctx.restore();
}
// ---- pulse ring (sound arriving, a nostril breath): thin rings expanding from a point ----
function pulseRing(ctx, x, y, age, r0, r1, col = '255,255,255', n = 2, life = 0.9, sq = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const k = (age - i * 0.18) / life; if (k < 0 || k > 1) continue; const R = lerp(r0, r1, 1 - (1 - k) ** 2), a = (1 - k) * 0.9;
    ctx.beginPath(); ctx.ellipse(x, y, R, R * sq, 0, 0, 7); wl(ctx, 3 + 6 * (1 - k), `rgba(${col},${a})`); ctx.stroke(); }
  ctx.restore();
}
// ---- sweat beads hanging in the frozen air (lit as white beads) ----
const SWEAT = (() => { const r = rng(808); return Array.from({ length: 26 }, () => ({ x: (r() - 0.5) * 2, y: (r() - 0.5) * 2, s: 0.4 + r() * 1, vx: (r() - 0.3) * 0.6, vy: r() * 0.3 })); })();
function sweatBeads(ctx, cx, cy, spread, size, drift = 0, a = 1) {
  // frozen sweat: clear teardrops that refract the light (bright rim below, specular dot above), never opaque bubbles
  ctx.save(); ctx.lineCap = 'round';
  for (const d of SWEAT) { const x = cx + (d.x + d.vx * drift) * spread, y = cy + (d.y * 0.6 + d.vy * drift + drift * drift * 0.4) * spread, r = size * d.s * 0.8, ang = Math.atan2(d.vy + 0.3, d.vx) - Math.PI / 2;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const drop = () => { ctx.beginPath(); ctx.moveTo(0, -r * 1.9); ctx.quadraticCurveTo(r * 1.05, -r * 0.2, r, r * 0.25); ctx.arc(0, r * 0.25, r, 0, Math.PI); ctx.quadraticCurveTo(-r * 1.05, -r * 0.2, 0, -r * 1.9); ctx.closePath(); };
    drop(); ctx.fillStyle = `rgba(190,215,255,${0.16 * a})`; ctx.fill();
    ctx.lineWidth = Math.max(0.8, r * 0.14); ctx.strokeStyle = `rgba(30,34,60,${0.35 * a})`; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.25, r * 0.78, 0.35, Math.PI - 0.35); ctx.lineWidth = Math.max(0.8, r * 0.2); ctx.strokeStyle = `rgba(255,250,240,${0.7 * a})`; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-r * 0.32, -r * 0.35, r * 0.18, r * 0.3, -0.3, 0, 7); ctx.fillStyle = `rgba(255,255,255,${0.95 * a})`; ctx.fill();
    ctx.restore(); }
  ctx.restore();
}
// ---- bokeh: out-of-focus lights over a blurred background ----
function bokeh(ctx, seed, n, a = 1, cols = ['255,226,180', '200,225,255', '255,120,190', '143,91,255']) {
  const r = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H * 0.85, R = 10 + r() * 46, c = cols[Math.floor(r() * cols.length)], aa = (0.05 + r() * 0.12) * a;
    const gr = ctx.createRadialGradient(x, y, R * 0.6, x, y, R); gr.addColorStop(0, `rgba(${c},${aa})`); gr.addColorStop(0.92, `rgba(${c},${aa * 1.3})`); gr.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); }
  ctx.restore();
}
// ---- title card: solid outlined lettering on a dark plate, punched in (never additive: it washes out) ----
function titleCard(ctx, lines, k, cy = 540) {
  if (k <= 0) return; const s = 1 + 0.25 * (1 - EASE.out(clamp(k * 3, 0, 1))), a = clamp(k * 4, 0, 1);
  ctx.save(); ctx.setTransform(s, 0, 0, s, 960 * (1 - s), cy * (1 - s)); ctx.globalAlpha = a; ctx.textAlign = 'center';
  const fs = [92, 92]; let y = cy - (lines.length - 1) * 56;
  ctx.fillStyle = 'rgba(8,6,14,.72)'; ctx.beginPath(); ctx.roundRect(170, y - 110, 1580, lines.length * 112 + 60, 18); ctx.fill();
  ctx.fillStyle = '#7b4ae0'; ctx.fillRect(170, y - 110, 1580, 8); ctx.fillRect(170, y - 110 + lines.length * 112 + 52, 1580, 8);
  lines.forEach((ln, i) => { ctx.font = `900 ${fs[i] || 80}px "Helvetica Neue", Helvetica, "DejaVu Sans", Arial, sans-serif`;
    ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = '#0d0b11'; ctx.strokeText(ln, 960, y + i * 112);
    const gr = ctx.createLinearGradient(0, y + i * 112 - 70, 0, y + i * 112 + 10); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, i === lines.length - 1 ? '#c9b2ff' : '#e9e4f4'); ctx.fillStyle = gr; ctx.fillText(ln, 960, y + i * 112); });
  ctx.restore();
}
// ---- crossfade helper: draw a scene into a spare canvas and blend ----
const XC = document.createElement('canvas'); XC.width = W; XC.height = H; const xg = XC.getContext('2d');
function blurCopy(px) { tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.filter = `blur(${px}px)`; tg.drawImage(cv, 0, 0); tg.filter = 'none'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmpC, 0, 0); }
