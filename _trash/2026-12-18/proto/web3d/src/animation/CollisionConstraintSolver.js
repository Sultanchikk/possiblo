// src/animation/CollisionConstraintSolver.js: post-animation collision constraints for tkActor characters (user 2026-12-16:
// "nothing passes through anything; a touch touches, it never goes inside, unless it is the hero's ability").
// Runs every frame AFTER pose evaluation (MOTION.pose / tkPose) and BEFORE the frame is drawn (three.js updates matrices at render).
//
// Plan (docs/MODULE_RULES.md):
//  a) proxies from the posed world joints a.W: head sphere (hc, R_HEAD*s), torso capsule (hip -> neck, .16*s), pelvis sphere (hip, .14*s),
//     thigh capsules (hj -> kn), knee spheres, hand spheres (wr, .055*s), forearm capsules (el -> wr), foot spheres (an).
//  b) an extremity (hand, forearm, knee, foot) that penetrates a body volume (d < r1 + r2) is pushed out along the surface normal
//     n = (p - closest) / |p - closest| to r1 + r2 + margin; if the forearm still cuts the volume, the elbow pole turns along n;
//     the limb is re-solved with the engine's own two-bone ik(sh, wr, ua, fa, pole) (legs: ik(hj, an, th, sh, pole)), 3 iterations.
//  c) floor: an.z >= floorZ + DIM.ank*s with the knee re-solved; props and rooms: Box3 (push out along the axis of least depth) and
//     half-spaces {n, d} (n.p >= d); the camera is pushed out of both.
//  d) inter-character separation: two torso capsules never overlap; the roots move apart half each in XY (not in a grapple pair).
//  f) body vs set, every frame (user 2026-12-18: "a walk must never pass through a lamp post or a wall"): the head sphere, the torso
//     capsule (sampled at hip, mid, neck) and the pelvis sphere are tested against every live Box3/OBB whose top is above hip + 3 cm
//     (lower props are seats and steps, the feet handle them); the push is lateral only: in the box's local frame the smaller of the
//     x/y depths, d = depth + r + margin, rotated to world with z = 0; the deepest push moves root.position, 2 passes, then J is
//     re-dressed. Pure function of the frame, so the in-betweens between two clean keys are covered too. Pushes > 5 cm are kept in
//     this.bodyPush and listed by report() as b: 'SET' (the keys walk into a prop: re-plan the path, the solver only saves the frame).
//  e) only joints of J change (el/wr/kn/an) and root.position; the actor is re-dressed with its own poseVisual(J, ts): bone bindings,
//     rig hierarchy and the pose solver's signatures stay as they are. Pure function of the frame (seekable, render_par safe).
// Overrides per beat (strictCollisions = true by default):
//   solve(actors, { allowCollisionPairs: [['KA.handR', 'K.torso'], ['*.handL', 'K.head']], grapple: [['KA', 'K']],
//                   disableWallClamp: true, disableFloorClamp: true, disableSeparation: true })
//   part names: head, torso, pelvis, handL/handR, forearmL/forearmR, kneeL/kneeR, thighL/thighR, footL/footR (aliases RightHand,
//   LeftHand, Head, Torso, Chest, Pelvis); 'Enemy' or '*' as an actor id matches any actor.
// API: const CCS = new CollisionConstraintSolver({ margin, floorZ }); CCS.setWorld({ boxes: () => [Box3...], planes: [{ n, d }] });
//      CCS.solve(actors, opts, tsOf) after posing; CCS.clampCamera(cam); CCS.report(actors, opts) -> residual penetrations (QA).
const CCS_ALIAS = { RightHand: 'handR', LeftHand: 'handL', Head: 'head', Torso: 'torso', Chest: 'torso', Pelvis: 'pelvis', RightFoot: 'footR', LeftFoot: 'footL', RightKnee: 'kneeR', LeftKnee: 'kneeL' };
class CollisionConstraintSolver {
  constructor(opt = {}) {
    this.o = Object.assign({ strictCollisions: true, margin: .015, floorZ: 0, iterations: 5, selfMargin: .005, camPad: .12 }, opt);
    this.boxes = () => []; this.planes = [];
  }
  setWorld(w = {}) { if (w.boxes) this.boxes = typeof w.boxes === 'function' ? w.boxes : () => w.boxes; if (w.planes) this.planes = w.planes; }
  // ---------------------------------------------------------------- proxies (world space)
  proxies(a) {
    const W = a.W, s = a.scale || 1; if (!W || !W.hc) return null;
    const P = { head: { k: 's', c: W.hc, r: R_HEAD * s }, torso: { k: 'c', a: W.hip, b: W.neck, r: .16 * s }, pelvis: { k: 's', c: W.hip, r: .14 * s } };
    for (const sd of ['L', 'R']) {
      P['hand' + sd] = { k: 's', c: W['wr' + sd], r: .055 * s }; P['forearm' + sd] = { k: 'c', a: W['el' + sd], b: W['wr' + sd], r: .035 * s };
      P['thigh' + sd] = { k: 'c', a: W['hj' + sd], b: W['kn' + sd], r: .06 * s }; P['knee' + sd] = { k: 's', c: W['kn' + sd], r: .05 * s }; P['foot' + sd] = { k: 's', c: W['an' + sd], r: .05 * s };
    }
    return P;
  }
  static closestOnSeg(p, a, b) { const ab = b.clone().sub(a), t = Math.min(1, Math.max(0, p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()))); return a.clone().addScaledVector(ab, t); }
  static segSeg(p1, q1, p2, q2) {   // closest points between two segments (Ericson, Real-Time Collision Detection 5.1.9)
    const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2), a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r); let s = 0, t = 0;
    if (a <= 1e-9 && e <= 1e-9) return [p1.clone(), p2.clone()];
    if (a <= 1e-9) t = Math.min(1, Math.max(0, f / e)); else { const c = d1.dot(r); if (e <= 1e-9) s = Math.min(1, Math.max(0, -c / a)); else { const b = d1.dot(d2), den = a * e - b * b; s = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); } } }
    return [p1.clone().addScaledVector(d1, s), p2.clone().addScaledVector(d2, t)];
  }
  // closest pair between two proxies -> { pA, pB, pen } (pen > 0 = penetration depth)
  static contact(A, B) {
    let pA, pB;
    if (A.k === 's' && B.k === 's') { pA = A.c; pB = B.c; }
    else if (A.k === 's') { pA = A.c; pB = CollisionConstraintSolver.closestOnSeg(A.c, B.a, B.b); }
    else if (B.k === 's') { pB = B.c; pA = CollisionConstraintSolver.closestOnSeg(B.c, A.a, A.b); }
    else [pA, pB] = CollisionConstraintSolver.segSeg(A.a, A.b, B.a, B.b);
    return { pA, pB, pen: A.r + B.r - pA.distanceTo(pB) };
  }
  // ---------------------------------------------------------------- overrides
  _norm(x) { const [id, part] = x.split('.'); return [id, CCS_ALIAS[part] || part]; }
  allowed(idA, partA, idB, partB, opts) {
    if (!this.o.strictCollisions) return true;
    const m = (sel, id, part) => { const [i, p] = this._norm(sel); return (i === '*' || i === 'Enemy' || i === id) && (p === '*' || p === part); };
    for (const [x, y] of opts.allowCollisionPairs || []) if ((m(x, idA, partA) && m(y, idB, partB)) || (m(y, idA, partA) && m(x, idB, partB))) return true;
    return false;
  }
  grappled(idA, idB, opts) { return (opts.grapple || []).some(([x, y]) => (x === idA && y === idB) || (x === idB && y === idA)); }
  // ---------------------------------------------------------------- world bounds
  pushOutWorld(p, r, opts) {
    const q = p.clone(); if (opts.disableWallClamp) return q; const mg = this.o.margin;
    for (const b of this.boxes()) { if (opts.camera && b.bodyOnly) continue; const e = b.clone().expandByScalar(r); if (!e.containsPoint(q)) continue;   // bodyOnly: small prop groups never move an authored camera
      if (b.obb) { const l = q.clone().applyMatrix4(b.obb.inv), sc = V3().setFromMatrixScale(b.obb.M), rl = r / Math.max(1e-6, Math.min(sc.x, sc.y, sc.z)), le = b.obb.lb.clone().expandByScalar(rl); if (!le.containsPoint(l)) continue;
        const c = [[l.x - le.min.x, V3(-1, 0, 0)], [le.max.x - l.x, V3(1, 0, 0)], [l.y - le.min.y, V3(0, -1, 0)], [le.max.y - l.y, V3(0, 1, 0)], [le.max.z - l.z, V3(0, 0, 1)], [l.z - le.min.z, V3(0, 0, -1)]].sort((u, v) => u[0] - v[0])[0];
        l.addScaledVector(c[1], c[0] + mg / Math.min(sc.x, sc.y, sc.z)); q.copy(l.applyMatrix4(b.obb.M)); continue; }
      const c = [[q.x - e.min.x, V3(-1, 0, 0)], [e.max.x - q.x, V3(1, 0, 0)], [q.y - e.min.y, V3(0, -1, 0)], [e.max.y - q.y, V3(0, 1, 0)], [e.max.z - q.z, V3(0, 0, 1)], [q.z - e.min.z, V3(0, 0, -1)]].sort((u, v) => u[0] - v[0])[0];
      q.addScaledVector(c[1], c[0] + mg); }
    for (const pl of this.planes) { const d = pl.n.dot(q) - pl.d - r; if (d < 0) q.addScaledVector(pl.n, -d + mg); }
    return q;
  }
  // lateral (XY) push that takes a sphere (p, r) out of a Box3 or its OBB; null if it does not touch
  static lateralPush(b, p, r) {
    if (b.obb) { const M = b.obb.M, sc = V3().setFromMatrixScale(M), l = p.clone().applyMatrix4(b.obb.inv), lb = b.obb.lb;
      const rx = r / Math.max(1e-6, sc.x), ry = r / Math.max(1e-6, sc.y);
      if (l.x < lb.min.x - rx || l.x > lb.max.x + rx || l.y < lb.min.y - ry || l.y > lb.max.y + ry || l.z < lb.min.z || l.z > lb.max.z) return null;   // centre above the top or under the bottom: a lean or a shelf, not a walk-through
      const c = [[(l.x - lb.min.x + rx) * sc.x, V3(-1, 0, 0)], [(lb.max.x + rx - l.x) * sc.x, V3(1, 0, 0)], [(l.y - lb.min.y + ry) * sc.y, V3(0, -1, 0)], [(lb.max.y + ry - l.y) * sc.y, V3(0, 1, 0)]].sort((u, v) => u[0] - v[0])[0];
      const w = c[1].transformDirection(M); w.z = 0; if (w.lengthSq() < 1e-6) return null; return w.normalize().multiplyScalar(c[0]); }
    if (p.x < b.min.x - r || p.x > b.max.x + r || p.y < b.min.y - r || p.y > b.max.y + r || p.z < b.min.z || p.z > b.max.z) return null;
    const c = [[p.x - b.min.x + r, V3(-1, 0, 0)], [b.max.x + r - p.x, V3(1, 0, 0)], [p.y - b.min.y + r, V3(0, -1, 0)], [b.max.y + r - p.y, V3(0, 1, 0)]].sort((u, v) => u[0] - v[0])[0];
    return c[1].multiplyScalar(c[0]);
  }
  clampCamera(c, opts = {}) { const q = this.pushOutWorld(c.position, this.o.camPad, Object.assign({}, opts, { camera: true })); if (q.distanceToSquared(c.position) > 1e-10) { c.position.copy(q); c.updateMatrixWorld(true); } }
  // ---------------------------------------------------------------- solve
  solve(actors, opts = {}, tsOf = (a) => a._ts ?? 0) {
    const live = actors.filter(a => a.root.visible && a.W && a.J && a.poseVisual && !a.noCollide);
    // d) inter-character separation (torso vs torso), roots apart in XY, half each
    if (!opts.disableSeparation) for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
      const A = live[i], B = live[j]; if (this.grappled(A.id, B.id, opts) || this.allowed(A.id, 'torso', B.id, 'torso', opts)) continue;
      const pa = this.proxies(A), pb = this.proxies(B), ct = CollisionConstraintSolver.contact(pa.torso, pb.torso); if (ct.pen <= 0) continue;
      const n = ct.pA.clone().sub(ct.pB); n.z = 0; if (n.lengthSq() < 1e-9) n.set(1, 0, 0); n.normalize();
      const dsh = (ct.pen + this.o.margin) / 2; A.root.position.addScaledVector(n, dsh); B.root.position.addScaledVector(n, -dsh);
      for (const X of [A, B]) this._rebuild(X, tsOf(X));
    }
    // f) body vs set (lateral root push), before the limbs so hands and feet are solved from the corrected root
    this.bodyPush = [];
    if (!opts.disableWallClamp) for (const a of live) for (let pass = 0; pass < 2; pass++) {
      const P = this.proxies(a); if (!P) break; const s = a.scale || 1, hipZ = a.W.hip.z, mg = this.o.margin;
      const pts = [['head', P.head.c, P.head.r], ['torso', P.torso.a.clone().lerp(P.torso.b, .5), P.torso.r], ['torso', P.torso.b, P.torso.r * .8], ['pelvis', P.pelvis.c, P.pelvis.r]];
      let best = null;
      for (const b of this.boxes()) { if (b.max.z <= hipZ + .03) continue;
        for (const [part, p, r] of pts) { const d = CollisionConstraintSolver.lateralPush(b, p, r + mg); if (d && (!best || d.lengthSq() > best.d.lengthSq())) best = { d, part }; } }
      if (!best) break;
      a.root.position.add(best.d); this._rebuild(a, tsOf(a));
      if (best.d.length() > .05 * s) this.bodyPush.push({ a: a.id, part: best.part, b: 'SET', bpart: 'box', pen: best.d.length() });
    }
    for (let it = 0; it < this.o.iterations; it++) { let moved = false;
      for (const a of live) { if (this._solveActor(a, live, opts)) { this._rebuild(a, tsOf(a)); moved = true; } }
      if (!moved) break; }
  }
  _rebuild(a, ts) { a.root.updateMatrixWorld(true); a.poseVisual(a.J, ts); a.root.updateMatrixWorld(true); const W = {}; for (const k in a.J) W[k] = a.J[k] && a.J[k].isVector3 ? a.root.localToWorld(a.J[k].clone()) : a.J[k]; a.W = W; }
  // b) + c) for one actor: arms, then legs; returns true if J changed
  _solveActor(a, live, opts) {
    const me = this.proxies(a); if (!me) return false; const J = a.J, s = a.scale || 1, mg = this.o.margin; let changed = false;
    const blockers = []; for (const b of live) { const pb = b === a ? me : this.proxies(b); if (!pb) continue;
      for (const part of ['head', 'torso', 'pelvis']) blockers.push({ id: b.id, part, P: pb[part], self: b === a }); }
    const toL = v => a.root.worldToLocal(v.clone()), toW = v => a.root.localToWorld(v.clone());
    // arms: hand sphere + forearm capsule
    for (const sd of ['L', 'R']) {
      let wr = me['hand' + sd].c.clone(), pole = null; const sh = toW(J['sh' + sd]);
      for (const B of blockers) {
        if (B.self && B.part !== 'head') continue;   // own torso and pelvis: hands rest on them (guard, hips); own head is a hard volume
        if (this.allowed(a.id, 'hand' + sd, B.id, B.part, opts) || this.allowed(a.id, 'forearm' + sd, B.id, B.part, opts)) continue;
        const hand = { k: 's', c: wr, r: me['hand' + sd].r }, ch = CollisionConstraintSolver.contact(hand, B.P), m2 = B.self ? this.o.selfMargin : mg;
        if (ch.pen > -m2) { const n = ch.pA.clone().sub(ch.pB); if (n.lengthSq() < 1e-9) n.set(0, 0, 1); n.normalize(); wr.addScaledVector(n, ch.pen + m2); changed = true; }
        const fa = { k: 'c', a: toW(J['el' + sd]), b: wr, r: me['forearm' + sd].r }, cf = CollisionConstraintSolver.contact(fa, B.P);
        if (cf.pen > -m2) { const n = cf.pA.clone().sub(cf.pB); if (n.lengthSq() < 1e-9) n.set(0, 0, 1); pole = n.normalize(); wr.addScaledVector(pole, Math.min(cf.pen + m2, .2 * s)); changed = true; }
        const ua = { k: 'c', a: sh, b: toW(J['el' + sd]), r: me['forearm' + sd].r * 1.2 }, cu = B.self ? { pen: -1 } : CollisionConstraintSolver.contact(ua, B.P);
        if (cu.pen > -m2) { const n = cu.pA.clone().sub(cu.pB); if (n.lengthSq() < 1e-9) n.set(0, 0, 1); pole = n.normalize(); changed = true; }
      }
      const w2 = this.pushOutWorld(wr, me['hand' + sd].r, opts); if (w2.distanceToSquared(wr) > 1e-10) { wr = w2; changed = true; }
      if (changed) { const shL = J['sh' + sd], wrL = toL(wr), elL = J['el' + sd];
        const poleL = pole ? toL(toW(shL).add(pole)).sub(shL) : elL.clone().sub(shL.clone().lerp(J['wr' + sd], .5));
        const [el, w3] = ik(shL, wrL, DIM.ua, DIM.fa, poleL.lengthSq() > 1e-9 ? poleL.normalize() : V3(-1, 0, -.4).normalize()); J['el' + sd] = el; J['wr' + sd] = w3; }
    }
    // legs: knees out of other bodies, feet on the floor and out of props
    for (const sd of ['L', 'R']) { let an = me['foot' + sd].c.clone(), kn = me['knee' + sd].c.clone(), legChanged = false, pole = null;
      for (const B of blockers) { if (B.self || this.allowed(a.id, 'knee' + sd, B.id, B.part, opts)) continue;
        const ck = CollisionConstraintSolver.contact({ k: 's', c: kn, r: me['knee' + sd].r }, B.P); if (ck.pen > -mg) { pole = ck.pA.clone().sub(ck.pB).normalize(); legChanged = true; }
        const cft = CollisionConstraintSolver.contact({ k: 's', c: an, r: me['foot' + sd].r }, B.P); if (cft.pen > -mg) { const n = cft.pA.clone().sub(cft.pB); n.z = 0; if (n.lengthSq() > 1e-9) { an.addScaledVector(n.normalize(), cft.pen + mg); legChanged = true; } } }
      if (!opts.disableFloorClamp) { const fz = (opts.floorZ ?? this.o.floorZ) + DIM.ank * s * .5; if (an.z < fz) { an.z = fz; legChanged = true; } }
      const a2 = this.pushOutWorld(an, me['foot' + sd].r * .6, opts); if (a2.distanceToSquared(an) > 1e-10 && !(opts.feetOnProps)) { /* a foot on a crate is a stand, not a clip: only lateral pushes */ a2.z = an.z; an = a2; legChanged = true; }
      if (legChanged) { const hjL = J['hj' + sd], anL = toL(an), knL = J['kn' + sd];
        const poleL = pole ? toL(toW(hjL).add(pole)).sub(hjL) : knL.clone().sub(hjL.clone().lerp(J['an' + sd], .5));
        const [k2, a3] = ik(hjL, anL, DIM.th, DIM.sh, poleL.lengthSq() > 1e-9 ? poleL.normalize() : V3(1, 0, .1).normalize()); J['kn' + sd] = k2; J['an' + sd] = a3; changed = true; } }
    return changed;
  }
  // residual penetrations after solve (for the motion QA): [{ a, part, b, bpart, pen }]
  report(actors, opts = {}) { const out = [], live = actors.filter(a => a.root.visible && a.W && !a.noCollide);
    for (const a of live) { const P = this.proxies(a); if (!P) continue;
      for (const b of live) { const Q = b === a ? P : this.proxies(b); if (!Q) continue;
        for (const ex of ['handL', 'handR', 'forearmL', 'forearmR', 'kneeL', 'kneeR']) for (const bp of b === a ? ['head'] : ['head', 'torso', 'pelvis']) {
          if (this.allowed(a.id, ex, b.id, bp, opts)) continue; const c = CollisionConstraintSolver.contact(P[ex], Q[bp]); if (c.pen > .02) out.push({ a: a.id, part: ex, b: b.id, bpart: bp, pen: c.pen }); } } }
    return out.concat(this.bodyPush || []); }
}
