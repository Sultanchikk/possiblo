// c4 s78 — CU, Kirito's fist opening, debris drifting, 85 mm, slow push-in. CHALK arrow fist -> water -> rock in post.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; W.split(1); W.crack(1);
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  const N = 90, D = E.addParticles(N, { col: '#8a87a6', col2: '#3a3956', soft: 0.3 }), r = K.rnd(78), q = []; for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 2, r() * 1.6, -r() * 2, 0.004 + r() * 0.012, r() * 6]);
  let opened = false;
  return { frames: 99, update(f) { const t = 14 + f / 30; W.update(t); W.pose(PUNCH); if (!opened && f > 30) { k.curl('R', 0.95 - 0.8 * K.ease((f - 30) / 30)); } k.face({ open: 0.1 });
    const p = fist(); for (let i = 0; i < N; i++) { const [x, y, z, s, ph] = q[i]; D.pos[i * 3] = p.x + x + 0.05 * Math.sin(t * 0.5 + ph); D.pos[i * 3 + 1] = p.y - 0.6 + y - t * 0.01; D.pos[i * 3 + 2] = p.z + z * 0.8 - 0.2; D.size[i] = s; D.alpha[i] = 0.7; }
    D.commit(); const u = K.ease(f / 98); camera.fov = FOV(85); camera.position.set(p.x - 0.85 + 0.2 * u, p.y + 0.12, p.z - 0.35); camera.lookAt(p.x, p.y, p.z - 0.15); camera.updateMatrixWorld(); } };
}
