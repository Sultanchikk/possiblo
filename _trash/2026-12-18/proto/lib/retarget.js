// Mocap (2D profile joints from mocap.mjs) -> pose of our 2D rig (hero() in proto/boxing/scene.html).
// The rig: height ~1, feet on y = 0, faces +x; torso 0.29 (hip -> neck), thigh 0.218 + shin 0.215, upper arm 0.16 + forearm 0.15.
// Joints are scaled limb by limb, so joint ANGLES come from the real person while lengths are the rig's:
//   hip height   = mocap hip height x (rig leg / mocap leg)
//   lean         = horizontal neck offset / torso length (the rig shifts the neck by lean x 0.29)
//   feet         = hip + (ankle - hip) x (rig leg / mocap leg)
//   hands        = rig shoulder + (wrist - shoulder) x (rig arm / mocap arm)
//   headTilt     = angle of neck -> head top from vertical
// Side mapping: the rig's "F" limbs are the ones further BACK (x smaller), "B" the ones further forward; pass sides once per clip.
const RIG = { torso: 0.29, leg: 0.218 + 0.215, arm: 0.16 + 0.15 };
const dst = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function mocapSides(frames) {   // which mocap side is the rig's back ("F") arm and back foot
  let ax = 0, fx = 0; for (const f of frames) { ax += f.shL[0] - f.shR[0]; fx += f.anL[0] - f.anR[0]; }
  return { armF: ax < 0 ? 'L' : 'R', armB: ax < 0 ? 'R' : 'L', footF: fx < 0 ? 'L' : 'R', footB: fx < 0 ? 'R' : 'L' };
}
function mocapScale(frames) {
  const med = a => a.sort((x, y) => x - y)[a.length >> 1];
  const leg = med(frames.map(f => dst(f.hipL, f.knL) + dst(f.knL, f.anL))), arm = med(frames.map(f => dst(f.shL, f.elL) + dst(f.elL, f.wrL)));
  const torso = med(frames.map(f => dst(f.hip, f.neck)));
  return { leg: RIG.leg / leg, arm: RIG.arm / arm, torso: RIG.torso / torso };
}
// frame f -> rig pose fields {hip, lean, footF, footB, handF, handB, headTilt}
function retarget(f, sides, k, opt = {}) {
  const hipY = f.hip[1] * k.leg * (opt.hipK ?? 1.0);
  const hip = P(0, hipY);
  const lean = (f.neck[0] - f.hip[0]) / Math.max(1e-3, Math.abs(f.neck[1] - f.hip[1]));
  const neck = P(hip.x + lean * 0.29, hip.y - 0.29);
  const foot = s => P((f['an' + s][0] - f.hip[0]) * k.leg, Math.min(0, (f['an' + s][1]) * k.leg * 0.5));
  const sh = s => s === sides.armF ? P(neck.x - 0.07, neck.y + 0.028) : P(neck.x + 0.064, neck.y + 0.032);
  const hand = s => { const q = sh(s); return P(q.x + (f['wr' + s][0] - f['sh' + s][0]) * k.arm, q.y + (f['wr' + s][1] - f['sh' + s][1]) * k.arm); };
  const tilt = Math.atan2(f.headTop[0] - f.neck[0], -(f.headTop[1] - f.neck[1])) * 0.8;
  const out = { hip, lean, footF: foot(sides.footF), footB: foot(sides.footB), headTilt: tilt };
  return fitLegs(Object.assign(out, { handF: hand(sides.armF), handB: hand(sides.armB) }));
}
// blend two rig poses (for mixing mocap with hand keys)
function mixPose(a, b, u) { const L = (x, y) => x + (y - x) * u, LP = (p, q) => P(L(p.x, q.x), L(p.y, q.y));
  return Object.assign({}, a, { hip: LP(a.hip, b.hip), lean: L(a.lean, b.lean), footF: LP(a.footF, b.footF), footB: LP(a.footB, b.footB), handF: LP(a.handF, b.handF), handB: LP(a.handB, b.handB), headTilt: L(a.headTilt ?? 0, b.headTilt ?? 0) }); }
// Lower the hips until both feet are within 97 % of the leg (hip joints and ankles exactly as the rig places them).
// Keeps knees bent like a real fighter's and makes a locked or detached leg impossible.
function fitLegs(p, maxK = 0.97, handsFollow = true) {   // handsFollow=false: hand-keyed targets stay where the animator put them
  const L = (0.218 + 0.215) * maxK;
  const need = (hx, hy, f) => { const dx = f.x - hx, ay = f.y - 0.028; const r2 = L * L - dx * dx; return r2 <= 0 ? null : ay - Math.sqrt(r2); };
  let y = p.hip.y; const yF = need(p.hip.x - 0.03, 0, p.footF), yB = need(p.hip.x + 0.026, 0, p.footB);
  for (const yy of [yF, yB != null ? yB + 0.004 : null]) if (yy != null && y < yy) y = yy;
  if (y === p.hip.y) return p; if (!handsFollow) return Object.assign({}, p, { hip: P(p.hip.x, y) }); const dy = y - p.hip.y;   // the whole upper body (and the hands it holds up) sinks with the hips
  return Object.assign({}, p, { hip: P(p.hip.x, y), handF: P(p.handF.x, p.handF.y + dy), handB: P(p.handB.x, p.handB.y + dy) });
}
