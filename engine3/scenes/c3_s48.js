// c3 s48 (1.4 s): medium, montage, quick drift. Toa points at a rock, then at a lamp.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's48', { kid: 'edge', toa: 'edge', focus: EDGE }); S.t.root.rotation.y = -0.3;
  return { frames: 42, update(f) {
    const b = f > 20; S.t.set(Object.assign({}, POSES.sitEdge, { shR: b ? [-1.8, 0, -0.9] : [-1.1, 0, -0.5], elR: [0, 0, 0] })); seatAt(S.t, 0);
    S.update(f, { t: { open: 0.4 * Math.abs(Math.sin(f * 0.45)), look: [b ? -0.6 : -0.2, b ? 0.4 : -0.4] } }); S.cam([EDGE[0] + 1.2 - f * 0.004, 0.5, EDGE[2] + 2.0], [EDGE[0] + 0.4, 0.5, EDGE[2]], 42, EDGE);
  } };
}
