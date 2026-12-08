// c7 s58: above water, wide. The ship stops dead mid-lurch: the bow dips, the crew are thrown against the rails. Shake.
// Chain groan, engines over-revving.
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { BOW, STERN, churn, shipCrew } from '/scenes/lib/c7/shipF.js'; import { chain } from '/scenes/lib/c7/chain.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 60; const S = sea(E, { amp: 0.8 }); const ch = churn(E, 1500); const crew = await shipCrew(E, S.ship, [[3, 20, 0], [-4, 12, 0], [5, 0, 0], [-3, -8, 0], [2, 32, 0]]);
  const C = chain(scene, BOW.clone().add(new THREE.Vector3(6, 0, 0)), BOW.clone().add(new THREE.Vector3(26, -12, 3)), { sag: 0.1, link: 0.7 });
  return { frames: N, update(f) {
    const t = f / FPS, jolt = f < 4 ? 0 : Math.exp(-(f - 4) * 0.12); S.ship.root.position.x = SHIP[0] + 6 - (f < 4 ? 0 : 0.6 * (1 - Math.exp(-(f - 4) * 0.3)));
    S.ship.root.rotation.z = -0.03 * jolt * Math.cos((f - 4) * 0.5); S.update(t, camera); S.ship.root.position.y = 0; ch(t, 1, 6);
    crew.forEach((w, i) => w.set({ lean: f < 4 ? 0 : 0.45 * Math.min(1, (f - 4) / 4), armL: -1.4, armR: -1.2, elbL: -0.3, elbR: -0.3, legL: 0.2 }));
    const sh = f >= 4 && f < 30 ? (K.rnd(f)() - 0.5) * 0.6 * jolt : 0;
    camera.fov = 44; camera.position.set(SHIP[0] + 52 + sh, 20 + sh, SHIP[2] + 48); camera.lookAt(SHIP[0] + 30, 4, SHIP[2]); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
