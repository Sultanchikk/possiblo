// c4 s136 — CU, low on his feet, the cave, 50 mm, static. Black sand from the bottom on his feet; Nalu's eyes find it.
import * as K from '/core/kit.js'; import { talk, KIR, FOV } from '/scenes/lib/c4/talk5.js'; const { THREE } = K;
export async function build(E) { const { camera } = E; const T = talk(E); const A = new THREE.Vector3();
  return { frames: 48, update(f) { const t = 400 + f / 30; T.update(t, camera, { nlook: [0, -0.5] }); T.k.J.anL.getWorldPosition(A);
    camera.fov = FOV(50); camera.position.set(A.x + 0.35, 0.12, A.z - 1.25); camera.lookAt(A.x + 0.12, 0.1, A.z); camera.updateMatrixWorld(); } }; }
