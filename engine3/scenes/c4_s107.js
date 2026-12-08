// c4 s107 — Head-on, lens at jaw level, 20 mm, push-in then FREEZE (last 8 frames hold). The open jaws fill the frame.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, HERO_YAW, SHARK_YAW, nose } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k;
  return { frames: 48, update(fr) { const f = Math.min(fr, 39), t = 206 + f / 30, u = f / 39; A.update(t);
    k.set(STANCE); k.root.position.set(0, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.2, 0); k.ground(0); k.curl('L', 0.9); k.curl('R', 0.9);
    nose(A, [0.15, 1.4, -12 + 11.6 * u], SHARK_YAW, t * 1.6, { amp: 0.8, jaw: 0.4 + 0.6 * K.ease(u) });
    camera.fov = FOV(20); camera.position.set(0.8, 1.25, 0.9 - 0.4 * u); camera.lookAt(0.2, 1.4, -6); camera.updateMatrixWorld(); } };
}
