// c3 s44 (2.4 s): close on Toa, low, normal lens, tiny push-in. He grins: a front tooth missing.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's44', { kid: 'edge', toa: 'water', focus: EDGE }); E.scene.updateMatrixWorld(true); const H = S.head(S.t, 0.05);
  return { frames: 72, update(f) {
    const z = 1.0 - 0.1 * K.ease(f / 71); S.update(f, { t: { smile: 1, look: [-0.4, 0.3] } }); S.cam([H.x + 0.35, H.y - 0.12, H.z - 0.45 - 0.3 * z], [H.x, H.y, H.z], 34, EDGE);
  } };
}
