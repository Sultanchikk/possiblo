// c3 s43 (1.6 s): medium at water level, normal lens, static. A boy pops up out of the pool and drops a fish in his lap.
// Sound: splash, wet slap. M1 "The first friend you make down here is Toa. He's ten, like you."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's43', { kid: 'edge', toa: 'water', focus: EDGE }); const fish = fishMesh(); E.scene.add(fish); const T0 = S.t.root.position.clone();
  return { frames: 48, update(f) {
    const a = K.ease(Math.min(1, f / 10)); S.t.root.position.set(T0.x, T0.y - 0.6 * (1 - a), T0.z); S.t.set(Object.assign({}, POSES.stand, { shL: [-1.9 + 0.6 * Math.min(1, Math.max(0, (f - 14) / 10)), 0, 0.3], elL: [-0.3, 0, 0] }));
    E.scene.updateMatrixWorld(true); const hand = S.t.J.wrL.getWorldPosition(new THREE.Vector3()); const lap = S.k.J.hips.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.12, 0.2));
    const d = Math.min(1, Math.max(0, (f - 22) / 8)); fish.position.lerpVectors(hand, lap, d); fish.position.y += Math.sin(d * Math.PI) * 0.15; fish.rotation.set(0, 0.4 + d, 0); S.C.ripple(Math.min(1, f / 30));
    S.update(f, { t: { smile: 0.8 }, k: { wide: 0.4, lookX: 0.3, lookY: -0.3 } }); S.cam([EDGE[0] + 2.2, WATER_Y + 0.45, EDGE[2] + 1.1], [EDGE[0] + 0.3, 0.15, EDGE[2] + 0.45], 44, EDGE);
  } };
}
