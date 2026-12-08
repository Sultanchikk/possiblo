// c4 s99 — WS, static. The shark swims off. Kirito tumbles, dazed, in a slimy cloud.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const A = abyss(E, {}); const k = A.k; const g = new THREE.Group(); E.scene.add(g); g.add(k.root);
  const N = 700, P = addParticles(N, { col: '#9fbf8a', col2: '#40583a', soft: 1.0 }), r = K.rnd(99), q = []; for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 1.6, (r() - 0.5) * 1.6, (r() - 0.5) * 1.6, 0.02 + r() * 0.06, r() * 6]);
  return { frames: 114, update(f) { const t = 150 + f / 30; A.update(t); A.sharkAt([6 + f * 0.16, 4.5, -9 - f * 0.06], 0.3, t * 0.7, { amp: 0.9 });
    k.set(Object.assign({}, UP.stand, { shL: [-0.8, 0, -0.9], shR: [-0.5, 0, 1.1], elL: [-0.6, 0, 0], hipL: [-0.4, 0, -0.2], knL: [0.7, 0, 0], neck: [0.3, 0, 0.2] })); k.root.position.set(0, -0.95, 0);
    const c = new THREE.Vector3(-0.5 - f * 0.004, 1.9 - f * 0.006, 0); g.position.copy(c); g.rotation.set(0.6 + f * 0.012, f * 0.01, 1.2 + f * 0.02); k.face({ open: 0.55, lookX: 0.6 * Math.sin(t * 2.3), lookY: 0.5 * Math.cos(t * 1.9) });
    for (let i = 0; i < N; i++) { const [x, y, z, s, ph] = q[i]; const e = 1 + f / 60; P.pos[i * 3] = c.x + x * e + 0.1 * Math.sin(t + ph); P.pos[i * 3 + 1] = c.y + y * e * 0.8; P.pos[i * 3 + 2] = c.z + z * e; P.size[i] = s * e; P.alpha[i] = 0.18 / e; }
    P.commit(); camera.fov = 40; camera.position.set(2.0, 1.6, 7.5); camera.lookAt(1.5, 2.4, -2); camera.updateMatrixWorld(); } };
}
