// c4 s61 — Insert, fist to boulder, 85 mm, static. The fist stalls short of the rock.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 5, f0: 16, every: 4 });
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  return { frames: 51, update(f) { const t = 7 + f / 60; W.update(t); const u = punchU(f, 4, 46, 0.72); W.pose(blendP(STANCE, PUNCH, u), { x: 0.18, z: BOULDER.z + 1.05 }); k.face({ open: 0.3 });
    const p = fist(); R.update(f, p.clone().add(new THREE.Vector3(0, 0, -0.07)));
    camera.fov = FOV(85); camera.position.set(-2.4, 0.95, BOULDER.z + 0.6); camera.lookAt(-0.05, 0.85, BOULDER.z + 0.45); camera.updateMatrixWorld(); } };
}
