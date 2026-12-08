// c4 s93 — Over his shoulder, 24 mm, push-in. The jaws close around him (the frame goes dark inside the mouth).
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { cliff: true }); const k = A.k; const H = new THREE.Vector3();
  return { frames: 36, update(f) { const t = 122 + f / 30; A.update(t); const u = Math.min(1, f / 26);
    k.set(Object.assign({}, UP.stand, { shL: [-0.6, 0, -0.6], shR: [-0.6, 0, 0.6], elL: [-0.8, 0, 0], elR: [-0.8, 0, 0], spine: [-0.2, 0, 0] })); k.root.position.set(4.0, 0, CLIFF_Z + 0.35); k.root.rotation.set(0, 0, 0); k.ground(0); k.face({ open: 1 });
    const nose = new THREE.Vector3(4.1, 1.5, CLIFF_Z + 9 - 8.4 * u); A.sharkAt([nose.x, nose.y - 0.4, nose.z + 8.4], -Math.PI / 2, t, { jaw: Math.min(1, 0.4 + u), amp: 0.5 });
    k.head.getWorldPosition(H); const p = K.ease(f / 35); camera.fov = FOV(24); camera.position.set(H.x - 0.45 + 0.2 * p, H.y + 0.1, H.z - 0.9 + 0.5 * p); camera.lookAt(H.x + 0.1, H.y - 0.1, H.z + 3); camera.updateMatrixWorld(); } };
}
