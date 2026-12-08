// c4 s27 — MS, Nalu, low, 50 mm, static. Nalu nods once: "Good. Tomorrow we go deeper." (D04 @ +0.2 s)
import * as K from '/core/kit.js'; import { edgeScene, KID, NAL } from '/scenes/lib/c4/edge1.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const S = edgeScene(E); const hd = new THREE.Vector3();
  return { frames: 81, update(f) { S.update(f, { say: 'D04', sayAt: 6, nod: 2 }); S.n.J.neck.getWorldPosition(hd);
    camera.fov = 38; camera.position.set(KID.x + 0.35, 0.55, KID.z - 0.15); camera.lookAt(hd.x, hd.y - 0.05, hd.z); camera.updateMatrixWorld(); } };
}
