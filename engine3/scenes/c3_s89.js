// c3 s89 (3.3 s): two-shot from behind, both looking at the water, low, static. Nalu speaks without looking at him.
// L3 "I've lost people too. More than I can count."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's89');
  return { frames: 99, update(f) { const t = f / 30;
    S.update(f, { k: { open: 0.4, sad: 1 }, n: { look: [0, 0] } }); S.cam([EDGE[0] + 0.45, 0.65, EDGE[2] - 2.0], [EDGE[0] + 0.45, 0.45, EDGE[2] + 1.5], 34);
  } };
}
