// c3 s02 (2.0 s): wide, high angle down the walkway, slow tilt following them. Two men in black carry the boy to the rail;
// one holds him under one arm like a parcel. Sound: boots on steel grating.
import * as K from '/core/kit.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; import { guardMats, guard, walk, kiritoKid, KP } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = night(E); const M = guardMats(); const DY = DROP[1] + 0.5;
  const A = guard(scene, M), B = guard(scene, M); const k = kiritoKid(scene); k.set(KP.carried); k.face({ brow: 0.2, open: 0.9 });
  const kh = new THREE.Group(); A.root.add(kh); kh.position.set(-0.36, 1.02, 0); kh.add(k.root); k.root.rotation.x = Math.PI / 2 - 0.15; k.root.position.set(0, 0, -0.62); k.root.scale.setScalar(0.78 / 1);
  camera.fov = 26; const C0 = new THREE.Vector3(-4, DY + 10, DROP[2] - 9), T0 = new THREE.Vector3(-10, DY + 0.8, DROP[2] - 3.5), T1 = new THREE.Vector3(-15, DY + 0.8, DROP[2] - 2.6);
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = t + 46;
    const xa = -9.5 - t * 1.4; A.root.position.set(xa, DY, DROP[2] - 3.3); B.root.position.set(xa + 1.4, DY, DROP[2] - 2.4);
    for (const [w, ph] of [[A, 0], [B, 1.9]]) { w.root.rotation.y = -Math.PI / 2; }
    A.set(walk(t * 7, { armL: -0.15, elbL: -1.3 })); B.set(walk(t * 7 + 1.9, { head: -0.4 }));
    camera.position.copy(C0); camera.lookAt(new THREE.Vector3().lerpVectors(T0, T1, K.ease(f / 59))); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
