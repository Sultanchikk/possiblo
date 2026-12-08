// c7 s53: wide from the stern, high. The water behind the flagship churns white; the ship starts to move away from the platform. Propellers.
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { STERN, churn } from '/scenes/lib/c7/shipF.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 50; const S = sea(E, { amp: 0.8 }); const ch = churn(E, 1800);
  return { frames: N, update(f) {
    const t = f / FPS, pw = K.ease(f / 20), dx = 0.15 * t * t * 3; S.ship.root.position.x = SHIP[0] + dx; S.update(t, camera); ch(t, pw, dx);
    camera.fov = 40; camera.position.set(STERN.x - 60 + 3 * t, 42, STERN.z + 46); camera.lookAt(STERN.x + 36, 0, STERN.z - 14); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
