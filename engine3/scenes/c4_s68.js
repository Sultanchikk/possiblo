// c4 s68 — MS, Pipi on a ledge, low, 50 mm, static. Pipi (toddler) punches the water too, copying Kirito, very serious. Kirito punches behind.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, punchU, blendP, ripples, pipiLedge, LEDGE } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const L = pipiLedge(E, tribe4); const R = ripples(E, { n: 9, f0: 10, every: 8, size0: 0.01, grow: 0.12 }); const F = new THREE.Vector3();
  return { frames: 72, update(f) { const t = 120 + f / 30; W.update(t);
    W.pose(blendP(STANCE, PUNCH, punchU(f, 2, 20, 0.85) + punchU(f, 24, 20, 0.85) + punchU(f, 46, 20, 0.85))); k.face({ open: 0.3 });
    const u = punchU(f, 6, 18, 0.9) + punchU(f, 28, 18, 0.9) + punchU(f, 50, 18, 0.9);
    L.pose(blendP(STANCE, PUNCH, u)); L.p.face({ tense: 1, brow: -0.8, open: 0.15 + 0.3 * u, look: [0, 0] });
    L.p.J.wrR.getWorldPosition(F); R.update(f, F.clone().add(new THREE.Vector3(0, 0, -0.05)));
    camera.fov = FOV(50); camera.position.set(LEDGE.x + 0.75, 0.55, LEDGE.z - 1.75); camera.lookAt(LEDGE.x + 0.15, 0.72, LEDGE.z); camera.updateMatrixWorld(); } };
}
