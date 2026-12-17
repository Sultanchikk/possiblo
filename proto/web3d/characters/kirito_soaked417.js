// Kirito soaked at the waterfall (monk_crush BIBLE §5.1 robe_soaked, c09_s009-c09_s021): his main model actor417 (approved face + bolt) in the novice
// robe of characters/kirito_outfits417.js, soaked: darker wet colours, a wet sheen (glossy painted cloth, strong rim), clinging cloth (small flare,
// low hem lag, sleeves that hang flat), and water dripping from the sleeve cuffs, the hem and the chin (small falling drops, pure in t).
// The alternative state KS.shorts(on): the robe gone, knee-length wide shorts printed with little rice balls (PG: wide, modest, knee length), his
// bare chest and legs are Kirito's own black skin (the approved model). KS.robeTear(t0, path): the soaked robe as a separate cloth sheet that rips
// free and tumbles away downstream like a flag along the given points (WP.riverPath()); pure in t.
// Include after shaders/anime.js, characters/protagonist417.js, src/animation/Robe417.js, src/animation/Hoodie417.js, characters/kirito_outfits417.js.
//   const KS = kiritoSoaked417(id, face, { home: [V3, yaw], legs: t => 'cross' | 'stand', drips: true, robe: {...colour overrides} })
//   KS.draw(t) -> local joints J (also updates the drips, the shorts and the tear); KS.pose(t); KS.root; KS.head() world; KS.show(v)
//   KS.shorts(true | false | null) forces the shorts state (null = automatic: shorts from the tear's t0 on, robe before)
//   KS.robeTear(t0, points, { from: world V3 (default: his chest), speed: m/s, autoShorts: true }) -> { sheet, show(v), at(t) (world centre) }
// Plan (docs/MODULE_RULES.md: a new module; Robe417, kirito_outfits417 and protagonist417 are not edited):
//  a) the wet robe = robe417 with soaked colours (opt.robe) and its cloth material swapped for a glossy wet one; clinging = robe417Cfg values
//     swapped in only for this actor's garment.update (restored right after, so other robes are untouched).
//  b) drops: per source a fixed period; a drop swells at the source (riding the current pose), then falls from where it let go under gravity and
//     vanishes at the rock (local z 0). Pose of the let-go time comes from the rig: no state, any seek order.
//  c) shorts: a seat ring around the pelvis frame + two flared leg tubes along the thighs to the knee; hem lag is a robeLag417 spring of the knee
//     history; the tear sheet follows a Catmull-Rom path through the points (leading edge on the path, the body streaming behind with a travelling
//     wave and a roll), floating on the path height. No joints are moved (no foot sliding), cloth is pushed off the thigh capsules.
const KS_WET = { stiff: 160, damp: 14, gain: .7, limit: .07, hemLag: .22, sleeveLag: .35, bag: .045, cuffR: .118, flare: .012 };
function kiritoSoakedCloth417(seed, base) {   // wet woven cotton: darker soaked blotches, dark seams, glossy wet streaks (the sheen)
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);   // base is a mid grey: the material colour x .5; the glints reach the full colour (the sheen)
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${.03 + r() * .03})`; c.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${.015 + r() * .02})`; c.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 22; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90, g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(10,14,22,${.14 + r() * .12})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
    c.lineCap = 'round'; for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, l = 24 + r() * 110; c.strokeStyle = `rgba(255,255,255,${.35 + r() * .4})`; c.lineWidth = 2 + r() * 3;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (r() - .5) * 10, y + l / 2, x + (r() - .5) * 6, y + l); c.stroke(); }   // wet glints running down
    c.strokeStyle = 'rgba(0,0,0,.34)'; c.setLineDash([5, 4]); c.lineWidth = 2; for (const x of [128, 384]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 3, h); c.stroke(); } c.setLineDash([]); });
}
function kiritoRiceBallPrint417(seed, band) {   // light-blue cotton with little rice balls (white rounded triangles, a dark seaweed band, sesame dots)
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#86bde4'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(0,0,0,${.03 + r() * .03})`; c.fillRect(0, y, w, 1); }
    const ball = (x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#fbfaf4'; c.strokeStyle = '#1d2a3a'; c.lineWidth = 2.2; c.beginPath();
      c.moveTo(0, -s); c.quadraticCurveTo(s * .2, -s * 1.05, s * .95, s * .55); c.quadraticCurveTo(s, s * .85, s * .55, s * .85); c.lineTo(-s * .55, s * .85); c.quadraticCurveTo(-s, s * .85, -s * .95, s * .55); c.quadraticCurveTo(-s * .2, -s * 1.05, 0, -s); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#1e3326'; c.fillRect(-s * .32, s * .2, s * .64, s * .65); c.fillStyle = '#20242c'; for (let k = 0; k < 3; k++) c.fillRect((r() - .5) * s * .9, -s * .3 + r() * s * .3, 2, 3); c.restore(); };
    for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 6; gx++) { const x = (gx + .5 + (gy % 2) * .5) * w / 6 + (r() - .5) * 14, y = (gy + .5) * h / 6 + (r() - .5) * 12;
      for (const dx of [-w, 0, w]) ball(x + dx, y, 20 + r() * 4, (r() - .5) * .8); }
    if (band === 'hem') { c.fillStyle = '#4f86b4'; c.fillRect(0, h - 46, w, 46); c.fillStyle = 'rgba(255,255,255,.5)'; for (let x = 0; x < w; x += 9) c.fillRect(x, h - 40, 4, 2); }
    if (band === 'waist') { c.fillStyle = '#4f86b4'; c.fillRect(0, 0, w, 60); c.strokeStyle = 'rgba(20,40,70,.5)'; c.lineWidth = 2; for (let x = 0; x < w; x += 12) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x + 3, 56); c.stroke(); } }
    c.strokeStyle = 'rgba(20,40,70,.4)'; c.setLineDash([4, 4]); c.lineWidth = 2; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(0, h); c.stroke(); c.setLineDash([]); });
}
function kiritoSoaked417(id, face, opt = {}) {
  const robeOpt = { base: '#b0b8c6', shade: '#242831', mid: '#474d59', trim: '#1e2026', inner: '#a7a397', rope: '#7a6744', inside: '#363a42', creaseInk: 0x14171e, cuffR: KS_WET.cuffR, seed: 4179, ...(opt.robe || {}) };
  const KO = kiritoOutfit417(id, face, { ...opt, outfit: 'robe', robe: robeOpt });
  const o = KO.ch.o, root = KO.root, G = KO.garment, PI = Math.PI;
  // ---- the wet cloth: glossy, darker, strong rim (sheen)
  const wetTex = kiritoSoakedCloth417(4180, '#7c7c7e'); wetTex.wrapS = wetTex.wrapT = THREE.RepeatWrapping; wetTex.repeat.set(1, 1);
  const wet = cel417(robeOpt.base, robeOpt.shade, robeOpt.mid, 1.0, wetTex);
  // robe417's grids carry no UVs: give them a woven-cloth mapping (u around, v along) so the wet print (blotches, glints, seams) shows
  const addUV = (g, cols, ru, rv) => { if (g.attributes.uv) return; const n = g.attributes.position.count, rows = n / cols - 1, uv = new Float32Array(n * 2);
    for (let i = 0; i <= rows; i++) for (let k = 0; k < cols; k++) { uv[(i * cols + k) * 2] = k / cols * ru; uv[(i * cols + k) * 2 + 1] = i / rows * rv; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); };
  addUV(G.parts.torso.geometry, 48, 2, .6); addUV(G.parts.skirt.geometry, 48, 2, .9); for (const sl of G.parts.sleeves) addUV(sl.m.geometry, 28, 1, .7);
  for (const m of [G.parts.torso, G.parts.skirt, ...G.parts.sleeves.map(s => s.m)]) m.material = wet;
  // ---- shorts: seat ring + two leg tubes (in the actor root's space, like the robe)
  const toRoot = m => { scene.remove(m); root.add(m); return m; };
  const legT = kiritoRiceBallPrint417(4181, 'hem'), seatT = kiritoRiceBallPrint417(4182, 'waist');
  for (const tx of [legT, seatT]) { tx.wrapS = THREE.RepeatWrapping; }
  const legM = cel417('#ffffff', '#5a6e88', '#9aaabb', .5, legT), seatM = cel417('#ffffff', '#5a6e88', '#9aaabb', .5, seatT); legM.side = seatM.side = THREE.DoubleSide;
  const NA = 28, SEATR = 6, LEGR = 8;
  const uvGrid = (g, rows, cols, vMul) => { const uv = new Float32Array((rows + 1) * cols * 2); for (let i = 0; i <= rows; i++) for (let k = 0; k < cols; k++) { uv[(i * cols + k) * 2] = k / (cols - 1); uv[(i * cols + k) * 2 + 1] = 1 - i / rows * vMul; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); };
  const seatG = robeGrid417(SEATR, NA + 1, false); uvGrid(seatG, SEATR, NA + 1, 1);
  const seat = toRoot(M(seatG, seatM, anime.outline * .9)); seat.frustumCulled = false; for (const c of seat.children) c.frustumCulled = false;
  const legs = ['L', 'R'].map(s => { const g = robeGrid417(LEGR, NA + 1, false); uvGrid(g, LEGR, NA + 1, 1); const m = toRoot(M(g, legM, anime.outline * .9)); m.frustumCulled = false; for (const c of m.children) c.frustumCulled = false; return { s, g, m }; });
  const cordM = cel417('#f2efe6', '#8a8678', null, .3), cords = [0, 1].map(() => { const g = robeGrid417(6, 5); const m = toRoot(M(g, cordM, anime.outline * .35)); m.frustumCulled = false; return { g, m }; });
  const shortsParts = [seat, ...legs.map(l => l.m), ...cords.map(c => c.m)];
  // ---- drops (instanced, with a thin ink hull): sources cuffs / hem / chin
  const NDROP = 34, dropG = new THREE.SphereGeometry(1, 10, 8), dropM = new THREE.MeshBasicMaterial({ color: hex('#d9eefa'), transparent: true, opacity: .92 });
  const drops = new THREE.InstancedMesh(dropG, dropM, NDROP), dropH = new THREE.InstancedMesh(dropG, inkMat(.0025), NDROP); drops.frustumCulled = dropH.frustumCulled = false; drops.renderOrder = 6;
  root.add(drops, dropH); drops.userData.noCollide = dropH.userData.noCollide = true;
  const DR = rng(4183), DD = Array.from({ length: NDROP }, (_, i) => ({ kind: i < 16 ? (i % 2 ? 'cuffR' : 'cuffL') : i < 31 ? 'hem' : 'chin', k: i, per: .5 + DR() * .55, ph: DR(), j: DR() }));
  const S = { manual: null, tear: null, shortsOn: false };
  const isSeated = J => J.hip.z < .6;
  function src(d, J, on) {   // local source point of drop d for pose J
    if (d.kind === 'chin') return J.hc.clone().add(ap(J.Mh, R_HEAD * .42, (d.j - .5) * .05, -R_HEAD * .9));
    if (d.kind === 'cuffL' || d.kind === 'cuffR') { const s = d.kind === 'cuffL' ? 'L' : 'R', el = J['el' + s], wr = J['wr' + s], fa = wr.clone().sub(el).normalize();
      if (on) return wr.clone().addScaledVector(fa, .08).add(V3(0, 0, -.03));
      const p = el.clone().lerp(wr, .62 + d.j * .12); p.z -= .15 + .03 * d.j; return p; }
    // hem
    if (on) { const s = d.j < .5 ? 'L' : 'R', kn = J['kn' + s], hj = J['hj' + s]; const p = kn.clone().lerp(hj, .06); p.z -= .1; p.y += (d.j * 2 % 1 - .5) * .14; return p; }
    if (isSeated(J)) { const s = d.j < .5 ? 'L' : 'R', p = J['kn' + s].clone(); p.z = Math.max(.12, p.z - .05); p.addScaledVector(ap(J.Y, 1, 0, 0), (d.j * 2 % 1) * .25); return p; }
    const a = d.j * 2 * PI, H = J.hip; return V3(H.x + Math.cos(a) * .25, H.y + Math.sin(a) * .25, Math.max(.03, H.z + .15 - .95));
  }
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), sc = V3(), pp = V3();
  function updateDrops(t, on) {
    for (let i = 0; i < NDROP; i++) { const d = DD[i], P = d.per, a = ((t + d.ph * P) % P + P) % P, tb = t - a, hang = .3 * P;
      let p, sx = .009, sz = .011;
      if (opt.drips === false || (d.kind === 'hem' && !on && false)) { m4.makeScale(0, 0, 0); drops.setMatrixAt(i, m4); dropH.setMatrixAt(i, m4); continue; }
      if (a < hang) { p = src(d, KO.pose(t), on); const g = a / hang; sx = sz = .004 + .007 * g; p.z -= sz; }
      else { const p0 = src(d, KO.pose(tb + hang), on), f = a - hang; p = p0.clone(); p.z -= 4.9 * f * f + .011; sz = .011 + Math.min(.014, f * .06); }
      if (p.z < .004) { m4.makeScale(0, 0, 0); } else { m4.compose(pp.copy(p), q0, sc.set(sx, sx, sz)); }
      drops.setMatrixAt(i, m4); dropH.setMatrixAt(i, m4); }
    drops.instanceMatrix.needsUpdate = dropH.instanceMatrix.needsUpdate = true;
  }
  // ---- shorts geometry
  function updateShorts(J, t) {
    const H = J.hip, Mp = J.Mp, X = ap(Mp, 1, 0, 0), Y = ap(Mp, 0, 1, 0), Z = ap(Mp, 0, 0, 1);
    const lagK = robeLag417(t, f => { const Jh = KO.pose(f); return Jh.knL.clone().add(Jh.knR).multiplyScalar(.5); }, 140, 12, 1, .05);
    robeSet417(seatG, put => { for (let i = 0; i <= SEATR; i++) { const q = i / SEATR, z = lerp(.16, -.05, q), rx = lerp(.128, .148, q), ry = lerp(.158, .19, q);
      for (let k = 0; k <= NA; k++) { const a = 2 * PI * k / NA; put(i * (NA + 1) + k, H.clone().addScaledVector(Z, z).addScaledVector(X, Math.cos(a) * rx).addScaledVector(Y, Math.sin(a) * ry)); } } });
    for (const { s, g } of legs) { const hj = J['hj' + s], kn = J['kn' + s], ax = kn.clone().sub(hj), L = ax.length(); ax.normalize();
      let u1 = Z.clone().sub(ax.clone().multiplyScalar(Z.dot(ax))); if (u1.lengthSq() < 1e-4) u1 = X.clone(); u1.normalize(); const u2 = ax.clone().cross(u1);
      const sd = s === 'L' ? 1 : -1, top = hj.clone().addScaledVector(Z, .07).addScaledVector(Y, -sd * .015);
      robeSet417(g, put => { for (let i = 0; i <= LEGR; i++) { const q = i / LEGR, c = top.clone().lerp(hj.clone().addScaledVector(ax, L * .93), q), r = lerp(.118, .128, q) + (i === LEGR ? .004 : 0);
        for (let k = 0; k <= NA; k++) { const a = 2 * PI * k / NA, fold = .005 * Math.sin(5 * a + q * 4 + t * 1.3) * q;
          const p = c.clone().addScaledVector(u1, Math.cos(a) * (r + fold)).addScaledVector(u2, Math.sin(a) * (r + fold)).addScaledVector(lagK, q * q * .6);
          put(i * (NA + 1) + k, p); } } }); }
    cords.forEach(({ g }, e) => robeSet417(g, put => { const base = H.clone().addScaledVector(Z, .14).addScaledVector(X, .135).addScaledVector(Y, e ? -.018 : .018);
      for (let i = 0; i <= 6; i++) { const u = i / 6, c = base.clone().add(V3(0, 0, -.11 * u)).addScaledVector(X, .012 * u).addScaledVector(Y, (e ? -.012 : .012) * u).addScaledVector(lagK, u * 2);
        for (let k = 0; k < 5; k++) { const b = 2 * PI * k / 5; put(i * 5 + k, c.clone().addScaledVector(X, Math.cos(b) * .0045).addScaledVector(Y, Math.sin(b) * .0045)); } } }));
  }
  // ---- state switch: robe <-> shorts (bare chest = Kirito's skin on the actor's own torso)
  const skin = o.head.material, tgRobe = o.tgL.material, chestKids = o.chest.children.slice(), chestHull = chestKids.find(c => c.geometry === o.chest.geometry);
  function setShorts(on) { if (S.shortsOn === on) return; S.shortsOn = on;
    G.show(!on); for (const m of shortsParts) m.visible = on;
    o.chest.visible = on; o.chest.material = on ? skin : o.chest.material; for (const c of chestKids) c.visible = on && c === chestHull; o.chest.scale.set(1, on ? .88 : 1, 1);
    for (const s of ['L', 'R']) o['tg' + s].material = on ? skin : tgRobe; }
  for (const m of shortsParts) m.visible = false;
  // ---- the tear: a soaked robe sheet that rips free and tumbles downstream like a flag
  function robeTear(t0, pts, o2 = {}) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => p.clone()), false, 'centripetal'), LEN = curve.getLength(), speed = o2.speed || 2.3, NX = 16, NY = 9, W = .85, LS = 1.15;
    const g = robeGrid417(NX, NY, false), uv = new Float32Array((NX + 1) * NY * 2); for (let i = 0; i <= NX; i++) for (let k = 0; k < NY; k++) { uv[(i * NY + k) * 2] = k / (NY - 1); uv[(i * NY + k) * 2 + 1] = i / NX; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const tm = cel417(robeOpt.base, robeOpt.shade, robeOpt.mid, 1.0, wetTex); tm.side = THREE.DoubleSide;
    const sheet = M(g, tm, anime.outline * .7); sheet.frustumCulled = false; for (const c of sheet.children) c.frustumCulled = false; sheet.visible = false; sheet.userData.noCollide = true;
    const trimG = robeGrid417(NX, 2, false), trim = M(trimG, cel417(robeOpt.trim, '#0c0d10', null, .5), anime.outline * .4); trim.frustumCulled = false; trim.visible = false; trim.userData.noCollide = true;
    const T = { t0, sheet, curve, autoShorts: o2.autoShorts !== false, from: o2.from || null };
    const at = (sArc) => { const u = clamp(sArc / LEN, 0, 1), p = curve.getPointAt(u), tg = curve.getTangentAt(u); if (sArc < 0) p.addScaledVector(tg, sArc); return [p, tg]; };
    T.at = t => { const a = t - t0; return at(Math.max(0, (a - .35) * speed))[0]; };
    T.show = v => { T.hidden = !v; };
    T.update = t => { const a = t - t0, vis = a >= 0 && !T.hidden && (a - .35) * speed < LEN + LS; sheet.visible = trim.visible = vis; if (!vis) return;
      const from = T.from || KO.root.localToWorld(KO.pose(t0).hip.clone().add(V3(0, 0, .35)));
      const rip = clamp(a / .35, 0, 1), e = 1 - (1 - rip) ** 2, sArc = (a - .35) * speed;
      const [p0, tg0] = at(Math.max(0, sArc)), lead = a < .35 ? from.clone().lerp(at(0)[0], e).add(V3(0, 0, .55 * Math.sin(PI * e))) : p0;
      const scaleK = lerp(.35, 1, e), roll = a < .35 ? 6 * a : .5 * Math.sin(a * 2.4) + (sArc > 0 ? .0 : 0);
      const pt = [], tl = [];
      for (let i = 0; i <= NX; i++) { const x = i / NX * LS * scaleK; let c, tg;
        if (a < .35) { tg = tg0.clone(); c = lead.clone().addScaledVector(tg, -x); } else { [c, tg] = at(sArc - x); }
        const side = V3(-tg.y, tg.x, 0).normalize(), up = V3(0, 0, 1), fall = tg.z < -.35;
        pt.push([c, tg, side, up, fall]); tl.push(x); }
      robeSet417(g, put => { for (let i = 0; i <= NX; i++) { const [c, tg, side, up, fall] = pt[i], x = tl[i], q = i / NX;
        for (let k = 0; k < NY; k++) { const v = k / (NY - 1) - .5, rr = roll + .9 * Math.sin(a * 3.1 - q * 4) * q * (fall ? 2 : .6);
          const across = side.clone().multiplyScalar(Math.cos(rr)).addScaledVector(up, Math.sin(rr)), wave = (.06 + .16 * q) * Math.sin(a * 7 - q * 9 + v * 2) * (a < .35 ? 2 : 1);
          const p = c.clone().addScaledVector(across, v * W * scaleK).addScaledVector(up, wave + .02 + (fall ? 0 : Math.max(0, Math.sin(a * 2 + v * 3)) * .22 * q * (v + .5)));
          if (a >= .35 && !fall) p.z = Math.max(p.z, c.z + .012); else if (fall) p.z += .1;   // over a fall: stay in front of the water curtain
          put(i * NY + k, p); } } });
      robeSet417(trimG, put => { const P2 = g.attributes.position; for (let i = 0; i <= NX; i++) { const a0 = V3(P2.getX(i * NY), P2.getY(i * NY), P2.getZ(i * NY)), b0 = V3(P2.getX(i * NY + 1), P2.getY(i * NY + 1), P2.getZ(i * NY + 1));
        put(i * 2, a0.clone().lerp(b0, -.05).add(V3(0, 0, .004))); put(i * 2 + 1, a0.clone().lerp(b0, .55).add(V3(0, 0, .004))); } });
    };
    S.tear = T; return T;
  }
  // ---- per-frame
  function draw(t) {
    const on = S.manual !== null ? S.manual : !!(S.tear && S.tear.autoShorts && t >= S.tear.t0);
    setShorts(on);
    const keep = { ...robe417Cfg }; Object.assign(robe417Cfg, KS_WET); let J;
    try { J = KO.draw(t); } finally { Object.assign(robe417Cfg, keep); }
    if (on) { updateShorts(J, t); for (const s of ['L', 'R']) o['ft' + s].visible = true; }
    updateDrops(t, on);
    if (S.tear) S.tear.update(t);
    return J;
  }
  return { ...KO, id, draw, pose: KO.pose, root, head: KO.head, show(v) { root.visible = v; }, shorts(v) { S.manual = v; }, robeTear, get shortsOn() { return S.shortsOn; }, drops };
}
