// c5 s13 (1.6 s): WS, the cave, eye level, 28 mm, slow push-in. Year 10, evening in the air pocket: lamps, families, Pipi (6)
// splashing at the pool edge. Chalk "YEAR 10. 1 MONTH LEFT" in post.
import * as K from '/core/kit.js';
import { cave } from '/scenes/lib/stubs/cave.js';   // PLACEHOLDER: switch to /scenes/lib/cave.js
import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
const { THREE } = K; const FPS = 30;
const SIT = { hipL: [-1.5, 0, 0.5], hipR: [-1.5, 0, -0.5], knL: [2.3, 0, 0], knR: [2.3, 0, 0], shL: [-0.4, 0, 0.1], shR: [-0.4, 0, -0.1], elL: [-1.0, 0, 0], elR: [-1.0, 0, 0] };
export async function build(E) {
  const { scene, camera, G } = E; const C = cave(E); const r = K.rnd(13);
  const people = [];
  for (const [kind, x, z, yaw, sit] of [['man', -6, -3.5, 0.6, 1], ['woman', -4.5, -4.2, 0.3, 1], ['kid', -5.2, -2.6, 2.5, 0], ['old_woman', 4.5, -4.5, -0.4, 1], ['woman', 7.6, -2.5, -0.9, 1],
    ['man', 2.5, -7.8, 0.1, 1], ['man', -1.2, -6.8, 0.2, 0], ['kid', 8.8, -0.8, -1.8, 0], ['woman', -9.5, 0.8, 1.2, 1], ['man', 10.2, 2.6, -1.4, 1]]) {
    const P = tribesman(scene, kind); P.root.rotation.y = yaw; P.root.position.set(x, 0, z); if (sit) P.set(SIT); P.ground(0); if (sit) P.root.position.y -= 0.35; people.push(P); }
  const pipi = tribesman(scene, 'pipi'); pipi.root.position.set(0.2, 0, 3.6); pipi.root.rotation.y = 2.6;
  camera.fov = 58;
  return { frames: 48, update(f) {
    const t = f / FPS; G.uTime.value = t; C.update(t);
    pipi.set({ spine: [0.5, 0, 0], shL: [-1.6 + Math.sin(t * 9) * 0.6, 0, 0.3], shR: [-1.6 - Math.sin(t * 9) * 0.6, 0, -0.3], hipL: [-1.3, 0, 0.3], hipR: [-1.3, 0, -0.3], knL: [2.2, 0, 0], knR: [2.2, 0, 0] }); pipi.ground(0); pipi.root.position.y -= 0.3;
    const p = K.ease(t / 1.6); camera.position.set(6.5 - 0.4 * p, 2.3, 9.0 - 0.9 * p); camera.lookAt(-1.0, 0.7, -2); camera.updateMatrixWorld();
  } };
}
