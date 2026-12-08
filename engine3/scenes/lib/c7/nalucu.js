// c7 Nalu close-ups (s06, s08, s09, s10): one builder, per-shot camera distance, lip clip and expression.
//   naluCU(E, {N, clip, at, dist, fov, side, smile(f), blink(f), push}) -> scene module result
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export function naluCU(E, o) {
  const A = sceneA(E), { camera } = E, HP = A.HP, rain = lensRain(E, 40, 3);
  const env = o.clip ? LIPS7[o.clip] : [];
  // camera above Kirito's shoulder side, looking down at Nalu's face (Kirito's point of view, a little off-axis)
  const kh = A.wp(A.k, 'head'), dir = kh.clone().sub(HP).normalize();
  camera.fov = o.fov || 24; camera.up.set(-0.25, 0.35, 1).normalize();   // Nalu lies with his head toward +z: keep his forehead up in frame
  return { frames: o.N, update(f) {
    const t = f / FPS, br = 0.5 + 0.5 * Math.sin(t * 2.0);
    const lip = env[f - (o.at || 0)] || 0;
    A.nPose({ chest: [-0.02 * br, 0, 0], neck: [-0.3, -0.3, 0], head: [-0.1 + 0.02 * Math.sin(t * 1.3), -0.6, 0] });
    A.n.face({ open: Math.min(0.55, lip * 0.6), blink: o.blink ? o.blink(f) : 0.25, look: [-0.35, 0.45], smile: o.smile ? o.smile(f) : 0, sad: o.sad ?? 0.3, brow: 0.2 });
    A.say({ brow: 0.03, open: 0.8, lookY: -0.7, lookX: 0.2 }, 0);
    const d = (o.dist || 0.9) * (1 - (o.push ?? 0.08) * K.ease(f / (o.N - 1)));
    const side = new THREE.Vector3(0, 1, 0).cross(dir).normalize().multiplyScalar(o.side ?? 0.18);
    camera.position.copy(HP).addScaledVector(dir, d).add(side); camera.position.y += 0.05; camera.lookAt(HP.x, HP.y + 0.02, HP.z);
    A.D.update(t, camera); rain(t, camera);
  } };
}
