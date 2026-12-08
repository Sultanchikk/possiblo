// Chunk 4 s95-s97: inside Biscuit's mouth (a separate set in world space). A wet flesh cavity, the tongue, two rows of teeth at
// the front (x ~ +2.3) dotted with glowing green bacteria: the only light. The hero braces upright between the jaws.
import * as K from '/core/kit.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const FRONT = 2.25;
export function mouth(E, { hero = adultKirito, open = 0.55 } = {}) {
  const { scene, G, SKY, INK, GLOW, RAIN, addParticles, addHalos } = E; RAIN.on = false; const r = K.rnd(95);
  Object.assign(SKY, { top: K.hex('#020303'), hor: K.hex('#020303'), cloud: K.hex('#020303'), cloudShd: K.hex('#020303'), cover: 0, glowA: 0, under: true, deep: K.hex('#000000') });
  G.uSunL.value.set(0.2, 1, 0.3).normalize(); G.uSunI.value = 0.05; G.uAmb.value = 0.0; G.uFogCol.value = K.hex('#040806'); G.uFogStart.value = 1; G.uFogEnd.value = 14; G.uFogMax.value = 0.8; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#050303'), far: K.hex('#0d1410'), near: 4, farD: 30, width: 1.4 }); Object.assign(GLOW, { thresh: 0.5, amount: 1.0, radius: 1.2, tint: K.hex('#9dff9a') });
  const flesh = K.toon('#7a3a46', '#1a070c', { mid: '#4a1c26', side: THREE.BackSide, decl: `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,
    surface: `float n = vn(vWPos.xz * 3.0 + vWPos.y * 2.0); float rid = smoothstep(0.45, 0.55, fract(vWPos.x * 1.6 + n * 0.4)); lit *= 0.75 + 0.35 * n + 0.15 * rid; mid *= 0.8 + 0.3 * n + 0.1 * rid;` });
  const cav = new THREE.SphereGeometry(1, 48, 32); cav.scale(3.4, 1.0 + open * 1.2, 2.0); const cm = K.tagMesh(new THREE.Mesh(cav, flesh)); cm.position.set(0, 0.9, 0); scene.add(cm); const RY = 1.0 + open * 1.2;
  const roof = (x, z) => 0.9 + RY * Math.sqrt(Math.max(0, 1 - (x / 3.4) ** 2 - (z / 2.0) ** 2));
  const tm = K.toon('#a3485a', '#2a0b12', { mid: '#6a2836' }); const tongue = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20), tm)); tongue.scale.set(2.6, 0.35, 1.2); tongue.position.set(-0.9, -0.05, 0); scene.add(tongue);
  // teeth: two arcs of serrated triangles; upper ones hang from the palate, lower ones stand on the jaw
  const toothM = K.toon('#e9e4d2', '#6d6a5a', { mid: '#b8b29c' }); const teeth = [], dots = [];
  const yTop = roof(FRONT, 0) - 0.05, yBot = -0.05;
  for (const up of [1, -1]) for (let i = 0; i < 15; i++) { const a = (i / 14 - 0.5) * 2.4, x = FRONT - 0.35 * a * a, z = 1.75 * Math.sin(a * 0.62);
    const h = 0.38 + 0.12 * Math.cos(a * 1.2) + r() * 0.06; const tg = new THREE.ConeGeometry(0.11 + 0.03 * Math.cos(a), h, 3); const t = K.tagMesh(new THREE.Mesh(tg, toothM));
    const yr = roof(x, z) - 0.06; t.position.set(x, up > 0 ? yr - h / 2 : yBot + h / 2, z); t.rotation.set(0, a, up > 0 ? Math.PI : 0); scene.add(t); teeth.push(t);
    for (let j = 0; j < 4; j++) dots.push([x - 0.05 + (r() - 0.5) * 0.1, (up > 0 ? yr - h * (0.2 + 0.6 * r()) : yBot + h * (0.2 + 0.6 * r())), z + (r() - 0.5) * 0.12]); }
  const BP = addParticles(dots.length, { col: '#b6ff9a', col2: '#3cff6a', soft: 0.6 }); dots.forEach((d, i) => { BP.pos.set(d, i * 3); BP.size[i] = 0.025 + r() * 0.03; BP.alpha[i] = 1; }); BP.commit();
  addHalos(dots.filter((_, i) => i % 3 === 0), { size: 0.25, minPx: 3, col: '#7dff7a', intensity: 0.5 });
  const L = [[FRONT, yTop - 0.3, 0.9], [FRONT, yTop - 0.3, -0.9], [FRONT, 0.3, 0], [FRONT - 0.3, yTop - 0.2, 0], [0.0, 1.2, 0.8]];
  L.forEach((p, i) => { G.uPL.value[i].set(...p); G.uPLc.value[i].set(K.hex(i === 4 ? '#35603a' : '#6dff6a')); G.uPLr.value[i] = i === 4 ? 6 : 3.0; }); G.uNPL.value = L.length;
  const N = 300, SL = addParticles(N, { col: '#a5c79a', col2: '#40583a', soft: 0.7 }), q = []; for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 5 - 0.5, r() * 2.2, (r() - 0.5) * 3, 0.006 + r() * 0.01, r() * 6]);
  const k = hero ? hero(scene) : null;
  return { k, yTop, yBot, teeth, cm, update(t) { G.uTime.value = t; for (let i = 0; i < N; i++) { const [x, y, z, s, ph] = q[i]; SL.pos[i * 3] = x + 0.1 * Math.sin(t * 0.5 + ph); SL.pos[i * 3 + 1] = y + 0.08 * Math.sin(t * 0.7 + ph); SL.pos[i * 3 + 2] = z; SL.size[i] = s; SL.alpha[i] = 0.5; } SL.commit();
    BP.alpha.forEach((_, i) => BP.alpha[i] = 0.75 + 0.25 * Math.sin(t * 3 + i)); BP.commit(); } };
}
/** the braced pose: arms up on the palate teeth, legs wide on the lower jaw */
export const BRACE = { spine: [-0.05, 0, 0], chest: [-0.1, 0, 0], neck: [0.1, 0, 0], head: [0.05, 0, 0], shL: [-0.3, 0, -2.7], shR: [-0.3, 0, 2.7], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0], wrL: [0, 0, -0.6], wrR: [0, 0, 0.6],
  hipL: [-0.15, 0, -0.38], hipR: [-0.15, 0, 0.38], knL: [0.35, 0, 0], knR: [0.35, 0, 0], anL: [0.1, 0, 0.3], anR: [0.1, 0, -0.3] };
