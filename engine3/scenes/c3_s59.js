// c3 s59 (3.4 s): extreme close insert on two small hands, long lens, static. The tribe grip: fingers lock, squeeze twice,
// pull apart slowly, fingertips last. The boys sit side by side at the pool edge; both arms are aimed (aim) at a point between them,
// so their bodies stay apart. M5 "It means: I'll come back for you."
import * as K from '/core/kit.js'; import { caveSet, POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { aim } from '/scenes/lib/c3/nalu.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's59', { kid: 'edge', toa: 'edge', focus: [EDGE[0] + 0.4, 0, EDGE[2]] }); E.scene.updateMatrixWorld(true);
  const a = S.k.J.chest.getWorldPosition(new THREE.Vector3()), b = S.t.J.chest.getWorldPosition(new THREE.Vector3());
  const M = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -0.08, 0.22));                          // in front of and between them
  const best = (p, base, tgt) => { const l = aim(p, 'L', tgt, base), r = aim(p, 'R', tgt, base); return l.err < r.err ? Object.assign(l, { L: 'L' }) : Object.assign(r, { L: 'R' }); };
  const kn = best(S.k, KIDP.sitEdge, M.clone().add(new THREE.Vector3(-0.035, 0, 0))), tn = best(S.t, POSES.sitEdge, M.clone().add(new THREE.Vector3(0.035, 0, 0)));
  const kf = aim(S.k, kn.L, M.clone().add(new THREE.Vector3(-0.16, -0.08, -0.05)), KIDP.sitEdge).pose, tf = aim(S.t, tn.L, M.clone().add(new THREE.Vector3(0.16, -0.08, -0.05)), POSES.sitEdge).pose;
  const mix = (x, y, u) => { const o = {}; for (const k in x) o[k] = Array.isArray(x[k]) ? x[k].map((v, i) => v + ((y[k] || x[k])[i] - v) * u) : x[k]; return o; };
  return { frames: 102, update(f) {
    const sq = (f > 22 && f < 34) || (f > 40 && f < 52) ? 1 : 0;                                    // two squeezes
    const apart = K.ease(Math.min(1, Math.max(0, (f - 62) / 36)));
    const c = f < 10 ? 0.3 + 0.07 * f : Math.max(0.2, 1 - 0.8 * apart);
    S.k.set(mix(kn.pose, kf, apart * 0.7)); S.t.set(mix(tn.pose, tf, apart * 0.7));
    S.k.setHand(kn.L, { curl: [c + 0.2 * sq, c + 0.2 * sq, c + 0.2 * sq, c + 0.2 * sq], thumb: 0.5 + 0.4 * c }); S.t.curl(tn.L, Math.min(1.2, c + 0.2 * sq));
    S.update(f, { k: { lookX: 0.6 }, t: { look: [-0.6, 0] } });
    S.cam([M.x - 0.1, M.y + 0.12, M.z + 0.85], [M.x, M.y - 0.02, M.z - 0.02], 16, [M.x, 0, M.z]);
  } };
}
