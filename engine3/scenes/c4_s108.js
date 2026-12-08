// c4 s108 — MWS, side, 50 mm, slow-mo. He steps aside a hand's width; the teeth pass by centimetres.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, PUNCH, HERO_YAW, SHARK_YAW, nose } from '/scenes/lib/c4/duel4.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k;
  return { frames: 48, update(f) { const t = 207.3 + f / 120, u = f / 47; A.update(t);   // slow-mo: time at 1/4 speed
    const step = K.ease(Math.min(1, f / 16)); const P = blendPose(STANCE, { ...STANCE, spine: [0.2, 0, 0.18], neck: [-0.1, 0, -0.15], shR: [0.6, 0, 0.35] }, step);
    k.set(P); k.root.position.set(-0.25 * step, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.2 + 0.25 * step, 0); k.ground(0); k.curl('L', 0.9); k.curl('R', 1); k.face({ open: 1, lookX: 0.4 });
    nose(A, [0.55, 1.5, -3.5 + 6.5 * u], SHARK_YAW, t * 1.6, { amp: 0.3, jaw: 0.95 });
    camera.fov = FOV(50); camera.position.set(-6.2, 1.35, 0.4); camera.lookAt(0.1, 1.3, 0.2); camera.updateMatrixWorld(); } };
}
