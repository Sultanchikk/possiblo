// abbot_sora: Abbot Sora, the temple's abbot, Yuna's grandfather and Kirito's grandfather's oldest friend (monk_crush BIBLE §5, anchor 5).
// Design sheet (STUDIO417: an original hero-quality build at Kirito's finish):
// role: the dry, calm old man who never looks up from his scroll; he writes after every misunderstanding (the list he unrolls in c11).
// centre of gravity: low and forward: a stoop from the upper back (slump), the head pushed forward to read; tiny steps, the robe nearly
//   touching the floor; he never hurries.
// proportions: tiny (.74 x Kirito, tkActor scale), a slightly large round head with a high domed forehead (.95/.92/1.0 of R_HEAD, the brow
//   ridge a touch forward), narrow sloping shoulders, thin wrists with knuckly hands; he is the shortest adult in the film.
// silhouette at thumbnail: a small stooped bell of a robe with a LONG WHITE BEARD to the sash (the one shape nobody else has), big round
//   glasses, a scroll held open in his left hand and a brush in his right. Grandpa = cloud brows and a cardigan; the abbot = beard + glasses.
// colour: the channel's dark skin; a warm mid-grey robe with a near-black sash; a cream-white beard, brows and moustache; gold round glasses
//   (the glint is his accent); the scroll ivory paper with dark lacquer rods and red end caps.
// expression range: eyes as calm closed arcs behind the lenses (default), small open dots looking OVER the glasses (peek), the glasses glint
//   (eyes hidden: a white flash), a smile that lifts the moustache and makes the beard sway; brows: long white tufts drooping past the eye
//   corners, one lifts (the dry joke). Mouth hidden by the moustache except 'o' and the talk opening.
// garment construction: the live robe (src/animation/Robe417.js: wide sleeves, wrapped collar band, the skirt to the ankles) in warm grey,
//   the sash near-black; bare forearms; dark straw sandals with cords.
// material response: matte skin; soft hair beard with strand streaks; woven robe; glass lenses (a pale tint, a glint sweep); lacquer rods.
// signature gesture: writes without looking up (the brush flicks on twos), then one slow nod; the beard sways a beat after the head.
// walk rhythm: shuffle: short steps (stride .18), slow cadence, the feet barely lift, hands stay on the scroll.
//
// Contract: abbotSora417(id = 'AB', { home, keys, scale }) -> tkActor.
//   a.eyes = 'calm' | 'peek' | 'wide'; a.mouth = null | 'smile' | 'o' | 'talk'; a.open = 0..1 (lip-sync); a.browL/browR lift 0..1; a.glint 0..1;
//   a.gaze = [x, y]; a.writing = 0..1 (the brush hand makes small strokes on the sheet); a.ink = 0..1 (how much of the sheet is written);
//   a.scroll = true | false; abbotHead(a) -> world head centre; abbotScrollPoint(a) -> world centre of the sheet (for inserts).
// Plan (docs/MODULE_RULES.md §2): a) beard: 9 nodes from the chin; node i hangs i * seg along the chest's down-forward axis, offset by the
//   lag of the chin (chin(t) - chin(t - .04 i), springy factor .85^i), then pushed out in front of the chest capsule; the moustache rides the
//   face; writing: wrist target += (.012 sin(17t), .008 sin(23t + 1)) re-solved with the rig's two-bone ik (on twos: t floored to 1/15 s);
//   b) only the abbot's own meshes; c) the beard is a pure function of the rig at t and t - .04 i: seeks and parallel renders agree; the hand
//   stays on the brush (the brush is placed from the solved wrist), the scroll from the left wrist: no sliding.
const AB_FACE = () => [flatM('#f6f1ea'), flatM('#0a080c'), flatM('#efeae0'), flatM('#3a2d2a'), flatM('#5a4a52')];
function abbotFace417(mesh, st) {
  const F = new Face(), CR = 2, eyes = st.eyes || 'calm', g = st.gaze || [0, 0], ex = .05, ey = .01;
  for (const sd of [-1, 1]) { const cx = sd * ex;
    if (eyes === 'calm') F.stroke(quad([cx - .016, ey + .003], [cx, ey - .008], [cx + .016, ey + .003], 10), .007, .007, 1, .0045);
    else { const R = eyes === 'wide' ? .017 : .011; F.fan(ell(cx, ey + (eyes === 'peek' ? .006 : 0), R, R * 1.15, 18), 0, .0042); const pr = R * .62; F.fan(ell(cx + g[0] * R * .35, ey + (eyes === 'peek' ? .008 : 0) + g[1] * R * .3, pr, pr * 1.1, 14), 1, .0048); }
    // the long brows: white tufts that droop past the eye corners (a lift raises the inner end)
    const lift = (sd > 0 ? st.browL : st.browR) || 0, by = .058 + lift * .016;
    for (let k = 0; k < 6; k++) { const u = k / 5, x0 = cx - sd * .022 + sd * u * .05, y0 = by + .006 * Math.sin(u * Math.PI) - u * u * .032 - (1 - u) * lift * .004;
      F.stroke([[x0, y0], [x0 + sd * .016, y0 - .014 - u * .01]], .012 - u * .004, .002, 2, .0049 + k * .00003); }
    // crow's feet and cheek folds
    for (let k = 0; k < 3; k++) F.stroke([[cx + sd * .026, ey - .002 - k * .006], [cx + sd * .036, ey + .002 - k * .01]], .0035, .002, 2, .0043);
    F.stroke(quad([sd * .034, -.03], [sd * .046, -.052], [sd * .038, -.075], 8), .004, .003, 2, .0043); }
  for (let k = 0; k < 3; k++) { const v = .1 + k * .016; F.stroke(quad([-.05 + k * .008, v], [0, v + .007], [.05 - k * .008, v], 12), .004, .003, 2, .0043); }   // forehead lines
  F.fan(ell(0, -.03, .014, .012, 16), 4, .0042);   // a soft bulb nose
  // moustache: two thick cream strokes from under the nose sweeping down and out (lifted by a smile)
  const sm = st.mouth === 'smile' ? 1 : 0;
  F.fan(ell(0, -.092, .04, .036, 24), 2, .0044);   // the beard starts on the face: a cream chin under the moustache
  for (const sd of [-1, 1]) { sausage417(F, quad([sd * .002, -.044], [sd * .03, -.046 + sm * .008], [sd * .055, -.066 + sm * .012], 12), .016, 2, .0054);
    for (let k = 0; k < 3; k++) F.stroke([[sd * (.012 + k * .014), -.05 + sm * .006], [sd * (.02 + k * .016), -.072 + sm * .008]], .004, .002, 4, .0056); }   // strand lines
  const op = Math.max(st.open || 0, st.mouth === 'o' ? 1 : 0);
  if (op > .05) { F.fan(ell(0, -.072, .008 + .004 * op, .004 + .009 * op, 16), CR, .0046); F.fan(ell(0, -.072, .006 + .003 * op, .003 + .007 * op, 16), 3, .005); }
  setGeo(mesh, F.vs, F.fs, F.mi);
}
// a strip mesh along a spine (tapered ribbon with thickness): the beard; update(pts, widthFn)
function abbotStrip417(mat, n, ol = .006) {
  const G = new THREE.BufferGeometry(), seg = 6, pos = new Float32Array(n * seg * 3), idx = [];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a0 = i * seg + k, a1 = i * seg + (k + 1) % seg; idx.push(a0, a1, a0 + seg, a1, a1 + seg, a0 + seg); }
  G.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); G.setIndex(idx);
  const m = M(G, mat, ol); m.frustumCulled = false; for (const c of m.children) c.frustumCulled = false;
  m.update = (pts, side, wFn, tFn) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), p = pts[i], q = pts[Math.min(i + 1, n - 1)], o2 = pts[Math.max(i - 1, 0)], T = d0(q.clone().sub(o2)), B = d0(side.clone().addScaledVector(T, -side.dot(T))), N = d0(T.clone().cross(B));
      const wd = wFn(u), th = tFn(u); for (let k = 0; k < seg; k++) { const an = k / seg * Math.PI * 2, v = p.clone().addScaledVector(B, Math.cos(an) * wd).addScaledVector(N, Math.sin(an) * th); pos.set([v.x, v.y, v.z], (i * seg + k) * 3); } }
    G.attributes.position.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere(); };
  return m; }
function abbotSora417(id = 'AB', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1), legM = cel417('#22242b', '#0e0f13', null, .3);
    const beardT = texCanvas(128, 512, (c, w, h) => { const r = rng(7101); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(150,140,125,${.15 + r() * .25})`; c.lineWidth = 1 + r() * 1.5; const x = r() * w; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + (r() - .5) * 20, h * .3, x + (r() - .5) * 30, h * .7, x + (r() - .5) * 24, h); c.stroke(); } });
    const beardM = cel417('#efeae0', '#9a958a', '#c9c4b8', .6, beardT);
    const HX = R_HEAD * .95, HY = R_HEAD * .92, HZ = R_HEAD;
    o.head = mk.oval(HX, HY, HZ, skin, 1, (x, y, z) => { const up = Math.max(0, z / HZ), dn = Math.max(0, -z / HZ), fr = Math.max(0, x / HX);
      return [x * (1 + .06 * up) + .01 * fr * Math.exp(-((((z / HZ) - .35) / .2) ** 2)), y * (1 - .16 * dn * dn - .04 * up * up), z * (1 + .05 * up)]; }, [0, 0, 0], 40, 24);   // domed forehead, a soft brow ridge, narrow jaw
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), AB_FACE()); o.head.add(o.face); o.face.scale.set(HX / R_HEAD * 1.03, HY / R_HEAD * 1.04, HZ / R_HEAD * 1.02);
    for (const sd of [-1, 1]) { const ear = new THREE.Group(); o.head.add(ear); ear.position.set(-HX * .06, sd * HY * .97, -HZ * .08); ear.rotation.set(0, 0, sd * .45, 'ZXY');
      const lobe = mk.oval(.012, .026, .036, skin, .6); ear.add(lobe); lobe.position.set(0, sd * .012, 0); const rim = mk.torus(.026, .007, skin, .45, Math.PI * 1.3); ear.add(rim); rim.rotation.set(Math.PI / 2, 0, -sd * Math.PI * .65 + Math.PI / 2, 'XYZ'); rim.position.set(.004, sd * .012, 0); }
    // round gold glasses with pale lenses and a glint sweep
    o.glass = []; { const fr = cel417('#d6b04e', '#6a4e16', '#a8842e', 1), lens = new THREE.MeshBasicMaterial({ color: hex('#cfe0e8'), transparent: true, opacity: .22, depthWrite: false });
      for (const sd of [-1, 1]) { const P0 = proj(sd * .05, .012, .034).multiply(V3(HX / R_HEAD, HY / R_HEAD, HZ / R_HEAD)); const gr = new THREE.Group(); o.head.add(gr); gr.position.copy(P0); gr.rotation.set(0, Math.PI / 2, 0);
        const ring = mk.torus(.029, .0042, fr, .35); gr.add(ring); const ln = new THREE.Mesh(new THREE.CircleGeometry(.028, 24), lens); gr.add(ln);
        const gl2 = new THREE.Mesh(new THREE.PlaneGeometry(.008, .05), flatM('#ffffff', 1.3)); gl2.rotation.z = .7; gl2.position.z = .002; gl2.visible = false; gr.add(gl2); o.glass.push({ gr, gl2 });
        const arm = mk.cap(HX * .9, .0026, .0026, fr, .2); o.head.add(arm); arm.position.copy(P0.clone().add(V3(-.004, sd * .028, 0))); arm.quaternion.setFromUnitVectors(ZUP, V3(-1, sd * .2, .03).normalize()); }
      const br = mk.cap(.04, .0028, .0028, fr, .2); o.head.add(br); br.position.copy(proj(-.02, .02, .036).multiply(V3(HX / R_HEAD, HY / R_HEAD, HZ / R_HEAD))); br.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0)); }
    o.neck = mk.cap(.15, .036, .033, skin);
    o.beard = abbotStrip417(beardM, 10, anime.outline * .6); o.beard2 = abbotStrip417(beardM, 8, anime.outline * .45);   // the main beard + a shorter front layer
    for (const s of ['L', 'R']) {
      o['fa' + s] = mk.cap(.26, .03, .024, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * .92, a1 * .9, b1 * .9, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .92, b1 * .9, c1 * .9, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .065, .054, legM); o['sh' + s] = mk.cap(.38, .048, .04, legM);
      o['ft' + s] = mk.oval(.1, .042, .034, skin, .85, null, [.045, 0, -.026]);
      const sole = mk.oval(.11, .048, .008, cel417('#3a2e22', '#16100a'), .5); o['ft' + s].add(sole); sole.position.set(.045, 0, -.052);
      const cord = mk.torus(.032, .005, cel417('#1e1a18', '#080606'), .3, Math.PI); o['ft' + s].add(cord); cord.position.set(.06, 0, -.03); cord.rotation.set(0, Math.PI / 2, 0);
    }
    const before = new Set(scene.children);
    o.robe = robe417({ o }, { base: '#9b978d', shade: '#4a4741', mid: '#77736a', trim: '#1a1a1e', inner: '#d4d0c4', rope: '#1c1d22', beads: null, seed: 777, length: 1.0 });
    o.robeG = new THREE.Group(); for (const c of scene.children.slice()) if (!before.has(c)) o.robeG.add(c); scene.add(o.robeG);
    // the scroll (ivory sheet between two lacquer rods, red end caps) in the left hand; the brush in the right
    o.ink = -1; o.sheetC = document.createElement('canvas'); o.sheetC.width = 256; o.sheetC.height = 512; o.sheetTex = new THREE.CanvasTexture(o.sheetC); o.sheetTex.colorSpace = THREE.SRGBColorSpace;
    o.scroll = new THREE.Group(); scene.add(o.scroll);
    { const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.3, .46), cel417('#ffffff', '#9a9488', '#d4ccbc', 0, o.sheetTex)); sheet.material.side = THREE.DoubleSide; sheet.position.set(0, 0, -.23); sheet.rotation.x = Math.PI / 2; o.scroll.add(sheet); o.sheet = sheet;
      const lac = cel417('#2a1a14', '#0c0806', null, .6), cap = cel417('#b8342a', '#4a100c', null, .5);
      for (const z of [0, -.46]) { const rod = mk.tube(.012, .012, .34, lac, .5); rod.rotation.set(0, Math.PI / 2, 0); rod.position.set(-.17, 0, z); o.scroll.add(rod); for (const sx of [-.172, .172]) { const c2 = mk.oval(.016, .016, .016, cap, .4); c2.position.set(sx, 0, z); o.scroll.add(c2); } } }
    o.brush = new THREE.Group(); scene.add(o.brush);
    { const stem = mk.tube(.006, .007, .2, cel417('#c8b06a', '#5a4a24', '#9a8446', .4), .3); stem.position.z = -.04; o.brush.add(stem); const tip = mk.oval(.009, .009, .03, cel417('#141216', '#060508'), .3); tip.position.z = -.06; o.brush.add(tip);
      const band = mk.torus(.0075, .002, cel417('#b8342a', '#4a100c'), .2); band.position.z = -.035; o.brush.add(band); }
    const paintSheet = ink => { const q = Math.round(ink * 40) / 40; if (q === o.ink) return; o.ink = q; const c = o.sheetC.getContext('2d'), w = 256, h = 512, r = rng(7102);
      c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(150,120,80,${r() * .06})`; c.fillRect(r() * w, r() * h, 2, 6); }
      // abstract brush marks in columns, written right to left, top to bottom (no real script: random strokes, dots and hooks)
      c.strokeStyle = '#141014'; c.fillStyle = '#141014'; c.lineCap = 'round'; const total = 7 * 9; let n = 0;
      for (let col = 0; col < 7; col++) for (let row = 0; row < 9; row++) { n++; if (n / total > q) break; const x = w - 26 - col * 34, y = 30 + row * 52;
        for (let k = 0; k < 2 + Math.floor(r() * 2); k++) { c.lineWidth = 2.5 + r() * 4; c.beginPath(); const a2 = r() * Math.PI; c.moveTo(x - Math.cos(a2) * 10, y - Math.sin(a2) * 8 + r() * 14); c.quadraticCurveTo(x + (r() - .5) * 10, y + (r() - .5) * 10 + 10, x + Math.cos(a2) * 10, y + Math.sin(a2) * 8 + r() * 14); c.stroke(); }
        if (r() < .4) { c.beginPath(); c.arc(x + (r() - .5) * 12, y + 22, 2.5, 0, 7); c.fill(); } }
      o.sheetTex.needsUpdate = true; };
    paintSheet(.4);
    const chinAt = Jx => Jx.hc.clone().add(ap(Jx.Mh, .06, 0, -HZ * .78));
    return (J, t) => {
      // writing: the brush hand makes small strokes on twos (re-solved to the shoulder; the elbow keeps the rig's pole)
      if (a.writing > 0) { const tw = Math.floor(t * 15) / 15, sh = J.shR, tgt = J.wrR.clone().add(ap(J.Mc, 0, .012 * Math.sin(tw * 17) * a.writing, .009 * Math.sin(tw * 23 + 1) * a.writing));
        const [el, wr] = ik(sh, tgt, DIM.ua, DIM.fa, ap(J.Mc, -.3, -.8, -.4)); J.elR = el; J.wrR = wr; }
      place(o.head, J.hc, J.Mh);
      abbotFace417(o.face, { eyes: a.eyes, mouth: a.mouth, open: a.open, gaze: a.gaze, browL: a.browL, browR: a.browR });
      for (const gg of o.glass) gg.gl2.visible = (a.glint || 0) > .3;
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -HZ * .55)));
      for (const [s, sd] of [['L', 1], ['R', -1]]) { const d = d0(J['wr' + s].clone().sub(J['el' + s]));
        segPlace(o['fa' + s], J['el' + s], J['wr' + s]); poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]); place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J)); }
      o.robe.update(J, t, f => rig(a.id, f));
      // beard: hangs from the chin along the chest's down-forward axis, lagging the chin's own path; pushed in front of the chest
      const chin = chinAt(J), down = d0(ap(J.Mc, .25, 0, -1)), pts = [], pts2 = [], chest = J.neck.clone().lerp(J.hip, .35), fwd = ap(J.Mc, 1, 0, 0);
      for (let i = 0; i < 10; i++) { const past = i ? chinAt(rig(a.id, t - .04 * i)) : chin.clone(), lag = past.sub(chin).multiplyScalar(.85 ** i * (i ? 1 : 0));
        const p = chin.clone().addScaledVector(down, .05 * i).add(lag); const rel = p.clone().sub(chest), dx = rel.dot(fwd); if (dx < .17) p.addScaledVector(fwd, .17 - dx); pts.push(p); if (i < 8) pts2.push(p.clone().addScaledVector(fwd, .012).addScaledVector(down, -.01)); }
      const side = ap(J.Mc, 0, 1, 0);
      o.beard.update(pts, side, u => .075 * (1 - u) ** .7 + .008, u => .022 * (1 - u * .7) + .004); o.beard2.update(pts2, side, u => .04 * (1 - u) ** .8 + .004, u => .014 * (1 - u * .6) + .003);
      // scroll: top rod in the left hand (sheet hanging toward him), brush in the right
      o.scroll.visible = a.scroll !== false; if (o.scroll.visible) { const hl = o.glL ? o.glL.getWorldPosition(V3()) : J.wrL; o.scroll.position.copy(a.root.worldToLocal(hl.clone()).add(ap(J.Mc, .02, -.14, .02)));
        o.scroll.quaternion.setFromRotationMatrix(J.Mc); o.scroll.rotateZ(-.25); o.scroll.rotateY(-.45); paintSheet(a.ink ?? .4); }
      o.brush.visible = a.scroll !== false; if (o.brush.visible) { o.brush.position.copy(J.wrR.clone().add(ap(J.Mc, .03, 0, -.01))); o.brush.quaternion.setFromUnitVectors(ZUP, d0(ap(J.Mc, -.25, .5, 1))); }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .74 });
  a.eyes = 'calm'; a.mouth = null; a.open = 0; a.gaze = [0, 0]; a.browL = 0; a.browR = 0; a.glint = 0; a.writing = 0; a.ink = .4; a.scroll = true;
  if (!opt.keys) KEYS[id] = [[0, ABBOT_STAND()]];
  return a;
}
const ABBOT_STAND = (e = {}) => P({ hz: .9, lean: .14, slump: .45, hp: .22, twist: 0, LF: [.06, .09], RF: [-.04, -.09], LH: [.24, .1, 1.0], RH: [.26, -.05, 1.02], cL: .75, cR: .7, puL: .6,
  poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], idle: 1, calm: 1, ...e });
function abbotHead(a) { return a.o.head.getWorldPosition(V3()); }
function abbotScrollPoint(a) { return a.o.sheet.getWorldPosition(V3()); }
