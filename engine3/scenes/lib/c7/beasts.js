// c7 adapter over the ready lib/creatures.js (owner c4): keeps the axes my shots were staged with.
//   megalodon(scene) -> c4 megalodon (len 16) turned so the nose points +z; adds .M {belly:null} (night recolour), .eyeParts, .eyes() (no-op)
//   squid(scene)     -> c4 squid (len 4) turned so the mantle points +y (arms hang -y)
import * as K from '/core/kit.js'; import * as C4 from '/scenes/lib/creatures.js'; const { THREE } = K;
export function megalodon(scene, opts = {}) {
  const root = new THREE.Group(); scene.add(root); const m = C4.megalodon(scene, { len: opts.len ?? 16 }); root.add(m.root); m.root.rotation.y = -Math.PI / 2;
  const eyeParts = (m.eye || []).map(e => ({ e, hl: { scale: new THREE.Vector3(1, 1, 1), material: null } }));
  return { root, head: m.head, tail: m.tail, jaw: o => m.jaw(o), swim: (t, a) => m.swim(t, a), eyes() {}, eyeParts, M: { belly: null, shine: {}, eye: {} }, c4: m };
}
export function squid(scene, opts = {}) {
  const root = new THREE.Group(); scene.add(root); const q = C4.squid(scene, { len: opts.len ?? 4 }); root.add(q.root); q.root.rotation.z = Math.PI / 2;
  return { root, arms: (t, p) => q.arms(t, p), c4: q };
}
