// PLACEHOLDER until lib/creatures.js lands (owner c4). Signatures from docs/ASSETS.md:
//   megalodon(scene) -> {root, jaw(open 0..1), swim(t), tail};  squid(scene) -> {root, arms(t, pose)}
// Rough stand-in: Biscuit as a 14 m grey-blue shark of ellipsoids with fins, a hinged jaw and a swinging tail. Faces +Z.
import * as K from '/core/kit.js'; const { THREE } = K;
export function megalodon(scene) {
  const root = new THREE.Group(); scene.add(root); const top = K.toon('#5d6f86', '#2a3448', { mid: '#45546c' }), belly = K.toon('#d8d6d0', '#8a8a96'), dark = K.toon('#1a1c22', '#08090c');
  const m = (geo, mat, par, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => { const o = K.tagMesh(new THREE.Mesh(geo, mat)); o.position.set(...p); o.rotation.set(...r); o.scale.set(...s); par.add(o); return o; };
  const body = new THREE.Group(); root.add(body); const S = new THREE.SphereGeometry(1, 36, 24);
  m(S, top, body, [0, 0.2, 0], [0, 0, 0], [1.6, 1.7, 5.2]); m(S, belly, body, [0, -0.45, 0.6], [0, 0, 0], [1.4, 1.2, 4.2]);
  m(new THREE.ConeGeometry(1.1, 2.6, 4), top, body, [0, 2.2, -0.4], [-0.35, Math.PI / 4, 0], [0.25, 1, 1]);                     // dorsal
  for (const s of [-1, 1]) { m(new THREE.ConeGeometry(0.9, 3.2, 4), top, body, [s * 1.9, -0.6, 1.6], [0.9, 0, s * 1.2], [0.2, 1, 1]);   // pectorals
    m(S, dark, body, [s * 1.05, 0.55, 3.9], [0, 0, 0], [0.12, 0.14, 0.12]); for (let i = 0; i < 5; i++) m(new THREE.BoxGeometry(0.04, 0.9, 0.08), dark, body, [s * 1.45, 0.0, 2.6 - i * 0.35], [0, 0, s * 0.1]); }  // eyes, gills
  const jawG = new THREE.Group(); jawG.position.set(0, -0.55, 3.4); body.add(jawG); m(S, belly, jawG, [0, -0.15, 0.9], [0, 0, 0], [1.1, 0.4, 1.3]);
  const teeth = K.toon('#f4f0e6', '#a8a49a'); for (let i = 0; i < 10; i++) { const a = (i / 9 - 0.5) * 2.2; m(new THREE.ConeGeometry(0.07, 0.25, 6), teeth, jawG, [Math.sin(a) * 0.9, 0.12, 0.9 + Math.cos(a) * 0.9], [0, 0, 0]); }
  const tail = new THREE.Group(); tail.position.set(0, 0.2, -4.6); body.add(tail); m(S, top, tail, [0, 0, -1.2], [0, 0, 0], [0.7, 0.9, 1.8]);
  m(new THREE.ConeGeometry(1.2, 3.4, 4), top, tail, [0, 1.4, -2.9], [-0.6, Math.PI / 4, 0], [0.18, 1, 1]); m(new THREE.ConeGeometry(1.0, 2.6, 4), top, tail, [0, -1.0, -2.7], [-2.4, Math.PI / 4, 0], [0.18, 1, 1]);
  return { root, tail, body, jaw(o) { jawG.rotation.x = 0.5 * o; }, swim(t) { tail.rotation.y = Math.sin(t * 2.2) * 0.35; body.rotation.y = Math.sin(t * 2.2 + 1.2) * 0.05; } };
}
export function squid(scene) { const root = new THREE.Group(); scene.add(root); return { root, arms() {} }; }
