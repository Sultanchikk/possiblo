// Chunk 5 only: the cave's underwater mouth in the trench wall. A flooded rock tunnel (axis along +Z, floor at y = -R*0.6)
// opening at z = 0 onto the open blue water. Inside is dark; outside the blue glows. Built for the year-4 flashback (s01–s06).
import * as K from '/core/kit.js'; const { THREE } = K;
const NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;
export const R = 3.2, LEN = 16;
export function mats() {
  return { rock: K.toon('#46525c', '#080c10', { mid: '#222b33', decl: NOISE, side: THREE.DoubleSide,
    surface: `float st = fb(vWPos.xy * 0.6 + vWPos.zy * 0.4); float cr = fb(vWPos.xz * 0.5 + vWPos.y * 0.3); lit *= 0.65 + 0.5 * st; mid *= 0.7 + 0.45 * st; if (abs(cr - 0.5) < 0.015) { lit *= 0.5; mid *= 0.5; }`,
    displace: `wp.xyz += wn * (fb(wp.xy * 0.35 + wp.zy * 0.3) * 1.2 + fb(wp.xy * 1.6 + wp.z * 1.3) * 0.25 - 0.7);` }),
    weed: K.toon('#3f6b52', '#10241a', { mid: '#25463a' }) };
}
export function mouth(scene, { seed = 3 } = {}) {
  const M = mats(), r = K.rnd(seed);
  const tube = new THREE.CylinderGeometry(R, R * 1.1, LEN, 64, 40, true); tube.rotateX(Math.PI / 2); K.add(tube, M.rock, K.M4([0, 0, -LEN / 2]));
  const wall = new THREE.RingGeometry(R * 1.02, 80, 64, 20); K.add(wall, M.rock, K.M4([0, 0, 0.2]));
  // rubble on the tunnel floor + kelp-like strands at the lip
  for (let i = 0; i < 26; i++) { const g = new THREE.SphereGeometry(1, 14, 10), s = 0.2 + r() * 0.6, z = -r() * LEN * 0.9, a = -Math.PI / 2 + (r() - 0.5) * 1.6;
    K.add(g, M.rock, K.M4([Math.cos(a) * (R - s * 0.5), Math.sin(a) * (R - s * 0.5), z], [r(), r(), r()], [s, s * 0.6, s])); }
  const weeds = []; for (let i = 0; i < 18; i++) { const a = r() * 6.283; weeds.push([Math.cos(a) * (R + 0.2), Math.sin(a) * (R + 0.2), 0.3 + r() * 0.5, 0.6 + r() * 1.2, r() * 6]); }
  const W = weeds.map(w => { const m = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.06, w[3], 5, 6), M.weed)); m.position.set(w[0], w[1], w[2]); scene.add(m); return [m, w]; });
  K.flush(scene);
  return { M, update(t) { for (const [m, w] of W) m.rotation.set(0.6 + Math.sin(t * 1.3 + w[4]) * 0.25, 0, Math.atan2(w[1], w[0]) - Math.PI / 2 + Math.sin(t + w[4]) * 0.2); } };
}
/** underwater look for the flashback: blue outside, black inside */
export function look(E) {
  const { SKY, G, INK, RAIN, GLOW } = E; RAIN.on = false;
  Object.assign(SKY, { under: true, top: K.hex('#2a6688'), deep: K.hex('#03101a'), hor: K.hex('#4c98b8'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.1, 0.5, 0.85).normalize(); G.uSunI.value = 0.75; G.uAmb.value = 0.0;   // light comes in through the mouth
  G.uFogCol.value = K.hex('#08293b'); G.uFogStart.value = 3; G.uFogEnd.value = 34; G.uFogMax.value = 0.9; G.uFogH.value = 1e9; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#020508'), far: K.hex('#0b2432'), near: 6, farD: 60, width: 1.6 });
  Object.assign(GLOW, { thresh: 0.62, amount: 1.0, radius: 1.2, tint: K.hex('#ffe08a') });
}
