// c7 s65: low, at the flagship's rail. Kirito climbs back aboard: hands on the rail, up and over, lands. Water pouring off him. Drips, rain.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, RAILZ, K0 } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { lensRain } from '/scenes/lib/c7/deck.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 45; const D = shipG(E, { guard: false }), k = D.k, rain = lensRain(E, 40, 65); E.GLOW.thresh = 0.97;
  return { frames: N, update(f) {
    const t = f / FPS, up = K.ease(f / 16), over = K.ease((f - 12) / 12), land = K.ease((f - 24) / 8), rise = K.ease((f - 30) / 12);
    const hang = 1 - up, tuck = over * (1 - land);
    k.set(Object.assign({}, ZERO, POSES.stand, {
      shL: [-2.7 * hang - 0.35 * up * (1 - land), 0, 0.15], shR: [-2.7 * hang - 0.35 * up * (1 - land), 0, -0.15], elL: [-0.3 * hang, 0, 0], elR: [-0.3 * hang, 0, 0],
      spine: [0.35 * tuck + 0.3 * land * (1 - rise), 0, 0], chest: [0.1 * tuck, 0, 0], neck: [-0.2 * tuck, 0, 0], head: [-0.25 * (1 - rise) - 0.05, 0, 0],
      hipL: [-1.5 * tuck - 0.9 * land * (1 - rise), 0, -0.05], hipR: [-1.2 * tuck - 0.6 * land * (1 - rise), 0, 0.05], knL: [1.8 * tuck + 1.2 * land * (1 - rise), 0, 0], knR: [1.5 * tuck + 0.9 * land * (1 - rise), 0, 0] }));
    k.curl('L', 0.8 * (1 - land)); k.curl('R', 0.8 * (1 - land));
    const y = DY - 1.75 * (1 - up) + 0.55 * tuck, z = RAILZ - 0.35 * (1 - over) + 0.75 * over; k.root.position.set(K0.x, y, z); k.root.rotation.y = 0.15;
    if (land > 0.5) k.ground(DY); D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); k.vein(0.3);
    D.drip(t, 1); camera.fov = 44; camera.position.set(K0.x + 1.7, DY + 0.3, RAILZ + 3.4); camera.lookAt(K0.x - 0.1, DY + 1.0 + 0.5 * up, RAILZ); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
