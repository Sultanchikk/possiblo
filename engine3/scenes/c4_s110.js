// c4 s110 — WS, low, 20 mm, static. 18 m of shark tumbles backwards past camera: slow-mo, then 150 %.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { PUNCH, HERO_YAW, SHARK_YAW } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k; E.G.uFogEnd.value = 40;
  return { frames: 72, update(f) { const tt = f < 30 ? f * 0.3 : 9 + (f - 30) * 1.5, t = 210 + tt / 30, u = tt / 72;   // ramp
    A.update(t); k.set(PUNCH); k.root.position.set(-0.25, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.45, 0); k.ground(0); k.curl('R', 1); k.curl('L', 0.9);
    const back = 2 + 26 * u, rot = 1.9 * u; A.sharkAt([2.5 + 4 * u, 2.6 + 3.5 * u, -8 - back], SHARK_YAW + 1.4 * K.ease(Math.min(1, u * 2)), t, { amp: 0.15, jaw: 0.5, roll: rot, pitch: 0.5 * u });
    camera.fov = FOV(20); camera.position.set(1.8, 0.25, 4.2); camera.lookAt(0.8, 2.6, -8); camera.updateMatrixWorld(); } };
}
