// c3 s39 (2.6 s): close on Kirito, low, long lens, slow push-in. "Mom... Dad..." He stops. Does not finish. K3.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's39', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.02);
  return { frames: 78, update(f) {
    const z = 1.6 - 0.35 * K.ease(f / 77); S.update(f, { k: { sad: 0.8, lookX: 0.1, lookY: -0.4, open: 0.8 } }); S.cam([H.x + z, H.y - 0.12, H.z - 0.2 * z], [H.x, H.y + 0.01, H.z], 18, [H.x + 1, 0.5, H.z]);
  } };
}
