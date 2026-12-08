// QA (not a shot): megalodon from above / below / side, squid from above
import * as K from '/core/kit.js'; import { megalodon, squid } from '/scenes/lib/creatures.js'; import { look, lights } from '/scenes/lib/c4/deep4.js';
export async function build(E) {
  const { camera, scene } = E; look(E, 1); E.G.uFogEnd.value = 200; lights(E, [[[0, 10, 6], '#9fd2e0', 40], [[0, -10, 0], '#6f8fa0', 30]]);
  const M = megalodon(scene); const Q = squid(scene, { len: 6 }); Q.root.position.set(0, 0, -40);
  return { frames: 4, update(f) { M.swim(0.3); M.jaw(0); Q.arms(0.3); camera.fov = 40;
    if (f === 0) { camera.position.set(0, 30, 0.01); camera.lookAt(0, 0, 0); }
    if (f === 1) { camera.position.set(0, -30, 0.01); camera.lookAt(0, 0, 0); }
    if (f === 2) { camera.position.set(2, 2, 26); camera.lookAt(0, 0, 0); }
    if (f === 3) { camera.position.set(0, 14, -40.01); camera.lookAt(0, 0, -40); }
    camera.updateMatrixWorld(); } };
}
