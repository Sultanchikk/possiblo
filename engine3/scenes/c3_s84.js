// c3 s84 (3.0 s): close, low, slow push-in, a tunnel vignette closes (post). He shuts his eyes tight.
// M14 "And if they come back, you won't be able to save anyone."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 60 });
  return { frames: 90, update(f) { const t = f / 30;
    S.tick(t, { grey: 1 }); const P = onShelf(S, KHUG); const s = Math.min(1, Math.max(0, (t - 0.8) / 0.6)); S.k.face({ open: 0.4 * (1 - s), blink: s, sad: 1 }); const h = P.head, z = 1.1 - 0.4 * K.ease(t / 3);
    S.cam([h.x + 0.25 * z, h.y - 0.2 * z, h.z + z], [h.x, h.y, h.z], 26);
  } };
}
