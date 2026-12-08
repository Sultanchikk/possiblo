// c4 s71 — Macro, side, 100 mm, slow-mo. The club snaps at the snail; a cavitation bubble swells behind it.
import * as K from '/core/kit.js'; import { burrow, clubTip } from '/scenes/lib/c4/mantis3.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = burrow(E); let C0 = null;
  return { frames: 69, update(f) { const t = 2 + f / 30; W.update(t, 0.3);
    const u = f < 14 ? 0 : Math.min(1, (f - 14) / 26) ** 0.6; W.M.snap(u);   // slow-mo strike
    camera.fov = FOV(55); camera.position.set(0.05, 0.03, 0.2); camera.lookAt(0.06, 0.025, 0); camera.updateMatrixWorld();
    const tip = clubTip(W.M); if (u > 0.6 && !C0) C0 = new THREE.Vector3(0.043, 0.024, 0.004);
    const r = C0 ? 0.011 * K.ease(Math.min(1, (f - 30) / 30)) : 0; W.bubble(C0 || tip, r, 0, camera); } };
}
