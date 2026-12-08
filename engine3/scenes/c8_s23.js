// c8 s23 (39.4-41.4 s, 60 f): medium, low (camera on the deck at rail height - 0.5 m), 35 mm. Kirito sits on the rail against the sunrise;
// Kai comes to the rail and sits down next to him. Static. Rail creak, drips.
import * as K from '/core/kit.js'; import { railSet, kaiSit } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); camera.fov = 44;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 212 + t; S.M.update(t + 10); S.sitK(); S.k.face({ brow: 0.08, open: 0.9, lookY: -0.6 }); kaiSit(S, Math.min(1, f / 50)); S.kai.face({ brow: -0.2, look: [0, -0.3] });
    camera.position.set(S.X - 1.7, S.Y - 0.45, S.Z + 2.4); camera.lookAt(S.X + 0.5, S.Y + 0.55, S.Z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
