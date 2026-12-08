// (helper module, not a shot)
// c5: shared top-down sand-drawing shot (s17, s19, s21). Camera straight down over the sand square, top of frame = toward the crowd.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const { THREE } = K; const FPS = 30;
export function sandShot(frames, stage, p0, p1, { push = 0, stopAt = 1, h = 1.75, cz = -0.3 } = {}) {
  return async function build(E) {
    const { scene, camera, G } = E; const C = C5.cave(E); const S = C5.sand(scene); const F = C5.finger(scene); F.rotation.y = Math.PI;
    G.uPL.value[6].set(C5.SAND[0] - 1.2, 0.6, C5.SAND[2] - 0.6); G.uPLr.value[6] = 4;
    camera.fov = 38; camera.up.set(0, 0, -1);
    return { frames, update(f) {
      const t = f / FPS, u = Math.min(1, t / (frames / FPS * stopAt)); G.uTime.value = t; C.update(t);
      const tip = S.draw(stage, p0 + (p1 - p0) * u); const lift = t / (frames / FPS) > stopAt ? 0.06 : 0;
      F.position.set(tip.x, tip.y + lift, tip.z); F.rotation.z = 0.05 * Math.sin(t * 3);
      const hh = h - push * K.ease(t / (frames / FPS)); camera.position.set(C5.SAND[0], hh, C5.SAND[2] + cz + 0.05); camera.lookAt(C5.SAND[0], 0, C5.SAND[2] + cz); camera.updateMatrixWorld();
    } };
  };
}
