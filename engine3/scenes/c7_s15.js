// c7 s15: close on Kirito's hand over Nalu's face, long lens, static. He closes Nalu's eyes with his palm. Rain only.
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { ccd } from '/scenes/lib/c7/ik.js'; import { FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera } = E, HP = A.HP; const N = 60, k = A.k;
  camera.fov = 26; camera.up.set(-0.25, 0.5, 1).normalize();
  const ry = k.root.rotation.y, fw = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
  return { frames: N, update(f) {
    const t = f / FPS, s = K.ease((f - 8) / 22), back = K.ease((f - 40) / 18);
    A.nPose({ neck: [-0.15, 0, 0], head: [0, 0, 0] }); A.n.face({ open: 0.06, blink: s > 0.8 ? 1 : 0, look: [0, 0] });
    A.kPose({ shL: [-1.0, 0, 0.1], elL: [-0.6, 0, 0] }); k.curl('L', 0.12, 0.2); ccd([k.J.shR, k.J.elR], k.J.wrR, new THREE.Vector3(HP.x - 0.02, HP.y - 0.1, HP.z + 0.02), 8);
    const T = new THREE.Vector3(HP.x + 0.0, HP.y + 0.26 - 0.1 * s + 0.12 * back, HP.z + 0.07); ccd([k.J.shL, k.J.elL], k.J.wrL, T, 10);
    A.say({ brow: 0.0, open: 0.7, lookY: -0.85 }, 0);
    camera.position.set(HP.x + 0.75, HP.y + 0.55, HP.z - 0.35); camera.lookAt(HP.x, HP.y + 0.04, HP.z + 0.02);
    A.D.update(t, camera);
  } };
}
