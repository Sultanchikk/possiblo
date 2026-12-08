// c4 s119 — MS, track. A gulper eel follows too, dopey, just happy.
import * as K from '/core/kit.js'; import { mouthWorld, circ, gulper, MOUTH } from '/scenes/lib/c4/pets4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = mouthWorld(E, { hero: null, shark: true }); const G = gulper(E, { len: 3.6 }); E.G.uFogEnd.value = 35;
  return { frames: 54, update(f) { const t = 278 + f / 30, a = 0.6 - f * 0.016; A.update(t);
    const c = circ([MOUTH.x + 1, 3.6, MOUTH.z + 12], 10, a + 1.3, -1); A.sharkAt(c.p, c.yaw, t * 1.1, { amp: 0.8, jaw: 0.1 });
    const e = circ([MOUTH.x + 1, 2.2 + 0.15 * Math.sin(t * 2), MOUTH.z + 12], 7.6, a, -1); G.update(t, e.p, e.yaw, 0.35 + 0.15 * Math.sin(t * 1.3));
    camera.fov = FOV(35); const cp = circ([MOUTH.x + 1, 2.4, MOUTH.z + 12], 5.4, a - 0.32, -1).p; camera.position.set(cp[0], cp[1] + 0.3, cp[2]); camera.lookAt(e.p[0], e.p[1] - 0.05, e.p[2]); camera.updateMatrixWorld(); } };
}
