// c3 s59 (3.4 s): extreme close insert on two small hands, long lens, static. The tribe grip: fingers lock, squeeze twice,
// pull apart slowly, fingertips last. Toa's right hand meets Kirito's left between them at the pool edge. M5 "It means: I'll come back for you."
import * as K from '/core/kit.js'; import { caveSet, POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's59', { kid: 'edge', toa: 'edge', focus: [EDGE[0] + 0.4, 0, EDGE[2]] });
  const T0 = S.t.root.position.clone(), v = new THREE.Vector3(), w = new THREE.Vector3();
  const pose = (reach, curl) => {
    S.k.set(Object.assign({}, KIDP.sitEdge, { shL: [-0.7 * reach, 0, -0.9 * reach - 0.1], elL: [-0.35 * reach, 0, 0] })); seatAt(S.k, 0.0);
    S.k.setHand('L', { curl: [curl, curl, curl, curl], thumb: 0.4 + 0.5 * curl });
    S.t.set(Object.assign({}, POSES.sitEdge, { shR: [-0.7 * reach, 0, -0.9 * reach - 0.15], elR: [-0.35 * reach, 0, 0] })); S.t.root.position.copy(T0); seatAt(S.t, 0.0); S.t.curl('R', curl);
    E.scene.updateMatrixWorld(true); S.k.J.wrL.getWorldPosition(v); S.t.J.wrR.getWorldPosition(w);
    return { kw: v.clone(), tw: w.clone() };
  };
  let P = pose(1, 1); const meet = P.kw.clone().add(new THREE.Vector3(0.06, 0, 0)); const dT = meet.clone().sub(P.tw); T0.add(dT);   // slide Toa so the hands lock
  return { frames: 102, update(f) {
    const sq = (f > 22 && f < 34) || (f > 40 && f < 52) ? 1.2 : 1.0;                       // two squeezes
    const apart = K.ease(Math.min(1, Math.max(0, (f - 62) / 34)));
    P = pose(1 - 0.12 * apart, Math.max(0.15, (f < 10 ? 0.3 + 0.07 * f : 1) * sq * (1 - 0.8 * apart)));
    S.update(f, { k: { lookX: 0.6 }, t: { look: [-0.6, 0] } });
    const c = meet.clone().lerp(P.kw.clone().add(P.tw).multiplyScalar(0.5), 0.6); S.cam([c.x - 0.35, c.y + 0.3, c.z + 1.1], [c.x, c.y, c.z], 11, [c.x, 0, c.z]);
  } };
}
