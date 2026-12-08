// c4 s24 — WIN 1. Extreme low, 20 mm, slow push-in: he stands, wobbling. A glowing jellyfish drifts behind his
// head like a halo. He raises one fist. Sound: tiny triumphant sting.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { jelly } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene, addHalos } = E; const J = jelly(scene, { r: 0.22 });
  const W = riseWorld(E, { level: 0, keys: [[0, 'squat'], [20, 'stand'], [34, 'stand'], [52, 'fist']], jelly: J });
  const hal = addHalos([[0, 0, 0]], { size: 1.4, minPx: 20, col: '#7ff0e0', intensity: 0.55 });
  return { frames: 69, update(f) {
    const t = 4 + f / 30; W.update(f, t);
    const w = 0.04 * Math.sin(t * 5.1) * (1 - K.ease((f - 30) / 30)); W.k.root.rotation.z = w; W.k.root.rotation.x = 0.5 * w; W.k.curl('R', f > 34 ? 1 : 0.4); W.k.face({ brow: 0, open: 1 });
    J.g.position.set(-0.9 + f / 68 * 0.8, 1.95 + 0.05 * Math.sin(t * 2.6), -0.7); hal.position.copy(J.g.position);
    const u = K.ease(f / 68); camera.fov = 60; camera.position.set(0.15, 0.08, 1.35 - 0.2 * u); camera.lookAt(0, 0.95, -0.1); camera.updateMatrixWorld();
  } };
}
