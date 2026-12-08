// c3 s31 (2.6 s): close on Kirito, low, normal lens, slow push-in. Wide eyes, breath steaming. K2 "Where am I? Who are you?"
import * as K from '/core/kit.js'; import { caveSet } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's31', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.02);
  return { frames: 78, update(f) { S.update(f, { k: { wide: 0.8, lookX: 0.4, lookY: 0.05 } }); const z = 1.2 - 0.2 * K.ease(f / 77);
    S.cam([H.x + z, H.y - 0.2, H.z + 0.35 * z], [H.x, H.y, H.z], 30, [H.x + 1, 0.5, H.z]); } };
}
