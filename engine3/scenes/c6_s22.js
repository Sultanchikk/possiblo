// c6 s22: close, Nalu on his knees in the rain, slightly low, long lens, slow push-in. Spent: eyes half shut, heavy breaths.
// Then his eyes open and slide toward the water below the rail and stop: he has found something (brows lift). Only rain.
// N11 'Then he sees you.' lands on the next shot (s22b, his point of view).   (T 14.2-16)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); camera.fov = 24; const hp = new THREE.Vector3();
  return { frames: 66, update(f) {
    const t = f / FPS; G.uTime.value = 112 + t; NS.state(14.2 + t * 0.5, f);
    const br = Math.sin(t * Math.PI * 1.1) * (1 - K.ease((f - 30) / 20));                       /* heavy breathing, settles once he sees */
    const u = K.ease((f - 26) / 16), find = K.ease((f - 40) / 8);                                 /* eyes open + slide, then the find */
    NS.nalu.J.spine.rotation.x += 0.04 * br; NS.nalu.J.head.rotation.x += 0.32 - 0.07 * u + 0.03 * br; NS.nalu.J.head.rotation.y += 0.15 * u;
    NS.nalu.face({ open: 0.12 + 0.1 * Math.max(0, br) - 0.1 * find, brow: K.lerp(-0.35, 0.35, find), look: [K.lerp(0, 0.35, u), K.lerp(-0.2, -0.8, u)],
      blink: K.lerp(0.6, 0, u) + (f > 47 && f < 51 ? 0.9 : 0), tense: 0.35 * (1 - u) });
    NS.nalu.J.head.getWorldPosition(hp); const v = K.ease(f / 65);
    camera.position.set(hp.x + 0.45, hp.y - 0.12, hp.z + 1.6 - 0.3 * v); camera.lookAt(hp.x, hp.y + 0.06, hp.z); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
