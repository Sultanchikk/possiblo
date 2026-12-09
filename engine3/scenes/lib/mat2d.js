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
