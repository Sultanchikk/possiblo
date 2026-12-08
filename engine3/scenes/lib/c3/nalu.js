// Chunk 3 block H (s87-s109): back in the cave at the pool edge, one warm lamp by them, Toa's mother by her own lamp behind.
// Kirito sits on the lip with his legs in the water; Nalu sits on his left (+x). Kirito's right fist hits the stone at his right (-x).
// edgeSet(E, sid, o) -> caveSet fields + {fist(a) 0 = resting, 1 = raised; HIT (where the fist lands), blood(v)}
import * as K from '/core/kit.js'; import { caveSet, POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export const NP = [EDGE[0] + 0.95, 0, EDGE[2] - 0.05];
export function edgeSet(E, sid, o = {}) {
  const S = caveSet(E, sid, Object.assign({ kid: 'edge', nalu: 'stand', mother: true, focus: [EDGE[0] + 0.4, 0, EDGE[2]] }, o));
  S.n.root.position.set(...NP); S.n.root.rotation.y = 0; S.n.set(POSES.sitEdge); seatAt(S.n, 0.0);
  S.k.wet && S.k.wet(1); S.n.wet && S.n.wet(1);
  const blood = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), K.toon('#5a0c0c', '#2a0505')); blood.rotation.x = -Math.PI / 2; blood.visible = false; E.scene.add(blood);
  const kp = (a, lean = 0) => Object.assign({}, KIDP.sitEdge, { spine: [0.15, 0, -0.25 * lean], shR: [0.1 - 0.7 * a, 0, -0.4 - 1.6 * a], elR: [-0.15 - 1.6 * a, 0, 0], head: [0.1, 0, 0] });
  S.fist = (a, lean = 1) => { S.k.set(kp(a, lean)); seatAt(S.k, 0.0); S.k.setHand('R', { curl: [1.4, 1.4, 1.4, 1.4], thumb: 1 }); };
  S.fist(0); E.scene.updateMatrixWorld(true); S.HIT = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); S.HIT.y = 0.012;
  blood.position.copy(S.HIT).add(new THREE.Vector3(-0.02, 0, 0.03));
  S.blood = v => { blood.visible = v > 0.01; blood.scale.setScalar(0.4 + 0.8 * v); };
  S.k.set(KIDP.sitEdge); seatAt(S.k, 0.0);
  return S;
}
