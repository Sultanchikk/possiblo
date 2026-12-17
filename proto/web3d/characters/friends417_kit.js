// friends417_kit: shared live-cloth and prop helpers for Kirito's friends in monk_crush (characters/haru.js, characters/ben.js).
// Include after characters/tartarus417_kit.js and before haru.js / ben.js. Every name is prefixed `fk` so the kit can sit in one page
// next to characters/yuna.js (yuTube / yuOut stay hers).
//   fkHistory(a, t, J, win)            -> [J(t - win/60) ... J(t - 1/60), J]: the role's own rig history (pure in t; root offsets via a.rootAt)
//   fkChain(H, spec)                    -> spring chain nodes (drawstrings, pom-pom, spike lag): same model as Yuna's strands
//   fkSpring(H, f, k, c)                -> lag offset (local) of a damped mass that follows the point f(J) along the history
//   fkTube(mk, mat, rings, seg, radius, w, closed) -> { mesh, update(pts) }: a tapered tube rebuilt on a polyline every frame
//   fkHem(mk, mat, matIn, cols, rows)   -> { update(J, spec, lag) }: a closed ring drape (sweater / hoodie hem) with lag and colliders
//   fkHandBasis(J, s, sd), fkHandScale(o, s, J, k): the palm frame of poseHand and a uniform hand scale about the wrist
//   fkPhone(o, mk, caseCol, seed)       -> phone prop with a swappable screen (phone.screen(fn)); fkPhonePose(ph, o, s, sd, J, k)
// Plan (docs/MODULE_RULES.md §2): a) chains: semi-implicit spring toward the rest direction in a body frame, k0 -> k1 along the chain,
//   damping relative to the parent node (no streaming), a swing limit, length constraint; fkSpring: x'' = -k (x - f) - c x' integrated at
//   1/60 s with 3 substeps over the history window; hem: columns from a ring inside the garment, step = normalize(down + flare + lag * q),
//   each node pushed out of capsules / spheres, then length restored. b) only the friends' own meshes. c) every state is rebuilt from the
//   pose history each frame, so nothing depends on render order, seeks or parallel ranges; lengths are constrained (no stretching).

const FK_DT = 1 / 60;
function fkHistory(a, t, J, win = 60) {
  const H = [];
  for (let i = win; i > 0; i--) { const tt = t - i * FK_DT; let Jh = rig(a.id, tt);
    if (a.rootAt) { const d = a.rootAt(tt).sub(a.rootAt(t)), W = {}; for (const k in Jh) W[k] = Jh[k] && Jh[k].isVector3 ? Jh[k].clone().add(d) : Jh[k]; Jh = W; }
    H.push(Jh); }
  H.push(J); return H;
}
function fkSeg(p, a, b) { const ab = b.clone().sub(a), u = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, u); }
function fkOut(p, c) {   // push a point out of a sphere {k:'s', c, r} or a capsule {k:'c', a, b, r}
  const q = c.k === 's' ? c.c : fkSeg(p, c.a, c.b), d = p.clone().sub(q), L = d.length();
  if (L < c.r) p.copy(q).addScaledVector(L > 1e-6 ? d.divideScalar(L) : V3(1, 0, 0), c.r);
  return p;
}
// spec: anchor(J) V3, frame(J) Matrix4, rest [V3 in frame], seg, k0, k1, c, g [gravity blend per node], cols(J), lim (swing limit rad)
function fkChain(H, spec) {
  const n = spec.rest.length + 1, x = [], v = [], J0 = H[0];
  x.push(spec.anchor(J0)); v.push(V3());
  for (let i = 1; i < n; i++) { x.push(x[i - 1].clone().addScaledVector(spec.rest[i - 1].clone().applyMatrix4(spec.frame(J0)), spec.seg)); v.push(V3()); }
  for (let s = 1; s < H.length; s++) {
    const J = H[s], R = spec.frame(J), cols = spec.cols ? spec.cols(J) : [], A = spec.anchor(J);
    v[0] = A.clone().sub(x[0]).divideScalar(FK_DT); x[0] = A;
    for (let i = 1; i < n; i++) {
      const u = (i - 1) / Math.max(1, n - 2), k = lerp(spec.k0, spec.k1, u), g = (spec.g && spec.g[i - 1]) || 0;
      const dir = spec.rest[i - 1].clone().applyMatrix4(R).multiplyScalar(1 - g).add(V3(0, 0, -g)).normalize();
      v[i].addScaledVector(x[i - 1].clone().addScaledVector(dir, spec.seg).sub(x[i]), k * FK_DT);
      const vp = v[i - 1]; v[i].sub(vp).multiplyScalar(Math.exp(-spec.c * FK_DT)).add(vp).multiplyScalar(Math.exp(-.8 * FK_DT));
      let dd = d0(x[i].clone().addScaledVector(v[i], FK_DT).sub(x[i - 1])); const lim = spec.lim ?? .7, cd = dd.dot(dir);
      if (cd < Math.cos(lim)) { const pp = d0(dd.clone().addScaledVector(dir, -cd)); dd = dir.clone().multiplyScalar(Math.cos(lim)).addScaledVector(pp, Math.sin(lim)); }
      let xn = x[i - 1].clone().addScaledVector(dd, spec.seg);
      for (const c of cols) fkOut(xn, c);
      xn = x[i - 1].clone().addScaledVector(d0(xn.sub(x[i - 1])), spec.seg); for (const c of cols) fkOut(xn, c);
      if (xn.z < .012) xn.z = .012;
      v[i].copy(xn).sub(x[i]).divideScalar(FK_DT); x[i] = xn;
    }
  }
  return x;
}
function fkSpring(H, f, k = 120, c = 9) {   // lag of a damped follower of f(J): returns follower - f(now) (local), 0 at rest
  let x = f(H[0]).clone(), v = V3();
  for (let s = 1; s < H.length; s++) { const tgt = f(H[s]);
    for (let j = 0; j < 3; j++) { v.addScaledVector(tgt.clone().sub(x), k * FK_DT / 3).multiplyScalar(Math.exp(-c * FK_DT / 3)); x.addScaledVector(v, FK_DT / 3); } }
  return x.sub(f(H[H.length - 1]));
}
function fkTube(mk, mat, rings, seg, radius, w = .7, closed = false) {
  const G = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array(rings * seg * 3), 3).setUsage(THREE.DynamicDrawUsage), idx = [];
  for (let i = 0; i < rings - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg); }
  G.setAttribute('position', pos); G.setIndex(idx);
  const mesh = mk.geom(G, mat, w); mesh.frustumCulled = false; for (const c of mesh.children) c.frustumCulled = false;
  const update = pts0 => {
    const pts = closed ? pts0 : pts0, n = pts.length;
    const at = u => { if (closed) { const f = u * n, i = Math.floor(f) % n, s = f - Math.floor(f), P = j => pts[((j % n) + n) % n];
        const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), s2 = s * s, s3 = s2 * s;
        return V3().addScaledVector(p0, -.5 * s3 + s2 - .5 * s).addScaledVector(p1, 1.5 * s3 - 2.5 * s2 + 1).addScaledVector(p2, -1.5 * s3 + 2 * s2 + .5 * s).addScaledVector(p3, .5 * s3 - .5 * s2); }
      const f = u * (n - 1), i = Math.min(Math.floor(f), n - 2), s = f - i, p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, n - 1)], s2 = s * s, s3 = s2 * s;
      return V3().addScaledVector(p0, -.5 * s3 + s2 - .5 * s).addScaledVector(p1, 1.5 * s3 - 2.5 * s2 + 1).addScaledVector(p2, -1.5 * s3 + 2 * s2 + .5 * s).addScaledVector(p3, .5 * s3 - .5 * s2); };
    const C = Array.from({ length: rings }, (_, i) => at(closed ? i / (rings - 1) : i / (rings - 1)));
    let N = null;
    for (let i = 0; i < rings; i++) {
      const T = closed ? C[(i + 1) % (rings - 1)].clone().sub(C[(i - 1 + rings - 1) % (rings - 1)]).normalize() : C[Math.min(i + 1, rings - 1)].clone().sub(C[Math.max(i - 1, 0)]).normalize();
      if (!N) N = Math.abs(T.z) < .9 ? V3(0, 0, 1).cross(T).normalize() : V3(1, 0, 0).cross(T).normalize(); else N.addScaledVector(T, -N.dot(T)).normalize();
      const B = T.clone().cross(N);
      for (let k = 0; k < seg; k++) { const an = 2 * Math.PI * k / seg, [rn, rb] = radius(i / (rings - 1), an);
        const v = C[i].clone().addScaledVector(N, Math.cos(an) * rn).addScaledVector(B, Math.sin(an) * rb); pos.setXYZ(i * seg + k, v.x, v.y, v.z); }
    }
    pos.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere();
    return C;
  };
  return { mesh, update };
}
// a closed ring drape: cols around the body, rows down; spec = { top(J) V3 ring centre, frame(J) Matrix4 (body frame), rx, ry, len, flare,
//   cols(J) colliders, ribs (fold amplitude), lagK }; lag = fkSpring offset; the top ring sits inside the garment so no seam shows
function fkHem(mk, mat, matIn, COLS = 24, ROWS = 4) {
  const G = new THREE.BufferGeometry(), N = COLS + 1, pos = new THREE.BufferAttribute(new Float32Array(N * ROWS * 3), 3).setUsage(THREE.DynamicDrawUsage), uv = [], idx = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < N; c++) uv.push(c / COLS, 1 - r / (ROWS - 1));
  for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS; c++) { const i = r * N + c; idx.push(i, i + N, i + 1, i + 1, i + N, i + N + 1); }
  G.setAttribute('position', pos); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx);
  const mesh = mk.geom(G, mat, .7), inner = matIn ? mk.raw(G, matIn) : null;
  for (const m of [mesh, inner, ...mesh.children]) if (m) m.frustumCulled = false;
  const update = (J, spec, lag = V3()) => {
    const R = spec.frame(J), top = spec.top(J), down = ap(R, 0, 0, -1), cols = spec.cols ? spec.cols(J) : [], segL = spec.len / (ROWS - 1), grid = [];
    for (let c = 0; c < COLS; c++) { const an = 2 * Math.PI * c / COLS, out = ap(R, Math.cos(an), Math.sin(an) * spec.ry / spec.rx, 0).normalize();
      let p = top.clone().add(ap(R, spec.rx * Math.cos(an), spec.ry * Math.sin(an), 0)); const col = [p.clone()];
      for (let r = 1; r < ROWS; r++) { const q = r / (ROWS - 1);
        const dir = down.clone().addScaledVector(out, spec.flare * (.6 + .4 * q)).addScaledVector(lag, (spec.lagK ?? 4) * q).normalize();
        let n = p.clone().addScaledVector(dir, segL); for (const cc of cols) fkOut(n, cc);
        n = p.clone().addScaledVector(d0(n.sub(p)), segL); for (const cc of cols) fkOut(n, cc); if (n.z < .01) n.z = .01;
        col.push(n); p = n; }
      grid.push(col); }
    for (let r = 0; r < ROWS; r++) for (let c = 0; c <= COLS; c++) { const cc = c % COLS, an = 2 * Math.PI * cc / COLS, q = r / (ROWS - 1);
      const n = ap(R, Math.cos(an), Math.sin(an), 0), f = (spec.ribs ?? .004) * q * Math.sin(an * 7 + 1.3), v = grid[cc][r].clone().addScaledVector(n, f);
      pos.setXYZ(r * N + c, v.x, v.y, v.z); }
    pos.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere();
    return grid.map(col => col[ROWS - 1]);
  };
  return { mesh, inner, update };
}
// the palm frame exactly as poseHand builds it (X along the forearm, Z = back of the hand, right-handed Y), palm centre pc
function fkHandBasis(J, s, sd) {
  const p = J.p, wr = J['wr' + s], X = d0(wr.clone().sub(J['el' + s]));
  let Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(X, -Z.dot(X)); if (Z.lengthSq() < 1e-4) Z = ap(J.Mc, 0, 0, 1).addScaledVector(X, -ap(J.Mc, 0, 0, 1).dot(X)); Z.normalize();
  Z.applyAxisAngle(X, -(p['pr' + s] || 0) * sd);
  const pu = p['pu' + s] || 0; if (pu > 0) { const Zd = V3(0, 0, -1).addScaledVector(X, X.z); if (Zd.lengthSq() > 1e-4) Z.lerp(Zd.normalize(), pu).normalize(); }
  const wf = p['wf' + s] || 0; if (wf) { const X2 = X.clone().multiplyScalar(Math.cos(wf)).addScaledVector(Z, -Math.sin(wf)); Z.copy(Z.clone().multiplyScalar(Math.cos(wf)).addScaledVector(X, Math.sin(wf))); X.copy(X2); }
  return { X, Z, Y: Z.clone().cross(X).normalize(), pc: wr.clone().addScaledVector(X, .045) };
}
const FK_HAND = ['gl', 'th', 'th2', 'f0a', 'f0b', 'f1a', 'f1b', 'f2a', 'f2b', 'f3a', 'f3b', 'nl0', 'nl1', 'nl2', 'nl3', 'gcf'];
function fkHandScale(o, s, J, k) {   // a uniform scale of the posed hand about the wrist (big hands keep poseHand's shape)
  const wr = J['wr' + s];
  for (const n of FK_HAND) { const m = o[n + s]; if (!m) continue; m.position.copy(wr.clone().add(m.position.clone().sub(wr).multiplyScalar(k))); m.scale.setScalar(k); }
}
// ---- the phone: a rounded slab in a case, a camera bump, side buttons, a lit screen you can redraw
function fkPhone(o, mk, caseCol = '#22252c', seed = 1) {
  const g = new THREE.Group(); scene.add(g);
  const body = mk.rbox(.148, .07, .0095, .0045, cel417(caseCol, '#08090c', null, .5), .45); g.add(body);
  const bezel = mk.rbox(.143, .066, .0012, .0035, flatM('#050608'), 0); g.add(bezel); bezel.position.z = .0045;
  const bump = mk.rbox(.034, .03, .004, .006, cel417('#2a2d35', '#0a0b0f', null, .6), .3); g.add(bump); bump.position.set(.05, .014, -.006);
  for (const [x, y] of [[.058, .022], [.044, .022], [.051, .008]]) { const l = mk.oval(.0055, .0055, .0022, flatM('#0d1016'), .2); g.add(l); l.position.set(x, y, -.0085); }
  for (const x of [.03, .012]) { const b = mk.rbox(.014, .002, .003, .001, cel417('#3a3e47', '#111', null, .4), 0); g.add(b); b.position.set(x, .036, 0); }
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.0635, .138), new THREE.MeshBasicMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  scr.rotation.z = -Math.PI / 2; scr.position.z = .0054; g.add(scr);   // canvas top -> phone +x (toward the fingertips)
  const ph = { g, body, scr, tex, canvas: cv, screen: fn => { const c = cv.getContext('2d'); c.save(); fn(c, cv.width, cv.height); c.restore(); tex.needsUpdate = true; } };
  ph.screen(fkChatScreen(seed));
  return ph;
}
function fkChatScreen(seed = 1, title = 'the boys', msgs = null) {   // an invented messenger: header, bubbles, typing field (no real app or brand)
  return (c, w, h) => { const r = rng(seed * 31 + 5);
    c.fillStyle = '#10131b'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d2433'; c.fillRect(0, 0, w, 64); c.fillStyle = '#ff8a3d'; c.beginPath(); c.arc(30, 34, 15, 0, 7); c.fill();
    c.fillStyle = '#eef2fa'; c.font = 'bold 22px "DejaVu Sans", sans-serif'; c.fillText(title, 56, 41);
    const M = msgs || [[0, 'friday?'], [1, 'no'], [0, 'FRIDAY.'], [0, '3 vs 3'], [1, '...'], [0, 'bro']];
    let y = 92; for (const [me, s] of M) { const tw = Math.min(170, 26 + c.measureText(s).width * .9), x = me ? 16 : w - tw - 16;
      c.fillStyle = me ? '#2c3446' : '#ff7a2a'; c.beginPath(); c.roundRect(x, y, tw, 40, 14); c.fill();
      c.fillStyle = me ? '#dfe6f2' : '#1a0d05'; c.font = '19px "DejaVu Sans", sans-serif'; c.fillText(s, x + 13, y + 27); y += 54 + r() * 6; }
    c.fillStyle = '#1d2433'; c.fillRect(0, h - 56, w, 56); c.fillStyle = '#2c3446'; c.beginPath(); c.roundRect(14, h - 44, w - 70, 32, 16); c.fill();
    c.fillStyle = '#ff8a3d'; c.beginPath(); c.arc(w - 30, h - 28, 15, 0, 7); c.fill(); };
}
// pose the phone in the palm of hand s: back against the palm, screen facing where the palm faces (-Z), long side along the fingers
function fkPhonePose(ph, o, s, sd, J, k = 1, off = [.028, 0, .034]) {
  const { X, Z, pc } = fkHandBasis(J, s, sd), Zs = Z.clone().multiplyScalar(-1), Ys = Zs.clone().cross(X).normalize();
  ph.g.position.copy(pc.clone().addScaledVector(X, off[0] * k).addScaledVector(Ys, off[1] * k).addScaledVector(Zs, off[2] * k));
  ph.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Ys, Zs));
  return { X, Z: Zs, Y: Ys };
}
