// c3 s73 (1.4 s): looking straight up, wide lens, static. The yellow dot goes out. M8 "It found something better."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, drone: true, bubbles: 30 });
  return { frames: 42, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.7, yellow: Math.max(0, 0.6 - t / 1.0) }); S.D.root.position.set(X - 2.7, Y + 28, Z); S.D.root.rotation.set(Math.PI / 2, 0, 0); onShelf(S, KSIT);
    E.camera.up.set(0, 0, -1); S.cam([SHELF[0], SHELF[1] + 0.8, SHELF[2]], [X - 2.7, Y + 28, Z + 0.2], 60);
  } };
}
