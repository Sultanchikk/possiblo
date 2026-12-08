// c4 s72 — Macro, same as s71, static. The bubble collapses with a flash of light. CHALK thermometer "HOTTER THAN MOLTEN IRON" in post.
import * as K from '/core/kit.js'; import { burrow, clubTip } from '/scenes/lib/c4/mantis3.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { 
  const { camera } = E; const W = burrow(E);
  return { frames: 84, update(f) { const t = 4.3 + f / 30; W.update(t, 0.3); W.M.snap(1);
    camera.fov = FOV(55); camera.position.set(0.05, 0.03, 0.2); camera.lookAt(0.06, 0.025, 0); camera.updateMatrixWorld();
    const C = new THREE.Vector3(0.043, 0.024, 0.004);
    const r = f < 8 ? 0.011 * (1 - K.ease(f / 8) ** 2) : 0, fl = f < 7 ? 0 : Math.max(0, 1 - (f - 7) / 10) ** 1.5;
W.bubble(C, r, fl, camera); E.GLOW.amount = 0.7 + 1.5 * fl; } };
}
