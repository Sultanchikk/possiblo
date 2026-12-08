// c7 s24: close, low, long lens, slow arc. He turns around slowly to face the suit. Rain, hydraulic whine.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, rain = lensRain(E, 50, 26), N = 50; camera.fov = 34; const kh = B.wp(B.k, 'head'); kh.y += 0.2;
  E.GLOW.thresh = 0.97;   // no bloom on the eye whites in close-ups (STYLE: no eye glow)
  return { frames: N, update(f) {
    const t = f / FPS + 13, u = K.ease((f - 5) / 38); B.suit({ punch: 0.85, broken: 1 });
    B.kStand({ yaw: B.yaw + Math.PI * u, neck: [0, 0.4 * Math.sin(u * Math.PI), 0] }); B.say({ brow: 0.32, open: 0.7 }, 0);
    const a = 2.5 + 0.35 * u; camera.position.set(kh.x + Math.sin(B.yaw + a) * 1.15, B.DY + 0.8, kh.z + Math.cos(B.yaw + a) * 1.15); camera.lookAt(kh.x, kh.y - 0.25, kh.z);
    B.D.update(t, camera); rain(t, camera);
  } };
}
