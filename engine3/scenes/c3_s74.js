// c3 s74 (3.0 s): close on his empty hand, long lens, static. His fingers shake. M9a "His fingers slid out of yours the way the handshake ends."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 20 });
  return { frames: 90, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.8 }); const P = onShelf(S, KSIT); const j = 0.08 * Math.sin(t * 31) + 0.05 * Math.sin(t * 17 + 1);
    S.k.setHand('R', { curl: [0.35 + j, 0.4 - j, 0.45 + j, 0.5 - j], thumb: 0.4 + j }); S.k.face({ open: 0.6, sad: 0.8 });
    const h = P.hand; S.cam([h.x + 0.3, h.y + 0.05, h.z + 0.9], [h.x, h.y, h.z], 20);
  } };
}
