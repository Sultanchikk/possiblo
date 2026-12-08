// c4 s29 — MWS, low at the shelf edge, 28 mm, static. Nalu: "Deeper." (D06 @ +0.15 s) — he tips backwards off the edge into black.
import * as K from '/core/kit.js'; import { edgeScene, KID, NAL } from '/scenes/lib/c4/edge1.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const S = edgeScene(E);
  return { frames: 48, update(f) { S.update(f, { say: 'D06', sayAt: 5, fall: 22 });
    const mx = (KID.x + NAL.x) / 2, mz = (KID.z + NAL.z) / 2; camera.fov = 50; camera.position.set(mx + 0.53 * 2.6, 0.3, mz + 0.85 * 2.6); camera.lookAt(mx, 0.65, mz); camera.updateMatrixWorld(); } };
}
