// c3 s90 (2.0 s): same, slightly closer, static. L4 "It's okay. Cry."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's90');
  return { frames: 60, update(f) { const t = f / 30;
    S.update(f, { k: { open: 0.3, sad: 1 } }); S.cam([EDGE[0] + 0.45, 0.62, EDGE[2] - 1.45], [EDGE[0] + 0.45, 0.48, EDGE[2] + 1.5], 34);
  } };
}
