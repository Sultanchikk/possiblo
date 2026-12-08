// c7 s64: wide, silence beat. Only rain over the stopped ship; the churn has died; the chain hangs straight down from the bow. Rain only (1 s).
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { BOW } from '/scenes/lib/c7/shipF.js'; import { chain } from '/scenes/lib/c7/chain.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 30; const S = sea(E, { amp: 0.6 }); const dx = 5.4 - 34; S.ship.root.position.x = SHIP[0] + dx;
  const hw = BOW.clone().add(new THREE.Vector3(dx, -0.5, 0)); chain(scene, hw, hw.clone().add(new THREE.Vector3(6, -16, 1)), { sag: 0.05, link: 0.75 });
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t + 3, camera); S.ship.root.position.y = -0.3;
    camera.fov = 40; camera.position.set(SHIP[0] + dx + 75, 10, SHIP[2] + 60); camera.lookAt(SHIP[0] + dx + 5, 4, SHIP[2]); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
