// c8 s11 (16.6-17.4 s, 24 f): insert, extreme close, 100 mm. A black hand presses ENTER (RESUME). 2-frame push on the press (f 12).
import * as K from '/core/kit.js'; import { laptopShot } from '/scenes/lib/c8/laptop_shot.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { placeBone } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const B = laptopShot(E); camera.fov = 26;
  const k = kirito(scene); const key = new THREE.Vector3(); B.keyEnter.getWorldPosition(key);
  return { frames: 24, update(f) { const t = f / 30; G.uTime.value = 116 + t; B.update(t); B.upload.update({ pct: 34, mode: 'paused', t: 0 });
    const press = f < 8 ? 0.05 * (1 - K.ease(f / 8)) : f < 12 ? 0 : f < 14 ? -0.004 : -0.004 + 0.02 * K.ease((f - 14) / 10);
    k.set(Object.assign({}, POSES.stand, { spine: [0.3, 0, 0], neck: [0.2, 0, 0], shL: [-1.05, 0, -0.25], elL: [-0.55, 0, 0], wrL: [0.0, 0, 0.35] })); k.curl('L', 0.55, 0.6);
    for (const n of ['idx0L', 'idx1L', 'idx2L']) k.J[n].rotation.set(0, 0, 0.12); k.root.rotation.y = 0.12; k.root.position.set(key.x, 0, key.z - 0.6); k.ground(0);
    placeBone(k, 'idxTL', key.clone().add(new THREE.Vector3(0, 0.008 + press, 0)));
    const sh = f >= 12 && f < 14 ? 0.006 : 0; camera.position.set(key.x - 0.22, key.y + 0.2 - sh, key.z - 0.05); camera.lookAt(key.x, key.y + 0.03, key.z + 0.02); camera.updateMatrixWorld(); } };
}
