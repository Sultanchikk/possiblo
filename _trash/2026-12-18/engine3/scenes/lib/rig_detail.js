// Detail layer for the stick-figure rig (kirito2d_hoodie.js) — docs/STYLE.md "Maximum detail, everywhere".
// Fabric textures that stick to the body (pattern space follows x, y, s, so nothing swims when the figure moves),
// topstitching, rib knit, metal grommets. The rig calls these when opts.detail !== false.
// Fabric kinds: fleece (hoodie, joggers lining look), twill (trousers), knit (sweaters, cardigans), wool (coats), cotton (shirts),
// jersey (t-shirts, tanks), nylon (track jackets, windbreakers: no weave, a soft sheen), terry (towels), satin (trunks: sheen only).
const TILE = 96, CACHE = {};
function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function tile(kind) {
  if (CACHE[kind] !== undefined) return CACHE[kind];
  const c = new OffscreenCanvas(TILE, TILE), g = c.getContext('2d'), r = rng(kind.length * 977 + kind.charCodeAt(0));
  const dots = (n, rad, col) => { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * TILE, y = r() * TILE, rr = rad * (0.5 + r()); for (const dx of [-TILE, 0, TILE]) for (const dy of [-TILE, 0, TILE]) { g.beginPath(); g.arc(x + dx, y + dy, rr, 0, 7); g.fill(); } } };
  const lines = (step, ang, w, col) => { g.save(); g.strokeStyle = col; g.lineWidth = w; g.translate(TILE / 2, TILE / 2); g.rotate(ang); for (let k = -TILE * 1.5; k <= TILE * 1.5; k += step) { g.beginPath(); g.moveTo(-TILE * 1.5, k); g.lineTo(TILE * 1.5, k); g.stroke(); } g.restore(); };
  if (kind === 'fleece') { dots(90, 3.2, 'rgba(0,0,0,0.035)'); dots(70, 3.0, 'rgba(255,255,255,0.025)'); dots(220, 0.9, 'rgba(0,0,0,0.06)'); lines(4, Math.PI / 2, 0.5, 'rgba(0,0,0,0.035)'); }
  else if (kind === 'twill') { lines(6, -Math.PI / 4, 1.4, 'rgba(0,0,0,0.16)'); lines(6, -Math.PI / 4 + 0.02, 0.7, 'rgba(255,255,255,0.07)'); dots(120, 0.8, 'rgba(255,255,255,0.05)'); }
  else if (kind === 'knit') { g.strokeStyle = 'rgba(0,0,0,0.2)'; g.lineWidth = 1.3; const cw = 8, ch = 8;   // stockinette: columns of little V's
    for (let y = -ch; y < TILE + ch; y += ch) for (let x = 0; x < TILE; x += cw) { g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + cw / 2, y + ch * 0.8); g.lineTo(x + cw - 1, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.08)'; for (let y = -ch; y < TILE + ch; y += ch) for (let x = 0; x < TILE; x += cw) { g.beginPath(); g.moveTo(x + 2, y + 1); g.lineTo(x + cw / 2, y + ch * 0.7); g.stroke(); } }
  else if (kind === 'wool') { dots(500, 0.9, 'rgba(0,0,0,0.12)'); dots(400, 0.8, 'rgba(255,255,255,0.08)'); lines(5, Math.PI / 4, 0.6, 'rgba(0,0,0,0.06)'); lines(5, -Math.PI / 4, 0.6, 'rgba(0,0,0,0.06)'); }
  else if (kind === 'cotton') { lines(3, 0, 0.6, 'rgba(0,0,0,0.07)'); lines(3, Math.PI / 2, 0.6, 'rgba(0,0,0,0.06)'); dots(80, 0.7, 'rgba(255,255,255,0.06)'); }
  else if (kind === 'jersey') { lines(3.2, Math.PI / 2, 0.8, 'rgba(0,0,0,0.07)'); dots(80, 2.5, 'rgba(0,0,0,0.03)'); dots(60, 2.5, 'rgba(255,255,255,0.02)'); }
  else if (kind === 'terry') { dots(700, 1.3, 'rgba(0,0,0,0.14)'); dots(500, 1.0, 'rgba(255,255,255,0.12)'); }
  else if (kind === 'nylon') { dots(60, 0.7, 'rgba(255,255,255,0.05)'); lines(7, 0, 0.5, 'rgba(0,0,0,0.04)'); }
  else { CACHE[kind] = null; return null; }   // satin / skin / none
  CACHE[kind] = c; return c;
}
/** fill the CURRENT path with the fabric texture of `kind`, anchored to the figure (x, y = head centre, s = px per head radius) */
export function tex(g, kind, x, y, s, alpha = 1) { alpha *= 0.8;
  const t = tile(kind); if (!t || alpha <= 0) return;
  const p = g.createPattern(t, 'repeat'), k = s * 0.55 / TILE; p.setTransform(new DOMMatrix().translate(x, y).scale(k));
  g.save(); g.clip(); g.globalAlpha = alpha; g.fillStyle = p; g.fillRect(-1e5, -1e5, 2e5, 2e5); g.restore();
}
/** topstitch: a dashed thread line through screen points (px), drawn twice (shadow + thread) so it reads on light and dark cloth */
export function stitch(g, pts, s, col = 'rgba(255,255,255,0.32)', smooth = true) {
  if (pts.length < 2) return; g.save(); g.lineCap = 'butt';
  const path = () => { g.beginPath(); g.moveTo(...pts[0]); if (smooth && pts.length === 3) g.quadraticCurveTo(...pts[1], ...pts[2]); else pts.slice(1).forEach(q => g.lineTo(...q)); };
  g.setLineDash([s * 0.05, s * 0.035]); path(); g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = s * 0.018; g.translate(0, s * 0.008); g.stroke(); g.translate(0, -s * 0.008);
  path(); g.strokeStyle = col; g.lineWidth = s * 0.014; g.stroke(); g.restore();
}
/** a metal eyelet / grommet */
export function grommet(g, x, y, rx, ry, ink = '#0d0814') {
  g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); const gr = g.createLinearGradient(x - rx, y - ry, x + rx, y + ry); gr.addColorStop(0, '#f2eef8'); gr.addColorStop(0.5, '#a9a2b8'); gr.addColorStop(1, '#5d566c');
  g.fillStyle = gr; g.fill(); g.strokeStyle = ink; g.lineWidth = Math.max(1, rx * 0.35); g.stroke();
  g.beginPath(); g.ellipse(x, y, rx * 0.5, ry * 0.5, 0, 0, 7); g.fillStyle = '#120a1e'; g.fill(); g.restore();
}
/** rib knit lines across a band: from screen point a to b (the band's top edge) with depth vector d (px), n ribs */
export function ribs(g, a, b, d, n, col = 'rgba(0,0,0,0.3)', w = 1) {
  g.save(); g.strokeStyle = col; g.lineWidth = w; for (let i = 1; i < n; i++) { const t = i / n, px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t; g.beginPath(); g.moveTo(px, py); g.lineTo(px + d[0], py + d[1]); g.stroke(); } g.restore();
}
