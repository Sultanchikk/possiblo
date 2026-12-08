// c3 s76 (2.4 s): close on his face, low, static. He stares at the hand. M9c "You couldn't hold on for three seconds."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 30 });
  return { frames: 72, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.85 }); const P = onShelf(S, KSIT); S.k.setHand('R', { curl: [1.2, 1.2, 1.2, 1.2], thumb: 0.8 }); S.k.face({ open: 0.55, sad: 1, lookY: -0.6, lookX: 0.1 });
    const h = P.head; S.cam([h.x + 0.35, h.y - 0.25, h.z + 1.0], [h.x, h.y, h.z], 26);
  } };
}
