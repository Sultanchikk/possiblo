// c7 s18: wide, same angle as s17. Impact: the fist lands on his back (impact frames, flash and rain ring in post at f2). Kirito does not move. Shake.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 40, 22), N = 24; const c = B.K0.clone().addScaledVector(B.fw, -0.8); camera.fov = 38;
  return { frames: N, update(f) {
    const t = f / FPS + 3; B.suit({ punch: 1, lean: 0.03 * Math.sin(f * 0.8) * Math.exp(-f / 8) }); B.say({ brow: 0.2, open: 0.8, lookY: -0.4 }, 0);
    const sh = (K.rnd(f + 3)() - 0.5) * 0.12 * Math.exp(-f / 6);
    camera.position.copy(c).addScaledVector(B.side, -2.2).addScaledVector(B.fw, 5.2); camera.position.y = B.DY + 3.3 + sh; camera.lookAt(c.x + sh, B.DY + 1.5, c.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
