// c3 s72 (3.0 s): close, low, long lens, static. He settles on the rock shelf. M7 "Helix sent a drone to make sure your body was really gone."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 60 });
  return { frames: 90, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.6 }); const a = K.ease(Math.min(1, t / 2.2)); const P = onShelf(S, Object.assign({}, KSIT, { shR: [-0.3, 0, 0.2], elR: [-0.5, 0, 0], spine: [0.1 + 0.2 * a, 0, 0] }), { dy: 0.7 * (1 - a) });
    S.k.face({ open: 0.6, sad: 0.7, lookY: -0.3 }); const h = P.head; S.cam([h.x + 0.25, SHELF[1] + 0.1, h.z + 2.4], [h.x, h.y - 0.25, h.z], 22);
  } };
}
