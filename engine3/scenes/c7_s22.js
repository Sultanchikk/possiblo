// c7 s22: close on the back of his head and shoulders, low, static. He stays still with his back to the suit (broken arm hanging behind).
// N4 at f4 ("You don't turn around.")
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 50, 25), N = 45; camera.fov = 30; const kh = B.wp(B.k, 'head'); kh.y += 0.2;
  return { frames: N, update(f) {
    const t = f / FPS + 11; B.suit({ punch: 0.85, broken: 1, lean: -0.05 }); B.say({ brow: 0.32 }, 0);
    camera.position.copy(kh).addScaledVector(B.fw, -1.5).addScaledVector(B.side, 0.6); camera.position.y = kh.y - 0.65; camera.lookAt(kh.x, kh.y - 0.2, kh.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
