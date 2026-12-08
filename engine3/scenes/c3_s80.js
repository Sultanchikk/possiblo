// c3 s80 (2.4 s): close on the bubbles, tilt up with them. The bubbles drift up and vanish into the dark.
// M12 "Under water, nobody can see you cry. The sea takes it all."
import * as K from '/core/kit.js'; import { sobBubbles, outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const SB = sobBubbles(E, 70); const S = outSet(E, { toa: false, bubbles: 300 });
  return { frames: 72, update(f) { const t = f / 30;
    S.emit(2.5); S.tick(t, { grey: 1 }); const P = onShelf(S, KHUG); S.k.face({ open: 0.15, sad: 1, mouth: 0.15 }); const a = K.ease(t / 2.4), h = P.head;
    SB.update(t, P.head, 1); S.cam([h.x + 0.3, h.y + 0.1 + 1.2 * a, h.z + 1.4], [h.x, h.y + 0.25 + 2.6 * a, h.z], 30);
  } };
}
