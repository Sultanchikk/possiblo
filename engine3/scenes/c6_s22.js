// c6 s22: close, Nalu on his knees in the rain, slightly low, long lens, slow push-in. His eyes slide toward the water below the
// rail and stop: he has found something. Only rain. N11 'Then he sees you.'   (T 14.2-16)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 24; const hp = new THREE.Vector3();
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = 112 + t; NS.state(14.2 + t * 0.6, f); const u = K.ease((f - 8) / 18);
    NS.nalu.J.head.rotation.x += 0.25 * u; NS.nalu.J.head.rotation.y += 0.15 * u; NS.nalu.face({ open: 0.05, brow: K.lerp(-0.3, 0.2, u), look: [K.lerp(0, 0.35, u), K.lerp(0, -0.8, u)], blink: f > 3 && f < 7 ? 1 : 0, tense: 0.3 * (1 - u) });
    NS.nalu.J.head.getWorldPosition(hp); const v = K.ease(f / 53);
    camera.position.set(hp.x + 0.45, hp.y - 0.12, hp.z + 1.6 - 0.25 * v); camera.lookAt(hp.x, hp.y + 0.06, hp.z); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
