// c3 s09 (0.6 s): extreme close on his eyes, low, frozen: anticipation, nothing moves but one drip. (Built on the s07 set.)
// c3 s07 (2.8 s): close on the boy, low (camera at the guard's hip), normal lens, slow push-in. Under the arm, he will not look away:
// head up at the guard. Wet skin, lamp catchlights. K1 "You were in my house. I saw you." (Kirito's mouth is fixed in his design.)
import * as K from '/core/kit.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; import { guardMats, guard, kiritoKid, KP } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = night(E); const M = guardMats(); const DY = DROP[1] + 0.5;
  const A = guard(scene, M); A.root.position.set(DROP[0] + 0.6, DY, DROP[2] - 1.0); A.root.rotation.y = -Math.PI / 2; A.set({ armL: -0.15, elbL: -1.3, head: 0.5, headX: 0.2 });
  const k = kiritoKid(scene); k.set(Object.assign({}, KP.carried, { neck: [-0.75, 0, 0], head: [-0.55, 0.25, 0] }));
  const kh = new THREE.Group(); A.root.add(kh); kh.position.set(-0.36, 1.02, 0); kh.add(k.root); k.root.rotation.x = Math.PI / 2 - 0.15; k.root.position.set(0, 0, -0.62);
  scene.updateMatrixWorld(true); const H = k.J.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.05, 0));
  G.uPL.value[6].set(H.x - 1.2, H.y + 2.5, H.z - 1.5); G.uPLc.value[6].set(K.hex('#e6eeff')); G.uPLr.value[6] = 5; G.uPL.value[7].set(H.x + 1.5, H.y + 0.6, H.z + 1.2); G.uPLc.value[7].set(K.hex('#ffd59a')); G.uPLr.value[7] = 3.5; G.uNPL.value = 8;
  camera.fov = 11; const NS = 1, Dp = E.addParticles(1, { col: '#cfe0ff', soft: 0.4 }); const dir = new THREE.Vector3(-1.0, -0.3, -0.25).normalize();
  return { frames: 18, update(f) { const t = f / 30; G.uTime.value = t + 53;
    k.face({ open: 1, wide: 0.35, lookX: 0.35, lookY: 0.55 });
    camera.position.copy(H).addScaledVector(dir, 1.0); camera.lookAt(H.x, H.y + 0.09, H.z); const a = f / 18; Dp.pos[0] = H.x - 0.12; Dp.pos[1] = H.y + 0.06 - a * a * 0.12; Dp.pos[2] = H.z - 0.04; Dp.size[0] = 0.012; Dp.alpha[0] = 0.9; Dp.commit(); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
