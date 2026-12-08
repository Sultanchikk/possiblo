// c4 s66 — CU, fist wrapped in kelp, 50 mm, static. MONTAGE DAY 160: kelp-wrapped knuckles. Punch.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 4, f0: 7, every: 3 });
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  const km = K.toon('#5f7a2e', '#1f2b0c', { mid: '#3e5220' }); for (let i = 0; i < 5; i++) { const w = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 14), km)); w.rotation.x = Math.PI / 2 + (i - 2) * 0.15; w.position.set(0, -0.05 - i * 0.014, 0.0); w.scale.set(1, 1.3, 1); k.J.wrR.add(w); }
  return { frames: 24, update(f) { const t = 66 + f / 30; W.update(t); const u = punchU(f, 1, 22, 0.65); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.4 });
    const p = fist(); R.update(f, p.clone().add(new THREE.Vector3(0, 0, -0.06)));
    camera.fov = FOV(50); camera.position.set(p.x - 0.7, p.y + 0.1, p.z + 0.3); camera.lookAt(p.x, p.y - 0.05, p.z); camera.updateMatrixWorld(); } };
}
