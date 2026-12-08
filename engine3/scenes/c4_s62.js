// c4 s62 — CU, fist, 50 mm, static. MONTAGE DAY 30 (counter in post): punch, nothing.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 4, f0: 7, every: 3 });
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  return { frames: 21, update(f) { const t = 62 + f / 30; W.update(t); const u = punchU(f, 1, 19, 0.7); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.4 });
    const p = fist(); R.update(f, p.clone().add(new THREE.Vector3(0, 0, -0.06)));
    camera.fov = FOV(50); camera.position.set(-1.2, 1.0, -0.5); camera.lookAt(-0.15, 0.95, -0.4); camera.updateMatrixWorld(); } };
}
