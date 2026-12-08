// c3 s77 (2.6 s): wide, a small figure on the shelf, high and far, long lens, static. He hugs his knees. Muffled sob.
// M10a "You lost your mom and dad two weeks ago."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 60 });
  return { frames: 78, update(f) { const t = f / 30;
    S.tick(t, { grey: 1 }); onShelf(S, KHUG); S.k.face({ open: 0.3, sad: 1 }); S.cam([SHELF[0] + 6, SHELF[1] + 5, SHELF[2] + 14], [SHELF[0], SHELF[1] + 0.3, SHELF[2]], 18);
  } };
}
