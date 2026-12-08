// c7 s17: wide, slightly high, wide lens; static, then a shake on the swing. The suit rears behind his back and swings a hydraulic fist
// with everything it has (smear frames on the arm in post). Rain, steam. Whoosh. N2 at f6 ("A Helix exosuit punches with two tons.")
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 40, 21), N = 90; const c = B.K0.clone().addScaledVector(B.fw, -0.8);
  const S0 = B.S.root.position.clone(); camera.fov = 38;
  return { frames: N, update(f) {
    const t = f / FPS, step = K.ease(f / 30), wind = K.ease((f - 28) / 34), punch = Math.pow(Math.max(0, Math.min(1, (f - 76) / 13)), 2.2);
    B.S.root.position.copy(S0).addScaledVector(B.fw, -1.4 * (1 - step)); B.suit({ wind: wind * (1 - punch), punch });
    B.say({ brow: 0.15, open: 0.8, lookY: -0.4 }, 0);
    const sh = f > 76 ? (Math.random() - 0.5) * 0.04 * punch : 0;
    camera.position.copy(c).addScaledVector(B.side, -2.2).addScaledVector(B.fw, 5.2); camera.position.y = B.DY + 3.3 + sh; camera.lookAt(c.x, B.DY + 1.5 + sh, c.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
