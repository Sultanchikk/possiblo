// c6 s35 (replay F): extreme wide, high, a new angle on the crater (from the -z side, over the cage rows): the dented deck, fire, smoke;
// exosuits and guards small around it, frozen. Hands off to chunk 7. (hook s27 action, stretched to 75 frames)
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s27.js'; import * as F from '/scenes/lib/fleet.js'; import { CRATER } from '/scenes/lib/crater.js';
import { replay, exos, guards, yawTo } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const R = await replay(E, HS); const { x: CX, z: CZ } = CRATER;
  F.flagship(scene);
  const ring = (r, a) => [CX + Math.cos(a) * r, CZ + Math.sin(a) * r];
  exos(scene, [[...ring(14, -0.6)], [...ring(15, 2.2)], [...ring(13, 3.6)]].map(([x, z]) => [x, z, yawTo(x, z, CX, CZ)]));
  guards(scene, [0.3, 1.1, 1.6, 2.7, 4.2, 4.9, 5.5].map((a, i) => { const [x, z] = ring(11 + (i % 3) * 1.5, a); return [x, z, yawTo(x, z, CX, CZ)]; }));
  return { frames: 75, update(f) {
    R.H.update(f * 59 / 74);
    const u = K.ease(f / 74); camera.fov = 40; camera.updateProjectionMatrix();
    camera.position.set(CX + 30 - 3 * u, 32 + 38 - 2 * u, CZ - 44 + 2 * u); camera.lookAt(CX, 32 + 1, CZ); camera.updateMatrixWorld(); R.follow(camera);
  } };
}
