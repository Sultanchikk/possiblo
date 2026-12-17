// yuna_poses: Yuna's c01 pose keys (kneeling family) for characters/yuna.js. Include after yuna.js.
// Every helper returns a KP pose (Yuna's home frame, Kirito units, see YU_KNEEL in yuna.js) for a.kneel = [[t, KP, ease], ...];
// world inputs are converted with yuLocal(a, w), so call the helpers after the scene has placed her (a.root, HOME[a.id]).
//   yunaSeiza(e)                         hips on heels, hands resting palm-down on the thighs, head level
//   yunaChinFists(e)                     kneeling, elbows on the thighs, chin resting on both fists
//   yunaWhisper(a, earW, headW, e)       knee-walks in (caller keys the walk) and leans ~35°, her mouth by a world point (Kirito's left ear),
//                                        her right hand cupped by her mouth (e.cup = 'L' to swap); headW = his head centre (gives the side)
//   yunaHug(a, KJ, e)                    high kneel behind a seated person, arms over his shoulders crossing on his chest, her right cheek on the
//                                        left side of his head; KJ = his WORLD joints { shL, shR, neck, hc, hip } (+ optional headR, his head radius)
//   yunaChalk(a, Pw, dirW, u, e)         her right hand with a chalk stub draws a short stroke on the floor at Pw along dirW (u = 0..1 progress);
//                                        yunaChalkTip(a) = world tip of the stub (for the line), yunaChalkStub(a) builds the stub once
//   yunaTilt(KP, deg = 5)                the pleased head tilt (to her right), added to any pose
//   yunaKneeWalk(t0, A, B, steps, dt)    keys that knee-walk from pose A to pose B, one knee at a time (the planted knee stays put)
//   yunaHold(t0, KP, dur)                a held key pair with a breath-size settle (never a dead hold)
//   kiritoSeat417(J, e)                  STUDY STAND-IN: crosses the legs of a rig pose seated on the floor (actor417 has no sitting pose);
//                                        the lead's c01 Kirito uses its own seated build; keys for it: KIRITO_SEAT_KEY
// Timing (MODULE_RULES §3): use 'back' (overshoot) or 'out' eases between these keys, 'snap' for the hug close; never 'lin'.

function yuLocal(a, w) {   // world point -> Yuna's home frame (root position, scale and home yaw removed)
  a.root.updateMatrixWorld(true); const v = a.root.worldToLocal(w.clone()), [home, yaw] = HOME[a.id];
  return v.sub(home).applyMatrix4(Rz(-yaw));
}
const yuDeep = kp => JSON.parse(JSON.stringify(kp));
function yunaSeiza(e = {}) {
  return Object.assign(yuDeep(YU_KNEEL), { KL: [.37, .095], KR: [.37, -.095], rise: 0, lean: .04, hp: .05,
    LH: [.23, .105, .215], RH: [.23, -.105, .215], poleL: [-.6, .5, -.4], poleR: [-.6, -.5, -.4], prL: -1.45, prR: -1.45, cL: .25, cR: .25, wfL: .25, wfR: .25 }, e);
}
function yunaChinFists(e = {}) {
  return Object.assign(yunaSeiza(), { lean: .92, hp: -.42, hr: 0, rise: .05,
    LH: [.5, .05, .5], RH: [.51, -.05, .505], poleL: [.1, .3, -1], poleR: [.1, -.3, -1], cL: 1, cR: 1, prL: 1.35, prR: 1.35, wfL: -.35, wfR: -.35 }, e);
}
function yunaTilt(kp, deg = 5) { return Object.assign(yuDeep(kp), { hr: (kp.hr || 0) - deg * Math.PI / 180 }); }
// the hip offset of a kneeling pose: hc - hip for given lean / yaw / head angles (same matrices as yunaKneelJ)
function yuHeadOffset(kp, yaw0) {
  const Y = Rz(yaw0 + kp.yaw), Mc = mul(Y, Rz(kp.twist), Ry(kp.lean), Rx(kp.roll)), Mh = mul(Mc, Rz(kp.hyw - kp.twist * .6), Ry(kp.hp - kp.lean * .45), Rx(kp.hr));
  return ap(Mc, 0, 0, DIM.torso).add(ap(Mc, .015, 0, DIM.neck)).add(ap(Mh, 0, 0, R_HEAD * .93));
}
// place a kneeling pose so her head centre lands on a local point Tl: solve the hip, then the knees (inverse of yunaKneelJ)
function yuPlaceHead(a, kp, Tl) {
  const yaw0 = HOME[a.id][1];
  for (let it = 0; it < 12; it++) {
    const hip = Tl.clone().sub(yuHeadOffset(kp, 0)), rise = (hip.z - .05 - .215) / .24;
    kp.rise = clamp(rise, 0, 1.05);
    if (rise > 1.05) kp.lean -= .05; else if (rise < 0) kp.lean += .05; else break;
  }
  const hip = Tl.clone().sub(yuHeadOffset(kp, 0)), hjz = .215 + .24 * kp.rise, hh = Math.sqrt(Math.max(DIM.th * DIM.th - (hjz - .058) ** 2, 1e-4));
  const Y = Rz(kp.yaw), f = ap(Y, 1, 0, 0), sd = ap(Y, 0, 1, 0), mid = V3(hip.x, hip.y, 0).addScaledVector(f, hh * .97);
  kp.KL = [mid.x + sd.x * .095, mid.y + sd.y * .095]; kp.KR = [mid.x - sd.x * .095, mid.y - sd.y * .095];
  kp._hip = [hip.x, hip.y, hip.z]; void yaw0; return kp;
}
// a hand target in the hip-ground body frame from a local point (for LH / RH) and the world-target blend (wL / wR)
function yuWorldHand(a, kp, s, w, weight = 1) { const l = yuLocal(a, w); kp['w' + s] = [l.x, l.y, l.z, weight]; return kp; }
function yunaWhisper(a, earW, headW, e = {}) {
  const kp = Object.assign(yunaSeiza(), { lean: .61, hp: -.18, rise: .2, cL: .3, cR: .45 }, e), cup = e.cup || 'R';
  const away = earW.clone().sub(headW); away.z = 0; d0(away);
  const ear = yuLocal(a, earW), aw = yuLocal(a, earW.clone().add(away)).sub(ear); aw.z = 0; d0(aw);
  const T = ear.clone().addScaledVector(aw, .22).add(V3(.0, 0, -.01));
  const look = d0(ear.clone().sub(T)).add(V3(.75, 0, 0)); const psi = Math.atan2(look.y, look.x);   // between his cheek and the lens side (+x)
  kp.yaw = psi * .35; kp.hyw = psi * .65; kp.roll = 0;
  yuPlaceHead(a, kp, T);
  // the cupped hand: wrist below and beside her mouth, palm toward his ear; the other hand braced on her thigh
  const Yb = Rz(kp.yaw), face = ap(Rz(kp.yaw + kp.hyw), 1, 0, 0), right = ap(Rz(kp.yaw + kp.hyw), 0, -1, 0).multiplyScalar(cup === 'R' ? 1 : -1);
  const mouth = T.clone().addScaledVector(face, .15).add(V3(0, 0, -.085));
  const wr = mouth.clone().addScaledVector(right, .065).addScaledVector(face, -.02).add(V3(0, 0, -.075));
  kp['w' + cup] = [wr.x, wr.y, wr.z, 1]; kp['c' + cup] = .55; kp['pr' + cup] = cup === 'R' ? -.6 : -.6; kp['wf' + cup] = -.4;
  kp['pole' + cup] = [-.2, cup === 'R' ? .3 : -.3, -1];   // the elbow tucks down behind her, never toward him
  const o = cup === 'R' ? 'L' : 'R', hip = V3(...kp._hip), so = o === 'L' ? 1 : -1;
  const th = hip.clone().add(ap(Yb, .26, so * .1, 0)); th.z = .2;
  kp['w' + o] = [th.x, th.y, th.z, 1]; kp['pr' + o] = -1.45; kp['c' + o] = .25;
  delete kp._hip; return kp;
}
function yunaHug(a, KJ, e = {}) {
  const kp = Object.assign(yunaSeiza(), { lean: .8, roll: -.2, twist: -.35, hp: -.3, hr: .45, rise: .9 }, e);
  const left = KJ.shL.clone().sub(KJ.shR); left.z = 0; d0(left); const fw = left.clone().cross(V3(0, 0, 1)).normalize(), up = V3(0, 0, 1);
  const hR = KJ.headR ?? R_HEAD;
  const Tw = KJ.hc.clone().addScaledVector(left, hR + YU.HY * a.scale * .98).addScaledVector(fw, .0).addScaledVector(up, -.03);
  const T = yuLocal(a, Tw), fl = yuLocal(a, KJ.hc.clone().add(fw)).sub(yuLocal(a, KJ.hc)); kp.yaw = Math.atan2(fl.y, fl.x) - .12; kp.hyw = .05;
  yuPlaceHead(a, kp, T);
  // wrists cross on his chest: her left hand to his right chest, her right hand to his left chest (left arm on top)
    // the forearms cross in an X on his chest: the right one runs down from his left shoulder to his sternum, the left one comes up from
  // outside his left arm and lies over it, the hand on his left chest
  yuWorldHand(a, kp, 'R', KJ.neck.clone().addScaledVector(fw, .15).addScaledVector(left, .0).addScaledVector(up, -.2));
  yuWorldHand(a, kp, 'L', KJ.neck.clone().addScaledVector(fw, .18).addScaledVector(left, .1).addScaledVector(up, -.07));
  kp.poleR = [-.2, -.3, 1]; kp.poleL = [0, .7, -.4]; kp.cL = .35; kp.cR = .35; kp.prL = -1.1; kp.prR = -1.1; kp.wfL = 0; kp.wfR = 0;
  delete kp._hip; return kp;
}
function yunaChalk(a, Pw, dirW, u = 1, e = {}) {
  const len = e.len ?? .12, d = dirW.clone(); d.z = 0; d0(d);
  const tip = Pw.clone().addScaledVector(d, (u - .5) * len); tip.z = 0;
  const tl = yuLocal(a, tip);
  // place her so the point is reachable: hips ~.5 behind and a little left of the tip, lean down to it
  const kp = Object.assign(yunaSeiza(), { lean: .82, hp: -.15, rise: .1, hyw: -.12, cR: .7, ixR: .6, prR: -.4, wfR: .6, poleR: [-.2, -1, .1] }, e);
  const hip = V3(tl.x - .5, tl.y + .14, 0), hjz = .215 + .24 * kp.rise, hh = Math.sqrt(DIM.th * DIM.th - (hjz - .058) ** 2) * .97;
  kp.KL = [hip.x + hh, hip.y + .095]; kp.KR = [hip.x + hh, hip.y - .095];
  kp.wR = [tl.x - .02, tl.y + .015, .085, 1];   // wrist above the tip; the stub bridges wrist -> floor
  kp.LH = [.26, .14, .2]; kp.prL = -1.45; kp.cL = .3;
  return kp;
}
function yunaChalkStub(a) {
  if (a.o.chalk) return a.o.chalk;
  const m = M(geo(...capsuleGeo(.05, .0075, .007, 10, 3)), cel417('#f4f1ea', '#a9a49a', null, .2), anime.outline * .4);
  a.root.add(m); a.o.chalk = m; return m;
}
function yunaChalkPose(a) {   // call after tkPose: the stub from between thumb and index to the floor
  const o = a.o, J = a.J; if (!o.chalk) return null;
  const grip = o.f1bR.position.clone().lerp(o.th2R.position, .5), h = grip.clone().sub(J.wrR); h.z = 0;
  const tipL = V3(grip.x, grip.y, .004).addScaledVector(h, .35);
  segPlace(o.chalk, tipL, grip); a._chalkTip = tipL; return tipL;
}
function yunaChalkTip(a) { return a._chalkTip ? a.root.localToWorld(a._chalkTip.clone()) : null; }
function yunaKneeWalk(t0, A, B, steps = 2, dt = .32) {
  const K = []; let kl = A.KL.slice(), kr = A.KR.slice();
  for (let i = 0; i < steps; i++) { const f0 = i / steps, f1 = (i + 1) / steps, moveL = i % 2 === 0, mixp = f => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((x, j) => lerp(x, B[k][j], f)) : typeof A[k] === 'number' ? lerp(A[k], B[k], f) : A[k]; return o; };
    const tL = A.KL.map((x, j) => lerp(x, B.KL[j], f1)), tR = A.KR.map((x, j) => lerp(x, B.KR[j], f1));
    const mid = mixp((f0 + f1) / 2); mid.KL = moveL ? kl.map((x, j) => (x + tL[j]) / 2) : kl.slice(); mid.KR = moveL ? kr.slice() : kr.map((x, j) => (x + tR[j]) / 2);
    mid.kLz = moveL ? .05 : 0; mid.kRz = moveL ? 0 : .05; mid.roll = (moveL ? -1 : 1) * .05; mid.rise = Math.max(mid.rise, .35);
    K.push([t0 + (i + .5) * dt, mid, 'out']);
    if (moveL) kl = tL; else kr = tR;
    const end = mixp(f1); end.KL = kl.slice(); end.KR = i === steps - 1 ? tR : kr.slice(); if (i === steps - 1) { end.KL = tL; kr = tR; } end.kLz = 0; end.kRz = 0;
    K.push([t0 + (i + 1) * dt, end, i === steps - 1 ? 'back' : 'io']);
  }
  return K;
}
function yunaHold(t0, kp, dur) { const k2 = Object.assign(yuDeep(kp), { lean: kp.lean + .012, hp: kp.hp - .01 }); return [[t0, kp, 'back'], [t0 + dur, k2, 'io']]; }

// ---- study stand-in: Kirito seated cross-legged on the floor (actor417 rig pose with hz .22, legs crossed here)
const KIRITO_SEAT_KEY = { hz: .22, lean: .02, hp: .03, LF: [.3, .2], RF: [.3, -.2], LH: [.24, .25, .8], RH: [.24, -.25, .8], cL: .3, cR: .3, poleL: [-.3, .8, -.4], poleR: [-.3, -.8, -.4], prL: -1.3, prR: -1.3 };
function kiritoSeat417(J) {
  const Y = J.Y, f = ap(Y, 1, 0, 0), s = ap(Y, 0, 1, 0);
  for (const [k, sd] of [['L', 1], ['R', -1]]) {
    const hj = J['hj' + k], kd = f.clone().multiplyScalar(.5).addScaledVector(s, sd * .78).add(V3(0, 0, -.33)).normalize();
    const kn = hj.clone().addScaledVector(kd, DIM.th); kn.z = Math.max(kn.z, .085);
    const kn2 = hj.clone().addScaledVector(d0(kn.clone().sub(hj)), DIM.th);
    const az = sd > 0 ? .085 : .125, ad = f.clone().multiplyScalar(.35).addScaledVector(s, -sd * 1).normalize();
    const hz2 = Math.sqrt(Math.max(DIM.sh * DIM.sh - (kn2.z - az) ** 2, 1e-4)), an = V3(kn2.x + ad.x * hz2, kn2.y + ad.y * hz2, az);
    J['kn' + k] = kn2; J['an' + k] = an;
  }
  return J;
}
