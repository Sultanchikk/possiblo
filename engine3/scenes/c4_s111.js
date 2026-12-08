// c4 s111 — WS, static. The shark rolls belly-up and floats away, stunned. Silence beat.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { PUNCH, HERO_YAW } from '/scenes/lib/c4/duel4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k; E.G.uFogEnd.value = 45; E.G.uFogMax.value = 0.9;
  return { frames: 54, update(f) { const t = 213 + f / 30, u = f / 53; A.update(t);
    k.set(blendPose(PUNCH, UP.stand, K.ease(Math.min(1, f / 40)))); k.root.position.set(-0.25, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.45, 0); k.ground(0); k.curl('R', 1);
    A.sharkAt([-1 + 1.5 * u, 5 + 0.8 * u, -16 - 2 * u], -Math.PI / 2 + 0.9, t * 0.15, { amp: 0.05, jaw: 0.35, roll: Math.PI * (0.75 + 0.25 * K.ease(u)), pitch: 0.1 });
    camera.fov = FOV(28); camera.position.set(2.4, 1.2, 5.5); camera.lookAt(-0.4, 3.6, -14); camera.updateMatrixWorld(); } };
}
