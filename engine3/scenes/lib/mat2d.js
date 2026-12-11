// MATERIALS (lead library): painters for real surfaces, so no set shows a plain primitive (docs/STYLE.md "Maximum detail, everywhere").
// Every function paints into a Canvas 2D context in pixels; m = pixels per metre (so details keep their real size at any resolution).
// The light is the film-set key from above (top edge brighter, falling off downward) unless a function says otherwise.
//   steel(g, x, y, w, h, m, o)      painted or bare steel: brushed grain, scratches, chipped paint, rust at edges and joints, grime, smudges
//   weld(g, pts, m, o)              a weld bead along a polyline (stacked ripples, heat tint, spatter)
//   bolt(g, x, y, m, o)             hex bolt + washer (or a rivet / a Phillips screw), shadow and glint
//   rustStreak(g, x, y, len, m, s)  rust run-off from a joint
//   tube(g, W, H, o)                a round tube seen from the side, filling the card: cylinder shading, highlight, scratches, chips, tape
//   wood(g, x, y, w, h, m, o)       wood: grain, knots, dents, a darker worn path, varnish shine
//   fabric(g, x, y, w, h, m, o)     woven cloth / canvas: weave, sweat stains, dust
//   tape(g, x, y, w, h, ang, o)     gaffer / athletic tape with torn ends and sheen
//   grime(g, x, y, w, h, m, o)      dirt gathering toward one edge, plus specks
//   scuffs(g, x, y, w, h, m, o)     black rubber shoe marks and pale scrapes
//   cable(g, pts, w, o)             a black cable with highlight
//   shoePrint(g, x, y, m, ang, o)   a sneaker sole print (rosin / dust)
import * as K from '/core/kit.js';
const R = K.rnd;
export const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const shade = (h, f) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f))))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const rad = (g, x, y, r, a, b) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };

/** soft blotch (stains, smudges, rust) */
export function blotch(g, x, y, rx, ry, col, a = 1, seed = 1) { const r = R(seed); g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath();
  const n = 14; for (let i = 0; i <= n; i++) { const t = i / n * 6.283, k = 0.75 + r() * 0.5; const px = x + Math.cos(t) * rx * k, py = y + Math.sin(t) * ry * k; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); g.restore(); }

export function grime(g, x, y, w, h, m, { amt = 1, edge = 'bottom', col = '20,16,14', seed = 3, specks = 1 } = {}) {
  const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const [x0, y0, x1, y1] = edge === 'bottom' ? [0, y + h, 0, y + h * 0.35] : edge === 'top' ? [0, y, 0, y + h * 0.6] : edge === 'left' ? [x, 0, x + w * 0.6, 0] : [x + w, 0, x + w * 0.4, 0];
  g.fillStyle = lin(g, x0, y0, x1, y1, [[0, `rgba(${col},${0.55 * amt})`], [1, `rgba(${col},0)`]]); g.fillRect(x, y, w, h);
  for (let i = 0; i < 40 * amt * w * h / (m * m * 0.25) && i < 3000; i++) { const px = x + r() * w, py = y + (edge === 'bottom' ? h - Math.pow(r(), 2) * h : r() * h);
    g.fillStyle = `rgba(${col},${0.15 + r() * 0.35})`; g.beginPath(); g.ellipse(px, py, (0.002 + r() * 0.008) * m, (0.001 + r() * 0.004) * m, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 200 * specks * w * h / (m * m) && i < 4000; i++) { g.fillStyle = r() < 0.5 ? `rgba(${col},${0.2 + r() * 0.4})` : `rgba(255,255,255,${0.08 + r() * 0.15})`; g.fillRect(x + r() * w, y + r() * h, 1 + r() * 2, 1 + r() * 2); }
  g.restore(); }

export function rustStreak(g, x, y, len, m, seed = 1, a = 1) { const r = R(seed); g.save(); g.globalAlpha *= a;
  blotch(g, x, y, (0.006 + r() * 0.01) * m, (0.005 + r() * 0.008) * m, '#7a3a14', 0.85, seed);
  blotch(g, x + (r() - 0.5) * 0.004 * m, y, (0.003 + r() * 0.005) * m, (0.003 + r() * 0.004) * m, '#b8621e', 0.7, seed + 1);
  for (let k = 0; k < 3; k++) { const x0 = x + (r() - 0.5) * 0.012 * m, L = len * (0.4 + r() * 0.6); g.fillStyle = lin(g, 0, y, 0, y + L, [[0, 'rgba(140,62,20,0.55)'], [1, 'rgba(140,62,20,0)']]);
    g.beginPath(); g.moveTo(x0 - 0.002 * m, y); g.quadraticCurveTo(x0 + (r() - 0.5) * 0.006 * m, y + L * 0.5, x0, y + L); g.lineTo(x0 + 0.003 * m, y); g.fill(); } g.restore(); }

export function scratches(g, x, y, w, h, m, { n = 30, seed = 5, ang = null, len = 0.06, a = 1 } = {}) { const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x0 = x + r() * w, y0 = y + r() * h, an = ang ?? r() * 6.28, an2 = an + (r() - 0.5) * 0.3, L = (0.2 + r()) * len * m;
    const x1 = x0 + Math.cos(an2) * L, y1 = y0 + Math.sin(an2) * L, cx = (x0 + x1) / 2 + (r() - 0.5) * L * 0.04, cy = (y0 + y1) / 2 + (r() - 0.5) * L * 0.04;
    g.strokeStyle = `rgba(0,0,0,${0.14 * a})`; g.lineWidth = Math.max(1, 0.0015 * m); g.beginPath(); g.moveTo(x0 + 1, y0 + 1); g.quadraticCurveTo(cx + 1, cy + 1, x1 + 1, y1 + 1); g.stroke();
    g.strokeStyle = `rgba(255,255,255,${(0.12 + r() * 0.25) * a})`; g.lineWidth = Math.max(0.7, 0.0008 * m); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); } g.restore(); }

/** steel plate. o: base colour, paint (powder coat colour or null = bare), brushed ('h' | 'v' | null), wear 0..1, rust 0..1, seed, light (top-key falloff) */
export function steel(g, x, y, w, h, m, { base = '#9aa0ac', paint = null, brushed = 'h', wear = 0.6, rust = 0.4, seed = 7, light = 1, dents = 0.5, smudge = 0.5 } = {}) {
  const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const top = paint || base; g.fillStyle = lin(g, 0, y, 0, y + h, [[0, shade(top, 0.22 * light)], [0.45, top], [1, shade(top, -0.45)]]); g.fillRect(x, y, w, h);
  if (!paint && brushed) { for (let i = 0; i < (brushed === 'h' ? h : w) * 0.6; i++) { const p = brushed === 'h' ? y + r() * h : x + r() * w, a = r() * 0.07;
      g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; brushed === 'h' ? g.fillRect(x, p, w, 1) : g.fillRect(p, y, 1, h); } }
  if (paint) { for (let i = 0; i < w * h / 400 && i < 6000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'; g.fillRect(x + r() * w, y + r() * h, 2, 2); }   // orange-peel of the powder coat
    // chips: bare steel showing through, mostly along the edges
    for (let i = 0; i < 60 * wear * (w + h) / m; i++) { const onEdge = r() < 0.7, px = onEdge ? (r() < 0.5 ? x + r() * w : (r() < 0.5 ? x + r() * 0.03 * m : x + w - r() * 0.03 * m)) : x + r() * w,
        py = onEdge && r() < 0.5 ? (r() < 0.5 ? y + r() * 0.025 * m : y + h - r() * 0.025 * m) : y + r() * h, s = (0.002 + r() * 0.01) * m;
      blotch(g, px, py, s, s * (0.5 + r() * 0.6), '#a7adb8', 0.95, seed * 31 + i); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(px - s * 0.4, py - s * 0.3, s * 0.5, 1);
      if (r() < rust * 0.6) blotch(g, px + s * 0.2, py + s * 0.2, s * 0.6, s * 0.5, '#8a4a1c', 0.8, i + 7); } }
  scratches(g, x, y, w, h, m, { n: Math.round(60 * wear * w * h / (m * m * 0.1)) + 6, seed: seed + 3, ang: brushed === 'v' ? 1.57 + (R(seed)() - 0.5) * 0.4 : (R(seed)() - 0.5) * 0.5, len: 0.025 });
  for (let i = 0; i < 3 * dents * w * h / (m * m * 0.1); i++) { const px = x + r() * w, py = y + r() * h, s = (0.006 + r() * 0.012) * m;   // dents: a soft dark crescent and a lit crescent
    g.fillStyle = 'rgba(0,0,0,0.06)'; g.beginPath(); g.ellipse(px, py, s * 1.2, s, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.14)'; g.lineWidth = Math.max(1, s * 0.15); g.beginPath(); g.arc(px, py, s, 3.6, 5.8); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.arc(px, py, s, 0.5, 2.6); g.stroke(); }
  for (let i = 0; i < 8 * smudge; i++) blotch(g, x + r() * w, y + r() * h, (0.02 + r() * 0.05) * m, (0.01 + r() * 0.03) * m, 'rgba(40,36,34,1)', 0.08 + r() * 0.08, seed + 50 + i);   // hand smudges
  if (rust > 0) { for (let i = 0; i < 10 * rust * w / m; i++) rustStreak(g, x + r() * w, y + (r() < 0.6 ? h * (0.75 + r() * 0.2) : r() * h), (0.03 + r() * 0.12) * m, m, seed + 90 + i, 0.5 + r() * 0.5); }
  grime(g, x, y, w, h, m, { amt: 0.5 + wear * 0.5, edge: 'bottom', seed: seed + 11, specks: 0.6 });
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = Math.max(1, 0.003 * m); g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x + w, y + 1); g.stroke();   // lit top edge
  g.strokeStyle = 'rgba(0,0,0,0.6)'; g.beginPath(); g.moveTo(x, y + h - 1); g.lineTo(x + w, y + h - 1); g.stroke(); }

/** weld bead along pts (px). o.w = bead width in metres */
export function weld(g, pts, m, { w = 0.008, seed = 2, tint = true } = {}) { const r = R(seed), bw = w * m; g.save();
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0), an = Math.atan2(y1 - y0, x1 - x0), n = Math.max(2, Math.round(L / (bw * 0.45)));
    if (tint) { g.strokeStyle = 'rgba(70,90,160,0.25)'; g.lineWidth = bw * 3.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = 'rgba(190,150,70,0.22)'; g.lineWidth = bw * 2.2; g.stroke(); }
    for (let k = 0; k <= n; k++) { const px = x0 + (x1 - x0) * k / n, py = y0 + (y1 - y0) * k / n; g.save(); g.translate(px, py); g.rotate(an);
      g.fillStyle = '#4a4c54'; g.beginPath(); g.ellipse(0, 0, bw * 0.32, bw * 0.55, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(230,232,240,0.7)'; g.lineWidth = Math.max(1, bw * 0.12); g.beginPath(); g.arc(0, 0, bw * 0.42, -2.2, -0.9); g.stroke(); g.restore(); }
    for (let k = 0; k < n * 0.6; k++) { g.fillStyle = 'rgba(40,40,46,0.8)'; g.beginPath(); g.arc(x0 + (x1 - x0) * r() + (r() - 0.5) * bw * 4, y0 + (y1 - y0) * r() + (r() - 0.5) * bw * 4, Math.max(0.6, bw * 0.08 * r()), 0, 7); g.fill(); } }
  g.restore(); }

/** hex bolt (kind 'hex' | 'rivet' | 'screw'); size = head across flats, metres */
export function bolt(g, x, y, m, { size = 0.012, kind = 'hex', rust = 0, rot = 0.3, washer = true } = {}) { const s = size * m / 2; g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.ellipse(s * 0.25, s * 0.35, s * 1.25, s * 1.15, 0, 0, 7); g.fill();
  if (washer) { g.fillStyle = '#8d929c'; g.beginPath(); g.arc(0, 0, s * 1.35, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = Math.max(1, s * 0.12); g.beginPath(); g.arc(0, 0, s * 1.25, 3.5, 5.6); g.stroke(); }
  if (kind === 'hex') { g.rotate(rot); g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(Math.cos(a) * s, Math.sin(a) * s); } g.closePath(); g.fillStyle = rad(g, -s * 0.3, -s * 0.3, s * 1.5, '#e4e7ee', '#5d626c'); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = Math.max(1, s * 0.1); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(0, 0, s * 0.45, 0, 7); g.fill(); }
  else { g.fillStyle = rad(g, -s * 0.3, -s * 0.35, s * 1.3, '#eef0f5', '#62676f'); g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill(); if (kind === 'screw') { g.strokeStyle = '#3a3c44'; g.lineWidth = Math.max(1, s * 0.2); g.beginPath(); g.moveTo(-s * 0.5, 0); g.lineTo(s * 0.5, 0); g.moveTo(0, -s * 0.5); g.lineTo(0, s * 0.5); g.stroke(); } }
  if (rust) blotch(g, s * 0.2, s * 0.6, s * 0.9 * rust, s * 0.6 * rust, '#8a4a1c', 0.7, Math.round(x + y));
  g.restore(); if (rust > 0.3) rustStreak(g, x, y + s, s * 6, m, Math.round(x * 7 + y), rust); }

/** a round tube filling the card (W along the tube, H = diameter). o: col, paint chips, tape [[u0,u1,col]], seed, flat (seen from above) */
export function tube(g, W, H, { col = '#c9ced8', chips = 0.4, tapes = [], seed = 4, rust = 0.2, flat = false } = {}) { const r = R(seed);
  g.fillStyle = lin(g, 0, 0, 0, H, flat ? [[0, shade(col, -0.35)], [0.4, shade(col, 0.4)], [0.6, shade(col, 0.4)], [1, shade(col, -0.35)]] : [[0, shade(col, 0.1)], [0.18, shade(col, 0.75)], [0.32, col], [0.75, shade(col, -0.5)], [0.9, shade(col, -0.62)], [1, shade(col, -0.35)]]);
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(0, H * (flat ? 0.46 : 0.17), W, Math.max(1, H * 0.06));   // specular line of the key light
  for (let i = 0; i < W / 3; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'; g.fillRect(r() * W, r() * H, 2 + r() * 10, 1); }
  for (let i = 0; i < W * chips / 25; i++) { const x = r() * W, y = r() * H, s = H * (0.05 + r() * 0.15); blotch(g, x, y, s * 1.6, s * 0.6, r() < rust ? '#7a3c18' : '#6a6e78', 0.8, seed * 13 + i); }
  for (let i = 0; i < W / 20; i++) { const x = r() * W; g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, H * (0.2 + r() * 0.6)); g.lineTo(x + 4 + r() * 20, H * (0.2 + r() * 0.6)); g.stroke(); }
  for (const [u0, u1, tc] of tapes) { const x0 = u0 * W, x1 = u1 * W; g.fillStyle = lin(g, 0, 0, 0, H, [[0, shade(tc, 0.2)], [0.25, shade(tc, 0.5)], [0.6, tc], [1, shade(tc, -0.5)]]); g.fillRect(x0, 0, x1 - x0, H);
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; for (let x = x0 + 3; x < x1; x += 4 + r() * 5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + H * 0.4, H); g.stroke(); } }
  g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, H - Math.max(1, H * 0.06), W, Math.max(1, H * 0.06)); }

export function wood(g, x, y, w, h, m, { col = '#8a5a34', seed = 9, worn = 0.6, vertical = false, varnish = 0.5 } = {}) { const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = lin(g, 0, y, 0, y + h, [[0, shade(col, 0.15)], [1, shade(col, -0.25)]]); g.fillRect(x, y, w, h);
  const L = vertical ? h : w, S = vertical ? w : h; for (let i = 0; i < S / (0.004 * m) && i < 400; i++) { const o = r() * S, a = 0.05 + r() * 0.15, dark = r() < 0.6;
    g.strokeStyle = dark ? `rgba(40,20,8,${a})` : `rgba(255,220,170,${a * 0.6})`; g.lineWidth = Math.max(1, (0.0006 + r() * 0.0015) * m); g.beginPath();
    for (let k = 0; k <= 20; k++) { const u = k / 20 * L, v = o + Math.sin(u / (0.08 * m) + i) * 0.004 * m + Math.sin(u / (0.21 * m) + i * 0.3) * 0.006 * m; vertical ? (k ? g.lineTo(x + v, y + u) : g.moveTo(x + v, y + u)) : (k ? g.lineTo(x + u, y + v) : g.moveTo(x + u, y + v)); } g.stroke(); }
  for (let i = 0; i < w * h / (m * m) * 4; i++) { const kx = x + r() * w, ky = y + r() * h, kr = (0.004 + r() * 0.01) * m; g.fillStyle = 'rgba(50,25,10,0.6)'; g.beginPath(); g.ellipse(kx, ky, vertical ? kr * 0.6 : kr * 1.6, vertical ? kr * 1.6 : kr * 0.6, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,20,8,0.35)'; g.lineWidth = 1; for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(kx, ky, (vertical ? kr * 0.6 : kr * 1.6) + k * 3, (vertical ? kr * 1.6 : kr * 0.6) + k * 2, 0, 0, 7); g.stroke(); } }
  if (worn) { g.fillStyle = rad(g, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.45, `rgba(20,10,4,${0.35 * worn})`, 'rgba(20,10,4,0)'); g.fillRect(x, y, w, h); }
  scratches(g, x, y, w, h, m, { n: Math.round(w * h / (m * m) * 300) + 8, seed: seed + 2, len: 0.04, a: 0.6 });
  for (let i = 0; i < w * h / (m * m) * 40; i++) { const px = x + r() * w, py = y + r() * h, s = (0.002 + r() * 0.005) * m; g.strokeStyle = 'rgba(30,15,5,0.5)'; g.lineWidth = Math.max(1, s * 0.4); g.beginPath(); g.arc(px, py, s, 3.4, 6); g.stroke(); }   // dents
  if (varnish) { g.fillStyle = lin(g, x, y, x + w * 0.6, y + h, [[0, `rgba(255,240,215,${0.22 * varnish})`], [0.5, 'rgba(255,240,215,0)'], [1, 'rgba(255,240,215,0)']]); g.fillRect(x, y, w, h); }
  g.restore(); }

export function fabric(g, x, y, w, h, m, { col = '#ebe8e1', weave = 0.004, seed = 12, stains = 0.5, dust = 0.5 } = {}) { const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = col; g.fillRect(x, y, w, h); const p = Math.max(2, weave * m);
  g.globalAlpha = 0.11; g.fillStyle = '#000'; for (let yy = y; yy < y + h; yy += p) g.fillRect(x, yy, w, Math.max(1, p * 0.3)); for (let xx = x; xx < x + w; xx += p) g.fillRect(xx, y, Math.max(1, p * 0.3), h);
  g.globalAlpha = 0.12; g.fillStyle = '#fff'; for (let yy = y + p * 0.5; yy < y + h; yy += p * 2) g.fillRect(x, yy, w, Math.max(1, p * 0.25)); g.globalAlpha = 1;
  for (let i = 0; i < 30 * stains * w * h / (m * m); i++) { const sx = x + r() * w, sy = y + r() * h, s = (0.03 + r() * 0.12) * m; blotch(g, sx, sy, s, s * (0.5 + r() * 0.5), '#8a8070', 0.06 + r() * 0.08, seed + i); g.strokeStyle = 'rgba(120,105,85,0.12)'; g.lineWidth = Math.max(1, 0.002 * m); g.beginPath(); g.ellipse(sx, sy, s * 0.9, s * 0.45 * (0.6 + r()), r() * 3, 0, 7); g.stroke(); }
  for (let i = 0; i < 400 * dust * w * h / (m * m) && i < 8000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(90,80,70,0.25)' : 'rgba(255,255,255,0.3)'; g.fillRect(x + r() * w, y + r() * h, 1 + r() * 2, 1 + r() * 2); }
  g.restore(); }

export function tape(g, x, y, w, h, ang = 0, { col = '#1c1c22', sheen = 0.35, seed = 6 } = {}) { const r = R(seed); g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(0, 0); for (let k = 0; k <= 6; k++) g.lineTo(w * (k % 2 ? 0.02 : 0) * (r() + 0.5), h * k / 6); for (let k = 6; k >= 0; k--) g.lineTo(w - w * (k % 2 ? 0.025 : 0) * (r() + 0.5), h * k / 6); g.closePath();
  g.fillStyle = col; g.fill(); g.fillStyle = `rgba(255,255,255,${sheen * 0.35})`; g.fillRect(0, h * 0.12, w, h * 0.18);
  g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 1; for (let xx = 3; xx < w; xx += 3) { g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx, h); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 1.5; g.stroke(); g.restore(); }

export function scuffs(g, x, y, w, h, m, { n = 20, seed = 8, black = 0.6 } = {}) { const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < n * 2; i++) { const px = x + r() * w, py = y + r() * h, L = (0.01 + r() * 0.05) * m, an = r() * 6.28, dark = r() < black;
    g.strokeStyle = dark ? `rgba(20,18,22,${0.12 + r() * 0.25})` : `rgba(255,255,255,${0.06 + r() * 0.12})`; g.lineWidth = Math.max(1, (0.0015 + r() * 0.005) * m); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(an + 0.08) * L * 0.5, py + Math.sin(an + 0.08) * L * 0.5, px + Math.cos(an) * L, py + Math.sin(an) * L); g.stroke(); }
  g.restore(); }

export function cable(g, pts, w, { col = '#121216', seed = 1 } = {}) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; const path = () => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); };
  g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = w * 1.4; g.translate(w * 0.2, w * 0.3); path(); g.stroke(); g.translate(-w * 0.2, -w * 0.3);
  g.strokeStyle = col; g.lineWidth = w; path(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = w * 0.22; g.translate(-w * 0.18, -w * 0.18); path(); g.stroke(); g.restore(); }

export function shoePrint(g, x, y, m, ang = 0, { col = 'rgba(255,255,255,0.35)', seed = 1, size = 0.27 } = {}) { const r = R(seed), L = size * m, Wd = L * 0.36; g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col;
  for (let i = 0; i < 9; i++) { const u = -L / 2 + (i + 0.5) * L * 0.62 / 9, ww = Wd * (0.75 + 0.25 * Math.sin(i / 9 * Math.PI)); if (r() < 0.85) g.fillRect(u, -ww / 2, L * 0.035, ww); }   // forefoot ribs
  g.strokeStyle = col; g.lineWidth = L * 0.05; g.beginPath(); g.ellipse(L * 0.32, 0, L * 0.12, Wd * 0.33, 0, 0, 7); g.stroke(); g.restore(); }

// ---------- interiors (bx-sets): painted plaster walls, vinyl floor tiles, mineral ceiling tiles, sunlight through a window
//   plaster(g, x, y, w, h, m, o)    emulsion on plaster: roller laps, stipple, filler patches, nail holes, ghost frames, cracks, scuffs, AO at the junctions
//   vinyl(g, x, y, w, h, m, o)      speckled vinyl tiles: chips, seams with dirt, traffic wear, wax sheen, grime along the walls
//   ceilingTiles(g, x, y, w, h, m, o) fissured mineral tiles in a white T-bar grid, a water stain
//   lightPatch(g, polys, m, o)      a soft-edged patch of sun (screen blend) with optional cut-outs for shadows
export function plaster(g, x, y, w, h, m, { col = '#d9dfdb', seed = 21, ao = 1, scuff = 1, patches = 1, light = [0, 0] } = {}) {
  const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = lin(g, 0, y, 0, y + h, [[0, shade(col, -0.1)], [0.3, col], [1, shade(col, -0.06)]]); g.fillRect(x, y, w, h);
  for (let xx = x; xx < x + w; xx += 0.23 * m) { g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${0.02 + r() * 0.03})` : `rgba(50,60,60,${0.015 + r() * 0.025})`; g.fillRect(xx + (r() - 0.5) * 0.04 * m, y, 0.23 * m, h); }   // roller laps
  for (let i = 0, n = Math.min(70000, w * h / 26); i < n; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(30,40,40,0.055)'; g.fillRect(x + r() * w, y + r() * h, 1.3, 1.3); }   // stipple
  const A = w * h / (m * m);
  for (let i = 0; i < patches * A * 0.7; i++) { const px = x + r() * w, py = y + r() * h, s = (0.02 + r() * 0.06) * m; blotch(g, px, py, s, s * (0.5 + r() * 0.5), shade(col, 0.06), 0.55, seed + i); blotch(g, px + s * 0.2, py + s * 0.1, s * 0.6, s * 0.3, shade(col, -0.05), 0.25, seed + i + 9); }   // sanded filler
  for (let i = 0; i < patches * 3; i++) { const fw = (0.25 + r() * 0.4) * m, fh = (0.2 + r() * 0.35) * m, fx = x + r() * (w - fw), fy = y + (0.25 + r() * 0.35) * h;   // where a frame once hung: cleaner paint, a nail hole
    g.fillStyle = 'rgba(255,255,255,0.045)'; g.fillRect(fx, fy, fw, fh); g.strokeStyle = 'rgba(60,60,50,0.06)'; g.lineWidth = Math.max(1, 0.004 * m); g.strokeRect(fx, fy, fw, fh);
    g.fillStyle = 'rgba(40,36,32,0.7)'; g.beginPath(); g.arc(fx + fw / 2, fy - 0.03 * m, Math.max(1.2, 0.0025 * m), 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(fx + fw / 2 - 1, fy - 0.03 * m + 2, 2, 1); }
  for (let i = 0; i < patches * A * 0.4; i++) { const px = x + r() * w, py = y + r() * h * 0.8; g.fillStyle = 'rgba(40,36,32,0.6)'; g.beginPath(); g.arc(px, py, Math.max(1, 0.0018 * m), 0, 7); g.fill(); }   // old nail and plug holes
  g.lineCap = 'round'; for (let i = 0; i < 4 * patches; i++) { let px = x + (r() < 0.5 ? r() * 0.3 * w : w - r() * 0.3 * w), py = y + r() * 0.25 * h, a = 1.2 + (r() - 0.5) * 1.2;   // hairline cracks
    g.strokeStyle = 'rgba(60,60,55,0.22)'; g.lineWidth = Math.max(0.8, 0.0012 * m); g.beginPath(); g.moveTo(px, py); for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 0.9; px += Math.cos(a) * 0.02 * m; py += Math.sin(a) * 0.02 * m; g.lineTo(px, py); } g.stroke(); }
  if (scuff) { scuffs(g, x, y + h - 1.05 * m, w, 0.4 * m, m, { n: Math.round(3 * scuff * w / m), seed: seed + 3, black: 0.5 }); scuffs(g, x, y + h - 0.25 * m, w, 0.22 * m, m, { n: Math.round(5 * scuff * w / m), seed: seed + 4, black: 0.85 }); }
  g.fillStyle = lin(g, 0, y, 0, y + 0.4 * m, [[0, `rgba(25,30,40,${0.32 * ao})`], [1, 'rgba(25,30,40,0)']]); g.fillRect(x, y, w, 0.4 * m);   // AO: ceiling junction
  g.fillStyle = lin(g, 0, y + h, 0, y + h - 0.3 * m, [[0, `rgba(25,30,40,${0.3 * ao})`], [1, 'rgba(25,30,40,0)']]); g.fillRect(x, y + h - 0.3 * m, w, 0.3 * m);   // floor junction
  g.fillStyle = lin(g, x, 0, x + 0.45 * m, 0, [[0, `rgba(25,30,40,${0.3 * ao})`], [1, 'rgba(25,30,40,0)']]); g.fillRect(x, y, 0.45 * m, h);
  g.fillStyle = lin(g, x + w, 0, x + w - 0.45 * m, 0, [[0, `rgba(25,30,40,${0.3 * ao})`], [1, 'rgba(25,30,40,0)']]); g.fillRect(x + w - 0.45 * m, y, 0.45 * m, h);
  if (light[0] || light[1]) { const c = a => a >= 0 ? `rgba(255,250,238,${a})` : `rgba(20,28,45,${-a})`; g.fillStyle = lin(g, x, 0, x + w, 0, [[0, c(light[0])], [1, c(light[1])]]); g.fillRect(x, y, w, h); }
  g.restore(); }

export function vinyl(g, x, y, w, h, m, { tile = 0.3, cols = ['#c4c9ce', '#bac0c6'], chips = ['#7c8698', '#f2f2ee', '#94a08a', '#5e626c', '#b8a890'], seed = 31, wear = 1, path = null } = {}) {
  const r = R(seed), T = tile * m; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let tx = x; tx < x + w; tx += T) for (let ty = y; ty < y + h; ty += T) { const odd = (Math.round((tx - x) / T) + Math.round((ty - y) / T)) % 2;
    g.fillStyle = shade(cols[odd], (r() - 0.5) * 0.05); g.fillRect(tx, ty, T, T);
    for (let k = 0; k < 70; k++) { const cx = tx + r() * T, cy = ty + r() * T, s = (0.0015 + r() * 0.004) * m; g.fillStyle = rgba(chips[r() * chips.length | 0], 0.35 + r() * 0.45); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + s, cy + s * (r() - 0.5)); g.lineTo(cx + s * r(), cy + s); g.closePath(); g.fill(); } }
  for (let tx = x; tx <= x + w; tx += T) { g.fillStyle = 'rgba(40,38,36,0.35)'; g.fillRect(tx - 1, y, 2, h); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(tx + 1, y, 1, h); }   // seams, a dirt line and a lit lip
  for (let ty = y; ty <= y + h; ty += T) { g.fillStyle = 'rgba(40,38,36,0.35)'; g.fillRect(x, ty - 1, w, 2); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x, ty + 1, w, 1); }
  if (path) { const [px, py, rx, ry] = path; g.fillStyle = rad(g, px, py, Math.max(rx, ry), `rgba(70,66,60,${0.16 * wear})`, 'rgba(70,66,60,0)'); g.save(); g.translate(px, py); g.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); g.translate(-px, -py); g.fillRect(px - Math.max(rx, ry), py - Math.max(rx, ry), 2 * Math.max(rx, ry), 2 * Math.max(rx, ry)); g.restore(); }   // traffic path: duller, greyer
  for (let i = 0; i < 26 * wear * w * h / (m * m); i++) blotch(g, x + r() * w, y + r() * h, (0.08 + r() * 0.3) * m, (0.03 + r() * 0.1) * m, 'rgba(255,255,255,1)', 0.035 + r() * 0.05, seed + 40 + i);   // wax build-up sheen
  scuffs(g, x, y, w, h, m, { n: Math.round(10 * wear * w * h / (m * m)), seed: seed + 5, black: 0.8 });
  for (const e of ['top', 'bottom', 'left', 'right']) grime(g, x, y, w, h, m, { amt: 0.18 * wear, edge: e, col: '60,56,48', seed: seed + e.length, specks: 0.3 });
  g.restore(); }

export function ceilingTiles(g, x, y, w, h, m, { tile = 0.6, col = '#e4e5e2', seed = 41, stain = 1 } = {}) {
  const r = R(seed), T = tile * m; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = col; g.fillRect(x, y, w, h);
  for (let tx = x; tx < x + w; tx += T) for (let ty = y; ty < y + h; ty += T) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,40,30'},${0.03 + r() * 0.04})`; g.fillRect(tx, ty, T, T);
    g.lineCap = 'round'; for (let k = 0; k < 55; k++) { const cx = tx + r() * T, cy = ty + r() * T, L = (0.004 + r() * 0.014) * m, a = r() * 6.28; g.strokeStyle = `rgba(80,80,72,${0.25 + r() * 0.3})`; g.lineWidth = Math.max(0.8, 0.0018 * m); g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + Math.cos(a + 1) * L * 0.5, cy + Math.sin(a + 1) * L * 0.5, cx + Math.cos(a) * L, cy + Math.sin(a) * L); g.stroke(); }   // fissures
    for (let k = 0; k < 120; k++) { g.fillStyle = 'rgba(90,90,80,0.35)'; g.fillRect(tx + r() * T, ty + r() * T, 1.2, 1.2); } }
  if (stain) { const sx = x + w * (0.2 + r() * 0.6), sy = y + h * (0.2 + r() * 0.6), s = 0.18 * m; blotch(g, sx, sy, s, s * 0.8, '#b89a68', 0.22, seed); g.strokeStyle = 'rgba(130,95,50,0.35)'; g.lineWidth = Math.max(1, 0.004 * m); g.beginPath(); g.ellipse(sx, sy, s * 0.95, s * 0.78, 0.3, 0, 7); g.stroke(); }
  for (let tx = x; tx <= x + w; tx += T) { g.fillStyle = 'rgba(60,60,60,0.35)'; g.fillRect(tx - 0.014 * m, y, 0.028 * m, h); g.fillStyle = '#f2f2ef'; g.fillRect(tx - 0.012 * m, y, 0.024 * m, h); }   // T-bar grid
  for (let ty = y; ty <= y + h; ty += T) { g.fillStyle = 'rgba(60,60,60,0.35)'; g.fillRect(x, ty - 0.014 * m, w, 0.028 * m); g.fillStyle = '#f2f2ef'; g.fillRect(x, ty - 0.012 * m, w, 0.024 * m); }
  g.restore(); }

export function lightPatch(g, polys, m, { col = '255,238,205', a = 0.6, soft = 0.012, cut = [], blend = 'screen' } = {}) {
  const W = g.canvas.width, H = g.canvas.height, c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'), b = `blur(${Math.max(1, soft * m)}px)`;
  const fill = ps => { for (const p of ps) { q.beginPath(); p.forEach(([px, py], i) => i ? q.lineTo(px, py) : q.moveTo(px, py)); q.closePath(); q.fill(); } };
  q.filter = b; q.fillStyle = `rgba(${col},${a})`; fill(polys); if (cut.length) { q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; fill(cut); }
  g.save(); g.globalCompositeOperation = blend; g.drawImage(c, 0, 0); g.restore(); }

//   brick(g, x, y, w, h, m, o)      brickwork (optionally painted over): stretcher bond, mortar joints with depth, per-brick tone, chipped
//                                   arrises, pitting, paint peeling to the brick below, efflorescence; o.base = y of the course line in px
export function brick(g, x, y, w, h, m, { col = '#9a4a32', mortar = '#b8ac98', paint = null, peel = 0.3, seed = 51, bw = 0.215, bh = 0.065, joint = 0.01, base = null } = {}) {
  const r = R(seed), BW = bw * m, BH = bh * m, J = Math.max(1, joint * m), y0 = base ?? (y + h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const face = paint || col; g.fillStyle = paint ? shade(paint, -0.14) : mortar; g.fillRect(x, y, w, h);
  const spots = []; for (let i = 0; i < 2 + w / m * 0.7; i++) spots.push([x + r() * w, y + h * (0.3 + r() * 0.7), (0.15 + r() * 0.45) * m]);   // peeling clusters (damp, knocks)
  for (let row = 0, yy = y0 - BH; yy > y - BH; row++, yy -= BH) { const off = row % 2 ? BW / 2 : 0, dy = (r() - 0.5) * 1.5;
    for (let xx = x - off - BW * 0.3 * r(); xx < x + w; ) { const bwi = BW * (0.93 + r() * 0.14), bx = xx + J / 2, by = yy + J / 2 + dy, ww = bwi - J, hh = BH - J, k = (r() - 0.5) * (paint ? 0.1 : 0.25);
      g.fillStyle = lin(g, 0, by, 0, by + hh, [[0, shade(face, k + 0.09)], [0.45, shade(face, k)], [1, shade(face, k - 0.1)]]); rrectP(g, bx, by, ww, hh, Math.min(2.5, J * 0.5)); g.fill();
      for (let i = 0; i < (paint ? 3 : 7); i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${paint ? 0.08 : 0.18})` : 'rgba(255,230,200,0.1)'; g.fillRect(bx + r() * ww, by + r() * hh, 1 + r() * 2, 1 + r() * 2); }   // pits, fire spots
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(bx + 1, by, ww - 2, 1); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(bx + 1, by + hh - 1, ww - 2, 1);
      if (r() < 0.08) blotch(g, bx + (r() < 0.5 ? 0 : ww), by + r() * hh, (0.006 + r() * 0.012) * m, (0.004 + r() * 0.008) * m, shade(paint ? mortar : col, -0.3), 0.6, seed + row * 31 + (xx | 0));   // chipped arris
      if (paint) { let pp = peel * 0.015; for (const [sx, sy, sr] of spots) { const d = Math.hypot(bx + ww / 2 - sx, by - sy) / sr; if (d < 1) pp += peel * 0.5 * (1 - d); }
        if (r() < pp) { const px = bx + r() * ww, py = by + r() * hh, s = (0.008 + r() * 0.03) * m; blotch(g, px, py, s, s * 0.55, shade(col, (r() - 0.5) * 0.2), 0.95, seed + (xx | 0) + row);
          g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 1; g.beginPath(); g.ellipse(px, py, s * 1.05, s * 0.6, 0, 3.6, 5.6); g.stroke(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(px, py, s * 1.05, s * 0.6, 0, 0.4, 2.6); g.stroke(); } }   // paint flaking to the brick
      xx += bwi; } }
  if (paint) { g.globalAlpha = 0.05; for (let i = 0; i < w / m * 8; i++) { g.fillStyle = r() < 0.5 ? '#ffffff' : '#000000'; g.fillRect(x + r() * w, y, (0.02 + r() * 0.08) * m, h); } g.globalAlpha = 1;   // brush laps of the paint
    for (let i = 0; i < w / m * 0.6; i++) { const dx = x + r() * w, dy = y + r() * h * 0.6, L = (0.05 + r() * 0.2) * m; g.fillStyle = lin(g, 0, dy, 0, dy + L, [[0, rgba(shade(face, -0.08), 0.5)], [1, rgba(shade(face, -0.08), 0)]]); g.fillRect(dx, dy, Math.max(2, 0.005 * m), L); } }   // runs
  for (let i = 0; i < 10; i++) blotch(g, x + r() * w, y + h * (0.6 + r() * 0.4), (0.05 + r() * 0.15) * m, (0.03 + r() * 0.08) * m, '#e8e4d8', paint ? 0.05 : 0.12, seed + 300 + i);   // efflorescence / damp
  g.restore(); }
function rrectP(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// ---- exterior painters (bx-sets): street surfaces and weathering ----
/** paving slabs (concrete flags): per-slab tone, chamfered joints with dirt and moss, cracks, chipped corners, gum spots, stains. Canvas y = depth. */
export function paving(g, x, y, w, h, m, { slab = 0.6, col = '#a9a49b', seed = 61, gum = 1, stains = 1, moss = 0.5 } = {}) {
  const r = R(seed), S = slab * m; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = shade(col, -0.45); g.fillRect(x, y, w, h);
  for (let row = 0, yy = y; yy < y + h; row++, yy += S) for (let xx = x - (row % 2) * S / 2; xx < x + w; xx += S) { const k = (r() - 0.5) * 0.14;
    g.fillStyle = shade(col, k); g.fillRect(xx + 2, yy + 2, S - 4, S - 4);
    for (let i = 0; i < S * S / 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.1)'; g.fillRect(xx + r() * S, yy + r() * S, 1 + r() * 2, 1 + r() * 2); }   // aggregate
    g.fillStyle = 'rgba(255,255,255,0.1)'; g.fillRect(xx + 2, yy + 2, S - 4, 1.5); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(xx + 2, yy + S - 3.5, S - 4, 1.5);   // chamfer light / shadow
    if (r() < 0.18) { g.strokeStyle = 'rgba(20,18,16,0.55)'; g.lineWidth = 1.2; g.beginPath(); let cx = xx + r() * S, cy = yy + 2; g.moveTo(cx, cy); for (let i = 0; i < 8; i++) { cx += (r() - 0.5) * S * 0.25; cy += S / 8; g.lineTo(cx, cy); } g.stroke(); }   // crack
    if (r() < 0.12) blotch(g, xx + (r() < 0.5 ? 3 : S - 3), yy + (r() < 0.5 ? 3 : S - 3), 0.03 * m, 0.025 * m, shade(col, -0.35), 0.8, seed + row * 13 + (xx | 0));   // chipped corner
    if (moss > 0 && r() < 0.25 * moss) { g.fillStyle = `rgba(70,80,40,${0.25 + r() * 0.2})`; g.fillRect(xx, yy + r() * S, 3, (0.05 + r() * 0.2) * m); } }
  for (let i = 0; i < w * h / (m * m) * 2.5 * gum; i++) { const gx = x + r() * w, gy = y + r() * h, s = (0.008 + r() * 0.012) * m; g.fillStyle = `rgba(${r() < 0.7 ? '40,38,36' : '200,196,186'},${0.35 + r() * 0.35})`; g.beginPath(); g.ellipse(gx, gy, s, s * (0.7 + r() * 0.3), r() * 3, 0, 7); g.fill(); }   // chewing gum: black and pale
  for (let i = 0; i < w * h / (m * m) * 0.25 * stains; i++) blotch(g, x + r() * w, y + r() * h, (0.1 + r() * 0.4) * m, (0.06 + r() * 0.25) * m, r() < 0.5 ? '#3a3226' : '#4a3a2a', 0.06 + r() * 0.08, seed + 500 + i);   // spills, rain stains
  g.restore(); }
/** asphalt: aggregate, tar-sealed cracks, a darker patch repair, oil drips, worn tyre tracks. Canvas y = depth across the road. */
export function asphalt(g, x, y, w, h, m, { col = '#3c3c42', seed = 71, cracks = 1, patches = 1, tracks = [] } = {}) {
  const r = R(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = col; g.fillRect(x, y, w, h);
  for (let i = 0; i < w * h / (m * m) * 900; i++) { const v = r(); g.fillStyle = v < 0.45 ? `rgba(0,0,0,${0.1 + r() * 0.2})` : `rgba(${v < 0.9 ? '200,200,205' : '220,200,170'},${0.05 + r() * 0.12})`; g.fillRect(x + r() * w, y + r() * h, 1 + r() * 2.5, 1 + r() * 2); }   // stones in the binder
  for (const [ty, tw] of tracks) { g.fillStyle = lin(g, 0, y + (ty - tw / 2) * m, 0, y + (ty + tw / 2) * m, [[0, 'rgba(0,0,0,0)'], [0.5, 'rgba(10,10,14,0.22)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(x, y + (ty - tw / 2) * m, w, tw * m); }   // polished tyre tracks
  for (let i = 0; i < w / m * 0.25 * patches; i++) { const px = x + r() * w, py = y + r() * h, pw = (0.6 + r() * 1.6) * m, ph = (0.4 + r()) * m; g.fillStyle = rgba(shade(col, -0.2), 0.55); g.fillRect(px, py, pw, ph); g.strokeStyle = 'rgba(10,10,12,0.35)'; g.lineWidth = 2; g.strokeRect(px, py, pw, ph); for (let j = 0; j < pw * ph / 60; j++) { g.fillStyle = `rgba(200,200,205,${r() * 0.1})`; g.fillRect(px + r() * pw, py + r() * ph, 1.5, 1.5); } }   // patch repairs: newer, smoother, a little darker
  g.strokeStyle = 'rgba(8,8,10,0.8)'; for (let i = 0; i < w / m * 0.6 * cracks; i++) { g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); let cx = x + r() * w, cy = y + r() * h; g.moveTo(cx, cy); const a0 = r() * 6.28; for (let j = 0; j < 10; j++) { const a = a0 + (r() - 0.5) * 1.4; cx += Math.cos(a) * 0.12 * m; cy += Math.sin(a) * 0.12 * m; g.lineTo(cx, cy); } g.stroke(); }   // tar-sealed cracks
  for (let i = 0; i < w / m * 0.4; i++) blotch(g, x + r() * w, y + r() * h, (0.05 + r() * 0.2) * m, (0.04 + r() * 0.12) * m, '#101014', 0.2 + r() * 0.2, seed + 700 + i);   // oil drips
  g.restore(); }
/** weathering runs on a facade: soot and rain streaks below sills, ledges and fixtures. spots = [[x, y, width_px]] (canvas px, top of the run). */
export function runs(g, spots, m, { len = 0.8, col = '20,16,14', a = 0.3, seed = 81 } = {}) { const r = R(seed);
  for (const [sx, sy, sw] of spots) for (let i = 0; i < Math.max(2, sw / (0.06 * m)); i++) { const x = sx + r() * sw, L = len * m * (0.3 + r()), lw = (0.01 + r() * 0.04) * m;
    g.fillStyle = lin(g, 0, sy, 0, sy + L, [[0, `rgba(${col},${a * (0.5 + r() * 0.5)})`], [1, `rgba(${col},0)`]]); g.fillRect(x, sy, lw, L); } }
