// c4 s65 — ECU, knuckles, 100 mm, static. MONTAGE: scars over scars. Punch.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 4, f0: 7, every: 3 });
  const Fp = new THREE.Vector3(); const Ep = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); k.J.elR.getWorldPosition(Ep); return Fp.add(Fp.clone().sub(Ep).normalize().multiplyScalar(0.09)); };
  const wm = K.flat('#9b1b22'), sc = K.flat('#e9d6c8'); const WN = []; for (let i = 0; i < 4; i++) { const d = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.006, 8), sc)); d.position.set(-0.012 + i * 0.012, -0.085, 0.035); d.scale.set(1, 0.45, 1); k.J.wrR.add(d); WN.push(d); }
  const BL = E.addParticles(70, { col: '#b0202a', col2: '#5a0a10', soft: 0.6 });
  return { frames: 24, update(f) { const t = 65 + f / 30; W.update(t); const u = punchU(f, 1, 22, 0.5); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.4 });
    const p = fist(); R.update(f, p.clone().add(p.clone().sub(Ep).normalize().multiplyScalar(0.06)));
    camera.fov = FOV(100); camera.position.set(p.x - 0.55, p.y + 0.1, p.z + 0.2); camera.lookAt(p.x, p.y - 0.05, p.z); camera.updateMatrixWorld(); } };
}
