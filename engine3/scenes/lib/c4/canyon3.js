// Chunk 4, level 3 (3,000 m): the punching ground. Violet water, a sand floor, a boulder two metres in front of the hero
// that can split into two halves, and a canyon wall behind it that can crack (uCrack 0..1). Nalu's hand lamp is the warm key.
// The hero stands at the origin facing -z (toward the boulder). Owner: c4.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { teenKirito, UP } from '/scenes/lib/c4/hero4.js'; import { jelly } from '/scenes/lib/c4/fauna.js'; const { THREE } = K;
export const BOULDER = new THREE.Vector3(0, 0, -2.0), WALL_Z = -7.5;
const NZ = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;

// fighting stance and punch (right fist), Kirito convention (hero faces his local +z)
export const STANCE = Object.assign({}, UP.stand, { spine: [0.1, 0.25, 0], chest: [0, 0.15, 0], hipL: [-0.35, 0, -0.15], knL: [0.35, 0, 0], hipR: [0.15, 0, 0.12], knR: [0.2, 0, 0], anL: [0.05, 0, 0],
  shL: [-1.0, 0, -0.35], elL: [-1.9, 0, 0], shR: [-0.6, 0, 0.35], elR: [-2.1, 0, 0], neck: [0.05, -0.15, 0], head: [0, -0.1, 0] });
export const PUNCH = Object.assign({}, STANCE, { spine: [0.15, -0.35, 0], chest: [0, -0.25, 0], shR: [-1.55, 0, 0.12], elR: [-0.08, 0, 0], shL: [-0.7, 0, -0.45], elL: [-2.2, 0, 0], neck: [0.05, 0.3, 0], head: [0, 0.15, 0] });

/** rock half: displaced hemisphere (x < 0 or x > 0 side) with a flat cut face; CPU noise in LOCAL space so the halves keep their shape when they move */
function half(side, r, mat, cut) {
  const g = new THREE.IcosahedronGeometry(r, 4); const p = g.attributes.position, v = new THREE.Vector3(), rn = K.rnd(9);
  const n3 = (x, y, z) => Math.sin(x * 3.1 + y * 1.7) * Math.sin(y * 2.3 - z * 3.7) * Math.sin(z * 2.9 + x * 1.3);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const d = 1 + 0.12 * n3(v.x * 2, v.y * 2, v.z * 2) + 0.05 * n3(v.x * 7, v.y * 6, v.z * 7); v.multiplyScalar(d); v.y *= 0.78; v.x = side < 0 ? Math.min(v.x, 0) : Math.max(v.x, 0); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); const grp = new THREE.Group(); grp.add(K.tagMesh(new THREE.Mesh(g, mat)));
  const cap = new THREE.CircleGeometry(r * 0.98, 40); cap.rotateY(side < 0 ? Math.PI / 2 : -Math.PI / 2); cap.scale(1, 0.78, 1); cap.translate(side * 0.004, 0, 0); grp.add(K.tagMesh(new THREE.Mesh(cap, cut)));
  return grp;
}

export function canyonWorld(E, { hero = teenKirito, boulder = true, jellies = 4, lamp = [1.3, 1.25, 0.5], seed = 31 } = {}) {
  const { scene, G, addHalos } = E; const L = D4.look(E, 2); const M = D4.mats(2); const r = K.rnd(seed);
  const g = new THREE.PlaneGeometry(60, 40, 160, 100); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.03 * Math.sin(x * 2.1 + z * 0.9) + 0.02 * Math.sin(x * 4.3 - z * 3.1)); }
  g.computeVertexNormals(); K.add(g, M.sand, K.M4([0, 0, 0]));
  for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 24, z = 3 - r() * 10, s = 0.08 + r() * r() * 0.7; if (Math.hypot(x, z) < 1.6 || Math.hypot(x - BOULDER.x, z - BOULDER.z) < 1.4 || Math.abs(x) < 1.2 && z < 0 && z > -3) continue;
    K.add(new THREE.IcosahedronGeometry(s, 2), M.rock, K.M4([x, s * 0.3, z], [r() * 3, r() * 3, r() * 3], [1, 0.6 + r() * 0.4, 1 + r() * 0.4])); }
  K.flush(scene);
  // canyon wall: a tall curved cliff behind the boulder; crack grows from the floor up behind the boulder (uCrack)
  const wm = K.toon('#4b4a63', '#16152a', { mid: '#302f48', decl: NZ + ' uniform float uCrack;', uniforms: { uCrack: { value: 0 } },
    surface: `float st = fb(vec2(vWPos.y * 1.8, vWPos.x * 0.3)); lit *= 0.75 + 0.4 * st; mid *= 0.75 + 0.4 * st; shd *= 0.85 + 0.3 * st;
      float H = 1.0 + uCrack * 16.0; float cx = (fb(vec2(vWPos.y * 0.6, 3.0)) - 0.5) * 2.4 + (fb(vec2(vWPos.y * 2.5, 7.0)) - 0.5) * 0.5;
      float br = (fb(vec2(vWPos.y * 0.9, 11.0)) - 0.5) * 3.0 + (vWPos.y - 4.0) * 0.45;
      float w = 0.3 * (1.0 - vWPos.y / (H + 0.01)) + 0.05; float on = step(vWPos.y, H) * step(0.0, uCrack);
      float c1 = smoothstep(w, w * 0.3, abs(vWPos.x - cx)) * on, c2 = step(4.0, vWPos.y) * smoothstep(w * 0.8, w * 0.25, abs(vWPos.x - cx - br)) * step(vWPos.y, H * 0.85) * on;
      float c = max(c1, c2); float e1 = smoothstep(w * 1.9, w, abs(vWPos.x - cx)) * on * (1.0 - c1), e2 = step(4.0, vWPos.y) * smoothstep(w * 1.6, w * 0.8, abs(vWPos.x - cx - br)) * step(vWPos.y, H * 0.85) * on * (1.0 - c2); float e = max(e1, e2) * 0.9;
      lit = mix(lit, vec3(0.75, 0.78, 0.95), e); mid = mix(mid, vec3(0.55, 0.57, 0.75), e); shd = mix(shd, vec3(0.3, 0.3, 0.45), e);
      lit = mix(lit, vec3(0.02, 0.02, 0.04), c); mid = mix(mid, vec3(0.02, 0.02, 0.04), c); shd = mix(shd, vec3(0.0), c);`,
    displace: `wp.xyz += wn * (fb(wp.xy * 0.25) * 1.6 + fb(wp.xy * 1.3) * 0.3 - 0.9);` });
  const wg = new THREE.PlaneGeometry(50, 30, 200, 120); wg.translate(0, 14, 0); { const q = wg.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i); q.setZ(i, x * x * 0.025); } wg.computeVertexNormals(); }
  const wall = K.tagMesh(new THREE.Mesh(wg, wm)); wall.position.set(0, -1, WALL_Z); scene.add(wall);
  // boulder halves
  const rm = K.toon('#5a5874', '#1a1930', { mid: '#3a3956' }), cm = K.toon('#8a87a6', '#2f2d48', { mid: '#5d5a7a' });
  const B = boulder ? { L: half(-1, 0.75, rm, cm), R: half(1, 0.75, rm, cm) } : null;
  if (B) for (const h of [B.L, B.R]) { h.position.copy(BOULDER).add(new THREE.Vector3(0, 0.5, 0)); scene.add(h); }
  // light: Nalu's warm hand lamp + violet jellies
  const JL = []; for (let i = 0; i < jellies; i++) { const j = jelly(scene, { r: 0.12 + r() * 0.1, col: '#c9a8ff', core: '#f4ecff', seed: 50 + i }); JL.push({ j, p: [(r() - 0.5) * 6, 1.6 + r() * 2, -1 - r() * 5], ph: r() * 6 }); }
  const halo = addHalos(JL.map(q => q.p).concat([lamp]), { size: 0.5, minPx: 4, col: '#b48cff', intensity: 0.5 });
  D4.lights(E, [[lamp, '#ffb35c', 6], [[-2, 2.5, -3], '#a77cff', 6], [[2.5, 3, -5], '#a77cff', 6]]);
  const k = hero(scene); k.curl('L', 0.95); k.curl('R', 0.95);
  const sn = D4.snow(E, { c: [0, 1.5, -1], size: [10, 4, 8], col: L.snow });
  return { L, k, B, wall, JL,
    crack(u) { wm.uniforms.uCrack.value = u; },
    /** split 0..1: halves slide apart and tilt */
    split(u) { if (!B) return; const e = K.ease(u); B.L.position.set(BOULDER.x - 0.45 * e, 0.5 - 0.12 * e, BOULDER.z); B.L.rotation.set(0, 0, 0.35 * e); B.R.position.set(BOULDER.x + 0.45 * e, 0.5 - 0.12 * e, BOULDER.z + 0.05 * e); B.R.rotation.set(0, 0, -0.35 * e); },
    pose(P, { x = 0, z = 0, yaw = Math.PI } = {}) { k.set(P); k.root.position.set(x, 0, z); k.root.rotation.set(0, yaw, 0); k.ground(0); },
    update(t) { G.uTime.value = t; sn.update(t); JL.forEach((q, i) => { q.j.g.position.set(q.p[0] + 0.2 * Math.sin(t * 0.4 + q.ph), q.p[1] + 0.15 * Math.sin(t * 0.7 + q.ph), q.p[2]); q.j.update(t + q.ph); }); } };
}

/** punch blend over a window: f0 start, n frames; reach = how far the fist gets (water stops it ~0.7, the win punch 1) */
export function punchU(f, f0, n, reach = 1) { const a = (f - f0) / n; if (a <= 0 || a >= 1) return 0; if (a < 0.35) return reach * K.ease(a / 0.35) ** 0.7; if (a < 0.6) return reach; return reach * (1 - K.ease((a - 0.6) / 0.4)); }
export const blendP = (a, b, u) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] || [0, 0, 0], y = b[k] || [0, 0, 0]; o[k] = [x[0] + (y[0] - x[0]) * u, x[1] + (y[1] - x[1]) * u, x[2] + (y[2] - x[2]) * u]; } return o; };
/** water ripple rings around a point (ring particles that grow and fade), call update(f, center) */
export function ripples(E, { n = 5, f0 = 0, every = 3, col = '#e8e2ff', size0 = 0.02, grow = 0.25 } = {}) {
  const P = E.addParticles(n, { col, col2: '#8f7fd0', ring: true });
  return { update(f, c, dir) { for (let i = 0; i < n; i++) { const a = (f - f0 - i * every) / 30; if (a < 0 || a > 0.8) { P.alpha[i] = 0; continue; }
    P.pos[i * 3] = c.x + (dir ? dir.x * a * 0.1 : 0); P.pos[i * 3 + 1] = c.y; P.pos[i * 3 + 2] = c.z + (dir ? dir.z * a * 0.1 : 0); P.size[i] = size0 + grow * a; P.alpha[i] = 0.4 * (1 - a / 0.8); } P.commit(); } };
}
/** Nalu holding a small oil lamp (left hand); returns {n, lamp, update(t)} — flame halo follows the hand */
export function naluLamp(E, tribe4) {
  const { scene, addHalos } = E; const n = tribe4(scene, 'nalu'); const lamp = new THREE.Group(); scene.add(lamp);
  const bowl = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.toon('#8b7b6a', '#2e241e'))); lamp.add(bowl);
  const fl = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 8), K.flat('#ffcf6a'))); fl.position.y = 0.045; lamp.add(fl);
  const H = addHalos([[0, 0, 0]], { size: 0.8, minPx: 8, col: '#ffb35c', intensity: 0.8 }); const P = new THREE.Vector3();
  return { n, lamp, update(t) { n.root.updateMatrixWorld(true); n.J.wrL.getWorldPosition(P); lamp.position.set(P.x, P.y - 0.02, P.z); fl.scale.set(1, 0.85 + 0.15 * Math.sin(t * 13), 1); H.position.copy(lamp.position).y += 0.06;
    E.G.uPL.value[0].set(P.x, P.y + 0.1, P.z); } };
}

/** toddler Pipi on a rock ledge beside the training spot, copying Kirito's punches. returns {p, rock, top, pose(P, {fall, back}), update} */
export const LEDGE = new THREE.Vector3(-1.35, 0, 0.35);
export function pipiLedge(E, tribe4, { s = 0.62 } = {}) {
  const { scene } = E; const rm = K.toon('#5a5870', '#1a1a2c', { mid: '#3a3950' });
  const rock = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), rm)); rock.scale.set(1.15, 0.85, 1.0); rock.position.set(LEDGE.x, 0.08, LEDGE.z); scene.add(rock);
  const top = 0.08 + 0.42 * 0.85 - 0.02; const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(s); p.curl('L', 0.95); p.curl('R', 0.95);
  return { p, rock, top,
    /** P = pose (Kirito convention); fall 0..1 topples him backwards off the back of the rock */
    pose(P, { fall = 0, yaw = Math.PI } = {}) { p.set(P); p.curl('L', 0.95); p.curl('R', 0.95); p.root.rotation.set(-1.4 * fall, yaw, 0); p.root.position.set(LEDGE.x, 0, LEDGE.z + 0.35 * fall); p.ground(0); p.root.position.y += top * (1 - fall) - 0.1 * fall; } };
}
