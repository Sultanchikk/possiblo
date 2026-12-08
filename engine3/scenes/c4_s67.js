// c4 s67 — MS, front, 35 mm, static. MONTAGE DAY 200: punch.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 4, f0: 7, every: 3 });
  const Fp = new THREE.Vector3(); const Ep = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); k.J.elR.getWorldPosition(Ep); return Fp.add(Fp.clone().sub(Ep).normalize().multiplyScalar(0.09)); };
  return { frames: 27, update(f) { const t = 67 + f / 30; W.update(t); const u = punchU(f, 1, 25, 0.7); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.4 });
    const p = fist(); R.update(f, p.clone().add(p.clone().sub(Ep).normalize().multiplyScalar(0.06)));
    camera.fov = FOV(26); camera.position.set(0.45, 1.1, -1.2); camera.lookAt(0, 0.95, 0); camera.updateMatrixWorld(); } };
}
