// SET (library, bx-sets): the title-fight arena. One build serves three set names from the shot tables:
//   arena_ring   - the ring: white canvas, four white ropes, padded posts (Kirito blue, Dex red, two white neutral), black apron skirt,
//                  steel ring steps, the lighting truss and its lamps overhead, the centre-hung screen, ringside tables, the timekeeper's bell;
//   arena_corner - Kirito's corner (the blue post): stool, spit bucket, towel on the top rope, the steel step where Nana's coins land;
//   arena_wide   - the whole bowl: 8,000 seats on four tiered banks, aisles with step lights, LED ribbon boards, banners, the roof rig.
// Light (bible): one hard white top light on the ring; the crowd black, lit only by phone screens and flashes; the ring a white island.
// Built like the real thing (references: pro boxing rings 16-24 ft inside the ropes, 4 ropes, ~1 m platform, 3-tread steel steps
// with diamond-plate treads, square lighting grid over the ring, centre-hung 4-sided screen). Scale matches the film's stick figures
// (Kirito 18 ~ 1.5 m): the ring is 5.6 m inside the ropes, ropes at 0.38 / 0.64 / 0.90 / 1.15 m.
// World: ring centre at the origin, canvas top at y = 0, arena floor at y = -1. Kirito's corner is (-x, +z), Dex's (+x, -z).
import * as K from '/core/kit.js'; import { paintedSteel, tube as steelTube, trussFace, eventFloor, bolt, weld, rust, grime, scratches, tape as gaffer, shade } from '/scenes/lib/set_detail.js';
import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js';
import { person as litPerson, RIM, billboards, cross, glow, dust, crispLook, FONT, scaleHex } from '/scenes/lib/set_kit.js'; const { THREE } = K;
import * as MT from '/scenes/lib/mat2d.js';

export const RING = { RH: 2.8, AH: 3.25, FY: -1.0, ROPES: [0.38, 0.64, 0.9, 1.15], POST: 1.32, TRUSS: 6.2, STEP_R: 0.25, STEP_D: 0.28, STEP_W: 0.72 };
const { RH, AH, FY, ROPES, POST, TRUSS } = RING;
export const CORNER = { kirito: [-RH, RH], dex: [RH, -RH] };
const COL = { canvas: '#ebe8e1', canvasS: '#b9b6c2', apron: '#15161f', rope: '#f3f0ea', ropeS: '#8d8b9a', kirito: '#1f4fd1', dex: '#a5121c', neutral: '#ecebef', steel: '#9aa0ad', steelD: '#4a4e5a' };
const R = K.rnd;
const SIDES = [0, Math.PI / 2, Math.PI, -Math.PI / 2];   // side groups: local +z = outward, cards face the ring

// ---------------------------------------------------------------- 2D art
/** the canvas floor seen from above: weave, top-light falloff, centre emblem, scuffs, rosin in the corners, apron border */
function drawCanvas(g, W, H, m) {
  const P = v => (v + AH) * m, r = R(31);
  g.fillStyle = COL.apron; g.fillRect(0, 0, W, H);
  // padded apron: quilted seams
  g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 2; for (let v = -AH; v < AH; v += 0.3) { g.beginPath(); g.moveTo(P(v), 0); g.lineTo(P(v), P(-RH - 0.05)); g.moveTo(P(v), P(RH + 0.05)); g.lineTo(P(v), H); g.moveTo(0, P(v)); g.lineTo(P(-RH - 0.05), P(v)); g.moveTo(P(RH + 0.05), P(v)); g.lineTo(W, P(v)); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 3; g.strokeRect(P(-AH + 0.04), P(-AH + 0.04), (2 * AH - 0.08) * m, (2 * AH - 0.08) * m);
  // canvas inside the posts (+5 cm under the ropes)
  const c0 = P(-RH - 0.06), cw = (2 * RH + 0.12) * m;
  g.fillStyle = COL.canvas; g.fillRect(c0, c0, cw, cw);
  g.save(); g.beginPath(); g.rect(c0, c0, cw, cw); g.clip();
  for (let i = 0; i < W * H / 900; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(80,70,90,0.06)'; g.fillRect(c0 + r() * cw, c0 + r() * cw, 1 + r() * 3, 1); }   // canvas weave
  // emblem: an original title-night seal, printed and worn
  const cx = W / 2, cy = H / 2, er = 1.05 * m; g.globalAlpha = 0.85;
  g.strokeStyle = '#2a3c8c'; g.lineWidth = 0.05 * m; g.beginPath(); g.arc(cx, cy, er, 0, 7); g.stroke(); g.lineWidth = 0.015 * m; g.beginPath(); g.arc(cx, cy, er * 0.8, 0, 7); g.stroke();
  g.fillStyle = '#2a3c8c'; g.font = FONT(0.17 * m); g.textAlign = 'center'; g.textBaseline = 'middle';
  const arcText = (txt, rad, a0, flip) => { const n = txt.length; for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.16 * (flip ? -1 : 1); g.save(); g.translate(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); g.rotate(a + (flip ? -Math.PI / 2 : Math.PI / 2)); g.fillText(txt[i], 0, 0); g.restore(); } };
  arcText('TITLE NIGHT', er * 0.9, -Math.PI / 2, false); arcText('EIGHT THOUSAND', er * 0.9, Math.PI / 2, true);
  g.fillStyle = '#b3121c'; const star = (x, y, s) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? s * 0.42 : s; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
  star(cx, cy, 0.42 * m); g.fillStyle = '#2a3c8c'; star(cx - 0.62 * m, cy, 0.09 * m); star(cx + 0.62 * m, cy, 0.09 * m); g.globalAlpha = 1;
  // wear on the print: canvas showing through
  for (let i = 0; i < 900; i++) { const a = r() * 6.28, d = r() * er * 1.1; g.fillStyle = `rgba(235,232,225,${0.4 + r() * 0.5})`; g.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + r() * 8, 1 + r() * 3); }
  // pivot scuffs (grey arcs), footprints of rosin, sweat blotches, corner rosin
  g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = P((r() - 0.5) * 4.6), y = P((r() - 0.5) * 4.6), rad = (0.06 + r() * 0.18) * m, a = r() * 6.28; g.strokeStyle = `rgba(120,112,130,${0.12 + r() * 0.2})`; g.lineWidth = (0.01 + r() * 0.025) * m; g.beginPath(); g.arc(x, y, rad, a, a + 0.6 + r() * 1.5); g.stroke(); }
  for (let i = 0; i < 40; i++) { const x = P((r() - 0.5) * 5), y = P((r() - 0.5) * 5), a = r() * 6.28; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(150,140,150,0.16)'; g.beginPath(); g.ellipse(0, 0, 0.13 * m, 0.045 * m, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0.17 * m, 0, 0.05 * m, 0.04 * m, 0, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 14; i++) { const x = P((r() - 0.5) * 4.4), y = P((r() - 0.5) * 4.4); g.fillStyle = 'rgba(150,145,165,0.18)'; g.beginPath(); g.ellipse(x, y, (0.08 + r() * 0.14) * m, (0.05 + r() * 0.1) * m, r() * 3, 0, 7); g.fill(); }
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let i = 0; i < 160; i++) { const a = r() * 1.57, d = Math.pow(r(), 1.6) * 1.1 * m; g.fillStyle = `rgba(255,255,255,${0.35 + r() * 0.5})`; g.fillRect(P(sx * RH) - sx * Math.cos(a) * d, P(sy * RH) - sy * Math.sin(a) * d, 2 + r() * 5, 2 + r() * 5); }
  // real canvas (STYLE.md maximum detail): weave, sweat blotches, rosin sole prints, black rubber scuffs, a taped repair, spill rings
  { const cx0 = c0, cw0 = cw; g.save(); g.globalCompositeOperation = 'multiply'; MT.fabric(g, cx0, cx0, cw0, cw0, m, { col: '#ffffff', weave: 0.0045, seed: 33, stains: 0.9, dust: 0.6 }); g.restore();
    for (let i = 0; i < 160; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 2.4; MT.shoePrint(g, P(Math.cos(a) * d), P(Math.sin(a) * d), m, r() * 6.28, { col: `rgba(255,255,255,${0.25 + r() * 0.3})`, seed: i, size: 0.24 }); }
    for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 2.3; MT.shoePrint(g, P(Math.cos(a) * d), P(Math.sin(a) * d), m, r() * 6.28, { col: `rgba(70,64,80,${0.08 + r() * 0.12})`, seed: 500 + i, size: 0.25 }); }
    MT.scuffs(g, cx0, cx0, cw0, cw0, m, { n: 260, seed: 41, black: 0.75 });
    for (let i = 0; i < 26; i++) MT.blotch(g, P((r() - 0.5) * 4), P((r() - 0.5) * 4), (0.03 + r() * 0.07) * m, (0.02 + r() * 0.05) * m, '#9a9284', 0.14, 300 + i);   // sweat drips
    MT.tape(g, P(1.1), P(-0.9), 0.5 * m, 0.05 * m, 0.4, { col: '#d9d6cc', sheen: 0.5, seed: 4 }); MT.tape(g, P(-1.6), P(1.3), 0.35 * m, 0.05 * m, -0.2, { col: '#d9d6cc', sheen: 0.5, seed: 5 });
    for (const [sx, sy] of [[-1, 1], [1, -1]]) { g.strokeStyle = 'rgba(120,110,95,0.18)'; g.lineWidth = 0.006 * m; g.beginPath(); g.ellipse(P(sx * (RH - 0.4)), P(sy * (RH - 0.4)), 0.22 * m, 0.16 * m, 0.4, 0, 7); g.stroke(); MT.blotch(g, P(sx * (RH - 0.4)), P(sy * (RH - 0.4)), 0.2 * m, 0.14 * m, '#8a8478', 0.12, sx + 9); }
    for (let i = 0; i < 40; i++) { const e = r() < 0.5 ? -1 : 1, along = (r() - 0.5) * 5.4, x = r() < 0.5 ? P(along) : P(e * (RH - 0.02 - r() * 0.25)), y = r() < 0.5 ? P(e * (RH - 0.02 - r() * 0.25)) : P(along);   // canvas creases near the edges
      g.strokeStyle = `rgba(80,76,96,${0.1 + r() * 0.1})`; g.lineWidth = (0.004 + r() * 0.006) * m; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 0.3 * m, y + (r() - 0.5) * 0.3 * m); g.stroke(); } }
  // the top light: brightest in the middle, falling off to the ropes (cool in the shadow)
  g.fillStyle = rgrad(g, cx, cy, cw * 0.72, 'rgba(255,252,246,0.0)', 'rgba(70,72,110,0.38)'); g.fillRect(c0, c0, cw, cw);
  g.restore();
  // seam where the canvas wraps the edge of the ring
  g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 4; g.strokeRect(c0, c0, cw, cw);
}

/** apron skirt (one side): black cloth hanging from the ring edge to the floor, an original print, folds, the light falling off downward */
function drawSkirt(g, W, H, m, side) {
  g.fillStyle = vgrad(g, 0, H, '#1d1f2b', '#07070b'); g.fillRect(0, 0, W, H);
  const r = R(50 + side); for (let i = 0; i < 26; i++) { const x = r() * W; g.fillStyle = 'rgba(255,255,255,0.025)'; g.fillRect(x, 0.12 * m, 0.04 * m, H); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + 0.04 * m, 0.12 * m, 0.03 * m, H); }
  g.fillStyle = '#e9e6f0'; g.fillRect(0, 0, W, 0.06 * m); g.fillStyle = '#8a8898'; g.fillRect(0, 0.06 * m, W, 0.015 * m);          // padded lip with white piping
  g.fillStyle = COL.kirito; g.fillRect(0, 0.16 * m, W, 0.035 * m); g.fillStyle = COL.dex; g.fillRect(0, 0.21 * m, W, 0.035 * m);
  g.font = FONT(0.3 * m); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(240,238,246,0.92)'; g.fillText(side % 2 ? 'EIGHT THOUSAND' : 'TITLE NIGHT', W / 2, 0.52 * m);
  g.font = FONT(0.09 * m, 700); g.fillStyle = 'rgba(180,182,200,0.7)'; g.fillText('★  CHAMPIONSHIP  BOXING  ★', W / 2, 0.75 * m);
  const rr = R(70 + side); for (let i = 0; i < 1800; i++) { g.fillStyle = 'rgba(7,7,11,0.8)'; g.fillRect(rr() * W, 0.35 * m + rr() * 0.5 * m, 1 + rr() * 3, 1); }   // cracked print
  MT.scuffs(g, 0, H * 0.55, W, H * 0.45, m, { n: 70, seed: 80 + side, black: 0.85 }); MT.grime(g, 0, 0, W, H, m, { amt: 0.8, edge: 'bottom', col: '60,55,50', seed: side + 3, specks: 0.5 });
  MT.tape(g, W * 0.31, H * 0.62, 0.22 * m, 0.05 * m, 0.1, { col: '#2a2a32', seed: side }); MT.tape(g, W * 0.72, H * 0.4, 0.16 * m, 0.05 * m, -0.2, { col: '#d9d6cc', seed: side + 4 });
}

/** a white rope seen from the side (flat = false: top light highlight, cool underside) or from above (flat = true) */
function drawRope(g, W, H, flat) {
  MT.tube(g, W, H, { col: '#eeebe4', chips: 0, rust: 0, flat, seed: W | 0 });
  const r = R(W | 0), m = W / 5.6;
  if (H >= 6) { const p = Math.max(4, H * 0.9); for (let x = -H; x < W; x += p) { g.strokeStyle = 'rgba(70,66,80,0.28)'; g.lineWidth = Math.max(1, p * 0.22); g.beginPath(); g.moveTo(x, H); g.lineTo(x + H * 0.7, 0); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = Math.max(0.6, p * 0.1); g.beginPath(); g.moveTo(x + p * 0.3, H); g.lineTo(x + p * 0.3 + H * 0.7, 0); g.stroke(); } }   // twisted strands showing through the sleeve
  for (let i = 0; i < W / 25; i++) { const x = r() * W; g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, H * 0.1); g.lineTo(x + 1 + r() * 3, H * 0.1 - 1 - r() * 2); g.stroke(); }   // fuzz on the top edge
  for (let x = 0; x < W; x += 0.9 * m) { g.fillStyle = 'rgba(60,58,70,0.35)'; g.fillRect(x, 0, 2, H); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(x + 2, 0, 1, H); }   // vinyl sleeve seams
  for (let i = 0; i < W / 40; i++) { const x = r() * W, w = (0.02 + r() * 0.12) * m; g.fillStyle = `rgba(110,100,95,${0.1 + r() * 0.2})`; g.fillRect(x, H * 0.4, w, H * 0.6); }   // sweat and rosin smudges where gloves and backs hit
  for (let i = 0; i < W / 60; i++) { const x = r() * W; g.fillStyle = 'rgba(20,18,24,0.35)'; g.fillRect(x, H * (0.3 + r() * 0.4), (0.01 + r() * 0.03) * m, 1 + r() * 2); }
  for (const u of [1 / 3, 2 / 3]) { const x = u * W, w = 0.07 * m; g.fillStyle = MT.rgba('#f8f6ef', 1); g.fillRect(x - w / 2, 0, w, H); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; for (let k = -w / 2; k < w / 2; k += 3) { g.beginPath(); g.moveTo(x + k, 0); g.lineTo(x + k + H * 0.5, H); g.stroke(); } }   // white athletic tape at the tie points
  g.fillStyle = 'rgba(10,10,14,0.85)'; g.fillRect(0, 0, H * 0.4, H); g.fillRect(W - H * 0.4, 0, H * 0.4, H);
  g.fillStyle = 'rgba(20,20,30,0.5)'; g.fillRect(0, 0, W, Math.max(1, H * 0.04)); g.fillRect(0, H - Math.max(1, H * 0.05), W, Math.max(1, H * 0.05));
}

/** corner post with its padded cover (front view; the card turns to the camera) */
function drawPost(g, W, H, m, col) {
  const X = W / 2, Y = y => H - (y - FY) * m, r = R(col.length * 7 + (col.charCodeAt(1) | 0));
  MT.steel(g, X - 0.035 * m, Y(POST + 0.02), 0.07 * m, Y(FY) - Y(POST + 0.02), m, { paint: '#3a3d46', wear: 0.9, rust: 0.7, seed: 5, brushed: 'v' });   // painted steel post, chipped, rust at the foot
  for (const y of [-0.12, -0.55]) MT.bolt(g, X, Y(y), m, { size: 0.02, rust: 0.6 });
  const pw = 0.2 * m, top = Y(POST - 0.04), bot = Y(0.24), path = () => { g.beginPath(); g.roundRect(X - pw / 2, top, pw, bot - top, pw * 0.35); };
  path(); g.fillStyle = col; g.fill(); g.save(); path(); g.clip();
  // vinyl: soft vertical folds, a specular strip from the hard top light, the far side in shade
  for (let i = 0; i < 9; i++) { const x = X - pw / 2 + r() * pw, w = (0.01 + r() * 0.03) * m; g.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.1})`; g.fillRect(x, top, w, bot - top); g.fillStyle = `rgba(255,255,255,${0.05 + r() * 0.08})`; g.fillRect(x + w, top, w * 0.5, bot - top); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(X - pw * 0.32, top, pw * 0.12, bot - top);
  g.fillStyle = rgrad(g, X, top, pw * 0.9, 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)'); g.fillRect(X - pw, top, pw * 2, pw);
  g.fillStyle = vgrad(g, top, bot, 'rgba(0,0,0,0)', 'rgba(0,0,30,0.45)'); g.fillRect(X - pw, top, pw * 2, bot - top);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(X + pw * 0.26, top, pw * 0.24, bot - top);
  // printed star badge, worn; stitched seams down both sides; black velcro straps where the ropes tie in, the vinyl pinched around them
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); const sy = Y(1.0); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.028 : 0.065) * m; g.lineTo(X + Math.cos(a) * q, sy + Math.sin(a) * q); } g.fill();
  for (let i = 0; i < 120; i++) { g.fillStyle = MT.rgba(col, 1); g.fillRect(X - 0.06 * m + r() * 0.12 * m, sy - 0.06 * m + r() * 0.12 * m, 1 + r() * 3, 1); }
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = Math.max(1, 0.002 * m); g.setLineDash([0.008 * m, 0.006 * m]); for (const dx of [-0.42, 0.42]) { g.beginPath(); g.moveTo(X + dx * pw, top + pw * 0.2); g.lineTo(X + dx * pw, bot - pw * 0.2); g.stroke(); } g.setLineDash([]);
  for (const y of ROPES) { const yy = Y(y); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(X - pw / 2, yy - 0.02 * m, pw, 0.04 * m); g.fillStyle = '#141418'; g.fillRect(X - pw / 2, yy - 0.014 * m, pw, 0.028 * m);
    for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(90,90,100,0.5)'; g.fillRect(X - pw / 2 + r() * pw, yy - 0.012 * m + r() * 0.024 * m, 1, 1); }
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(X - pw / 2, yy - 0.014 * m, pw, 1.5); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(X - pw / 2, yy + 0.02 * m, pw, 0.006 * m); }
  MT.scuffs(g, X - pw / 2, top, pw, bot - top, m, { n: 30, seed: 9, black: 0.5 }); MT.grime(g, X - pw / 2, top, pw, bot - top, m, { amt: 0.4, edge: 'bottom', seed: 3, specks: 1.5 });
  MT.tape(g, X - pw * 0.2, Y(0.52), 0.07 * m, 0.035 * m, 0.25, { col: '#d9d6cc', seed: 2 });
  g.restore(); g.strokeStyle = 'rgba(0,0,0,0.7)'; g.lineWidth = 2; path(); g.stroke();
}

/** steel diamond plate (treads of the ring steps): raised lozenges catching the top light, grime in the low spots */
function diamondPlate(g, x, y, w, h, m, seed, scuff = 1) {
  g.fillStyle = vgrad(g, y, y + h, '#a7adb9', '#7d828f'); g.fillRect(x, y, w, h);
  const r = R(seed), s = 0.03 * m; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let j = 0, yy = y; yy < y + h + s; yy += s * 0.6, j++) for (let xx = x + (j % 2 ? s * 0.5 : 0); xx < x + w + s; xx += s) { const a = j % 2 ? 0.6 : -0.6;
    g.save(); g.translate(xx, yy); g.rotate(a); g.fillStyle = '#5f6470'; g.beginPath(); g.ellipse(0, 1, s * 0.34, s * 0.09, 0, 0, 7); g.fill(); g.fillStyle = '#d9dee8'; g.beginPath(); g.ellipse(0, -0.5, s * 0.3, s * 0.065, 0, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 40 * scuff; i++) { g.fillStyle = `rgba(40,38,50,${0.05 + r() * 0.12})`; g.beginPath(); g.ellipse(x + r() * w, y + r() * h, (0.02 + r() * 0.08) * m, (0.01 + r() * 0.03) * m, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 25 * scuff; i++) { g.strokeStyle = `rgba(255,255,255,${0.15 + r() * 0.3})`; g.lineWidth = 1; const x0 = x + r() * w, y0 = y + r() * h; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (r() - 0.5) * 0.1 * m, y0 + (r() - 0.5) * 0.03 * m); g.stroke(); }
  g.fillStyle = rgrad(g, x + w * 0.5, y + h * 0.55, w * 0.4, 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0)'); g.fillRect(x, y, w, h);   // the worn shiny path down the middle
  for (let i = 0; i < 5 * scuff; i++) MT.shoePrint(g, x + w * (0.25 + r() * 0.5), y + h * (0.3 + r() * 0.5), m, -1.57 + (r() - 0.5) * 0.6, { col: `rgba(250,250,245,${0.18 + r() * 0.2})`, seed: seed + i, size: 0.26 });   // rosin off the shoes
  MT.grime(g, x, y, w, h, m, { amt: 0.7, edge: 'bottom', seed, specks: 2 }); MT.grime(g, x, y, w, h, m, { amt: 0.4, edge: 'left', seed: seed + 1, specks: 0 }); MT.grime(g, x, y, w, h, m, { amt: 0.4, edge: 'right', seed: seed + 2, specks: 0 });
  for (let i = 0; i < 4; i++) MT.rustStreak(g, x + (r() < 0.5 ? 0.02 + r() * 0.05 : w / m - 0.07 + r() * 0.05) * m, y + r() * h * 0.8, 0.04 * m, m, seed + i, 0.6);
  // anti-slip nosing: yellow and black hazard tape along the front edge, worn through in the middle
  { const th = 0.035 * m; g.save(); g.beginPath(); g.rect(x, y, w, th); g.clip(); g.fillStyle = '#e8c21a'; g.fillRect(x, y, w, th); g.fillStyle = '#16161a'; for (let xx = x - th; xx < x + w; xx += th * 1.4) { g.beginPath(); g.moveTo(xx, y + th); g.lineTo(xx + th * 0.7, y + th); g.lineTo(xx + th * 1.4, y); g.lineTo(xx + th * 0.7, y); g.fill(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(150,155,165,0.9)'; g.fillRect(x + w * (0.3 + r() * 0.4), y + r() * th, 2 + r() * 5, 1 + r() * 2); } g.restore(); }
  g.restore(); g.strokeStyle = '#3d414c'; g.lineWidth = Math.max(2, 0.006 * m); g.strokeRect(x + 1, y + 1, w - 2, h - 2);
  for (const [u, v] of [[0.04, 0.25], [0.96, 0.25], [0.04, 0.8], [0.96, 0.8]]) MT.bolt(g, x + u * w, y + v * h, m, { size: 0.014, kind: 'screw', rust: 0.5, washer: false });
}

/** the corner spit bucket (front view, W x H card, m px/m): a white moulded plastic pail 0.3 m tall, top-lit. Built from photos of corner buckets:
 *  rolled rim lip with thickness, two moulded rings, wire bail with a plastic grip hooked into ear lugs, water inside with the top light
 *  in it, a yellow cellulose sponge on the rim, a strip of blue tape with a marker label, scuffs, drips running down, a wet ring under it. */
function drawBucket(g, W, H, m) {
  const cx = W / 2, top = 0.12 * m, bot = H - 0.015 * m, rt = 0.15 * m, rb = 0.12 * m, r = R(5);
  const body = () => { g.beginPath(); g.moveTo(cx - rt, top); g.lineTo(cx - rb, bot - 0.012 * m); g.quadraticCurveTo(cx - rb, bot, cx - rb + 0.012 * m, bot); g.lineTo(cx + rb - 0.012 * m, bot); g.quadraticCurveTo(cx + rb, bot, cx + rb, bot - 0.012 * m); g.lineTo(cx + rt, top); g.closePath(); };
  g.fillStyle = 'rgba(120,140,180,0.35)'; g.beginPath(); g.ellipse(cx + 0.01 * m, bot, rb * 1.5, 0.02 * m, 0, 0, 7); g.fill();   // wet ring on the apron
  body(); const gr = g.createLinearGradient(cx - rt, 0, cx + rt, 0); gr.addColorStop(0, '#9aa0b4'); gr.addColorStop(0.18, '#f4f5fa'); gr.addColorStop(0.32, '#ffffff'); gr.addColorStop(0.6, '#d6d8e2'); gr.addColorStop(0.88, '#8e93a6'); gr.addColorStop(1, '#6c7186'); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = vgrad(g, top, bot, 'rgba(255,255,255,0)', 'rgba(60,70,110,0.35)'); g.fillRect(0, 0, W, H);   // falls off toward the floor, cool bounce
  for (const v of [0.3, 0.62]) { const y = top + (bot - top) * v; g.strokeStyle = 'rgba(90,95,120,0.55)'; g.lineWidth = 0.006 * m; g.beginPath(); g.ellipse(cx, y, rt - (rt - rb) * v, 0.012 * m, 0, 0.1, Math.PI - 0.1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.003 * m; g.beginPath(); g.ellipse(cx, y - 0.005 * m, rt - (rt - rb) * v, 0.012 * m, 0, 0.2, Math.PI - 0.2); g.stroke(); }   // moulded rings
  scratches(g, cx - rt, top, rt * 2, bot - top, 40, 11, { m, len: 0.03, bright: 0.2 }); grime(g, cx - rt, top, rt * 2, bot - top, 6, 0.35, { bottom: 0.35, specks: 0.3 });
  for (let i = 0; i < 4; i++) { const x = cx - rt * 0.6 + r() * rt * 1.2, y0 = top + 0.02 * m, L = (0.06 + r() * 0.14) * m; g.fillStyle = 'rgba(150,175,220,0.35)'; g.fillRect(x, y0, 0.006 * m, L); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(x, y0, 0.002 * m, L); g.beginPath(); g.arc(x + 0.003 * m, y0 + L, 0.006 * m, 0, 7); g.fillStyle = 'rgba(170,195,235,0.7)'; g.fill(); }   // drips
  // blue tape label with marker writing, slightly crooked
  g.save(); g.translate(cx + 0.01 * m, top + 0.13 * m); g.rotate(-0.05); g.fillStyle = '#2456d6'; g.fillRect(-0.07 * m, -0.022 * m, 0.14 * m, 0.044 * m); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-0.07 * m, -0.02 * m, 0.14 * m, 0.008 * m);
  g.fillStyle = '#f4f4fa'; g.font = `italic 800 ${0.026 * m}px "Liberation Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KIRITO', 0, 0.002 * m); g.restore();
  g.restore(); body(); g.strokeStyle = 'rgba(40,44,60,0.85)'; g.lineWidth = 0.004 * m; g.stroke();
  // the opening: inner wall, water with the top light in it, the rolled lip
  g.fillStyle = '#5a6074'; g.beginPath(); g.ellipse(cx, top, rt, 0.04 * m, 0, 0, 7); g.fill(); g.fillStyle = vgrad(g, top - 0.03 * m, top + 0.03 * m, '#2a4a7a', '#8ab0e0'); g.beginPath(); g.ellipse(cx, top + 0.006 * m, rt * 0.9, 0.032 * m, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(cx - 0.03 * m, top + 0.004 * m, 0.04 * m, 0.008 * m, 0, 0, 7); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 0.012 * m; g.beginPath(); g.ellipse(cx, top, rt, 0.04 * m, 0, Math.PI * 0.95, Math.PI * 2.05); g.stroke(); g.strokeStyle = '#a8adbe'; g.lineWidth = 0.01 * m; g.beginPath(); g.ellipse(cx, top + 0.004 * m, rt, 0.04 * m, 0, 0.05, Math.PI - 0.05); g.stroke();
  // sponge on the rim (cellulose: pores, a darker wet half)
  g.save(); g.translate(cx + 0.06 * m, top - 0.012 * m); g.rotate(0.18); g.fillStyle = '#e8c23a'; g.beginPath(); g.roundRect(-0.05 * m, -0.022 * m, 0.1 * m, 0.045 * m, 0.012 * m); g.fill(); g.fillStyle = 'rgba(150,100,10,0.45)'; g.fillRect(-0.05 * m, 0.004 * m, 0.1 * m, 0.02 * m);
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(120,80,0,0.6)'; g.beginPath(); g.arc((r() - 0.5) * 0.09 * m, (r() - 0.5) * 0.038 * m, (0.002 + r() * 0.003) * m, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,250,200,0.7)'; g.fillRect(-0.045 * m, -0.02 * m, 0.08 * m, 0.006 * m); g.restore();
  // wire bail with a black grip, hooked into ear lugs
  g.strokeStyle = '#6a6e7a'; g.lineWidth = 0.006 * m; g.beginPath(); g.moveTo(cx - rt + 0.006 * m, top + 0.03 * m); g.bezierCurveTo(cx - rt - 0.02 * m, top - 0.09 * m, cx + rt + 0.02 * m, top - 0.09 * m, cx + rt - 0.006 * m, top + 0.03 * m); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 0.002 * m; g.stroke(); g.fillStyle = '#1a1a20'; g.beginPath(); g.roundRect(cx - 0.05 * m, top - 0.085 * m, 0.1 * m, 0.022 * m, 0.01 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(cx - 0.045 * m, top - 0.083 * m, 0.08 * m, 0.004 * m);
  for (const sd of [-1, 1]) { g.fillStyle = '#e6e8f0'; g.beginPath(); g.roundRect(cx + sd * rt - 0.012 * m, top + 0.015 * m, 0.024 * m, 0.03 * m, 0.006 * m); g.fill(); g.strokeStyle = 'rgba(40,44,60,0.7)'; g.lineWidth = 2; g.stroke(); }
}

/** a coin lying flat (seen from above): worn silver-gold disc with a rim, a relief and a glint */
export function drawCoin(g, x, y, rad, seed = 1, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#6e5c3a'; g.beginPath(); g.arc(rad * 0.04, rad * 0.06, rad, 0, 7); g.fill();
  g.fillStyle = rgrad(g, -rad * 0.3, -rad * 0.35, rad * 1.3, '#fff3cf', '#b8944e'); g.beginPath(); g.arc(0, 0, rad, 0, 7); g.fill();
  g.strokeStyle = 'rgba(90,70,30,0.8)'; g.lineWidth = rad * 0.08; g.beginPath(); g.arc(0, 0, rad * 0.86, 0, 7); g.stroke();
  for (let i = 0; i < 48; i++) { const a = i / 48 * 6.28; g.strokeStyle = 'rgba(120,95,45,0.6)'; g.lineWidth = rad * 0.025; g.beginPath(); g.moveTo(Math.cos(a) * rad * 0.93, Math.sin(a) * rad * 0.93); g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); g.stroke(); }
  g.fillStyle = 'rgba(140,110,55,0.55)'; g.beginPath(); g.arc(0, -rad * 0.08, rad * 0.32, 0, 7); g.fill(); g.fillRect(-rad * 0.22, rad * 0.22, rad * 0.44, rad * 0.14);   // a worn head in relief
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-rad * 0.38, -rad * 0.45, rad * 0.22, rad * 0.07, -0.7, 0, 7); g.fill(); g.restore();
}

/** one row of the crowd seen from the ring (seated people facing us). Returns phone points [u (m along), v (m up)].
 *  lit: 0..1 spill from the ring; eyes: draw white dot eyes (near rows); aisles: list of [u0, u1] gaps */
function drawCrowdRow(g, W, H, m, { seed, lit, eyes, aisles = [], phones = 0.12, pitch = 0.56 }) {
  const r = R(seed), out = [], base = H - 0.02 * m;
  const pal = ['#2b2f45', '#3b2630', '#24303a', '#3a3a42', '#4a3a2a', '#2a3a2f', '#55282c', '#1e1e26', '#4f5468', '#663a3a', '#3d4a66', '#6a5a3a'];
  const L = W / m, rimA = Math.min(0.9, 0.08 + lit * 1.1);
  for (let u = pitch * 0.5 + r() * 0.1; u < L; u += pitch * (0.92 + r() * 0.16)) {
    if (aisles.some(([a, b]) => u > a && u < b)) continue;
    if (r() < 0.04) continue;                                   // an empty seat
    const x = u * m, k = 0.92 + r() * 0.16, sh = 0.21 * k * m, hy = base - (1.08 + (r() - 0.5) * 0.08) * k * m, hr = 0.15 * k * m, shY = base - 0.86 * k * m, lean = (r() - 0.5) * 0.06 * m;
    const cs = scaleHex(pal[Math.floor(r() * pal.length)], 0.2 + lit * 0.75);
    // seated person seen from the front: seat back behind, shins and shoes on the floor, knees and lap, torso, sleeves to the lap, garment details
    const dk = scaleHex(pal[0], 0.1), ax = x + lean, seatY = base - 0.45 * k * m, near = m > 55, gtype = Math.floor(r() * 4), pants = scaleHex(['#20232e', '#2e3446', '#3a3228', '#1a1a1e'][Math.floor(r() * 4)], 0.2 + lit * 0.7);
    if (near) { g.fillStyle = scaleHex('#2a2c38', 0.25 + lit * 0.5); g.beginPath(); g.roundRect(ax - sh * 1.05, shY - 0.02 * m, sh * 2.1, seatY - shY + 0.05 * m, 0.05 * m); g.fill();   // the seat back
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(ax - sh * 1.0, shY, sh * 2.0, 0.012 * m); }
    for (const sd of [-1, 1]) { const kx = x + sd * sh * 0.42; g.fillStyle = pants; g.beginPath(); g.roundRect(kx - 0.07 * k * m, seatY - 0.02 * m, 0.14 * k * m, base - seatY - 0.04 * m, 0.04 * m); g.fill();   // shin
      g.fillStyle = scaleHex(r() < 0.4 ? '#9a9aa4' : '#2a2a30', 0.2 + lit * 0.6); g.beginPath(); g.ellipse(kx + sd * 0.02 * m, base - 0.03 * m, 0.09 * k * m, 0.035 * m, 0, 0, 7); g.fill(); g.fillStyle = `rgba(230,230,240,${0.15 + lit * 0.3})`; g.fillRect(kx - 0.07 * m, base - 0.012 * m, 0.16 * m, Math.max(1, 0.008 * m));   // shoe + sole
      g.fillStyle = scaleHex(pants, 1.25); g.beginPath(); g.ellipse(kx, seatY, 0.1 * k * m, 0.075 * k * m, 0, 0, 7); g.fill(); g.fillStyle = `rgba(255,250,240,${rimA * 0.35})`; g.beginPath(); g.ellipse(kx - 0.02 * m, seatY - 0.04 * m, 0.05 * k * m, 0.015 * m, 0, 0, 7); g.fill(); }   // knee, lit on top
    g.fillStyle = cs; g.beginPath(); g.moveTo(ax - sh, shY + 0.1 * m); g.bezierCurveTo(ax - sh, shY - 0.03 * m, ax - sh * 0.7, shY - 0.06 * m, ax - sh * 0.35, shY - 0.06 * m); g.lineTo(ax + sh * 0.35, shY - 0.06 * m);
    g.bezierCurveTo(ax + sh * 0.7, shY - 0.06 * m, ax + sh, shY - 0.03 * m, ax + sh, shY + 0.1 * m); g.lineTo(x + sh * 0.85, seatY + 0.02 * m); g.lineTo(x - sh * 0.85, seatY + 0.02 * m); g.closePath(); g.fill();
    if (near) { g.lineCap = 'round';
      if (gtype === 0) { g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = Math.max(1, 0.008 * m); g.beginPath(); g.moveTo(ax, shY - 0.04 * m); g.lineTo(x, seatY); g.stroke(); g.fillStyle = scaleHex(pal[2], 0.3 + lit * 0.6); g.beginPath(); g.ellipse(ax, shY - 0.05 * m, sh * 0.6, 0.05 * m, 0, Math.PI, 0); g.fill(); }   // zip jacket with a hood behind the neck
      else if (gtype === 1) { g.fillStyle = scaleHex(['#e8e4d8', '#c8a030', '#3a6ad8'][Math.floor(r() * 3)], 0.2 + lit * 0.7); g.beginPath(); g.arc(ax, shY + 0.16 * m, 0.06 * m, 0, 7); g.fill(); }   // t-shirt print
      else if (gtype === 2) { g.fillStyle = 'rgba(240,240,245,0.5)'; g.beginPath(); g.moveTo(ax - 0.05 * m, shY - 0.05 * m); g.lineTo(ax, shY + 0.05 * m); g.lineTo(ax + 0.05 * m, shY - 0.05 * m); g.fill(); }   // shirt collar
      else { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = Math.max(1, 0.005 * m); for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(ax + sd * 0.03 * m, shY - 0.04 * m); g.lineTo(ax + sd * 0.035 * m, shY + 0.14 * m); g.stroke(); } }   // hoodie strings
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(ax - sh * 0.85, seatY - 0.04 * m, sh * 1.7, 0.04 * m); }   // waist fold
    const arms = r(); g.lineCap = 'round';
    for (const sd of [-1, 1]) { g.strokeStyle = scaleHex(cs.startsWith('rgb') ? '#3a3a44' : cs, 1); g.strokeStyle = cs; g.lineWidth = 0.075 * k * m;
      const hx = arms < 0.7 ? x + sd * sh * 0.3 : ax + sd * 0.04 * m, hy2 = arms < 0.7 ? seatY - 0.02 * m : shY + 0.12 * m;   // hands on the knees, or clapping in front of the chest
      g.beginPath(); g.moveTo(ax + sd * sh * 0.82, shY + 0.04 * m); g.quadraticCurveTo(ax + sd * sh * 0.95, shY + 0.22 * m, hx, hy2); g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = Math.max(1, 0.012 * m); g.beginPath(); g.moveTo(ax + sd * sh * 0.82 + sd * 0.035 * m, shY + 0.06 * m); g.quadraticCurveTo(ax + sd * sh * 0.95 + sd * 0.035 * m, shY + 0.22 * m, hx + sd * 0.03 * m, hy2); g.stroke();
      g.fillStyle = scaleHex('#2a2236', 0.5 + lit); g.beginPath(); g.arc(hx, hy2, 0.04 * k * m, 0, 7); g.fill(); }
    g.fillStyle = dk; g.beginPath(); g.ellipse(ax, shY - 0.045 * m, hr * 0.55, 0.035 * m, 0, 0, 7); g.fill();
    const ph = r() < phones;
    if (ph) { const s = r() < 0.5 ? -1 : 1, px = x + s * (0.12 + r() * 0.08) * m, py = hy - (0.08 + r() * 0.22) * m;
      g.strokeStyle = cs; g.lineWidth = 0.07 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * sh * 0.8, shY + 0.02 * m); g.lineTo(px, py + 0.08 * m); g.stroke();
      g.fillStyle = '#0c0c12'; g.fillRect(px - 0.035 * m, py - 0.06 * m, 0.07 * m, 0.12 * m); g.fillStyle = '#e8eeff'; g.fillRect(px - 0.012 * m, py - 0.05 * m, 0.012 * m, 0.012 * m);
      out.push([px / m, (base - py) / m]); }
    // black ball head, rim of the ring light along the top, dot eyes for the near rows
    g.fillStyle = scaleHex('#2a2236', 0.5 + lit); g.beginPath(); g.arc(x + lean, hy, hr, 0, 7); g.fill();
    g.strokeStyle = `rgba(255,250,240,${rimA})`; g.lineWidth = Math.max(1.5, 0.018 * m); g.beginPath(); g.arc(x + lean, hy, hr * 0.92, -2.6, -0.5); g.stroke();
    g.strokeStyle = `rgba(255,250,240,${rimA * 0.7})`; g.lineWidth = Math.max(1, 0.012 * m); g.beginPath(); g.moveTo(ax - sh * 0.95, shY + 0.02 * m); g.bezierCurveTo(ax - sh * 0.9, shY - 0.04 * m, ax - sh * 0.6, shY - 0.055 * m, ax - sh * 0.35, shY - 0.055 * m); g.moveTo(ax + sh * 0.35, shY - 0.055 * m); g.bezierCurveTo(ax + sh * 0.6, shY - 0.055 * m, ax + sh * 0.9, shY - 0.04 * m, ax + sh * 0.95, shY + 0.02 * m); g.stroke();
    if (ph) { g.fillStyle = 'rgba(170,190,255,0.14)'; g.beginPath(); g.arc(x + lean, hy, hr * 0.95, 0.3, 2.8); g.fill(); }   // phone glow on the face
    if (near && r() < 0.22) { const cc = scaleHex(pal[Math.floor(r() * pal.length)], 0.3 + lit * 0.8); g.fillStyle = cc; g.beginPath(); g.arc(x + lean, hy - hr * 0.1, hr * 1.02, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(x + lean + hr * 0.5, hy - hr * 0.1, hr * 0.7, hr * 0.12, 0, 0, 7); g.fill(); g.fillStyle = `rgba(255,250,240,${rimA * 0.5})`; g.fillRect(x + lean - hr * 0.6, hy - hr * 0.95, hr * 1.0, Math.max(1, hr * 0.06)); }   // a cap
    if (eyes) { const ex = (r() - 0.5) * 0.08 * hr; g.fillStyle = '#f4f0fa'; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + lean + ex + s * hr * 0.33, hy - hr * 0.05, hr * 0.12, 0, 7); g.fill(); } }
  }
  return out;
}

// ---------------------------------------------------------------- the set
/** arena(E, o): builds the arena. o.focus: 'ring' | 'corner' | 'wide' (sets texture detail where the camera will be);
 *  o.crowd (default true), o.coins (0..3 on Kirito's step), o.stool (corner stool in the ring), o.flashRate (phone flashes per second).
 *  Returns {RING, CORNER, anchors, person, lightAt, setCrowd, screen, update(t), bb}. Call update(t) AFTER placing the camera. */
export function arena(E, o = {}) {
  const { scene, camera, GLOW, INK, SKY } = E, focus = o.focus || 'ring', bb = billboards();
  INK.on = false; SKY.top = K.hex('#000000'); SKY.hor = K.hex('#000000'); SKY.cloud = K.hex('#000000'); SKY.cloudShd = K.hex('#000000'); SKY.cover = 0;
  GLOW.thresh = 0.86; GLOW.amount = 0.55; GLOW.tint = K.hex('#fff4e6');
  crispLook(E, { vig: 0.3, contrast: 1.14, shdTint: '#4a50a0', hiTint: '#fff2e0', split: 0.05, dofAmt: 7, dofRange: 0.35 });
  const ext = focus === 'wide' ? 1 : 0;   // the wide set paints more of the bowl at higher resolution, the ring a little less

  // ---- arena floor: black, a cool pool of spill around the ring
  card(scene, 90, 90, (g, W, H) => { g.fillStyle = '#050508'; g.fillRect(0, 0, W, H); g.fillStyle = rgrad(g, W / 2, H / 2, 14 * W / 90, 'rgba(60,62,84,1)', 'rgba(5,5,8,0)'); g.fillRect(0, 0, W, H);
    const r = R(4); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.04})`; g.fillRect(r() * W, r() * H, 2, 2); }
    g.strokeStyle = 'rgba(120,120,150,0.25)'; g.lineWidth = 2; for (let d = 4.7; d < 13; d += 0.9) { const p = d * W / 90; g.strokeRect(W / 2 - p, H / 2 - p, p * 2, p * 2); } },   // seat-row lines on the floor
    { pos: [0, FY, 0], rot: [-Math.PI / 2, 0, 0], ppm: 22 });

  // ---- ringside floor: sealed concrete with seams, cable runs taped down with gaffer, spike tape, scuffs and spills (drawn only around the ring)
  card(scene, 17, 17, (g, W, H) => { const m = W / 17, r = R(61), P = v => (v + 8.5) * m;
    g.fillStyle = '#16171c'; g.fillRect(0, 0, W, H); MT.grime(g, 0, 0, W, H, m, { amt: 0.3, edge: 'top', col: '0,0,0', seed: 2, specks: 0.4 });
    for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.25)'; g.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 2); }
    g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 3; for (let v = -8.5; v < 8.5; v += 3) { g.beginPath(); g.moveTo(P(v), 0); g.lineTo(P(v), H); g.moveTo(0, P(v)); g.lineTo(W, P(v)); g.stroke(); }   // slab joints
    for (let i = 0; i < 18; i++) MT.blotch(g, r() * W, r() * H, (0.2 + r() * 0.6) * m, (0.1 + r() * 0.3) * m, '#000000', 0.25, 100 + i);
    MT.scuffs(g, 0, 0, W, H, m, { n: 260, seed: 7, black: 0.92 });
    const run = (pts, w) => { MT.cable(g, pts.map(([x, z]) => [P(x), P(z)]), w * m, { seed: pts.length }); for (let k = 0; k < pts.length - 1; k++) { const [x0, z0] = pts[k], [x1, z1] = pts[k + 1], n = Math.floor(Math.hypot(x1 - x0, z1 - z0) / 1.2);
      for (let q = 1; q <= n; q++) { const u = q / (n + 1); MT.tape(g, P(x0 + (x1 - x0) * u) - 0.09 * m, P(z0 + (z1 - z0) * u) - 0.025 * m, 0.18 * m, 0.05 * m, Math.atan2(z1 - z0, x1 - x0) + Math.PI / 2, { col: '#1d1d22', seed: q + k * 9 }); } } };
    run([[-4.5, -1.2], [-3.4, -1.0], [-3.4, 3.5], [-0.8, 3.5]], 0.03); run([[-4.5, -0.9], [-3.55, -0.6], [-3.55, -3.5], [3.5, -3.5], [3.5, 0.5]], 0.025); run([[4.6, 2.2], [3.6, 2.2], [3.6, 3.6]], 0.03);
    for (const [x, z] of [[-3.25, 3.25], [3.25, -3.25], [3.25, 3.25], [-3.25, -3.25]]) for (const [dx, dz] of [[1, 0], [0, 1]]) { g.fillStyle = '#e8c21a'; g.save(); g.translate(P(x), P(z)); g.rotate(dx ? 0 : Math.PI / 2); g.fillRect(-0.15 * m, -0.02 * m, 0.3 * m, 0.04 * m); g.restore(); }   // spike marks
  }, { pos: [0, FY + 0.003, 0], rot: [-Math.PI / 2, 0, 0], ppm: 110 });

  // ---- the ring
  const cvPPM = focus === 'wide' ? 300 : 560;
  card(scene, 2 * AH, 2 * AH, (g, W, H) => drawCanvas(g, W, H, W / (2 * AH)), { pos: [0, 0, 0], rot: [-Math.PI / 2, 0, 0], ppm: cvPPM });
  SIDES.forEach((a, i) => { const grp = new THREE.Group(); grp.rotation.y = a; scene.add(grp);
    const sk = card(scene, 2 * AH, -FY, (g, W, H) => drawSkirt(g, W, H, W / (2 * AH), i), { pos: [0, FY / 2, AH], rot: [0, 0, 0], ppm: 160 }); grp.add(sk);
    // ropes: four per side between the posts, plus the vertical spacer straps at the thirds
    ROPES.forEach(y => grp.add(cross(scene, [-RH, y, RH], [RH, y, RH], 0.042, drawRope, { ppm: focus === 'wide' ? 160 : 300 })));
    for (const u of [-RH / 3, RH / 3]) grp.add(cross(scene, [u, ROPES[0] - 0.03, RH], [u, ROPES[3] + 0.03, RH], 0.035, (g, W, H, flat) => { g.fillStyle = flat ? '#2e2e3a' : vgrad(g, 0, H, '#3a3a48', '#16161e'); g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 1.5; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(0, H * 0.18); g.lineTo(W, H * 0.18); g.moveTo(0, H * 0.82); g.lineTo(W, H * 0.82); g.stroke(); g.setLineDash([]); }, { ppm: 300 }));
  });
  // posts (turn to the camera) + a top cap seen from above
  for (const [sx, sz] of [[-1, 1], [1, -1], [1, 1], [-1, -1]]) { const col = sx < 0 && sz > 0 ? COL.kirito : sx > 0 && sz < 0 ? COL.dex : COL.neutral;
    bb.add(card(scene, 0.3, POST - FY + 0.05, (g, W, H) => drawPost(g, W, H, W / 0.3, col), { pos: [sx * (RH + 0.02), (POST + FY + 0.05) / 2, sz * (RH + 0.02)], ppm: 700 }));
    card(scene, 0.22, 0.22, (g, W, H) => { g.fillStyle = col; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 1, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(W * 0.45, H * 0.45, W * 0.25, 0, 7); g.fill(); }, { pos: [sx * (RH + 0.02), POST - 0.03, sz * (RH + 0.02)], rot: [-Math.PI / 2, 0, 0], ppm: 400 }); }

  // ---- steel ring steps: Kirito's (by the blue post, on the +z face) and Dex's (by the red post, on the -z face)
  const steps = (sx, sz, hi) => { const grp = new THREE.Group(); scene.add(grp); grp.position.set(sx * (RH - 0.45), 0, sz * AH); grp.rotation.y = sz > 0 ? 0 : Math.PI;
    const { STEP_R: SR, STEP_D: SD, STEP_W: SW } = RING, treads = [];
    for (let k = 1; k <= 3; k++) { const y = -SR * k, z = SD * (k - 0.5);
      const tp = hi && k === 1 ? 3200 : hi ? 1400 : 500;
      treads.push(card(scene, SW, SD, (g, W, H) => { const m = W / SW; diamondPlate(g, 0, 0, W, H, m, 70 + k + sx * 3, 1.4);
        // worn yellow anti-slip strip on the nose, black rubber boot marks, chalky rosin dust carried from the ring
        const r = R(90 + k), ny = H - 0.045 * m; g.fillStyle = '#c9a417'; g.fillRect(0.02 * m, ny, W - 0.04 * m, 0.035 * m); g.fillStyle = 'rgba(40,30,10,0.35)'; for (let i = 0; i < 120; i++) g.fillRect(0.02 * m + r() * (W - 0.04 * m), ny + r() * 0.035 * m, 1 + r() * 3, 1 + r() * 2);
        for (let i = 0; i < 14; i++) { const cx = 0.03 * m + r() * (W - 0.06 * m), cy = ny + r() * 0.035 * m, sz = (0.004 + r() * 0.012) * m; g.fillStyle = '#9a9ca2'; g.beginPath(); for (let j = 0; j < 7; j++) { const a = j / 7 * 6.28, rr = sz * (0.5 + r()); g.lineTo(cx + Math.cos(a) * rr * 1.8, cy + Math.sin(a) * rr * 0.6); } g.fill(); }   // strip worn through to steel
        for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(10,10,12,${0.08 + r() * 0.1})`; g.lineWidth = (0.003 + r() * 0.005) * m; const x0 = (0.1 + r() * 0.5) * m, y0 = (0.06 + r() * 0.15) * m; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 0.04 * m, y0 + 0.02 * m, x0 + (0.06 + r() * 0.06) * m, y0 + (r() - 0.3) * 0.03 * m); g.stroke(); }
        g.fillStyle = 'rgba(240,238,232,0.18)'; g.beginPath(); g.ellipse(W * 0.5, H * 0.35, W * 0.3, H * 0.25, 0.2, 0, 7); g.fill(); grime(g, 0, 0, W, H, 70 + k, 0.4, { bottom: 0 }); }, { pos: [0, y, z], rot: [-Math.PI / 2, 0, 0], ppm: tp }));
      grp.add(treads[k - 1]);
      grp.add(card(scene, SW, SR, (g, W, H) => { const m = W / SW; MT.steel(g, 0, 0, W, H, m, { base: '#8e939e', brushed: 'h', wear: 0.9, rust: 0.6, seed: 20 + k, dents: 1.2 });
        MT.scuffs(g, 0, H * 0.3, W, H * 0.7, m, { n: 26, seed: k, black: 0.85 }); g.fillStyle = vgrad(g, 0, H * 0.1, '#e9ecf2', '#6a6f7a'); g.fillRect(0, 0, W, H * 0.09);   // kick marks; the bent nosing lip
        for (const u of [0.06, 0.5, 0.94]) MT.bolt(g, u * W, H * 0.3, m, { size: 0.016, rust: 0.4 }); if (k === 2) { g.font = FONT(0.05 * m, 800); g.fillStyle = 'rgba(240,240,245,0.55)'; g.textAlign = 'center'; g.fillText(sx < 0 ? 'BLUE CORNER' : 'RED CORNER', W / 2, H * 0.78); } },
        { pos: [0, y + SR / 2, z - SD / 2], ppm: hi ? 1400 : 500 })); }
    for (const s of [-1, 1]) {   // side stringers (stair profile) and the steel handrails
      grp.add(card(scene, SD * 3 + 0.04, SR * 4, (g, W, H) => { const m = W / (SD * 3 + 0.04), prof = [[0, 0], [0.04 * m, 0]];
        for (let k = 1; k <= 3; k++) { prof.push([(0.04 + SD * (k - 1)) * m, (SR * k) * m], [(0.04 + SD * k) * m, (SR * k) * m]); }
        g.save(); g.beginPath(); prof.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.clip();
        MT.steel(g, 0, 0, W, H, m, { paint: '#2e3038', wear: 1, rust: 0.8, seed: 40 + s, dents: 0.8 });   // powder-coated stringer plate, chipped, rusting from the floor up
        MT.weld(g, prof.slice(1).map(([a, b]) => [a + 0.012 * m, b + 0.012 * m]), m, { w: 0.007, seed: 3 + s });   // weld seam under each tread
        for (let k = 1; k <= 3; k++) for (const u of [0.25, 0.75]) MT.bolt(g, (0.04 + SD * (k - 1 + u)) * m, (SR * k + 0.05) * m, m, { size: 0.018, rust: 0.5 });
        MT.tape(g, W * 0.55, H * 0.72, 0.12 * m, 0.04 * m, -0.1, { col: '#e8c21a', seed: 7 }); g.restore();
        g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 3; g.beginPath(); prof.forEach(([a, b], i) => i ? g.lineTo(a, b + 2) : g.moveTo(a, b + 2)); g.stroke(); },
        { pos: [s * SW / 2, -SR * 2, (SD * 3 + 0.04) / 2 - 0.04], rot: [0, -Math.PI / 2, 0], ppm: hi ? 1200 : 400 }));
      const tube = (g, W, H, flat) => MT.tube(g, W, H, { col: '#c3c8d2', chips: 0.6, rust: 0.35, tapes: [[0.42, 0.47, '#1c1c22'], [0.9, 0.93, '#e8c21a']], seed: (W | 0) + s, flat });
      grp.add(cross(scene, [s * (SW / 2 + 0.02), -SR * 3 - 0.25 + 0.95, SD * 3], [s * (SW / 2 + 0.02), 0.85, 0.02], 0.035, tube, { ppm: 300 }));
      grp.add(cross(scene, [s * (SW / 2 + 0.02), FY, SD * 3], [s * (SW / 2 + 0.02), -SR * 3 - 0.25 + 0.95, SD * 3], 0.035, tube, { ppm: 300 }));
      grp.add(cross(scene, [s * (SW / 2 + 0.02), 0, 0.02], [s * (SW / 2 + 0.02), 0.85, 0.02], 0.035, tube, { ppm: 300 })); }
    return { grp, treads };
  };
  const kSteps = steps(-1, 1, focus === 'corner'), dSteps = steps(1, -1, false);
  const stepWorld = (k, u = 0, v = 0.5) => { const { STEP_R: SR, STEP_D: SD } = RING; return [-(RH - 0.45) + u, -SR * k + 0.002, AH + SD * (k - 1 + v)]; };   // a point on tread k of Kirito's steps

  // coins lying on the top tread (rounds already gone); the chunks spin/drop their own coin
  const coins = [];
  for (let i = 0; i < 3; i++) { const p = stepWorld(1, -0.12 + i * 0.1, 0.45 + (i % 2) * 0.12);
    const c = card(scene, 0.05, 0.05, (g, W, H) => drawCoin(g, W / 2, H / 2, W * 0.42, i, i * 1.3), { pos: [p[0], p[1] + 0.003, p[2]], rot: [-Math.PI / 2, 0, 0], ppm: 4000 }); c.visible = i < (o.coins ?? 0); coins.push(c); }

  // ---- Kirito's corner dressing: stool, bucket, towel on the top rope, water bottle; Dex's rosin box on the floor
  const kc = CORNER.kirito, prop = (w, h, pos, fn, ppm = 600) => bb.add(card(scene, w, h, (g, W, H) => fn(g, W, H, W / w), { pos: [pos[0], pos[1] + h / 2, pos[2]], ppm }));
  const stool = prop(0.5, 0.62, [kc[0] + 0.42, 0, kc[1] - 0.42], (g, W, H, m) => {   // corner stool: worn oak seat, steel tube legs welded to a ring, rubber feet, scuffs
    const leg = (a, b) => { g.save(); const L = Math.hypot(b[0] - a[0], b[1] - a[1]); g.translate(a[0], a[1]); g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); const c = new OffscreenCanvas(Math.max(2, L | 0), Math.max(2, 0.026 * m | 0)); MT.tube(c.getContext('2d'), c.width, c.height, { col: '#9ea4b0', chips: 0.8, rust: 0.5, seed: (a[0] | 0) }); g.drawImage(c, 0, -c.height / 2); g.restore(); };
    for (const [a, b] of [[[0.17, 0.12], [0.12, 0.6]], [[0.33, 0.12], [0.38, 0.6]], [[0.1, 0.12], [0.05, 0.6]], [[0.4, 0.12], [0.45, 0.6]]]) leg([a[0] * m, a[1] * m], [b[0] * m, b[1] * m]);
    leg([0.07 * m, 0.4 * m], [0.43 * m, 0.4 * m]); MT.weld(g, [[0.08 * m, 0.39 * m], [0.1 * m, 0.41 * m]], m, { w: 0.006 }); MT.weld(g, [[0.4 * m, 0.39 * m], [0.42 * m, 0.41 * m]], m, { w: 0.006 });
    for (const x of [0.06, 0.12, 0.38, 0.45]) { g.fillStyle = '#121214'; g.beginPath(); g.roundRect(x * m - 0.022 * m, H - 0.035 * m, 0.044 * m, 0.035 * m, 0.008 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(x * m - 0.018 * m, H - 0.033 * m, 0.03 * m, 2); }
    g.save(); g.beginPath(); g.roundRect(0.02 * m, 0.04 * m, 0.46 * m, 0.085 * m, 0.02 * m); g.clip(); MT.wood(g, 0.02 * m, 0.04 * m, 0.46 * m, 0.085 * m, m, { col: '#7a4e2c', seed: 14, worn: 0.8 }); g.restore();
    g.strokeStyle = 'rgba(30,15,5,0.8)'; g.lineWidth = 2; g.beginPath(); g.roundRect(0.02 * m, 0.04 * m, 0.46 * m, 0.085 * m, 0.02 * m); g.stroke();
    g.fillStyle = 'rgba(255,236,200,0.55)'; g.fillRect(0.05 * m, 0.045 * m, 0.3 * m, 0.006 * m); MT.bolt(g, 0.1 * m, 0.1 * m, m, { size: 0.01, kind: 'screw', washer: false }); MT.bolt(g, 0.4 * m, 0.1 * m, m, { size: 0.01, kind: 'screw', washer: false }); }, 1200);
  stool.visible = o.stool !== false;
  prop(0.36, 0.42, [kc[0] - 0.22, 0, kc[1] + 0.2], (g, W, H, m) => {   // spit bucket: scuffed white plastic, a strip of tape with a marker 'K', a funnel, a yellow sponge, water inside
    const body = () => { g.beginPath(); g.moveTo(0.03 * m, 0.1 * m); g.lineTo(0.33 * m, 0.1 * m); g.lineTo(0.3 * m, H - 0.01 * m); g.lineTo(0.06 * m, H - 0.01 * m); g.closePath(); };
    body(); g.fillStyle = 'linear'; g.fillStyle = vgrad(g, 0.1 * m, H, '#f4f4f8', '#9a9eac'); g.fill(); g.save(); body(); g.clip();
    const hg = g.createLinearGradient(0.03 * m, 0, 0.33 * m, 0); hg.addColorStop(0, 'rgba(0,0,0,0.25)'); hg.addColorStop(0.25, 'rgba(255,255,255,0.5)'); hg.addColorStop(0.45, 'rgba(255,255,255,0)'); hg.addColorStop(1, 'rgba(0,0,20,0.35)'); g.fillStyle = hg; g.fillRect(0, 0, W, H);
    for (const y of [0.16, 0.3]) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, y * m, W, 0.008 * m); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0, y * m + 0.008 * m, W, 0.003 * m); }   // moulded ribs
    MT.scuffs(g, 0, 0.1 * m, W, H, m, { n: 40, seed: 3, black: 0.7 }); MT.grime(g, 0, 0, W, H, m, { amt: 0.7, edge: 'bottom', seed: 5, specks: 2 });
    MT.tape(g, 0.1 * m, 0.19 * m, 0.13 * m, 0.045 * m, -0.05, { col: '#ece6d2', seed: 3 }); g.font = `800 ${0.035 * m}px "Liberation Sans", sans-serif`; g.fillStyle = '#1f4fd1'; g.fillText('K', 0.15 * m, 0.225 * m); g.restore();
    g.strokeStyle = 'rgba(30,30,40,0.6)'; g.lineWidth = 2; body(); g.stroke();
    g.fillStyle = '#d8d9e2'; g.beginPath(); g.ellipse(W / 2, 0.1 * m, 0.155 * m, 0.035 * m, 0, 0, 7); g.fill(); g.fillStyle = vgrad(g, 0.075 * m, 0.125 * m, '#3a4a5c', '#1a2230'); g.beginPath(); g.ellipse(W / 2, 0.102 * m, 0.13 * m, 0.026 * m, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(200,230,255,0.6)'; g.beginPath(); g.ellipse(W * 0.42, 0.098 * m, 0.05 * m, 0.006 * m, 0, 0, 7); g.fill();   // water glint
    g.fillStyle = '#e8c84a'; g.beginPath(); g.roundRect(0.2 * m, 0.045 * m, 0.11 * m, 0.065 * m, 0.02 * m); g.fill(); const rs = R(17); for (let i = 0; i < 120; i++) { g.fillStyle = rs() < 0.5 ? 'rgba(150,110,20,0.6)' : 'rgba(255,240,170,0.6)'; g.fillRect(0.2 * m + rs() * 0.11 * m, 0.045 * m + rs() * 0.065 * m, 2, 2); }
    g.strokeStyle = '#6a6e7c'; g.lineWidth = 0.008 * m; g.beginPath(); g.arc(W / 2, 0.13 * m, 0.16 * m, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 0.002 * m; g.stroke();
    g.fillStyle = '#2a2a33'; g.beginPath(); g.roundRect(W / 2 - 0.04 * m, -0.0 * m + 0.006 * m, 0.08 * m, 0.03 * m, 0.01 * m); g.fill(); }, 1000);
  prop(0.1, 0.26, [kc[0] - 0.12, 0, kc[1] + 0.36], (g, W, H, m) => { g.fillStyle = 'rgba(170,205,245,1)'; g.beginPath(); g.roundRect(0.01 * m, 0.06 * m, 0.08 * m, 0.2 * m, 0.02 * m); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(0.02 * m, 0.08 * m, 0.015 * m, 0.16 * m); g.fillStyle = '#1f4fd1'; g.fillRect(0.025 * m, 0.0, 0.05 * m, 0.065 * m); g.fillStyle = '#e8eef8'; g.fillRect(0.01 * m, 0.14 * m, 0.08 * m, 0.04 * m); });
  card(scene, 0.4, 0.5, (g, W, H) => { const m = W / 0.4, r = R(12);   // terry towel thrown over the top rope (fixed along the rope, not turned to camera)
    const edge = (x0, x1) => { g.beginPath(); g.moveTo(0.04 * m, 0.05 * m); g.bezierCurveTo(0.03 * m, 0.2 * m, 0.02 * m, 0.35 * m, x0 * m, H - 0.01 * m); g.quadraticCurveTo(0.12 * m, H - 0.05 * m, 0.2 * m, H - 0.02 * m); g.quadraticCurveTo(0.29 * m, H - 0.06 * m, x1 * m, H - 0.03 * m); g.bezierCurveTo(0.37 * m, 0.35 * m, 0.36 * m, 0.2 * m, 0.36 * m, 0.05 * m); g.closePath(); };
    edge(0.05, 0.37); g.fillStyle = vgrad(g, 0, H, '#fbfaf6', '#c9c8d4'); g.fill();
    g.save(); edge(0.05, 0.37); g.clip(); for (let i = 0; i < 2500; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.7)' : 'rgba(140,140,160,0.25)'; g.fillRect(r() * W, r() * H, 2, 2); }
    for (const [x, a] of [[0.11, 0.25], [0.19, 0.18], [0.27, 0.3]]) { g.fillStyle = `rgba(90,95,130,${a})`; g.beginPath(); g.moveTo(x * m, 0.12 * m); g.quadraticCurveTo((x + 0.02) * m, 0.3 * m, (x + 0.01) * m, H); g.lineTo((x + 0.035) * m, H); g.quadraticCurveTo((x + 0.04) * m, 0.3 * m, (x + 0.02) * m, 0.12 * m); g.fill(); }
    g.fillStyle = COL.kirito; g.fillRect(0, H - 0.09 * m, W, 0.025 * m); g.fillRect(0, H - 0.055 * m, W, 0.008 * m); g.restore();
    g.fillStyle = vgrad(g, 0, 0.09 * m, '#ffffff', '#b8b8c6'); g.beginPath(); g.roundRect(0.02 * m, 0.02 * m, 0.36 * m, 0.08 * m, 0.035 * m); g.fill();   // the roll over the rope
    g.strokeStyle = 'rgba(60,60,90,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0.05 * m, 0.085 * m); g.lineTo(0.35 * m, 0.085 * m); g.stroke(); },
    { pos: [kc[0] + 0.75, ROPES[3] - 0.2, kc[1] + 0.03], ppm: 900 });
  // rosin box: a shallow wooden tray of white powder on the floor by Dex's corner
  { const rx = CORNER.dex[0] + 0.85, rz = CORNER.dex[1] - 0.55, bw = 0.5, bd = 0.4, bh = 0.09;
    card(scene, bw, bd, (g, W, H) => { const m = W / bw; g.fillStyle = '#7a5030'; g.fillRect(0, 0, W, H); g.fillStyle = '#f2f0ea'; g.fillRect(0.03 * m, 0.03 * m, W - 0.06 * m, H - 0.06 * m); const r = R(8); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '190,185,180'},0.8)`; g.fillRect(0.03 * m + r() * (W - 0.06 * m), 0.03 * m + r() * (H - 0.06 * m), 3, 3); }
      g.fillStyle = 'rgba(170,160,150,0.6)'; g.beginPath(); g.ellipse(W * 0.45, H * 0.5, W * 0.18, H * 0.2, 0.3, 0, 7); g.fill(); g.fillStyle = '#a87850'; g.fillRect(0, 0, W, 0.012 * m); }, { pos: [rx, FY + bh, rz], rot: [-Math.PI / 2, 0, 0], ppm: 1200 });
    for (const [dx, dz, ry, w] of [[0, bd / 2, 0, bw], [0, -bd / 2, 0, bw], [bw / 2, 0, Math.PI / 2, bd], [-bw / 2, 0, Math.PI / 2, bd]]) card(scene, w, bh, (g, W, H) => { g.fillStyle = vgrad(g, 0, H, '#9a6a42', '#4a2e1a'); g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, 0, W, 3); }, { pos: [rx + dx, FY + bh / 2, rz + dz], rot: [0, ry, 0], ppm: 600 }); }

  // ---- ringside: timekeeper's table with the brass bell (-x side), press/judges tables on the -z and +x sides
  const table = (grp, x0, x1, z, { bell = false, seed = 1 } = {}) => { const L = x1 - x0, ty = FY + 0.74;
    grp.add(card(scene, L, 0.74, (g, W, H) => { const m = W / L; g.fillStyle = vgrad(g, 0, H, '#1a1b24', '#060608'); g.fillRect(0, 0, W, H); g.fillStyle = '#d9d6e2'; g.fillRect(0, 0, W, 0.025 * m); g.font = FONT(0.12 * m, 800); g.textAlign = 'center'; g.fillStyle = 'rgba(220,220,235,0.55)'; g.fillText(bell ? 'OFFICIALS' : 'PRESS', W / 2, 0.4 * m); }, { pos: [(x0 + x1) / 2, FY + 0.37, z - 0.3], rot: [0, Math.PI, 0], ppm: 200 }));
    grp.add(card(scene, L, 0.6, (g, W, H) => { const m = W / L, r = R(seed); g.fillStyle = '#20212b'; g.fillRect(0, 0, W, H); for (let u = 0.3; u < L - 0.2; u += 0.75 + r() * 0.2) { g.fillStyle = '#e8e6ef'; g.save(); g.translate(u * m, 0.32 * m); g.rotate((r() - 0.5) * 0.3); g.fillRect(0, 0, 0.21 * m, 0.15 * m); g.restore();
        g.fillStyle = '#2c2d36'; g.fillRect((u + 0.28) * m, 0.12 * m, 0.34 * m, 0.24 * m); g.fillStyle = '#9fc0ff'; g.globalAlpha = 0.5; g.fillRect((u + 0.29) * m, 0.13 * m, 0.32 * m, 0.03 * m); g.globalAlpha = 1; } }, { pos: [(x0 + x1) / 2, ty, z], rot: [-Math.PI / 2, 0, 0], ppm: 200 }));
    if (bell) grp.add(bellProp(scene, [(x0 + x1) / 2 - 0.2, ty, z - 0.05]));
  };
  { const g1 = new THREE.Group(); g1.rotation.y = -Math.PI / 2; scene.add(g1); table(g1, -1.6, 1.6, AH + 1.15, { bell: true, seed: 3 }); bb.list.push(...g1.children.filter(c => c.userData.bell)); }
  { const g2 = new THREE.Group(); g2.rotation.y = Math.PI; scene.add(g2); table(g2, -3.4, 3.4, AH + 1.15, { seed: 5 }); }
  { const g3 = new THREE.Group(); g3.rotation.y = Math.PI / 2; scene.add(g3); table(g3, -3.4, 0.9, AH + 1.15, { seed: 7 }); }

  // ---- the crowd: floor seats (8 rows) and four tiered banks (28 rows), each row = riser + seated people; aisles with step lights
  const crowd = [], phonePts = [], BANK0 = 13.5, ROWD = 0.85, ROWH = 0.45, NROW = 28;
  const addRow = (i, d, y, k, near) => { const grp = new THREE.Group(); grp.rotation.y = SIDES[i]; scene.add(grp);
    const L = 2 * d, ppm = Math.max(28, Math.round((near ? 150 : 95) * Math.pow(0.93, k) * (ext ? 0.85 : 1))), aisles = [];
    for (let a = -d + 4.5; a < d - 1; a += 9) aisles.push([a + d - 0.45, a + d + 0.45]);
    const lit = (near ? 0.75 : 0.55) * Math.exp(-(d - 5) / 6);
    let pts;
    const c = card(scene, L, 1.45, (g, W, H) => { pts = drawCrowdRow(g, W, H, W / L, { seed: 100 + i * 50 + k, lit, eyes: false, aisles, phones: 0.1 + (d > 20 ? 0.05 : 0) });
      const bl = near ? 1.3 : 1.1 + Math.min(1, k / 20); const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const q = c2.getContext('2d'); q.filter = `blur(${bl}px)`; q.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(c2, 0, 0); }, { pos: [0, y + 0.725, d + 0.25], rot: [0, Math.PI, 0], ppm });
    grp.add(c); crowd.push({ c, y0: y + 0.725, k, d, side: i });
    pts.forEach(([u, v]) => { const p = new THREE.Vector3(d - u, y + v, d + 0.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), SIDES[i]); phonePts.push(p); });   // canvas u runs from +x to -x after the pi turn
    return { grp, aisles, L };
  };
  if (o.crowd !== false) {
    for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) addRow(i, AH + 2.05 + k * 0.95, FY, k, true);   // floor seats (no risers)
    for (let i = 0; i < 4; i++) {
      const grp = new THREE.Group(); grp.rotation.y = SIDES[i]; scene.add(grp);
      // front wall of the bank with an LED ribbon board
      grp.add(card(scene, 2 * BANK0, 1.3, (g, W, H) => { const m = W / (2 * BANK0); g.fillStyle = '#08080c'; g.fillRect(0, 0, W, H); g.fillStyle = '#0d1430'; g.fillRect(0, 0.25 * m, W, 0.6 * m);
        g.font = FONT(0.42 * m); g.textBaseline = 'middle'; g.fillStyle = '#cfe0ff'; for (let x = 0.5 * m; x < W; x += 9 * m) { g.fillText('TITLE NIGHT', x, 0.56 * m); g.fillStyle = '#ff5a5a'; g.fillText('★', x + 3.8 * m, 0.56 * m); g.fillStyle = '#cfe0ff'; g.fillText('ROUND BY ROUND', x + 4.5 * m, 0.56 * m); }
        g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, 0.25 * m, W, 2); }, { pos: [0, FY + 0.65, BANK0], rot: [0, Math.PI, 0], ppm: 60 }));
      for (let k = 0; k < NROW; k++) { const d = BANK0 + k * ROWD, y = FY + 1.3 + k * ROWH, r = addRow(i, d, y, k + 8, false);
        // riser tread (seen from above in the wide shots): concrete, seat bottoms, aisle stairs with amber step lights
        r.grp.add(card(scene, r.L + 2 * ROWD, ROWD, (g, W, H) => { const m = W / (r.L + 2 * ROWD), rr = R(k * 7 + i); g.fillStyle = '#121218'; g.fillRect(0, 0, W, H); g.fillStyle = '#1d1d26'; g.fillRect(0, 0, W, 0.12 * m);
          for (let u = 0.3; u < W / m; u += 0.56) { g.fillStyle = rr() < 0.05 ? '#6a1a22' : '#2a1418'; g.fillRect(u * m, 0.35 * m, 0.42 * m, 0.32 * m); }
          for (const [a, b] of r.aisles) { g.fillStyle = '#2a2a33'; g.fillRect((a + ROWD) * m, 0, (b - a) * m, H); g.fillStyle = '#ffb347'; g.fillRect((a + ROWD) * m + 3, 0.04 * m, 0.06 * m, 0.03 * m); g.fillRect((b + ROWD) * m - 0.06 * m - 3, 0.04 * m, 0.06 * m, 0.03 * m); } },
          { pos: [0, y, d + ROWD / 2], rot: [-Math.PI / 2, 0, 0], ppm: ext ? 40 : 24 }));
        r.grp.add(card(scene, r.L + 2 * ROWD, ROWH, (g, W, H) => { g.fillStyle = '#0b0b10'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, 0, W, 2); }, { pos: [0, y - ROWH / 2, d], rot: [0, Math.PI, 0], ppm: 20 })); }
      // back wall: concourse light band, exit signs, a hanging banner per side
      const dB = BANK0 + NROW * ROWD, yB = FY + 1.3 + NROW * ROWH, LB = 2 * dB;
      grp.add(card(scene, LB, 9, (g, W, H) => { const m = W / LB, rr = R(i + 90); g.fillStyle = '#060608'; g.fillRect(0, 0, W, H); g.fillStyle = vgrad(g, H - 2.4 * m, H, '#0c0c12', '#2a2630'); g.fillRect(0, H - 2.4 * m, W, 2.4 * m);
        for (let x = 3; x < LB; x += 7) { g.fillStyle = '#141018'; g.fillRect(x * m, H - 2.2 * m, 2.4 * m, 2.2 * m); g.fillStyle = vgrad(g, H - 2.2 * m, H, '#4a3a2c', '#141018'); g.fillRect((x + 0.15) * m, H - 2.1 * m, 2.1 * m, 2.1 * m); g.fillStyle = '#ffd9a0'; g.fillRect((x + 0.5) * m, H - 2.12 * m, 1.4 * m, 0.04 * m); }
        for (let x = 6.5; x < LB; x += 14) { g.fillStyle = '#0b4a22'; g.fillRect(x * m, H - 3.0 * m, 0.9 * m, 0.35 * m); g.fillStyle = '#63ff9c'; g.font = FONT(0.25 * m); g.fillText('EXIT', (x + 0.08) * m, H - 2.74 * m); }
        for (let k2 = 0; k2 < 40; k2++) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(rr() * W, rr() * H * 0.6, 0.05 * m, 3 * m); } }, { pos: [0, yB + 4.5, dB + 0.3], rot: [0, Math.PI, 0], ppm: 26 }));
      grp.add(card(scene, 3.2, 6.5, (g, W, H) => { const m = W / 3.2; g.fillStyle = i % 2 ? '#2a1830' : '#14203a'; g.fillRect(0, 0, W, H); g.fillStyle = i % 2 ? '#b3121c' : '#1f4fd1'; g.fillRect(0, 0, W, 0.3 * m); g.fillRect(0, H - 0.3 * m, W, 0.3 * m);
        g.fillStyle = '#e8e4f0'; g.font = FONT(0.5 * m); g.textAlign = 'center'; g.fillText('CHAMPIONS', W / 2, 1.2 * m); g.font = FONT(0.34 * m, 700); for (let k2 = 0; k2 < 6; k2++) g.fillText(String(1978 + i * 7 + k2 * 5), W / 2, (2.1 + k2 * 0.65) * m);
        g.fillStyle = '#e8c84a'; g.beginPath(); for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + q * Math.PI / 5, rr2 = (q % 2 ? 0.12 : 0.3) * m; g.lineTo(W / 2 + Math.cos(a) * rr2, 0.62 * m + Math.sin(a) * rr2); } g.fill(); }, { pos: [(i - 1.5) * 6, yB + 3.5, dB - 1.5], rot: [0, Math.PI, 0], ppm: 40 }));
    }
  }

  // ---- air: an additive haze veil in front of each bank (cards are cut-outs, so haze is never a low-alpha card), warm spill near the ring
  if (o.crowd !== false) SIDES.forEach((a, i) => { const d = BANK0 - 0.4, L = 2 * d + 2, p = new THREE.Vector3(0, FY + 4, d).applyAxisAngle(new THREE.Vector3(0, 1, 0), a);
    card(E.overlay, L, 9, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(70,80,140,0)'); gr.addColorStop(0.55, 'rgba(70,80,140,0.10)'); gr.addColorStop(1, 'rgba(80,90,150,0.18)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      const rg = g.createRadialGradient(W / 2, H * 0.75, 0, W / 2, H * 0.75, W * 0.3); rg.addColorStop(0, 'rgba(255,205,155,0.28)'); rg.addColorStop(1, 'rgba(255,205,155,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); },
      { pos: [p.x, p.y, p.z], rot: [0, a + Math.PI, 0], ppm: 10, overlay: true, depth: true, opacity: 0.5 }); });
  // ---- the roof rig: black roof with lit girders, the square lighting truss over the ring, lamps, the centre-hung screen
  const ROOF = 24;
  card(scene, 90, 90, (g, W, H) => { const m = W / 90; g.fillStyle = '#030305'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(80,80,100,0.4)'; g.lineWidth = 3; for (let x = 0; x < 90; x += 6) { g.beginPath(); g.moveTo(x * m, 0); g.lineTo(x * m, H); g.stroke(); }
    g.lineWidth = 1.5; for (let x = 0; x < 90; x += 6) for (let y = 0; y < 90; y += 3) { g.beginPath(); g.moveTo(x * m, y * m); g.lineTo((x + 6) * m, (y + 3) * m); g.stroke(); } }, { pos: [0, ROOF, 0], rot: [Math.PI / 2, 0, 0], ppm: 12 });
  // box truss (aluminium, 30 cm): two chords per face, welded zigzag braces, conical couplers with pins every 2 m, safety cables, labels, gaffer tape
  const truss = (g, W, H, flat) => { const m = H / 0.3, r = R(W | 0), ch = 0.05 * m;
    const tubeAt = (x0, y0, x1, y1, d, col = '#c9ced6') => { const L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; g.save(); g.translate(x0, y0); g.rotate(Math.atan2(y1 - y0, x1 - x0));
      g.fillStyle = vgrad(g, -d / 2, d / 2, '#f4f6fa', '#3e424c'); g.fillRect(0, -d / 2, L, d); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(0, -d * 0.32, L, Math.max(1, d * 0.12)); g.restore(); };
    for (let x = 0; x < W; x += 0.25 * m) { tubeAt(x, ch * 0.8, x + 0.125 * m, H - ch * 0.8, 0.018 * m); tubeAt(x + 0.125 * m, H - ch * 0.8, x + 0.25 * m, ch * 0.8, 0.018 * m);
      for (const y of [ch * 0.9, H - ch * 0.9]) { g.fillStyle = 'rgba(70,74,86,0.9)'; g.beginPath(); g.arc(x, y, 0.012 * m, 0, 7); g.fill(); } }   // weld nodes
    for (const y of [ch / 2, H - ch / 2]) { tubeAt(0, y, W, y, ch); }
    for (let x = 0; x < W; x += 1 / 3 * W) { for (const y of [ch / 2, H - ch / 2]) { g.fillStyle = vgrad(g, y - ch * 0.8, y + ch * 0.8, '#e8ebf0', '#50545e'); g.beginPath(); g.moveTo(x - 0.06 * m, y - ch * 0.5); g.lineTo(x - 0.02 * m, y - ch * 0.8); g.lineTo(x + 0.02 * m, y - ch * 0.8); g.lineTo(x + 0.06 * m, y - ch * 0.5); g.lineTo(x + 0.06 * m, y + ch * 0.5); g.lineTo(x + 0.02 * m, y + ch * 0.8); g.lineTo(x - 0.02 * m, y + ch * 0.8); g.lineTo(x - 0.06 * m, y + ch * 0.5); g.closePath(); g.fill();
        g.fillStyle = '#2a2c32'; g.beginPath(); g.arc(x, y, ch * 0.18, 0, 7); g.fill(); g.strokeStyle = '#c81e2a'; g.lineWidth = Math.max(1, 0.004 * m); g.beginPath(); g.arc(x + 0.03 * m, y + ch * 0.6, ch * 0.3, 0, 4); g.stroke(); }   // couplers, pins, red R-clips
      g.fillStyle = '#f2f2f2'; g.fillRect(x + 0.12 * m, H * 0.42, 0.08 * m, 0.035 * m); g.fillStyle = '#c81e2a'; g.fillRect(x + 0.12 * m, H * 0.42, 0.08 * m, 0.008 * m);   // load label
      MT.tape(g, x + 0.45 * m, ch * 0.05, 0.06 * m, ch * 0.9, 0, { col: '#18181c', seed: x | 0 }); }
    for (let i = 0; i < W / (1.7 * m); i++) { const x = r() * W; g.strokeStyle = 'rgba(200,205,215,0.85)'; g.lineWidth = Math.max(1, 0.003 * m); g.beginPath(); g.moveTo(x, ch); g.bezierCurveTo(x - 0.06 * m, H * 0.6, x + 0.08 * m, H * 0.9, x + 0.03 * m, H - ch); g.stroke(); }   // steel safety cables
    MT.scratches(g, 0, 0, W, H, m, { n: W / 6, seed: 3, ang: 0, len: 0.08, a: 0.5 });
    if (flat) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; } };
  const TS = 3.7;
  for (const [a, b] of [[[-TS, TS], [TS, TS]], [[TS, TS], [TS, -TS]], [[TS, -TS], [-TS, -TS]], [[-TS, -TS], [-TS, TS]], [[-TS, 0], [TS, 0]], [[0, -TS], [0, TS]]]) cross(scene, [a[0], TRUSS, a[1]], [b[0], TRUSS, b[1]], 0.3, truss, { ppm: 260 });
  for (const [x, z] of [[-TS, TS], [TS, TS], [TS, -TS], [-TS, -TS]]) cross(scene, [x, TRUSS, z], [x, ROOF, z], 0.06, (g, W, H) => { const L = H * 0.9; for (let u = 0, k = 0; u < W; u += L, k++) { g.strokeStyle = '#7a7e8a'; g.lineWidth = Math.max(2, H * 0.18); g.beginPath(); k % 2 ? g.ellipse(u + L * 0.7, H / 2, L * 0.7, H * 0.12, 0, 0, 7) : g.ellipse(u + L * 0.7, H / 2, L * 0.7, H * 0.35, 0, 0, 7); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1; g.stroke(); } }, { ppm: 160 });   // hoist chains: links
  // lamps: 5 per truss side + 4 on the cross, each a black can with a white-hot lens facing down, and a glow
  const lamps = [];
  for (let i = 0; i < 5; i++) { const u = -TS + 0.6 + i * (2 * TS - 1.2) / 4; for (const [x, z] of [[u, TS], [u, -TS], [TS, u], [-TS, u]]) lamps.push([x * 0.92, z * 0.92]); }
  for (const [x, z] of [[-1.6, 0], [1.6, 0], [0, -1.6], [0, 1.6]]) lamps.push([x, z]);
  const lampGlows = [];
  for (const [x, z] of lamps) { const ly = TRUSS - 0.45;
    bb.add(card(scene, 0.36, 0.46, (g, W, H) => { const m = W / 0.36, r = R((x * 10 + z) | 0);   // a PAR/profile fixture: C-clamp on the truss, yoke, finned can, safety cable, barn doors, gaffer label
      g.fillStyle = '#26272d'; g.fillRect(0.15 * m, 0, 0.06 * m, 0.05 * m); MT.bolt(g, 0.18 * m, 0.03 * m, m, { size: 0.02, washer: false });
      g.strokeStyle = '#3a3c44'; g.lineWidth = 0.018 * m; g.beginPath(); g.moveTo(0.04 * m, 0.24 * m); g.lineTo(0.04 * m, 0.06 * m); g.lineTo(0.32 * m, 0.06 * m); g.lineTo(0.32 * m, 0.24 * m); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = vgrad(g, 0.08 * m, H, '#2c2d34', '#0c0c10'); g.beginPath(); g.moveTo(0.07 * m, 0.1 * m); g.lineTo(0.29 * m, 0.1 * m); g.lineTo(0.31 * m, H - 0.06 * m); g.lineTo(0.05 * m, H - 0.06 * m); g.closePath(); g.fill();
      for (let k = 0; k < 7; k++) { const y = (0.13 + k * 0.03) * m; g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(0.075 * m, y, 0.21 * m, 0.006 * m); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0.075 * m, y + 0.006 * m, 0.21 * m, 0.006 * m); }   // cooling fins
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0.08 * m, 0.1 * m, 0.012 * m, H - 0.18 * m); MT.scratches(g, 0.06 * m, 0.1 * m, 0.24 * m, H - 0.16 * m, m, { n: 12, seed: 4, len: 0.03, a: 0.6 });
      MT.tape(g, 0.12 * m, 0.33 * m, 0.1 * m, 0.03 * m, 0, { col: '#e9e6dc', seed: 2 }); g.fillStyle = '#222'; g.font = `700 ${0.018 * m}px sans-serif`; g.fillText('#' + (10 + ((x * 3 + z * 7) & 31)), 0.135 * m, 0.352 * m);
      for (const sd of [-1, 1]) { g.fillStyle = '#18181c'; g.beginPath(); g.moveTo(W / 2 + sd * 0.13 * m, H - 0.06 * m); g.lineTo(W / 2 + sd * 0.17 * m, H - 0.01 * m); g.lineTo(W / 2 + sd * 0.15 * m, H - 0.005 * m); g.lineTo(W / 2 + sd * 0.12 * m, H - 0.055 * m); g.fill(); }   // barn doors
      g.strokeStyle = 'rgba(210,215,225,0.8)'; g.lineWidth = Math.max(1, 0.003 * m); g.beginPath(); g.moveTo(0.3 * m, 0.08 * m); g.bezierCurveTo(0.36 * m, 0.0, 0.34 * m, 0.2 * m, 0.3 * m, 0.22 * m); g.stroke();   // safety cable
      g.fillStyle = '#fffaf0'; g.fillRect(0.06 * m, H - 0.07 * m, 0.24 * m, 0.02 * m); }, { pos: [x, ly + 0.23, z], ppm: 420 }));
    card(scene, 0.28, 0.28, (g, W, H) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 1, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.3, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,190,170,0.9)'; g.lineWidth = 2; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(W / 2, H / 2, W * 0.12 * k, 0, 7); g.stroke(); } }, { pos: [x, ly - 0.001, z], rot: [Math.PI / 2, 0, 0], ppm: 300 });
    lampGlows.push(glow(E, [x, ly - 0.08, z], 1.1, { core: 1, opacity: 0.55, rays: true })); }
  E.addBeams(lamps.filter((_, i) => i % 2 === 0).map(([x, z]) => ({ from: [x, TRUSS - 0.5, z], to: [x * 0.5, -0.3, z * 0.5], r0: 0.14, r1: 1.4 })), { col: '#fff6ea', intensity: 0.035 });
  // centre-hung screen: a 4-sided video cube with LED rings; faces show the same graphic, A.screen(fn) repaints them
  const SY = 10.5, SW2 = 2.1, SH = 2.4, screens = [];
  const screenDraw = (g, W, H) => { const m = W / (SW2 * 2); g.fillStyle = '#04060e'; g.fillRect(0, 0, W, H); g.fillStyle = vgrad(g, 0, H, '#0e1f52', '#050a1e'); g.fillRect(0.08 * m, 0.08 * m, W - 0.16 * m, H - 0.16 * m);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8f0ff'; g.font = FONT(0.62 * m); g.fillText('ROUND', W / 2, H * 0.36); g.font = FONT(1.0 * m); g.fillStyle = '#ffffff'; g.fillText('1', W / 2, H * 0.68);
    g.fillStyle = COL.kirito; g.fillRect(0.3 * m, H * 0.86, 1.4 * m, 0.12 * m); g.fillStyle = COL.dex; g.fillRect(W - 1.7 * m, H * 0.86, 1.4 * m, 0.12 * m); };
  SIDES.forEach((a, i) => { const grp = new THREE.Group(); grp.rotation.y = a; scene.add(grp); const c = card(scene, SW2 * 2, SH, screenDraw, { pos: [0, SY, SW2], ppm: 110 }); grp.add(c); screens.push(c);
    grp.add(card(scene, SW2 * 2 + 0.1, 0.18, (g, W, H) => { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, H); g.fillStyle = '#ff4a5a'; g.fillRect(0, H * 0.3, W, H * 0.4); }, { pos: [0, SY - SH / 2 - 0.15, SW2 + 0.01], ppm: 80 }));
    grp.add(card(scene, SW2 * 2 + 0.1, 0.18, (g, W, H) => { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, H); g.fillStyle = '#6a8aff'; g.fillRect(0, H * 0.3, W, H * 0.4); }, { pos: [0, SY + SH / 2 + 0.12, SW2 + 0.01], ppm: 80 })); });
  card(scene, SW2 * 2, SW2 * 2, (g, W, H) => { g.fillStyle = '#0c0c12'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ff4a5a'; g.lineWidth = W * 0.03; g.strokeRect(W * 0.05, H * 0.05, W * 0.9, H * 0.9); g.fillStyle = '#fff'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(W * (0.3 + (k % 2) * 0.4), H * (0.3 + (k > 1 ? 0.4 : 0)), W * 0.06, 0, 7); g.fill(); } },
    { pos: [0, SY - SH / 2 - 0.26, 0], rot: [Math.PI / 2, 0, 0], ppm: 60 });
  for (const [x, z] of [[-1.5, -1.5], [1.5, 1.5], [1.5, -1.5], [-1.5, 1.5]]) cross(scene, [x, SY + SH / 2, z], [x, ROOF, z], 0.04, (g, W, H) => { g.fillStyle = '#4a4e58'; g.fillRect(0, 0, W, H); }, { ppm: 60 });

  // ---- phone screens (cold dots) and phone flashes in the crowd
  const NP = phonePts.length, PH = NP ? E.addParticles(NP, { col: '#dfe8ff', soft: 0.6, additive: true }) : null;
  const NF = 160, FL = E.addParticles(NF, { col: '#ffffff', soft: 1, additive: true }), rf = R(77), fl = [];
  for (let i = 0; i < NF; i++) fl.push({ p: NP ? phonePts[Math.floor(rf() * NP)] : new THREE.Vector3(), t: -9, seed: rf() });
  const rp = R(5); const phAlpha = phonePts.map(() => 0.5 + rp() * 0.5), phSeed = phonePts.map(() => rp() * 6.28);
  const state = { stand: 0, phones: 1, flashRate: o.flashRate ?? 3, lastT: 0 };
  // dust in the top light over the ring
  const dustUp = dust(E, [-2.6, 2.6, 0.1, 4.5, -2.6, 2.6], { n: 220, alpha: 0.35 });

  // ---- light for characters: in the ring the hard top light; on the apron and steps a softer, dimmer spill; ringside in shadow
  const lightAt = (x, z) => { const ax = Math.abs(x), az = Math.abs(z);
    if (ax < RH && az < RH) return { rim: RIM.top, tint: [1, 1, 1], shadow: '#6e6c78' };
    if (ax < AH + 0.9 && az < AH + 0.9) return { rim: RIM.topSoft, tint: [0.55, 0.55, 0.62], shadow: '#2a2a32' };
    return { rim: [{ dir: [0.2, -1], col: 'rgba(230,236,255,1)', a: 0.4, w: 0.05 }], tint: [0.32, 0.32, 0.4], shadow: '#08080c' }; };
  const person = (po = {}) => { const [x, z] = po.pos || [0, 0], L0 = lightAt(x, z); return litPerson(E, Object.assign({ floorY: 0, rim: L0.rim, tint: L0.tint, shadow: L0.shadow }, po)); };

  const anchors = {
    centre: [0, 0, 0], kiritoCorner: [kc[0] + 0.45, 0, kc[1] - 0.45], dexCorner: [CORNER.dex[0] - 0.45, 0, CORNER.dex[1] + 0.45],
    stool: [kc[0] + 0.42, 0, kc[1] - 0.42], nana: stepWorld(2, 0.05, 0.55), coinStep: stepWorld(1, 0, 0.5), coins: coins.map(c => c.position.toArray()),
    bell: [-(AH + 1.15) + 0.05, FY + 0.74, -0.2], rosin: [CORNER.dex[0] + 0.85, FY + 0.09, CORNER.dex[1] - 0.55], screen: [0, SY, 0], truss: TRUSS, floor: FY,
  };
  return { RING, CORNER, anchors, person, lightAt, bb, screens, coins, treads: kSteps.treads,
    screen(fn) { screens.forEach(c => c.userData.redraw(fn)); },
    setCrowd(s) { Object.assign(state, s); },
    update(t) {
      E.G.uTime.value = t;
      bb.face(camera); lampGlows.forEach(gw => gw.face(camera));
      for (const r of crowd) { const ph = Math.sin(t * 7 + r.k * 1.3 + r.side) * 0.5 + 0.5; r.c.position.y = r.y0 + state.stand * 0.42 + (state.bounce || 0) * 0.05 * ph; }
      if (PH) { for (let i = 0; i < NP; i++) { const p = phonePts[i]; PH.pos[i * 3] = p.x; PH.pos[i * 3 + 1] = p.y + state.stand * 0.42; PH.pos[i * 3 + 2] = p.z; PH.size[i] = Math.max(0.05, camera.position.distanceTo(p) * 0.0032); PH.alpha[i] = state.phones * phAlpha[i] * (0.8 + 0.2 * Math.sin(t * 2 + phSeed[i])); } PH.commit(); }
      // flashes: a Poisson-like schedule from the rate; each lasts 2 frames
      for (let i = 0; i < NF; i++) { const f = fl[i], period = NF / Math.max(0.01, state.flashRate), ph0 = f.seed * period, cyc = Math.floor((t + ph0) / period), tf = cyc * period - ph0 + (K.rnd(cyc * 31 + i)() * 0.5) * period;
        const on = t - tf >= 0 && t - tf < 0.07 && state.flashRate > 0; if (NP) f.p = phonePts[(i * 7919 + cyc * 104729) % NP];
        FL.pos[i * 3] = f.p.x; FL.pos[i * 3 + 1] = f.p.y + state.stand * 0.42 + 0.05; FL.pos[i * 3 + 2] = f.p.z; FL.size[i] = 0.32; FL.alpha[i] = on ? 1 : 0; } FL.commit();
      dustUp(t);
    } };
}

/** the timekeeper's brass bell on its wooden board (hero insert c11_s009f): gong, clapper, mount, screws; the card turns to the camera */
function bellProp(scene, [x, y, z]) {
  const c = card(scene, 0.42, 0.46, (g, W, H) => { const m = W / 0.42, cx = W / 2, cy = 0.2 * m, R0 = 0.13 * m, r = R(19);
    // upright wooden backboard with a bevel, grain and four brass screws; the board sits on the table
    g.fillStyle = vgrad(g, 0.02 * m, H, '#8a5630', '#3e2412'); g.beginPath(); g.roundRect(0.03 * m, 0.02 * m, 0.36 * m, 0.42 * m, 0.02 * m); g.fill();
    g.strokeStyle = 'rgba(40,20,8,0.35)'; g.lineWidth = 1.5; for (let i = 0; i < 26; i++) { const xx = (0.05 + r() * 0.32) * m; g.beginPath(); g.moveTo(xx, 0.03 * m); g.bezierCurveTo(xx + (r() - 0.5) * 12, 0.15 * m, xx + (r() - 0.5) * 12, 0.3 * m, xx + (r() - 0.5) * 8, 0.43 * m); g.stroke(); }
    g.fillStyle = 'rgba(255,220,170,0.35)'; g.fillRect(0.03 * m, 0.02 * m, 0.36 * m, 0.012 * m); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0.37 * m, 0.02 * m, 0.02 * m, 0.42 * m);
    for (const [u, v] of [[0.07, 0.06], [0.35, 0.06], [0.07, 0.4], [0.35, 0.4]]) { g.fillStyle = '#c9a050'; g.beginPath(); g.arc(u * m, v * m, 0.008 * m, 0, 7); g.fill(); g.strokeStyle = '#5a4010'; g.lineWidth = 1.5; g.beginPath(); g.moveTo((u - 0.006) * m, v * m); g.lineTo((u + 0.006) * m, v * m); g.stroke(); }
    // the brass dome: cast shadow on the board, dark rim, bright hemisphere lit from the top light, a sharp specular and a warm reflected band
    g.fillStyle = 'rgba(20,8,0,0.55)'; g.beginPath(); g.ellipse(cx + 0.012 * m, cy + 0.02 * m, R0 * 1.02, R0 * 1.02, 0, 0, 7); g.fill();
    g.fillStyle = '#5a3c0c'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill();
    g.fillStyle = rgrad(g, cx - 0.04 * m, cy - 0.05 * m, R0 * 1.25, '#fff4c8', '#a8741c'); g.beginPath(); g.arc(cx, cy, R0 * 0.93, 0, 7); g.fill();
    g.fillStyle = rgrad(g, cx + 0.05 * m, cy + 0.06 * m, R0 * 0.7, 'rgba(70,40,0,0.55)', 'rgba(70,40,0,0)'); g.beginPath(); g.arc(cx, cy, R0 * 0.93, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,236,180,0.7)'; g.lineWidth = 0.006 * m; g.beginPath(); g.arc(cx, cy, R0 * 0.97, -2.6, -0.6); g.stroke();
    g.strokeStyle = 'rgba(255,200,120,0.5)'; g.lineWidth = 0.01 * m; g.beginPath(); g.arc(cx, cy, R0 * 0.72, 0.4, 1.4); g.stroke();
    g.fillStyle = 'rgba(255,255,250,0.95)'; g.beginPath(); g.ellipse(cx - 0.045 * m, cy - 0.055 * m, 0.035 * m, 0.014 * m, -0.7, 0, 7); g.fill();
    g.fillStyle = '#3a2808'; g.beginPath(); g.arc(cx, cy, 0.014 * m, 0, 7); g.fill(); g.fillStyle = '#e8c878'; g.beginPath(); g.arc(cx - 0.004 * m, cy - 0.004 * m, 0.006 * m, 0, 7); g.fill();
    for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = r() * R0 * 0.85; g.fillStyle = 'rgba(80,50,10,0.25)'; g.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + r() * 3, 1); }   // dents and tarnish
    // the striker: a small steel hammer with a wooden handle lying in front
    g.save(); g.translate(0.3 * m, 0.42 * m); g.rotate(-0.25); g.fillStyle = '#6a4424'; g.fillRect(-0.12 * m, -0.006 * m, 0.12 * m, 0.012 * m); g.fillStyle = vgrad(g, -0.018 * m, 0.018 * m, '#e0e4ea', '#5a5e68'); g.fillRect(-0.14 * m, -0.018 * m, 0.03 * m, 0.036 * m); g.restore();
  }, { pos: [x, y + 0.23, z], ppm: 1500 });
  c.userData.bell = true; return c;
}

// convenience wrappers named after the shot tables' set names
export const arenaRing = (E, o = {}) => arena(E, Object.assign({ focus: 'ring' }, o));
export const arenaCorner = (E, o = {}) => arena(E, Object.assign({ focus: 'corner', coins: 2 }, o));
export const arenaWide = (E, o = {}) => arena(E, Object.assign({ focus: 'wide' }, o));
