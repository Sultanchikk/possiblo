// PLACEHOLDER (c5 stub) for lib/cave.js (owner c3). Same signature as docs/ASSETS.md:
//   cave(E, opts) -> {root, lamps: [[x,y,z] flame points], update(t)}
// Rough shapes in c3's layout (from their cave test): floor y = 0, chamber about 32 x 24 m and 13 m high, back wall at -Z,
// the pool (the way in and out, lit blue from below) centred at [1.5, 0, 6] with radius 2.6, terraces along the back wall,
// fish-oil lamps in stone bowls. Sets the cave look (warm lamps, dark rock) and up to 7 lamp point lights (slot 7 = pool glow).
import * as K from '/core/kit.js'; const { THREE } = K;
const NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;
const POOL = [1.5, 0, 6.0], PR = 2.6;
export function cave(E, opts = {}) {
  const { scene, G, SKY, INK, GLOW, RAIN, addHalos } = E; RAIN.on = false; const r = K.rnd(opts.seed || 11);
  const root = new THREE.Group(); scene.add(root);
  const rock = K.toon('#7d6b5c', '#1e1713', { mid: '#463a31', decl: NOISE, side: THREE.DoubleSide,
    surface: `float st = fb(vWPos.xz * 0.15 + vWPos.y * 0.6); lit *= 0.65 + 0.5 * st; mid *= 0.7 + 0.45 * st; float cr = fb(vWPos.xy * 0.5 + vWPos.zy * 0.4); if (abs(cr - 0.5) < 0.012) { lit *= 0.5; mid *= 0.5; }`,
    displace: `wp.xyz += wn * (fb(wp.xy * 0.2 + wp.zy * 0.2) * 1.4 - 0.7);` });
  const floor = K.toon('#7a6858', '#1e1713', { mid: '#4a3d33', decl: NOISE + `const vec2 PC = vec2(${POOL[0].toFixed(2)}, ${POOL[2].toFixed(2)});`,
    surface: `if (length(vWPos.xz - PC) < ${PR.toFixed(2)}) discard; float n = fb(vWPos.xz * 0.3); lit *= 0.75 + 0.35 * n; mid *= 0.75 + 0.35 * n;` });
  const water = K.toon('#3f8fb0', '#0b2c40', { mid: '#1e5f80', ink: false, decl: NOISE, post: `{ float n = fb(vWPos.xz * 2.0 + uTime * 0.4); col = mix(vec3(0.02, 0.07, 0.11), vec3(0.09, 0.27, 0.36), smoothstep(0.55, 0.85, n)); }` });
  const bowl = K.toon('#8b7b6a', '#2e241e', { mid: '#5b4c40' }), mat = K.toon('#a88c5e', '#4f3f28', { mid: '#7a6443' }), flame = K.flat('#ffd34d', { ink: false });
  const dome = new THREE.SphereGeometry(1, 120, 60, 0, Math.PI * 2, 0, Math.PI * 0.56); dome.scale(16, 13, 12); dome.translate(0, -0.6, 0); K.add(dome, rock);
  const fl = new THREE.PlaneGeometry(36, 28, 120, 90); fl.rotateX(-Math.PI / 2); K.add(fl, floor);
  const wd = new THREE.CircleGeometry(PR, 48); wd.rotateX(-Math.PI / 2); K.add(wd, water, K.M4([POOL[0], -0.38, POOL[2]]));
  const well = new THREE.CylinderGeometry(PR, PR * 0.9, 3, 48, 1, true); K.add(well, rock, K.M4([POOL[0], -1.5, POOL[2]]));
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, s = 0.3 + r() * 0.3; K.add(new THREE.SphereGeometry(1, 12, 8), rock, K.M4([POOL[0] + Math.cos(a) * (PR + 0.3), s * 0.3, POOL[2] + Math.sin(a) * (PR + 0.3)], [r(), r(), 0], [s, s * 0.6, s])); }
  for (let k = 0; k < 3; k++) K.box([0, 0.35 + k * 0.7, -8.5 - k * 1.2], [24 - k * 3, 0.7, 1.4], rock);                                       // terraces at the back
  for (let i = 0; i < 9; i++) K.box([-12 + i * 3, 0.03, -3 + (i % 3) * 2.2], [1.6, 0.04, 1.1], mat);                                      // sleeping mats
  const lamps = [];
  for (const [x, z, y] of [[-8, -4, 0], [-3, -6, 0], [3, -5, 0], [8, -3, 0], [10.5, 1.5, 0], [-11, 2.4, 0], [0, 3.4, 0], [5, 3, 0], [-6, -8.5, 0.7], [6, -9.7, 1.4], [-2, -9.7, 1.4], [12, -6, 0]]) {
    K.add(new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bowl, K.M4([x, y + 0.2, z]));
    lamps.push([x, y + 0.36, z]); }
  K.flush(root);
  const flames = lamps.map(p => { const m = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 10), flame)); m.position.set(p[0], p[1] + 0.06, p[2]); root.add(m); return m; });
  // look: warm lamps, dark rock, cool pool bounce
  Object.assign(SKY, { under: false, top: K.hex('#0b0807'), hor: K.hex('#0b0807'), cover: 0, glowA: 0 });
  G.uSunL.value.set(0.2, 0.9, 0.3).normalize(); G.uSunI.value = 0.18; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#0d0907'); G.uFogStart.value = 6; G.uFogEnd.value = 40; G.uFogMax.value = 0.7; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#070504'), far: K.hex('#1a120e'), near: 6, farD: 50, width: 1.6 });
  Object.assign(GLOW, { thresh: 0.6, amount: 1.0, radius: 1.2, tint: K.hex('#ffc070') });
  const halos = addHalos(lamps, { size: 0.9, minPx: 6, col: '#ffcf80', intensity: 1.0 });
  lamps.slice(0, 7).forEach((p, i) => { G.uPL.value[i].set(p[0], p[1] + 0.4, p[2]); G.uPLc.value[i].set(K.hex('#ffb060')); G.uPLr.value[i] = 7; });
  G.uPL.value[7].set(POOL[0], 0.6, POOL[2]); G.uPLc.value[7].set(K.hex('#6fc0e0')); G.uPLr.value[7] = 5; G.uNPL.value = 8;
  return { root, lamps, update(t) { flames.forEach((m, i) => { m.scale.set(1, 0.85 + 0.3 * Math.abs(Math.sin(t * 9 + i * 1.7)), 1); }); halos.material.uniforms.uI.value = 0.9 + 0.15 * Math.sin(t * 13); } };
}
