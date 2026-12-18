// STUDY (not for the film): the reference channel's 2D+3D technique, rebuilt with our engine.
// Flat vector layers (Canvas 2D) at real depths: back wall, counter row, fridge (foreground), window wall at an angle, real 3D plank floor,
// a 2D Kirito puppet with a glow. A real camera move gives parallax; DOF, haze, light shafts, dust, letterbox, grain and CA finish it.
import * as K from '/core/kit.js'; import { card, rr, fillRR, shadowed, vgrad, rgrad, grain } from '/scenes/lib/flat2d.js'; const { THREE } = K;

const PAL = { wall: '#c39ab4', wallHi: '#dcb9c9', wallLo: '#a77f9c', cab: '#8d4f6c', cabS: '#6f3a55', cabHi: '#a2607f', knob: '#f4dfc4',
  top: '#f0b27a', topS: '#cf8a58', white: '#f3eef5', whiteS: '#c9c0d3', dark: '#3a3044', plant: '#5f8a4e', plantS: '#41653a', pot: '#e07a45', mugA: '#9aa0bd', mugB: '#e8a593',
  floor: '#d98f5b', floorS: '#b86f45', sky: '#c9a2b4', bld: '#b48aa0', bldS: '#96708a', winF: '#f6e7e2', ink: '#160f22' };

export async function build(E) {
  const { scene, camera, G, GLOW, INK, addParticles, addBeams, applyLook, overlay } = E; const r = K.rnd(11);
  INK.on = false; GLOW.thresh = 0.7; GLOW.amount = 0.6; GLOW.tint = K.hex('#ffe0b8'); G.uSunI.value = 0;

  // ---- back wall (z = -1.6): wall, backsplash band, upper cabinets, hood, shelf with mugs and a plant
  const WX = 8, WY = 4.5, WC = [0, 1.6, -1.6], ppm = 300, X = x => (x + WX / 2 - WC[0]) * ppm, Y = y => (WC[1] + WY / 2 - y) * ppm;
  card(scene, WX, WY, (g, W, H) => {
    g.fillStyle = vgrad(g, 0, H, PAL.wallLo, PAL.wall); g.fillRect(0, 0, W, H);
    g.fillStyle = rgrad(g, X(2.4), Y(1.4), 5.5 * ppm, 'rgba(255,214,190,0.55)', 'rgba(255,214,190,0)'); g.fillRect(0, 0, W, H);   // warm window spill
    g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(X(-2.6), Y(1.55), (3.1) * ppm, (0.62) * ppm);                                   // backsplash
    shadowed(g, () => { fillRR(g, X(-2.62), Y(2.62), 1.45 * ppm, 0.88 * ppm, 10, PAL.cab); fillRR(g, X(-1.05), Y(2.62), 0.86 * ppm, 0.52 * ppm, 10, PAL.cab); }, { dy: 16, blur: 22 });
    for (const [x0, w] of [[-2.58, 0.68], [-1.88, 0.68]]) { fillRR(g, X(x0), Y(2.58), w * ppm, 0.8 * ppm, 8, PAL.cabHi); fillRR(g, X(x0) + 6, Y(2.58) + 6, w * ppm - 12, 0.8 * ppm - 12, 6, PAL.cab); }
    for (const x of [-2.0, -1.78]) { g.fillStyle = PAL.knob; g.beginPath(); g.arc(X(x), Y(1.98), 13, 0, 7); g.fill(); }
    g.fillStyle = PAL.cabS; g.fillRect(X(-1.05), Y(2.1), 0.86 * ppm, 0.06 * ppm); g.fillStyle = PAL.knob; g.beginPath(); g.arc(X(-0.62), Y(2.4), 13, 0, 7); g.fill();
    // shelf + mugs + plant
    shadowed(g, () => fillRR(g, X(0.12), Y(1.72), 0.78 * ppm, 0.36 * ppm, 6, PAL.cabS), { dy: 12 });
    fillRR(g, X(0.16), Y(1.68), 0.7 * ppm, 0.28 * ppm, 4, '#4a2a3e');
    for (const [x, c] of [[0.25, PAL.mugA], [0.48, PAL.mugB]]) { fillRR(g, X(x), Y(1.62), 0.16 * ppm, 0.2 * ppm, 8, c); g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); g.arc(X(x + 0.18), Y(1.52), 16, -1.3, 1.3); g.stroke(); }
    shadowed(g, () => { g.fillStyle = PAL.pot; g.beginPath(); g.moveTo(X(0.42), Y(1.74)); g.lineTo(X(0.74), Y(1.74)); g.lineTo(X(0.7), Y(1.98)); g.lineTo(X(0.46), Y(1.98)); g.fill(); });
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; g.fillStyle = i % 2 ? PAL.plant : PAL.plantS; g.beginPath(); g.ellipse(X(0.58) + Math.sin(a) * 30, Y(2.12) - Math.cos(a) * 22, 15, 55, a, 0, 7); g.fill(); }
    fillRR(g, X(0.2), Y(1.96), 0.18 * ppm, 0.2 * ppm, 8, PAL.mugA);
    grain(g, W, H, 0.03, 3);
  }, { pos: WC, ppm });

  // ---- counter row (z = -1.25): left counter + kettle + board, stove + pan, right counter
  const CC = [-1.0, 0.78, -1.25], CW = 3.4, CH = 1.6, cx = x => (x - CC[0] + CW / 2) * 300, cy = y => (CC[1] + CH / 2 - y) * 300;
  const counter = card(scene, CW, CH, (g) => {
    const s = 300;
    shadowed(g, () => { fillRR(g, cx(-2.62), cy(0.92), 1.6 * s, 0.84 * s, 10, PAL.cab); fillRR(g, cx(-0.32), cy(0.92), 0.95 * s, 0.84 * s, 10, PAL.cab); }, { dy: 14, blur: 26 });
    for (const [x0, w] of [[-2.58, 0.74], [-1.82, 0.74], [-0.28, 0.42], [0.16, 0.42]]) { fillRR(g, cx(x0), cy(0.82), w * s, 0.7 * s, 8, PAL.cabHi); fillRR(g, cx(x0) + 5, cy(0.82) + 5, w * s - 10, 0.7 * s - 10, 6, PAL.cab); }
    for (const x of [-2.12, -1.95, -0.06, 0.38]) { g.fillStyle = PAL.knob; g.beginPath(); g.arc(cx(x), cy(0.66), 12, 0, 7); g.fill(); }
    // worktops: front edge + a sliver of top surface (the drawn perspective)
    for (const [x0, w] of [[-2.66, 1.66], [-0.36, 1.02]]) { fillRR(g, cx(x0), cy(0.98), w * s, 0.08 * s, 6, PAL.top); g.fillStyle = PAL.topS; g.fillRect(cx(x0), cy(0.92), w * s, 6); }
    // stove
    shadowed(g, () => fillRR(g, cx(-1.0), cy(0.96), 0.68 * s, 0.9 * s, 10, PAL.white), { dy: 14 });
    fillRR(g, cx(-0.98), cy(1.0), 0.64 * s, 0.07 * s, 8, PAL.whiteS);
    for (let i = 0; i < 3; i++) { g.fillStyle = PAL.dark; g.beginPath(); g.arc(cx(-0.86 + i * 0.2), cy(0.86), 17, 0, 7); g.fill(); g.fillStyle = PAL.whiteS; g.beginPath(); g.arc(cx(-0.86 + i * 0.2), cy(0.86), 8, 0, 7); g.fill(); }
    fillRR(g, cx(-0.92), cy(0.73), 0.52 * s, 0.05 * s, 8, PAL.whiteS); fillRR(g, cx(-0.9), cy(0.62), 0.48 * s, 0.42 * s, 10, PAL.dark);
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(cx(-0.88), cy(0.6)); g.lineTo(cx(-0.7), cy(0.6)); g.lineTo(cx(-0.86), cy(0.3)); g.fill();
    // pan on the stove
    fillRR(g, cx(-0.95), cy(1.06), 0.42 * s, 0.07 * s, 10, PAL.dark); fillRR(g, cx(-0.55), cy(1.045), 0.34 * s, 0.03 * s, 6, '#2a2232');
    // kettle + cutting board
    shadowed(g, () => { g.fillStyle = PAL.white; rr(g, cx(-1.62), cy(1.3), 0.3 * s, 0.32 * s, 26); g.fill(); });
    g.fillStyle = PAL.whiteS; g.fillRect(cx(-1.62), cy(1.0) - 12, 0.3 * s, 12); g.strokeStyle = '#5a5066'; g.lineWidth = 14; g.beginPath(); g.moveTo(cx(-1.33), cy(1.24)); g.quadraticCurveTo(cx(-1.22), cy(1.16), cx(-1.33), cy(1.05)); g.stroke();
    g.fillStyle = '#8e86a0'; rr(g, cx(-1.5), cy(1.36), 0.08 * s, 0.06 * s, 8); g.fill(); fillRR(g, cx(-1.47), cy(1.22), 0.05 * s, 0.13 * s, 8, '#b7aec7');
    g.fillStyle = PAL.white; g.beginPath(); g.moveTo(cx(-1.62), cy(1.22)); g.lineTo(cx(-1.72), cy(1.26)); g.lineTo(cx(-1.62), cy(1.12)); g.fill();
    shadowed(g, () => fillRR(g, cx(-2.45), cy(1.03), 0.62 * s, 0.05 * s, 6, '#e0995e'), { dy: 6, blur: 8 }); fillRR(g, cx(-2.55), cy(1.025), 0.12 * s, 0.04 * s, 6, '#e0995e');
    grain(g, 1020, 480, 0.03, 4);
  }, { pos: CC, ppm: 300 });

  // ---- fridge (foreground left, z = -0.55): blurs by depth of field
  card(scene, 0.9, 2.0, (g, W, H) => {
    shadowed(g, () => fillRR(g, 6, 6, W - 12, H - 12, 34, '#c7d6dc'), { dx: 10, dy: 0, blur: 30 });
    fillRR(g, 6, 6, W - 40, H - 12, 34, '#dde8ec'); g.fillStyle = '#a9bac2'; g.fillRect(6, H * 0.36, W - 12, 8);
    for (const y of [0.22, 0.52]) fillRR(g, W - 80, H * y, 22, 120, 10, '#56506a');
  }, { pos: [-2.75, 0.95, -0.55] });

  // ---- window wall at an angle (a real 3D plane carrying 2D art)
  const ww = card(scene, 3.4, 4.5, (g, W, H) => {
    const s = 300; g.fillStyle = vgrad(g, 0, H, '#b98ea8', '#caa3bb'); g.fillRect(0, 0, W, H);
    const x0 = 0.95 * s, y0 = 1.55 * s, w = 1.3 * s, h = 1.35 * s;
    g.fillStyle = vgrad(g, y0, y0 + h, '#e7b8a8', '#f5d6c3'); g.fillRect(x0, y0, w, h);
    g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
    for (let i = 0; i < 4; i++) { const bx = x0 - 10 + i * w / 3.4, bh = h * (0.42 + 0.14 * (i % 3)); g.fillStyle = i % 2 ? PAL.bld : PAL.bldS; g.fillRect(bx, y0 + h - bh, w / 3.6, bh);
      for (let a = 0; a < 2; a++) for (let b = 0; b < 4; b++) { g.fillStyle = (a + b + i) % 4 ? '#dcbfca' : '#fff0d6'; g.fillRect(bx + 16 + a * 40, y0 + h - bh + 18 + b * 44, 16, 24); } }
    g.fillStyle = '#6d5a5a'; g.fillRect(x0 + w * 0.62, y0 + h * 0.8, 10, h * 0.2); g.fillStyle = '#7f9a6c'; g.beginPath(); g.ellipse(x0 + w * 0.63, y0 + h * 0.74, 44, 56, 0, 0, 7); g.fill(); g.restore();
    g.strokeStyle = PAL.winF; g.lineWidth = 26; g.strokeRect(x0, y0, w, h); g.lineWidth = 18; g.beginPath(); g.moveTo(x0, y0 + h * 0.48); g.lineTo(x0 + w, y0 + h * 0.48); g.stroke();
    shadowed(g, () => fillRR(g, x0 - 40, y0 + h + 6, w + 80, 34, 8, PAL.winF), { dy: 14 });
    g.fillStyle = 'rgba(255,250,245,0.55)'; for (let i = 0; i < 4; i++) fillRR(g, x0 + w - 60 + i * 22, y0 - 30, 26, h + 40, 12, `rgba(255,246,240,${0.35 + 0.1 * i})`);
    grain(g, W, H, 0.03, 5);
  }, { pos: [2.25, 1.6, -0.25], rot: [0, -1.05, 0], ppm: 300 });

  // ---- floor: a REAL plane in perspective with drawn planks and a window light patch
  const fl = card(scene, 9, 5.5, (g, W, H) => {
    g.fillStyle = PAL.floor; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? 'rgba(120,50,30,0.10)' : 'rgba(255,220,180,0.06)'; g.fillRect(i * W / 40, 0, W / 40 - 3, H); }
    g.fillStyle = 'rgba(110,45,30,0.35)'; for (let i = 0; i <= 40; i++) g.fillRect(i * W / 40 - 2, 0, 3, H);
    g.fillStyle = rgrad(g, W * 0.7, H * 0.45, W * 0.28, 'rgba(255,236,205,0.55)', 'rgba(255,236,205,0)'); g.fillRect(0, 0, W, H);
    g.fillStyle = vgrad(g, 0, H * 0.25, 'rgba(70,30,50,0.45)', 'rgba(70,30,50,0)'); g.fillRect(0, 0, W, H * 0.25);   // contact shadow under the counters
    grain(g, W, H, 0.035, 6);
  }, { pos: [0, 0.0, 1.15], rot: [-Math.PI / 2, 0, 0], ppm: 200 });

  // ---- Kirito as a 2D puppet (our hero, drawn in the channel's flat technique): head, body and shorts on one card
  const KH = 1.95, KW = 1.1, kppm = 420, kc = [0.95, KH / 2, -0.35];
  let blink = 0, look = 0;
  const drawK = (g, W, H) => {
    const s = kppm, cxk = W / 2, O = PAL.ink, LW = 10; g.lineJoin = 'round'; g.lineCap = 'round';
    const stroke = (fill) => { g.fillStyle = fill; g.fill(); g.strokeStyle = O; g.lineWidth = LW; g.stroke(); };
    // legs
    for (const sd of [-1, 1]) { g.beginPath(); rr(g, cxk + sd * 0.11 * s - 0.075 * s, 1.05 * s, 0.15 * s, 0.82 * s, 0.07 * s); stroke('#2c2340');
      g.beginPath(); g.ellipse(cxk + sd * 0.13 * s, 1.88 * s, 0.11 * s, 0.05 * s, 0, 0, 7); stroke('#2c2340'); }
    // shorts + belt
    g.beginPath(); g.moveTo(cxk - 0.27 * s, 0.98 * s); g.lineTo(cxk + 0.27 * s, 0.98 * s); g.lineTo(cxk + 0.3 * s, 1.36 * s); g.lineTo(cxk + 0.02 * s, 1.36 * s); g.lineTo(cxk, 1.2 * s); g.lineTo(cxk - 0.02 * s, 1.36 * s); g.lineTo(cxk - 0.3 * s, 1.36 * s); g.closePath(); stroke('#5b4030');
    g.beginPath(); rr(g, cxk - 0.28 * s, 0.94 * s, 0.56 * s, 0.07 * s, 10); stroke('#7d43c8'); g.beginPath(); g.arc(cxk, 0.975 * s, 0.03 * s, 0, 7); g.strokeStyle = '#f0c45a'; g.lineWidth = 7; g.stroke();
    // arms (behind torso edges)
    for (const sd of [-1, 1]) { g.save(); g.translate(cxk + sd * 0.33 * s, 0.5 * s); g.rotate(-sd * 0.1); g.beginPath(); rr(g, -0.055 * s, 0, 0.11 * s, 0.6 * s, 0.055 * s); stroke('#2c2340'); g.beginPath(); g.ellipse(-sd * 0.01 * s, 0.035 * s, 0.085 * s, 0.07 * s, 0, 0, 7); stroke('#2f2645');
      g.fillStyle = 'rgba(190,170,240,0.35)'; rr(g, -0.035 * s * sd - 0.012 * s, 0.06 * s, 0.025 * s, 0.4 * s, 0.012 * s); g.fill();   // glossy strip
      g.beginPath(); g.ellipse(0, 0.64 * s, 0.06 * s, 0.07 * s, 0, 0, 7); stroke('#2c2340'); g.restore(); }
    // torso: V-shape with pec and ab lines
    g.beginPath(); g.moveTo(cxk - 0.07 * s, 0.43 * s); g.quadraticCurveTo(cxk - 0.3 * s, 0.44 * s, cxk - 0.33 * s, 0.53 * s); g.quadraticCurveTo(cxk - 0.31 * s, 0.68 * s, cxk - 0.2 * s, 0.78 * s); g.lineTo(cxk - 0.22 * s, 0.98 * s);
    g.lineTo(cxk + 0.22 * s, 0.98 * s); g.lineTo(cxk + 0.2 * s, 0.78 * s); g.quadraticCurveTo(cxk + 0.31 * s, 0.68 * s, cxk + 0.33 * s, 0.53 * s); g.quadraticCurveTo(cxk + 0.3 * s, 0.44 * s, cxk + 0.07 * s, 0.43 * s); g.closePath(); stroke('#2f2645');
    g.strokeStyle = 'rgba(150,130,210,0.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(cxk - 0.2 * s, 0.62 * s); g.quadraticCurveTo(cxk - 0.08 * s, 0.68 * s, cxk, 0.62 * s); g.quadraticCurveTo(cxk + 0.08 * s, 0.68 * s, cxk + 0.2 * s, 0.62 * s); g.stroke();
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cxk - 0.08 * s, (0.74 + i * 0.07) * s); g.lineTo(cxk + 0.08 * s, (0.74 + i * 0.07) * s); g.stroke(); } g.beginPath(); g.moveTo(cxk, 0.69 * s); g.lineTo(cxk, 0.92 * s); g.stroke();
    // neck + head
    g.beginPath(); rr(g, cxk - 0.06 * s, 0.36 * s, 0.12 * s, 0.1 * s, 6); stroke('#2c2340');
    const hy = 0.215 * s, hr = 0.205 * s; g.beginPath(); g.arc(cxk, hy, hr, 0, 7); g.fillStyle = rgrad(g, cxk - 0.08 * s, hy - 0.09 * s, hr * 1.3, '#4a3e68', '#2a2140'); g.fill(); g.strokeStyle = O; g.lineWidth = LW; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.ellipse(cxk - 0.09 * s, hy - 0.11 * s, 0.05 * s, 0.025 * s, -0.6, 0, 7); g.fill();
    // bolt (upper left), eyes (white almonds with a flat, level top), pupils
    g.fillStyle = '#f6f1f8'; g.beginPath(); [[-.3, -.78], [-.58, -.5], [-.43, -.5], [-.66, -.26], [-.32, -.58], [-.47, -.58], [-.18, -.8]].forEach(([x, y], k) => { const px = cxk + x * hr * 0.9, py = hy + y * hr * 0.9; k ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); g.fill();
    for (const sd of [-1, 1]) { const ex = cxk + sd * 0.075 * s + look * 0.012 * s, ey = hy + 0.02 * s, ew = 0.055 * s, eh = 0.05 * s * (1 - blink);
      g.fillStyle = '#f6f1f8'; g.beginPath(); g.moveTo(ex - ew, ey - eh * 0.3); g.lineTo(ex + ew, ey - eh * 0.3); g.bezierCurveTo(ex + ew, ey + eh * 0.9, ex - ew, ey + eh * 0.9, ex - ew, ey - eh * 0.3); g.fill();
      if (blink < 0.6) { g.fillStyle = '#120c1a'; g.beginPath(); g.arc(ex + 0.006 * s + look * 0.016 * s, ey + eh * 0.12, 0.021 * s, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 0.013 * s + look * 0.016 * s, ey - eh * 0.02, 0.007 * s, 0, 7); g.fill(); } }
    g.strokeStyle = '#f6f1f8'; g.lineWidth = 5; g.beginPath(); g.moveTo(cxk - 0.02 * s, hy + 0.13 * s); g.quadraticCurveTo(cxk + 0.01 * s, hy + 0.15 * s, cxk + 0.035 * s, hy + 0.125 * s); g.stroke();
  };
  const kir = card(scene, KW, KH, drawK, { pos: kc, ppm: kppm });
  // warm glow around his silhouette (overlay, additive): blurred silhouette minus the silhouette
  card(overlay, KW + 0.5, KH + 0.5, (g, W, H) => { g.save(); g.translate(0.25 * kppm * 0.6, 0.25 * kppm * 0.6); g.scale(0.6, 0.6);
    g.shadowColor = 'rgba(255,200,140,0.95)'; g.shadowBlur = 40; drawK(g, KW * kppm, KH * kppm); g.restore();
    g.globalCompositeOperation = 'destination-out'; g.save(); g.translate(0.25 * kppm * 0.6, 0.25 * kppm * 0.6); g.scale(0.6, 0.6); drawK(g, KW * kppm, KH * kppm); g.restore(); },
    { pos: [kc[0], kc[1], kc[2] + 0.01], ppm: kppm * 0.6, overlay: true, opacity: 0.5 });

  // ---- light: shafts from the window across the room, dust in them
  addBeams([{ from: [2.15, 2.1, -0.9], to: [0.3, 0.0, 0.9], r0: 0.5, r1: 1.4 }, { from: [2.3, 1.9, 0.2], to: [0.6, 0.0, 2.0], r0: 0.4, r1: 1.1 }], { col: '#ffe2c4', intensity: 0.22 });
  const ND = 120, DU = addParticles(ND, { col: '#fff0d0', soft: 1, additive: true }), du = [];
  for (let i = 0; i < ND; i++) du.push([-0.5 + r() * 3.0, 0.2 + r() * 2.2, -1 + r() * 2.5, r() * 6.28, 0.004 + r() * 0.006]);

  applyLook('warm', { bars: 0.063, ca: 2.2, grain: 0.04, vig: 0.32, haze: 0.06, hazeNear: 3, hazeFar: 12, rim: 0, soft: 0, dofRange: 0.12, dofAmt: 5, focusUV: [0.62, 0.62], bloomWide: 0.35 });
  const L = E.LOOK, hp = new THREE.Vector3();

  return { frames: 90, update(f) {
    const t = f / 30, e = K.ease(f / 89); G.uTime.value = t;
    // puppet acting: breathing squash, a blink, eyes slide toward the window
    const nb = f >= 40 && f <= 44 ? [0.5, 1, 1, 0.5, 0][f - 40] : 0, nl = K.ease((f - 50) / 14);
    if (nb !== blink || nl !== look) { blink = nb; look = nl; kir.userData.redraw(drawK); }
    kir.scale.set(1, 1 + 0.006 * Math.sin(t * 2.2), 1); kir.position.y = kc[1] * kir.scale.y;
    // camera: slow truck right + push in (parallax between the layers)
    camera.fov = K.lerp(34, 31, e); camera.updateProjectionMatrix();
    camera.position.set(K.lerp(-0.25, 0.2, e), 1.22, K.lerp(4.3, 3.9, e)); camera.lookAt(K.lerp(0.05, 0.3, e), 1.05, -1.0); camera.updateMatrixWorld();
    hp.set(kc[0], 1.72, kc[2]).project(camera); L.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
    for (let i = 0; i < ND; i++) { const q = du[i]; DU.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[3]) * 0.1; DU.pos[i * 3 + 1] = q[1] + ((t * 0.04 + q[3]) % 0.3); DU.pos[i * 3 + 2] = q[2]; DU.size[i] = q[4]; DU.alpha[i] = 0.4 + 0.3 * Math.sin(t * 1.4 + q[3] * 3); }
    DU.commit();
  } };
}
