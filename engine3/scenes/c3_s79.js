// c3 s79 (1.6 s): close on his face, static. He cries without a sound. M11 "Now there is."
import * as K from '/core/kit.js'; import { sobBubbles, outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const SB = sobBubbles(E, 70); const S = outSet(E, { toa: false, bubbles: 120 });
  return { frames: 48, update(f) { const t = f / 30;
    const sob = Math.pow(Math.max(0, Math.sin(t * 5.2)), 6); S.emit(2 * (0.2 + sob)); S.tick(t, { grey: 1 }); const P = onShelf(S, KHUG); S.k.face({ open: 0.15, sad: 1, mouth: 0.2 * sob });
    const h = P.head; SB.update(t, P.head, 1); S.cam([h.x + 0.2, h.y - 0.05, h.z + 0.85], [h.x, h.y, h.z], 26);
  } };
}
