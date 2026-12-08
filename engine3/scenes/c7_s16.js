// c7 s16: low angle (knee height) behind him, wide lens, slow crane up with him. He stands up. Out of the smoke behind the crater,
// three yellow exosuits stomp toward him, small at first. Sound: hydraulics, heavy steps.
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { kKneel, lensRain, FPS } from '/scenes/lib/c7/deck.js'; import { exoWalk } from '/scenes/lib/c7/poses.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E, { suits: [[-9.0, 23.2, 0.25], [-5.0, 22.6, 0.1], [-12.5, 24.0, 0.4]] }), { camera } = E, k = A.k, HP = A.HP, DY = A.DY, rain = lensRain(E, 60, 17);
  const N = 75; camera.fov = 54; const K0 = k.root.position.clone();
  const S0 = A.D.suits.map(s => s.root.position.clone());
  return { frames: N, update(f) {
    const t = f / FPS, u = K.ease((f - 6) / 40);
    A.nPose({ neck: [-0.15, 0, 0], head: [0, 0, 0] }); A.n.face({ open: 0.06, blink: 1 });
    // he rises and turns toward the suits (-z)
    const P = kKneel(1 - u, 0); k.set(P); k.curl('L', 0.6); k.curl('R', 0.6); k.root.position.copy(K0); k.root.rotation.y = K.lerp(Math.PI / 2 + 0.25, 0.35, u);   // stands facing the rail and Nalu, back to the suits k.ground(DY);
    A.say({ brow: K.lerp(0.02, 0.12, u), open: 0.8, lookY: -0.5 }, 0); k.vein(0.2 + 0.4 * u);
    A.D.suits.forEach((s, i) => { const v = 0.9; s.root.position.copy(S0[i]); s.root.position.z += v * t; s.set(exoWalk(t * 4.2 + i * 1.7, 1)); });
    const kp = A.wp(k, 'hips'); camera.position.set(kp.x + 1.5, DY + 0.3 + 0.25 * u, kp.z + 1.05); camera.lookAt(kp.x - 0.9, DY + 1.4 + 0.45 * u, kp.z - 5);
    A.D.update(t, camera); rain(t, camera);
  } };
}
