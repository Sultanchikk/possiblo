// c3 s42 (2.2 s): wide from inside the cave, the boy a silhouette against the blue glow of the pool (the cave's mouth), wide lens,
// static. He sits on the lip, legs in the water. Chalk (post): 2 WEEKS LATER. Sound: drips, lapping.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, EDGE } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's42', { kid: 'edge', focus: [EDGE[0], 0, EDGE[2] - 4] });
  return { frames: 66, update(f) { S.update(f, { k: { lookY: -0.3 } }); S.C.ripple(0.3);
    S.cam([EDGE[0] - 0.9, 0.75, EDGE[2] - 2.6], [EDGE[0] + 0.2, 0.0, EDGE[2] + 2.2], 44, [EDGE[0], 0, EDGE[2] - 6]); } };
}
