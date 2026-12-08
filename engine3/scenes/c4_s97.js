// c4 s97 — MS, inside, 28 mm, tilt. He shoves off and rolls back over the tongue toward the gills.
import * as K from '/core/kit.js'; import { mouth, BRACE, FRONT } from '/scenes/lib/c4/mouth4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const M = mouth(E, { open: 0.4 }); const k = M.k; const g = new THREE.Group(); E.scene.add(g); g.add(k.root); const H = new THREE.Vector3();
  return { frames: 48, update(f) { const t = 135 + f / 30; M.update(t); const u = K.ease(Math.min(1, f / 10)), roll = Math.max(0, (f - 8) / 40);
    k.set(blendPose(BRACE, UP.squat, u)); k.root.position.set(0, 0, 0); k.root.rotation.set(0, -Math.PI / 2, 0); k.root.updateMatrixWorld(true);
    g.position.set(FRONT - 0.65 - 3.0 * roll, 0.55 + 0.25 * Math.sin(roll * Math.PI), 0); g.rotation.set(0, 0, roll * Math.PI * 2.2); k.face({ open: 1, mouth: 0.6 });
    k.J.hips.getWorldPosition(H); camera.fov = FOV(28); camera.position.set(H.x + 1.8, 1.1, 1.6); camera.lookAt(H.x - 0.4, 0.7 + 0.1 * roll, 0); camera.updateMatrixWorld(); } };
}
