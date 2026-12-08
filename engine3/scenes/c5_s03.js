// c5 s03 (0.8 s insert, flashback): 85 mm, static. The drone's claws snap open: hydraulic rams, scratched paint, the headlight flaring
// behind; the blue mouth soft behind it.
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import { drone } from '/scenes/lib/stubs/drone.js';   // PLACEHOLDER: switch to /scenes/lib/drone.js
 import * as DS from '/scenes/lib/c5/deepsea.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addHalos } = E; MO.look(E); MO.mouth(scene);
  const D = drone(scene); D.root.position.set(0.2, 0.1, 1.0); D.root.rotation.set(0.15, Math.PI - 0.5, 0); D.root.updateMatrixWorld(true);
  const Lw = new THREE.Vector3(); D.lamp.getWorldPosition(Lw); const sx = new THREE.Vector3(0.3, 0, 0).applyQuaternion(D.root.quaternion);
  const halo = addHalos([Lw.clone().sub(sx).toArray(), Lw.clone().add(sx).toArray()], { size: 0.5, minPx: 20, col: '#ffe27a', intensity: 1.6 });
  const SP = DS.specks(E, { n: 500, r: 2.5, col: '#b9d8e0' });
  camera.fov = 16;
  return { frames: 24, update(f) {
    const t = f / FPS; G.uTime.value = t; D.update(t);
    const o = f < 6 ? 0 : K.ease((f - 6) / 5); D.claws(o); D.root.updateMatrixWorld(true);
    const w = new THREE.Vector3(0, -0.38, 1.0).applyMatrix4(D.root.matrixWorld);   // claw point in drone space (re-check after the swap)
    G.uPL.value[0].copy(w).add(new THREE.Vector3(-0.4, 0.5, -0.6)); G.uPLc.value[0].set(K.hex('#cfe0ff')); G.uPLr.value[0] = 3; G.uNPL.value = 1;
    const sh = f >= 11 && f < 14 ? 0.004 : 0;
    camera.position.set(w.x - 1.1 + sh, w.y - 0.25, w.z - 2.6); camera.lookAt(w.x, w.y + 0.02, w.z); camera.updateMatrixWorld(); SP.update(t, w);
  } };
}
