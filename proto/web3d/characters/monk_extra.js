// monk_extra: the temple's background monks (monk_crush BIBLE §5, `monk_extra`). Design sheet (STUDIO417, hero finish for minor roles):
// role: the silent rows behind Kirito: they meditate, they stop chewing, they turn their heads, and when a gag lands they hop a foot
//   straight up from the cross-legged pose and land again (the cartoon startle).
// centre of gravity: low, on the mat; the old ones stoop forward (slump), the young sit tall.
// proportions: seeded, never a palette swap: height .86-1.08 of Kirito (tkActor scale), head .84-1.04 of R_HEAD in each axis with its own skull
//   (round, egg, flat-top, long), ears from small and flat to big and sticking out, neck from thin to thick, hands small to big.
// silhouette at thumbnail: a bald round head on a grey robed triangle (seated), told apart by head shape, ears and glasses.
// colour: the channel's dark skin, a grey robe (each seed its own grey, warm or cool), a darker sash and collar band; gold or steel glasses.
// expression range: eyes shut (meditating ‿), open (small white ovals with pupils), wide (startle); brows thin, thick or bushy white tufts;
//   mouths line / small smile / frown / o; age marks: forehead lines, crow's feet, cheek folds; nose none, tick or bulb; an optional mole.
// garment construction: the live robe of src/animation/Robe417.js (wide sleeves, wrapped collar band, rope sash with knot and ends, a skirt
//   that drapes over the crossed legs); bare forearms and hands; dark legs and bare feet under the robe.
// material response: matte skin, woven grey cotton, rope, thin metal frames with a highlight.
// signature gesture: the hop (straight up 30 cm, arms fly up, eyes pop, land, squash, resettle); the slow breath while meditating.
// walk rhythm: short calm steps, hands folded in the sleeves (the old ones slower).
// Contract: monkExtra417(id, seed, { home, keys }) -> tkActor; a.eyes = 'shut' | 'open' | 'wide'; a.mouth = 'line' | 'smile' | 'frown' | 'o';
//   a.gaze = [x, y]; a.seated = true (cross-legged, default) | false (standing rig, the robe hangs to the ankles); a.hops = [t0, ...] (hop starts,
//   pure in t); a.style = the seed's design numbers. Keys: MONK_SIT (hands in the lap) is set by default.
// Plan (MODULE_RULES §2): a) hop: anticipation dz = -.03 ss(u) over .1 s, flight z = .3 sin(pi u)^.62 over .46 s (apex hang), landing squash
//   -.045 e^(-8s) cos(14s) (spring settle); arms re-solved with the rig's two-bone ik to raised targets in the air; b) only the monk's own
//   meshes and joints; c) seated legs keep DIM.th / DIM.sh; feet stay under the robe; landing returns to the same floor spot (no drift).

const MONK_SIT = { hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1,
  poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6] };
function monkStyle417(seed) {
  const r = rng(seed * 7919 + 13), pick = a => a[Math.floor(r() * a.length) % a.length];
  const age = r();   // 0 young novice .. 1 old
  return { seed, age, scale: .86 + r() * .22, hx: .86 + r() * .16, hy: .84 + r() * .16, hz: .88 + r() * .16, skull: pick(['round', 'egg', 'flat', 'long']), zk: 1,
    ear: .026 + r() * .02, earOut: .2 + r() * .55, earY: (r() - .5) * .03, neck: .036 + r() * .02, hand: .9 + r() * .2,
    brow: age > .7 ? 'bushy' : pick(['thin', 'thick', 'thin', 'arched']), eyeR: .016 + r() * .008, eyeX: .058 + r() * .016, nose: pick(['none', 'tick', 'bulb', 'tick']),
    mouthW: .022 + r() * .016, mouth0: pick(['line', 'smile', 'line', 'frown']), glasses: r() < .34 ? pick(['round', 'oval']) : null, frame: pick(['#c9a54a', '#b8bcc4']),
    mole: r() < .3 ? [(r() - .5) * .14, -.03 - r() * .06] : null, lines: age > .45 ? 1 + Math.floor((age - .45) * 6) : 0,
    slump: age > .6 ? (age - .6) * .9 : 0, robe: ['#a4a7ad', '#7f848d', '#9d978c', '#8b9098', '#b0aca2', '#767a82', '#969b92', '#8a847a'][seed % 8], robeSeed: 500 + seed };   // robe: a distinct grey per seed (warm / cool, light / dark) so the rows separate
}
const MONK_FACE = () => [flatM('#f6f1ea'), flatM('#0a080c'), flatM('#e8e1d4'), flatM('#3a2d2a'), flatM('#5a4a52')];   // 0 white, 1 ink, 2 cream lines, 3 mouth inside, 4 muted (nose, mole)
function monkFace417(mesh, S, st) {
  const F = new Face(), CR = 2, eyes = st.eyes || 'shut', g = st.gaze || [0, 0], ex = S.eyeX, ey = .006, R = S.eyeR * (eyes === 'wide' ? 1.55 : 1);
  for (const sd of [-1, 1]) {
    const cx = sd * ex;
    if (eyes === 'shut') F.stroke(quad([cx - R * 1.3, ey + .002], [cx, ey - .009], [cx + R * 1.3, ey + .002], 10), .008, .008, CR, .0042);
    else { F.fan(ell(cx, ey, R, R * 1.18, 22), 0, .004); const pr = R * (eyes === 'wide' ? .42 : .6);
      F.fan(ell(cx + g[0] * R * .35, ey - R * .05 + g[1] * R * .3, pr, pr * 1.1, 16), 1, .0048);
      F.fan(ell(cx + g[0] * R * .35 - pr * .35, ey + pr * .45, pr * .3, pr * .3, 10), 0, .0054);
      if (eyes === 'open' && S.age > .5) F.stroke([[cx - R * 1.2, ey + R * .55], [cx + R * 1.2, ey + R * .55]], .006, .006, 1, .0052); }   // heavy old lids
    // brows
    const by = .066 + (eyes === 'wide' ? .022 : 0), bi = cx - sd * .026, bo = cx + sd * .034;
    if (S.brow === 'none') { /* 3D brows built by the role (Brother Stone) */ }
    else if (S.brow === 'bushy') for (let k = 0; k < 5; k++) { const u = lerp(bi, bo, k / 4), v = by + .004 * Math.sin(k / 4 * Math.PI) - .004 * (k / 4); F.stroke([[u - sd * .006, v - .004], [u + sd * .008, v + .009 + .003 * (k % 2)]], .011, .003, CR, .0046 + k * .00002); }
    else if (S.brow === 'thick') sausage417(F, quad([bi, by], [(bi + bo) / 2, by + .006], [bo, by - .002], 9), .014, CR, .0046);
    else if (S.brow === 'arched') F.stroke(quad([bi, by - .002], [(bi + bo) / 2 - sd * .004, by + .014], [bo, by - .004], 10), .009, .004, CR, .0046);
    else F.stroke(quad([bi, by], [(bi + bo) / 2, by + .005], [bo, by - .001], 10), .008, .004, CR, .0046);
    // age: crow's feet and a cheek fold
    if (S.lines > 0) { for (let k = 0; k < Math.min(3, S.lines); k++) F.stroke([[cx + sd * (R * 1.5 + .004), ey + .004 - k * .007], [cx + sd * (R * 1.5 + .016), ey + .008 - k * .011]], .004, .002, CR, .0043);
      F.stroke(quad([sd * .04, -.035], [sd * .05, -.06], [sd * .044, -.085], 8), .004, .003, CR, .0043); }
  }
  for (let k = 0; k < S.lines; k++) { const v = .108 + k * .014; F.stroke(quad([-.05 + k * .006, v], [0, v + .006], [.05 - k * .006, v], 12), .005, .004, CR, .0043); }   // forehead lines
  if (S.nose === 'tick') F.stroke([[.004, -.026], [-.004, -.044], [-.01, -.046]], .006, .004, 4, .0044);
  else if (S.nose === 'bulb') { F.fan(ell(0, -.04, .015, .012, 16), 4, .0042); F.stroke(quad([-.012, -.046], [0, -.052], [.012, -.046], 8), .004, .004, CR, .0046); }
  if (S.mole) F.fan(ell(S.mole[0], S.mole[1], .004, .004, 10), 4, .0043);
  const m = st.mouth || S.mouth0, my = -.078, w = S.mouthW;
  if (m === 'o') { F.fan(ell(0, my - .004, .011 + .002, .014 + .002, 18), CR, .0042); F.fan(ell(0, my - .004, .009, .012, 18), 3, .0047); }
  else if (m === 'smile') sausage417(F, quad([-w, my + .006], [0, my - .008], [w, my + .006], 12), .008, CR, .0044);
  else if (m === 'frown') sausage417(F, quad([-w, my - .005], [0, my + .005], [w, my - .005], 12), .008, CR, .0044);
  else sausage417(F, [[-w * .8, my], [w * .8, my]], .008, CR, .0044);
  setGeo(mesh, F.vs, F.fs, F.mi);
}
// seated legs: knees out, shins crossed in front (left over right); pure, returns a new J
function monkCrossLegs417(J) {
  const Y = J.Y, fwd = ap(Y, 1, 0, 0), left = ap(Y, 0, 1, 0);
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const hj = J['hj' + s], kd = fwd.clone().multiplyScalar(.5).addScaledVector(left, sd * .84).add(V3(0, 0, -.14)).normalize();
    const kn = hj.clone().addScaledVector(kd, DIM.th); kn.z = Math.max(kn.z, .095);
    const kn2 = hj.clone().addScaledVector(d0(kn.clone().sub(hj)), DIM.th);
    const ad = fwd.clone().multiplyScalar(s === 'L' ? .42 : .3).addScaledVector(left, -sd * .9).add(V3(0, 0, s === 'L' ? -.03 : -.08)).normalize();
    const an = kn2.clone().addScaledVector(ad, DIM.sh); an.z = Math.max(an.z, s === 'L' ? .085 : .07);
    J['kn' + s] = kn2; J['an' + s] = kn2.clone().addScaledVector(d0(an.clone().sub(kn2)), DIM.sh);
  }
  return J;
}
// the hop: z offset and an "air" amount (0..1) at t for hop starts `hops`
function monkHop417(hops, t) {
  let dz = 0, air = 0;
  for (const h of hops || []) { const s = t - h; if (s < 0 || s > 1.4) continue;
    if (s < .1) dz += -.03 * ss(s / .1);
    else if (s < .56) { const u = (s - .1) / .46; dz += .3 * Math.sin(Math.PI * u) ** .62; air = Math.max(air, Math.sin(Math.PI * Math.min(1, u * 1.15)) ** .5); }
    else { const q = s - .56; dz += -.045 * Math.exp(-8 * q) * Math.cos(14 * q); air = Math.max(air, Math.max(0, 1 - q / .25) * .3); } }
  return { dz, air };
}
function monkJoints417(a, t, noLift = false) {   // noLift: the hop's z offset is left out (the robe is solved on the floor and lifted as a group)
  const J0 = rig(a.id, t), J = {}; for (const k in J0) J[k] = J0[k] && J0[k].isVector3 ? J0[k].clone() : J0[k];
  if (a.seated) monkCrossLegs417(J);
  const { dz, air } = monkHop417(a.hops, t);
  if (dz && !noLift) for (const k in J) if (J[k] && J[k].isVector3 && k !== 'fdir') J[k].z += dz;
  if (air > .01) for (const [s, sd] of [['L', 1], ['R', -1]]) {   // arms fly up and out in the air
    const sh = J['sh' + s], hand = J['wr' + s].clone().lerp(sh.clone().add(ap(J.Mc, .12, sd * .32, .26)), air);
    const [el, wr] = ik(sh, hand, DIM.ua, DIM.fa, ap(J.Mc, -.3, sd * .8, -.4)); J['el' + s] = el; J['wr' + s] = wr; }
  J.p = Object.assign({}, J0.p); J.p.cL = lerp(J0.p.cL, .05, air); J.p.cR = lerp(J0.p.cR, .05, air); J.p.puL = lerp(J0.p.puL || 0, 0, air); J.p.puR = lerp(J0.p.puR || 0, 0, air);
  return J;
}
function monkExtra417(id, seed = 0, opt = {}) {
  const S = { ...monkStyle417(seed), ...(opt.style || {}) };   // opt.style: named monks override the seeded design (c08: Tofu, Stone, Pip)
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1), legM = cel417('#22242b', '#0e0f13', null, .3);
    const HX = R_HEAD * S.hx, HY = R_HEAD * S.hy, HZ = R_HEAD * S.hz;
    o.head = mk.oval(HX, HY, HZ, skin, 1, (x, y, z) => { const up = Math.max(0, z / HZ), dn = Math.max(0, -z / HZ);
      // only x / y change with height (the ellipsoid's pole vertices are not squashed, so z stays put: no spike or dent at the crown)
      if (S.skull === 'egg') return [x * (1 - .12 * up * up), y * (1 - .14 * up * up), z];
      if (S.skull === 'flat') return [x * (1 + .1 * up ** 3), y * (1 + .1 * up ** 3), z];
      if (S.skull === 'long') return [x * (1 + .06 * (1 - dn)) - .012 * up * up * (1 - up), y * (1 - .06 * up), z];
      return [x + .008 * dn * dn, y * (1 - .18 * dn * dn), z]; }, [0, 0, 0], 40, 24);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), MONK_FACE()); o.head.add(o.face); o.face.scale.set(HX / R_HEAD * 1.03, HY / R_HEAD * 1.04, HZ / R_HEAD * 1.02);
    // ears: a C-shaped rim (torus arc) on a flattened lobe, sticking out by S.earOut
    for (const sd of [-1, 1]) { const ear = new THREE.Group(); o.head.add(ear); ear.position.set(-HX * .08, sd * HY * .97, -HZ * .06 + S.earY); ear.rotation.set(0, 0, sd * (.35 + S.earOut * .6), 'ZXY');
      const lobe = mk.oval(.012, S.ear * .72, S.ear, skin, .6); ear.add(lobe); lobe.position.set(0, sd * S.ear * .35, 0);
      const rim = mk.torus(S.ear * .72, .0075, skin, .45, Math.PI * 1.3); ear.add(rim); rim.rotation.set(Math.PI / 2, 0, -sd * Math.PI * .65 + Math.PI / 2, 'XYZ'); rim.position.set(.004, sd * S.ear * .35, 0); }
    if (S.glasses) { const fr = cel417(S.frame, '#3a3226', null, .9), R0 = S.eyeR * 2.1;
      for (const sd of [-1, 1]) { const g = mk.torus(R0, .0032, fr, .3); o.head.add(g); const u = sd * S.eyeX, v = .006, P0 = proj(u, v, .03).multiply(V3(HX / R_HEAD, HY / R_HEAD, HZ / R_HEAD));
        g.position.copy(P0); g.rotation.set(0, Math.PI / 2, 0); g.scale.set(S.glasses === 'oval' ? .8 : 1, 1, 1);
        const tmp = mk.cap(HX * .95, .0025, .0025, fr, .2); o.head.add(tmp); tmp.position.copy(P0.clone().add(V3(-.004, sd * R0, 0))); tmp.quaternion.setFromUnitVectors(ZUP, V3(-1, sd * (HY - Math.abs(P0.y) - R0 + .012) / (HX * .9), .02).normalize()); }   // the temple arm runs back to the ear, outside the skull
      const br = mk.cap(S.eyeX * 2 - R0 * 2, .0028, .0028, fr, .2); o.head.add(br); const pL = proj(-S.eyeX + R0, .012, .034).multiply(V3(HX / R_HEAD, HY / R_HEAD, HZ / R_HEAD)); br.position.copy(pL); br.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0)); }
    o.neck = mk.cap(.16, S.neck, S.neck * .94, skin);
    for (const s of ['L', 'R']) {
      o['fa' + s] = mk.cap(.27, .036 * S.hand, .028 * S.hand, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * S.hand, a1 * S.hand, b1 * S.hand, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * S.hand, b1 * S.hand, c1 * S.hand, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .07, .058, legM); o['sh' + s] = mk.cap(.38, .052, .044, legM);
      o['ft' + s] = mk.oval(.105, .045, .04, skin, .85, null, [.046, 0, -.03]);
    }
    const before = new Set(scene.children);
    o.robe = robe417({ o }, { base: S.robe, shade: '#474b55', mid: '#6b6f79', trim: '#1c1e23', inner: '#d4d0c4', rope: '#26282e', beads: null, seed: S.robeSeed, length: .95 });
    o.robeG = new THREE.Group(); for (const c of scene.children.slice()) if (!before.has(c)) o.robeG.add(c); scene.add(o.robeG);   // the robe lifts as one piece in the hop
    return (J, t) => {
      const Jm = monkJoints417(a, t); Object.assign(J, Jm);
      place(o.head, J.hc, J.Mh);
      monkFace417(o.face, S, { eyes: a.eyes, mouth: a.mouth, gaze: a.gaze });
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -HZ * .55)));
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const d = d0(J['wr' + s].clone().sub(J['el' + s]));
        segPlace(o['fa' + s], J['el' + s], J['wr' + s]); poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J)); o['ft' + s].visible = !a.seated;
      }
      const { dz, air } = monkHop417(a.hops, t);
      if (air > .02) {   // airborne: the skirt falls from the seated drape toward a standing hang (solved on a body lifted to standing height, blended by air)
        const UP = .55, up = J2 => { const W = {}; for (const k in J2) W[k] = J2[k] && J2[k].isVector3 && k !== 'fdir' ? J2[k].clone().add(V3(0, 0, UP)) : J2[k]; return W; };
        o.robe.update(up(monkJoints417(a, t, true)), t, f => up(monkJoints417(a, f, true)));
        const P0 = o.robe.parts.skirt.geometry.attributes.position, B = Float32Array.from(P0.array);
        o.robe.update(monkJoints417(a, t, true), t, f => monkJoints417(a, f, true));
        const A = P0.array, w = ss(air) * .85;
        for (let i = 0; i < A.length; i += 3) { A[i] = lerp(A[i], B[i], w); A[i + 1] = lerp(A[i + 1], B[i + 1], w); A[i + 2] = Math.max(lerp(A[i + 2], B[i + 2] - UP, w), .006 - dz); }
        P0.needsUpdate = true; o.robe.parts.skirt.geometry.computeVertexNormals(); o.robe.parts.skirt.geometry.computeBoundingSphere();
      } else o.robe.update(dz ? monkJoints417(a, t, true) : J, t, f => monkJoints417(a, f, true));
      o.robeG.position.z = dz;
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? S.scale });
  a.style = S; a.eyes = 'shut'; a.mouth = null; a.gaze = [0, 0]; a.seated = true; a.hops = [];
  if (!opt.keys) KEYS[id] = [[0, P({ ...MONK_SIT, slump: S.slump, lean: .02 + S.slump * .25, hp: .02 + S.slump * .3 })]];
  return a;
}
