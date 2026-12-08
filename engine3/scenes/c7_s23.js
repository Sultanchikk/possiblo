// c7 s23: crash zoom on his eyes over 6 frames, then still. Eyes narrow a little. Heartbeat.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, N = 20; const kh = B.wp(B.k, 'head'); kh.y += 0.2;
  E.GLOW.thresh = 0.97;   // no bloom on the eye whites in close-ups (STYLE: no eye glow)
  return { frames: N, update(f) {
    const t = f / FPS + 12, z = K.ease(f / 6); camera.fov = K.lerp(30, 9, z); camera.updateProjectionMatrix();
    B.suit({ punch: 0.85, broken: 1 }); B.say({ brow: 0.32, open: K.lerp(0.75, 0.55, z) }, 0);
    camera.position.copy(kh).addScaledVector(B.fw, 1.05); camera.position.y = kh.y - 0.12; camera.lookAt(kh.x, kh.y - 0.02, kh.z);
    B.D.update(t, camera);
  } };
}
