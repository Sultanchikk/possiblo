// c7 s19: close on his face, low, long lens, static. He does not even blink; frowning brows from here. Rain bounces off his shoulder.
// N3 at f4 ("At the bottom of the trench, the water pressed on you with eight tons.")
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 60, 23), N = 100; camera.fov = 32; const kh = B.wp(B.k, 'head'); kh.y += 0.2;   // head sphere centre
  E.GLOW.thresh = 0.97;   // no bloom on the eye whites in close-ups (STYLE: no eye glow)
  return { frames: N, update(f) {
    const t = f / FPS + 4; B.suit({ punch: 1 }); B.say({ brow: 0.32, open: 0.75, lookY: 0.05 }, 0);
    camera.position.copy(kh).addScaledVector(B.fw, 1.0).addScaledVector(B.side, 0.2); camera.position.y = kh.y - 0.45; camera.lookAt(kh.x, kh.y - 0.12, kh.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
