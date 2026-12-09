// HERO MOMENT TEST (look_test 36): the film's cold open, "One inch." Technique from the reference: key moments are drawn
// with far more detail than the rest (sakuga-style inserts), lit hard, slowed to a freeze, explained in chalk inside the shot.
// Shot A (0-2.1 s): extreme close-up from under the bottom rope: Dex's red glove frozen one inch from Kirito's face, sweat hangs.
// Shot B (2.1-4.5 s): insert on the gap, slow push-in; chalk ruler ticks + "1 INCH".
// Shot C (4.5-6.2 s): time snaps back: Kirito slips under, the glove tears through empty air (flash, ring, speed lines, shake).
import * as K from '/core/kit.js'; import { card, rgrad, vgrad } from '/scenes/lib/flat2d.js';
import { FACES } from '/scenes/lib/kirito2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { num } from '/scenes/lib/anim2d.js'; import { ring } from '/scenes/lib/fx2d.js';
const { THREE } = K;
export const CUTS = [2.1, 4.5]; export const T_SNAP = 4.5; const FR = 171;
const R = K.rnd;

// ---------- the hero glove: right glove seen from its outer side, punching to the left. (x, y) = front of the knuckle pad, s = length in px.
// Built like a real glove: a padded fist dome, the thumb lying along the top, a palm seam underneath, a long cuff with a hook-and-loop
// strap, white wrist tape with 21 tally marks under it. Hard top light: specular band, rim, cool bounce from the canvas below.
function drawGlove(g, x, y, s, o = {}) {
  const P = (u, v) => [x + u * s, y + v * s];
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  // forearm (Dex is a black stickman): lit like the glove so it reads against the dark crowd: warm top rim, cool underside rim
  const arm = () => { g.beginPath(); g.moveTo(...P(0.95, -0.15)); g.lineTo(...P(6.2, -0.38)); g.lineTo(...P(6.2, 0.2)); g.lineTo(...P(0.95, 0.16)); g.closePath(); };
  arm(); g.fillStyle = vgrad(g, y - 0.3 * s, y + 0.2 * s, '#3a2f52', '#14101e'); g.fill();
  g.save(); arm(); g.clip();
  g.strokeStyle = 'rgba(255,236,214,0.95)'; g.lineWidth = s * 0.03; g.beginPath(); g.moveTo(...P(0.95, -0.15)); g.lineTo(...P(6.2, -0.38)); g.stroke();
  g.strokeStyle = 'rgba(140,165,255,0.7)'; g.lineWidth = s * 0.02; g.beginPath(); g.moveTo(...P(0.95, 0.16)); g.lineTo(...P(6.2, 0.2)); g.stroke();
  g.strokeStyle = 'rgba(200,185,255,0.35)'; g.lineWidth = s * 0.01; g.beginPath(); g.moveTo(...P(1.2, -0.12)); g.quadraticCurveTo(...P(2.0, -0.16), ...P(2.6, -0.2)); g.stroke();   // muscle line
  g.restore(); arm(); g.strokeStyle = '#0b0710'; g.lineWidth = s * 0.012; g.stroke();
  const tape = () => { g.beginPath(); g.moveTo(...P(0.88, -0.17)); g.lineTo(...P(1.08, -0.18)); g.lineTo(...P(1.08, 0.165)); g.lineTo(...P(0.88, 0.18)); g.closePath(); };
  tape(); g.fillStyle = vgrad(g, y - 0.18 * s, y + 0.18 * s, '#fbf6ee', '#a9a0b8'); g.fill();
  g.save(); tape(); g.clip(); g.strokeStyle = 'rgba(120,105,140,0.4)'; g.lineWidth = s * 0.004; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(...P(0.88 + k * 0.04, -0.19)); g.lineTo(...P(0.84 + k * 0.04, 0.19)); g.stroke(); }
  g.strokeStyle = 'rgba(25,20,35,0.85)'; g.lineWidth = s * 0.006; for (let k = 0; k < 21; k++) { const row = k < 10 ? 0 : k < 20 ? 1 : 2, i = k - row * 10, u = 0.905 + (i % 5) * 0.012 + Math.floor(i / 5) * 0.075, v = -0.13 + row * 0.1;
    if (i % 5 === 4) { g.beginPath(); g.moveTo(...P(u - 0.055, v + 0.055)); g.lineTo(...P(u + 0.005, v + 0.01)); g.stroke(); } else { g.beginPath(); g.moveTo(...P(u, v)); g.lineTo(...P(u - 0.004, v + 0.065)); g.stroke(); } }
  g.restore(); tape(); g.strokeStyle = '#120c18'; g.lineWidth = s * 0.008; g.stroke();
  const body = () => { g.beginPath(); g.moveTo(...P(0.0, 0.02));
    g.bezierCurveTo(...P(-0.01, -0.22), ...P(0.12, -0.33), ...P(0.3, -0.33));
    g.bezierCurveTo(...P(0.48, -0.33), ...P(0.58, -0.27), ...P(0.66, -0.24));
    g.lineTo(...P(0.92, -0.21)); g.lineTo(...P(0.92, 0.2));
    g.lineTo(...P(0.64, 0.24)); g.bezierCurveTo(...P(0.44, 0.31), ...P(0.18, 0.31), ...P(0.07, 0.22));
    g.bezierCurveTo(...P(0.02, 0.17), ...P(0.0, 0.1), ...P(0.0, 0.02)); g.closePath(); };
  body(); g.fillStyle = '#b3121c'; g.fill();
  g.save(); body(); g.clip(); const FULL = () => g.fillRect(x - s, y - s, 3 * s, 2 * s);
  g.fillStyle = vgrad(g, y - 0.33 * s, y + 0.31 * s, 'rgba(255,95,85,0.5)', 'rgba(30,0,6,0.8)'); FULL();
  g.fillStyle = rgrad(g, ...P(0.16, -0.12), s * 0.3, 'rgba(255,140,120,0.55)', 'rgba(255,140,120,0)'); FULL();
  g.fillStyle = rgrad(g, ...P(0.45, 0.33), s * 0.35, 'rgba(110,140,255,0.4)', 'rgba(110,140,255,0)'); FULL();
  const palm = () => { g.beginPath(); g.moveTo(...P(0.03, 0.12)); g.bezierCurveTo(...P(0.2, 0.2), ...P(0.45, 0.2), ...P(0.68, 0.13)); g.lineTo(...P(0.68, 0.4)); g.lineTo(...P(0.0, 0.4)); g.closePath(); };
  palm(); g.fillStyle = 'rgba(40,0,8,0.45)'; g.fill();
  g.strokeStyle = 'rgba(30,0,5,0.85)'; g.lineWidth = s * 0.008; g.beginPath(); g.moveTo(...P(0.03, 0.12)); g.bezierCurveTo(...P(0.2, 0.2), ...P(0.45, 0.2), ...P(0.68, 0.13)); g.stroke();
  g.strokeStyle = 'rgba(255,205,185,0.75)'; g.lineWidth = s * 0.004; g.setLineDash([s * 0.012, s * 0.01]); g.beginPath(); g.moveTo(...P(0.05, 0.105)); g.bezierCurveTo(...P(0.2, 0.18), ...P(0.45, 0.18), ...P(0.66, 0.11)); g.stroke(); g.setLineDash([]);
  const thumb = () => { g.beginPath(); g.moveTo(...P(0.64, -0.24)); g.bezierCurveTo(...P(0.55, -0.31), ...P(0.36, -0.3), ...P(0.27, -0.22)); g.bezierCurveTo(...P(0.22, -0.17), ...P(0.27, -0.11), ...P(0.36, -0.12)); g.bezierCurveTo(...P(0.48, -0.13), ...P(0.6, -0.14), ...P(0.68, -0.12)); };
  thumb(); g.fillStyle = 'rgba(255,120,105,0.22)'; g.fill(); g.strokeStyle = 'rgba(45,0,8,0.8)'; g.lineWidth = s * 0.008; g.stroke();
  g.strokeStyle = 'rgba(255,205,185,0.7)'; g.lineWidth = s * 0.004; g.setLineDash([s * 0.012, s * 0.01]); g.beginPath(); g.moveTo(...P(0.3, -0.135)); g.bezierCurveTo(...P(0.45, -0.15), ...P(0.58, -0.155), ...P(0.67, -0.135)); g.stroke(); g.setLineDash([]);
  g.strokeStyle = 'rgba(50,0,8,0.6)'; g.lineWidth = s * 0.006; for (let k = 0; k < 4; k++) { g.globalAlpha = 0.4 + 0.15 * (k % 2); g.beginPath(); g.moveTo(...P(0.6 + k * 0.022, -0.1 + k * 0.01)); g.quadraticCurveTo(...P(0.57 + k * 0.025, 0.02), ...P(0.62 + k * 0.02, 0.2)); g.stroke(); } g.globalAlpha = 1;
  const r = R(7); g.strokeStyle = 'rgba(255,215,205,0.35)'; g.lineWidth = s * 0.003; for (let k = 0; k < 12; k++) { const u = 0.04 + r() * 0.45, v = -0.25 + r() * 0.35; g.beginPath(); g.moveTo(...P(u, v)); g.lineTo(...P(u + 0.015 + r() * 0.025, v + (r() - 0.5) * 0.015)); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 70; k++) { const u = r() * 0.16, v = -0.25 + r() * 0.4; g.fillRect(...P(u, v), s * 0.003, s * 0.003); }
  g.strokeStyle = 'rgba(255,248,240,0.9)'; g.lineWidth = s * 0.014; g.beginPath(); g.moveTo(...P(0.03, -0.16)); g.bezierCurveTo(...P(0.09, -0.29), ...P(0.18, -0.315), ...P(0.3, -0.315)); g.stroke();
  g.strokeStyle = 'rgba(255,248,240,0.5)'; g.lineWidth = s * 0.008; g.beginPath(); g.moveTo(...P(0.36, -0.3)); g.bezierCurveTo(...P(0.48, -0.3), ...P(0.58, -0.26), ...P(0.64, -0.235)); g.stroke();
  for (const [u, v, w, a] of [[0.12, -0.21, 0.06, -0.8], [0.06, -0.06, 0.035, -1.3]]) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(...P(u, v), w * s * 0.5, w * s * 0.16, a, 0, 7); g.fill(); }
  g.restore();
  const strap = () => { g.beginPath(); g.moveTo(...P(0.7, -0.235)); g.lineTo(...P(0.86, -0.215)); g.lineTo(...P(0.86, 0.205)); g.lineTo(...P(0.7, 0.235)); g.closePath(); };
  strap(); g.fillStyle = vgrad(g, y - 0.24 * s, y + 0.24 * s, '#c41b26', '#5d0710'); g.fill(); g.strokeStyle = 'rgba(25,0,5,0.85)'; g.lineWidth = s * 0.007; g.stroke();
  g.fillStyle = 'rgba(245,238,230,0.9)'; g.beginPath(); g.moveTo(...P(0.735, -0.09)); g.lineTo(...P(0.825, -0.085)); g.lineTo(...P(0.825, 0.05)); g.lineTo(...P(0.735, 0.055)); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(160,20,30,0.8)'; g.lineWidth = s * 0.003; g.setLineDash([s * 0.008, s * 0.006]); g.stroke(); g.setLineDash([]);
  g.strokeStyle = 'rgba(255,240,230,0.6)'; g.lineWidth = s * 0.006; g.beginPath(); g.moveTo(...P(0.7, -0.23)); g.lineTo(...P(0.86, -0.21)); g.stroke();
  body(); g.strokeStyle = '#140409'; g.lineWidth = s * 0.012; g.stroke();
  g.save(); body(); g.clip(); g.strokeStyle = 'rgba(255,236,214,0.95)'; g.lineWidth = s * 0.022; g.beginPath(); g.moveTo(...P(-0.005, 0.02)); g.bezierCurveTo(...P(-0.01, -0.22), ...P(0.12, -0.33), ...P(0.3, -0.33)); g.stroke();
  g.strokeStyle = 'rgba(150,175,255,0.6)'; g.lineWidth = s * 0.014; g.beginPath(); g.moveTo(...P(0.64, 0.24)); g.bezierCurveTo(...P(0.44, 0.31), ...P(0.18, 0.31), ...P(0.07, 0.22)); g.stroke(); g.restore();
  g.restore();
}

// ---------- Kirito, hero pass: the approved hoodie rig (3/4 view, facing right, eyes shut), then a hard top light, rim and sweat on the head
const HX = 0.5, HY = 0.3, HR = 0.26;      // head centre in the card (fractions) and head radius (m)
function drawKiritoHero(g, W, H, ppm) {
  const hx = W * HX, hy = H * HY, hr = HR * ppm;
  drawKiritoHoodie(g, hx, hy, hr, { pose: 'relaxed', turn: 0.62, bottom: 'pants', face: 'level', faceOver: Object.assign({}, FACES.level, { blink: true, mouth: 'grim' }) });
  g.save(); g.beginPath(); g.arc(hx, hy, hr * 0.97, 0, 7); g.clip();
  g.strokeStyle = 'rgba(255,246,232,0.95)'; g.lineWidth = hr * 0.06; g.beginPath(); g.arc(hx, hy, hr * 0.99, -2.6, -0.35); g.stroke();
  g.strokeStyle = 'rgba(150,170,255,0.55)'; g.lineWidth = hr * 0.045; g.beginPath(); g.arc(hx, hy, hr * 0.99, 0.6, 2.3); g.stroke();
  g.fillStyle = rgrad(g, hx + hr * 0.1, hy - hr * 0.8, hr * 0.55, 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0)'); g.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  g.restore();
  const r = R(11); for (let k = 0; k < 4; k++) { const a = -2.5 + r() * 0.9, d = hr * (0.62 + r() * 0.25), x = hx + Math.cos(a) * d, y = hy + Math.sin(a) * d, s = hr * (0.03 + r() * 0.025);
    g.strokeStyle = 'rgba(10,6,20,0.7)'; g.lineWidth = s * 0.25; g.beginPath(); g.ellipse(x, y, s * 0.8, s, 0, 0, 7); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.arc(x - s * 0.2, y - s * 0.4, s * 0.3, 0, 7); g.fill();
    }
}

// ---------- arena behind: dark crowd, stage lights and phone flashes as bokeh (the DOF blurs them further)
function drawArena(g, W, H) {
  g.fillStyle = vgrad(g, 0, H, '#0a0814', '#16101f'); g.fillRect(0, 0, W, H);
  const r = R(3);
  for (let row = 0; row < 7; row++) { const y = H * (0.4 + row * 0.085), sc = 0.55 + row * 0.13; g.fillStyle = `rgb(${26 + row * 5},${20 + row * 4},${40 + row * 6})`;
    for (let x = -30; x < W + 30; x += (26 + r() * 22) * sc) { const hh = (13 + r() * 7) * sc, yy = y + (r() - 0.5) * 8 * sc;
      g.beginPath(); g.arc(x, yy, hh * 0.55, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, yy + hh * 1.3, hh * 1.05, hh * 0.85, 0, Math.PI, 0); g.fill(); g.fillRect(x - hh * 1.05, yy + hh * 1.3, hh * 2.1, hh * 2); } }
  for (let k = 0; k < 90; k++) { const x = r() * W, y = H * (0.3 + r() * 0.6), rr = 3 + r() * 9, warm = r() > 0.35;
    g.fillStyle = rgrad(g, x, y, rr * 3, warm ? 'rgba(255,214,160,0.55)' : 'rgba(200,220,255,0.65)', 'rgba(0,0,0,0)'); g.beginPath(); g.arc(x, y, rr * 3, 0, 7); g.fill(); }
  for (let k = 0; k < 6; k++) { const x = W * (0.1 + 0.16 * k), y = H * 0.12; g.fillStyle = rgrad(g, x, y, 60, 'rgba(255,250,235,0.9)', 'rgba(255,250,235,0)'); g.beginPath(); g.arc(x, y, 60, 0, 7); g.fill(); }
}

function drawRopes(g, W, H, cols = ['#c81e2a', '#f1ecf4', '#2a4fd0']) {
  cols.forEach((c, i) => { const y0 = H * (0.25 + i * 0.27), y1 = y0 - H * 0.08, th = H * 0.05;
    g.fillStyle = c; g.beginPath(); g.moveTo(0, y0); g.lineTo(W, y1); g.lineTo(W, y1 + th); g.lineTo(0, y0 + th); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.moveTo(0, y0 + th * 0.12); g.lineTo(W, y1 + th * 0.12); g.lineTo(W, y1 + th * 0.3); g.lineTo(0, y0 + th * 0.3); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.moveTo(0, y0 + th * 0.75); g.lineTo(W, y1 + th * 0.75); g.lineTo(W, y1 + th); g.lineTo(0, y0 + th); g.closePath(); g.fill(); });
}

// sweat drops frozen in the air: [x, y, z, size] in metres; they drift a little in the slow motion and spray at the snap
const DROPS = (() => { const r = R(21), a = []; for (let k = 0; k < 16; k++) a.push([-0.05 + r() * 0.5, -0.05 + r() * 0.35, -0.25 + r() * 1.3, 0.008 + r() * 0.016, r() * 2 - 1, r() * 2 - 1]); return a; })();
function drawDrop(g, W, H) { const x = W / 2, y = H * 0.55, s = W * 0.32;     // a clear teardrop: faint body, one sharp catchlight, a lit lower rim
  g.fillStyle = 'rgba(200,215,255,0.22)'; g.beginPath(); g.moveTo(x, y - s * 1.5); g.quadraticCurveTo(x + s * 0.9, y - s * 0.1, x, y + s); g.quadraticCurveTo(x - s * 0.9, y - s * 0.1, x, y - s * 1.5); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(x - s * 0.22, y - s * 0.25, s * 0.2, s * 0.32, -0.3, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(x + s * 0.2, y + s * 0.55, s * 0.28, s * 0.12, 0, 0, 7); g.fill(); }

// chalk: wobbly hand-drawn strokes, drawn on by progress p
function chalkLine(g, pts, p, w, seed) { const r = R(seed); g.strokeStyle = 'rgba(250,248,240,0.92)'; g.lineWidth = w; g.lineCap = 'round';
  if (p <= 0) return; const N = 24, pt = q => { const f = q * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  for (let pass = 0; pass < 2; pass++) { g.globalAlpha = pass ? 0.45 : 0.9; g.beginPath(); for (let k = 0; k <= N; k++) { const [x, y] = pt(Math.min(p, 1) * k / N), jx = (r() - 0.5) * w * 0.5, jy = (r() - 0.5) * w * 0.5; k ? g.lineTo(x + jx, y + jy) : g.moveTo(x + jx, y + jy); } g.stroke(); } g.globalAlpha = 1; }

export async function build(E) {
  const { scene, camera, overlay, LOOK, applyLook, addBeams } = E;
  applyLook('night', { lift: '#000000', haze: 0, vig: 0.3, split: 0.08, hiTint: '#fff0dc', shdTint: '#5a60ff', bloomWide: 0.08, sat: 1.12, contrast: 1.16, grain: 0.015, soft: 0, dofAmt: 9, dofRange: 0.3 });   // crisp: true blacks, no haze wash, bloom only on hot points
  E.GLOW.on = true;
  // layers, back to front (camera looks along -z, subject plane z = 0)
  card(scene, 26, 14, drawArena, { pos: [0, 1.0, -11], ppm: 90 });
  const ropesBack = card(scene, 9, 3.2, (g, W, H) => drawRopes(g, W, H), { pos: [0.3, 0.1, -3.2], ppm: 140 });
  const HEAD = [-0.32, 0.08], head = card(scene, 1.4, 1.8, drawKiritoHero, { pos: [HEAD[0], HEAD[1] - 0.36, 0], ppm: 1000 });
  const FACE_X = HEAD[0] + HR;      // front of his face (3/4 view)
  const GL = 0.62, GY = 0.05, glove = card(scene, 4.0, 1.0, (g, W, H, ppm) => drawGlove(g, W * 0.048, H * 0.5, GL * ppm), { pos: [0, GY, 0.02], ppm: 1000 });
  const placeGlove = (fx, fy) => glove.position.set(fx + 2.0 - 0.192, fy, 0.02);   // the card is 4 m wide so the arm always runs off screen to the shoulder   // fx = world x of the knuckle front
  const ropeFront = card(scene, 6, 0.6, (g, W, H) => { drawRopes(g, W, H * 3, ['#c81e2a']); }, { pos: [0, -0.43, 0.6], rot: [0, 0, 0.05], ppm: 160 });
  const drops = DROPS.map(([x, y, z, s]) => card(scene, s * 2, s * 2.4, drawDrop, { pos: [x, y, z], ppm: 3000 }));
  // top light: a hard white cone onto the ring, dust floating in it
  addBeams([{ from: [-0.1, 3.4, -0.3], to: [-0.1, -1.2, -0.3], r0: 0.25, r1: 1.7 }], { col: '#fff3e2', intensity: 0.09 });
  const dust = card(overlay, 4, 3, () => {}, { pos: [-0.1, 0.4, -0.6], ppm: 300, overlay: true, opacity: 0.8 });
  const dustDraw = t => (g, W, H) => { g.clearRect(0, 0, W, H); const r = R(5); for (let k = 0; k < 70; k++) { const x = (r() * W + t * 8 * (r() - 0.3)) % W, y = (r() * H + t * 6) % H, a = 0.25 + 0.5 * r(), s = 1 + r() * 2.5;
    g.fillStyle = `rgba(255,240,220,${a * (0.6 + 0.4 * Math.sin(t * 2 + k))})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } };
  // chalk ruler across the gap (overlay, faces the camera)
  const CW = 0.34, chalk = card(overlay, CW, 0.1, () => {}, { pos: [0, 0.07, 0.05], ppm: 4000, overlay: true, opacity: 1 });
  const chalkDraw = (p, gap) => (g, W, H) => { g.clearRect(0, 0, W, H); if (p <= 0) return; const L = W / 2 - gap / CW * W / 2, R0 = W / 2 + gap / CW * W / 2, yy = H * 0.62, w = W * 0.006;
    chalkLine(g, [[L, yy], [R0, yy]], Math.min(1, p * 1.6), w, 3);
    for (const [x, d] of [[L, 0.15], [R0, 0.3]]) chalkLine(g, [[x, yy - H * 0.13], [x, yy + H * 0.13]], Math.max(0, Math.min(1, (p - d) * 3)), w, 9);
    for (let k = 1; k < 8; k++) { const x = L + (R0 - L) * k / 8; chalkLine(g, [[x, yy - H * (k % 4 ? 0.04 : 0.08)], [x, yy]], Math.max(0, Math.min(1, (p - 0.35 - k * 0.03) * 5)), w * 0.7, 20 + k); }
    if (p > 0.55) { const a = Math.min(1, (p - 0.55) * 3); g.globalAlpha = a; g.font = `900 ${H * 0.3}px "Marker Felt", "Comic Sans MS", Helvetica, sans-serif`; g.textAlign = 'left'; g.fillStyle = 'rgba(250,248,240,0.95)'; g.fillText('1 INCH', R0 + W * 0.02, yy + H * 0.3); g.globalAlpha = 1; } };
  // speed lines for the snap (overlay)
  const speed = card(overlay, 3.4, 1.8, () => {}, { pos: [0, 0.0, 0.3], ppm: 500, overlay: true, opacity: 1 });
  const speedDraw = u => (g, W, H) => { g.clearRect(0, 0, W, H); if (u <= 0 || u >= 1) return; const r = R(13); g.lineCap = 'round';
    for (let k = 0; k < 26; k++) { const y = H * (0.25 + r() * 0.5), x0 = W * (0.15 + r() * 0.5), len = W * (0.15 + r() * 0.35) * (1 - u * 0.5); g.strokeStyle = `rgba(255,250,240,${0.6 * (1 - u)})`; g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + len, y); g.stroke(); } };
  const flash = card(overlay, 8, 5, (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }, { pos: [0, 0, 0.6], ppm: 20, overlay: true, opacity: 0 });
  const rg = ring(overlay, camera, [-0.06, 0.06, 0.1], { t0: T_SNAP + 0.05, dur: 0.45, r1: 0.22, width: 0.03, rings: 1 });

  const G0 = 0.0;   // gap (m) added in front of the face when frozen: the glove sits one inch away
  const hp = new THREE.Vector3();
  return { frames: FR, update(f) {
    const t = f / 30, snap = Math.max(0, t - T_SNAP);
    // freeze: tiny drift (0.6 % speed); snap: the glove tears left through the air, Kirito slips under and right
    const gx = FACE_X + 0.025 + 0.004 * Math.sin(t * 0.7) - (snap > 0 ? num([[0, 0], [0.12, 0.42, 'out'], [0.22, 0.44], [0.7, 0.05, 'io'], [2, 0]], snap) : 0);   // follow-through, then retract
    placeGlove(gx, GY - (snap > 0 ? 0.04 * Math.min(1, snap / 0.2) : 0));
    const slip = snap > 0 ? 1 - Math.exp(-snap / 0.09) : 0;
    head.position.set(HEAD[0] - 0.05 * slip, HEAD[1] - 0.36 - 0.4 * slip, 0); head.rotation.z = num([[0, 0], [T_SNAP, 0.03, 'io']], t) + 0.25 * slip;
    DROPS.forEach(([x, y, z, s, vx, vy], i) => { const k = snap > 0 ? snap * 1.6 : 0; drops[i].position.set(FACE_X + 0.02 + (x + 0.05) * 0.7 + vx * (0.004 * t + k * 0.6), y + vy * (0.003 * t + k * 0.4) - k * k * 0.5, z); drops[i].quaternion.copy(camera.quaternion); });
    dust.quaternion.copy(camera.quaternion); dust.userData.redraw(dustDraw(t));
    const gap = gx - FACE_X; chalk.quaternion.copy(camera.quaternion); chalk.userData.redraw(chalkDraw(t >= CUTS[0] && t < T_SNAP ? (t - CUTS[0] - 0.25) / 1.2 : 0, gap));
    chalk.position.set(FACE_X + gap / 2, GY + 0.035, 0.06);
    speed.quaternion.copy(camera.quaternion); speed.userData.redraw(speedDraw(snap > 0 ? snap / 0.45 : 0));
    flash.material.uniforms.uI.value = snap > 0 && snap < 0.04 ? 0.55 : 0; rg.update(t);
    // camera
    const shake = snap > 0 && snap < 0.35 ? (1 - snap / 0.35) * 0.03 : 0, sh = (a, b) => shake * Math.sin(t * a + b);
    LOOK.dofAmt = 9; E.GLOW.on = true;
    if (t < CUTS[0]) {             // A: extreme close-up from under the bottom rope, below the chin, looking up; micro drift
      camera.fov = 34; camera.position.set(0.0 + 0.008 * Math.sin(t * 0.8), -0.24, 1.25 - 0.02 * t); camera.lookAt(-0.1, 0.07, 0);
    } else if (t < T_SNAP) {       // B: insert on the gap, slow push-in
      const u = (t - CUTS[0]) / (T_SNAP - CUTS[0]); LOOK.dofAmt = 2.5; E.GLOW.on = false; camera.fov = 26 - 4 * u; camera.position.set(FACE_X + 0.03, 0.02, 0.6 - 0.06 * u); camera.lookAt(FACE_X + 0.015, GY + 0.01, 0);
    } else {                       // C: back to the low angle, wider, for the snap, with a hit of shake
      camera.fov = 40; camera.position.set(0.0 + sh(71, 0), -0.26 + sh(53, 1), 1.3); camera.lookAt(-0.12 + sh(47, 2), 0.0, 0);
    }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    hp.set(FACE_X, 0.07, 0); hp.project(camera); LOOK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
  } };
}
