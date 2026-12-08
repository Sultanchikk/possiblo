// c4 s121 — WS, black, 50 mm, static. One light: Biscuit's glowing eye in the dark, following him down.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { megalodon } from '/scenes/lib/creatures.js'; import { onShark } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const B = bottom(E, { hero: null }); E.G.uSunI.value = 0.0; const S = megalodon(scene); const A = { S };
  const eye = E.addHalos([[0, 0, 0]], { size: 0.5, minPx: 6, col: '#ffc46a', intensity: 1.2 }), eye2 = E.addHalos([[0, 0, 0]], { size: 2.5, minPx: 10, col: '#ff9a40', intensity: 0.25 });
  return { frames: 42, update(f) { const t = 300 + f / 30; B.update(t);
    S.root.position.set(-3, 7 - f * 0.02, -21); S.root.rotation.set(0, 0.5, -0.15, 'YXZ'); S.swim(t * 0.4, 0.3); S.root.updateMatrixWorld(true);
    const e = onShark(A, 0.405, 0.022, 0.057); eye.position.copy(e); eye2.position.copy(e); eye.material.uniforms.uI.value = 1.2 * (f < 4 ? f / 4 : 1);
    camera.fov = FOV(50); camera.position.set(1.5, 1.2, 6); camera.lookAt(e.x * 0.6, e.y * 0.7, e.z * 0.6); camera.updateMatrixWorld(); } };
}
