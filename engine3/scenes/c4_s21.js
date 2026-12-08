// c4 s21 — WIN 1 anticipation, DAY 121. ECU at sand level, 50 mm, frozen: music stops; silt hangs for 9 frames,
// then his fingers dig into the sand. Light: cold key, teal glow low right.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { pushOver } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const HW = new THREE.Vector3();
  W.update(40, { press: 0.8, t: 3.0, over: pushOver(0, { shake: 0 }) }); W.k.J.wrL.getWorldPosition(HW);
  return { frames: 18, update(f) {
    const u = K.ease((f - 9) / 8), t = 3.0 + (f < 9 ? 0 : (f - 9) / 30);           // first 9 frames: total stillness (time frozen)
    W.update(40, { press: 0.8 + 0.2 * u, t, over: pushOver(0, { shake: 0 }) }); W.k.curl('L', 0.15 + 0.85 * u); W.k.vein(0.5 + 0.5 * u);
    camera.fov = 30; camera.position.set(HW.x + 0.5, 0.07, HW.z + 0.45); camera.lookAt(HW.x - 0.05, 0.03, HW.z); camera.updateMatrixWorld();
  } };
}
