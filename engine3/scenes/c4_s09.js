// c4 s09 — MS, low, looking up at Nalu, 35 mm, static. Nalu stands over the kid, arms folded: "Stand up." (D01 @ +0.2 s)
// Light: cold key from above; Nalu rim-lit by the teal glow.
import { naluScene } from '/scenes/lib/c4/nalu1.js';
export async function build(E) {
  const { camera } = E; const S = naluScene(E); const H = S.W.HEAD;
  return { frames: 36, update(f) { S.update(f, { say: 'D01', sayAt: 6 });
    camera.fov = 46; camera.position.set(H.x - 0.45, 0.14, H.z + 0.95); camera.lookAt(S.pos.x, 1.15, S.pos.z); camera.updateMatrixWorld(); } };
}
