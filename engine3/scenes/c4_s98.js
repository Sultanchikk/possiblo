// c4 s98 — WS, outside, side, 50 mm, static. He squirts out through a gill slit in a puff of water.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, addParticles } = E; const A = abyss(E, {}); const k = A.k; const S = A.S; const g = new THREE.Group(); E.scene.add(g); g.add(k.root);
  const N = 900, P = addParticles(N, { col: '#cfe9ff', col2: '#7fa6c8', soft: 0.95 }), r = K.rnd(98), q = []; for (let i = 0; i < N; i++) q.push([r() * 1.5 + 0.3, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9, 0.008 + r() * 0.02, r()]);
  const G0 = new THREE.Vector3(), OUT = 20;
  return { frames: 54, update(f) { const t = 140 + f / 30; A.update(t); const sx = -2 + f * 0.05; A.sharkAt([sx, 3.2, -4], 0, t * 0.7, { amp: 0.5 });
    S.root.updateMatrixWorld(true); G0.set(0.2, 0.0, 0.055).multiplyScalar(18).applyMatrix4(S.root.matrixWorld);   // a gill slit on the near flank
    const a = Math.max(0, f - OUT) / 30; k.set(Object.assign({}, UP.stand, { shL: [-2.6, 0, -0.4], shR: [-2.4, 0, 0.5], hipL: [0.3, 0, 0], knL: [0.6, 0, 0] })); k.root.rotation.set(0, 0, 0);
    g.position.copy(G0).add(new THREE.Vector3(-0.3 * a, -0.4 * a, 0.2 + 3.2 * a * (1 - 0.35 * a))); g.rotation.set(1.3 + a * 2.5, 0.3, a * 1.5); k.root.position.set(0, -0.9, 0); g.visible = f >= OUT;
    k.face({ open: 1, mouth: 0.6 });
    for (let i = 0; i < N; i++) { const [sp, dy, dz, s, d] = q[i], b = Math.max(0, f - OUT + 2 - d * 3) / 30; P.pos[i * 3] = G0.x + dy * b * 2; P.pos[i * 3 + 1] = G0.y + dz * b * 1.6; P.pos[i * 3 + 2] = G0.z + 0.1 + sp * b * 3 * (1 - 0.3 * b); P.size[i] = s * (1 + b * 2); P.alpha[i] = f >= OUT - 2 ? Math.max(0, 0.45 - b * 0.25) : 0; }
    P.commit(); camera.fov = FOV(50); camera.position.set(G0.x + 0.5, G0.y + 0.4, G0.z + 9); camera.lookAt(G0.x, G0.y - 0.3, G0.z + 0.5); camera.updateMatrixWorld(); } };
}
