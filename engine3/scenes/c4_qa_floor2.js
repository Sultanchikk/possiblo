// QA for lib/c4/floor2.js (not a film shot): f0 wide with the wreck; f1-4 run phases side; f5-6 heavy run with anchor
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry } from '/scenes/lib/c4/floor2.js'; import { anchor } from '/scenes/lib/c4/wreck.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k; const A2 = anchor(scene); const H = new THREE.Vector3();
  return { frames: 7, update(f) { W.update(2 + f * 0.1); const heavy = f >= 5, ph = f * 1.57;
    k.set(gait(ph, heavy ? 'heavy' : 'run')); k.root.position.set(0, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph);
    A2.root.visible = heavy; if (heavy) carry(A2, k);
    if (f === 0) { camera.fov = 45; camera.position.set(-2, 1.2, 6); camera.lookAt(3, 1, -8); }
    else { camera.fov = 35; camera.position.set(f === 6 ? 2.6 : 0, 0.7, f === 6 ? 2.6 : 3.6); camera.lookAt(0, 0.75, 0); }
    camera.updateMatrixWorld(); } };
}
