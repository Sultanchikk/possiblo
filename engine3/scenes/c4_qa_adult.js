import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { adultKirito, UP } from '/scenes/lib/c4/hero4.js'; import { gait } from '/scenes/lib/c4/floor2.js'; import { megalodon } from '/scenes/lib/creatures.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const W = riseWorld(E, { level: 3, hero: adultKirito, keys: [[0, 'stand']] }); const S = megalodon(scene); S.root.position.set(-6, 5, -16); S.root.rotation.y = 0.4;
  const P = [UP.stand, UP.kneel, gait(1.0, 'run'), UP.fist];
  return { frames: 4, update(f) { W.update(0, 3); W.k.set(P[f]); W.k.ground(0); S.swim(3); S.jaw(0.3 * f);
    camera.fov = 40; camera.position.set(2.2, 1.2, 3.6); camera.lookAt(-0.6, 1.4, -2); camera.updateMatrixWorld(); } };
}
