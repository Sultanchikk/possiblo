// Tartarus cast kit (lead, 2026-12-16): shared builders for the film's 417-style cast.
// Include after shaders/anime.js and characters/protagonist417.js. Every role has its own file (characters/<id>.js) with its own geometry;
// this kit only holds joint math, painted textures and the actor wrapper that every role reuses.
//   const a = tkActor(build, { id, scale, home: [V3(x, y, 0), yaw], keys })   build(o, mk) fills o and returns poseVisual(J, t)
//   tkPose(a, t) -> world joints (J) after posing; a.root carries scale and position, so the rig works at the character's own size.
// Coordinates: Z up, metres, the rig is in Kirito's units (DIM); a.root.scale makes the role bigger or smaller without new IK.

const TK = {};
TK.r = rng(4170);
// ---- meshes with ink hulls (width in 417 outline units, so every role inks like Kirito)
function tkMk(width = 1) {
  const ol = w => anime.outline * width * w;
  return {
    cap: (l, a, b, m, w = .78) => M(geo(...capsuleGeo(l, a, b)), m, ol(w)),
    oval: (a, b, c, m, w = .78, sq = null, off = [0, 0, 0], seg = 28, rings = 16) => M(geo(...ellipGeo(a, b, c, seg, rings, sq, off)), m, ol(w)),
    rbox: (x, y, z, r, m, w = 1, bend = null) => { const G = new RoundedBoxGeometry(x, y, z, 4, r); if (bend) { const P = G.attributes.position; for (let i = 0; i < P.count; i++) { const v = bend(P.getX(i), P.getY(i), P.getZ(i)); P.setXYZ(i, v[0], v[1], v[2]); } G.computeVertexNormals(); } return M(G, m, ol(w)); },
    tube: (top, bot, len, m, w = 1, seg = 24) => M(new THREE.CylinderGeometry(top, bot, len, seg).rotateX(Math.PI / 2).translate(0, 0, len / 2), m, ol(w)),
    torus: (R, r, m, w = .5, arc = Math.PI * 2) => M(new THREE.TorusGeometry(R, r, 8, 32, arc), m, ol(w)),
    geom: (G, m, w = 1) => M(G, m, ol(w)),
    raw: (G, m) => { const x = new THREE.Mesh(G, m); x.castShadow = true; x.receiveShadow = true; scene.add(x); return x; },
  };
}
// ---- decal: a painted plane glued to a part (stencils, patches, logos); faces +X of its parent by default
function tkDecal(parent, tex, w, h, pos, rot = [Math.PI / 2, 0, Math.PI / 2], lit = true) {   // default faces +X (front); [PI/2, 0, -PI/2] faces -X (back)
  const mat = lit ? cel417('#ffffff', '#9aa0ad', null, 0, tex) : new THREE.MeshBasicMaterial({ map: tex });
  Object.assign(mat, { transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, depthWrite: false });
  const d = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); d.rotation.set(...rot, 'ZXY'); d.position.set(...pos); parent.add(d); return d;
}
// ---- painted textures (all invented; no real brands)
function tkFabric(base, seed, o = {}) {   // woven cloth with fading, stains, stitched seams; a light map (the material colour carries the hue)
  return texCanvas(512, 512, (c, w, h) => {
    const r = rng(seed); c.fillStyle = o.paper || '#eceef1'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.03})`; c.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${0.015 + r() * 0.02})`; c.fillRect(x, 0, 1, h); }
    for (let i = 0; i < (o.stains ?? 14); i++) { const x = r() * w, y = r() * h, rr = 8 + r() * 46; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(${o.stain || '40,32,24'},${0.16 + r() * 0.16})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    for (let i = 0; i < (o.fade ?? 8); i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(255,255,255,.10)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.setLineDash([6, 5]); c.lineWidth = 2; for (const x of o.seams || [w * 0.5]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 6, h); c.stroke(); } c.setLineDash([]);
  });
}
function tkPlate(base, seed, o = {}) {   // painted armour / steel plate: brushed streaks, chips to bare metal, scratches, grime in the low edge
  return texCanvas(512, 512, (c, w, h) => {
    const r = rng(seed); c.fillStyle = o.paper || '#dfe2e7'; c.fillRect(0, 0, w, h);   // a light map: the material colour carries the hue
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 18 + r() * 60, 1); }
    for (let i = 0; i < (o.chips ?? 40); i++) { const x = r() * w, y = r() * h; c.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.5})`; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 7, rr = 2 + r() * 6; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); }
    c.strokeStyle = 'rgba(230,235,240,.25)'; for (let i = 0; i < 26; i++) { c.lineWidth = 0.6 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 30); c.stroke(); }
    const gg = c.createLinearGradient(0, h * 0.55, 0, h); gg.addColorStop(0, 'rgba(20,14,10,0)'); gg.addColorStop(1, 'rgba(20,14,10,.38)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    if (o.rivets) { c.fillStyle = 'rgba(0,0,0,.5)'; for (const [x, y] of o.rivets) { c.beginPath(); c.arc(x * w, y * h, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x * w - 1.5, y * h - 1.5, 2.5, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.5)'; } }
  });
}
function tkStencil(text, o = {}) {   // white spray stencil with bridges and overspray
  const w = o.w || 512, h = o.h || 256;
  return texCanvas(w, h, (c) => {
    const r = rng(o.seed || 7); c.clearRect(0, 0, w, h);
    c.font = `900 ${o.size || h * 0.78}px "DejaVu Sans Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = o.color || 'rgba(238,236,230,.94)'; c.shadowColor = o.color || 'rgba(238,236,230,.5)'; c.shadowBlur = 6; c.fillText(text, w / 2, h / 2 + 4);
    c.shadowBlur = 0; c.globalCompositeOperation = 'destination-out';
    for (let x = 0; x < w; x += (o.size || h * 0.78) * 0.6) c.fillRect(x + w * 0.02, h * 0.47, 5, h * 0.06);   // stencil bridges
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); }   // worn paint
  });
}
// ---- the actor wrapper: one root group per role (scale, position), rig in Kirito units at the local origin
function tkActor(build, opt) {
  const id = opt.id, before = new Set(scene.children);
  const o = {}, mk = tkMk(opt.ink ?? 1 / Math.max(opt.scale || 1, .01) * (opt.inkScale ?? 1));
  const poseVisual = build(o, mk, opt);
  const root = new THREE.Group(); scene.add(root);
  for (const c of scene.children.slice()) if (!before.has(c) && c !== root) root.add(c);
  root.scale.setScalar(opt.scale || 1);
  const home = opt.home || [V3(), 0];
  root.position.copy(home[0]); HOME[id] = [V3(), home[1]];
  KEYS[id] = opt.keys || [[0, P({ hz: .915, lean: 0, twist: 0, hp: 0, LF: [.085, .114], RF: [-.085, -.114], LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1 })]];
  const a = { who: id, id, o, root, poseVisual, scale: opt.scale || 1, opt };
  return a;
}
function tkPose(a, t) {   // pose in local space; returns joints in WORLD space (for cameras and contacts)
  const J = rig(a.id, t); a.poseVisual(J, t); a.J = J;
  a.root.updateMatrixWorld(true);
  const W = {}; for (const k in J) W[k] = J[k] && J[k].isVector3 ? a.root.localToWorld(J[k].clone()) : J[k];
  a.W = W; return W;
}
function tkShow(a, v) { a.root.visible = v; }
// ---- shared pose helpers in Kirito units
const tkNeutral = { hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1, stepH: .1, calm: 1 };
const tkAt = (x, e = {}) => P({ ...tkNeutral, hx: x, LF: [x + .085, .114], RF: [x - .085, -.114], ...e });
// the core rig rotates hx/hy by the pose yaw: keep the hips over world x (home frame) while the body turns
const tkAtYaw = (x, yaw, e = {}, y = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw); return tkAt(x, { LF: [x + .085, .114], RF: [x - .085, -.114], ...e, yaw, hx: x * c + y * s, hy: y * c - x * s }); };
// walk keys with planted feet (alternating), x0 -> x0 + n*step along +x of the role's home yaw
// One key per foot contact (a foot that changes between two keys is in the air, the core arcs it by stepH), the last step closes the feet.
function tkWalk(t0, x0, n, step, dt, base = {}, sw = .19, wide = .1) {
  const K = []; let fl = x0 + .085, fr = x0 - .085;
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? -1 : 1, hx = x0 + (i + 1) * step, last = i === n - 1;
    if (s > 0) fl = last ? hx + .085 : hx + step * .5; else fr = last ? hx - .085 : hx + step * .5;
    K.push([t0 + (i + 1) * dt, tkAt(hx, { ...base, LF: [fl, wide], RF: [fr, -wide], hz: (base.hz ?? .9) - (last ? 0 : .018), roll: last ? 0 : s * .028, lean: (base.lean ?? 0) + (last ? 0 : .06),
      twist: last ? 0 : -s * .15, RH: last ? (base.RH || [.06, -.23, .704]) : [.06 + s * sw, -.22, .75], LH: last ? (base.LH || [.06, .23, .704]) : [.06 - s * sw, .22, .75], stepH: base.stepH ?? .085 }), last ? 'out' : 'lin']);
  }
  return K;
}
// ---- generic species face on the head sphere (eyes/brows/mouth from the shot-table words); every role passes its own style
function tkFaceWords(words) {
  const [e = 'normal', b = 'level', m = 'dash'] = (words || 'normal, level, dash').split(',').map(s => s.trim());
  return { e, b, m };
}
// ---- species faces: one drawer, every role passes its own style (eye shape, brow weight, mouth kind, colours)
// style: { eyeR, eyeY, eyeX, eyeH (height/width), pupil (0..1 of eyeR, 0 = none), brow: width, browY, mouthY, mouthW, lids, cols: [white, dark, accent] }
// words: 'eyes, brows, mouth' from the shot table (normal|rage|wide|closed|happy, level|frown|raised|sad, dash|o|shout|grim|zigzag|smile|smirk)
function tkFace(mesh, st, words, live = {}) {
  const { e, b, m } = tkFaceWords(words), F = new Face(), C0 = 0, C1 = 1, LW = st.lw || .017;
  const ex = st.eyeX ?? .072, ey = st.eyeY ?? .015, R = (st.eyeR ?? .028) * (e === 'wide' ? 1.18 : 1), ry = R * (st.eyeH ?? 1.1);
  const blink = live.blink ? clamp(live.blink, 0, 1) : 0, lid = e === 'closed' ? 1 : Math.max(blink, e === 'rage' ? .42 : e === 'happy' ? .5 : (st.lids ?? .12));
  const gaze = live.gaze || [0, 0];
  for (const sd of [-1, 1]) {
    const cx = sd * ex, tilt = e === 'rage' || b === 'frown' ? -sd * .35 : b === 'sad' ? sd * .3 : 0;
    const lidAt = u => ey + ry - 2 * ry * lid + (u - cx) * tilt * .6;
    if (lid > .92) F.stroke(quad([cx - R, ey - .004], [cx, ey - .012], [cx + R, ey - .004]), LW * .9, LW * .9, C1, .004);
    else {
      F.fan(ell(cx, ey, R, ry, 28).map(([u, v]) => [u, Math.min(v, lidAt(u))]), st.sclera ?? C0, .004);
      if (st.pupil) { const pr = R * st.pupil * (e === 'wide' ? .7 : 1), pu = cx + gaze[0] * R * .4 - sd * .003, pv = ey - ry * .05 + gaze[1] * ry * .3;
        F.fan(ell(pu, pv, pr, pr * 1.1, 18).map(([u, v]) => [u, Math.min(v, lidAt(u) - .002)]), st.iris ?? C1, .0052);
        if (pv + pr * .5 < lidAt(pu)) F.fan(ell(pu + sd * pr * .3, pv + pr * .35, pr * .28, pr * .28, 10), 0, .0058); }
      F.stroke([[cx - R * 1.15, lidAt(cx - R * 1.15) + .002], [cx + R * 1.15, lidAt(cx + R * 1.15) + .002]], LW * (st.lidW ?? .8), LW * (st.lidW ?? .8), C1, .0045);
    }
    if (st.brow !== 0) { const by = (st.browY ?? .075) + (b === 'raised' ? .02 : b === 'frown' ? -.012 : 0) + (live.brow || 0) * .012, bw = st.brow ?? .034,
        tl = b === 'frown' || e === 'rage' ? .02 : b === 'sad' ? -.018 : b === 'raised' ? -.004 : 0;
      F.stroke(quad([cx - sd * bw * .9, by - tl], [cx, by + .006 - tl * .3], [cx + sd * bw, by + tl * .4]), LW * (st.browW ?? 1.2), LW * (st.browW ?? 1.2) * .8, st.browC ?? C0, .0046); }
  }
  const my = st.mouthY ?? -.085, w = (st.mouthW ?? .04) * (live.mw || 1), open = live.open ?? 0, mc = st.mouthC ?? C0;
  if (m === 'o' || (m !== 'shout' && open > .35)) { const mh = Math.max(.018, open * .035); F.fan(ell(0, my, w * .45 + .005, mh + .005, 20), mc, .004); F.fan(ell(0, my, w * .45 - .003, mh - .003, 20), C1, .0046); }
  else if (m === 'shout') { const mh = .034 + open * .01; F.fan(ell(0, my - .006, w * .9, mh, 24).map(([u, v]) => [u, Math.min(v, my + .012)]), mc, .004); F.fan(ell(0, my - .006, w * .9 - .007, mh - .007, 24).map(([u, v]) => [u, Math.min(v, my + .006)]), C1, .0046); }
  else if (m === 'zigzag') F.stroke(Array.from({ length: 7 }, (_, i) => [-w + i * w / 3, my + (i % 2 ? .011 : -.006)]), LW, LW, mc, .0044);
  else if (m === 'grim') F.stroke(quad([-w, my - .008], [0, my + .004], [w, my - .008]), LW * 1.1, LW * 1.1, mc, .0044);
  else if (m === 'smile') F.stroke(quad([-w, my + .01], [0, my - .014], [w, my + .01]), LW, LW, mc, .0044);
  else if (m === 'smirk') F.stroke(quad([-w * .8, my - .002], [w * .15, my - .014], [w, my + .014]), LW, LW, mc, .0044);
  else F.stroke([[-w, my], [w, my]], LW, LW, mc, .0044);
  if (st.extra) st.extra(F, { e, b, m }, live);
  setGeo(mesh, F.vs, F.fs, F.mi);
}
// running keys: one key per contact, hips low and forward, arms pump bent (elbows 90°), feet arc high
function tkRun(t0, x0, n, stride, dt, base = {}, side = 0) {
  const K = []; let fl = x0 + stride * .25, fr = x0 - stride * .25;
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? -1 : 1, hx = x0 + (i + 1) * stride * .5;
    if (s > 0) fl = hx + stride * .3; else fr = hx + stride * .3;
    K.push([t0 + (i + 1) * dt, tkAt(hx, { hz: .8, lean: .38, hp: -.12, twist: -s * .3, roll: s * .05, LF: [fl, .09 + side], RF: [fr, -.09 + side], stepH: .2,
      LH: [.14 - s * .34, .24, 1.02 - s * .14], RH: [.14 + s * .34, -.24, 1.02 + s * .14], cL: .75, cR: .75, poleL: [-1, .3, -.3], poleR: [-1, -.3, -.3], idle: 0, ...base }), 'lin']);
  }
  return K;
}
function d0(v) { return v.lengthSq() > 1e-9 ? v.normalize() : v.set(1, 0, 0); }   // normalize in place, safe for zero vectors
// ---- lumpy rock geometry (stone skin plates, boulder heads): an icosphere with seeded radial noise and flat facets
function tkRockGeo(rx, ry, rz, seed, detail = 1, amp = .16) {
  const G = new THREE.IcosahedronGeometry(1, detail), P = G.attributes.position, r = rng(seed), bumps = Array.from({ length: 7 }, () => [V3(r() - .5, r() - .5, r() - .5).normalize(), (r() - .3) * amp]);
  for (let i = 0; i < P.count; i++) { const v = V3(P.getX(i), P.getY(i), P.getZ(i)).normalize(); let k = 1; for (const [d, a] of bumps) k += a * Math.max(0, v.dot(d)) ** 3; P.setXYZ(i, v.x * rx * k, v.y * ry * k, v.z * rz * k); }
  G.computeVertexNormals(); return G;
}
function tkStoneTex(seed, base = '#d9d2c8') {   // cracks, pits and lichen-free grime: a light map, the material carries the hue
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .12})`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); }
    c.strokeStyle = 'rgba(30,20,14,.7)'; for (let i = 0; i < 14; i++) { c.lineWidth = 1 + r() * 2.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (r() - .5) * 70; y += (r() - .5) * 70; c.lineTo(x, y); } c.stroke(); } });
}
// ---- a second arm pair (four-armed roles): shoulder point, hand target [fwd, left, up] in the role's yaw frame, IK with Kirito's arm lengths
function tkArm2(J, side, sh, target, pole, k = 1) {
  const p = J.p, ground = V3(J.hip.x, J.hip.y, 0), hand = ground.add(ap(J.Y, target[0], target[1], target[2] + (p.hz - .8)));
  const [el, wr] = ik(sh, hand, DIM.ua * k, DIM.fa * k, pole); J['sh' + side] = sh; J['el' + side] = el; J['wr' + side] = wr; return J;
}
// ---- simple mitt hand for crowd LOD and claws: palm + thumb ovals oriented down the forearm
function tkMitt(o, s, mat, mk, size = 1) { o['gl' + s] = mk.oval(.06 * size, .055 * size, .05 * size, mat, .7, null, [.03 * size, 0, 0]); o['th' + s] = mk.oval(.025 * size, .02 * size, .03 * size, mat, .5); }
function tkPoseMitt(o, s, sd, J, size = 1) { const wr = J['wr' + s], d = d0(wr.clone().sub(J['el' + s])), Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(d, -Z.dot(d)); d0(Z); const Y = Z.clone().cross(d);
  place(o['gl' + s], wr.clone().addScaledVector(d, .02 * size), new THREE.Matrix4().makeBasis(d, Y, Z)); o['th' + s].position.copy(wr.clone().addScaledVector(d, .05 * size).addScaledVector(Y, -sd * .035 * size)); o['th' + s].quaternion.setFromUnitVectors(ZUP, d); }
// shared prisoner trousers and boots (every species wears the station's grey legs; species feet show where the suit tears)
function tkSuitMats(seed, tint = '#a3a9b2') { const T = tkFabric('#8d939b', seed, { stains: 18, fade: 10 }); return { suit: cel417(tint, '#4f5560', '#7b818b', .8, T), suitD: cel417('#7c828c', '#3a3f48', '#5b616b', .6, T) }; }
function tkFeetBasis(J) { const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize(); let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize(); return new THREE.Matrix4().makeBasis(fd, side, up); }

// ---------------------------------------------------------------- tkGrade: the light colour of a set
// The toon shader uses light only to pick the cel step, so a coloured light (alarm red, spark orange) is a palette multiply on every toon material:
// lit tone x base, shaded tones x shade, rim colour replaced. Unlit MeshBasic parts (faces, decals) take the base tint; emitters on layer 2 keep their colour.
// Originals are kept in material.userData.g0, so calls do not accumulate. Call once per frame after the scene is built.
function tkGrade(base, shade, rim = null) {
  base = hex(base); shade = hex(shade);
  scene.traverse(m => { if (!m.material || m.layers.isEnabled(2)) return;
    for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
      const U = mat.userData && mat.userData.U;
      if (U) { const g0 = mat.userData.g0 || (mat.userData.g0 = { b: U.uBase.value.clone(), s: U.uShade.value.clone(), m: U.uMid.value.clone(), r: U.uRim.value.clone() });
        U.uBase.value.copy(g0.b).multiply(base); U.uShade.value.copy(g0.s).multiply(shade); U.uMid.value.copy(g0.m).multiply(shade).lerp(U.uBase.value, .25);
        U.uRim.value.copy(rim ? hex(rim) : g0.r); }
      else if (mat.isMeshBasicMaterial && mat.color) { const g0 = mat.userData.c0 || (mat.userData.c0 = mat.color.clone()); mat.color.copy(g0).multiply(base); }
    } });
}

// ---------------------------------------------------------------- tkLook: flat 2D anime palette (user 2026-12-16: "bright flat 2-step cel, no dark 3D murk")
// Plan: every toon material becomes exactly two flat tones: lit = original base x `base`; shadow = original base x `shadeK` (one hard band,
// cool slate-lavender in corridors, derived from the material's own hue so black heads stay black); the mid tone is switched off;
// the Fresnel rim is capped at `rimMax` (<= .15) and neutral, so no glowing halo around dark silhouettes. Unlit parts take `base`.
function tkLook(base = '#ffffff', shadeK = [.54, .58, .72], rimMax = .15, rimCol = '#efeef4') {
  const B = hex(base), Sk = new THREE.Color(shadeK[0], shadeK[1], shadeK[2]), Rc = hex(rimCol);
  scene.traverse(m => { if (!m.material || m.layers.isEnabled(2)) return;
    for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
      const U = mat.userData && mat.userData.U;
      if (U) { const g0 = mat.userData.g0 || (mat.userData.g0 = { b: U.uBase.value.clone(), s: U.uShade.value.clone(), m: U.uMid.value.clone(), r: U.uRim.value.clone(), ra: U.uRimAmt.value, hm: U.uHasMid.value });
        U.uBase.value.copy(g0.b).multiply(B); U.uShade.value.copy(g0.b).multiply(Sk).multiply(B); U.uMid.value.copy(U.uShade.value); U.uHasMid.value = 0;
        U.uRimAmt.value = Math.min(g0.ra, rimMax); U.uRim.value.copy(Rc); }
      else if (mat.isMeshBasicMaterial && mat.color) { const g0 = mat.userData.c0 || (mat.userData.c0 = mat.color.clone()); mat.color.copy(g0).multiply(B); }
    } });
}

// ---------------------------------------------------------------- ink2 module 3 (CharacterAnimation, lead 2026-12-16): on twos + hand-drawn irregular volumes
// Plan: poses sample the rig at tkTwos(T) = floor(T * 15) / 15 (15 poses a second, the camera, VFX and root flights stay at 30 fps);
// tkWarp(actor, amp): once after the build, every body part's vertices move inward, radially from the part's centre, by amp * size * noise(p * k),
// k = 2.2 / size (a few soft bumps per part), seeded per part; only across the part (the component along the part's long axis is kept), so joints
// never open. Hulls share the geometry, so the ink follows. Skipped: faces (rebuilt per frame), MeshBasic decals, Kirito's head (his approved design).
const tkTwos = (T, fps = 15) => Math.floor(T * fps + 1e-6) / fps;
function tkWarp(a, amp = .06, skip = []) {
  const done = new Set(), r = rng(a.id.length * 131 + 7);
  const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const n3 = (x, y, z) => { const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), sz = fz * fz * (3 - 2 * fz);
    const L = (a1, b1, t) => a1 + (b1 - a1) * t, c = (dx, dy, dz) => h3(ix + dx, iy + dy, iz + dz);
    return L(L(L(c(0, 0, 0), c(1, 0, 0), sx), L(c(0, 1, 0), c(1, 1, 0), sx), sy), L(L(c(0, 0, 1), c(1, 0, 1), sx), L(c(0, 1, 1), c(1, 1, 1), sx), sy), sz); };
  a.root.traverse(m => {
    if (!m.isMesh || !m.geometry || done.has(m.geometry) || skip.includes(m)) return;
    if (Array.isArray(m.material) || m.material.isMeshBasicMaterial || m.material.transparent || (m.material.uniforms && m.material.uniforms.ink)) return;
    const G = m.geometry, P = G.attributes.position, N = G.attributes.normal; if (!P || !N || P.count < 24) return; done.add(G);
    for (let i = 0; i < P.count; i++) if (!Number.isFinite(P.getX(i) + P.getY(i) + P.getZ(i))) P.setXYZ(i, 0, 0, 0);   // never let one bad vertex poison the bounds
    G.computeBoundingBox(); const bb = G.boundingBox, sz = bb.getSize(V3()), size = Math.max(sz.x, sz.y, sz.z), k = 2.2 / Math.max(size, .02), off = r() * 100;
    if (Math.min(sz.x, sz.y, sz.z) < .045) { done.delete(G); return; }   // thin parts (stripes, straps, plates) keep their shape
    const ax = sz.x >= sz.y && sz.x >= sz.z ? 0 : sz.y >= sz.z ? 1 : 2, lng = size > 1.8 * Math.min(sz.x, sz.y, sz.z) ? ax : -1, ctr = bb.getCenter(V3()).toArray();
    for (let i = 0; i < P.count; i++) { const v = [P.getX(i), P.getY(i), P.getZ(i)];
      const d = -n3(v[0] * k + off, v[1] * k, v[2] * k) * amp * size;   // dents only: welded (a pure function of the position), never covers a decal
      const rv = [v[0] - ctr[0], v[1] - ctr[1], v[2] - ctr[2]]; if (lng >= 0) rv[lng] = 0; const L = Math.hypot(...rv); if (L < 1e-5) continue;
      P.setXYZ(i, v[0] + rv[0] / L * d, v[1] + rv[1] / L * d, v[2] + rv[2] / L * d); }
    P.needsUpdate = true; G.computeBoundingSphere(); });
}

// live pupils for Kirito's 417 face (from c02, user 2026-12-16): held glances that jump in 2 frames (saccades), a new target every 0.5-1.3 s;
// returns { gaze, gazeY } in eye radii for face417: K.face = Object.assign(KF.sample(t), tkSaccade(t)).
const tkHash01 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function tkSaccade(t, seed = 0) { let t0 = 0, i = 0; while (true) { const d = .5 + .8 * tkHash01(i * 3 + 1 + seed); if (t0 + d > t) break; t0 += d; i++; }
  const at = k => k < 0 ? [0, 0] : [(tkHash01(k * 3 + 2 + seed) - .5) * .5, (tkHash01(k * 3 + 3 + seed) - .5) * .28], a = at(i - 1), b = at(i), u = Math.min(1, (t - t0) / .066);
  return { gaze: a[0] + (b[0] - a[0]) * u, gazeY: a[1] + (b[1] - a[1]) * u }; }
