// c7 s40: underwater, wide, looking up. A huge dark shape rises fast at the boat hulls. Rising rumble.
import * as K from '/core/kit.js'; import { under, FPS } from '/scenes/lib/c7/under.js'; import { megalodon } from '/scenes/lib/c7/beasts.js';   // c4 lib/creatures.js via the c7 axis adapter
const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 40; const U = under(E, { depth: 4.5, beamI: 0.6 }); U.k.root.visible = false; camera.fov = 62;
  const m = megalodon(scene); const dk = K.toon('#1c2a34', '#05090c'), dkb = K.toon('#2c3a44', '#080c10'); m.root.traverse(o => { if (o.isMesh) o.material = o.material === m.M.belly ? dkb : dk; });
  const tgt = U.boats[0].root.position.clone(), A = tgt.clone().add(new THREE.Vector3(-4, -34, -10)), D = tgt.clone().sub(A).normalize();
  m.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), D);
  return { frames: N, update(f) {
    const t = f / FPS, p = Math.pow(f / (N - 1), 1.4) * 0.78; m.root.position.copy(A).lerp(tgt, p); m.swim(t * 3); m.jaw(K.ease((f - 20) / 15) * 0.6);
    if (f % 3 === 0) U.emit(m.head.getWorldPosition(new THREE.Vector3()), 6, 0.05, 1.5);
    camera.position.set(tgt.x + 14, tgt.y - 15, tgt.z - 6); camera.lookAt(tgt.x - 1, tgt.y - 5, tgt.z + 1);
    U.update(t, camera);
  } };
}
