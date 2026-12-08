// c4 s26 — MWS, same set-up as s24, 24 mm, static. Base plate for the CHALK "STAND-UP TIME: 4 MONTHS" (post/c4_chalk.py).
// He stands, still breathing hard, fist down; the jellyfish has drifted off to the right.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { jelly } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene, addHalos } = E; const J = jelly(scene, { r: 0.22 });
  const W = riseWorld(E, { level: 0, keys: [[0, 'stand']], jelly: J });
  const hal = addHalos([[0, 0, 0]], { size: 1.4, minPx: 20, col: '#7ff0e0', intensity: 0.55 });
  return { frames: 48, update(f) {
    const t = 8 + f / 30; W.update(60, t); const br = 0.02 * Math.sin(t * 3.4); W.k.J.chest.rotation.x += br; W.k.curl('R', 0.6); W.k.curl('L', 0.4); W.k.face({ open: 0.35 + 0.25 * Math.abs(Math.sin(t * 3.4)) });
    J.g.position.set(0.55 + f / 47 * 0.15, 1.9 + 0.05 * Math.sin(t * 2.6), -0.8); hal.position.copy(J.g.position);
    camera.fov = 2 * Math.atan(12 / 24) * 180 / Math.PI; camera.position.set(0.15, 0.1, 1.9); camera.lookAt(0, 0.85, -0.1); camera.updateMatrixWorld();
  } };
}
