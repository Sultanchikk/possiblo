// c7 s14: close on Kirito, low, long lens, static. He does not move. Level brows. N1c at f6 ("And the last ten on you.")
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera } = E, HP = A.HP, rain = lensRain(E, 50, 13); const N = 70; const kh = A.wp(A.k, 'head'); camera.fov = 26;
  return { frames: N, update(f) {
    const t = f / FPS; A.nPose({ neck: [-0.15, 0, 0], head: [0, 0, 0] }); A.n.face({ open: 0.06, blink: 0, look: [0, 0] });
    A.say({ brow: 0.0, open: (f > 40 && f < 44) ? 0.1 : 0.75, lookY: -0.8, lookX: 0.15 }, 0);
    const ry = A.k.root.rotation.y, fw = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)); camera.position.copy(kh).addScaledVector(fw, 1.35); camera.position.x += 0.12; camera.position.y = HP.y + 0.1; camera.lookAt(kh.x, kh.y - 0.12, kh.z);
    A.D.update(t, camera); rain(t, camera);
  } };
}
