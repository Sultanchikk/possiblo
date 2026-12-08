// Hook shot 16: close on the operator; red alarm light starts to sweep (post). Jaw tight, eyes on the screen; depth numbers race down behind him.
import * as K from '/core/kit.js'; import { controlRoom } from '/scenes/lib/control.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { LIPS } from '/scenes/lib/lips.js'; const { THREE } = K;
export const AUDIO = [['operator', 5.05, 6.69, 6]];
export async function build(E) {
  const { camera, G } = E; const C = controlRoom(E); camera.fov = 30;
  return { frames: 62, update(f) { const t = f / FPS; G.uTime.value = t;
    C.sonar.update({ t, dot: 1, dotY: 0.15 + f * 0.004, depth: 9800 - f * 60 }); C.win.update(t, 0); C.depth.update(9800 - f * 157 - (f * 37) % 10, f > 20);
    C.op.torso.rotation.x = 0.24; C.op.head.rotation.set(-0.1, 0.12, 0); C.op.arm.sh.rotation.set(-0.15, 0, 0.12); C.op.arm.el.rotation.set(-1.4, 0, 0);
    const L = LIPS.op_whale, i = f - 6; C.op.face({ open: i >= 0 && i < L.length ? Math.round(L[i] * 6) / 8 : 0, brow: -0.6, tense: 0.9, look: [0.15, -0.25] });
    const e = K.ease(f / 61); camera.position.set(0.22 - 0.02 * e, 1.4, -0.42 + 0.05 * e); camera.lookAt(0.03, 1.5, 0.3); } };
}
