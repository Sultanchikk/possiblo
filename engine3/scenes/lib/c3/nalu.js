// Chunk 3 block H (s87-s109): back in the cave at the pool edge, one warm lamp by them, Toa's mother by her own lamp behind.
// Kirito sits on the lip with his legs in the water; Nalu sits on his left (+x). Kirito's fist hits the stone on his outer side (-x; the kid rig's L bones are on that side).
// edgeSet(E, sid, o) -> caveSet fields + {fist(a) 0 = resting, 1 = raised; HIT (where the fist lands), blood(v)}
import * as K from '/core/kit.js'; import { caveSet, POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export const NP = [EDGE[0] + 0.95, 0, EDGE[2] - 0.05];
export function edgeSet(E, sid, o = {}) {
  const S = caveSet(E, sid, Object.assign({ kid: 'edge', nalu: 'stand', mother: true, focus: [EDGE[0] + 0.4, 0, EDGE[2]] }, o));
  S.n.root.position.set(...NP); S.n.root.rotation.y = 0; S.n.set(POSES.sitEdge); seatAt(S.n, 0.0);
  S.k.wet && S.k.wet(1); S.n.wet && S.n.wet(1);
  const bm = K.toon('#7a1010', '#300606', { mid: '#561010' }); const blood = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), bm); blood.scale.set(0.06, 0.018, 0.05); blood.visible = false; E.scene.add(blood);
  const kp = (a, lean = 0) => Object.assign({}, KIDP.sitEdge, { spine: [0.15, 0, -0.25 * lean], shL: [0.25 - 2.65 * a, 0, -0.18 - 0.4 * a], elL: [-0.15 - 0.7 * a, 0, 0], head: [0.1, 0, 0] });
  let LEAN = 1;
  S.fist = (a, lean = LEAN) => { S.k.set(kp(a, lean)); seatAt(S.k, 0.0); S.k.setHand('L', { curl: [1.4, 1.4, 1.4, 1.4], thumb: 1 }); };
  S.fist(0); E.scene.updateMatrixWorld(true); S.HIT = S.k.J.wrL.getWorldPosition(new THREE.Vector3()); S.HIT.y -= 0.045;                       // the fist rests on the lip slab
  blood.position.copy(S.HIT).add(new THREE.Vector3(-0.03, 0.0, 0.03));
  const kn = []; for (let i = 0; i < 3; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), bm); d.visible = false; E.scene.add(d); kn.push(d); }
  S.blood = v => { blood.visible = v > 0.01; const s = 0.4 + 0.8 * v; blood.scale.set(0.06 * s, 0.018, 0.05 * s);
    E.scene.updateMatrixWorld(true); const w = S.k.J.wrL.getWorldPosition(new THREE.Vector3()), e = S.k.J.elL.getWorldPosition(new THREE.Vector3()), dir = w.clone().sub(e).normalize();
    kn.forEach((d, i) => { d.visible = v > 0.2; d.position.copy(w).addScaledVector(dir, 0.055).add(new THREE.Vector3(0, 0, (i - 1) * 0.018)); }); };
  S.k.set(KIDP.sitEdge); seatAt(S.k, 0.0);
  return S;
}
/** aim a tribe figure's arm so its wrist lands as close as possible to target: grid search over shoulder x/z (elbow fixed) */
export function aim(p, L, target, base, el = -0.25) {
  const v = new THREE.Vector3(); let best = null, bd = 1e9;
  for (let x = -2.6; x <= 0.6; x += 0.15) for (let z = -2.2; z <= 2.2; z += 0.15) {
    p.set(Object.assign({}, base, { ['sh' + L]: [x, 0, z], ['el' + L]: [el, 0, 0] })); p.root.updateMatrixWorld(true); p.J['wr' + L].getWorldPosition(v);
    const d = v.distanceTo(target); if (d < bd) { bd = d; best = [x, z]; } }
  const pose = Object.assign({}, base, { ['sh' + L]: [best[0], 0, best[1]], ['el' + L]: [el, 0, 0] }); p.set(pose); p.root.updateMatrixWorld(true); return { pose, err: bd };
}
