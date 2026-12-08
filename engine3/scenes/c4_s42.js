// c4 s42 — CU, low, 50 mm, static. MONTAGE: knees in the sand, a gasp of bubbles.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, addParticles } = E; const W = floorWorld(E); const k = W.k, A = W.A; A.root.position.set(-0.8, 0.05, -0.6);
  const N = 40, B = addParticles(N, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }), r = K.rnd(42), q = []; for (let i = 0; i < N; i++) q.push([3 + r() * 8, 0.004 + r() * r() * 0.018, r() * 6.3, 0.6 + r() * 0.8]);
  const H = new THREE.Vector3();
  return { frames: 21, update(f) { const t = 10 + f / 30; W.update(t); k.set(Object.assign({}, UP.kneel, { spine: [0.35, 0, 0], neck: [-0.35, 0, 0], shL: [-0.4, 0, -0.1], shR: [-0.4, 0, 0.1] }));
    k.root.position.set(0, 0, 0); k.root.rotation.y = 1.9; k.ground(-0.03); k.root.position.y += 0.01 * Math.sin(t * 12); k.face({ open: 0.85, wide: 0.6 });
    k.root.updateMatrixWorld(true); k.head.getWorldPosition(H); const mx = H.x + 0.1 * Math.sin(1.9), mz = H.z + 0.1 * Math.cos(1.9), my = H.y - 0.06;
    for (let i = 0; i < N; i++) { const [f0, s, ph, v] = q[i], a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; continue; } B.pos[i * 3] = mx + Math.cos(ph) * 0.03 + 0.05 * a * Math.sin(ph); B.pos[i * 3 + 1] = my + a * 0.35 * v; B.pos[i * 3 + 2] = mz + Math.sin(ph) * 0.03; B.size[i] = s; B.alpha[i] = 0.9; }
    B.commit(); camera.fov = FOV(50); camera.position.set(1.15, 0.38, -0.05); camera.lookAt(0, 0.7, 0); camera.updateMatrixWorld(); } };
}
