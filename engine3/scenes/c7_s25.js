// c7 s25: close on knuckle and chest plate, static, shake on the hit. Anticipation: 8 frames still (rain hangs), then the knuckle tap on
// the suit's chest (impact frames, flash, ring in post at f12), then slow-mo 10% for the rest. Silence, heartbeat, then the hit.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { ccd } from '/scenes/lib/c7/ik.js'; import { FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E), { camera, RAIN } = E, N = 54, k = B.k; camera.fov = 30;
  const back = B.fw.clone().negate(); B.K0.addScaledVector(back, 0.45);       // he steps in to the suit
  B.suit({ punch: 0.85, broken: 1, lean: 0.35 }); const T0 = B.wp(B.S, 'torso').addScaledVector(B.fw, 0.62); T0.y += 0.15;
  E.GLOW.thresh = 0.97;
  return { frames: N, update(f) {
    const hit = 12, tl = f < 8 ? 0 : f < hit ? (f - 8) / 4 : 1 + (f - hit) * 0.1;     // 8 still frames, the strike, then 10% time
    RAIN.speed = f < 8 ? 0.02 : f < hit ? 2.2 : 0.22; const t = 14 + tl / FPS * 10;
    B.kStand({ yaw: B.yaw + Math.PI, shR: [-1.3, 0, 0.1], elR: [-0.6, 0, 0] }); k.curl('R', 1); k.curl('L', 0.9);
    const recoil = f >= hit ? Math.min(1, (f - hit) / 40) : 0; B.S.root.rotation.x = -0.05 * recoil;
    B.suit({ punch: 0.85, broken: 1, lean: 0.35 });
    const reach = f < 8 ? 0.04 : f < hit ? 0.04 * (1 - (f - 8) / 4) : 0; const T = T0.clone().addScaledVector(B.fw, reach + 0.02 * recoil);
    ccd([k.J.shR, k.J.elR], k.J.wrR, T, 10); B.say({ brow: 0.32, open: 0.7 }, 0);
    const sh = f >= hit && f < hit + 6 ? (K.rnd(f)() - 0.5) * 0.05 : 0;
    camera.position.copy(T0).addScaledVector(B.side, -2.3).addScaledVector(B.fw, -1.0); camera.position.y = T0.y - 0.6 + sh; camera.lookAt(T0.x + B.fw.x * -0.3, T0.y - 0.1 + sh, T0.z + B.fw.z * -0.3);
    B.D.update(t, camera);
  } };
}
