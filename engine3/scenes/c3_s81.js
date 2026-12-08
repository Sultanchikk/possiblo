// c3 s81 (1.8 s): extreme close, his eyes shut, static. Bubbles from his lashes.
import * as K from '/core/kit.js'; import { sobBubbles, outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const SB = sobBubbles(E, 70); const S = outSet(E, { toa: false, bubbles: 200 });
  return { frames: 54, update(f) { const t = f / 30;
    S.emit(2.2); S.tick(t, { grey: 1 }); const P = onShelf(S, KHUG); S.k.face({ open: 0, blink: 1, sad: 1 }); const h = P.head;
    SB.update(t, P.head, 1); S.cam([h.x + 0.08, h.y + 0.02, h.z + 0.5], [h.x, h.y + 0.02, h.z], 24);
  } };
}
