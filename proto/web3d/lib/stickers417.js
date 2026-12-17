// lib/stickers417.js: the monk_crush 2D anime sticker kit (film/monk_crush/shots/BIBLE.md §1, §3), drawn on the 2D canvas g AFTER grade/compose
// (like tkOverlay in lib/tartarusFight417.js). const ST = stickers417(w, h) once after the canvas size is set; wait for ST.ready before READY
// (fonts). Every function is a pure function of its arguments (age in seconds since the sticker started, seeds): stills, QA and parallel renders
// agree. Screen coordinates in px; sizes scale with PX = w / 1280. Ink + flat colour; stickers pop in on 2 frames and out on 2 (ST.pop).
//
// Plan (docs/MODULE_RULES.md, module VFXSystem):
//  a) pop(age, life): frame 0 .55, frame 1 1.15 (overshoot), then 1; the last two frames .8 and .4. Slides use ease-out cubic; the pill digit
//     roll is ease-in-out up then a back-out bounce (overshoot 0.15 of a digit); the cassette rises with ease-out-back and a 2-frame clunk jolt;
//     the odometer columns roll like a real odometer (higher columns turn only in the last tenth of the lower column), with a 3-frame squash tick.
//  b) only this file: 2D canvas calls on g (globalCompositeOperation, filter, getImageData for the duotone/impact/VHS); no 3D, no core change.
//  c) no clipping into the 3D: stickers are screen-space, placed by the caller from projected anchors (tkOverlay.S2 or cam projection);
//     redraws on twos are keyed by floor(age * 15), never by Math.random, so the same frame is identical in every render.
// API (all draw on g; return nothing unless noted):
//   pop(age, life), blushGlow(pL, pR, r, k), sweatDrop(x, y, s, age, slide), pillTag(x, y, s, text, spin, bob, o),
//   soulOut(pts, s, age, faceDots, o{dur, arms, alpha, wob}), thoughtBubble(x, y, s, age, o{from, life}), pinkSparkles(age, k, o{glitch}),
//   handprint(x, y, s, age, angle, o{life}), speedLines(cx, cy, age, k, mode 'radial'|'h'|'v'|angle, o{col, r0, n}),
//   impactFrame(cx, cy, invert, seed), odometer(x, y, value, progress, s, o{align}), freezeDuotone(k, o{hi, sh}), rewind(age, k, o{osd}),
//   rewindPlate(name 'city_fog'|'flat_lamp', age, o{glintAt, k}), cassette(age, k, o{label}) -> {clunk}, chalkWrite(text, x, y, size, progress, o),
//   markerText(text, x, y, size, o), brush(pts, w0, w1, col, seed, dry), CLUNK (cassette stop time, s),
//   steamEars(pL, pR, s, age, k), heartEyes(pL, pR, s, age), dustGhost(x, y, height px, age, blow 0..1, o{wind, seed}), faceDrop(x, y, s, k), phoneBanner(x, y, s, age, from, text, life).
function stickers417(w, h) {
  const PX = w / 1280, PI = Math.PI, TAU = PI * 2;
  const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, u) => a + (b - a) * u;
  const eo = u => 1 - (1 - cl(u)) ** 3, eio = u => { u = cl(u); return u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; };
  const backO = (u, c = 1.9) => { u = cl(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
  const R = seed => { let s = (Math.floor(seed * 2654435761) >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  const twos = age => Math.floor(age * 15);   // a new drawing every 2 frames
  const INK = '#0E1015';
  // ---------------------------------------------------------------- fonts (bundled)
  const loadFont = async (name, file, weight) => { try { const b = await (await fetch('/lib/fonts/' + file)).arrayBuffer(); const f = new FontFace(name, b, { weight }); await f.load(); document.fonts.add(f); } catch (e) { console.log('stickers417 font fallback', file); } };
  const ready = Promise.all([loadFont('ST Mono', 'JetBrainsMono-Bold.ttf', '700'), loadFont('ST Display', 'InterDisplay-Black.otf', '900')]);
  const MONO = '"ST Mono", "JetBrains Mono", "DejaVu Sans Mono", monospace', DISP = '"ST Display", "Inter Display", "Arial Black", sans-serif';
  function pop(age, life = Infinity) {
    if (age < 0 || age >= life) return 0; const fi = Math.floor(age * 30 + 1e-6); let k = fi === 0 ? .55 : fi === 1 ? 1.15 : 1;
    if (life < Infinity) { const fo = Math.floor((life - age) * 30 - 1e-6); if (fo <= 0) k = Math.min(k, .4); else if (fo === 1) k = Math.min(k, .8); } return k; }
  // ---------------------------------------------------------------- brush strokes (tapered, jittered, dry-brush slits), pure in seed
  function brush(pts, w0, w1, col, seed = 1, dry = false) {
    if (pts.length < 2) return; const r = R(seed), n = pts.length, L = [], Rt = [];
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[Math.min(i + 1, n - 1)], o = pts[Math.max(i - 1, 0)], dx = q[0] - o[0], dy = q[1] - o[1], d = Math.hypot(dx, dy) || 1;
      const u = i / (n - 1), wd = mix(w0, w1, u) * Math.min(1, u * 4 + .15) * (.82 + .36 * r()) * .5, nx = -dy / d, ny = dx / d;
      L.push([p[0] + nx * wd, p[1] + ny * wd]); Rt.push([p[0] - nx * wd * (.8 + .4 * r()), p[1] - ny * wd * (.8 + .4 * r())]); }
    g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) g.quadraticCurveTo(L[i - 1][0], L[i - 1][1], (L[i - 1][0] + L[i][0]) / 2, (L[i - 1][1] + L[i][1]) / 2);
    g.lineTo(L[n - 1][0], L[n - 1][1]); for (let i = n - 1; i >= 0; i--) g.lineTo(Rt[i][0], Rt[i][1]); g.closePath(); g.fill();
    if (dry) { g.globalCompositeOperation = 'destination-out'; g.strokeStyle = 'rgba(0,0,0,.85)'; for (let k = 0; k < 3; k++) { const off = (r() - .5) * .7, s0 = .3 + r() * .4; g.lineWidth = Math.max(1, Math.abs(w0) * .07); g.beginPath();
        for (let i = Math.floor(n * s0); i < n; i++) { const x = L[i][0] * (.5 + off) + Rt[i][0] * (.5 - off), y = L[i][1] * (.5 + off) + Rt[i][1] * (.5 - off); i === Math.floor(n * s0) ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } }
    g.restore(); }
  const rrect = (x, y, ww, hh, rad) => { g.beginPath(); g.moveTo(x + rad, y); g.arcTo(x + ww, y, x + ww, y + hh, rad); g.arcTo(x + ww, y + hh, x, y + hh, rad); g.arcTo(x, y + hh, x, y, rad); g.arcTo(x, y, x + ww, y, rad); g.closePath(); };
  // 4-point sparkle star
  const star = (x, y, r, col, glow = 0) => { g.save(); g.fillStyle = col; if (glow) { g.shadowColor = col; g.shadowBlur = glow; } g.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2, rr = i % 2 ? r * .22 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); g.restore(); };
  // ---------------------------------------------------------------- single-stroke letters (box 0..1, y down) for marker and chalk writing
  const GL = { A: [[[0, 1], [.48, 0], [.96, 1]], [[.2, .62], [.78, .62]]], B: [[[0, 1], [0, 0], [.62, 0], [.84, .12], [.84, .35], [.58, .48], [0, .48]], [[.58, .48], [.9, .6], [.9, .88], [.64, 1], [0, 1]]],
    C: [[[.9, .15], [.6, 0], [.25, .05], [.05, .35], [.05, .65], [.25, .95], [.6, 1], [.9, .85]]], D: [[[0, 0], [0, 1], [.55, 1], [.88, .78], [.95, .5], [.88, .22], [.55, 0], [0, 0]]],
    E: [[[.85, 0], [0, 0], [0, 1], [.88, 1]], [[0, .5], [.68, .5]]], F: [[[.85, 0], [0, 0], [0, 1]], [[0, .48], [.66, .48]]],
    G: [[[.9, .15], [.6, 0], [.25, .05], [.05, .35], [.05, .65], [.25, .95], [.6, 1], [.92, .85], [.92, .55], [.55, .55]]], H: [[[0, 0], [0, 1]], [[.85, 0], [.85, 1]], [[0, .5], [.85, .5]]],
    I: [[[.4, 0], [.4, 1]], [[.1, 0], [.7, 0]], [[.1, 1], [.7, 1]]], J: [[[.85, 0], [.85, .75], [.65, 1], [.3, 1], [.1, .8]]], K: [[[0, 0], [0, 1]], [[.85, 0], [0, .6]], [[.28, .42], [.88, 1]]],
    L: [[[0, 0], [0, 1], [.8, 1]]], M: [[[0, 1], [0, 0], [.48, .62], [.96, 0], [.96, 1]]], N: [[[0, 1], [0, 0], [.86, 1], [.86, 0]]],
    O: [[[.5, 0], [.14, .1], [.02, .5], [.14, .9], [.5, 1], [.86, .9], [.98, .5], [.86, .1], [.5, 0]]], P: [[[0, 1], [0, 0], [.64, 0], [.88, .14], [.88, .38], [.64, .52], [0, .52]]],
    Q: [[[.5, 0], [.14, .1], [.02, .5], [.14, .9], [.5, 1], [.86, .9], [.98, .5], [.86, .1], [.5, 0]], [[.6, .7], [1, 1.06]]],
    R: [[[0, 1], [0, 0], [.64, 0], [.88, .14], [.88, .38], [.64, .52], [0, .52]], [[.42, .52], [.9, 1]]],
    S: [[[.88, .12], [.58, 0], [.2, .03], [.05, .22], [.2, .45], [.74, .55], [.94, .76], [.8, .97], [.4, 1], [.04, .88]]], T: [[[0, 0], [.96, 0]], [[.48, 0], [.48, 1]]],
    U: [[[0, 0], [0, .75], [.2, 1], [.68, 1], [.88, .75], [.88, 0]]], V: [[[0, 0], [.48, 1], [.96, 0]]], W: [[[0, 0], [.24, 1], [.5, .34], [.76, 1], [1, 0]]],
    X: [[[0, 0], [.88, 1]], [[.88, 0], [0, 1]]], Y: [[[0, 0], [.45, .5], [.9, 0]], [[.45, .5], [.45, 1]]], Z: [[[0, 0], [.88, 0], [0, 1], [.9, 1]]],
    '0': [[[.5, 0], [.15, .12], [.05, .5], [.15, .88], [.5, 1], [.85, .88], [.95, .5], [.85, .12], [.5, 0]]], '1': [[[.2, .2], [.5, 0], [.5, 1]], [[.2, 1], [.8, 1]]],
    '2': [[[.1, .22], [.4, 0], [.8, .08], [.85, .35], [.1, 1], [.92, 1]]], '3': [[[.1, .1], [.5, 0], [.85, .2], [.5, .48], [.9, .7], [.55, 1], [.08, .9]]],
    '4': [[[.7, 1], [.7, 0], [.06, .68], [.95, .68]]], '5': [[[.85, 0], [.2, 0], [.15, .45], [.6, .38], [.9, .65], [.6, 1], [.1, .92]]],
    '6': [[[.8, .05], [.35, .15], [.1, .6], [.35, 1], [.8, .9], [.85, .6], [.45, .5], [.12, .68]]], '7': [[[.08, 0], [.92, 0], [.4, 1]]],
    '8': [[[.5, .48], [.15, .25], [.5, 0], [.85, .25], [.5, .48], [.12, .74], [.5, 1], [.88, .74], [.5, .48]]], '9': [[[.88, .38], [.5, .5], [.15, .35], [.5, 0], [.88, .3], [.8, 1]]],
    ',': [[[.5, .85], [.45, 1.1], [.3, 1.22]]], '.': [[[.45, .94], [.5, 1]]], '/': [[[.85, -.05], [.15, 1.05]]], '-': [[[.15, .55], [.75, .55]]], '·': [[[.45, .5], [.52, .52]]],
    "'": [[[.5, 0], [.45, .3]]], '?': [[[.1, .2], [.45, 0], [.85, .18], [.5, .55], [.5, .72]], [[.5, .95], [.52, 1]]], '!': [[[.5, 0], [.5, .7]], [[.5, .95], [.52, 1]]] };
  const ADV = { I: .8, ',': .45, '.': .45, ' ': .55, '·': .5, "'": .4, '!': .5, '1': .8, M: 1.15, W: 1.2 };
  // layout: returns strokes in px, in writing order; jitter seeded per letter (handwriting: baseline wobble, slant, size variation)
  function strokeText(text, x, y, size, o = {}) {
    const r = R(o.seed ?? 7), lines = String(text).split('\n'), lh = size * (o.lh ?? 1.35), out = [], slant = o.slant ?? .08, jit = o.jit ?? .05;
    lines.forEach((ln, li) => { let wsum = 0; for (const ch of ln) wsum += (ADV[ch] ?? 1) * size * .78; let cx = o.align === 'left' ? x : x - wsum / 2; const by = y + li * lh - (lines.length - 1) * lh / 2 - size / 2;
      for (const ch of ln) { const gl = GL[ch.toUpperCase()], sc = size * (1 + (r() - .5) * .1), dy = (r() - .5) * size * .07, rot = (r() - .5) * .06;
        if (gl) for (const st of gl) out.push(st.map(([u, v]) => { const px = u * sc * .62, py = v * sc + dy; return [cx + px + (1 - v) * slant * sc + Math.cos(rot) * 0 + (r() - .5) * jit * sc, by + py + px * rot + (r() - .5) * jit * sc]; }));
        cx += (ADV[ch] ?? 1) * size * .78; } });
    return out; }
  const pathLen = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  const cutPath = (pts, u) => { const L = pathLen(pts) * u, out = [pts[0]]; let acc = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d >= L) { const f = (L - acc) / (d || 1); out.push([mix(pts[i - 1][0], pts[i][0], f), mix(pts[i - 1][1], pts[i][1], f)]); return out; } acc += d; out.push(pts[i]); } return out; };
  // marker writing (round, slightly translucent overlapping strokes; progress writes letters in order)
  function markerText(text, x, y, size, o = {}) {
    const strokes = strokeText(text, x, y, size, o), n = strokes.length, prog = o.progress ?? 1, col = o.col || '#161a30'; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    strokes.forEach((st, i) => { const u = cl(prog * n - i); if (u <= 0) return; const p = u < 1 ? cutPath(st, u) : st;
      for (let k = 0; k < 2; k++) { g.strokeStyle = col; g.globalAlpha = k ? .55 : .92; g.lineWidth = size * (k ? .16 : .13); g.beginPath(); p.forEach(([a, b], j) => j ? g.lineTo(a + k * .6, b + k * .5) : g.moveTo(a + k * .6, b + k * .5)); g.stroke(); } });
    g.restore(); }
  // chalk writing: dotted grainy strokes (white chalk on dark wood, stone or a wall)
  function chalkWrite(text, x, y, size, progress = 1, o = {}) {
    const strokes = strokeText(text, x, y, size, { ...o, jit: .03 }), n = strokes.length, lw = size * (o.weight ?? .11), col = o.col || '240,238,230';
    strokes.forEach((st, i) => { const u = cl(progress * n - i); if (u <= 0) return; const p = u < 1 ? cutPath(st, u) : st, r = R((o.seed ?? 3) * 97 + i);
      for (let j = 1; j < p.length; j++) { const [x0, y0] = p[j - 1], [x1, y1] = p[j], L = Math.hypot(x1 - x0, y1 - y0), m = Math.max(2, Math.floor(L / (lw * .3)));
        for (let k = 0; k <= m; k++) { if (r() < .14) continue; const f = k / m; g.fillStyle = `rgba(${col},${(o.a ?? .92) * (.45 + r() * .55)})`; g.beginPath(); g.ellipse(mix(x0, x1, f) + (r() - .5) * lw * .3, mix(y0, y1, f) + (r() - .5) * lw * .3, lw * (.32 + r() * .25), lw * (.22 + r() * .2), r() * 3, 0, TAU); g.fill(); } } }); }
  // ---------------------------------------------------------------- blush_glow: two glowing red-pink ovals + three short diagonal lines each
  function blushGlow(pL, pR, r, k = 1) {
    if (k <= 0) return; const kk = cl(k, 0, 1.6), rr = r * (.92 + .08 * kk);
    for (const p of [pL, pR]) { if (!p) continue; const [x, y] = p; g.save();
      g.globalCompositeOperation = 'lighter'; const bl = g.createRadialGradient(x, y, 0, x, y, rr * 2.5); bl.addColorStop(0, `rgba(255,70,110,${.5 * Math.min(1, kk)})`); bl.addColorStop(.45, `rgba(255,50,100,${.2 * Math.min(1, kk)})`); bl.addColorStop(1, 'rgba(255,40,90,0)');
      g.fillStyle = bl; g.fillRect(x - rr * 2.6, y - rr * 2.6, rr * 5.2, rr * 5.2);
      g.globalCompositeOperation = 'source-over'; g.shadowColor = `rgba(255,60,110,${Math.min(1, kk)})`; g.shadowBlur = rr * .9;
      const f = g.createRadialGradient(x, y - rr * .12, rr * .05, x, y, rr); f.addColorStop(0, `rgba(255,190,205,${Math.min(1, .75 + .25 * kk)})`); f.addColorStop(.55, `rgba(255,92,128,${Math.min(1, .7 + .3 * kk)})`); f.addColorStop(1, `rgba(235,40,90,${.85 * Math.min(1, kk)})`);
      g.fillStyle = f; g.beginPath(); g.ellipse(x, y, rr, rr * .58, 0, 0, TAU); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = `rgba(255,236,242,${Math.min(1, .6 + .4 * kk)})`; g.lineCap = 'round'; g.lineWidth = Math.max(1.5, rr * .11);
      for (let i = 0; i < 3; i++) { const lx = x - rr * .45 + i * rr * .42; g.beginPath(); g.moveTo(lx - rr * .12, y + rr * .26); g.lineTo(lx + rr * .14, y - rr * .26); g.stroke(); }
      g.restore(); } }
  // ---------------------------------------------------------------- sweat_drop: pale-blue teardrop, slides `slide` px after it pops in
  function sweatDrop(x, y, s = 1, age = 0, slide = 0, life = Infinity) {
    const k = pop(age, life); if (!k) return; const sz = 30 * PX * s * k, yy = y + slide * eo((age - .1) / .9); g.save(); g.translate(x, yy); g.rotate(-.12);
    const shape = () => { g.beginPath(); g.moveTo(0, -sz * 1.25); g.bezierCurveTo(sz * .35, -sz * .55, sz * .78, -sz * .05, sz * .7, sz * .38); g.bezierCurveTo(sz * .6, sz * .82, -sz * .6, sz * .82, -sz * .7, sz * .38); g.bezierCurveTo(-sz * .78, -sz * .05, -sz * .35, -sz * .55, 0, -sz * 1.25); g.closePath(); };
    shape(); const f = g.createLinearGradient(0, -sz, 0, sz * .8); f.addColorStop(0, '#e6f6ff'); f.addColorStop(1, '#7cc4f2'); g.fillStyle = f; g.fill(); g.lineWidth = 3.2 * PX * s; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-sz * .3, sz * .12, sz * .12, sz * .24, .3, 0, TAU); g.fill(); g.restore(); }
  // ---------------------------------------------------------------- pill_tag "VOW · DAY 0": red pill, white mono text, lit from inside; spin rolls the last digit
  function pillTag(x, y, s = 1, text = 'VOW · DAY 0', spin = 0, bob = 0, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0) return; const fs = 26 * PX * s, hh = 46 * PX * s, by = y + Math.sin(bob * 2.1) * 3 * PX * s;
    g.save(); g.font = `700 ${fs}px ${MONO}`; const last = text.slice(-1), roll = /\d/.test(last), head = roll ? text.slice(0, -1) : text, tw = g.measureText(text).width, ww = tw + hh * 1.05;
    const sq = 1 + .07 * Math.sin(PI * cl(spin)) * (spin > 0 && spin < 1 ? 1 : 0); g.translate(x, by); g.scale(sq, 1 / sq); g.globalAlpha = a;
    // outer glow + body
    g.shadowColor = 'rgba(255,40,50,.75)'; g.shadowBlur = 18 * PX * s; rrect(-ww / 2, -hh / 2, ww, hh, hh / 2); const f = g.createLinearGradient(0, -hh / 2, 0, hh / 2); f.addColorStop(0, '#ff6b6f'); f.addColorStop(.5, '#e2252f'); f.addColorStop(1, '#b3141d'); g.fillStyle = f; g.fill();
    g.shadowBlur = 0; g.lineWidth = 2.6 * PX * s; g.strokeStyle = '#5a060c'; g.stroke();
    rrect(-ww / 2 + 3 * PX * s, -hh / 2 + 3 * PX * s, ww - 6 * PX * s, hh - 6 * PX * s, hh / 2 - 3 * PX * s); g.lineWidth = 2 * PX * s; g.strokeStyle = 'rgba(255,170,170,.7)'; g.stroke();   // inner light rim
    rrect(-ww / 2 + hh * .3, -hh * .38, ww - hh * .6, hh * .2, hh * .1); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill();   // gloss stripe
    // text (white, soft inner glow)
    g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(255,255,255,.8)'; g.shadowBlur = 6 * PX * s; g.textBaseline = 'middle'; g.textAlign = 'left';
    const tx = -tw / 2; g.fillText(head, tx, fs * .04);
    if (roll) { const d = +last, hw = g.measureText(head).width, cw = g.measureText('0').width, cx = tx + hw;
      const sp = cl(spin), off = sp <= 0 ? 0 : sp < .45 ? eio(sp / .45) : 1 - backO((sp - .45) / .55, 2.6);   // up to the next digit, then back with a bounce
      g.save(); g.beginPath(); g.rect(cx - 2 * PX, -hh * .36, cw + 4 * PX, hh * .72); g.clip();
      const step = fs * 1.05; g.fillText(String(d), cx, fs * .04 - off * step); g.fillText(String((d + 1) % 10), cx, fs * .04 + step - off * step); g.fillText(String((d + 9) % 10), cx, fs * .04 - step - off * step); g.restore(); }
    g.restore(); }
  // ---------------------------------------------------------------- soul_out: small white translucent ghost with his face rides a path (pts)
  function soulOut(pts, s = 1, age = 0, faceDots = true, o = {}) {
    if (!pts || pts.length < 2 || age < 0) return; const dur = o.dur ?? 1, u = eio(age / dur), L = pathLen(pts), Rr = 34 * PX * s, a = o.alpha ?? .82;
    const at = f => { const p = cutPath(pts, cl(f)); return p[p.length - 1]; }, wob = o.wob ?? 1;
    const head = at(u), tailN = 12, tailLen = Rr * 3 / Math.max(L, 1), spine = [];
    for (let i = 0; i <= tailN; i++) { const f = i / tailN, q = at(u - f * tailLen), sw = Math.sin(age * 9 - f * 5) * Rr * .35 * f * wob; spine.push([q[0], q[1], sw]); }
    // tail direction normal per sample
    const pl = [], pr = []; for (let i = 0; i <= tailN; i++) { const p = spine[i], q = spine[Math.min(i + 1, tailN)], o2 = spine[Math.max(i - 1, 0)]; let dx = q[0] - o2[0], dy = q[1] - o2[1]; const d = Math.hypot(dx, dy); if (d < 1e-3) { dx = 0; dy = 1; } else { dx /= d; dy /= d; }
      const wd = Rr * .92 * (1 - i / tailN) ** .8, nx = -dy, ny = dx; pl.push([p[0] + nx * (wd + p[2]), p[1] + ny * (wd + p[2])]); pr.push([p[0] - nx * (wd - p[2]), p[1] - ny * (wd - p[2])]); }
    g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 18 * PX * s; g.fillStyle = 'rgba(250,252,255,.88)'; g.strokeStyle = 'rgba(150,175,225,.95)'; g.lineWidth = 2.6 * PX * s;
    g.beginPath(); g.moveTo(pl[0][0], pl[0][1]); for (let i = 1; i <= tailN; i++) g.lineTo(pl[i][0], pl[i][1]); for (let i = tailN; i >= 0; i--) g.lineTo(pr[i][0], pr[i][1]); g.closePath(); g.fill(); g.shadowBlur = 0; g.stroke();
    if (o.arms) { const ang = o.armAng ?? -PI / 2; for (const sd of [-1, 1]) { const ax = head[0] + Math.cos(ang + sd * 1.2) * Rr * .85, ay = head[1] + Math.sin(ang + sd * 1.2) * Rr * .85, ex = head[0] + Math.cos(ang + sd * .45) * Rr * 1.5, ey = head[1] + Math.sin(ang + sd * .45) * Rr * 1.5;
        g.lineCap = 'round'; g.lineWidth = Rr * .36; g.strokeStyle = 'rgba(150,175,225,.95)'; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + ex) / 2 + sd * Rr * .2, (ay + ey) / 2, ex, ey); g.stroke(); g.lineWidth = Rr * .26; g.strokeStyle = 'rgba(250,252,255,.95)'; g.stroke(); } }
    g.shadowBlur = 18 * PX * s; g.shadowColor = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(head[0], head[1], Rr, 0, TAU); g.fillStyle = 'rgba(250,252,255,.92)'; g.fill(); g.shadowBlur = 0; g.lineWidth = 2.6 * PX * s; g.strokeStyle = 'rgba(150,175,225,.95)'; g.stroke();
    if (faceDots) { const fd = typeof faceDots === 'object' ? faceDots : {}; g.fillStyle = '#1b1f2a';
      if (fd.eyes === 'x') { g.strokeStyle = '#1b1f2a'; g.lineWidth = 2.4 * PX * s; for (const sx of [-1, 1]) { const ex = head[0] + sx * Rr * .32, ey = head[1] - Rr * .05, e = Rr * .1; g.beginPath(); g.moveTo(ex - e, ey - e); g.lineTo(ex + e, ey + e); g.moveTo(ex + e, ey - e); g.lineTo(ex - e, ey + e); g.stroke(); } }
      else for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(head[0] + sx * Rr * .32, head[1] - Rr * .05, Rr * .09, Rr * .13, 0, 0, TAU); g.fill(); }
      g.beginPath(); g.ellipse(head[0], head[1] + Rr * .38, Rr * .12, Rr * .15, 0, 0, TAU); g.fill();
      // his white lightning mark, drawn as a pale-blue outline on the white ghost head
      g.strokeStyle = 'rgba(120,150,215,.9)'; g.lineWidth = 2 * PX * s; g.beginPath(); const bx = head[0] + Rr * .05, by = head[1] - Rr * .82, b = Rr * .16;
      g.moveTo(bx + b, by - b * .6); g.lineTo(bx - b * .3, by + b * .6); g.lineTo(bx + b * .3, by + b * .7); g.lineTo(bx - b * .9, by + b * 2.1); g.stroke(); }
    g.restore(); }
  // ---------------------------------------------------------------- thought_bubble: cloud bubble + trailing dots, flat chibi vignette of Yuna laughing holding Kirito's hand
  function vignetteYK(cx, cy, u, age) {
    const bounce = Math.sin(age * 7) * u * 1.2;
    g.save(); g.translate(cx, cy); g.lineJoin = 'round'; g.lineCap = 'round';
    // ground shadow
    g.fillStyle = 'rgba(200,120,150,.25)'; g.beginPath(); g.ellipse(0, 52 * u, 70 * u, 7 * u, 0, 0, TAU); g.fill();
    // --- Kirito (left): black stickman, round bald head, white lightning bolt, grey novice robe, rope belt
    g.save(); g.translate(-30 * u, 0);
    g.fillStyle = '#8f9299'; g.strokeStyle = INK; g.lineWidth = 2.4 * u; g.beginPath(); g.moveTo(-9 * u, -6 * u); g.lineTo(9 * u, -6 * u); g.lineTo(15 * u, 40 * u); g.lineTo(-15 * u, 40 * u); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#d8c48a'; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(-12 * u, 14 * u); g.lineTo(12 * u, 14 * u); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3.2 * u; g.beginPath(); g.moveTo(-7 * u, 40 * u); g.lineTo(-8 * u, 52 * u); g.moveTo(7 * u, 40 * u); g.lineTo(8 * u, 52 * u); g.stroke();
    g.beginPath(); g.moveTo(-8 * u, -2 * u); g.lineTo(-17 * u, 16 * u); g.stroke();   // left arm down
    g.beginPath(); g.moveTo(8 * u, -2 * u); g.lineTo(22 * u, 12 * u); g.lineTo(30 * u, 12 * u); g.stroke();   // right arm to the joined hands
    g.fillStyle = '#121318'; g.beginPath(); g.arc(0, -24 * u, 19 * u, 0, TAU); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(5 * u, -42 * u); g.lineTo(-3 * u, -31 * u); g.lineTo(2 * u, -30 * u); g.lineTo(-6 * u, -18 * u); g.lineTo(6 * u, -31 * u); g.lineTo(1 * u, -32 * u); g.closePath(); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 2 * u; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * 7 * u + 3 * u, -22 * u, 3.2 * u, PI * 1.1, PI * 1.9); g.stroke(); }   // happy closed eyes
    g.beginPath(); g.arc(3 * u, -15 * u, 4 * u, .2, PI - .2); g.stroke();
    g.fillStyle = 'rgba(255,80,120,.9)'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 11 * u + 3 * u, -16 * u, 3.4 * u, 2 * u, 0, 0, TAU); g.fill(); }
    g.restore();
    // --- Yuna (right): black skin, high ponytail with a yellow hair tie, dark top, grey apron; laughing (closed eyes, open mouth), free hand at her mouth
    g.save(); g.translate(32 * u, bounce * .5);
    g.fillStyle = '#3a3550'; g.strokeStyle = INK; g.lineWidth = 2.4 * u; g.beginPath(); g.moveTo(-9 * u, -6 * u); g.lineTo(9 * u, -6 * u); g.lineTo(12 * u, 40 * u); g.lineTo(-12 * u, 40 * u); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#a4a7ae'; g.beginPath(); g.moveTo(-7 * u, 2 * u); g.lineTo(7 * u, 2 * u); g.lineTo(10 * u, 38 * u); g.lineTo(-10 * u, 38 * u); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(14,16,21,.6)'; g.lineWidth = 1.6 * u; g.strokeRect(-5 * u, 20 * u, 10 * u, 8 * u);
    g.strokeStyle = INK; g.lineWidth = 3.2 * u; g.beginPath(); g.moveTo(-6 * u, 40 * u); g.lineTo(-7 * u, 52 * u); g.moveTo(6 * u, 40 * u); g.lineTo(7 * u, 52 * u); g.stroke();
    g.beginPath(); g.moveTo(-8 * u, -2 * u); g.lineTo(-22 * u, 12 * u); g.lineTo(-30 * u, 12 * u); g.stroke();   // left arm to the joined hands
    g.beginPath(); g.moveTo(8 * u, -2 * u); g.lineTo(18 * u, 6 * u); g.lineTo(10 * u, -12 * u); g.stroke();   // right hand up at her mouth
    // ponytail (behind the head, swinging) + yellow tie
    g.fillStyle = '#121318'; g.beginPath(); g.moveTo(4 * u, -44 * u); g.quadraticCurveTo(30 * u, -56 * u + bounce, 26 * u, -28 * u + bounce); g.quadraticCurveTo(22 * u, -40 * u, 2 * u, -38 * u); g.closePath(); g.fill();
    g.beginPath(); g.arc(0, -24 * u, 18.5 * u, 0, TAU); g.fill();
    g.fillStyle = '#ffd23a'; g.strokeStyle = INK; g.lineWidth = 1.6 * u; g.beginPath(); g.ellipse(4 * u, -43 * u, 5 * u, 3.4 * u, -.4, 0, TAU); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 2 * u; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 7 * u - 3 * u, -24 * u); g.lineTo(sx * 7 * u, -27 * u); g.lineTo(sx * 7 * u + 3 * u, -24 * u); g.stroke(); }   // ^ ^
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-6 * u, -16 * u); g.quadraticCurveTo(0, -4 * u, 6 * u, -16 * u); g.closePath(); g.fill(); g.fillStyle = '#ff8fa8'; g.beginPath(); g.ellipse(0, -11.5 * u, 3 * u, 2 * u, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,120,160,.85)'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 11 * u, -17 * u, 3.4 * u, 2 * u, 0, 0, TAU); g.fill(); }
    g.restore();
    // joined hands + a heart above them, laugh marks
    g.fillStyle = INK; g.beginPath(); g.arc(1 * u, 12 * u, 4 * u, 0, TAU); g.fill();
    const hb = 1 + .12 * Math.abs(Math.sin(age * 6)); g.save(); g.translate(1 * u, -6 * u + bounce * .3); g.scale(hb, hb); g.fillStyle = '#ff5c8a'; g.strokeStyle = INK; g.lineWidth = 1.8 * u;
    g.beginPath(); g.moveTo(0, 6 * u); g.bezierCurveTo(-12 * u, -2 * u, -6 * u, -12 * u, 0, -5 * u); g.bezierCurveTo(6 * u, -12 * u, 12 * u, -2 * u, 0, 6 * u); g.fill(); g.stroke(); g.restore();
    g.strokeStyle = INK; g.lineWidth = 2 * u; for (const [x0, y0, x1, y1] of [[58, -48, 64, -56], [62, -38, 72, -40], [52, -56, 54, -64]]) { g.beginPath(); g.moveTo(x0 * u, y0 * u); g.lineTo(x1 * u, y1 * u); g.stroke(); }
    g.restore(); }
  function thoughtBubble(x, y, s = 1, age = 0, o = {}) {
    const k = pop(age, o.life ?? Infinity); if (!k) return; const rx = 170 * PX * s * k, ry = 118 * PX * s * k, from = o.from;
    g.save();
    if (from) for (let i = 0; i < 3; i++) { const f = .25 + i * .22, px = mix(from[0], x - rx * .55, f), py = mix(from[1], y + ry * .75, f), rr = (6 + i * 5) * PX * s * k; g.beginPath(); g.arc(px, py, rr, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3 * PX * s; g.strokeStyle = INK; g.stroke(); }
    const cloud = () => { g.beginPath(); const n = 11; for (let i = 0; i <= n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU, am = (a0 + a1) / 2, p0 = [x + Math.cos(a0) * rx, y + Math.sin(a0) * ry], p1 = [x + Math.cos(a1) * rx, y + Math.sin(a1) * ry], b = 1.22 + .06 * Math.sin(i * 2.3);
        if (!i) g.moveTo(p0[0], p0[1]); g.quadraticCurveTo(x + Math.cos(am) * rx * b, y + Math.sin(am) * ry * b, p1[0], p1[1]); } g.closePath(); };
    g.shadowColor = 'rgba(255,170,200,.6)'; g.shadowBlur = 14 * PX * s; cloud(); g.fillStyle = '#fffafc'; g.fill(); g.shadowBlur = 0; g.lineWidth = 4.2 * PX * s; g.strokeStyle = INK; g.stroke();
    g.save(); cloud(); g.clip(); const bg = g.createRadialGradient(x, y, 0, x, y, rx); bg.addColorStop(0, '#fff4e6'); bg.addColorStop(1, '#ffd6e4'); g.fillStyle = bg; g.fillRect(x - rx * 1.4, y - ry * 1.4, rx * 2.8, ry * 2.8);
    const r2 = R(31 + twos(age)); for (let i = 0; i < 6; i++) star(x + (r2() - .5) * rx * 1.6, y + (r2() - .5) * ry * 1.4, (5 + r2() * 7) * PX * s, '#ffffff', 6 * PX);
    vignetteYK(x, y + 8 * PX * s * k, ry / 72, age); g.restore(); g.restore(); }
  // ---------------------------------------------------------------- pink_sparkles: the shoujo frame (pink vignette, sparkles, petals, bubbles); glitch breaks it
  function pinkSparkles(age, k = 1, o = {}) {
    if (k <= 0) return; const kk = cl(k); g.save();
    g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,170,205,${.16 * kk})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
    const v = g.createRadialGradient(w / 2, h / 2, h * .32, w / 2, h / 2, w * .66); v.addColorStop(0, 'rgba(255,150,200,0)'); v.addColorStop(1, `rgba(255,120,185,${.62 * kk})`); g.fillStyle = v; g.fillRect(0, 0, w, h);
    const r = R(4242), tq = twos(age) / 15;
    for (let i = 0; i < 18; i++) { const bx = r() * w, by = r() * h, br = (10 + r() * 34) * PX, sp = .2 + r() * .4; const yy = ((by - tq * sp * 60 * PX) % h + h) % h; g.strokeStyle = `rgba(255,255,255,${.45 * kk})`; g.lineWidth = 2 * PX; g.beginPath(); g.arc(bx, yy, br, 0, TAU); g.stroke(); g.fillStyle = `rgba(255,255,255,${.12 * kk})`; g.fill(); }
    for (let i = 0; i < 24; i++) { const edge = r(), bx = edge < .5 ? (r() < .5 ? r() * w * .28 : w - r() * w * .28) : r() * w, by = edge < .5 ? r() * h : (r() < .5 ? r() * h * .25 : h - r() * h * .25), ph = r() * TAU, sz = (8 + r() * 20) * PX;
      const tw = .35 + .65 * Math.abs(Math.sin(tq * 5 + ph)); star(bx, by, sz * tw * kk, '#ffffff', 10 * PX); }
    for (let i = 0; i < 22; i++) { const x0 = r() * w * 1.3 - w * .15, y0 = r() * h, vx = (30 + r() * 50) * PX, vy = (40 + r() * 50) * PX, ph = r() * TAU, sz = (9 + r() * 9) * PX;
      const px = ((x0 + vx * tq) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .15, py = ((y0 + vy * tq) % h + h) % h; g.save(); g.translate(px, py); g.rotate(ph + tq * 1.6); g.scale(1, .55 + .45 * Math.sin(tq * 3 + ph)); g.globalAlpha = .9 * kk;
      g.fillStyle = '#ffb3cc'; g.beginPath(); g.moveTo(0, -sz); g.bezierCurveTo(sz * .9, -sz * .6, sz * .7, sz * .7, 0, sz); g.bezierCurveTo(-sz * .7, sz * .7, -sz * .9, -sz * .6, 0, -sz); g.fill();
      g.fillStyle = '#ff7fa8'; g.beginPath(); g.moveTo(0, -sz); g.lineTo(sz * .18, -sz * .65); g.lineTo(-sz * .18, -sz * .65); g.fill(); g.restore(); }
    g.restore();
    if (o.glitch > 0) { const gk = cl(o.glitch), img = g.getImageData(0, 0, w, h), D = img.data, out = g.createImageData(w, h), O = out.data, rg = R(77 + twos(age) * 13);
      const bands = []; for (let i = 0; i < 9; i++) bands.push([rg() * h, (6 + rg() * 50) * PX, (rg() - .5) * 120 * PX * gk]);
      for (let y = 0; y < h; y++) { let dx = 0; for (const [b0, bh, d] of bands) if (y >= b0 && y < b0 + bh) dx = Math.round(d); const cs = Math.round(6 * PX * gk);
        for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, xs = Math.min(w - 1, Math.max(0, x - dx)), iR = (y * w + Math.min(w - 1, xs + cs)) * 4, iB = (y * w + Math.max(0, xs - cs)) * 4, iG = (y * w + xs) * 4;
          O[i] = D[iR]; O[i + 1] = D[iG + 1]; O[i + 2] = D[iB + 2]; O[i + 3] = 255; } }
      g.putImageData(out, 0, 0); } }
  // ---------------------------------------------------------------- handprint: cartoon pink-red handprint that blooms then fades on a black cheek
  function handprint(x, y, s = 1, age = 0, angle = 0, o = {}) {
    const life = o.life ?? 1.6; if (age < 0 || age > life) return; const bl = .72 + .28 * backO(age / .12, 2.4), fade = age < life * .45 ? 1 : 1 - eo((age - life * .45) / (life * .55)), a = (o.alpha ?? 1) * fade, u = 40 * PX * s * bl;
    g.save(); g.translate(x, y); g.rotate(angle); g.globalAlpha = a;
    const shape = () => { g.beginPath(); g.ellipse(0, u * .35, u * .62, u * .7, 0, 0, TAU);
      for (const [fx, fy, fl, fa] of [[-.45, -.45, .95, -.18], [-.15, -.62, 1.1, -.05], [.16, -.6, 1.05, .06], [.44, -.42, .85, .2]]) { g.save(); g.translate(fx * u, fy * u); g.rotate(fa); g.moveTo(u * .15, 0); g.ellipse(0, -fl * u * .42, u * .15, fl * u * .55, 0, 0, TAU); g.restore(); }
      g.save(); g.translate(-.72 * u, .28 * u); g.rotate(-.95); g.moveTo(u * .16, 0); g.ellipse(0, -u * .32, u * .16, u * .42, 0, 0, TAU); g.restore(); };
    g.shadowColor = 'rgba(255,60,110,.95)'; g.shadowBlur = 22 * PX * s; g.fillStyle = 'rgba(255,82,120,.92)'; shape(); g.fill(); g.shadowBlur = 0;
    g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,170,190,.35)'; g.save(); g.scale(.8, .8); shape(); g.fill(); g.restore(); g.restore(); }
  // ---------------------------------------------------------------- speed_lines: radial (to a focus) or directional ink/white streaks, redrawn on twos
  function speedLines(cx, cy, age = 0, k = 1, mode = 'radial', o = {}) {
    if (k <= 0) return; const r = R((o.seed ?? 5) * 131 + twos(age)), col = o.col || INK, n = o.n ?? 60; g.save(); g.globalAlpha = cl(k);
    if (mode === 'radial') { const r0 = (o.r0 ?? .3) * w;
      for (let i = 0; i < n; i++) { const a = r() * TAU, ra = r0 * (.85 + r() * .5), rb = w * (.9 + r() * .4), bend = (r() - .5) * .04, pts = []; for (let j = 0; j <= 6; j++) { const f = j / 6, rr = mix(rb, ra, f), aa = a + bend * Math.sin(f * PI); pts.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr]); }
        brush(pts, (6 + r() * 16) * PX, .6 * PX, col, i * 17 + twos(age), r() < .4); } }
    else { const ang = mode === 'h' ? 0 : mode === 'v' ? PI / 2 : +mode, ca = Math.cos(ang), sa = Math.sin(ang), diag = Math.hypot(w, h);
      for (let i = 0; i < n; i++) { const off = (r() - .5) * diag, len = (.25 + r() * .55) * w, along = ((r() * 2 - 1) * diag * .5 + age * 2400 * PX) % diag - diag * .5, px = w / 2 - sa * off + ca * along, py = h / 2 + ca * off + sa * along;
        if (Math.abs(off) < (o.clear ?? 0) * h) continue; brush([[px, py], [px - ca * len * .5, py - sa * len * .5], [px - ca * len, py - sa * len]], (2 + r() * 8) * PX, .5 * PX, col, i * 13 + twos(age), r() < .5); } }
    g.restore(); }
  // ---------------------------------------------------------------- impact_frame: 2-3 frames, black-and-white silhouette + radial brush lines (adapted from tkOverlay)
  function impactFrame(cx, cy, invert = true, seed = 1) {
    g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
    const img = g.getImageData(0, 0, w, h), D = img.data; let mean = 0; for (let i = 0; i < D.length; i += 64) mean += D[i]; mean /= D.length / 64;
    for (let i = 0; i < D.length; i += 4) { const v = D[i] > mean * .78 ? 255 : 0, o = invert ? 255 - v : v; D[i] = D[i + 1] = D[i + 2] = o; } g.putImageData(img, 0, 0);
    const r = R(seed), col = invert ? '#000' : '#fff';
    for (let k = 0; k < 64; k++) { const a = r() * TAU, r0 = (.12 + r() * .24) * w, r1 = w * (.75 + r() * .6), bend = (r() - .5) * .08, pts = []; for (let i = 0; i <= 7; i++) { const u = i / 7, rr = mix(r1, r0, u), aa = a + bend * Math.sin(u * PI); pts.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr]); }
      brush(pts, (14 + r() * 30) * PX, .8 * PX, col, seed * 31 + k, r() < .45); } g.restore(); }
  // ---------------------------------------------------------------- odometer: Kirito-purple digits rolling up like a real odometer, a tick squash per digit
  function odometer(x, y, value, progress = 1, s = 1, o = {}) {
    const p = cl(progress); if (o.alpha === 0) return; const cur = value * (1 - (1 - p) ** 2.2), str = Math.round(value).toLocaleString('en-US'), nd = String(Math.round(value)).length;
    const ch = 78 * PX * s, cw = 52 * PX * s, gap = 6 * PX * s, cm = 22 * PX * s; let tot = 0; for (const c of str) tot += c === ',' ? cm : cw + gap; tot -= gap;
    let cx = o.align === 'left' ? x : x - tot / 2; g.save(); g.globalAlpha = o.alpha ?? 1; g.font = `900 ${ch * .82}px ${DISP}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    // plate
    g.shadowColor = 'rgba(165,123,255,.8)'; g.shadowBlur = 22 * PX * s; rrect(cx - 14 * PX * s, y - ch / 2 - 12 * PX * s, tot + 28 * PX * s, ch + 24 * PX * s, 16 * PX * s); g.fillStyle = '#1a0d33'; g.fill(); g.shadowBlur = 0; g.lineWidth = 3 * PX * s; g.strokeStyle = '#a57bff'; g.stroke();
    let di = 0;
    for (const c of str) { if (c === ',') { const kx = cx + cm / 2, ky = y + ch * .3, rd = 5.5 * PX * s; g.fillStyle = '#c9a8ff'; g.strokeStyle = '#3a1a8a'; g.lineWidth = 2 * PX * s; g.beginPath(); g.arc(kx, ky, rd, 0, TAU); g.moveTo(kx + rd, ky); g.quadraticCurveTo(kx + rd * .9, ky + rd * 2.4, kx - rd * 1.1, ky + rd * 3.2); g.quadraticCurveTo(kx + rd * .1, ky + rd * 2, kx - rd * .2, ky + rd * .6); g.closePath(); g.stroke(); g.fill(); cx += cm; continue; }
      const pw = nd - 1 - di; di++; const base = Math.pow(10, pw); let roll;
      if (pw === 0) roll = cur % 10; else { const d = Math.floor(cur / base) % 10, fr = (cur % base) / base; roll = d + cl((fr - .9) / .1); }
      if (p >= 1) roll = Math.floor(value / base) % 10;
      const fl = Math.floor(roll + 1e-6), fr = roll - fl, tick = Math.exp(-fr * 10) * (p > 0 && p < 1 ? 1 : 0);
      g.save(); rrect(cx, y - ch / 2, cw, ch, 8 * PX * s); const wg = g.createLinearGradient(0, y - ch / 2, 0, y + ch / 2); wg.addColorStop(0, '#120826'); wg.addColorStop(.5, '#2b1752'); wg.addColorStop(1, '#120826'); g.fillStyle = wg; g.fill(); g.clip();
      for (const [dv, oy] of [[fl % 10, -fr * ch * .92], [(fl + 1) % 10, (1 - fr) * ch * .92]]) { g.save(); g.translate(cx + cw / 2, y + oy); g.scale(1 + .08 * tick, 1 - .1 * tick);
        g.lineJoin = 'round'; g.lineWidth = 5 * PX * s; g.strokeStyle = '#3a1a8a'; g.strokeText(String(dv), 0, ch * .04); const tg = g.createLinearGradient(0, -ch * .4, 0, ch * .4); tg.addColorStop(0, '#efe4ff'); tg.addColorStop(.45, '#b892ff'); tg.addColorStop(1, '#7a4ae0'); g.fillStyle = tg; g.fillText(String(dv), 0, ch * .04); g.restore(); }
      const sh = g.createLinearGradient(0, y - ch / 2, 0, y + ch / 2); sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(.22, 'rgba(0,0,0,0)'); sh.addColorStop(.78, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = sh; g.fillRect(cx, y - ch / 2, cw, ch);
      g.restore(); cx += cw + gap; }
    g.restore(); }
  // ---------------------------------------------------------------- freeze_duotone: pink duotone over the whole frame (cold-open freeze); draw the blush AFTER it to keep it red
  function freezeDuotone(k = 1, o = {}) {
    if (k <= 0) return; const kk = cl(k), hi = new THREE.Color(o.hi || '#ffd9e8'), sh = new THREE.Color(o.sh || '#3a0a2e'), img = g.getImageData(0, 0, w, h), D = img.data;
    const H = [hi.r * 255, hi.g * 255, hi.b * 255], S = [sh.r * 255, sh.g * 255, sh.b * 255];
    for (let i = 0; i < D.length; i += 4) { const L = Math.pow((.3 * D[i] + .59 * D[i + 1] + .11 * D[i + 2]) / 255, .85); for (let c = 0; c < 3; c++) D[i + c] = mix(D[i + c], S[c] + (H[c] - S[c]) * L, kk); }
    g.putImageData(img, 0, 0); }
  // ---------------------------------------------------------------- rewind: VHS scan lines, a tracking band rolling up, chroma shift, the ◀◀ OSD
  function rewind(age = 0, k = 1, o = {}) {
    if (k <= 0) return; const kk = cl(k), img = g.getImageData(0, 0, w, h), D = img.data, out = g.createImageData(w, h), O = out.data, r = R(900 + Math.floor(age * 30)), cs = Math.round(4 * PX * kk);
    const bandY = h - ((age * .85 * h) % (h * 1.25)), bandH = 70 * PX, tears = []; for (let i = 0; i < 4; i++) tears.push([r() * h, (2 + r() * 6) * PX, (r() - .5) * 40 * PX * kk]);
    for (let y = 0; y < h; y++) { const inB = y > bandY - bandH && y < bandY + bandH, bk = inB ? 1 - Math.abs(y - bandY) / bandH : 0; let dx = Math.round(bk * (14 + 20 * r()) * PX * kk + Math.sin(y * .05 + age * 40) * 1.5 * PX * kk);
      for (const [t0, th, d] of tears) if (y >= t0 && y < t0 + th) dx += Math.round(d);
      for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, xs = Math.min(w - 1, Math.max(0, x - dx)), j = (y * w + xs) * 4, jr = (y * w + Math.min(w - 1, xs + cs)) * 4, jb = (y * w + Math.max(0, xs - cs)) * 4;
        let R0 = D[jr], G0 = D[j + 1], B0 = D[jb + 2]; if (bk > 0 && r() < bk * .35) { const n = 150 + r() * 105; R0 = G0 = B0 = n; } O[i] = R0; O[i + 1] = G0; O[i + 2] = B0; O[i + 3] = 255; } }
    g.putImageData(out, 0, 0);
    g.save(); g.fillStyle = `rgba(0,0,0,${.22 * kk})`; for (let y = 0; y < h; y += 3 * PX) g.fillRect(0, y, w, 1.2 * PX);
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,255,255,${(.15 + r() * .35) * kk})`; g.fillRect(r() * w * .5, r() * h, (60 + r() * 400) * PX, 1.5 * PX); }
    if (o.osd !== false) { const blink = Math.floor(age * 2) % 2 === 0 || o.osd === 'solid'; if (blink) { const ox = 70 * PX, oy = 70 * PX, s = 26 * PX; g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowOffsetX = 3 * PX; g.shadowOffsetY = 3 * PX;
        for (const dx of [0, s * 1.05]) { g.beginPath(); g.moveTo(ox + dx + s, oy - s * .62); g.lineTo(ox + dx, oy); g.lineTo(ox + dx + s, oy + s * .62); g.closePath(); g.fill(); } } }
    g.restore(); }
  // ---------------------------------------------------------------- rewindPlate: painted blurry plates for the rewind montage (no 3D set yet)
  const plates = {};
  function paintPlate(name) {
    const c = document.createElement('canvas'); c.width = w / 2; c.height = h / 2; const x = c.getContext('2d'), W2 = c.width, H2 = c.height, r = R(name.length * 101 + 5);
    if (name === 'city_fog') {
      const sky = x.createLinearGradient(0, 0, 0, H2); sky.addColorStop(0, '#8d9aab'); sky.addColorStop(.55, '#a9b4c0'); sky.addColorStop(1, '#5d6775'); x.fillStyle = sky; x.fillRect(0, 0, W2, H2);
      for (const [dep, col] of [[.2, 'rgba(110,122,140,.55)'], [.45, 'rgba(80,92,110,.7)'], [.75, 'rgba(52,60,74,.85)']]) { x.fillStyle = col; let bx = -10; while (bx < W2) { const bw = (30 + r() * 70) * (1 + dep), bh = H2 * (.25 + r() * .3) * (1 + dep * .4); x.fillRect(bx, H2 * .62 - bh, bw, bh + H2); for (let k = 0; k < 6; k++) { x.fillStyle = `rgba(255,${200 + r() * 40},${120 + r() * 80},${.25 * dep})`; x.fillRect(bx + r() * bw, H2 * .62 - bh + r() * bh, 4, 3); } x.fillStyle = col; bx += bw + 4; } }
      for (let k = 0; k < 7; k++) { const gx = r() * W2, gy = H2 * (.3 + r() * .3), gc = ['255,90,80', '90,220,255', '255,200,90', '200,120,255'][k % 4], gr = x.createRadialGradient(gx, gy, 1, gx, gy, 30 + r() * 30); gr.addColorStop(0, `rgba(${gc},.7)`); gr.addColorStop(1, `rgba(${gc},0)`); x.fillStyle = gr; x.fillRect(0, 0, W2, H2); }
      x.fillStyle = '#4a525e'; x.fillRect(0, H2 * .62, W2, H2 * .38);
      for (let k = 0; k < 9; k++) { const y0 = H2 * .7 + k * 0, x0 = W2 * .1 + k * W2 * .09; x.fillStyle = 'rgba(220,226,232,.75)'; x.beginPath(); x.moveTo(x0, H2 * .68); x.lineTo(x0 + W2 * .045, H2 * .68); x.lineTo(x0 + W2 * .06 + (k - 4) * 6, H2); x.lineTo(x0 - W2 * .0 + (k - 4) * 6, H2); x.closePath(); x.fill(); }
      for (let k = 0; k < 16; k++) { const px = r() * W2, py = H2 * (.6 + r() * .2), sc = .6 + (py - H2 * .6) / (H2 * .2) * .8, uc = ['#2b3340', '#3d4a5a', '#7a2f3a', '#2f4a3a', '#2b3340', '#e8c24a'][k % 6];
        x.fillStyle = '#1e232c'; x.fillRect(px - 3 * sc, py - 10 * sc, 6 * sc, 26 * sc); x.fillStyle = uc; x.beginPath(); x.ellipse(px, py - 12 * sc, 16 * sc, 9 * sc, 0, PI, TAU); x.fill(); x.strokeStyle = '#1e232c'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py - 12 * sc); x.lineTo(px, py + 4 * sc); x.stroke(); }
      const fog = x.createLinearGradient(0, 0, 0, H2); fog.addColorStop(0, 'rgba(180,190,204,.55)'); fog.addColorStop(.6, 'rgba(160,172,188,.35)'); fog.addColorStop(1, 'rgba(120,130,146,.2)'); x.fillStyle = fog; x.fillRect(0, 0, W2, H2);
      const rl = R(81); x.fillStyle = 'rgba(255,60,50,.8)'; const tlx = W2 * .82, tly = H2 * .42; x.fillRect(tlx - 1, tly, 3, H2 * .3); const gr = x.createRadialGradient(tlx, tly, 1, tlx, tly, 18); gr.addColorStop(0, 'rgba(255,70,60,.9)'); gr.addColorStop(1, 'rgba(255,70,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, W2, H2); void rl;
    } else {   // flat_lamp: warm yellow lamp in a small flat, the glint of a shiny shirt sleeve (no face)
      x.fillStyle = '#3a2414'; x.fillRect(0, 0, W2, H2); const wall = x.createLinearGradient(0, 0, W2, 0); wall.addColorStop(0, '#5a3a1e'); wall.addColorStop(.4, '#8a5a28'); wall.addColorStop(1, '#3a2414'); x.fillStyle = wall; x.fillRect(0, 0, W2, H2 * .78);
      for (let k = 0; k < 30; k++) { x.strokeStyle = 'rgba(255,220,150,.06)'; x.lineWidth = 2; x.beginPath(); x.moveTo(k * W2 / 30, 0); x.lineTo(k * W2 / 30, H2 * .78); x.stroke(); }
      x.fillStyle = '#2a1a0e'; x.fillRect(0, H2 * .78, W2, H2 * .22); x.fillStyle = '#1e2a40'; x.fillRect(W2 * .62, H2 * .12, W2 * .2, H2 * .32); x.strokeStyle = '#2a1a0e'; x.lineWidth = 4; x.strokeRect(W2 * .62, H2 * .12, W2 * .2, H2 * .32); x.beginPath(); x.moveTo(W2 * .72, H2 * .12); x.lineTo(W2 * .72, H2 * .44); x.stroke();
      x.fillStyle = '#4a2e18'; x.fillRect(W2 * .12, H2 * .58, W2 * .26, H2 * .05); x.fillRect(W2 * .14, H2 * .63, W2 * .02, H2 * .17); x.fillRect(W2 * .34, H2 * .63, W2 * .02, H2 * .17);
      const lx = W2 * .25, ly = H2 * .36, glow = x.createRadialGradient(lx, ly, 4, lx, ly, W2 * .45); glow.addColorStop(0, 'rgba(255,230,140,.95)'); glow.addColorStop(.2, 'rgba(255,190,80,.55)'); glow.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = glow; x.fillRect(0, 0, W2, H2);
      x.fillStyle = '#ffe9a8'; x.beginPath(); x.moveTo(lx - 34, ly + 26); x.lineTo(lx + 34, ly + 26); x.lineTo(lx + 20, ly - 22); x.lineTo(lx - 20, ly - 22); x.closePath(); x.fill(); x.fillStyle = '#6a4a28'; x.fillRect(lx - 2, ly + 26, 4, H2 * .58 - ly - 26); x.fillRect(lx - 14, H2 * .57, 28, 4);
      // the shiny shirt sleeve entering from the right (satin, cuff, a gold button), no hand or face
      x.save(); x.translate(W2 * .8, H2 * .66); x.rotate(-.3);
      const sl = (k0, k1) => { x.beginPath(); x.moveTo(-150, -30 * k0); x.bezierCurveTo(-60, -44 * k0, 60, -58 * k1, 220, -70 * k1); x.lineTo(220, 74 * k1); x.bezierCurveTo(60, 60 * k1, -60, 40 * k0, -150, 30 * k0); x.closePath(); };
      const sg = x.createLinearGradient(0, -60, 0, 60); sg.addColorStop(0, '#3a0a44'); sg.addColorStop(.22, '#b04ac0'); sg.addColorStop(.36, '#ffe6ff'); sg.addColorStop(.46, '#d27ae0'); sg.addColorStop(.7, '#7a1e8a'); sg.addColorStop(1, '#2a0630');
      sl(1, 1); x.fillStyle = sg; x.fill(); x.strokeStyle = '#1a0420'; x.lineWidth = 3; x.stroke();
      x.strokeStyle = 'rgba(40,0,50,.55)'; x.lineWidth = 4; for (const [a, b, c2] of [[-90, -10, 30], [-20, 10, 40], [50, -25, 30], [120, 15, 45]]) { x.beginPath(); x.moveTo(a, b - c2 * .5); x.quadraticCurveTo(a + 26, b, a + 4, b + c2 * .5); x.stroke(); }
      x.strokeStyle = 'rgba(255,240,255,.7)'; x.lineWidth = 3; for (const [a, b] of [[-70, -14], [0, -18], [80, -26]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 30, b - 4, a + 60, b - 2); x.stroke(); }
      const cg = x.createLinearGradient(0, -36, 0, 36); cg.addColorStop(0, '#7a2a8a'); cg.addColorStop(.35, '#ffe0ff'); cg.addColorStop(1, '#5a1268'); x.fillStyle = cg; x.beginPath(); x.moveTo(-182, -36); x.lineTo(-146, -32); x.lineTo(-146, 32); x.lineTo(-182, 36); x.closePath(); x.fill(); x.stroke();
      for (const by of [-14, 14]) { x.fillStyle = '#ffd24a'; x.beginPath(); x.arc(-164, by, 5, 0, TAU); x.fill(); x.strokeStyle = '#7a5210'; x.lineWidth = 1.5; x.stroke(); }
      x.fillStyle = '#17171d'; x.strokeStyle = '#000'; x.lineWidth = 2; x.beginPath(); x.ellipse(-206, 4, 26, 22, -.2, 0, TAU); x.fill(); x.stroke();   // his hand (dark), fingers relaxed toward the lamp
      for (const [fy, fl] of [[-14, 30], [-3, 36], [8, 34], [18, 26]]) { x.lineCap = 'round'; x.lineWidth = 11; x.strokeStyle = '#000'; x.beginPath(); x.moveTo(-222, fy); x.lineTo(-222 - fl, fy + fl * .25); x.stroke(); x.lineWidth = 8; x.strokeStyle = '#17171d'; x.stroke(); }
      x.lineWidth = 11; x.strokeStyle = '#000'; x.beginPath(); x.moveTo(-196, -16); x.lineTo(-214, -40); x.stroke(); x.lineWidth = 8; x.strokeStyle = '#17171d'; x.stroke();
      x.restore();
    }
    return c; }
  function rewindPlate(name, age = 0, o = {}) {
    const c = plates[name] || (plates[name] = paintPlate(name)); const k = o.k ?? 1; g.save(); g.globalAlpha = k; g.filter = `blur(${(o.blur ?? 3) * PX}px)`; g.drawImage(c, -8 * PX, -8 * PX, w + 16 * PX, h + 16 * PX); g.filter = 'none';
    if (name === 'city_fog') { const r = R(55); g.strokeStyle = 'rgba(220,230,240,.35)'; g.lineWidth = 1.2 * PX; for (let i = 0; i < 140; i++) { const x0 = r() * w, sp = (500 + r() * 400) * PX, y0 = ((r() * h - age * sp) % h + h) % h, l = (14 + r() * 20) * PX; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - l * .15, y0 + l); g.stroke(); } }   // rain falling UP (rewind)
    if (name === 'flat_lamp' && o.glintAt != null) { const ga = age - o.glintAt; if (ga >= 0 && ga < .6) { const gk = Math.sin(PI * cl(ga / .6)), gx = w * .79, gy = h * .6; star(gx, gy, 90 * PX * gk, '#ffffff', 30 * PX); star(gx, gy, 40 * PX * gk, '#fff4c0', 10 * PX); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(gx, gy, 0, gx, gy, 140 * PX * gk + 1); rg.addColorStop(0, `rgba(255,240,220,${.6 * gk})`); rg.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h); g.restore(); } }
    g.restore(); }
  // ---------------------------------------------------------------- cassette: a video cassette slides up into frame, white label in marker; clunk at CLUNK s
  const CLUNK = .36;
  function cassette(age = 0, k = 1, o = {}) {
    if (age < 0 || k <= 0) return { clunk: CLUNK }; const cw = .84 * w, chh = cw * .55, restY = h * .54, u = age / CLUNK, y = age < CLUNK ? mix(h + chh * .6, restY, backO(u, .9)) : restY + (age - CLUNK < 2 / 30 ? 6 * PX * (1 - (age - CLUNK) * 15) : 0);
    g.save(); g.globalAlpha = cl(k); g.translate(w / 2, y);
    g.fillStyle = 'rgba(0,0,0,.45)'; g.filter = `blur(${14 * PX}px)`; rrect(-cw / 2 + 10 * PX, -chh / 2 + 22 * PX, cw, chh, 18 * PX); g.fill(); g.filter = 'none';
    const body = g.createLinearGradient(0, -chh / 2, 0, chh / 2); body.addColorStop(0, '#2c2a2e'); body.addColorStop(.5, '#1c1b1f'); body.addColorStop(1, '#111014'); rrect(-cw / 2, -chh / 2, cw, chh, 16 * PX); g.fillStyle = body; g.fill(); g.lineWidth = 4 * PX; g.strokeStyle = '#050506'; g.stroke();
    g.strokeStyle = 'rgba(255,220,170,.18)'; g.lineWidth = 2 * PX; rrect(-cw / 2 + 6 * PX, -chh / 2 + 6 * PX, cw - 12 * PX, chh - 12 * PX, 12 * PX); g.stroke();   // warm edge light
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(-cw / 2 + 20 * PX, chh * .08 + i * 4.5 * PX, cw - 40 * PX, 1.5 * PX); }   // grip ridges
    // window with two reels
    const wy = chh * .2, ww2 = cw * .52, wh = chh * .26; rrect(-ww2 / 2, wy - wh / 2, ww2, wh, 10 * PX); g.fillStyle = '#3a3438'; g.fill(); g.strokeStyle = '#000'; g.lineWidth = 3 * PX; g.stroke();
    for (const [sx, rr] of [[-1, wh * .62], [1, wh * .36]]) { const rx = sx * ww2 * .28; g.fillStyle = '#4a2c1c'; g.beginPath(); g.arc(rx, wy, rr, 0, TAU); g.fill(); g.fillStyle = '#e8e4dc'; g.beginPath(); g.arc(rx, wy, wh * .2, 0, TAU); g.fill(); g.fillStyle = '#1a1a1a';
      for (let k = 0; k < 6; k++) { const a = k * PI / 3 + age * 6 * (age < CLUNK ? 1 : 0); g.save(); g.translate(rx, wy); g.rotate(a); g.fillRect(-2 * PX, wh * .07, 4 * PX, wh * .12); g.restore(); } g.beginPath(); g.arc(rx, wy, wh * .06, 0, TAU); g.fill(); }
    const gl = g.createLinearGradient(-ww2 / 2, wy - wh / 2, ww2 / 2, wy + wh / 2); gl.addColorStop(0, 'rgba(255,255,255,.16)'); gl.addColorStop(.4, 'rgba(255,255,255,0)'); g.fillStyle = gl; rrect(-ww2 / 2, wy - wh / 2, ww2, wh, 10 * PX); g.fill();
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { g.fillStyle = '#3a383c'; g.beginPath(); g.arc(sx * cw * .45, sy * chh * .4, 7 * PX, 0, TAU); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1.5 * PX; g.beginPath(); g.moveTo(sx * cw * .45 - 4 * PX, sy * chh * .4); g.lineTo(sx * cw * .45 + 4 * PX, sy * chh * .4); g.stroke(); }
    // label: white paper, 60 % of the frame width, handwritten in marker
    const lw = .6 * w, lh = chh * .4, ly = -chh * .2; g.save(); g.rotate(-.006); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 6 * PX; g.fillStyle = '#fbf8ef'; g.fillRect(-lw / 2, ly - lh / 2, lw, lh); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(120,150,200,.35)'; g.lineWidth = 1.5 * PX; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-lw / 2 + 10 * PX, ly - lh / 2 + i * lh / 4); g.lineTo(lw / 2 - 10 * PX, ly - lh / 2 + i * lh / 4); g.stroke(); }
    g.fillStyle = '#e04a4a'; g.fillRect(-lw / 2, ly - lh / 2, lw, 7 * PX);
    const lab = o.label || 'FOURTEEN YEARS\nEARLIER', maxC = Math.max(...lab.split('\n').map(l => [...l].reduce((a, ch) => a + (ADV[ch] ?? 1), 0))), fsz = Math.min(lh * .36, lw * .9 / (maxC * .78));
    markerText(lab, 0, ly + 4 * PX, fsz, { seed: 14, lh: 1.2, slant: .06 }); g.restore();
    g.fillStyle = 'rgba(255,190,120,.08)'; rrect(-cw / 2, -chh / 2, cw, chh, 16 * PX); g.fill();   // flat warm key
    g.restore(); return { clunk: CLUNK }; }
  // ---------------------------------------------------------------- steam_ears: two white steam jets from the sides of the head (kettle whistle), puffs on twos
  function steamEars(pL, pR, s = 1, age = 0, k = 1) {
    if (age < 0 || k <= 0) return; const r = R(61 + twos(age));
    for (const [p, sd] of [[pL, -1], [pR, 1]]) { if (!p) continue; const [x, y] = p;
      for (let i = 0; i < 7; i++) { const u = ((age * 2.2 + i / 7) % 1), d = (20 + u * 120) * PX * s, rr = (10 + u * 30) * PX * s * (.8 + .4 * r()), px = x + sd * d, py = y - u * 40 * PX * s + (r() - .5) * 8 * PX;
        g.save(); g.globalAlpha = k * (1 - u) * .95; g.fillStyle = '#ffffff'; g.strokeStyle = 'rgba(150,170,200,.9)'; g.lineWidth = 2.5 * PX * s; g.beginPath(); g.arc(px, py, rr, 0, TAU); g.fill(); g.stroke(); g.restore(); }
      brush([[x, y], [x + sd * 30 * PX * s, y - 4 * PX * s], [x + sd * 60 * PX * s, y - 10 * PX * s]], 14 * PX * s * k, 2 * PX, 'rgba(255,255,255,.95)', 7 + twos(age), false); } }
  // ---------------------------------------------------------------- heart_eyes: pink hearts over the pupils (6 frames), a little throb
  function heartEyes(pL, pR, s = 1, age = 0) {
    const kk = pop(age, .2); if (!kk) return; const sz = 26 * PX * s * kk * (1 + .12 * Math.sin(age * 40));
    for (const p of [pL, pR]) { if (!p) continue; const [x, y] = p; g.save(); g.translate(x, y); g.shadowColor = 'rgba(255,80,140,.9)'; g.shadowBlur = 14 * PX;
      g.fillStyle = '#ff4f8b'; g.strokeStyle = INK; g.lineWidth = 3 * PX * s; g.beginPath(); g.moveTo(0, sz * .9); g.bezierCurveTo(-sz * 1.4, -sz * .1, -sz * .6, -sz * 1.2, 0, -sz * .45); g.bezierCurveTo(sz * .6, -sz * 1.2, sz * 1.4, -sz * .1, 0, sz * .9); g.fill(); g.shadowBlur = 0; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(-sz * .38, -sz * .42, sz * .16, sz * .1, -.6, 0, TAU); g.fill(); g.restore(); } }
  // ---------------------------------------------------------------- dust_ghost: a dust cloud in his shape hangs where he stood, then blows apart (blow 0..1)
  function dustGhost(x, y, hgt, age = 0, blow = 0, o = {}) {
    if (age < 0) return; const u = hgt / 10, r = R(o.seed ?? 33), wind = o.wind ?? 1;
    const pts = []; const addBlob = (cx, cy, rad, n) => { for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * rad; pts.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d, (.3 + r() * .35) * u]); } };
    addBlob(x, y - 9.1 * u, .8 * u, 14); addBlob(x, y - 6.4 * u, .9 * u, 12); addBlob(x, y - 4.6 * u, .8 * u, 10);   // head, chest, hips: a figure, not a cloud
    for (const sd of [-1, 1]) { for (let k = 0; k < 6; k++) pts.push([x + sd * (.45 + k * .08) * u, y - (3.9 - k * .75) * u, .42 * u]); for (let k = 0; k < 5; k++) pts.push([x + sd * (1.0 + k * .4) * u, y - (7.2 - k * .55) * u, .38 * u]); }
    g.save(); pts.forEach(([px, py, rr], i) => { const j = R(i * 7 + 3)(), b = clI(blow), dx = b * (60 + j * 160) * PX * wind, dy = -b * (10 + j * 50) * PX, a = (1 - b) * Math.min(1, age * 8) * .78;
      if (a <= 0) return; g.globalAlpha = a; g.fillStyle = j < .5 ? '#c8bfae' : '#ddd4c2'; g.strokeStyle = 'rgba(90,80,70,.7)'; g.lineWidth = 2 * PX; g.beginPath(); g.arc(px + dx, py + dy, rr * (1 + b * .8), 0, TAU); g.fill(); g.stroke(); }); g.restore(); }
  const clI = v => v < 0 ? 0 : v > 1 ? 1 : v;
  // ---------------------------------------------------------------- face_drop: a falling raindrop holding a tiny reflection of her smiling face (c04_s022)
  function faceDrop(x, y, s = 1, k = 1) {
    if (k <= 0) return; const sz = 22 * PX * s; g.save(); g.translate(x, y); g.globalAlpha = k;
    g.beginPath(); g.moveTo(0, -sz * 1.5); g.bezierCurveTo(sz * .5, -sz * .6, sz, 0, sz * .9, sz * .45); g.bezierCurveTo(sz * .75, sz * 1.05, -sz * .75, sz * 1.05, -sz * .9, sz * .45); g.bezierCurveTo(-sz, 0, -sz * .5, -sz * .6, 0, -sz * 1.5); g.closePath();
    const f = g.createRadialGradient(0, sz * .2, 1, 0, sz * .2, sz); f.addColorStop(0, 'rgba(255,240,230,.95)'); f.addColorStop(1, 'rgba(170,200,230,.85)'); g.fillStyle = f; g.fill(); g.lineWidth = 2.4 * PX * s; g.strokeStyle = 'rgba(40,60,90,.85)'; g.stroke();
    g.save(); g.clip(); const u = sz / 30; g.translate(0, sz * .35);   // her face, tiny: dark oval, indigo hair + ponytail, yellow tie, happy closed eyes, smile
    g.fillStyle = '#2d3070'; g.beginPath(); g.ellipse(-2 * u, -11 * u, 18 * u, 14 * u, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(14 * u, -22 * u, 6 * u, 10 * u, .6, 0, TAU); g.fill();
    g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(9 * u, -21 * u, 3.5 * u, 0, TAU); g.fill(); g.fillStyle = '#17161d'; g.beginPath(); g.ellipse(0, 0, 13 * u, 14 * u, 0, 0, TAU); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.6 * u; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * 5 * u, -1 * u, 2.6 * u, PI * 1.1, PI * 1.9); g.stroke(); } g.beginPath(); g.arc(0, 4 * u, 4 * u, .25, PI - .25); g.stroke();
    g.fillStyle = 'rgba(255,120,160,.8)'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 8 * u, 3 * u, 2.6 * u, 1.5 * u, 0, 0, TAU); g.fill(); } g.restore();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-sz * .38, -sz * .2, sz * .13, sz * .28, .3, 0, TAU); g.fill(); g.restore(); }
  // ---------------------------------------------------------------- phone_banner: a chat notification popping beside her phone (c04_s001)
  function phoneBanner(x, y, s = 1, age = 0, from = 'MINA', text = 'where are you going', life = Infinity) {
    const k = pop(age, life); if (!k) return; const ww = 300 * PX * s * k, hh = 66 * PX * s * k; g.save(); g.translate(x, y);
    g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 12 * PX; rrect(-ww / 2, -hh / 2, ww, hh, 16 * PX * s); g.fillStyle = 'rgba(250,250,252,.97)'; g.fill(); g.shadowBlur = 0; g.lineWidth = 3 * PX * s; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#9aa2b4'; g.beginPath(); g.arc(-ww / 2 + 30 * PX * s, 0, 18 * PX * s * k, 0, TAU); g.fill();
    g.fillStyle = '#1e2230'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `700 ${17 * PX * s * k}px ${MONO}`; g.fillText(from, -ww / 2 + 58 * PX * s, -12 * PX * s * k); g.font = `400 ${18 * PX * s * k}px ${MONO}`; g.fillText(text, -ww / 2 + 58 * PX * s, 13 * PX * s * k); g.restore(); }
  return { ready, PX, pop, brush, blushGlow, sweatDrop, pillTag, soulOut, thoughtBubble, pinkSparkles, handprint, speedLines, impactFrame, odometer, freezeDuotone, rewind, rewindPlate, cassette, chalkWrite, markerText, strokeText, star, CLUNK, steamEars, heartEyes, dustGhost, faceDrop, phoneBanner };
}
