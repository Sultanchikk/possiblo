// c3 s75 (1.3 s): extreme close on the fingertips, static. They curl on nothing. M9b "Fingertips last."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 20 });
  return { frames: 39, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.85 }); const P = onShelf(S, KSIT); const c = K.ease(Math.min(1, t / 1.1));
    S.k.setHand('R', { curl: [0.4 + 0.9 * c, 0.4 + 0.9 * c, 0.45 + 0.9 * c, 0.5 + 0.9 * c], thumb: 0.4 + 0.5 * c });
    const h = P.hand; S.cam([h.x + 0.12, h.y + 0.08, h.z + 0.42], [h.x, h.y + 0.03, h.z + 0.04], 18);
  } };
}
