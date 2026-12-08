// c6 s13: above water, extreme wide, high angle through rain; slight crane down. The flagship deck: rows of cages, three yellow
// exosuits 3 m tall, guards small; other ships' lamps on the horizon. Rain, wind, hydraulics. N7 "Twelve ships. Twenty-two cages full."
import * as K from '/core/kit.js'; import { deck } from '/scenes/lib/c6/deck.js'; import * as F from '/scenes/lib/fleet.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; const S = deck(E); const DY = S.DY;
  camera.fov = 42;
  return { frames: 90, update(f) {
    const t = f / FPS; G.uTime.value = 70 + t; const u = K.ease(f / 89);
    S.exos[0].set(F.exoWalk(t * 3.2, 0.8)); S.exos[0].root.position.set(12 + t * 0.35, DY, -27 + t * 0.8);
    camera.position.set(-6 + 2 * u, DY + 17 - 4 * u, -48 + 3 * u); camera.lookAt(14, DY - 1, -20); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
