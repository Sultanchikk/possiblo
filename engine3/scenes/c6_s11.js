// c6 s11: insert. A cracked yellow Helix helmet sinks past the lens, turning slowly; bubbles leak from the visor. Long lens, static.
import * as K from '/core/kit.js'; import { underFleet } from '/scenes/lib/c6/under.js'; import { helmet } from '/scenes/lib/c6/props.js'; import * as A from '/scenes/lib/c6/abyss.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const U = underFleet(E, { boats: false }); const D = U.W.R.D; const X = -6, Y = -12, Z = D / 2 + 40;
  const H = helmet(scene); const r = K.rnd(111); const NB = 80, B = addParticles(NB, { col: '#d6eef8', ring: true }), bb = Array.from({ length: NB }, () => [r(), (r() - 0.5) * 0.1, (r() - 0.5) * 0.1, 0.004 + r() * 0.01]);
  const mo = A.motes(E, 400, 2, 21); camera.fov = 22;
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = 63 + t; const hy = Y + 0.75 - t * 1.0;
    H.root.position.set(X, hy, Z); H.root.rotation.set(0.5 + t * 0.6, 2.6 + t * 0.9, 0.3);
    for (let i = 0; i < NB; i++) { const q = bb[i], a = (t * 1.2 + q[0]) % 1; B.pos[i * 3] = X + q[1] + Math.sin(a * 9 + i) * 0.02; B.pos[i * 3 + 1] = hy + 0.05 + a * 0.9; B.pos[i * 3 + 2] = Z + 0.1 + q[2]; B.size[i] = q[3]; B.alpha[i] = 0.8 * (1 - a); }
    B.commit();
    camera.position.set(X + 0.3, Y - 0.9, Z + 1.3); camera.lookAt(X, Y + 0.3, Z); camera.updateMatrixWorld(); U.W.sea.follow(camera); mo.update(t, [X, Y, Z + 1], [0, 0, 0], 1);
  } };
}
