// yuna: the heroine of monk_crush (BIBLE §5). Design sheet (STUDIO417: an original hero-quality build at Kirito's finish):
// role: the girl who followed him to the temple; deadpan, teasing, warm underneath. Her weapon is the perfectly blank receptionist face.
// centre of gravity: low and settled when she kneels (she owns the floor: seiza, chin on fists); light and forward on her feet, quick little steps.
// proportions: 0.95 x Kirito's rig (tkActor scale), slim: narrow shoulders, small waist; a head a touch smaller and taller than his round one
//   (oval .9/.86/.95 of R_HEAD) with a soft rounded chin; long neck line; small hands; big eyes (1.2 x Kirito's, tall, with whites and irises).
// silhouette at thumbnail: a slim figure crowned by a HIGH PONYTAIL that arcs back and swings (the one shape nobody else in the film has),
//   a yellow scrunchie at its root (her only colour accent); the apron skirt flares off the hips. Kirito = round bald head; she = ponytail.
// colour: dark skin with the channel's ink look (Kirito's skin values), blue-black hair, a dark slate top, a warm grey work apron, charcoal
//   trousers, cream split-toe socks; the yellow scrunchie.
// expression range: big brown-amber irises with two highlights, a black lash line with cream lash flicks (they read on dark skin), thin cream
//   brows that move independently (one-brow raise!), a small nose tick; mouths: dash, smile, grin, smirk, o, talk (lip-sync open), zigzag (anger,
//   clean, no teeth), pout; eyes: normal, wide, half, blank (the receptionist face: lids level at a third, pupils dead centre, nothing moves),
//   closed (content ‿), happy (^^), rage. Blush = a pink wash over both cheeks and the bridge of the nose (+ three fine lines).
// garment construction: a fitted dark slate long-sleeve top, sleeves rolled above the elbow (thick roll with a fold), round neckline;
//   a grey canvas work apron: a bib with a stitched patch pocket, a neck strap, straps crossing in an X on the back to the waistband, the
//   waistband tied in a bow at the back with two live tails, a knee-length skirt with a split double pocket and a bound hem; straight charcoal
//   trousers with turned-up cuffs; cream split-toe indoor socks with a grey sole pad.
// material response: matte skin; blue-black hair with a cool rim; canvas apron (weave, chalk dust, a worn pocket edge); soft cotton top;
//   the scrunchie a puffy ruffled yellow.
// signature gesture: the blank receptionist face + a tiny bow; chin on both fists; the one-brow raise; a 5° head tilt when she is pleased.
// walk rhythm: quick light steps (cadence .9 of Kirito's), small stride, the ponytail bouncing on every step and settling after she stops.
//
// Contract: yuna417(id = 'YU', { home, keys, scale }) -> tkActor (like lyra417).
//   a.face = 'eyes, brows, mouth' words (eyes normal|wide|half|blank|closed|happy|rage, brows level|up|raised|frown|sad, mouth
//   dash|smile|grin|smirk|o|talk|zigzag|pout); a.live = { blink 0..1, gaze [x, y], browL, browR (extra lift, 1 = 1.2 cm), open 0..1 (lip-sync),
//   blush 0..1 }. yunaHead(a) = world centre of her head (for cameras).
//   Kneeling: the core rig cannot kneel. Set a.kneel = [[t, KP, ease], ...] (pose keys from characters/yuna_poses.js) and her joints come from
//   yunaKneelJ (a pure function of t); a.kneel = null returns her to the standing rig (KEYS).
//   Live hair and cloth: ponytail, side locks and apron-bow tails are spring chains; the apron skirt is a drape solved every frame against her
//   thighs, lap and the floor with a spring lag from the hip. Both are reconstructed from her own pose history (yunaJoints(a, t - k/60),
//   1 s window): a pure function of t, so seeks and parallel renders agree. If a scene moves a.root over time, set a.rootAt = t => V3 (local
//   offset of the root at t) so the history includes it.
//
// Plan (docs/MODULE_RULES.md §2): a) chains: semi-implicit spring toward the rest direction (head frame) blended with gravity, k 230 -> 70,
//   c 10 (underdamped: overshoot then settle), length constraint per node, pushed out of head / torso / shoulder / pelvis volumes;
//   drape: rope columns from the waistband, step = normalize(down + flare + lag), each point projected out of thigh capsules, a lap slab
//   (elliptic capsule hip -> knees) and the floor, then a row pass keeps the sheet from sinking between the legs. b) only Yuna's own meshes.
//   c) no sliding: knees in seiza are pinned to their floor points (the hip is derived from them), segment lengths stay DIM.th / DIM.sh.

const YU = { HX: R_HEAD * .9, HY: R_HEAD * .86, HZ: R_HEAD * .95 };
function yunaHead(a) { return a.o.head.getWorldPosition(V3()); }

// ---------------------------------------------------------------- kneeling joints (pure in t)
const YU_KNEEL = { KL: [.37, .1], KR: [.37, -.1], kLz: 0, kRz: 0, rise: 0, lean: 0, twist: 0, roll: 0, yaw: 0, hyw: 0, hp: 0, hr: 0, slump: 0, shrug: 0,
  LH: [.25, .11, .25], RH: [.25, -.11, .25], poleL: [-.3, .5, -.8], poleR: [-.3, -.5, -.8], wL: [0, 0, 0, 0], wR: [0, 0, 0, 0],
  cL: .3, cR: .3, ixL: 0, ixR: 0, prL: 0, prR: 0, puL: 0, puR: 0, wfL: 0, wfR: 0, idle: 1, toe: 0 };
function yunaKneelJ(a, t) {
  const p = P(Object.assign({}, YU_KNEEL, keyed(a.kneel, t))); p.air = 0;
  const [home, yaw0] = HOME[a.id], Y0 = Rz(yaw0), yaw = yaw0 + p.yaw, Y = Rz(yaw), fwd = ap(Y, 1, 0, 0), side = ap(Y, 0, 1, 0);
  const idle = p.idle, breath = .006 * Math.sin(t * 2 * Math.PI * .27) * idle;
  const hjz = lerp(.215, .455, clamp(p.rise, 0, 1.2));
  const K = [['L', p.KL, .058 + p.kLz], ['R', p.KR, .058 + p.kRz]].map(([s, k, z]) => [s, home.clone().add(ap(Y0, k[0], k[1], 0)), z]);
  const kzm = (K[0][2] + K[1][2]) / 2, hh = Math.sqrt(Math.max(DIM.th * DIM.th - (hjz - kzm) ** 2, 1e-4));
  const mid = K[0][1].clone().add(K[1][1]).multiplyScalar(.5).addScaledVector(fwd, -hh * .97);
  const hip = V3(mid.x, mid.y, hjz + .05 + .0025 * Math.sin(t * 2 * Math.PI * .27) * idle);
  const Mp = mul(Y, Ry(p.lean * .25), Rx(p.roll * .5)), Mc = mul(Y, Ry(p.pitch || 0), Rz(p.twist), Ry(p.lean), Rx(p.roll));
  const neck = hip.clone().add(ap(Mc, 0, 0, DIM.torso + breath));
  const J = { hip, neck, Mp, Mc, Y, p, kneel: 1 };
  const hp = p.hp + .018 * Math.sin(t * 1.7) * idle;
  J.Mh = mul(Mc, Rz(p.hyw - p.twist * .6), Ry(hp - p.lean * .45), Rx(p.hr + .01 * Math.sin(t * 1.13 + .4) * idle));
  J.hc = neck.clone().add(ap(Mc, .015, 0, DIM.neck)).add(ap(J.Mh, 0, 0, R_HEAD * .93));
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const sh = neck.clone().add(ap(Mc, (p.slump || 0) * .05, sd * DIM.shW * (1 - (p.slump || 0) * .15), -.06 + (p.shrug || 0) * .06));
    const hl = p[s + 'H'], hand = V3(hip.x, hip.y, 0).add(ap(Y, hl[0], hl[1], hl[2] + breath * .5));
    const wt = p['w' + s]; if (wt && wt[3] > 0) hand.lerp(V3(wt[0], wt[1], wt[2]).applyMatrix4(Y0).add(home), Math.min(wt[3], 1));   // world-ish targets are in the home frame
    const [el, wr] = ik(sh, hand, DIM.ua, DIM.fa, ap(Mc, ...p['pole' + s]));
    J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = wr;
    const hj = hip.clone().add(ap(Mp, 0, sd * DIM.hipW, -.05)), k = K[sd > 0 ? 0 : 1];
    const dz = hj.z - k[2], hk = Math.sqrt(Math.max(DIM.th * DIM.th - dz * dz, 1e-4));
    let dh = V3(k[1].x - hj.x, k[1].y - hj.y, 0); dh = dh.lengthSq() > 1e-6 ? dh.normalize() : fwd.clone();
    const kn = V3(hj.x + dh.x * hk, hj.y + dh.y * hk, k[2]);
    const az = .046 + .3 * (k[2] - .058) + p.toe * .05, dz2 = kn.z - az, hb = Math.sqrt(Math.max(DIM.sh * DIM.sh - dz2 * dz2, 1e-4));
    const bk = fwd.clone().multiplyScalar(-1).addScaledVector(side, -sd * .1).normalize();
    const an = V3(kn.x + bk.x * hb, kn.y + bk.y * hb, az);
    J['hj' + s] = hj; J['kn' + s] = kn; J['an' + s] = an;
  }
  J.fdir = ap(Y, -1, 0, 0);
  return J;
}
// her joints at any time (history for hair and cloth): kneel solver or the standing rig; never mutates the frame cache
function yunaJoints(a, t) {
  if (a.kneel) return yunaKneelJ(a, t);
  const J = rig(a.id, t); if (!a.rootAt) return J;
  const d = a.rootAt(t).sub(a.rootAt(a._t ?? t)), W = {}; for (const k in J) W[k] = J[k] && J[k].isVector3 ? J[k].clone().add(d) : J[k]; return W;
}

// ---------------------------------------------------------------- the face (her own design, not Kirito's dots)
function yunaFaceMats() {
  const blush = new THREE.MeshBasicMaterial({ color: hex('#ff9cbc'), transparent: true, opacity: .45, depthWrite: false }), blush2 = blush.clone();
  return [flatM('#f8f3ec'), flatM('#07060a'), flatM('#ece3d6'), flatM('#3a2016'), flatM('#9a6128'), flatM('#3d0f1d'), flatM('#ff9ab4'), blush, flatM('#4a3c48'), blush2];
  // 0 sclera, 1 ink (pupil, lash line), 2 cream (brows, mouth line, closed eyes, lash flicks), 3 iris brown, 4 iris amber, 5 mouth inside, 6 tongue / blush lines, 7 blush wash, 8 nose tick
}
function yunaFace(mesh, words, live = {}, t = 0) {
  const [e = 'normal', b = 'level', m = 'dash'] = (words || 'normal, level, dash').split(',').map(s => s.trim());
  const F = new Face(), CR = 2, INK = 1;
  const ex = .064, ey = .004, R = .032 * (e === 'wide' ? 1.1 : 1), ry = R * 1.3 * (e === 'wide' ? 1.06 : 1);
  const blink = clamp(live.blink || 0, 0, 1);
  const lid0 = e === 'half' ? .42 : e === 'blank' ? .3 : e === 'rage' ? .44 : e === 'wide' ? 0 : .1;
  const lid = Math.max(lid0, blink), gz = live.gaze || [0, 0], gaze = e === 'blank' ? [0, 0] : gz;
  for (const sd of [-1, 1]) {
    const cx = sd * ex, cy = ey, tilt = e === 'rage' ? -sd * .4 : e === 'half' ? sd * .05 : 0;
    const top = u => cy + ry * Math.sqrt(Math.max(0, 1 - ((u - cx) / R) ** 2));
    const lidAt = u => cy + ry - 2 * ry * lid + (u - cx) * tilt * .6;
    if (e === 'closed' || e === 'happy' || lid > .9) {   // content ‿ (closed / blink) or happy ^^
      const up = e === 'happy' ? 1 : -1;
      F.stroke(quad([cx - R * 1.05, cy - .004 * up], [cx, cy + .016 * up], [cx + R * 1.05, cy - .004 * up]), .011, .011, CR, .0042);
      F.stroke([[cx + sd * R * 1.0, cy - .003 * up], [cx + sd * R * 1.42, cy + (up > 0 ? -.004 : .008)]], .007, .002, CR, .0043);
    } else {
      F.fan(ell(cx, cy, R, ry, 34).map(([u, v]) => [u, Math.min(v, lidAt(u))]), 0, .004);
      // iris, amber lower crescent, pupil, two highlights (blank: smaller, dead centre)
      const ir = R * (e === 'wide' ? .6 : e === 'blank' ? .62 : .76), iry = ir * 1.14;
      const uc = cx + gaze[0] * R * .34 - sd * .002, vc = cy - ry * .1 + gaze[1] * ry * .25;
      const clip = ([u, v]) => { const du = (u - cx) / R, dv = (v - cy) / ry, dd = Math.hypot(du, dv); if (dd > .96) { u = cx + (u - cx) * .96 / dd; v = cy + (v - cy) * .96 / dd; } return [u, Math.min(v, lidAt(u) - .0012)]; };
      F.fan(ell(uc, vc, ir, iry, 26).map(clip), 3, .0047);
      F.fan(ell(uc, vc - iry * .38, ir * .72, iry * .42, 20).map(clip), 4, .005);
      F.fan(ell(uc, vc, ir * .42, iry * .46, 18).map(clip), INK, .0053);
      if (vc + iry * .62 < lidAt(uc - ir * .35)) F.fan(ell(uc - ir * .36, vc + iry * .42, ir * .3, ir * .3, 14), 0, .0058);
      F.fan(ell(uc + ir * .32, vc - iry * .45, ir * .12, ir * .12, 10).map(clip), 0, .0058);
      // the upper lash line: black along the top of the white, thicker to the outer corner; cream flicks that read on dark skin
      const L = []; for (let i = 0; i <= 14; i++) { const u = cx - sd * R * .98 + sd * R * 2.08 * i / 14; L.push([u, Math.min(top(Math.min(Math.max(u, cx - R), cx + R)), lidAt(u)) + .0015]); }
      F.stroke(L, .006, .012, INK, .0056);
      const oc = L[L.length - 1];
      F.stroke([[oc[0] - sd * .002, oc[1] - .001], [oc[0] + sd * .012, oc[1] + .009]], .007, .002, CR, .0058);
      F.stroke([[oc[0] - sd * .006, oc[1] + .002], [oc[0] + sd * .004, oc[1] + .013]], .006, .002, CR, .0058);
      F.stroke([[cx + sd * R * .7, cy - ry * .95], [cx + sd * R * 1.0, cy - ry * 1.08]], .005, .002, CR, .0043);   // a lower lash tick
      if (e === 'blank') F.stroke([[cx - R * 1.05, lidAt(cx - R * 1.05) + .001], [cx + R * 1.05, lidAt(cx + R * 1.05) + .001]], .008, .008, INK, .0059);
    }
    // brows: thin cream, tapered, each one on its own (one-brow raise)
    const left = sd > 0;   // +u = her left
    let dy = 0, tin = 0, arch = .006;
    if (b === 'up') { dy = .016; arch = .01; }
    else if (b === 'raised') { if (left) { dy = .024; arch = .015; tin = -.003; } else { dy = -.003; tin = .004; arch = .003; } }
    else if (b === 'frown' || e === 'rage') { dy = -.006; tin = e === 'rage' ? -.02 : -.014; arch = 0; }
    else if (b === 'sad') { dy = .004; tin = .016; arch = -.002; }
    if (e === 'blank') { dy = .006; tin = 0; arch = .004; }
    dy += ((left ? live.browL : live.browR) || 0) * .012;
    const by = .076 + dy, ui = cx - sd * .027, uo = cx + sd * .037;
    F.stroke(quad([ui, by + tin], [(ui + uo) / 2, by + arch + .004 + tin * .3], [uo, by - .004 - tin * .2], 12), .0095, .0045, CR, .0046);
  }
  // nose: a small muted tick
  F.stroke([[.006, -.038], [-.001, -.052], [-.006, -.053]], .005, .004, 8, .0044);
  // blush: a pink wash over the cheeks and the bridge of the nose, plus fine lines
  const bl = clamp(live.blush || 0, 0, 1);
  if (bl > .02) { mesh.material[7].opacity = .42 * bl; mesh.material[9].opacity = .3 * bl;
    for (const sd of [-1, 1]) { F.fan(ell(sd * .068, -.046, .04, .021, 24), 9, .0035); F.fan(ell(sd * .068, -.046, .027, .014, 22), 7, .0036); }
    F.fan(ell(0, -.045, .036, .012, 18), 9, .00355);
    if (bl > .3) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const u = sd * (.054 + k * .013); F.stroke([[u - .004, -.052], [u + .004, -.039]], .004, .003, 6, .0041); } }
  // mouth
  const my = -.09, open = clamp(live.open || 0, 0, 1);
  const lips = (w, h, tongue) => { F.fan(ell(0, my - h * .25, w + .0045, h + .0045, 24), CR, .0042); F.fan(ell(0, my - h * .25, w, h, 24), 5, .0047); if (tongue) F.fan(ell(0, my - h * .9, w * .62, h * .4, 16).map(([u, v]) => [u, Math.max(v, my - h * 1.2)]), 6, .0051); };
  if (m === 'talk' || (open > .12 && m !== 'o' && m !== 'zigzag')) {
    if (open < .12) sausage417(F, [[-.017, my], [.017, my]], .0085, CR, .0044);
    else lips(.019 - .004 * open, .004 + .02 * open, open > .5);
  } else if (m === 'o') lips(.011, .015, false);
  else if (m === 'grin') { F.fan(quad([-.031, my + .006], [0, my - .036], [.031, my + .006], 16).concat([[.026, my + .009], [-.026, my + .009]]), CR, .0042);
    F.fan(quad([-.025, my + .004], [0, my - .028], [.025, my + .004], 16), 5, .0047); F.fan(ell(0, my - .016, .012, .006, 14), 6, .0051); }
  else if (m === 'smile') { sausage417(F, quad([-.029, my + .009], [0, my - .012], [.029, my + .009], 14), .0085, CR, .0044); }
  else if (m === 'smirk') sausage417(F, quad([-.021, my - .002], [.006, my - .009], [.03, my + .013], 14), .0085, CR, .0044);
  else if (m === 'zigzag') sausage417(F, Array.from({ length: 7 }, (_, i) => [-.03 + i * .01, my + (i % 2 ? .007 : -.005)]), .0085, CR, .0044);
  else if (m === 'pout') sausage417(F, quad([-.012, my - .004], [0, my + .006], [.012, my - .004], 10), .0085, CR, .0044);
  else sausage417(F, [[-.016, my], [.016, my]], .0085, CR, .0044);
  setGeo(mesh, F.vs, F.fs, F.mi);
}

// ---------------------------------------------------------------- live strands: a tapered tube rebuilt on a polyline every frame
function yuTube(mk, mat, rings, seg, radius, w = .7) {
  const G = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array(rings * seg * 3), 3).setUsage(THREE.DynamicDrawUsage), idx = [];
  for (let i = 0; i < rings - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg); }
  G.setAttribute('position', pos); G.setIndex(idx);
  const mesh = mk.geom(G, mat, w); mesh.frustumCulled = false; for (const c of mesh.children) c.frustumCulled = false;
  const update = pts => {   // pts: V3 nodes (local); Catmull-Rom to `rings` rings, parallel-transport frames
    const n = pts.length, at = u => { const f = u * (n - 1), i = Math.min(Math.floor(f), n - 2), s = f - i, p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, n - 1)];
      const s2 = s * s, s3 = s2 * s; return V3().addScaledVector(p0, -.5 * s3 + s2 - .5 * s).addScaledVector(p1, 1.5 * s3 - 2.5 * s2 + 1).addScaledVector(p2, -1.5 * s3 + 2 * s2 + .5 * s).addScaledVector(p3, .5 * s3 - .5 * s2); };
    const C = Array.from({ length: rings }, (_, i) => at(i / (rings - 1)));
    let N = null;
    for (let i = 0; i < rings; i++) {
      const T = C[Math.min(i + 1, rings - 1)].clone().sub(C[Math.max(i - 1, 0)]).normalize();
      if (!N) { N = Math.abs(T.z) < .9 ? V3(0, 0, 1).cross(T).normalize() : V3(1, 0, 0).cross(T).normalize(); } else { N.addScaledVector(T, -N.dot(T)).normalize(); }
      const B = T.clone().cross(N);
      for (let k = 0; k < seg; k++) { const an = 2 * Math.PI * k / seg, [rn, rb] = radius(i / (rings - 1), an);
        const v = C[i].clone().addScaledVector(N, Math.cos(an) * rn).addScaledVector(B, Math.sin(an) * rb); pos.setXYZ(i * seg + k, v.x, v.y, v.z); }
    }
    pos.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere();
    return C;
  };
  return { mesh, update };
}
// push a point out of a sphere / capsule / elliptic slab (local space)
function yuOut(p, c) {
  if (c.k === 's') { const d = p.clone().sub(c.c), L = d.length(); if (L < c.r) p.copy(c.c).addScaledVector(L > 1e-6 ? d.divideScalar(L) : V3(0, 0, 1), c.r); return p; }
  const q = CollisionConstraintSolverLite(p, c.a, c.b), d = p.clone().sub(q);
  if (c.k === 'c') { const L = d.length(); if (L < c.r) p.copy(q).addScaledVector(L > 1e-6 ? d.divideScalar(L) : V3(0, 0, 1), c.r); return p; }
  // 'e': elliptic slab around a segment: lateral radius c.ry (along c.side), other radius c.rz
  const ax = c.b.clone().sub(c.a).normalize(), sd = c.side.clone().addScaledVector(ax, -c.side.dot(ax)).normalize(), up = ax.clone().cross(sd).normalize();
  const x = d.dot(sd) / c.ry, y = d.dot(up) / c.rz, L = Math.hypot(x, y);
  if (L < 1) { const k = L > 1e-6 ? 1 / L : 1; const nx = L > 1e-6 ? x * k : 0, ny = L > 1e-6 ? y * k : 1; p.copy(q).addScaledVector(sd, nx * c.ry).addScaledVector(up, ny * c.rz); }
  return p;
}
function CollisionConstraintSolverLite(p, a, b) { const ab = b.clone().sub(a), t = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, t); }

// ---------------------------------------------------------------- the build
function yuna417(id = 'YU', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417('#121629', '#04050b', '#0a0c18', .9);
    const TT = tkFabric('#2e3344', 731, { stains: 6, fade: 14, seams: [256] });
    const top = cel417('#323849', '#121521', '#22273a', .6, TT), topD = cel417('#262b3a', '#0c0f18', '#1a1e2b', .5, TT);
    const AT = texCanvas(512, 512, (c, w, h) => {   // apron canvas: weave, chalk dust, the double pocket, a bound hem (UV: u across, v down)
      const r = rng(733); c.fillStyle = '#eceae6'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${.035 + r() * .03})`; c.fillRect(0, y, w, 1); }
      for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(0,0,0,${.02 + r() * .025})`; c.fillRect(x, 0, 1, h); }
      for (let i = 0; i < 18; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 40; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(255,255,255,${.12 + r() * .14})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }   // chalk dust
      for (let i = 0; i < 8; i++) { const x = r() * w, y = r() * h, rr = 8 + r() * 26; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(60,48,36,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
      c.strokeStyle = 'rgba(30,30,34,.55)'; c.lineWidth = 3; c.setLineDash([7, 6]);
      c.strokeRect(w * .3, h * .2, w * .4, h * .34); c.beginPath(); c.moveTo(w * .5, h * .2); c.lineTo(w * .5, h * .54); c.stroke();   // the double pocket
      c.beginPath(); c.moveTo(0, h * .93); c.lineTo(w, h * .93); c.stroke(); c.beginPath(); c.moveTo(0, h * .05); c.lineTo(w, h * .05); c.stroke();
      c.setLineDash([]); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(w * .3, h * .2, w * .4, 5);   // the pocket's worn top edge
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(w * .31, h * .205, w * .38, 2);
    });
    const apron = cel417('#9a9da3', '#50535b', '#74777e', .6, AT), apronIn = cel417('#7b7e85', '#3b3d44', null, .3, AT);
    apronIn.side = THREE.BackSide;
    const apronD = cel417('#6c6f76', '#33353b', '#4e5157', .4);
    const pantsT = tkFabric('#34353b', 734, { stains: 8, fade: 8, seams: [256] });
    const pants = cel417('#3a3b42', '#15161b', '#26272d', .55, pantsT), pantsD = cel417('#2b2c32', '#0f1014', null, .4, pantsT);
    const sock = cel417('#e9e3d6', '#8f8a80', '#bdb7ab', .4), sole = cel417('#7d7a74', '#36342f', null, .2);
    const tie = cel417('#ffd23f', '#d18a12', '#f0b42a', .45);
    // ---- head: an oval with a soft rounded chin; the face on its own mesh
    o.head = mk.oval(YU.HX, YU.HY, YU.HZ, skin, 1, (x, y, z) => { const k = Math.max(0, -z / YU.HZ); return [x + .012 * k * k, y * (1 - .26 * k * k), z * (1 + .03 * k)]; }, [0, 0, 0], 40, 24);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), yunaFaceMats()); o.head.add(o.face); o.face.scale.set(YU.HX / R_HEAD * 1.03, YU.HY / R_HEAD * 1.04, YU.HZ / R_HEAD * 1.02);
    // ---- hair: a cap over the skull (the face and the nape cut away below a hairline), side-swept bangs from a parting on her left
    const HC = [YU.HX * 1.07, YU.HY * 1.08, YU.HZ * 1.08];
    o.hair = mk.oval(HC[0], HC[1], HC[2], hair, .9, (x, y, z) => {
      const nx = x / HC[0], ny = y / HC[1], nz = z / HC[2];
      const face = nx > .05 && nz < .66 - .2 * ny * ny - .12 * Math.max(0, ny);   // the hairline: higher on her right (the parting is on her left)
      const low = nz < lerp(-.52, -.06, clamp((nx + 1) / 1.05, 0, 1));
      if (face || low) { const k = .86; return [x * k, y * k, z * k]; }
      const back = Math.max(0, -nx), crown = Math.max(0, nz);
      return [x * (1 + .05 * back * crown), y, z * (1 + .03 * crown)];
    }, [0, 0, .004], 56, 36);
    o.head.add(o.hair); o.hair.position.set(-.004, 0, .004);
    const lock = (f0, e0, f1, e1, r, bulge = .012, bend = 0) => {   // a tapered lock along the head surface: azimuth f (0 = front, + = her left), elevation e
      const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10, f = lerp(f0, f1, u) + bend * Math.sin(u * Math.PI), el = lerp(e0, e1, u ** 1.15), s = 1.09 + bulge * Math.sin(u * Math.PI) / .2;
        pts.push(V3(YU.HX * s * Math.cos(el) * Math.cos(f), YU.HY * s * Math.cos(el) * Math.sin(f), YU.HZ * s * Math.sin(el) + .004)); }
      // a flat ribbon: wide along the head surface, thin across it (ellipse w x .32w), tapering to a point
      const vs = [], fs = [], SEG = 10, n = pts.length;
      for (let i = 0; i < n; i++) { const u = i / (n - 1), P = pts[i], T = pts[Math.min(i + 1, n - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
        const N = V3(P.x / YU.HX ** 2, P.y / YU.HY ** 2, (P.z - .004) / YU.HZ ** 2).normalize(), B = N.clone().cross(T).normalize(), N2 = T.clone().cross(B).normalize();
        const w = Math.max(.0015, r * (1 - u) ** .7 * (.7 + .3 * Math.sin(Math.min(1, u * 2.5) * Math.PI / 2)));
        for (let k = 0; k < SEG; k++) { const an = 2 * Math.PI * k / SEG; vs.push(P.clone().addScaledVector(B, Math.cos(an) * w).addScaledVector(N2, Math.sin(an) * w * .32)); } }
      for (let i = 0; i < n - 1; i++) for (let k = 0; k < SEG; k++) { const a0 = i * SEG + k, a1 = i * SEG + (k + 1) % SEG; fs.push([a0, a0 + SEG, a1 + SEG, a1]); }
      const c0 = vs.length; vs.push(pts[0].clone()); for (let k = 0; k < SEG; k++) fs.push([c0, (k + 1) % SEG, k]);
      const m = mk.geom(geo(vs, fs), hair, .55); o.head.add(m); return m; };
    o.bangs = [lock(.45, 1.15, -1.0, .3, .046, .012, .12), lock(.36, 1.1, -.66, .48, .05, .012, .1), lock(.26, 1.02, -.36, .6, .044, .01, .06),
      lock(.5, 1.08, .8, .4, .04, .01, -.05), lock(.62, 1.0, 1.02, .26, .036, .008, -.04), lock(-.25, 1.05, -1.2, .12, .04, .01, .06), lock(.12, 1.18, -.12, .66, .034, .01, .03)];
    // a cool sheen: three short strokes on the crown
    const sheenM = cel417('#3b4058', '#1c1f2e', null, .2);
    o.sheen = [-.55, 0, .55].map((f, i) => { const pts = []; for (let k = 0; k <= 6; k++) { const ff = f + (k / 6 - .5) * .32, el = .95 - .04 * Math.abs(i - 1);
      pts.push(V3(HC[0] * 1.012 * Math.cos(el) * Math.cos(ff + Math.PI), HC[1] * 1.012 * Math.cos(el) * Math.sin(ff + Math.PI), HC[2] * 1.012 * Math.sin(el) + .004)); }
      const m = mk.geom(geo(...tubeGeo(pts, .005, 6, u => Math.sin(Math.PI * (.08 + .84 * u)))), sheenM, 0); o.head.add(m); return m; });
    // ---- the live strands: ponytail (7 segments), two side locks, the apron bow tails
    o.tail = yuTube(mk, hair, 40, 14, (u, an) => { const r = u < .05 ? lerp(.022, .034, u / .05) : .034 + .036 * Math.sin(Math.min(1, (u - .05) / .25) * Math.PI / 2) * (1 - u) ** .3 - .01 * u;
      const tip = Math.max(0, 1 - u) ** .6, lobe = 1 + .22 * ss((u - .45) / .4) * Math.cos(3 * an + 1.2 * u), rr = Math.max(.0015, r * tip * lobe); return [rr, rr * .86]; }, .75);
    o.sideL = yuTube(mk, hair, 12, 10, u => { const r = Math.max(.002, .026 * (1 - u) ** .7); return [r * .42, r]; }, .55);
    o.sideR = yuTube(mk, hair, 12, 10, u => { const r = Math.max(.002, .026 * (1 - u) ** .7); return [r * .42, r]; }, .55);
    o.tieL = yuTube(mk, apron, 8, 8, u => [.017 * (1 - u * .25), .005], .45);
    o.tieR = yuTube(mk, apron, 8, 8, u => [.017 * (1 - u * .25), .005], .45);
    // the yellow scrunchie: a puffy ruffled ring at the ponytail root
    { const G = new THREE.TorusGeometry(.028, .015, 12, 40), P0 = G.attributes.position;
      for (let i = 0; i < P0.count; i++) { const v = V3(P0.getX(i), P0.getY(i), P0.getZ(i)), ang = Math.atan2(v.y, v.x), c = V3(Math.cos(ang) * .028, Math.sin(ang) * .028, 0), d = v.clone().sub(c), k = 1 + .28 * Math.sin(ang * 11) ** 2;
        P0.setXYZ(i, c.x + d.x * k, c.y + d.y * k, d.z * k * 1.15); }
      G.computeVertexNormals(); o.tie = mk.geom(G, tie, .55); }
    // ---- neck, torso (fitted top), round neckline
    o.neck = mk.cap(.17, .04, .036, skin);
    o.chest = mk.rbox(.19, .265, .5, .075, top, 1, (x, y, z) => { const u = (z + .25) / .5, w = .78 + .22 * u ** 1.2 + .05 * Math.exp(-(((u - .62) / .12) ** 2)) * Math.max(0, x / .095); return [x * (.9 + .12 * u) + .008 * Math.max(0, x / .095) * Math.exp(-(((u - .63) / .14) ** 2)), y * w, z]; });
    o.collar = mk.torus(.06, .011, topD, .45); o.chest.add(o.collar); o.collar.position.set(.006, 0, .25); o.collar.scale.set(1.2, 1.25, 1);
    // apron bib: a curved canvas plate with a stitched patch pocket; neck strap; back straps crossing in an X
    o.bib = mk.rbox(.014, .18, .24, .006, apron, .7, (x, y, z) => [x - y * y * .8, y * (1 - .1 * (z + .12) / .24), z]); o.chest.add(o.bib); o.bib.position.set(.103, 0, .02);
    tkDecal(o.bib, texCanvas(256, 200, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(120,122,128,.85)'; c.fillRect(46, 70, 164, 110);
      c.strokeStyle = 'rgba(30,30,34,.7)'; c.lineWidth = 4; c.setLineDash([8, 6]); c.strokeRect(50, 74, 156, 102); c.strokeRect(10, 10, w - 20, h - 20); c.setLineDash([]);
      c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(46, 70, 164, 6); c.fillStyle = '#f5f1e6'; c.save(); c.translate(178, 62); c.rotate(-.25); c.fillRect(-4, -26, 9, 34); c.restore(); }), .145, .113, [.0085, 0, 0]);   // a chalk stick in the pocket
    for (const sd of [-1, 1]) { const st = mk.cap(.17, .007, .007, apronD, .3); o.chest.add(st); st.position.set(.105, sd * .085, .13); st.quaternion.setFromUnitVectors(ZUP, V3(-.55, -sd * .28, .78).normalize()); }
    for (const sd of [-1, 1]) { const st = mk.rbox(.008, .028, .44, .003, apronD, .3); o.chest.add(st); st.position.set(-.1, 0, .0); st.rotation.x = sd * .5; }
    // pelvis (trousers), apron waistband and the bow at the back
    o.pelvis = mk.oval(.105, .13, .1, pants, .8);
    o.band = mk.torus(.115, .011, apronD, .4); o.pelvis.add(o.band); o.band.position.z = .06; o.band.scale.set(1, 1.16, 1.4);
    o.bow = []; for (const sd of [-1, 1]) { const l = mk.torus(.03, .009, apron, .4); o.pelvis.add(l); l.position.set(-.13, sd * .03, .06); l.rotation.set(Math.PI / 2, sd * .5, 0, 'YXZ'); l.scale.set(1, .55, 1); o.bow.push(l); }
    o.knot = mk.oval(.016, .014, .012, apronD, .4); o.pelvis.add(o.knot); o.knot.position.set(-.135, 0, .06);
    // apron skirt: a live drape (see poseVisual), outside + inside faces, a bound hem
    const COLS = 17, ROWS = 11;
    { const G = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array(COLS * ROWS * 3), 3).setUsage(THREE.DynamicDrawUsage), uv = [], idx = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) uv.push(c / (COLS - 1), 1 - r / (ROWS - 1));
      for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS - 1; c++) { const i = r * COLS + c; idx.push(i, i + COLS, i + 1, i + 1, i + COLS, i + COLS + 1); }
      G.setAttribute('position', pos); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx);
      o.skirt = mk.geom(G, apron, .8); o.skirtIn = mk.raw(G, apronIn); for (const m of [o.skirt, o.skirtIn, ...o.skirt.children]) m.frustumCulled = false;
      o.skirtG = G; o.skirtCols = COLS; o.skirtRows = ROWS; }
    o.hem = yuTube(mk, apronD, COLS * 2, 6, () => [.005, .005], .3);
    // arms: rolled sleeves above the elbow, bare forearms; small hands
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.046, .046, .044, top, .7);
      o['ua' + s] = mk.cap(.22, .05, .046, top);
      o['roll' + s] = mk.torus(.048, .017, topD, .45); o['roll2' + s] = mk.torus(.046, .01, top, .3);
      o['ub' + s] = mk.cap(.06, .036, .034, skin); o['fa' + s] = mk.cap(.28, .033, .026, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.02, a1 * .86, b1 * .86, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .9, b1 * .86, c1 * .92, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .068, .058, pants); o['sh' + s] = mk.cap(.37, .05, .046, pants);
      o['cuf' + s] = mk.torus(.05, .011, pantsD, .35);
      o['ft' + s] = mk.oval(.112, .042, .038, sock, .85, (x, y, z) => [x, y * (1 - .28 * Math.max(0, x / .112)), z < 0 ? z * .75 : z * (.9 - .45 * Math.max(0, x / .112))], [.048, 0, -.03]);
      o['toe' + s] = mk.rbox(.03, .004, .022, .002, cel417('#b9b2a5', '#6a655c', null, 0), 0); o['ft' + s].add(o['toe' + s]); o['toe' + s].position.set(.13, -.006, -.02);   // the split-toe seam
      o['sole' + s] = mk.oval(.1, .034, .008, sole, .3); o['ft' + s].add(o['sole' + s]); o['sole' + s].position.set(.05, 0, -.057);
    }
    // ---------------------------------------------------------------- per frame
    const TAIL_REST = [[-.62, 0, .78], [-.9, 0, -.1], [-.45, 0, -.89], [-.12, 0, -.99], [.04, 0, -1], [.08, 0, -1], [.06, 0, -1], [.03, 0, -1], [0, 0, -1]].map(v => V3(...v).normalize());
    const TAIL_G = [0, .15, .38, .55, .66, .72, .76, .8, .82], TAIL_SEG = .1;
    const DT = 1 / 60, WIN = 60;
    const sim = (H, spec) => {   // spec: anchor(J) V3, frame(J) Matrix4, rest [V3], seg, k0, k1, c, g [], cols(J) colliders
      const n = spec.rest.length + 1; let x = [], v = [];
      const J0 = H[0], A0 = spec.anchor(J0); x.push(A0); v.push(V3());
      for (let i = 1; i < n; i++) { x.push(x[i - 1].clone().addScaledVector(spec.rest[i - 1].clone().applyMatrix4(spec.frame(J0)), spec.seg)); v.push(V3()); }
      for (let s = 1; s < H.length; s++) { const J = H[s], R = spec.frame(J), cols = spec.cols(J), A = spec.anchor(J); v[0] = A.clone().sub(x[0]).divideScalar(DT); x[0] = A;
        for (let i = 1; i < n; i++) { const u = (i - 1) / (n - 2 || 1), k = lerp(spec.k0, spec.k1, u), g = spec.g[i - 1] || 0;
          const dir = spec.rest[i - 1].clone().applyMatrix4(R).multiplyScalar(1 - g).add(V3(0, 0, -g)).normalize();
          const tgt = x[i - 1].clone().addScaledVector(dir, spec.seg);
          v[i].addScaledVector(tgt.sub(x[i]), k * DT);
          const vp = v[i - 1], dmp = Math.exp(-spec.c * DT); v[i].sub(vp).multiplyScalar(dmp).add(vp).multiplyScalar(Math.exp(-.8 * DT));   // damp the motion relative to the parent (no streaming), a little air drag
          let xn = x[i].clone().addScaledVector(v[i], DT);
          xn = x[i - 1].clone().addScaledVector(d0(xn.sub(x[i - 1])), spec.seg);
          for (const c of cols) yuOut(xn, c);
          if (xn.z < .01) xn.z = .01;
          v[i].copy(xn).sub(x[i]).divideScalar(DT); x[i] = xn; } }
      return x;
    };
    const headCols = (J, extra = 0) => [{ k: 's', c: J.hc, r: R_HEAD * .97 + extra }, { k: 'c', a: J.hip.clone().add(ap(J.Mc, 0, 0, .12)), b: J.neck.clone().add(ap(J.Mc, -.01, 0, -.04)), r: .12 },
      { k: 's', c: J.shL, r: .075 }, { k: 's', c: J.shR, r: .075 }];
    const hpt = (J, x, y, z) => J.hc.clone().add(ap(J.Mh, x, y, z));
    return (J, t) => {
      if (a.kneel) Object.assign(J, yunaKneelJ(a, t));
      a._t = t;
      const lv = a.live || {};
      // history (local space), oldest first, the current frame last
      const H = []; for (let i = WIN; i > 0; i--) H.push(yunaJoints(a, t - i * DT)); H.push(J);
      // head, face, hair
      place(o.head, J.hc, J.Mh);
      yunaFace(o.face, a.face || 'normal, level, smile', lv, t);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -YU.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .245)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      // ponytail: anchored high on the back of the head
      const TA = [-.14, 0, .15];
      const tailPts = sim(H, { anchor: Jh => hpt(Jh, ...TA), frame: Jh => Jh.Mh, rest: TAIL_REST, seg: TAIL_SEG, k0: 230, k1: 70, c: 9, g: TAIL_G, cols: Jh => headCols(Jh, .03) });
      o.tail.update(tailPts);
      o.tie.position.copy(tailPts[0].clone().lerp(tailPts[1], .12)); o.tie.quaternion.setFromUnitVectors(ZUP, d0(tailPts[1].clone().sub(tailPts[0])));
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const pts = sim(H, { anchor: Jh => hpt(Jh, .075, sd * .165, .08), frame: Jh => Jh.Mh, rest: [V3(.2, sd * .12, -1).normalize(), V3(.12, sd * .02, -1).normalize(), V3(.1, -sd * .08, -1).normalize(), V3(.12, -sd * .2, -1).normalize()],
          seg: .05, k0: 320, k1: 150, c: 13, g: [0, .1, .2, .3], cols: Jh => [{ k: 's', c: Jh.hc, r: R_HEAD * .9 }, { k: 's', c: Jh['sh' + s], r: .075 }] });
        o['side' + s].update(pts);
        const tp = sim(H, { anchor: Jh => Jh.hip.clone().add(ap(Jh.Mp, -.135, sd * .03, .05)), frame: Jh => Jh.Mp, rest: [V3(-.3, sd * .35, -1).normalize(), V3(-.1, sd * .1, -1).normalize(), V3(0, 0, -1)],
          seg: .06, k0: 160, k1: 90, c: 8, g: [.3, .5, .7], cols: Jh => [{ k: 's', c: Jh.hip, r: .14 }, { k: 'c', a: Jh['hj' + s], b: Jh['kn' + s], r: .075 }] });
        o['tie' + s].update(tp);
      }
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el)), u = d0(el.clone().sub(sh));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, -sd * .004, 0)), J.Mc);
        const rollAt = sh.clone().addScaledVector(u, DIM.ua * .82);
        segPlace(o['ua' + s], sh, rollAt);
        o['roll' + s].position.copy(rollAt); o['roll' + s].quaternion.setFromUnitVectors(ZUP, u);
        o['roll2' + s].position.copy(rollAt.clone().addScaledVector(u, -.022)); o['roll2' + s].quaternion.setFromUnitVectors(ZUP, u.clone().lerp(d, .15).normalize());
        segPlace(o['ub' + s], rollAt.clone().addScaledVector(u, -.012), el); segPlace(o['fa' + s], el, wr);   // bare skin from the roll to the elbow, then the forearm
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, -.012));
        o['cuf' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.03)); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, shin);
        if (J.kneel) {   // seiza: the foot continues the shin, top of the foot on the floor, sole up
          const X = V3(shin.x, shin.y, Math.min(shin.z, 0) * .3).normalize(), Z = V3(0, 0, -1).addScaledVector(X, X.z).normalize(), Yb = Z.clone().cross(X);
          place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.036)), new THREE.Matrix4().makeBasis(X, Yb, Z));
        } else place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      // apron skirt: rope columns from the waistband, draped over thighs / lap / floor, lag from the hip spring
      const lag = V3(), vel = V3();   // damped spring on the hip trajectory (local)
      for (let i = 1; i < H.length; i++) { lag.add(H[i - 1].hip.clone().sub(H[i].hip)); for (let j = 0; j < 3; j++) { vel.addScaledVector(lag, -110 * DT / 3).multiplyScalar(Math.exp(-7 * DT / 3)); lag.addScaledVector(vel, DT / 3); } }
      lag.clampLength(0, .09);
      const Mp = J.Mp, hip = J.hip, kneeMid = J.knL.clone().add(J.knR).multiplyScalar(.5), hjMid = J.hjL.clone().add(J.hjR).multiplyScalar(.5);
      const cols = [{ k: 'c', a: J.hjL, b: J.knL, r: .086 }, { k: 'c', a: J.hjR, b: J.knR, r: .086 }, { k: 's', c: J.knL, r: .07 }, { k: 's', c: J.knR, r: .07 },
        { k: 'e', a: hjMid, b: kneeMid, side: ap(Mp, 0, 1, 0), ry: DIM.hipW + .085, rz: .082 }, { k: 's', c: hip.clone().add(ap(Mp, 0, 0, -.01)), r: .128 },
        { k: 'c', a: J.knL, b: J.anL, r: .058 }, { k: 'c', a: J.knR, b: J.anR, r: .058 }];
      const C = o.skirtCols, Rw = o.skirtRows, segL = .05, P0 = o.skirtG.attributes.position, grid = [];
      const down = V3(0, 0, -1);
      for (let c = 0; c < C; c++) { const an = lerp(-1.5, 1.5, c / (C - 1)), ca = Math.cos(an), sa = Math.sin(an);
        let p = hip.clone().add(ap(Mp, .115 * ca, .135 * sa, .055)); const col = [p.clone()];
        const out = ap(Mp, ca, sa * .9, 0).normalize();
        for (let r = 1; r < Rw; r++) { const q = r / (Rw - 1);
          const fl = (.2 + .12 * q) * (1 - .55 * ss((Math.abs(an) - .9) / .6)), floor = p.z < .02;
          const dir = floor ? out.clone().multiplyScalar(.3).add(V3(0, 0, -1)).normalize() : down.clone().addScaledVector(out, fl).addScaledVector(lag, 5 * q).normalize();
          let n = p.clone().addScaledVector(dir, floor ? segL * .3 : segL); for (let it = 0; it < 2; it++) for (const cc of cols) yuOut(n, cc);
          if (n.z < .012) n.z = .012; n = p.clone().addScaledVector(d0(n.sub(p)), floor ? segL * .3 : segL); for (const cc of cols) yuOut(n, cc); if (n.z < .012) n.z = .012;
          col.push(n); p = n; }
        grid.push(col); }
      // row pass: the sheet bridges across the legs (no sinking into the gap): pull each point out to the hull of its neighbours
      for (let r = 2; r < Rw; r++) for (let c = 1; c < C - 1; c++) { const A = grid[c - 1][r], B = grid[c + 1][r], M2 = A.clone().add(B).multiplyScalar(.5), cur = grid[c][r];
        const n = ap(Mp, Math.cos(lerp(-1.5, 1.5, c / (C - 1))), Math.sin(lerp(-1.5, 1.5, c / (C - 1))), 0);
        const gap = M2.clone().sub(cur).dot(n); if (gap > 0) cur.addScaledVector(n, gap * .9); }
      // folds: soft vertical flutes growing to the hem, a flutter when she moves
      const flut = Math.min(1, lag.length() * 18);
      for (let c = 0; c < C; c++) for (let r = 0; r < Rw; r++) { const q = r / (Rw - 1), an = lerp(-1.5, 1.5, c / (C - 1)), n = ap(Mp, Math.cos(an), Math.sin(an), 0);
        const f = (.007 * Math.sin(an * 4.5 + 1.1) + .004 * Math.sin(an * 9 - .6)) * q * q + .004 * flut * q * Math.sin(an * 6 + t * 9);
        const v = grid[c][r].clone().addScaledVector(n, f); P0.setXYZ(r * C + c, v.x, v.y, v.z); }
      P0.needsUpdate = true; o.skirtG.computeVertexNormals(); o.skirtG.computeBoundingSphere();
      o.hem.update(Array.from({ length: C }, (_, c) => { const i = (Rw - 1) * C + c; return V3(P0.getX(i), P0.getY(i), P0.getZ(i)); }));
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .95 });
  a.face = 'normal, level, smile'; a.live = {}; a.kneel = null;
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, { hz: .905, LH: [.14, .05, .76], RH: [.15, -.04, .78], cL: .45, cR: .5, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3] })]];
  return a;
}
