// c4 s22 — WIN 1. Extreme low, almost under him, 20 mm, slow tilt up, slow-mo: shaking, he pushes up onto
// hands and knees, then to his knees; sand pours off his back like a curtain. Sound: strained breath, heartbeat.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js';
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 0, keys: [[0, 'all4'], [24, 'all4'], [56, 'kneel']], curtain: { f0: 0, f1: 50 } });
  return { frames: 60, update(f) {
    W.update(f, f / 30 * 0.5); const sh = 0.012 * Math.sin(f * 1.9) * (1 - f / 60);
    W.k.J.spine.rotation.z += sh; W.k.face({ brow: 0, open: 0.45 + 0.4 * K.ease(f / 59) }); W.k.vein(0.8);
    const u = K.ease(f / 59); camera.fov = 64; camera.position.set(1.05, 0.07, 0.75); camera.lookAt(-0.05, 0.4 + 0.2 * u, -0.1); camera.updateMatrixWorld();
  } };
}
