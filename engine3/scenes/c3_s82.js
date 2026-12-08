// c3 s82 (1.8 s): wide from far above, tiny figure, static. Alone in the dark. M13a "You couldn't save your mom and dad."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 40 });
  return { frames: 54, update(f) { const t = f / 30;
    S.tick(t, { grey: 1 }); onShelf(S, KHUG); S.k.face({ open: 0.1, sad: 1 }); E.camera.up.set(0, 0, -1); S.cam([SHELF[0] + 0.6, SHELF[1] + 16, SHELF[2] + 1.5], [SHELF[0], SHELF[1], SHELF[2]], 32);
  } };
}
