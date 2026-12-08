// Hook shot 14: close on the operator, slight low angle. He leans in. "Sir. Something's coming up from the trench. Fast."
import * as K from '/core/kit.js'; import { controlRoom } from '/scenes/lib/control.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { LIPS } from '/scenes/lib/lips.js'; const { THREE } = K;
export const AUDIO = [['operator', 0, 0.5, 6], ['operator', 0.85, 3.1, 30]];     // clip, from, to, start frame
export async function build(E) {
  const { camera, G } = E; const C = controlRoom(E); camera.fov = 34;
  const lip = (f) => { for (const [n, s] of [['op_sir', 6], ['op_line', 30]]) { const L = LIPS[n], i = f - s; if (i >= 0 && i < L.length) return L[i]; } return 0; };
  return { frames: 100, update(f) { const t = f / FPS; G.uTime.value = t;
    C.sonar.update({ t, dot: 1, dotY: 0.05, depth: 10900 }); C.win.update(t, 0); C.depth.update(10900 - f * 9, false);
    const lean = K.ease(f / 30); C.op.torso.rotation.x = 0.22 * lean; C.op.head.rotation.set(-0.08 * lean, 0.25 * lean, 0);
    C.op.arm.sh.rotation.set(-0.15, 0, 0.12); C.op.arm.el.rotation.set(-1.4, 0, 0);
    C.op.face({ open: Math.round(lip(f) * 8) / 8, brow: 0.35 - 0.25 * lean, look: [0.35, -0.15], blink: f == 52 || f == 53 ? 1 : 0, tense: 0.3 * lean });
    const e = K.ease(f / 99); camera.position.set(-0.32 + 0.06 * e, 1.31, -0.62 + 0.08 * e); camera.lookAt(0.0, 1.47, 0.05); } };
}
