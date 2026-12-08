// c6 s18: wide from outside the rail, level with the deck, wide lens, slight pan following. The four warriors roll out under the
// raised edge and drop over the rail into the sea one by one. Four splashes, buzz.   (T 4-7)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E); const DY = NS.DY; camera.fov = 46;
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = 96 + t; NS.state(4.0 + t * 1.2, f); NS.nalu.face({ open: 0.1, brow: -0.6, look: [0, 0], blink: 0, tense: 1 });
    const u = K.ease(f / 74); camera.position.set(NX + 6.5 - 1.5 * u, DY + 0.9, 37.5); camera.lookAt(NX + 0.5 - 1.2 * u, DY + 0.2, 30.8); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
