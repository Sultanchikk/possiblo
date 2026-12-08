// c7 s13: top-down on Nalu's face, long lens, very slow push-in. His eyes stay open on the sky; rain falls into them.
// Rain only. N1a at f8 ("Two hundred and eighty years."), N1b at f68 ("He spent the last forty seconds...").
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { FPS } from '/scenes/lib/c7/deck.js'; import { ccd } from '/scenes/lib/c7/ik.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera, addParticles } = E; const N = 170, HP = A.HP;
  // drops landing on the face: small splashes around the eyes and beard
  const r = K.rnd(4), NS = 60, SP = addParticles(NS, { col: '#dfe8f4', stretch: 1 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 0.3, (r() - 0.5) * 0.3, r(), r() * 6.28]);
  camera.fov = 22; camera.up.set(0, 0, 1); A.k.root.visible = false;   // his hand is under the head, out of this top-down view
  return { frames: N, update(f) {
    const t = f / FPS; A.nPose({ neck: [-0.15, 0, 0], head: [0.0, 0.0, 0] }); A.n.face({ open: 0.06, blink: 0, look: [0, 0], sad: 0.1 });
    A.say({ brow: 0.02, open: 0.8, lookY: -0.8 }, 0); ccd([A.k.J.shR, A.k.J.elR], A.k.J.wrR, new THREE.Vector3(HP.x - 0.02, HP.y - 0.1, HP.z + 0.02), 8);
    const d = 1.3 - 0.15 * K.ease(f / (N - 1)); camera.position.set(HP.x, HP.y + d, HP.z + 0.03); camera.lookAt(HP.x, HP.y, HP.z + 0.03);
    for (let i = 0; i < NS; i++) { const q = sp[i], a = (t * 2.2 + q[2]) % 1, rr = 0.004 + a * 0.02; SP.pos[i * 3] = HP.x + q[0] + Math.cos(q[3]) * rr; SP.pos[i * 3 + 1] = HP.y + 0.11 + a * (1 - a) * 0.04; SP.pos[i * 3 + 2] = HP.z + q[1] + Math.sin(q[3]) * rr;
      SP.size[i] = 0.0012; SP.alpha[i] = 0.4 * (1 - a); SP.vel[i * 3] = 0.02 * Math.cos(q[3]); SP.vel[i * 3 + 1] = 0.05 - 0.1 * a; SP.vel[i * 3 + 2] = 0.02 * Math.sin(q[3]); }
    SP.commit(); A.D.update(t, camera);
  } };
}
