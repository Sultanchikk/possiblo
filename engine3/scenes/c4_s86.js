// c4 s86 — MS, trailing him, 24 mm, track. MONTAGE: he swims for his life through a rock arch; Biscuit's shape behind.
import * as K from '/core/kit.js'; import { abyss, swimPose } from '/scenes/lib/c4/abyss4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { arch: [0, -3.5, 0] }); const k = A.k; k.curl('L', 0.1); k.curl('R', 0.1);
  return { frames: 30, update(f) { const t = 80 + f / 30, z = 1.5 - f * 0.17;
    k.set(swimPose(t * 9, 1.4)); k.root.position.set(0.1, 1.1 + 0.05 * Math.sin(t * 9), z); k.root.rotation.set(Math.PI / 2, Math.PI, 0, 'YXZ'); k.face({ open: 1, mouth: 0.6 });
    A.update(t); A.sharkAt([0.5, 2.2, z + 14], Math.PI / 2, t, { jaw: 0.25, amp: 1.4 });
    camera.fov = FOV(24); camera.position.set(0.6, 2.1, z + 2.3); camera.lookAt(0, 0.9, z - 2.8); camera.updateMatrixWorld(); } };
}
