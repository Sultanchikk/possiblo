// c4 s63 — ECU, knuckles macro, 100 mm, static. MONTAGE: split knuckles; a thread of blood curls into the water.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = canyonWorld(E); const k = W.k; const R = ripples(E, { n: 4, f0: 7, every: 3 });
  const Fp = new THREE.Vector3(); const Ep = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); k.J.elR.getWorldPosition(Ep); return Fp.add(Fp.clone().sub(Ep).normalize().multiplyScalar(0.09)); };
  const wm = K.flat('#9b1b22'), sc = K.flat('#e9d6c8'); const WN = []; for (let i = 0; i < 4; i++) { const d = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.006, 8), wm)); d.position.set(-0.012 + i * 0.012, -0.085, 0.035); d.scale.set(1, 0.45, 1); k.J.wrR.add(d); WN.push(d); }
  const BL = E.addParticles(70, { col: '#b0202a', col2: '#5a0a10', soft: 0.6 });
  return { frames: 24, update(f) { const t = 63 + f / 30; W.update(t); const u = punchU(f, 1, 22, 0.15); W.pose(blendP(STANCE, PUNCH, u)); k.face({ open: 0.4 });
    const p = fist(); R.update(f, p.clone().add(p.clone().sub(Ep).normalize().multiplyScalar(0.06)));
    for (let i = 0; i < 70; i++) { const a = (f - 2 - i * 0.3) / 30; if (a < 0) { BL.alpha[i] = 0; continue; } const s = i / 70; BL.pos[i * 3] = p.x + 0.03 * Math.sin(s * 9 + t) + s * 0.04; BL.pos[i * 3 + 1] = p.y - 0.06 + s * 0.18 + a * 0.02; BL.pos[i * 3 + 2] = p.z + 0.03 * Math.cos(s * 7); BL.size[i] = 0.004 * (1 - s * 0.6); BL.alpha[i] = 0.75 * (1 - s); }
    BL.commit();
    camera.fov = FOV(100); camera.position.set(p.x - 0.55, p.y + 0.12, p.z + 0.25); camera.lookAt(p.x, p.y - 0.05, p.z); camera.updateMatrixWorld(); } };
}
