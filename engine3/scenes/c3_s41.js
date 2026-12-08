// c3 s41 (3.4 s): close on Nalu, warm lamp, long lens, static. He speaks softly. L2 "Eat. Then sleep. We'll talk when you're ready."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's41', { kid: 'wall', nalu: 'sit', cave: { lampR: 7.5 } }); E.scene.updateMatrixWorld(true); const H = S.head(S.n, 0.08);
  return { frames: 102, update(f) {
    S.update(f, { n: { look: [-0.3, -0.25], smile: 0.25 } }); S.cam([H.x - 2.3, H.y - 0.05, H.z - 0.6], [H.x, H.y - 0.02, H.z], 14, [H.x, 0.5, H.z]);
  } };
}
