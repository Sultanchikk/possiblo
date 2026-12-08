// c5 s01 (2.0 s, flashback year 4): WS from inside the flooded cave tunnel looking out at the mouth, low, 24 mm, static.
// A Helix drone (c3 lib/drone.js) hovers in the opening, claws open, its headlight sweeping the tunnel; silt drifts in the beam.
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import { drone } from '/scenes/lib/stubs/drone.js';   // PLACEHOLDER: switch to /scenes/lib/drone.js
 import * as DS from '/scenes/lib/c5/deepsea.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addHalos, addBeams } = E; MO.look(E); const T = MO.mouth(scene);
  const D = drone(scene); D.claws(1);
  const halo = addHalos([[0, 0, 0], [0, 0, 0]], { size: 0.6, minPx: 10, col: '#ffe27a', intensity: 1.4 });
  const beam = addBeams([{ from: [0, 0, 0], to: [0, 0, -1], r0: 0.12, r1: 2.6 }], { col: '#ffe29a', intensity: 0.35 });
  const SP = DS.specks(E, { n: 900, r: 7, col: '#b9d8e0' });
  camera.fov = 56;
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = t; T.update(t);
    D.root.position.set(0.4 + Math.sin(t * 1.1) * 0.15, 0.3 + Math.sin(t * 1.7) * 0.08, 1.8); D.root.rotation.set(0.12 + Math.sin(t * 0.9) * 0.05, Math.PI + 0.55 * Math.sin(t * 1.4 - 0.9), 0); D.update(t); D.root.updateMatrixWorld(true);
    const Lc = new THREE.Vector3(); D.lamp.getWorldPosition(Lc); const sx = new THREE.Vector3(0.3, 0, 0).applyQuaternion(D.root.quaternion); halo.geometry.attributes.position.setXYZ(0, Lc.x - sx.x, Lc.y - sx.y, Lc.z - sx.z); halo.geometry.attributes.position.setXYZ(1, Lc.x + sx.x, Lc.y + sx.y, Lc.z + sx.z); halo.geometry.attributes.position.needsUpdate = true;
    const dir = new THREE.Vector3(0, 0, 1).applyQuaternion(D.root.quaternion); const bm = beam.grp.children[0], A = Lc, B = Lc.clone().addScaledVector(dir, 12);
    bm.scale.set(1, 12 / 1, 1); bm.position.copy(A).add(B).multiplyScalar(0.5); bm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), A.clone().sub(B).normalize());
    G.uPL.value[0].copy(Lc).addScaledVector(dir, 1.5); G.uPLc.value[0].set(K.hex('#ffd36a')); G.uPLr.value[0] = 9; G.uNPL.value = 1;
    camera.position.set(-0.7, -1.3, -5.2); camera.lookAt(0.3, 0.1, 2); camera.updateMatrixWorld(); SP.update(t, new THREE.Vector3(0, 0, -3));
  } };
}
