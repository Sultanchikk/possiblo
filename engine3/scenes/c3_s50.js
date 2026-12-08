// c3 s50 (1.6 s): wide, montage, static. Toa laughs so hard he falls backwards into the water. Sound: splash, laughter.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's50', { kid: 'edge', toa: 'edge', focus: EDGE }); const T0 = S.t.root.position.clone();
  return { frames: 48, update(f) {
    const a = K.ease(Math.min(1, Math.max(0, (f - 10) / 16))); S.t.root.rotation.set(-1.9 * a, 0, 0); S.t.root.position.set(T0.x, T0.y - 0.8 * a * a, T0.z + 0.5 * a);
    S.C.ripple(f > 24 ? Math.min(1, (f - 24) / 20) : 0); S.update(f, { t: { smile: 1, open: 0.7, squint: 0.8 }, k: { lookX: 0.5 } }); S.cam([EDGE[0] - 1.6, 0.7, EDGE[2] + 2.6], [EDGE[0] + 0.5, 0.1, EDGE[2] + 0.2], 46, EDGE);
  } };
}
