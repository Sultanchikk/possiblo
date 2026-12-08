// c4 s60 — CU, fist, side, 50 mm, slow-mo. He punches; the water stops the fist like a wall; ripples.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 6, f0: 20, every: 3, size0: 0.03, grow: 0.4 });
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  return { frames: 48, update(f) { const t = 6 + f / 60; W.update(t); const u = punchU(f, 4, 44, 0.68) + 0.04 * Math.sin(f * 1.7) * (f > 18 && f < 30 ? 1 : 0); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.35 });
    const p = fist(); R.update(f, p.clone().add(new THREE.Vector3(0, 0, -0.06)));
    camera.fov = FOV(50); camera.position.set(-1.25, 1.0, -0.35); camera.lookAt(-0.15, 0.95, -0.4); camera.updateMatrixWorld(); } };
}
