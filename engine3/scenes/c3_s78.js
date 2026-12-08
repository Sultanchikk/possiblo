// c3 s78 (2.4 s): medium, low, static. Shoulders jerk; tiny bubbles rise from his mouth with each sob.
// M10b "You didn't cry then. There wasn't time."
import * as K from '/core/kit.js'; import { sobBubbles, outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const SB = sobBubbles(E, 70); const S = outSet(E, { toa: false, bubbles: 220 });
  return { frames: 72, update(f) { const t = f / 30;
    const sob = Math.pow(Math.max(0, Math.sin(t * 5.2)), 6); S.emit(2 * (0.2 + 1.2 * sob)); S.tick(t, { grey: 1 });
    const P = onShelf(S, Object.assign({}, KHUG, { chest: [0.15 - 0.12 * sob, 0, 0], shL: [-1.1, 0, 0.35 - 0.1 * sob], shR: [-1.1, 0, -0.35 + 0.1 * sob] })); S.k.face({ open: 0.2, sad: 1, mouth: 0.3 * sob });
    const h = P.head; SB.update(t, P.head, 1); S.cam([h.x + 0.8, h.y - 0.45, h.z + 1.8], [h.x, h.y - 0.25, h.z], 32);
  } };
}
