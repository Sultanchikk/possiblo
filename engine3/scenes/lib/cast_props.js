// Hand props of the film as standalone drawings (close-ups, inserts, a prop held still). Props that MOVE with the hands (broom, skip rope, cane, envelope) come from props2d.js through the rig's opts.over hook.
// Quality bar: the hero glove in hero_one_inch.js. Every prop is built like the real object (film/blindfold_boxing/cast_refs.md: construction from photos),
// painted with one hard warm key from the upper left, a cool bounce from below, a crisp warm rim, specular glints, wear and dirt.
// Every prop: drawProp(g, name, x, y, s, o)  x,y = its centre (px), s = px per head radius (the cast scale), o = per-prop options, o.rot (rad).
//   o.light: false turns off the rim pass (rig_detail.lit); an object overrides it ({ ang, warm, cool, rim, k }).
// Held in a hand: drawCast(..., { hold: { R: 'coin', L: ['envelope', {open: true}] } })  (cast2d draws it on top of that hand).
// Light cones and dust clouds are painted here for inserts on an opaque background; on a cut-out card (alpha < 0.5 is discarded, docs/ENGINE.md)
// put them on an overlay card: o.beam === false / o.dust = 0 leaves them out.
// Big set pieces (heavy bag, stool, bell, eye chart, calendar, line-marking cart, sign, wall photo) belong to the sets (bx-sets).
import * as DET from '/scenes/lib/rig_detail.js';
const INK = '#0d0814';
const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rad = (g, x, y, r, c0, c1) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };
const outl = (g, w, c = INK) => { g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
function rng(seed) { let a = (seed * 9301 + 49297) >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// a tight specular glint: a bright oval and, for metal and glass, a four-point star
function glint(g, x, y, r, a = 1, star = true, ang = -0.7) {
  g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * a})`; g.beginPath(); g.ellipse(x, y, r, r * 0.34, ang, 0, 7); g.fill();
  if (star) { g.strokeStyle = `rgba(255,250,240,${0.85 * a})`; g.lineWidth = r * 0.16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r * 2.2, y); g.lineTo(x + r * 2.2, y); g.moveTo(x, y - r * 2.2); g.lineTo(x, y + r * 2.2); g.stroke();
    g.fillStyle = rad(g, x, y, r * 2.4, `rgba(255,240,210,${0.4 * a})`, 'rgba(255,240,210,0)'); g.beginPath(); g.arc(x, y, r * 2.4, 0, 7); g.fill(); }
  g.restore();
}
// key light wash inside the current clip: warm pool upper left, cool bounce lower right, a darkening toward the bottom
function keyWash(g, x0, y0, x1, y1, k = 1) {
  const w = x1 - x0, h = y1 - y0, R = Math.max(w, h);
  g.fillStyle = lin(g, 0, y0, 0, y1, [[0, `rgba(255,200,160,${0.10 * k})`], [0.55, 'rgba(0,0,0,0)'], [1, `rgba(6,4,22,${0.45 * k})`]]); g.fillRect(x0, y0, w, h);
  g.fillStyle = rad(g, x0 + w * 0.25, y0 + h * 0.2, R * 0.6, `rgba(255,220,185,${0.28 * k})`, 'rgba(255,220,185,0)'); g.fillRect(x0, y0, w, h);
  g.fillStyle = rad(g, x0 + w * 0.75, y1, R * 0.55, `rgba(120,145,255,${0.25 * k})`, 'rgba(120,145,255,0)'); g.fillRect(x0, y0, w, h);
}
function specks(g, x0, y0, w, h, n, col, sz, seed) { const r = rng(seed); g.fillStyle = col; for (let i = 0; i < n; i++) { const q = sz * (0.4 + r()); g.fillRect(x0 + r() * w, y0 + r() * h, q, q); } }
function scratchMarks(g, x0, y0, w, h, n, len, col, lw, seed, dir) { const r = rng(seed); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h, a = dir ?? r() * Math.PI, l = len * (0.3 + r()); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * l * 0.2, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }
function dashes(g, pts, lw, col, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash); g.lineCap = 'butt'; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]); g.stroke(); g.restore(); }
// wood: base gradient + long wavy grain lines + a few knots/pores
function woodGrain(g, x0, y0, w, h, seed, { dark = 'rgba(60,30,12,0.35)', light = 'rgba(255,225,180,0.12)', along = 'x', n = 14 } = {}) {
  const r = rng(seed); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const t = (i + r() * 0.6) / n, amp = (r() - 0.5) * 0.08, ph = r() * 6;
    g.strokeStyle = i % 3 ? dark : light; g.lineWidth = Math.max(0.5, (along === 'x' ? h : w) * (0.004 + r() * 0.01)); g.beginPath();
    for (let k = 0; k <= 24; k++) { const u = k / 24, v = t + amp * Math.sin(u * 7 + ph) + 0.01 * Math.sin(u * 31 + ph);
      const px = along === 'x' ? x0 + u * w : x0 + v * w, py = along === 'x' ? y0 + v * h : y0 + u * h; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  specks(g, x0, y0, w, h, Math.round(w * h / 300) + 8, 'rgba(40,18,6,0.35)', Math.max(0.6, Math.min(w, h) * 0.012), seed + 3);
}
// pebbled leather: tiny light/dark cells
function leather(g, x0, y0, w, h, seed, k = 1) { const r = rng(seed), n = Math.min(4000, Math.round(w * h / 18)), c = Math.max(0.8, Math.min(w, h) * 0.012);
  for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h; g.fillStyle = r() > 0.5 ? `rgba(255,235,210,${0.06 * k})` : `rgba(0,0,0,${0.14 * k})`; g.beginPath(); g.arc(x, y, c * (0.5 + r()), 0, 7); g.fill(); } }

export const PROPS = {
  // THE COIN (39 shots): an old, worn nickel-silver coin. Built like a real circulated coin: a raised rim with a bead border, a laureate profile and a legend
  // in low relief (high points rubbed bright, recesses toned dark), a reeded edge, hairline scratches, a broad soft sheen and one hard glint.
  // o.view: 'face' | 'edge' (rolling/spinning, seen edge-on) | 'tilt' (o.tilt 0..1 how far it leans back); o.spin (rad) turns the relief;
  // o.glint 0..1; o.tails shows the reverse (a wreath and a big 1). Size: 0.24 head radii across at s (o.size scales).
  coin(g, x, y, s, o = {}) { const r = s * 0.12 * (o.size || 1), tilt = o.view === 'edge' ? 0.1 : o.view === 'tilt' ? Math.max(0.1, 1 - (o.tilt ?? 0.5)) : 1, rot = o.rot || 0, R = rng(5);
    g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
    const th = r * 0.15, lw = Math.max(0.8, r * 0.05);
    if (tilt < 0.98) {   // the reeded edge band under the face: dark (it faces down, away from the key), one bright reflection line
      g.save(); g.translate(0, th * 0.5);
      g.beginPath(); g.ellipse(0, 0, r, r * tilt, 0, 0, Math.PI); g.lineTo(-r, -th); g.ellipse(0, -th, r, r * tilt, 0, Math.PI, 0, true); g.closePath();
      g.fillStyle = lin(g, -r, 0, r, 0, [[0, '#4a4852'], [0.3, '#a9a7b0'], [0.42, '#f2f0f6'], [0.55, '#8d8b95'], [1, '#33313a']]); g.fill();
      g.save(); g.clip(); g.strokeStyle = 'rgba(20,18,28,0.55)'; g.lineWidth = Math.max(0.5, r * 0.018);
      for (let k = -40; k <= 40; k++) { const u = k / 40.5, yy = Math.sqrt(1 - u * u) * r * tilt; g.beginPath(); g.moveTo(u * r, yy - th * 1.2); g.lineTo(u * r, yy + th * 0.2); g.stroke(); }
      g.restore(); g.beginPath(); g.ellipse(0, 0, r, r * tilt, 0, 0, Math.PI); g.lineTo(-r, -th); g.ellipse(0, -th, r, r * tilt, 0, Math.PI, 0, true); g.closePath(); outl(g, lw);
      g.restore(); g.translate(0, -th * 0.5);
    }
    g.save(); g.scale(1, tilt);
    // field: brushed nickel, toned darker toward the rim (old coins collect grime against the rim)
    g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = lin(g, -r, -r, r, r, [[0, '#eeeef2'], [0.4, '#b9b8c1'], [0.75, '#7f7e88'], [1, '#9c9ba4']]); g.fill();
    g.save(); g.clip();
    g.fillStyle = rad(g, 0, 0, r, 'rgba(0,0,0,0)', 'rgba(50,44,40,0.35)'); g.fillRect(-r, -r, 2 * r, 2 * r);
    // raised rim: lit top-left outer bevel, shadowed inner bevel
    g.lineWidth = r * 0.11; g.strokeStyle = lin(g, -r, -r, r, r, [[0, '#ffffff'], [0.45, '#c9c8d0'], [1, '#5c5b64']]); g.beginPath(); g.arc(0, 0, r * 0.94, 0, 7); g.stroke();
    g.lineWidth = r * 0.025; g.strokeStyle = lin(g, -r, -r, r, r, [[0, 'rgba(40,36,46,0.7)'], [1, 'rgba(255,255,255,0.7)']]); g.beginPath(); g.arc(0, 0, r * 0.87, 0, 7); g.stroke();
    // bead border (denticles)
    for (let k = 0; k < 72; k++) { const a = k / 72 * Math.PI * 2, bx = Math.cos(a) * r * 0.83, by = Math.sin(a) * r * 0.83, lt = Math.cos(a + 2.3) * 0.5 + 0.5;
      g.fillStyle = `rgba(${Math.round(90 + 150 * lt)},${Math.round(88 + 150 * lt)},${Math.round(96 + 150 * lt)},0.8)`; g.beginPath(); g.arc(bx, by, r * 0.018, 0, 7); g.fill(); }
    g.rotate(o.spin || 0);
    // relief, embossed: shadow copy (down-right), light copy (up-left), then the worn face
    const emb = (path, base) => { g.save(); g.translate(r * 0.018, r * 0.018); path(); g.fillStyle = 'rgba(30,26,34,0.55)'; g.fill(); g.restore();
      g.save(); g.translate(-r * 0.014, -r * 0.014); path(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.fill(); g.restore(); path(); g.fillStyle = base; g.fill(); };
    if (!o.tails) {
      const head = () => { g.beginPath(); g.moveTo(-r * 0.12, -r * 0.55); g.bezierCurveTo(r * 0.12, -r * 0.6, r * 0.3, -r * 0.42, r * 0.28, -r * 0.18); g.lineTo(r * 0.36, -r * 0.02);
        g.lineTo(r * 0.27, r * 0.03); g.lineTo(r * 0.3, r * 0.1); g.lineTo(r * 0.24, r * 0.14); g.quadraticCurveTo(r * 0.26, r * 0.3, r * 0.08, r * 0.3); g.lineTo(r * 0.1, r * 0.5);
        g.lineTo(-r * 0.3, r * 0.5); g.quadraticCurveTo(-r * 0.2, r * 0.32, -r * 0.3, r * 0.15); g.bezierCurveTo(-r * 0.45, -r * 0.05, -r * 0.4, -r * 0.48, -r * 0.12, -r * 0.55); g.closePath(); };
      emb(head, lin(g, -r * 0.4, -r * 0.5, r * 0.3, r * 0.5, [[0, '#e4e3ea'], [0.5, '#b4b3bc'], [1, '#8a8992']]));
      // the laurel: leaves along the back of the head, high points worn flat
      for (let k = 0; k < 9; k++) { const t = k / 8, lx = -r * (0.3 - 0.15 * Math.sin(t * 3)) + r * 0.03 * k, ly = -r * 0.42 + t * r * 0.62, a = -0.6 + t * 0.9;
        emb(() => { g.beginPath(); g.ellipse(lx, ly, r * 0.07, r * 0.03, a, 0, 7); }, k % 2 ? '#c8c7cf' : '#a6a5ae'); }
      g.fillStyle = 'rgba(60,54,62,0.45)'; g.beginPath(); g.arc(r * 0.17, -r * 0.2, r * 0.025, 0, 7); g.fill();   // the eye, a dent
      g.strokeStyle = 'rgba(70,64,74,0.4)'; g.lineWidth = r * 0.012; g.beginPath(); g.moveTo(-r * 0.05, r * 0.3); g.quadraticCurveTo(r * 0.05, r * 0.22, r * 0.1, r * 0.3); g.stroke();   // jaw line
      // legend: an invented word and a date around the rim, worn
      g.fillStyle = 'rgba(50,46,56,0.55)'; g.font = `bold ${r * 0.15}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const word = 'CONCORDIA · 1974 ·'; for (let i = 0; i < word.length; i++) { const a = -Math.PI * 1.05 + i * 0.205; g.save(); g.rotate(a + Math.PI / 2); g.fillText(word[i], 0, -r * 0.7); g.restore(); }
    } else {
      g.fillStyle = 'rgba(0,0,0,0)';
      for (const sd of [-1, 1]) for (let k = 0; k < 8; k++) { const a = Math.PI / 2 + sd * (0.4 + k * 0.28), lx = Math.cos(a) * r * 0.55, ly = Math.sin(a) * r * 0.55;
        emb(() => { g.beginPath(); g.ellipse(lx, ly, r * 0.08, r * 0.035, a + Math.PI / 2 + sd * 0.4, 0, 7); }, '#bdbcc5'); }
      emb(() => { g.beginPath(); g.moveTo(-r * 0.05, -r * 0.32); g.lineTo(r * 0.09, -r * 0.4); g.lineTo(r * 0.09, r * 0.3); g.lineTo(r * 0.18, r * 0.3); g.lineTo(r * 0.18, r * 0.38); g.lineTo(-r * 0.16, r * 0.38); g.lineTo(-r * 0.16, r * 0.3); g.lineTo(-r * 0.04, r * 0.3); g.lineTo(-r * 0.04, -r * 0.22); g.lineTo(-r * 0.12, -r * 0.2); g.closePath(); }, '#cfced6');
    }
    g.rotate(-(o.spin || 0));
    // wear: hairline scratches, a couple of nicks, grime specks; then the broad anisotropic sheen
    scratchMarks(g, -r, -r, 2 * r, 2 * r, 26, r * 0.35, 'rgba(255,255,255,0.28)', Math.max(0.4, r * 0.008), 11);
    scratchMarks(g, -r, -r, 2 * r, 2 * r, 14, r * 0.25, 'rgba(30,26,36,0.25)', Math.max(0.4, r * 0.008), 12);
    specks(g, -r, -r, 2 * r, 2 * r, 60, 'rgba(40,34,30,0.3)', Math.max(0.6, r * 0.015), 13);
    g.fillStyle = lin(g, -r, -r, r, r, [[0, 'rgba(255,255,255,0)'], [0.3, 'rgba(255,255,255,0.3)'], [0.38, 'rgba(255,255,255,0.05)'], [0.62, 'rgba(255,255,255,0)'], [0.7, 'rgba(255,240,220,0.15)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(-r, -r, 2 * r, 2 * r);
    g.fillStyle = rad(g, r * 0.4, r * 0.55, r * 0.7, 'rgba(110,135,255,0.25)', 'rgba(110,135,255,0)'); g.fillRect(-r, -r, 2 * r, 2 * r);   // cool bounce from the floor
    g.restore();
    g.beginPath(); g.arc(0, 0, r, 0, 7); g.lineWidth = lw / Math.max(0.3, tilt); outl(g, lw / Math.max(0.3, tilt));
    g.strokeStyle = 'rgba(255,240,220,0.9)'; g.lineWidth = r * 0.04 / Math.max(0.3, tilt); g.beginPath(); g.arc(0, 0, r * 0.985, Math.PI * 1.02, Math.PI * 1.6); g.stroke();
    g.restore();
    const gl = o.glint ?? 0.8; if (gl > 0) glint(g, -r * 0.48, -r * 0.48 * tilt, r * 0.13, gl, true);
    g.restore(); },

  // THE BLACK WRAP (a hand wrap used as a blindfold): black cotton-elastic hand wrap, 5 cm wide: a fine twill rib across the strip, selvedge edges,
  // a sewn thumb loop at one end, a grey hook-and-loop patch at the other, frayed threads. o.form 'strip' (hanging, o.len head radii, o.sway),
  // 'roll' (rolled up, seen from the side), 'knot' (tied loop on a wrist)
  wrap(g, x, y, s, o = {}) { const w = s * 0.2, form = o.form || 'strip', rot = o.rot || 0; g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
    const BLK = '#17161d', BLKL = '#3a3846', BLKD = '#060509';
    if (form === 'roll') { const r = s * 0.2, L = r * 1.2;
      // the cylinder body: the outer turn with its rib texture and the trailing end
      g.beginPath(); g.rect(0, -r, L, 2 * r); g.fillStyle = lin(g, 0, -r, 0, r, [[0, BLKL], [0.25, '#24222c'], [0.6, BLK], [1, BLKD]]); g.fill();
      g.save(); g.beginPath(); g.rect(0, -r, L, 2 * r); g.clip(); g.strokeStyle = 'rgba(150,150,175,0.16)'; g.lineWidth = Math.max(0.5, r * 0.02); for (let k = 0; k < 30; k++) { const yy = -r + k * r / 15; g.beginPath(); g.moveTo(0, yy); g.lineTo(L, yy + r * 0.05); g.stroke(); }
      g.strokeStyle = 'rgba(255,236,214,0.6)'; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(0, -r * 0.72); g.lineTo(L, -r * 0.72); g.stroke(); g.restore();
      g.beginPath(); g.rect(0, -r, L, 2 * r); outl(g, r * 0.07);
      g.beginPath(); g.ellipse(0, 0, r * 0.5, r, 0, Math.PI / 2, Math.PI * 1.5); g.fillStyle = BLK; g.fill(); outl(g, r * 0.07);
      // the end face: the spiral of turns, each with a lit edge and a dark gap, the white thumb-loop label peeking out
      g.beginPath(); g.ellipse(L, 0, r * 0.5, r, 0, 0, 7); g.fillStyle = '#1e1c25'; g.fill();
      for (let k = 9; k >= 1; k--) { const f = k / 9.5; g.strokeStyle = k % 2 ? 'rgba(10,8,14,0.9)' : 'rgba(120,118,140,0.45)'; g.lineWidth = r * 0.035; g.beginPath(); g.ellipse(L + r * 0.02 * (1 - f), 0, r * 0.5 * f, r * f, 0, 0, 7); g.stroke(); }
      g.fillStyle = '#060509'; g.beginPath(); g.ellipse(L, 0, r * 0.08, r * 0.15, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,236,214,0.7)'; g.lineWidth = r * 0.04; g.beginPath(); g.ellipse(L, 0, r * 0.5, r, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
      g.beginPath(); g.ellipse(L, 0, r * 0.5, r, 0, 0, 7); outl(g, r * 0.07);
      g.beginPath(); g.roundRect(r * 0.18, -r * 0.32, r * 0.42, r * 0.64, r * 0.06); g.fillStyle = lin(g, 0, -r * 0.3, 0, r * 0.3, [[0, '#fbf8f2'], [1, '#b8b2c0']]); g.fill(); outl(g, r * 0.03);
      dashes(g, [[r * 0.22, -r * 0.27], [r * 0.56, -r * 0.27], [r * 0.56, r * 0.27], [r * 0.22, r * 0.27], [r * 0.22, -r * 0.27]], r * 0.015, 'rgba(60,60,80,0.6)', [r * 0.04, r * 0.03]);
      g.restore(); return; }
    const L = s * (o.len || 2.2), sway = o.sway || 0;
    const cx = t => sway * s * (0.9 * t * t - 0.3 * Math.sin(t * 3.2));   // centre line offset along the strip
    const twist = t => 1 - 0.35 * Math.max(0, Math.sin(t * 5 + sway * 2)) * Math.min(1, sway * 2 + 0.3);   // the strip turns a little as it hangs
    const N = 28, edge = sd => { const pts = []; for (let i = 0; i <= N; i++) { const t = i / N; pts.push([cx(t) + sd * w / 2 * twist(t), t * L]); } return pts; };
    const A = edge(-1), B = edge(1);
    const path = () => { g.beginPath(); g.moveTo(...A[0]); for (const p of A) g.lineTo(...p); for (let i = B.length - 1; i >= 0; i--) g.lineTo(...B[i]); g.closePath(); };
    path(); g.fillStyle = lin(g, -w, 0, w, 0, [[0, BLKL], [0.35, BLK], [1, BLKD]]); g.fill();
    g.save(); path(); g.clip();
    // twill rib across the strip, following the strip
    g.strokeStyle = 'rgba(160,160,190,0.14)'; g.lineWidth = Math.max(0.5, s * 0.006); for (let i = 0; i < N * 4; i++) { const t = i / (N * 4), yy = t * L, c = cx(t), hw = w / 2 * twist(t); g.beginPath(); g.moveTo(c - hw, yy); g.lineTo(c + hw, yy + s * 0.02); g.stroke(); }
    // where the strip turns (narrow), it catches the key light: a soft band
    for (let i = 0; i < N; i++) { const t = i / N, tw = twist(t); if (tw < 0.85) { g.fillStyle = `rgba(200,190,230,${(0.85 - tw) * 0.5})`; g.fillRect(cx(t) - w, t * L, w * 2, L / N + 1); } }
    // selvedge edge lines and the key highlight running down the left edge
    g.strokeStyle = 'rgba(255,236,214,0.55)'; g.lineWidth = s * 0.014; g.beginPath(); A.forEach((p, i) => i ? g.lineTo(p[0] + w * 0.08, p[1]) : g.moveTo(p[0] + w * 0.08, p[1])); g.stroke();
    g.strokeStyle = 'rgba(110,130,255,0.35)'; g.lineWidth = s * 0.01; g.beginPath(); B.forEach((p, i) => i ? g.lineTo(p[0] - w * 0.08, p[1]) : g.moveTo(p[0] - w * 0.08, p[1])); g.stroke();
    // the sewn thumb loop at the top end and the hook-and-loop patch at the bottom end
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(cx(0) - w, 0, w * 2, s * 0.14);
    dashes(g, [[cx(0) - w * 0.4, s * 0.13], [cx(0) + w * 0.4, s * 0.14]], s * 0.008, 'rgba(200,200,220,0.5)', [s * 0.02, s * 0.015]);
    const bt = 1 - (s * 0.3) / L, bx = cx(bt); g.fillStyle = '#5a5866'; g.fillRect(bx - w * 0.4, bt * L, w * 0.8, s * 0.24);
    specks(g, bx - w * 0.4, bt * L, w * 0.8, s * 0.24, 70, 'rgba(20,20,26,0.6)', s * 0.008, 21); specks(g, bx - w * 0.4, bt * L, w * 0.8, s * 0.24, 40, 'rgba(200,200,215,0.4)', s * 0.006, 22);
    g.restore(); path(); outl(g, s * 0.028);
    // frayed threads at the free end
    const r = rng(9); g.strokeStyle = '#2a2833'; g.lineWidth = Math.max(0.5, s * 0.006); for (let k = 0; k < 7; k++) { const u = (r() - 0.5) * w * 0.9 + cx(1); g.beginPath(); g.moveTo(u, L); g.quadraticCurveTo(u + (r() - 0.5) * s * 0.05, L + s * 0.04, u + (r() - 0.5) * s * 0.08, L + s * (0.04 + r() * 0.06)); g.stroke(); }
    if (form === 'knot') { g.beginPath(); g.ellipse(0, 0, w * 0.78, w * 0.62, 0, 0, 7); g.fillStyle = rad(g, -w * 0.25, -w * 0.25, w * 0.9, '#3a3846', BLKD); g.fill(); outl(g, s * 0.028);
      g.strokeStyle = 'rgba(150,150,175,0.25)'; g.lineWidth = s * 0.008; for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(0, 0, w * (0.5 + k * 0.05), w * 0.4, 0.5 + k * 0.3, 0.4, 2.6); g.stroke(); }
      g.strokeStyle = 'rgba(255,236,214,0.6)'; g.lineWidth = s * 0.014; g.beginPath(); g.ellipse(0, 0, w * 0.7, w * 0.55, 0, 3.5, 4.6); g.stroke(); }
    g.restore(); },

  // SKIP ROPE handle (one end): a turned beech handle (grain, a varnish gleam), a steel ball-bearing cap and the rope going in
  rope_handle(g, x, y, s, o = {}) { const L = s * 0.42, w = s * 0.09; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    const body = () => { g.beginPath(); g.moveTo(-w * 0.42, -L * 0.15); g.bezierCurveTo(-w * 0.55, L * 0.2, -w * 0.5, L * 0.6, -w * 0.38, L * 0.82); g.lineTo(w * 0.38, L * 0.82); g.bezierCurveTo(w * 0.5, L * 0.6, w * 0.55, L * 0.2, w * 0.42, -L * 0.15); g.quadraticCurveTo(0, -L * 0.2, -w * 0.42, -L * 0.15); g.closePath(); };
    body(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [[0, '#f0c88e'], [0.3, '#d2a064'], [0.75, '#8a5a2c'], [1, '#5a3618']]); g.fill();
    g.save(); body(); g.clip(); woodGrain(g, -w / 2, -L * 0.2, w, L * 1.05, 31, { along: 'y', n: 7 }); g.fillStyle = 'rgba(255,248,235,0.5)'; g.fillRect(-w * 0.28, -L * 0.1, w * 0.1, L * 0.85); g.restore();
    body(); outl(g, s * 0.02);
    g.beginPath(); g.roundRect(-w * 0.4, L * 0.8, w * 0.8, L * 0.12, w * 0.1); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [[0, '#f4f4f8'], [0.4, '#a8a8b4'], [1, '#4a4a54']]); g.fill(); outl(g, s * 0.015);
    glint(g, -w * 0.2, L * 0.85, w * 0.12, 0.8, false);
    g.strokeStyle = INK; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(0, L * 0.92); g.lineTo(0, L * 1.02); g.stroke(); g.strokeStyle = '#e8e2d6'; g.lineWidth = s * 0.028; g.stroke();
    g.restore(); },

  // TITLE BELT (c12_s038): tooled black leather strap with gold piping and stitching, two side plates and a big centre plate: an engraved scroll
  // border, rhinestones in claw settings, a red enamel oval with a gold embossed glove, a crown on top. o.w = width in head radii
  belt(g, x, y, s, o = {}) { const W = s * (o.w || 3.2), H = s * 0.42, R = rng(41); g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    const strap = () => { g.beginPath(); g.moveTo(-W / 2, -H * 0.3); g.quadraticCurveTo(0, -H * 0.42, W / 2, -H * 0.3); g.lineTo(W / 2, H * 0.32); g.quadraticCurveTo(0, H * 0.22, -W / 2, H * 0.32); g.closePath(); };
    strap(); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#3a2a22'], [0.3, '#1c1210'], [1, '#080404']]); g.fill();
    g.save(); strap(); g.clip(); leather(g, -W / 2, -H / 2, W, H, 42, 1.2);
    g.strokeStyle = 'rgba(255,236,214,0.4)'; g.lineWidth = H * 0.04; g.beginPath(); g.moveTo(-W / 2, -H * 0.24); g.quadraticCurveTo(0, -H * 0.36, W / 2, -H * 0.24); g.stroke();
    keyWash(g, -W / 2, -H / 2, W / 2, H / 2, 0.8); g.restore(); strap(); outl(g, s * 0.03);
    // gold piping + saddle stitch along both edges
    for (const sd of [-1, 1]) { const yy = sd < 0 ? -H * 0.22 : H * 0.22, bow = sd < 0 ? -H * 0.11 : -H * 0.1;
      g.strokeStyle = '#c79a32'; g.lineWidth = H * 0.035; g.beginPath(); g.moveTo(-W / 2 + s * 0.03, yy); g.quadraticCurveTo(0, yy + bow, W / 2 - s * 0.03, yy); g.stroke();
      g.save(); g.strokeStyle = 'rgba(245,225,170,0.9)'; g.lineWidth = H * 0.018; g.setLineDash([H * 0.06, H * 0.04]); g.beginPath(); g.moveTo(-W / 2 + s * 0.05, yy - sd * H * 0.05); g.quadraticCurveTo(0, yy + bow - sd * H * 0.05, W / 2 - s * 0.05, yy - sd * H * 0.05); g.stroke(); g.restore(); }
    const gold = (cx, cw, ch, oval) => { const P = () => { g.beginPath(); if (oval) g.ellipse(cx, 0, cw / 2, ch / 2, 0, 0, 7); else g.roundRect(cx - cw / 2, -ch / 2, cw, ch, ch * 0.18); };
      g.save(); g.translate(s * 0.03, s * 0.05); P(); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fill(); g.restore();   // contact shadow on the leather
      P(); g.fillStyle = lin(g, cx - cw / 2, -ch / 2, cx + cw / 2, ch / 2, [[0, '#fff4c4'], [0.2, '#f0cc62'], [0.5, '#b98a26'], [0.75, '#7a5210'], [1, '#d8b04a']]); g.fill();
      g.save(); P(); g.clip();
      // engraved scroll border: little C-scrolls all round, then a fine hatched field
      g.strokeStyle = 'rgba(90,56,8,0.7)'; g.lineWidth = Math.max(0.5, ch * 0.012); const n = Math.round((cw + ch) / (ch * 0.12));
      for (let k = 0; k < n; k++) { const t = k / n, a = t * Math.PI * 2, ex = cx + Math.cos(a) * cw * 0.42, ey = Math.sin(a) * ch * 0.4; g.beginPath(); g.arc(ex, ey, ch * 0.035, a, a + 4.2); g.stroke(); }
      g.strokeStyle = 'rgba(255,240,190,0.25)'; g.lineWidth = Math.max(0.4, ch * 0.006); for (let k = -20; k < 20; k++) { g.beginPath(); g.moveTo(cx + k * ch * 0.05, -ch / 2); g.lineTo(cx + k * ch * 0.05 + ch * 0.3, ch / 2); g.stroke(); }
      g.fillStyle = lin(g, cx - cw / 2, -ch / 2, cx + cw / 2, ch / 2, [[0, 'rgba(255,255,255,0)'], [0.28, 'rgba(255,255,240,0.55)'], [0.34, 'rgba(255,255,255,0)']]); g.fillRect(cx - cw / 2, -ch / 2, cw, ch);
      g.restore(); P(); outl(g, s * 0.025, '#3a2404');
      P(); g.save(); g.clip(); g.strokeStyle = 'rgba(255,248,220,0.9)'; g.lineWidth = s * 0.02; if (oval) { g.beginPath(); g.ellipse(cx, 0, cw / 2 - s * 0.01, ch / 2 - s * 0.01, 0, Math.PI * 1.05, Math.PI * 1.55); g.stroke(); } else { g.beginPath(); g.moveTo(cx - cw / 2, ch / 2); g.lineTo(cx - cw / 2, -ch / 2); g.lineTo(cx + cw / 2, -ch / 2); g.stroke(); } g.restore(); };
    const stone = (sx, sy, sr) => { g.fillStyle = '#6a4a14'; g.beginPath(); g.arc(sx, sy, sr * 1.25, 0, 7); g.fill();
      g.fillStyle = rad(g, sx - sr * 0.3, sy - sr * 0.3, sr * 1.2, '#ffffff', '#9aa8c8'); g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
      g.strokeStyle = 'rgba(80,90,130,0.6)'; g.lineWidth = sr * 0.12; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a) * sr, sy + Math.sin(a) * sr); } g.stroke(); };
    for (const sd of [-1, 1]) { const cx = sd * W * 0.3; gold(cx, W * 0.13, H * 0.66, false);
      g.beginPath(); g.ellipse(cx, 0, W * 0.035, H * 0.18, 0, 0, 7); g.fillStyle = rad(g, cx - W * 0.01, -H * 0.06, H * 0.2, '#ff5a64', '#6a0810'); g.fill(); outl(g, s * 0.012, '#3a2404');
      for (const [u, v] of [[-0.045, -0.24], [0.045, -0.24], [-0.045, 0.24], [0.045, 0.24]]) stone(cx + u * W, v * H, s * 0.022); }
    gold(0, W * 0.34, H * 1.3, true);
    // crown on top of the centre plate
    g.beginPath(); g.moveTo(-W * 0.07, -H * 0.6); g.lineTo(-W * 0.08, -H * 0.82); g.lineTo(-W * 0.04, -H * 0.7); g.lineTo(0, -H * 0.88); g.lineTo(W * 0.04, -H * 0.7); g.lineTo(W * 0.08, -H * 0.82); g.lineTo(W * 0.07, -H * 0.6); g.closePath();
    g.fillStyle = lin(g, -W * 0.08, -H * 0.88, W * 0.08, -H * 0.6, [[0, '#fff0b0'], [0.5, '#d4a83a'], [1, '#8a6014']]); g.fill(); outl(g, s * 0.018, '#3a2404');
    stone(0, -H * 0.8, s * 0.02);
    // red enamel oval, gold glove embossed on it
    g.beginPath(); g.ellipse(0, 0, W * 0.105, H * 0.4, 0, 0, 7); g.fillStyle = rad(g, -W * 0.03, -H * 0.15, H * 0.5, '#ff4a56', '#5a040c'); g.fill(); outl(g, s * 0.02, '#3a2404');
    const glove = () => { const u = W * 0.05, v = H * 0.26; g.beginPath(); g.moveTo(-u * 0.55, v * 0.95);   // fist dome top, thumb on the left, laced cuff below
      g.lineTo(-u * 0.6, v * 0.35); g.bezierCurveTo(-u * 1.0, v * 0.3, -u * 1.05, -v * 0.1, -u * 0.7, -v * 0.15); g.bezierCurveTo(-u * 0.85, -v * 0.8, u * 0.2, -v * 1.05, u * 0.75, -v * 0.6);
      g.bezierCurveTo(u * 1.1, -v * 0.25, u * 0.95, v * 0.25, u * 0.6, v * 0.35); g.lineTo(u * 0.55, v * 0.95); g.closePath(); };
    g.save(); g.translate(s * 0.008, s * 0.008); glove(); g.fillStyle = 'rgba(40,0,6,0.7)'; g.fill(); g.restore(); glove(); g.fillStyle = lin(g, -W * 0.05, -H * 0.25, W * 0.05, H * 0.25, [[0, '#fff2c0'], [0.5, '#e0b448'], [1, '#9a6a18']]); g.fill(); outl(g, s * 0.01, '#3a2404');
    g.strokeStyle = 'rgba(90,56,8,0.8)'; g.lineWidth = s * 0.008; g.beginPath(); g.moveTo(-W * 0.035, -H * 0.04); g.quadraticCurveTo(-W * 0.02, H * 0.02, W * 0.02, -H * 0.02); g.moveTo(-W * 0.03, H * 0.1); g.lineTo(W * 0.03, H * 0.1); g.stroke();   // thumb seam, cuff line
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-W * 0.02, -H * 0.24, W * 0.06, H * 0.06, -0.3, 0, 7); g.fill();   // the enamel gloss
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; stone(Math.cos(a) * W * 0.135, Math.sin(a) * H * 0.52, s * 0.024); }
    glint(g, -W * 0.1, -H * 0.42, s * 0.04, 1, true); glint(g, W * 0.28, -H * 0.22, s * 0.025, 0.8, true); glint(g, -W * 0.13, H * 0.1, s * 0.02, 0.6, true);
    g.restore(); },

  // RADIO on Nana's windowsill (c03, c05, c09): a 1970s portable transistor radio: a brown leatherette case with stitched borders, a perforated chrome
  // speaker plate, a slide-rule dial (AM numbers, a red needle, a glass window with a reflection), a knurled tuning and volume knob, a chrome
  // telescopic antenna (o.antenna 0..1 how far out) and a leather carry strap. o.on: the dial lamp glows; o.tune 0..1 needle.
  radio(g, x, y, s, o = {}) { const W = s * 1.6, H = s * 1.0, R = rng(51); g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    // carry strap (behind)
    g.strokeStyle = INK; g.lineWidth = s * 0.1; g.beginPath(); g.moveTo(-W * 0.36, -H * 0.45); g.bezierCurveTo(-W * 0.3, -H * 1.0, W * 0.3, -H * 1.0, W * 0.36, -H * 0.45); g.stroke();
    g.strokeStyle = '#5a3420'; g.lineWidth = s * 0.07; g.stroke(); g.strokeStyle = 'rgba(255,225,190,0.5)'; g.lineWidth = s * 0.012; g.beginPath(); g.moveTo(-W * 0.35, -H * 0.5); g.bezierCurveTo(-W * 0.29, -H * 1.0, W * 0.29, -H * 1.0, W * 0.35, -H * 0.5); g.stroke();
    // antenna
    const an = o.antenna ?? 0.6; if (an > 0) { const ax = W * 0.42, ay = -H * 0.5, L = H * (0.3 + 1.3 * an), a = -0.35;
      for (let k = 0; k < 4; k++) { const t0 = k / 4, t1 = (k + 1) / 4, wd = s * (0.04 - k * 0.007); g.strokeStyle = INK; g.lineWidth = wd + s * 0.015; g.beginPath(); g.moveTo(ax + Math.sin(-a) * L * t0, ay - Math.cos(a) * L * t0); g.lineTo(ax + Math.sin(-a) * L * t1, ay - Math.cos(a) * L * t1); g.stroke();
        g.strokeStyle = lin(g, ax - wd, 0, ax + wd, 0, [[0, '#f4f4f8'], [1, '#6a6a74']]); g.lineWidth = wd; g.stroke(); }
      g.fillStyle = '#c8c8d0'; g.beginPath(); g.arc(ax + Math.sin(-a) * L, ay - Math.cos(a) * L, s * 0.03, 0, 7); g.fill(); outl(g, s * 0.01); }
    // case: leatherette, rounded
    const box = () => { g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, s * 0.14); };
    box(); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#8a5634'], [0.5, '#5e3820'], [1, '#2e1a0e']]); g.fill();
    g.save(); box(); g.clip(); leather(g, -W / 2, -H / 2, W, H, 52, 1.4); keyWash(g, -W / 2, -H / 2, W / 2, H / 2, 1); g.restore();
    dashes(g, [[-W / 2 + s * 0.06, -H / 2 + s * 0.06], [W / 2 - s * 0.06, -H / 2 + s * 0.06], [W / 2 - s * 0.06, H / 2 - s * 0.06], [-W / 2 + s * 0.06, H / 2 - s * 0.06], [-W / 2 + s * 0.06, -H / 2 + s * 0.06]], s * 0.012, 'rgba(230,200,160,0.55)', [s * 0.035, s * 0.025]);
    box(); outl(g, s * 0.035);
    // chrome front plate with the speaker holes
    const plate = () => { g.beginPath(); g.roundRect(-W * 0.44, -H * 0.38, W * 0.88, H * 0.76, s * 0.06); };
    plate(); g.fillStyle = lin(g, -W * 0.44, -H * 0.38, W * 0.44, H * 0.38, [[0, '#f4f4f8'], [0.3, '#babac4'], [0.55, '#e6e6ee'], [0.8, '#80808c'], [1, '#b0b0ba']]); g.fill();
    g.save(); plate(); g.clip(); scratchMarks(g, -W * 0.44, -H * 0.38, W * 0.88, H * 0.76, 140, W * 0.3, 'rgba(255,255,255,0.22)', Math.max(0.4, s * 0.003), 53, 0);
    g.restore(); plate(); outl(g, s * 0.022);
    for (let i = 0; i < 13; i++) for (let j = 0; j < 8; j++) { const hx = -W * 0.4 + i * W * 0.036, hy = -H * 0.31 + j * H * 0.085; if (Math.hypot((hx + W * 0.18) / (W * 0.24), hy / (H * 0.34)) > 1) continue;
      g.fillStyle = '#1a1416'; g.beginPath(); g.arc(hx, hy, s * 0.016, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc(hx + s * 0.006, hy + s * 0.008, s * 0.008, 0, Math.PI); g.fill(); }
    // slide-rule dial window
    const dial = () => { g.beginPath(); g.roundRect(W * 0.08, -H * 0.32, W * 0.33, H * 0.3, s * 0.03); };
    dial(); g.fillStyle = o.on ? lin(g, 0, -H * 0.32, 0, -H * 0.02, [[0, '#fff2c8'], [1, '#f0c870']]) : lin(g, 0, -H * 0.32, 0, -H * 0.02, [[0, '#f2ead2'], [1, '#cfc4a4']]); g.fill();
    g.save(); dial(); g.clip(); g.strokeStyle = 'rgba(60,40,20,0.8)'; g.lineWidth = Math.max(0.5, s * 0.006);
    for (let k = 0; k <= 20; k++) { const tx = W * (0.1 + k * 0.0145); g.beginPath(); g.moveTo(tx, -H * 0.3); g.lineTo(tx, -H * (k % 5 ? 0.265 : 0.245)); g.stroke(); }
    g.fillStyle = 'rgba(50,34,16,0.85)'; g.font = `bold ${s * 0.045}px Helvetica`; g.textAlign = 'center'; ['55', '70', '100', '140', '160'].forEach((t, i) => g.fillText(t, W * (0.1 + i * 0.0725), -H * 0.17));
    g.fillStyle = 'rgba(160,20,30,0.8)'; g.font = `bold ${s * 0.035}px Helvetica`; g.fillText('AM', W * 0.37, -H * 0.06);
    g.strokeStyle = '#c81e2a'; g.lineWidth = s * 0.014; const nx = W * (0.11 + 0.28 * (o.tune ?? 0.6)); g.beginPath(); g.moveTo(nx, -H * 0.32); g.lineTo(nx, -H * 0.03); g.stroke();
    g.fillStyle = lin(g, W * 0.08, -H * 0.32, W * 0.3, -H * 0.02, [[0, 'rgba(255,255,255,0.55)'], [0.35, 'rgba(255,255,255,0.1)'], [0.4, 'rgba(255,255,255,0)']]); g.fillRect(W * 0.08, -H * 0.32, W * 0.33, H * 0.3);
    g.restore(); dial(); outl(g, s * 0.02);
    // knurled knobs
    for (const [kx, ky, kr] of [[0.17, 0.2, 0.11], [0.34, 0.2, 0.09]]) { const cx = W * kx, cy = H * ky, r = s * kr;
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.arc(cx + r * 0.15, cy + r * 0.2, r, 0, 7); g.fill();
      g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = lin(g, cx - r, cy - r, cx + r, cy + r, [[0, '#f8f6f0'], [0.5, '#a8a49c'], [1, '#54504a']]); g.fill(); outl(g, s * 0.015);
      g.strokeStyle = 'rgba(40,36,30,0.55)'; g.lineWidth = Math.max(0.5, r * 0.05); for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); g.lineTo(cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97); g.stroke(); }
      g.beginPath(); g.arc(cx, cy, r * 0.62, 0, 7); g.fillStyle = rad(g, cx - r * 0.2, cy - r * 0.2, r * 0.7, '#ffffff', '#9a968e'); g.fill(); g.strokeStyle = 'rgba(50,46,40,0.6)'; g.lineWidth = r * 0.04; g.stroke();
      g.strokeStyle = '#2a2420'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(cx, cy - r * 0.15); g.lineTo(cx, cy - r * 0.55); g.stroke(); }
    // a small blank maker's badge
    g.beginPath(); g.roundRect(W * 0.12, H * 0.02, W * 0.26, H * 0.06, s * 0.01); g.fillStyle = lin(g, 0, H * 0.02, 0, H * 0.08, [[0, '#f0d890'], [1, '#9a7a30']]); g.fill(); outl(g, s * 0.01);
    if (o.on) { g.fillStyle = rad(g, W * 0.25, -H * 0.17, s * 0.4, 'rgba(255,220,140,0.45)', 'rgba(255,220,140,0)'); g.beginPath(); g.arc(W * 0.25, -H * 0.17, s * 0.4, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,240,220,0.85)'; g.lineWidth = s * 0.025; g.beginPath(); g.moveTo(-W / 2 + s * 0.02, H * 0.2); g.lineTo(-W / 2 + s * 0.02, -H / 2 + s * 0.14); g.arcTo(-W / 2 + s * 0.02, -H / 2 + s * 0.02, -W / 2 + s * 0.14, -H / 2 + s * 0.02, s * 0.12); g.lineTo(W * 0.2, -H / 2 + s * 0.02); g.stroke();
    glint(g, -W * 0.36, -H * 0.3, s * 0.035, 0.9, true); glint(g, W * 0.13, -H * 0.28, s * 0.022, 0.7, false);
    g.restore(); },

  // CANE (walk_cane): a crook-handled walking stick: dark varnished hardwood with grain, a brass collar, a black rubber ferrule with rings. o.len head radii.
  cane(g, x, y, s, o = {}) { const L = s * (o.len || 3.6), w = s * 0.08; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineCap = 'round';
    const shaft = () => { g.beginPath(); g.moveTo(0, L); g.lineTo(0, 0); g.arc(-s * 0.22, 0, s * 0.22, 0, Math.PI, true); };
    shaft(); g.strokeStyle = INK; g.lineWidth = w + s * 0.05; g.stroke(); g.strokeStyle = '#4a2a16'; g.lineWidth = w; g.stroke();
    g.strokeStyle = 'rgba(30,14,6,0.5)'; g.lineWidth = w * 0.25; g.beginPath(); g.moveTo(w * 0.25, L * 0.98); g.lineTo(w * 0.25, 0); g.arc(-s * 0.22, 0, s * 0.22 + w * 0.25, 0, Math.PI, true); g.stroke();
    g.strokeStyle = 'rgba(255,225,185,0.6)'; g.lineWidth = w * 0.2; g.beginPath(); g.moveTo(-w * 0.25, L * 0.95); g.lineTo(-w * 0.25, 0); g.arc(-s * 0.22, 0, s * 0.22 - w * 0.25, 0, Math.PI, true); g.stroke();
    const r = rng(61); g.strokeStyle = 'rgba(20,8,2,0.45)'; g.lineWidth = Math.max(0.5, w * 0.08); for (let k = 0; k < 10; k++) { const y0 = r() * L * 0.9, l = L * (0.05 + r() * 0.1), u = (r() - 0.5) * w * 0.6; g.beginPath(); g.moveTo(u, y0); g.lineTo(u + (r() - 0.5) * w * 0.2, y0 + l); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-w * 0.2, L * 0.3, w * 0.08, L * 0.06, 0, 0, 7); g.fill();
    g.beginPath(); g.roundRect(-w * 0.62, L * 0.9 - s * 0.03, w * 1.24, s * 0.05, s * 0.01); g.fillStyle = lin(g, -w, 0, w, 0, [[0, '#fff0b0'], [0.4, '#c89a3a'], [1, '#6a4a10']]); g.fill(); outl(g, s * 0.012);
    g.beginPath(); g.roundRect(-w * 0.7, L - s * 0.1, w * 1.4, s * 0.14, s * 0.03); g.fillStyle = lin(g, -w, 0, w, 0, [[0, '#4a4a52'], [0.4, '#1c1c22'], [1, '#08080a']]); g.fill(); outl(g, s * 0.015);
    g.strokeStyle = 'rgba(140,140,160,0.4)'; g.lineWidth = s * 0.008; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(-w * 0.7, L - s * 0.1 + k * s * 0.035); g.lineTo(w * 0.7, L - s * 0.1 + k * s * 0.035); g.stroke(); }
    g.restore(); },

  // BROOM (c02 sweeping): a varnished pine pole, a stained wooden block with a steel ferrule, stiff tan bristles in tufts, worn shorter at one corner
  broom(g, x, y, s, o = {}) { const L = s * (o.len || 4.2); g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineCap = 'round';
    g.strokeStyle = INK; g.lineWidth = s * 0.11; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, L); g.stroke(); g.strokeStyle = '#c99a62'; g.lineWidth = s * 0.07; g.stroke();
    g.strokeStyle = 'rgba(255,235,200,0.6)'; g.lineWidth = s * 0.018; g.beginPath(); g.moveTo(-s * 0.018, s * 0.05); g.lineTo(-s * 0.018, L); g.stroke();
    g.strokeStyle = 'rgba(110,70,30,0.5)'; g.lineWidth = s * 0.012; g.beginPath(); g.moveTo(s * 0.02, 0); g.lineTo(s * 0.02, L); g.stroke();
    g.beginPath(); g.roundRect(-s * 0.06, L - s * 0.2, s * 0.12, s * 0.16, s * 0.02); g.fillStyle = lin(g, -s * 0.06, 0, s * 0.06, 0, [[0, '#f0f0f4'], [1, '#5a5a64']]); g.fill(); outl(g, s * 0.015);
    g.beginPath(); g.roundRect(-s * 0.55, L - s * 0.05, s * 1.1, s * 0.2, s * 0.05); g.fillStyle = lin(g, 0, L - s * 0.05, 0, L + s * 0.15, [[0, '#a06a3a'], [1, '#4a2a12']]); g.fill();
    g.save(); g.clip(); woodGrain(g, -s * 0.55, L - s * 0.05, s * 1.1, s * 0.2, 71, { n: 5 }); g.restore(); g.beginPath(); g.roundRect(-s * 0.55, L - s * 0.05, s * 1.1, s * 0.2, s * 0.05); outl(g, s * 0.025);
    const bri = () => { g.beginPath(); g.moveTo(-s * 0.55, L + s * 0.15); g.lineTo(s * 0.55, L + s * 0.15); g.lineTo(s * 0.6, L + s * 0.46); g.lineTo(-s * 0.62, L + s * 0.52); g.closePath(); };
    bri(); g.fillStyle = lin(g, 0, L + s * 0.15, 0, L + s * 0.5, [[0, '#8a7448'], [0.3, '#c8b07a'], [1, '#a08856']]); g.fill();
    g.save(); bri(); g.clip(); const r = rng(72); for (let k = 0; k < 60; k++) { const u = -0.58 + r() * 1.16; g.strokeStyle = r() > 0.5 ? 'rgba(80,60,30,0.55)' : 'rgba(255,240,200,0.35)'; g.lineWidth = Math.max(0.5, s * 0.008); g.beginPath(); g.moveTo(u * s * 0.95, L + s * 0.15); g.lineTo(u * s * 1.05 + (r() - 0.5) * s * 0.03, L + s * 0.55); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-s * 0.6, L + s * 0.15, s * 1.2, s * 0.05); g.restore(); bri(); outl(g, s * 0.025);
    g.restore(); },

  // ENVELOPE / LETTER (the landlord's letter, the title letter): laid cream paper with fibres, an address in handwriting, a stamp with a wavy
  // cancellation, soft fold shadows. o.open shows the typed letter sticking out (o.text its first line).
  envelope(g, x, y, s, o = {}) { const W = s * 1.1, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    if (o.open) { const P = () => { g.beginPath(); g.moveTo(-W * 0.42, -H * 0.95); g.lineTo(W * 0.42, -H * 0.98); g.lineTo(W * 0.42, H * 0.05); g.lineTo(-W * 0.42, H * 0.05); g.closePath(); };
      P(); g.fillStyle = lin(g, 0, -H, 0, 0, [[0, '#fffdf8'], [1, '#e6e0d4']]); g.fill(); g.save(); P(); g.clip();
      g.fillStyle = 'rgba(30,30,44,0.75)'; g.font = `bold ${s * 0.05}px Courier, monospace`; g.textAlign = 'left'; g.fillText(o.text || 'NOTICE TO VACATE', -W * 0.34, -H * 0.8);
      g.strokeStyle = 'rgba(40,40,60,0.45)'; g.lineWidth = s * 0.01; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-W * 0.34, -H * (0.68 - k * 0.1)); g.lineTo(W * (0.34 - (k === 5 ? 0.3 : (k * 37 % 7) * 0.02)), -H * (0.68 - k * 0.1)); g.stroke(); }
      g.fillStyle = 'rgba(120,100,80,0.18)'; g.fillRect(-W * 0.42, -H * 0.5, W * 0.84, s * 0.012);   // the fold crease
      g.restore(); P(); outl(g, s * 0.02); }
    const env = () => { g.beginPath(); g.rect(-W / 2, -H / 2, W, H); };
    env(); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#f8f0dc'], [1, '#d6c8aa']]); g.fill();
    g.save(); env(); g.clip();
    const r = rng(81); g.strokeStyle = 'rgba(150,130,100,0.18)'; g.lineWidth = Math.max(0.4, s * 0.004); for (let k = 0; k < 60; k++) { const fx = -W / 2 + r() * W, fy = -H / 2 + r() * H; g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + s * 0.02, fy + (r() - 0.5) * s * 0.02, fx + s * (0.02 + r() * 0.04), fy + (r() - 0.5) * s * 0.03); g.stroke(); }
    // the back flaps: soft shadow under each edge, a darker seam
    const flap = (pts, a) => { g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.closePath(); g.fillStyle = `rgba(110,90,60,${a})`; g.fill(); g.strokeStyle = 'rgba(110,90,60,0.55)'; g.lineWidth = s * 0.01; g.stroke(); };
    if (o.back !== false) { flap([[-W / 2, H / 2], [-W * 0.08, -H * 0.02], [W * 0.08, -H * 0.02], [W / 2, H / 2]], 0.08); flap([[-W / 2, -H / 2], [0, H * 0.1], [W / 2, -H / 2]], 0.14);
      g.fillStyle = 'rgba(80,60,40,0.18)'; g.beginPath(); g.moveTo(-W / 2, -H / 2); g.lineTo(0, H * 0.1); g.lineTo(0, H * 0.14); g.lineTo(-W / 2, -H / 2 + s * 0.02); g.fill(); }
    if (o.front) {   // the front: handwriting and a stamp
      g.strokeStyle = 'rgba(30,34,80,0.8)'; g.lineWidth = s * 0.01; for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i <= 30; i++) { const u = -W * 0.2 + i * W * 0.016, v = H * (0.02 + k * 0.12) + Math.sin(i * 1.7 + k) * s * 0.012; i ? g.lineTo(u, v) : g.moveTo(u, v); } g.stroke(); }
      g.fillStyle = '#c8402a'; g.fillRect(W * 0.3, -H * 0.4, W * 0.14, H * 0.24); g.strokeStyle = '#fdf8ec'; g.lineWidth = s * 0.01; g.strokeRect(W * 0.31, -H * 0.38, W * 0.12, H * 0.2);
      g.strokeStyle = 'rgba(30,30,40,0.6)'; g.lineWidth = s * 0.008; for (let k = 0; k < 4; k++) { g.beginPath(); for (let i = 0; i <= 20; i++) { const u = W * 0.12 + i * W * 0.012, v = -H * (0.38 - k * 0.05) + Math.sin(i * 0.9) * s * 0.01; i ? g.lineTo(u, v) : g.moveTo(u, v); } g.stroke(); } }
    keyWash(g, -W / 2, -H / 2, W / 2, H / 2, 0.6); g.restore(); env(); outl(g, s * 0.022);
    if (!o.open && !o.front && o.seal !== false) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.arc(s * 0.01, H * 0.1, s * 0.085, 0, 7); g.fill();
      g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, rr = s * (0.075 + (k % 2) * 0.008); g.lineTo(Math.cos(a) * rr, H * 0.08 + Math.sin(a) * rr); } g.closePath(); g.fillStyle = rad(g, -s * 0.02, H * 0.06, s * 0.09, '#d83040', '#6a0810'); g.fill();
      g.strokeStyle = 'rgba(60,0,8,0.6)'; g.lineWidth = s * 0.008; g.beginPath(); g.arc(0, H * 0.08, s * 0.04, 0, 7); g.stroke(); glint(g, -s * 0.03, H * 0.05, s * 0.015, 0.8, false); }
    g.restore(); },

  // PENLIGHT (doctor): a brushed-steel pen light: pocket clip, knurled grip band, push-button cap, a glass lens; o.on lights the lens and throws a
  // cone along +x (o.beam === false: no cone, for a cut-out card)
  penlight(g, x, y, s, o = {}) { const L = s * 0.75, w = s * 0.07; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    if (o.on && o.beam !== false) { const gr = g.createLinearGradient(L / 2, 0, L / 2 + s * 2.5, 0); gr.addColorStop(0, 'rgba(255,250,230,0.75)'); gr.addColorStop(1, 'rgba(255,250,230,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(L / 2, -w * 0.4); g.lineTo(L / 2 + s * 2.5, -s * 0.45); g.lineTo(L / 2 + s * 2.5, s * 0.45); g.lineTo(L / 2, w * 0.4); g.closePath(); g.fill(); }
    const body = () => { g.beginPath(); g.roundRect(-L / 2, -w / 2, L, w, w / 2); };
    body(); g.fillStyle = lin(g, 0, -w / 2, 0, w / 2, [[0, '#fafafe'], [0.25, '#c8c8d2'], [0.55, '#7a7a86'], [0.8, '#3e3e48'], [1, '#6a6a7a']]); g.fill();
    g.save(); body(); g.clip(); scratchMarks(g, -L / 2, -w / 2, L, w, 30, L * 0.3, 'rgba(255,255,255,0.3)', Math.max(0.4, s * 0.002), 91, 0);
    g.strokeStyle = 'rgba(20,20,28,0.55)'; g.lineWidth = Math.max(0.5, s * 0.004); for (let k = 0; k < 14; k++) { const kx = -L * 0.12 + k * s * 0.012; g.beginPath(); g.moveTo(kx, -w / 2); g.lineTo(kx + s * 0.01, w / 2); g.stroke(); }
    g.fillStyle = '#2a2a32'; g.fillRect(L * 0.36, -w / 2, L * 0.02, w); g.fillRect(-L * 0.4, -w / 2, L * 0.015, w); g.restore(); body(); outl(g, s * 0.014);
    g.beginPath(); g.roundRect(-L * 0.42, -w * 1.0, L * 0.42, w * 0.32, w * 0.12); g.fillStyle = lin(g, 0, -w, 0, -w * 0.68, [[0, '#ffffff'], [1, '#8a8a96']]); g.fill(); outl(g, s * 0.01);
    g.beginPath(); g.ellipse(L / 2, 0, w * 0.18, w * 0.42, 0, 0, 7); g.fillStyle = o.on ? '#ffffff' : rad(g, L / 2, -w * 0.1, w * 0.4, '#e8f0ff', '#5a6a8a'); g.fill();
    if (o.on) { g.fillStyle = rad(g, L / 2, 0, w * 1.6, 'rgba(255,250,225,0.9)', 'rgba(255,250,225,0)'); g.beginPath(); g.arc(L / 2, 0, w * 1.6, 0, 7); g.fill(); }
    glint(g, -L * 0.2, -w * 0.25, w * 0.25, 0.8, false, 0);
    g.restore(); },

  // CLIPBOARD (doctor, c03_s003: an eye sketch; c10_s018: o.form, the clearance form): a hardboard board (brown, fibre speckle, worn corners),
  // a chrome lever clip on two rivets, a stack of paper with a lifted corner
  clipboard(g, x, y, s, o = {}) { const W = s * 0.9, H = s * 1.25; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    const board = () => { g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, s * 0.05); };
    board(); g.fillStyle = lin(g, -W / 2, -H / 2, W / 2, H / 2, [[0, '#b88454'], [0.5, '#8a5a30'], [1, '#5a3618']]); g.fill();
    g.save(); board(); g.clip(); specks(g, -W / 2, -H / 2, W, H, 300, 'rgba(50,24,8,0.3)', s * 0.008, 101); specks(g, -W / 2, -H / 2, W, H, 120, 'rgba(255,230,190,0.2)', s * 0.006, 102); g.restore(); board(); outl(g, s * 0.025);
    for (let k = 2; k >= 0; k--) { g.fillStyle = k ? '#e6e2da' : '#fdfcf8'; g.fillRect(-W * 0.42 + k * s * 0.008, -H * 0.4 + k * s * 0.01, W * 0.84, H * 0.85); }
    g.save(); g.beginPath(); g.rect(-W * 0.42, -H * 0.4, W * 0.84, H * 0.85); g.clip(); keyWash(g, -W * 0.42, -H * 0.4, W * 0.42, H * 0.45, 0.5); g.restore();
    g.strokeStyle = 'rgba(40,40,60,0.75)'; g.lineWidth = s * 0.012;
    if (o.form) { g.fillStyle = '#1a1a22'; g.font = `bold ${s * 0.085}px Helvetica`; g.textAlign = 'center'; g.fillText('FIGHT CLEARANCE', 0, -H * 0.28); g.font = `bold ${s * 0.16}px Helvetica`; g.fillText('20/40', 0, -H * 0.08);
      g.lineWidth = s * 0.008; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-W * 0.34, H * 0.24 + k * H * 0.045); g.lineTo(W * 0.34, H * 0.24 + k * H * 0.045); g.stroke(); }
      g.save(); g.rotate(-0.15); g.strokeStyle = 'rgba(179,18,28,0.9)'; g.lineWidth = s * 0.025; g.strokeRect(-W * 0.32, H * 0.02, W * 0.64, H * 0.16); g.fillStyle = 'rgba(179,18,28,0.9)'; g.font = `900 ${s * 0.13}px Helvetica`; g.fillText('CLEARED', 0, H * 0.14);
      specks(g, -W * 0.32, H * 0.02, W * 0.64, H * 0.16, 40, 'rgba(253,252,248,0.8)', s * 0.01, 103); g.restore(); }
    else { g.beginPath(); g.ellipse(0, -H * 0.05, W * 0.3, H * 0.13, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, -H * 0.05, H * 0.08, 0, 7); g.stroke(); g.fillStyle = 'rgba(40,40,60,0.75)'; g.beginPath(); g.arc(0, -H * 0.05, H * 0.035, 0, 7); g.fill();
      g.lineWidth = s * 0.008; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-W * 0.32, H * 0.18 + k * H * 0.06); for (let i = 1; i <= 16; i++) g.lineTo(-W * 0.32 + i * W * 0.04, H * 0.18 + k * H * 0.06 + Math.sin(i * 2.1 + k) * s * 0.008); g.stroke(); } }
    // lifted corner of the top sheet
    g.beginPath(); g.moveTo(W * 0.42, H * 0.33); g.lineTo(W * 0.3, H * 0.45); g.lineTo(W * 0.42, H * 0.45); g.closePath(); g.fillStyle = '#8a5a30'; g.fill();
    g.beginPath(); g.moveTo(W * 0.42, H * 0.33); g.quadraticCurveTo(W * 0.33, H * 0.38, W * 0.3, H * 0.45); g.lineTo(W * 0.36, H * 0.36); g.closePath(); g.fillStyle = '#dcd6ca'; g.fill(); g.strokeStyle = 'rgba(60,50,40,0.5)'; g.lineWidth = s * 0.008; g.stroke();
    // lever clip: a shadow, the plate, the rolled lever, rivets
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.roundRect(-W * 0.22 + s * 0.02, -H * 0.5 + s * 0.04, W * 0.44, H * 0.15, s * 0.03); g.fill();
    g.beginPath(); g.roundRect(-W * 0.22, -H * 0.52, W * 0.44, H * 0.14, s * 0.03); g.fillStyle = lin(g, 0, -H * 0.52, 0, -H * 0.38, [[0, '#fbfbff'], [0.4, '#b8b8c4'], [1, '#5a5a66']]); g.fill(); outl(g, s * 0.018);
    g.beginPath(); g.roundRect(-W * 0.16, -H * 0.56, W * 0.32, H * 0.06, s * 0.03); g.fillStyle = lin(g, 0, -H * 0.56, 0, -H * 0.5, [[0, '#ffffff'], [1, '#7a7a86']]); g.fill(); outl(g, s * 0.014);
    for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * W * 0.15, -H * 0.43, s * 0.018, 0, 7); g.fillStyle = rad(g, sd * W * 0.15 - s * 0.006, -H * 0.435, s * 0.02, '#ffffff', '#5a5a66'); g.fill(); outl(g, s * 0.006); }
    glint(g, -W * 0.12, -H * 0.5, s * 0.025, 0.85, true);
    g.restore(); },

  // ROSIN BOX (c11_s021): a shallow plank tray (nailed corners, scuffed and white-dusted) of crushed rosin: amber-white chunks and powder;
  // o.dust 0..1 puffs a cloud (o.dust 0 on a cut-out card: the cloud goes on an overlay)
  rosin_box(g, x, y, s, o = {}) { const W = s * 1.8, H = s * 0.5; g.save(); g.translate(x, y); g.lineJoin = 'round';
    const side = () => { g.beginPath(); g.moveTo(-W / 2, -H * 0.2); g.lineTo(W / 2, -H * 0.2); g.lineTo(W * 0.46, H / 2); g.lineTo(-W * 0.46, H / 2); g.closePath(); };
    side(); g.fillStyle = lin(g, 0, -H * 0.2, 0, H / 2, [[0, '#c4925a'], [1, '#5a3618']]); g.fill();
    g.save(); side(); g.clip(); woodGrain(g, -W / 2, -H * 0.2, W, H * 0.7, 111, { n: 6 }); g.strokeStyle = 'rgba(40,20,8,0.6)'; g.lineWidth = s * 0.012; g.beginPath(); g.moveTo(-W / 2, H * 0.15); g.lineTo(W / 2, H * 0.15); g.stroke();
    specks(g, -W / 2, -H * 0.2, W, H * 0.3, 80, 'rgba(250,246,236,0.5)', s * 0.012, 112);   // powder dust on the rim
    for (const sd of [-1, 1]) for (const v of [-0.05, 0.32]) { g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(sd * W * 0.43, H * v, s * 0.014, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(sd * W * 0.43 - s * 0.004, H * v - s * 0.004, s * 0.005, 0, 7); g.fill(); }
    keyWash(g, -W / 2, -H * 0.2, W / 2, H / 2, 1); g.restore(); side(); outl(g, s * 0.03);
    g.beginPath(); g.ellipse(0, -H * 0.2, W * 0.47, H * 0.2, 0, 0, 7); g.fillStyle = '#3a2210'; g.fill(); outl(g, s * 0.02);
    g.beginPath(); g.ellipse(0, -H * 0.22, W * 0.44, H * 0.16, 0, 0, 7); g.fillStyle = rad(g, -W * 0.1, -H * 0.3, W * 0.45, '#fffcf2', '#cfc6b0'); g.fill();
    const r = rng(113); for (let k = 0; k < 46; k++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()), cx = Math.cos(a) * d * W * 0.4, cy = -H * 0.22 + Math.sin(a) * d * H * 0.13, cr = s * (0.02 + r() * 0.035);
      g.fillStyle = 'rgba(60,40,20,0.35)'; g.beginPath(); g.ellipse(cx + cr * 0.2, cy + cr * 0.25, cr, cr * 0.6, 0, 0, 7); g.fill();
      g.beginPath(); for (let i = 0; i < 6; i++) { const aa = i / 6 * Math.PI * 2 + r(); g.lineTo(cx + Math.cos(aa) * cr * (0.7 + r() * 0.4), cy + Math.sin(aa) * cr * 0.65 * (0.7 + r() * 0.4)); } g.closePath();
      g.fillStyle = r() > 0.6 ? lin(g, cx - cr, cy - cr, cx + cr, cy + cr, [[0, '#fff4d8'], [1, '#d8a860']]) : lin(g, cx - cr, cy - cr, cx + cr, cy + cr, [[0, '#ffffff'], [1, '#c8c0ae']]); g.fill();
      if (r() > 0.7) glint(g, cx - cr * 0.3, cy - cr * 0.3, cr * 0.2, 0.8, false); }
    if (o.dust) { for (let k = 0; k < 14; k++) { const dx = Math.sin(k * 3.1) * W * 0.35, dy = -H * (0.4 + 0.9 * o.dust * ((k * 0.37) % 1)), dr = s * (0.15 + 0.2 * ((k * 0.61) % 1)) * o.dust;
      g.fillStyle = rad(g, dx, dy, dr, `rgba(255,255,250,${0.4 * o.dust})`, 'rgba(255,255,250,0)'); g.beginPath(); g.arc(dx, dy, dr, 0, 7); g.fill(); } }
    g.restore(); },

  // LIME POWDER PACKET (c08_s006 shake_packet): a small kraft-paper bag, folded top torn open, a printed band and a pictogram, creases;
  // o.pour 0..1 streams powder out of the torn corner
  powder_packet(g, x, y, s, o = {}) { const W = s * 0.5, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    const bag = () => { g.beginPath(); g.moveTo(-W / 2, -H / 2); g.lineTo(-W * 0.2, -H * 0.47); g.lineTo(0, -H * 0.53); g.lineTo(W * 0.25, -H * 0.46); g.lineTo(W / 2, -H / 2 + s * 0.05); g.lineTo(W * 0.45, H / 2); g.quadraticCurveTo(0, H * 0.53, -W * 0.45, H / 2); g.closePath(); };
    bag(); g.fillStyle = lin(g, -W / 2, 0, W / 2, 0, [[0, '#e8d4a6'], [0.6, '#c8ac78'], [1, '#8a7046']]); g.fill();
    g.save(); bag(); g.clip(); specks(g, -W / 2, -H / 2, W, H, 140, 'rgba(90,60,30,0.25)', s * 0.006, 121);
    g.fillStyle = '#2a5a9a'; g.fillRect(-W / 2, -H * 0.05, W, H * 0.16); g.fillStyle = '#f6f2e8'; g.font = `900 ${s * 0.07}px Helvetica`; g.textAlign = 'center'; g.fillText('LIME', 0, H * 0.075);
    g.strokeStyle = 'rgba(42,90,154,0.8)'; g.lineWidth = s * 0.01; g.beginPath(); g.arc(0, H * 0.28, s * 0.06, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-s * 0.04, H * 0.28); g.lineTo(s * 0.04, H * 0.28); g.stroke();
    g.strokeStyle = 'rgba(100,70,40,0.45)'; g.lineWidth = s * 0.01; for (const [u0, v0, u1, v1] of [[-0.3, -0.5, -0.25, -0.2], [0.1, -0.5, 0.15, -0.25], [-0.4, 0.2, 0.3, 0.32], [0.3, -0.3, 0.42, 0.4]]) { g.beginPath(); g.moveTo(u0 * W, v0 * H); g.lineTo(u1 * W, v1 * H); g.stroke(); }
    g.strokeStyle = 'rgba(255,245,220,0.35)'; for (const [u0, v0, u1, v1] of [[-0.28, -0.5, -0.23, -0.2], [0.12, -0.5, 0.17, -0.25]]) { g.beginPath(); g.moveTo(u0 * W, v0 * H); g.lineTo(u1 * W, v1 * H); g.stroke(); }
    keyWash(g, -W / 2, -H / 2, W / 2, H / 2, 1); g.restore(); bag(); outl(g, s * 0.022);
    g.fillStyle = '#f8f6f0'; g.beginPath(); g.moveTo(W * 0.25, -H * 0.46); g.lineTo(W / 2, -H / 2 + s * 0.05); g.lineTo(W * 0.4, -H * 0.38); g.closePath(); g.fill();
    if (o.pour) { const r = rng(122); for (let k = 0; k < 40; k++) { const t = k / 40, px = W * 0.45 + t * s * 1.2 * o.pour + (r() - 0.5) * s * 0.05 * t, py = -H * 0.4 + t * t * s * 1.6 * o.pour;
      g.fillStyle = `rgba(252,252,248,${0.95 - t * 0.4})`; g.beginPath(); g.arc(px, py, s * (0.02 + 0.05 * t * r()), 0, 7); g.fill(); } }
    g.restore(); },

  // MOUTHGUARD (c01 whisper): a boil-and-bite guard, translucent lilac (Kirito's), the bite tray with molar impressions, a thick front flange, gloss
  mouthguard(g, x, y, s, o = {}) { const W = s * 0.4; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    const arch = () => { g.beginPath(); g.ellipse(0, 0, W, W * 0.6, 0, Math.PI, 0); g.ellipse(0, 0, W * 0.62, W * 0.3, 0, 0, Math.PI, true); g.closePath(); };
    const col = o.col || '#b8a0ee';
    arch(); g.fillStyle = lin(g, 0, -W * 0.6, 0, 0, [[0, '#efe6ff'], [0.35, col], [1, '#5a44a0']]); g.fill();
    g.save(); arch(); g.clip();
    g.strokeStyle = 'rgba(70,50,130,0.45)'; g.lineWidth = Math.max(0.5, W * 0.03); for (let k = 0; k < 10; k++) { const a = Math.PI + (k + 0.5) / 10 * Math.PI, rx = W * 0.81, ry = W * 0.45; g.beginPath(); g.ellipse(Math.cos(a) * rx, Math.sin(a) * ry, W * 0.08, W * 0.05, a + Math.PI / 2, 0, 7); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = W * 0.05; g.beginPath(); g.ellipse(0, 0, W * 0.93, W * 0.55, 0, Math.PI * 1.1, Math.PI * 1.55); g.stroke();
    g.fillStyle = rad(g, W * 0.4, -W * 0.1, W * 0.5, 'rgba(120,145,255,0.35)', 'rgba(120,145,255,0)'); g.fillRect(-W, -W, 2 * W, W);
    g.restore(); arch(); outl(g, s * 0.018, '#2a1a4a');
    glint(g, -W * 0.55, -W * 0.38, W * 0.07, 0.9, false, -0.9); glint(g, W * 0.2, -W * 0.52, W * 0.05, 0.7, false, 0);
    g.restore(); },

  // BANDAGE ROLL (c10_s012 unwind_bandage): a cotton gauze roll: open-weave grid, soft spiral layers on the end, a frayed loose tail; o.len tail length
  bandage_roll(g, x, y, s, o = {}) { const r = s * 0.22; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    if (o.len) { const tw = s * 0.16, L = s * o.len, P = t => [s * 0.3 * Math.sin(t * 3.4) * (1 - t * 0.5) + t * s * 0.1, r * 0.6 + t * (L - r * 0.6)];
      const A = [], B = []; for (let i = 0; i <= 24; i++) { const t = i / 24, [px, py] = P(t), [qx, qy] = P(Math.min(1, t + 0.01)), a = Math.atan2(qy - py, qx - px) + Math.PI / 2; A.push([px + Math.cos(a) * tw / 2, py + Math.sin(a) * tw / 2]); B.push([px - Math.cos(a) * tw / 2, py - Math.sin(a) * tw / 2]); }
      const tail = () => { g.beginPath(); g.moveTo(...A[0]); A.forEach(p => g.lineTo(...p)); for (let i = B.length - 1; i >= 0; i--) g.lineTo(...B[i]); g.closePath(); };
      tail(); g.fillStyle = lin(g, -tw, 0, tw, 0, [[0, '#fbf8f2'], [1, '#c8c0b4']]); g.fill();
      g.save(); tail(); g.clip(); g.strokeStyle = 'rgba(150,135,120,0.35)'; g.lineWidth = Math.max(0.4, s * 0.004); for (let k = -40; k < 40; k++) { g.beginPath(); g.moveTo(k * s * 0.02, 0); g.lineTo(k * s * 0.02 + L * 0.2, L * 1.1); g.stroke(); g.beginPath(); g.moveTo(-s, k * s * 0.02 + r); g.lineTo(s, k * s * 0.02 + r + s * 0.05); g.stroke(); }
      keyWash(g, -s, 0, s, L, 0.8); g.restore(); tail(); outl(g, s * 0.018);
      const rr = rng(131); g.strokeStyle = 'rgba(220,214,204,0.9)'; g.lineWidth = Math.max(0.5, s * 0.005); const e = P(1); for (let k = 0; k < 6; k++) { const u = e[0] + (rr() - 0.5) * tw; g.beginPath(); g.moveTo(u, e[1]); g.lineTo(u + (rr() - 0.5) * s * 0.05, e[1] + s * (0.02 + rr() * 0.05)); g.stroke(); } }
    g.beginPath(); g.ellipse(0, 0, r, r * 0.95, 0, 0, 7); g.fillStyle = rad(g, -r * 0.3, -r * 0.3, r * 1.2, '#ffffff', '#c8beb0'); g.fill();
    g.save(); g.beginPath(); g.ellipse(0, 0, r, r * 0.95, 0, 0, 7); g.clip();
    for (let k = 1; k < 7; k++) { g.strokeStyle = k % 2 ? 'rgba(150,135,120,0.55)' : 'rgba(255,255,255,0.6)'; g.lineWidth = s * 0.008; g.beginPath(); g.ellipse(r * 0.02 * (6 - k), 0, r * k / 7, r * 0.95 * k / 7, 0, 0, 7); g.stroke(); }
    g.fillStyle = '#9a9080'; g.beginPath(); g.ellipse(0, 0, r * 0.12, r * 0.11, 0, 0, 7); g.fill();
    g.fillStyle = rad(g, r * 0.4, r * 0.5, r * 0.8, 'rgba(120,145,255,0.3)', 'rgba(120,145,255,0)'); g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore(); g.beginPath(); g.ellipse(0, 0, r, r * 0.95, 0, 0, 7); outl(g, s * 0.022);
    g.strokeStyle = 'rgba(255,240,220,0.9)'; g.lineWidth = s * 0.012; g.beginPath(); g.ellipse(0, 0, r * 0.96, r * 0.91, 0, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
    g.restore(); },

  // EARPHONES (c02_s019 Kirito walks past with earphones): white glossy buds + cable down to the pocket. Drawn on the head (o.side: -1/1)
  earbud(g, x, y, s, o = {}) { g.save(); g.translate(x, y);
    g.strokeStyle = INK; g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(0, s * 0.08); g.quadraticCurveTo(s * 0.1 * (o.side || 1), s * 0.8, 0, s * (o.len || 1.6)); g.stroke(); g.strokeStyle = '#f0f0f4'; g.lineWidth = s * 0.022; g.stroke();
    g.beginPath(); g.ellipse(0, 0, s * 0.08, s * 0.1, 0, 0, 7); g.fillStyle = rad(g, -s * 0.03, -s * 0.04, s * 0.12, '#ffffff', '#a8a8b4'); g.fill(); outl(g, s * 0.02);
    g.fillStyle = '#5a5a66'; g.beginPath(); g.ellipse(s * 0.02, s * 0.01, s * 0.03, s * 0.04, 0, 0, 7); g.fill(); glint(g, -s * 0.035, -s * 0.05, s * 0.018, 0.9, false);
    g.restore(); },

  // FOCUS PAD (hold_pads draws it on the hands via cast2d opts.pads; this is also the insert): a curved black leather mitt, a quilted rim with
  // stitched seams, a white target ring and a red bull's-eye, scuffed where the punches land
  pad(g, x, y, s, o = {}) { const W = s * 0.55, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineJoin = 'round';
    const mitt = () => { g.beginPath(); g.ellipse(0, 0, W, H, 0, 0, 7); };
    mitt(); g.fillStyle = lin(g, -W, -H, W, H, [[0, '#4a4a56'], [0.45, '#22222a'], [1, '#08080c']]); g.fill();
    g.save(); mitt(); g.clip(); leather(g, -W, -H, 2 * W, 2 * H, 141, 1.3);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = s * 0.012; g.beginPath(); g.moveTo(Math.cos(a) * W * 0.62, Math.sin(a) * H * 0.62); g.lineTo(Math.cos(a) * W, Math.sin(a) * H); g.stroke(); }
    g.strokeStyle = 'rgba(255,236,214,0.6)'; g.lineWidth = s * 0.03; g.beginPath(); g.ellipse(0, 0, W * 0.96, H * 0.96, 0, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
    keyWash(g, -W, -H, W, H, 1); g.restore(); mitt(); outl(g, s * 0.03);
    g.save(); g.setLineDash([s * 0.03, s * 0.02]); g.strokeStyle = 'rgba(220,220,230,0.45)'; g.lineWidth = s * 0.01; g.beginPath(); g.ellipse(0, 0, W * 0.9, H * 0.9, 0, 0, 7); g.stroke(); g.restore();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.ellipse(s * 0.02, s * 0.03, W * 0.58, H * 0.58, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(0, 0, W * 0.56, H * 0.56, 0, 0, 7); g.fillStyle = rad(g, -W * 0.15, -H * 0.2, W * 0.7, '#ffffff', '#c8c2b8'); g.fill(); outl(g, s * 0.02);
    g.save(); g.setLineDash([s * 0.025, s * 0.018]); g.strokeStyle = 'rgba(80,70,60,0.5)'; g.lineWidth = s * 0.008; g.beginPath(); g.ellipse(0, 0, W * 0.5, H * 0.5, 0, 0, 7); g.stroke(); g.restore();
    g.beginPath(); g.arc(0, 0, W * 0.2, 0, 7); g.fillStyle = rad(g, -W * 0.05, -W * 0.05, W * 0.22, '#e8303c', '#7a0a12'); g.fill(); outl(g, s * 0.012);
    specks(g, -W * 0.35, -H * 0.3, W * 0.7, H * 0.6, 40, 'rgba(90,80,70,0.35)', s * 0.012, 142);   // scuffs where the punches land
    glint(g, -W * 0.35, -H * 0.55, s * 0.03, 0.7, false);
    g.restore(); },
};

/** draw a prop by name, with the rim light pass (o.light false: none; an object: overrides) */
export function drawProp(g, name, x, y, s, o = {}) { const f = PROPS[name]; if (!f) throw new Error('cast_props: unknown prop ' + name);
  if (o.light === false) { f(g, x, y, s, o); return; }
  const b = s * Math.max(2.2, (o.len || 0) + 1, (o.w || 0) * 0.7 + 0.5);
  DET.lit(g, [x - b, y - b, x + b, y + b], gg => f(gg, x, y, s, o), Object.assign({ rim: Math.max(1.2, s * 0.018), k: 0.9 }, o.light || {}));
}

/** the skip rope between two hand points (px). phase 0..1 of the swing: 0 = under the feet (the jump), 0.25 = in front of the legs, 0.5 = over the head,
 *  0.75 = behind the back. Draw it before the figure when skipRopeFront(phase) is false, after it when true. o.down / o.up: how far the loop reaches
 *  below / above the hands, in head radii (defaults fit an adult with hands at the hips: 3.3 / 5.4; lift the jumper about 0.5 at phase 0). */
export const skipRopeFront = phase => { const p = ((phase % 1) + 1) % 1; return p < 0.5; };
export function skipRope(g, a, b, phase, s, o = {}) { const ang = phase * Math.PI * 2, c = Math.cos(ang), d = s * (c > 0 ? c * (o.down ?? 3.3) : c * (o.up ?? 5.4)), w = s * (o.spread ?? 0.7);
  const path = (dd) => { g.beginPath(); g.moveTo(...a); g.bezierCurveTo(a[0] - w, a[1] + dd * 1.33, b[0] + w, b[1] + dd * 1.33, ...b); };
  g.save(); g.lineCap = 'round';
  if (o.blur !== false && Math.abs(Math.sin(ang)) > 0.35) { const back = s * Math.sign(Math.sin(ang)) * 0.9; g.strokeStyle = 'rgba(240,235,225,0.16)'; g.lineWidth = s * 0.05; for (let k = 1; k <= 3; k++) { path(d - back * k * 0.5); g.stroke(); } }   // speed ghosts
  path(d); g.strokeStyle = INK; g.lineWidth = s * 0.07; g.stroke(); g.strokeStyle = o.col || '#e8e2d6'; g.lineWidth = s * 0.04; g.stroke();
  // the braided cotton rope: a light twist pattern along the line
  g.setLineDash([s * 0.03, s * 0.03]); g.strokeStyle = 'rgba(150,135,115,0.6)'; g.lineWidth = s * 0.02; path(d); g.stroke(); g.setLineDash([]);
  g.restore(); }
