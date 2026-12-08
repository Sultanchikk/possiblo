// c3 s102 (3.2 s): close on Nalu, long lens, static. He looks at the blood on the stone, then at the boy. Hard breathing.
// M15a "Ten minutes ago you were crying. Now you're angry."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's102'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 96, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); const u = K.ease(Math.min(1, Math.max(0, (t - 1.4) / 0.6))); S.update(f, { n: { look: [-0.7, -0.6 + 0.6 * u] } }); const h = nh(); S.cam([h.x + 0.35, h.y - 0.08, h.z + 1.25], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
