// PLACEHOLDER (c5 stub) for lib/drone.js (owner c3). Same signature as docs/ASSETS.md:
//   drone(scene) -> {root, claws(open 0..1), lamp, update(t)}      lamp = Object3D at the headlight (getWorldPosition for halos/lights)
// Rough shapes: white/orange box hull ~1.6 m, nose along +Z, two lamps, a three-jaw claw under the nose. Swap to /scenes/lib/drone.js when ready.
import * as K from '/core/kit.js'; const { THREE } = K;
export function drone(scene) {
  const root = new THREE.Group(); scene.add(root);
  const M = { white: K.toon('#e8e4da', '#7d8794', { mid: '#b3b6b6' }), orange: K.toon('#f08a24', '#8a3e12', { mid: '#c0601a' }), dark: K.toon('#33383f', '#14171b'),
    metal: K.toon('#a7afb8', '#4d555e'), glass: K.toon('#5e8fb0', '#16324a', { mid: '#2b5878' }), lamp: K.flat('#fff3c0', { ink: false }) };
  const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0], parent = root) => { const o = K.tagMesh(new THREE.Mesh(g, m)); o.position.set(...p); o.rotation.set(...r); parent.add(o); return o; };
  mesh(new THREE.BoxGeometry(0.9, 0.6, 1.4), M.white); mesh(new THREE.BoxGeometry(0.92, 0.18, 1.42), M.orange, [0, 0.33, 0]);
  mesh(new THREE.SphereGeometry(0.16, 16, 10), M.glass, [0, 0, 0.7]);
  for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 16), M.dark, [s * 0.3, 0.1, 0.72], [Math.PI / 2, 0, 0]); mesh(new THREE.CircleGeometry(0.075, 16), M.lamp, [s * 0.3, 0.1, 0.77]);
    mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.3, 16), M.dark, [s * 0.55, -0.1, -0.5], [Math.PI / 2, 0, 0]); }
  const lamp = new THREE.Object3D(); lamp.position.set(0, 0.1, 0.8); root.add(lamp);
  const wrist = new THREE.Group(); wrist.position.set(0, -0.38, 0.85); root.add(wrist); mesh(new THREE.BoxGeometry(0.08, 0.08, 0.5), M.orange, [0, 0.05, -0.2], [0.4, 0, 0], wrist);
  mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 14), M.dark, [0, 0, 0], [Math.PI / 2, 0, 0], wrist);
  const jaws = []; for (let k = 0; k < 3; k++) { const b = new THREE.Group(); b.rotation.z = k * Math.PI * 2 / 3; wrist.add(b); const j = new THREE.Group(); j.position.set(0, 0.05, 0.05); b.add(j);
    mesh(new THREE.BoxGeometry(0.035, 0.03, 0.22), M.metal, [0, 0, 0.11], [0, 0, 0], j); jaws.push(j); }
  const claws = (open = 1) => jaws.forEach(j => j.rotation.x = -0.05 - 0.8 * open);
  claws(1);
  return { root, claws, lamp, update(t) {} };
}
