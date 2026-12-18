// LIBRARY (bx-sets): painted materials for set surfaces (docs/STYLE.md "Maximum detail, everywhere"). Canvas 2D, metres via m (px per metre).
// Every helper draws the real construction of a material, from photo study:
//  painted steel  - powder coat with a faint orange-peel, chipped to bare grey steel on the edges and where boots hit, rust blooms at
//                   welds and bolt holes with brown streaks running down, weld beads (overlapping ripples with a heat-tint halo), hex bolts;
//  steel tube     - round section shading (dark edge, mid, hard specular line, cool bounce), brushed streaks along the length, scratches,
//                   fingerprints and grime where hands go, couplers/clamps with bolts, tape wraps, weld rings at the ends;
//  box truss      - aluminium chords and zig-zag diagonals as tubes with gaps you see through, welded node plates, conical couplers
//                   with bolts every 2-3 m, a cable loom taped under the bottom chord, safety bonds;
//  floor          - sealed concrete / rubber cover: panel seams, gaffer-tape marks and cable runs, scuffs, spills, dust;
//  plastic        - moulded rings, a lip with thickness, scratches, a printed label, water marks.
import * as K from '/core/kit.js'; import { vgrad, rgrad } from '/scenes/lib/flat2d.js'; const R = K.rnd;

export const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

/** a hex bolt head (with washer) seen face-on, lit from the top-left */
export function bolt(g, x, y, r, { col = '#9aa0ab', rust = 0 } = {}) {
  g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(x + r * 0.25, y + r * 0.3, r * 1.35, 0, 7); g.fill();
  g.fillStyle = shade(col, 0.8); g.beginPath(); g.arc(x, y, r * 1.3, 0, 7); g.fill();   // washer
  g.fillStyle = rgrad(g, x - r * 0.4, y - r * 0.4, r * 1.6, shade(col, 1.35), shade(col, 0.55)); g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = Math.max(1, r * 0.12); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(x - r * 0.55, y - r * 0.6, r * 0.5, Math.max(1, r * 0.14));
  if (rust) { g.fillStyle = `rgba(140,62,20,${0.5 * rust})`; g.beginPath(); g.arc(x + r * 0.5, y + r * 0.9, r * 0.9, 0, 7); g.fill(); g.fillStyle = `rgba(120,50,15,${0.3 * rust})`; g.fillRect(x - r * 0.2, y + r, r * 0.5, r * 3 * rust); }
}

/** a weld bead from (x0, y0) to (x1, y1): overlapping ripples, a straw/blue heat tint beside it */
export function weld(g, x0, y0, x1, y1, w, seed = 1) {
  const r = R(seed), L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, L / (w * 0.45)), a = Math.atan2(y1 - y0, x1 - x0);
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(70,90,150,0.25)'; g.lineWidth = w * 3.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = 'rgba(190,150,70,0.25)'; g.lineWidth = w * 2.2; g.stroke();
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = '#4e525c'; g.beginPath(); g.ellipse(0, 0, w * 0.5, w * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(230,235,245,0.55)'; g.lineWidth = Math.max(1, w * 0.12); g.beginPath(); g.ellipse(0, 0, w * 0.42, w * 0.5, 0, Math.PI * 0.9, Math.PI * 1.6); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.ellipse(0, 0, w * 0.45, w * 0.55, 0, Math.PI * 0.1, Math.PI * 0.7); g.stroke(); g.restore(); }
  for (let i = 0; i < n * 0.6; i++) { g.fillStyle = 'rgba(40,40,45,0.7)'; g.beginPath(); g.arc(x0 + (x1 - x0) * r() + (r() - 0.5) * w * 2.5, y0 + (y1 - y0) * r() + (r() - 0.5) * w * 2.5, w * 0.08 + r() * w * 0.08, 0, 7); g.fill(); }   // spatter
  g.restore();
}

/** a rust bloom with streaks running down (gravity = +y) */
export function rust(g, x, y, s, seed = 1, k = 1) {
  const r = R(seed); g.save();
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(${120 + r() * 50 | 0},${50 + r() * 30 | 0},${15 + r() * 15 | 0},${(0.25 + r() * 0.35) * k})`; g.beginPath(); g.ellipse(x + (r() - 0.5) * s, y + (r() - 0.5) * s * 0.6, s * (0.2 + r() * 0.4), s * (0.12 + r() * 0.25), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 4; i++) { const sx = x + (r() - 0.5) * s, L = s * (1 + r() * 3) * k; g.fillStyle = vgrad(g, y, y + L, `rgba(130,60,20,${0.4 * k})`, 'rgba(130,60,20,0)'); g.fillRect(sx, y, Math.max(1, s * (0.05 + r() * 0.08)), L); }
  g.fillStyle = `rgba(60,25,10,${0.5 * k})`; for (let i = 0; i < 8; i++) g.fillRect(x + (r() - 0.5) * s, y + (r() - 0.5) * s * 0.5, Math.max(1, s * 0.06), Math.max(1, s * 0.06));
  g.restore();
}

/** fine scratches (bright on paint, dark on bare metal) inside a rect */
export function scratches(g, x, y, w, h, n, seed = 1, { bright = 0.35, len = 0.08, m = 100, dir = null } = {}) {
  const r = R(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x0 = x + r() * w, y0 = y + r() * h, a = dir ?? r() * 6.28, L = (0.2 + r()) * len * m; g.strokeStyle = r() > 0.3 ? `rgba(255,255,255,${bright * (0.3 + r() * 0.7)})` : `rgba(0,0,0,${0.3 + r() * 0.3})`; g.lineWidth = Math.max(0.7, r() * 1.6);
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(a) * L * 0.5 + (r() - 0.5) * 4, y0 + Math.sin(a) * L * 0.5 + (r() - 0.5) * 4, x0 + Math.cos(a) * L, y0 + Math.sin(a) * L); g.stroke(); }
  g.restore();
}

/** grime: soft dirt toward the bottom / edges, dust specks, a few dark smudges */
export function grime(g, x, y, w, h, seed = 1, k = 1, { bottom = 0.5, specks = 1 } = {}) {
  const r = R(seed); g.save();
  if (bottom) { g.fillStyle = vgrad(g, y + h * (1 - bottom), y + h, 'rgba(40,32,24,0)', `rgba(40,32,24,${0.45 * k})`); g.fillRect(x, y + h * (1 - bottom), w, h * bottom); }
  for (let i = 0; i < 18 * k; i++) { g.fillStyle = `rgba(30,25,20,${0.06 + r() * 0.12})`; g.beginPath(); g.ellipse(x + r() * w, y + r() * h, w * (0.03 + r() * 0.1), h * (0.02 + r() * 0.08), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 400 * specks * k; i++) { g.fillStyle = r() > 0.5 ? `rgba(230,225,215,${r() * 0.25})` : `rgba(20,16,12,${r() * 0.3})`; g.fillRect(x + r() * w, y + r() * h, 1 + r() * 2, 1 + r() * 1.5); }
  g.restore();
}

/** gaffer tape strip (matte, torn ends, slight wrinkles) */
export function tape(g, x, y, w, h, ang = 0, col = '#1c1c22', seed = 1) {
  const r = R(seed); g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0);
  for (let i = 0; i <= 6; i++) g.lineTo((r() - 0.5) * h * 0.25, h * i / 6); g.lineTo(w, h); for (let i = 6; i >= 0; i--) g.lineTo(w + (r() - 0.5) * h * 0.25, h * i / 6); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, h * 0.1, w, Math.max(1, h * 0.12)); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; for (let i = 0; i < 4; i++) { const xx = r() * w; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (r() - 0.5) * h, h); g.stroke(); }
  g.restore();
}

/** painted steel plate (x, y, w, h px; m px/m). o: col (paint), chip (0..1), rust (0..1), seed, bolts [[u,v],...] (0..1), welds [[u0,v0,u1,v1]], dirt */
export function paintedSteel(g, x, y, w, h, m, o = {}) {
  const { col = '#2a2c33', chip = 0.6, rustK = 0.5, seed = 1, bolts = [], welds = [], dirt = 0.7, light = 0.6 } = o, r = R(seed);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = vgrad(g, y, y + h, shade(col, 1 + light * 0.5), shade(col, 1 - light * 0.35)); g.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / 90; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'; g.fillRect(x + r() * w, y + r() * h, 2, 2); }   // orange-peel texture
  // chipped paint: bare steel islands along the edges and a few in the field, each with a dark rim and a bright lower lip
  const chipAt = (cx, cy, s) => { g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); for (let j = 0; j < 9; j++) { const a = j / 9 * 6.28, rr = s * (0.6 + r() * 0.6); g.lineTo(cx + Math.cos(a) * rr * 1.5 + 1, cy + Math.sin(a) * rr + 1); } g.fill();
    g.fillStyle = r() > 0.4 ? '#8d929c' : '#a8adb6'; g.beginPath(); for (let j = 0; j < 9; j++) { const a = j / 9 * 6.28, rr = s * (0.5 + r() * 0.5); g.lineTo(cx + Math.cos(a) * rr * 1.5, cy + Math.sin(a) * rr); } g.fill(); if (r() < rustK) rust(g, cx, cy, s * 0.8, seed + cx | 0, 0.7); };
  for (let i = 0; i < chip * (w + h) / (0.04 * m); i++) { const e = r(), along = r(); const [cx, cy] = e < 0.35 ? [x + along * w, y + r() * 0.015 * m] : e < 0.55 ? [x + along * w, y + h - r() * 0.015 * m] : e < 0.75 ? [x + r() * 0.012 * m, y + along * h] : e < 0.95 ? [x + w - r() * 0.012 * m, y + along * h] : [x + r() * w, y + r() * h]; chipAt(cx, cy, (0.003 + r() * 0.01) * m); }
  scratches(g, x, y, w, h, Math.min(140, w * h / (0.012 * m * m) * 0.002 + 20), seed + 3, { m, len: 0.06 });
  for (const [u0, v0, u1, v1] of welds) weld(g, x + u0 * w, y + v0 * h, x + u1 * w, y + v1 * h, Math.max(3, 0.008 * m), seed + 7);
  for (const [u, v] of bolts) bolt(g, x + u * w, y + v * h, Math.max(2.5, 0.009 * m), { rust: rustK * (r() < 0.5 ? 1 : 0.3) });
  if (rustK > 0.3) for (let i = 0; i < 2; i++) rust(g, x + r() * w, y + h * (0.6 + r() * 0.35), (0.01 + r() * 0.015) * m, seed + 40 + i, rustK);
  grime(g, x, y, w, h, seed + 11, dirt, { specks: Math.min(1, w * h / 40000) });
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(x, y, w, Math.max(1, 0.003 * m)); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(x, y + h - Math.max(1, 0.003 * m), w, Math.max(1, 0.003 * m));   // lit top edge, dark bottom edge
  g.restore();
}

/** a round steel tube along the card (W = length, H = diameter). flat = seen from above. o: col (galvanised grey default), seed, couplers (m), tapes [[u, col]], grip [u0, u1] (black foam), rust */
export function tube(g, W, H, flat, o = {}) {
  const { col = '#9ba1ab', seed = 1, couplers = 0, tapes = [], grip = null, rustK = 0.3, m = 300, spec = 1 } = o, r = R(seed);
  const gr = g.createLinearGradient(0, 0, 0, H); const st = flat ? [[0, 0.45], [0.3, 0.9], [0.5, 1.25], [0.7, 0.9], [1, 0.45]] : [[0, 0.35], [0.12, 1.0], [0.24, 1.55], [0.32, 1.15], [0.62, 0.7], [0.86, 0.45], [1, 0.62]];
  for (const [t, k] of st) gr.addColorStop(t, shade(col, k)); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = `rgba(255,255,255,${0.85 * spec})`; g.fillRect(0, H * (flat ? 0.45 : 0.2), W, Math.max(1, H * 0.07));   // hard specular line from the top light
  if (!flat) { g.fillStyle = 'rgba(140,160,220,0.25)'; g.fillRect(0, H * 0.86, W, H * 0.1); }   // cool bounce underneath
  for (let i = 0; i < W / 3; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '0,0,0'},${0.04 + r() * 0.06})`; g.fillRect(r() * W, r() * H, 6 + r() * 40, 1); }   // brushed streaks along the length
  scratches(g, 0, 0, W, H, W / 25, seed + 2, { m, len: 0.03, dir: 0.05, bright: 0.4 });
  for (let i = 0; i < W / (0.5 * m); i++) { const x = r() * W; g.fillStyle = `rgba(60,50,40,${0.15 + r() * 0.2})`; g.beginPath(); g.ellipse(x, H * 0.4, 0.03 * m, H * 0.25, 0, 0, 7); g.fill(); }   // hand grime / fingerprints
  if (rustK > 0) for (const x of [H * 0.6, W - H * 0.6]) rust(g, x, H * 0.7, H * 0.4, seed + x | 0, rustK);
  if (grip) { const [a, b] = grip; g.fillStyle = vgrad(g, 0, H, '#3a3a40', '#0c0c10'); g.fillRect(a * W, -1, (b - a) * W, H + 2); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(a * W, H * 0.22, (b - a) * W, H * 0.08);
    for (let x = a * W; x < b * W; x += H * 0.5) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x, 0, 1.5, H); } }
  for (const [u, c] of tapes) { g.fillStyle = vgrad(g, 0, H, shade(c, 1.4), shade(c, 0.5)); g.fillRect(u * W, -1, H * 1.2, H + 2); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(u * W + H * 0.4, 0, 1, H); }
  if (couplers > 0) for (let x = couplers * m; x < W - 0.1 * m; x += couplers * m) { g.fillStyle = vgrad(g, -1, H + 1, '#d8dce4', '#3a3e48'); g.fillRect(x - H * 0.3, -1, H * 0.6, H + 2); bolt(g, x, H / 2, Math.max(2, H * 0.14)); }
  g.fillStyle = 'rgba(10,10,14,0.75)'; g.fillRect(0, 0, W, Math.max(1, H * 0.04)); g.fillRect(0, H - Math.max(1, H * 0.05), W, Math.max(1, H * 0.05));   // ink edges
}

/** a box-truss face (W = length, H = depth): two chord tubes, zig-zag diagonals; open between members (transparent). flat: same from above. */
export function trussFace(g, W, H, flat, o = {}) {
  const { seed = 1, col = '#b8bcc6', m = 120, loom = true } = o, r = R(seed), d = H * 0.14;   // chord diameter ~ 50 mm on a 300 mm truss
  g.clearRect(0, 0, W, H);
  const pipe = (x0, y0, x1, y1, dd, c) => { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.translate(x0, y0); g.rotate(a); g.translate(0, -dd / 2);
    const gr = g.createLinearGradient(0, 0, 0, dd); gr.addColorStop(0, shade(c, 0.45)); gr.addColorStop(0.25, shade(c, 1.45)); gr.addColorStop(0.45, shade(c, 1.0)); gr.addColorStop(0.85, shade(c, 0.5)); gr.addColorStop(1, shade(c, 0.35)); g.fillStyle = gr; g.fillRect(0, 0, L, dd);
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, dd * 0.2, L, Math.max(1, dd * 0.1)); g.restore(); };
  const step = H * 0.95;
  for (let x = 0; x < W - 1; x += step) { const x1 = Math.min(W, x + step); pipe(x, d * 0.6, x + step / 2, H - d * 0.6, d * 0.6, col); pipe(x + step / 2, H - d * 0.6, x1, d * 0.6, d * 0.6, col); }
  pipe(0, d * 0.6, W, d * 0.6, d, col); pipe(0, H - d * 0.6, W, H - d * 0.6, d, col);
  for (let x = 0; x < W; x += step / 2) { g.fillStyle = 'rgba(70,74,84,0.9)'; g.beginPath(); g.arc(x, (Math.round(x / (step / 2)) % 2 ? H - d * 0.6 : d * 0.6), d * 0.45, 0, 7); g.fill(); }   // weld lumps at the nodes
  // conical couplers + bolts every 2 m, stencilled length labels, scratches and dust on the top chord
  for (let x = 2 * m; x < W - 0.2 * m; x += 2 * m) for (const y of [d * 0.6, H - d * 0.6]) { g.fillStyle = vgrad(g, y - d, y + d, '#e8ecf2', '#4a4e58'); g.beginPath(); g.moveTo(x - d * 1.2, y - d * 0.5); g.lineTo(x, y - d * 0.9); g.lineTo(x + d * 1.2, y - d * 0.5); g.lineTo(x + d * 1.2, y + d * 0.5); g.lineTo(x, y + d * 0.9); g.lineTo(x - d * 1.2, y + d * 0.5); g.closePath(); g.fill(); bolt(g, x, y, Math.max(1.5, d * 0.25)); }
  if (!flat && loom) { const y = H - d * 0.6 + d * 0.9; g.strokeStyle = '#121216'; g.lineWidth = Math.max(2, d * 0.5); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 0.5 * m) g.lineTo(x, y + Math.sin(x * 0.02) * d * 0.15 + d * 0.1); g.stroke();   // cable loom under the bottom chord
    for (let x = 0.3 * m; x < W; x += (0.6 + r() * 0.5) * m) { g.fillStyle = r() < 0.3 ? '#2a4ab0' : '#2a2a30'; g.fillRect(x, H - d * 0.9, d * 0.6, d * 2.0); } }   // tape wraps tying the loom on
  scratches(g, 0, 0, W, H, W / 20, seed + 5, { m, len: 0.05, dir: 0, bright: 0.35 });
  g.fillStyle = 'rgba(200,200,205,0.25)'; for (let i = 0; i < W / 4; i++) g.fillRect(r() * W, d * 0.15, 2 + r() * 6, 1);   // dust on the top chord
}

/** concrete / rubber event floor (x, y, w, h px). o: panels (m), base col, tapeRuns [[u0,v0,u1,v1]] (cable runs under gaffer), spills, seed */
export function eventFloor(g, x, y, w, h, m, o = {}) {
  const { col = '#16161c', panels = 1.2, seed = 1, tapeRuns = [], spills = 12, marks = 30 } = o, r = R(seed);
  g.fillStyle = col; g.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / 600; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.12)'; g.fillRect(x + r() * w, y + r() * h, 1 + r() * 3, 1 + r() * 2); }
  g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = Math.max(1, 0.006 * m); for (let u = 0; u < w; u += panels * m) { g.beginPath(); g.moveTo(x + u, y); g.lineTo(x + u, y + h); g.stroke(); } for (let v = 0; v < h; v += panels * m) { g.beginPath(); g.moveTo(x, y + v); g.lineTo(x + w, y + v); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.05)'; for (let u = 0; u < w; u += panels * m) { g.beginPath(); g.moveTo(x + u + 2, y); g.lineTo(x + u + 2, y + h); g.stroke(); }
  for (let i = 0; i < marks; i++) { g.strokeStyle = `rgba(0,0,0,${0.2 + r() * 0.3})`; g.lineWidth = (0.01 + r() * 0.02) * m; const cx = x + r() * w, cy = y + r() * h, a = r() * 6.28; g.beginPath(); g.arc(cx, cy, (0.1 + r() * 0.4) * m, a, a + 0.6 + r()); g.stroke(); }   // rubber scuffs
  for (let i = 0; i < spills; i++) { const cx = x + r() * w, cy = y + r() * h, s = (0.08 + r() * 0.25) * m; g.fillStyle = 'rgba(255,255,255,0.05)'; g.beginPath(); g.ellipse(cx, cy, s, s * (0.5 + r() * 0.4), r() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 1.5; g.stroke(); }   // dried drink rings
  for (const [u0, v0, u1, v1] of tapeRuns) { const x0 = x + u0 * w, y0 = y + v0 * h, x1 = x + u1 * w, y1 = y + v1 * h, L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), tw = 0.05 * m;
    g.save(); g.translate(x0, y0); g.rotate(a); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, -tw * 0.4, L, tw * 0.8); g.fillStyle = '#26262e'; g.fillRect(0, -tw * 0.32, L, tw * 0.64); g.restore();   // cable bump
    for (let s = 0; s < L; s += (0.6 + r() * 0.8) * m) tape(g, x0 + Math.cos(a) * s - Math.sin(a) * tw, y0 + Math.sin(a) * s + Math.cos(a) * -tw, tw * 1.1, tw * 2, a + Math.PI / 2 * 0, '#202028', seed + s | 0); }
  for (let i = 0; i < 6; i++) { const cx = x + r() * w, cy = y + r() * h, s = 0.08 * m; tape(g, cx - s, cy, s * 2, 0.02 * m, 0.785, '#c8c040', seed + 90 + i); tape(g, cx - s * 0.7, cy - s * 0.7, s * 2, 0.02 * m, -0.785, '#c8c040', seed + 99 + i); }   // spike marks (X)
}
