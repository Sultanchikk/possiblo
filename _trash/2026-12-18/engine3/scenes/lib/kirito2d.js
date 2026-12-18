// Kirito as a 2D puppet (Canvas 2D), from the user's own drawing (work/t2/heroes.jpg):
// glossy black ball head, white bolt upper-left, white almond eyes with a cut top, short white dash mouth,
// dark-violet muscular body with thin lavender anatomy lines and glossy strips, purple belt + gold ring, dark brown shorts, thick black outline.
// drawKirito(g, x, y, s, opts): x,y = head centre in px, s = px per head radius. opts.variant: 'orig' | 'flat' | 'hero' | 'kid'; opts.face: expression.

export const VARIANTS = {
  orig: { sh: 1.28, waist: 0.78, hipW: 0.86, arm: 0.34, fore: 0.29, leg: 0.36, shin: 0.27, body: 1.0, lines: 'full', ol: 0.075, flat: false },
  flat: { sh: 1.22, waist: 0.8, hipW: 0.86, arm: 0.32, fore: 0.28, leg: 0.34, shin: 0.27, body: 1.0, lines: 'few', ol: 0.095, flat: true },
  hero: { sh: 1.55, waist: 0.68, hipW: 0.82, arm: 0.4, fore: 0.33, leg: 0.38, shin: 0.28, body: 1.08, lines: 'few', ol: 0.09, flat: true },
  kid:  { sh: 0.86, waist: 0.66, hipW: 0.7, arm: 0.22, fore: 0.2, leg: 0.24, shin: 0.21, body: 0.62, lines: 'none', ol: 0.085, flat: true },
};
export const FACES = {   // brutal set: narrow angular eyes, heavy brows fused to them, small hard pupils, grim mouth
  level:      { cut: 0.22, squint: 0.12, mouth: 'grim' },
  smile:      { cut: 0.1, squint: 0.2, mouth: 'smirk' },
  determined: { cut: 0.36, squint: 0.2, mouth: 'grim' },
  sad:        { cut: -0.22, squint: 0.05, mouth: 'frown' },
  shock:      { cut: -0.04, mouth: 'o', big: 1.2, browLift: 0.07 },
  angry:      { cut: 0.5, squint: 0.3, mouth: 'zigzag', vein: true },   // the hook only (user picked variant D)
};
const C = { skin: '#2e2542', skinS: '#1e1830', skinL: '#43385e', line: 'rgba(150,130,215,0.55)', gloss: 'rgba(200,185,255,0.42)', ink: '#0b0710',
  belt: '#7b3fd0', beltS: '#5c2ca5', ring: '#e2c26a', shorts: '#3e3527', shortsS: '#2a241a', white: '#f6f2f8' };

export function drawKirito(g, x, y, s, opts = {}) {
  const V = Object.assign({}, VARIANTS[opts.variant || 'orig'], opts.over || {}); const F = Object.assign({}, FACES[opts.face || 'level'], opts.faceOver || {});
  const b = V.body, OL = V.ol * s; const P = (px, py) => [x + px * s, y + (py <= 1.0 ? py : 1.0 + (py - 1.0) * b) * s];
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = pts => { g.beginPath(); pts.forEach((p, i) => { const [px, py] = P(...p); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); };
  const fillOL = (fill) => { g.fillStyle = fill; g.fill(); g.strokeStyle = C.ink; g.lineWidth = OL; g.stroke(); };
  // limb: smooth muscular silhouette. pts [[x,y,halfWidth],...] along the limb; outline via quadratic smoothing of both sides
  const limb = (pts, col) => { const Q = pts.map(p => P(p[0], p[1])); const L = [], R = [];
    for (let i = 0; i < Q.length; i++) { const a = Q[Math.max(0, i - 1)], c = Q[Math.min(Q.length - 1, i + 1)]; let dx = c[0] - a[0], dy = c[1] - a[1]; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
      const w = pts[i][2] * s; L.push([Q[i][0] - dy * w, Q[i][1] + dx * w]); R.push([Q[i][0] + dy * w, Q[i][1] - dx * w]); }
    const ring = [...L, ...R.reverse()]; g.beginPath(); const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    g.moveTo(...m(ring[0], ring[1])); for (let i = 1; i < ring.length; i++) g.quadraticCurveTo(...ring[i], ...m(ring[i], ring[(i + 1) % ring.length])); g.quadraticCurveTo(...ring[0], ...m(ring[0], ring[1])); g.closePath();
    // round caps
    fillOL(col); for (const k of [0, Q.length - 1]) { g.beginPath(); g.arc(Q[k][0], Q[k][1], pts[k][2] * s * 0.98, 0, 7); g.fillStyle = col; g.fill(); } };
  const gloss = (a, b2, w = 0.06) => { const [ax, ay] = P(...a), [bx, by] = P(...b2); g.strokeStyle = C.gloss; g.lineWidth = w * s; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); };
  const line = (pts, w = 0.035) => { g.strokeStyle = C.line; g.lineWidth = w * s; g.beginPath(); pts.forEach((p, i) => { const [px, py] = P(...p); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); };
  const curve = (a, c, b2, w = 0.035) => { const [ax, ay] = P(...a), [cx, cy] = P(...c), [bx, by] = P(...b2); g.strokeStyle = C.line; g.lineWidth = w * s; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(cx, cy, bx, by); g.stroke(); };
  const sh = V.sh, kid = opts.variant === 'kid';
  // legs
  for (const sd of [-1, 1]) { limb([[sd * 0.4, 4.2, V.leg * 1.05], [sd * 0.45, 4.75, V.leg * 1.12], [sd * 0.43, 5.4, V.leg * 0.8], [sd * 0.42, 5.55, V.leg * 0.78], [sd * 0.44, 5.95, V.shin * 1.18], [sd * 0.41, 6.5, V.shin * 0.75]], C.skin);
    const [fx, fy] = P(sd * 0.48, 6.7); g.beginPath(); g.ellipse(fx, fy, 0.33 * s, 0.17 * s, 0, 0, 7); fillOL(C.skin);
    gloss([sd * 0.42 - sd * 0.12, 4.5], [sd * 0.42 - sd * 0.12, 5.2]); gloss([sd * 0.4 - sd * 0.08, 5.7], [sd * 0.4 - sd * 0.08, 6.3], 0.045);
    if (V.lines === 'full') { curve([sd * 0.3, 4.75], [sd * 0.45, 5.05], [sd * 0.38, 5.35]); curve([sd * 0.45, 5.75], [sd * 0.5, 6.0], [sd * 0.42, 6.25]); } }
  // torso
  const W = V.waist; path([[-0.3, 1.18], [-sh * 0.75, 1.32], [-sh, 1.55], [-sh + 0.12, 2.0], [-W - 0.12, 2.55], [-W, 3.35], [W, 3.35], [W + 0.12, 2.55], [sh - 0.12, 2.0], [sh, 1.55], [sh * 0.75, 1.32], [0.3, 1.18]]);
  if (V.flat) { g.save(); g.clip(); g.fillStyle = C.skin; g.fillRect(x - 3 * s, y, 6 * s, 5 * s); g.fillStyle = C.skinS; g.beginPath(); const [ax, ay] = P(0.25, 1.2); g.moveTo(ax, ay); const [b1, b2] = P(W + 0.4, 3.4); g.quadraticCurveTo(...P(0.75, 2.3), b1, b2); g.lineTo(x + 3 * s, y + 5 * s); g.lineTo(x + 3 * s, y); g.fill(); g.restore(); path([[-0.3, 1.18], [-sh * 0.75, 1.32], [-sh, 1.55], [-sh + 0.12, 2.0], [-W - 0.12, 2.55], [-W, 3.35], [W, 3.35], [W + 0.12, 2.55], [sh - 0.12, 2.0], [sh, 1.55], [sh * 0.75, 1.32], [0.3, 1.18]]); g.strokeStyle = C.ink; g.lineWidth = OL; g.stroke(); }
  else fillOL(C.skin);
  if (!kid) { curve([-sh + 0.3, 1.95], [-0.4, 2.25], [0, 1.95]); curve([0, 1.95], [0.4, 2.25], [sh - 0.3, 1.95]); line([[0, 1.5], [0, 3.2]], 0.03);
    if (V.lines === 'full') { for (const yy of [2.45, 2.75, 3.02]) { line([[-0.3, yy], [-0.05, yy + 0.02]], 0.03); line([[0.05, yy + 0.02], [0.3, yy]], 0.03); } curve([-W - 0.05, 2.6], [-W + 0.15, 2.95], [-W + 0.1, 3.25]); curve([W + 0.05, 2.6], [W - 0.15, 2.95], [W - 0.1, 3.25]); curve([-0.3, 1.25], [-0.6, 1.4], [-sh + 0.15, 1.45]); curve([0.3, 1.25], [0.6, 1.4], [sh - 0.15, 1.45]); }
    else if (V.lines === 'few') { for (const yy of [2.5, 2.85]) line([[-0.22, yy], [0.22, yy]], 0.03); } }
  gloss([-sh + 0.35, 1.75], [-sh + 0.55, 2.2], 0.07);
  // shorts + belt
  const H = V.hipW; path([[-H, 3.4], [H, 3.4], [H + 0.07, 4.62], [0.08, 4.62], [0, 4.25], [-0.08, 4.62], [-H - 0.07, 4.62]]); fillOL(C.shorts);
  g.strokeStyle = C.shortsS; g.lineWidth = 0.045 * s; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(...P(sd * 0.5, 3.75)); g.quadraticCurveTo(...P(sd * 0.6, 4.1), ...P(sd * 0.55, 4.45)); g.stroke(); }
  path([[-W - 0.06, 3.22], [W + 0.06, 3.22], [W + 0.07, 3.48], [-W - 0.07, 3.48]]); fillOL(C.belt);
  { const [rx, ry] = P(0, 3.35); g.beginPath(); g.arc(rx, ry, 0.12 * s, 0, 7); g.strokeStyle = C.ink; g.lineWidth = 0.1 * s; g.stroke(); g.strokeStyle = C.ring; g.lineWidth = 0.055 * s; g.stroke(); }
  // arms on top: deltoid, upper arm, forearm, fist
  for (const sd of [-1, 1]) { const ax = sd * (sh - 0.05);
    limb([[ax - sd * 0.08, 1.58, V.arm * 1.12], [ax, 1.85, V.arm * 1.08], [ax + sd * 0.08, 2.3, V.arm * 1.05], [ax + sd * 0.1, 2.85, V.arm * 0.72], [ax + sd * 0.1, 3.25, V.fore * 1.08], [ax + sd * 0.08, 3.9, V.fore * 0.72]], V.flat && sd > 0 ? C.skinS : C.skin);
    const [fx, fy] = P(ax + sd * 0.08, 4.12); g.beginPath(); g.ellipse(fx, fy, V.fore * 0.98 * s, V.fore * 1.1 * s, 0, 0, 7); fillOL(C.skin);
    g.strokeStyle = C.ink; g.lineWidth = 0.035 * s; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(fx - sd * V.fore * 0.2 * s, fy - V.fore * 0.5 * s + k * V.fore * 0.42 * s); g.lineTo(fx + sd * V.fore * 0.65 * s, fy - V.fore * 0.5 * s + k * V.fore * 0.42 * s); g.stroke(); }
    gloss([ax - sd * 0.12, 1.85], [ax - sd * 0.05, 2.6]); gloss([ax - sd * 0.04, 3.1], [ax, 3.7], 0.05);
    if (V.lines === 'full') { curve([ax + sd * 0.1, 1.95], [ax + sd * 0.22, 2.3], [ax + sd * 0.12, 2.65]); } }
  g.restore(); drawHead(g, ...P(0, 0), s * (kid ? 1.08 : 1.0), F, opts, OL, true);
}


/** the head alone (shared by every outfit): x,y centre, hr radius in px */
export function drawHead(g, hx, hy, hr, F, opts = {}, OL = hr * 0.08) {
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  // neck + head
  const gr = g.createRadialGradient(hx - hr * 0.35, hy - hr * 0.4, hr * 0.1, hx, hy, hr); gr.addColorStop(0, '#3e3354'); gr.addColorStop(0.55, '#1d1729'); gr.addColorStop(1, '#0d0a13');
  g.beginPath(); g.arc(hx, hy, hr, 0, 7); g.fillStyle = gr; g.fill(); g.strokeStyle = C.ink; g.lineWidth = OL; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(hx - hr * 0.42, hy - hr * 0.5, hr * 0.2, hr * 0.12, -0.7, 0, 7); g.fill();       // gloss
  g.strokeStyle = 'rgba(190,170,240,0.35)'; g.lineWidth = hr * 0.05; g.beginPath(); g.arc(hx, hy, hr * 0.86, -0.5, 0.9); g.stroke();                    // rim
  if (opts.back) { g.restore(); return; }                                                                   // seen from behind: plain glossy ball
  if (!opts.noBolt) { g.fillStyle = C.white; g.beginPath(); [[-.3, -.78], [-.58, -.5], [-.43, -.5], [-.66, -.26], [-.32, -.58], [-.47, -.58], [-.18, -.8]].forEach(([u, v], k) => { const px = hx + u * hr * 0.92 + hr * 0.08, py = hy + v * hr * 0.92; k ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); g.fill(); }
  // eyes: white almonds, the top cut tilts with the expression (inner corner low = angry/determined, high = sad)
  if (F.shade) { const sg = g.createLinearGradient(0, hy - hr, 0, hy + hr * 0.35); sg.addColorStop(0, 'rgba(0,0,0,0.85)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.beginPath(); g.arc(hx, hy, hr - OL * 0.5, 0, 7); g.clip(); g.fillStyle = sg; g.fillRect(hx - hr, hy - hr, hr * 2, hr * 1.4); g.restore(); }
  if (F.vein) { const vx = hx + hr * 0.5, vy = hy - hr * 0.48, vr = hr * 0.13; g.strokeStyle = F.vein === true ? '#d0507a' : F.vein; g.lineWidth = hr * 0.045; g.lineCap = 'round';
    for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.arc(vx + Math.cos(a) * vr * 1.25, vy + Math.sin(a) * vr * 1.25, vr * 0.85, a + Math.PI * 0.72, a + Math.PI * 1.28); g.stroke(); } }
  const big = F.big || 1, sq = F.squint || 0;
  const tt = opts.turn || 0, at = Math.abs(tt);   // head turn: 0 front, ±0.5 three-quarter, ±1 profile (sign = facing screen right/left)
  const style = F.style || opts.eyeStyle || 'round';   // user picked D (round, cut by the brow)
  // eyes sit on the sphere: longitude ±0.38 rad, the turn rotates them (keeps a real gap in 3/4); profile keeps one eye near the edge
  const eyeU = sd => { if (at > 0.8) return [tt * 0.55, 1 - 0.9 * 0.3]; const lon = sd * 0.38 + tt * 0.9; return [Math.sin(lon) * 0.83, Math.max(0.35, Math.cos(lon))]; };
  const midX = hx + (eyeU(-1)[0] + eyeU(1)[0]) / 2 * hr;
  for (const sd of [-1, 1]) { if (at > 0.8 && sd * tt < 0) continue; const [u, fs] = eyeU(sd);
    const W = { blade: 1, round: 0.8, slit: 1.05, dot: 0.7, visor: 1 }[style] || 1, Hh = { blade: 1, round: 1.35, slit: 0.5, dot: 1.2, visor: 0.95 }[style] || 1;
    const ex = hx + u * hr, ey = hy + hr * 0.04, ew = hr * 0.235 * big * fs * W, eh = hr * 0.2 * big * (1 - sq) * Hh;
    let yi = ey - eh * 0.5 + F.cut * hr * 0.3, yo = ey - eh * 0.5 - F.cut * hr * 0.1;      // inner / outer top corner
    let xi = ex - sd * ew, xo = ex + sd * ew;
    if (style === 'visor' && at <= 0.8) { const nx = midX; yi += (nx - xi) * (yo - yi) / (xo - xi); xi = nx; }   // inner corners meet: one band
    const yAt = X => yi + (X - xi) * (yo - yi) / (xo - xi);
    const cutClip = () => { const xa = ex - 2.5 * ew, xb = ex + 2.5 * ew; g.beginPath(); g.moveTo(xa, yAt(xa)); g.lineTo(xb, yAt(xb)); g.lineTo(xb, ey + eh * 3); g.lineTo(xa, ey + eh * 3); g.closePath(); g.clip(); };
    const eyePath = () => { g.beginPath();
      if (style === 'round') g.ellipse(ex, ey + eh * 0.12, ew, eh * 0.62, 0, 0, 7);
      else if (style === 'dot') g.arc(ex - sd * ew * 0.1, ey + eh * 0.12, eh * 0.55, 0, 7);
      else if (style === 'visor') { g.moveTo(xi, yi); g.lineTo(xo, yo); g.quadraticCurveTo(xo - sd * ew * 0.05, ey + eh * 0.5, ex + sd * ew * 0.25, ey + eh * 0.62); g.lineTo(xi, ey + eh * 0.6 + (yi - (ey - eh * 0.5)) * 0.3); g.closePath(); }
      else { const bot = style === 'slit' ? 0.9 : 0.72; g.moveTo(xi, yi); g.lineTo(xo, yo); g.quadraticCurveTo(xo - sd * ew * 0.05, ey + eh * (bot - 0.17), ex + sd * ew * 0.2, ey + eh * bot); g.quadraticCurveTo(xi - sd * ew * 0.05, ey + eh * (bot + 0.03), xi, yi); g.closePath(); } };
    const clipped = style === 'round' || style === 'dot';
    if (F.blink || F.eyes === 'happy') { g.save(); g.strokeStyle = F.eyeCol || C.white; g.lineWidth = hr * 0.075; g.lineCap = 'round'; g.beginPath();   // closed lids: a curved white stroke (blink) or ^ arcs (happy)
      if (F.eyes === 'happy') { g.moveTo(ex - ew * 0.9, ey + eh * 0.35); g.quadraticCurveTo(ex, ey - eh * 0.55, ex + ew * 0.9, ey + eh * 0.35); }
      else { g.moveTo(ex - ew * 0.95, ey + eh * 0.12); g.quadraticCurveTo(ex, ey + eh * 0.6, ex + ew * 0.95, ey + eh * 0.12); }
      g.stroke(); g.restore(); } else {
    g.save(); if (clipped) cutClip(); eyePath(); g.fillStyle = F.eyeCol || C.white;
    if (F.glow) { g.shadowColor = F.glow; g.shadowBlur = hr * 0.35; g.fill(); } g.fill(); g.restore();
    if (style !== 'dot') { g.save(); if (clipped) cutClip(); eyePath(); g.clip(); { const pr = eh * (style === 'slit' ? 0.62 : style === 'round' ? 0.36 : 0.42) * (F.mouth === 'o' ? 0.75 : 1), px = ex - sd * ew * 0.1 + ((opts.lookX || 0) + tt * 0.6) * ew * 0.5, py = style === 'round' ? ey + eh * 0.2 : (yi + yo) / 2 + eh * 0.45;
      if (F.pupil === 'pin') { g.fillStyle = '#100b16'; g.beginPath(); g.arc(px + sd * ew * 0.05, py - eh * 0.05, pr * 0.42, 0, 7); g.fill(); }
      else if (F.pupil !== 'none') { g.fillStyle = '#100b16'; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(px + pr * 0.35, py - pr * 0.3, pr * 0.2, 0, 7); g.fill(); } } g.restore(); } }
    // heavy brow fused to the eye: a slab on the top edge, thick at the inner end, tip overshooting the outer corner
    if (F.brow !== false) { const lift = (F.browLift || 0) * hr, bt = hr * (0.1 + Math.max(0, F.cut) * 0.08), to = hr * 0.035, dy = yo - yi;
      const bxi = xi - sd * ew * (style === 'visor' ? 0 : 0.06 + (F.browJoin || 0)), byi = yi - dy * 0.06 - lift, bxo = xo + sd * ew * 0.38, byo = yo + dy * 0.38 - lift;
      g.fillStyle = F.eyeCol || C.white; g.beginPath(); g.moveTo(bxi, byi); g.lineTo(xi, yi - lift); g.lineTo(xo, yo - lift); g.lineTo(bxo, byo); g.lineTo(bxo - sd * ew * 0.1, byo - to);
      g.lineTo(bxi + sd * ew * 0.08, byi - bt); g.closePath(); g.fill(); } }
  // mouth
  const mw = 1 - 0.4 * at; g.translate(hx * (1 - mw) + (at > 0.8 ? tt * 0.5 : Math.sin(tt * 0.9) * 0.7) * hr, 0); g.scale(mw, 1);
  const ms = F.mouthStyle || opts.mouthStyle || 'wide',   // user picked B (wide line)
  my = hy + hr * 0.45;
  if (ms === 'lens' || ms === 'open') { drawMouthShape(g, hx, my, hr, F.mouth, ms); g.restore(); return; }
  if (ms === 'wide' || ms === 'chin') { g.translate(hx, my); g.scale(1.75, 1.3); g.translate(-hx, -my); }
  g.strokeStyle = C.white; g.lineWidth = hr * (ms === 'line' ? 0.075 : 0.06); g.beginPath();
  if (F.mouth === 'dash') { g.moveTo(hx - hr * 0.1, my); g.lineTo(hx + hr * 0.1, my); }
  else if (F.mouth === 'grim') { g.lineCap = 'butt'; g.moveTo(hx - hr * 0.14, my); g.lineTo(hx + hr * 0.14, my); }
  else if (F.mouth === 'smirk') { g.moveTo(hx - hr * 0.13, my + hr * 0.01); g.lineTo(hx + hr * 0.06, my + hr * 0.005); g.quadraticCurveTo(hx + hr * 0.13, my, hx + hr * 0.16, my - hr * 0.06); }
  else if (F.mouth === 'smile') { g.moveTo(hx - hr * 0.16, my - hr * 0.03); g.quadraticCurveTo(hx, my + hr * 0.12, hx + hr * 0.16, my - hr * 0.03); }
  else if (F.mouth === 'frown') { g.moveTo(hx - hr * 0.13, my + hr * 0.05); g.quadraticCurveTo(hx, my - hr * 0.06, hx + hr * 0.13, my + hr * 0.05); }
  else if (F.mouth === 'o') { g.ellipse(hx, my, hr * 0.07, hr * 0.1, 0, 0, 7); }
  else if (F.mouth === 'none') { }
  else if (F.mouth === 'zigzag') { g.lineJoin = 'miter'; const n = 6, w = hr * 0.2; g.moveTo(hx - w, my); for (let q = 1; q <= n; q++) g.lineTo(hx - w + q * 2 * w / n, my + (q % 2 ? -1 : 1) * hr * 0.035); }
  else if (F.mouth === 'shout') { g.stroke(); const tw = hr * 0.17, bw = hr * 0.24, t0 = my - hr * 0.06, b0 = my + hr * 0.22;
    const mp = () => { g.beginPath(); g.moveTo(hx - tw, t0); g.lineTo(hx + tw, t0); g.quadraticCurveTo(hx + bw * 1.05, b0 - hr * 0.04, hx + bw * 0.55, b0); g.lineTo(hx - bw * 0.55, b0); g.quadraticCurveTo(hx - bw * 1.05, b0 - hr * 0.04, hx - tw, t0); g.closePath(); };
    mp(); g.fillStyle = '#05030a'; g.fill(); g.save(); mp(); g.clip(); g.fillStyle = C.white; g.fillRect(hx - bw, t0, bw * 2, hr * 0.06); g.fillRect(hx - bw, b0 - hr * 0.045, bw * 2, hr * 0.05);
    g.fillStyle = '#7a2a52'; g.beginPath(); g.ellipse(hx, b0, bw * 0.4, hr * 0.06, 0, Math.PI, 0); g.fill(); g.restore(); mp(); g.strokeStyle = C.white; g.lineWidth = hr * 0.04; g.stroke(); g.beginPath(); }
  else if (F.mouth === 'snarl') { g.stroke(); const L = hx - hr * 0.16, R = hx + hr * 0.17;
    const mp = () => { g.beginPath(); g.moveTo(L, my + hr * 0.02); g.lineTo(hx - hr * 0.02, my); g.quadraticCurveTo(hx + hr * 0.1, my - hr * 0.1, R, my - hr * 0.08); g.lineTo(R - hr * 0.01, my + hr * 0.02); g.quadraticCurveTo(hx + hr * 0.05, my + hr * 0.05, L, my + hr * 0.02); g.closePath(); };
    mp(); g.fillStyle = C.white; g.fill(); g.save(); mp(); g.clip(); g.strokeStyle = '#100b16'; g.lineWidth = hr * 0.02; g.beginPath(); g.moveTo(hx - hr * 0.05, my + hr * 0.005); g.quadraticCurveTo(hx + hr * 0.08, my - hr * 0.025, R, my - hr * 0.03);
    for (let q = 0; q < 4; q++) { const tx = hx + q * hr * 0.05; g.moveTo(tx, my - hr * 0.1); g.lineTo(tx, my + hr * 0.05); } g.stroke(); g.restore(); g.beginPath(); }
  else if (F.mouth === 'teeth') { g.stroke(); g.save(); g.translate(hx, my); g.scale(1.5, 1.5); g.translate(-hx, -my); g.beginPath(); g.moveTo(hx - hr * 0.17, my - hr * 0.04); g.lineTo(hx + hr * 0.17, my - hr * 0.04); g.lineTo(hx + hr * 0.14, my + hr * 0.07); g.lineTo(hx - hr * 0.14, my + hr * 0.07); g.closePath();
    g.fillStyle = C.white; g.fill(); g.strokeStyle = '#100b16'; g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(hx - hr * 0.155, my + hr * 0.015); g.lineTo(hx + hr * 0.155, my + hr * 0.015);
    for (let q = -2; q <= 2; q++) { g.moveTo(hx + q * hr * 0.06, my - hr * 0.04); g.lineTo(hx + q * hr * 0.055, my + hr * 0.07); } g.stroke(); g.restore(); g.beginPath(); }
  g.stroke();
  if (ms === 'chin' && F.mouth !== 'o') { g.setTransform(g.getTransform()); g.strokeStyle = 'rgba(246,242,248,0.45)'; g.lineWidth = hr * 0.03; g.beginPath(); g.arc(hx, my + hr * 0.08, hr * 0.045, 0.35, Math.PI - 0.35); g.stroke(); }
  g.restore();
}

/** filled mouth shapes: 'lens' = solid white shapes, 'open' = dark openings with a white rim, teeth and tongue */
function drawMouthShape(g, hx, my, hr, kind, ms) {
  const Wt = C.white, DK = '#07040c', TG = '#8a3460', w = hr * 0.3;
  const rim = () => { g.strokeStyle = Wt; g.lineWidth = hr * 0.035; g.stroke(); };
  const fillW = () => { g.fillStyle = Wt; g.fill(); };
  g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
  if (kind === 'grim' || kind === 'dash' || kind === 'none') { if (kind === 'none') return;
    g.moveTo(hx - w, my); g.quadraticCurveTo(hx, my - hr * 0.045, hx + w, my); g.quadraticCurveTo(hx, my + hr * (ms === 'open' ? 0.04 : 0.065), hx - w, my); fillW(); return; }
  if (kind === 'smirk') { g.moveTo(hx - w, my + hr * 0.015); g.quadraticCurveTo(hx + w * 0.3, my - hr * 0.02, hx + w * 1.05, my - hr * 0.09); g.quadraticCurveTo(hx + w * 0.4, my + hr * 0.07, hx - w, my + hr * 0.015); fillW(); return; }
  if (kind === 'smile') {
    if (ms === 'lens') { g.moveTo(hx - w, my - hr * 0.05); g.quadraticCurveTo(hx, my + hr * 0.07, hx + w, my - hr * 0.05); g.quadraticCurveTo(hx, my + hr * 0.22, hx - w, my - hr * 0.05); fillW(); return; }
    const mp = () => { g.beginPath(); g.moveTo(hx - w, my - hr * 0.04); g.quadraticCurveTo(hx, my - hr * 0.01, hx + w, my - hr * 0.04); g.quadraticCurveTo(hx + w * 0.7, my + hr * 0.24, hx, my + hr * 0.24); g.quadraticCurveTo(hx - w * 0.7, my + hr * 0.24, hx - w, my - hr * 0.04); g.closePath(); };
    mp(); g.fillStyle = DK; g.fill(); g.save(); mp(); g.clip(); g.fillStyle = Wt; g.fillRect(hx - w, my - hr * 0.06, w * 2, hr * 0.07); g.fillStyle = TG; g.beginPath(); g.ellipse(hx, my + hr * 0.25, w * 0.5, hr * 0.09, 0, 0, 7); g.fill(); g.restore(); mp(); rim(); return; }
  if (kind === 'frown') {
    if (ms === 'lens') { g.moveTo(hx - w * 0.85, my + hr * 0.07); g.quadraticCurveTo(hx, my - hr * 0.05, hx + w * 0.85, my + hr * 0.07); g.quadraticCurveTo(hx, my - hr * 0.16, hx - w * 0.85, my + hr * 0.07); fillW(); return; }
    const mp = () => { g.beginPath(); g.moveTo(hx - w * 0.8, my + hr * 0.1); g.quadraticCurveTo(hx, my - hr * 0.15, hx + w * 0.8, my + hr * 0.1); g.quadraticCurveTo(hx, my + hr * 0.04, hx - w * 0.8, my + hr * 0.1); g.closePath(); };
    mp(); g.fillStyle = DK; g.fill(); mp(); rim(); return; }
  if (kind === 'o') { const rx = hr * (ms === 'open' ? 0.12 : 0.09), ry = hr * (ms === 'open' ? 0.17 : 0.12);
    g.ellipse(hx, my + hr * 0.04, rx, ry, 0, 0, 7); if (ms === 'lens') { fillW(); g.beginPath(); g.ellipse(hx, my + hr * 0.05, rx * 0.55, ry * 0.6, 0, 0, 7); g.fillStyle = DK; g.fill(); return; }
    g.fillStyle = DK; g.fill(); g.save(); g.clip(); g.fillStyle = TG; g.beginPath(); g.ellipse(hx, my + ry, rx * 0.8, ry * 0.45, 0, 0, 7); g.fill(); g.restore(); g.beginPath(); g.ellipse(hx, my + hr * 0.04, rx, ry, 0, 0, 7); rim(); return; }
  // speech visemes (lip-sync, hard swaps): ah = wide open, eh = half open with top teeth, oo = small round
  if (kind === 'ah' || kind === 'eh') { const ww = w * (kind === 'ah' ? 0.8 : 0.95), dd = hr * (kind === 'ah' ? 0.3 : 0.17);
    const mp = () => { g.beginPath(); g.moveTo(hx - ww, my - hr * 0.03); g.quadraticCurveTo(hx, my - hr * 0.06, hx + ww, my - hr * 0.03); g.quadraticCurveTo(hx + ww * 0.85, my + dd, hx, my + dd); g.quadraticCurveTo(hx - ww * 0.85, my + dd, hx - ww, my - hr * 0.03); g.closePath(); };
    mp(); g.fillStyle = DK; g.fill(); g.save(); mp(); g.clip(); g.fillStyle = Wt; g.fillRect(hx - ww, my - hr * 0.08, ww * 2, hr * 0.075);
    g.fillStyle = TG; g.beginPath(); g.ellipse(hx, my + dd, ww * 0.55, dd * 0.42, 0, 0, 7); g.fill(); g.restore(); mp(); rim(); return; }
  if (kind === 'oo') { g.ellipse(hx, my + hr * 0.03, hr * 0.065, hr * 0.085, 0, 0, 7); g.fillStyle = DK; g.fill(); rim(); return; }
  // anger (user rule, docs/STYLE.md): a clean white zigzag line on every character; no teeth, no blocks
  if (kind === 'zigzag' || kind === 'teeth' || kind === 'snarl') { const zw = hr * 0.26, za = hr * 0.05, n = 6; g.beginPath(); g.moveTo(hx - zw, my);
    for (let q = 1; q <= n; q++) g.lineTo(hx - zw + q * 2 * zw / n, my + (q % 2 ? -1 : 1) * za); g.lineJoin = 'miter'; g.lineCap = 'round'; g.strokeStyle = Wt; g.lineWidth = hr * 0.05; g.stroke(); return; }
  // rage (shout): clenched teeth block
  const tw = hr * 0.3, th2 = ms === 'open' ? hr * 0.2 : hr * 0.13, top = my - th2 * 0.45;
  const mp = () => { g.beginPath(); g.roundRect(hx - tw, top, tw * 2, th2, hr * 0.04); };
  mp(); g.fillStyle = Wt; g.fill(); g.save(); mp(); g.clip(); g.strokeStyle = DK; g.lineWidth = hr * 0.03; g.lineJoin = 'miter'; g.beginPath(); const n = 8;
  g.moveTo(hx - tw, top + th2 / 2); for (let q = 1; q <= n; q++) g.lineTo(hx - tw + q * 2 * tw / n, top + th2 / 2 + (q % 2 ? -1 : 1) * th2 * 0.16); g.stroke();
  g.lineWidth = hr * 0.018; g.beginPath(); for (let q = 1; q < 6; q++) { const tx = hx - tw + q * 2 * tw / 6; g.moveTo(tx, top); g.lineTo(tx, top + th2); } g.stroke(); g.restore();
  if (ms === 'open') { mp(); g.strokeStyle = Wt; g.lineWidth = hr * 0.03; g.stroke(); }
}

// ---------- casual outfit: a plain purple hoodie (the user's choice for everyday scenes)
export const HOODIE = { hood: '#7446c8', hoodS: '#5a33a3', hoodHi: '#9a74e8', string: '#efe6ff', pocket: '#6a3fbb', skin: '#2e2542',
  shorts: '#3e3527', pants: '#2b3350', pantsS: '#1f2540', shoe: '#eeeaf2', shoeS: '#b9b2c6' };
/** opts: {bottom: 'shorts'|'pants', kid, face, lookX, armL/armR: angle (rad, 0 = hanging), wave} */
export function drawHoodieKirito(g, x, y, s, opts = {}) {
  const H = HOODIE, kid = !!opts.kid, b = kid ? 0.64 : 0.92, OL = 0.09 * s, ink = '#0b0710';
  const F = Object.assign({}, FACES[opts.face || 'level'], opts.faceOver || {});
  const P = (px, py) => [x + px * s, y + (py <= 1.0 ? py : 1.0 + (py - 1.0) * b) * s];
  const sw = kid ? 0.78 : 1.02;   // half shoulder width
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const shape = (pts, fill, close = true) => { g.beginPath(); pts.forEach((p, i) => { const [px, py] = P(...p); i ? g.lineTo(px, py) : g.moveTo(px, py); }); if (close) g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); };
  const rrect = (x0, y0, x1, y1, r, fill) => { const [ax, ay] = P(x0, y0), [bx, by] = P(x1, y1); const w = bx - ax, h = by - ay; r = Math.min(r * s, w / 2, h / 2);
    g.beginPath(); g.moveTo(ax + r, ay); g.arcTo(bx, ay, bx, by, r); g.arcTo(bx, by, ax, by, r); g.arcTo(ax, by, ax, ay, r); g.arcTo(ax, ay, bx, ay, r); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); };
  // legs + bottoms
  const legTop = 3.55, foot = kid ? 6.55 : 6.6;
  for (const sd of [-1, 1]) {
    if (opts.bottom === 'pants') { rrect(sd * 0.36 - 0.24, legTop, sd * 0.36 + 0.24, foot - 0.1, 0.14, H.pants); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 0.05 * s; g.beginPath(); g.moveTo(...P(sd * 0.36 - sd * 0.08, legTop + 0.4)); g.lineTo(...P(sd * 0.36 - sd * 0.08, foot - 0.5)); g.stroke();
      const [fx, fy] = P(sd * 0.42, foot); g.beginPath(); g.ellipse(fx, fy, 0.34 * s, 0.17 * s, 0, 0, 7); g.fillStyle = H.shoe; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); g.fillStyle = H.shoeS; g.fillRect(fx - 0.3 * s, fy + 0.02 * s, 0.6 * s, 0.06 * s); }
    else { rrect(sd * 0.34 - 0.2, legTop, sd * 0.34 + 0.2, foot - 0.08, 0.16, H.skin);
      const [fx, fy] = P(sd * 0.4, foot); g.beginPath(); g.ellipse(fx, fy, 0.3 * s, 0.15 * s, 0, 0, 7); g.fillStyle = H.skin; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); } }
  if (opts.bottom !== 'pants') shape([[-0.74, 3.25], [0.74, 3.25], [0.8, 4.4], [0.06, 4.4], [0, 4.08], [-0.06, 4.4], [-0.8, 4.4]], H.shorts);
  // hoodie body: soft trapezoid, ribbed hem, right-side shadow, pocket, hood collar, strings
  const hem = 3.45; const body = [[-sw, 1.45], [sw, 1.45], [sw - 0.02, hem], [-(sw - 0.02), hem]];
  const bodyPath = () => { g.beginPath(); const p0 = P(-sw + 0.25, 1.28), p1 = P(sw - 0.25, 1.28), r1 = P(sw, 1.6), r2 = P(sw - 0.05, hem), l2 = P(-sw + 0.05, hem), l1 = P(-sw, 1.6);
    g.moveTo(...p0); g.lineTo(...p1); g.quadraticCurveTo(...P(sw, 1.3), ...r1); g.lineTo(...r2); g.lineTo(...l2); g.lineTo(...l1); g.quadraticCurveTo(...P(-sw, 1.3), ...p0); g.closePath(); };
  bodyPath(); g.fillStyle = H.hood; g.fill(); g.save(); g.clip(); g.fillStyle = H.hoodS; g.beginPath(); g.moveTo(...P(sw * 0.55, 1.2)); g.quadraticCurveTo(...P(sw * 0.35, 2.4), ...P(sw * 0.62, hem + 0.1)); g.lineTo(...P(sw + 0.3, hem + 0.1)); g.lineTo(...P(sw + 0.3, 1.2)); g.fill(); g.restore();
  bodyPath(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke();
  rrect(-(sw - 0.05), hem - 0.2, sw - 0.05, hem + 0.06, 0.1, H.hoodS);
  { const t = kid ? 1.85 : 2.55, u = kid ? 2.75 : 3.12; const pw = kid ? 0.3 : 0.48; shape([[-pw, t], [pw, t], [pw + 0.1, u], [-pw - 0.1, u]], H.pocket); }
  // sleeves over the body edges (like the reference), mitten hands
  for (const sd of [-1, 1]) { const ang = (sd < 0 ? opts.armL : opts.armR) || 0; const [sx, sy] = P(sd * (sw - 0.05), 1.58);
    g.save(); g.translate(sx, sy); g.rotate(-sd * (0.1 + ang)); const L = (kid ? 1.75 : 2.2) * s * (b / 0.92), w = 0.27 * s;
    g.beginPath(); g.moveTo(-w, 0); g.lineTo(w, 0); g.lineTo(w * 0.85, L); g.lineTo(-w * 0.85, L); g.closePath(); g.fillStyle = sd > 0 ? H.hoodS : H.hood; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke();
    g.fillStyle = sd > 0 ? H.hood : H.hoodHi; g.globalAlpha = 0.45; g.beginPath(); g.rect(-sd * w * 0.55 - w * 0.09, L * 0.08, w * 0.18, L * 0.6); g.fill(); g.globalAlpha = 1;   // glossy strip
    g.beginPath(); g.rect(-w * 0.85, L - 0.16 * s, w * 1.7, 0.16 * s); g.fillStyle = H.hoodS; g.fill(); g.strokeStyle = ink; g.stroke();                                    // cuff
    g.beginPath(); g.ellipse(0, L + 0.17 * s, 0.22 * s, 0.24 * s, 0, 0, 7); g.fillStyle = H.skin; g.fill(); g.stroke();                                                     // mitten
    g.beginPath(); g.ellipse(sd * 0.17 * s, L + 0.1 * s, 0.07 * s, 0.11 * s, -sd * 0.5, 0, 7); g.fill(); g.stroke();                                                         // thumb
    g.restore(); }
  // hood: a soft roll around the neck, behind the head
  { const [cx, cy] = P(0, 1.22); g.beginPath(); g.ellipse(cx, cy, 0.62 * s, 0.3 * s, 0, 0, 7); g.fillStyle = H.hoodS; g.fill(); g.strokeStyle = ink; g.lineWidth = OL; g.stroke();
    g.beginPath(); g.ellipse(cx, cy + 0.05 * s, 0.34 * s, 0.17 * s, 0, 0, 7); g.fillStyle = '#1a1326'; g.fill(); }
  for (const sd of [-1, 1]) { const [ax, ay] = P(sd * 0.16, 1.4), [bx, by] = P(sd * 0.2, 2.15); g.strokeStyle = H.string; g.lineWidth = 0.055 * s; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + sd * 0.03 * s, (ay + by) / 2, bx, by); g.stroke();
    g.beginPath(); g.arc(bx, by + 0.04 * s, 0.055 * s, 0, 7); g.fillStyle = H.string; g.fill(); g.strokeStyle = ink; g.lineWidth = OL * 0.5; g.stroke(); }
  // the gold ring lives on as a small badge on the chest (keeps his signature detail)
  if (opts.badge !== false) { const [rx, ry] = P(-sw * 0.5, 1.85); g.beginPath(); g.arc(rx, ry, 0.09 * s, 0, 7); g.strokeStyle = ink; g.lineWidth = 0.08 * s; g.stroke(); g.strokeStyle = '#e2c26a'; g.lineWidth = 0.045 * s; g.stroke(); }
  g.restore();
  drawHead(g, ...P(0, 0), s * (kid ? 1.1 : 1.0), F, opts, OL);
}
