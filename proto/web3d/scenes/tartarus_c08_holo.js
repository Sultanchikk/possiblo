// tartarus c08: holograms (included by scenes/tartarus_c08.js after the props).
// One wire model of the station (STN) that sits either over the workshop table (holoAtTable) or full-frame in hologram_space (holoAtSpace):
// the black sphere with its photon ring and three containment rings (STN.cont(k) pulls them apart), the prison ring with spokes and modules,
// the corridor network (STN.corr(k) lights it), the hangar and the forgotten maintenance bay, the red guard routes with marching dots,
// the ring of forty patrol ships (PATROL: red on flick, frozen by the gravity wave), the gravity wave shell (WAVE).
// Also: the toy ships (HSHIP_TOY holo Nox ship, PSHIP_TOY holo patrol ship that crumples), the full-size holo ship that assembles in the bay
// (HSHIP_BIG, parts fly in with ghost blueprints), the corridor tunnel for the POV dive (TUN), the hologram weapons wall (WALLW), the profile cards (CARDS).
// Hologram colour: cyan-white light, additive, no depth writes (it is light in front of things, never solid). Pure functions of T.
const HCOL = 0x7ff3ff, HRED = 0xff4a3a;
const holoM = (op = .55, col = HCOL) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
const holoL = (op = .9, col = 0xbffaff) => new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
const holoTex = (w2, h2, paint) => { const t = texCanvas(w2, h2, paint); t.colorSpace = THREE.SRGBColorSpace; return t; };
const holoPlane = (tex, w2, h2, op = .9) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending })); m.up.set(0, 0, 1); return m; };
const faceTo = (m, eye) => { m.up.set(0, 0, 1); m.lookAt(eye); };
const wireOf = (mesh, op = .8, col = 0xbffaff, ang = 20) => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, ang), holoL(op, col)); mesh.add(l); return l; };
const lineOf = (pts, op = .85, col = 0xbffaff) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), holoL(op, col));
// turn a cel-built model (ship) into hologram light: fills go faint additive, wire overlays share the geometry (they follow vertex edits), ink hulls hide
function holoize(root, col = HCOL, fill = .08, wire = .32) {
  const L = []; root.traverse(m => { if (m.isMesh) L.push(m); });
  for (const m of L) { const mat = Array.isArray(m.material) ? m.material[0] : m.material;
    if (mat.side === THREE.BackSide) { m.visible = false; continue; }
    if (mat.uniforms) continue;   // live shader skins (the patrol ship's honey shell) keep their uniforms
    if (mat.map && mat.transparent) { m.material = new THREE.MeshBasicMaterial({ map: mat.map, color: 0xffffff, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); m.userData.decal = true; m.layers.set(0); continue; }
    m.material = holoM(fill, col); m.castShadow = m.receiveShadow = false; m.layers.set(0);
    const wf = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: wire, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); wf.userData.wf = true; m.add(wf); }
  root.userData.tint = c2 => root.traverse(m => { if (m.isMesh && !m.userData.decal && m.material.color) m.material.color.set(c2); });
  return root; }
// ---------------------------------------------------------------- hologram_space: a self-lit void far from the sets (stars, a faint grid floor)
const HS0 = V3(0, 200, 0), HSP = new THREE.Group(); scene.add(HSP); HSP.position.copy(HS0);
{ const st = new THREE.BufferGeometry(), P2 = [], r = rng(808); for (let i = 0; i < 1100; i++) { const a = r() * Math.PI * 2, b = (r() - .5) * Math.PI, d = 40 + r() * 40; P2.push(Math.cos(a) * Math.cos(b) * d, Math.sin(a) * Math.cos(b) * d, Math.sin(b) * d); }
  st.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); const pts = new THREE.Points(st, new THREE.PointsMaterial({ color: 0x9fdfff, size: 2, sizeAttenuation: false, transparent: true, opacity: .55, depthWrite: false })); pts.layers.enable(2); HSP.add(pts); }
const HGRID = new THREE.Group(); HSP.add(HGRID); HGRID.position.z = -2.2;
{ const P = []; for (let i = -12; i <= 12; i++) { P.push(V3(i, -12, 0), V3(i, 12, 0), V3(-12, i, 0), V3(12, i, 0)); } const gl2 = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(P), holoL(.12)); HGRID.add(gl2);
  for (const rr of [3, 6, 9]) { const c = []; for (let i = 0; i <= 96; i++) c.push(V3(Math.cos(i / 96 * Math.PI * 2) * rr, Math.sin(i / 96 * Math.PI * 2) * rr, 0)); HGRID.add(lineOf(c, .2)); } }
// ---------------------------------------------------------------- the station (unit model, radius ~1; the black sphere at the centre)
const STN = new THREE.Group(); scene.add(STN); STN.visible = false;
const SPH = new THREE.Mesh(new THREE.SphereGeometry(.12, 32, 20), new THREE.MeshBasicMaterial({ color: 0x000000 })); STN.add(SPH);
const PHOTON = new THREE.Mesh(new THREE.TorusGeometry(.14, .007, 8, 64), holoM(.95, 0xffffff)); STN.add(PHOTON);
const DISK = new THREE.Mesh(new THREE.RingGeometry(.15, .3, 64, 2), new THREE.MeshBasicMaterial({ map: holoTex(256, 256, (c, w2, h2) => { const g2 = c.createRadialGradient(128, 128, 60, 128, 128, 128); g2.addColorStop(0, 'rgba(255,255,255,.9)'); g2.addColorStop(.5, 'rgba(130,240,255,.45)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w2, h2);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(128, 128, 66 + i * 7, i * .6, i * .6 + 2.4); c.stroke(); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })); STN.add(DISK);
const CONT = [[.2, .42, 0], [.235, -.5, .7], [.27, .1, -.9]].map(([rr, ax, ay], i) => { const g2 = new THREE.Group(); STN.add(g2); g2.userData.rot = [ax, ay]; const t2 = new THREE.Mesh(new THREE.TorusGeometry(rr, .007, 6, 72), holoM(.9, 0xdfffff)); g2.add(t2);
  for (let k = 0; k < 6; k++) { const nub = new THREE.Mesh(new THREE.BoxGeometry(.018, .018, .018), holoM(.9, 0xffffff)); nub.position.set(Math.cos(k / 6 * Math.PI * 2) * rr, Math.sin(k / 6 * Math.PI * 2) * rr, 0); g2.add(nub); } return g2; });
// warp(k, dir): the rings bend round a fingertip (s017): squash toward a point; STN.cont(k): pull apart (s020) 0 shut .. 1 open
STN.cont = (k, T = 0, warp = 0) => CONT.forEach((g2, i) => { const [ax, ay] = g2.userData.rot, sd = i - 1; g2.rotation.set(ax + .9 * k * sd, ay + .6 * k * (i % 2 ? 1 : -1), T * (.25 + .1 * i) * (1 - .6 * k));
  g2.scale.setScalar(1 + 1.4 * k + .06 * warp * Math.sin(T * 9 + i)); g2.position.set(0, 0, sd * .22 * k); });
// the prison ring, the industrial ring under it, spokes, modules
const RING_R = .72;
const PRING = new THREE.Mesh(new THREE.TorusGeometry(RING_R, .055, 8, 72), holoM(.07)); STN.add(PRING); wireOf(PRING, .55, 0xbffaff, 1);
const IRING = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 6, 60), holoM(.06)); IRING.position.z = -.16; STN.add(IRING); wireOf(IRING, .4, 0xbffaff, 1);
for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .26, sp = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, RING_R - .3, 6), holoM(.2)); sp.position.set(Math.cos(a) * (RING_R + .3) / 2, Math.sin(a) * (RING_R + .3) / 2, 0); sp.rotation.z = a - Math.PI / 2; STN.add(sp); wireOf(sp, .5); }
const MODS = []; { const r = rng(880); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, b = new THREE.Mesh(new THREE.BoxGeometry(.07 + r() * .05, .05, .05 + r() * .06), holoM(.08)); b.position.set(Math.cos(a) * (RING_R + .07), Math.sin(a) * (RING_R + .07), (r() - .5) * .05); b.rotation.z = a; STN.add(b); wireOf(b, .6); MODS.push(b); } }
const HANG_A = -.35, BAY_A = 2.25;
const HANGAR = new THREE.Mesh(new THREE.BoxGeometry(.2, .14, .1), holoM(.15)); HANGAR.position.set(Math.cos(HANG_A) * (RING_R + .2), Math.sin(HANG_A) * (RING_R + .2), 0); HANGAR.rotation.z = HANG_A; STN.add(HANGAR); wireOf(HANGAR, .95, 0xffffff);
const BAY = new THREE.Mesh(new THREE.BoxGeometry(.13, .1, .07), holoM(.1)); BAY.position.set(Math.cos(BAY_A) * (RING_R + .15), Math.sin(BAY_A) * (RING_R + .15), .02); BAY.rotation.z = BAY_A; STN.add(BAY); wireOf(BAY, .8, 0xffffff);
const labelTex = txt => holoTex(512, 128, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.strokeStyle = 'rgba(230,255,255,.95)'; c.lineWidth = 4; c.strokeRect(4, 4, w2 - 8, h2 - 8); c.fillStyle = 'rgba(230,255,255,.98)'; c.font = '900 66px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.fillText(txt, w2 / 2, 88); });
const HLAB = holoPlane(labelTex('HANGAR'), .22, .055); HLAB.position.copy(HANGAR.position).add(V3(0, 0, .12)); STN.add(HLAB);
// corridor network: arcs along the ring (both sides), radial runs, shafts; each a separate line so STN.corr(k) can light them in order
const CORR = []; { const r = rng(881); const arc = (rr, a0, a1, z) => { const P = []; for (let i = 0; i <= 18; i++) { const a = a0 + (a1 - a0) * i / 18; P.push(V3(Math.cos(a) * rr, Math.sin(a) * rr, z)); } return P; };
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * Math.PI * 2; CORR.push(lineOf(arc(RING_R - .035, a0, a0 + Math.PI / 9, .03), .0)); CORR.push(lineOf(arc(RING_R + .035, a0, a0 + Math.PI / 9, -.03), .0)); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + r() * .2; CORR.push(lineOf([V3(Math.cos(a) * .52, Math.sin(a) * .52, -.16), V3(Math.cos(a) * RING_R, Math.sin(a) * RING_R, 0)], .0)); }
  for (let i = 0; i < 8; i++) { const a = r() * Math.PI * 2; CORR.push(lineOf([V3(Math.cos(a) * RING_R, Math.sin(a) * RING_R, .06), V3(Math.cos(a) * RING_R, Math.sin(a) * RING_R, -.2)], .0)); }
  CORR.forEach((l, i) => { l.userData.k = tkHash01(i * 7 + 3); STN.add(l); }); }
STN.corr = (k, base = .25) => CORR.forEach(l => { l.material.opacity = base + (1 - base) * ss((k - l.userData.k * .9) / .1); });
// guard routes: three closed red loops on the ring deck, dots marching on them; ROUTES.k (draw-on 0..1), STN.routes(T, k, gone)
const ROUTES = [[.15, .9], [2.6, .7], [4.3, 1.0]].map(([a0, span], i) => { const P = []; for (let j = 0; j <= 40; j++) { const q = j / 40, a = a0 + span * (q < .5 ? q * 2 : 2 - q * 2), rr = RING_R + (q < .5 ? -.03 : .03); P.push(V3(Math.cos(a) * rr, Math.sin(a) * rr, .045)); }
  const cv2 = new THREE.CatmullRomCurve3(P, true); const ln = new THREE.Mesh(new THREE.TubeGeometry(cv2, 120, .006, 5, true), holoM(.95, 0xff5a48)); ln.layers.enable(2); STN.add(ln);
  const dots = [0, 1].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), holoM(1, 0xff6a5a)); STN.add(d); return d; }); return { cv2, ln, dots, i }; });
STN.routes = (T, k = 1, gone = -1, flickT = 0) => ROUTES.forEach(R => { R.ln.visible = k > 0; R.ln.geometry.setDrawRange(0, Math.floor(R.ln.geometry.index.count * clamp(k, 0, 1) / 6) * 6);
  R.dots.forEach((d, j) => { const id = R.i * 2 + j; d.visible = k > .9; if (!d.visible) return; let p = R.cv2.getPointAt((T * (.09 + .03 * R.i) + j * .5) % 1);
    if (id === gone) { const q = clamp(flickT, 0, 2); p = p.clone().add(V3(.9 * q, -.4 * q, .5 * q - .5 * q * q)); d.visible = q < 1.6; } d.position.copy(p); }); });
STN.dot = id => ROUTES[Math.floor(id / 2)].dots[id % 2];
// the patrol ring: forty small ships round the station (wedge hulls); PATROL.set(T, o) o.red(i) 0..1, o.freeze(i) 0..1
const pGeo = (() => { const gg = new THREE.ConeGeometry(.035, .14, 4).rotateZ(-Math.PI / 2); gg.scale(1, 1, .45); return gg; })();
const PATROL = Array.from({ length: 40 }, (_, i) => { const g2 = new THREE.Group(); STN.add(g2); const hull = new THREE.Mesh(pGeo, holoM(.18)); g2.add(hull); const wl = wireOf(hull, .9, 0xbffaff, 1);
  for (const sd of [-1, 1]) { const wg = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .004), holoM(.18)); wg.position.set(-.03, sd * .035, 0); g2.add(wg); wireOf(wg, .8); }
  g2.userData = { a0: i / 40 * Math.PI * 2 + (tkHash01(i) - .5) * .08, rr: 1.32 + (tkHash01(i + 40) - .5) * .18, z: (tkHash01(i + 80) - .5) * .3 }; return g2; });
const PSTREAK = PATROL.map(p => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(), V3(-.3, 0, 0)]), holoL(0, 0xffffff)); p.add(l); return l; });
function patrolSet(T, o = {}) { PATROL.forEach((p, i) => { p.visible = o.show ? o.show(i) : true; const fr = o.freeze ? o.freeze(i) : 0, ud = p.userData, a = ud.a0 + T * .12 * (1 - fr) + (o.fz0 || 0) * fr;
    p.position.set(Math.cos(a) * ud.rr, Math.sin(a) * ud.rr, ud.z + (fr > 0 ? .006 * Math.sin(T * 37 + i) * fr : 0)); p.rotation.set(0, 0, a + Math.PI / 2);
    const red = o.red ? o.red(i) : 0; const c = new THREE.Color(HCOL).lerp(new THREE.Color(0xff2a18), red); p.traverse(m => { if (m.material && m.material.color && m !== PSTREAK[i]) { m.material.color.copy(c); if (m.isMesh && !m.isLineSegments) m.material.opacity = .18 + .3 * red; } });
    PSTREAK[i].material.opacity = .8 * (o.streak ? o.streak(i) : 0); PSTREAK[i].scale.x = 1 + 2 * (o.streak ? o.streak(i) : 0); }); }
// the gravity wave: a bent-light shell from the sphere out past the patrol ring; WAVE.at(r, a)
const WAVE = new THREE.Group(); STN.add(WAVE); WAVE.visible = false;
{ const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20), new THREE.MeshBasicMaterial({ map: holoTex(256, 128, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(255,255,255,${.06 + .06 * (i % 2)})`; c.fillRect(0, i * 7, w2, 3); } }), transparent: true, opacity: .6, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })); WAVE.add(sh); WAVE.shell = sh;
  const rg = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 96), holoM(.95, 0xffffff)); WAVE.add(rg); WAVE.ring = rg; const rg2 = new THREE.Mesh(new THREE.TorusGeometry(.93, .006, 6, 96), holoM(.6, 0xffffff)); WAVE.add(rg2); }
WAVE.at = (r, a) => { WAVE.visible = a > 0; WAVE.scale.setScalar(Math.max(.01, r)); WAVE.shell.material.opacity = .5 * a; WAVE.ring.material.opacity = .95 * a; WAVE.shell.scale.set(1, 1, .35); };
// the toy ships: Nox's ship and a patrol ship as hand-held holograms (s019, s020, s010 mirrored); the patrol toy crumples by fold
const HSHIP_TOY = holoize(noxShip417({ scale: 1, ink: .014, doodle: true }).root); HSHIP_TOY.visible = false;
const PTOY = patrolShip417({ scale: 1, ink: .014, seed: 4, unit: 'P-17' }); holoize(PTOY.root, HRED, .1, .38); PTOY.root.visible = false;
// the full holo ship for the bay assembly (s009): parts in pivots (hull, engines, cockpit) fly in from their junk; ghost blueprints show where
const SHIPB = noxShip417({ scale: 1, ink: .014, doodle: true }); const HSHIP_BIG = holoize(SHIPB.root, HCOL, .1, .3); HSHIP_BIG.visible = false;
const GHOSTB = noxShip417({ scale: 1, ink: .014, doodle: false }); holoize(GHOSTB.root, 0xffffff, .0, .05); HSP.add(GHOSTB.root); GHOSTB.root.visible = false;
const SHIP_PARTS = { hull: new THREE.Group(), engL: new THREE.Group(), engR: new THREE.Group(), cock: new THREE.Group() };
{ const body = HSHIP_BIG.children[0], kids = [...body.children]; for (const p of Object.values(SHIP_PARTS)) body.add(p);
  for (const c of kids) { const b = new THREE.Box3().setFromObject(c), ctr = b.getCenter(V3()); const key = ctr.y > 1.6 ? 'engL' : ctr.y < -1.6 ? 'engR' : (ctr.x > 1.3 && ctr.z > 2.15) ? 'cock' : 'hull'; SHIP_PARTS[key].add(c); }

  HSHIP_BIG.userData.decals = []; HSHIP_BIG.traverse(m => { if (m.userData.decal) HSHIP_BIG.userData.decals.push(m); }); HSP.add(HSHIP_BIG); }
// the corridor tunnel for the POV dive (s007): a path with turns and one shaft down; square frames every .7 m along it
const TUN = new THREE.Group(); HSP.add(TUN); TUN.visible = false;
const TPATH = new THREE.CatmullRomCurve3([V3(0, -30, 0), V3(0, -18, 0), V3(0, -12, 0), V3(2, -9, 0), V3(8, -8, 0), V3(13, -8, 0), V3(15, -6, -1), V3(15, -4, -5), V3(15, -3, -11), V3(16, 0, -14), V3(20, 2, -14), V3(30, 2, -14)], false, 'catmullrom', .2);
const TFR = []; { const L = TPATH.getLength(), n = Math.floor(L / .7); for (let i = 0; i <= n; i++) { const u2 = i / n, p = TPATH.getPointAt(u2), tg2 = TPATH.getTangentAt(u2);
    const up = Math.abs(tg2.z) > .7 ? V3(1, 0, 0) : V3(0, 0, 1), sd = tg2.clone().cross(up).normalize(), up2 = sd.clone().cross(tg2).normalize();
    const P = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => p.clone().addScaledVector(sd, a * .9).addScaledVector(up2, b * .7));
    const fr = new THREE.Line(new THREE.BufferGeometry().setFromPoints(P), holoL(.2, 0xbffaff)); fr.userData.u = u2; TUN.add(fr); TFR.push(fr);
    if (i % 6 === 3) { const dp = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), holoM(.9, 0xff6a5a)); dp.position.copy(p).addScaledVector(up2, -.55).addScaledVector(sd, .5); TUN.add(dp); } }
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const P = []; for (let i = 0; i <= 300; i++) { const u2 = i / 300, p = TPATH.getPointAt(u2), tg2 = TPATH.getTangentAt(u2); const up = Math.abs(tg2.z) > .7 ? V3(1, 0, 0) : V3(0, 0, 1), sd = tg2.clone().cross(up).normalize(), up2 = sd.clone().cross(tg2).normalize(); P.push(p.clone().addScaledVector(sd, a * .9).addScaledVector(up2, b * .7)); } TUN.add(lineOf(P, .35)); } }
const tunLight = s => TFR.forEach(fr => { const d = s - fr.userData.u; fr.material.opacity = d > 0 ? .95 : clamp(.25 + (.06 + d) / .06 * .5, .12, .75); fr.material.color.set(d > 0 ? 0xffffff : 0xbffaff); });
// the hologram weapons wall behind Kael (s011): a grid of rifle cards, each ticked off in turn
const rifleIcon = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = 'rgba(220,255,255,.95)'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-60, -6); c.lineTo(40, -6); c.lineTo(70, -2); c.lineTo(70, 4); c.lineTo(20, 4); c.lineTo(14, 22); c.lineTo(2, 22); c.lineTo(4, 4); c.lineTo(-30, 4); c.lineTo(-40, 18); c.lineTo(-62, 18); c.lineTo(-60, -6); c.stroke(); c.strokeRect(-14, -14, 26, 8); c.restore(); };
const WCARD = [0, 1].map(tick => holoTex(256, 160, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = 'rgba(30,90,110,.35)'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(190,250,255,.9)'; c.lineWidth = 4; c.strokeRect(3, 3, w2 - 6, h2 - 6); rifleIcon(c, 118, 70, 1.25);
  c.fillStyle = 'rgba(190,250,255,.7)'; c.fillRect(20, 120, 120, 8); c.fillRect(20, 136, 80, 8);
  if (tick) { c.strokeStyle = 'rgba(255,255,255,1)'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(170, 120); c.lineTo(192, 142); c.lineTo(236, 92); c.stroke(); } }));
const WALLW = new THREE.Group(); scene.add(WALLW); WALLW.visible = false; const WCARDS = [];
for (let i = 0; i < 18; i++) { const m = holoPlane(WCARD[0], .3, .19, .9); m.position.set((i % 6 - 2.5) * .34, 0, (Math.floor(i / 6) - 1) * .23); m.rotation.x = Math.PI / 2; WALLW.add(m); WCARDS.push(m); }
const wallTick = n => WCARDS.forEach((m, i) => { m.material.map = WCARD[i < n ? 1 : 0]; });
// the profile cards (s026): faces flick past at speed; the last is Elena
const portrait = (c, x, y, s, kind, seed) => { const r = rng(seed); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(200,255,255,.9)'; c.strokeStyle = 'rgba(200,255,255,.95)'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(0, -10, 26, 30, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-46, 60); c.quadraticCurveTo(0, 10, 46, 60); c.stroke();
  if (kind === 'elena') { c.beginPath(); c.arc(0, -46, 13, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-14, -58); c.lineTo(16, -36); c.stroke(); c.beginPath(); c.moveTo(-30, 30); c.lineTo(30, 56); c.stroke(); }
  else { const k = Math.floor(r() * 4); if (k === 0) { c.beginPath(); c.moveTo(-20, -36); c.lineTo(-30, -56); c.moveTo(20, -36); c.lineTo(30, -56); c.stroke(); } else if (k === 1) { c.beginPath(); c.ellipse(0, -10, 34, 22, 0, 0, 7); c.stroke(); } else if (k === 2) { c.fillRect(-26, -44, 52, 8); } }
  c.fillRect(-12, -14, 6, 6); c.fillRect(8, -14, 6, 6); c.restore(); };
const NAMES = ['K. VOSS', 'M. ADEYEMI', 'T. LIND', 'R. OKAFOR', 'S. HALE', 'J. MORENO', 'P. ASTOR', 'D. KIM', 'L. NOVAK', 'A. BRANDT', 'C. DUVAL', 'H. SATO', 'F. GRAY', 'B. ORTIZ', 'N. PETROV', 'E. RUIZ'];
const PCARD_T = NAMES.map((nm, i) => holoTex(320, 400, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = 'rgba(30,90,110,.4)'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(190,250,255,.95)'; c.lineWidth = 5; c.strokeRect(4, 4, w2 - 8, h2 - 8);
  portrait(c, w2 / 2, 150, 1.7, nm === 'E. RUIZ' ? 'elena' : 'x', 900 + i); c.fillStyle = 'rgba(230,255,255,.98)'; c.font = '900 34px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.fillText(nm, w2 / 2, 330);
  c.font = '700 20px "DejaVu Sans Mono", monospace'; c.fillText(nm === 'E. RUIZ' ? 'JOURNALIST · EARTH' : 'EARTH · ' + (['ENGINEER', 'MEDIC', 'PILOT', 'TEACHER', 'CLERK'][i % 5]), w2 / 2, 368); }));
const PCARDS = PCARD_T.map(t => { const m = holoPlane(t, .2, .25, .92); scene.add(m); m.visible = false; return m; });
function holoHideAll() { for (const o of [STN, HSHIP_TOY, PTOY.root, HSHIP_BIG, GHOSTB.root, TUN, WALLW, ...PCARDS]) o.visible = false; WAVE.visible = false; }
// placement: over the workshop table (scale .5 by default) or full-frame in hologram_space
const holoAtTable = (k = .5, lift = 0) => { STN.visible = true; STN.position.copy(JC.holo0).add(V3(0, 0, lift)); STN.scale.setScalar(k); STN.rotation.set(0, 0, 0); };
const holoAtSpace = (k = 3, off = V3()) => { STN.visible = true; STN.position.copy(HS0).add(off); STN.scale.setScalar(k); STN.rotation.set(0, 0, 0); };
const stnW = v => v.clone().multiplyScalar(STN.scale.x).applyEuler(STN.rotation).add(STN.position);   // station-local -> world
