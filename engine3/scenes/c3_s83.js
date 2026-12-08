// c3 s83 (1.9 s): insert on his empty hand lying on the rock, long lens, static. It does not move. M13b "And now you couldn't save Toa."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 10 });
  return { frames: 57, update(f) { const t = f / 30;
    S.tick(t, { grey: 1 }); const P = onShelf(S, Object.assign({}, KHUG, { shR: [-0.2, 0, 0.6], elR: [-0.1, 0, 0] })); S.k.setHand('R', { curl: [0.5, 0.55, 0.6, 0.65], thumb: 0.3 });
    const h = P.hand; S.cam([h.x + 0.35, h.y + 0.1, h.z + 0.7], [h.x, h.y - 0.02, h.z], 18);
  } };
}
