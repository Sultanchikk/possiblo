// characters/earthkit417.js: shared rig technology for the Earth cast of tartarus (c02 first; reused by c03, c10, c11).
// Include after shaders/anime.js and characters/protagonist417.js. Same {who, o, poseVisual(J, t)} contract as actor417:
// the joints come from core rig() (KEYS[who], HOME[who]); this file only builds and places meshes.
// What is shared: joint placement, garment primitives (shirt, suit, coat, robe, tactical vest, trousers, shoes), hair
// shells, held props, a face drawer that takes the FaceActing417 sample ({open, look, mouth}) and draws it in each role's
// own eye / brow / mouth design. What is NOT shared: every role's design (characters/<id>.js) sets its own proportions,
// head contour, features, garment cut, colours, accessories and signature gesture.
// Scale: each person lives in its own root group scaled by D.s (height); HOME[who] is in that group's units: use EK.home().

const EK = (() => {
  const TAU = Math.PI * 2;
  const C = (base, shade, mid = null, rim = .55, map = null) => cel417(base, shade, mid, rim, map);
  // ---------------------------------------------------------------- painted cloth textures (weave, wear, dirt)
  const texCache = {};
  function cloth(key, base, opt = {}) {
    const k = key + base + JSON.stringify(opt); if (texCache[k]) return texCache[k];
    const r = rng(opt.seed || key.length * 7 + 3);
    const t = texCanvas(256, 256, (c, w, h) => {
      c.fillStyle = base; c.fillRect(0, 0, w, h);
      if (opt.weave) { c.globalAlpha = .08; for (let i = 0; i < w; i += 3) { c.fillStyle = i % 6 ? '#000' : '#fff'; c.fillRect(i, 0, 1, h); c.fillRect(0, i, w, 1); } c.globalAlpha = 1; }
      if (opt.pin) { c.globalAlpha = .18; c.strokeStyle = opt.pin; c.lineWidth = 1; for (let i = 6; i < w; i += 14) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } c.globalAlpha = 1; }
      if (opt.check) { c.globalAlpha = .16; c.fillStyle = opt.check; for (let i = 0; i < w; i += 32) { c.fillRect(i, 0, 8, h); c.fillRect(0, i, w, 8); } c.globalAlpha = 1; }
      for (let i = 0; i < (opt.speck ?? 900); i++) { c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .06})`; c.fillRect(r() * w, r() * h, 2, 2); }
      if (opt.stain) { const g2 = c.createRadialGradient(opt.stain[0] * w, opt.stain[1] * h, 2, opt.stain[0] * w, opt.stain[1] * h, opt.stain[2] * w); g2.addColorStop(0, 'rgba(110,70,30,.55)'); g2.addColorStop(.7, 'rgba(110,70,30,.35)'); g2.addColorStop(1, 'rgba(110,70,30,0)'); c.fillStyle = g2; c.beginPath(); c.arc(opt.stain[0] * w, opt.stain[1] * h, opt.stain[2] * w, 0, TAU); c.fill(); }
      if (opt.wear) { c.globalAlpha = .12; for (let i = 0; i < 40; i++) { c.fillStyle = '#fff'; c.fillRect(r() * w, r() * h, 1 + r() * 18, 1); } c.globalAlpha = 1; }
      if (opt.knit) {                                                   // the old woman's scarf: a clear repeat (callback c06_s022, c10_s037)
        const [a, b2] = opt.knit; c.fillStyle = a; c.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { c.fillStyle = `rgba(0,0,0,${.08 + .06 * ((x + y) % 16 === 0)})`; c.beginPath(); c.ellipse(x + 4, y + 4, 3, 4, 0, 0, TAU); c.fill(); }
        c.fillStyle = b2; for (let band = 0; band < 2; band++) { const y0 = 60 + band * 120; for (let x = 0; x < w; x += 16) { c.beginPath(); c.moveTo(x, y0 + 16); c.lineTo(x + 8, y0); c.lineTo(x + 16, y0 + 16); c.lineTo(x + 12, y0 + 16); c.lineTo(x + 8, y0 + 8); c.lineTo(x + 4, y0 + 16); c.fill(); }
          c.fillRect(0, y0 + 22, w, 4); c.fillRect(0, y0 - 8, w, 4); }
        c.fillStyle = b2; for (let x = 4; x < w; x += 32) { c.beginPath(); c.arc(x, 128 - 4, 3, 0, TAU); c.fill(); }
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; if (opt.rep) t.repeat.set(...opt.rep);
    return texCache[k] = t;
  }
  const M2 = (geometry, material, width = 1) => M(geometry, material, anime.outline * width);
  const cap = (l, a, b, m, w = .78) => M2(geo(...capsuleGeo(l, a, b)), m, w);
  const oval = (a, b, c, m, w = .78, sq = null, off = undefined) => M2(geo(...ellipGeo(a, b, c, 28, 16, sq, off)), m, w);
  const tube = (top, bottom, length, m, w = 1, seg = 28, open = false) => M2(new THREE.CylinderGeometry(top, bottom, length, seg, 1, open).rotateX(Math.PI / 2).translate(0, 0, length / 2), m, w);
  const boxR = (x, y, z, r, m, w = 1) => M2(new RoundedBoxGeometry(x, y, z, 4, r), m, w);
  // a torso block tapered toward the waist (taper > 0) like actor417's chest; dims are depth (x), width (y), height (z)
  function torso(dx, dy, dz, r, m, taper = .25, belly = 0) {
    const g2 = new RoundedBoxGeometry(dx, dy, dz, 5, r), P0 = g2.attributes.position;
    for (let i = 0; i < P0.count; i++) { const z = P0.getZ(i) / dz + .5; P0.setY(i, P0.getY(i) * (1 - taper * (1 - z) * .9)); const x = P0.getX(i); if (belly && x > 0) P0.setX(i, x * (1 + belly * Math.sin(Math.PI * clamp(z * 1.4, 0, 1)))); }
    g2.computeVertexNormals(); return M2(g2, m);
  }
  // a flared skirt shell (coat tails, robe, lab coat, untucked shirt): open cone, front slit optional
  function skirt(rTop, rBot, len, m, slit = 0, w = .8, depth = .78) {
    const g2 = new THREE.CylinderGeometry(rTop, rBot, len, 40, 6, true, Math.PI / 2 + slit / 2, TAU - slit).rotateX(Math.PI / 2).translate(0, 0, -len / 2);
    const P0 = g2.attributes.position; for (let i = 0; i < P0.count; i++) P0.setX(i, P0.getX(i) * depth);
    g2.computeVertexNormals(); m.side = THREE.DoubleSide;   // pass a material of its own: it becomes double-sided
    return M2(g2, m, w);
  }
  const PERM = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1);
  function plate(pts, depth, m, w = .45, bevel = 0) {   // pts [[across, up], ...] -> a flat piece facing +X, extruded forward by depth
    const sh = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
    const g2 = new THREE.ExtrudeGeometry(sh, bevel ? { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1 } : { depth, bevelEnabled: false }).applyMatrix4(PERM);
    return M2(g2, m, w);
  }
  // ---------------------------------------------------------------- hair / hats: shells on the head (children of o.head)
  function shell(r, m, phi0, phi1, th0, th1, w = .6) {   // sphere patch, Z up in head space (+X = face)
    const g2 = new THREE.SphereGeometry(r, 48, 32, phi0, phi1, th0, th1).rotateX(Math.PI / 2);
    return M2(g2, m, w);
  }
  // ---------------------------------------------------------------- accessories shared as technology (each role sizes and places its own)
  function glasses(o, mat, r = .03, x = .07, y = .02, round = 1) {   // rims in front of the eyes, children of the head
    const g2 = new THREE.Group(); o.head.add(g2);
    for (const sd of [-1, 1]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .0045, 8, 32), mat); rim.scale.set(1, round, 1); rim.rotation.y = Math.PI / 2; rim.position.set(Math.sqrt(Math.max(R_HEAD * R_HEAD - x * x - y * y, 0)) + .008, sd * x, y); g2.add(rim);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(R_HEAD * .9, .005, .005), mat); arm.position.set(R_HEAD * .5, sd * (R_HEAD * .97), y + .01); arm.rotation.z = sd * .12; g2.add(arm); }
    const br = new THREE.Mesh(new THREE.TorusGeometry(x - r, .004, 6, 16, Math.PI), mat); br.rotation.set(Math.PI / 2, Math.PI / 2, 0); br.position.set(R_HEAD * 1.0, 0, y + .004); g2.add(br);
    return g2;
  }
  function decal(tex, w, h, parent, pos, rotZXY) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    m.rotation.set(...(rotZXY || [Math.PI / 2, 0, Math.PI / 2]), 'ZXY'); m.position.set(...pos); parent.add(m); return m; }
  function earpiece(o, mat, sd = -1) { const e = new THREE.Mesh(new THREE.SphereGeometry(.012, 10, 8), mat); e.position.set(-.005, sd * .208, -.01); o.head.add(e);
    const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(V3(-.01 - .05 * u, sd * (.205 - .02 * u) + .006 * Math.sin(u * 40), -.02 - .2 * u)); }
    const w = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .0025, 5), mat); o.head.add(w); return e; }
  // ---------------------------------------------------------------- faces: each role's own features, FaceActing417 parameters
  // F palette index: 0 = feature ink (white on dark skin, dark on pale skin), 1 = eye fill, 2 = pupil, 3 = glint, 4 = accent
  function faceMats(ink, eyeFill, pupil, glint = '#ffffff', accent = '#c86a6a') { return [ink, eyeFill, pupil, glint, accent].map(c => flatM(c)); }
  function drawFace(mesh, FD, S) {
    const F = new Face(), look = Object.assign({ lid: 0, lt: 0, er: 1, brow: [.078, 0, .006], mouth: 'line', mw: .03, mh: .018, mc: 0, ma: 0 }, S.look || {}, S.mouth || {});
    const open = S.open ?? 1, eyeR = FD.eyeR * (look.er || 1), ry = eyeR * FD.eyeH, cy = FD.eyeY, LW = FD.line || .015;
    for (const sd of [-1, 1]) {
      const cx = sd * FD.eyeX, lid = Math.max(look.lid || 0, FD.lid || 0, 1 - open);
      const lidAt = u => cy + ry - 2 * ry * lid + (u - cx) * sd * -((look.lt || 0) + (FD.lt || 0)) * .6;
      if (open < .5) F.stroke(quad([cx - eyeR, cy - .004], [cx, cy - .013], [cx + eyeR, cy - .004]), LW * .9, LW * .9, 0, .004);
      else {
        const pts = ell(cx, cy, eyeR, ry, 30).map(([u, v]) => [u, Math.min(v, lidAt(u))]);
        if (FD.eyeRing) F.fan(ell(cx, cy, eyeR + .006, ry + .006, 30).map(([u, v]) => [u, Math.min(v, lidAt(u) + .006)]), 0, .0035);
        F.fan(pts, 1, .004);
        const top = Math.min(cy + ry, lidAt(cx)), bot = cy - ry, h = top - bot, rp = Math.min(eyeR * FD.pupil, h * .45), uc = cx + (S.gaze || 0) + (FD.cross ? -sd * .004 : 0), vc = bot + h * .48;
        if (h > .006) { F.fan(ell(uc, vc, rp, rp * 1.08, 20).map(([u, v]) => [u, Math.min(v, lidAt(u) - .001)]), 2, .0052);
          if (vc + rp * .55 < lidAt(uc)) F.fan(ell(uc + sd * rp * .3, vc + rp * .35, rp * .28, rp * .28, 10), 3, .0058); }
        if (FD.lidLine || (look.lid || 0) > .3) F.stroke([[cx - eyeR * 1.2, lidAt(cx - eyeR * 1.2) + .003], [cx + eyeR * 1.2, lidAt(cx + eyeR * 1.2) + .003]], LW * .9, LW * .9, 0, .0045);
        if (FD.bags) F.stroke(quad([cx - eyeR * .9, cy - ry - .012], [cx, cy - ry - .02], [cx + eyeR * .9, cy - ry - .012]), LW * .5, LW * .5, 0, .004);
      }
      if (!FD.noBrow) { const [by0, tilt, arch] = look.brow, by = by0 + (FD.browY || 0) + sd * (S.brow || 0), bw = FD.browW || .04, ui = cx - sd * bw * .9, uo = cx + sd * bw;
      F.stroke(quad([ui, by + .008 - tilt], [cx, by + .008 + arch - tilt * .1 + (FD.browArch || 0)], [uo, by + .008 + tilt * .4 - (FD.browDrop || 0)]), (FD.browT || LW) * 1.05, (FD.browT || LW) * .8, 0, .0042); }
      if (FD.crow) for (const k of [0, 1]) F.stroke([[cx + sd * (eyeR + .01), cy + .004 - k * .012], [cx + sd * (eyeR + .026), cy + .008 - k * .02]], LW * .45, LW * .3, 0, .004);
      if (FD.cheek) F.fan(ell(cx + sd * .01, cy - ry - .03, .018, .009, 14), 4, .0034);
    }
    if (FD.nose) F.stroke(FD.nose, LW * .7, LW * .5, 0, .004);
    const my = FD.mouthY ?? -.1, w = (look.mw || .03) * (FD.mouthW || 1.35), m = look.mouth;
    if (m === 'o') { F.fan(ell(0, my, look.mw * 1.15 + .006, (look.mh || .018) * 1.15 + .006, 24), 0, .004); F.fan(ell(0, my, look.mw * 1.15 - .003, (look.mh || .018) * 1.15 - .003, 24), 2, .0046); }
    else if (m === 'curve') { const c = look.mc || 0; F.stroke(quad([-w, my + c * .55], [0, my - c * .75], [w, my + c * .55], 15), LW, LW, 0, .004); }
    else if (m === 'smirk') F.stroke(quad([-w * .75, my - .002], [w * .15, my - .016], [w, my + .014], 15), LW * .9, LW * 1.1, 0, .004);
    else if (m === 'wavy') F.stroke(Array.from({ length: 17 }, (_, i) => { const u = -w + i / 16 * 2 * w; return [u, my + .006 * Math.sin(i / 16 * TAU * 2)]; }), LW * .85, LW * .85, 0, .004);
    else if (m === 'half' || m === 'wide') { const hh = m === 'wide' ? .02 : .011; F.fan(ell(0, my, w * .7 + .004, hh + .004, 22), 0, .004); F.fan(ell(0, my, w * .7 - .003, hh - .002, 22), 2, .0046); }
    else F.stroke([[-w, my + (look.ma || 0) + (FD.mouthTilt || 0)], [w * .4, my - .001], [w, my - (look.ma || 0) * .3 - (FD.mouthTilt || 0) * .5]], LW, LW, 0, .004);
    if (FD.lines) for (const L0 of FD.lines) F.stroke(L0, LW * .45, LW * .35, 0, .0038);
    if (FD.stubble) { const r = rng(9); for (let i = 0; i < 70; i++) { const u = (r() - .5) * .16, v = -.12 - r() * .06; if (Math.hypot(u / .09, (v + .1) / .08) < 1) F.fan(ell(u, v, .0022, .0022, 5), 0, .0033); } }
    if (FD.extra) FD.extra(F, S, LW);
    setGeo(mesh, F.vs, F.fs, F.mi);
  }
  // ---------------------------------------------------------------- held props: a mesh that rides one hand (gl basis: X along the hand, Y thumb, Z back)
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion();
  function ride(prop, hand, off = [0, 0, 0], rot = [0, 0, 0]) {
    prop.position.copy(hand.position).add(V3(...off).applyQuaternion(hand.quaternion));
    _q.setFromEuler(new THREE.Euler(...rot)); prop.quaternion.copy(hand.quaternion).multiply(_q);
  }
  // ---------------------------------------------------------------- the person builder
  // D = { s (height scale), skin: [base, shade, rim], head: { sc: [sx, sy, sz] }, chest: [dx, dy, dz, round, taper, belly], neck: [len, r],
  //       top: material for torso/sleeves, sleeve: 'long'|'short', sleeveR, pants: material, pantR, shoe: material, sole: material,
  //       hands: material (skin or glove), face: FD, build(o, kit): adds the role's own parts, pose(o, J, t, kit): places them }
  function person(who, D) {
    const o = {}, root = new THREE.Group(); scene.add(root); root.scale.setScalar(D.s || 1);
    const before = new Set(scene.children);
    const skin = D.skinMat || C(D.skin[0], D.skin[1], D.skin[2] || null, D.skinRim ?? 1);
    o.head = M2(new THREE.SphereGeometry(R_HEAD, 56, 40), D.headMat || skin);
    if (D.head?.sc) o.head.geometry.scale(...D.head.sc);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), D.face.mats); o.head.add(o.face);
    if (D.head?.sc) o.face.scale.set(...D.head.sc);
    const [nl, nr] = D.neck || [.14, .045]; o.neck = cap(nl, nr, nr * .94, skin);
    const [dx, dy, dz, rr, tp, bl] = D.chest; o.chest = torso(dx, dy, dz, rr, D.top, tp ?? .25, bl || 0);
    const sr = D.sleeveR || .088;
    for (const s of ['L', 'R']) {
      o['ua' + s] = cap(.29, .039, .032, skin); o['fa' + s] = cap(.28, .037, .026, skin);
      o['sleeve' + s] = tube(sr * 1.05, sr, .22, D.top); const sh = oval(sr * 1.04, sr * 1.04, sr * .7, D.top); o['sleeve' + s].add(sh);
      if (D.sleeve !== 'short') { o['fsl' + s] = tube(sr * .92, sr * .78, .25, D.sleeveMat || D.top, .9); const cf = M2(new THREE.TorusGeometry(sr * .78, .008, 8, 28), D.cuffMat || D.sleeveMat || D.top, .5); cf.position.z = .25; o['fsl' + s].add(cf); }
      else { const cf = M2(new THREE.TorusGeometry(sr * .98, .009, 8, 28), D.top, .5); cf.position.z = .215; o['sleeve' + s].add(cf); }
      buildHand(o, s, D.hands || skin, D.hands || skin, cap, oval); o['gcf' + s].visible = false;
      const pr = D.pantR || [.094, .078, .07, .058];
      o['tg' + s] = cap(.4, pr[0], pr[1], D.pants); o['shin' + s] = cap(.4, pr[2], pr[3], D.pantsLow || D.pants);
      if (D.hem !== false) { const hm = M2(new THREE.TorusGeometry(pr[3] * 1.02, .006, 6, 24), D.pantsLow || D.pants, .4); hm.position.z = .36; o['shin' + s].add(hm); }
      const shoe = D.shoe || [.11, .05, .045]; o['ft' + s] = oval(shoe[0], shoe[1], shoe[2], D.shoeMat, .8, (x, y, z) => [x, y, z < 0 ? z * .55 : z * (x > 0 ? .7 : 1)], [.05, 0, -.035]);
      const sole = oval(shoe[0] * 1.02, shoe[1] * 1.04, .012, D.soleMat || flatM('#141218'), .5); sole.position.set(.05, 0, -.06); o['ft' + s].add(sole);
      if (D.lace) { const l2 = M2(new THREE.BoxGeometry(.06, .028, .006), D.lace, .3); l2.position.set(.08, 0, -.006); l2.rotation.y = -.5; o['ft' + s].add(l2); }
    }
    const kit = { C, cap, oval, tube, boxR, torso, skirt, shell, cloth, ride, M2, skin, plate, glasses, decal, earpiece };
    if (D.build) D.build(o, kit);
    for (const m of scene.children.slice()) if (!before.has(m) && m !== root) root.add(m);
    const ch = { who, o, root, D, s: D.s || 1, faceAt: null, kit,
      poseVisual(J, t) {
        place(o.head, J.hc, J.Mh); place(o.chest, J.hip.clone().add(ap(J.Mc, D.chestOff?.[0] || 0, 0, D.chestOff?.[1] ?? .197)), J.Mc);
        segPlace(o.neck, J.neck, J.hc);
        drawFace(o.face, D.face, ch.faceAt ? ch.faceAt(t) : { open: 1, look: {} });
        for (const [s, sd] of [['L', 1], ['R', -1]]) {
          for (const [key, a, b] of [['ua', 'sh', 'el'], ['sleeve', 'sh', 'el'], ['fa', 'el', 'wr'], ['tg', 'hj', 'kn'], ['shin', 'kn', 'an']]) segPlace(o[key + s], J[a + s], J[b + s]);
          if (o['fsl' + s]) { const d = J['wr' + s].clone().sub(J['el' + s]); const L = d.length(); segPlace(o['fsl' + s], J['el' + s].clone().addScaledVector(d, -.02 / L), J['wr' + s]); o['fsl' + s].scale.z = (L - .01) / .25; }
          poseHand(o, s, sd, J, J['wr' + s].clone().sub(J['el' + s]).normalize());
          place(o['ft' + s], J['an' + s], J.Y);
        }
        if (D.pose) D.pose(o, J, t, kit, ch);
        return J;
      } };
    return ch;
  }
  // world <-> rig units for a scaled person
  function home(ch, pos, yaw) { HOME[ch.who] = [pos.clone().multiplyScalar(1 / (ch.s || 1)), yaw]; }
  function visible(ch, v) { ch.root.visible = v; }
  return { C, cloth, person, home, visible, drawFace, faceMats, ride, plate, glasses, decal, earpiece, TAU };
})();

// Kirito's outfits on the approved actor417 build (head, face and body untouched; only clothes change, docs/STYLE.md).
// outfit: 'office' (white shirt, narrow dark tie, grey trousers, black shoes, Helix lanyard), 'office_slept' (untucked,
// no tie, collar open), 'hoodie' (the approved purple hoodie and dark joggers, slept in), 'office_wet' (soaked after s033).
function kirito417(who, outfit, expression) {
  const before = new Set(scene.children), root = new THREE.Group();
  const K = actor417(who, false, expression), o = K.o; scene.add(root);
  const C = EK.C, M2 = (g2, m, w = 1) => M(g2, m, anime.outline * w);
  for (const c of o.chest.children) if (c.material && c.material.isMeshBasicMaterial) c.visible = false;   // the prison "417" patch is Tartarus-only
  const shirtWhite = C('#E6E7F2', '#9FA6BC', null, .5, EK.cloth('shirt', '#ffffff', { weave: 1, rep: [3, 3] }));
  const purple = C('#7a4fc4', '#3e2470', '#5d3a99', .6, EK.cloth('hood', '#ffffff', { speck: 700, rep: [2, 2] }));
  const trousers = C('#5d6170', '#2c2f3a', '#454856', .45, EK.cloth('trou', '#ffffff', { weave: 1, rep: [2, 2] }));
  const jog = C('#2e3140', '#14161e', null, .45), shoeBlack = C('#24242a', '#0a0a0e', '#16161b', .9), sneaker = C('#f0f0f4', '#a4a8b8', null, .5);
  const top = outfit === 'hoodie' ? purple : shirtWhite;
  o.chest.material = top; for (const s of ['L', 'R']) { o['sleeve' + s].material = top; for (const c of o['sleeve' + s].children) c.material = top; }
  o.chest.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry').forEach(c => c.material = top);
  // long sleeves over the forearms, trousers down to the shoe, shoes over the bare feet
  for (const s of ['L', 'R']) {
    const fs = M2(new THREE.CylinderGeometry(.08, .066, .25, 28).rotateX(Math.PI / 2).translate(0, 0, .125), top, .9);
    const cuff = M2(new THREE.CylinderGeometry(.064, .064, .035, 24).rotateX(Math.PI / 2).translate(0, 0, .232), outfit === 'hoodie' ? C('#6a40b0', '#331d60') : top, .6); fs.add(cuff);
    o['fsl' + s] = fs;
    const pants = outfit === 'hoodie' ? jog : trousers;
    o['tg' + s].material = pants; o['crop' + s].visible = false;
    o['pl' + s] = M2(geo(...capsuleGeo(.4, .072, .062)), pants, .78);
    for (const c of o['ft' + s].children) c.visible = false;
    o['ft' + s].material = outfit === 'hoodie' ? sneaker : shoeBlack;
    const sole = M2(geo(...ellipGeo(.106, .05, .012, 28, 10, null, [.05, 0, -.068])), outfit === 'hoodie' ? C('#d8d8e0', '#8a8a9a') : flatM('#0d0d10'), .5); o['ft' + s].add(sole);
  }
  if (outfit === 'hoodie') {
    const hood = M2(new THREE.TorusGeometry(.13, .055, 14, 36, Math.PI * 1.3).rotateZ(Math.PI * .35), purple, .8); hood.position.set(-.05, 0, .33); hood.rotation.set(0, -.25, 0); o.chest.add(hood);
    const pocket = M2(new RoundedBoxGeometry(.02, .2, .1, 3, .01), C('#6c44b2', '#331d60'), .5); pocket.position.set(.128, 0, -.12); o.chest.add(pocket);
    for (const sd of [-1, 1]) { const st = M2(geo(...capsuleGeo(.13, .005, .005)), C('#ece8f4', '#a09ab0'), .4); st.position.set(.135, sd * .04, .27); st.rotation.y = Math.PI; o.chest.add(st); }
  } else {
    // collar points, placket, buttons; the tie and lanyard only on the fresh office look
    for (const sd of [-1, 1]) { const cp = M2(new THREE.BoxGeometry(.012, .055, .045), shirtWhite, .5); cp.position.set(.11, sd * .035, .29); cp.rotation.set(sd * .5, 0, sd * .4); o.chest.add(cp); }
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.0075, 8, 6), flatM('#cfd2de')); b.position.set(.133 - i * .002, outfit === 'office_slept' ? .012 : .0, .2 - i * .085); if (outfit !== 'office_slept' || i > 1) o.chest.add(b); }
    if (outfit !== 'office_slept') {
      const tieM = C('#1e2740', '#0b0f1c', null, .7);
      const knot = M2(new THREE.BoxGeometry(.03, .036, .03), tieM, .5); knot.position.set(.135, 0, .28); o.chest.add(knot);
      const tb = EK.plate([[-.014, 0], [.014, 0], [.026, -.3], [0, -.33], [-.026, -.3]], .008, tieM, .5); tb.position.set(.13, 0, .265); o.chest.add(tb);
      // lanyard: two cords from the neck to a card on the chest (Helix badge, anchor 3)
      const cordM = C('#2a6fd6', '#123a7a', null, .4);
      for (const sd of [-1, 1]) { const a = V3(.1, sd * .075, .3), b = V3(.143, -.045 + sd * .022, .118); const cd = M2(geo(...capsuleGeo(a.distanceTo(b), .0055, .0055)), cordM, .3); segPlace(cd, a, b); o.chest.add(cd); }
      const card = new THREE.Mesh(new THREE.PlaneGeometry(.075, .1), new THREE.MeshBasicMaterial({ map: helixBadge417() }));
      card.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY'); card.position.set(.142, -.045, .065); card.rotation.y = 0; o.chest.add(card); o.badge = card;
      const cardBack = M2(new THREE.BoxGeometry(.004, .079, .104), C('#e8eaf2', '#9aa0b0'), .4); cardBack.position.set(.139, -.045, .065); o.chest.add(cardBack);
    } else {
      const tail = M2(new THREE.CylinderGeometry(.17, .2, .14, 32, 1, true).rotateX(Math.PI / 2).translate(0, 0, -.07), shirtWhite, .6); tail.material = shirtWhite; tail.scale.set(.85, 1, 1); o.tail = tail;
      tail.material.side = THREE.DoubleSide;
    }
  }
  for (const m of scene.children.slice()) if (!before.has(m) && m !== root) root.add(m);
  const base = K.poseVisual;
  K.poseVisual = (J, t) => {
    base(J, t);
    for (const [s] of [['L'], ['R']]) {
      const d = J['wr' + s].clone().sub(J['el' + s]), L = d.length(); segPlace(o['fsl' + s], J['el' + s].clone().addScaledVector(d, -.02 / L), J['wr' + s]); o['fsl' + s].scale.z = (L - .02) / .25;
      segPlace(o['pl' + s], J['kn' + s], J['an' + s]); o['sh' + s].visible = false;
    }
    if (o.tail) place(o.tail, J.hip.clone().add(ap(J.Mc, 0, 0, -.06)), J.Mc);
    return J;
  };
  K.root = root; K.outfit = outfit;
  return K;
}

// The Helix logo (anchor 3): a double helix wrapped around a small planet, silver on dark; the same painter everywhere.
function helixLogo417(c, x, y, s, col = '#cfd6e4', bg = null) {
  c.save(); c.translate(x, y); if (bg) { c.fillStyle = bg; c.beginPath(); c.arc(0, 0, s * 1.25, 0, 7); c.fill(); }
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = s * .09; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, s * .42, 0, 7); c.fill();                                   // the planet
  for (const ph of [0, Math.PI]) { c.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * Math.PI * 3 + ph, px = (u - .5) * s * 2.2, py = Math.sin(a) * s * .62 - (u - .5) * s * .5; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.lineWidth = s * .05; for (let i = 1; i < 12; i++) { const u = i / 12, a = u * Math.PI * 3, px = (u - .5) * s * 2.2, d = Math.sin(a) * s * .62, sh = -(u - .5) * s * .5; c.beginPath(); c.moveTo(px, sh + d); c.lineTo(px, sh - d); c.stroke(); }
  c.restore();
}
let helixBadgeTex417 = null;
function helixBadge417() {
  if (helixBadgeTex417) return helixBadgeTex417;
  return helixBadgeTex417 = texCanvas(300, 400, (c, w, h) => {
    c.fillStyle = '#f4f5f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b2236'; c.fillRect(0, 0, w, 96);
    helixLogo417(c, 56, 48, 30, '#d8dee8'); c.fillStyle = '#e8ecf4'; c.font = 'bold 30px sans-serif'; c.fillText('HELIX', 102, 44); c.font = '22px sans-serif'; c.fillText('DYNAMICS', 102, 74);
    c.fillStyle = '#c9cfdc'; c.fillRect(30, 120, 120, 150); c.fillStyle = '#15171c'; c.beginPath(); c.arc(90, 180, 42, 0, 7); c.fill(); c.fillRect(48, 226, 84, 44);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(76, 178, 6, 0, 7); c.arc(104, 178, 6, 0, 7); c.fill();
    c.fillStyle = '#1b2236'; c.font = 'bold 26px sans-serif'; c.fillText('KIRITO', 166, 160); c.font = '18px sans-serif'; c.fillText('ANALYST', 166, 192); c.fillText('FL 31', 166, 220);
    c.fillStyle = '#2a6fd6'; c.fillRect(0, h - 40, w, 40); c.fillStyle = '#111'; for (let i = 0; i < 26; i++) c.fillRect(30 + i * 9, 300, i % 3 ? 3 : 6, 50);
  });
}
