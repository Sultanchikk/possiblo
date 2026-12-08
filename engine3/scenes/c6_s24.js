// c6 s24: low on the deck (ground), wide lens, static. His body tips forward and falls flat, face down, one arm still reaching toward
// the rail; rain hits his back. Heavy thud on steel, then only rain.   (T 17.5-20)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export const THUD = 40;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 44;
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = 120 + t; NS.state(17.4 + t * 0.95, f); NS.nalu.face({ open: 0, brow: 0.1, look: [0, -0.5], blink: 1, tense: 0 });
    camera.position.set(NX + 3.2, DY + 0.35, 32.3); camera.lookAt(NX - 0.5, DY + 0.35, 31.2); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
