// c6 s02: wide from below the ledge looking up the trench wall, wide lens, slow tilt up. Kirito crouched on the lip,
// small against the endless black shaft. (Chalk "8 KM" dashed line + arrow added in post: post/c6_post.py)
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { BEND } from '/scenes/c6_s01.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY } = E; A.setup(E); const M = A.mats(); const L = A.ledge(scene, M); K.flush(scene); L.crack([0.1, 0.7], [0.45, 1], 1.6, 1); L.glow.scale.set(0.8, 0.5, 1);
  SKY.top = K.hex('#123049');
  const k = kirito(scene); k.root.position.set(0, 0, 0.9); k.set(BEND); k.ground(0); k.curl('L', 0.8); k.curl('R', 0.8); k.face({ brow: 0, open: 0.2, lookY: 1 });
  const mo = A.motes(E, 900, 7, 12);
  camera.fov = 54;
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = 3 + t; const u = K.ease(f / 59);
    camera.position.set(2.4, -2.0, 6.8); camera.lookAt(0.2, K.lerp(1.3, 5.0, u), 0.4); camera.updateMatrixWorld();
    mo.update(t, [0.5, 0, 3], [0, 0, 0], 1);
  } };
}
