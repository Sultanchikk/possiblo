// c3 s49 (1.4 s): close on Kirito, montage, static. He repeats the word badly, too seriously.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's49', { kid: 'edge', toa: 'edge', focus: EDGE }); E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.02);
  return { frames: 42, update(f) {
    S.update(f, { k: { mouth: 0.6 * Math.max(0, Math.sin(f * 0.55)), wide: 0.2, lookX: 0.4 } }); S.cam([H.x - 0.25, H.y - 0.08, H.z + 0.95], [H.x, H.y, H.z], 30, EDGE);
  } };
}
