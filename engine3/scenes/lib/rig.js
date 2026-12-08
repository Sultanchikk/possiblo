// Helix semi-submersible drilling platform (Y-up, origin = centre at sea level, long axis X).
// pontoons, 6 columns, two-level deck with truss, lattice derrick, accommodation block with lit windows,
// cantilevered helipad, two lattice cranes, flare boom, 40 floodlights. Returns light positions for the scene.
import * as K from '/core/kit.js'; const { THREE } = K;

const RUST = `
float rh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(rh(i), rh(i + vec2(1, 0)), f.x), mix(rh(i + vec2(0, 1)), rh(i + vec2(1, 1)), f.x), f.y); }
vec3 weather(vec3 c, vec3 p){
  float u = p.x * 0.9 + p.z * 0.9; float streak = rn(vec2(u * 2.2, p.y * 0.08)) * rn(vec2(u * 0.7, 3.0));
  float r = smoothstep(0.42, 0.5, streak) * smoothstep(-2.0, 10.0, 30.0 - p.y);
  float seam = 1.0 - smoothstep(0.0, 0.06, abs(fract(p.y / 3.0) - 0.5) - 0.44);
  c = mix(c, c * vec3(1.25, 0.82, 0.62), r * 0.55); c *= 1.0 - seam * 0.25; return c; }`;
export function mats() {
  return {
    steel: K.toon('#596273', '#232833', { mid: '#3a4252', decl: RUST, post: `col = weather(col, vWPos);` }),
    rust: K.toon('#8a4a2e', '#3d2016'), deck: K.toon('#4f5b5f', '#252c31', { mid: '#3a4448', decl: RUST, post: `col = weather(col, vWPos * vec3(1.0, 0.0, 1.0) + vec3(0.0, 20.0, 0.0));` }), walk: K.flat('#c9a43a', { ink: false }), pipe: K.toon('#7f8a5a', '#3b4229'), pipeR: K.toon('#a8473b', '#4f201b'), anode: K.toon('#9aa1ad', '#4a505c'), fender: K.toon('#22252c', '#0f1014'), steelD: K.toon('#3b4250', '#171b23'),
    yellow: K.toon('#d6a737', '#7a5a22'), red: K.toon('#b8463c', '#5e231f'), white: K.toon('#d9dde4', '#6c7384'),
    quarters: K.toon('#c9ccd3', '#5b6170'), win: K.flat('#ffd88a'), winOff: K.toon('#2a3142', '#161b26'),
    lamp: K.flat('#fff3cf'), lampHousing: K.toon('#2e3440', '#14171d'), pad: K.toon('#3d4554', '#1b1f28'), padMark: K.flat('#e9e3cf', { ink: false }),
    padYellow: K.flat('#d8b23f', { ink: false }), logo: K.flat('#e8eef7', { ink: false }), logoBg: K.toon('#1f6fb5', '#123d66'),
  };
}

function lattice(M, base, top, h, n, mat, r = 0.18, y0 = 0, cx = 0, cz = 0) {
  // square tapered lattice tower: base/top half-widths, n bays
  const P = (y, s) => { const t = y / h, w = base + (top - base) * t; return [[cx - w, y0 + y, cz - w], [cx + w, y0 + y, cz - w], [cx + w, y0 + y, cz + w], [cx - w, y0 + y, cz + w]]; };
  for (let i = 0; i < n; i++) {
    const a = P(h * i / n), b = P(h * (i + 1) / n);
    for (let j = 0; j < 4; j++) { const k = (j + 1) % 4;
      K.bar(a[j], b[j], r * 1.4, mat); K.bar(b[j], b[k], r, mat); K.bar(a[j], b[k], r * 0.8, mat); K.bar(a[k], b[j], r * 0.8, mat); }
  }
}

export function rig(M, opts = {}) {
  const lights = [], lamps = [];
  const DY = 32, L = 84, D = 64;                                  // deck height, length (x), depth (z)
  // pontoons + columns
  for (const z of [-D / 2 + 6, D / 2 - 6]) K.box([0, -6, z], [L + 10, 10, 13], M.steelD);
  for (const x of [-L / 2 + 8, 0, L / 2 - 8]) for (const z of [-D / 2 + 6, D / 2 - 6]) {
    K.cyl([x, (DY - 12) / 2, z], 6.2, DY + 4, M.steel, null, 40);
    K.cyl([x, 2.5, z], 6.35, 1.2, M.yellow, null, 32);                // yellow splash-zone band
    K.cyl([x, 6, z], 6.35, 1.2, M.yellow, null, 32);
  }
  for (const x of [-L / 2 + 8, 0, L / 2 - 8]) for (const z of [-D / 2 + 6, D / 2 - 6]) {      // ladders, fenders, anodes
    const s = Math.sign(z) || 1, zf = z + s * 6.35;
    for (const dx of [-0.35, 0.35]) K.bar([x + dx, -4, zf + s * 0.25], [x + dx, DY - 7, zf + s * 0.25], 0.05, M.yellow, 4);
    for (let y = -4; y < DY - 7; y += 0.35) K.bar([x - 0.35, y, zf + s * 0.25], [x + 0.35, y, zf + s * 0.25], 0.03, M.yellow, 4);
    for (const a of [0.6, -0.6, 2.2]) { const ax = x + Math.sin(a) * 6.4, az = z + s * Math.cos(a) * 6.4; K.box([ax, 1.5, az], [0.9, 5.5, 0.9], M.fender); }
    for (let k = 0; k < 6; k++) { const a = k * 1.05; K.box([x + Math.sin(a) * 6.5, -2.5 - (k % 2) * 2, z + Math.cos(a) * 6.5], [0.5, 1.4, 0.5], M.anode); }
  }
  for (const x of [-L / 2 + 8, 0, L / 2 - 8]) K.bar([x, 12, -D / 2 + 6], [x, 12, D / 2 - 6], 1.4, M.steel, 12);  // bracing
  K.bar([-L / 2 + 8, 12, -D / 2 + 6], [L / 2 - 8, 12, D / 2 - 6], 1.1, M.steel, 12); K.bar([-L / 2 + 8, 12, D / 2 - 6], [L / 2 - 8, 12, -D / 2 + 6], 1.1, M.steel, 12);
  // lower box deck with truss face, upper deck plate
  K.box([0, DY - 4, 0], [L, 6, D], M.steel);
  for (let i = 0; i <= 14; i++) { const x = -L / 2 + i * L / 14; for (const z of [-D / 2 - 0.2, D / 2 + 0.2]) { K.bar([x, DY - 7, z], [x, DY - 1, z], 0.22, M.steelD); if (i < 14) K.bar([x, DY - 7, z], [x + L / 14, DY - 1, z], 0.18, M.steelD); } }
  if (opts.hole) { const [hx0, hz0, hr] = opts.hole, x0 = -L / 2 - 1, x1 = L / 2 + 1, z0 = -D / 2 - 1, z1 = D / 2 + 1;      // deck plate with a square hole (crater shots)
    K.box([(x0 + hx0 - hr) / 2, DY, 0], [hx0 - hr - x0, 1.0, D + 2], M.deck); K.box([(hx0 + hr + x1) / 2, DY, 0], [x1 - hx0 - hr, 1.0, D + 2], M.deck);
    K.box([hx0, DY, (z0 + hz0 - hr) / 2], [2 * hr, 1.0, hz0 - hr - z0], M.deck); K.box([hx0, DY, (hz0 + hr + z1) / 2], [2 * hr, 1.0, z1 - hz0 - hr], M.deck); }
  else K.box([0, DY, 0], [L + 2, 1.0, D + 2], M.deck);
  for (const z of [D / 2 - 2.5, -D / 2 + 2.5]) for (const s of [-0.7, 0.7]) K.add(new THREE.PlaneGeometry(L - 4, 0.12), M.walk, K.M4([0, DY + 0.52, z + s], [-Math.PI / 2, 0, 0]));   // yellow walkway lines
  for (let i = 0; i < 6; i++) { const x = -L / 2 + 14 + i * 11; K.box([x, DY + 0.55, D / 2 - 7], [2.2, 0.12, 1.6], M.steelD); K.box([x, DY + 0.62, D / 2 - 7], [2.0, 0.04, 1.4], M.yellow); }   // hatches
  for (let k = 0; k < 4; k++) K.bar([-L / 2 + 22, DY + 0.9 + k * 0.45, D / 2 - 10.5], [L / 2 - 4, DY + 0.9 + k * 0.45, D / 2 - 10.5], 0.18, k % 2 ? M.pipe : M.pipeR, 10);  // pipe rack
  for (let i = 0; i < 9; i++) K.box([-L / 2 + 24 + i * 7, DY + 1.0, D / 2 - 10.5], [0.3, 2.2, 0.8], M.steelD);
  for (let i = 0; i < 5; i++) K.cyl([-L / 2 + 12 + i * 15, DY + 0.9, D / 2 - 0.4], 0.3, 0.8, M.yellow, null, 12);   // bollards
  // railing
  for (const z of [-D / 2 - 0.8, D / 2 + 0.8]) { K.bar([-L / 2, DY + 1.6, z], [L / 2, DY + 1.6, z], 0.06, M.yellow, 4); for (let x = -L / 2; x <= L / 2; x += 2.5) K.bar([x, DY + 0.5, z], [x, DY + 1.6, z], 0.05, M.yellow, 4); }
  // modules / containers on deck
  const r = K.rnd(7);
  for (let i = 0; i < 16; i++) { const x = -L / 2 + 6 + r() * (L - 12), z = -D / 2 + 6 + r() * (D - 12); if (Math.abs(x) < 10 && Math.abs(z) < 10) continue; if (opts.hole && Math.abs(x - opts.hole[0]) < opts.hole[2] + 8 && Math.abs(z - opts.hole[1]) < opts.hole[2] + 6) continue;
    const c = [M.red, M.white, M.steel, M.yellow][i % 4]; K.box([x, DY + 1.5 + (i % 3) * 0.0, z], [6 + r() * 5, 2.6 + (i % 2) * 2.4, 2.6 + r() * 2], c); }
  // derrick
  K.box([0, DY + 3, 0], [16, 6, 16], M.steel);
  lattice(M, 6.5, 1.6, 58, 9, M.white, 0.22, DY + 6);
  K.box([0, DY + 64.5, 0], [5, 2, 5], M.red);
  // accommodation block (x = -L/2 end) with windows on the side facing +z and -x
  const qx = -L / 2 + 11, qz = 6;
  for (let f = 0; f < 4; f++) {
    K.box([qx, DY + 2 + f * 3.4, qz], [20, 3.3, 30], M.quarters);
    for (let i = 0; i < 9; i++) { const lit = r() > 0.3; K.box([qx - 8.5 + i * 2.1, DY + 2.2 + f * 3.4, qz + 15.06], [1.2, 1.2, 0.1], lit ? M.win : M.winOff); }
    for (let i = 0; i < 12; i++) { const lit = r() > 0.35; K.box([qx - 10.06, DY + 2.2 + f * 3.4, qz - 13 + i * 2.3], [0.1, 1.2, 1.3], lit ? M.win : M.winOff); }
  }
  K.box([qx, DY + 15.4, qz], [21, 0.6, 31], M.steelD);
  // Helix logo panel on the quarters (blue board + white wordmark blocks)
  K.box([qx, DY + 9, qz + 15.2], [12, 3.2, 0.2], M.logoBg);
  // helipad: octagon cantilevered past the -x end above the quarters
  const hx = -L / 2 - 6, hy = DY + 17, hz = 6;
  const oct = Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2 + Math.PI / 8; return [Math.cos(a) * 13, Math.sin(a) * 13]; });
  K.extrude(oct, 0.8, M.pad, [hx, hy, hz], [-Math.PI / 2, 0, 0]);
  K.add(new THREE.RingGeometry(8.2, 9.0, 48), M.padYellow, K.M4([hx, hy + 0.85, hz], [-Math.PI / 2, 0, 0]));
  for (const [x, z, w, d] of [[-2.2, 0, 1.0, 7.0], [2.2, 0, 1.0, 7.0], [0, 0, 3.4, 1.0]]) K.add(new THREE.PlaneGeometry(w, d), M.padMark, K.M4([hx + x, hy + 0.86, hz + z], [-Math.PI / 2, 0, 0]));
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.bar([hx + Math.cos(a) * 3, hy - 0.2, hz + Math.sin(a) * 3], [hx + Math.cos(a) * 11 + 8, DY - 2, hz + Math.sin(a) * 6], 0.35, M.steelD); }
  // cranes
  for (const [cx, cz, ang] of [[L / 2 - 10, -D / 2 + 8, 2.4], [L / 2 - 14, D / 2 - 8, -2.0]]) {
    K.cyl([cx, DY + 5, cz], 1.6, 10, M.yellow, null, 16); K.box([cx, DY + 11, cz], [4, 3, 3], M.yellow);
    const tip = [cx + Math.cos(ang) * 38, DY + 32, cz + Math.sin(ang) * 38]; const b0 = [cx, DY + 11, cz];
    for (const o of [-0.8, 0.8]) { K.bar([b0[0] + o * Math.sin(ang), b0[1], b0[2] - o * Math.cos(ang)], tip, 0.3, M.yellow); }
    for (let i = 1; i < 10; i++) { const t = i / 10; K.bar([K.lerp(b0[0], tip[0], t), K.lerp(b0[1], tip[1], t), K.lerp(b0[2], tip[2], t)], [K.lerp(b0[0], tip[0], t + 0.1), K.lerp(b0[1], tip[1], t + 0.1) - 0.8, K.lerp(b0[2], tip[2], t + 0.1)], 0.12, M.yellow); }
    K.bar(tip, [tip[0], DY + 8, tip[2]], 0.04, M.steelD, 4);
  }
  // flare boom off the +x end
  K.bar([L / 2, DY + 2, -10], [L / 2 + 34, DY + 22, -14], 0.9, M.steel, 10); K.cyl([L / 2 + 34, DY + 23.5, -14], 0.9, 3, M.red, null, 10);
  // 40 floodlights: deck edges, derrick, cranes
  const addLamp = (p, dir = [0, -1, 0]) => { K.box(p, [0.9, 0.6, 0.6], M.lampHousing); K.box([p[0] + dir[0] * 0.35, p[1] + dir[1] * 0.35 + 0.0, p[2] + dir[2] * 0.35], [0.7, 0.45, 0.45], M.lamp); lamps.push(p); };
  for (let i = 0; i < 12; i++) { const x = -L / 2 + 4 + i * (L - 8) / 11; addLamp([x, DY + 3.2, D / 2 + 1.2], [0, 0, 1]); addLamp([x, DY + 3.2, -D / 2 - 1.2], [0, 0, -1]); }
  for (let i = 0; i < 10; i++) { const y = DY + 10 + i * 5.5, w = 6.5 + (1.6 - 6.5) * (y - DY - 6) / 58; addLamp([w + 0.4, y, w + 0.4], [1, 0, 1]); }
  for (let i = 0; i < 6; i++) addLamp([L / 2 - 2, DY + 6 + (i % 3) * 4, -20 + i * 8], [1, 0, 0]);
  lights.push([0, DY + 30, 0], [-L / 2 + 10, DY + 10, D / 2 + 6], [L / 2 - 10, DY + 10, D / 2 + 6], [-L / 2 + 10, DY + 10, -D / 2 - 6], [L / 2 - 10, DY + 10, -D / 2 - 6], [0, DY + 8, D / 2 + 8]);
  return { lights, lamps, deckY: DY, L, D, helipad: [hx, hy, hz] };
}
