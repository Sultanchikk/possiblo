// SET (library, bx-sets): gym_exterior. The narrow brick building from the street: a laundromat glowing on the ground floor, Nana's gym upstairs
// (its two windows are the gym's street windows, the radio on the right one's sill), the hand-painted NANA'S BOXING board between the floors
// with three gooseneck lamps, a steam vent, the pavement, the kerb where the landlord's car stands (or not), the road, the far side of the street.
// Shots: c02_s001 (tilt from the laundromat to the sign), c02_s003 (crane from the dryers up to Kirito sweeping in the gym window),
// c02_s031 (from the gym window down to the landlord on the pavement), c09_s032 (the sign flickers and dies), c13_s003 / c13_s022 (morning, the sign lit).
// World: facade plane z = 0 facing +z (the street), building x ±4.8, floors at y 0 / 3.3 / 6.6, roof 9.9. Pavement z 0 … 3.2, kerb at 3.2, road to 11,
// far pavement and shops at z 13. Gym floor inside: y = 3.3 (person({floorY: 3.3}) behind the windows, z ≈ −0.6 … −2).
// Mapping to set_gym_nana: from the street the gym's −x wall (its door, the stairs) is on the right; gym window [−3.5, −2] → x [2, 3.5], [0.5, 2] → x [−2, −0.5].
import * as K from '/core/kit.js'; import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js';
import { lookDownDeg, person as litPerson, billboards, cross, glow, crispLook, FONT, scaleHex, registry } from '/scenes/lib/set_kit.js'; const { THREE } = K;
import { scratches, grime, bolt, rust, paintedSteel, tape as gaffer } from '/scenes/lib/set_detail.js';

export const EXT = { W: 4.8, F1: 3.3, F2: 6.6, ROOF: 9.9, KERB: 3.2, ROAD: 11, FAR: 13, LAUNDRY: [-4.3, 0.6, 0.45, 2.75], LDOOR: [0.9, 1.9], GDOOR: [2.2, 3.15], UPWIN: [[-2.0, -0.5], [2.0, 3.5]], UPWIN_Y: [4.25, 5.85], SIGN: [-2.9, 1.9, 3.45, 4.12], CAR: [3.9, 4.25] };
const { W, F1, KERB, ROAD, FAR } = EXT, R = K.rnd;
const TIMES = {
  evening: { tint: [1.0, 0.92, 0.86], sky: ['#ffb070', '#c07898', '#4a4a8a'], up: 1, laundry: 1, sign: 1, far: 0.35, rim: '#ffd6a0', sun: 0.35 },
  morning: { tint: [0.9, 0.95, 1.04], sky: ['#f4e2c8', '#b8d0e8', '#8aaad0'], up: 0, laundry: 1, sign: 1, far: 0.05, rim: '#e8f0ff', sun: 0.2 },
  night:   { tint: [0.42, 0.46, 0.62], sky: ['#2a2a50', '#141632', '#080a18'], up: 1, laundry: 1, sign: 1, far: 0.7, rim: '#ffd6a0', sun: 0 },
};

/** gymExterior(E, o) -> {EXT, anchors, person, lightAt, setTime, sign, car, steam, update, parts}. o.time ('evening'), o.car (true), o.sign (1). */
export function gymExterior(E, o = {}) {
  const { scene, camera, GLOW, INK, SKY } = E, bb = billboards(), RGS = registry(E), mk = RGS.mk, k = RGS.k;
  INK.on = false; SKY.cover = 0; GLOW.thresh = 0.84; GLOW.amount = 0.55; GLOW.tint = K.hex('#ffe2b8');
  crispLook(E, { vig: 0.3, contrast: 1.08, sat: 1.06, shdTint: '#4a4a8a', hiTint: '#ffe8c8', split: 0.08, dofAmt: 5, dofRange: 0.35 });
  k.time = Object.assign({}, TIMES[o.time || 'evening']); k.sign = o.sign ?? 1;
  const S = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const [lx0, lx1, ly0, ly1] = EXT.LAUNDRY, [wy0, wy1] = EXT.UPWIN_Y;

  // ------------------------------------------------ sky and the far side of the street
  mk('sky', 120, 50, (g, Wd, Hh) => { const T = k.time, gr = g.createLinearGradient(0, Hh, 0, 0); gr.addColorStop(0, T.sky[0]); gr.addColorStop(0.35, T.sky[1]); gr.addColorStop(1, T.sky[2]); g.fillStyle = gr; g.fillRect(0, 0, Wd, Hh);
    const r = R(4); g.fillStyle = 'rgba(255,240,230,0.25)'; for (let i = 0; i < 10; i++) { g.beginPath(); g.ellipse(r() * Wd, Hh * (0.25 + r() * 0.4), (2 + r() * 6) * Wd / 120, (0.3 + r() * 0.4) * Wd / 120, 0, 0, 7); g.fill(); } }, { pos: [0, 20, -40], ppm: 8 });
  mk('sky', 120, 50, (g, Wd, Hh) => { const T = k.time, gr = g.createLinearGradient(0, Hh, 0, 0); gr.addColorStop(0, T.sky[0]); gr.addColorStop(0.35, T.sky[1]); gr.addColorStop(1, T.sky[2]); g.fillStyle = gr; g.fillRect(0, 0, Wd, Hh); }, { pos: [0, 20, 60], rot: [0, Math.PI, 0], ppm: 6 });
  // far side: a row of shops (lit fronts by evening/night) and flats above; it faces −z (toward the gym)
  mk('far', 40, 12, (g, Wd, Hh) => { const m = Wd / 40, r = R(6), T = k.time; let x = 0;
    while (x < 40) { const w = 5 + r() * 4, h = 8 + r() * 4, c = ['#8a6a5a', '#6a6a7a', '#9a8a70', '#7a5040', '#5a6a6a'][Math.floor(r() * 5)];
      g.fillStyle = c; g.fillRect(x * m, Hh - h * m, w * m, h * m); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x * m, Hh - h * m, 3, h * m);
      for (let fy = 3.6; fy < h - 1.2; fy += 2.8) for (let fx = 0.6; fx < w - 1; fx += 1.6) { const lit = r() < T.far; g.fillStyle = lit ? '#ffcf88' : scaleHex('#2a3040', 1 + T.sun); g.fillRect((x + fx) * m, Hh - (fy + 1.4) * m, 0.9 * m, 1.3 * m); }
      g.fillStyle = T.laundry ? ['#ffd8a0', '#e8f0ff', '#ffe0b0'][Math.floor(r() * 3)] : '#3a3a44'; g.fillRect((x + 0.5) * m, Hh - 2.6 * m, (w - 1) * m, 2.0 * m);   // shop window
      g.fillStyle = ['#2a4a6a', '#6a2a2a', '#2a5a3a', '#4a3a6a'][Math.floor(r() * 4)]; g.fillRect((x + 0.3) * m, Hh - 3.3 * m, (w - 0.6) * m, 0.6 * m);   // awning band
      g.fillStyle = 'rgba(30,25,30,0.55)'; for (let i = 0; i < 4; i++) g.fillRect((x + 0.8 + i * (w - 1.6) / 4) * m, Hh - 2.0 * m, 0.5 * m, 1.4 * m);   // shapes inside
      x += w + 0.05; } }, { pos: [0, 6, FAR], rot: [0, Math.PI, 0], ppm: 50 });

  // ------------------------------------------------ ground: pavement slabs, kerb, road, far pavement
  mk('ground', 40, FAR, (g, Wd, Hh) => { const m = Wd / 40, r = R(8), PX = x => (x + 20) * m, PZ = z => z * m;
    g.fillStyle = '#3a3a40'; g.fillRect(0, 0, Wd, Hh);   // asphalt
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '0,0,0'},${r() * 0.08})`; g.fillRect(r() * Wd, PZ(KERB) + r() * (ROAD - KERB) * m, 2, 2); }
    g.fillStyle = '#d8d0b0'; for (let x = -20; x < 20; x += 3) g.fillRect(PX(x), PZ((KERB + ROAD) / 2) - 0.06 * m, 1.6 * m, 0.12 * m);   // centre dashes
    g.fillStyle = 'rgba(20,20,26,0.5)'; g.fillRect(0, PZ(KERB), Wd, 0.25 * m);   // gutter
    g.strokeStyle = '#e8d070'; g.lineWidth = 0.1 * m; g.beginPath(); g.moveTo(0, PZ(KERB + 0.3)); g.lineTo(Wd, PZ(KERB + 0.3)); g.stroke();   // yellow line by the kerb
    g.fillStyle = '#26262c'; g.beginPath(); g.ellipse(PX(EXT.CAR[0]), PZ(EXT.CAR[1]), 2.0 * m, 0.8 * m, 0, 0, 7); g.fill();   // oil stain where the car stands
    for (const [z0, z1] of [[0, KERB], [ROAD, FAR]]) { g.fillStyle = '#a8a29a'; g.fillRect(0, PZ(z0), Wd, (z1 - z0) * m);
      for (let z = z0; z < z1 - 0.01; z += 0.8) for (let x = -20 + (Math.round(z / 0.8) % 2) * 0.4; x < 20; x += 0.8) { g.fillStyle = scaleHex('#a8a29a', 0.9 + r() * 0.14); g.fillRect(PX(x) + 2, PZ(z) + 2, 0.8 * m - 4, Math.min(0.8, z1 - z) * m - 4); }
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,40,40,${0.1 + r() * 0.2})`; g.beginPath(); g.arc(PX(-20 + r() * 40), PZ(z0 + r() * (z1 - z0)), (0.02 + r() * 0.05) * m, 0, 7); g.fill(); } }   // gum spots
    // light on the pavement: the laundromat window throws a warm patch, the gym door a sliver
    const T = k.time; if (T.laundry) { g.fillStyle = rgrad(g, PX((lx0 + lx1) / 2), PZ(0.2), 4.2 * m, 'rgba(255,214,150,0.5)', 'rgba(255,214,150,0)'); g.fillRect(0, 0, Wd, PZ(KERB + 1)); g.fillStyle = 'rgba(255,220,160,0.28)'; g.beginPath(); g.moveTo(PX(lx0), PZ(0)); g.lineTo(PX(lx1), PZ(0)); g.lineTo(PX(lx1 + 0.8), PZ(2.6)); g.lineTo(PX(lx0 - 0.8), PZ(2.6)); g.closePath(); g.fill(); }
    g.fillStyle = rgrad(g, PX(5.6), PZ(2.9), 3 * m, `rgba(255,220,170,${T.far * 0.5})`, 'rgba(255,220,170,0)'); g.fillRect(0, 0, Wd, Hh); },
    { pos: [0, 0, FAR / 2], rot: [-Math.PI / 2, 0, 0], ppm: 90 });
  mk('ground', 40, 0.14, (g, Wd, Hh) => { g.fillStyle = vgrad(g, 0, Hh, '#c8c2b8', '#7a7670'); g.fillRect(0, 0, Wd, Hh); g.fillStyle = 'rgba(0,0,0,0.3)'; for (let x = 0; x < Wd; x += Wd / 40) g.fillRect(x, 0, 2, Hh); }, { pos: [0, 0.07, KERB], ppm: 160 });   // kerb faces
  mk('ground', 40, KERB, (g, Wd, Hh) => { g.clearRect(0, 0, Wd, Hh); }, { pos: [0, -9, 0], ppm: 1 });   // (placeholder keeps the part list stable)

  // ------------------------------------------------ the building: brick facade with holes, ground floor painted cream, a cornice, upper flats
  const facade = mk('facade', 2 * W, EXT.ROOF, (g, Wd, Hh) => { const m = Wd / (2 * W), r = R(2), u = x => (x + W) * m, v = y => Hh - y * m, T = k.time;
    g.fillStyle = '#8a4a36'; g.fillRect(0, 0, Wd, Hh);
    for (let y = 0; y < EXT.ROOF; y += 0.075) for (let x = (Math.round(y / 0.075) % 2) * 0.11; x < 2 * W; x += 0.22) { g.fillStyle = scaleHex(['#8a4a36', '#7a3e2c', '#9a5640', '#844430'][Math.floor(r() * 4)], 0.92 + r() * 0.15); g.fillRect(x * m + 1, v(y + 0.075) + 1, 0.22 * m - 2, 0.075 * m - 2); }
    g.fillStyle = '#e8dcc0'; g.fillRect(0, v(F1 - 0.05), Wd, (F1 - 0.05) * m);   // ground floor painted render
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(90,80,60,${0.05 + r() * 0.12})`; g.fillRect(r() * Wd, v(r() * 0.8), (0.1 + r() * 0.5) * m, (0.05 + r() * 0.4) * m); }   // splash dirt at the bottom
    g.fillStyle = '#3a2a40'; g.fillRect(0, v(F1 + 0.05), Wd, 0.12 * m); g.fillStyle = '#d8ccb8'; g.fillRect(0, v(EXT.ROOF), Wd, 0.35 * m); g.fillRect(0, v(EXT.F2 + 0.1), Wd, 0.1 * m);   // fascia, cornice, string course
    // laundromat fascia board: WASH & DRY, lit letters
    g.fillStyle = '#1e3a5a'; g.fillRect(u(lx0), v(F1 - 0.05), (lx1 - lx0) * m, 0.5 * m); g.fillStyle = T.laundry ? '#fff2d8' : '#c8c0b0'; g.font = FONT(0.34 * m); g.textAlign = 'center'; g.fillText('WASH & DRY', u((lx0 + lx1) / 2), v(F1 - 0.48));
    g.fillStyle = '#ffd070'; g.font = FONT(0.14 * m, 700); g.fillText('OPEN 7 - 11', u(lx0 + 0.75), v(F1 - 0.45));
    // upper floor (flats): four windows with curtains, one lit
    [[-3.8, 0], [-1.8, 1], [0.6, 0], [2.6, 0]].forEach(([x, lit], i) => { const y0 = 7.3, y1 = 9.1; g.fillStyle = '#e8dcc8'; g.fillRect(u(x) - 0.1 * m, v(y1) - 0.12 * m, 1.4 * m, (y1 - y0 + 0.3) * m); g.fillStyle = lit && T.up ? '#ffcf88' : scaleHex('#2a3448', 1 + T.sun);
      g.fillRect(u(x), v(y1), 1.2 * m, (y1 - y0) * m); g.fillStyle = lit && T.up ? '#e8a060' : '#6a4a5a'; g.fillRect(u(x), v(y1), 0.35 * m, (y1 - y0) * m); g.fillRect(u(x + 0.85), v(y1), 0.35 * m, (y1 - y0) * m);
      g.fillStyle = '#e8dcc8'; g.fillRect(u(x), v((y0 + y1) / 2), 1.2 * m, 0.06 * m); g.fillRect(u(x + 0.58), v(y1), 0.05 * m, (y1 - y0) * m); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(u(x), v(y1 - 0.6)); g.lineTo(u(x + 0.6), v(y1)); g.lineTo(u(x + 0.9), v(y1)); g.lineTo(u(x), v(y1 - 1.0)); g.fill(); });
    // gym windows: stone sills and lintels
    for (const [a, b] of EXT.UPWIN) { g.fillStyle = '#d8ccb8'; g.fillRect(u(a) - 0.12 * m, v(wy0) - 2, (b - a + 0.24) * m, 0.1 * m); g.fillRect(u(a) - 0.06 * m, v(wy1 + 0.18), (b - a + 0.12) * m, 0.18 * m); }
    // drainpipe, an old painted ghost advert on the side brick
    g.fillStyle = '#2a2a30'; g.fillRect(u(4.55), 0, 0.09 * m, Hh); for (let y = 1; y < 10; y += 1.6) g.fillRect(u(4.5), v(y), 0.19 * m, 0.06 * m);
    g.fillStyle = 'rgba(240,230,200,0.14)'; g.font = FONT(0.5 * m); g.textAlign = 'center'; g.fillText('SOAP  ·  STARCH', u(0), v(9.45));
    // vent box for the dryers (steam comes out of it)
    g.fillStyle = '#9a9a98'; g.fillRect(u(-4.55), v(3.05), 0.5 * m, 0.4 * m); g.fillStyle = '#4a4a4a'; for (let i = 0; i < 5; i++) g.fillRect(u(-4.52), v(3.0 - i * 0.075), 0.44 * m, 0.03 * m);
    // holes: laundromat window, its door, the gym door, the two gym windows
    g.fillStyle = '#000'; g.globalCompositeOperation = 'destination-out';
    g.fillRect(u(lx0), v(ly1), (lx1 - lx0) * m, (ly1 - ly0) * m); g.fillRect(u(EXT.LDOOR[0]), v(2.3), (EXT.LDOOR[1] - EXT.LDOOR[0]) * m, 2.3 * m); g.fillRect(u(EXT.GDOOR[0]), v(2.35), (EXT.GDOOR[1] - EXT.GDOOR[0]) * m, 2.35 * m);
    for (const [a, b] of EXT.UPWIN) g.fillRect(u(a), v(wy1), (b - a) * m, (wy1 - wy0) * m); g.globalCompositeOperation = 'source-over'; },
    { pos: [0, EXT.ROOF / 2, 0], ppm: 110 });
  // the building's side faces where the neighbours are lower: left neighbour 2 floors (stucco, hardware shop shutter), right neighbour 4 floors
  mk('neighbour', 9, 6.6, (g, Wd, Hh) => { const m = Wd / 9; g.fillStyle = '#8a98a0'; g.fillRect(0, 0, Wd, Hh); const r = R(12); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '40,50,60'},0.06)`; g.fillRect(r() * Wd, r() * Hh, 4 + r() * 20, 2 + r() * 8); }
    g.fillStyle = '#6a6a70'; g.fillRect(1.0 * m, Hh - 2.9 * m, 5.5 * m, 2.9 * m); g.fillStyle = '#8a8a90'; for (let y = 0; y < 2.9; y += 0.1) g.fillRect(1.0 * m, Hh - (2.9 - y) * m, 5.5 * m, 2);   // shutter
    g.fillStyle = '#2a4a3a'; g.fillRect(0.8 * m, Hh - 3.5 * m, 6 * m, 0.5 * m); g.fillStyle = '#e8e0c8'; g.font = FONT(0.3 * m); g.fillText('HARDWARE', 2.6 * m, Hh - 3.15 * m);
    for (const x of [1.4, 4.2, 6.9]) { g.fillStyle = scaleHex('#2a3448', 1 + k.time.sun); g.fillRect(x * m, Hh - 5.9 * m, 1.1 * m, 1.6 * m); g.fillStyle = '#d8d8d0'; g.fillRect(x * m - 4, Hh - 4.3 * m, 1.1 * m + 8, 0.08 * m); } g.fillStyle = '#5a6870'; g.fillRect(0, 0, Wd, 0.2 * m); },
    { pos: [-W - 4.5, 3.3, -0.3], ppm: 70 });
  mk('neighbour', 9, 13.2, (g, Wd, Hh) => { const m = Wd / 9, r = R(13); g.fillStyle = '#b8a88a'; g.fillRect(0, 0, Wd, Hh); for (let y = 0; y < 13.2; y += 0.075) { g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(0, Hh - y * m, Wd, 1); }
    g.fillStyle = '#3a2a2a'; g.fillRect(0.5 * m, Hh - 3.0 * m, 4.5 * m, 2.6 * m); g.fillStyle = k.time.laundry ? '#ffe0b0' : '#3a3a44'; g.fillRect(0.7 * m, Hh - 2.8 * m, 4.1 * m, 2.2 * m);   // a corner shop, lit
    g.fillStyle = '#7a1a1a'; g.fillRect(0.4 * m, Hh - 3.4 * m, 4.8 * m, 0.45 * m); g.fillStyle = '#fff'; g.font = FONT(0.28 * m); g.fillText('NEWS · SNACKS', 0.8 * m, Hh - 3.08 * m);
    for (let fy = 4.4; fy < 12.5; fy += 2.9) for (const x of [0.8, 3.4, 6.0]) { const lit = r() < k.time.far; g.fillStyle = lit ? '#ffcf88' : scaleHex('#2a3448', 1 + k.time.sun); g.fillRect(x * m, Hh - (fy + 1.6) * m, 1.3 * m, 1.6 * m); g.fillStyle = '#e8dcc8'; g.fillRect(x * m - 4, Hh - fy * m, 1.3 * m + 8, 0.08 * m); } },
    { pos: [W + 4.5, 6.6, -0.2], ppm: 70 });

  // ------------------------------------------------ the laundromat inside (seen through the window): tiled floor, a wall of dryers with round doors, tube lights
  const LZ = -3.2;
  mk('laundry', lx1 - lx0 + 2, F1, (g, Wd, Hh) => { const m = Wd / (lx1 - lx0 + 2); g.fillStyle = vgrad(g, 0, Hh, '#f4ead8', '#d8c8a8'); g.fillRect(0, 0, Wd, Hh); g.fillStyle = '#8ab0c0'; for (let x = 0; x < Wd; x += 0.15 * m) g.fillRect(x, Hh - 1.0 * m, 0.14 * m, 0.14 * m);
    g.fillStyle = '#6a5a8a'; g.fillRect(0.5 * m, 0.62 * m, 1.1 * m, 0.3 * m); g.fillStyle = '#fff'; g.font = FONT(0.11 * m); g.fillText('NO DYEING', 0.6 * m, 0.81 * m); },
    { pos: [(lx0 + lx1) / 2, F1 / 2, LZ - 0.4], ppm: 120 });
  mk('laundry', lx1 - lx0 + 2, -LZ + 0.4, (g, Wd, Hh) => { const m = Wd / (lx1 - lx0 + 2); for (let z = 0; z < Hh; z += 0.3 * m) for (let x = 0; x < Wd; x += 0.3 * m) { g.fillStyle = ((x + z) / (0.3 * m)) % 2 < 1 ? '#e8e0d0' : '#4a6a7a'; g.fillRect(x, z, 0.3 * m, 0.3 * m); } g.fillStyle = 'rgba(255,240,210,0.25)'; g.fillRect(0, 0, Wd, Hh); },
    { pos: [(lx0 + lx1) / 2, 0.005, (LZ - 0.4) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 80 });
  mk('laundry', lx1 - lx0 + 2, -LZ + 0.4, (g, Wd, Hh) => { const m = Wd / (lx1 - lx0 + 2); g.fillStyle = '#e8e0d0'; g.fillRect(0, 0, Wd, Hh); for (const x of [0.8, 2.6, 4.4]) { g.fillStyle = '#fffaf0'; g.fillRect(x * m, 0.4 * m, 1.2 * m, 0.1 * m); } },
    { pos: [(lx0 + lx1) / 2, F1 - 0.2, (LZ - 0.4) / 2], rot: [Math.PI / 2, 0, 0], ppm: 60 });
  for (const x of [lx0 - 0.9, lx1 + 0.9]) mk('laundry', -LZ + 0.4, F1, (g, Wd, Hh) => { const m = Wd / (-LZ + 0.4); g.fillStyle = vgrad(g, 0, Hh, '#efe4d0', '#cfc0a0'); g.fillRect(0, 0, Wd, Hh); g.fillStyle = '#8ab0c0'; for (let z = 0; z < Wd; z += 0.15 * m) g.fillRect(z, Hh - 1.0 * m, 0.14 * m, 0.14 * m); }, { pos: [x, F1 / 2, (LZ - 0.4) / 2], rot: [0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0], ppm: 80 });   // side walls
  // dryer stack (two rows of five) against the back wall; the round doors spin (A.update)
  const dryers = mk('laundry', 4.4, 2.0, (g, Wd, Hh) => { const m = Wd / 4.4; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const x = i * 0.88, y = j * 0.95;
      g.fillStyle = vgrad(g, y * m, (y + 0.92) * m, '#f4f4f0', '#b8b8b4'); g.fillRect(x * m + 3, y * m + 3, 0.86 * m - 6, 0.92 * m - 6); g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc((x + 0.43) * m, (y + 0.5) * m, 0.3 * m, 0, 7); g.fill();
      g.fillStyle = '#6a6a70'; g.fillRect((x + 0.08) * m, (y + 0.06) * m, 0.7 * m, 0.08 * m); g.fillStyle = '#e83030'; g.fillRect((x + 0.68) * m, (y + 0.08) * m, 0.05 * m, 0.04 * m); } },
    { pos: [lx0 + 2.6, 1.0, LZ - 0.3], ppm: 200 });
  const drums = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const seed = i * 2 + j, cx = lx0 + 2.6 - 2.2 + i * 0.88 + 0.43, cy = 1.0 + 1.0 - (j * 0.95 + 0.5);
    const d = card(scene, 0.58, 0.58, (g, Wd, Hh) => { const m = Wd / 0.58, r = R(seed + 30); g.fillStyle = '#1a1a20'; g.beginPath(); g.arc(Wd / 2, Hh / 2, 0.28 * m, 0, 7); g.fill();
      for (let c = 0; c < 9; c++) { const a = r() * 6.28, rr = 0.06 + r() * 0.16; g.fillStyle = ['#e84a4a', '#4a7ae8', '#f4f0e0', '#e8c84a', '#6ac87a', '#c86ae8'][Math.floor(r() * 6)]; g.beginPath(); g.ellipse(Wd / 2 + Math.cos(a) * rr * m, Hh / 2 + Math.sin(a) * rr * m, (0.05 + r() * 0.06) * m, (0.03 + r() * 0.04) * m, r() * 3, 0, 7); g.fill(); }   // clothes tumbling
      g.strokeStyle = '#d8d8dc'; g.lineWidth = 0.03 * m; g.beginPath(); g.arc(Wd / 2, Hh / 2, 0.27 * m, 0, 7); g.stroke(); }, { pos: [cx, cy, LZ - 0.27], ppm: 300 });
    d.material.uniforms.uTint.value.setRGB(1.1, 1.0, 0.9); drums.push([d, (j ? 1 : -1) * (2.2 + seed * 0.13), seed % 3 !== 2]);
    card(scene, 0.62, 0.62, (g, Wd, Hh) => { const m = Wd / 0.62; g.clearRect(0, 0, Wd, Hh); g.strokeStyle = '#c8c8cc'; g.lineWidth = 0.04 * m; g.beginPath(); g.arc(Wd / 2, Hh / 2, 0.28 * m, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(Wd / 2 - 0.1 * m, Hh / 2 - 0.1 * m, 0.08 * m, 0.04 * m, -0.7, 0, 7); g.fill(); }, { pos: [cx, cy, LZ - 0.24], ppm: 300 }); }   // glass rim + glint
  // a folding table and two plastic chairs inside, a laundry cart
  mk('laundry', 2.0, 0.85, (g, Wd, Hh) => { const m = Wd / 2; g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, Wd, 0.06 * m); g.fillStyle = '#9a9a9e'; g.fillRect(0.1 * m, 0.06 * m, 0.04 * m, Hh); g.fillRect(1.86 * m, 0.06 * m, 0.04 * m, Hh); for (const [x, c] of [[0.3, '#e84a4a'], [0.9, '#4a7ae8'], [1.3, '#f4f0e0']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x * m, 0, 0.18 * m, 0.08 * m, 0, Math.PI, 0); g.fill(); } }, { pos: [lx0 + 1.6, 0.425, -1.3], ppm: 200 });
  // window: big shop glass with a frame, a mullion, painted letters, reflections of the street
  mk('glass', lx1 - lx0, ly1 - ly0, (g, Wd, Hh) => { const m = Wd / (lx1 - lx0); g.clearRect(0, 0, Wd, Hh); g.fillStyle = '#1e3a5a'; g.fillRect(0, 0, Wd, 0.08 * m); g.fillRect(0, Hh - 0.08 * m, Wd, 0.08 * m); g.fillRect(0, 0, 0.08 * m, Hh); g.fillRect(Wd - 0.08 * m, 0, 0.08 * m, Hh); g.fillRect(Wd * 0.5 - 0.04 * m, 0, 0.08 * m, Hh);
    g.fillStyle = '#fff4dc'; g.font = FONT(0.16 * m); g.textAlign = 'center'; g.fillText('SELF SERVICE', Wd * 0.25, 0.5 * m); g.fillText('LAUNDRY', Wd * 0.75, 0.5 * m); g.font = FONT(0.09 * m, 700); g.fillText('WASH · DRY · FOLD', Wd * 0.25, 0.68 * m);
    g.fillStyle = 'rgba(255,255,255,0.14)'; for (const x of [0.4, 2.3, 3.5]) { g.beginPath(); g.moveTo(x * m, Hh); g.lineTo((x + 0.9) * m, 0); g.lineTo((x + 1.2) * m, 0); g.lineTo((x + 0.3) * m, Hh); g.fill(); } },
    { pos: [(lx0 + lx1) / 2, (ly0 + ly1) / 2, -0.05], ppm: 160 });
  // laundromat glass door (ajar look: dark glass with a push bar) and the gym's green street door, recessed with a step and a plaque
  mk('doors', EXT.LDOOR[1] - EXT.LDOOR[0], 2.3, (g, Wd, Hh) => { const m = Wd / 1.0; g.fillStyle = '#1e3a5a'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = 'rgba(255,236,200,0.85)'; g.fillRect(0.08 * m, 0.08 * m, Wd - 0.16 * m, Hh - 0.16 * m); g.fillStyle = '#c8c8cc'; g.fillRect(0.1 * m, 1.2 * m, Wd - 0.2 * m, 0.05 * m); g.fillStyle = '#2a2a30'; g.font = FONT(0.08 * m); g.fillText('PULL', 0.38 * m, 1.1 * m); },
    { pos: [(EXT.LDOOR[0] + EXT.LDOOR[1]) / 2, 1.15, -0.12], ppm: 200 });
  const gd = EXT.GDOOR, gw = gd[1] - gd[0];
  mk('doors', gw, 2.35, (g, Wd, Hh) => { const m = Wd / gw; g.fillStyle = vgrad(g, 0, Hh, '#3e5a4a', '#24382c'); g.fillRect(0, 0, Wd, Hh); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 4; g.strokeRect(0.1 * m, 0.25 * m, Wd - 0.2 * m, 0.9 * m); g.strokeRect(0.1 * m, 1.3 * m, Wd - 0.2 * m, 0.9 * m);
    g.fillStyle = '#c8b070'; g.beginPath(); g.arc(Wd - 0.12 * m, 1.2 * m, 0.035 * m, 0, 7); g.fill(); g.fillStyle = '#d8c070'; g.fillRect(Wd / 2 - 0.16 * m, 0.55 * m, 0.32 * m, 0.04 * m);   // letter slot
    g.fillStyle = 'rgba(255,230,180,0.25)'; g.fillRect(0, Hh - 0.02 * m, Wd, 0.02 * m);
    const r = R(61); for (let i = 0; i < 40; i++) { const cx = r() < 0.6 ? (r() < 0.5 ? r() * 0.03 * m : Wd - r() * 0.03 * m) : r() * Wd, cy = r() * Hh, sz = (0.004 + r() * 0.015) * m; g.fillStyle = r() < 0.5 ? '#8a7a62' : '#c8b8a0'; g.beginPath(); for (let j = 0; j < 7; j++) { const a = j / 7 * 6.28, rr = sz * (0.5 + r()); g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.6); } g.fill(); }   // chipped green paint, older coats under it
    g.fillStyle = vgrad(g, Hh - 0.25 * m, Hh, '#e0c070', '#8a6a28'); g.fillRect(0.02 * m, Hh - 0.25 * m, Wd - 0.04 * m, 0.22 * m); scratches(g, 0.02 * m, Hh - 0.25 * m, Wd - 0.04 * m, 0.22 * m, 40, 3, { m, len: 0.06, dir: 0.1 }); for (const [u, v] of [[0.06, 0.04], [0.94, 0.04], [0.06, 0.2], [0.94, 0.2]]) bolt(g, u * Wd, Hh - 0.25 * m + v * m, 0.006 * m, { col: '#c8a850' });   // brass kick plate
    g.fillStyle = 'rgba(30,20,10,0.3)'; g.beginPath(); g.ellipse(Wd - 0.12 * m, 1.2 * m, 0.1 * m, 0.14 * m, 0, 0, 7); g.fill();   // hand grime around the knob
    grime(g, 0, 0, Wd, Hh, 7, 0.6, { bottom: 0.3, specks: 0.5 }); }, { pos: [(gd[0] + gd[1]) / 2, 1.175, -0.22], ppm: 400 });
  mk('doors', gw, 0.22, (g, Wd, Hh) => { g.fillStyle = '#b8b0a0'; g.fillRect(0, 0, Wd, Hh); }, { pos: [(gd[0] + gd[1]) / 2, 0.11, 0], rot: [-Math.PI / 2, 0, 0], ppm: 200 });   // step
  for (const s of [0, 1]) mk('doors', 0.22, 2.35, (g, Wd, Hh) => { g.fillStyle = '#d8ccb4'; g.fillRect(0, 0, Wd, Hh); }, { pos: [gd[s], 1.175, -0.11], rot: [0, Math.PI / 2, 0], ppm: 120 });   // reveals
  mk('doors', 0.3, 0.2, (g, Wd, Hh) => { const m = Wd / 0.3; g.fillStyle = '#c8a050'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = '#2a1a10'; g.font = FONT(0.032 * m); g.textAlign = 'center'; g.fillText("NANA'S", Wd / 2, 0.06 * m); g.fillText('BOXING', Wd / 2, 0.1 * m); g.font = FONT(0.022 * m, 700); g.fillText('1ST FLOOR', Wd / 2, 0.15 * m); }, { pos: [gd[1] + 0.32, 1.5, 0.02], ppm: 1200 });   // brass plaque
  bb.add(mk('street', 0.45, 0.95, (g, Wd, Hh) => { const m = Wd / 0.45; g.fillStyle = vgrad(g, 0, Hh, '#3a4a3e', '#1a221c'); g.beginPath(); g.roundRect(0.03 * m, 0.05 * m, 0.39 * m, 0.9 * m, 0.05 * m); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, Wd, 0.08 * m); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(0.08 * m, 0.1 * m, 0.03 * m, 0.8 * m); }, { pos: [3.7, 0.475, 0.5], ppm: 300 }));   // bin

  // ------------------------------------------------ the gym upstairs, seen through its windows: a shallow room (posters on the far wall, the ring bulb)
  const GZ = -3.0, GF = F1 + 0.0;
  mk('upstairs', 2 * W, 3.2, (g, Wd, Hh) => { const m = Wd / (2 * W), u = x => (x + W) * m; g.fillStyle = '#d8ccb4'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = '#2e4a3c'; g.fillRect(0, Hh - 1.2 * m, Wd, 1.2 * m);
    for (const [x, c] of [[-1.8, '#c8a030'], [-1.0, '#b83020'], [1.9, '#2a4a8a'], [2.8, '#e8d8b0']]) { g.fillStyle = scaleHex(c, 0.85); g.fillRect(u(x), Hh - 2.4 * m, 0.6 * m, 0.85 * m); }
    g.fillStyle = 'rgba(30,20,10,0.6)'; g.fillRect(u(-0.3), Hh - 2.0 * m, 0.3 * m, 0.4 * m); g.fillStyle = rgrad(g, u(-1.2), Hh - 2.6 * m, 3 * m, 'rgba(255,214,160,0.3)', 'rgba(30,20,30,0.35)'); g.fillRect(0, 0, Wd, Hh); },
    { pos: [0, GF + 1.6, GZ], ppm: 90 });
  mk('upstairs', 2 * W, -GZ, (g, Wd, Hh) => { const m = Wd / (2 * W); g.fillStyle = '#7a5434'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = 'rgba(30,15,5,0.4)'; for (let z = 0; z < Hh; z += 0.14 * m) g.fillRect(0, z, Wd, 2); g.fillStyle = 'rgba(255,214,160,0.25)'; g.fillRect(0, 0, Wd, Hh); },
    { pos: [0, GF + 0.005, GZ / 2], rot: [-Math.PI / 2, 0, 0], ppm: 60 });
  mk('upstairs', 2 * W, -GZ, (g, Wd, Hh) => { g.fillStyle = '#6a5a48'; g.fillRect(0, 0, Wd, Hh); }, { pos: [0, GF + 3.1, GZ / 2], rot: [Math.PI / 2, 0, 0], ppm: 30 });
  // the ring's corner post and ropes just visible through the left window, a bulb hanging in each window
  mk('upstairs', 0.9, 1.3, (g, Wd, Hh) => { const m = Wd / 0.9; g.clearRect(0, 0, Wd, Hh); g.fillStyle = '#6a2a1a'; g.beginPath(); g.roundRect(0.05 * m, 0.0, 0.14 * m, 1.0 * m, 0.04 * m); g.fill(); for (const [y, c] of [[0.3, '#a02020'], [0.6, '#e8e4d8'], [0.9, '#28408a']]) { g.fillStyle = c; g.fillRect(0.12 * m, y * m, Wd, 0.04 * m); } g.fillStyle = '#3a4a3a'; g.fillRect(0, 1.15 * m, Wd, 0.15 * m); },
    { pos: [-1.0, GF + 0.65 + 0.3, -1.6], ppm: 200 });
  const upBulbs = [[-1.25, GF + 2.55, -1.4], [2.75, GF + 2.5, -1.6]].map(p => { bb.add(mk('upstairs', 0.36, 0.22, (g, Wd, Hh) => { const m = Wd / 0.36; g.fillStyle = '#2a4a3a'; g.beginPath(); g.moveTo(0.15 * m, 0); g.lineTo(0.21 * m, 0); g.lineTo(0.35 * m, 0.13 * m); g.lineTo(0.01 * m, 0.13 * m); g.closePath(); g.fill(); g.fillStyle = k.time.up ? '#fff6d8' : '#b8b0a0'; g.beginPath(); g.ellipse(Wd / 2, 0.17 * m, 0.045 * m, 0.05 * m, 0, 0, 7); g.fill(); }, { pos: p, ppm: 400 }));
    return glow(E, [p[0], p[1] - 0.05, p[2]], 1.0, { col: [255, 214, 150], core: 0.9, opacity: 0.55 }); });
  // the gym windows: sashes, glazing bars, the radio on the right window's sill (seen from outside: its back)
  for (const [a, b] of EXT.UPWIN) mk('glass', b - a, wy1 - wy0, (g, Wd, Hh) => { const m = Wd / (b - a); g.clearRect(0, 0, Wd, Hh); g.fillStyle = '#4a3020'; const bar = (x, y, w, h) => g.fillRect(x * m, y * m, w * m, h * m);
      bar(0, 0, b - a, 0.06); bar(0, wy1 - wy0 - 0.06, b - a, 0.06); bar(0, 0, 0.06, wy1 - wy0); bar(b - a - 0.06, 0, 0.06, wy1 - wy0); bar(0, (wy1 - wy0) / 2 - 0.04, b - a, 0.08); for (const yy of [0.4, 1.2]) bar(0, yy, b - a, 0.025); for (const xx of [(b - a) / 3, 2 * (b - a) / 3]) bar(xx, 0, 0.025, wy1 - wy0);
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(0, Hh * 0.7); g.lineTo(Wd * 0.6, 0); g.lineTo(Wd * 0.8, 0); g.lineTo(0, Hh * 0.95); g.fill(); }, { pos: [(a + b) / 2, (wy0 + wy1) / 2, -0.06], ppm: 260 });
  mk('upstairs', 0.42, 0.3, (g, Wd, Hh) => { const m = Wd / 0.42; g.fillStyle = vgrad(g, 0, Hh, '#7a4a22', '#3a1c0c'); g.beginPath(); g.roundRect(0.01 * m, 0.02 * m, 0.4 * m, 0.26 * m, 0.06 * m); g.fill(); g.fillStyle = '#2a1a10'; for (let i = 0; i < 6; i++) g.fillRect((0.08 + i * 0.05) * m, 0.08 * m, 0.02 * m, 0.14 * m); }, { pos: [3.05, wy0 + 0.14, -0.2], ppm: 400 });

  // ------------------------------------------------ the hand-painted sign board and its three gooseneck lamps (A.sign({lit, flicker}))
  const [sx0, sx1, sy0, sy1] = EXT.SIGN;
  const signDraw = (g, Wd, Hh) => { const m = Wd / (sx1 - sx0), r = R(77), L = k.sign;
    g.fillStyle = '#1e2a3e'; g.fillRect(0, 0, Wd, Hh); g.strokeStyle = '#c8a050'; g.lineWidth = 0.03 * m; g.strokeRect(0.05 * m, 0.05 * m, Wd - 0.1 * m, Hh - 0.1 * m);
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(r() * Wd, r() * Hh, 2 + r() * 30, 1); }   // weathered paint
    g.fillStyle = '#f4e8c8'; g.font = `italic 900 ${0.42 * m}px "Liberation Serif", Georgia, serif`; g.textAlign = 'center'; g.save(); g.translate(Wd / 2, Hh * 0.68); g.fillText("NANA'S BOXING", 0, 0); g.restore();   // hand-lettered, a serif with a slight lean
    g.fillStyle = '#c81e1e'; g.beginPath(); g.arc(0.35 * m, Hh / 2, 0.12 * m, 0, 7); g.arc(Wd - 0.35 * m, Hh / 2, 0.12 * m, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(0.3 * m, Hh / 2 + 0.06 * m, 0.1 * m, 0.04 * m); g.fillRect(Wd - 0.4 * m, Hh / 2 + 0.06 * m, 0.1 * m, 0.04 * m);   // two little gloves
    g.fillStyle = 'rgba(240,230,200,0.5)'; g.font = FONT(0.09 * m, 700); g.fillText('EST. — ALL WELCOME', Wd / 2, Hh - 0.07 * m);
    if (L > 0) { g.fillStyle = rgrad(g, Wd / 2, -0.2 * m, Wd * 0.6, `rgba(255,236,190,${0.35 * L})`, 'rgba(255,236,190,0)'); g.fillRect(0, 0, Wd, Hh); for (const x of [0.2, 0.5, 0.8]) { g.fillStyle = rgrad(g, Wd * x, 0, 0.9 * m, `rgba(255,240,200,${0.4 * L})`, 'rgba(255,240,200,0)'); g.fillRect(0, 0, Wd, Hh); } } };
  const sign = mk('sign', sx1 - sx0, sy1 - sy0, signDraw, { pos: [(sx0 + sx1) / 2, (sy0 + sy1) / 2, 0.06], ppm: 500 });
  const lamps = [0.2, 0.5, 0.8].map(f => { const x = sx0 + (sx1 - sx0) * f, y = sy1 + 0.05;
    mk('sign', 0.3, 0.32, (g, Wd, Hh) => { const m = Wd / 0.3; g.strokeStyle = '#1a2a22'; g.lineWidth = 0.025 * m; g.beginPath(); g.moveTo(0.15 * m, Hh); g.quadraticCurveTo(0.15 * m, 0.08 * m, 0.24 * m, 0.08 * m); g.stroke(); g.fillStyle = '#1a3a2a'; g.beginPath(); g.ellipse(0.24 * m, 0.1 * m, 0.07 * m, 0.04 * m, 0.4, 0, 7); g.fill(); }, { pos: [x, y + 0.16, 0.1], ppm: 500 });
    return glow(E, [x + 0.05, y + 0.22, 0.3], 0.55, { col: [255, 236, 190], core: 0.9, opacity: 0.6 }); });

  // ------------------------------------------------ the street lamp, the parked car (built from cards: sides, front, back, roof, glass)
  const lampP = [5.6, 2.9]; cross(scene, [lampP[0], 0, lampP[1]], [lampP[0], 5.2, lampP[1]], 0.12, (g, Wd, Hh, flat) => { g.fillStyle = flat ? '#2a2a30' : vgrad(g, 0, Hh, '#4a4a52', '#1a1a20'); g.fillRect(0, 0, Wd, Hh); }, { ppm: 80 });
  cross(scene, [lampP[0], 5.2, lampP[1]], [lampP[0], 5.2, lampP[1] - 0.9], 0.08, (g, Wd, Hh) => { g.fillStyle = '#2a2a30'; g.fillRect(0, 0, Wd, Hh); }, { ppm: 80 });
  const streetGlow = glow(E, [lampP[0], 5.1, lampP[1] - 0.85], 1.6, { col: [255, 220, 170], core: 0.9, opacity: 0.7, rays: true });
  const car = new THREE.Group(); car.position.set(EXT.CAR[0], 0, EXT.CAR[1]); scene.add(car);
  const CL = 4.3, CW = 1.75, CH = 1.42, carSide = sd => (g, Wd, Hh) => { const m = Wd / CL; g.clearRect(0, 0, Wd, Hh); const X = x => (sd > 0 ? x : CL - x) * m, Y = y => Hh - y * m;
    g.fillStyle = vgrad(g, Y(1.0), Y(0.2), '#5a6a8a', '#2a3248'); g.beginPath(); g.moveTo(X(0.05), Y(0.35)); g.lineTo(X(0.05), Y(0.85)); g.lineTo(X(1.0), Y(0.95)); g.lineTo(X(1.5), Y(1.38)); g.lineTo(X(3.0), Y(1.4)); g.lineTo(X(3.55), Y(0.98)); g.lineTo(X(4.25), Y(0.9)); g.lineTo(X(4.25), Y(0.35)); g.closePath(); g.fill();
    g.fillStyle = '#1a2a3a'; g.beginPath(); g.moveTo(X(1.15), Y(0.98)); g.lineTo(X(1.58), Y(1.32)); g.lineTo(X(2.95), Y(1.33)); g.lineTo(X(3.38), Y(0.98)); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,230,200,0.25)'; g.fillRect(X(1.7), Y(1.3), 0.25 * m * sd, 0.3 * m);
    g.fillStyle = '#4a5a7a'; g.fillRect(Math.min(X(2.25), X(2.3)), Y(1.33), 0.05 * m, 0.36 * m); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(Math.min(X(0.1), X(4.2)), Y(0.88), 4.1 * m, 3);
    g.strokeStyle = 'rgba(10,14,24,0.7)'; g.lineWidth = 2; for (const x of [1.25, 2.28, 3.3]) { g.beginPath(); g.moveTo(X(x), Y(0.95)); g.lineTo(X(x - 0.03), Y(0.38)); g.stroke(); }   // door shut lines
    g.beginPath(); g.moveTo(X(0.1), Y(0.62)); g.lineTo(X(4.2), Y(0.62)); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.stroke();   // body crease catching the light
    for (const x of [1.45, 2.5]) { g.fillStyle = '#c8ccd6'; g.beginPath(); g.roundRect(Math.min(X(x), X(x + 0.16)), Y(0.83), 0.16 * m, 0.035 * m, 0.01 * m); g.fill(); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(Math.min(X(x), X(x + 0.16)), Y(0.8), 0.16 * m, 2); }   // door handles
    g.fillStyle = '#2a3248'; g.beginPath(); g.ellipse(X(1.2), Y(1.02), 0.08 * m, 0.05 * m, 0, 0, 7); g.fill();   // wing mirror
    { const rr = R(31 + sd); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(70,60,45,${rr() * 0.25})`; g.fillRect(X(0.1 + rr() * 4.1), Y(0.35 + Math.pow(rr(), 2) * 0.25), 2, 2); } scratches(g, Math.min(X(0.1), X(4.2)), Y(0.9), 4.1 * m, 0.5 * m, 30, 5 + sd, { m, len: 0.15, dir: 0.02, bright: 0.3 });
      g.fillStyle = 'rgba(200,215,240,0.18)'; g.beginPath(); g.moveTo(X(0.5), Y(0.85)); g.lineTo(X(3.9), Y(0.82)); g.lineTo(X(3.9), Y(0.72)); g.lineTo(X(0.5), Y(0.76)); g.fill(); rust(g, X(3.7), Y(0.42), 0.04 * m, 8 + sd, 0.6); }   // reflection band of the street, dirt sprayed up, a rust spot over the arch
    for (const wx of [0.85, 3.45]) { g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(X(wx), Y(0.33), 0.36 * m, Math.PI, 0); g.fill();   // wheel arch shadow
      g.fillStyle = '#141418'; g.beginPath(); g.arc(X(wx), Y(0.33), 0.33 * m, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,60,66,0.9)'; g.lineWidth = 0.02 * m; for (let a = 0; a < 6.28; a += 0.26) { g.beginPath(); g.moveTo(X(wx) + Math.cos(a) * 0.3 * m, Y(0.33) + Math.sin(a) * 0.3 * m); g.lineTo(X(wx) + Math.cos(a) * 0.33 * m, Y(0.33) + Math.sin(a) * 0.33 * m); g.stroke(); }   // tread blocks
      g.fillStyle = vgrad(g, Y(0.5), Y(0.16), '#d8dce6', '#5a5e6a'); g.beginPath(); g.arc(X(wx), Y(0.33), 0.18 * m, 0, 7); g.fill(); g.strokeStyle = '#3a3e48'; g.lineWidth = 0.025 * m; for (let a = 0; a < 6.28; a += 1.2566) { g.beginPath(); g.moveTo(X(wx), Y(0.33)); g.lineTo(X(wx) + Math.cos(a) * 0.16 * m, Y(0.33) + Math.sin(a) * 0.16 * m); g.stroke(); }   // alloy spokes
      for (let a = 0; a < 6.28; a += 1.2566) bolt(g, X(wx) + Math.cos(a + 0.6) * 0.06 * m, Y(0.33) + Math.sin(a + 0.6) * 0.06 * m, 0.012 * m); g.fillStyle = 'rgba(90,70,50,0.4)'; g.beginPath(); g.arc(X(wx), Y(0.33), 0.18 * m, 0.2, 2.9); g.fill(); }   // brake dust
    g.fillStyle = '#ffeeb0'; g.fillRect(Math.min(X(0.05), X(0.2)), Y(0.8), 0.15 * m, 0.1 * m); g.fillStyle = '#c81e1e'; g.fillRect(Math.min(X(4.1), X(4.25)), Y(0.85), 0.15 * m, 0.12 * m); };
  for (const sd of [1, -1]) { const c = mk('car', CL, CH, carSide(sd), { ppm: 160 }); c.position.set(0, CH / 2, sd * CW / 2); c.rotation.y = sd > 0 ? 0 : Math.PI; car.add(c); }
  for (const sd of [1, -1]) { const c = mk('car', CW, 1.0, (g, Wd, Hh) => { const m = Wd / CW; g.fillStyle = vgrad(g, 0, Hh, '#5a6a8a', '#2a3248'); g.fillRect(0, 0.2 * m, Wd, 0.6 * m); g.fillStyle = '#141418'; g.fillRect(0.1 * m, 0.75 * m, Wd - 0.2 * m, 0.25 * m);
      g.fillStyle = sd > 0 ? '#c81e1e' : '#ffeeb0'; g.fillRect(0.1 * m, 0.3 * m, 0.3 * m, 0.12 * m); g.fillRect(Wd - 0.4 * m, 0.3 * m, 0.3 * m, 0.12 * m); g.fillStyle = '#e8e8e0'; g.fillRect(Wd / 2 - 0.25 * m, 0.5 * m, 0.5 * m, 0.12 * m); g.fillStyle = '#222'; g.font = FONT(0.08 * m); g.textAlign = 'center'; g.fillText('LDL 07', Wd / 2, 0.6 * m); }, { ppm: 160 });
    c.position.set(sd * CL / 2 - sd * 0.05, 0.5, 0); c.rotation.y = sd * Math.PI / 2; car.add(c); }
  { const roof = mk('car', 1.4, CW - 0.1, (g, Wd, Hh) => { g.fillStyle = '#4a5a7a'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(0, 0, Wd, 4); }, { ppm: 100 }); roof.rotation.x = -Math.PI / 2; roof.position.set(0.0, 1.4, 0); car.add(roof);
    const hood = mk('car', 1.1, CW - 0.05, (g, Wd, Hh) => { g.fillStyle = '#4a5a7a'; g.fillRect(0, 0, Wd, Hh); }, { ppm: 100 }); hood.rotation.set(-Math.PI / 2, 0, 0); hood.position.set(-1.62, 0.92, 0); car.add(hood);
    const boot = mk('car', 0.75, CW - 0.05, (g, Wd, Hh) => { g.fillStyle = '#4a5a7a'; g.fillRect(0, 0, Wd, Hh); }, { ppm: 100 }); boot.rotation.set(-Math.PI / 2, 0, 0); boot.position.set(1.8, 0.95, 0); car.add(boot);
    for (const [x, rz, len] of [[-0.85, 0.75, 0.62], [1.1, -0.85, 0.6]]) { const ws = mk('car', len, CW - 0.12, (g, Wd, Hh) => { g.fillStyle = '#1a2a3a'; g.fillRect(0, 0, Wd, Hh); g.fillStyle = 'rgba(255,240,220,0.3)'; g.fillRect(Wd * 0.2, 0, Wd * 0.15, Hh); }, { ppm: 100 }); ws.rotation.order = 'ZXY'; ws.rotation.set(-Math.PI / 2, 0, rz); ws.position.set(x, 1.17, 0); car.add(ws); } }
  car.visible = o.car ?? true;

  // ------------------------------------------------ steam from the dryer vent: soft puffs rising and spreading, lit orange from below
  const ST = E.addParticles(70, { col: '#f4ece4', col2: '#c8b0a8', soft: 1 }), sr = R(99), sq = []; for (let i = 0; i < 70; i++) sq.push([sr(), sr() * 6.28, 0.6 + sr() * 0.6]);
  const vent = [-4.3, 2.85, 0.25]; let steamK = 1;
  const steamUp = t => { for (let i = 0; i < 70; i++) { const [ph, a, sp] = sq[i], life = (t * 0.22 * sp + ph) % 1; ST.pos[i * 3] = vent[0] + life * 0.5 + Math.sin(t * 0.8 + a) * 0.12 * life; ST.pos[i * 3 + 1] = vent[1] + life * 2.6; ST.pos[i * 3 + 2] = vent[2] + life * 0.5 + Math.cos(t * 0.6 + a) * 0.1;
    ST.size[i] = 0.12 + life * 0.7; ST.alpha[i] = steamK * 0.35 * Math.sin(Math.PI * Math.min(1, life * 1.4)) * (1 - life * 0.6); } ST.commit(); };

  // ------------------------------------------------ light for characters and time of day
  const lightAt = (x, z, y = 0) => { const T = k.time;
    if (y > 2) return { rim: [{ dir: [0.3, -1], col: 'rgba(255,214,160,1)', a: T.up ? 0.85 : 0.4, w: 0.06 }], tint: T.up ? [1, 0.9, 0.78] : [0.85, 0.88, 0.95], shadow: '#4a301c' };   // upstairs in the gym
    const near = Math.max(0, 1 - Math.max(0, z - 0.5) / 2.5), warm = T.laundry * near * (x > lx0 - 1 && x < lx1 + 1 ? 1 : 0.4);
    return { rim: [{ dir: [0, -1], col: T.morning ? 'rgba(230,240,255,1)' : 'rgba(200,210,255,1)', a: 0.5, w: 0.05 }, { dir: [-0.6, 0.5], col: 'rgba(255,200,130,1)', a: 0.3 + 0.55 * warm, w: 0.06 }],
      tint: [T.tint[0] * (0.9 + 0.2 * warm), T.tint[1] * (0.9 + 0.1 * warm), T.tint[2] * (1 - 0.1 * warm)], shadow: '#2a2a34' }; };
  const people = [];
  const person = (po = {}) => { const [x, z] = po.pos || [0, 0], L0 = lightAt(x, z, po.floorY || 0); const P = litPerson(E, Object.assign({ rim: L0.rim, tint: L0.tint, shadow: po.floorY > 2 ? null : L0.shadow }, po)); people.push(P); return P; };
  const setTime = (name, over = {}) => { k.time = Object.assign({}, TIMES[name] || TIMES.evening, over); if (name === 'morning') k.time.morning = 1;
    RGS.redraw(); RGS.tint(k.time.tint, ['sky', 'laundry', 'upstairs', 'sign']); upBulbs.forEach(gw => { gw.visible = !!k.time.up; }); streetGlow.visible = k.time.far > 0.2;
    people.forEach(P => { const L0 = lightAt(P.card.position.x, P.card.position.z, P.floorY); P.rim = L0.rim; P.tint(...L0.tint); P.redraw(); }); };
  const setSign = (s = {}) => { const L = s.lit ?? k.sign; if (Math.abs(L - k.sign) > 0.01) { k.sign = L; RGS.redraw(['sign']); } lamps.forEach((gw, i) => { gw.visible = L > 0.05; gw.scale.setScalar(0.4 + 0.6 * L); }); };
  setTime(o.time || 'evening'); setSign({ lit: o.sign ?? 1 });

  const anchors = { pavement: [0, 0, 1.6], laundryWindow: [(lx0 + lx1) / 2, 1.6, 0], dryers: [lx0 + 2.6, 1.0, LZ - 0.3], gymDoor: [(gd[0] + gd[1]) / 2, 0, 0.3], plaque: [gd[1] + 0.32, 1.5, 0.02],
    sign: [(sx0 + sx1) / 2, (sy0 + sy1) / 2, 0.06], gymWindowL: [-1.25, wy0, 0], gymWindowR: [2.75, wy0, 0], sweep: [-1.3, F1, -1.2], kerb: [0, 0, KERB], car: [EXT.CAR[0], 0, EXT.CAR[1]], landlord: [2.0, 0, 3.0], vent, lamp: [lampP[0], 0, lampP[1]], gymFloorY: F1 };
  return { EXT, anchors, person, lightAt, setTime, bb, parts: RGS.parts,
    sign: setSign, car(v) { car.visible = !!v; }, steam(v) { steamK = v; },
    update(t) { bb.face(camera); [...upBulbs, ...lamps, streetGlow].forEach(gw => gw.face(camera)); steamUp(t);
      for (const [d, sp, on] of drums) if (on && k.time.laundry) d.rotation.z = t * sp; } };
}
