// QA turntable for lib/creatures.js (not a film shot): ?v=0 shark side, 1 shark front 3/4 jaw open, 2 squid
import * as K from '/core/kit.js'; import { megalodon, squid } from '/scenes/lib/creatures.js'; import { look, lights } from '/scenes/lib/c4/deep4.js';
export async function build(E) {
  const { camera, scene } = E; look(E, 1); lights(E, [[[0, 8, 6], '#9fd2e0', 30]]);
  const M = megalodon(scene); const Q = squid(scene); Q.root.position.set(0, -2, -30);
  return { frames: 90, update(f) { const t = f / 30, v = Math.floor(f / 30), u = (f % 30) / 30;
    M.swim(t); M.jaw(v === 1 ? 0.2 + 0.8 * u : 0); Q.arms(t, ['trail', 'spread', 'curl'][Math.floor(u * 3)]); M.root.visible = v < 2; Q.root.visible = v === 2;
    if (v === 0) { camera.fov = 35; camera.position.set(0, 1, 22); camera.lookAt(0, 0, 0); }
    if (v === 1) { camera.fov = 35; camera.position.set(16, 0, 9); camera.lookAt(6.5, -0.4, 0); }
    if (v === 2) { camera.fov = 40; camera.position.set(-2, 1, -20); camera.lookAt(-2, -2, -30); }
    camera.updateMatrixWorld(); } };
}
