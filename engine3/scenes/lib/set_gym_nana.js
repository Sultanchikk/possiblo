// SET (library, bx-sets): gym_nana. Nana's small old boxing gym on the first floor above a laundromat (c02 ... c13, 113 shots).
// Bible: a ring, a heavy bag on a chain, a radio on the windowsill, old posters, a dusty framed photo.
// Light: evening = warm bulbs + low orange sun through the windows; night = one bulb over the ring + street light through the window;
//        day = cool window light in long beams, dust in the air. A.setTime('evening' | 'night' | 'day' | 'dusk', {window, street, rain}).
// Room 9 m (x) by 6.4 m (z), 3.2 m high, floor y = 0. Window wall (street) at z = -3.2 with two sash windows; posters, the photo and the
// calendar on the far wall z = +3.2; the door on the left wall x = -4.5; the ring (4 m inside, 0.45 m platform) in the right half.
// Built from real old gyms: worn pine floorboards, a low ring with three taped ropes and leather post pads, a patched canvas,
// a 1.2 m leather heavy bag on a chain from a ceiling hook, bare bulbs in enamel shades, a cast-iron radiator, a valve radio
// with a chrome grille and a dial needle, a cork notice board, pegs with old gloves, headgear and skipping ropes.
import * as K from '/core/kit.js'; import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js';
import { lookDownDeg, person as litPerson, RIM, billboards, cross, glow, dust, crispLook, FONT, scaleHex, registry } from '/scenes/lib/set_kit.js';
import { drawCoin } from '/scenes/lib/set_arena.js'; const { THREE } = K;
import { wood, brick, steel, fabric, scuffs, scratches, grime, blotch, bolt, rustStreak, tape as tapeM, cable, shade, lightPatch } from '/scenes/lib/mat2d.js';

export const GYM = { X: 4.5, Z0: -3.2, Z1: 3.2, H: 3.2, RING: { cx: 2.15, cz: -0.45, RH: 1.95, AH: 2.2, Y: 0.45, ROPES: [0.4, 0.72, 1.02] }, BAG: [-2.6, -0.7], DOOR: [1.1, 2.15], WINS: [[-3.5, -2.0], [0.5, 2.0]], WIN_Y: [0.95, 2.55] };
const { X, Z0, Z1, H } = GYM, RG = GYM.RING, R = K.rnd;
const TIMES = {
  evening: { tint: [1.0, 0.9, 0.78], sky: ['#f6b06a', '#7a5a8a'], sun: '#ffb060', sunA: 0.34, sunDir: [0.35, 0.38, 1], bulbs: [1, 1, 1], street: 0, rim: 'warm' },
  dusk:    { tint: [0.78, 0.8, 0.95], sky: ['#3a4a8a', '#16183a'], sun: '#6a80c8', sunA: 0.0, sunDir: [0.2, 0.5, 1], bulbs: [1, 1, 1], street: 0.4, rim: 'warm' },
  night:   { veil: 0.8, tint: [0.8, 0.82, 0.98], sky: ['#0a0e24', '#04050c'], sun: '#000000', sunA: 0, sunDir: [0.25, 0.6, 1], bulbs: [1, 0, 0], street: 1, rim: 'top' },
  day:     { tint: [0.95, 0.98, 1.04], sky: ['#c8dcf2', '#eef4f8'], sun: '#eaf2ff', sunA: 0.42, sunDir: [-0.25, 0.75, 1], bulbs: [0, 0, 0], street: 0, rim: 'window' },
};
const PHOTO = [-1.4, 1.75], CAL = [-0.85, 1.62];   // world x, y on the far wall
const BULBS = [[RG.cx, 2.55, RG.cz], [-1.3, 2.5, 0.4], [-3.0, 2.5, 1.6]];   // bulb 0 hangs over the ring

/** gymNana(E, o) -> {GYM, anchors, setTime, person, lightAt, update, bag, radio, photo, calendar, notice, door, parts}. o.time (default 'evening'). */
export function gymNana(E, o = {}) {
  const { scene, camera, GLOW, INK, SKY } = E, bb = billboards(), RGS = registry(E), mk = RGS.mk, k = RGS.k;
  INK.on = false; SKY.cover = 0; GLOW.thresh = 0.86; GLOW.amount = 0.5; GLOW.tint = K.hex('#ffe2b8');
  crispLook(E, { vig: 0.3, contrast: 1.08, sat: 1.06, shdTint: '#5a4a8a', hiTint: '#ffe8c8', split: 0.08, dofAmt: 6, dofRange: 0.3 });
  k.time = Object.assign({}, TIMES[o.time || 'evening']); k.photo = { dust: 1, wipe: 0 }; k.cal = 0; k.notice = { renewed: false }; k.rain = false;

  // ------------------------------------------------ baked light on the floor: sun/street light through the two windows, bulb pools
  const windowQuads = () => { const T = k.time, [dx, dy, dz] = T.sunDir, q = []; for (const [x0, x1] of GYM.WINS) { const [y0, y1] = GYM.WIN_Y, P = (x, y) => [x + dx * y / dy, Z0 + dz * y / dy]; q.push([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1), x0, x1]); } return q; };
  const lightFloor = (g, W, Hh, m, PX, PZ) => { const T = k.time; veil(g, W, Hh, PX(BULBS[0][0]), PZ(BULBS[0][2]), 3.6 * m);
    for (const [a, b, c, d, x0, x1] of windowQuads()) {
      const beam = (col, al) => { g.fillStyle = S(col, al); g.filter = `blur(${Math.round(0.035 * m)}px)`; g.beginPath(); g.moveTo(PX(a[0]), PZ(a[1])); g.lineTo(PX(b[0]), PZ(b[1])); g.lineTo(PX(c[0]), PZ(c[1])); g.lineTo(PX(d[0]), PZ(d[1])); g.closePath(); g.fill(); g.filter = 'none'; };
      if (T.sunA > 0) { beam(T.sun, T.sunA); g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 0.06 * m; const mx = (x0 + x1) / 2, t0 = 0.5; g.beginPath(); g.moveTo(PX((a[0] + b[0]) / 2), PZ(a[1])); g.lineTo(PX((c[0] + d[0]) / 2), PZ(c[1])); g.moveTo(PX(a[0] + (d[0] - a[0]) * t0), PZ(a[1] + (d[1] - a[1]) * t0)); g.lineTo(PX(b[0] + (c[0] - b[0]) * t0), PZ(b[1] + (c[1] - b[1]) * t0)); g.stroke(); }   // mullion shadows
      if (T.street > 0) { beam(o.street === 'orange' || k.streetCol === 'orange' ? '#ff9a40' : '#9fb4e8', 0.22 * T.street); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 0.05 * m; g.beginPath(); g.moveTo(PX((a[0] + b[0]) / 2), PZ(a[1])); g.lineTo(PX((c[0] + d[0]) / 2), PZ(c[1])); g.stroke(); } }
    BULBS.forEach(([x, y, z], i) => { const on = T.bulbs[i]; if (!on) return; g.fillStyle = rgrad(g, PX(x), PZ(z), (i ? 2.0 : 2.6) * m, `rgba(255,214,150,${0.32 * on})`, 'rgba(255,214,150,0)'); g.fillRect(0, 0, W, Hh); }); };
  // night: everything sinks into dark blue except a pool around the ring bulb (cx, cy in canvas px, r px)
  const veil = (g, W, Hh, cx, cy, r) => { const a = k.time.veil || 0; if (!a) return; g.fillStyle = rgrad(g, cx, cy, r, 'rgba(10,12,28,0)', `rgba(10,12,28,${a})`); g.fillRect(0, 0, W, Hh); };
  const S = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  // ------------------------------------------------ floor: pine boards along x, worn path, scuffs, nail heads, chalk-dust and rosin near the bag
  const floorDraw = (g, W, Hh) => { const m = W / (2 * X), r = R(5), PX = x => (x + X) * m, PZ = z => (z - Z0) * m;
    g.fillStyle = '#7a5434'; g.fillRect(0, 0, W, Hh);
    for (let z = Z0, row = 0; z < Z1; z += 0.14, row++) { let x = -X - r() * 2; while (x < X) { const L = 1.2 + r() * 2.2, c = ['#8a6040', '#7e5636', '#946a46', '#74502f', '#86603e'][Math.floor(r() * 5)];
        wood(g, PX(x) + 1, PZ(z) + 1, L * m - 2, 0.14 * m - 2, m, { col: c, seed: (row * 37 + (x * 13 | 0)) & 1023, worn: 0.15, varnish: 0.25 });   // pine board: grain, knots, dents, scratches
        g.fillStyle = 'rgba(255,225,180,0.16)'; g.fillRect(PX(x) + 1, PZ(z) + 1, L * m - 2, 1.5); g.fillStyle = 'rgba(20,10,4,0.35)'; g.fillRect(PX(x) + 1, PZ(z) + 0.14 * m - 3, L * m - 2, 2);   // board edges
        g.fillStyle = 'rgba(20,10,4,0.6)'; g.fillRect(PX(x + L) - 1, PZ(z), 2, 0.14 * m);   // butt joint
        if (r() < 0.3) { g.fillStyle = 'rgba(50,28,10,0.45)'; g.beginPath(); g.ellipse(PX(x + r() * L), PZ(z) + 0.07 * m, 0.025 * m, 0.012 * m, 0, 0, 7); g.fill(); }   // knots
        g.fillStyle = '#3a2a1a'; g.fillRect(PX(x) + 0.03 * m, PZ(z) + 0.06 * m, 3, 3); g.fillRect(PX(x + L) - 0.03 * m, PZ(z) + 0.06 * m, 3, 3);   // nail heads
        x += L; } }
    g.fillStyle = 'rgba(30,15,5,0.4)'; for (let z = Z0; z < Z1; z += 0.14) g.fillRect(0, PZ(z), W, 2);
    // the worn path: door -> middle -> bag -> ring steps (lighter, matte), scuffs and rubber marks, chalk/rosin near the bag
    for (const [x, z, rx, rz] of [[-3.6, 1.7, 1.0, 0.6], [-1.6, 0.4, 1.8, 1.4], [-2.6, -0.7, 1.0, 0.9], [-0.2, -0.5, 0.6, 0.9]]) { g.fillStyle = rgrad(g, PX(x), PZ(z), Math.max(rx, rz) * m, 'rgba(230,200,160,0.22)', 'rgba(230,200,160,0)'); g.fillRect(0, 0, W, Hh); }
    for (let i = 0; i < 160; i++) { const x = -4 + r() * 4.5, z = -2.5 + r() * 5; g.strokeStyle = `rgba(30,20,20,${0.08 + r() * 0.15})`; g.lineWidth = 2 + r() * 3; const a = r() * 6.28; g.beginPath(); g.arc(PX(x), PZ(z), (0.05 + r() * 0.12) * m, a, a + 0.8); g.stroke(); }
    for (let i = 0; i < 300; i++) { const a = r() * 6.28, d = Math.pow(r(), 1.5) * 0.7; g.fillStyle = `rgba(240,236,228,${0.15 + r() * 0.3})`; g.fillRect(PX(GYM.BAG[0] + Math.cos(a) * d), PZ(GYM.BAG[1] + Math.sin(a) * d), 2 + r() * 4, 2 + r() * 4); }
    // dust in the corners and along the skirting
    g.fillStyle = vgrad(g, 0, 0.25 * m, 'rgba(60,45,30,0.4)', 'rgba(60,45,30,0)'); g.fillRect(0, 0, W, 0.25 * m); g.fillStyle = vgrad(g, Hh, Hh - 0.25 * m, 'rgba(60,45,30,0.4)', 'rgba(60,45,30,0)'); g.fillRect(0, Hh - 0.25 * m, W, 0.25 * m);
    lightFloor(g, W, Hh, m, PX, PZ); };
  mk('floor', 2 * X, Z1 - Z0, floorDraw, { pos: [0, 0, 0], rot: [-Math.PI / 2, 0, 0], ppm: 260 });
  // a hi-res floor patch where the coin falls (macro shots at floor level); same boards, drawn at 10x
  const COIN = [-1.0, 0.3];
  const patch = mk('floor', 0.8, 0.8, (g, W, Hh) => { const m = W / 0.8, r = R(77), PX = x => (x - COIN[0] + 0.4) * m, PZ = z => (z - COIN[1] + 0.4) * m;
    for (let z = Math.floor((COIN[1] - 0.4 - Z0) / 0.14) * 0.14 + Z0; z < COIN[1] + 0.5; z += 0.14) { wood(g, 0, PZ(z) + 2, W, 0.14 * m - 4, m, { col: ['#8a6040', '#7e5636', '#946a46', '#86603e'][Math.abs(Math.round(z * 100)) % 4], seed: Math.abs(Math.round(z * 100)) + 300, worn: 0.25, varnish: 0.3 }); g.fillStyle = 'rgba(255,225,180,0.18)'; g.fillRect(0, PZ(z) + 2, W, 2); g.fillStyle = 'rgba(30,15,5,0.7)'; g.fillRect(0, PZ(z) - 2, W, 4);
      g.strokeStyle = 'rgba(60,35,15,0.3)'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const yy = PZ(z) + (0.01 + r() * 0.12) * m; g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= W; x += W / 8) g.lineTo(x, yy + Math.sin(x * 0.01 + i) * 3 + (r() - 0.5) * 2); g.stroke(); }
      for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,230,190' : '40,22,8'},${r() * 0.12})`; g.fillRect(r() * W, PZ(z) + r() * 0.14 * m, 1 + r() * 6, 1); } }
    g.fillStyle = 'rgba(240,236,228,0.06)'; for (let i = 0; i < 60; i++) g.fillRect(r() * W, r() * Hh, 3 + r() * 10, 2);
    lightFloor(g, W, Hh, m, PX, PZ); }, { pos: [COIN[0], 0.003, COIN[1]], rot: [-Math.PI / 2, 0, 0], ppm: 2600 });

  // ------------------------------------------------ walls: painted brick (lower dark green dado), plaster above, the light baked per time
  const wall = (name, w, pos, rot, holes, paint, side) => mk(name, w, H, (g, W, Hh) => { const m = W / w, r = R(w * 7 | 0), T = k.time;
    brick(g, 0, 0, W, Hh - 1.2 * m, m, { col: '#9a4a32', mortar: '#c8bca4', paint: '#d8ccb4', peel: 0.5, seed: w * 7 | 0, bh: 0.075, base: Hh });   // painted-over brick: cream above
    brick(g, 0, Hh - 1.2 * m, W, 1.2 * m, m, { col: '#9a4a32', mortar: '#c8bca4', paint: '#2e4a3c', peel: 0.9, seed: (w * 7 | 0) + 1, bh: 0.075, base: Hh });   // gloss green dado, chipped by gloves and benches
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(0, Hh - 1.2 * m, W, 1.2 * m);
    wood(g, 0, Hh - 1.25 * m, W, 0.055 * m, m, { col: '#6a4228', seed: 61, worn: 0.2, varnish: 0.8 }); g.fillStyle = 'rgba(255,230,190,0.3)'; g.fillRect(0, Hh - 1.25 * m, W, 1.5); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, Hh - 1.195 * m, W, 0.008 * m);   // dado rail and its shadow
    wood(g, 0, Hh - 0.14 * m, W, 0.14 * m, m, { col: '#4a3020', seed: 62, worn: 0.3, varnish: 0.5 }); g.fillStyle = 'rgba(255,230,190,0.25)'; g.fillRect(0, Hh - 0.14 * m, W, 1.5); scuffs(g, 0, Hh - 0.14 * m, W, 0.14 * m, m, { n: Math.round(w * 5), seed: 63, black: 0.4 });   // skirting
    grime(g, 0, Hh - 0.5 * m, W, 0.36 * m, m, { amt: 0.35, edge: 'bottom', col: '30,24,18', seed: 64, specks: 0.4 });
    for (let i = 0; i < 14; i++) { const cx = r() * W, cy = Hh - (0.15 + r() * 1.0) * m, s0 = (0.012 + r() * 0.025) * m; g.fillStyle = '#b8ac98'; g.beginPath(); for (let j = 0; j < 6; j++) { const a = j / 6 * 6.28, rr = s0 * (0.5 + r()); g.lineTo(cx + Math.cos(a) * rr * 1.6, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); }   // chipped paint on the dado: plaster shows through
    for (let i = 0; i < 6; i++) { const x = r() * W; g.fillStyle = 'rgba(90,70,40,0.12)'; g.fillRect(x, 0, 0.1 * m, Hh * (0.3 + r() * 0.3)); }   // old water stains from the ceiling
    for (let i = 0; i < 7; i++) { const cx = r() * W, cy = r() * (Hh - 1.3 * m); g.fillStyle = rgrad(g, cx, cy, (0.6 + r() * 1.2) * m, 'rgba(150,110,40,0.13)', 'rgba(150,110,40,0)'); g.fillRect(0, 0, W, Hh - 1.25 * m); }   // nicotine-yellowed paint, uneven
    g.fillStyle = vgrad(g, 0, Hh - 1.3 * m, 'rgba(60,40,20,0.18)', 'rgba(60,40,20,0)'); g.fillRect(0, 0, W, Hh - 1.3 * m);
    if (paint) paint(g, W, Hh, m, r);
    // light: bulb pools on the wall, darker toward the ceiling corners; the window wall is in its own shadow
    BULBS.forEach(([bx, by, bz], i) => { if (!T.bulbs[i]) return; const u = side(bx, bz); if (u == null) return; g.fillStyle = rgrad(g, u * m, Hh - (by - 0.3) * m, 2.4 * m, 'rgba(255,214,160,0.22)', 'rgba(255,214,160,0)'); g.fillRect(0, 0, W, Hh); });
    g.fillStyle = vgrad(g, 0, Hh * 0.55, 'rgba(20,12,20,0.5)', 'rgba(20,12,20,0)'); g.fillRect(0, 0, W, Hh * 0.55);
    { const u = side(BULBS[0][0], BULBS[0][2]); veil(g, W, Hh, (u ?? -9) * m, Hh - 1.0 * m, 3.4 * m); }
    if (name === 'wall_window') { g.fillStyle = 'rgba(20,12,30,0.22)'; g.fillRect(0, 0, W, Hh); }
    g.fillStyle = '#000'; g.globalCompositeOperation = 'destination-out'; for (const [u0, u1, v0, v1] of holes || []) g.fillRect(u0 * m, Hh - v1 * m, (u1 - u0) * m, (v1 - v0) * m); g.globalCompositeOperation = 'source-over'; },
    { pos, rot, ppm: 190 });
  const [wy0, wy1] = GYM.WIN_Y;
  // window wall (z = Z0, faces +z): u = x + X
  wall('wall_window', 2 * X, [0, H / 2, Z0], [0, 0, 0], GYM.WINS.map(([a, b]) => [a + X, b + X, wy0, wy1]), (g, W, Hh, m) => {
    for (const [a, b] of GYM.WINS) { g.fillStyle = '#5a3a24'; g.fillRect((a + X - 0.08) * m, Hh - (wy1 + 0.1) * m, (b - a + 0.16) * m, (wy1 - wy0 + 0.2) * m); g.fillStyle = '#d8d0c0'; g.fillRect((a + X - 0.12) * m, Hh - (wy0 + 0.02) * m, (b - a + 0.24) * m, 0.06 * m); } },   // frames, sills
    (x, z) => x + X);
  wall('wall_far', 2 * X, [0, H / 2, Z1], [0, Math.PI, 0], [], (g, W, Hh, m, r) => paintFarWall(g, W, Hh, m, r), (x, z) => X - x);
  wall('wall_door', Z1 - Z0, [-X, H / 2, 0], [0, Math.PI / 2, 0], [[Z1 - GYM.DOOR[1], Z1 - GYM.DOOR[0], 0, 2.1]], (g, W, Hh, m) => { const u = z => (Z1 - z) * m;
    g.fillStyle = '#5a3a24'; g.fillRect(u(GYM.DOOR[1]) - 0.08 * m, Hh - 2.18 * m, (GYM.DOOR[1] - GYM.DOOR[0] + 0.16) * m, 2.18 * m);
    g.fillStyle = '#e8e0cc'; g.fillRect(u(GYM.DOOR[0]) + 0.12 * m, Hh - 1.4 * m, 0.08 * m, 0.12 * m); g.fillStyle = '#b8a890'; g.fillRect(u(GYM.DOOR[0]) + 0.14 * m, Hh - 1.37 * m, 0.04 * m, 0.06 * m);   // light switch
    // notice board (cork) - the lease letters live here
    { const x0 = u(-0.2), y0 = Hh - 2.0 * m; g.fillStyle = '#6a4a2a'; g.fillRect(x0 - 0.04 * m, y0 - 0.04 * m, 1.28 * m, 0.88 * m); g.fillStyle = '#b8885a'; g.fillRect(x0, y0, 1.2 * m, 0.8 * m); const r2 = R(31); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r2() > 0.5 ? '90,55,25' : '220,180,130'},0.35)`; g.fillRect(x0 + r2() * 1.2 * m, y0 + r2() * 0.8 * m, 2, 2); }
      for (const [px, py, w, h, c, rot] of [[0.06, 0.06, 0.22, 0.3, '#f4f0e4', -0.05], [0.33, 0.1, 0.25, 0.18, '#f8e890', 0.04], [0.34, 0.36, 0.2, 0.28, '#e8eef4', 0.03], [0.62, 0.05, 0.3, 0.22, '#f0e0d0', -0.02], [0.95, 0.3, 0.2, 0.3, '#f4f0e4', 0.06]]) { g.save(); g.translate(x0 + px * m, y0 + py * m); g.rotate(rot); g.fillStyle = c; g.fillRect(0, 0, w * m, h * m); g.fillStyle = 'rgba(60,60,60,0.5)'; for (let l = 0; l < 6; l++) g.fillRect(0.02 * m, (0.04 + l * 0.035) * m, (w - 0.05) * m, 2); g.fillStyle = '#c81e2a'; g.beginPath(); g.arc(w * m / 2, 0.012 * m, 0.012 * m, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = '#222'; g.font = FONT(0.03 * m, 800); g.fillText('SPARRING TUES / THURS', x0 + 0.64 * m, y0 + 0.11 * m); }
    // coat pegs: two pairs of old gloves, a skipping rope, headgear
    for (let i = 0; i < 5; i++) { const x0 = u(-1.6 - i * 0.32), y0 = Hh - 1.7 * m; g.fillStyle = '#3a2618'; g.fillRect(x0 - 0.02 * m, y0, 0.04 * m, 0.06 * m); }
    for (const [z, c] of [[-1.6, '#8a1a1a'], [-1.92, '#2a3a6a']]) { const x0 = u(z), y0 = Hh - 1.66 * m; g.strokeStyle = '#d8c8a8'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 0.06 * m, y0 + 0.12 * m); g.moveTo(x0, y0); g.lineTo(x0 + 0.06 * m, y0 + 0.12 * m); g.stroke();
      for (const s of [-1, 1]) { g.fillStyle = vgrad(g, y0, y0 + 0.3 * m, scaleHex(c, 1.3), scaleHex(c, 0.6)); g.beginPath(); g.ellipse(x0 + s * 0.08 * m, y0 + 0.24 * m, 0.08 * m, 0.12 * m, s * 0.2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(x0 + s * 0.08 * m - 0.03 * m, y0 + 0.19 * m, 0.02 * m, 0.05 * m, 0, 0, 7); g.fill(); g.fillStyle = '#e8e0d0'; g.fillRect(x0 + s * 0.08 * m - 0.05 * m, y0 + 0.33 * m, 0.1 * m, 0.04 * m); } }
    { const x0 = u(-2.24), y0 = Hh - 1.66 * m; g.strokeStyle = '#2a2a2e'; g.lineWidth = 0.012 * m; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 - 0.15 * m, y0 + 0.6 * m, x0 + 0.15 * m, y0 + 0.6 * m, x0, y0); g.stroke(); g.fillStyle = '#c8a050'; g.fillRect(x0 - 0.1 * m, y0 + 0.02 * m, 0.03 * m, 0.14 * m); g.fillRect(x0 + 0.07 * m, y0 + 0.02 * m, 0.03 * m, 0.14 * m); }
    { const x0 = u(-2.56), y0 = Hh - 1.66 * m; g.fillStyle = '#8a1a1a'; g.beginPath(); g.arc(x0, y0 + 0.14 * m, 0.12 * m, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(x0 + 0.1 * m, y0 + 0.3 * m); g.lineTo(x0 - 0.1 * m, y0 + 0.3 * m); g.closePath(); g.fill(); g.fillStyle = '#1a1014'; g.fillRect(x0 - 0.06 * m, y0 + 0.13 * m, 0.12 * m, 0.08 * m); } },
    (x, z) => Z1 - z);
  wall('wall_ring', Z1 - Z0, [X, H / 2, 0], [0, -Math.PI / 2, 0], [], (g, W, Hh, m) => { const u = z => (z - Z0) * m;   // behind the ring: a long cracked mirror and a speed bag platform
    g.fillStyle = '#6a5a48'; g.fillRect(u(1.9), Hh - 2.2 * m, 1.1 * m, 1.3 * m); g.fillStyle = vgrad(g, Hh - 2.2 * m, Hh - 0.9 * m, '#b8c4cc', '#6a7a88'); g.fillRect(u(1.95), Hh - 2.15 * m, 1.0 * m, 1.2 * m);
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(u(2.2), Hh - 2.15 * m); g.lineTo(u(2.4), Hh - 1.6 * m); g.lineTo(u(2.3), Hh - 0.95 * m); g.moveTo(u(2.4), Hh - 1.6 * m); g.lineTo(u(2.9), Hh - 1.5 * m); g.stroke(); },
    (x, z) => z - Z0);
  mk('ceiling', 2 * X, Z1 - Z0, (g, W, Hh) => { const m = W / (2 * X), r = R(88); g.fillStyle = '#b8ac98'; g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < W * Hh / 30; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(40,30,20,0.08)'; g.fillRect(r() * W, r() * Hh, 1.5, 1.5); }   // old distemper
    for (let i = 0; i < 9; i++) { let px = r() * W, py = r() * Hh, a = r() * 6.28; g.strokeStyle = 'rgba(60,45,30,0.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(px, py); for (let q = 0; q < 14; q++) { a += (r() - 0.5) * 1.2; px += Math.cos(a) * 0.08 * m; py += Math.sin(a) * 0.08 * m; g.lineTo(px, py); } g.stroke(); }   // cracks
    for (let i = 0; i < 4; i++) { const cx = r() * W, cy = r() * Hh, s = (0.3 + r() * 0.5) * m; blotch(g, cx, cy, s, s * 0.7, '#8a6a40', 0.25, i); g.strokeStyle = 'rgba(110,80,40,0.35)'; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, s * 0.9, s * 0.62, 0.3, 0, 7); g.stroke(); }   // water rings
    for (let x = 0.4; x < 2 * X; x += 1.5) { wood(g, x * m, 0, 0.2 * m, Hh, m, { col: '#5a4030', seed: x * 10 | 0, worn: 0.2, vertical: true, varnish: 0.1 }); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x * m - 0.03 * m, 0, 0.03 * m, Hh); g.fillRect(x * m + 0.2 * m, 0, 0.03 * m, Hh);
      for (let z = 0.3; z < Z1 - Z0; z += 0.9) bolt(g, x * m + 0.1 * m, z * m, m, { size: 0.03, kind: 'hex', rust: 0.6 }); }   // joists, coach bolts
    if (false) { g.fillStyle = '#5a4030'; for (let x = 0.4; x < 2 * X; x += 1.5) g.fillRect(x * m, 0, 0.2 * m, Hh); }
    g.fillStyle = 'rgba(90,70,40,0.25)'; g.beginPath(); g.ellipse(1.5 * m, 2 * m, 0.8 * m, 0.4 * m, 0.3, 0, 7); g.fill(); g.fillStyle = 'rgba(20,10,10,0.3)'; g.fillRect(0, 0, W, Hh); },
    { pos: [0, H, 0], rot: [Math.PI / 2, 0, 0], ppm: 90 });

  // ------------------------------------------------ windows: sashes with glazing bars, rain option, the street outside (opposite building, a street lamp, sky)
  for (const [a, b] of GYM.WINS) {
    mk('window', b - a, wy1 - wy0, (g, W, Hh) => { const m = W / (b - a); g.clearRect(0, 0, W, Hh); g.fillStyle = '#4a3020'; const bar = (x, y, w, h) => { wood(g, x * m, y * m, w * m, h * m, m, { col: '#4a3020', seed: (x * 97 + y * 31) | 0, worn: 0.2, vertical: h > w, varnish: 0.6 }); const rq = R((x * 13 + y * 7) | 0); for (let q = 0; q < (w + h) * 20; q++) blotch(g, (x + rq() * w) * m, (y + rq() * h) * m, 0.006 * m, 0.004 * m, '#a89070', 0.7, q); g.fillStyle = 'rgba(255,230,190,0.25)'; g.fillRect(x * m, y * m, w * m, 1.5); };
      bar(0, 0, b - a, 0.06); bar(0, wy1 - wy0 - 0.06, b - a, 0.06); bar(0, 0, 0.06, wy1 - wy0); bar(b - a - 0.06, 0, 0.06, wy1 - wy0); bar(0, (wy1 - wy0) / 2 - 0.04, b - a, 0.08);   // frame + meeting rail
      for (const yy of [0.4, 1.2]) bar(0, yy, b - a, 0.025); for (const xx of [(b - a) / 3, 2 * (b - a) / 3]) bar(xx, 0, 0.025, wy1 - wy0);   // glazing bars
      g.fillStyle = 'rgba(255,240,210,0.35)'; g.fillRect(0, 0, W, 2);
      if (k.rain) { g.strokeStyle = 'rgba(200,215,235,0.75)'; g.lineWidth = 2; const r = R(5); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * Hh; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3, y + 20, x + (r() - 0.5) * 6, y + 30 + r() * 40); g.stroke(); g.fillStyle = 'rgba(220,230,245,0.8)'; g.beginPath(); g.arc(x + 2, y + 50, 3, 0, 7); g.fill(); } } },
      { pos: [(a + b) / 2, (wy0 + wy1) / 2, Z0 + 0.04], ppm: 300 });
  }
  mk('outside', 14, 7, (g, W, Hh) => { const m = W / 14, r = R(9), T = k.time; g.fillStyle = vgrad(g, 0, Hh * 0.6, T.sky[1], T.sky[0]); g.fillRect(0, 0, W, Hh);
    g.fillStyle = scaleHex('#7a4a3a', T.tint[0] * 0.9); g.fillRect(0, Hh * 0.3, W, Hh * 0.7);   // the brick building across the street
    for (let y = 0.3; y < 1; y += 0.012) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, Hh * y, W, 1); }
    for (let x = 0.3; x < 14; x += 1.3) for (let y = 2.6; y < 7; y += 1.6) { const lit = r() < (T.street > 0.5 ? 0.45 : 0.15); g.fillStyle = lit ? '#ffd08a' : scaleHex('#2a2a3a', 0.8 + T.tint[2] * 0.5); g.fillRect(x * m, y * m, 0.7 * m, 1.0 * m); g.fillStyle = '#d8ccb8'; g.fillRect(x * m - 3, (y + 1.0) * m, 0.7 * m + 6, 0.06 * m); }
    if (T.street > 0) { const lx = 7.5 * m, ly = 3.4 * m; g.fillStyle = '#1a1a20'; g.fillRect(lx - 0.04 * m, ly, 0.08 * m, Hh); g.fillRect(lx - 0.6 * m, ly - 0.05 * m, 0.65 * m, 0.06 * m); g.fillStyle = k.streetCol === 'orange' ? '#ffc070' : '#e8f0ff'; g.beginPath(); g.ellipse(lx - 0.55 * m, ly + 0.05 * m, 0.16 * m, 0.06 * m, 0, 0, 7); g.fill(); } },
    { pos: [-0.5, 2.0, Z0 - 6], ppm: 60 });
  // radiator under the left window, the windowsill radio (hero prop) on the left window's sill
  mk('radiator', 1.2, 0.62, (g, W, Hh) => { const m = W / 1.2, r = R(17);   // cast-iron column radiator: layers of cream paint, chips to rust, a bleed valve, the pipe
    for (let i = 0; i < 14; i++) { const x0 = (0.02 + i * 0.083) * m; g.fillStyle = vgrad(g, 0, Hh, '#d8d4c8', '#7a7468'); g.beginPath(); g.roundRect(x0, 0.04 * m, 0.07 * m, Hh - 0.08 * m, 0.03 * m); g.fill();
      g.save(); g.beginPath(); g.roundRect(x0, 0.04 * m, 0.07 * m, Hh - 0.08 * m, 0.03 * m); g.clip(); for (let q = 0; q < 5; q++) { const px = x0 + r() * 0.07 * m, py = (0.06 + r() * 0.5) * m, sz = (0.004 + r() * 0.012) * m; blotch(g, px, py, sz, sz * 0.7, r() < 0.5 ? '#6a3a1c' : '#3a3430', 0.85, i * 7 + q); }
      grime(g, x0, 0.04 * m, 0.07 * m, Hh - 0.08 * m, m, { amt: 0.6, edge: 'top', col: '60,50,40', seed: i, specks: 0.6 }); g.restore();
      g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x0 + 0.01 * m, 0.06 * m, 0.012 * m, Hh - 0.14 * m); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x0 + 0.055 * m, 0.06 * m, 0.012 * m, Hh - 0.14 * m); }
    g.fillStyle = '#6a6458'; g.fillRect(0, Hh - 0.08 * m, W, 0.03 * m); g.fillRect(0, 0.06 * m, W, 0.03 * m); rustStreak(g, 0.3 * m, Hh - 0.05 * m, 0.05 * m, m, 3, 0.8);
    g.fillStyle = vgrad(g, 0.05 * m, 0.1 * m, '#e8c070', '#8a6020'); g.fillRect(W - 0.05 * m, 0.05 * m, 0.04 * m, 0.04 * m); }, { pos: [-2.75, 0.42, Z0 + 0.08], ppm: 300 });
  const radioXY = [-3.05, wy0 + 0.14, Z0 + 0.14];
  const radioDraw = (g, W, Hh) => { const m = W / 0.42, Rd = k.radio || { needle: 0.35, glow: 0.6, knob: 0 };
    g.fillStyle = vgrad(g, 0, Hh, '#9a5a2a', '#4a2410'); g.beginPath(); g.roundRect(0.01 * m, 0.02 * m, 0.4 * m, 0.26 * m, 0.06 * m); g.fill();   // bakelite/wood case with a rounded top
    g.save(); g.beginPath(); g.roundRect(0.01 * m, 0.02 * m, 0.4 * m, 0.26 * m, 0.06 * m); g.clip(); wood(g, 0.01 * m, 0.02 * m, 0.4 * m, 0.26 * m, m, { col: '#8a4a22', seed: 7, worn: 0.35, varnish: 0.9 });   // walnut veneer
      g.fillStyle = vgrad(g, 0.02 * m, 0.28 * m, 'rgba(255,220,170,0.12)', 'rgba(20,8,2,0.35)'); g.fillRect(0, 0, W, Hh);
      for (const [x, y] of [[0.03, 0.04], [0.39, 0.04], [0.03, 0.26], [0.39, 0.26]]) blotch(g, x * m, y * m, 0.025 * m, 0.02 * m, '#c8945a', 0.45, x * 100 + y * 10 | 0);   // varnish worn through at the corners
      const rr = K.rnd(3); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.2 + rr() * 0.3})`; g.fillRect((0.02 + rr() * 0.38) * m, (0.022 + Math.pow(rr(), 3) * 0.03) * m, 1.5, 1.5); }   // dust on the top
      blotch(g, 0.33 * m, 0.24 * m, 0.04 * m, 0.02 * m, 'rgba(40,20,10,1)', 0.18, 5); g.strokeStyle = 'rgba(30,12,4,0.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0.385 * m, 0.03 * m); g.lineTo(0.37 * m, 0.06 * m); g.lineTo(0.375 * m, 0.08 * m); g.stroke(); g.restore();   // finger grime, a glued crack
    g.strokeStyle = 'rgba(255,220,170,0.55)'; g.lineWidth = 3; g.beginPath(); g.roundRect(0.015 * m, 0.025 * m, 0.39 * m, 0.25 * m, 0.06 * m); g.stroke();
    // chrome grille (left): bars catching the light
    g.fillStyle = '#20140e'; g.beginPath(); g.roundRect(0.04 * m, 0.06 * m, 0.19 * m, 0.17 * m, 0.03 * m); g.fill(); fabric(g, 0.045 * m, 0.065 * m, 0.18 * m, 0.16 * m, m, { col: '#6a5238', weave: 0.0025, seed: 4, stains: 1, dust: 1 });   // grille cloth behind the bars
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0.045 * m, 0.065 * m, 0.18 * m, 0.02 * m);
    for (let i = 0; i < 9; i++) { const x = (0.055 + i * 0.019) * m, rp = R(40 + i);   // tarnished nickel bars: dull, darker below, pitted, one bent
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(x + 0.008 * m, 0.067 * m, 0.003 * m, 0.16 * m);
      g.fillStyle = vgrad(g, 0.06 * m, 0.23 * m, '#a8a49a', '#3e3a34'); g.save(); g.translate(x, 0.065 * m); if (i === 6) g.rotate(0.02); g.fillRect(0, 0, 0.008 * m, 0.16 * m);
      g.fillStyle = 'rgba(255,240,210,0.35)'; g.fillRect(0.0015 * m, 0.01 * m, 0.002 * m, 0.06 * m);
      for (let q = 0; q < 30; q++) { g.fillStyle = `rgba(40,30,20,${0.2 + rp() * 0.3})`; g.fillRect(rp() * 0.008 * m, rp() * 0.16 * m, 1.5, 1.5); }
      g.fillStyle = 'rgba(70,55,35,0.35)'; g.fillRect(0, 0.12 * m, 0.008 * m, 0.04 * m); g.restore(); }
    // dial (right): glowing amber window, a printed scale, the red stop, the needle
    g.fillStyle = S('#ffb050', 0.25 + 0.75 * (Rd.glow ?? 0.6)); g.beginPath(); g.roundRect(0.25 * m, 0.06 * m, 0.13 * m, 0.08 * m, 0.01 * m); g.fill(); g.fillStyle = '#3a2008';
    for (let i = 0; i <= 10; i++) g.fillRect((0.26 + i * 0.011) * m, 0.07 * m, 1.5, (i % 5 ? 0.012 : 0.02) * m); g.fillStyle = '#c81e1e'; g.fillRect(0.366 * m, 0.068 * m, 0.008 * m, 0.03 * m);
    g.fillStyle = '#3a2008'; g.font = `700 ${0.008 * m}px "Liberation Sans", sans-serif`; g.textAlign = 'center'; [55, 70, 90, 120, 160].forEach((v, i) => g.fillText(String(v), (0.262 + i * 0.027) * m, 0.105 * m)); g.font = `600 ${0.0065 * m}px "Liberation Sans", sans-serif`; g.fillText('MW  kc/s x10', 0.315 * m, 0.126 * m); g.textAlign = 'left';
    g.strokeStyle = '#c8a050'; g.lineWidth = 2; g.beginPath(); g.roundRect(0.25 * m, 0.06 * m, 0.13 * m, 0.08 * m, 0.01 * m); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(0.255 * m, 0.063 * m); g.lineTo(0.3 * m, 0.063 * m); g.lineTo(0.27 * m, 0.135 * m); g.lineTo(0.255 * m, 0.135 * m); g.fill();   // brass bezel, glass glint
    for (const [x, y] of [[0.03, 0.045], [0.39, 0.045]]) bolt(g, x * m, y * m, m, { size: 0.008, kind: 'screw', washer: false });
    g.strokeStyle = '#c81e1e'; g.lineWidth = 2.5; const nx = (0.262 + 0.108 * (Rd.needle ?? 0.35)) * m; g.beginPath(); g.moveTo(nx, 0.065 * m); g.lineTo(nx, 0.135 * m); g.stroke();
    // two knobs: tuning and volume (volume turns with Rd.knob 0..1, a white tick mark)
    for (const [cx, rot] of [[0.285, 0.4], [0.345, -2.4 + 4.2 * (Rd.knob ?? 0)]]) { g.fillStyle = rgrad(g, (cx - 0.008) * m, 0.185 * m, 0.03 * m, '#f0e8dc', '#5a4a3a'); g.beginPath(); g.arc(cx * m, 0.19 * m, 0.024 * m, 0, 7); g.fill(); g.strokeStyle = '#2a1a10'; g.lineWidth = 2; g.stroke();
      g.strokeStyle = 'rgba(40,25,15,0.6)'; g.lineWidth = 1; for (let q = 0; q < 24; q++) { const a = q * 0.2618; g.beginPath(); g.moveTo(cx * m + Math.cos(a) * 0.019 * m, 0.19 * m + Math.sin(a) * 0.019 * m); g.lineTo(cx * m + Math.cos(a) * 0.024 * m, 0.19 * m + Math.sin(a) * 0.024 * m); g.stroke(); }
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx * m, 0.19 * m); g.lineTo(cx * m + Math.cos(rot) * 0.02 * m, 0.19 * m + Math.sin(rot) * 0.02 * m); g.stroke(); }
    g.fillStyle = '#e8d8b8'; g.font = FONT(0.012 * m, 800); g.fillText('VOL', 0.334 * m, 0.228 * m); g.fillText('TUNE', 0.27 * m, 0.228 * m);
    g.fillStyle = '#2a1a10'; g.fillRect(0.06 * m, 0.27 * m, 0.05 * m, 0.02 * m); g.fillRect(0.31 * m, 0.27 * m, 0.05 * m, 0.02 * m); };
  const radio = mk('radio', 0.42, 0.3, radioDraw, { pos: radioXY, rot: [0, 0.25, 0], ppm: 3200 });
  const radioGlow = glow(E, [radioXY[0] + 0.08, radioXY[1] + 0.05, radioXY[2] + 0.04], 0.35, { col: [255, 180, 90], core: 0.6, opacity: 0.35 });

  // ------------------------------------------------ door (hinged on the window side; A.door(0..1) opens it into the room) + the corridor behind
  const dz = GYM.DOOR, dw = dz[1] - dz[0], doorPivot = new THREE.Group(); doorPivot.position.set(-X + 0.04, 0, dz[0]); scene.add(doorPivot);
  const doorLeaf = mk('door', dw, 2.08, (g, W, Hh) => { const m = W / dw; g.fillStyle = vgrad(g, 0, Hh, '#3e5a4a', '#24382c'); g.fillRect(0, 0, W, Hh); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 4; g.strokeRect(0.1 * m, 1.1 * m, W - 0.2 * m, 0.8 * m);
    g.fillStyle = vgrad(g, 0.15 * m, 0.95 * m, '#e8ecf0', '#b8c4cc'); g.fillRect(0.12 * m, 0.15 * m, W - 0.24 * m, 0.8 * m); g.fillStyle = '#222'; g.font = FONT(0.07 * m, 900); g.textAlign = 'center'; g.fillText("NANA'S", W / 2, 0.45 * m); g.fillText('BOXING', W / 2, 0.56 * m); g.font = FONT(0.03 * m, 700); g.fillText('PUSH', W / 2, 0.7 * m);   // frosted glass, lettering
    g.fillStyle = '#c8b070'; g.beginPath(); g.arc(W - 0.1 * m, 1.05 * m, 0.03 * m, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(0.02 * m, 0, 0.02 * m, Hh); },
    { ppm: 260 });
  doorLeaf.position.set(0, 1.04, dw / 2); doorLeaf.rotation.y = Math.PI / 2; doorPivot.add(doorLeaf);
  mk('corridor', 3, 3, (g, W, Hh) => { const m = W / 3; g.fillStyle = vgrad(g, 0, Hh, '#c8d0d8', '#8a8478'); g.fillRect(0, 0, W, Hh); g.fillStyle = '#5a4a3a'; g.fillRect(0, Hh - 0.9 * m, W, 0.9 * m); g.fillStyle = '#fff8e8'; g.fillRect(1.0 * m, 0.1 * m, 0.8 * m, 0.1 * m); g.fillStyle = '#4a3a2a'; g.fillRect(2.0 * m, 1.0 * m, 0.08 * m, 2.0 * m); },   // stair landing: a wall, a lamp, the banister
    { pos: [-X - 1.4, 1.5, (dz[0] + dz[1]) / 2], rot: [0, Math.PI / 2, 0], ppm: 60 });
  mk('corridor', 1.5, dw + 0.2, (g, W, Hh) => { g.fillStyle = '#9a8a72'; g.fillRect(0, 0, W, Hh); }, { pos: [-X - 0.7, 0.001, (dz[0] + dz[1]) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 60 });

  // ------------------------------------------------ far wall paint: old posters (invented names), the dusty framed photo, the paper calendar
  function paintFarWall(g, W, Hh, m, r) { const u = x => (X - x) * m, v = y => Hh - y * m;
    const posters = [[2.9, 'IRON', 'TAKA', 'vs', 'KID ROSALES', '#c8a030', '#2a2020'], [1.9, 'FRIDAY', 'FIGHTS', '', 'CITY HALL 8 PM', '#b83020', '#f0e8d0'], [0.9, 'BIG', 'MILO', 'vs', 'D. OKAFOR', '#2a4a8a', '#f0e8d0'], [-2.2, 'GOLDEN', 'GLOVES', '', 'NOVICE NIGHT', '#e8d8b0', '#7a1a1a'], [-3.2, 'THE', 'HAMMER', 'vs', 'SLICK SAMMY', '#1a1a1a', '#e8c040']];
    for (const [x, y, w2, h2, c] of [[2.4, 2.5, 0.5, 0.3, '#c8b890'], [-2.7, 2.45, 0.4, 0.5, '#b8c0c8'], [0.4, 2.42, 0.35, 0.25, '#d8c8a0']]) { const rr = R(x * 10 | 0); g.fillStyle = c; g.beginPath(); g.moveTo(u(x), v(y)); for (let q = 0; q < 10; q++) g.lineTo(u(x) + (rr() - 0.2) * w2 * m, v(y) + (rr() - 0.2) * h2 * m); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fill(); }   // torn remnants of older posters
    posters.forEach(([x, a, b, c, d, bg, fg], i) => { const w = 0.62, h = 0.88, x0 = u(x) - w / 2 * m, y0 = v(2.35), rr = R(40 + i);
      g.save(); g.translate(x0 + w * m / 2, y0 + h * m / 2); g.rotate((rr() - 0.5) * 0.05); g.translate(-w * m / 2, -h * m / 2);
      g.fillStyle = 'rgba(30,20,10,0.35)'; g.fillRect(6, 8, w * m, h * m); g.fillStyle = scaleHex(bg, 0.85); g.fillRect(0, 0, w * m, h * m);
      g.fillStyle = scaleHex(fg, 0.9); g.textAlign = 'center'; g.font = FONT(0.12 * m); g.fillText(a, w * m / 2, 0.16 * m); g.font = FONT(0.15 * m); g.fillText(b, w * m / 2, 0.33 * m);
      g.fillStyle = scaleHex(fg, 0.7); g.beginPath(); g.arc(w * m * 0.32, 0.5 * m, 0.08 * m, 0, 7); g.arc(w * m * 0.68, 0.5 * m, 0.08 * m, 0, 7); g.fill();   // two fighter silhouettes (stick heads)
      g.fillRect(w * m * 0.22, 0.58 * m, 0.2 * m, 0.12 * m); g.fillRect(w * m * 0.58, 0.58 * m, 0.2 * m, 0.12 * m);
      g.font = FONT(0.045 * m); g.fillStyle = scaleHex(fg, 0.9); if (c) g.fillText(c, w * m / 2, 0.53 * m); g.fillText(d, w * m / 2, 0.8 * m);
      { const W2 = w * m, H2 = h * m; g.globalAlpha = 0.12; g.fillStyle = '#000'; for (let yy = 0; yy < H2; yy += 0.006 * m) for (let xx = (yy / (0.006 * m)) % 2 ? 0.003 * m : 0; xx < W2; xx += 0.006 * m) g.fillRect(xx, yy, 1.2, 1.2); g.globalAlpha = 1;   // print halftone
        for (const f of [H2 / 3, 2 * H2 / 3]) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, f, W2, 1.5); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, f + 1.5, W2, 1.5); }   // folds from the post
        g.fillStyle = 'rgba(0,0,0,0.1)'; g.fillRect(W2 / 2, 0, 1.5, H2); grime(g, 0, 0, W2, H2, m, { amt: 0.5, edge: 'bottom', col: '110,80,40', seed: 50 + i, specks: 1 }); blotch(g, W2 * rr(), H2 * (0.7 + rr() * 0.2), 0.08 * m, 0.05 * m, '#8a6a3a', 0.2, i);   // water stain
        scratches(g, 0, 0, W2, H2, m, { n: 10, seed: i + 60, len: 0.04, a: 0.6 }); for (let q = 0; q < 300; q++) { g.fillStyle = `rgba(255,250,235,${0.1 + rr() * 0.2})`; g.fillRect(rr() * W2, rr() * H2, 1, 2 + rr() * 4); } }   // paper fibres where the ink wore off
      g.fillStyle = 'rgba(250,240,210,0.25)'; g.fillRect(0, 0, w * m, h * m);   // sun-faded
      g.fillStyle = 'rgba(240,235,220,0.8)'; g.fillRect(-0.02 * m, -0.02 * m, 0.08 * m, 0.04 * m); g.fillRect(w * m - 0.06 * m, -0.02 * m, 0.08 * m, 0.04 * m);   // tape
      g.fillStyle = '#d8ccb4'; g.beginPath(); g.moveTo(w * m, h * m); g.lineTo(w * m - 0.1 * m, h * m); g.lineTo(w * m, h * m - 0.08 * m); g.fill(); g.restore(); });   // torn corner
    // the photo's frame shadow on the wall (the photo itself is its own card: it can be dusty, wiped, cleaned)
    g.fillStyle = 'rgba(30,20,10,0.35)'; g.fillRect(u(PHOTO[0]) - 0.17 * m + 5, v(PHOTO[1]) - 0.22 * m + 7, 0.34 * m, 0.44 * m);
    // a nail and a clean rectangle where a frame used to hang
    g.fillStyle = 'rgba(255,250,235,0.18)'; g.fillRect(u(-0.2) - 0.2 * m, v(2.0) - 0.25 * m, 0.4 * m, 0.5 * m); g.fillStyle = '#3a3a3a'; g.fillRect(u(-0.2) - 2, v(2.0) - 0.27 * m, 4, 6);
    // bench against the far wall (painted onto the wall card's lower part: the bench's own card stands in front)
  }
  const photoDraw = (g, W, Hh) => { const m = W / 0.3, P = k.photo; g.fillStyle = vgrad(g, 0, Hh, '#2a1a10', '#120a06'); g.fillRect(0, 0, W, Hh); g.fillStyle = 'rgba(200,170,120,0.5)'; g.fillRect(0, 0, W, 2);
    const x0 = 0.04 * m, y0 = 0.04 * m, w = W - 0.08 * m, h = Hh - 0.08 * m; g.fillStyle = '#e8e2d4'; g.fillRect(x0, y0, w, h);   // mount
    const px = x0 + 0.025 * m, py = y0 + 0.025 * m, pw = w - 0.05 * m, ph = h - 0.05 * m, r = R(3);
    g.fillStyle = vgrad(g, py, py + ph, '#a8a49c', '#5a5850'); g.fillRect(px, py, pw, ph);   // b/w photo: a young woman raising a belt, small and grainy
    g.fillStyle = '#2a2826'; const cx = px + pw / 2, cy = py + ph * 0.42; g.beginPath(); g.arc(cx, cy, pw * 0.12, 0, 7); g.fill(); g.fillRect(cx - pw * 0.13, cy + pw * 0.12, pw * 0.26, ph * 0.38);
    g.strokeStyle = '#2a2826'; g.lineWidth = pw * 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - pw * 0.12, cy + pw * 0.18); g.lineTo(cx - pw * 0.3, cy - pw * 0.25); g.moveTo(cx + pw * 0.12, cy + pw * 0.18); g.lineTo(cx + pw * 0.3, cy - pw * 0.25); g.stroke();
    g.fillStyle = '#d8d4c8'; g.fillRect(cx - pw * 0.34, cy - pw * 0.36, pw * 0.68, pw * 0.1); g.fillStyle = '#f4f0e4'; g.beginPath(); g.arc(cx, cy - pw * 0.31, pw * 0.07, 0, 7); g.fill();   // the belt held up
    g.fillStyle = '#3a3634'; g.beginPath(); g.ellipse(cx, cy - pw * 0.08, pw * 0.15, pw * 0.08, 0, Math.PI, 0); g.fill();   // hair
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},0.12)`; g.fillRect(px + r() * pw, py + r() * ph, 2, 2); }   // grain
    // dust on the glass: a grey film, thicker at the bottom, with a wiped stripe (P.wipe 0..1 across the glass)
    const dustL = P.dust; if (dustL > 0) { g.save(); g.beginPath(); g.rect(x0, y0, w, h); if (P.wipe > 0) { g.rect(x0 + w * P.wipe, y0 + h * 0.35, -w * P.wipe, h * 0.22); } g.clip('evenodd');
      g.fillStyle = vgrad(g, y0, y0 + h, `rgba(190,180,165,${0.78 * dustL})`, `rgba(170,160,145,${0.92 * dustL})`); g.fillRect(x0, y0, w, h); const r2 = R(8); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(230,222,205,${0.3 * dustL})`; g.fillRect(x0 + r2() * w, y0 + r2() * h, 2 + r2() * 4, 2); } g.restore(); }
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(x0, y0 + h * 0.6); g.lineTo(x0 + w * 0.5, y0); g.lineTo(x0 + w * 0.65, y0); g.lineTo(x0, y0 + h * 0.8); g.fill(); };   // window glare on the glass
  const photo = mk('photo', 0.3, 0.4, photoDraw, { pos: [PHOTO[0], PHOTO[1], Z1 - 0.03], rot: [0, Math.PI, 0], ppm: 2400 });
  const calDraw = (g, W, Hh) => { const m = W / 0.26; g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#8a2a2a'; g.fillRect(0, 0, W, 0.05 * m); g.fillStyle = '#fff'; g.font = FONT(0.025 * m); g.textAlign = 'center'; g.fillText('MONTHLY', W / 2, 0.035 * m);
    g.fillStyle = '#333'; g.font = `600 ${0.016 * m}px "Liberation Sans", sans-serif`; const cw = W / 7; for (let d = 1; d <= 31; d++) { const i = d + 1, cx = (i % 7 + 0.5) * cw, cy = 0.09 * m + Math.floor(i / 7) * 0.035 * m; g.fillText(String(d), cx, cy);
      if (d <= k.cal) { g.strokeStyle = '#c81e1e'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx - cw * 0.35, cy - 0.015 * m); g.lineTo(cx + cw * 0.35, cy + 0.005 * m); g.moveTo(cx + cw * 0.35, cy - 0.015 * m); g.lineTo(cx - cw * 0.35, cy + 0.005 * m); g.stroke(); } }
    { const r = R(77); g.fillStyle = vgrad(g, 0, Hh, 'rgba(170,140,80,0.05)', 'rgba(150,120,60,0.22)'); g.fillRect(0, 0, W, Hh);   // yellowed paper, grid lines, a coffee ring, finger marks, a curled bottom corner
      g.strokeStyle = 'rgba(80,60,40,0.25)'; g.lineWidth = 1; for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(0.01 * m, 0.065 * m + i * 0.035 * m); g.lineTo(W - 0.01 * m, 0.065 * m + i * 0.035 * m); g.stroke(); }
      g.strokeStyle = 'rgba(120,80,40,0.25)'; g.lineWidth = 3; g.beginPath(); g.arc(0.19 * m, 0.24 * m, 0.03 * m, 0.3, 5.6); g.stroke();
      for (let i = 0; i < 5; i++) blotch(g, (0.02 + r() * 0.04) * m, (0.2 + r() * 0.1) * m, 0.012 * m, 0.016 * m, 'rgba(60,45,30,1)', 0.08, 80 + i);
      for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,70,40,${r() * 0.12})`; g.fillRect(r() * W, r() * Hh, 1.5, 1.5); }
      g.fillStyle = vgrad(g, W - 0.04 * m, Hh, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.3)'); g.beginPath(); g.moveTo(W - 0.045 * m, Hh); g.lineTo(W, Hh - 0.045 * m); g.lineTo(W, Hh); g.fill(); }
    g.fillStyle = '#c81e2a'; g.beginPath(); g.arc(W / 2, 0.006 * m, 0.006 * m, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(W / 2 - 0.002 * m, 0.004 * m, 0.002 * m, 0, 7); g.fill(); };
  const cal = mk('calendar', 0.26, 0.32, calDraw, { pos: [CAL[0], CAL[1], Z1 - 0.02], rot: [0, Math.PI, 0], ppm: 1800 });

  // ------------------------------------------------ the ring: low platform, patched canvas, three taped ropes, leather post pads, wooden steps
  const RS = new THREE.Group(); RS.position.set(RG.cx, 0, RG.cz); scene.add(RS);
  const ringCanvas = mk('ring', 2 * RG.AH, 2 * RG.AH, (g, W, Hh) => { const m = W / (2 * RG.AH), r = R(12), P = v => (v + RG.AH) * m; g.fillStyle = '#3a4a3a'; g.fillRect(0, 0, W, Hh);
    fabric(g, 0, 0, W, Hh, m, { col: '#344434', weave: 0.006, seed: 13, stains: 0.6, dust: 0.6 });   // apron cover
    const c0 = P(-RG.RH - 0.05), cw = (2 * RG.RH + 0.1) * m; fabric(g, c0, c0, cw, cw, m, { col: '#cfc6b0', weave: 0.005, seed: 14, stains: 1.2, dust: 1 });   // canvas: weave, sweat and rosin stains
    for (let i = 0; i < 40; i++) { const x = c0 + r() * cw, y = c0 + r() * cw; scuffs(g, x - 0.1 * m, y - 0.1 * m, 0.2 * m, 0.2 * m, m, { n: 3, seed: i, black: 0.7 }); }
    for (let i = 0; i < W * Hh / 500; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.15)' : 'rgba(80,60,40,0.07)'; g.fillRect(c0 + r() * cw, c0 + r() * cw, 1 + r() * 3, 1); }
    for (let i = 0; i < 25; i++) { g.fillStyle = `rgba(120,95,60,${0.08 + r() * 0.12})`; g.beginPath(); g.ellipse(c0 + r() * cw, c0 + r() * cw, (0.1 + r() * 0.3) * m, (0.06 + r() * 0.2) * m, r() * 3, 0, 7); g.fill(); }   // old stains
    for (const [x, z, w, h, a] of [[-0.6, 0.5, 0.5, 0.08, 0.3], [0.9, -0.8, 0.4, 0.07, -0.6], [0.2, 1.2, 0.3, 0.07, 1.2]]) { g.save(); g.translate(P(x), P(z)); g.rotate(a); g.fillStyle = '#8a8a90'; g.fillRect(-w * m / 2, -h * m / 2, w * m, h * m); g.fillStyle = 'rgba(255,255,255,0.3)'; for (let t = -w / 2; t < w / 2; t += 0.02) g.fillRect(t * m, -h * m / 2, 1, h * m); g.restore(); }   // duct-tape patches
    lightRing(g, W, Hh, m, P); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3; g.strokeRect(c0, c0, cw, cw); }, { rot: [-Math.PI / 2, 0, 0], ppm: 320 });
  function lightRing(g, W, Hh, m, P) { const T = k.time; veil(g, W, Hh, P(0), P(0), 3.6 * m); if (T.bulbs[0]) { g.fillStyle = rgrad(g, P(0), P(0), 2.4 * m, 'rgba(255,230,180,0.3)', 'rgba(40,30,30,0.25)'); g.fillRect(0, 0, W, Hh); } else { g.fillStyle = 'rgba(40,40,60,0.12)'; g.fillRect(0, 0, W, Hh); } }
  ringCanvas.position.set(0, RG.Y, 0); RS.add(ringCanvas);
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a, i) => { const sg = new THREE.Group(); sg.rotation.y = a; RS.add(sg);
    const sk = mk('ring', 2 * RG.AH, RG.Y, (g, W, Hh) => { const m = W / (2 * RG.AH); fabric(g, 0, 0, W, Hh, m, { col: '#2e3e2e', weave: 0.006, seed: 20 + i, stains: 0.4, dust: 1.2 }); g.fillStyle = vgrad(g, 0, Hh, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.45)'); g.fillRect(0, 0, W, Hh); g.fillStyle = '#c8c0a8'; g.fillRect(0, 0, W, 5); const r = R(i); for (let j = 0; j < 22; j++) { const x = r() * W; g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x, 8, 3, Hh); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x + 3, 8, 3, Hh); }   // skirt folds
      scuffs(g, 0, Hh * 0.5, W, Hh * 0.5, m, { n: 30, seed: i + 5, black: 0.3 }); grime(g, 0, 0, W, Hh, m, { amt: 0.6, edge: 'bottom', col: '70,60,45', seed: i }); }, { pos: [0, RG.Y / 2, RG.AH], ppm: 160 }); sg.add(sk);
    RG.ROPES.forEach((y, j) => sg.add(cross(scene, [-RG.RH, RG.Y + y, RG.RH], [RG.RH, RG.Y + y, RG.RH], 0.04, (g, W, Hh, flat) => { const c = ['#a02020', '#e8e4d8', '#28408a'][j];
      g.fillStyle = flat ? scaleHex(c, 0.85) : vgrad(g, 0, Hh, scaleHex(c, 1.25), scaleHex(c, 0.55)); g.fillRect(0, 0, W, Hh); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, Hh * 0.15, W, Hh * 0.18);
      const r = R(j * 9 + i); for (let t = 0; t < 7; t++) { const x = r() * W; g.fillStyle = '#d8d8d0'; g.fillRect(x, 0, 0.06 * W / (2 * RG.RH) * 3, Hh); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(x, Hh * 0.7, 0.06 * W / (2 * RG.RH) * 3, Hh * 0.3); } }, { ppm: 260 }))); });
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const col = sx < 0 && sz > 0 ? '#6a2a1a' : '#4a3a2a';
    const post = mk('ring', 0.22, RG.Y + 1.2, (g, W, Hh) => { const m = W / 0.22; g.fillStyle = vgrad(g, 0, Hh, '#8a8a90', '#3a3a40'); g.fillRect(W / 2 - 0.03 * m, 0, 0.06 * m, Hh);
      g.fillStyle = vgrad(g, 0.05 * m, 1.05 * m, scaleHex(col, 1.3), scaleHex(col, 0.6)); g.beginPath(); g.roundRect(W / 2 - 0.08 * m, 0.08 * m, 0.16 * m, 1.0 * m, 0.05 * m); g.fill();
      g.save(); g.beginPath(); g.roundRect(W / 2 - 0.08 * m, 0.08 * m, 0.16 * m, 1.0 * m, 0.05 * m); g.clip(); const rr = R(sx * 3 + sz + 5); for (let q = 0; q < 26; q++) { const y = (0.1 + rr() * 0.95) * m; g.strokeStyle = rr() < 0.5 ? 'rgba(0,0,0,0.3)' : 'rgba(255,230,200,0.2)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(W / 2 - 0.08 * m, y); g.quadraticCurveTo(W / 2, y + (rr() - 0.5) * 0.03 * m, W / 2 + 0.08 * m, y + (rr() - 0.5) * 0.02 * m); g.stroke(); }   // leather creases
        scratches(g, W / 2 - 0.08 * m, 0.08 * m, 0.16 * m, 1.0 * m, m, { n: 20, seed: 9, len: 0.03 }); blotch(g, W / 2 + 0.02 * m, 0.55 * m, 0.03 * m, 0.06 * m, '#1a120c', 0.35, 4); g.restore();   // a split patched dark
      g.strokeStyle = 'rgba(255,230,200,0.35)'; g.lineWidth = 2; g.setLineDash([4, 4]); g.strokeRect(W / 2 - 0.065 * m, 0.1 * m, 0.13 * m, 0.96 * m); g.setLineDash([]);
      g.fillStyle = 'rgba(255,240,220,0.4)'; g.fillRect(W / 2 - 0.06 * m, 0.1 * m, 0.02 * m, 0.95 * m); for (const y of [0.3, 0.62, 0.9]) { g.fillStyle = '#1a1410'; g.fillRect(W / 2 - 0.08 * m, y * m, 0.16 * m, 0.03 * m); } },
      { pos: [sx * (RG.RH + 0.03), (RG.Y + 1.2) / 2, sz * (RG.RH + 0.03)], ppm: 500 }); RS.add(post); bb.add(post); }
  // wooden steps at the near-left corner (Nana's corner, -x +z), and Nana's stool beside them on the floor
  { const stx = -RG.AH - 0.25, stz = RG.RH - 0.4; for (let i = 0; i < 2; i++) { const y = RG.Y * (i + 1) / 3;
      RS.add(mk('ring', 0.32, 0.6, (g, W, Hh) => { const m = W / 0.32; wood(g, 0, 0, W, Hh, m, { col: '#9a7048', seed: 70 + i, worn: 0.7, vertical: true, varnish: 0.2 }); g.fillStyle = 'rgba(255,230,190,0.3)'; g.fillRect(0, 0, W, 4); scuffs(g, 0, 0, W, Hh, m, { n: 12, seed: i, black: 0.8 }); { const rq = R(i + 40); g.fillStyle = 'rgba(240,236,228,0.2)'; for (let q = 0; q < 60; q++) g.fillRect(rq() * W, rq() * Hh, 2, 2); } for (const y of [0.05, 0.55]) for (const x of [0.04, 0.28]) bolt(g, x * m, y * m, m, { size: 0.008, kind: 'rivet', washer: false }); }, { pos: [stx + i * 0.25 - 0.1, y, stz], rot: [-Math.PI / 2, 0, 0], ppm: 500 }));
      RS.add(mk('ring', 0.6, RG.Y / 3, (g, W, Hh) => { const m = W / 0.6; wood(g, 0, 0, W, Hh, m, { col: '#6a4a30', seed: 80 + i, worn: 0.4, varnish: 0.2 }); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 0, W, 3); scuffs(g, 0, 0, W, Hh, m, { n: 10, seed: i + 3, black: 0.9 }); }, { pos: [stx + i * 0.25 - 0.26, y - RG.Y / 6, stz], rot: [0, Math.PI / 2, 0], ppm: 300 })); } }
  const stoolW = [RG.cx - RG.AH - 0.45, 0, RG.cz + RG.RH + 0.25];
  bb.add(mk('stool', 0.42, 0.55, (g, W, Hh) => { const m = W / 0.42; g.strokeStyle = '#5a3a24'; g.lineWidth = 0.035 * m; g.lineCap = 'round'; for (const [a, b] of [[0.08, 0.04], [0.34, 0.38], [0.15, 0.12], [0.27, 0.3]]) { g.beginPath(); g.moveTo(a * m, 0.08 * m); g.lineTo(b * m, Hh - 0.01 * m); g.stroke(); }
    g.lineWidth = 0.02 * m; g.beginPath(); g.moveTo(0.07 * m, 0.34 * m); g.lineTo(0.35 * m, 0.34 * m); g.stroke(); g.save(); g.beginPath(); g.ellipse(W / 2, 0.06 * m, 0.19 * m, 0.045 * m, 0, 0, 7); g.clip(); wood(g, 0, 0.015 * m, W, 0.09 * m, m, { col: '#7a5434', seed: 91, worn: 0.8, varnish: 0.6 }); g.restore(); g.fillStyle = vgrad(g, 0.08 * m, 0.11 * m, '#5a3a22', '#2a1a10'); g.fillRect(0.02 * m, 0.095 * m, 0.38 * m, 0.02 * m); g.fillStyle = 'rgba(255,230,190,0.3)'; g.beginPath(); g.ellipse(W / 2 - 0.04 * m, 0.05 * m, 0.1 * m, 0.016 * m, 0, 0, 7); g.fill(); },
    { pos: [stoolW[0], 0.275, stoolW[2]], ppm: 700 }));
  // the bench by the ropes (old members watch from it): a long plank on two trestles, built from cards so it holds from any side
  { const bx = RG.cx - RG.AH - 0.7, bz0 = RG.cz - 1.5, bz1 = RG.cz + 0.7, bh = 0.45;
    mk('bench', 0.32, bz1 - bz0, (g, W, Hh) => { const m = W / 0.32; for (let j = 0; j < 2; j++) { wood(g, j * W / 2 + 1, 0, W / 2 - 2, Hh, m, { col: '#8a6440', seed: 95 + j, worn: 0.6, vertical: true, varnish: 0.5 }); g.fillStyle = 'rgba(20,10,4,0.6)'; g.fillRect(j * W / 2, 0, 2, Hh); } g.fillStyle = 'rgba(255,230,190,0.25)'; g.fillRect(0, 0, 4, Hh); for (const y of [0.15, Hh / m - 0.15]) for (const x of [0.06, 0.26]) bolt(g, x * m, y * m, m, { size: 0.01, kind: 'screw', washer: false }); blotch(g, W * 0.5, Hh * 0.4, 0.05 * m, 0.05 * m, '#3a2010', 0.3, 3); }, { pos: [bx, bh, (bz0 + bz1) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 260 });
    for (const sd of [-1, 1]) mk('bench', bz1 - bz0, 0.06, (g, W, Hh) => { wood(g, 0, 0, W, Hh, W / (bz1 - bz0), { col: '#6a4a2e', seed: 97, worn: 0.3, varnish: 0.4 }); g.fillStyle = 'rgba(255,230,190,0.3)'; g.fillRect(0, 0, W, 1.5); }, { pos: [bx + sd * 0.16, bh - 0.03, (bz0 + bz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 200 });
    for (const z of [bz0 + 0.15, bz1 - 0.15]) for (const ry of [0, Math.PI / 2]) mk('bench', 0.34, bh, (g, W, Hh) => { const m = W / 0.34, t = W * 0.06; for (const [x0, x1] of [[W * 0.15, W * 0.5], [W * 0.85, W * 0.5]]) { g.save(); g.beginPath(); g.moveTo(x0 - t, Hh); g.lineTo(x1 - t, 0.02 * Hh); g.lineTo(x1 + t, 0.02 * Hh); g.lineTo(x0 + t, Hh); g.closePath(); g.clip();   // splayed trestle legs: wood, darker at the floor, scuffed
        wood(g, 0, 0, W, Hh, m, { col: '#5a3a24', seed: 98 + (x0 > W / 2), worn: 0.4, varnish: 0.3, vertical: true }); g.fillStyle = vgrad(g, Hh * 0.7, Hh, 'rgba(0,0,0,0)', 'rgba(10,5,0,0.5)'); g.fillRect(0, 0, W, Hh); scuffs(g, 0, Hh * 0.75, W, Hh * 0.25, m, { n: 6, seed: 99, black: 0.5 }); g.fillStyle = 'rgba(255,225,180,0.2)'; g.fillRect(0, 0, W, Hh); g.restore(); }
      bolt(g, W * 0.5, 0.06 * Hh, m, { size: 0.012, kind: 'round', rust: 0.5 }); }, { pos: [bx, bh / 2, z], rot: [0, ry, 0], ppm: 300 }); }
  // a broom leaning on the far wall, a bucket, a crate of skipping ropes
  bb.add(mk('broom', 0.32, 1.45, (g, W, Hh) => { const m = W / 0.32; g.strokeStyle = '#9a7048'; g.lineWidth = 0.028 * m; g.beginPath(); g.moveTo(0.2 * m, 0.02 * m); g.lineTo(0.15 * m, 1.18 * m); g.stroke(); g.fillStyle = '#c8a050'; g.beginPath(); g.moveTo(0.05 * m, Hh); g.lineTo(0.28 * m, Hh); g.lineTo(0.2 * m, 1.16 * m); g.lineTo(0.1 * m, 1.16 * m); g.closePath(); g.fill(); g.fillStyle = '#c81e1e'; g.fillRect(0.09 * m, 1.15 * m, 0.13 * m, 0.04 * m); g.strokeStyle = 'rgba(90,60,20,0.6)'; g.lineWidth = 2; for (let x = 0.07; x < 0.27; x += 0.025) { g.beginPath(); g.moveTo(x * m, 1.2 * m); g.lineTo(x * m, Hh); g.stroke(); } }, { pos: [-3.7, 0.725, Z1 - 0.2], ppm: 500 }));

  // ------------------------------------------------ the heavy bag: ceiling hook, chain, swivel, a 1.2 m leather bag (A.bag.set(swingX, swingZ, spin))
  const BAG = GYM.BAG, hook = [BAG[0], H, BAG[1]], bagPivot = new THREE.Group(); bagPivot.position.set(...hook); scene.add(bagPivot);
  const chain = cross(scene, [0, 0, 0], [0, -1.0, 0], 0.03, (g, W, Hh) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, W, Hh); for (let x = 0; x < W; x += Hh * 1.6) { g.strokeStyle = '#8a8a92'; g.lineWidth = Hh * 0.28; g.beginPath(); g.ellipse(x + Hh * 0.8, Hh / 2, Hh * 0.75, Hh * 0.35, 0, 0, 7); g.stroke(); g.strokeStyle = '#e8e8ee'; g.lineWidth = Hh * 0.08; g.beginPath(); g.ellipse(x + Hh * 0.8, Hh / 2, Hh * 0.7, Hh * 0.3, 0, Math.PI, Math.PI * 1.6); g.stroke(); } }, { ppm: 600 });
  bagPivot.add(chain);
  const bagCard = mk('bag', 0.44, 1.32, (g, W, Hh) => { const m = W / 0.44, r = R(21);
    g.strokeStyle = '#6a6a72'; g.lineWidth = 0.012 * m; g.beginPath(); for (const x of [0.06, 0.38]) { g.moveTo(W / 2, 0.01 * m); g.lineTo(x * m, 0.12 * m); } g.stroke();   // the four straps to the swivel (two seen)
    const body = () => { g.beginPath(); g.roundRect(0.03 * m, 0.1 * m, 0.38 * m, 1.2 * m, [0.06 * m, 0.06 * m, 0.12 * m, 0.12 * m]); };
    body(); g.fillStyle = '#5a2a1a'; g.fill(); g.save(); body(); g.clip();
    const gr = g.createLinearGradient(0.03 * m, 0, 0.41 * m, 0); gr.addColorStop(0, '#2a120a'); gr.addColorStop(0.3, '#8a4a2a'); gr.addColorStop(0.45, '#a8603a'); gr.addColorStop(0.8, '#4a2012'); gr.addColorStop(1, '#1a0a06'); g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
    g.fillStyle = 'rgba(255,220,180,0.4)'; g.fillRect(0.17 * m, 0.12 * m, 0.03 * m, 1.15 * m);   // highlight down the leather
    for (const y of [0.25, 0.68, 1.1]) { g.strokeStyle = 'rgba(20,8,4,0.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y * m); g.quadraticCurveTo(W / 2, y * m + 0.02 * m, W, y * m); g.stroke(); g.strokeStyle = 'rgba(255,220,180,0.35)'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(0, y * m + 5); g.quadraticCurveTo(W / 2, y * m + 0.02 * m + 5, W, y * m + 5); g.stroke(); g.setLineDash([]); }   // seams
    for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(255,220,190,${0.08 + r() * 0.15})`; g.lineWidth = 1.5; const x = (0.05 + r() * 0.34) * m, y = (0.2 + r() * 1.0) * m; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 20, y + (r() - 0.5) * 8); g.stroke(); }   // scuffs, cracks
    g.fillStyle = 'rgba(20,10,6,0.7)'; g.fillRect(0.05 * m, 0.55 * m, 0.34 * m, 0.035 * m); g.fillStyle = '#e8e0d0'; g.fillRect(0.12 * m, 0.4 * m, 0.08 * m, 0.1 * m); g.fillStyle = '#c8c0b0'; g.fillRect(0.12 * m, 0.48 * m, 0.08 * m, 0.02 * m);   // tape repair
    for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,210,170,0.06)'; g.beginPath(); g.arc((0.03 + r() * 0.38) * m, (0.1 + r() * 1.2) * m, (0.0015 + r() * 0.002) * m, 0, 7); g.fill(); }   // leather pebble grain
    g.fillStyle = rgrad(g, 0.22 * m, 0.75 * m, 0.22 * m, 'rgba(255,215,170,0.16)', 'rgba(255,215,170,0)'); g.fillRect(0, 0.4 * m, W, 0.7 * m);   // the punched zone: polished, paler
    for (let i = 0; i < 30; i++) { const y = (0.5 + r() * 0.55) * m, x0 = (0.04 + r() * 0.1) * m; g.strokeStyle = 'rgba(20,6,2,0.45)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(W / 2, y + (r() - 0.5) * 0.04 * m, x0 + (0.15 + r() * 0.15) * m, y + (r() - 0.5) * 0.02 * m); g.stroke(); }   // creases from years of hits
    for (const x of [0.12, 0.32]) { g.strokeStyle = 'rgba(15,5,2,0.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x * m, 0.12 * m); g.lineTo(x * m, 1.28 * m); g.stroke(); g.strokeStyle = 'rgba(255,220,180,0.3)'; g.lineWidth = 1; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(x * m + 4, 0.12 * m); g.lineTo(x * m + 4, 1.28 * m); g.stroke(); g.setLineDash([]); }   // panel seams, stitching
    tapeM(g, 0.1 * m, 0.83 * m, 0.16 * m, 0.05 * m, -0.08, { col: '#d8d0c0', sheen: 0.4, seed: 4 }); tapeM(g, 0.14 * m, 0.88 * m, 0.13 * m, 0.045 * m, 0.1, { col: '#c8c0b0', sheen: 0.3, seed: 5 });   // tape over a split
    for (const x of [0.08, 0.36]) { g.fillStyle = '#a8a8b0'; g.beginPath(); g.arc(x * m, 0.14 * m, 0.012 * m, 0, 7); g.fill(); g.fillStyle = '#1a0a06'; g.beginPath(); g.arc(x * m, 0.14 * m, 0.006 * m, 0, 7); g.fill(); }   // grommets
    g.restore(); g.fillStyle = '#1a0a06'; g.beginPath(); g.ellipse(W / 2, 1.29 * m, 0.17 * m, 0.03 * m, 0, 0, 7); g.fill(); },
    { ppm: 600 });
  bagCard.position.set(0, -1.0 - 0.66, 0); bagPivot.add(bagCard);
  const bag = { swing: [0, 0], set(sx = 0, sz = 0) { bagPivot.rotation.set(sz, 0, -sx); } };

  // ------------------------------------------------ bare bulbs in enamel shades on flexes; a glow on each lit bulb
  const bulbGlows = BULBS.map(([x, y, z]) => { cross(scene, [x, H, z], [x, y + 0.12, z], 0.012, (g, W, Hh) => { g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, W, Hh); }, { ppm: 300 });
    bb.add(mk('bulb', 0.36, 0.22, (g, W, Hh) => { const m = W / 0.36; g.fillStyle = vgrad(g, 0, 0.13 * m, '#2a4a3a', '#1a2a22'); g.beginPath(); g.moveTo(0.15 * m, 0.0); g.lineTo(0.21 * m, 0.0); g.lineTo(0.35 * m, 0.13 * m); g.lineTo(0.01 * m, 0.13 * m); g.closePath(); g.fill(); g.fillStyle = '#f0eee8'; g.fillRect(0.01 * m, 0.12 * m, 0.34 * m, 0.015 * m);
      g.fillStyle = k.time.bulbs[BULBS.findIndex(b => b[0] === x)] ? '#fff6d8' : '#b8b0a0'; g.beginPath(); g.ellipse(W / 2, 0.17 * m, 0.045 * m, 0.05 * m, 0, 0, 7); g.fill(); }, { pos: [x, y, z], ppm: 500 }));
    return glow(E, [x, y - 0.05, z], 1.2, { col: [255, 214, 150], core: 0.9, opacity: 0.6, rays: true }); });
  // dust in the window light
  const dustUp = dust(E, [-3.8, 2.2, 0.3, 2.4, Z0 + 0.3, 1.5], { n: 220, alpha: 0.32, col: '#fff0d8' });
  let beams = null;
  const setBeams = () => { if (beams) beams.grp.parent.remove(beams.grp); const T = k.time; if (T.sunA <= 0 && T.street <= 0) { beams = null; return; } const [dx, dy, dz] = T.sunDir;
    beams = E.addBeams(GYM.WINS.map(([a, b]) => ({ from: [(a + b) / 2, (wy0 + wy1) / 2, Z0], to: [(a + b) / 2 + dx * 1.75 / dy, 0, Z0 + dz * 1.75 / dy], r0: 0.6, r1: 0.9 })), { col: T.sunA > 0 ? T.sun : '#9fb4e8', intensity: T.sunA > 0 ? 0.03 : 0.02 }); };

  // ------------------------------------------------ light for characters
  const lightAt = (x, z) => { const T = k.time, t = T.tint;
    if (T.rim === 'window') return { rim: RIM.window(1), tint: t, shadow: '#5a3e26' };
    if (T.rim === 'top') { const d = Math.hypot(x - BULBS[0][0], z - BULBS[0][2]), lit = Math.max(0.35, 1.25 - d * 0.35); return { rim: [{ dir: [0.1, -1], col: 'rgba(255,226,180,1)', a: Math.min(0.95, lit * 0.8), w: 0.06 }, { dir: [-1, -0.2], col: 'rgba(160,185,240,1)', a: 0.35, w: 0.04 }], tint: [t[0] * lit * 1.5, t[1] * lit * 1.5, t[2] * lit * 1.4], shadow: '#1a120c' }; }
    return { rim: [{ dir: [0.2, -1], col: 'rgba(255,214,160,1)', a: 0.8, w: 0.06 }, { dir: [-1, -0.3], col: 'rgba(255,170,90,1)', a: 0.5, w: 0.05 }], tint: t, shadow: '#4a301c' }; };
  const people = [];
  const person = (po = {}) => { const [x, z] = po.pos || [0, 0], L0 = lightAt(x, z); const P = litPerson(E, Object.assign({ rim: L0.rim, tint: L0.tint, shadow: L0.shadow }, po)); people.push(P); return P; };

  const setTime = (name, over = {}) => { k.time = Object.assign({}, TIMES[name] || TIMES.evening, over); if (over.rain !== undefined) k.rain = over.rain; if (over.street) k.streetCol = over.street;
    RGS.redraw(); RGS.tint(k.time.tint, ['outside', 'corridor', 'bulb']); bulbGlows.forEach((gw, i) => { gw.visible = !!k.time.bulbs[i]; }); radioGlow.visible = (k.radio?.glow ?? 0.6) > 0.05 && name !== 'day';
    setBeams(); people.forEach(P => { const L0 = lightAt(P.card.position.x, P.card.position.z); P.rim = L0.rim; P.tint(...L0.tint); P.redraw(); }); };
  setTime(o.time || 'evening', o.timeOver || {});

  const coinCard = card(scene, 0.05, 0.05, (g, W, H) => drawCoin(g, W / 2, H / 2, W * 0.42, 3, 0.7), { pos: [COIN[0] + 0.05, 0.006, COIN[1] - 0.02], rot: [-Math.PI / 2, 0, 0], ppm: 4000 }); coinCard.visible = !!o.coin;
  // seen from straight above, upright billboards would go edge-on: swap them for drawings from above (docs/STYLE.md)
  const disc = (name, d, y, x, z, paint) => { const c = mk(name, d, d, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); paint(g, W, W / d); }, { pos: [x, y, z], rot: [-Math.PI / 2, 0, 0], ppm: 400 }); c.visible = false; return c; };
  const tops = [
    [bagCard, disc('bag', 0.46, 2.2, BAG[0], BAG[1], (g, W, m) => { g.fillStyle = rgrad(g, W * 0.4, W * 0.4, W * 0.5, '#a8603a', '#3a160a'); g.beginPath(); g.arc(W / 2, W / 2, 0.2 * m, 0, 7); g.fill(); g.fillStyle = '#8a8a92'; g.beginPath(); g.arc(W / 2, W / 2, 0.03 * m, 0, 7); g.fill(); g.strokeStyle = '#6a6a72'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.6; g.moveTo(W / 2, W / 2); g.lineTo(W / 2 + Math.cos(a) * 0.17 * m, W / 2 + Math.sin(a) * 0.17 * m); } g.stroke(); })],
    ...bb.list.filter(c => c.userData.part === 'bulb').map(c => [c, disc('bulb', 0.38, c.position.y + 0.1, c.position.x, c.position.z, (g, W, m) => { g.fillStyle = '#2a4a3a'; g.beginPath(); g.arc(W / 2, W / 2, 0.17 * m, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(W / 2, W / 2, 0.03 * m, 0, 7); g.fill(); })]),
    ...bb.list.filter(c => c.userData.part === 'stool').map(c => [c, disc('stool', 0.44, 0.56, c.position.x, c.position.z, (g, W, m) => { g.fillStyle = '#5a3a24'; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.arc(W / 2 + a * 0.15 * m, W / 2 + b * 0.15 * m, 0.02 * m, 0, 7); g.fill(); } g.fillStyle = '#8a6040'; g.beginPath(); g.arc(W / 2, W / 2, 0.18 * m, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,35,15,0.5)'; g.lineWidth = 2; for (let r0 = 0.05; r0 < 0.18; r0 += 0.04) { g.beginPath(); g.arc(W / 2, W / 2, r0 * m, 0, 7); g.stroke(); } })]),
    ...bb.list.filter(c => c.userData.part === 'broom').map(c => [c, disc('broom', 0.3, 1.45, c.position.x, c.position.z, (g, W, m) => { g.fillStyle = '#c8a050'; g.fillRect(W / 2 - 0.12 * m, W / 2 - 0.03 * m, 0.24 * m, 0.06 * m); g.fillStyle = '#9a7048'; g.beginPath(); g.arc(W / 2, W / 2, 0.015 * m, 0, 7); g.fill(); })])];
  const anchors = { centre: [-1.2, 0, 0.3], coin: [COIN[0], 0, COIN[1]], ring: [RG.cx, RG.Y, RG.cz], apron: [RG.cx - RG.AH + 0.12, RG.Y, RG.cz + 0.6], bag: [BAG[0], 0, BAG[1]], bagHook: hook, stool: stoolW, bench: [RG.cx - RG.AH - 0.7, 0.45, RG.cz - 0.4],
    radio: radioXY, window: [-2.75, 1.7, Z0], photo: [PHOTO[0], PHOTO[1], Z1], calendar: [CAL[0], CAL[1], Z1], notice: [-X, 1.6, 0.4], door: [-X, 0, (dz[0] + dz[1]) / 2], posters: [1.0, 1.9, Z1], doorCrack: [-X + 0.02, 0, (dz[0] + dz[1]) / 2] };
  return { GYM, anchors, person, lightAt, setTime, bb, parts: RGS.parts, bag,
    saturate(map) { Object.assign(k.sat, map); RGS.redraw(); },
    radio(s) { k.radio = Object.assign(k.radio || { needle: 0.35, glow: 0.6, knob: 0 }, s); RGS.redraw(['radio']); radioGlow.visible = k.radio.glow > 0.05; },
    photo(s) { Object.assign(k.photo, s); RGS.redraw(['photo']); },
    calendar(n) { k.cal = n; RGS.redraw(['calendar']); },
    coin(v) { coinCard.visible = !!v; },
    door(open) { doorPivot.rotation.y = -open * 1.6; },
    update(t) { const top = lookDownDeg(camera) > 50; for (const [up, dn] of tops) { up.visible = !top; dn.visible = top; }
      patch.visible = Math.hypot(camera.position.x - COIN[0], camera.position.y, camera.position.z - COIN[1]) < 1.2;   // the hi-res boards only for macro shots (its board layout differs)
      E.G.uTime.value = t; bb.face(camera); bulbGlows.forEach(gw => gw.face(camera)); radioGlow.face(camera); dustUp(t);
      const p = bagCard.getWorldPosition(new THREE.Vector3()); bagCard.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); } };
}
