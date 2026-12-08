// c6 s20: medium, low (knee height), long lens, slow push-in. He sinks to his knees, still holding the edge up; rain bounces off
// his back. Chalk stopwatch 0 -> 40 s in post. N9.   (T 10-12)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 34;
  return { frames: 72, update(f) {
    const t = f / FPS; G.uTime.value = 104 + t; NS.state(10.0 + t * 0.85, f); NS.nalu.face({ open: 0.2, brow: -0.8, look: [0, 0], blink: 0, tense: 1 });
    const u = K.ease(f / 71); camera.position.set(NX + 1.4 - 0.3 * u, DY + 0.55, 33.9 - 0.6 * u); camera.lookAt(NX, DY + 1.25, 30.6); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
