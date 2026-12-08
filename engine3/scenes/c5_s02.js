// c5 s02 (1.4 s, flashback): MS, low on the tunnel floor, 35 mm, tiny drift. Two tribe hunters kick past the camera, deeper into the
// tunnel, away from the drone's light at the mouth; bubbles trail. Focus: the nearer hunter.
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import { drone } from '/scenes/lib/stubs/drone.js';   // PLACEHOLDER: switch to /scenes/lib/drone.js
import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
 import { kick } from '/scenes/lib/c5/swim.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addHalos, addParticles } = E; MO.look(E); const T = MO.mouth(scene); const r = K.rnd(22);
  const D = drone(scene); D.claws(1); D.root.position.set(0.3, 0.2, 2.2); D.root.rotation.set(0.1, Math.PI, 0);
  D.root.updateMatrixWorld(true); const Lw = new THREE.Vector3(); D.lamp.getWorldPosition(Lw); const halo = addHalos([[Lw.x - 0.3, Lw.y, Lw.z], [Lw.x + 0.3, Lw.y, Lw.z]], { size: 0.6, minPx: 10, col: '#ffe27a', intensity: 1.4 });
  const H = [tribesman(scene, 'man'), tribesman(scene, 'man')];
  const NB = 260, B = addParticles(NB, { col: '#cfe6ee', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([i % 2, r(), (r() - 0.5) * 0.3, (r() - 0.5) * 0.3, 0.01 + r() * 0.025]);
  const SP = DS.specks(E, { n: 700, r: 6, col: '#b9d8e0' });
  camera.fov = 52;
  return { frames: 42, update(f) {
    const t = f / FPS; G.uTime.value = t; T.update(t); D.update(t);
    G.uPL.value[0].set(0.3, 0.2, 0.5); G.uPLc.value[0].set(K.hex('#ffd36a')); G.uPLr.value[0] = 8; G.uNPL.value = 1;
    const Z = [-0.5 - t * 3.6, 1.4 - t * 3.3];
    H.forEach((P, i) => { kick(P, t, { ph: i * 2 }); P.root.rotation.set(-Math.PI / 2, 0, 0);   // lies along -Z: head toward the cave
      P.root.position.set(i ? 1.3 : 0.4, i ? -0.6 : 0.6, Z[i]); P.root.updateMatrixWorld(true); });
    for (let i = 0; i < NB; i++) { const q = bq[i], P = H[q[0]], hp = new THREE.Vector3(); P.J.head.getWorldPosition(hp); const age = (q[1] + t) % 1;
      B.pos[i * 3] = hp.x + q[2]; B.pos[i * 3 + 1] = hp.y + 0.1 + age * 0.8; B.pos[i * 3 + 2] = hp.z + age * 2.2 + q[3]; B.size[i] = q[4]; B.alpha[i] = 0.8 * (1 - age); }
    B.commit();
    camera.position.set(-2.2 + 0.1 * t, -1.7, -3.4); camera.lookAt(1.2, 0.0, -1.2); camera.updateMatrixWorld(); SP.update(t, new THREE.Vector3(0, 0, -2));
  } };
}
