// c4 s69 — CU Kirito, 50 mm, static. He glances at Pipi; half a smile.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE } from '/scenes/lib/c4/canyon3.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const H = new THREE.Vector3();
  return { frames: 36, update(f) { const t = 124 + f / 30; W.update(t); const g = K.ease(Math.min(1, Math.max(0, (f - 6) / 8)));
    W.pose(Object.assign({}, STANCE, { neck: [0.05, -0.45 * g, 0], head: [0, -0.25 * g, 0] }));
    k.face({ open: 0.0, eyes: 0.85, lookX: -0.7 * g, sad: f > 18 ? -0.5 * K.ease(Math.min(1, (f - 18) / 8)) : 0 });
    k.head.getWorldPosition(H); camera.fov = FOV(50); camera.position.set(H.x - 0.25, H.y - 0.05, H.z - 1.0); camera.lookAt(H.x, H.y - 0.08, H.z); camera.updateMatrixWorld(); } };
}
