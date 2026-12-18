// characters/earthkit417.js: shared rig technology for the Earth cast of tartarus (c02 first; reused by c03, c10, c11).
// Include after shaders/anime.js and characters/protagonist417.js. Same {who, o, poseVisual(J, t)} contract as actor417:
// the joints come from core rig() (KEYS[who], HOME[who]); this file only builds and places meshes.
// What is shared: joint placement, garment primitives (shirt, suit, coat, robe, tactical vest, trousers, shoes), hair
// shells, held props, a face drawer that takes the FaceActing417 sample ({open, look, mouth}) and draws it in each role's
// own eye / brow / mouth design. What is NOT shared: every role's design (characters/<id>.js) sets its own proportions,
// head contour, features, garment cut, colours, accessories and signature gesture.
// Scale: each person lives in its own root group scaled by D.s (height); HOME[who] is in that group's units: use EK.home().

//#include src/animation/SpringController.js
//#include src/animation/Garment417.js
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
  // ---------------------------------------------------------------- live cloth (docs/MOTION_RULES.md §3 overlap, STUDIO417 delayed cloth)
  // Every piece is rebuilt each frame from the joints plus a spring lag reconstructed from the rig's own history
  // (SpringController: no state between frames, so stills, strips and parallel renders agree).
  const SPR = new SpringController(30);
  const CL = { k: 120, d: 10, gain: .8, limit: .07, wind: 0, windDir: V3(1, 0, 0) };   // a scene sets CL.wind (0 indoors, ~1 street, 2 storm)
  const lagCache = new Map();
  function lagOf(who, t, key) {   // delta of a joint behind its keyed path (rig units)
    const k = who + key + t.toFixed(4); if (lagCache.has(k)) return lagCache.get(k).clone();
    const v = t < 1 / 30 ? V3() : SPR.lag(t, f => rig(who, f)[key].clone(), { springStiffness: CL.k, springDamping: CL.d, springGain: CL.gain, springLimit: CL.limit });
    if (lagCache.size > 4000) lagCache.clear(); lagCache.set(k, v.clone()); return v;
  }
  const bell = x => Math.exp(-x * x), sstep = (x, a, b) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  // a skirt shell (coat tails, robe, lab coat, untucked shirt): open at the bottom, placed by the role with place(); deformed in its own frame
  function skirt(rTop, rBot, len, m, slit = 0, w = .8, depth = .78) {
    const mesh = M2(new THREE.CylinderGeometry(rTop, rBot, len, 40, 8, true), m, w); m.side = THREE.DoubleSide;
    mesh.userData.cloth = { kind: 'skirt', rTop, rBot, len, depth, slit, grid: fabricGrid417(mesh, 10, 40) };
    return mesh;
  }
  function updateSkirt(mesh, who, J, t) {
    const c = mesh.userData.cloth, inv = mesh.quaternion.clone().invert(), toL = v => v.clone().sub(mesh.position).applyQuaternion(inv);
    const lag = lagOf(who, t, 'hip').multiplyScalar(1.3).applyQuaternion(inv), vel = J.hip.clone().sub(rig(who, Math.max(0, t - 1 / 15)).hip).multiplyScalar(15);
    const speed = Math.min(1.5, vel.length() / 2.5), wind = CL.windDir.clone().multiplyScalar(CL.wind * .05).applyQuaternion(inv);
    const knees = ['L', 'R'].map(s2 => toL(J['kn' + s2])), flut = .006 + .012 * (speed + CL.wind * .6);
    c.grid(i => a => {
      const q = i / 10, x = Math.cos(a), y = Math.sin(a);
      let rx = lerp(c.rTop, c.rBot, q) * c.depth, ry = lerp(c.rTop, c.rBot, q);
      const fold = .006 * Math.sin(5 * a + q * 3) * q + .004 * Math.sin(9 * a - 2 * q);
      rx += fold; ry += fold;
      const p = V3(x * rx, y * ry, -c.len * q);
      for (const [j, k] of knees.entries()) { const sd = j ? -1 : 1, push = Math.max(0, k.x + .09 - x * rx) * sstep(-k.z, .0, c.len) * Math.max(0, x) * bell((y - sd * .55) / .6); p.x += push * q; }
      if (c.slit) { const front = Math.max(0, x - Math.cos(c.slit)) / (1 - Math.cos(c.slit) + 1e-3); p.y += Math.sign(y) * front * .03 * q; }
      p.addScaledVector(lag, q * q).addScaledVector(wind, q * q);
      p.z += flut * q * q * Math.sin(4 * a + 7.5 * t + q * 2) + (i === 10 ? .006 : 0);
      p.x += flut * .8 * q * q * Math.sin(3 * a - 6.3 * t);
      return p;
    });
  }
  // one continuous tube along a bent limb (shoulder->elbow->wrist, hip->knee->ankle): rounded bend, folds on the inside, lagging hem
  function limbTube(m, rows = 30, sides = 20, w = .8) { const mesh = M2(new THREE.CylinderGeometry(.05, .05, .1, sides, rows, true), m, w); mesh.userData.grid = fabricGrid417(mesh, rows, sides); mesh.userData.rows = rows; return mesh; }
  function updateLimb(mesh, A, B, Cc, ref, r, lag, t, opt = {}) {
    const rows = mesh.userData.rows, dA = B.clone().sub(A), L1 = dA.length(), dB = Cc.clone().sub(B), L2 = dB.length(); dA.normalize(); dB.normalize();
    const bend = clamp(1 - dA.dot(dB), 0, 1.6), cr = Math.min(.075, L1 * .3, L2 * .3), end = opt.end ?? 1, start = -(opt.into ?? .03);
    const inner = dB.clone().sub(dA); const total = L1 + L2;
    const center = sA => { if (sA < 0) return [A.clone().addScaledVector(dA, sA), dA]; if (sA < L1 - cr) return [A.clone().addScaledVector(dA, sA), dA]; if (sA > L1 + cr) return [B.clone().addScaledVector(dB, sA - L1), dB];
      const u = (sA - (L1 - cr)) / (2 * cr), P0 = B.clone().addScaledVector(dA, -cr), P2 = B.clone().addScaledVector(dB, cr);
      const pt = P0.clone().multiplyScalar((1 - u) ** 2).addScaledVector(B, 2 * u * (1 - u)).addScaledVector(P2, u * u);
      const tg = B.clone().sub(P0).multiplyScalar(2 * (1 - u)).addScaledVector(P2.clone().sub(B), 2 * u).normalize(); return [pt, tg]; };
    mesh.position.set(0, 0, 0); mesh.quaternion.identity();
    mesh.userData.grid(i => {
      const q = Math.min(i, rows - 2) / (rows - 2), sA = start + q * (total * end - start), [c, ax] = center(sA);
      const right = ref.clone().addScaledVector(ax, -ref.dot(ax)); if (right.lengthSq() < 1e-5) right.set(0, 0, 1); right.normalize(); const fw = ax.clone().cross(right);
      const inL = inner.clone().addScaledVector(ax, -inner.dot(ax)); const aIn = inL.lengthSq() > 1e-6 ? Math.atan2(inL.dot(fw), inL.dot(right)) : 0;
      const wB = bell((sA - L1) / .1), hem = i >= rows - 1;
      const rr = q < .5 ? lerp(r[0], r[1], q * 2) : lerp(r[1], r[2], q * 2 - 1);
      c.addScaledVector(lag, sstep(q, .45, 1) ** 2).add(V3(0, 0, -.01 * q * q));
      return a => {
        const toIn = Math.cos(a - aIn), wave = Math.sin(5 * a + sA * 34 + .7) * (.3 + bend) * wB, soft = Math.sin(3 * a + q * 8 + t * (opt.flutter || 0));
        let rad = rr + .006 * wave - .014 * bend * wB * Math.max(0, toIn) + .003 * soft + .006 * bend * wB * Math.max(0, -toIn);
        if (hem) rad *= .9;
        return c.clone().addScaledVector(right, rad * Math.cos(a)).addScaledVector(fw, rad * Math.sin(a)).addScaledVector(ax, hem ? -.012 : 0);
      };
    });
  }
  // a loose piece (tie, scarf end) that swings from its pivot (its own origin) behind the chest's motion
  function swing(mesh, gainK = 7) { mesh.userData.swing = { rest: mesh.quaternion.clone(), k: gainK }; return mesh; }
  function updateSwings(o, who, J, t) {
    const lag = lagOf(who, t, 'neck'), inv = o.chest.quaternion.clone().invert(); lag.applyQuaternion(inv);
    const wind = CL.windDir.clone().applyQuaternion(inv).multiplyScalar(CL.wind * .04);
    for (const m of o.chest.children) { const sw = m.userData.swing; if (!sw) continue;
      const fl = .05 * CL.wind * Math.sin(t * 9 + m.id), ex = clamp((lag.y + wind.y) * sw.k + fl, -.6, .6), ey = clamp(-(lag.x + wind.x) * sw.k * .6, -.5, .5);
      m.quaternion.copy(sw.rest).premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(ex, ey, 0))); }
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
      if (!FD.noBrow) { const [, tilt] = look.brow, bt = FD.browT || LW, top = cy + ry - 2 * ry * Math.max(look.lid || 0, FD.lid || 0) + (S.brow || 0) * .25, yc = top + bt * .3, bw = FD.browW || .04, ui = cx - sd * bw * .9, uo = cx + sd * bw;   // user 2026-12-16: straight brows joined to the top of the eye
      F.stroke([[ui, yc - tilt * .55], [uo, yc + tilt * .3 - (FD.browDrop || 0) * .5]], bt * 1.1, bt * 1.1, 0, .0042); }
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
      o['cap' + s] = oval(sr * 1.04, sr * 1.04, sr * .75, D.top);                                   // the rounded shoulder of the garment
      o['slv' + s] = limbTube(D.sleeveMat && D.sleeve !== 'short' ? D.sleeveMat : D.top);           // one live sleeve from the shoulder over the elbow
      if (D.cuffMat && D.sleeve !== 'short') o['cuf' + s] = M2(new THREE.TorusGeometry(sr * .7, .011, 8, 28), D.cuffMat, .5);
      buildHand(o, s, D.hands || skin, D.hands || skin, cap, oval); o['gcf' + s].visible = false;
      const pr = D.pantR || [.094, .078, .07, .058];
      o['thy' + s] = cap(.4, .055, .045, skin); o['shn' + s] = cap(.4, .045, .035, skin);            // the leg under the cloth (shows only where the cloth ends)
      o['leg' + s] = limbTube(D.pants);
      const shoe = D.shoe || [.11, .05, .045]; o['ft' + s] = oval(shoe[0], shoe[1], shoe[2], D.shoeMat, .8, (x, y, z) => [x, y, z < 0 ? z * .55 : z * (x > 0 ? .7 : 1)], [.05, 0, -.035]);
      const sole = oval(shoe[0] * 1.02, shoe[1] * 1.04, .012, D.soleMat || flatM('#141218'), .5); sole.position.set(.05, 0, -.06); o['ft' + s].add(sole);
      if (D.lace) { const l2 = M2(new THREE.BoxGeometry(.06, .028, .006), D.lace, .3); l2.position.set(.08, 0, -.006); l2.rotation.y = -.5; o['ft' + s].add(l2); }
    }
    const kit = { C, cap, oval, tube, boxR, torso, skirt, shell, cloth, ride, M2, skin, plate, glasses, decal, earpiece, swing };
    if (D.build) D.build(o, kit);
    for (const m of scene.children.slice()) if (!before.has(m) && m !== root) root.add(m);
    const skirts = []; root.traverse(m => { if (m.userData.cloth) skirts.push(m); });
    const ch = { who, o, root, D, s: D.s || 1, faceAt: null, kit, skirts,
      poseVisual(J, t) {
        place(o.head, J.hc, J.Mh); place(o.chest, J.hip.clone().add(ap(J.Mc, D.chestOff?.[0] || 0, 0, D.chestOff?.[1] ?? .197)), J.Mc);
        segPlace(o.neck, J.neck, J.hc);
        drawFace(o.face, D.face, ch.faceAt ? ch.faceAt(t) : { open: 1, look: {} });
        const sr = D.sleeveR || .088, pr = D.pantR || [.094, .078, .07, .058];
        for (const [s, sd] of [['L', 1], ['R', -1]]) {
          for (const [key, a, b] of [['ua', 'sh', 'el'], ['fa', 'el', 'wr'], ['thy', 'hj', 'kn'], ['shn', 'kn', 'an']]) segPlace(o[key + s], J[a + s], J[b + s]);
          place(o['cap' + s], J['sh' + s].clone().add(ap(J.Mc, 0, 0, .01)), J.Mc);
          const short = D.sleeve === 'short', side = ap(J.Mc, 0, sd, 0);
          updateLimb(o['slv' + s], J['sh' + s], J['el' + s], J['wr' + s], ap(J.Mc, 1, 0, .35), short ? [sr * 1.02, sr * .97, sr * .95] : [sr * 1.02, sr * .9, sr * .78], lagOf(who, t, 'wr' + s).multiplyScalar(short ? .2 : .5), t, { end: short ? .36 : .985 });
          if (o['cuf' + s]) { const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); o['cuf' + s].position.copy(J['wr' + s]).addScaledVector(d, -.035); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, d); }
          updateLimb(o['leg' + s], J['hj' + s].clone().add(ap(J.Mp, 0, 0, .06)), J['kn' + s], J['an' + s], ap(J.Mp, 0, 1, 0), [pr[0], pr[1] * 1.02, pr[3] * 1.08], lagOf(who, t, 'an' + s).multiplyScalar(.35), t, { end: .97, into: .02 });
          poseHand(o, s, sd, J, J['wr' + s].clone().sub(J['el' + s]).normalize());
          place(o['ft' + s], J['an' + s], J.Y);
        }
        if (D.pose) D.pose(o, J, t, kit, ch);
        for (const m of ch.skirts) updateSkirt(m, who, J, t);
        updateSwings(o, who, J, t);
        return J;
      } };
    return ch;
  }
  // world <-> rig units for a scaled person
  function home(ch, pos, yaw) { HOME[ch.who] = [pos.clone().multiplyScalar(1 / (ch.s || 1)), yaw]; }
  function visible(ch, v) { ch.root.visible = v; }
  return { C, cloth, person, home, visible, drawFace, faceMats, ride, plate, glasses, decal, earpiece, TAU, CL, lagOf, limbTube, updateLimb, skirt, updateSkirt, swing, updateSwings };
})();

// Kirito's outfits on the approved actor417 build (head, face and body untouched; only clothes change, docs/STYLE.md).
// outfit: 'office' (white shirt, narrow dark tie, grey trousers, black shoes, Helix lanyard), 'office_slept' (untucked,
// no tie, collar open), 'hoodie' (the approved purple hoodie and dark joggers, slept in), 'office_wet' (soaked after s033).
function kirito417(who, outfit, expression) {
  const before = new Set(scene.children), root = new THREE.Group();
  const K = actor417(who, false, expression), o = K.o; scene.add(root);
  { const F = new Face(), x = -0.104, y = 0.146, s = 0.95;   // the white lightning mark high on his right temple (same geometry as kirito_jumpsuit417.js)
    F.fan([[x, y + .05 * s], [x + .03 * s, y + .05 * s], [x + .012 * s, y + .012 * s], [x + .035 * s, y + .012 * s], [x - .012 * s, y - .05 * s], [x + .004 * s, y - .006 * s], [x - .018 * s, y - .006 * s]].reverse(), 0, .0042);
    o.bolt = new THREE.Mesh(new THREE.BufferGeometry(), facePalette417); setGeo(o.bolt, F.vs, F.fs, F.mi); o.head.add(o.bolt); }
  const C = EK.C, M2 = (g2, m, w = 1) => M(g2, m, anime.outline * w);
  for (const c of o.chest.children) if (c.material && c.material.isMeshBasicMaterial) c.visible = false;   // the prison "417" patch is Tartarus-only
  const shirtWhite = C('#E6E7F2', '#9FA6BC', null, .5, EK.cloth('shirt', '#ffffff', { weave: 1, rep: [3, 3] }));
  const purple = C('#7a4fc4', '#3e2470', '#5d3a99', .6, EK.cloth('hood', '#ffffff', { speck: 700, rep: [2, 2] }));
  const trousers = C('#5d6170', '#2c2f3a', '#454856', .45, EK.cloth('trou', '#ffffff', { weave: 1, rep: [2, 2] }));
  const jog = C('#2e3140', '#14161e', null, .45), shoeBlack = C('#24242a', '#0a0a0e', '#16161b', .9), sneaker = C('#f0f0f4', '#a4a8b8', null, .5);
  const top = outfit === 'hoodie' ? purple : shirtWhite;
  o.chest.material = top; for (const s of ['L', 'R']) { o['sleeve' + s].material = top; for (const c of o['sleeve' + s].children) c.material = top; }
  o.chest.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry').forEach(c => c.material = top);
  // live clothes: one sleeve from the shoulder over the elbow to the cuff, one trouser leg over the knee, shoes over the bare feet
  for (const s of ['L', 'R']) {
    o['sleeve' + s].visible = false; for (const c of o['sleeve' + s].children) c.visible = false;
    o['cap' + s] = M2(geo(...ellipGeo(.092, .092, .066, 28, 16)), top, .78);
    o['slv' + s] = EK.limbTube(top);
    if (outfit === 'hoodie') o['cuf' + s] = M2(new THREE.TorusGeometry(.058, .014, 8, 28), C('#6a40b0', '#331d60'), .5);
    const pants = outfit === 'hoodie' ? jog : trousers;
    o['tg' + s].visible = false; o['crop' + s].visible = false;
    o['leg' + s] = EK.limbTube(pants);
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
      const tb = EK.plate([[-.014, 0], [.014, 0], [.026, -.3], [0, -.33], [-.026, -.3]], .008, tieM, .5); tb.position.set(.13, 0, .265); o.chest.add(tb); EK.swing(tb, 6);
      // lanyard: two cords from the neck to a card on the chest (Helix badge, anchor 3)
      const cordM = C('#2a6fd6', '#123a7a', null, .4);
      for (const sd of [-1, 1]) { const a = V3(.1, sd * .075, .3), b = V3(.143, -.045 + sd * .022, .118); const cd = M2(geo(...capsuleGeo(a.distanceTo(b), .0055, .0055)), cordM, .3); segPlace(cd, a, b); o.chest.add(cd); }
      const card = new THREE.Mesh(new THREE.PlaneGeometry(.075, .1), new THREE.MeshBasicMaterial({ map: helixBadge417() }));
      card.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY'); card.position.set(.142, -.045, .065); card.rotation.y = 0; o.chest.add(card); o.badge = card;
      const cardBack = M2(new THREE.BoxGeometry(.004, .079, .104), C('#e8eaf2', '#9aa0b0'), .4); cardBack.position.set(.139, -.045, .065); o.chest.add(cardBack);
    } else {
      o.tail = EK.skirt(.165, .19, .17, C('#E6E7F2', '#9FA6BC', null, .5, EK.cloth('shirt', '#ffffff', { weave: 1, rep: [3, 3] })), 0, .6, .82);   // untucked, it swings
    }
  }
  for (const m of scene.children.slice()) if (!before.has(m) && m !== root) root.add(m);
  const base = K.poseVisual;
  K.poseVisual = (J, t) => {
    base(J, t);
    for (const [s, sd] of [['L', 1], ['R', -1]]) {
      place(o['cap' + s], J['sh' + s].clone().add(ap(J.Mc, 0, 0, .01)), J.Mc);
      EK.updateLimb(o['slv' + s], J['sh' + s], J['el' + s], J['wr' + s], ap(J.Mc, 1, 0, .35), [.092, .084, .068], EK.lagOf(who, t, 'wr' + s).multiplyScalar(.5), t, { end: .975 });
      if (o['cuf' + s]) { const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); o['cuf' + s].position.copy(J['wr' + s]).addScaledVector(d, -.03); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, d); }
      EK.updateLimb(o['leg' + s], J['hj' + s].clone().add(ap(J.Mp, 0, 0, .06)), J['kn' + s], J['an' + s], ap(J.Mp, 0, 1, 0), [.093, .078, .066], EK.lagOf(who, t, 'an' + s).multiplyScalar(.35), t, { end: .97, into: .02 });
      o['sh' + s].visible = true;
    }
    if (o.tail) { place(o.tail, J.hip.clone().add(ap(J.Mc, 0, 0, .0)), J.Mc); EK.updateSkirt(o.tail, who, J, t); }
    EK.updateSwings(o, who, J, t);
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
