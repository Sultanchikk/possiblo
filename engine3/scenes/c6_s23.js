// c6 s23: closer on Nalu's face, long lens, very slow push-in. He smiles (the third time in the film); D2 'Sorry.' quietly
// (film/lines/nalu_19.mp3) at f14. Then his eyes fill, a slow blink, and the light goes out of him: lids sink, the gaze loses its
// target, the smile stays. (T 16-18)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export const LIP = [0.00,0.05,0.16,0.28,0.35,0.41,0.77,1.00,1.00,1.00,0.84,0.88,0.65,0.56,0.50,0.46,0.27,0.17,0.11,0.08,0.05,0.03,0.03,0.02]; export const LIP_AT = 14;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); camera.fov = 18; const hp = new THREE.Vector3();
  return { frames: 105, update(f) {
    const t = f / FPS; G.uTime.value = 116 + t; NS.state(16 + t * 0.3, f);
    const fade = K.ease((f - 62) / 40), sag = K.ease((f - 70) / 35);                            /* life going out of him */
    NS.nalu.J.head.rotation.x += 0.25 + 0.12 * sag; NS.nalu.J.head.rotation.y += 0.15 - 0.05 * sag; NS.nalu.J.spine.rotation.x += 0.05 * sag;
    const o = LIP[f - LIP_AT] || 0, sm = K.ease((f - 2) / 12) * (1 - 0.5 * o) * (1 - 0.3 * fade), wet = K.ease((f - 34) / 22);
    const slow = f >= 52 && f < 64 ? Math.sin((f - 52) / 12 * Math.PI) : 0;                         /* one slow blink */
    NS.nalu.face({ open: o * 0.35, brow: K.lerp(0.25, -0.05, wet), sad: 0.25 * wet, cry: 0.62 * wet,
      look: [K.lerp(0.35, 0.12, fade), K.lerp(-0.8, -0.45, fade)], blink: Math.max(slow, 0.8 * fade), tense: 0, smile: sm });
    NS.nalu.J.head.getWorldPosition(hp); const v = K.ease(f / 104);
    camera.position.set(hp.x + 0.2, hp.y - 0.32, hp.z + 0.95 - 0.15 * v); camera.lookAt(hp.x, hp.y + 0.03, hp.z); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
