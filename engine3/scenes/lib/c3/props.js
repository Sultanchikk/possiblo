// Chunk 3 props and stand-ins for the fall (s02-s23): guards in black (people.js capsule men), the 40 kg anchor, a chain of links
// between two points, poses for the boy (carried, falling), the kid (stub until lib/kirito_kid.js lands).
import * as K from '/core/kit.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;
import { kiritoKid } from '/scenes/lib/stubs/kirito_kid.js';   // PLACEHOLDER: switch to /scenes/lib/kirito_kid.js
export { kiritoKid };
export function guardMats() {
  const M = P.crewMats(); M.slicker = K.toon('#23262d', '#0b0c10', { mid: '#16181d', edge: 0.5 }); M.trousers = K.toon('#1b1d22', '#08090b');
  M.helmet = K.toon('#141011', '#060505'); M.reflect = M.slicker; M.face = K.toon('#a8765c', '#6a4a44'); return M;
}
export function guard(scene, M) { const w = P.worker(M); scene.add(w.root); return w; }
/** walk cycle for a people.js worker: phase in radians */
export const walk = (ph, extra = {}) => Object.assign({ legL: 0.45 * Math.sin(ph), legR: -0.45 * Math.sin(ph), armL: -0.3 * Math.sin(ph) + 0.1, armR: 0.3 * Math.sin(ph) + 0.1, lean: 0.05 }, extra);
export function ironMat() { return K.toon('#5a5650', '#1d1b1a', { mid: '#3a3734', edge: 0.5, post: `col *= 0.85 + 0.3 * fract(sin(dot(floor(vWPos.xz * 9.0), vec2(12.9, 78.2))) * 437.5);` }); }
/** stockless anchor, ~40 kg (0.9 m tall). Group origin at the shackle (top), shank along -y. */
export function anchor(scene, mat = ironMat()) {
  const g = new THREE.Group(); scene.add(g); const m = (geo, p, r = [0, 0, 0]) => { const o = K.tagMesh(new THREE.Mesh(geo, mat)); o.position.set(...p); o.rotation.set(...r); g.add(o); return o; };
  m(new THREE.TorusGeometry(0.06, 0.016, 6, 14), [0, 0, 0]); m(new THREE.CylinderGeometry(0.035, 0.045, 0.7, 10), [0, -0.4, 0]);
  m(new THREE.BoxGeometry(0.5, 0.12, 0.1), [0, -0.78, 0]);                                                       // crown
  for (const s of [-1, 1]) { m(new THREE.BoxGeometry(0.09, 0.36, 0.14), [s * 0.27, -0.64, 0], [0, 0, s * 0.35]); m(new THREE.ConeGeometry(0.07, 0.14, 4), [s * 0.33, -0.42, 0], [0, 0, s * 0.35]); }
  return g;
}
/** chain of n links from a to b, sagging by `sag` (m). returns {grp, set(a, b, sag)} */
export function chain(scene, n = 14, mat = ironMat(), r = 0.035) {
  const grp = new THREE.Group(); scene.add(grp); const links = []; const geo = new THREE.TorusGeometry(r, r * 0.3, 5, 10); geo.scale(1.5, 1, 1);
  for (let i = 0; i < n; i++) { const l = K.tagMesh(new THREE.Mesh(geo, mat)); grp.add(l); links.push(l); }
  const A = new THREE.Vector3(), B = new THREE.Vector3(), Pp = new THREE.Vector3(), Q = new THREE.Vector3();
  const at = (t, sag, out) => out.lerpVectors(A, B, t).add(new THREE.Vector3(0, -4 * sag * t * (1 - t), 0));
  return { grp, links, set(a, b, sag = 0) { A.set(...a); B.set(...b); links.forEach((l, i) => { const t = (i + 0.5) / n; at(t, sag, Pp); at(Math.min(1, t + 0.01), sag, Q); l.position.copy(Pp);
      l.lookAt(Q); l.rotateY(Math.PI / 2); if (i % 2) l.rotateX(Math.PI / 2); }); } };
}
/** boy poses (kirito.js bone names). Carried: limp under one arm. Fall: feet first, arms up. */
export const KP = {
  carried: { spine: [0.25, 0, 0], neck: [-0.4, 0, 0], head: [-0.3, 0, 0], shL: [-0.6, 0, 0.25], shR: [-0.4, 0, -0.3], elL: [-0.5, 0, 0], elR: [-0.7, 0, 0],
             hipL: [-0.35, 0, 0.05], hipR: [-0.15, 0, -0.05], knL: [0.6, 0, 0], knR: [0.35, 0, 0] },
  fall: { shL: [0, 0, 2.7], shR: [0, 0, -2.7], elL: [0, 0, 0.2], elR: [0, 0, -0.2], head: [-0.2, 0, 0], hipL: [-0.1, 0, 0.04], hipR: [0.05, 0, -0.04], knL: [0.25, 0, 0], knR: [0.15, 0, 0] },
  ears: { shL: [-0.2, 0, 2.2], shR: [-0.2, 0, -2.2], elL: [-2.2, 0, 0], elR: [-2.2, 0, 0], head: [0.15, 0, 0], hipL: [-0.2, 0, 0.04], hipR: [-0.05, 0, -0.04], knL: [0.45, 0, 0], knR: [0.3, 0, 0] },
  limp: { shL: [0, 0, 1.6], shR: [0, 0, -1.9], elL: [-0.6, 0, 0], elR: [-0.4, 0, 0], neck: [0.2, 0, 0], head: [0.3, 0, 0.2], hipL: [-0.3, 0, 0.1], hipR: [0.1, 0, -0.1], knL: [0.7, 0, 0], knR: [0.4, 0, 0] },
};
