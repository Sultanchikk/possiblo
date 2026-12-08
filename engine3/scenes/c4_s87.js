// c4 s87 — CU, his feet, 35 mm, whip. MONTAGE: the jaws snap shut just behind his feet.
import * as K from '/core/kit.js'; import { abyss, swimPose } from '/scenes/lib/c4/abyss4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k; const F = new THREE.Vector3();
  return { frames: 24, update(f) { const t = 90 + f / 30, z = -f * 0.16;
    k.set(swimPose(t * 11, 1.8)); k.root.position.set(0, 1.4, z); k.root.rotation.set(Math.PI / 2, Math.PI, 0, 'YXZ'); k.face({ open: 1 });
    A.update(t); k.root.updateMatrixWorld(true); k.J.anL.getWorldPosition(F);
    const jaw = f < 8 ? 0.9 : Math.max(0, 0.9 - (f - 8) / 4); const lag = f < 12 ? 0.9 - f * 0.05 : 0.35 + (f - 12) * 0.06;
    A.sharkAt([F.x + 0.05, F.y - 0.35, F.z + lag + 8.4], Math.PI / 2, t, { jaw, amp: 1.2 });
    const wp = f < 5 ? (5 - f) / 5 : 0; camera.fov = FOV(35); camera.position.set(F.x + 1.9, F.y + 0.15, F.z + 0.5); camera.lookAt(F.x - 1.5 * wp, F.y - 0.3, F.z + 0.6); camera.updateMatrixWorld(); } };
}
