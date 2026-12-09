// SET (library, bx-sets): doctor_office. An eye clinic exam room, morning of the fight (c01_s008, c09, c10).
// Bible: an eye chart, a penlight, a plant, a red fire extinguisher, a doorway; soft daylight.
// Room 4.2 m (x) by 5 m (z), 2.7 m high. Floor y = 0. The patient chair faces the chart wall (-z); the doorway is behind it (+z wall),
// opening onto a bright corridor (Nana stands there, backlit); the window is on the left (-x) wall: soft cool daylight, venetian blinds,
// a city outside on its own card (parallax). Right (+x) wall: desk, monitor, wall calendar, the fire extinguisher by the chart wall.
// Real-world construction: Snellen chart in a lightbox (lines 20/200 ... 20/20, the red 20/40 line is P E C F D), vinyl floor tiles,
// a hydraulic exam chair with a headrest, an ophthalmic stand arm, a wheeled stool, a cotton-wool jar, a sharps box, a sink.
// A.saturate({ plant: 1, extinguisher: 1, '*': 0 }) repaints parts in colour or grey: the colours return one by one in c10_s014.
import * as K from '/core/kit.js'; import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js';
import { layer, person as litPerson, RIM, billboards, glow, dust, crispLook, FONT, scaleHex } from '/scenes/lib/set_kit.js'; const { THREE } = K;
import { scratches, grime, bolt, tape as gaffer } from '/scenes/lib/set_detail.js';

export const ROOM = { X: 2.1, Z0: -2.5, Z1: 2.5, H: 2.7, DOOR: [0.25, 1.25], DOOR_H: 2.1, WIN: [-1.1, 1.0, 0.85, 2.25] };   // WIN: z0, z1, y0, y1 on the -x wall
const { X, Z0, Z1, H } = ROOM, R = K.rnd;
const WALL = '#dfe5e1', WALL_S = '#b8c2c0', TRIM = '#9aa6a8';

function snellen(g, W, Hh, m) {   // the chart face, a backlit translucent panel
  g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, W, Hh);
  const lines = [['E', '20/200'], ['F P', '20/100'], ['T O Z', '20/70'], ['L P E D', '20/50'], ['P E C F D', '20/40'], ['E D F C Z P', '20/30'], ['F E L O P Z D', '20/25'], ['D E F P O T E C', '20/20']];
  let y = 0.07 * m; const sizes = [0.16, 0.085, 0.06, 0.045, 0.036, 0.028, 0.022, 0.017];
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  lines.forEach(([t, l], i) => { const sz = sizes[i] * m; y += sz * 1.25 + 0.01 * m; g.fillStyle = '#111'; g.font = `700 ${sz}px "Liberation Serif", "DejaVu Serif", serif`; g.fillText(t.split(' ').join('  '), W / 2, y);
    g.font = `500 ${0.012 * m}px "Liberation Sans", sans-serif`; g.fillStyle = '#555'; g.textAlign = 'left'; g.fillText(l, 0.02 * m, y); g.textAlign = 'right'; g.fillText(String(i + 1), W - 0.02 * m, y); g.textAlign = 'center';
    if (i === 4) { g.fillStyle = '#c81e2a'; g.fillRect(0.06 * m, y + 0.007 * m, W - 0.12 * m, 0.004 * m); } if (i === 6) { g.fillStyle = '#2a8a3a'; g.fillRect(0.06 * m, y + 0.006 * m, W - 0.12 * m, 0.004 * m); } });
}

/** doctorOffice(E, o) -> {ROOM, anchors, person, update(t), saturate(map), calendar(fn), parts, bb}. o.daylight 0..1 (default 1), o.door ('open') */
export function doctorOffice(E, o = {}) {
  const { scene, camera, GLOW, INK, SKY } = E, bb = billboards(), parts = {}, sat = { '*': 1 };
  INK.on = false; SKY.top = K.hex('#cfe0f4'); SKY.hor = K.hex('#eef2f6'); SKY.cover = 0;
  GLOW.thresh = 0.9; GLOW.amount = 0.4; GLOW.tint = K.hex('#ffffff');
  crispLook(E, { vig: 0.22, contrast: 1.06, sat: 1.04, shdTint: '#5a6aa0', hiTint: '#fff6ea', split: 0.05, dofAmt: 6, dofRange: 0.3 });
  // every part is registered so it can be repainted in grey or colour
  const mk = (name, w, h, draw, opts) => { const fn = (g, W, Hh, ppm) => { const k = sat[name] ?? sat['*']; g.filter = k >= 0.999 ? 'none' : `saturate(${k})`; draw(g, W, Hh, ppm); g.filter = 'none'; };
    const c = card(scene, w, h, fn, opts); (parts[name] = parts[name] || []).push([c, fn]); return c; };
  // wall with holes (cut-outs are transparent: cards discard alpha < 0.5)
  // light: lt = [a0, a1] brightness at canvas left/right (the window on -x lights the room from the left)
  const wall = (name, w, hh, pos, rot, holes, paint, ppm = 150, lt = [0, 0]) => mk(name, w, hh, (g, W, Hh) => { const m = W / w;
    g.fillStyle = vgrad(g, 0, Hh, '#e8ede9', WALL_S); g.fillRect(0, 0, W, Hh);
    const r = R(w * 13 | 0); for (let i = 0; i < W * Hh / 400; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(60,70,80,0.04)'; g.fillRect(r() * W, r() * Hh, 2, 2); }
    g.fillStyle = TRIM; g.fillRect(0, Hh - 0.1 * m, W, 0.1 * m); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, Hh - 0.1 * m, W, 3);       // skirting
    g.fillStyle = '#c8d0cc'; g.fillRect(0, Hh - 0.92 * m, W, 0.05 * m); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0, Hh - 0.92 * m, W, 2);   // dado rail (chair guard)
    if (paint) paint(g, W, Hh, m);
    { const gr = g.createLinearGradient(0, 0, W, 0), c = a => a >= 0 ? `rgba(255,252,244,${a})` : `rgba(40,50,70,${-a})`; gr.addColorStop(0, c(lt[0])); gr.addColorStop(1, c(lt[1])); g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
      g.fillStyle = vgrad(g, 0, Hh, 'rgba(40,50,70,0.08)', 'rgba(40,50,70,0)'); g.fillRect(0, 0, W, Hh * 0.3); }
    g.fillStyle = '#000'; g.globalCompositeOperation = 'destination-out'; for (const [u0, u1, v0, v1] of holes || []) g.fillRect(u0 * m, Hh - v1 * m, (u1 - u0) * m, (v1 - v0) * m); g.globalCompositeOperation = 'source-over';
    for (const [u0, u1, v0, v1] of holes || []) { g.strokeStyle = '#eef2f0'; g.lineWidth = 0.06 * m; g.strokeRect(u0 * m - 0.03 * m, Hh - v1 * m - 0.03 * m, (u1 - u0) * m + 0.06 * m, (v1 - v0) * m + (v0 > 0.01 ? 0.06 : 0.03) * m); } },
    { pos, rot, ppm });

  // ---- floor: speckled vinyl tiles, a sheen from the window
  mk('floor', 2 * X, Z1 - Z0, (g, W, Hh) => { const m = W / (2 * X), r = R(3); g.fillStyle = '#c9cdd2'; g.fillRect(0, 0, W, Hh);
    for (let x = 0; x < 2 * X; x += 0.3) for (let z = 0; z < Z1 - Z0; z += 0.3) { g.fillStyle = scaleHex((x / 0.3 + z / 0.3) % 2 < 1 ? '#cfd3d8' : '#c3c8ce', 0.97 + r() * 0.06); g.fillRect(x * m + 1, z * m + 1, 0.3 * m - 2, 0.3 * m - 2); }
    for (let i = 0; i < W * Hh / 60; i++) { g.fillStyle = ['rgba(80,90,110,0.35)', 'rgba(255,255,255,0.5)', 'rgba(120,130,90,0.3)'][i % 3]; g.fillRect(r() * W, r() * Hh, 2, 2); }
    g.fillStyle = rgrad(g, 0.5 * m, (0 - Z0) * m, 2.4 * m, 'rgba(255,255,255,0.45)', 'rgba(255,255,255,0)'); g.fillRect(0, 0, W, Hh);
    g.fillStyle = 'rgba(30,40,60,0.18)'; g.beginPath(); g.ellipse((X + 0.05) * m, (0.35 - Z0) * m, 0.45 * m, 0.3 * m, 0, 0, 7); g.fill();   // worn spot under the chair
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(20,20,28,${0.15 + r() * 0.3})`; g.lineWidth = (0.004 + r() * 0.008) * m; const cx = (X + 0.6 + (r() - 0.5) * 1.2) * m, cz = (0.9 - Z0 + (r() - 0.5) * 1.0) * m, a = r() * 6.28; g.beginPath(); g.arc(cx, cz, (0.05 + r() * 0.25) * m, a, a + 0.5 + r()); g.stroke(); }   // caster arcs from the stool, heel marks
    g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 1.5; for (let x = 0; x < 2 * X; x += 0.3) { g.beginPath(); g.moveTo(x * m, 0); g.lineTo(x * m, Hh); g.stroke(); } for (let z = 0; z < Z1 - Z0; z += 0.3) { g.beginPath(); g.moveTo(0, z * m); g.lineTo(W, z * m); g.stroke(); }   // tile joints, dirt in them
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { g.fillStyle = rgrad(g, a * W, b * Hh, 0.6 * m, 'rgba(90,85,70,0.35)', 'rgba(90,85,70,0)'); g.fillRect(0, 0, W, Hh); }   // dust in the corners
    g.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(r() * W, r() * Hh, (0.2 + r() * 0.5) * m, (0.05 + r() * 0.1) * m, r() * 3, 0, 7); g.fill(); } },   // wax sheen
    { pos: [0, 0, (Z0 + Z1) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 180 });
  // ---- ceiling with two flat LED panels (off in daylight scenes, the window does the work) and a smoke detector
  mk('ceiling', 2 * X, Z1 - Z0, (g, W, Hh) => { const m = W / (2 * X); g.fillStyle = '#e6e8ea'; g.fillRect(0, 0, W, Hh); g.strokeStyle = 'rgba(120,130,140,0.4)'; g.lineWidth = 2; for (let x = 0; x < 2 * X; x += 0.6) { g.beginPath(); g.moveTo(x * m, 0); g.lineTo(x * m, Hh); g.stroke(); } for (let z = 0; z < Z1 - Z0; z += 0.6) { g.beginPath(); g.moveTo(0, z * m); g.lineTo(W, z * m); g.stroke(); }
    for (const z of [1.2, 3.0]) { g.fillStyle = '#f4f7fa'; g.fillRect((X - 0.6) * m, z * m, 1.2 * m, 0.6 * m); g.strokeStyle = '#a8b0b8'; g.strokeRect((X - 0.6) * m, z * m, 1.2 * m, 0.6 * m); } g.fillStyle = '#fafafa'; g.beginPath(); g.arc((X + 0.9) * m, 2.2 * m, 0.07 * m, 0, 7); g.fill(); },
    { pos: [0, H, (Z0 + Z1) / 2], rot: [Math.PI / 2, 0, 0], ppm: 60 });

  // ---- chart wall (-z): the lightbox eye chart, a small poster of the eye, a clock; the plant in the corner
  const CH = [0, 1.45], CW = 0.62, CHH = 0.95;
  wall('wall_chart', 2 * X, H, [0, H / 2, Z0], [0, 0, 0], [], (g, W, Hh, m) => { const P = (x, y) => [(x + X) * m, Hh - y * m];
    // clock
    { const [cx, cy] = P(1.3, 2.1), rr = 0.15 * m; g.fillStyle = '#2a2e36'; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); g.fillStyle = '#fbfbfb'; g.beginPath(); g.arc(cx, cy, rr * 0.88, 0, 7); g.fill();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.fillStyle = '#222'; g.fillRect(cx + Math.cos(a) * rr * 0.75 - 2, cy + Math.sin(a) * rr * 0.75 - 2, 4, 4); }
      g.strokeStyle = '#111'; g.lineWidth = 0.012 * m; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(-2.1) * rr * 0.5, cy + Math.sin(-2.1) * rr * 0.5); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(-1.4) * rr * 0.72, cy + Math.sin(-1.4) * rr * 0.72); g.stroke(); }
    // anatomy-of-the-eye poster, framed
    { const [x0, y0] = P(-1.45, 2.0); g.fillStyle = '#3a3e46'; g.fillRect(x0 - 4, y0 - 4, 0.5 * m + 8, 0.66 * m + 8); g.fillStyle = '#f5f2ea'; g.fillRect(x0, y0, 0.5 * m, 0.66 * m);
      g.fillStyle = '#f0d8d0'; g.beginPath(); g.ellipse(x0 + 0.25 * m, y0 + 0.3 * m, 0.17 * m, 0.17 * m, 0, 0, 7); g.fill(); g.fillStyle = '#3a6ab0'; g.beginPath(); g.arc(x0 + 0.16 * m, y0 + 0.3 * m, 0.06 * m, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x0 + 0.155 * m, y0 + 0.3 * m, 0.03 * m, 0, 7); g.fill();
      g.strokeStyle = '#c8686a'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(x0 + 0.4 * m, y0 + (0.22 + i * 0.03) * m); g.lineTo(x0 + 0.47 * m, y0 + (0.2 + i * 0.04) * m); g.stroke(); }
      g.fillStyle = '#333'; g.font = FONT(0.035 * m, 800); g.textAlign = 'center'; g.fillText('THE HUMAN EYE', x0 + 0.25 * m, y0 + 0.07 * m); g.fillStyle = 'rgba(60,60,60,0.5)'; for (let i = 0; i < 5; i++) g.fillRect(x0 + 0.05 * m, y0 + (0.52 + i * 0.025) * m, 0.4 * m, 3); }
    // wall shadow of the lightbox
    { const [x0, y0] = P(CH[0] - CW / 2 - 0.02, CH[1] + CHH / 2 + 0.02); g.fillStyle = 'rgba(40,50,60,0.18)'; g.fillRect(x0 + 0.03 * m, y0 + 0.04 * m, (CW + 0.06) * m, (CHH + 0.06) * m); } }, 140, [0.3, -0.22]);
  mk('chart', CW + 0.06, CHH + 0.06, (g, W, Hh) => { const m = W / (CW + 0.06); g.fillStyle = '#e6e8ec'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#9aa0aa'; g.fillRect(0, Hh - 0.02 * m, W, 0.02 * m); g.save(); g.translate(0.03 * m, 0.03 * m); snellen(g, CW * m, CHH * m, m); g.restore(); },
    { pos: [CH[0], CH[1], Z0 + 0.04], ppm: 1600 });
  const chartGlow = glow(E, [CH[0], CH[1], Z0 + 0.06], 1.6, { col: [235, 244, 255], core: 0.18, opacity: 0.5 });
  // plant: a fiddle-leaf fig in a white pot, in the corner between the chart wall and the window wall
  const plant = mk('plant', 0.8, 1.35, (g, W, Hh) => { const m = W / 0.8, r = R(14);
    g.fillStyle = vgrad(g, Hh - 0.35 * m, Hh, '#f4f4f2', '#b8bcc2'); g.beginPath(); g.moveTo(0.24 * m, Hh - 0.36 * m); g.lineTo(0.56 * m, Hh - 0.36 * m); g.lineTo(0.52 * m, Hh); g.lineTo(0.28 * m, Hh); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(0.27 * m, Hh - 0.34 * m, 0.03 * m, 0.32 * m);
    g.fillStyle = '#4a3424'; g.fillRect(0.25 * m, Hh - 0.37 * m, 0.3 * m, 0.03 * m);
    g.strokeStyle = '#5a4430'; g.lineWidth = 0.018 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.4 * m, Hh - 0.36 * m); g.bezierCurveTo(0.38 * m, Hh - 0.7 * m, 0.44 * m, Hh - 0.9 * m, 0.4 * m, 0.1 * m); g.stroke();
    for (let i = 0; i < 17; i++) { const t = i / 16, sx = 0.4 * m + Math.sin(t * 9) * 0.02 * m, sy = Hh - 0.45 * m - t * (Hh - 0.55 * m), sd = i % 2 ? 1 : -1, a = sd * (0.6 + r() * 0.5) - Math.PI / 2, L = (0.17 + r() * 0.08) * m * (1 - t * 0.3);
      g.save(); g.translate(sx, sy); g.rotate(a + Math.PI / 2); const lx = 0, ly = -L;
      g.fillStyle = i % 3 ? '#2f7a3a' : '#3c9446'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-L * 0.55, -L * 0.25, -L * 0.45, -L * 0.95, lx, ly); g.bezierCurveTo(L * 0.5, -L * 0.95, L * 0.55, -L * 0.25, 0, 0); g.fill();
      g.strokeStyle = 'rgba(200,240,190,0.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(lx, ly * 0.95); g.stroke(); g.fillStyle = 'rgba(230,255,220,0.35)'; g.beginPath(); g.ellipse(-L * 0.18, -L * 0.55, L * 0.12, L * 0.3, 0.2, 0, 7); g.fill(); g.restore(); } },
    { pos: [-X + 0.45, 1.35 / 2, Z0 + 0.45], ppm: 700 }); bb.add(plant);

  // ---- window wall (-x): the window with venetian blinds, a sink with a mirror, a sharps box
  const [wz0, wz1, wy0, wy1] = ROOM.WIN;
  wall('wall_window', Z1 - Z0, H, [-X, H / 2, (Z0 + Z1) / 2], [0, Math.PI / 2, 0], [[Z1 - wz1, Z1 - wz0, wy0, wy1]], (g, W, Hh, m) => { const P = (z, y) => [(Z1 - z) * m, Hh - y * m];
    { const [x0, y0] = P(1.95, 1.75); g.fillStyle = '#9aa8b4'; g.fillRect(x0, y0, 0.5 * m, 0.62 * m); g.fillStyle = vgrad(g, y0, y0 + 0.62 * m, '#dfe8f2', '#a8b8c8'); g.fillRect(x0 + 0.02 * m, y0 + 0.02 * m, 0.46 * m, 0.58 * m); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(x0 + 0.05 * m, y0 + 0.5 * m); g.lineTo(x0 + 0.3 * m, y0 + 0.05 * m); g.lineTo(x0 + 0.38 * m, y0 + 0.05 * m); g.lineTo(x0 + 0.12 * m, y0 + 0.55 * m); g.fill(); }   // mirror
    { const [x0, y0] = P(2.0, 0.95); g.fillStyle = '#f2f3f5'; g.fillRect(x0, y0, 0.6 * m, 0.14 * m); g.fillStyle = '#b8bec6'; g.fillRect(x0, y0 + 0.14 * m, 0.6 * m, 0.03 * m); g.fillStyle = '#c8ccd2'; g.fillRect(x0 + 0.27 * m, y0 - 0.2 * m, 0.04 * m, 0.2 * m); g.fillRect(x0 + 0.27 * m, y0 - 0.2 * m, 0.14 * m, 0.03 * m);   // sink + tap
      g.fillStyle = '#f0f2f4'; g.fillRect(x0 + 0.65 * m, y0 - 0.35 * m, 0.14 * m, 0.24 * m); g.fillStyle = '#4a8ac8'; g.fillRect(x0 + 0.67 * m, y0 - 0.3 * m, 0.1 * m, 0.04 * m); }   // soap / towel dispenser
    { const [x0, y0] = P(-1.7, 1.25); g.fillStyle = '#e8c430'; g.fillRect(x0, y0, 0.2 * m, 0.24 * m); g.fillStyle = '#c81e2a'; g.fillRect(x0, y0, 0.2 * m, 0.05 * m); g.fillStyle = '#222'; g.font = FONT(0.03 * m); g.fillText('SHARPS', x0 + 0.03 * m, y0 + 0.13 * m); } }, 140, [-0.18, -0.18]);
  // blinds (slats with light coming through) and the city outside (its own card, a metre out, for parallax)
  mk('blinds', wz1 - wz0, wy1 - wy0, (g, W, Hh) => { const m = W / (wz1 - wz0); g.clearRect(0, 0, W, Hh);
    for (let y = 0.05 * m; y < Hh * 0.55; y += 0.045 * m) { g.fillStyle = '#f2f3f0'; g.fillRect(0, y, W, 0.022 * m); g.fillStyle = 'rgba(170,175,180,1)'; g.fillRect(0, y + 0.018 * m, W, 0.006 * m); }   // upper half: slats tilted open
    g.fillStyle = '#e4e6e2'; g.fillRect(0, 0, W, 0.06 * m); g.fillStyle = '#dcdedc'; g.fillRect(0, Hh * 0.55, W, 0.03 * m);
    g.strokeStyle = '#d0d2ce'; g.lineWidth = 2; for (const u of [0.25, 0.75]) { g.beginPath(); g.moveTo(u * W, 0); g.lineTo(u * W, Hh * 0.56); g.stroke(); }
    g.fillStyle = '#b8bcbe'; g.fillRect(0, Hh * 0.5, 0.04 * m, Hh * 0.5); g.fillRect(W - 0.04 * m, Hh * 0.5, 0.04 * m, Hh * 0.5); g.fillRect(0, Hh * 0.73, W, 0.035 * m); },   // the frame and mullion below
    { pos: [-X + 0.03, (wy0 + wy1) / 2, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 500 });
  mk('outside', 9, 5, (g, W, Hh) => { const m = W / 9, r = R(22); g.fillStyle = vgrad(g, 0, Hh, '#a9c6ea', '#e9f0f6'); g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(r() * W, (0.3 + r() * 1.2) * m, (0.6 + r()) * m, 0.12 * m, 0, 0, 7); g.fill(); }
    let x = 0; while (x < W) { const w = (1 + r() * 1.6) * m, h = (1.8 + r() * 2.2) * m, c = ['#c8ccd6', '#d8d2c8', '#b8c0cc', '#e0dcd4'][Math.floor(r() * 4)]; g.fillStyle = c; g.fillRect(x, Hh - h, w, h); g.fillStyle = 'rgba(80,100,130,0.35)';
      for (let yy = Hh - h + 0.2 * m; yy < Hh - 0.3 * m; yy += 0.4 * m) for (let xx = x + 0.12 * m; xx < x + w - 0.2 * m; xx += 0.3 * m) g.fillRect(xx, yy, 0.16 * m, 0.22 * m); x += w + 0.08 * m; }
    g.fillStyle = '#7a9a6a'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(r() * W, Hh - 0.1 * m, (0.25 + r() * 0.35) * m, 0, 7); g.fill(); } },
    { pos: [-X - 3.5, 1.6, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 90 });

  // ---- right wall (+x): wall calendar, two framed certificates, the fire extinguisher by the chart wall
  const calDraw = (g, W, Hh, m, hl = 15) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#5a7ab0'; g.fillRect(0, 0, W, 0.17 * m); g.fillStyle = '#fff'; g.font = FONT(0.05 * m, 800); g.textAlign = 'center'; g.fillText('MARCH', W / 2, 0.11 * m);
    g.fillStyle = '#d8dde4'; g.fillRect(0.02 * m, 0.17 * m, W - 0.04 * m, 0.06 * m);   // a photo strip
    const cw = (W - 0.04 * m) / 7, ch = 0.055 * m; g.font = `600 ${0.025 * m}px "Liberation Sans", sans-serif`;
    for (let d = 1; d <= 31; d++) { const i = d + 2, cx = 0.02 * m + (i % 7 + 0.5) * cw, cy = 0.28 * m + Math.floor(i / 7) * ch; g.fillStyle = i % 7 === 0 ? '#c83a3a' : '#333'; g.fillText(String(d), cx, cy);
      if (d < hl) { g.strokeStyle = 'rgba(40,40,40,0.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - cw * 0.3, cy - ch * 0.4); g.lineTo(cx + cw * 0.3, cy + ch * 0.05); g.stroke(); }
      if (d === hl) { g.strokeStyle = '#d0141e'; g.lineWidth = 0.007 * m; g.beginPath(); g.ellipse(cx, cy - ch * 0.15, cw * 0.48, ch * 0.5, -0.1, 0, 6.6); g.stroke(); } } };
  wall('wall_desk', Z1 - Z0, H, [X, H / 2, (Z0 + Z1) / 2], [0, -Math.PI / 2, 0], [], (g, W, Hh, m) => { const P = (z, y) => [(z - Z0) * m, Hh - y * m];
    for (const [z, y] of [[0.15, 2.05], [0.75, 2.05]]) { const [x0, y0] = P(z, y); g.fillStyle = '#3a2e26'; g.fillRect(x0 - 4, y0 - 4, 0.42 * m + 8, 0.3 * m + 8); g.fillStyle = '#f6f2e6'; g.fillRect(x0, y0, 0.42 * m, 0.3 * m);
      g.strokeStyle = '#c8a850'; g.lineWidth = 3; g.strokeRect(x0 + 0.02 * m, y0 + 0.02 * m, 0.38 * m, 0.26 * m); g.fillStyle = '#555'; for (let i = 0; i < 4; i++) g.fillRect(x0 + 0.08 * m, y0 + (0.08 + i * 0.045) * m, 0.26 * m, 3); g.fillStyle = '#b8282a'; g.beginPath(); g.arc(x0 + 0.33 * m, y0 + 0.23 * m, 0.025 * m, 0, 7); g.fill(); }
    { const [x0, y0] = P(-1.45, 1.55); g.fillStyle = '#c8282a'; g.fillRect(x0, y0, 0.3 * m, 0.11 * m); g.fillStyle = '#fff'; g.font = FONT(0.03 * m, 800); g.textAlign = 'center'; g.fillText('FIRE', x0 + 0.15 * m, y0 + 0.045 * m); g.fillText('EXTINGUISHER', x0 + 0.15 * m, y0 + 0.085 * m); } }, 140, [0.25, 0.1]);
  const cal = mk('calendar', 0.36, 0.58, (g, W, Hh) => calDraw(g, W, Hh, W / 0.36), { pos: [X - 0.015, 1.55, 1.25], rot: [0, -Math.PI / 2, 0], ppm: 1400 });
  const ext = mk('extinguisher', 0.34, 0.75, (g, W, Hh) => { const m = W / 0.34;   // red cylinder, black hose, chrome valve, pressure gauge, label; on a wall bracket
    g.fillStyle = '#3a3e46'; g.fillRect(0.1 * m, 0.24 * m, 0.14 * m, 0.04 * m);
    g.fillStyle = vgrad(g, 0, Hh, '#e8343c', '#8a0e16'); g.beginPath(); g.roundRect(0.07 * m, 0.2 * m, 0.2 * m, 0.53 * m, 0.06 * m); g.fill();
    g.fillStyle = 'rgba(255,200,200,0.75)'; g.fillRect(0.1 * m, 0.24 * m, 0.025 * m, 0.45 * m); g.fillStyle = 'rgba(60,0,0,0.35)'; g.fillRect(0.22 * m, 0.24 * m, 0.04 * m, 0.45 * m);
    g.fillStyle = '#f4f2ec'; g.fillRect(0.08 * m, 0.38 * m, 0.18 * m, 0.17 * m); g.fillStyle = '#222'; g.font = FONT(0.025 * m); g.textAlign = 'center'; g.fillText('FIRE', 0.17 * m, 0.42 * m); g.fillStyle = '#555'; for (let i = 0; i < 4; i++) g.fillRect(0.1 * m, (0.45 + i * 0.022) * m, 0.14 * m, 2);
    g.fillStyle = vgrad(g, 0.08 * m, 0.2 * m, '#f4f6f8', '#6a6e78'); g.fillRect(0.13 * m, 0.1 * m, 0.08 * m, 0.11 * m); g.fillRect(0.11 * m, 0.08 * m, 0.16 * m, 0.03 * m);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0.24 * m, 0.15 * m, 0.025 * m, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 2; g.stroke(); g.strokeStyle = '#2a8a3a'; g.beginPath(); g.moveTo(0.24 * m, 0.15 * m); g.lineTo(0.255 * m, 0.135 * m); g.stroke();
    g.strokeStyle = '#18181c'; g.lineWidth = 0.025 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.12 * m, 0.12 * m); g.bezierCurveTo(0.0, 0.2 * m, 0.02 * m, 0.55 * m, 0.06 * m, 0.62 * m); g.stroke(); g.fillStyle = '#18181c'; g.fillRect(0.04 * m, 0.6 * m, 0.04 * m, 0.08 * m);
    g.fillStyle = '#e8eaee'; g.fillRect(0.15 * m, 0.04 * m, 0.012 * m, 0.05 * m); g.beginPath(); g.arc(0.156 * m, 0.04 * m, 0.012 * m, 0, 7); g.fill(); },   // safety pin
    { pos: [X - 0.09, 0.62 + 0.375, -1.45], rot: [0, -Math.PI / 2, 0], ppm: 1200 });
  // desk against the +x wall: top, front panel, side; monitor, keyboard, an ophthalmoscope in its wall charger, papers, a pen cup, a cotton jar
  { const dz0 = 0.25, dz1 = 1.75, dw = 0.65, dh = 0.75, cx = X - dw / 2;
    mk('desk', dw, dz1 - dz0, (g, W, Hh) => { const m = W / dw; g.fillStyle = '#e8e2d6'; g.fillRect(0, 0, W, Hh); g.fillStyle = 'rgba(160,140,110,0.15)'; for (let i = 0; i < 30; i++) g.fillRect(0, i * Hh / 30, W, 1);
      g.fillStyle = '#f8f8f6'; g.save(); g.translate(0.12 * m, 0.95 * m); g.rotate(0.12); g.fillRect(0, 0, 0.21 * m, 0.3 * m); g.fillStyle = '#888'; for (let i = 0; i < 8; i++) g.fillRect(0.02 * m, (0.03 + i * 0.03) * m, 0.16 * m, 2); g.restore();
      g.fillStyle = '#2a2c32'; g.fillRect(0.05 * m, 0.35 * m, 0.16 * m, 0.42 * m); g.fillStyle = '#444852'; for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) g.fillRect((0.06 + i * 0.025) * m, (0.36 + j * 0.029) * m, 0.02 * m, 0.024 * m); },
      { pos: [cx, dh, (dz0 + dz1) / 2], rot: [-Math.PI / 2, 0, Math.PI / 2], ppm: 500 });
    mk('desk', dz1 - dz0, dh, (g, W, Hh) => { const m = W / (dz1 - dz0); g.fillStyle = vgrad(g, 0, Hh, '#d8d2c6', '#a8a296'); g.fillRect(0, 0, W, Hh); g.fillStyle = '#c8c0b2'; g.fillRect(0, 0, W, 0.03 * m);
      for (const y of [0.08, 0.28, 0.48]) { g.strokeStyle = 'rgba(90,80,70,0.5)'; g.lineWidth = 2; g.strokeRect(0.05 * m, y * m, 0.4 * m, 0.17 * m); g.fillStyle = '#8a8a8a'; g.fillRect(0.2 * m, (y + 0.07) * m, 0.1 * m, 0.02 * m); }
      g.fillStyle = 'rgba(40,40,40,0.55)'; g.fillRect(0.55 * m, 0.05 * m, W - 0.6 * m, Hh - 0.05 * m); },
      { pos: [X - dw, dh / 2, (dz0 + dz1) / 2], rot: [0, -Math.PI / 2, 0], ppm: 300 });
    mk('desk', dw, dh, (g, W, Hh) => { const m = W / dw, r = R(8); g.fillStyle = vgrad(g, 0, Hh, '#d4cdbf', '#9a9488'); g.fillRect(0, 0, W, Hh);
      g.strokeStyle = 'rgba(140,120,90,0.12)'; g.lineWidth = 1; for (let y = 0; y < Hh; y += 3 + r() * 5) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += W / 10) g.lineTo(x, y + Math.sin(x * 0.02 + y) * 2); g.stroke(); }   // laminate grain
      for (let k = 0; k < 3; k++) { const y0 = (0.04 + k * 0.22) * m; g.strokeStyle = 'rgba(60,50,40,0.5)'; g.lineWidth = 2; g.strokeRect(0.04 * m, y0, W - 0.08 * m, 0.2 * m); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0.04 * m, y0 + 1, W - 0.08 * m, 2);
        g.fillStyle = vgrad(g, y0 + 0.08 * m, y0 + 0.11 * m, '#e8eaee', '#6a6e78'); g.beginPath(); g.roundRect(W / 2 - 0.06 * m, y0 + 0.08 * m, 0.12 * m, 0.022 * m, 0.01 * m); g.fill(); bolt(g, W / 2 - 0.05 * m, y0 + 0.091 * m, 0.004 * m); bolt(g, W / 2 + 0.05 * m, y0 + 0.091 * m, 0.004 * m); }   // drawers, pulls
      g.fillStyle = 'rgba(60,50,40,0.15)'; g.beginPath(); g.ellipse(W / 2, Hh - 0.05 * m, W * 0.4, 0.06 * m, 0, 0, 7); g.fill(); scratches(g, 0, Hh - 0.2 * m, W, 0.2 * m, 30, 4, { m, len: 0.04, bright: 0.1 });   // shoe scuffs at the kick zone
      g.fillStyle = '#b8ae9c'; g.fillRect(0, 0, W, 0.012 * m); for (let i = 0; i < 5; i++) { g.fillStyle = '#8a7a62'; g.fillRect(r() * W, 0, (0.01 + r() * 0.03) * m, 0.01 * m); }   // edge banding, chipped
      gaffer(g, W - 0.18 * m, 0.1 * m, 0.12 * m, 0.03 * m, 0.04, '#f0e8c8', 6); g.fillStyle = '#222'; g.font = `600 ${0.014 * m}px "Liberation Sans", sans-serif`; g.fillText('FORMS', W - 0.16 * m, 0.122 * m); }, { pos: [cx, dh / 2, dz0], ppm: 500 });
    bb.add(mk('desk', 0.6, 0.48, (g, W, Hh) => { const m = W / 0.6; g.fillStyle = '#1e2026'; g.fillRect(0.02 * m, 0, 0.56 * m, 0.36 * m); g.fillStyle = vgrad(g, 0, 0.36 * m, '#2c4a7a', '#14203a'); g.fillRect(0.04 * m, 0.02 * m, 0.52 * m, 0.31 * m);   // monitor showing an eye scan
      g.fillStyle = '#d8c8a0'; g.beginPath(); g.arc(0.2 * m, 0.17 * m, 0.08 * m, 0, 7); g.fill(); g.fillStyle = '#c84a2a'; g.beginPath(); g.arc(0.2 * m, 0.17 * m, 0.03 * m, 0, 7); g.fill(); g.fillStyle = '#9fc0ff'; for (let i = 0; i < 6; i++) g.fillRect(0.34 * m, (0.06 + i * 0.035) * m, (0.1 + (i % 3) * 0.04) * m, 0.012 * m);
      g.fillStyle = '#2a2c32'; g.fillRect(0.27 * m, 0.36 * m, 0.06 * m, 0.09 * m); g.fillRect(0.18 * m, 0.45 * m, 0.24 * m, 0.03 * m); }, { pos: [X - 0.3, dh + 0.24, 1.25], ppm: 700 }));
    bb.add(mk('desk', 0.14, 0.2, (g, W, Hh) => { const m = W / 0.14; g.fillStyle = 'rgba(220,235,245,1)'; g.fillRect(0.01 * m, 0.04 * m, 0.12 * m, 0.16 * m); g.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc((0.04 + (i % 3) * 0.03) * m, (0.12 + Math.floor(i / 3) * 0.04) * m, 0.022 * m, 0, 7); g.fill(); } g.fillStyle = '#c8ccd4'; g.fillRect(0.0, 0.02 * m, 0.14 * m, 0.03 * m); }, { pos: [X - 0.2, dh + 0.1, 0.45], ppm: 1200 }));   // cotton-wool jar
  }

  // ---- door wall (+z): the doorway onto a bright corridor; the door leaf stands open against the wall
  const [dx0, dx1] = ROOM.DOOR, DH = ROOM.DOOR_H;
  wall('wall_door', 2 * X, H, [0, H / 2, Z1], [0, Math.PI, 0], [[X - dx1, X - dx0, 0, DH]], (g, W, Hh, m) => { const P = (x, y) => [(X - x) * m, Hh - y * m];
    { const [x0, y0] = P(-0.9, 1.75); g.fillStyle = '#f2f2ee'; g.fillRect(x0, y0, 0.24 * m, 0.34 * m); g.fillStyle = '#2a8a3a'; g.fillRect(x0 + 0.02 * m, y0 + 0.02 * m, 0.2 * m, 0.08 * m); g.fillStyle = '#777'; for (let i = 0; i < 6; i++) g.fillRect(x0 + 0.03 * m, y0 + (0.14 + i * 0.03) * m, 0.18 * m, 2); }   // hand-hygiene notice
    { const [x0, y0] = P(-1.6, 1.3); g.fillStyle = '#d8dde2'; g.fillRect(x0, y0, 0.12 * m, 0.08 * m); g.fillStyle = '#bbb'; g.fillRect(x0 + 0.04 * m, y0 + 0.02 * m, 0.04 * m, 0.04 * m); } }, 140, [-0.12, 0.25]);   // light switch
  mk('door', 0.95, DH, (g, W, Hh) => { const m = W / 0.95; g.fillStyle = vgrad(g, 0, Hh, '#c9a77e', '#9a7a56'); g.fillRect(0, 0, W, Hh); g.strokeStyle = 'rgba(80,50,20,0.25)'; g.lineWidth = 2; for (let i = 0; i < 20; i++) { g.beginPath(); g.moveTo((0.05 + i * 0.045) * m, 0); g.lineTo((0.05 + i * 0.045) * m + 6, Hh); g.stroke(); }
    g.fillStyle = '#e8ecf0'; g.fillRect(0.3 * m, 0.25 * m, 0.35 * m, 0.55 * m); g.strokeStyle = '#8a7050'; g.lineWidth = 6; g.strokeRect(0.3 * m, 0.25 * m, 0.35 * m, 0.55 * m);   // vision panel
    g.fillStyle = '#c8ccd2'; g.fillRect(0.82 * m, 1.0 * m, 0.1 * m, 0.03 * m); g.fillRect(0.05 * m, Hh - 0.25 * m, W - 0.1 * m, 0.2 * m); },
    { pos: [dx1 + 0.5, DH / 2, Z1 - 0.06], rot: [0, Math.PI, 0], ppm: 260 });
  // corridor: floor, two walls, ceiling lights, a bench and a door opposite: brighter than the room, a little cooler
  { const cz0 = Z1, cz1 = Z1 + 2.2, cl = 9;
    mk('corridor', cl, cz1 - cz0, (g, W, Hh) => { const m = W / cl; g.fillStyle = '#e4e8ee'; g.fillRect(0, 0, W, Hh); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let x = 0.5; x < cl; x += 2) g.fillRect(x * m, 0.5 * m, 1.2 * m, 1.2 * m); g.strokeStyle = 'rgba(150,160,175,0.5)'; g.lineWidth = 2; for (let x = 0; x < cl; x += 0.45) { g.beginPath(); g.moveTo(x * m, 0); g.lineTo(x * m, Hh); g.stroke(); } },
      { pos: [0, 0.002, (cz0 + cz1) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 90 });
    mk('corridor', cl, 2.6, (g, W, Hh) => { const m = W / cl; g.fillStyle = '#f2f4f6'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#c8d0d8'; g.fillRect(0, Hh - 0.1 * m, W, 0.1 * m); g.fillStyle = '#b8c4d0'; g.fillRect(0, Hh - 0.95 * m, W, 0.08 * m);
      g.fillStyle = '#a8b4c2'; g.fillRect(3.6 * m, Hh - 2.1 * m, 0.95 * m, 2.1 * m); g.fillStyle = '#2a5a9a'; g.fillRect(3.8 * m, Hh - 1.7 * m, 0.55 * m, 0.14 * m); g.fillStyle = '#fff'; g.font = FONT(0.08 * m); g.fillText('EXAM 2', 3.86 * m, Hh - 1.6 * m);
      g.fillStyle = '#5a6a80'; g.fillRect(5.2 * m, Hh - 0.48 * m, 1.6 * m, 0.08 * m); for (const x of [5.3, 6.6]) g.fillRect(x * m, Hh - 0.42 * m, 0.04 * m, 0.42 * m); g.fillStyle = '#6a7a90'; g.fillRect(5.2 * m, Hh - 0.9 * m, 1.6 * m, 0.3 * m); },   // bench
      { pos: [0, 1.3, cz1], rot: [0, Math.PI, 0], ppm: 90 });
    mk('corridor', cl, cz1 - cz0, (g, W, Hh) => { g.fillStyle = '#fafcff'; g.fillRect(0, 0, W, Hh); }, { pos: [0, 2.6, (cz0 + cz1) / 2], rot: [Math.PI / 2, 0, 0], ppm: 30 }); }

  // ---- the exam chair (front and back drawings; the right one is shown for the camera) and the doctor's wheeled stool
  const CHAIR = [0, 0.35];
  const chairFront = (g, W, Hh, m) => { g.fillStyle = '#3a3e48'; g.beginPath(); g.ellipse(W / 2, Hh - 0.04 * m, 0.3 * m, 0.04 * m, 0, 0, 7); g.fill(); g.fillStyle = vgrad(g, Hh - 0.45 * m, Hh, '#d8dce4', '#7a808c'); g.fillRect(W / 2 - 0.05 * m, Hh - 0.46 * m, 0.1 * m, 0.42 * m);
    g.fillStyle = vgrad(g, 0, Hh, '#3a5a8a', '#1a2a46'); g.beginPath(); g.roundRect(W / 2 - 0.27 * m, 0.08 * m, 0.54 * m, 0.72 * m, 0.08 * m); g.fill(); g.beginPath(); g.roundRect(W / 2 - 0.16 * m, 0.0, 0.32 * m, 0.14 * m, 0.06 * m); g.fill();   // back + headrest
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(W / 2 - 0.23 * m, 0.12 * m, 0.04 * m, 0.6 * m); g.fillStyle = vgrad(g, 0, 0.2 * m, '#4a6a9a', '#2a3a5a');
    g.beginPath(); g.roundRect(W / 2 - 0.3 * m, 0.66 * m, 0.6 * m, 0.16 * m, 0.05 * m); g.fill(); for (const s of [-1, 1]) { g.fillStyle = '#26364e'; g.beginPath(); g.roundRect(W / 2 + s * 0.33 * m - 0.05 * m, 0.42 * m, 0.1 * m, 0.08 * m, 0.03 * m); g.fill(); g.fillStyle = '#8a909c'; g.fillRect(W / 2 + s * 0.33 * m - 0.01 * m, 0.5 * m, 0.02 * m, 0.22 * m); }
    g.fillStyle = '#8a909c'; g.fillRect(W / 2 - 0.2 * m, Hh - 0.2 * m, 0.4 * m, 0.03 * m);
    // vinyl detail: tufted seams with stitching, creases where the patient leans, scuffed headrest; a chrome pump column with its foot pedal
    const r = R(17); g.strokeStyle = 'rgba(10,20,40,0.55)'; g.lineWidth = 0.006 * m; for (const y of [0.3, 0.52]) { g.beginPath(); g.moveTo(W / 2 - 0.25 * m, y * m); g.lineTo(W / 2 + 0.25 * m, y * m); g.stroke(); }
    g.strokeStyle = 'rgba(170,200,240,0.45)'; g.lineWidth = 1.5; g.setLineDash([0.008 * m, 0.006 * m]); for (const y of [0.31, 0.53]) { g.beginPath(); g.moveTo(W / 2 - 0.24 * m, y * m); g.lineTo(W / 2 + 0.24 * m, y * m); g.stroke(); } g.beginPath(); g.roundRect(W / 2 - 0.25 * m, 0.1 * m, 0.5 * m, 0.68 * m, 0.07 * m); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${r() > 0.5 ? '200,220,255' : '5,10,25'},${0.15 + r() * 0.2})`; g.lineWidth = 1.5; const x0 = W / 2 + (r() - 0.5) * 0.4 * m, y0 = (0.15 + r() * 0.55) * m; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 0.03 * m, y0 + 0.02 * m, x0 + (r() - 0.5) * 0.08 * m, y0 + 0.05 * m); g.stroke(); }
    g.fillStyle = '#2a2c34'; g.beginPath(); g.roundRect(W / 2 + 0.08 * m, Hh - 0.1 * m, 0.16 * m, 0.05 * m, 0.02 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(W / 2 + 0.09 * m, Hh - 0.098 * m, 0.14 * m, 0.008 * m);   // pedal
    scratches(g, W / 2 - 0.3 * m, Hh - 0.08 * m, 0.6 * m, 0.08 * m, 12, 9, { m, len: 0.04 }); };
  const chairBack = (g, W, Hh, m) => { chairFront(g, W, Hh, m); g.fillStyle = vgrad(g, 0, 0.8 * m, '#2a3a5a', '#141c2c'); g.beginPath(); g.roundRect(W / 2 - 0.27 * m, 0.08 * m, 0.54 * m, 0.72 * m, 0.08 * m); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.15)'; g.lineWidth = 3; for (const y of [0.25, 0.45, 0.65]) { g.beginPath(); g.moveTo(W / 2 - 0.2 * m, y * m); g.lineTo(W / 2 + 0.2 * m, y * m); g.stroke(); } };
  const chF = mk('chair', 0.8, 1.22, (g, W, Hh) => chairFront(g, W, Hh, W / 0.8), { pos: [CHAIR[0], 0.61, CHAIR[1] + 0.12], ppm: 500 });
  const chB = mk('chair', 0.8, 1.22, (g, W, Hh) => chairBack(g, W, Hh, W / 0.8), { pos: [CHAIR[0], 0.61, CHAIR[1] + 0.12], ppm: 500 });
  const stool = mk('stool', 0.5, 0.6, (g, W, Hh) => { const m = W / 0.5; g.fillStyle = '#2a2c34'; g.beginPath(); g.roundRect(0.05 * m, 0.02 * m, 0.4 * m, 0.09 * m, 0.04 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0.1 * m, 0.03 * m, 0.25 * m, 0.015 * m);
    g.fillStyle = '#9aa0aa'; g.fillRect(0.235 * m, 0.11 * m, 0.03 * m, 0.38 * m); g.strokeStyle = '#3a3c44'; g.lineWidth = 0.02 * m; g.beginPath(); g.moveTo(0.05 * m, Hh - 0.05 * m); g.lineTo(0.25 * m, 0.48 * m); g.lineTo(0.45 * m, Hh - 0.05 * m); g.stroke(); g.fillStyle = '#1a1a1e'; for (const x of [0.05, 0.45, 0.25]) { g.beginPath(); g.arc(x * m, Hh - 0.03 * m, 0.03 * m, 0, 7); g.fill(); } },
    { pos: [1.1, 0.3, 0.9], ppm: 600 }); bb.add(stool);
  // daylight: a faint shaft from the window across the floor, dust in it
  E.addBeams([{ from: [-X - 0.2, 1.9, 0], to: [0.4, 0.0, 0.1], r0: 0.5, r1: 1.0 }], { col: '#eef4ff', intensity: 0.025 * (o.daylight ?? 1) });
  const dustUp = dust(E, [-X + 0.2, 0.6, 0.5, 2.0, -0.8, 0.8], { n: 90, alpha: 0.25, col: '#ffffff' });

  // characters: soft window light from the left wall; the screen side of the rim follows the camera
  const people = [];
  const relight = (P, cam) => { const v = new THREE.Vector3(-1, 0, 0), r = new THREE.Vector3(); cam.matrixWorld.extractBasis(r, new THREE.Vector3(), new THREE.Vector3()); const sd = Math.sign(v.dot(r)) || 1;
    if (P._sd !== sd) { P._sd = sd; P.rim = RIM.window(sd); P.redraw(); } };
  const person = (po = {}) => { const P = litPerson(E, Object.assign({ rim: RIM.window(-1), tint: [1, 1, 1], shadow: '#a4a8b2' }, po)); people.push(P); return P; };

  const anchors = { chair: [CHAIR[0], 0, CHAIR[1]], chartWall: [0, CH[1], Z0], chartLine5: [0, CH[1] - 0.02, Z0 + 0.05], doorway: [(dx0 + dx1) / 2, 0, Z1 + 0.4], window: [-X, 1.5, 0], plant: [-X + 0.45, 0.9, Z0 + 0.45], extinguisher: [X - 0.09, 1.0, -1.45], calendar: [X - 0.015, 1.55, 1.25], desk: [X - 0.33, 0.75, 1.0], stool: [1.1, 0, 0.9] };
  const lightAt = (x, z) => ({ rim: RIM.window(-1), tint: [1, 1, 1], shadow: '#a4a8b2' });   // shotkit.actor(E, A, ...) reads this; relight(P, camera) flips the rim side
  let seated = null;
  return { ROOM, anchors, person, parts, bb, lightAt, relight, chairCards: [chF, chB],
    seat(P) { seated = P; },
    saturate(map) { Object.assign(sat, map); for (const name in parts) for (const [c, fn] of parts[name]) c.userData.redraw(fn); },
    calendar(day) { cal.userData.redraw((g, W, Hh) => { const k = sat.calendar ?? sat['*']; g.filter = k >= 0.999 ? 'none' : `saturate(${k})`; calDraw(g, W, Hh, W / 0.36, day); g.filter = 'none'; }); },
    update(t) { E.G.uTime.value = t; bb.face(camera); chartGlow.face(camera);
      const front = camera.position.z < CHAIR[1]; chF.visible = front; chB.visible = !front;
      // the sitter and the chair turn to the camera together and stay in depth order: chair behind the sitter from the front, its back in front of him from behind
      layer(camera, CHAIR, [[front ? chF : chB, front ? -0.1 : 0.14], ...(seated ? [[seated.card, 0]] : [])]); if (seated?.shadow) seated.place(seated.card.position.x, seated.card.position.z);
      people.forEach(P => relight(P, camera)); dustUp(t); } };
}
