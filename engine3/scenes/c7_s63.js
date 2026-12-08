// c7 s63: above water, wide, the most epic shot. Engines at full ahead, the white churn still boiling at the stern, but the ship slides
// backwards, bow pulled down toward the chain, the wake reversing along the hull. Slow crane up. Long metal moan. N15a at f15, N15b at f60.
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { BOW, churn, shipCrew } from '/scenes/lib/c7/shipF.js'; import { chain } from '/scenes/lib/c7/chain.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 150; const S = sea(E, { amp: 0.8 }); const ch = churn(E, 1800); const crew = await shipCrew(E, S.ship, [[3, 20, 0], [-4, 12, 0], [5, 0, 0], [-3, -8, 0]]);
  const r = K.rnd(63), NB = 900, BW = addParticles(NB, { col: '#e8f0f6' }), bq = []; for (let i = 0; i < NB; i++) bq.push([r(), r() * 2 - 1, r()]);
  let C = null;
  return { frames: N, update(f) {
    const t = f / FPS, back = Math.pow(Math.max(0, f - 10) / 140, 1.6) * 34; const dx = 5.4 - back;               // starts where s58 left it, then slides astern
    S.ship.root.position.x = SHIP[0] + dx; S.update(t, camera); S.ship.root.position.y = -0.3 * Math.min(1, back / 10); S.ship.root.rotation.z = -0.012 * Math.min(1, back / 8); ch(t, 1, dx);
    if (C) scene.remove(C.root); const hw = BOW.clone().add(new THREE.Vector3(dx, -0.5, 0)); C = chain(scene, hw, hw.clone().add(new THREE.Vector3(18, -14, 2)), { sag: 0.05, link: 0.75 });
    // the bow wave runs the wrong way: foam piles up against the bow's front, streaming back toward the stern along both sides... reversed
    for (let i = 0; i < NB; i++) { const [a, l, c] = bq[i], age = (t * 0.5 + a) % 1; const x = BOW.x + dx + 6 - age * 14 * Math.min(1, back / 4 + 0.2), z = BOW.z + l * (9 + age * 3);
      BW.pos.set([x, 0.6 + c * 0.8, z], i * 3); BW.size[i] = 0.4 + c * 0.6; BW.alpha[i] = 0.6 * (1 - age); } BW.commit();
    crew.forEach((w, i) => w.set({ lean: -0.35, armL: -1.4, armR: -1.4, elbL: -0.3, elbR: -0.3 }));
    const u = K.ease(f / (N - 1)); camera.fov = 48; camera.position.set(SHIP[0] + 70 - 8 * u, 8 + 26 * u, SHIP[2] + 52 - 6 * u); camera.lookAt(SHIP[0] + 10 + 8 * u, 2, SHIP[2] + 2);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
