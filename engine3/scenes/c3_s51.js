// c3 s51 (4.2 s): medium at water level, Toa in the water, normal lens, static. He laughs, splashes water at him.
// T1 "(laughing) No. That's not how you say it. Again."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's51', { kid: 'edge', toa: 'water', focus: EDGE });
  return { frames: 126, update(f) {
    const sp = f > 60 && f < 75; S.t.set(Object.assign({}, POSES.stand, { shR: [sp ? -1.2 : 0.2, 0, -0.5], elR: [-0.2, 0, 0], shL: [0.2, 0, 0.4] })); S.C.ripple(0.5);
    S.update(f, { t: { smile: 0.9, squint: 0.4, look: [0.3, 0.4] }, k: { lookY: -0.4 } }); S.cam([EDGE[0] + 2.1, WATER_Y + 0.5, EDGE[2] + 1.0], [EDGE[0] + 0.25, 0.1, EDGE[2] + 0.6], 42, EDGE);
  } };
}
