// Hook shot 15: medium on the commander, lightning behind the window. He turns from the window, unimpressed. "A whale?"
import * as K from '/core/kit.js'; import { controlRoom } from '/scenes/lib/control.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { LIPS } from '/scenes/lib/lips.js'; const { THREE } = K;
export const AUDIO = [['commander', 0, 1.0, 16]];
export async function build(E) {
  const { camera, G } = E; const C = controlRoom(E); camera.fov = 32; const sun0 = G.uSunI.value;
  return { frames: 48, update(f) { const t = f / FPS; G.uTime.value = t;
    const fl = (f >= 3 && f <= 5) || f == 8 ? 1 : 0; C.win.update(t, fl, 7); G.uSunL.value.set(-0.55, 0.5, 0.65).normalize(); G.uSunI.value = fl ? 1.7 : 0.95; G.uAmb.value = fl ? 0.3 : 0.05;
    C.sonar.update({ t, dot: 1, dotY: 0.08, depth: 10700 });
    const turn = K.ease((f - 6) / 12); C.cmd.root.rotation.y = Math.PI + 2.5 * turn; C.cmd.head.rotation.set(0.05 * turn, -0.45 * turn, 0);
    const L = LIPS.cmd, i = f - 16; C.cmd.face({ open: i >= 0 && i < L.length ? Math.round(L[i] * 8) / 8 : 0, brow: -0.15 + (f > 16 ? 0.3 : 0), look: [-0.4 * turn, 0], tense: 0.1 });
    camera.position.set(0.95, 1.42, 0.25); camera.lookAt(1.5, 1.66, -0.75); } };
}
