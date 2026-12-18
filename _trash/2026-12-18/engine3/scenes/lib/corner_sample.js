// lib/corner_sample.js — // SET SAMPLE at hero level (docs/STYLE.md "Maximum detail, everywhere"): a boxing-arena ring corner, painted in Canvas 2D on cards.
// Real construction, from how arena rings are built: steel corner post inside a padded vinyl corner cushion, three ropes (wrapped
// in tape at the ties) running off to the turnbuckles, the ring apron with canvas over padding and a hanging black skirt; the
// corner's steel steps (diamond-plate treads, side stringers, welded rail); the cornerman's kit (galvanized bucket, sponge,
// towel, water bottle) and the stool; above, aluminium truss with PAR cans; beyond, a dark crowd with phone screens.
// Every surface carries wear: scuffs, rust at the welds, rosin and sweat on the canvas, tape ends, chipped paint, dust.
import * as K from '/core/kit.js'; import { rgrad, vgrad } from '/scenes/lib/flat2d.js';
const R = K.rnd;

// ---------- small painting helpers
const line = (g, pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
const poly = (g, pts, fill) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } };
function scratches(g, x, y, w, h, n, seed, col = 'rgba(255,255,255,0.18)', len = 0.06) {
  const r = R(seed); g.strokeStyle = col; g.lineCap = 'round';
  for (let k = 0; k < n; k++) { const sx = x + r() * w, sy = y + r() * h, a = (r() - 0.5) * 0.6, L = (0.3 + r()) * len * w; g.lineWidth = 0.6 + r() * 1.2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L); g.stroke(); } }
function speckle(g, x, y, w, h, n, seed, col, a) { const r = R(seed); for (let k = 0; k < n; k++) { g.fillStyle = `rgba(${col},${a * (0.3 + r())})`; const s = 0.8 + r() * 1.8; g.fillRect(x + r() * w, y + r() * h, s, s); } }
function grime(g, x, y, w, h, n, seed, col = '40,30,25', a = 0.12, rad = 0.08) {
  a *= 0.45; const r = R(seed); for (let k = 0; k < n; k++) { const cx = x + r() * w, cy = y + r() * h, rr = (0.3 + r()) * rad * Math.max(w, h);
    g.fillStyle = rgrad(g, cx, cy, rr, `rgba(${col},${a * (0.5 + r())})`, `rgba(${col},0)`); g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); } }
function rust(g, x, y, s, seed) { const r = R(seed); for (let k = 0; k < 14; k++) { const cx = x + (r() - 0.5) * s, cy = y + (r() - 0.3) * s * 0.8, rr = s * (0.05 + r() * 0.12);
  g.fillStyle = rgrad(g, cx, cy, rr, `rgba(${150 + r() * 40 | 0},${70 + r() * 30 | 0},30,0.55)`, 'rgba(120,60,30,0)'); g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); } }
function bolt(g, x, y, r) { g.fillStyle = rgrad(g, x - r * 0.3, y - r * 0.3, r * 1.2, '#d8dbe2', '#4b4f58'); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.strokeStyle = 'rgba(20,20,25,0.7)'; g.lineWidth = r * 0.25; g.stroke(); g.strokeStyle = 'rgba(30,30,35,0.8)'; g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(x - r * 0.5, y); g.lineTo(x + r * 0.5, y); g.stroke(); }
function weld(g, pts, w, seed) { const r = R(seed); for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (w * 0.7));
  for (let k = 0; k < n; k++) { const u = k / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; g.fillStyle = rgrad(g, x - w * 0.2, y - w * 0.2, w, 'rgba(200,195,190,0.9)', 'rgba(70,65,60,0.9)'); g.beginPath(); g.ellipse(x, y, w * (0.5 + r() * 0.15), w * 0.4, 0.6, 0, 7); g.fill(); } } }

// ---------- far layer: crowd in the dark, truss with PAR cans, haze glow under the lights
export function drawArenaFar(g, W, H) {
  g.fillStyle = vgrad(g, 0, H, '#030307', '#0b0912'); g.fillRect(0, 0, W, H);
  const r = R(3), tints = [[60, 40, 45], [35, 45, 70], [55, 55, 60], [70, 55, 35], [30, 50, 45], [75, 70, 80]];
  for (let row = 0; row < 9; row++) { const y = H * (0.42 + row * 0.07), sc = 0.45 + row * 0.12, lit = 0.3 + row * 0.06;
    for (let x = -30; x < W + 30; x += (20 + r() * 18) * sc) { const hh = (12 + r() * 7) * sc, yy = y + (r() - 0.5) * 8 * sc - (r() < 0.04 ? hh * 0.8 : 0), t = tints[r() * tints.length | 0], m = lit * (0.7 + r() * 0.35);
      const col = (k = 1) => `rgb(${t[0] * m * k | 0},${t[1] * m * k | 0},${t[2] * m * k | 0})`;
      g.fillStyle = col(); g.beginPath(); g.ellipse(x, yy + hh * 1.3, hh * (0.95 + r() * 0.3), hh * 0.8, 0, Math.PI, 0); g.fill(); g.fillRect(x - hh * 1.05, yy + hh * 1.3, hh * 2.1, hh * 2);          // shoulders
      g.fillStyle = `rgb(${32 * m | 0},${26 * m | 0},${26 * m | 0})`; g.fillRect(x - hh * 0.18, yy + hh * 0.35, hh * 0.36, hh * 0.6);                                                      // neck
      g.fillStyle = `rgb(${70 * m | 0},${55 * m | 0},${50 * m | 0})`; g.beginPath(); g.ellipse(x, yy, hh * 0.45, hh * 0.55, 0, 0, 7); g.fill();                                            // head
      const hair = r(); g.fillStyle = `rgb(${18 * m | 0},${14 * m | 0},${12 * m | 0})`;
      if (hair < 0.35) { g.beginPath(); g.ellipse(x, yy - hh * 0.2, hh * 0.48, hh * 0.38, 0, Math.PI, 0); g.fill(); }
      else if (hair < 0.5) { g.fillStyle = col(1.3); g.beginPath(); g.ellipse(x, yy - hh * 0.22, hh * 0.5, hh * 0.32, 0, Math.PI, 0); g.fill(); g.fillRect(x, yy - hh * 0.26, hh * 0.65, hh * 0.1); }   // cap
      else if (hair < 0.65) { g.beginPath(); g.ellipse(x, yy - hh * 0.05, hh * 0.55, hh * 0.62, 0, Math.PI * 0.95, Math.PI * 0.05); g.fill(); g.fillRect(x - hh * 0.55, yy - hh * 0.05, hh * 0.2, hh * 0.9); g.fillRect(x + hh * 0.35, yy - hh * 0.05, hh * 0.2, hh * 0.9); }   // long hair
      g.strokeStyle = `rgba(255,236,215,${0.06 + row * 0.022})`; g.lineWidth = Math.max(1, hh * 0.09); g.beginPath(); g.arc(x, yy, hh * 0.5, -2.7, -0.6); g.stroke();                       // rim from the ring lights
      g.beginPath(); g.arc(x, yy + hh * 1.3, hh * 0.95, -2.9, -1.9); g.stroke();
      if (r() < 0.06) { const px = x + hh * 0.35, py = yy + hh * 0.55; g.fillStyle = rgrad(g, px, py - hh * 0.4, hh * 1.4, 'rgba(200,220,255,0.45)', 'rgba(200,220,255,0)'); g.fillRect(px - hh * 2, py - hh * 2, hh * 4, hh * 4);   // phone light on the face
        g.fillStyle = 'rgba(235,242,255,0.95)'; g.fillRect(px - hh * 0.17, py - hh * 0.28, hh * 0.34, hh * 0.56); } }
    if (row < 8) { g.fillStyle = `rgba(14,12,20,${0.5 - row * 0.06})`; g.fillRect(0, y - H * 0.04, W, H * 0.08); } }        // depth haze between rows (thicker far away)
  g.fillStyle = rgrad(g, W * 0.5, H * 0.55, W * 0.45, 'rgba(255,225,190,0.12)', 'rgba(255,225,190,0)'); g.fillRect(0, 0, W, H);   // spill from the ring onto the first rows
  // truss: two chords with diagonal bracing, clamps and PAR cans with barn doors
  const truss = (y0, y1) => { const ch = (y) => { g.fillStyle = vgrad(g, y - 5, y + 5, '#b9bec8', '#4a4e57'); g.fillRect(0, y - 4, W, 8); };
    ch(y0); ch(y1); g.strokeStyle = '#7d828c'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x < W; x += 46) { g.moveTo(x, y0); g.lineTo(x + 23, y1); g.lineTo(x + 46, y0); } g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, y0 - 3); g.lineTo(W, y0 - 3); g.stroke(); };
  truss(H * 0.08, H * 0.14);
  for (let k = 0; k < 7; k++) { const x = W * (0.08 + k * 0.14), y = H * 0.17;
    g.fillStyle = '#16171c'; g.beginPath(); g.moveTo(x - 18, y - 22); g.lineTo(x + 18, y - 22); g.lineTo(x + 22, y + 12); g.lineTo(x - 22, y + 12); g.closePath(); g.fill();
    g.fillStyle = '#2a2c33'; g.fillRect(x - 3, y - 34, 6, 12); g.fillStyle = '#0e0f12'; g.fillRect(x - 30, y + 8, 12, 4); g.fillRect(x + 18, y + 8, 12, 4);
    g.fillStyle = rgrad(g, x, y + 14, 90, 'rgba(255,250,236,0.95)', 'rgba(255,250,236,0)'); g.fillRect(x - 90, y - 76, 180, 180);
    g.fillStyle = '#fffdf5'; g.beginPath(); g.ellipse(x, y + 12, 14, 6, 0, 0, 7); g.fill(); }
}

// ---------- the ring corner: post in its padded cushion, three ropes with tape wraps running left into depth, apron and skirt
export function drawKit(g, W, H) {
  const r = R(55);
  for (const [x, w] of [[W * 0.32, 150], [W * 0.6, 45], [W * 0.8, 110]]) { g.fillStyle = 'rgba(0,0,0,0.65)'; g.beginPath(); g.ellipse(x + 10, H * 0.95, w, 14, 0, 0, 7); g.fill(); }
  // stool
  const sx = W * 0.8, sy = H * 0.95 - 250;
  line(g, [[sx - 50, sy + 10], [sx - 70, H * 0.95]], 9, '#9aa0aa'); line(g, [[sx + 50, sy + 10], [sx + 70, H * 0.95]], 9, '#9aa0aa'); line(g, [[sx, sy + 10], [sx, H * 0.97]], 9, '#6b7079');
  line(g, [[sx - 60, sy + 150], [sx + 60, sy + 150]], 6, '#7d838c');
  for (const fx of [-70, 70]) { g.fillStyle = '#111'; g.fillRect(sx + fx * 1.0 - 8, sy + 225, 16, 10); }
  g.fillStyle = vgrad(g, sy - 6, sy + 22, '#16151a', '#050406'); g.beginPath(); g.ellipse(sx, sy + 8, 96, 26, 0, 0, 7); g.fill(); g.fillStyle = vgrad(g, sy - 24, sy + 16, '#3a3840', '#141318'); g.beginPath(); g.ellipse(sx, sy, 96, 26, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,225,0.35)'; g.beginPath(); g.ellipse(sx - 18, sy - 10, 58, 8, -0.05, 0, 7); g.fill();
  scratches(g, sx - 70, sy - 18, 140, 30, 30, 56, 'rgba(255,255,255,0.18)', 0.08); g.fillStyle = 'rgba(220,200,150,0.6)'; g.beginPath(); g.ellipse(sx + 30, sy + 2, 10, 4, 0.2, 0, 7); g.fill();   // foam through a split
  // bucket: galvanized, rolled rim, two ribs, dents, water line, wire handle
  const bx = W * 0.32, bb = H * 0.95, bt = bb - 250, rt = 125, rb2 = 98;
  const body = () => poly(g, [[bx - rt, bt], [bx + rt, bt], [bx + rb2, bb], [bx - rb2, bb]]);
  body(); const bg = g.createLinearGradient(bx - rt, 0, bx + rt, 0); bg.addColorStop(0, '#3e434b'); bg.addColorStop(0.3, '#c9ced6'); bg.addColorStop(0.42, '#f4f6f9'); bg.addColorStop(0.6, '#8b919b'); bg.addColorStop(1, '#2b2f35'); g.fillStyle = bg; g.fill();
  g.save(); body(); g.clip(); for (let k = 0; k < 160; k++) { const x = bx - rt + r() * rt * 2, y = bt + r() * (bb - bt); g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '20,25,30'},${0.05 + r() * 0.08})`; g.beginPath(); g.ellipse(x, y, 4 + r() * 10, 2 + r() * 5, r() * 3, 0, 7); g.fill(); }   // spangle of zinc
  for (const f of [0.35, 0.7]) { const y = bt + (bb - bt) * f; line(g, [[bx - 140, y], [bx + 140, y]], 6, 'rgba(20,22,26,0.45)'); line(g, [[bx - 140, y - 4], [bx + 140, y - 4]], 2, 'rgba(255,255,255,0.4)'); }
  g.fillStyle = 'rgba(10,12,16,0.35)'; g.beginPath(); g.ellipse(bx - 40, bt + (bb - bt) * 0.55, 26, 16, 0.3, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(bx - 46, bt + (bb - bt) * 0.52, 14, 6, 0.3, 0, 7); g.fill();   // a dent
  grime(g, bx - rt, bb - 40, rt * 2, 40, 8, 57, '50,40,30', 0.35, 0.1); rust(g, bx + rb2 - 10, bb - 12, 40, 58); g.restore();
  g.fillStyle = vgrad(g, bt - 16, bt + 16, '#f3f5f8', '#5a5f68'); g.beginPath(); g.ellipse(bx, bt, rt + 6, 20, 0, 0, 7); g.fill();                                // rolled rim
  g.fillStyle = vgrad(g, bt - 12, bt + 12, '#2c4a5c', '#0f1c24'); g.beginPath(); g.ellipse(bx, bt + 2, rt - 6, 15, 0, 0, 7); g.fill();                             // water
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(bx - 30, bt - 1, 40, 3, 0, 0, 7); g.fill();
  g.strokeStyle = '#2a2d33'; g.lineWidth = 6; g.beginPath(); g.moveTo(bx - rt - 2, bt + 14); g.bezierCurveTo(bx - rt - 20, bt - 120, bx + rt + 20, bt - 120, bx + rt + 2, bt + 14); g.stroke();
  g.strokeStyle = '#b8bdc6'; g.lineWidth = 3.5; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(bx - rt - 6, bt); g.bezierCurveTo(bx - rt - 22, bt - 118, bx + rt + 18, bt - 118, bx + rt - 2, bt); g.stroke();
  for (const sx2 of [-1, 1]) { g.fillStyle = vgrad(g, bt + 4, bt + 28, '#e3e6ea', '#5b6068'); g.beginPath(); g.ellipse(bx + sx2 * (rt - 4), bt + 16, 9, 13, 0, 0, 7); g.fill(); bolt(g, bx + sx2 * (rt - 4), bt + 18, 3); }   // ear lugs
  // sponge on the rim: yellow, pores, soaked darker at the bottom
  const spx = bx + 40, spy = bt - 18; g.fillStyle = vgrad(g, spy - 26, spy + 20, '#ffd54a', '#a87d10'); g.beginPath(); g.ellipse(spx, spy, 46, 24, -0.15, 0, 7); g.fill();
  for (let k = 0; k < 90; k++) { const a = r() * 6.3, d = r(); g.fillStyle = 'rgba(110,70,0,0.55)'; g.beginPath(); g.arc(spx + Math.cos(a) * d * 40, spy + Math.sin(a) * d * 20, 1 + r() * 2.2, 0, 7); g.fill(); }
  // towel over the rim: white terry with folds, a damp grey patch, a red stripe
  g.fillStyle = vgrad(g, bt - 10, bt + 160, '#f7f5f0', '#a9a69e'); g.beginPath(); g.moveTo(bx - rt - 6, bt - 6); g.quadraticCurveTo(bx - 60, bt - 30, bx - 20, bt - 4); g.lineTo(bx - 34, bt + 150); g.quadraticCurveTo(bx - 80, bt + 170, bx - rt - 14, bt + 140); g.closePath(); g.fill();
  line(g, [[bx - rt + 6, bt + 100], [bx - 32, bt + 108]], 9, '#b3202a'); for (let k = 0; k < 5; k++) { const x0 = bx - rt + 4 + k * 17; const gr = g.createLinearGradient(x0, 0, x0 + 14, 0); gr.addColorStop(0, 'rgba(110,105,95,0)'); gr.addColorStop(0.5, 'rgba(110,105,95,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0.25)');
    g.save(); g.beginPath(); g.moveTo(bx - rt - 6, bt - 6); g.quadraticCurveTo(bx - 60, bt - 30, bx - 20, bt - 4); g.lineTo(bx - 34, bt + 150); g.quadraticCurveTo(bx - 80, bt + 170, bx - rt - 14, bt + 140); g.closePath(); g.clip();
    g.fillStyle = gr; g.beginPath(); g.moveTo(x0, bt - 20); g.quadraticCurveTo(x0 + 8, bt + 70, x0 - 4, bt + 170); g.lineTo(x0 + 10, bt + 170); g.quadraticCurveTo(x0 + 22, bt + 70, x0 + 14, bt - 20); g.fill(); g.restore(); }
  for (let k = 0; k < 200; k++) { g.fillStyle = 'rgba(150,145,135,0.25)'; g.fillRect(bx - rt + r() * 90, bt + r() * 150, 2, 2); } grime(g, bx - 90, bt + 80, 50, 60, 4, 59, '120,120,130', 0.25, 0.3);
  // water bottle: clear plastic, blue cap, water level, condensation dots, no label text
  const wx = W * 0.6, wb = H * 0.95, wt = wb - 230; g.fillStyle = 'rgba(95,120,150,0.45)'; g.strokeStyle = 'rgba(210,225,245,0.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(wx - 30, wb); g.lineTo(wx - 30, wt + 50); g.quadraticCurveTo(wx - 30, wt + 20, wx - 12, wt + 10); g.lineTo(wx + 12, wt + 10); g.quadraticCurveTo(wx + 30, wt + 20, wx + 30, wt + 50); g.lineTo(wx + 30, wb); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(200,220,240,0.6)'; g.fillRect(wx - 12, wt + 4, 24, 10);
  g.fillStyle = 'rgba(70,110,150,0.4)'; g.fillRect(wx - 29, wt + 90, 58, wb - wt - 90); line(g, [[wx - 29, wt + 90], [wx + 29, wt + 90]], 2, 'rgba(230,245,255,0.8)');
  g.fillStyle = '#1f5fd0'; g.fillRect(wx - 13, wt - 8, 26, 20); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(wx - 13, wt - 8, 26, 4); line(g, [[wx - 22, wt + 40], [wx - 22, wb - 10]], 4, 'rgba(255,255,255,0.7)');
  for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(220,235,250,0.35)'; g.beginPath(); g.arc(wx - 25 + r() * 50, wt + 100 + r() * (wb - wt - 110), 1 + r() * 1.6, 0, 7); g.fill(); }
}

// ---------- canvas floor of the ring: off-white canvas, weave, rosin, sweat stains, scuffs (a plane in perspective)

export function drawCornerScene(g, W, H) {
  const px = W * 0.56, yh = H * 0.36, kL = 0.55, kR = 0.72;          // post x, horizon, perspective squeeze to the left/right edges
  const at = (yPost, side) => yh + (yPost - yh) * (side < 0 ? kL : kR);
  const edgeX = side => side < 0 ? 0 : W;
  const r = R(201);
  // floor (concrete, spill light pool near the corner, cables, tape)
  const fl = [[0, at(H * 0.86, -1)], [px, H * 0.86], [W, at(H * 0.86, 1)], [W, H], [0, H]];
  poly(g, fl, vgrad(g, H * 0.6, H, '#3a3840', '#141318'));
  g.save(); poly(g, fl); g.clip();
  g.fillStyle = rgrad(g, W * 0.45, H * 0.92, W * 0.45, 'rgba(255,228,195,0.35)', 'rgba(255,230,200,0)'); g.fillRect(0, 0, W, H);
  speckle(g, 0, H * 0.6, W, H * 0.4, 9000, 202, '0,0,0', 0.35); speckle(g, 0, H * 0.6, W, H * 0.4, 5000, 203, '170,165,180', 0.18);
  for (const [x, c] of [[W * 0.2, '255,236,210'], [W * 0.5, '255,240,220'], [W * 0.78, '210,220,255']]) { const gr = g.createLinearGradient(x - 60, 0, x + 60, 0); gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(0.5, `rgba(${c},0.1)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - 60, H * 0.7, 120, H * 0.3); }   // polished-concrete reflections of the rig lights
  { const rc = R(209); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) { let x = rc() * W, y = H * (0.8 + rc() * 0.18); g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 8; q++) { x += 15 + rc() * 30; y += (rc() - 0.5) * 12; g.lineTo(x, y); } g.stroke(); } }   // hairline cracks
  scratches(g, 0, H * 0.75, W, H * 0.25, 120, 204, 'rgba(160,160,175,0.12)', 0.03);
  line(g, [[0, H * 0.93], [W * 0.3, H * 0.9], [W * 0.62, H * 0.97], [W, H * 0.94]], 10, '#050506');            // a power cable
  for (const u of [0.12, 0.47, 0.83]) { g.save(); g.translate(W * u, H * (0.92 + (u - 0.5) * 0.04)); g.rotate(-0.06); g.fillStyle = '#3a3a42'; g.fillRect(-55, -14, 110, 28); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-55, -14, 110, 3); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-55, 11, 110, 3); g.fillStyle = 'rgba(58,58,66,1)'; g.beginPath(); g.moveTo(55, -14); g.lineTo(64, -6); g.lineTo(58, 4); g.lineTo(55, 14); g.fill(); g.restore(); }   // gaffer tape
  g.restore();
  // skirt: black, folds catching light, staples, dust at the hem
  const skTop = s => at(H * 0.62, s), skBot = s => at(H * 0.86, s);
  const sk = [[0, skTop(-1)], [px, H * 0.62], [W, skTop(1)], [W, skBot(1)], [px, H * 0.86], [0, skBot(-1)]];
  poly(g, sk, vgrad(g, H * 0.58, H * 0.86, '#2c2934', '#100e14')); g.save(); poly(g, sk); g.clip();
  for (let k = 0; k < 70; k++) { const u = r(), s = u < 0.55 ? -1 : 1, x = s < 0 ? px * (u / 0.55) : px + (W - px) * ((u - 0.55) / 0.45), tf = Math.abs(x - px) / (s < 0 ? px : W - px);
    const y0 = H * 0.62 + (skTop(s) - H * 0.62) * tf, y1 = H * 0.86 + (skBot(s) - H * 0.86) * tf; g.strokeStyle = `rgba(170,165,200,${0.07 + r() * 0.12})`; g.lineWidth = (3 + r() * 7) * (1 - 0.5 * tf); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + (r() - 0.5) * 14, (y0 + y1) / 2, x + (r() - 0.5) * 10, y1); g.stroke(); }
  grime(g, 0, H * 0.7, W, H * 0.2, 30, 205, '120,110,100', 0.12, 0.03); g.restore();
  line(g, [[0, skBot(-1)], [px, H * 0.86], [W, skBot(1)]], 10, 'rgba(0,0,0,0.6)');
  // apron edge: padded blue vinyl band with the bright canvas lip above it
  const ap = (s, f) => at(H * (0.58 + f * 0.04), s);
  const band = [[0, ap(-1, 0)], [px, H * 0.58], [W, ap(1, 0)], [W, ap(1, 1)], [px, H * 0.62], [0, ap(-1, 1)]];
  poly(g, band, vgrad(g, H * 0.5, H * 0.62, '#2a4fd0', '#0d1b5a')); g.save(); poly(g, band); g.clip();
  scratches(g, 0, H * 0.45, W, H * 0.2, 140, 206, 'rgba(200,215,255,0.25)', 0.02); grime(g, 0, H * 0.45, W, H * 0.2, 30, 207, '0,0,20', 0.3, 0.03); g.restore();
  line(g, [[0, ap(-1, 0)], [px, H * 0.58], [W, ap(1, 0)]], 6, 'rgba(255,248,235,0.95)');                       // canvas lip lit from above
  line(g, [[0, ap(-1, 0) + 5], [px, H * 0.58 + 5], [W, ap(1, 0) + 5]], 3, 'rgba(120,150,255,0.6)');
  // ropes: both sides, perspective thickness, sag, twist, tape wraps
  const ropes = [['#c4202d', '#ff7a76', '#4e0810'], ['#ebe6ef', '#ffffff', '#7e7787'], ['#2547c4', '#86a0ff', '#0c1850']];
  ropes.forEach(([c, hi, sh], i) => { const yP = H * (0.2 + i * 0.12), tP = H * 0.032;
    for (const s of [-1, 1]) { const yE = at(yP, s), tE = tP * (s < 0 ? kL : kR), xE = edgeX(s);
      const edge = (u, q) => [px + (xE - px) * u, yP + (yE - yP) * u + Math.sin(u * Math.PI) * H * 0.012 * (s < 0 ? 1.4 : 1) + q * (tP + (tE - tP) * u) / 2];
      const N = 50, up = [], dn = []; for (let k = 0; k <= N; k++) { up.push(edge(k / N, -1)); dn.push(edge(k / N, 1)); }
      const shape = [...up, ...dn.slice().reverse()]; poly(g, shape, vgrad(g, yP - tP, yP + tP, hi, sh));
      g.save(); poly(g, shape); g.clip(); const nT = 120;
      g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 2.5; for (let k = 0; k < nT; k++) { const u = k / nT, [x0, y0] = edge(u, -1), [x1, y1] = edge(u + 0.01, 1); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
      line(g, up.map((p, k) => { const [x, y] = edge(k / N, -0.45); return [x, y]; }), tP * 0.14, 'rgba(255,255,255,0.6)');
      grime(g, Math.min(px, xE), yP - tP * 2, Math.abs(xE - px), tP * 4, 16, 210 + i * 3 + s, '30,20,20', 0.25, 0.02); g.restore();
      for (const u of [0.32, 0.72]) { const [x, y] = edge(u, 0), t = tP + (tE - tP) * u; g.fillStyle = vgrad(g, y - t, y + t, '#f5f2e8', '#8b867c'); g.fillRect(x - t * 0.9, y - t * 0.6, t * 1.8, t * 1.2);
        g.strokeStyle = 'rgba(60,55,50,0.55)'; g.lineWidth = 1.4; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x - t * 0.9 + k * t * 0.42, y - t * 0.6); g.lineTo(x - t * 0.7 + k * t * 0.42, y + t * 0.6); g.stroke(); }
        grime(g, x - t, y - t, t * 2, t * 2, 3, 220 + k0(u, s, i), '80,60,40', 0.35, 0.3); } } });
  function k0(u, s, i) { return (u * 10 | 0) + s * 3 + i * 7; }
  // corner cushion (padded vinyl over the steel post): highlight, seams, stitching, worn shine where gloves rub
  const pw = W * 0.075, ct = H * 0.12, cb = H * 0.585, cx = px;
  g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(cx - pw * 0.42, cb, pw * 0.84, H * 0.03);
  const cush = () => { const rr = pw * 0.22; g.beginPath(); g.moveTo(cx - pw / 2, ct + rr); g.quadraticCurveTo(cx - pw / 2, ct, cx - pw / 2 + rr, ct); g.lineTo(cx + pw / 2 - rr, ct); g.quadraticCurveTo(cx + pw / 2, ct, cx + pw / 2, ct + rr);
    g.lineTo(cx + pw / 2, cb - rr * 0.5); g.quadraticCurveTo(cx + pw / 2, cb, cx + pw / 2 - rr, cb); g.lineTo(cx - pw / 2 + rr, cb); g.quadraticCurveTo(cx - pw / 2, cb, cx - pw / 2, cb - rr * 0.5); g.closePath(); };
  cush(); g.fillStyle = '#a3121c'; g.fill(); g.save(); cush(); g.clip();
  const hg = g.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0);                     // cylinder: key from the upper left, core shadow right, bounce at the far edge
  [[0, 'rgba(255,150,140,0.35)'], [0.12, 'rgba(255,205,195,0.55)'], [0.22, 'rgba(255,170,160,0.25)'], [0.45, 'rgba(0,0,0,0)'], [0.78, 'rgba(25,0,4,0.6)'], [0.92, 'rgba(20,0,4,0.55)'], [1, 'rgba(120,60,90,0.35)']].forEach(([o, c]) => hg.addColorStop(o, c));
  g.fillStyle = hg; g.fillRect(cx - pw, ct, pw * 2, cb - ct); g.fillStyle = vgrad(g, ct, cb, 'rgba(255,235,220,0.22)', 'rgba(0,0,0,0.45)'); g.fillRect(cx - pw, ct, pw * 2, cb - ct);
  const rc = R(233); for (let k = 0; k < 16; k++) { const x = cx - pw / 2 + pw * (0.08 + rc() * 0.84), y0 = ct + (cb - ct) * rc() * 0.8, L = (cb - ct) * (0.08 + rc() * 0.18), bend = (rc() - 0.5) * 10;     // vinyl creases
    g.strokeStyle = 'rgba(30,0,5,0.45)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + bend, y0 + L / 2, x + bend * 0.3, y0 + L); g.stroke();
    g.strokeStyle = 'rgba(255,200,190,0.3)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 2.5, y0); g.quadraticCurveTo(x + bend - 2.5, y0 + L / 2, x + bend * 0.3 - 2.5, y0 + L); g.stroke(); }
  for (const fy of [0.32, 0.64]) { const y = ct + (cb - ct) * fy; line(g, [[cx - pw / 2, y], [cx + pw / 2, y]], 3, 'rgba(40,0,6,0.85)'); line(g, [[cx - pw / 2, y + 2.5], [cx + pw / 2, y + 2.5]], 1.2, 'rgba(255,170,160,0.35)');
    g.setLineDash([6, 6]); line(g, [[cx - pw / 2, y - 8], [cx + pw / 2, y - 8]], 1.6, 'rgba(255,205,195,0.6)'); line(g, [[cx - pw / 2, y + 10], [cx + pw / 2, y + 10]], 1.6, 'rgba(255,205,195,0.6)'); g.setLineDash([]); }
  for (const fy of [0.07, 0.93]) { const y = ct + (cb - ct) * fy; g.fillStyle = vgrad(g, y - 9, y + 9, '#2a2a30', '#070709'); g.fillRect(cx - pw / 2, y - 9, pw, 18); line(g, [[cx - pw / 2, y - 7], [cx + pw / 2, y - 7]], 1.5, 'rgba(255,255,255,0.25)');   // velcro tie straps
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(cx - pw / 2, y + 9, pw, 6); bolt(g, cx + pw * 0.3, y, 4); }
  scratches(g, cx - pw / 2, ct, pw * 0.55, cb - ct, 22, 230, 'rgba(255,225,215,0.18)', 0.08); speckle(g, cx - pw / 2, ct, pw, cb - ct, 1500, 231, '30,0,5', 0.35);
  { const y = ct + (cb - ct) * 0.48; g.fillStyle = rgrad(g, cx - pw * 0.1, y, pw * 0.4, 'rgba(225,190,185,0.22)', 'rgba(225,190,185,0)'); g.fillRect(cx - pw, y - pw, pw * 2, pw * 2); }   // one scuffed matte patch where heads and gloves hit
  g.strokeStyle = 'rgba(40,0,6,0.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + pw * 0.08, ct + (cb - ct) * 0.8); g.lineTo(cx + pw * 0.3, ct + (cb - ct) * 0.84); g.stroke();
  g.fillStyle = 'rgba(215,198,140,0.9)'; g.beginPath(); g.ellipse(cx + pw * 0.19, ct + (cb - ct) * 0.823, pw * 0.08, 3.5, 0.18, 0, 7); g.fill();
  g.restore(); cush(); g.strokeStyle = '#1a0306'; g.lineWidth = 3; g.stroke();
  g.fillStyle = vgrad(g, ct - 26, ct + 4, '#b9bec8', '#3c3f46'); g.fillRect(cx - pw * 0.12, ct - 26, pw * 0.24, 30); bolt(g, cx, ct - 12, 7);     // post top sticking out
  // steps: 3 steel treads in 3/4 (we see their right side as a sawtooth stringer), standing on the floor against the left apron
  const sx0 = W * 0.15, sw = W * 0.2, fy = at(H * 0.86, -1) + (H * 0.86 - at(H * 0.86, -1)) * ((W * 0.27) / px), topY = at(H * 0.58, -1) + (H * 0.58 - at(H * 0.58, -1)) * ((W * 0.33) / px);
  const nS = 3, rise = (fy - topY) / nS, dx = W * 0.022, dy = H * 0.012;        // each step is one tread deeper: back = right and up in this view
  const X = k => sx0 + k * dx, Y = k => fy - rise * (k + 1) - k * dy;           // riser k: x from X(k) to X(k)+sw, top at Y(k)
  g.fillStyle = 'rgba(0,0,0,0.7)'; g.beginPath(); g.ellipse(sx0 + sw * 0.6 + dx, fy + 4, sw * 0.75, H * 0.018, 0, 0, 7); g.fill();     // contact shadow
  // right stringer: sawtooth plate
  const st = [[X(0) + sw, fy]]; for (let k = 0; k < nS; k++) { st.push([X(k) + sw, Y(k)]); st.push([X(k + 1) + sw, Y(k) - dy]); } st.push([X(nS) + sw, fy - nS * dy]);
  poly(g, st, vgrad(g, topY, fy, '#6d727c', '#2a2d33')); g.save(); poly(g, st); g.clip();
  for (let k = 0; k < 60; k++) { const y = topY + r() * (fy - topY); line(g, [[X(0) + sw, y], [X(nS) + sw, y - nS * dy]], 1, `rgba(255,255,255,${0.03 + r() * 0.07})`); }
  rust(g, X(0) + sw + dx, fy - 10, 50, 283); grime(g, X(0) + sw, fy - rise, nS * dx, rise, 6, 284, '20,15,10', 0.4, 0.3); g.restore();
  poly(g, st); g.strokeStyle = 'rgba(10,10,12,0.8)'; g.lineWidth = 2; g.stroke();
  for (let k = 0; k < nS; k++) bolt(g, X(k) + sw + dx * 0.5, Y(k) + rise * 0.5 - dy * 0.5, 5);
  for (let k = nS - 1; k >= 0; k--) { const xa = X(k), xb = X(k) + sw, yT = Y(k);
    // tread top: from the nosing back one tread (to the next riser)
    const top = [[xa, yT], [xb, yT], [xb + dx, yT - dy], [xa + dx, yT - dy]]; poly(g, top, vgrad(g, yT - dy, yT, '#c3c8d2', '#8a909b'));
    g.save(); poly(g, top); g.clip(); for (let q = 0; q < 40; q++) { const x = xa + dx * 0.5 + sw * (q / 40), y = yT - dy * 0.5;
      g.save(); g.translate(x, y); g.rotate(q % 2 ? 0.5 : -0.5); g.fillStyle = 'rgba(25,27,32,0.5)'; g.fillRect(-6, -1, 12, 3); g.fillStyle = 'rgba(245,248,252,0.8)'; g.fillRect(-6, -2, 11, 2); g.restore(); }
    grime(g, xa + sw * 0.3, yT - dy, sw * 0.4, dy, 3, 255 + k, '30,25,20', 0.5, 0.15); g.restore();
    // riser down to the tread below (the bottom one to the floor)
    const yb = k ? Y(k - 1) - dy * 0 : fy; poly(g, [[xa, yT], [xb, yT], [xb, yb], [xa, yb]], vgrad(g, yT, yb, '#596069', '#1e2126'));
    scratches(g, xa, yT, sw, yb - yT, 50, 240 + k, 'rgba(230,235,245,0.2)', 0.05); speckle(g, xa, yT, sw, yb - yT, 900, 250 + k, '10,10,12', 0.3);
    { const gr = g.createLinearGradient(0, yb - (yb - yT) * 0.35, 0, yb); gr.addColorStop(0, 'rgba(60,45,30,0)'); gr.addColorStop(1, 'rgba(60,45,30,0.35)'); g.fillStyle = gr; g.fillRect(xa, yb - (yb - yT) * 0.35, sw, (yb - yT) * 0.35); }   // dust settles at the foot of each riser
    line(g, [[xa, yT], [xb, yT]], 4, 'rgba(252,253,255,0.95)');
    g.fillStyle = '#c9a227'; g.fillRect(xa + 8, yT + 5, sw - 16, 11); scratches(g, xa + 8, yT + 5, sw - 16, 11, 60, 260 + k, 'rgba(40,30,10,0.55)', 0.02);
    for (let q = 0; q < 6; q++) { const x = xa + 8 + r() * (sw - 40); g.fillStyle = '#2a2c31'; g.fillRect(x, yT + 5, 8 + r() * 22, 11); }
    bolt(g, xa + 16, yT + (yb - yT) * 0.6, 6); bolt(g, xb - 16, yT + (yb - yT) * 0.6, 6); weld(g, [[xb - 2, yT + 4], [xb - 2, yb - 4]], 5, 290 + k); }
  // handrail on the left: welded tube, chipped white paint, rust at the foot
  const rail = (pts, w) => { line(g, pts, w + 5, '#0b0c0f'); line(g, pts, w, '#cfd2d8'); line(g, pts.map(([x, y]) => [x - w * 0.22, y - w * 0.15]), w * 0.3, 'rgba(255,255,255,0.9)'); line(g, pts.map(([x, y]) => [x + w * 0.25, y + w * 0.2]), w * 0.25, 'rgba(60,65,80,0.7)'); };
  const rA = [X(0) + 10, fy - 2], rB = [X(0) + 10, fy - H * 0.22], rC = [X(nS) + 10, Y(nS - 1) - H * 0.2], rD = [X(nS) + 10, Y(nS - 1) - dy];
  rail([rD, rC], 11); rail([rA, rB], 13); rail([rB, rC], 12);
  for (let k = 0; k < 8; k++) { const u = r(), x = rB[0] + (rC[0] - rB[0]) * u, y = rB[1] + (rC[1] - rB[1]) * u; g.fillStyle = '#5a5e66'; g.beginPath(); g.ellipse(x, y + 1, 3 + r() * 5, 2 + r() * 2, -0.5, 0, 7); g.fill(); }
  rust(g, rA[0], rA[1] - 10, 34, 281); weld(g, [[rB[0] - 6, rB[1] + 3], [rB[0] + 8, rB[1] - 4]], 6, 282);
}
