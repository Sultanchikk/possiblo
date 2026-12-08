// c3 s104 (2.2 s): close on Nalu, long lens, slow push-in. The faintest nod.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's104'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 66, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.n.J.head.rotation.x = 0.12 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.9) / 0.6)) * Math.PI)); S.update(f, { n: { look: [-0.7, 0] } });
    const h = nh(), z = 1.2 - 0.25 * K.ease(t / 2.2); S.cam([h.x + 0.3 * z, h.y - 0.07, h.z + z], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
