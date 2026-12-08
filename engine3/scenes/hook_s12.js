// Hook shot 12: insert, extreme close on the sonar. A red contact appears at the bottom of the trench sector. Depth -10,934 m.
import * as K from '/core/kit.js'; import { controlRoom } from '/scenes/lib/control.js'; import { FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const C = controlRoom(E); camera.fov = 30;
  return { frames: 45, update(f) { const t = f / FPS; G.uTime.value = t;
    C.sonar.update({ t: t + 0.3, dot: f < 12 ? 0 : Math.min(1, (f - 12) / 3), dotY: 0, depth: 10934 }); C.win.update(t, 0);
    const e = K.ease(f / 44); camera.position.set(0.06 - 0.04 * e, 1.2, -0.25 - 0.18 * e); camera.lookAt(0.02, 1.15, -1.18); } };
}
