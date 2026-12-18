// src/animation/ContactGrip.js: exact grips from the real hand geometry, never from guessed coordinates (user 2026-12-18:
// "a glass must not pass through the hand; a grab on a neck must really hold the neck; the engine places it, not me").
// Plan (docs/MODULE_RULES.md):
//  a) the palm frame is read from the posed hand mesh o['gl'+s] (core poseHand: X along the hand, Y thumb side, Z back of the hand,
//     centre pc = wrist + .045 X): a wrap grip of a cylinder of radius r has its axis along Y at pc + .035 X - (.016 + r) Z;
//  b) the finger curl that wraps radius r is solved from the core finger table FING (bone lengths, k1 = 1.15 c, k2 = 2 c):
//     c = argmin over c of the mean |dist(fingertip, axis) - (r + finger radius)|, 60 samples, no tuning by eye;
//  c) staging from the pose: the prop's rest place is derived from the hand at the contact frame (placeFromGrip), so the hand
//     arrives on the surface exactly and nothing jumps; while held the prop is parented to the palm frame with the transform
//     recorded at contact (attach), so it cannot slip or sink;
//  d) QA: gap(o, s, axisPoint, axisDir, r) = mean fingertip distance to the surface (CONTACT_GAP > 5 mm, CONTACT_DEEP < -5 mm).
//  f) fit(points, sdfAt, c0, o): the analytic wrapCentre is only a first guess; the prop centre is then searched (coarse to fine,
//     3 levels x 5^3 candidates, optional locked axes) over the REAL posed hand vertices (ContactAudit.handPoints) to minimise
//     penetration (weight 1000) plus the fingertip gap (each tip mesh should touch: its closest vertex at 0..2 mm); returns { c, pen, gap }.
//     The scene may also search the curl: call fit for a few curls and keep the lowest energy (fitCurl).
//  e) no core file, bone binding or pose signature changes; pure functions of the posed frame (seekable, render_par safe).
const ContactGrip = {
  frame(o, s) {   // world palm frame { pc, X, Y, Z } of the posed hand
    const m = o['gl' + s]; m.updateMatrixWorld(true);
    const pc = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); m.matrixWorld.decompose(pc, q, sc);
    const X = new THREE.Vector3(1, 0, 0).applyQuaternion(q), Y = new THREE.Vector3(0, 1, 0).applyQuaternion(q), Z = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    const pts = []; for (const k of ['th', 'th2', 'f0a', 'f0b', 'f1a', 'f1b', 'f2a', 'f2b', 'f3a', 'f3b']) { const f = o[k + s]; if (!f || !f.geometry) continue; f.updateMatrixWorld(true);
      const P = f.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 24)); for (let i = 0; i < P.count; i += st) pts.push(new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(f.matrixWorld)); }
    return { pc, X, Y, Z, q, pts };   // pts: finger and thumb vertices, the reference that held props follow
  },
  wrapCentre(F, r) { return F.pc.clone().addScaledVector(F.X, .035).addScaledVector(F.Z, -(.016 + r)); },   // a) axis point of the gripped cylinder
  curlFor(r) {   // b) finger curl (0..1) that wraps a cylinder of radius r, from the core finger table
    let best = .5, err = 1e9;
    for (let i = 0; i <= 60; i++) { const c = i / 60, k1 = c * 1.15, k2 = c * 2; let e = 0;
      for (const [, a, b, fr] of FING) {   // 2D in the X/Z plane of the palm, axis at (.035, -(.016 + r))
        const p0 = [.046, .004], d1 = [Math.cos(k1), -Math.sin(k1)], p1 = [p0[0] + d1[0] * a, p0[1] + d1[1] * a], d2 = [Math.cos(k1 + k2), -Math.sin(k1 + k2)];
        for (const [px, pz] of [p1, [p1[0] + d2[0] * b * .6, p1[1] + d2[1] * b * .6], [p1[0] + d2[0] * b, p1[1] + d2[1] * b]]) e += Math.abs(Math.hypot(px - .035, pz + .016 + r) - (r + fr)); }
      if (e < err) { err = e; best = c; } }
    return best;
  },
  // c) the world transform a prop must have at the contact frame so that its grip axis lies in the hand: centre + quaternion
  placeFromGrip(F, r, upright = true) {
    const c = this.wrapCentre(F, r), q = new THREE.Quaternion();
    if (!upright) q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), F.Y.clone().multiplyScalar(F.Y.z < 0 ? -1 : 1));
    return { c, q };
  },
  // the held prop rides the FINGERS, not the palm mesh (2026-12-18, measured: core poseHand builds the palm quaternion from a basis that is
  // not orthonormal after wrist flex / pronation, so o['gl'+s].matrixWorld is skewed and turns by up to 30 deg against the fingers; a cup
  // tied to it sank 4 cm into them). attach() records the finger and thumb vertices at contact; follow() finds the best rigid motion from
  // those to the current ones (Horn 1987, unit quaternion = top eigenvector of the 4x4 N matrix, power iteration) and moves the prop with it.
  attach(prop, F) { prop.updateMatrixWorld(true); return { ref: F.pts.map(p => p.clone()), M: prop.matrixWorld.clone() }; },
  follow(prop, F, rel) {
    const R = ContactGrip.rigid(rel.ref, F.pts);
    prop.matrixAutoUpdate = false; prop.matrix.copy(R).multiply(rel.M); prop.matrix.decompose(prop.position, prop.quaternion, prop.scale); prop.updateMatrixWorld(true);
  },
  rigid(A, B) {   // Matrix4 of the rigid motion that best maps points A onto B (same order)
    const n = Math.min(A.length, B.length), ca = new THREE.Vector3(), cb = new THREE.Vector3();
    for (let i = 0; i < n; i++) { ca.add(A[i]); cb.add(B[i]); } ca.multiplyScalar(1 / n); cb.multiplyScalar(1 / n);
    const S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < n; i++) { const a = [A[i].x - ca.x, A[i].y - ca.y, A[i].z - ca.z], b = [B[i].x - cb.x, B[i].y - cb.y, B[i].z - cb.z];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) S[r][c] += a[r] * b[c]; }
    const [[xx, xy, xz], [yx, yy, yz], [zx, zy, zz]] = S;
    const N = [[xx + yy + zz, yz - zy, zx - xz, xy - yx], [yz - zy, xx - yy - zz, xy + yx, zx + xz], [zx - xz, xy + yx, -xx + yy - zz, yz + zy], [xy - yx, zx + xz, yz + zy, -xx - yy + zz]];
    const sh = Math.abs(xx) + Math.abs(yy) + Math.abs(zz) + Math.abs(xy) + Math.abs(xz) + Math.abs(yx) + Math.abs(yz) + Math.abs(zx) + Math.abs(zy) + 1e-9;
    let q = [1, 0, 0, 0];
    for (let it = 0; it < 200; it++) { const v = [0, 1, 2, 3].map(r => N[r].reduce((s2, x, c) => s2 + x * q[c], 0) + sh * q[r]); const l = Math.hypot(...v); q = v.map(x => x / l); }
    const Q = new THREE.Quaternion(q[1], q[2], q[3], q[0]).normalize();
    const M = new THREE.Matrix4().makeRotationFromQuaternion(Q), t = cb.clone().sub(ca.clone().applyQuaternion(Q));
    return M.setPosition(t);
  },
  release(prop) { prop.matrixAutoUpdate = true; },
  // f) fit the prop centre to the posed hand: sdf0 is the prop's SDF at its current place c0; candidates shift the points instead
  fit(points, sdf0, o = {}) {
    const lock = o.lock || [0, 0, 0], span0 = o.span || .05, tips = o.tips || /^(f\db|th2)[LR]$/, t = new THREE.Vector3();
    const energy = d => { let pen = 0; const tipMin = {};
      for (const { p, part } of points) { const v = sdf0(t.copy(p).sub(d)); if (v < -.002) pen += (v + .002) * (v + .002);
        if (tips.test(part)) tipMin[part] = Math.min(tipMin[part] ?? 1, v); }
      let gap = 0, n = 0; for (const k in tipMin) { gap += Math.max(0, tipMin[k] - .002) ** 2; n++; }
      return { e: 1000 * pen + (n ? gap / n : 0), pen, tipMin }; };
    let best = new THREE.Vector3(), bestE = energy(best), span = span0;
    for (let lvl = 0; lvl < 4; lvl++) { const c = best.clone();
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) {
        const d = new THREE.Vector3(lock[0] ? 0 : i, lock[1] ? 0 : j, lock[2] ? 0 : k).multiplyScalar(span / 2).add(c); const r = energy(d);
        if (r.e < bestE.e) { bestE = r; best = d; } }
      span /= 2.5; }
    const worst = points.reduce((m, { p }) => Math.max(m, -sdf0(t.copy(p).sub(best))), 0);
    const gaps = Object.values(bestE.tipMin); return { shift: best, e: bestE.e, pen: worst, gap: gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0 };
  },
  // d) mean signed gap between the fingertips and the cylinder surface (axis point a, direction d, radius r)
  gap(o, s, a, d, r) {
    let sum = 0, n = 0; const dn = d.clone().normalize();
    for (let i = 0; i < 4; i++) { const m = o['f' + i + 'b' + s]; if (!m || !m.visible) continue; m.updateMatrixWorld(true);
      const p = new THREE.Vector3().setFromMatrixPosition(m.matrixWorld), v = p.clone().sub(a); v.addScaledVector(dn, -v.dot(dn)); sum += v.length() - r - FING[i][3]; n++; }
    return n ? sum / n : 0;
  },
};
