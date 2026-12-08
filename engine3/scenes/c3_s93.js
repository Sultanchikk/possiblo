// c3 s93 (1.9 s): close on Nalu, a little closer, static. L6 "A hand can get stronger."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's93'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 57, update(f) { const t = f / 30;
    S.update(f, { n: { look: [-0.5, -0.1] } }); const h = nh(); S.cam([h.x + 0.28, h.y - 0.06, h.z + 0.95], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
