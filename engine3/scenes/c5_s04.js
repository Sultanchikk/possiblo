// c5 s04 (1.8 s, flashback): WS from the mouth's lip looking straight up the trench wall, 24 mm, static. The claw has the slower
// hunter by the ankle; the drone hauls him up into the dark, his arms flailing, its light shrinking.
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import * as DS from '/scenes/lib/c5/deepsea.js';
import { drone } from '/scenes/lib/stubs/drone.js';   // PLACEHOLDER: switch to /scenes/lib/drone.js
import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY, addHalos, addParticles } = E; MO.look(E); MO.mouth(scene); const r = K.rnd(4);
  Object.assign(SKY, { top: K.hex('#0c2a3e'), hor: K.hex('#1c5470') }); G.uSunI.value = 0.35;
  const D = drone(scene); D.claws(0.1); const H = tribesman(scene, 'man');
  const halo = addHalos([[0, 0, 0]], { size: 0.9, minPx: 10, col: '#ffe27a', intensity: 1.5 });
  const NB = 200, B = addParticles(NB, { col: '#cfe6ee', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([r(), (r() - 0.5) * 0.6, (r() - 0.5) * 0.6, 0.012 + r() * 0.03]);
  const SP = DS.specks(E, { n: 800, r: 8, col: '#b9d8e0' });
  camera.fov = 62;
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = t; D.update(t);
    const y = 3.2 + t * 2.0 + t * t * 1.6;
    D.root.position.set(0.6 + Math.sin(t * 2) * 0.1, y, 2.6); D.root.rotation.set(Math.PI / 2 - 0.25, 0.4, 0); D.root.updateMatrixWorld(true);
    const claw = new THREE.Vector3(0, -0.38, 1.1).applyMatrix4(D.root.matrixWorld);
    const fl = Math.sin(t * 9), fl2 = Math.sin(t * 7 + 1);
    H.set({ shL: [-2.2 + fl * 0.6, 0, 0.6], shR: [-2.0 - fl2 * 0.6, 0, -0.7], elL: [-0.6, 0, 0], elR: [-0.9, 0, 0], hipL: [0.1, 0, 0], hipR: [-0.6 + fl * 0.3, 0, -0.2], knR: [1.0, 0, 0], spine: [0.2 * fl2, 0, 0] });
    H.root.rotation.set(Math.PI, 0.4, 0.15 * fl); H.root.position.set(0, 0, 0); H.root.updateMatrixWorld(true);
    const an = new THREE.Vector3(); H.J.anL.getWorldPosition(an); H.root.position.copy(claw).sub(an); H.root.updateMatrixWorld(true);
    const L = new THREE.Vector3(); D.lamp.getWorldPosition(L); halo.geometry.attributes.position.setXYZ(0, L.x, L.y, L.z); halo.geometry.attributes.position.needsUpdate = true;
    G.uPL.value[0].copy(L).add(new THREE.Vector3(0, -1.2, 0.4)); G.uPLc.value[0].set(K.hex('#ffd36a')); G.uPLr.value[0] = 6; G.uNPL.value = 1;
    const hd = new THREE.Vector3(); H.J.head.getWorldPosition(hd);
    for (let i = 0; i < NB; i++) { const q = bq[i], age = (q[0] + t * 1.5) % 1; B.pos[i * 3] = hd.x + q[1] * (1 + age); B.pos[i * 3 + 1] = hd.y - 0.3 + age * 1.5; B.pos[i * 3 + 2] = hd.z + q[2]; B.size[i] = q[3]; B.alpha[i] = 0.8 * (1 - age); }
    B.commit();
    camera.position.set(-0.9, -0.8, 5.4); camera.lookAt(0.4, y - 1.3, 2.6); camera.updateMatrixWorld(); SP.update(t, new THREE.Vector3(0, 3, 3));
  } };
}
