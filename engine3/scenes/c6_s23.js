// c6 s23: closer on Nalu's face, long lens, very slow push-in. He smiles (the third time in the film). D2 'Sorry.' quietly
// (film/lines/nalu_19.mp3) at f10. A blink.   (T 16-17.5)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export const LIP = [0.00,0.05,0.16,0.28,0.35,0.41,0.77,1.00,1.00,1.00,0.84,0.88,0.65,0.56,0.50,0.46,0.27,0.17,0.11,0.08,0.05,0.03,0.03,0.02]; export const LIP_AT = 10;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 18; const hp = new THREE.Vector3();
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = 116 + t; NS.state(16 + t * 0.5, f); NS.nalu.J.head.rotation.x += 0.25; NS.nalu.J.head.rotation.y += 0.15;
    const o = LIP[f - LIP_AT] || 0, sm = K.ease((f - 2) / 10) * (1 - 0.5 * o);
    NS.nalu.face({ open: o * 0.35, brow: 0.25, look: [0.35, -0.8], blink: f > 32 && f < 36 ? 1 : 0, tense: 0, smile: sm });
    NS.nalu.J.head.getWorldPosition(hp); const v = K.ease(f / 44);
    camera.position.set(hp.x + 0.3, hp.y - 0.05, hp.z + 1.25 - 0.12 * v); camera.lookAt(hp.x, hp.y + 0.08, hp.z); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
