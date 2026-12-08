// c4 s105 — Low, 24 mm, tilt up. He sets his feet on a rock. M09 "Year eight. You stop running."
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, HERO_YAW } from '/scenes/lib/c4/duel4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = abyss(E, { shark: true }); const k = A.k; const H = new THREE.Vector3();
  return { frames: 60, update(f) { const t = 202 + f / 30, u = K.ease(Math.min(1, f / 40)); A.update(t);
    k.set(blendPose(UP.stand, STANCE, K.ease(Math.min(1, f / 22)))); k.root.position.set(0, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.2, 0); k.ground(0); k.curl('L', 0.4 + 0.5 * u); k.curl('R', 0.4 + 0.5 * u);
    k.face({ open: 1, lookX: 0, lookY: 0.1 }); A.sharkAt([3, 2, -40], -Math.PI / 2, t, { light: false });
    k.root.updateMatrixWorld(true); k.head.getWorldPosition(H); const ty = 0.15 + (H.y - 0.15) * u;
    camera.fov = FOV(24); camera.position.set(0.25, 0.2, -1.35); camera.lookAt(0, ty, 0); camera.updateMatrixWorld(); } };
}
