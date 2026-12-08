// Chunk 4 deep world: per-level water look, rock shelf (THE LANDING FRAME set), marine snow, sand puffs.
// Owner: c4. Levels: 0 = 300 m, 1 = 1,000 m, 2 = 3,000 m, 3 = 6,000 m, 4 = 10,935 m.
import * as K from '/core/kit.js'; import * as Deep from '/scenes/lib/deep.js'; const { THREE } = K;
export const FPS = 30;

// water colour gets darker per level; key light is cold and from above, fill comes from glowing life
export const LOOK = [
  { name: '300 m', fog: '#0b3140', end: 26, top: '#1d5a6c', deep: '#04141c', sunI: 0.85, sun: [-0.35, 0.85, 0.25], amb: 0.08, glow: '#7fe0d0', ink: '#03090c', inkFar: '#0e2a33', snow: '#9fd7d6' },
  { name: '1,000 m', fog: '#071f2b', end: 22, top: '#0c3444', deep: '#020b10', sunI: 0.7, sun: [0.4, 0.8, 0.2], amb: 0.05, glow: '#6fe8ff', ink: '#020608', inkFar: '#0a1d25', snow: '#8fcfe0' },
  { name: '3,000 m', fog: '#0c1630', end: 20, top: '#1a2450', deep: '#03050f', sunI: 0.6, sun: [-0.3, 0.8, 0.3], amb: 0.05, glow: '#b48cff', ink: '#03040a', inkFar: '#121733', snow: '#b6b8f0' },
  { name: '6,000 m', fog: '#06101f', end: 24, top: '#0b1a33', deep: '#010308', sunI: 0.55, sun: [0.3, 0.85, -0.2], amb: 0.04, glow: '#5fb8ff', ink: '#010307', inkFar: '#0a1426', snow: '#8fb7e8' },
  { name: '10,935 m', fog: '#020306', end: 16, top: '#05070c', deep: '#000000', sunI: 0.25, sun: [0.0, 1.0, 0.2], amb: 0.02, glow: '#ffb35a', ink: '#000000', inkFar: '#05070b', snow: '#5a6070' },
];

/** set fog, sky (under-water mode), ink, glow and key light for a level */
export function look(E, lv) {
  const { SKY, G, INK, RAIN, GLOW } = E; const L = LOOK[lv];
  G.uFogCol.value = K.hex(L.fog); G.uFogStart.value = 0.5; G.uFogEnd.value = L.end; G.uFogMax.value = 1.0; G.uFogH.value = 1e9;
  RAIN.on = false; SKY.under = true; SKY.top = K.hex(L.top); SKY.deep = K.hex(L.deep); SKY.hor = K.hex(L.fog); SKY.glowA = 0; SKY.cover = 0;
  G.uSunL.value.set(...L.sun).normalize(); G.uSunI.value = L.sunI; G.uAmb.value = L.amb; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex(L.ink), far: K.hex(L.inkFar), near: 6, farD: 60, width: 1.5 });
  Object.assign(GLOW, { thresh: 0.55, amount: 0.7, radius: 1.2, tint: K.hex(L.glow) });
  return L;
}
/** point lights: [[x,y,z], '#col', radius] (max 8) */
export function lights(E, list) {
  const { G } = E; list.forEach(([p, c, r], i) => { G.uPL.value[i].set(...p); G.uPLc.value[i].set(K.hex(c)); G.uPLr.value[i] = r; }); G.uNPL.value = list.length;
}

const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;

/** materials for the shelf set; colours shift per level */
export function mats(lv = 0) {
  const sand = [['#8c8a78', '#3a3d3a', '#61645c'], ['#6f7a78', '#273033', '#4a5557'], ['#6e6a86', '#27253a', '#48465e'], ['#56657a', '#1a2230', '#38465a'], ['#2c2e33', '#0b0c0f', '#1a1b20']][lv];
  const rock = [['#55636a', '#1b2529', '#36444b'], ['#45555c', '#121b20', '#2b3a40'], ['#4b4a63', '#16152a', '#302f48'], ['#3a4a5e', '#0e1520', '#24324a'], ['#25272d', '#08090b', '#15161a']][lv];
  return {
    // sand: fine ripples + pebbles, close-up readable
    sand: K.toon(sand[0], sand[1], { mid: sand[2], decl: NOISE,
      surface: `float n = fb(vWPos.xz * 2.2); float rp = sin(vWPos.x * 9.0 + fb(vWPos.xz * 1.3) * 6.0) * 0.5 + 0.5;
        lit *= 0.82 + 0.2 * n + 0.08 * rp; mid *= 0.82 + 0.2 * n + 0.08 * rp; shd *= 0.9 + 0.15 * n;
        float pb = fb(vWPos.xz * 14.0); if (pb > 0.72) { lit *= 0.7; mid *= 0.7; }` }),
    // shelf rock: strata, cracks, pits
    rock: K.toon(rock[0], rock[1], { mid: rock[2], decl: NOISE,
      surface: `float st = fb(vec2(vWPos.y * 2.5, vWPos.x * 0.3 + vWPos.z * 0.3)); float cr = fb(vWPos.xz * 0.9 + vWPos.y * 0.7);
        lit *= 0.78 + 0.35 * st; mid *= 0.78 + 0.35 * st; shd *= 0.85 + 0.3 * st; if (abs(cr - 0.5) < 0.01) { lit *= 0.4; mid *= 0.4; }
        float pit = fb(vWPos.xz * 6.0 + vWPos.y * 3.0); if (pit > 0.7) { lit *= 0.75; mid *= 0.75; }`,
      displace: `wp.xyz += wn * (fb(wp.xz * 0.35 + wp.y * 0.2) * 0.9 + fb(wp.xz * 2.1 + wp.y * 1.7) * 0.18 - 0.5);` }),
    wall: Deep.mats().rock,
  };
}

/** THE LANDING FRAME shelf: flat-topped rock ledge (top at y=0) with sand on top, a drop-off behind (-z), boulders, and a far wall.
 *  ox/oz: hero mark. Returns {top: y of the sand, marks: [[x,z]] for small props} */
export function shelf(M, { seed = 4, wide = 14, clear = [] } = {}) {
  const r = K.rnd(seed);
  // main ledge body: a fat displaced slab
  const slab = new THREE.BoxGeometry(wide, 4, 9, 70, 12, 40); K.add(slab, M.rock, K.M4([0, -2.05, -0.5]));
  // sand bed on top (slightly wavy), stays inside the slab
  const sb = new THREE.PlaneGeometry(wide - 1.2, 7.2, 160, 90); sb.rotateX(-Math.PI / 2);
  const p = sb.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.03 * Math.sin(x * 2.1 + z * 0.7) + 0.02 * Math.sin(x * 5.3 - z * 3.1)); }
  sb.computeVertexNormals(); K.add(sb, M.sand, K.M4([0, 0, -0.3]));
  // boulders and pebbles scattered around (keep the hero mark x in [-1.5,1.5], z in [-1,1] clear)
  for (let i = 0; i < 26; i++) { let x = (r() - 0.5) * (wide - 2), z = -3.6 + r() * 6.4; if (Math.abs(x) < 1.8 && Math.abs(z) < 1.4) x += Math.sign(x || 1) * 2.2;
    const s = 0.08 + r() * r() * 0.7; const rx = r() * 3, ry = r() * 3, rz = r() * 3, sy = 0.6 + r() * 0.5, sz = 1 + r() * 0.4;
    if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr + s)) continue;   // keep staging areas free (random sequence unchanged)
    K.add(new THREE.IcosahedronGeometry(s, 2), M.rock, K.M4([x, s * 0.35, z], [rx, ry, rz], [1, sy, sz])); }
  // far wall rising behind the drop-off, and a lower ledge in front so a low camera sees rock edges
  const wall = new THREE.PlaneGeometry(80, 40, 120, 60); K.add(wall, M.wall, K.M4([0, 4, -18]));
  K.add(new THREE.BoxGeometry(wide + 10, 3, 6, 60, 10, 20), M.rock, K.M4([0, -4.5, 6.5]));
  return { top: 0 };
}

/** marine snow: slow drifting specks in a box around c (always moving: the "something small moves" rule) */
export function snow(E, { n = 900, c = [0, 1, 0], size = [14, 6, 14], col = '#9fd7d6', seed = 7, s0 = 0.006, s1 = 0.02, alpha = 0.55 } = {}) {
  const r = K.rnd(seed), P = E.addParticles(n, { col, soft: 0.7 }), q = [];
  for (let i = 0; i < n; i++) q.push([r(), r(), r(), s0 + r() * r() * (s1 - s0), r() * 6.28, 0.4 + r() * 0.6]);
  return { P, update(t) {
    for (let i = 0; i < n; i++) { const a = q[i]; const y = ((a[1] - t * 0.012 * a[5]) % 1 + 1) % 1;
      P.pos[i * 3] = c[0] + (a[0] - 0.5) * size[0] + Math.sin(t * 0.4 + a[4]) * 0.05; P.pos[i * 3 + 1] = c[1] + (y - 0.5) * size[1]; P.pos[i * 3 + 2] = c[2] + (a[2] - 0.5) * size[2] + Math.cos(t * 0.3 + a[4]) * 0.05;
      P.size[i] = a[3]; P.alpha[i] = alpha * (0.5 + 0.5 * Math.sin(a[4] * 3 + t)); }
    P.commit(); } };
}

/** sand puff: a ring of grains thrown out from points at frame f0, decelerating, hanging, settling slowly.
 *  pts: [[x,y,z]], spread: metres. call update(f) every frame. */
export function puff(E, pts, { n = 2600, f0 = 0, spread = 0.9, up = 0.35, col = '#a9a48e', col2, seed = 11, size = 0.007, haze = 260 } = {}) {
  const r = K.rnd(seed), P = E.addParticles(n, { col, col2, soft: 0.5 }), q = [];
  const H = haze ? E.addParticles(haze, { col, soft: 1.0 }) : null, hq = [];
  for (let i = 0; i < haze; i++) { const o = pts[Math.floor(r() * pts.length)], a = r() * 6.283, v = Math.pow(r(), 0.5); hq.push([o[0], o[1], o[2], Math.cos(a) * v, r(), Math.sin(a) * v, 0.06 + r() * 0.1]); }
  for (let i = 0; i < n; i++) { const o = pts[Math.floor(r() * pts.length)]; const a = r() * 6.283, v = Math.pow(r(), 0.6);
    q.push([o[0], o[1], o[2], Math.cos(a) * v, r() * r(), Math.sin(a) * v, size * (0.4 + r() * 1.4), r()]); }
  return { P, update(f) {
    const t = Math.max(0, (f - f0) / FPS);
    for (let i = 0; i < n; i++) { const a = q[i];
      if (f < f0) { P.alpha[i] = 0; continue; }
      const d = 1 - Math.exp(-t * 3.2);                      // fast out, then hang (water drag)
      P.pos[i * 3] = a[0] + a[3] * spread * d; P.pos[i * 3 + 1] = a[1] + a[4] * up * d - Math.max(0, t - 0.6) * 0.03 * a[7] + 0.01;
      P.pos[i * 3 + 2] = a[2] + a[5] * spread * d; P.size[i] = a[6] * (1 + t * 0.4); P.alpha[i] = 0.75 * Math.min(1, t * 8) * Math.exp(-t * 0.25); }
    P.commit();
    if (H) { for (let i = 0; i < hq.length; i++) { const a = hq[i], d = 1 - Math.exp(-t * 2.2);   // soft dust cloud that blooms and hangs
        H.pos[i * 3] = a[0] + a[3] * spread * 0.8 * d; H.pos[i * 3 + 1] = a[1] + a[4] * up * 0.8 * d + 0.03; H.pos[i * 3 + 2] = a[2] + a[5] * spread * 0.8 * d;
        H.size[i] = a[6] * (0.6 + d); H.alpha[i] = f < f0 ? 0 : 0.16 * Math.min(1, t * 6) * Math.exp(-t * 0.35); } H.commit(); } } };
}
