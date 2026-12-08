// c3 s105 (1.6 s): close on Nalu, static. L7 "Stronger for what?"
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's105'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 48, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.update(f, { n: { look: [-0.7, 0] } }); const h = nh(); S.cam([h.x + 0.3, h.y - 0.07, h.z + 0.95], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
