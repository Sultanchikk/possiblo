// c4 s59 — CU, Kirito, 50 mm, static. Puzzled blink.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const C = new THREE.Vector3();
  return { frames: 45, update(f) { const t = 5 + f / 30; W.update(t); W.pose(Object.assign({}, UP.stand, { neck: [0, 0, 0.12 * K.ease((f - 18) / 8)], head: [0, 0, 0.08 * K.ease((f - 18) / 8)] }), { yaw: Math.PI - 0.5 });
    const b = (f >= 12 && f < 16) || (f >= 30 && f < 33) ? 1 : 0; k.face({ open: 0.05, blink: b, lookX: f < 18 ? 0.5 : -0.2, sad: 0.25 });
    k.root.updateMatrixWorld(true); k.head.getWorldPosition(C); camera.fov = FOV(50); camera.position.set(C.x - 0.35, C.y - 0.02, C.z - 0.85); camera.lookAt(C.x, C.y - 0.02, C.z); camera.updateMatrixWorld(); } };
}
