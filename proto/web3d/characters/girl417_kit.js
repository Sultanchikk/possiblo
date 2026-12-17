// girl417_kit: shared machinery for the monk_crush city girls (cafe_girl, girl_busstop, girl_class, girl_glove); docs/STYLE.md "Girls and women".
// Only joint math, spring chains, drapes and a parametric face drawer live here; every girl file builds her OWN head shape, face style, hairstyle
// and outfit on top (STUDIO417: no palette swaps). Learned from characters/yuna.js (the finish to match).
// Include ONCE per scene, after characters/tartarus417_kit.js and characters/yuna.js (uses yuTube, yuOut, d0), before the girl files.
//
// API (all local = the actor's rig space, Kirito units, Z up):
//   gkJoints(a, t), gkHistory(a, J, t)        pose history (1 s at 60 Hz, oldest first, J last); honours a.rootAt like yuna
//   gkSim(H, spec)                            Yuna's spring chain (semi-implicit spring to a rest direction in a moving frame, gravity blend,
//                                             damping relative to the parent, swing limit spec.lim, colliders) -> node positions for the frame
//   gkFeminine(J, narrow)                     narrower shoulders, the arm re-solved to the same wrist (once per frame object)
//   gkHead(mk, D, skin, shape)                an oval head with her own chin / cheek / jaw shape; gkFaceMesh(o, D, mats) the face on it
//   gkCap / gkLock / gkRing                   hair cap with a hairline cut and volume, a tapered ribbon lock on the skull, the anime angel ring
//   gkSheet(mk, mat, matIn, C, R)             a dynamic cloth/hair sheet (outside + inside faces); .update(grid[c][r])
//   gkDrape(J, H, a, o)                       a skirt / coat-tail drape (rope columns from a waist ring, lag spring, leg and lap colliders)
//   gkFaceMats(cols), gkFace(mesh, st, words, live)   the feminine face drawer: every girl passes her own style st
//   gkPalm(o, s) -> {p, X, Y, Z}              the palm frame (for props held in the hand)
// Plan (docs/MODULE_RULES.md §2): a) chains: v += (x_rest - x) k dt, damping exp(-c dt) relative to the parent, length constraint, swing limit
//   (underdamped: lag + overshoot, then settle), drape rope steps normalize(down + flare + lag) with a damped hip spring (k 110, c 7);
//   b) only the girls' own meshes; c) pure functions of t (history re-sampled every frame), so seeks and parallel renders agree; feet stay on
//   the rig's planted ankles; hair and cloth are pushed out of head / torso / shoulder / thigh volumes every step.

const GK = { DT: 1 / 60, WIN: 60, flipLock: true };
function gkJoints(a, t) {
  const J = rig(a.id, t); if (!a.rootAt) return J;
  const d = a.rootAt(t).sub(a.rootAt(a._t ?? t)), W = {}; for (const k in J) W[k] = J[k] && J[k].isVector3 ? J[k].clone().add(d) : J[k]; return W;
}
function gkHistory(a, J, t, win = GK.WIN) { const H = []; for (let i = win; i > 0; i--) H.push(gkJoints(a, t - i * GK.DT)); H.push(J); return H; }
// spring chain (Yuna's sim): spec { anchor(J) V3, frame(J) Matrix4, rest [V3 dirs in frame], seg (number or [..]), k0, k1, c, g [], lim, cols(J) }
function gkSim(H, spec) {
  const n = spec.rest.length + 1, DT = GK.DT, segOf = i => Array.isArray(spec.seg) ? spec.seg[i - 1] : spec.seg;
  const x = [], v = [], J0 = H[0];
  x.push(spec.anchor(J0)); v.push(V3());
  const R0 = spec.frame(J0);
  for (let i = 1; i < n; i++) { x.push(x[i - 1].clone().addScaledVector(spec.rest[i - 1].clone().applyMatrix4(R0), segOf(i))); v.push(V3()); }
  const lim = spec.lim ?? .61;
  for (let s = 1; s < H.length; s++) {
    const J = H[s], R = spec.frame(J), cols = spec.cols ? spec.cols(J) : [], A = spec.anchor(J);
    v[0] = A.clone().sub(x[0]).divideScalar(DT); x[0] = A;
    for (let i = 1; i < n; i++) {
      const u = (i - 1) / (n - 2 || 1), k = lerp(spec.k0, spec.k1, u), g = spec.g ? spec.g[i - 1] || 0 : 0, sg = segOf(i);
      const dir = spec.rest[i - 1].clone().applyMatrix4(R).multiplyScalar(1 - g).add(V3(0, 0, -g)).normalize();
      const tgt = x[i - 1].clone().addScaledVector(dir, sg);
      v[i].addScaledVector(tgt.sub(x[i]), k * DT);
      const vp = v[i - 1], dmp = Math.exp(-spec.c * DT); v[i].sub(vp).multiplyScalar(dmp).add(vp).multiplyScalar(Math.exp(-.8 * DT));
      let xn = x[i].clone().addScaledVector(v[i], DT);
      let dd = d0(xn.sub(x[i - 1])); const cd = dd.dot(dir);
      if (cd < Math.cos(lim)) { const pp = d0(dd.clone().addScaledVector(dir, -cd)); dd = dir.clone().multiplyScalar(Math.cos(lim)).addScaledVector(pp, Math.sin(lim)); }
      xn = x[i - 1].clone().addScaledVector(dd, sg);
      for (const c of cols) yuOut(xn, c);
      if (xn.z < .01) xn.z = .01;
      v[i].copy(xn).sub(x[i]).divideScalar(DT); x[i] = xn;
    }
  }
  return x;
}
// head-frame point and the standard hair colliders (head sphere, neck/upper torso capsule, shoulders)
const gkHpt = (J, x, y, z) => J.hc.clone().add(ap(J.Mh, x, y, z));
function gkHeadCols(J, r, extra = []) {
  return [{ k: 's', c: J.hc, r }, { k: 'c', a: J.hip.clone().add(ap(J.Mc, 0, 0, .12)), b: J.neck.clone().add(ap(J.Mc, -.01, 0, -.04)), r: .12 },
    { k: 's', c: J.shL, r: .075 }, { k: 's', c: J.shR, r: .075 }, ...extra];
}
function gkFeminine(J, narrow = .022, drop = .004) {
  if (J._gk) return J; J._gk = 1;
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const sh = J['sh' + s].clone().add(ap(J.Mc, 0, -sd * narrow, -drop)), wr = J['wr' + s], pole = J['el' + s].clone().sub(J['sh' + s].clone().lerp(wr, .5));
    const [el, w2] = ik(sh, wr, DIM.ua, DIM.fa, pole.lengthSq() > 1e-8 ? pole.normalize() : ap(J.Mc, -.3, sd * .5, -.8));
    J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = w2;
  }
  return J;
}
// ---------------------------------------------------------------- head, face mesh, hair builders
// shape: { chin: narrowing of the lower face (0..), chinP: its exponent, chinFwd: forward push of the chin (m), chinDrop: longer chin (0..),
//          cheek: soft cheek fullness (0..), crown: wider top (0..), back: fuller back skull (0..) }
function gkHead(mk, D, skin, sh = {}) {
  return mk.oval(D.HX, D.HY, D.HZ, skin, 1, (x, y, z) => {
    const nz = z / D.HZ, k = Math.max(0, -nz), up = Math.max(0, nz), fr = Math.max(0, x / D.HX), bk = Math.max(0, -x / D.HX);
    const cheek = (sh.cheek || 0) * Math.exp(-(((nz + .3) / .28) ** 2)) * (.4 + .6 * fr);
    return [x * (1 + (sh.back || 0) * bk * (1 - k)) + (sh.chinFwd ?? .012) * k * k, y * (1 - (sh.chin ?? .26) * k ** (sh.chinP ?? 2) + cheek + (sh.crown || 0) * up * up), z * (1 + (sh.chinDrop ?? .03) * k)];
  }, [0, 0, 0], 40, 24);
}
function gkFaceMesh(o, D, mats) { o.face = new THREE.Mesh(new THREE.BufferGeometry(), mats); o.head.add(o.face); o.face.scale.set(D.HX / R_HEAD * 1.035, D.HY / R_HEAD * 1.04, D.HZ / R_HEAD * 1.02); return o.face; }
// hair cap: an oval over the skull; cut(nx, ny, nz) = true hides a vertex inside the head (the face, the nape); vol(x, y, z, nx, ny, nz) shapes volume
// cut returns a signed value (> 0 inside the cut region, e.g. Math.min(nx - .1, .5 - nz)); the cap dives under the skin over a band, so the
// hairline is the smooth intersection of two surfaces, never a vertex staircase
function gkCap(mk, mat, HC, cut, vol = null, seg = [72, 46], band = .16) {
  return mk.oval(HC[0], HC[1], HC[2], mat, .9, (x, y, z) => {
    const nx = x / HC[0], ny = y / HC[1], nz = z / HC[2], c = cut(nx, ny, nz), k = lerp(1, .84, ss(c / band + .5));
    const p = vol ? vol(x, y, z, nx, ny, nz) : [x, y, z];
    return [p[0] * k, p[1] * k, p[2] * k];
  }, [0, 0, .004], seg[0], seg[1]);
}
// a tapered flat lock along the head surface (azimuth f: 0 = front, + = her left; elevation e), as yuna's lock
function gkLock(mk, mat, D, f0, e0, f1, e1, r, bulge = .012, bend = 0, shell = 1.09, flat = .32, tp = .7, flip = GK.flipLock) {
  const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10, f = lerp(f0, f1, u) + bend * Math.sin(u * Math.PI), el = lerp(e0, e1, u ** 1.15), s = shell + bulge * Math.sin(u * Math.PI) / .2;
    pts.push(V3(D.HX * s * Math.cos(el) * Math.cos(f), D.HY * s * Math.cos(el) * Math.sin(f), D.HZ * s * Math.sin(el) + .004)); }
  const vs = [], fs = [], SEG = 10, n = pts.length;
  for (let i = 0; i < n; i++) { const u = i / (n - 1), P0 = pts[i], T = pts[Math.min(i + 1, n - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const N = V3(P0.x / D.HX ** 2, P0.y / D.HY ** 2, (P0.z - .004) / D.HZ ** 2).normalize(), B = N.clone().cross(T).normalize(), N2 = T.clone().cross(B).normalize();
    const w = Math.max(.0015, r * (tp < .3 ? Math.min(1, (1 - u) / .12) ** .5 : (1 - u) ** tp) * (.7 + .3 * Math.sin(Math.min(1, u * 2.5) * Math.PI / 2)));
    for (let k = 0; k < SEG; k++) { const an = 2 * Math.PI * k / SEG; vs.push(P0.clone().addScaledVector(B, Math.cos(an) * w).addScaledVector(N2, Math.sin(an) * w * flat)); } }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < SEG; k++) { const a0 = i * SEG + k, a1 = i * SEG + (k + 1) % SEG; fs.push(flip ? [a0, a1, a1 + SEG, a0 + SEG] : [a0, a0 + SEG, a1 + SEG, a1]); }
  const c0 = vs.length; vs.push(pts[0].clone()); for (let k = 0; k < SEG; k++) fs.push(flip ? [c0, k, (k + 1) % SEG] : [c0, (k + 1) % SEG, k]);
  return mk.geom(geo(vs, fs), mat, .55);
}
// angel ring: crisp sheen arcs across the crown at elevation el (radians) on the cap HC
function gkRing(parent, HC, mat, arcs, el = .74, wid = .011, lift = 1.016) {
  const out = [];
  for (const [f0, f1] of arcs) { const vs = [], fs = [], N = 14;
    for (let i = 0; i <= N; i++) { const u = i / N, f = lerp(f0, f1, u), e0 = el + .08 * Math.cos(f) - .02 * Math.sin(u * Math.PI), w = wid * Math.sin(Math.PI * (.06 + .88 * u)) ** .6 + .002;
      for (const d of [-1, 1]) { const e2 = e0 + d * w / HC[2]; vs.push(V3(HC[0] * lift * Math.cos(e2) * Math.cos(f) - .004, HC[1] * lift * Math.cos(e2) * Math.sin(f), HC[2] * lift * Math.sin(e2) + .008)); } }
    for (let i = 0; i < N; i++) fs.push([2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1]);
    const m = new THREE.Mesh(geo(vs, fs), mat); m.material.side = THREE.DoubleSide; parent.add(m); out.push(m); }
  return out;
}
// a dynamic sheet: C columns x R rows (columns run counter-clockwise seen from above, rows downward -> outward normals)
function gkSheet(mk, mat, matIn, C, R, w = .8) {
  const G = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array(C * R * 3), 3).setUsage(THREE.DynamicDrawUsage), uv = [], idx = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) uv.push(c / (C - 1), 1 - r / (R - 1));
  for (let r = 0; r < R - 1; r++) for (let c = 0; c < C - 1; c++) { const i = r * C + c; idx.push(i, i + C, i + 1, i + 1, i + C, i + C + 1); }
  G.setAttribute('position', pos); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx);
  const mesh = mk.geom(G, mat, w), inner = matIn ? mk.raw(G, matIn) : null;
  for (const m of [mesh, inner, ...mesh.children]) if (m) m.frustumCulled = false;
  return { mesh, inner, G, C, R, update(grid) {
    for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) { const v = grid[c][r]; pos.setXYZ(r * C + c, v.x, v.y, v.z); }
    pos.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere(); } };
}
// resample a polyline to n points (for jagged hems, braids and corkscrew curls built on a short physics chain)
function gkResample(pts, n) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L[L.length - 1] || 1e-6, out = [];
  for (let j = 0; j < n; j++) { const s = tot * j / (n - 1); let i = 1; while (i < pts.length - 1 && L[i] < s) i++;
    const u = clamp((s - L[i - 1]) / Math.max(L[i] - L[i - 1], 1e-9), 0, 1); out.push(pts[i - 1].clone().lerp(pts[i], u)); }
  return out;
}
// push out of a collider (yuOut), but an elliptic slab 'e' only acts along its own span and keeps the axial position (yuOut's slab snaps a
// point past its end back onto the end plane: fine for a kneeling lap, wrong for a standing skirt below the knees)
function gkOut(p, c) {
  if (c.k !== 'e') return yuOut(p, c);
  const ab = c.b.clone().sub(c.a), L2 = Math.max(1e-9, ab.lengthSq()), tt = p.clone().sub(c.a).dot(ab) / L2; if (tt < 0 || tt > 1) return p;
  const q = c.a.clone().addScaledVector(ab, tt), d = p.clone().sub(q), ax = ab.clone().normalize(), sd = c.side.clone().addScaledVector(ax, -c.side.dot(ax)).normalize(), up = ax.clone().cross(sd).normalize();
  const x = d.dot(sd) / c.ry, y = d.dot(up) / c.rz, L = Math.hypot(x, y);
  if (L < 1) { const nx = L > 1e-6 ? x / L : 0, ny = L > 1e-6 ? y / L : 1; p.copy(q).addScaledVector(sd, nx * c.ry).addScaledVector(up, ny * c.rz); }
  return p;
}
// ---------------------------------------------------------------- drape (skirts, coat tails), generalised from yuna's apron skirt
// o: { an0, an1 (column angles, ccw from the front, an0 < an1), cols, rows, seg (row length), ring: [rx, ry, z] waist ellipse in the chest frame,
//      flare(q, an) (outward bias per row), lag (lag gain), pleat: [amp, freq], seat: z (local) a chair seat that holds the back of the skirt }
function gkDrape(J, H, a, o) {
  const lag = V3(), vel = V3(), DT = GK.DT;
  for (let i = 1; i < H.length; i++) { lag.add(H[i - 1].hip.clone().sub(H[i].hip)); for (let j = 0; j < 3; j++) { vel.addScaledVector(lag, -110 * DT / 3).multiplyScalar(Math.exp(-7 * DT / 3)); lag.addScaledVector(vel, DT / 3); } }
  lag.clampLength(0, .09);
  const Mp = J.Mp, hip = J.hip, kneeMid = J.knL.clone().add(J.knR).multiplyScalar(.5), hjMid = J.hjL.clone().add(J.hjR).multiplyScalar(.5);
  const thR = o.thighR ?? .086;
  const cols = [{ k: 'c', a: J.hjL, b: J.knL, r: thR }, { k: 'c', a: J.hjR, b: J.knR, r: thR }, { k: 's', c: J.knL, r: .07 }, { k: 's', c: J.knR, r: .07 },
    { k: 'e', a: hjMid, b: kneeMid, side: ap(Mp, 0, 1, 0), ry: DIM.hipW + .085, rz: .082 }, { k: 's', c: hip.clone().add(ap(Mp, 0, .045, -.01)), r: .125 }, { k: 's', c: hip.clone().add(ap(Mp, 0, -.045, -.01)), r: .125 },
    { k: 'c', a: J.knL, b: J.anL, r: .058 }, { k: 'c', a: J.knR, b: J.anR, r: .058 }, ...(o.cols ? o.cols(J) : [])];
  const C = o.cols_n, Rw = o.rows, segL = o.seg, grid = [], [rx, ry, rz] = o.ring, down = V3(0, 0, -1), seat = o.seat;
  const anOf = c => lerp(o.an0, o.an1, c / (C - 1));
  const seatFix = n => { if (seat != null && n.z < seat) { const dx = n.x - hip.x, dy = n.y - hip.y, fw = ap(J.Y, 1, 0, 0); if (Math.hypot(dx, dy) < .42 && dx * fw.x + dy * fw.y < .3) n.z = seat; } };
  for (let c = 0; c < C; c++) { const an = anOf(c), ca = Math.cos(an), sa = Math.sin(an);
    let p = hip.clone().add(ap(J.Mc, rx * ca, ry * sa, rz)); const col = [p.clone()];
    const sk = seat != null ? lerp(1, .32, ss((Math.abs(Math.atan2(sa, ca)) - .7) / 1.2)) : 1, segC = segL * sk;   // seated: the back of the skirt is tucked under her
    const out = ap(Mp, ca, sa * 1.05, 0).normalize();
    for (let r = 1; r < Rw; r++) { const q = r / (Rw - 1);
      const fl = o.flare(q, an), floor = p.z < .02;
      const dir = floor ? out.clone().multiplyScalar(.3).add(V3(0, 0, -1)).normalize() : down.clone().addScaledVector(out, fl).addScaledVector(lag, (o.lag ?? 5) * q).normalize();
      let n = p.clone().addScaledVector(dir, floor ? segC * .3 : segC); for (let it = 0; it < 2; it++) for (const cc of cols) gkOut(n, cc);
      seatFix(n); if (n.z < .012) n.z = .012; n = p.clone().addScaledVector(d0(n.sub(p)), floor ? segC * .3 : segC); for (const cc of cols) gkOut(n, cc); seatFix(n); if (n.z < .012) n.z = .012;
      col.push(n); p = n; }
    grid.push(col); }
  const wrap = Math.abs(o.an1 - o.an0 - 2 * Math.PI) < 1e-3;
  for (let r = 2; r < Rw; r++) for (let c = wrap ? 0 : 1; c < (wrap ? C - 1 : C - 1); c++) {
    const A = grid[c === 0 ? C - 2 : c - 1][r], B = grid[c + 1][r], M2 = A.clone().add(B).multiplyScalar(.5), cur = grid[c][r];
    const n = ap(Mp, Math.cos(anOf(c)), Math.sin(anOf(c)), 0), gap = M2.clone().sub(cur).dot(n); if (gap > 0) cur.addScaledVector(n, gap * .9); }
  if (wrap) for (let r = 0; r < Rw; r++) grid[C - 1][r] = grid[0][r].clone();
  const flut = Math.min(1, lag.length() * 18), [pa, pf] = o.pleat || [.007, 4.5];
  for (let c = 0; c < C; c++) for (let r = 0; r < Rw; r++) { const q = r / (Rw - 1), an = anOf(c), n = ap(Mp, Math.cos(an), Math.sin(an), 0);
    const fr = (an - o.an0) / (o.an1 - o.an0) * (o.saw || 1), saw = o.saw ? 2 * (fr - Math.floor(fr)) - 1 : 0;   // knife pleats: a sawtooth (a crisp fold every pleat)
    const f = (o.saw ? pa * saw : pa * Math.sin(an * pf + 1.1) + pa * .55 * Math.sin(an * pf * 2 - .6)) * q ** (o.pleatP ?? 2) + .004 * flut * q * Math.sin(an * 6 + (o.t || 0) * 9);
    grid[c][r] = grid[c][r].clone().addScaledVector(n, f); }
  return grid;
}
// ---------------------------------------------------------------- the feminine face drawer
// cols: { iris: [dark, light], lip, lipHi, brow, liner, inside, extra }   -> materials:
// 0 sclera, 1 ink, 2 cream line, 3 iris dark, 4 iris light, 5 mouth inside, 6 tongue / blush lines, 7 blush wash (additive), 8 nose, 9 blush halo,
// 10 lip, 11 lip highlight, 12 freckle / extra, 13 brow, 14 liner
function gkFaceMats(c) {
  const blush = new THREE.MeshBasicMaterial({ color: hex(c.blush || '#ff5a86'), transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending }), blush2 = blush.clone();
  return [flatM(c.sclera || '#f8f3ec'), flatM('#07060a'), flatM('#ece3d6'), flatM(c.iris[0]), flatM(c.iris[1]), flatM(c.inside || '#3d0f1d'), flatM('#ff9ab4'), blush, flatM(c.nose || '#4a3c48'), blush2,
    flatM(c.lip), flatM(c.lipHi), flatM(c.extra || '#d9b48f'), flatM(c.brow || '#ece3d6'), flatM(c.liner || '#07060a')];
}
// st: { ex, ey, R, H (height / width), tilt (outer-corner lift, + cat, - droopy), almond (pointed corners 0..1), lid (rest lid 0..1),
//       iris (size of R), hl (highlights 1..3), lashW [inner, outer], wing [len in R, lift], flicks (0..3), lower (lower lash ticks 0..3),
//       brow { y, len, thick, arch, tin, flat }, nose 'tick'|'dot'|'button', mouthW, lipK (lower lip size), cat (':3' smile), fang,
//       freckles [[u, v]...] mirrored, mark [u, v] a beauty mark (cream), blush0 (resting cheek colour), extra(F, w, live) }
// words: 'eyes, brows, mouth' (eyes normal|wide|half|blank|closed|happy|rage, brows level|up|raised|frown|sad, mouth dash|smile|grin|smirk|o|talk|zigzag|pout|laugh)
// live: { blink 0..1, gaze [x, y], browL, browR, open 0..1, blush 0..1 }
function gkFace(mesh, st, words, live = {}) {
  const [e = 'normal', b = 'level', m = 'dash'] = (words || 'normal, level, dash').split(',').map(s => s.trim());
  const F = new Face(), CR = 2, INK = 1, LN = 14;
  const ex = st.ex ?? .064, ey = st.ey ?? .004, R = (st.R ?? .031) * (e === 'wide' ? 1.1 : 1), ry = R * (st.H ?? 1.3) * (e === 'wide' ? 1.06 : 1);
  const tiltE = st.tilt ?? 0, alm = st.almond ?? 0;
  const blink = clamp(live.blink || 0, 0, 1);
  const lid0 = e === 'half' ? .42 : e === 'blank' ? .3 : e === 'rage' ? .44 : e === 'wide' ? 0 : (st.lid ?? .1);
  const lid = Math.max(lid0, blink), gaze = e === 'blank' ? [0, 0] : (live.gaze || [0, 0]);
  for (const sd of [-1, 1]) {
    const cx = sd * ex, cy = ey, left = sd > 0;
    const tl = u => (u - cx) * sd * tiltE;
    const shapeV = (u, v) => { const du = (u - cx) / R; return cy + (v - cy) * (1 - alm * du * du * (v > cy ? 1 : .6)) + tl(u); };
    const rt = e === 'rage' ? -sd * .4 : e === 'half' ? sd * .05 : 0;
    const lidAt = u => cy + ry - 2 * ry * lid + (u - cx) * rt * .6 + tl(u);
    const topAt = u => { const du = clamp((u - cx) / R, -1, 1); return shapeV(cx + du * R, cy + ry * Math.sqrt(Math.max(0, 1 - du * du))); };
    if (e === 'closed' || e === 'happy' || lid > .9) {
      const up = e === 'happy' ? 1 : -1, A = [cx - R * 1.05, cy - .004 * up], Bq = [cx, cy + .016 * up], Cq = [cx + R * 1.05, cy - .004 * up];
      F.stroke(quad(A, Bq, Cq).map(([u, v]) => [u, v + tl(u)]), .011, .011, CR, .0042);
      F.stroke([[cx + sd * R * 1.0, cy - .003 * up + tl(cx + sd * R)], [cx + sd * R * 1.42, cy + (up > 0 ? -.004 : .008) + tl(cx + sd * R * 1.42)]], .007, .002, CR, .0043);
      if (st.flicks > 1 && up < 0) F.stroke([[cx + sd * R * .7, cy - .002 + tl(cx + sd * R * .7)], [cx + sd * R * .95, cy - .014 + tl(cx + sd * R * .95)]], .005, .002, CR, .0043);
    } else {
      F.fan(ell(cx, cy, R, ry, 34).map(([u, v]) => [u, shapeV(u, v)]).map(([u, v]) => [u, Math.min(v, lidAt(u))]), 0, .004);
      const ir = R * (e === 'wide' ? .6 : e === 'blank' ? .62 : (st.iris ?? .76)), iry = ir * 1.14;
      const uc = cx + gaze[0] * R * .34 - sd * .002, vc = cy - ry * .1 + gaze[1] * ry * .25 + tl(uc);
      const clip = ([u, v]) => { const du0 = (u - cx) / R, sq = Math.max(.35, 1 - alm * du0 * du0 * (v > cy ? 1 : .6)), v0 = cy + (v - tl(u) - cy) / sq;
        const du = (u - cx) / R, dv = (v0 - cy) / ry, dd = Math.hypot(du, dv);
        if (dd > .95) { const k = .95 / dd; u = cx + (u - cx) * k; v = shapeV(u, cy + (v0 - cy) * k); }
        return [u, Math.min(v, lidAt(u) - .0012)]; };
      F.fan(ell(uc, vc, ir, iry, 26).map(clip), 3, .0047);
      F.fan(ell(uc, vc - iry * .38, ir * .72, iry * .42, 20).map(clip), 4, .005);
      F.fan(ell(uc, vc, ir * .42, iry * .46, 18).map(clip), INK, .0053);
      const hl = st.hl ?? 2;
      if (vc + iry * .62 < lidAt(uc - ir * .35)) F.fan(ell(uc - ir * .36, vc + iry * .42, ir * .3, ir * .3, 14), 0, .0058);
      if (hl > 1) F.fan(ell(uc + ir * .32, vc - iry * .45, ir * .12, ir * .12, 10).map(clip), 0, .0058);
      if (hl > 2) F.fan(ell(uc + ir * .05, vc + iry * .62, ir * .1, ir * .1, 8).map(clip), 0, .0059);
      // upper lash line (ink on the white) + wing past the outer corner
      const [lw0, lw1] = st.lashW || [.006, .012], [wl, wu] = st.wing || [.15, .5], L = [];
      for (let i = 0; i <= 14; i++) { const u = cx - sd * R * .98 + sd * R * 1.98 * i / 14; L.push([u, Math.min(topAt(u), lidAt(u)) + .0015]); }
      const oc = L[L.length - 1];
      if (wl > 0) for (let i = 1; i <= 4; i++) { const k = i / 4; L.push([oc[0] + sd * R * wl * k, oc[1] + R * wl * k * wu]); }
      F.stroke(L, lw0, lw1, LN, .0056);
      const tip = L[L.length - 1];
      const fl = st.flicks ?? 2;
      if (fl > 0) F.stroke([[tip[0] - sd * .002, tip[1] - .001], [tip[0] + sd * .012, tip[1] + .009]], .007, .002, CR, .0058);
      if (fl > 1) F.stroke([[tip[0] - sd * .007, tip[1] + .001], [tip[0] + sd * .003, tip[1] + .013]], .006, .002, CR, .0058);
      if (fl > 2) F.stroke([[tip[0] - sd * .013, tip[1] + .002], [tip[0] - sd * .007, tip[1] + .014]], .005, .002, CR, .0058);
      for (let k = 0; k < (st.lower ?? 1); k++) { const u0 = cx + sd * R * (.72 - k * .28), v0 = shapeV(u0, cy - ry * Math.sqrt(Math.max(0, 1 - ((u0 - cx) / R) ** 2)));
        F.stroke([[u0, v0 - .001], [u0 + sd * R * .22, v0 - .01]], .005, .002, CR, .0043); }
      if (e === 'blank') F.stroke([[cx - R * 1.05, lidAt(cx - R * 1.05) + .001], [cx + R * 1.05, lidAt(cx + R * 1.05) + .001]], .008, .008, INK, .0059);
    }
    // brows: each one on its own (one-brow raise)
    const B = st.brow || {}; let dy = 0, tin = B.tin || 0, arch = B.arch ?? .006;
    if (b === 'up') { dy = .016; arch += .004; }
    else if (b === 'raised') { if (left) { dy = .024; arch += .009; tin = -.003; } else { dy = -.003; tin = .004; arch = .003; } }
    else if (b === 'frown' || e === 'rage') { dy = -.006; tin = e === 'rage' ? -.02 : -.014; arch = 0; }
    else if (b === 'sad') { dy = .004; tin = .016; arch = -.002; }
    if (e === 'blank') { dy = .006; tin = 0; arch = .004; }
    dy += ((left ? live.browL : live.browR) || 0) * .012;
    const by = (B.y ?? .076) + dy, len = B.len ?? 1, ui = cx - sd * .027 * len, uo = cx + sd * .037 * len, th = B.thick ?? .0095;
    if (B.flat) sausage417(F, quad([ui, by + tin], [(ui + uo) / 2, by + arch + .003 + tin * .3], [uo, by - .002 - tin * .2], 10), th, 13, .0046);
    else F.stroke(quad([ui, by + tin], [(ui + uo) / 2, by + arch + .004 + tin * .3], [uo, by - .004 - tin * .2], 12), th, th * .45, 13, .0046);
  }
  // nose
  if (st.nose === 'dot') F.fan(ell(.0, -.046, .0045, .0035, 10), 8, .0044);
  else if (st.nose === 'button') { F.stroke(quad([-.008, -.047], [0, -.053], [.008, -.047], 8), .004, .004, 8, .0044); }
  else F.stroke([[.006, -.038], [-.001, -.052], [-.006, -.053]], .005, .004, 8, .0044);
  for (const [u, v] of st.freckles || []) for (const sd of [-1, 1]) F.fan(ell(sd * u, v, .0028, .0024, 8), 12, .0042);
  if (st.mark) F.fan(ell(st.mark[0], st.mark[1], .0032, .003, 10), 12, .0042);
  // blush: a pink wash over the cheeks (additive, reads on dark skin), resting colour blush0
  const bl = clamp(Math.max(live.blush || 0, st.blush0 || 0), 0, 1);
  if (bl > .02) { mesh.material[7].opacity = .55 * Math.sqrt(bl); mesh.material[9].opacity = .3 * Math.sqrt(bl);
    for (const sd of [-1, 1]) { F.fan(ell(sd * .068, -.046, .04, .021, 24), 9, .0035); F.fan(ell(sd * .068, -.046, .027, .014, 22), 7, .0036); }
    if (bl > .3) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const u = sd * (.054 + k * .013); F.stroke([[u - .004, -.052], [u + .004, -.039]], .004, .003, 6, .0041); } }
  // mouth
  const my = st.my ?? -.09, open = clamp(live.open || 0, 0, 1), MW = st.mouthW ?? 1, LK = st.lipK ?? 1;
  const lowerLip = (w, cy, bend = 0) => { F.fan(quad([-w, cy - .002], [0, cy - .017 * LK + bend], [w, cy - .002], 14).concat(quad([w * .8, cy - .003], [0, cy - .006 + bend * .5], [-w * .8, cy - .003], 10)), 10, .0041);
    F.fan(ell(w * .25, cy - .01 * LK + bend * .6, w * .2, .0022, 10), 11, .00415); };
  const lips = (w, h, tongue) => { F.fan(ell(0, my - h * .25, w + .0045, h + .0045, 24), CR, .0042); F.fan(ell(0, my - h * .25, w, h, 24), 5, .0047); if (tongue) F.fan(ell(0, my - h * .9, w * .62, h * .4, 16).map(([u, v]) => [u, Math.max(v, my - h * 1.2)]), 6, .0051); };
  if (m === 'talk' || (open > .12 && m !== 'o' && m !== 'zigzag' && m !== 'laugh')) {
    if (open < .12) { lowerLip(.014 * MW, my, 0); sausage417(F, [[-.017 * MW, my], [.017 * MW, my]], .0075, CR, .0044); }
    else lips(.019 * MW - .004 * open, .004 + .02 * open, open > .5);
  } else if (m === 'o') lips(.011, .015, false);
  else if (m === 'laugh') { const w = .03 * MW, top = my + .006, D = quad([-w, top], [0, my - .05], [w, top], 18).concat([[w * .9, top + .003], [-w * .9, top + .003]]);
    F.fan(D.map(([u, v]) => [u * 1.12, v + (v < top ? -.003 : .002)]), CR, .0042); F.fan(quad([-w * .9, top], [0, my - .043], [w * .9, top], 16), 5, .0047); F.fan(ell(0, my - .027, w * .5, .009, 14), 6, .0051);
    if (st.fang) F.fan([[w * .45, top - .001], [w * .62, top - .001], [w * .54, top - .011]], 0, .0052); }
  else if (m === 'grin') { const w = .031 * MW; F.fan(quad([-w, my + .006], [0, my - .036], [w, my + .006], 16).concat([[w * .84, my + .009], [-w * .84, my + .009]]), CR, .0042);
    F.fan(quad([-w * .8, my + .004], [0, my - .028], [w * .8, my + .004], 16), 5, .0047); F.fan(ell(0, my - .016, .012, .006, 14), 6, .0051);
    if (st.fang) F.fan([[w * .3, my + .004], [w * .48, my + .004], [w * .4, my - .006]], 0, .0052); }
  else if (m === 'smile' && st.cat) { lowerLip(.014 * MW, my - .006, -.003); sausage417(F, [[-.026, my + .008], [-.018, my - .005], [-.008, my - .006], [0, my + .001], [.008, my - .006], [.018, my - .005], [.026, my + .008]].map(([u, v]) => [u * MW, v]), .0072, CR, .0044); }
  else if (m === 'smile') { lowerLip(.017 * MW, my - .004, -.002); sausage417(F, quad([-.029 * MW, my + .009], [0, my - .012], [.029 * MW, my + .009], 14), .0075, CR, .0044); }
  else if (m === 'smirk') { lowerLip(.015 * MW, my - .002, 0); sausage417(F, quad([-.021 * MW, my - .002], [.006, my - .009], [.03 * MW, my + .013], 14), .0075, CR, .0044); }
  else if (m === 'zigzag') sausage417(F, Array.from({ length: 7 }, (_, i) => [(-.03 + i * .01) * MW, my + (i % 2 ? .007 : -.005)]), .0085, CR, .0044);
  else if (m === 'pout') { lowerLip(.011 * MW, my - .002, -.002); sausage417(F, quad([-.012, my - .004], [0, my + .006], [.012, my - .004], 10), .0075, CR, .0044); }
  else { lowerLip(.014 * MW, my, 0); sausage417(F, quad([-.016 * MW, my + .001], [0, my - .0015], [.016 * MW, my + .001], 8), .0075, CR, .0044); }
  if (st.extra) st.extra(F, { e, b, m }, live);
  setGeo(mesh, F.vs, F.fs, F.mi);
}
// the palm frame of a posed hand (after poseHand): p = palm centre, X along the fingers, Y thumb side, Z back of the hand
function gkPalm(o, s) { const gl = o['gl' + s], M4 = new THREE.Matrix4().makeRotationFromQuaternion(gl.quaternion); return { p: gl.position.clone(), X: ap(M4, 1, 0, 0), Y: ap(M4, 0, 1, 0), Z: ap(M4, 0, 0, 1), M: M4 }; }
// slender feminine hands (narrow palm, long fingers), as yuna's
function gkHands(o, mk, s, skin, k = 1) {
  buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.12 * k, a1 * .74, b1 * .7, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .88, b1 * .78, c1 * .8, m, .78, sq, off));
  o['gcf' + s].visible = false;
}
// a phone prop (rounded slab, lit screen); place with gkPhonePlace(ph, o, s) each frame
function gkPhone(mk, caseCol = '#22252c', seed = 1) {
  const g = new THREE.Group(); scene.add(g);
  const body = mk.rbox(.008, .072, .15, .004, cel417(caseCol, '#0c0d10', null, .6), .5); g.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.064, .138), new THREE.MeshBasicMaterial({ map: texCanvas(128, 256, (c, w, h) => { const r = rng(seed);
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f8fe8'); gr.addColorStop(1, '#a8d6ff'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.fillText('12:04', w / 2, 56);
    for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(255,255,255,${.55 + r() * .3})`; c.fillRect(14, 90 + i * 30, w - 28, 20); } }) }));
  scr.rotation.set(Math.PI / 2, 0, -Math.PI / 2, 'ZXY'); scr.position.set(-.0045, 0, 0); g.add(scr); scr.layers.enable(2); scr.layers.enable(0);
  g.userData.scr = scr; return g;
}
// hold the phone in the palm: screen faces the girl's eyes (-palm normal of a palm-up hand)
function gkPhonePlace(ph, o, s, sd) {
  const P0 = gkPalm(o, s), X = P0.X.clone(), Zb = P0.Z.clone();
  const pos = P0.p.clone().addScaledVector(X, .02).addScaledVector(Zb, -.022);
  const up = X.clone(), nrm = Zb.clone().multiplyScalar(1), side = up.clone().cross(nrm).normalize();
  ph.position.copy(pos); ph.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(nrm, side, up));
}
// a smooth Catmull-Rom curve through a few chain nodes (n points), and a corkscrew built on it (curls)
function gkCurve(pts, n) {
  const m = pts.length, at = u => { const f = u * (m - 1), i = Math.min(Math.floor(f), m - 2), s = f - i, p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, m - 1)];
    const s2 = s * s, s3 = s2 * s; return V3().addScaledVector(p0, -.5 * s3 + s2 - .5 * s).addScaledVector(p1, 1.5 * s3 - 2.5 * s2 + 1).addScaledVector(p2, -1.5 * s3 + 2 * s2 + .5 * s).addScaledVector(p3, .5 * s3 - .5 * s2); };
  return Array.from({ length: n }, (_, i) => at(i / (n - 1)));
}
function gkCork(pts, n, turns, rad, phase = 0) {
  const C = gkCurve(pts, n), out = []; let N = null;
  for (let i = 0; i < n; i++) { const T = C[Math.min(i + 1, n - 1)].clone().sub(C[Math.max(i - 1, 0)]).normalize();
    if (!N) N = Math.abs(T.z) < .9 ? V3(0, 0, 1).cross(T).normalize() : V3(1, 0, 0).cross(T).normalize(); else N.addScaledVector(T, -N.dot(T)).normalize();
    const B = T.clone().cross(N), u = i / (n - 1), ph = phase + turns * 2 * Math.PI * u, r = rad * Math.min(1, u * 5) * (1 - .3 * u);
    out.push(C[i].clone().addScaledVector(N, Math.cos(ph) * r).addScaledVector(B, Math.sin(ph) * r)); }
  return out;
}
// a curtain of hair: chains hung from anchors around the head, joined into a sheet (bobs, long backs); spec per column from colSpec(c, an)
// o: { an0, an1, cols, rows, anchor(J, an) V3, rest(an) [V3], seg, k0, k1, c, g, lim, cols(J) } -> grid [c][r]
function gkCurtain(H, o) {
  const grid = [];
  for (let c = 0; c < o.cols; c++) { const an = lerp(o.an0, o.an1, c / (o.cols - 1));
    const x = gkSim(H, { anchor: J => o.anchor(J, an, c), frame: J => J.Mh, rest: o.rest(an, c), seg: o.segOf ? o.segOf(an, c) : o.seg, k0: o.k0, k1: o.k1, c: o.c, g: o.g, lim: o.lim, cols: o.colliders });
    grid.push(gkCurve(x, o.rows)); }
  // neighbours keep a little apart radially (no crossing strands): average the radial distance with the neighbours
  return grid;
}
// a feminine torso (as yuna's): waist pinch at u ~ .18, a soft modest bust line at u ~ .68, narrow shoulders; o { waist, bust, wide, deep, jacket }
// returns the mesh; gkTorsoFront(o, z, y) = the front surface x at chest-local z (for buttons, plackets)
function gkTorsoShape(o = {}) {
  const W = o.waist ?? 1, Bu = o.bust ?? 1, bell = q => Math.exp(-(q * q));
  return (x, y, z) => { const u = (z + .25) / .5, fr = Math.max(0, x / .09);
    const w = .8 + .16 * ss((u - .18) / .5) - .1 * W * bell((u - .18) / .14) + .05 * Bu * bell((u - .68) / .12) - .08 * ss((u - .88) / .12);
    return [x * (.86 + .1 * ss((u - .2) / .5) - .06 * W * bell((u - .18) / .14)) + .016 * Bu * fr * bell((u - .68) / .1), y * w, z]; };
}
function gkTorso(mk, mat, o = {}, extra = null) {
  const f = gkTorsoShape(o), k = o.scale || [1, 1, 1];
  const G = new RoundedBoxGeometry(.18, .235, .5, 12, .07), Pp = G.attributes.position;   // 12 segments: a smooth cel terminator on light fabrics
  for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), y = Pp.getY(i), z = Pp.getZ(i); let p = f(x, y, z); p = [p[0] * k[0], p[1] * k[1], p[2] * k[2]]; if (extra) p = extra(p[0], p[1], p[2], x, y, z); Pp.setXYZ(i, p[0], p[1], p[2]); }
  G.computeVertexNormals(); return mk.geom(G, mat, 1);
}
function gkTorsoFront(o, z, y = 0) { return gkTorsoShape(o)(.09, y, z)[0] * ((o.scale || [1])[0]); }
// sway a group (bangs, a bun) after the head with a lagged virtual lock (yuna's bang sway): pivot local to the head
function gkSway(H, J, grp, anchor = [.1, 0, .17], rest = [.55, 0, -.83], o = {}) {
  const rd = V3(...rest).normalize(), seg = o.seg ?? .12;
  const bt = gkSim(H, { anchor: Jh => gkHpt(Jh, ...anchor), frame: Jh => Jh.Mh, rest: [rd], seg, k0: o.k ?? 240, k1: o.k ?? 240, c: o.c ?? 13, g: [0], cols: () => [], lim: o.lim ?? .3 })[1];
  const dv = bt.clone().sub(J.hc).applyMatrix4(J.Mh.clone().transpose()).sub(V3(...anchor).addScaledVector(rd, seg));
  const mx = o.max || [.22, .18];
  grp.rotation.set(clamp(dv.y / .1 * (o.gain ?? 1), -mx[0], mx[0]), clamp(-dv.x / .1 * (o.gain ?? 1), -mx[1], mx[1]), 0);
  return dv;
}
// a light map for knife-pleated cloth: n pleats across u, each shaded from light (the fold) to dark (the tuck), a pressed crease line
function gkPleatTex(n, seed, o = {}) {
  return texCanvas(1024, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = o.paper || '#eceae6'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const x0 = i * w / n, g2 = c.createLinearGradient(x0, 0, x0 + w / n, 0); g2.addColorStop(0, 'rgba(255,255,255,.18)'); g2.addColorStop(.75, 'rgba(0,0,0,.05)'); g2.addColorStop(1, 'rgba(0,0,0,.3)');
      c.fillStyle = g2; c.fillRect(x0, 0, w / n, h); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x0 + w / n - 2, 0, 2, h); }
    if (o.plaid) { for (let x = 0; x < w; x += 48) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, 0, 16, h); c.fillStyle = `rgba(${o.plaid},.55)`; c.fillRect(x + 30, 0, 3, h); }
      for (let y = 0; y < h; y += 48) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, y, w, 16); c.fillStyle = `rgba(${o.plaid},.55)`; c.fillRect(0, y + 30, w, 3); } }
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${.02 + r() * .02})`; c.fillRect(0, y, w, 1); }
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h - 6, w, 2); });
}
