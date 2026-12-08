// c7 s20: medium, low, slow push-in; chalk inside the shot in post (a one-inch square on his shoulder, "8 t" arrow, "x 365 days").
// N3 continues ("Per square inch. For a year.")
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 50, 24), N = 90; camera.fov = 34; const ch = B.wp(B.k, 'chest');
  return { frames: N, update(f) {
    const t = f / FPS + 7; B.suit({ punch: 1 }); B.say({ brow: 0.32, open: 0.75, lookY: 0.05 }, 0);
    const d = 2.6 - 0.25 * K.ease(f / (N - 1)); camera.position.copy(ch).addScaledVector(B.fw, 0.95).addScaledVector(B.side, -d * 0.85); camera.position.y = B.DY + 0.6; camera.lookAt(ch.x, ch.y + 0.15, ch.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
