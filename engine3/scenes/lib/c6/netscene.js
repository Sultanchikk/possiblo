// c6 net sequence (s16-s25) on one story clock T (seconds). Nalu stands at the +z edge of an electric net by the rail, facing the sea,
// holding the edge above his head; four warriors roll out under the raised edge and drop over the rail.
//  T  0-2  pinned (Nalu crouched under the net)      T 2-4   Nalu rises, lifts the edge          T 4-7  warriors roll out, drop over the rail
//  T 7-10  current hits again, hands shake           T 10-12 he sinks to his knees, still holding T 12-14 hands open, net slaps down
//  T 14-18 kneeling, eyes find the water, smile       T 18-20 falls forward, face down, arm toward the rail
import * as K from '/core/kit.js'; import { deck } from '/scenes/lib/c6/deck.js'; import * as F from '/scenes/lib/fleet.js'; import { tribesman } from '/scenes/lib/tribe.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const NX = -6;
const ez = K.ease, cl = x => Math.max(0, Math.min(1, x));
function mixP(a, b, u) { const P = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[n] || [0, 0, 0], y = b[n] || [0, 0, 0]; P[n] = x.map((v, i) => K.lerp(v, y[i], u)); } return P; }
export const POSE = {
  crouch: Object.assign({}, POSES.crouch, { shL: [-1.6, 0, 0.3], shR: [-1.6, 0, -0.3], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], head: [0.1, 0, 0] }),
  lift: Object.assign({}, POSES.stand, { shL: [-2.75, 0, 0.32], shR: [-2.75, 0, -0.32], elL: [-0.35, 0, 0], elR: [-0.35, 0, 0], wrL: [0.3, 0, 0], wrR: [0.3, 0, 0], spine: [-0.08, 0, 0], head: [0.05, 0, 0], hipL: [-0.1, 0, -0.08], hipR: [0.05, 0, 0.08], knL: [0.15, 0, 0], knR: [0.05, 0, 0] }),
  kneelLift: { shL: [-2.6, 0, 0.32], shR: [-2.6, 0, -0.32], elL: [-0.55, 0, 0], elR: [-0.55, 0, 0], wrL: [0.3, 0, 0], wrR: [0.3, 0, 0], spine: [0.05, 0, 0], hipL: [-0.2, 0, -0.12], hipR: [-0.2, 0, 0.12], knL: [1.75, 0, 0], knR: [1.75, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0], toeL: [0.7, 0, 0], toeR: [0.7, 0, 0], head: [0.1, 0, 0] },
  kneel: { shL: [0.15, 0, 0.12], shR: [0.15, 0, -0.12], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], spine: [0.25, 0, 0], chest: [0.1, 0, 0], hipL: [-0.25, 0, -0.12], hipR: [-0.25, 0, 0.12], knL: [1.75, 0, 0], knR: [1.75, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0], toeL: [0.7, 0, 0], toeR: [0.7, 0, 0], head: [0.2, 0, 0] },
  prone: Object.assign({}, POSES.stand, { shL: [-2.9, 0, 0.3], shR: [-0.2, 0, -0.1], elL: [-0.2, 0, 0], elR: [-0.3, 0, 0], head: [-0.4, 0.6, 0] }),
};
export function netScene(E, opts = {}) {
  const S = deck(E, { guards: opts.guards || [[-14, 24, 1.0], [-16, 25.5, 0.8]], exos: opts.exos || [[-13, 27, 1.2]] }); const DY = S.DY, RZ = S.rail;
  const nalu = tribesman(E.scene, 'nalu'); nalu.vein && nalu.vein(0.9);
  const W4 = opts.warriors === false ? [] : [-8.2, -7.1, -4.7, -3.6].map((x, i) => { const w = tribesman(E.scene, 'crowdM', { m: 0.95, w: 1.15, knife: true, necklace: 'teeth', scars: true, ropes: true, lod: false }); /* warriors: crowd build + Nalu's kit */ w.vein && w.vein(0.6); return { w, x, z0: 27.0 + (i % 2) * 1.3, t0: 4.0 + i * 0.7 }; });
  const N = F.net(E.scene, { w: 6.4, d: 5.2, cell: 0.2, seg: 64 });
  const hands = new THREE.Vector3(), hL = new THREE.Vector3(), hR = new THREE.Vector3();
  function state(T, f = 0, ov = {}) {
    // ---- Nalu
    const up = ez((T - 2) / 1.6), kneelU = ez((T - 10) / 1.8), open = ez((T - 12.2) / 0.5), fall = ov.fall ?? ez((T - 18) / 0.9);
    let P = mixP(POSE.crouch, POSE.lift, up); P = mixP(P, POSE.kneelLift, kneelU); P = mixP(P, POSE.kneel, open);
    const shake = T > 7 && T < 12.3 ? (T < 7.4 ? 1 : 0.45) * Math.sin(T * 90) : 0;                     // current hits at T = 7
    if (shake) for (const n of ['shL', 'shR', 'elL', 'elR']) P[n] = P[n].map((v, i) => v + (i === 0 ? shake * 0.04 : 0));
    nalu.set(P); nalu.root.position.set(NX, DY, 30.65); nalu.root.rotation.set(0, 0, 0); nalu.curl && nalu.curl('L', K.lerp(0.95, 0.15, open)); nalu.curl && nalu.curl('R', K.lerp(0.95, 0.2, open));
    if (fall > 0) { nalu.root.updateMatrixWorld(true); const kp = new THREE.Vector3(); nalu.J.knL.getWorldPosition(kp);
      nalu.root.rotation.x = fall * 1.5; nalu.set(Object.assign({}, P, { shL: [-2.6 * fall, 0, 0.2], shR: [0.4, 0, -0.3], hipL: [-0.25 * (1 - fall), 0, -0.1], hipR: [-0.25 * (1 - fall), 0, 0.1], knL: [1.75 * (1 - fall), 0, 0], knR: [1.75 * (1 - fall), 0, 0], spine: [0, 0, 0], head: [-0.3 * fall, 0.5 * fall, 0] })); }
    nalu.ground(DY); if (fall > 0) nalu.root.position.z = 30.65 + fall * 0.15;   // hand ends ~0.5 m short of the rail
    nalu.root.updateMatrixWorld(true); nalu.J.wrL.getWorldPosition(hL); nalu.J.wrR.getWorldPosition(hR); hands.copy(hL).add(hR).multiplyScalar(0.5);
    // ---- net: drape over bodies, edge (v = 1, the +z side) lifted around Nalu's hands until they open, then it slaps down
    const bodies = W4.map(q => q.w.root.position); const lift = open < 1 ? Math.max(0, hands.y - DY) * (1 - open) : 0;
    const drop = open > 0 && open < 1 ? Math.sin(open * Math.PI) * 0.15 : 0;
    N.setShape((u, v, x, z) => { const wx = NX + x, wz = 28.0 + z; let y = DY + 0.04;
      for (const b of bodies) { const d2 = (wx - b.x) ** 2 + (wz - b.z) ** 2; if (b.y < DY + 1) y = Math.max(y, DY + 0.32 * Math.exp(-d2 / 0.35)); }
      const e = Math.pow(v, 2.2), ax = Math.exp(-((wx - hands.x) ** 2) / 2.2);
      y = Math.max(y, DY + 0.04 + (lift * ax + 0.25 * lift * (1 - ax)) * e + drop * e);
      const zz = wz + (lift > 0 ? e * 0.25 * ax : 0); return [wx, y, zz]; });
    N.arcs(T, T < 2 ? 0.6 : T < 7 ? 0.55 : T < 7.5 ? 1 : T < 12.3 ? 0.65 : Math.max(0, 0.6 - (T - 12.3) * 0.6), 9);
    // ---- warriors: lie pinned, then roll out under the edge, under the rail and drop
    for (const q of W4) { const a = cl((T - q.t0) / 1.4), b = cl((T - q.t0 - 1.4) / 0.7); const z = K.lerp(q.z0, 33.6, ez(a)) + b * 0.8; let y = DY;
      if (b > 0) y = DY - b * b * 6; q.w.set(POSE.prone); q.w.root.position.set(q.x, y + 0.18, z); q.w.root.rotation.set(0, 0, 0);
      q.w.root.rotation.order = 'YXZ'; q.w.root.rotation.set(-Math.PI / 2 + a * Math.PI * 2 * 1.0, Math.PI / 2, 0); q.w.root.visible = b < 0.99; }
    return { up, kneelU, open, fall, hands };
  }
  return { S, DY, RZ, nalu, W4, N, state };
}
