// c6 s14: medium, high angle over a cage row from outside the rail, long lens, slow drift. An exosuit stomps past along the cages,
// hydraulic arms flexing, steam from its joints; two guards with rifles follow, small. Heavy steps, hydraulic hiss.
import * as K from '/core/kit.js'; import { deck } from '/scenes/lib/c6/deck.js'; import * as F from '/scenes/lib/fleet.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = deck(E, { exos: [[0, -31.6, Math.PI / 2]], guards: [[-3, -31.4, Math.PI / 2], [-4.4, -31.9, Math.PI / 2]] }); const DY = S.DY; const ex = S.exos[0];
  const r = K.rnd(141), NS = 160, ST = addParticles(NS, { col: '#d8dee6', soft: 0.9 }), st = Array.from({ length: NS }, () => [r(), (r() - 0.5) * 0.3, (r() - 0.5) * 0.3, 0.06 + r() * 0.1, Math.floor(r() * 2)]);
  camera.fov = 30;
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = 75 + t; const x = 0.5 + t * 1.6;
    ex.set(F.exoWalk(t * 4.5 + 1, 1)); ex.root.position.set(x, DY, -31.6); ex.J.shL.rotation.x += Math.sin(t * 3) * 0.15; ex.J.elR.rotation.x -= 0.3 + Math.sin(t * 2.3) * 0.2;
    S.guards.forEach((g, i) => { const gx = x - 2.6 - i * 1.3, ph = t * 7 + i * 2; g.root.position.set(gx, DY, -31.4 - i * 0.5); const sw = Math.sin(ph); g.set({ armL: -0.9, armR: -0.6, elbL: -1.3, elbR: -1.4, legL: 0.4 * sw, legR: -0.4 * sw }); });
    const jp = new THREE.Vector3();
    for (let i = 0; i < NS; i++) { const q = st[i], a = (t * 1.5 + q[0]) % 1; (q[4] ? ex.J.knL : ex.J.shR).getWorldPosition(jp); ST.pos[i * 3] = jp.x + q[1] - a * 0.6; ST.pos[i * 3 + 1] = jp.y + a * 1.2; ST.pos[i * 3 + 2] = jp.z + q[2];
      ST.size[i] = q[3] * (1 + a * 2); ST.alpha[i] = 0.35 * (1 - a); }
    ST.commit();
    camera.position.set(4 + t * 0.5, DY + 7.5, -42); camera.lookAt(2.5 + t * 0.7, DY + 0.8, -30); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
