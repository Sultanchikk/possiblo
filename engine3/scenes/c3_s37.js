// c3 s37 (1.6 s): close on Kirito, low, static. He stares at him; his lip shakes.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's37', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.02);
  return { frames: 48, update(f) {
    S.update(f, { k: { sad: 0.5, lookX: 0.5, mouth: 0.08 + 0.06 * Math.abs(Math.sin(f * 1.7)) } }); S.cam([H.x + 1.0, H.y - 0.15, H.z + 0.25], [H.x, H.y + 0.02, H.z], 28, [H.x + 1, 0.5, H.z]);
  } };
}
