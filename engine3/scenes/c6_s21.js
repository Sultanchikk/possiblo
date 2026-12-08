// c6 s21: close on his hands, long lens, static. His hands open on their own; the net slaps down; sparks die on the mesh. Buzz cuts. N10.   (T 11.8-14)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 40; let H = null;
  return { frames: 66, update(f) {
    const t = f / FPS; G.uTime.value = 108 + t; const st = NS.state(11.8 + t, f); NS.nalu.face({ open: 0.1, brow: -0.3, look: [0, -0.2], blink: 0, tense: 0.5 });
    const u = K.ease(f / 65); camera.position.set(NX + 2.1 - 0.3 * u, DY + 1.05, 31.9 - 0.2 * u); camera.lookAt(NX, DY + 0.85, 30.5); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
