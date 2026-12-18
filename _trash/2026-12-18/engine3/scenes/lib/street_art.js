// Detailed flat-vector street art for 2.5D scenes (Canvas 2D). Studied from real old-town streets at blue hour:
// plaster facades with mottling, damp and drip stains; deep window reveals, white frames with mullions, stone sills; lit interiors
// (lamp, curtains, plants, shelves) vs. unlit glass reflecting the sky; panelled doors with transoms and wall lamps; a café shopfront
// (stallriser, pilasters, fascia, cornice); drainpipes; tiled roofs with dormers and chimneys; cobbles, granite curbs, slab sidewalks;
// bicycles, bistro furniture, an A-board, planters. Everything in pixels with an explicit m = pixels per metre. No text, no brands.
import * as K from '/core/kit.js';

export const PAL = {
  sky: ['#0b1440', '#1d2f7a', '#3d5bb0', '#8fa6d8'],
  walls: ['#8e93b8', '#d9a548', '#b8503a', '#6f8fb0', '#c7c08f', '#9c6b8c', '#d78a5a', '#7e9a86'],
  frame: '#e8e2d6', frameS: '#a9a193', sill: '#cfc6b6', glassD: '#1b2550', glassM: '#33437f', warm: '#ffc874', warmD: '#e8893c', warmL: '#ffe7b0',
  roof: '#3a2f3a', roofL: '#55454f', ink: '#120d18', door: ['#2f3d34', '#5a2c2c', '#26344f', '#4a3a2e'], metal: '#2a2a33',
  stone: ['#5d5f73', '#6a6779', '#56596c', '#727085', '#4f5266', '#66687c'], slab: '#7c7a8c', curb: '#9b98a8',
};

export const lerp = (a, b, t) => a + (b - a) * t;
export function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`; }
export function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
const RR = (g, x, y, w, h, r) => { r = Math.max(0, Math.min(r, w / 2, h / 2)); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const vg = (g, y0, y1, stops) => { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const hg = (g, x0, x1, stops) => { const gr = g.createLinearGradient(x0, 0, x1, 0); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r, c0, c1) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };

/** plaster wall texture: base colour, large soft mottling, fine grain, rising damp, grime under the cornice */
export function plaster(g, x, y, w, h, col, m, rnd) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = vg(g, y, y + h, [[0, shade(col, -0.12)], [0.15, col], [0.85, shade(col, -0.05)], [1, shade(col, -0.25)]]); g.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / (m * m) * 2.2; i++) { const cx = x + rnd() * w, cy = y + rnd() * h, r = (0.3 + rnd() * 1.4) * m; g.fillStyle = rg(g, cx, cy, r, rnd() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(20,10,30,0.06)', 'rgba(0,0,0,0)'); g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  for (let i = 0; i < w * h / (m * m) * 220; i++) { g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'; g.fillRect(x + rnd() * w, y + rnd() * h, 2, 2); }
  g.fillStyle = vg(g, y + h - 0.7 * m, y + h, [[0, 'rgba(30,20,40,0)'], [1, 'rgba(30,20,40,0.35)']]); g.fillRect(x, y + h - 0.7 * m, w, 0.7 * m);   // rising damp
  g.fillStyle = vg(g, y, y + 0.6 * m, [[0, 'rgba(20,15,30,0.3)'], [1, 'rgba(20,15,30,0)']]); g.fillRect(x, y, w, 0.6 * m);                       // grime under the eaves
  g.restore();
}
/** brick wall: running bond, per-brick tone jitter, recessed mortar, a few darker burnt bricks */
export function bricks(g, x, y, w, h, col, m, rnd) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = shade(col, -0.45); g.fillRect(x, y, w, h);
  const bw = 0.22 * m, bh = 0.065 * m, mort = Math.max(1.5, 0.012 * m);
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh + mort) for (let xx = x - (row % 2) * bw / 2; xx < x + w; xx += bw + mort) {
    g.fillStyle = shade(col, (rnd() - 0.5) * 0.22 - (rnd() > 0.93 ? 0.25 : 0)); g.fillRect(xx, yy, bw, bh);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(xx, yy, bw, Math.max(1, bh * 0.18)); }
  g.restore();
}

/** a window with a deep reveal. lit: warm interior with lamp, curtains, plant/shelf; else sky reflection. panes: [cols, rows] */
export function windowW(g, x, y, w, h, m, rnd, { lit = false, panes = [2, 3], wall = '#8e93b8', box = false, arch = false, curtain = true } = {}) {
  const rv = 0.09 * m, fr = Math.max(3, 0.05 * m);
  // reveal (depth into the wall): dark top/left, a lighter return on the right
  g.fillStyle = shade(wall, -0.45); RR(g, x - rv * 0.4, y - rv * 0.4, w + rv * 0.8, h + rv * 0.6, arch ? w / 2 : 3); g.fill();
  g.fillStyle = shade(wall, -0.2); g.beginPath(); g.moveTo(x + w + rv * 0.4, y - rv * 0.4); g.lineTo(x + w + rv * 0.4, y + h); g.lineTo(x + w - rv * 0.3, y + h); g.lineTo(x + w - rv * 0.3, y + rv * 0.3); g.closePath(); g.fill();
  // glass
  g.save(); RR(g, x, y, w, h, arch ? w / 2 : 2); g.clip();
  if (lit) {
    g.fillStyle = vg(g, y, y + h, [[0, '#ffd88f'], [0.55, PAL.warm], [1, PAL.warmD]]); g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(140,70,40,0.35)'; g.fillRect(x, y + h * 0.78, w, h * 0.22);                                         // back wall / furniture band
    const k = rnd();
    if (k < 0.4) { g.fillStyle = 'rgba(90,40,30,0.55)'; for (let i = 0; i < 3; i++) g.fillRect(x + w * 0.1, y + h * (0.35 + i * 0.16), w * 0.8, h * 0.025);   // bookshelf
      for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(${90 + rnd() * 80 | 0},${40 + rnd() * 40 | 0},${30 + rnd() * 50 | 0},0.6)`; const bx = x + w * (0.12 + rnd() * 0.72); g.fillRect(bx, y + h * (0.22 + Math.floor(rnd() * 3) * 0.16), w * 0.04, h * 0.12); } }
    else if (k < 0.75) { g.fillStyle = rg(g, x + w * 0.5, y + h * 0.18, w * 0.5, 'rgba(255,250,220,0.95)', 'rgba(255,240,200,0)'); g.fillRect(x, y, w, h);   // ceiling lamp
      g.fillStyle = 'rgba(70,35,25,0.7)'; g.beginPath(); g.moveTo(x + w * 0.38, y + h * 0.2); g.lineTo(x + w * 0.62, y + h * 0.2); g.lineTo(x + w * 0.56, y + h * 0.12); g.lineTo(x + w * 0.44, y + h * 0.12); g.fill();
      g.fillRect(x + w * 0.495, y, w * 0.01, h * 0.12); }
    else { g.fillStyle = 'rgba(60,40,30,0.55)'; g.beginPath(); g.ellipse(x + w * 0.5, y + h * 0.62, w * 0.16, h * 0.2, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x + w * 0.5, y + h * 0.36, w * 0.1, 0, 7); g.fill(); }   // a person silhouette
    if (rnd() > 0.4) { g.fillStyle = 'rgba(40,70,40,0.8)'; for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; g.beginPath(); g.ellipse(x + w * 0.78 + Math.sin(a) * w * 0.08, y + h * 0.82 - Math.cos(a) * h * 0.08, w * 0.03, h * 0.07, a, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(120,60,40,0.9)'; g.fillRect(x + w * 0.72, y + h * 0.86, w * 0.12, h * 0.1); }                       // plant on the inner sill
    if (curtain) for (const sd of [0, 1]) { const cx0 = sd ? x + w * 0.84 : x, cw = w * 0.16; g.fillStyle = vg(g, y, y + h, [[0, 'rgba(255,240,215,0.85)'], [1, 'rgba(240,200,160,0.8)']]); g.fillRect(cx0, y, cw, h);
      g.strokeStyle = 'rgba(180,120,80,0.45)'; g.lineWidth = Math.max(1, w * 0.012); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(cx0 + cw * i / 4, y); g.lineTo(cx0 + cw * i / 4 + (sd ? -1 : 1) * cw * 0.1, y + h); g.stroke(); } }
  } else {
    g.fillStyle = vg(g, y, y + h, [[0, '#5d74b8'], [0.45, PAL.glassM], [1, PAL.glassD]]); g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(10,12,30,0.35)'; g.fillRect(x + w * 0.1, y + h * 0.5, w * 0.8, h * 0.5);                                 // dim room
    g.fillStyle = 'rgba(200,215,255,0.22)'; g.beginPath(); g.moveTo(x + w * 0.15, y); g.lineTo(x + w * 0.45, y); g.lineTo(x + w * 0.05, y + h * 0.7); g.lineTo(x - w * 0.2, y + h * 0.7); g.fill();   // sheen
    if (curtain && rnd() > 0.5) { g.fillStyle = 'rgba(190,190,215,0.35)'; g.fillRect(x, y, w, h * 0.18); }
  }
  g.restore();
  // frame + mullions + putty shadow
  g.strokeStyle = PAL.frame; g.lineWidth = fr; RR(g, x, y, w, h, arch ? w / 2 : 2); g.stroke();
  g.lineWidth = fr * 0.6; const [pc, pr] = panes;
  for (let i = 1; i < pc; i++) { g.beginPath(); g.moveTo(x + w * i / pc, y); g.lineTo(x + w * i / pc, y + h); g.stroke(); }
  for (let j = 1; j < pr; j++) { const yy = y + h * j / pr; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = Math.max(1, fr * 0.25); g.beginPath(); g.moveTo(x + fr / 2, y + fr / 2); g.lineTo(x + w - fr / 2, y + fr / 2); g.stroke();
  // stone sill with a drop shadow and a dirt drip below it
  const sy = y + h + rv * 0.2; g.fillStyle = 'rgba(10,5,20,0.35)'; g.fillRect(x - rv * 0.9, sy + 0.07 * m, w + rv * 1.8, 0.07 * m);
  g.fillStyle = vg(g, sy + 0.1 * m, sy + 0.9 * m, [[0, 'rgba(40,30,50,0.25)'], [1, 'rgba(40,30,50,0)']]); g.fillRect(x + w * 0.1, sy + 0.1 * m, w * 0.8, 0.8 * m);
  g.fillStyle = PAL.sill; g.fillRect(x - rv * 0.9, sy, w + rv * 1.8, 0.08 * m); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x - rv * 0.9, sy, w + rv * 1.8, Math.max(1, 0.015 * m));
  if (box) { const bx = x - rv * 0.4, bw = w + rv * 0.8; g.fillStyle = '#5b3a2c'; g.fillRect(bx, sy - 0.2 * m, bw, 0.2 * m);
    for (let i = 0; i < bw / (0.07 * m); i++) { g.fillStyle = ['#c8344a', '#f0d24a', '#e86a9a', '#ffffff'][i % 4]; g.beginPath(); g.arc(bx + i * 0.07 * m + rnd() * 4, sy - 0.22 * m - rnd() * 0.08 * m, 0.035 * m, 0, 7); g.fill(); }
    g.fillStyle = '#3f6b3c'; for (let i = 0; i < bw / (0.05 * m); i++) { g.beginPath(); g.ellipse(bx + i * 0.05 * m, sy - 0.17 * m, 0.03 * m, 0.06 * m, rnd() - 0.5, 0, 7); g.fill(); } }
}

/** panelled front door with transom light, stone step, house-number plate (blank), optional wall lamp. returns lamp centre or null */
export function doorW(g, x, y, w, h, m, rnd, { col = '#2f3d34', wall = '#8e93b8', lamp = true, transomLit = true } = {}) {
  g.fillStyle = shade(wall, -0.5); g.fillRect(x - 0.08 * m, y - 0.5 * m, w + 0.16 * m, h + 0.5 * m);                         // reveal
  g.fillStyle = transomLit ? vg(g, y - 0.45 * m, y, [[0, PAL.warmL], [1, PAL.warm]]) : PAL.glassM; g.fillRect(x, y - 0.42 * m, w, 0.36 * m);
  g.strokeStyle = PAL.frame; g.lineWidth = 0.04 * m; g.strokeRect(x, y - 0.42 * m, w, 0.36 * m); for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(x + w * i / 3, y - 0.42 * m); g.lineTo(x + w * i / 3, y - 0.06 * m); g.stroke(); }
  g.fillStyle = vg(g, y, y + h, [[0, shade(col, 0.12)], [1, shade(col, -0.25)]]); g.fillRect(x, y, w, h);
  for (const [px, py, pw, ph] of [[0.12, 0.08, 0.76, 0.36], [0.12, 0.52, 0.76, 0.4]]) { g.fillStyle = shade(col, -0.25); g.fillRect(x + w * px, y + h * py, w * pw, h * ph); g.fillStyle = shade(col, 0.1); g.fillRect(x + w * px + 3, y + h * py + 3, w * pw - 6, h * ph - 6);
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + w * px, y + h * py, w * pw, 2); }
  g.fillStyle = '#d9b45a'; g.beginPath(); g.arc(x + w * 0.85, y + h * 0.52, 0.035 * m, 0, 7); g.fill(); g.fillRect(x + w * 0.42, y + h * 0.47, w * 0.16, 0.025 * m);   // knob + letter slot
  g.fillStyle = PAL.sill; g.fillRect(x - 0.12 * m, y + h, w + 0.24 * m, 0.12 * m); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(x - 0.12 * m, y + h, w + 0.24 * m, 2);
  g.fillStyle = '#e8e2d6'; RR(g, x + w + 0.2 * m, y + 0.1 * m, 0.18 * m, 0.14 * m, 3); g.fill(); g.fillStyle = '#28324d'; g.fillRect(x + w + 0.23 * m, y + 0.13 * m, 0.12 * m, 0.08 * m);
  if (!lamp) return null;
  const lx = x - 0.35 * m, ly = y - 0.25 * m;                                                                                      // wall lantern on a bracket
  g.strokeStyle = PAL.metal; g.lineWidth = 0.025 * m; g.beginPath(); g.moveTo(lx + 0.18 * m, ly - 0.25 * m); g.quadraticCurveTo(lx, ly - 0.35 * m, lx, ly - 0.15 * m); g.stroke();
  g.fillStyle = rg(g, lx, ly + 0.4 * m, 1.6 * m, 'rgba(255,200,120,0.4)', 'rgba(255,200,120,0)'); g.fillRect(lx - 1.6 * m, ly - 1.2 * m, 3.2 * m, 3.2 * m);   // light pool on the wall
  g.fillStyle = PAL.metal; g.beginPath(); g.moveTo(lx - 0.1 * m, ly - 0.15 * m); g.lineTo(lx + 0.1 * m, ly - 0.15 * m); g.lineTo(lx + 0.07 * m, ly - 0.22 * m); g.lineTo(lx - 0.07 * m, ly - 0.22 * m); g.fill();
  g.fillStyle = PAL.warmL; g.fillRect(lx - 0.08 * m, ly - 0.15 * m, 0.16 * m, 0.24 * m); g.strokeStyle = PAL.metal; g.lineWidth = 0.015 * m; g.strokeRect(lx - 0.08 * m, ly - 0.15 * m, 0.16 * m, 0.24 * m); g.beginPath(); g.moveTo(lx, ly - 0.15 * m); g.lineTo(lx, ly + 0.09 * m); g.stroke();
  g.fillStyle = PAL.metal; g.fillRect(lx - 0.09 * m, ly + 0.09 * m, 0.18 * m, 0.03 * m);
  return [lx, ly - 0.03 * m];
}

/** café shopfront: stallriser, pilasters with capitals, fascia + cornice (symbol only), lit interior with pendant lamps, counter, shelves */
export function cafeFront(g, x, y, w, h, m, rnd, { col = '#2f3d34' } = {}) {
  const pil = 0.3 * m, fas = 0.55 * m, sr = 0.5 * m, lamps = [];
  g.fillStyle = shade(col, -0.2); g.fillRect(x, y, w, h);
  // interior
  const ix = x + pil, iy = y + fas + 0.1 * m, iw = w - 2 * pil, ih = h - fas - sr - 0.1 * m;
  g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
  g.fillStyle = vg(g, iy, iy + ih, [[0, '#f7c983'], [0.6, '#e99a52'], [1, '#a8552e']]); g.fillRect(ix, iy, iw, ih);
  g.fillStyle = 'rgba(110,50,30,0.55)'; for (let i = 0; i < 2; i++) g.fillRect(ix + iw * 0.05, iy + ih * (0.32 + i * 0.17), iw * 0.5, ih * 0.02);       // shelves
  for (let i = 0; i < 26; i++) { const bx = ix + iw * (0.06 + rnd() * 0.47), by = iy + ih * (0.32 + Math.floor(rnd() * 2) * 0.17); g.fillStyle = ['#3d6b4f', '#7a2e2e', '#d9c27a', '#2f4f7a'][i % 4]; g.fillRect(bx, by - ih * 0.09, iw * 0.012, ih * 0.09); g.fillRect(bx + iw * 0.002, by - ih * 0.12, iw * 0.008, ih * 0.03); }
  g.fillStyle = '#6b3a28'; g.fillRect(ix, iy + ih * 0.7, iw * 0.62, ih * 0.3); g.fillStyle = '#c98b5a'; g.fillRect(ix, iy + ih * 0.68, iw * 0.62, ih * 0.03);   // counter
  g.fillStyle = '#d9d2c8'; RR(g, ix + iw * 0.4, iy + ih * 0.56, iw * 0.1, ih * 0.12, 4); g.fill(); g.fillStyle = '#3a3a44'; g.fillRect(ix + iw * 0.42, iy + ih * 0.6, iw * 0.06, ih * 0.04);   // espresso machine
  for (let i = 0; i < 3; i++) { const px = ix + iw * (0.22 + i * 0.28), py = iy + ih * 0.22; g.strokeStyle = 'rgba(40,20,10,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, iy); g.lineTo(px, py); g.stroke();
    g.fillStyle = '#2c2420'; g.beginPath(); g.moveTo(px - 0.14 * m, py + 0.08 * m); g.lineTo(px + 0.14 * m, py + 0.08 * m); g.lineTo(px + 0.05 * m, py); g.lineTo(px - 0.05 * m, py); g.fill();
    g.fillStyle = rg(g, px, py + 0.1 * m, 0.7 * m, 'rgba(255,245,210,0.9)', 'rgba(255,230,180,0)'); g.fillRect(px - 0.7 * m, py - 0.6 * m, 1.4 * m, 1.4 * m); lamps.push([px, py + 0.09 * m]); }
  // a small table with two seated guests (proper silhouettes: hair, shoulders, arms, a cup), behind the glass
  { const tx = ix + iw * 0.8, ty = iy + ih * 0.78, u = m;
    for (const [sd, hair, top] of [[-1, '#2a1a14', '#7a3b2e'], [1, '#d8b070', '#2f4a6a']]) { const px = tx + sd * 0.42 * u, hy = ty - 0.78 * u;
      g.fillStyle = top; g.beginPath(); g.moveTo(px - 0.2 * u, ty + 0.05 * u); g.quadraticCurveTo(px - 0.22 * u, hy + 0.2 * u, px, hy + 0.16 * u); g.quadraticCurveTo(px + 0.22 * u, hy + 0.2 * u, px + 0.2 * u, ty + 0.05 * u); g.fill();
      g.fillStyle = '#c98a64'; g.fillRect(px - 0.04 * u, hy + 0.08 * u, 0.08 * u, 0.1 * u); g.beginPath(); g.ellipse(px, hy, 0.1 * u, 0.12 * u, 0, 0, 7); g.fill();
      g.fillStyle = hair; g.beginPath(); g.ellipse(px + sd * 0.02 * u, hy - 0.04 * u, 0.11 * u, 0.1 * u, 0, Math.PI, 2 * Math.PI); g.fill(); g.beginPath(); g.ellipse(px + sd * 0.07 * u, hy, 0.05 * u, 0.1 * u, 0, 0, 7); g.fill();
      g.strokeStyle = top; g.lineWidth = 0.07 * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(px - sd * 0.12 * u, hy + 0.3 * u); g.lineTo(px - sd * 0.3 * u, ty - 0.05 * u); g.stroke();
      g.fillStyle = '#f2ede4'; g.fillRect(px - sd * 0.34 * u - 0.04 * u, ty - 0.13 * u, 0.08 * u, 0.09 * u); }
    g.fillStyle = '#4a2a1e'; g.fillRect(tx - 0.32 * u, ty - 0.04 * u, 0.64 * u, 0.05 * u); g.fillRect(tx - 0.02 * u, ty, 0.04 * u, ih * 0.25);
    g.fillStyle = 'rgba(110,50,30,0.25)'; g.fillRect(ix, ty + 0.05 * u, iw, ih); }
  // framed pictures on the back wall
  for (let i = 0; i < 3; i++) { const fx = ix + iw * (0.66 + i * 0.1), fy = iy + ih * 0.3; g.fillStyle = '#3a2418'; g.fillRect(fx, fy, iw * 0.07, ih * 0.1); g.fillStyle = ['#7a9a8a', '#c9a46a', '#8a6a9a'][i]; g.fillRect(fx + 3, fy + 3, iw * 0.07 - 6, ih * 0.1 - 6); }
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(ix + iw * 0.6, iy); g.lineTo(ix + iw * 0.75, iy); g.lineTo(ix + iw * 0.35, iy + ih); g.lineTo(ix + iw * 0.2, iy + ih); g.fill();   // glass sheen
  g.restore();
  g.strokeStyle = shade(col, -0.35); g.lineWidth = 0.05 * m; g.strokeRect(ix, iy, iw, ih); g.beginPath(); g.moveTo(ix, iy + ih * 0.2); g.lineTo(ix + iw, iy + ih * 0.2); g.stroke();   // transom bar
  for (const t of [0.33, 0.66]) { g.beginPath(); g.moveTo(ix + iw * t, iy); g.lineTo(ix + iw * t, iy + ih); g.stroke(); }
  g.lineWidth = 0.02 * m; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(ix + iw * i / 6, iy); g.lineTo(ix + iw * i / 6, iy + ih * 0.2); g.stroke(); }
  // stallriser panels
  g.fillStyle = shade(col, -0.1); g.fillRect(x + pil, y + h - sr, w - 2 * pil, sr); g.fillStyle = shade(col, -0.3); for (let i = 0; i < 3; i++) g.fillRect(x + pil + 0.1 * m + i * (w - 2 * pil) / 3, y + h - sr + 0.1 * m, (w - 2 * pil) / 3 - 0.2 * m, sr - 0.2 * m);
  // pilasters with capitals and plinths
  for (const px of [x, x + w - pil]) { g.fillStyle = hg(g, px, px + pil, [[0, shade(col, 0.15)], [1, shade(col, -0.2)]]); g.fillRect(px, y + fas, pil, h - fas);
    g.fillStyle = shade(col, 0.2); g.fillRect(px - 0.05 * m, y + fas - 0.05 * m, pil + 0.1 * m, 0.14 * m); g.fillRect(px - 0.04 * m, y + h - 0.2 * m, pil + 0.08 * m, 0.2 * m); }
  // fascia + cornice + a cup symbol in gold
  g.fillStyle = vg(g, y, y + fas, [[0, shade(col, 0.1)], [1, shade(col, -0.15)]]); g.fillRect(x - 0.05 * m, y, w + 0.1 * m, fas);
  g.fillStyle = shade(col, 0.25); g.fillRect(x - 0.15 * m, y - 0.1 * m, w + 0.3 * m, 0.12 * m); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x - 0.15 * m, y + 0.02 * m, w + 0.3 * m, 0.04 * m);
  const cx = x + w / 2, cy = y + fas * 0.55; g.fillStyle = '#e2bf6a'; RR(g, cx - 0.14 * m, cy - 0.12 * m, 0.24 * m, 0.24 * m, 0.04 * m); g.fill(); g.strokeStyle = '#e2bf6a'; g.lineWidth = 0.035 * m; g.beginPath(); g.arc(cx + 0.12 * m, cy, 0.07 * m, -1.3, 1.3); g.stroke();
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx - 0.07 * m + i * 0.06 * m, cy - 0.16 * m); g.quadraticCurveTo(cx - 0.1 * m + i * 0.06 * m, cy - 0.22 * m, cx - 0.06 * m + i * 0.06 * m, cy - 0.28 * m); g.stroke(); }
  // string lights under the cornice
  const bulbs = []; for (let i = 0; i <= 14; i++) { const bx = x + w * i / 14, by = y + fas + 0.08 * m + Math.sin(i / 14 * Math.PI * 3) ** 2 * 0.12 * m; bulbs.push([bx, by]); }
  g.strokeStyle = 'rgba(20,15,20,0.8)'; g.lineWidth = 2; g.beginPath(); bulbs.forEach(([bx, by], i) => i ? g.lineTo(bx, by) : g.moveTo(bx, by)); g.stroke();
  for (const [bx, by] of bulbs) { g.fillStyle = '#fff1c4'; g.beginPath(); g.arc(bx, by + 0.03 * m, 0.03 * m, 0, 7); g.fill(); }
  return { lamps, bulbs };
}

/** drainpipe with brackets, a shoe at the bottom and a cylindrical shade */
export function drainpipe(g, x, y0, y1, m) { const w = 0.1 * m;
  g.fillStyle = hg(g, x - w / 2, x + w / 2, [[0, '#4b4b58'], [0.3, '#8a8a99'], [1, '#2c2c36']]); g.fillRect(x - w / 2, y0, w, y1 - y0);
  for (let yy = y0 + 0.4 * m; yy < y1; yy += 1.6 * m) { g.fillStyle = '#2a2a33'; g.fillRect(x - w * 0.7, yy, w * 1.4, 0.05 * m); }
  g.fillStyle = '#3a3a44'; g.beginPath(); g.moveTo(x - w / 2, y1 - 0.25 * m); g.lineTo(x + w / 2, y1 - 0.25 * m); g.lineTo(x + w * 1.6, y1); g.lineTo(x - w / 2, y1); g.fill(); }

/** pitched tiled roof seen from the street: tile rows, ridge, dormer windows (some lit), chimneys */
export function roof(g, x, y, w, rh, m, rnd, dormers = 1) {
  g.fillStyle = vg(g, y - rh, y, [[0, PAL.roofL], [1, PAL.roof]]); g.beginPath(); g.moveTo(x - 0.2 * m, y); g.lineTo(x + 0.25 * m, y - rh); g.lineTo(x + w - 0.25 * m, y - rh); g.lineTo(x + w + 0.2 * m, y); g.closePath(); g.fill();
  g.save(); g.clip(); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; for (let yy = y - rh + 0.18 * m; yy < y; yy += 0.18 * m) { g.beginPath(); g.moveTo(x - m, yy); g.lineTo(x + w + m, yy); g.stroke();
    for (let xx = x + ((yy / (0.18 * m)) % 2) * 0.1 * m; xx < x + w; xx += 0.2 * m) { g.beginPath(); g.moveTo(xx, yy - 0.18 * m); g.lineTo(xx, yy); g.stroke(); } }
  g.fillStyle = 'rgba(120,140,200,0.18)'; g.fillRect(x, y - rh, w, 0.08 * m); g.restore();
  for (let i = 0; i < dormers; i++) { const dx = x + w * (i + 0.5) / dormers - 0.45 * m, dy = y - rh * 0.75, dw = 0.9 * m, dh = rh * 0.6;
    g.fillStyle = '#3f3640'; g.beginPath(); g.moveTo(dx - 0.1 * m, dy); g.lineTo(dx + dw / 2, dy - 0.45 * m); g.lineTo(dx + dw + 0.1 * m, dy); g.lineTo(dx + dw + 0.1 * m, dy + dh); g.lineTo(dx - 0.1 * m, dy + dh); g.fill();
    windowW(g, dx + 0.12 * m, dy + 0.08 * m, dw - 0.24 * m, dh - 0.25 * m, m, rnd, { lit: rnd() > 0.4, panes: [2, 2], wall: '#3f3640', curtain: false }); }
  if (rnd() > 0.3) { const cx = x + w * (0.2 + rnd() * 0.6); g.fillStyle = '#7a4a3c'; g.fillRect(cx, y - rh - 0.9 * m, 0.45 * m, 1.1 * m); g.fillStyle = '#5a3a30'; g.fillRect(cx - 0.05 * m, y - rh - 0.95 * m, 0.55 * m, 0.12 * m);
    g.fillStyle = '#3a2a2a'; g.fillRect(cx + 0.08 * m, y - rh - 1.15 * m, 0.12 * m, 0.22 * m); g.fillRect(cx + 0.26 * m, y - rh - 1.1 * m, 0.12 * m, 0.17 * m); }
}

/** bicycle (side view) with spokes, chain ring, saddle, bars, optional basket */
export function bicycle(g, x, y, m, rnd, { col = '#2d5a8a', basket = false } = {}) {
  const R = 0.34 * m, wb = 1.05 * m, ax = x, bx = x + wb, gy = y - R, bb = [x + wb * 0.45, gy + 0.03 * m], seat = [x + wb * 0.35, gy - 0.55 * m], head = [x + wb * 0.82, gy - 0.5 * m];
  for (const cx of [ax, bx]) { g.strokeStyle = '#151318'; g.lineWidth = 0.045 * m; g.beginPath(); g.arc(cx, gy, R, 0, 7); g.stroke(); g.strokeStyle = '#a9a9b8'; g.lineWidth = 0.015 * m; g.beginPath(); g.arc(cx, gy, R * 0.9, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(190,190,205,0.7)'; g.lineWidth = 1; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; g.beginPath(); g.moveTo(cx, gy); g.lineTo(cx + Math.cos(a) * R * 0.88, gy + Math.sin(a) * R * 0.88); g.stroke(); }
    g.fillStyle = '#8a8a99'; g.beginPath(); g.arc(cx, gy, 0.03 * m, 0, 7); g.fill(); }
  g.strokeStyle = col; g.lineWidth = 0.04 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax, gy); g.lineTo(...bb); g.lineTo(...seat); g.lineTo(ax, gy); g.moveTo(...bb); g.lineTo(...head); g.lineTo(seat[0] + 0.02 * m, seat[1] + 0.06 * m); g.moveTo(...head); g.lineTo(bx, gy); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.012 * m; g.beginPath(); g.moveTo(bb[0], bb[1] - 0.03 * m); g.lineTo(head[0], head[1] - 0.02 * m); g.stroke();
  g.fillStyle = '#1a1a20'; g.beginPath(); g.ellipse(seat[0], seat[1] - 0.06 * m, 0.13 * m, 0.035 * m, -0.1, 0, 7); g.fill(); g.strokeStyle = '#8a8a99'; g.lineWidth = 0.02 * m; g.beginPath(); g.moveTo(seat[0], seat[1]); g.lineTo(seat[0], seat[1] - 0.05 * m); g.stroke();
  g.strokeStyle = '#1a1a20'; g.lineWidth = 0.025 * m; g.beginPath(); g.moveTo(head[0], head[1]); g.lineTo(head[0] - 0.03 * m, head[1] - 0.14 * m); g.quadraticCurveTo(head[0] - 0.15 * m, head[1] - 0.18 * m, head[0] - 0.22 * m, head[1] - 0.1 * m); g.stroke();
  g.strokeStyle = '#8a8a99'; g.lineWidth = 0.015 * m; g.beginPath(); g.arc(bb[0], bb[1], 0.08 * m, 0, 7); g.stroke(); g.beginPath(); g.moveTo(bb[0], bb[1] - 0.08 * m); g.lineTo(ax, gy - 0.03 * m); g.moveTo(bb[0], bb[1] + 0.08 * m); g.lineTo(ax, gy + 0.03 * m); g.stroke();
  g.strokeStyle = col; g.lineWidth = 0.02 * m; g.beginPath(); g.arc(ax, gy, R * 1.06, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); g.beginPath(); g.arc(bx, gy, R * 1.06, Math.PI * 1.35, Math.PI * 1.9); g.stroke();   // mudguards
  if (basket) { g.fillStyle = '#8a6a3e'; g.fillRect(head[0] - 0.05 * m, head[1] - 0.05 * m, 0.32 * m, 0.24 * m); g.strokeStyle = '#5e4526'; g.lineWidth = 1.5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(head[0] - 0.05 * m + i * 0.064 * m, head[1] - 0.05 * m); g.lineTo(head[0] - 0.05 * m + i * 0.064 * m, head[1] + 0.19 * m); g.stroke(); }
    for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(head[0] - 0.05 * m, head[1] - 0.05 * m + j * 0.06 * m); g.lineTo(head[0] + 0.27 * m, head[1] - 0.05 * m + j * 0.06 * m); g.stroke(); } }
}
/** bistro chair (3/4 front) and round table */
export function bistroChair(g, x, y, m, col = '#e0662f') { const s = m; g.strokeStyle = shade(col, -0.25); g.lineWidth = 0.03 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - 0.2 * s, y); g.lineTo(x - 0.17 * s, y - 0.45 * s); g.moveTo(x + 0.2 * s, y); g.lineTo(x + 0.17 * s, y - 0.45 * s); g.moveTo(x - 0.12 * s, y - 0.02 * s); g.lineTo(x - 0.15 * s, y - 0.9 * s); g.moveTo(x + 0.12 * s, y - 0.02 * s); g.lineTo(x + 0.15 * s, y - 0.9 * s); g.stroke();
  g.fillStyle = col; g.beginPath(); g.moveTo(x - 0.22 * s, y - 0.45 * s); g.lineTo(x + 0.22 * s, y - 0.45 * s); g.lineTo(x + 0.17 * s, y - 0.52 * s); g.lineTo(x - 0.17 * s, y - 0.52 * s); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? col : shade(col, -0.12); g.fillRect(x - 0.15 * s, y - (0.88 - i * 0.07) * s, 0.3 * s, 0.045 * s); }
  g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x - 0.15 * s, y - 0.88 * s, 0.3 * s, 0.01 * s); }
export function bistroTable(g, x, y, m, rnd) { const s = m; g.strokeStyle = '#26262e'; g.lineWidth = 0.035 * s; g.beginPath(); g.moveTo(x, y - 0.72 * s); g.lineTo(x, y - 0.05 * s); g.moveTo(x - 0.2 * s, y); g.lineTo(x, y - 0.08 * s); g.lineTo(x + 0.2 * s, y); g.stroke();
  g.fillStyle = '#2f5a48'; g.beginPath(); g.ellipse(x, y - 0.73 * s, 0.32 * s, 0.08 * s, 0, 0, 7); g.fill(); g.fillStyle = '#3e7560'; g.beginPath(); g.ellipse(x, y - 0.75 * s, 0.32 * s, 0.075 * s, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x - 0.1 * s, y - 0.86 * s, 0.03 * s, 0.1 * s); g.fillRect(x + 0.08 * s, y - 0.84 * s, 0.03 * s, 0.08 * s);   // glasses
  g.fillStyle = '#3b2b22'; g.fillRect(x - 0.03 * s, y - 0.86 * s, 0.07 * s, 0.1 * s); g.fillStyle = PAL.warmL; g.fillRect(x - 0.02 * s, y - 0.84 * s, 0.05 * s, 0.06 * s);   // candle lantern
  return [x + 0.005 * s, y - 0.81 * s]; }
export function aBoard(g, x, y, m) { const s = m; g.fillStyle = '#6b4a32'; g.beginPath(); g.moveTo(x - 0.3 * s, y); g.lineTo(x - 0.22 * s, y - 0.95 * s); g.lineTo(x + 0.22 * s, y - 0.95 * s); g.lineTo(x + 0.3 * s, y); g.lineTo(x + 0.24 * s, y); g.lineTo(x + 0.18 * s, y - 0.85 * s); g.lineTo(x - 0.18 * s, y - 0.85 * s); g.lineTo(x - 0.24 * s, y); g.fill();
  g.fillStyle = '#1f2624'; g.beginPath(); g.moveTo(x - 0.19 * s, y - 0.1 * s); g.lineTo(x - 0.17 * s, y - 0.84 * s); g.lineTo(x + 0.17 * s, y - 0.84 * s); g.lineTo(x + 0.19 * s, y - 0.1 * s); g.fill();
  g.strokeStyle = 'rgba(240,240,235,0.8)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y - 0.62 * s, 0.07 * s, 0, Math.PI); g.moveTo(x + 0.07 * s, y - 0.6 * s); g.arc(x + 0.09 * s, y - 0.6 * s, 0.025 * s, Math.PI, 2.2 * Math.PI); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x - 0.12 * s, y - (0.45 - i * 0.08) * s); g.lineTo(x + (0.02 + (i % 2) * 0.08) * s, y - (0.45 - i * 0.08) * s); g.stroke(); } }
export function planter(g, x, y, m, rnd) { const s = m; g.fillStyle = '#4a4a56'; g.fillRect(x - 0.3 * s, y - 0.45 * s, 0.6 * s, 0.45 * s); g.fillStyle = '#5c5c6a'; g.fillRect(x - 0.33 * s, y - 0.48 * s, 0.66 * s, 0.06 * s);
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI, rr = 0.2 + rnd() * 0.35; g.fillStyle = ['#2e5a35', '#3f7a45', '#24482b'][i % 3]; g.beginPath(); g.ellipse(x + Math.cos(a) * rr * s * 0.9, y - 0.5 * s - Math.sin(a) * rr * s, 0.06 * s, 0.13 * s, a - Math.PI / 2, 0, 7); g.fill(); } }
