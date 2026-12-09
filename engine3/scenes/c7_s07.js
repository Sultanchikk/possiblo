// c7 s07: close on Kirito, low (from Nalu's eye line), long lens, static; level brows. He answers, quiet; rain on his face.
// D2 kirito_04 at f6 (first half "I know. Sorry I'm so late."; the clip runs on into s08).
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera } = E; E.GLOW.thresh = 0.97; const HP = A.HP, rain = lensRain(E, 50, 5); const N = 120, env = LIPS7.kirito_04;
  const kh = A.wp(A.k, 'head'); camera.fov = 30;
  return { frames: N, update(f) {
    const t = f / FPS; A.nPose({ chest: [-0.02 * Math.sin(t * 2), 0, 0] }); A.n.face({ open: 0.05, blink: 0.3, look: [0.35, 0.45], sad: 0.3 });
    A.say({ brow: 0.02, open: (f > 80 && f < 84) ? 0.1 : 0.85, lookY: -0.65, lookX: 0.25 }, Math.min(1, (env[f - 6] || 0) * 1.1));
    const ry = A.k.root.rotation.y, fw = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)); camera.position.copy(kh).addScaledVector(fw, 1.05); camera.position.y = HP.y + 0.12; camera.lookAt(kh.x, kh.y - 0.02, kh.z);
    A.D.update(t, camera); rain(t, camera);
  } };
}
