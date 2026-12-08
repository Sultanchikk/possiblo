// c7 scene C2: under the surface beside the platform, after Kirito falls off the +z rail. Calm blue, light shafts, sinking bullets.
//   const U = under(E, opts) -> {W, k, C (his chest point), bullets[], bubbles(step), float(t, extra), boats[], update(t, camera)}
//   opts: {depth: chest depth (m), boats: bool, beams: bool}
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { speedboat } from '/scenes/lib/stubs/fleet.js';   // PLACEHOLDER: switch to /scenes/lib/fleet.js
const { THREE } = K;
export { FPS };
export const ZERO = Object.fromEntries(['hips', 'spine', 'chest', 'neck', 'head', 'shL', 'shR', 'elL', 'elR', 'wrL', 'wrR', 'hipL', 'hipR', 'knL', 'knR', 'anL', 'anR', 'toeL', 'toeR'].map(n => [n, [0, 0, 0]]));
export const UX = -4.5, UZ = 38.5;      // where he floats: off the +z side of the platform, under the riflemen's rail

let BM = null;
/** a rifle bullet (7.62 x 39 sized up 1.6x so it reads): brass jacket, copper ogive, rifling grooves as dark rings */
export function bullet(scene) {
  BM = BM || { brass: K.toon("#ffd27a", "#8a6a2a", { mid: "#d8a850" }), cu: K.toon("#ffb47a", "#9a5a30", { mid: "#e08a58" }), dark: K.toon('#5a3a18', '#2a1808') };
  const g = new THREE.Group(), s = 2.8;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0039 * s, 0.0039 * s, 0.016 * s, 14), BM.cu); g.add(body);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0039 * s, 0.014 * s, 14), BM.cu); tip.position.y = 0.015 * s; g.add(tip);
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.004 * s, 0.00045 * s, 4, 16), BM.dark); r.rotation.x = Math.PI / 2; r.position.y = -0.005 * s + i * 0.004 * s; g.add(r); }
  g.traverse(o => o.isMesh && K.tagMesh(o)); scene.add(g); return g;
}

/** Kirito floating on his back, limp, arms drifting. extra: pose overrides */
export function floatPose(k, t, extra = {}) {
  const w = Math.sin(t * 0.9), w2 = Math.sin(t * 0.7 + 1);
  k.set(Object.assign({}, ZERO, POSES.stand, {
    shL: [-0.25 + 0.1 * w, 0, 0.75 + 0.1 * w2], shR: [-0.3 + 0.1 * w2, 0, -0.7 - 0.1 * w], elL: [-0.45, 0, 0], elR: [-0.5, 0, 0],
    hipL: [-0.25, 0, 0.12], hipR: [-0.1, 0, -0.1], knL: [0.45, 0, 0], knR: [0.3, 0, 0], anL: [0.5, 0, 0], anR: [0.45, 0, 0],
    spine: [-0.08, 0, 0], neck: [0.05, 0, 0], head: [0.05, 0, 0] }, extra));
  k.curl('L', 0.35, 0.3); k.curl('R', 0.35, 0.3);
}

export function under(E, opts = {}) {
  const { scene, G, GLOW, INK, addParticles, addBeams } = E; const r = K.rnd(31);
  const W = world(E); W.water(); GLOW.amount = 0.25; GLOW.thresh = 0.9;
  Object.assign(INK, { near: 6, farD: 60 });
  const depth = opts.depth ?? 2.2, C = new THREE.Vector3(UX, -depth, UZ);
  const k = kirito(scene); k.root.position.set(UX, -depth - 1.0, UZ); k.root.rotation.set(-1.15, 0.35, 0);
  // light shafts from the platform lamps and the boats' searchlights
  const boats = [];
  if (opts.boats !== false) for (const [x, z, yaw] of [[UX - 9, UZ + 7, 0.7], [UX + 7, UZ + 10, -0.5], [UX + 1, UZ + 19, 0.1]]) { const b = speedboat(scene); b.root.position.set(x, -0.05, z); b.root.rotation.y = yaw; boats.push(b); }
  if (opts.beams !== false) addBeams([
    ...boats.map(b => ({ from: [b.root.position.x, 0, b.root.position.z], to: [C.x + (b.root.position.x - C.x) * 0.25, -14, C.z + (b.root.position.z - C.z) * 0.25], r0: 0.5, r1: 3.0 })),
    { from: [UX - 3, 0, UZ - 3], to: [UX - 1, -16, UZ + 1], r0: 1.5, r1: 5 }, { from: [UX + 5, 0, UZ - 6], to: [UX + 6, -16, UZ - 2], r0: 1.2, r1: 4 }], { col: '#9fd8ea', intensity: opts.beamI ?? 0.45 });
  if (boats.length) E.addHalos(boats.map(b => [b.root.position.x, -0.2, b.root.position.z]), { size: 3.0, minPx: 6, col: '#e6f6ff', intensity: 0.9 });
  // suspended silt motes around him
  const NS = 700, SI = addParticles(NS, { col: '#8fbccc', soft: 0.6 }), si = [];
  for (let i = 0; i < NS; i++) si.push([(r() - 0.5) * 9, -r() * 8, (r() - 0.5) * 9, 0.006 + r() * r() * 0.03, r() * 6]);
  // bubbles: free-rising bubbles you can emit from a point (sinking bullets shed small ones, his mouth a few)
  const NB = 500, BB = addParticles(NB, { col: '#cde9f2', ring: true }), bb = []; let bi = 0;
  const emit = (p, n = 1, size = 0.01, spread = 0.02) => { for (let j = 0; j < n; j++) { bb[bi % NB] = { x: p.x + (r() - 0.5) * spread, y: p.y, z: p.z + (r() - 0.5) * spread, s: size * (0.5 + r()), t0: null, ph: r() * 6 }; bi++; } };
  let tPrev = null;
  const update = (t, camera) => {
    G.uTime.value = 60 + t; const dt = tPrev === null ? 0 : t - tPrev; tPrev = t;
    for (let i = 0; i < NS; i++) { const q = si[i]; SI.pos[i * 3] = C.x + q[0] + Math.sin(t * 0.2 + q[4]) * 0.05; SI.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.3 + q[4]) * 0.03; SI.pos[i * 3 + 2] = C.z + q[2]; SI.size[i] = q[3]; SI.alpha[i] = 0.45; }
    SI.commit();
    for (let i = 0; i < NB; i++) { const q = bb[i]; if (!q) { BB.size[i] = 0; continue; } q.y += dt * (0.25 + q.s * 18); q.x += Math.sin(t * 5 + q.ph) * dt * 0.02;
      BB.pos[i * 3] = q.x; BB.pos[i * 3 + 1] = q.y; BB.pos[i * 3 + 2] = q.z; BB.size[i] = q.y < -0.05 ? q.s : 0; BB.alpha[i] = 0.8; }
    BB.commit();
    camera.updateMatrixWorld(); W.sea.follow(camera);
  };
  return { W, k, C, boats, emit, update, rnd: r };
}

/** a volley of bullets entering the water above C and stopping within ~1 m, then sinking and tumbling like coins.
 *  returns {list: [{g, p(t) -> Vector3}], step(t, emit)} ; t in seconds of story time (slow-mo is the caller's business) */
export function volley(scene, C, n = 18, seed = 5, opts = {}) {
  const r = K.rnd(seed), list = [];
  for (let i = 0; i < n; i++) {
    const g = bullet(scene), ox = (r() - 0.5) * (opts.w ?? 1.4), oz = (r() - 0.5) * (opts.w ?? 1.4), t0 = r() * (opts.spread ?? 0.6);
    const top = new THREE.Vector3(C.x + ox + (r() - 0.5) * 0.8, 0, C.z + oz + (r() - 0.5) * 0.8), stop = new THREE.Vector3(C.x + ox, -(opts.stop ?? 1.0) - r() * 0.35, C.z + oz);
    if (opts.avoid) { const { c, r: ar } = opts.avoid, dx = stop.x - c.x, dz = stop.z - c.z, l = Math.hypot(dx, dz); if (l < ar) { const sc = ar / Math.max(l, 1e-3); stop.x = c.x + dx * sc; stop.z = c.z + dz * sc; } }
    const dir = stop.clone().sub(top).normalize(), spin = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1], sink = 0.3 + r() * 0.15;
    list.push({ g, t0, top, stop, dir, spin, sink, ph: r() * 6 });
  }
  const up = new THREE.Vector3(0, 1, 0);
  const step = (t, emit) => { for (const b of list) { const u = t - b.t0; if (u < 0) { b.g.visible = false; continue; } b.g.visible = true;
    const k = 1 - Math.exp(-u / 0.05), slow = Math.max(0, u - 0.2);                 // drag: stops in ~0.2 s, then sinks
    b.g.position.lerpVectors(b.top, b.stop, k); b.g.position.y -= slow * b.sink; b.g.position.x += Math.sin(slow * 2.2 + b.ph) * 0.015 * Math.min(1, slow);
    b.g.quaternion.setFromUnitVectors(up, b.dir); const tum = Math.min(1, slow * 0.8);
    b.g.rotateX(b.spin[0] * slow * 1.2 * tum); b.g.rotateZ(b.spin[2] * slow * 0.9 * tum + Math.sin(slow * 3 + b.ph) * 0.4 * tum);
    if (emit && u < 0.3) emit(b.g.position, 4, 0.016, 0.03); if (emit && u > 0.25 && Math.sin(u * 13 + b.ph) > 0.97) emit(b.g.position, 1, 0.004, 0.005); } };
  return { list, step };
}
