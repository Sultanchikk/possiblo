// c3 s32 (2.6 s): close on Nalu, eye level, long lens, static. Calm face, lamp light in the beard.
// L1 "Easy. You're safe. You were sinking. I pulled you out."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's32', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.n, 0.08);
  return { frames: 78, update(f) {
    S.update(f, { n: { look: [-0.2, -0.15], smile: 0.15 } }); S.cam([H.x - 1.25, H.y + 0.03, H.z - 0.32], [H.x, H.y - 0.01, H.z], 13, [H.x - 0.1, H.y, H.z]);
  } };
}
