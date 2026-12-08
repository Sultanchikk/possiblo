// c4 s100 — CU, low, 50 mm, push-in. His face, one eye twitching. Slime specks drift.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { shark: false }); const k = A.k; const H = new THREE.Vector3();
  return { frames: 84, update(f) { const t = 160 + f / 30; A.update(t);
    k.set(Object.assign({}, UP.stand, { neck: [0.05, 0, 0.08], head: [0, 0.05, 0.05] })); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0.3, 0); k.ground(0);
    const tw = [18, 27, 33, 50, 56, 72].some(c => Math.abs(f - c) < 2) ? 0.75 : 0.12; k.face({ open: 0.8, lid: [tw, 0], lookX: 0.15 });
    k.J.head.children[0].getWorldPosition(H); const u = K.ease(f / 83); camera.fov = FOV(50); camera.position.set(H.x + 0.3, H.y - 0.35, H.z + 1.6 - 0.5 * u); camera.lookAt(H.x, H.y - 0.02, H.z); camera.updateMatrixWorld(); } };
}
