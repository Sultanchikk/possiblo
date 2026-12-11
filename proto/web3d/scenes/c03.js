// c03 "Everything leaves a mark" (absorb_touch, ch-B): age 17, the Friday hobby (rubber, glass, ice, wood, cast iron), the marks, 147 materials.
// Shot table: film/absorb_touch/shots/c03.yml (19 shots, merged parts split into sub-shots), voice timing: lines/timing.json (narrator only).
// Every sub-shot is one entry of SH: [start, end, set, fn(k)] in chunk time; fn poses everyone for local time k, sets the camera and returns the overlay.
DUR = 67.59;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const { P0, PK, CURL } = CK;
const FXC = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FXC.ready;
cam.far = 600;

// ---------------------------------------------------------------- sets: each set is built into its own group; one group is visible per shot
const SETG = {};
function capture(name, fn) { const before = new Set(scene.children); fn(); const grp = new THREE.Group(); grp.name = name;
  for (const o of [...scene.children]) if (!before.has(o)) grp.add(o); scene.add(grp); SETG[name] = grp; return grp; }
//#include sets/garage.js
//#include sets/school.js
//#include sets/lake.js
const envOf = S => { S.env(); return { bg: scene.background, fog: scene.fog }; };
const GARAGE = Object.assign({ build: GARAGE_SET.build, lighting: GARAGE_SET.lighting, live: garageLive, moths: t => garageOverlay(t), grade: garageGrade }, envOf(GARAGE_SET));
const SCHOOL = Object.assign({ build: SCHOOL_SET.build, lighting: SCHOOL_SET.lighting, live: schoolLive, grade: schoolGrade }, envOf(SCHOOL_SET));
const LAKE = Object.assign({ build: LAKE_SET.build, lighting: LAKE_SET.lighting, live: lakeLive, glitter: () => {}, dragonflies: t => lakeOverlay(t, { dragonflies: true }), grade: lakeGrade }, envOf(LAKE_SET));
//#include lib/kmat.js
KMAT.iron = { b: '#aeaab4', m: '#8e8a96', s: '#6c6874', sp: '#c8d0dc', k: 0.02, pat: 10, e: 0.0 };   /* cast iron with radiator fins (kmat pat 10) */   // matte dark-grey cast iron (still lighter than black skin)   // cast iron: mid-grey, ribbed (pattern 8 = rings), cool sheen; always lighter than his skin   // cast iron (the radiator Friday)

// ---------------------------------------------------------------- small helpers
const R = rng(303);
const mat = (b, s, o = {}) => toon(b, s, Object.assign({ rim: '#ffe2c0', rimAmt: 0.6 }, o));
const env = (k, a, b, r = 0.15) => ss((k - a) / r) * (1 - ss((k - b) / r));
const VIS = (objs, v) => { for (const o of objs) if (o) o.visible = v; };
function findMesh(grp, pos, tol = 0.05) { let best = null, bd = tol; grp.traverse(o => { if (o.isMesh && o.parent === grp) { const d = o.position.distanceTo(pos); if (d < bd) { bd = d; best = o; } } }); return best; }
function softDot(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
const P2 = v => FXC.project(v);
// chalk-style pop text (the shot tables' pop_text)
function popText(k, o) {
  const d = k - o.t0; if (d < 0 || d > (o.dur ?? 2) + 0.3) return; const [x, y] = o.at.isVector3 ? P2(o.at) : o.at;
  const s = (1 + 0.5 * Math.exp(-d * 14) * Math.cos(d * 30)) * (o.size || 1), a = clamp(d / 0.08, 0, 1) * (1 - ss((d - (o.dur ?? 2)) / 0.3));
  g.save(); g.translate(x, y); g.rotate(o.ang ?? -0.06); g.scale(s, s); g.globalAlpha = a; g.font = `900 ${o.px || 110}px ${FXC.FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = (o.px || 110) * 0.2; g.strokeStyle = '#0c0712'; g.strokeText(o.text, 0, 0); g.fillStyle = o.col || '#ffffff'; g.fillText(o.text, 0, 0);
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.5)'; g.restore();
}
// a VHS-free time card (CARD: "AGE 17")
function card(k, text, t0, dur = 1.25) { FXC.timeCard(k, { t0, text, dur, play: false, at: [W / 2, H * 0.84] }); }

// ---------------------------------------------------------------- Kirito
const KC = makeChar('K'); kmatChar(KC);
Object.assign(EMO.calm, { mouth: 'flat' });   // neutral, not smug (README: Neutral mouths)
const KALL = Object.values(KC.o).filter(o => o && o.isObject3D);
const SKINM = KC.o.neck.material, CLOTHM = KC.o.uaL.material, FAM = KC.o.faL.material;
// the marks (shots/BIBLE.md): brass freckle left wrist, glass nail left index, rubber knuckle left ring finger, bark patch left elbow; right palm plain
//#include lib/kmarks.js
kmarks(KC, CK, { freckle: true, glassNail: true, rubber: true, bark: true, moss: true });   // the shared marks (lib/kmarks.js)
const MARK = { knuckle: KC.marks.parts.rubber, freckle: KC.marks.parts.freckle, bark: KC.marks.parts.bark, meshes: KC.marks.all,
  hide: () => showMarks(KC, false), update: (J, opt = {}) => { setSleevesUp(KC, !!opt.sleevesUp); showMarks(KC, opt.show !== false); poseMarks(KC, KT); return J; } };
let SLEEVES_UP = false, SHOW_MARKS = true;
function kMarks() { return MARK.update(rig('K', story(KT)), { sleevesUp: SLEEVES_UP, show: SHOW_MARKS }); }
function kTip(s = 'L') { const f = KC.o['f0b' + s]; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.04)); }
let KT = 0;   // Kirito's local time this frame
// pose Kirito: home, keys (local time), face track, material state
function K(k, home, keys, face, o = {}) {
  KT = k; HOME.K = home; KEYS.K = keys; K_FACE = face || [[[0, 'calm']], [], []];
  setBare(KC, 'L', !!o.bareL); setBare(KC, 'R', !!o.bareR);
  VIS(KALL, true); poseChar(KC, k); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false;
  KC.o.smear.visible = false;
  SLEEVES_UP = !!o.sleevesUp; const J = kMarks();
  // material: o.mat = [name, prev, radius, origin(V3 or 'tipL'), seam]
  marksFlood(KC, !!o.mat);
  if (o.mat) { const [name, prev, rad, org, seam] = o.mat; setMat(name, prev); SPREAD.uOrigin.value.copy(org === 'tipL' ? kTip('L') : org === 'tipR' ? kTip('R') : org); SPREAD.uRadius.value = rad; SPREAD.uSeam.value = seam ?? (rad > 0 && rad < 2 ? 1 : 0);
    const hd = J.hc.distanceTo(SPREAD.uOrigin.value); faceMaterial(KC, clamp((rad - hd + 0.1) / 0.25, 0, 1), name === 'skin' ? prev : name);
    if (name === 'skin') faceMaterial(KC, 1 - clamp((rad - hd + 0.1) / 0.25, 0, 1), prev); }
  else { setMat('steel', null); SPREAD.uRadius.value = 0; faceMaterial(KC, 0, null); }
  glassMode(window.NOGLASS ? 0 : (o.glass || 0)); SPREAD.uCloth.value = o.cloth ?? 0;
  return J;
}
function hideK() { VIS(KALL, false); MARK.hide(); }
// glass Kirito: every kmat material goes see-through, the ink hulls fade to a thin edge
const KMATS = new Set(); for (const o of KALL) if (o.isMesh) { if (o.userData.mats) { KMATS.add(o.userData.mats.glove); KMATS.add(o.userData.mats.bare); } else KMATS.add(o.material); }
const KHULLS = []; for (const o of KALL) if (o.isMesh) for (const c of o.children) if (c.material && c.material.uniforms && c.material.uniforms.ink) KHULLS.push(c);
let GLASS = -1;
function glassMode(a) { if (a === GLASS) return; GLASS = a; for (const m of KMATS) { if (!m || !m.isMaterial) continue; m.transparent = a > 0; m.opacity = 1 - 0.5 * a; m.depthWrite = a < 0.5; m.needsUpdate = true; }
  for (const h of KHULLS) { h.material.transparent = a > 0; h.material.opacity = 1 - 0.85 * a; h.material.depthWrite = a < 0.5; h.material.needsUpdate = true; } }

// ---------------------------------------------------------------- Lilia (14, casual) and helpers for the cast
const LIL = CK.person('lilia14', { home: [V3(0, 0, 0), 0], keys: [[0, P0()]] });
function showP(ch, v) { VIS(ch.all, v); if (ch.o.face) ch.o.face.visible = v; for (const s of ['L', 'R']) for (const H of [ch.hands[s], ch.gloveH && ch.gloveH[s]]) if (H) CK.handVisible(H, v); for (const s in ch.held) if (ch.held[s]) ch.held[s].visible = v; }
function L(k, home, keys, face, o = {}) { LIL.home = home; LIL.keys = keys; LIL.face = face || [[[0, 'normal, level, dash']], [], []]; LIL._c.clear();
  LIL.gl.L.on = o.bareL ? 0 : 1; LIL.gl.R.on = o.bareR ? 0 : 1; LIL.held = o.held || {}; LIL.grip = o.grip || {}; LIL.gripDir = o.gripDir || {}; LIL.ht = o.ht || {};
  showP(LIL, true); for (const p of PROPS_L) p.visible = false; for (const s in LIL.held) LIL.held[s].visible = true; return CK.pose(LIL, k); }
const PROPS_L = [];
// open notebook "MATERIALS TRIED" (two pages), pencil
const NOTE_LINES = ['brass  (age 6)', 'rubber band', 'chalk', 'tinfoil', 'candle wax', 'cork', 'sponge', 'sandpaper', 'clay', 'copper wire', 'bubble wrap', 'denim', 'slate', 'felt', 'plaster', 'soap', 'marble', 'bamboo', 'velcro', 'pumice'];
function notePage(lines, extra) { return texCanvas(512, 700, (c, w, h) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(80,120,200,0.45)'; c.lineWidth = 2; for (let y = 70; y < h; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.strokeStyle = 'rgba(220,60,60,0.55)'; c.beginPath(); c.moveTo(52, 0); c.lineTo(52, h); c.stroke(); const r = rng(lines.length + 3);
  c.fillStyle = '#26306a'; c.font = 'bold 30px "PB Mono", monospace'; c.fillText('MATERIALS TRIED', 64, 48);
  c.font = '22px "PB Mono", monospace'; lines.forEach((s, i) => { c.save(); c.translate(64 + r() * 4, 94 + i * 30); c.rotate((r() - 0.5) * 0.02); c.fillStyle = '#2a2a5a'; c.fillText(s, 0, 0); if (r() > 0.55) { c.fillStyle = '#b83a3a'; c.fillText('✓', 360, 0); } c.restore(); });
  if (extra) extra(c, w, h); }); }
const BOOK = new THREE.Group(); scene.add(BOOK);
{ const tL = notePage(NOTE_LINES.slice(0, 20)), tR = notePage(NOTE_LINES.slice(10).concat(['ice', 'glass', 'wood']).map((s, i) => (125 + i) + '. ' + s));
  const pm = (tx) => toon('#ffffff', '#b8ae98', { map: tx, rimAmt: 0.2, mid: '#e0d8c4' });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.205), pm(tL)); pl.position.set(-0.078, 0, 0.004); pl.rotation.y = -0.08; BOOK.add(pl);
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.205), pm(tR)); pr.position.set(0.078, 0, 0.004); pr.rotation.y = 0.08; BOOK.add(pr);
  const cv2 = M(new THREE.BoxGeometry(0.32, 0.215, 0.006), mat('#2a5a8a', '#10243a'), 0.003); BOOK.add(cv2); BOOK.userData.pageR = pr; }
const PENCIL = new THREE.Group(); scene.add(PENCIL);
{ const b = M(geo(...capsuleGeo(0.13, 0.0055, 0.0055, 6, 2)), mat('#ffc93a', '#a07010'), 0.0015); PENCIL.add(b); b.quaternion.setFromUnitVectors(ZUP, V3(1, 0, 0)); b.position.set(-0.07, 0, 0);
  const tip = M(new THREE.ConeGeometry(0.0055, 0.02, 8), mat('#e8c8a0', '#6a4a2a'), 0.001); tip.rotation.z = -Math.PI / 2; tip.position.set(0.07, 0, 0); PENCIL.add(tip); }
PROPS_L.push(BOOK, PENCIL);
// the closed notebook (cover up) she slaps down
const NBC = CK.notebookProp(); PROPS_L.push(NBC);

// ---------------------------------------------------------------- students (June: T-shirts, jeans, backpacks), built on the cast kit
const TEE = [['#e8e4dc', '#9a948a'], ['#3a8ad8', '#163a6a'], ['#e85a5a', '#6a1a1a'], ['#5ab86a', '#1a4a24'], ['#f0c040', '#8a6010'], ['#2a2a34', '#0a0a10'], ['#b86ad8', '#4a1a6a'], ['#f4f4f4', '#a4a4ac']];
function student(seed, female) {
  const r = rng(seed * 13 + 1), [b, sh] = TEE[seed % TEE.length], hc = ['#2a1a12', '#5a3424', '#1a1414', '#8a6a3a', '#3a2418'][seed % 5], s = 0.95 + r() * 0.08;
  const spec = { s, D: { headR: 0.205, torso: 0.47 + r() * 0.04, wk: 0.88 + r() * 0.15, rA: 0.045, rL: 0.056 }, skin: CK.SKIN, lashes: female,
    top: () => CK.MATS['tee' + seed] || (CK.MATS['tee' + seed] = CK.toonT(b, sh, { map: CK.TX.knit, ts: 12, rim: '#ffffff', rimAmt: 0.6 })), forearm: CK.SKIN,
    pant: () => CK.MATS['jn' + (seed % 3)] || (CK.MATS['jn' + (seed % 3)] = CK.toonT(['#4a5a86', '#2a2a34', '#8a7a5a'][seed % 3], '#141824', { map: CK.TX.denim, ts: 10 })),
    shoe: () => CK.MATS.snkS || (CK.MATS.snkS = toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 })),
    build(ch, k) { CK.hairCap(ch, CK.MATS['hairS' + seed] || (CK.MATS['hairS' + seed] = toon(hc, '#0a0604', { rim: '#ffc090', rimAmt: 0.8 })), { front: 0.5, nape: female ? -0.7 : -0.25, k: female ? 1.07 : 1.04 });
      if (r() < 0.6) CK.attach(ch, 'chest', k.E3(0.09, 0.14, 0.17, CK.MATS['bp' + (seed % 4)] || (CK.MATS['bp' + (seed % 4)] = toon(['#d83a2a', '#2a4a8a', '#3a3a40', '#e8a020'][seed % 4], '#140a0a', { rim: '#ffd8c0' })), k.ol), [-0.2, 0, 0.3]); } };
  return CK.person('townsfolk', { spec, id: 'st' + seed });
}
// ---------------------------------------------------------------- props of this chunk
const PROP = {};
const MT_JAMB = toon('#d8d4c4', '#7a7668', { rimAmt: 0, mid: '#b0ac9c' });
function buildProps() {
  // school: a hinged classroom door (over the painted one at (1.6, 10)), a locker door that swings open, a ball, a girl
  PROP.door = new THREE.Group(); SETG.school.add(PROP.door); PROP.door.position.set(1.585, 9.5, 0);
  { const dT = texCanvas(256, 512, (c, w, h) => { c.fillStyle = '#b07a48'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(80,40,10,${0.1 + r() * 0.1})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 20, h); c.stroke(); }
      c.fillStyle = '#9ab0c0'; c.fillRect(w * 0.25, 60, w * 0.5, 150); c.strokeStyle = 'rgba(60,70,80,0.6)'; for (let x = 0; x < w * 0.5; x += 12) for (let y = 0; y < 150; y += 12) c.strokeRect(w * 0.25 + x, 60 + y, 12, 12); c.fillStyle = '#c8ccd0'; c.fillRect(0, h - 60, w, 60); });
    const leaf = box(0.035, 1.0, 2.1, toon('#ffffff', '#4a2a10', { map: dT, rimAmt: 0.3, mid: '#7a5028' }), [-0.03, 0.5, 1.05], 0.004); PROP.door.add(leaf);
    const bar = box(0.04, 0.75, 0.04, mat('#d0d6dc', '#4a5058', { rim: '#ffffff', rimAmt: 0.9 }), [0.02, 0.55, 1.0], 0.002); PROP.door.add(bar);   /* push bar on the classroom side: the door swings out into the corridor */
    const dark = plane(2.4, 2.9, toon('#9aa6b0', '#4a5660', { rimAmt: 0, mid: '#76828c' }), V3(3.1, 10.0, 1.45), V3(-1, 0, 0)); SETG.school.add(dark); PROP.doorHole = dark;   /* the classroom's back wall, seen through the doorway */
    { const rw = toon('#c8ccbc', '#6a6e60', { rimAmt: 0, mid: '#9a9e8e' }), rf = toon('#a89a80', '#4a4030', { rimAmt: 0, mid: '#7a6e58' });   /* a little classroom behind the door: floor, side walls, a desk */
      SETG.school.add(plane(1.6, 3.0, rf, V3(2.4, 10.0, 0.002), V3(0, 0, 1), V3(0, 1, 0))); SETG.school.add(plane(1.6, 3.0, rw, V3(2.4, 11.5, 1.5), V3(0, -1, 0))); SETG.school.add(plane(1.6, 3.0, rw, V3(2.4, 8.5, 1.5), V3(0, 1, 0)));
      for (const [ya, yb] of [[8.5, 9.5], [10.5, 11.5]]) SETG.school.add(plane(yb - ya, 3.0, rw, V3(1.62, (ya + yb) / 2, 1.5), V3(1, 0, 0))); SETG.school.add(plane(1.0, 0.9, rw, V3(1.62, 10.0, 2.55), V3(1, 0, 0)));   /* the wall's classroom face around the door */
      const desk = box(0.6, 0.45, 0.04, rf, [2.7, 10.9, 0.74], 0.003); SETG.school.add(desk); for (const [dx, dy] of [[-0.27, -0.2], [0.27, -0.2], [-0.27, 0.2], [0.27, 0.2]]) SETG.school.add(box(0.03, 0.03, 0.72, MT_JAMB, [2.7 + dx, 10.9 + dy, 0.36], 0.002)); }
    { const cut = []; scene.updateMatrixWorld(true); scene.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width > 20 && Math.abs(o.getWorldPosition(V3()).y - 12) < 0.5) { const w = o.getWorldPosition(V3()); if (Math.abs(w.x - 1.6) < 0.01) cut.push(o); } });
      for (const o of cut) { const h = o.geometry.parameters.height, w = o.getWorldPosition(V3()), z0 = w.z - h / 2, z1 = w.z + h / 2; o.visible = false; o.userData.cutForDoor = true;   /* a real doorway in the right wall at y 9.5..10.5 (people step through it) */
        const m2 = o.material.clone(); m2.side = THREE.DoubleSide; for (const [ya, yb] of [[0, 9.5], [10.5, 24]]) SETG.school.add(plane(yb - ya, h, m2, V3(1.6, (ya + yb) / 2, w.z), V3(-1, 0, 0)));
        if (z1 > 2.1) { const za = Math.max(z0, 2.1); SETG.school.add(plane(1.0, z1 - za, m2, V3(1.6, 10.0, (za + z1) / 2), V3(-1, 0, 0))); } }
      for (const sy of [9.5, 10.5]) SETG.school.add(plane(0.4, 2.1, MT_JAMB, V3(1.8, sy, 1.05), V3(0, sy < 10 ? 1 : -1, 0))); }
    SCHOOL_ROOT.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && Math.abs(o.position.x - 1.58) < 0.01 && Math.abs(o.position.y - 10) < 0.01) o.visible = false; }); }
  // garage: stool, workbench props, the light cord, calendar, roof slab, a second (day) sun for the driveway
  const G0 = SETG.garage;
  for (const ob of [findMesh(GARAGE_ROOT, V3(-0.45, 5.35, 1.05), 0.05), findMesh(GARAGE_ROOT, V3(0.35, 5.4, 0.945), 0.05)]) if (ob) ob.visible = false;   // the set's ball and notebook: ours are animated
  GARAGE_ROOT.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && Math.abs(o.position.x - 0.35) < 0.01 && Math.abs(o.position.y - 5.4) < 0.01) o.visible = false; });
  GARAGE_ROOT.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && Math.abs(o.position.x + 1.35) < 0.01 && Math.abs(o.position.y - 5.2) < 0.01) o.visible = false; });
  PROP.stool = new THREE.Group(); G0.add(PROP.stool); PROP.stool.position.set(0.3, 4.72, 0);
  { const wd = mat('#9a6a3a', '#3a2410', { mid: '#6a4424' }); const seat = M(new THREE.CylinderGeometry(0.19, 0.19, 0.045, 20), wd, 0.004); seat.rotation.x = Math.PI / 2; seat.position.z = 0.5; PROP.stool.add(seat);
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.3, lg = M(geo(...capsuleGeo(0.5, 0.017, 0.015)), wd, 0.003); segPlace(lg, V3(Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0), V3(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.49)); PROP.stool.add(lg); } }
  PROP.ball = M(new THREE.SphereGeometry(0.075, 24, 16), mat('#e03a2a', '#5a0e08', { rim: '#ffd0b0', rimAmt: 0.8, mid: '#a01e14' }), 0.003); G0.add(PROP.ball); PROP.ball.position.set(0.12, 5.3, 0.975);
  PROP.bag = M(new RoundedBoxGeometry(0.26, 0.17, 0.3, 2, 0.02), mat('#c49a64', '#5a3a1a', { mid: '#a07a48' }), 0.003); G0.add(PROP.bag); PROP.bag.position.set(0.78, 5.45, 1.08);
  { const t = texCanvas(256, 300, (c, w, h) => { c.fillStyle = '#c49a64'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a3a1a'; c.font = 'bold 44px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText('HARDWARE', w / 2, h * 0.42); c.font = 'bold 22px "PB Inter", sans-serif'; c.fillText('NAILS · TOOLS · GLASS', w / 2, h * 0.55);
      c.strokeStyle = 'rgba(80,50,20,0.5)'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x < w; x += 16) { c.lineTo(x, 8 + (x / 16 % 2) * 10); } c.stroke(); });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.29), toon('#ffffff', '#6a4a24', { map: t, rimAmt: 0 })); lab.position.set(0, -0.0855, 0); lab.rotation.x = Math.PI / 2; PROP.bag.add(lab); }
  PROP.pane = new THREE.Group(); G0.add(PROP.pane); PROP.pane.position.set(-0.55, 5.62, 0.94);
  { const gm = new THREE.MeshBasicMaterial({ color: hex('#bfe6ff'), transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }); const gp = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.7), gm); gp.position.z = 0.35; gp.rotation.x = Math.PI / 2; PROP.pane.add(gp);
    gp.add(new THREE.LineSegments(new THREE.EdgesGeometry(gp.geometry), new THREE.LineBasicMaterial({ color: hex('#f0fbff') }))); PROP.pane.rotation.x = -0.18; PROP.paneG = gp;
    for (const [x, z] of [[-0.12, 0.6], [0.15, 0.25]]) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.22), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, side: THREE.DoubleSide })); st.position.set(x, -0.002, z); st.rotation.set(Math.PI / 2, 0, 0.6); PROP.pane.add(st); } }
  PROP.paneStand = box(0.6, 0.12, 0.05, mat('#7a5232', '#2a1608'), [0, 0, 0], 0.003); G0.add(PROP.paneStand); PROP.paneStand.geometry.translate(0, 0, 0.025);
  PROP.plank = M(new RoundedBoxGeometry(0.62, 0.1, 0.025, 2, 0.006), mat('#c48a52', '#55331a', { mid: '#93603a' }), 0.003); G0.add(PROP.plank); PROP.plank.position.set(1.35, 5.4, 0.95);
  PROP.cal = new THREE.Group(); G0.add(PROP.cal); PROP.cal.position.set(-1.15, 5.97, 1.75);
  PROP.calT = [0, 1].map(m => texCanvas(256, 340, (c, w, h) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, w, h); c.fillStyle = m ? '#3a7ad8' : '#d83a2a'; c.fillRect(0, 0, w, 120); c.fillStyle = '#ffffff'; c.font = 'bold 64px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText(m ? 'JULY' : 'JUNE', w / 2, 86);
    c.fillStyle = '#2a2a2a'; c.font = 'bold 20px "PB Mono", monospace'; for (let d = 0; d < 30; d++) { const x = 22 + (d % 7) * 35, y = 150 + Math.floor(d / 7) * 40; c.fillText(String(d + 1), x + 6, y + 14); if (d % 7 === 4) { c.strokeStyle = '#d83a2a'; c.lineWidth = 3; c.beginPath(); c.arc(x + 6, y + 8, 15, 0, 7); c.stroke(); } } }));
  PROP.calP = plane(0.4, 0.53, toon('#ffffff', '#8a8478', { map: PROP.calT[0], rimAmt: 0 }), V3(0, 0, 0), V3(0, -1, 0)); G0.remove(PROP.calP); scene.remove(PROP.calP); PROP.cal.add(PROP.calP);
  PROP.calFlip = plane(0.4, 0.53, toon('#ffffff', '#8a8478', { map: PROP.calT[1], rimAmt: 0 }), V3(0, -0.005, 0), V3(0, -1, 0)); scene.remove(PROP.calFlip); PROP.cal.add(PROP.calFlip); PROP.calFlip.visible = false; PROP.calP0 = PROP.calP.position.clone();
  PROP.roof = box(6.8, 6.6, 0.14, mat('#3a3240', '#140e16', { rim: '#8a7aa8' }), [0, 2.9, 2.92], 0.005); G0.add(PROP.roof);
  for (let i = 0; i < 12; i++) { const sh = box(6.8, 0.56, 0.03, mat('#4a3e4c', '#18121a', { rim: '#9a8ab8' }), [0, -0.15 + i * 0.55, 3.0], 0.002); G0.add(sh); }
  { const sid = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#b8b0a0'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { c.fillStyle = 'rgba(40,36,30,0.45)'; c.fillRect(0, y, w, 2); c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(0, y + 2, w, 3); } });
    sid.wrapS = sid.wrapT = THREE.RepeatWrapping; sid.repeat.set(4, 2); const SM = tmat(sid, '#2a2822', { mid: '#6a665a' });
    for (const sx of [-1, 1]) { const w2 = plane(6.4, 2.9, SM, V3(sx * 3.02, 2.9, 1.45), V3(sx, 0, 0)); G0.add(w2); }
    const spill = new THREE.SpotLight(hex('#ffc27a'), 26, 12, 0.75, 0.7, 1.4); spill.position.set(0, 1.2, 2.2); spill.target.position.set(0.3, -2.5, 0); G0.add(spill, spill.target); PROP.spill = spill; }
  PROP.pull = M(geo(...capsuleGeo(0.5, 0.004, 0.004)), mat('#e8e0d0', '#6a6458'), 0.0015); G0.add(PROP.pull);
  PROP.pullK = M(geo(...ellipGeo(0.016, 0.016, 0.022)), mat('#d8c098', '#7a6440'), 0.002); G0.add(PROP.pullK);
  // the radiator Friday: socks, a mug
  PROP.socks = new THREE.Group(); scene.add(PROP.socks);
  { const WH = mat('#f4f0f6', '#a09ab0', { rim: '#ffffff' });   /* a pair of striped socks hung over his shoulder: leg tube down the front, heel bend, foot pointing forward */
    for (const [sy, col, sh] of [[0.045, '#e85a8a', '#9a3a5c'], [-0.045, '#5ab8e8', '#3a7aa0']]) { const m = mat(col, sh, { rim: '#ffffff' });
      const path = new THREE.CatmullRomCurve3([V3(-0.09, sy, -0.1), V3(-0.04, sy, 0.0), V3(0.03, sy, 0.01), V3(0.08, sy, -0.08), V3(0.09, sy, -0.15), V3(0.15, sy, -0.18)]);   // over the shoulder: cuff down the back, leg down the chest, heel kink, foot forward
      PROP.socks.add(M(new THREE.TubeGeometry(path, 24, 0.024, 8, false), m, 0.003));
      for (const u of [0.55, 0.68]) { const b = M(new THREE.TorusGeometry(0.026, 0.006, 6, 14), WH, 0.002); const pp = path.getPointAt(u), tt = path.getTangentAt(u); b.position.copy(pp); b.lookAt(pp.clone().add(tt)); PROP.socks.add(b); } }
    void WH; }
  // the dog (driveway): simple cartoon mutt
  PROP.dog = new THREE.Group(); scene.add(PROP.dog);
  { const fur = mat('#c8945a', '#5a3418', { mid: '#a0703e', rim: '#fff0d0' }), dk = mat('#3a2414', '#140804');
    const body = M(geo(...ellipGeo(0.24, 0.12, 0.12)), fur, 0.006); body.position.set(0, 0, 0.36); PROP.dog.add(body);
    const head = M(geo(...ellipGeo(0.11, 0.1, 0.1)), fur, 0.006); head.position.set(0.28, 0, 0.5); PROP.dog.add(head); PROP.dogHead = head;
    const snout = M(geo(...ellipGeo(0.07, 0.055, 0.05)), fur, 0.005); snout.position.set(0.1, 0, -0.03); head.add(snout); const nose = M(geo(...ellipGeo(0.022, 0.025, 0.018)), dk, 0.002); nose.position.set(0.07, 0, 0.012); snout.add(nose);
    const tongue = M(geo(...ellipGeo(0.03, 0.02, 0.008)), mat('#ff7a9a', '#a02a4a'), 0.002); tongue.position.set(0.07, 0, -0.045); snout.add(tongue); PROP.tongue = tongue;
    for (const s of [-1, 1]) { const ear = M(geo(...ellipGeo(0.03, 0.05, 0.07)), dk, 0.004); ear.position.set(-0.02, s * 0.085, 0.02); ear.rotation.x = s * 0.5; head.add(ear);
      const ey = M(geo(...ellipGeo(0.014, 0.014, 0.016)), flatM('#0c0712'), 0); ey.position.set(0.085, s * 0.04, 0.04); head.add(ey); }
    for (const [x, y] of [[0.16, 0.07], [0.16, -0.07], [-0.16, 0.07], [-0.16, -0.07]]) { const lg = M(geo(...capsuleGeo(0.27, 0.03, 0.028)), fur, 0.004); lg.position.set(x, y, 0.02); PROP.dog.add(lg); }
    const tail = M(geo(...capsuleGeo(0.16, 0.022, 0.012)), fur, 0.003); tail.position.set(-0.22, 0, 0.42); PROP.dog.add(tail); PROP.dogTail = tail; }
  // the duck
  PROP.duck = new THREE.Group(); scene.add(PROP.duck);
  { const wh = mat('#f4efe4', '#9a9488', { rim: '#ffffff' }), gr = mat('#2a7a4a', '#0e2a18', { rim: '#c0ffd0' }), br = mat('#8a6a4a', '#3a2414'), ye = mat('#ffb02a', '#a05a00');
    const body = M(geo(...ellipGeo(0.13, 0.08, 0.07)), br, 0.004); body.position.z = 0.07; PROP.duck.add(body);
    const neck = M(geo(...capsuleGeo(0.08, 0.035, 0.03)), gr, 0.003); neck.position.set(0.09, 0, 0.1); neck.quaternion.setFromUnitVectors(ZUP, V3(0.4, 0, 1).normalize()); PROP.duck.add(neck);
    const head = M(geo(...ellipGeo(0.045, 0.038, 0.04)), gr, 0.003); head.position.set(0.13, 0, 0.2); PROP.duck.add(head); PROP.duckHead = head;
    const bill = M(geo(...ellipGeo(0.035, 0.018, 0.008)), ye, 0.002); bill.position.set(0.045, 0, -0.008); head.add(bill);
    const ring = M(new THREE.TorusGeometry(0.031, 0.006, 6, 16), wh, 0.001); ring.position.set(0.105, 0, 0.15); ring.rotation.y = 1.2; PROP.duck.add(ring);
    for (const s of [-1, 1]) { const ey = M(geo(...ellipGeo(0.008, 0.008, 0.008)), flatM('#0c0712'), 0); ey.position.set(0.02, s * 0.033, 0.012); head.add(ey);
      const wg = M(geo(...ellipGeo(0.1, 0.02, 0.05)), br, 0.003); wg.position.set(-0.01, s * 0.07, 0.09); PROP.duck.add(wg); PROP['wing' + s] = wg; }
    const tl = M(new THREE.ConeGeometry(0.03, 0.06, 6), br, 0.002); tl.rotation.z = Math.PI / 2 + 0.4; tl.position.set(-0.14, 0, 0.1); PROP.duck.add(tl); }
  // ice block (for the July Friday, out on the driveway) and the puddle
  PROP.ice = M(new RoundedBoxGeometry(0.4, 0.3, 0.25, 2, 0.03), toon('#e6f8ff', '#7ab0d0', { rim: '#ffffff', rimAmt: 1, mid: '#b8e0f4' }), 0.003); scene.add(PROP.ice);
  PROP.puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: hex('#9ad4ee'), transparent: true, opacity: 0.55, depthWrite: false })); scene.add(PROP.puddle);
  // jetty plank he touches (lake)
  PROP.jplank = M(new RoundedBoxGeometry(0.9, 0.16, 0.04, 2, 0.008), mat('#b88a56', '#4a3018', { mid: '#8a6038' }), 0.003); scene.add(PROP.jplank);
  // a girl (s002) and students
  PROP.kids = []; for (let i = 0; i < 8; i++) PROP.kids.push(student(40 + i, i % 2 === 0));
  // the glove he pulls off (an empty white glove)
  PROP.glove = new THREE.Group(); scene.add(PROP.glove);
  { const gm = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 }); const pm = M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009); PROP.glove.add(pm);
    [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, Lf, a2]) => { const f = M(geo(...capsuleGeo(Lf, 0.017, 0.015)), gm, 0.007); PROP.glove.add(f); f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
    const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); PROP.glove.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize());
    const cf = M(geo(...capsuleGeo(0.035, 0.06, 0.066)), gm, 0.008); PROP.glove.add(cf); cf.position.set(-0.05, 0, 0); cf.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0.05).normalize()); cf.scale.set(1, 0.55, 1); }
  // the ripped sleeve (s011): a purple tube that slides down the rubber arm
  PROP.sleeve = M(new THREE.BufferGeometry(), CLOTHM, 0.01); scene.add(PROP.sleeve);
  // the stretched rubber arm (s010)
  PROP.arm = M(new THREE.BufferGeometry(), SKINM, 0.011); scene.add(PROP.arm);
  // steam sprites (ice on hot concrete, radiator)
  const sT = texCanvas(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  PROP.steam = []; for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sT, transparent: true, opacity: 0.5, depthWrite: false })); sp.visible = false; scene.add(sp); PROP.steam.push(sp); }
  PROP.flake = M(geo(...ellipGeo(0.018, 0.012, 0.004, 10, 6)), mat('#7a5232', '#2a1608'), 0.0015); scene.add(PROP.flake);
  PROP.extra = [PROP.flake, PROP.socks, PROP.dog, PROP.duck, PROP.ice, PROP.puddle, PROP.jplank, PROP.glove, PROP.sleeve, PROP.arm, BOOK, PENCIL, NBC];
}
// the garage set's own red ball sits on the bench right under our bench cameras (it read as a red disc over Lilia): hide it, PROP.ball is the one the story uses
const SETNB = [], SETBALL = []; scene.updateMatrixWorld(true); scene.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'SphereGeometry' && m.getWorldPosition(V3()).distanceTo(V3(-0.45, 5.35, 1.05)) < 0.06) SETBALL.push(m); });
SETBALL.forEach(m => { m.visible = false; m.userData.keepHidden = true; });
function resetProps() { PROP.bag.position.set(0.78, 5.45, 1.08); PROP.ball.position.set(0.12, 5.3, 0.975); PROP.ball.visible = false; PROP.pane.position.set(0.42, 5.72, 0.95); PROP.pane.rotation.set(-0.18, 0, 0); PROP.pane.visible = false;   /* only where a shot shows it: through the glass composite it painted a red disc near the lens */
  PROP.plank.position.set(1.38, 5.42, 0.96); PROP.plank.rotation.set(0, 0, 0); PROP.plank.visible = true; PROP.cal.visible = true; PROP.cal.position.set(-1.15, 5.97, 1.75); PROP.calP.visible = true; PROP.calP.scale.y = 1; PROP.calP.position.copy(PROP.calP0); PROP.calFlip.visible = false; PROP.calFlip.position.y = -0.005; CRATE.visible = false; PROP.paneStand.visible = false; COMB.visible = false; window.BULB && 0; KC.o.uaL.material = CLOTHM; KC.o.uaR.material = CLOTHM; glassMode(0); }
function steam(k, base, spread, n = 14, o = {}) { const r = rng(o.seed || 5); for (let i = 0; i < PROP.steam.length; i++) { const sp = PROP.steam[i]; if (i >= n) { sp.visible = false; continue; }
  const ph = (k * (o.rate || 0.5) + r()) % 1, p = base.clone().add(V3((r() - 0.5) * spread[0], (r() - 0.5) * spread[1], 0));
  sp.position.copy(p.add(V3(Math.sin(k * 1.3 + i) * 0.05 + ph * (o.drift || 0.05), 0, ph * (o.rise || 0.6)))); const s = (o.size || 0.25) * (0.5 + ph); sp.scale.set(s, s, s);
  sp.material.opacity = (o.op || 0.45) * Math.sin(Math.PI * ph); sp.visible = true; } }
function noSteam() { for (const sp of PROP.steam) sp.visible = false; }

// ---------------------------------------------------------------- build
capture('garage', () => { GARAGE.build(); GARAGE.lighting(); });
capture('school', () => { SCHOOL.build(); SCHOOL.lighting(); });
capture('lake', () => { LAKE.build(); LAKE.lighting(); });
// the July driveway (day): the garage set lit by the sun, door open
capture('sun', () => { const sun = new THREE.DirectionalLight(hex('#fff0d0'), 4.6); sun.position.set(-6, -10, 14); sun.target.position.set(0, -2, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = sc.bottom = -8; sc.right = sc.top = 8; sc.far = 40; sun.shadow.bias = -0.0005; scene.add(sun, sun.target);
  const sky = new THREE.HemisphereLight(hex('#d8ecff'), hex('#c8b890'), 1.6);   /* a hot July day, not night */ scene.add(sky);
  const fill = new THREE.DirectionalLight(hex('#9ac8f0'), 0.7); fill.position.set(8, 4, 6); scene.add(fill);
  const drive = plane(9, 7, toon('#d6cdb8', '#9a907c', { rimAmt: 0, mid: '#bcb29e' }), V3(0.5, -3.4, 0.006), V3(0, 0, 1), V3(0, 1, 0)); drive.receiveShadow = true; });   /* pale sun-baked concrete driveway */
buildProps();
const SETS = { garage: ['garage'], driveway: ['garage', 'sun'], school: ['school'], lake: ['lake'] };
const ROOTS = { garage: GARAGE_ROOT, school: SCHOOL_ROOT, lake: LAKE_ROOT };
if (typeof GARAGE_GLASS !== 'undefined') GARAGE_GLASS.visible = false;
function showSet(name) { for (const n in SETG) SETG[n].visible = SETS[name].includes(n); for (const n in ROOTS) ROOTS[n].visible = SETS[name].includes(n);
  const S = name === 'school' ? SCHOOL : name === 'lake' ? LAKE : GARAGE; scene.background = S.bg; scene.fog = S.fog;
  if (name === 'driveway') { scene.background = hex('#9cd0f4'); scene.fog = new THREE.FogExp2(hex('#cfe6f4'), 0.012); } }
const GROUND_TINT = {};

// ---------------------------------------------------------------- poses (Kirito units)
const KST = P({ cL: 0.45, cR: 0.45, hz: 0.8, lean: 0.04, twist: 0, hp: 0.02, LF: [0.04, 0.12], RF: [-0.03, -0.12], LH: [0.03, 0.24, 0.75], RH: [0.03, -0.24, 0.75], poleL: [-0.3, 0.5, -1], poleR: [-0.3, -0.5, -1] });
const POCKET = add(KST, { LH: [0.17, 0.09, 0.86], RH: [0.17, -0.09, 0.86], cL: 0.85, cR: 0.85, poleL: [-0.6, 1, -0.2], poleR: [-0.6, -1, -0.2], lean: 0.08 });
const SIT = P({ cL: 0.4, cR: 0.4, hz: 0.55, hx: -0.04, lean: 0.12, twist: 0, hp: 0.06, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.2, 0.98], RH: [0.3, -0.2, 0.98], poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
// walking (Kirito): planted feet; one key per half step
function kWalk(t0, n, o = {}) { const b = o.base || POCKET; return CK.walkKeys(t0, o.x0 ?? 0, n, { L: o.L ?? 0.62, T: o.T ?? 0.42, base: b, arm: o.arm ?? 0.3, sw: 0.11 }).map(([tt, p, e]) => [tt, o.swing ? p : Object.assign(p, { LH: b.LH, RH: b.RH }), e]); }
// faces: extra emotions for Kirito
Object.assign(EMO, {
  sadK: { lid: 0.4, tilt: -0.55, lidB: 0.05, open: 0.95, pup: 1, lx: 0, ly: -0.2, by: 0.104, bin: 0.024, bout: -0.012, arch: 0.004, mouth: 'down' },
  awe: { lid: 0, tilt: 0, lidB: 0, open: 1.12, pup: 0.75, lx: 0, ly: 0, by: 0.128, bin: 0.01, bout: 0.004, arch: 0.016, mouth: 'o' },
  bliss: { lid: 0.7, tilt: -0.2, lidB: 0.2, open: 1, pup: 1, lx: 0, ly: 0.3, by: 0.118, bin: 0.01, bout: 0, arch: 0.012, mouth: 'smirk' },
  focus: { lid: 0.3, tilt: 0.15, lidB: 0.1, open: 1, pup: 0.9, lx: 0, ly: -0.3, by: 0.1, bin: -0.008, bout: 0.004, arch: 0.004, mouth: 'flat' },
  oops: { lid: 0.05, tilt: -0.3, lidB: 0, open: 1.1, pup: 0.7, lx: 0, ly: 0, by: 0.13, bin: 0.018, bout: -0.004, arch: 0.016, mouth: 'wobble' },
});
const kAt = (keys, t) => { const p = keyed(keys, t); delete p._stepL; delete p._stepR; return p; };
const LST = P0({ LH: [0.04, 0.2, 0.72], RH: [0.04, -0.2, 0.72] });

// ---------------------------------------------------------------- camera + shot plumbing
function camL(k, d, a, b, la = 30, lb = la, e = 'io') { const u = EASE[e](clamp(k / d, 0, 1)); look(a[0].clone().lerp(b[0], u), a[1].clone().lerp(b[1], u), lerp(la, lb, u)); }
const KG = new THREE.Group(); scene.add(KG); for (const o of KALL) KG.add(o); for (const m of MARK.meshes) KG.add(m);
function squash(c, sx, sy, sz) { KG.scale.set(sx, sy, sz); KG.position.set(c.x - sx * c.x, c.y - sy * c.y, c.z - sz * c.z); }
// fit a hand target so the bare index tip of side s rests on a world point (a few rounds of measure + move)
function fitTip(keys, idx, s, home, pt, o = {}) { for (let it = 0; it < 6; it++) { cache.clear(); HOME.K = home; KEYS.K = keys; setBare(KC, s, true); poseChar(KC, keys[idx][0]); const tip = kTip(s), dd = pt.clone().sub(tip);
  const Y = Rz(-(home[1] + (keys[idx][1].yaw || 0))); const dl = dd.applyMatrix4(Y); const key = keys[idx][1]; key[s + 'H'] = [key[s + 'H'][0] + dl.x, key[s + 'H'][1] + dl.y, key[s + 'H'][2] + dl.z]; } }
function toKey(home, p, w) { const d = w.clone().sub(home[0]).applyMatrix4(Rz(-(home[1] + (p.yaw || 0)))); return [d.x, d.y, w.z - home[0].z - (p.hz - 0.8)]; }
function mouthOf(home, p) { cache.clear(); HOME.K = home; KEYS.K = [[0, p]]; const J = rig('K', 0); return [J.hc.clone().add(ap(J.Mh, R_HEAD * 0.9, 0, -0.1)), J]; }
const SH = [];
const shot = (a, b, set, fn) => SH.push({ a, b, set, fn });
let POST = [];   // overlay callbacks for this frame
// glass Kirito (see-through): render the world without him and his visible mask, then lay the world back over his body (cel materials stay opaque)
let GLASS2D = 0;
//#include lib/glass.js
const GLS2 = glassSee(KG);
const glassPass = () => GLS2.pass(), glassComposite = () => GLS2.composite(GLASS2D);
// motion QA (lead rule): node render3d.mjs c03 --stills /tmp/qa -77 prints CK.qa for every cast character in every shot it is visible in
let QA_RUN = false;
function runQA(fps = 10) { const CAST = [LIL, ...PROP.kids].filter(Boolean), list = [];
  QA_RUN = true; for (const S of SH) { renderFrame(S.a + 0.02); for (const ch of CAST) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, S.a + 1.01 / fps, S.b - 0.02]); }
  // the shots pose the cast on shot-local time k = t - S.a; CK.qa reads them on global t: after each frame, shift keys/home/holds to global time
  const loc = (f, a) => typeof f === 'function' ? (tt, ...r) => f(tt - a, ...r) : f;
  let saved = [];   // undo the previous frame's wrapping first (keys set once at load are not re-set by every shot)
  const pre = t => { for (const [ch, K, H, ht, fo] of saved) { ch.keys = K; ch.home = H; ch.ht = ht; ch.fo = fo; } saved = [];
    renderFrame(t); const S = SH.find(s => t >= s.a && t < s.b) || SH[SH.length - 1], a = S.a;
    for (const ch of CAST) { saved.push([ch, ch.keys, ch.home, ch.ht && { ...ch.ht }, ch.fo && { ...ch.fo }]); if (ch.ht) ch.ht = { ...ch.ht }; if (ch.fo) ch.fo = { ...ch.fo }; const K0 = ch.keys; ch.keys = typeof K0 === 'function' ? tt => K0(tt - a) : tt => keyed(K0, tt - a); ch.home = loc(ch.home, a);
      for (const o of [ch.ht, ch.fo]) if (o) for (const sd in o) o[sd] = loc(o[sd], a); } };
  const r = CK.qa(list, 0, 0, pre, fps); QA_RUN = false; return r; }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  cache.clear(); const S = SH.find(s => t >= s.a && t < s.b) || SH[SH.length - 1], k = t - S.a;
  showSet(S.set); if (!SETBALL.length) { scene.updateMatrixWorld(true); scene.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'SphereGeometry' && m.getWorldPosition(V3()).distanceTo(V3(-0.45, 5.35, 1.05)) < 0.06) SETBALL.push(m); }); } SETBALL.forEach(m => m.visible = false); if (!SETNB.length) { scene.traverse(m => { if (m.isMesh && SETG.garage && m.getWorldPosition(V3()).distanceTo(V3(0.35, 5.4, 0.95)) < 0.03) SETNB.push(m); }); } SETNB.forEach(m => m.visible = false);   /* the set's own 4-line notebook: c03 uses its own notebooks (one notebook state per time) */ hideK(); showP(LIL, false); for (const c of PROP.kids) showP(c, false); VIS(PROP.extra, false); noSteam(); squash(V3(), 1, 1, 1);
  PROP.door.rotation.z = 0; story = u => u; POST = []; resetProps();
  if (SETG.garage.visible) GARAGE.live(t); if (SETG.school.visible) SCHOOL.live(t); if (SETG.lake.visible) LAKE.live(t);
  GLASS2D = 0; S.fn(k, S.b - S.a);
  if (GLASS2D > 0) glassPass();
  if (!QA_RUN) gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  if (GLASS2D > 0) glassComposite();
  for (const f of POST) f(0);
  const seed = Math.floor(t * 30);
  if (S.set === 'school') SCHOOL.grade(seed); else if (S.set === 'lake') LAKE.grade(seed); else GARAGE.grade(seed);
  for (const f of POST) f(1);
}
const pre = f => POST.push(L2 => { if (L2 === 0) f(); });   // drawn before the grade (part of the picture)
const over = f => POST.push(L2 => { if (L2 === 1) f(); });  // drawn after the grade (devices, cards)

// ================================================================ SHOTS
// ---- s001 (0.00-1.40) school corridor, wide track: Kirito (17, gloves, hood down) weaves through the crowd without touching anything
const LOCK = new THREE.Group(); SETG.school.add(LOCK); LOCK.position.set(-1.4, 6.05, 0.1);
{ const ld = box(0.03, 0.4, 1.78, toon('#4a7ab0', '#1e3a5a', { rim: '#ffffff', rimAmt: 0.4, mid: '#3a6a9a' }), [0.02, 0.2, 0.9], 0.003); LOCK.add(ld);
  for (let i = 0; i < 5; i++) LOCK.add(box(0.01, 0.26, 0.02, flatM('#244a76'), [0.04, 0.2, 1.55 - i * 0.06], 0)); }
const STU = [   // [kid, home x, y, yaw, walk speed (m/s, along +y), phase]
  [0, -0.95, 7.3, -Math.PI / 2, -1.0], [1, 1.0, 8.6, -Math.PI / 2, -1.1], [2, 1.15, 5.2, Math.PI / 2 + 0.5, 0], [3, -0.62, 6.35, Math.PI / 2 - 0.6, 0], [4, 0.55, 12.5, -Math.PI / 2, -0.9], [5, -0.35, 14.0, Math.PI / 2, 0.8], [6, 1.0, 16.0, Math.PI, 0], [7, -0.9, 18, 0, 0]];
function students(k, which, o = {}) {
  for (const [i, x, y, yaw, v] of STU) { if (which && !which.includes(i)) continue; const ch = PROP.kids[i];
    ch.home = [V3(x, y, 0), yaw]; ch._c.clear();
    if (v !== 0) { const T = 0.46, Ls = Math.abs(v) * T; ch.keys = CK.walkKeys(-0.3 - (i % 3) * 0.15, 0, 12, { L: Ls, T, base: P0(), arm: 0.8 }); }
    else ch.keys = [[0, PK(P0(), i % 2 ? { LH: [0.25, 0.25, 1.0], LHc: CURL.hold, hp: 0.1, hyw: 0.3 } : { RH: [0.2, -0.15, 1.05], RHc: CURL.hold, hyw: -0.3 })]];
    ch.face = [[[0, i % 3 ? 'normal, level, smile' : 'normal, raised, dash']], [0.4 + i * 0.3], [[0, (i % 2 ? 0.5 : -0.5), 0]]];
    showP(ch, true); CK.pose(ch, k); }
}
shot(0.0, 1.4, 'school', (k, d) => {
  const keys = kWalk(0, 4, { T: 0.36, L: 0.6, base: add(POCKET, { twist: 0.12, lean: 0.1, hp: -0.04 }) });
  keys.splice(4, 0, [0.62, add(kAt(keys, 0.62), { hy: -0.16, roll: 0.12, hyw: -0.35, twist: 0.3 }), 'io']);   // leans away from the swinging locker door
  K(k, [V3(-0.35, 4.1, 0), Math.PI / 2 - 0.04], keys, [[[0, 'calm'], [0.5, 'irrit', 0.12], [1.0, 'calm', 0.3]], [1.05], [[0, 0.1, -0.3], [0.45, 0.8, 0], [1.0, 0.1, -0.3]]]);
  students(k); LOCK.rotation.z = -1.1 * EASE.back(clamp((k - 0.38) / 0.3, 0, 1));
  const kx = rig('K', k).hip; camL(k, d, [V3(0.45, kx.y + 3.4, 1.45), V3(-0.3, kx.y, 1.2)], [V3(0.45, kx.y + 3.4, 1.45), V3(-0.3, kx.y, 1.2)], 26);
  over(() => card(k, 'AGE 17', 0.1, 1.15));
});
// ---- s002 (1.40-3.83) low angle at the classroom door: he comes out of the classroom and bumps the door open with his elbow, hands in the pocket;
//      a girl behind him catches the door with her hand
shot(1.4, 3.83, 'school', (k, d) => {
  const base = add(POCKET, { lean: 0.06 });
  const keys = kWalk(0, 5, { T: 0.4, L: 0.58, base });
  // elbow bump: the torso twists so the right elbow leads into the push bar (k 0.3-0.5)
  const bump = (tt, tw, o = {}) => { const p0 = kAt(keys, tt); return [tt, add(p0, Object.assign({ twist: tw, RH: [0.06, -0.02, 1.18], RHc: CURL.fist, poleR: [1.4, -0.9, 0.25] }, o)), 'io']; };   /* forearm folded across the chest, the right elbow out front: it leads into the bar */
  const kk = keys.filter(([tt]) => tt < 0.3 || tt > 0.9).concat([bump(0.4, -0.2), bump(0.52, -0.65), bump(0.58, -0.7, { lean: 0.15 }), bump(0.8, -0.3)]).sort((x, y) => x[0] - y[0]);
  K(k, [V3(2.12, 10.0, 0), Math.PI], kk, [[[0, 'calm'], [0.25, 'focus', 0.15], [0.8, 'calm', 0.3]], [1.4], [[0, 0, -0.3], [0.9, 0.5, -0.2]]]);
  PROP.door.rotation.z = 1.6 * EASE.out(clamp((k - 0.58) / 0.22, 0, 1))   /* opens when his elbow reaches the bar: the elbow leads out through the gap */ - 0.95 * ss((k - 1.2) / 0.45) + 0.8 * EASE.back(clamp((k - 1.75) / 0.2, 0, 1));
  const girl = PROP.kids[0]; girl._c.clear(); girl.home = [V3(2.85, 10.05, 0), Math.PI];   /* in the doorway behind him, not behind the leaf */
  const gw = CK.walkKeys(0.35, 0, 6, { L: 0.5, T: 0.42, base: P0({ LH: [0.05, 0.2, 0.9], LHc: CURL.hold }), arm: 0.6 });
  girl.keys = gw.filter(([tt]) => tt <= 1.55).concat([[1.8, PK(kAt(gw, 1.8), { RH: [0.5, -0.12, 1.12], RHc: CURL.open, RHr: 1.4, twist: -0.1 }), 'out'], [2.43, PK(kAt(gw, 2.4), { RH: [0.52, -0.1, 1.12], RHc: CURL.open, RHr: 1.4 })]]);
  girl.face = [[[0, 'normal, level, dash'], [1.75, 'normal, raised, smile', 0.15]], [0.6, 2.1], [[0, 0, 0], [1.6, 0.3, 0.2]]]; showP(girl, true); CK.pose(girl, k); if (k > 0.36 && k < 0.7) showP(girl, false);   /* out of the inside reverse */
  if (!window.SETDOOR10) { window.SETDOOR10 = []; scene.updateMatrixWorld(true); SETG.school.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'PlaneGeometry' && m !== PROP.doorHole) { const w = m.getWorldPosition(V3()); if (Math.abs(w.x - 1.58) < 0.03 && Math.abs(w.y - 10) < 0.05 && Math.abs(w.z - 1.05) < 0.05) window.SETDOOR10.push(m); } }); }
  window.SETDOOR10.forEach(m => m.visible = false);   /* the set's painted door at (1.58, 10): our hinged leaf replaces it (bodies poked through it) */
  students(k, [2]);   /* no.7 walked through the door */
  if (k > 0.36 && k < 0.7) look(V3(2.35, 11.35, 1.3), V3(1.8, 9.9, 1.1), 20);   /* reverse from inside the classroom: his elbow hits the push bar, the door swings out into the corridor */
  else camL(k, d, [V3(-0.95, 11.9, 0.32), V3(1.3, 9.9, 1.2)], [V3(-0.92, 11.8, 0.3), V3(1.0, 9.6, 1.25)], 19);
});
// ---------------------------------------------------------------- garage staging (shared by s003-s034)
const KSEAT = [V3(0.3, 4.72, 0), Math.PI / 2];            // Kirito on the stool facing the bench (+y)
const BENCH_Z = 0.935;
const hz2 = z => z + 0.25;                                // hand height key for a world height while sitting (hz 0.55)
// Lilia holding the open notebook in front of her chest (hands on its edges), pencil in the right hand
function bookFrame(J, o = {}) { const s = J.s, c = J.hip.clone().add(ap(J.Mc, (o.x ?? 0.27) * s, (o.y ?? 0.03) * s, (o.z ?? 0.38) * s));
  const xa = ap(J.Mc, 0, -1, 0), n = ap(J.Mc, -0.75, 0, 0.66).normalize(); const ya = n.clone().cross(xa).normalize(); return [c, xa, ya, n]; }
function holdBook(o = {}) { return { L: (t, J) => { const [c, xa, ya] = bookFrame(J, o); return [c.clone().addScaledVector(xa, -0.15).addScaledVector(ya, -0.04), 1]; },
  R: (t, J) => { const [c, xa, ya, n] = bookFrame(J, o); const w = o.write ? o.write(t) : null; return [w ? c.clone().addScaledVector(xa, w[0]).addScaledVector(ya, w[1]).addScaledVector(n, 0.05) : c.clone().addScaledVector(xa, 0.16).addScaledVector(ya, -0.07), 1]; } }; }
function placeBook(J, o = {}) { const [c, xa, ya, n] = bookFrame(J, o); BOOK.position.copy(c); BOOK.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa, ya, n)); BOOK.visible = true;
  if (o.pencil !== false) { const pr = LIL.hands.R.palm.position.clone(); PENCIL.position.copy(pr.addScaledVector(n, 0.02)); PENCIL.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa.clone().multiplyScalar(-1).addScaledVector(n, -0.6).normalize(), ya, xa.clone().cross(ya).multiplyScalar(-1))); PENCIL.visible = true; } }
// the right page with the new line written letter by letter
const PAGE_C = document.createElement('canvas'); PAGE_C.width = 512; PAGE_C.height = 700; const PAGE_T = new THREE.CanvasTexture(PAGE_C); PAGE_T.colorSpace = THREE.SRGBColorSpace;
let PAGE_KEY = '';
function writePage(lines, n) { const key = lines.join('|') + n; if (key === PAGE_KEY) return; PAGE_KEY = key; const c = PAGE_C.getContext('2d'), w = 512, h = 700;
  c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(80,120,200,0.45)'; c.lineWidth = 2; for (let y = 70; y < h; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.strokeStyle = 'rgba(220,60,60,0.55)'; c.beginPath(); c.moveTo(52, 0); c.lineTo(52, h); c.stroke(); const r = rng(9);
  c.font = '22px "PB Mono", monospace'; lines.forEach((s2, i) => { const last = i === lines.length - 1; const txt = last ? s2.slice(0, n) : s2; c.save(); c.translate(64 + r() * 4, 94 + i * 30); c.rotate((r() - 0.5) * 0.02);
    c.fillStyle = last ? '#7a1a8a' : '#2a2a5a'; if (last) c.font = 'bold 24px "PB Mono", monospace'; c.fillText(txt, 0, 0); c.restore(); });
  PAGE_T.needsUpdate = true; }
BOOK.userData.pageR.material = toon('#ffffff', '#b8ae98', { map: PAGE_T, rimAmt: 0.2, mid: '#e0d8c4' });
const LIST_OLD = NOTE_LINES.slice(5).map((s2, i) => 'FRI  ' + s2);
// a world-space point on the bench / props helpers
const sitFace = (kw = {}) => add(SIT, kw);

// ---- s003a (3.83-6.70) "You also have a hobby." the garage at night: Lilia walks in and slaps the notebook on the bench
shot(3.83, 6.7, 'garage', (k, d) => {
  const kk = [[0, sitFace({ LH: [0.36, 0.2, hz2(0.97)], RH: [0.4, -0.18, hz2(0.97)], cL: 0.5, cR: 0.5, hp: 0.15 })], [1.75, sitFace({ LH: [0.36, 0.2, hz2(0.97)], RH: [0.4, -0.18, hz2(0.97)], cL: 0.5, cR: 0.5, hp: 0.15 })],
    [1.95, sitFace({ LH: [0.34, 0.2, hz2(0.97)], RH: [0.36, -0.18, hz2(0.99)], lean: 0.02, hp: -0.12, hyw: 0.45, cL: 0.4, cR: 0.4 }), 'out']];
  K(k, KSEAT, kk, [[[0, 'calm'], [1.82, 'shock', 0.06], [2.25, 'calm', 0.3]], [0.6, 2.4], [[0, 0.1, -0.6], [1.5, 0.6, -0.2], [1.85, 0.9, 0.1]]]);
  // Lilia: walks in from the door (4 steps), turns to the bench, slaps the closed notebook down (2 frames), grins
  const walk = CK.walkKeys(0, 0, 6, { L: 0.38, T: 0.253, base: P0({ RH: [0.12, -0.18, 0.98], RHc: CURL.hold }), arm: 0.5 });   /* her stride fits her legs (QA LEG_STRETCH) */
  const end = kAt(walk, 1.52);
  // after the walk the home moves to where her hip arrived (same yaw), so the turn to the bench pivots on the spot instead of swinging her hip around the door
  const H0 = [V3(-1.62, 4.02, 0), 0.735]; LIL.home = H0; LIL.keys = walk; LIL._c.clear(); const Je = CK.rigC(LIL, 1.52), H1 = [H0[0].clone().add(ap(Rz(H0[1]), end.hx * Je.s, end.hy * Je.s, 0)), 0.735];   /* exact hip offset, no idle sway */
  const end1 = PK(end, { hx: 0, hy: 0, LF: [end.LF[0] - end.hx, end.LF[1] - end.hy], RF: [end.RF[0] - end.hx, end.RF[1] - end.hy] });
  const up = PK(end1, { yaw: 0.84, RH: [0.32, -0.22, 1.3], RHc: CURL.hold, twist: -0.15, lean: 0.06, hp: -0.1, RF: [end1.RF[0] + 0.12, end1.RF[1] - 0.05] });
  const hit = PK(up, { RH: [0.46, -0.15, 0.96], lean: 0.22, twist: 0.05, hz: 0.76, hp: 0.15 });
  const lkB = [[0, end1], [1.6, end1], [1.72, up, 'io'], [1.88, PK(up, { RH: [0.34, -0.22, 1.36] }), 'io'], [1.95, hit, 'snap'], [2.3, PK(hit, { lean: 0.12, hz: 0.79, RH: [0.38, -0.2, 0.98], RHc: CURL.open, hp: 0 }), 'out'],
    [2.87, PK(hit, { lean: 0.08, hz: 0.79, RH: [0.3, -0.24, 0.9], RHc: CURL.relax, hp: -0.05, LH: [0.1, 0.22, 0.95], LHc: CURL.hold })]];
  const lk = t2 => t2 < 1.6 ? keyed(walk, t2) : keyed(lkB, t2);
  const J = L(k, t2 => t2 < 1.6 ? H0 : H1, lk, [[[0, 'happy, level, smile'], [1.6, 'normal, raised, smile', 0.15], [2.0, 'happy, raised, smile', 0.1]], [0.9], [[0, 0.5, 0], [1.4, 0.7, -0.3], [2.1, 0.8, 0]]],
    { held: k < 1.95 ? { R: NBC } : {} });
  if (k >= 1.95) { NBC.visible = true; NBC.position.set(-0.12, 5.36, BENCH_Z + 0.008); NBC.quaternion.setFromEuler(new THREE.Euler(0, 0, 0.25)); NBC.rotation.set(0, 0, 0.3); NBC.children[0].rotation.set(0, -Math.PI / 2, 0); }   /* lies flat on the bench */
  else { NBC.children[0].rotation.set(0, 0, Math.PI / 2); }
  void J; PROP.cal.visible = true;
  PROP.bag.position.set(1.6, 5.55, 1.08); camL(k, d, [V3(1.25, 5.86, 1.72), V3(-0.55, 4.35, 0.95)], [V3(1.2, 5.84, 1.7), V3(-0.45, 4.4, 0.98)], 22);
  if (k >= 1.95 && k < 2.15) over(() => { const [x, y] = P2(V3(-0.12, 5.36, 0.96)); g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.lineCap = 'round'; const u = (k - 1.95) / 0.2;
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 8), r0 = 60 + 90 * u, r1 = r0 + 40 * (1 - u); g.globalAlpha = 1 - u; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.6); g.stroke(); } g.restore(); });
  over(() => GARAGE.moths(3.83 + k));
});


// ---- s003b (6.70-8.95) top-down over the workbench: a paper bag HARDWARE, Lilia pulls the Friday items out one by one like a magician
const path = (k, pts) => { if (k <= pts[0][0]) return pts[0][1].clone(); for (let i = 1; i < pts.length; i++) if (k <= pts[i][0]) { const [t0, a] = pts[i - 1], [t1, b] = pts[i]; return a.clone().lerp(b, EASE.io((k - t0) / (t1 - t0))); } return pts[pts.length - 1][1].clone(); };
const ITEMS = {   // world paths of the three items (k local to s003b)
  ball: [[0.12, V3(0.8, 5.46, 1.06)], [0.42, V3(0.62, 5.3, 1.42)], [0.58, V3(0.58, 5.3, 1.44)], [0.8, V3(0.5, 5.25, 1.0)]],
  pane: [[0.82, V3(0.82, 5.5, 0.98)], [1.12, V3(0.85, 5.35, 1.2)], [1.28, V3(0.84, 5.35, 1.22)], [1.5, V3(0.8, 5.4, 0.95)]],   // set down within her reach (QA OVERREACH)
  plank: [[1.52, V3(0.8, 5.45, 1.0)], [1.82, V3(0.95, 5.35, 1.38)], [1.95, V3(0.97, 5.35, 1.4)], [2.2, V3(1.2, 5.35, 0.96)]],   // every item stays within her short arms (QA OVERREACH)
};
function itemsAt(k) { const b = path(k, ITEMS.ball), pn = path(k, ITEMS.pane), pl = path(k, ITEMS.plank);
  PROP.ball.position.copy(b); PROP.ball.visible = k > 0.12; PROP.ball.rotation.set(k * 3, k * 2, 0);
  PROP.pane.position.copy(pn); PROP.pane.visible = k > 0.82; PROP.pane.rotation.set(k < 1.5 ? -0.05 : -0.18, 0, k < 1.5 ? 0.3 * (1 - ss((k - 1.28) / 0.22)) : 0);
  PROP.plank.position.copy(pl); PROP.plank.visible = k > 1.52; PROP.plank.rotation.set(k < 2.2 ? 1.2 * (1 - ss((k - 1.95) / 0.25)) : 0, 0, k < 2.2 ? 0.5 * (1 - ss((k - 1.95) / 0.25)) : 0); }
const LBENCH = [V3(1.02, 4.98, 0), Math.PI / 2 + 0.12];
shot(6.7, 8.95, 'garage', (k, d) => {
  K(k, KSEAT, [[0, sitFace({ LH: [0.36, 0.2, hz2(0.97)], RH: [0.4, -0.18, hz2(0.97)], hp: 0.25, hyw: 0.2 })]], [[[0, 'calm'], [0.5, 'awe', 0.15], [1.4, 'shock', 0.1], [2.0, 'awe', 0.2]], [1.0], [[0, 0.5, -0.5], [0.6, 0.3, -0.3], [1.4, 0.6, -0.4]]]);
  itemsAt(k);
  const carry = (it, a, b) => (t2, J) => { const w = env(t2, a - 0.1, b, 0.12); return [path(t2, ITEMS[it]).add(V3(0, -0.05, 0.06)), w]; };
  const ht = { L: (t2, J) => { const a = carry('ball', 0.12, 0.8)(t2, J), c = carry('plank', 1.52, 2.2)(t2, J); return a[1] > c[1] ? a : c; }, R: carry('pane', 0.82, 1.5) };
  L(k, LBENCH, [[0, P0({ lean: 0.18, hp: 0.25, LH: [0.15, 0.22, 0.95], RH: [0.15, -0.22, 0.95], LHc: CURL.hold, RHc: CURL.hold })]],
    [[[0, 'happy, raised, smile'], [0.5, 'normal, raised, o', 0.1], [0.9, 'happy, level, smile', 0.1]], [1.2], [[0, -0.4, -0.5]]], { ht });
  PROP.cal.visible = true;
  camL(k, d, [V3(0.6, 4.62, 2.45), V3(0.62, 5.42, 0.93)], [V3(0.6, 4.66, 2.38), V3(0.62, 5.42, 0.93)], 23);
  // a magician's sparkle on each reveal
  over(() => { for (const [it, tt] of [['ball', 0.42], ['pane', 1.12], ['plank', 1.82]]) { const u = (k - tt) / 0.35; if (u < 0 || u > 1) continue; const [x, y] = P2(path(tt, ITEMS[it]));
    g.save(); g.globalAlpha = 1 - u; for (let i = 0; i < 6; i++) { const a = i * 1.05 + tt, r = 50 + 70 * u; FXC.star4(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 16 * (1 - u) + 4, '#fff6c8'); } g.restore(); } });
  over(() => GARAGE.moths(6.7 + k));
});
// ---- s003c (8.95-10.40) "You touch it." close: he pulls the left glove off with his teeth (hand up in front of the mouth, fingers up, bite, pull down)
const GC_REST = sitFace({ LH: [0.36, 0.2, hz2(0.97)], RH: [0.4, -0.18, hz2(0.97)], hp: 0.1 });
const GC_BITE = sitFace({ RH: [0.4, -0.18, hz2(0.97)], cL: 0.1, hp: 0.05, prL: 1.3, poleL: [0.2, 1.2, -1.0], hyw: 0.05 });
{ const [m, J] = mouthOf(KSEAT, GC_BITE); const fw = ap(J.Mh, 1, 0, 0); fw.z = 0; fw.normalize(); GC_BITE.LH = toKey(KSEAT, GC_BITE, m.clone().addScaledVector(fw, 0.05).add(V3(0, 0, -0.1)));   /* fingertips reach the teeth */ }
const GC_PULL = add(GC_BITE, { LH: [GC_BITE.LH[0] + 0.06, GC_BITE.LH[1] + 0.12, GC_BITE.LH[2] - 0.2], cL: 0.35, hp: -0.12, hyw: -0.12, prL: 0.8 });
shot(8.95, 10.4, 'garage', (k, d) => {
  const kk = [[0, GC_REST], [0.3, GC_BITE, 'io'], [0.42, add(GC_BITE, { hp: 0.12 })], [0.62, GC_PULL, 'out'], [1.0, add(GC_PULL, { LH: [0.4, 0.26, hz2(1.05)], ixL: 0.3, hp: 0.05, prL: 0.4 }), 'io'], [1.45, add(GC_PULL, { LH: [0.42, 0.24, hz2(1.0)], ixL: 0.6, hp: 0.15, hyw: 0.15, prL: 0.3 }), 'io']];
  const J = K(k, KSEAT, kk, [[[0, 'calm'], [0.32, 'grit', 0.08], [0.95, 'calm', 0.12], [1.1, 'focus', 0.2]], [1.2], [[0, 0.3, -0.4], [0.3, 0.1, -0.5], [1.05, 0.2, -0.6]]], { bareL: k >= 0.55 });
  if (k >= 0.55) { PROP.glove.visible = true; const mo = J.hc.clone().add(ap(J.Mh, R_HEAD * 0.95, 0, -0.1));
    if (k < 0.95) { PROP.glove.position.copy(mo.clone().add(V3(0, 0, -0.075))); PROP.glove.quaternion.setFromRotationMatrix(mul(Rz(KSEAT[1] + 0.2), Ry(Math.PI / 2 + 0.25))); }
    else { const u = clamp((k - 0.95) / 0.3, 0, 1), z = lerp(mo.z - 0.075, BENCH_Z + 0.015, u * u); PROP.glove.position.set(lerp(mo.x, 0.62, u), lerp(mo.y, 5.62, u), z); PROP.glove.quaternion.setFromRotationMatrix(mul(Rz(0.6), Ry((Math.PI / 2 + 0.25) * (1 - u)))); } }
  camL(k, d, [V3(-0.35, 5.62, 1.4), V3(0.28, 4.8, 1.18)], [V3(-0.32, 5.6, 1.38), V3(0.28, 4.8, 1.18)], 28);
  over(() => GARAGE.moths(8.95 + k));
});
// ---- s003d (10.40-12.28) "She writes down what happens." insert: her gloved hand writes "FRI  RUBBER BALL" under a long list
const BOOK_ON = [V3(-0.2, 5.42, BENCH_Z + 0.006), 0.12];
const pageXY = (line, ch) => [0.078 - 0.075 + (64 + ch * 13.6) / 512 * 0.15, 0.1025 - (94 + line * 30 - 7) / 700 * 0.205];
shot(10.4, 12.28, 'garage', (k, d) => {
  BOOK.position.copy(BOOK_ON[0]); BOOK.quaternion.setFromEuler(new THREE.Euler(0, 0, BOOK_ON[1])); BOOK.updateMatrixWorld(true);
  const txt = 'FRI  RUBBER BALL', n = Math.floor(clamp((k - 0.25) / 1.3, 0, 1) * txt.length); writePage(LIST_OLD.concat([txt]), n);
  const [px, py] = pageXY(LIST_OLD.length, n + (Math.sin(k * 40) * 0.3)); const tip = BOOK.localToWorld(V3(px, py, 0.002)).add(V3(0, 0, 0.004 * Math.abs(Math.sin(k * 25))));
  const pd0 = V3(0.1, -0.5, 0.8).normalize();
  const ht = { R: () => [tip.clone().addScaledVector(pd0, 0.075), 1] };
  L(k, [V3(-0.42, 4.98, 0), Math.PI / 2 - 0.1], [[0, P0({ lean: 0.3, hp: 0.4, hz: 0.76, RH: [0.35, -0.1, 1.0], RHc: CURL.fist, RHr: 0.6, LH: [0.3, 0.25, 0.97], LHc: CURL.open, LHr: 1.5 })]],
    [[[0, 'normal, level, dash']], [0.9], [[0, 0, -0.8]]], { ht }); BOOK.visible = true; PENCIL.visible = true;
  { const f = LIL.hands.R.palm.position.clone(), pd = f.clone().sub(tip).normalize(); PENCIL.position.copy(tip.clone().addScaledVector(pd, 0.07)); PENCIL.quaternion.setFromUnitVectors(V3(1, 0, 0), pd.clone().multiplyScalar(-1)); }
  K(k, KSEAT, [[0, sitFace({ LH: [0.36, 0.2, hz2(0.97)], RH: [0.4, -0.18, hz2(0.97)], hp: 0.2, hyw: 0.5 })]], [[[0, 'calm']], [], [[0, 0.8, -0.5]]], { bareL: true });
  PROP.glove.visible = true; PROP.glove.position.set(0.62, 5.62, BENCH_Z + 0.015); PROP.glove.quaternion.setFromRotationMatrix(Rz(0.6));
  { const tp = tip.clone(); look(tp.clone().add(V3(0.2, 0.3, 0.3)), tp.clone().add(V3(-0.02, -0.03, 0.03)), 32); }   /* from across the bench, facing her: glove, pencil and the line being written */
});
// ---- s007 (12.28-14.38) touch_count on the red rubber ball (slow, three ticks), then medium: red matte rubber floods up his arm
const BALL_AT = V3(0.12, 5.3, 1.0), TOUCH_B = BALL_AT.clone().add(V3(-0.32, -0.5, 0.8).normalize().multiplyScalar(0.075));
const KTOUCH = sitFace({ LH: [0.5, 0.18, hz2(1.1)], RH: [0.4, -0.18, hz2(0.97)], cL: 0.85, ixL: 1, prL: 1.3, wfL: 0.55, hp: 0.3, hyw: 0.25, lean: 0.2, poleL: [-0.3, 1, -0.4] });
const KT_KEYS = [[0, KTOUCH], [9, KTOUCH]];
fitTip(KT_KEYS, 0, 'L', KSEAT, TOUCH_B); KT_KEYS[1][1] = Object.assign({}, KT_KEYS[0][1]);
const LBOOK = [V3(-0.62, 4.86, 0), 0.75];
const LREAD = P0({ lean: 0.08, hp: 0.22, hyw: 0.1, LHc: CURL.hold, RHc: CURL.pinch });
shot(12.28, 14.38, 'garage', (k, d) => {
  PROP.ball.visible = true; PROP.ball.position.copy(BALL_AT); PROP.glove.visible = true; PROP.glove.position.set(0.62, 5.62, BENCH_Z + 0.015); PROP.glove.quaternion.setFromRotationMatrix(Rz(0.6));
  const xcu = k < 1.3, rad = k < 1.15 ? 0 : xcu ? 0.16 * ss((k - 1.15) / 0.15) : 0.16 + 2.0 * EASE.io(clamp((k - 1.3) / 0.75, 0, 1));
  K(k, KSEAT, KT_KEYS, [[[0, 'focus'], [1.2, 'shock', 0.06], [1.6, 'awe', 0.2]], [0.3], [[0, 0.4, -0.6], [1.35, 0.6, -0.5], [1.7, 0.2, -0.1]]], { bareL: true, mat: ['rubber', null, rad, 'tipL'], cloth: 0 });
  const J = L(k, LBOOK, [[0, LREAD]], [[[0, 'normal, raised, dash'], [1.4, 'normal, raised, o', 0.1]], [0.5], [[0, 0.6, -0.3]]], { ht: holdBook() }); placeBook(J);
  if (xcu) { camL(k, 1.3, [TOUCH_B.clone().add(V3(-0.42, 0.16, 0.02)), TOUCH_B.clone().add(V3(0.02, -0.03, -0.01))], [TOUCH_B.clone().add(V3(-0.38, 0.14, 0.02)), TOUCH_B.clone().add(V3(0.02, -0.03, -0.01))], 42, 46);
    over(() => FXC.touchCount(k, { t0: 0, at: TOUCH_B, r: 150, ticks: [0.35, 0.75, 1.15], tint: '#ff5a46' })); }
  else { PROP.bag.position.set(1.6, 5.55, 1.08); camL(k - 1.3, 0.8, [V3(1.25, 5.86, 1.62), V3(-0.4, 4.55, 0.98)], [V3(1.2, 5.84, 1.6), V3(-0.35, 4.6, 1.0)], 24); over(() => GARAGE.moths(12.28 + k)); }
});


// ---- s008a (14.38-14.95) close: rubber Kirito wobbles like jelly, cheeks jiggle; delighted
const RUB = ['rubber', null, 60, V3(0, 0, -9)];
shot(14.38, 14.95, 'garage', (k, d) => {
  const kk = [[0, sitFace({ LH: [0.42, 0.24, hz2(1.0)], RH: [0.4, -0.2, hz2(0.97)], hp: -0.05, cL: 0.3 })], [0.57, sitFace({ LH: [0.36, 0.3, hz2(1.08)], RH: [0.36, -0.28, hz2(1.06)], hp: -0.12, cL: 0.1, cR: 0.1 }), 'out']];
  const J = K(k, KSEAT, kk, [[[0, 'awe'], [0.25, 'joy', 0.12]], [], [[0, 0, -0.2], [0.3, -0.3, 0.2]]], { bareL: true, mat: RUB, cloth: 0 });
  const w = Math.sin(k * 26) * Math.exp(-k * 2.2); squash(J.hip, 1 + 0.06 * w, 1 + 0.06 * w, 1 - 0.09 * w);
  KC.o.head.scale.set(1 - 0.05 * w, 1 + 0.07 * Math.sin(k * 31 + 1), 1 + 0.05 * w); KC.o.face.scale.copy(KC.o.head.scale);
  PROP.ball.visible = true; PROP.ball.position.copy(BALL_AT);
  camL(k, d, [V3(-0.05, 5.62, 1.42), V3(0.3, 4.76, 1.2)], [V3(-0.02, 5.58, 1.4), V3(0.3, 4.76, 1.22)], 30);
  over(() => GARAGE.moths(14.38 + k));
});
// ---- s008b (14.95-16.50) wide crane, the driveway at night: he steps off the garage roof, lands flat, BOING up past the gutter, BOING again; Lilia counts the bounces
const FLAT = P({ pitch: Math.PI / 2, air: 1, hz: 0.16, lean: 0, twist: 0, hp: -0.25, LH: [0.75, 0.42, 0.85], RH: [0.75, -0.42, 0.85], cL: 0.1, cR: 0.1, LFa: [0.06, 0.16, -0.84], RFa: [0.06, -0.16, -0.84], idle: 0, poleL: [-1, 1, 0], poleR: [-1, -1, 0] });
const BOUNCE = [[0, 3.0, 0], [0.13, 3.0, 0], [0.47, 0, 1.2], [0.8, 2.75, 1.8], [1.1, 0, 2.4], [1.27, 0.9, 2.7], [1.42, 0, 2.95]];   // lands out on the driveway, clear of the door   // [k, height of the body, distance out from the roof edge]
function bounceAt(k) { let i = 1; while (i < BOUNCE.length - 1 && k > BOUNCE[i][0]) i++; const [t0, z0, y0] = BOUNCE[i - 1], [t1, z1, y1] = BOUNCE[i], u = clamp((k - t0) / (t1 - t0), 0, 1);
  const down = z1 < z0; return [lerp(z0, z1, down ? u * u : 1 - (1 - u) * (1 - u)), lerp(y0, y1, u), i]; }
shot(14.95, 16.5, 'garage', (k, d) => {
  const [z, out] = bounceAt(k), land = BOUNCE.filter(b => b[1] === 0 && b[0] > 0.2).map(b => b[0]);
  const step = k < 0.13, pitch = step ? 0 : Math.PI / 2 * ss((k - 0.13) / 0.25);
  const pose = step ? add(KST, { LF: [0.25 * k / 0.13, 0.12], lean: 0.15 * k / 0.13, LH: [0.25, 0.3, 0.95], RH: [0.15, -0.3, 1.0], cL: 0.2, cR: 0.2 }) : add(FLAT, { pitch, hz: lerp(0.8, 0.16, ss((k - 0.13) / 0.25)), air: ss((k - 0.13) / 0.12) });
  K(k, [V3(0.15, 0.15 - out, z), -Math.PI / 2], [[0, pose]], [[[0, 'joy']], [], []], { bareL: true, mat: RUB, cloth: 0 });
  let sq = 1; for (const tl of land) { const dd = k - tl; if (dd > -0.04 && dd < 0.14) sq = Math.min(sq, 1 - 0.55 * Math.exp(-Math.abs(dd) * 30)); }
  if (sq < 1) squash(V3(0.15, -0.3 - out, 0), 1 + (1 - sq) * 0.5, 1 + (1 - sq) * 0.5, sq);
  // Lilia on the driveway counting on her fingers: 1 on the first landing, 2 on the second
  L(k, [V3(1.7, -2.9, 0), Math.PI / 2 + 0.55], CK.countKeys(P0({ hp: -0.15 }), 'L', [land[0] + 0.08, land[1] + 0.08, 9]), [[[0, 'normal, raised, o'], [land[0], 'happy, raised, smile', 0.1]], [1.3], [[0, -0.2, 0.5], [0.5, -0.4, -0.2]]]);
  const u = EASE.io(clamp(k / d, 0, 1)); look(V3(-3.2, -5.4, lerp(3.6, 1.5, u)), V3(0.3, -1.4, lerp(2.2, 0.8, u)), 24);   /* closer: he is big enough to read */
  // arcs: dotted trail of the body's path (the ghost line), BOING on every landing
  pre(() => { g.save(); g.setLineDash([6, 14]); g.lineWidth = 4; g.strokeStyle = 'rgba(255,230,220,0.55)'; g.beginPath(); for (let kk = 0.13; kk <= k; kk += 0.02) { const [z2, o2] = bounceAt(kk), [x, y] = P2(V3(0.15, -0.3 - o2, z2 + 0.25)); kk < 0.15 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.restore(); });
  over(() => { land.slice(0, 2).forEach((tl, i) => popText(k, { t0: tl, dur: 0.45, text: 'BOING', at: P2(V3(0.15, -0.3 - (i ? 2.4 : 1.2), 1.1)).map((v, j) => j < 2 ? v + (j ? -150 : 160) : v), px: 88, col: '#ff7a5a', ang: i ? 0.12 : -0.1 })); });
});
// ---- s008c (16.50-19.37) medium track: from the workbench his arm stretches across the garage to the light cord; freeze, sticker "×7" (FACT), then the yank: the light goes out
const CORD_AT = V3(-2.25, 1.15, 2.7), KNOB0 = V3(-2.25, 1.15, 1.72);
const STRETCH = sitFace({ RH: [0.4, -0.18, hz2(0.97)], cL: 0.2, hp: -0.15, hyw: 0.9, twist: 0.35, lean: 0.02 });
{ cache.clear(); HOME.K = KSEAT; KEYS.K = [[0, STRETCH]]; const J = rig('K', 0); const dir = KNOB0.clone().sub(J.shL).normalize(); STRETCH.LH = toKey(KSEAT, STRETCH, J.shL.clone().addScaledVector(dir, 0.58)); }
const FRZ = [1.05, 2.55];
const LHAND = ['glL', 'thL', 'th2L', 'gcfL', 'nl0L', 'nl1L', 'nl2L', 'nl3L'].concat([0, 1, 2, 3].flatMap(i => ['f' + i + 'aL', 'f' + i + 'bL']));
shot(16.5, 19.37, 'garage', (k0, d) => {
  const k = k0 < FRZ[0] ? k0 : k0 < FRZ[1] ? FRZ[0] : k0 - (FRZ[1] - FRZ[0]); GARAGE.live(16.5 + k);
  const ext = EASE.out(clamp((k - 0.15) / 0.85, 0, 1)), yank = ss((k - 1.1) / 0.08) * (1 - ss((k - 1.3) / 0.1));
  const J = K(k, KSEAT, [[0, sitFace({ LH: [0.42, 0.24, hz2(1.0)], RH: [0.4, -0.2, hz2(0.97)], cL: 0.3 })], [0.15, STRETCH, 'out']], [[[0, 'calm'], [0.2, 'focus', 0.15], [1.0, 'smug', 0.15]], [0.05], [[0, -0.8, 0.2], [0.3, -1, 0.3]]], { bareL: true, mat: RUB, cloth: 0 });
  // the long rubber arm: the sleeve keeps its length to the elbow, then a thin red tube sags across the room to the cord
  const tgt = KNOB0.clone().add(V3(0.04, 0.05, -0.02 - 0.1 * yank)), W2 = J.wrL.clone().lerp(tgt.clone().sub(tgt.clone().sub(J.shL).normalize().multiplyScalar(0.06)), ext), dl = W2.clone().sub(J.wrL);
  for (const n of LHAND) KC.o[n].position.add(dl); MARK.knuckle.position.add(dl); MARK.freckle.position.add(dl);
  if (ext > 0.02) { const pts = [], e = J.elL; for (let i = 0; i <= 24; i++) { const u = i / 24; const p = e.clone().lerp(W2, u); p.z -= Math.sin(Math.PI * u) * 0.22 * ext * (1 - yank * 0.6); pts.push(p); }
    const [vs, fs] = tubeGeo(pts, 0.05, 12, u => 1 - 0.45 * Math.sin(Math.PI * u) * ext); setGeo(PROP.arm, vs, fs); PROP.arm.visible = true; KC.o.faL.visible = false; KC.o.cuffL.visible = false; }
  PROP.pull.visible = PROP.pullK.visible = true; const kn = KNOB0.clone().add(V3(0, 0, -0.1 * yank)); segPlace(PROP.pull, CORD_AT, kn); PROP.pull.scale.set(2.5, 2.5, CORD_AT.distanceTo(kn) / 0.5); PROP.pullK.position.copy(kn); PROP.pullK.scale.setScalar(2.4);   /* the pull bead reads at this distance: his hand grabs something */
  if (k0 > FRZ[1] + 0.12) { window.BULBL.intensity = 0.0; window.BULB.material.color.set('#3a3020'); }
  const L0 = L(k, LBOOK, [[0, LREAD]], [[[0, 'normal, raised, dash'], [0.4, 'normal, raised, o', 0.1]], [0.2], [[0, -0.6, 0.1], [0.4, -0.9, 0.2]]], { ht: holdBook() }); placeBook(L0);
  const u = EASE.io(clamp((k - 0.05) / 1.0, 0, 1)); look(V3(lerp(1.7, 2.65, u), lerp(3.5, 0.35, u), lerp(1.5, 2.45, u)), V3(lerp(0.2, -0.85, u), lerp(4.75, 3.0, u), lerp(1.2, 1.2, u)), lerp(24, 17, u));
  if (k0 > FRZ[1] + 0.12) pre(() => { g.fillStyle = 'rgba(2,2,10,0.72)'; g.fillRect(0, 0, W, H); });
  else over(() => GARAGE.moths(16.5 + k));
  over(() => FXC.sticker(k0, { t0: FRZ[0], t1: FRZ[1] - 0.05, big: '×7', cap: 'rubber stretches before it snaps', src: 'HAL open archive, natural rubber', at: [W * 0.64, H * 0.3], ang: -0.1, w: 660 }));
  if (k0 >= FRZ[0] && k0 < FRZ[1]) over(() => { g.save(); g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(0, 0, W, H); g.restore(); });
});
// ---- s011 (19.37-21.24) "Your shirt does not." close: the sleeve seam rips at the shoulder and the sleeve slides off the rubber arm; reaction close: Lilia snorts
shot(19.37, 20.4, 'garage', (k, d) => {
  window.BULBL.intensity = 0.0; window.BULB.material.color.set('#3a3020'); pre(() => { g.fillStyle = 'rgba(2,2,10,0.3)'; g.fillRect(0, 0, W, H); });   /* the light stays off after the yank: moonlight only */
  const arm = sitFace({ LH: [0.45, 0.32, hz2(0.97)], RH: [0.4, -0.2, hz2(0.97)], cL: 0.1, prL: 0.2, hp: 0.25, hyw: 0.55, twist: 0.12 });
  const J = K(k, KSEAT, [[0, add(arm, { LH: [0.52, 0.36, hz2(1.05)] })], [0.25, arm, 'out']], [[[0, 'calm'], [0.1, 'shock', 0.06], [0.6, 'oops', 0.15]], [], [[0, -0.2, -0.3], [0.2, 0.7, -0.4], [0.55, 0.9, -0.6]]], { bareL: true, mat: RUB, cloth: 0 });
  const rip = 0.1, sl = clamp((k - rip) / 0.55, 0, 1);
  if (k > rip) { KC.o.uaL.material = SKINM; KC.o.faL.material = SKINM; KC.o.cuffL.visible = false;
    const a = J.shL, b = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), 0.12), dir = b.clone().sub(a), Ls = 0.5, off = EASE.in(sl) * (dir.length() + 0.05);
    const p0 = a.clone().addScaledVector(dir.clone().normalize(), off), p1 = p0.clone().addScaledVector(dir.clone().normalize(), Ls);
    const fall = clamp((k - rip - 0.5) / 0.3, 0, 1); p0.z -= fall * 0.35; p1.z -= fall * 0.35;
    const pts = Array.from({ length: 9 }, (_, i) => p0.clone().lerp(p1, i / 8).add(V3(0, 0, -Math.sin(Math.PI * i / 8) * 0.02 * sl)));
    const [vs, fs] = tubeGeo(pts, 0.066, 14, u => 1.08 - 0.15 * u + 0.05 * Math.sin(u * 20)); setGeo(PROP.sleeve, vs, fs); PROP.sleeve.visible = true; }
  PROP.ball.visible = true; PROP.ball.position.copy(BALL_AT);
  camL(k, d, [V3(-0.75, 5.45, 1.5), V3(0.1, 4.82, 1.18)], [V3(-0.7, 5.42, 1.48), V3(0.1, 4.84, 1.16)], 26);
  over(() => { const dd = k - rip; if (dd < 0 || dd > 0.45) return; const [x, y] = P2(J.shL); g.save(); g.strokeStyle = '#fff4e8'; g.lineWidth = 4; g.globalAlpha = 1 - dd / 0.45;
    for (let i = 0; i < 7; i++) { const an = -2.6 + i * 0.4, r0 = 40 + dd * 260; g.beginPath(); g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); g.lineTo(x + Math.cos(an) * (r0 + 30), y + Math.sin(an) * (r0 + 30)); g.stroke(); } g.restore();
    popText(k, { t0: rip, dur: 0.4, text: 'RRRIP', at: [x - 160, y - 120], px: 80, col: '#e8dcff', ang: -0.15 }); });
  over(() => GARAGE.moths(19.37 + k));
});
shot(20.4, 21.24, 'garage', (k, d) => {
  window.BULBL.intensity = 0.0; window.BULB.material.color.set('#3a3020'); pre(() => { g.fillStyle = 'rgba(2,2,10,0.6)'; g.fillRect(0, 0, W, H); });   /* the light stays off after the yank: moonlight only */
  const lp = P0({ hp: 0.1, hyw: 0.25, lean: 0.1, RH: [0.32, -0.04, 1.3], RHc: CURL.relax, RHr: 1.2, LHc: CURL.hold, poleR: [0.2, -1, -0.8] });
  const J = L(k, LBOOK, [[0, P0({ lean: 0.05, LHc: CURL.hold })], [0.12, lp, 'snap'], [0.84, add(lp, { lean: 0.16, hp: 0.22, hz: 0.77 }), 'io']], [[[0, 'normal, raised, o'], [0.1, 'happy, raised, smile', 0.05]], [], [[0, 0.5, -0.2]]], { ht: { L: holdBook().L } });
  placeBook(J, { pencil: false }); const sh = Math.sin(k * 38) * 0.012 * env(k, 0.12, 0.84); LIL.o.head.position.z += sh; LIL.o.face.position.z += sh;
  const fwd = ap(J.Mh, 1, 0, 0); fwd.z = 0; fwd.normalize(); const hc = J.hc;
  look(hc.clone().addScaledVector(fwd, 1.05).add(V3(0.15, 0, -0.05)), hc.clone().add(V3(0, 0, -0.14)), 30);
  over(() => { if (k > 0.12) popText(k, { t0: 0.12, dur: 0.6, text: 'PFFT', at: P2(hc.clone().addScaledVector(fwd, 0.25).add(V3(0, 0, 0.25))), px: 70, col: '#ffe9a0', ang: 0.12 }); });
});


// ---------------------------------------------------------------- the glass Friday (standing at the bench, the pane upright on it; the calendar on the pegboard behind)
const KGLASS_H = [V3(-0.5, 4.93, 0), Math.PI / 2], PANE_AT = V3(-0.62, 5.36, BENCH_Z), PANE_TOUCH = V3(-0.66, 5.355, 1.22);
const KGT = [[0, add(KST, { LH: [0.42, 0.14, 1.2], cL: 0.85, ixL: 1, prL: 1.45, wfL: 0.1, lean: 0.12, hp: 0.12, hyw: 0.15, poleL: [-0.3, 1, -0.5] })], [9, KST]];
fitTip(KGT, 0, 'L', KGLASS_H, PANE_TOUCH); KGT[1][1] = Object.assign({}, KGT[0][1]);
function paneOn() { PROP.paneStand.visible = true; PROP.paneStand.position.copy(PANE_AT); PROP.pane.visible = true; PROP.pane.position.copy(PANE_AT); PROP.pane.rotation.set(0.0, 0, 0); PROP.cal.position.set(-0.55, 5.965, 1.72); }
function bulbRainbow(cx, cy, r, a) { g.save(); g.globalCompositeOperation = 'screen'; const cols = ['255,60,60', '255,160,40', '255,240,80', '80,255,120', '60,160,255', '160,80,255'];
  cols.forEach((c, i) => { g.strokeStyle = `rgba(${c},${0.55 * a})`; g.lineWidth = r * 0.07; g.beginPath(); g.arc(cx, cy, r * (0.75 + i * 0.07), Math.PI * 1.05, Math.PI * 1.95); g.stroke(); }); g.restore(); }
// refraction: the region behind the glass chest is redrawn magnified and bent
function refract(cx, cy, r, mag) { const c2 = document.createElement('canvas'); c2.width = r * 2; c2.height = r * 2; const x2 = c2.getContext('2d'); x2.drawImage(cv, cx - r / mag, cy - r / mag, 2 * r / mag, 2 * r / mag, 0, 0, 2 * r, 2 * r);
  g.save(); g.beginPath(); g.ellipse(cx, cy, r, r * 1.15, 0, 0, 7); g.clip(); g.globalAlpha = 0.85; g.drawImage(c2, cx - r, cy - r * 1.15, 2 * r, 2.3 * r); g.restore(); }
// ---- s012 (21.24-22.64) touch_count on the pane of glass, then he goes clear from the fingertips up; Lilia leans in
shot(21.24, 22.64, 'garage', (k, d) => {
  paneOn(); const xcu = k < 0.95, rad = k < 0.62 ? 0 : 2.1 * EASE.io(clamp((k - 0.62) / 0.6, 0, 1));   /* the clear runs up from the fingertip before the cut */
  K(k, KGLASS_H, KGT, [[[0, 'focus'], [0.86, 'shock', 0.06], [1.1, 'awe', 0.15]], [], [[0, 0.1, -0.3], [0.9, -0.3, -0.5]]], { bareL: true, mat: ['glass', null, rad, 'tipL'] }); GLASS2D = 0.55 * clamp(rad / 2.1, 0, 1);
  if (xcu) { camL(k, 0.95, [PANE_TOUCH.clone().add(V3(0.46, -0.2, 0.06)), PANE_TOUCH.clone().add(V3(0, -0.09, -0.01))], [PANE_TOUCH.clone().add(V3(0.42, -0.19, 0.06)), PANE_TOUCH.clone().add(V3(0, -0.09, -0.01))], 36, 40);   /* from beside the pane: its lit sheet, the fingertip pressed on it with a flare */
    over(() => { PROP.pane.updateMatrixWorld(true); const up = V3(0, 1, 0).applyQuaternion(PROP.pane.quaternion), a = P2(PANE_TOUCH.clone().addScaledVector(up, 0.5)), b = P2(PANE_TOUCH.clone().addScaledVector(up, -0.5)), [x, y] = P2(PANE_TOUCH);
      void a; void b; g.save(); g.globalCompositeOperation = 'lighter'; softDot(x, y, 70, 'rgba(220,245,255,A)', 0.8); g.restore();   /* a flare where the fingertip meets the glass */
      FXC.touchCount(k, { t0: 0, at: PANE_TOUCH, r: 150, ticks: [0.25, 0.5, 0.75], tint: '#d8f4ff' }); }); }
  else { const J = L(k, [V3(0.45, 4.55, 0), Math.PI - 0.35], [[0, add(LREAD, { lean: 0.1 })], [0.45, add(LREAD, { lean: 0.32, hp: 0.25, hz: 0.76 }), 'out']], [[[0, 'normal, raised, o']], [], [[0, 0.2, 0.1]]], { ht: holdBook() }); placeBook(J);
    camL(k - 0.95, 0.45, [V3(0.75, 6.0, 1.75), V3(-0.25, 4.85, 1.2)], [V3(0.72, 5.98, 1.73), V3(-0.25, 4.85, 1.22)], 22); over(() => GARAGE.moths(21.24 + k)); }
});
// ---- s013 (22.64-25.01) XCU: his clear face, the bulb bent into a rainbow through his cheek | over Lilia's shoulder: the calendar JUNE through his chest, she copies the date
const GLS = ['glass', null, 60, V3(0, 0, -9)];
shot(22.64, 23.62, 'garage', (k, d) => {
  paneOn(); const J = K(k, KGLASS_H, [[0, add(KGT[0][1], { LH: [0.3, 0.2, 0.95], cL: 0.4, ixL: 0, hp: 0.0, hyw: -0.15 })]], [[[0, 'awe'], [0.5, 'smug', 0.25]], [0.7], [[0, 0, 0.2], [0.45, -0.6, 0.2]]], { bareL: true, mat: GLS }); GLASS2D = 0.6; KC.faceMats[0].color.copy(KC.faceBase[0]);   /* XCU: white eyes with black pupils read on clear glass (dark-ink whites read as sunglasses) */
  const bulb = window.BULB.position.clone(), dir = J.hc.clone().sub(bulb).normalize(); const cp = J.hc.clone().addScaledVector(dir, 0.75).add(V3(0.12, 0, 0));
  look(cp.clone().add(V3(-0.04 * k, 0, 0)), J.hc.clone().lerp(bulb, 0.15), 38 + 4 * k);
  over(() => { const [bx, by] = P2(bulb), [hx, hy] = P2(J.hc); bulbRainbow(lerp(bx, hx, 0.4), lerp(by, hy, 0.4), 230, 1); softDot(bx, by, 160, 'rgba(255,220,150,A)', 0.5); });
});
shot(23.62, 25.01, 'garage', (k, d) => {
  paneOn(); const J = K(k, KGLASS_H, [[0, add(KST, { LH: [0.1, 0.24, 0.8], hp: 0.0 })]], [[[0, 'smug']], [0.9], [[0, 0, 0]]], { bareL: true, mat: GLS }); GLASS2D = 0.6;
  const lb = add(LREAD, { hp: 0.15, lean: 0.12 }); const LJ = L(k, [V3(-0.28, 3.95, 0), Math.PI / 2 + 0.08], [[0, lb]], [[[0, 'rage, frown, dash'], [0.8, 'normal, frown, dash', 0.2]], [1.1], [[0, -0.1, 0.4], [0.75, 0.2, -0.7], [1.05, -0.1, 0.4]]],
    { ht: holdBook({ write: t => [0.04 + 0.05 * clamp((t - 0.8) / 0.5, 0, 1), -0.02 + 0.004 * Math.sin(t * 30)] }) }); placeBook(LJ);
  const ch = J.hip.clone().add(V3(0, 0, 0.4)), c0 = V3(0.36, 3.72, 1.18).add(V3(-0.02 * k, 0.03 * k, 0)), dir = ch.clone().sub(c0).normalize(), tw = (5.962 - c0.y) / dir.y;
  PROP.cal.position.copy(c0.clone().addScaledVector(dir, tw)); PROP.cal.position.y = 5.962;
  look(c0, ch.clone().addScaledVector(dir, 0.6), 30);
  pre(() => { const [x, y] = P2(ch), [x2, y2] = P2(ch.clone().add(V3(0.16, 0, 0))); refract(x, y, Math.abs(x2 - x) * 1.05, 1.22); });
});
// ---------------------------------------------------------------- the July driveway: ice
const DRV_K = [V3(0.45, -1.7, 0), 0.15], ICE_AT = V3(1.05, -1.58, 0.13), ICE_TOUCH = V3(0.88, -1.6, 0.27);
const KCROUCH = add(KST, { hz: 0.52, lean: 0.45, hp: 0.15, LF: [0.12, 0.16], RF: [-0.18, -0.14], LH: [0.5, 0.1, 0.55], RH: [0.25, -0.3, 0.6], cL: 0.85, ixL: 1, prL: 1.5, wfL: 0.2, poleL: [-0.2, 1, -0.6] });
const KIC = [[0, KCROUCH], [9, KCROUCH]]; fitTip(KIC, 0, 'L', DRV_K, ICE_TOUCH); KIC[1][1] = Object.assign({}, KIC[0][1]);
const LIE_UP = P({ pitch: -Math.PI / 2, air: 1, hz: 0.2, lean: 0, twist: 0, hp: 0.12, LH: [-0.35, 0.62, 0.95], RH: [-0.35, -0.62, 0.95], cL: 0.2, cR: 0.2, LFa: [0.06, 0.2, -0.84], RFa: [0.06, -0.2, -0.84], idle: 0, poleL: [0, 1, 0.5], poleR: [0, -1, 0.5] });
const LAWN = new THREE.Group(); SETG.sun.add(LAWN);
{ const gT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#5a9a3a'; c.fillRect(0, 0, w, h); const r = rng(4); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${40 + r() * 60},${110 + r() * 70},${30 + r() * 30},0.6)`; c.fillRect(r() * w, r() * h, 2, 4 + r() * 6); } });
  gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(6, 6); const lp = plane(12, 16, tmat(gT, '#2a4a18', { mid: '#4a7a2a' }), V3(9.4, -3, 0.01), V3(0, 0, 1), V3(0, 1, 0)); LAWN.add(lp);
  const spr = cyl(0.05, 0.12, mat('#d8d4dc', '#5a5a60'), [4.6, -2.6, 0.06], 0.003); LAWN.add(spr); LAWN.userData.spr = V3(4.6, -2.6, 0.14);
  const chairM = mat('#2a8ad8', '#0a2a50', { rim: '#d0f0ff' }); PROP.chair = new THREE.Group(); LAWN.add(PROP.chair); PROP.chair.position.set(2.45, -0.75, 0);
  PROP.chair.add(box(0.48, 0.45, 0.04, chairM, [0, 0, 0.44], 0.004)); { const bk = box(0.05, 0.45, 0.5, chairM, [-0.22, 0, 0.7], 0.004); bk.rotation.y = -0.2; PROP.chair.add(bk); }
  for (const [x, y] of [[0.2, 0.2], [0.2, -0.2], [-0.2, 0.2], [-0.2, -0.2]]) PROP.chair.add(box(0.03, 0.03, 0.44, mat('#c8ccd0', '#4a5058'), [x, y, 0.22], 0.002)); }
function sprinkler(k) { const [x, y] = P2(LAWN.userData.spr), a0 = -0.9 + 0.9 * ((k * 1.3) % 2 < 1 ? (k * 1.3) % 1 : 1 - (k * 1.3) % 1); g.save(); g.fillStyle = 'rgba(220,240,255,0.8)';
  for (let i = 0; i < 40; i++) { const u = (i / 40 + k * 1.7) % 1, an = -Math.PI / 2 + a0 * 1.4, vx = Math.cos(an) * 520, vy = Math.sin(an) * 520; g.beginPath(); g.arc(x + vx * u * 0.6, y + vy * u * 0.6 + 900 * u * u * 0.6 * 0.6, 3, 0, 7); g.fill(); } g.restore(); }
function heatShimmer(y0, a) { const c2 = document.createElement('canvas'); c2.width = W; c2.height = H - y0; c2.getContext('2d').drawImage(cv, 0, y0, W, H - y0, 0, 0, W, H - y0);
  g.save(); g.globalAlpha = a; for (let y = 0; y < H - y0; y += 6) g.drawImage(c2, 0, y, W, 6, Math.sin(y * 0.08 + performance.now() * 0) * 3, y0 + y, W, 6); g.restore(); }
// ---- s015 (25.01-26.41) touch_count on a sweating ice block (July, the driveway in the sun) | top-down: he flops on the hot concrete, steam rising, a sprinkler ticking
shot(25.01, 26.41, 'driveway', (k, d) => {
  PROP.ice.visible = true; PROP.ice.position.copy(ICE_AT); const xcu = k < 0.75;
  if (xcu) { K(k, DRV_K, KIC, [[[0, 'focus'], [0.56, 'bliss', 0.1]], [], [[0, 0.3, -0.8]]], { bareL: true, mat: ['ice', null, k < 0.55 ? 0 : 0.5 * (k - 0.55) / 0.2, 'tipL'] });
    camL(k, 0.75, [ICE_TOUCH.clone().add(V3(-0.05, -0.45, 0.12)), ICE_TOUCH.clone().add(V3(0.02, 0, -0.02))], [ICE_TOUCH.clone().add(V3(-0.05, -0.42, 0.11)), ICE_TOUCH.clone().add(V3(0.02, 0, -0.02))], 40);
    over(() => FXC.touchCount(k, { t0: 0, at: ICE_TOUCH, r: 140, ticks: [0.15, 0.33, 0.52], tint: '#e8f8ff' })); steam(k, ICE_AT.clone().add(V3(0, 0, 0.12)), [0.3, 0.2], 6, { size: 0.12, rise: 0.25, op: 0.3 }); }
  else { const u = clamp((k - 0.75) / 0.35, 0, 1), fall = EASE.in(u); K(k, [DRV_K[0].clone().add(V3(-0.2 * fall, 0, 0)), DRV_K[1] + Math.PI], [[0, add(LIE_UP, { pitch: -Math.PI / 2 * fall, hz: lerp(0.8, 0.2, fall), air: fall, LH: [lerp(0.1, -0.35, u), 0.62, lerp(1.2, 0.95, u)], RH: [lerp(0.1, -0.35, u), -0.62, lerp(1.2, 0.95, u)] })]],
      [[[0, 'bliss']], [], []], { bareL: true, mat: ['ice', null, 0.5 + 0.6 * clamp((k - 0.75) / 0.65, 0, 1), 'tipL'] }); if (u >= 1) squash(   /* the ice is still climbing from the hand: his head stays black until the frost insert */DRV_K[0].clone().add(V3(-0.2, 0, 0)), 1.03, 1.03, 0.96);
    const J = L(k, [V3(2.45, -0.75, 0.0), Math.PI + 0.3], [[0, P0({ hz: 0.48, hx: -0.05, lean: -0.05, LF: [0.38, 0.12], RF: [0.36, -0.14], RH: [0.3, -0.12, 1.25], RHc: CURL.hold, LH: [0.2, 0.22, 0.9], LHc: CURL.relax, poleR: [-0.3, -1, -0.6] })]], [[[0, 'happy, level, smile']], [], []]);
    NBC.visible = true; NBC.position.copy(LIL.hands.R.palm.position); NBC.quaternion.setFromEuler(new THREE.Euler(Math.sin(k * 18) * 0.5, 0.2, 0)); void J;
    look(V3(0.6, -3.4, 5.2), V3(0.6, -1.4, 0.0), 24); steam(k, DRV_K[0].clone().add(V3(-0.9, 0, 0.2)), [1.2, 0.4], 12, { size: 0.3, rise: 0.6, op: 0.4 }); over(() => sprinkler(k)); }
});
// ---- s016 (26.41-30.27) insert: frost ferns race over his skin | top-down: blissful ice boy, steam, a dog licking his foot | close: melting into a puddle, "11:00", Lilia sprints in pulling her glove off
const LIE_H = [DRV_K[0].clone().add(V3(-0.2, 0, 0)), DRV_K[1] + Math.PI];
function frostFerns(cx, cy, u, seed) { const r = rng(seed); g.save(); g.strokeStyle = 'rgba(240,252,255,0.9)'; g.lineCap = 'round';
  const fern = (x, y, a, L, dpt) => { if (dpt > 3 || L < 6) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.lineWidth = 4 - dpt; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    for (let i = 1; i < 4; i++) { const px = x + Math.cos(a) * L * i / 4, py = y + Math.sin(a) * L * i / 4; fern(px, py, a + 0.9, L * 0.4, dpt + 1); fern(px, py, a - 0.9, L * 0.4, dpt + 1); } };
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.9 + r() * Math.PI * 0.8; fern(cx, cy, a, 260 * u * (0.6 + r() * 0.6), 0); } g.restore(); }
shot(26.41, 27.36, 'driveway', (k, d) => {
  const J = K(k, LIE_H, [[0, LIE_UP]], [[[0, 'bliss']], [], []], { bareL: true, mat: ['ice', null, 1.1 + 1.2 * EASE.out(clamp(k / 0.9, 0, 1)), 'tipL'] });   /* continues from where the crane left it */
  const tip = kTip('L'); look(tip.clone().add(V3(0.15, -0.5, 0.55)), tip.clone().add(V3(0.25, 0.05, 0.05)), 34);
  over(() => { const [x, y] = P2(tip); frostFerns(x, y, EASE.out(clamp(k / 0.8, 0, 1)), 7); });
});
shot(27.36, 28.76, 'driveway', (k, d) => {
  const J = K(k, LIE_H, [[0, add(LIE_UP, { hp: 0.2 })]], [[[0, 'bliss']], [0.9], [[0, 0, 0.4]]], { bareL: true, mat: ['ice', null, 60, V3(0, 0, -9)] });
  steam(k, J.hip.clone().add(V3(0.2, 0, 0.15)), [1.5, 0.5], 16, { size: 0.35, rise: 0.7, op: 0.45, rate: 0.6 });
  const ft = J.anR.clone(), dv = ft.clone().sub(J.hip); dv.z = 0; dv.normalize(); PROP.dog.visible = true; PROP.dog.position.copy(ft.clone().addScaledVector(dv, 0.5)); PROP.dog.position.z = 0; PROP.dog.rotation.z = Math.atan2(-dv.y, -dv.x); PROP.dogHead.rotation.set(0, 0.25 + 0.12 * Math.sin(k * 14), 0);
  PROP.tongue.scale.set(1 + 0.6 * Math.max(0, Math.sin(k * 14)), 1, 1); PROP.dogTail.rotation.x = Math.sin(k * 20) * 0.6;
  look(J.hip.clone().add(V3(0.6, -0.6, 3.6)), J.hip.clone().add(V3(0.5, 0, 0)), 30); over(() => sprinkler(k));
});
shot(28.76, 30.27, 'driveway', (k, d) => {
  const m = EASE.io(clamp(k / 1.3, 0, 1)); const J = K(k, LIE_H, [[0, add(LIE_UP, { hp: 0.25 })]], [[[0, 'bliss'], [0.7, 'oops', 0.2]], [], [[0, 0, 0.3], [0.8, 0.8, 0]]], { bareL: true, mat: ['ice', null, 60, V3(0, 0, -9)] });
  squash(V3(J.hip.x, J.hip.y, 0), 1 + 0.25 * m, 1 + 0.25 * m, 1 - 0.55 * m);
  PROP.puddle.visible = true; PROP.puddle.position.set(J.hip.x + 0.5, J.hip.y, 0.012); PROP.puddle.scale.set(0.6 + 0.9 * m, 0.45 + 0.5 * m, 1);
  steam(k, J.hip.clone().add(V3(0.3, 0, 0.1)), [1.3, 0.5], 18, { size: 0.35, rise: 0.6, op: 0.5 });
  // Lilia sprints in from the lawn pulling her right glove off
  const run = CK.walkKeys(0.35, 0, 3, { L: 0.8, T: 0.2, base: P0({ lean: 0.25, LH: [0.3, 0.05, 1.05], LHc: CURL.pinch, RH: [0.3, -0.12, 1.0], RHc: CURL.open }), arm: 0 });
  { const e = run[run.length - 1]; run.push([e[0] + 0.3, P0({ hx: e[1].hx, LF: e[1].LF, RF: e[1].RF, hz: 0.72, lean: 0.35, hp: 0.3, LH: [0.3, 0.05, 1.0], LHc: CURL.pinch, RH: [0.3, -0.12, 0.95], RHc: CURL.open }), 'out']); }   /* she stops at the puddle's edge beside his shoulder and drops to a crouch (no running through him) */
  L(k, [V3(2.9, -0.1, 0), Math.PI + 0.75], run, [[[0, 'normal, raised, o']], [], [[0, 0, 0]]], { bareR: k > 0.9 });
  look(J.hc.clone().add(V3(1.4, -1.3, 0.9)), J.hc.clone().add(V3(0.5, 0, -0.1)), 26);
  over(() => popText(k, { t0: 0.2, dur: 1.2, text: '11:00', at: [W * 0.27, H * 0.24], px: 130, col: '#c8f0ff', ang: -0.08 }));
});
// ---------------------------------------------------------------- the lake: wood
const JET = V3(-0.15, 2.6, 0.605), JPL_AT = V3(-0.45, 2.95, 0.63), JPL_TOUCH = V3(-0.32, 2.92, 0.655);
const KJ = [[0, add(KST, { hz: 0.4, lean: 0.85, hp: 0.3, LF: [0.12, 0.16], RF: [-0.2, -0.14], LH: [0.45, 0.16, 0.55], RH: [0.2, -0.3, 0.62], cL: 0.85, ixL: 1, prL: 1.5, wfL: 0.2, poleL: [-0.2, 1, -0.6] })], [9, KST]];
const JH = [JET, Math.PI / 2 + 0.4]; fitTip(KJ, 0, 'L', JH, JPL_TOUCH); KJ[1][1] = Object.assign({}, KJ[0][1]);
const FLOAT_H = [V3(-2.1, 3.1, -0.08), Math.PI / 2 - 0.4];
const LJET = [V3(-0.62, 0.9, 0.605), Math.PI - 0.25];
const LSIT_J = P0({ hz: 0.12, hx: -0.12, lean: 0.12, LF: [0.38, 0.13], RF: [0.36, -0.13], LFz: -0.5, RFz: -0.52, LH: [0.2, 0.2, 0.75], RH: [0.25, -0.18, 0.8], LHc: CURL.hold, RHc: CURL.pinch });
// ---- s019 (30.27-31.67) wide: touch_count on a plank on the jetty, then he tips stiffly into the lake and floats face up
shot(30.27, 31.67, 'lake', (k, d) => {
  PROP.jplank.visible = true; PROP.jplank.position.copy(JPL_AT); PROP.jplank.rotation.z = 0.3;
  const flood = k < 0.6 ? 0 : 2.1 * EASE.io(clamp((k - 0.6) / 0.3, 0, 1));
  if (k < 0.85) K(k, JH, KJ, [[[0, 'focus'], [0.62, 'shock', 0.06]], [], [[0, 0.3, -0.8]]], { bareL: true, mat: ['wood', null, flood, 'tipL'] });
  else { const u = clamp((k - 0.85) / 0.4, 0, 1), f = EASE.in(u); const H0 = JET.clone().lerp(FLOAT_H[0], f); H0.z = lerp(JET.z, -0.08, f) + Math.sin(Math.PI * u) * 0.45;   /* hops clear of the deck edge (x -0.95) */
    K(k, [H0, lerp(JH[1], FLOAT_H[1], f)], [[0, add(KST, { pitch: -Math.PI / 2 * f, air: f, LH: [0.02, 0.22, 0.45], RH: [0.02, -0.22, 0.45] })]]   /* stiff as a plank: straight legs, arms at the sides */, [[[0, 'shock']], [], []], { bareL: true, mat: ['wood', null, 60, V3(0, 0, -9)] }); }
  const LJ = L(k, LJET, [[0, LSIT_J]], [[[0, 'normal, level, dash'], [0.9, 'normal, raised, o', 0.1]], [0.4], [[0, 0.6, -0.3]]], { ht: holdBook({ x: 0.3, z: 0.3 }) }); placeBook(LJ, { x: 0.3, z: 0.3 });
  if (k < 0.6) look(V3(-1.05 + 0.05 * k, 4.3, 1.75), JPL_TOUCH.clone().add(V3(0.12, -0.12, 0.42)), 24);   /* first, in front of him on the deck: his bare fingertips on the plank inside the ring, his face */
  else { const u = EASE.io(clamp(k / 1.2, 0, 1)); look(V3(lerp(-3.9, -4.1, u), lerp(0.4, 0.5, u), lerp(1.3, 1.2, u)), V3(lerp(-0.7, -1.1, u), 2.85, 0.75), 21); }   /* then from the water: he falls toward us, whole body in frame */
  if (k < 0.85) over(() => FXC.touchCount(k, { t0: 0, at: JPL_TOUCH, r: 90, ticks: [0.15, 0.35, 0.55], tint: '#e8c090' }));
  if (k > 1.25) over(() => { const [x, y] = P2(FLOAT_H[0]), u = (k - 1.25) / 0.3;   /* the splash starts when he hits the water */ g.save(); g.fillStyle = `rgba(240,250,255,${0.9 * (1 - u)})`; for (let i = 0; i < 16; i++) { const a = -Math.PI * (i / 15), r = 40 + 160 * u; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9 - 60 * u, 9 * (1 - u) + 3, 0, 7); g.fill(); } g.restore(); });
  over(() => LAKE.glitter(30.27 + k));
});
// ---- s020 (31.67-35.02) insert: wood grain and a knot spread over his cheek | top-down from high: a tiny stiff wooden boy drifting in the glitter | close: a duck lands on his chest, turns twice, settles; his eyes slide to it
const WOOD = ['wood', null, 60, V3(0, 0, -9)];
const FLOAT = add(LIE_UP, { hz: 0.08, hp: 0.05, LH: [-0.2, 0.35, 0.85], RH: [-0.2, -0.35, 0.85], LFa: [0.06, 0.1, -0.84], RFa: [0.06, -0.1, -0.84] });
const bob = k => V3(0, 0, 0.015 * Math.sin(k * 2.4));
shot(31.67, 32.4, 'lake', (k, d) => {
  const J = K(k, [FLOAT_H[0].clone().add(bob(k)), FLOAT_H[1]], [[0, FLOAT]], [[[0, 'shock'], [0.4, 'calm', 0.3]], [], [[0, 0, 0.5]]], { bareL: true, mat: ['wood', null, 0.15 + 0.4 * EASE.out(clamp(k / 0.6, 0, 1)), J0 => 0] });
  void J;
});
SH.pop();   // (the cheek flood needs its own origin: rebuilt below)
shot(31.67, 32.4, 'lake', (k, d) => {
  cache.clear(); HOME.K = [FLOAT_H[0].clone().add(bob(k)), FLOAT_H[1]]; KEYS.K = [[0, FLOAT]]; const J0 = rig('K', k); const cheek = J0.hc.clone().add(ap(J0.Mh, R_HEAD * 0.5, -R_HEAD * 0.75, 0));
  const J = K(k, HOME.K, [[0, FLOAT]], [[[0, 'shock'], [0.45, 'calm', 0.25]], [], [[0, 0, 0.5]]], { bareL: true, mat: ['wood', 'wood', 0.02 + 0.45 * EASE.out(clamp(k / 0.6, 0, 1)), cheek] });
  look(J.hc.clone().add(ap(J.Mh, 0.75, -0.2, 0.0)).add(V3(0, 0, 0.1)), J.hc, 34); over(() => LAKE.glitter(31.67 + k));
});
shot(32.4, 33.3, 'lake', (k, d) => {
  const drift = V3(0.18 * k, 0.1 * k, 0); K(k, [FLOAT_H[0].clone().add(drift).add(bob(k)), FLOAT_H[1] + 0.05 * k], [[0, FLOAT]], [[[0, 'calm']], [], []], { bareL: true, mat: WOOD });
  look(V3(-2.6, 1.2, 14), FLOAT_H[0].clone().add(V3(-0.3, 0.6, 0)), 28); over(() => LAKE.glitter(32.4 + k));
  over(() => { const [x, y] = P2(FLOAT_H[0].clone().add(drift)); g.save(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = 60 + ((k * 40 + i * 50) % 150); g.globalAlpha = 1 - r / 210; g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0.3, 0, 7); g.stroke(); } g.restore(); });
});
shot(33.3, 35.02, 'lake', (k, d) => {
  const J = K(k, [FLOAT_H[0].clone().add(bob(k)), FLOAT_H[1]], [[0, FLOAT]], [[[0, 'calm'], [0.55, 'sadK', 0.2]], [1.4], [[0, 0, 0.5], [0.55, 0.2, -0.3], [0.62, 0.5, -0.7]]], { bareL: true, mat: WOOD });
  const chest = J.hip.clone().add(ap(J.Mc, 0.13, 0, 0.3)); const land = 0.45, fl = clamp(k / land, 0, 1);
  PROP.duck.visible = true; const from = chest.clone().add(V3(-1.2, 0.8, 1.2)); PROP.duck.position.copy(from.lerp(chest, EASE.out(fl))); PROP.duck.position.z += Math.sin(Math.PI * fl) * 0.15;
  const turn = k < land ? 0 : k < land + 0.7 ? (k - land) / 0.7 * Math.PI * 2 * 1.0 : Math.PI * 2; PROP.duck.rotation.set(0, 0, -0.6 + turn);
  const flap = k < land + 0.15 ? Math.sin(k * 40) * 0.9 : 0; PROP['wing1'].rotation.x = 0.2 + flap; PROP['wing-1'].rotation.x = -0.2 - flap;
  if (k > land + 0.7) { PROP.duck.position.z -= 0.03 * ss((k - land - 0.7) / 0.3); PROP.duckHead.rotation.y = 0.3; }
  const LJ = L(k, LJET, [[0, add(LSIT_J, { hp: -0.05, lean: 0.0 })]], [[[0, 'happy, raised, smile']], [], []], { ht: holdBook({ x: 0.3, z: 0.3 }) }); placeBook(LJ, { x: 0.3, z: 0.3 });
  look(J.hc.clone().add(V3(0.55, -1.05, 0.75)), chest.clone().lerp(J.hc, 0.45), 30); over(() => LAKE.glitter(33.3 + k));
  over(() => { if (k > land && k < land + 0.4) popText(k, { t0: land, dur: 0.35, text: 'QUACK', at: P2(chest.clone().add(V3(0, 0, 0.45))), px: 60, col: '#ffe08a' }); });
});


// ---- s023 (35.02-38.62) school: he sits alone on a bench by the lockers in hoodie and gloves; kids in T-shirts fan themselves; slow push in
const SB_H = [V3(-1.08, 18.6, 0), 0.0];
const SITB = P({ cL: 0.55, cR: 0.55, hz: 0.53, hx: -0.04, lean: 0.18, twist: 0, hp: 0.22, LF: [0.38, 0.13], RF: [0.36, -0.14], LH: [0.34, 0.12, hz2(0.58)], RH: [0.34, -0.12, hz2(0.58)], poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
function fanKid(i, x, y, yaw, sitting, k, ph) { const ch = PROP.kids[i]; ch._c.clear(); ch.home = [V3(x, y, 0), yaw];
  const f = Math.sin(k * 14 + ph) * 0.06; const base = sitting ? P0({ hz: 0.52, hx: -0.04, lean: 0.12, LF: [0.38, 0.12], RF: [0.36, -0.12] }) : P0({ lean: 0.04 });
  ch.keys = [[0, PK(base, { RH: [0.28, -0.02 + f, 1.38], RHc: CURL.open, RHr: 1.4 + f * 4, RHf: f * 3, LH: [0.1, 0.22, sitting ? 0.62 : 0.72], hp: -0.1 })]];
  ch.face = [[[0, 'normal, sad, o']], [0.9 + i * 0.2], [[0, 0.2, 0.3]]]; showP(ch, true); CK.pose(ch, k); }
shot(35.02, 38.62, 'school', (k, d) => {
  K(k, SB_H, [[0, SITB]], [[[0, 'sadK']], [1.2, 2.9], [[0, 0.2, -0.6], [1.5, 0.6, -0.4], [2.4, 0.1, -0.7]]]);
  fanKid(1, -0.4, 20.0, -Math.PI / 2, false, k, 0); fanKid(4, 1.05, 19.2, Math.PI, false, k, 2); fanKid(5, 0.35, 20.6, Math.PI + 0.3, false, k, 4); students(k, [0, 2]);
  camL(k, d, [V3(0.95, 16.0, 1.35), V3(-0.95, 18.75, 1.05)], [V3(0.45, 17.2, 1.25), V3(-1.0, 18.65, 1.15)], 26, 32);
  pre(() => { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(W, 0, W * 0.3, H); gr.addColorStop(0, 'rgba(255,230,170,0.35)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); });
});
// ---- s024 (38.62-41.82) "Nobody knows you spent last Friday as a radiator." cast-iron Kirito as the garage heater; Lilia warms her gloved hands on him, socks drying on his shoulder
const CRATE = box(0.45, 0.35, 0.4, mat('#9a6a3a', '#3a2410', { mid: '#6a4424' }), [-0.42, 4.48, 0.2], 0.004); SETG.garage.add(CRATE); CRATE.visible = false;
shot(38.62, 41.82, 'garage', (k, d) => {
  CRATE.visible = true; CRATE.position.set(-0.42, 4.48, 0.2);
  const J = K(k, [KSEAT[0], KSEAT[1] + 0.25], [[0, sitFace({ LH: [0.32, 0.22, hz2(0.62)], RH: [0.32, -0.22, hz2(0.62)], hp: 0.08, cL: 0.5, cR: 0.5 })]], [[[0, 'bliss']], [2.2], [[0, -0.6, -0.2]]], { bareL: true, bareR: true, mat: ['iron', null, 60, V3(0, 0, -9)] });
  const wh = J.hip.clone().add(V3(0, 0, 0.3));
  L(k, [V3(-0.42, 4.48, 0.4), 0.75], [[0, P0({ hz: 0.12, hx: -0.06, lean: 0.25, LF: [0.38, 0.13], RF: [0.36, -0.13], LFz: -0.38, RFz: -0.38, hp: 0.12, LH: [0.42, 0.12, 1.12 + 0.01 * Math.sin(k * 3)], RH: [0.42, -0.08, 1.14], LHc: CURL.open, RHc: CURL.open, LHr: -1.3, RHr: 1.3 })]], [[[0, "happy, level, smile"]], [1.6], []], { ht: { L: () => [J.shL.clone().lerp(J.elL, 0.3).add(V3(-0.05, 0.0, 0.05 + 0.012 * Math.sin(k * 6))), 1], R: () => [J.shL.clone().lerp(J.elL, 0.62).add(V3(-0.05, 0.0, 0.03 - 0.012 * Math.sin(k * 6))), 1] } });   /* her gloved palms flat on his warm iron arm, rubbing a little */
  PROP.socks.visible = true; PROP.socks.position.copy(J.shL.clone().add(V3(0, 0, 0.035))); PROP.socks.rotation.z = KSEAT[1];
  steam(k, J.shL.clone().add(V3(0, 0, 0.0)), [0.15, 0.15], 8, { size: 0.12, rise: 0.4, op: 0.35, rate: 0.7 });
  PROP.ball.visible = false; camL(k, d, [V3(-0.3, 5.75, 1.55), V3(-0.05, 4.6, 0.95)], [V3(-0.27, 5.68, 1.52), V3(-0.05, 4.6, 0.96)], 26);   // 3/4 front across the bench
  pre(() => { const [x, y] = P2(J.hc.clone().add(V3(0, 0, 0.3))); const c2 = document.createElement('canvas'); c2.width = 520; c2.height = 380; c2.getContext('2d').drawImage(cv, x - 260, y - 300, 520, 380, 0, 0, 520, 380);
    g.save(); for (let yy = 0; yy < 380; yy += 4) g.drawImage(c2, 0, yy, 520, 4, x - 260 + Math.sin(yy * 0.09 + k * 9) * 4 * (1 - yy / 380), y - 300 + yy, 520, 4); g.restore(); });
  over(() => { GARAGE.moths(38.62 + k); const [x, y] = P2(J.hc.clone().add(V3(0, 0, 0.05))); g.save(); g.lineCap = 'round'; g.lineWidth = 5;   /* heat rising off the iron head: wavy shimmer strokes */
    for (let i = 0; i < 5; i++) { const ph = ((k * 0.8 + i * 0.2) % 1); g.strokeStyle = `rgba(255,220,180,${0.55 * Math.sin(ph * Math.PI)})`; g.beginPath(); for (let t = 0; t <= 12; t++) { const yy = y + 80 - ph * 200 - t * 10, xx = x + [-400, -340, 340, 400, 460][i] + Math.sin(t * 0.9 + k * 7 + i) * 10; g[t ? 'lineTo' : 'moveTo'](xx, yy); } g.stroke(); } g.restore(); });
});
// ---- s025 (41.82-43.92) montage of returns: joined right hands, the yellow ring fills, skin floods back from her hand; rubber, glass, ice, wood in turn
const HOLD_AT = V3(0.72, 4.8, 0.92);   /* his right hand held out to his side at waist height, she stands there facing him */   // within his reach (the ring and the flood sit on the real clasp)
const KHOLD = sitFace({ LH: [0.32, 0.22, hz2(0.97)], RH: [0.4, -0.3, hz2(1.0)], cR: 0.12, prR: 1.6, hp: 0.15, hyw: -0.4, twist: -0.1 });   /* his right hand open, palm up: her bare hand lies in it */
{ cache.clear(); HOME.K = KSEAT; KEYS.K = [[0, KHOLD]]; KHOLD.RH = toKey(KSEAT, KHOLD, HOLD_AT.clone().add(V3(-0.07, -0.02, 0))); }
const CLASPL = new THREE.PointLight(0xfff0d0, 3.0, 0.9, 2); CLASPL.visible = false; scene.add(CLASPL);   // key light on the joined hands
const RET = [['rubber', 0], ['glass', 0.5], ['ice', 1.0], ['wood', 1.5]];
shot(41.82, 43.92, 'garage', (k, d) => {
  const i = Math.min(3, Math.floor(k / 0.525)), kk = k - i * 0.525, [m] = RET[i];
  const J = K(k, KSEAT, [[0, KHOLD]], [[[0, 'calm']], [], [[0, 0.6, -0.4]]], { bareL: true, bareR: true, mat: ['skin', m, 2.1 * EASE.out(clamp((kk - 0.28) / 0.24, 0, 1)), HOLD_AT] });
  L(k, [V3(1.1, 4.92, 0), Math.PI + 0.25], [[0, P0({ lean: 0.12, hp: 0.3, RHc: CURL.hold })]], [[[0, 'normal, level, dash']], [], [[0, 0, -0.5]]], { bareR: true });
  LIL.ht = {}; CK.fit(LIL, 'R', k, KC.o.glR.position.clone().add(V3(0.0, 0.0, 0.045)), CK.palmAt(LIL, 'R'), 1, 5);   /* her bare palm laid in his open palm (the whole arm fitted, no detached hand) */   /* her bare hand cupped over the back of his fist, in silhouette from over the bench */   /* her hand lies over his (not inside it) */
  const marks = [MARK.freckle.position, KC.o.nl0L.position, MARK.knuckle.position, J.elL];
  const c = HOLD_AT.clone().lerp(i === 3 ? J.hc : marks[i], 0.25 * clamp(kk / 0.5, 0, 1));
  const HP = KC.o.glR.position.clone(); CRATE.visible = false; look(HP.clone().add(V3(0.5, 0.4, 0.38)), HP.clone().add(V3(0.0, 0.0, 0.02)), 28);   /* from over the bench: his sleeve, her sleeve, the clasp, his material hand flooding back to black */   /* low and to the side: his purple sleeve in from the left, her yellow sleeve from the right, the clasp in the middle */   /* side-on, perpendicular to the line between them: two arms meeting in a clasp */   /* tight on the real clasp */
  CLASPL.position.copy(HOLD_AT.clone().add(V3(0.15, -0.25, 0.25))); CLASPL.visible = true; POST.push(() => { CLASPL.visible = false; });
  over(() => FXC.touchCount(kk, { t0: 0, at: HP, r: 120, color: 'yellow', ticks: [0.07, 0.17, 0.27], pace: 'snap', tint: '#fff2b8' }));
  // ghost of the previous material on the frame edge (time-lapse look)
  pre(() => { g.save(); g.globalAlpha = 0.18 * (1 - kk / 0.525); g.fillStyle = ['#e0503e', '#a8e2ee', '#d2eefc', '#c48a52'][i]; g.fillRect(0, 0, W, H); g.restore(); });
});
// ---- s026 (43.92-50.38) the marks: he turns his left hand under the bulb | glass nail with the filament in it | the rubber knuckle squeaks | the bark patch on the elbow grows moss in the rain
shot(43.92, 44.55, 'garage', (k, d) => {
  const up = sitFace({ LH: [0.46, 0.14, hz2(1.08)], RH: [0.36, -0.2, hz2(0.97)], cL: 0.25, hp: 0.1, hyw: 0.1 });   // the hand at chest height, his face clear
  const J = K(k, KSEAT, [[0, add(up, { prL: 0 })], [0.6, add(up, { prL: 2.6 }), 'io']], [[[0, 'sadK']], [], [[0, 0.3, 0.1]]], { bareL: true });
  look(J.hc.clone().add(V3(-0.55, 0.85, 0.05)), J.wrL.clone().lerp(J.hc, 0.4), 32); over(() => GARAGE.moths(43.92 + k));
});
const NAILPOSE = sitFace({ LH: [0.4, 0.1, hz2(1.18)], RH: [0.36, -0.2, hz2(0.97)], cL: 0.35, ixL: 1, prL: 2.4, hp: 0.2 });
shot(44.55, 45.6, 'garage', (k, d) => {
  K(k, KSEAT, [[0, NAILPOSE]], [[[0, 'sadK']], [], []], { bareL: true }); const n = KC.o.nl0L, nz = V3(0, 0, 1).applyQuaternion(n.quaternion), fx = V3(1, 0, 0).applyQuaternion(n.quaternion);
  look(n.position.clone().addScaledVector(nz, 0.32).addScaledVector(fx, -0.06).add(V3(0, 0, 0.04)), n.position.clone().addScaledVector(fx, -0.03), 40 + 4 * k);   /* the whole index finger, nail up, the bulb glow behind */
  KNL.visible = true; KNL.position.copy(n.position).addScaledVector(nz, 0.15).add(V3(0, 0, 0.12)); POST.push(() => { KNL.visible = false; });
  pre(() => { const [x, y] = P2(n.position.clone().addScaledVector(nz, -0.3)); g.save(); g.globalCompositeOperation = 'lighter'; softDot(x, y, 320, 'rgba(255,200,120,A)', 0.5); g.restore(); });   /* the bulb's glow behind the finger */
  over(() => { const [x, y] = P2(n.position), [xa, ya] = P2(n.position.clone().addScaledVector(fx, 0.011)), r = Math.max(26, Math.hypot(xa - x, ya - y)), an = Math.atan2(ya - y, xa - x);
    g.save(); g.translate(x, y); g.rotate(an); g.globalCompositeOperation = 'lighter'; softDot(0, 0, r * 2.2, 'rgba(255,210,140,A)', 0.5); g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(230,250,255,0.95)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-r, -r * 0.62); g.lineTo(r * 0.55, -r * 0.62); g.quadraticCurveTo(r * 1.05, 0, r * 0.55, r * 0.62); g.lineTo(-r, r * 0.62); g.stroke();   /* the nail's edge: a rounded plate */
    g.strokeStyle = 'rgba(255,236,170,1)'; g.shadowColor = '#ffb040'; g.shadowBlur = 12; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16; g.lineTo(-r * 0.7 + u * r * 1.3, r * 0.22 * Math.sin(u * Math.PI * 5)); } g.stroke(); g.restore(); });   /* the filament seen through it */
});
const KNL = new THREE.PointLight(0xfff0d8, 2.5, 0.6, 2); KNL.visible = false; scene.add(KNL);   // key light on the rubber knuckle (s026c)
shot(45.6, 47.5, 'garage', (k, d) => {
  const sq = (u) => add(NAILPOSE, { LH: [0.45, 0.38, hz2(1.05)], cL: 0.15 + 0.5 * Math.max(0, Math.sin(u)), ixL: 0, prL: 0.4 });   /* hand out to his side, back of the hand up and away from his head */
  K(k, KSEAT, [[0, sq(0)], [0.35, sq(Math.PI / 2), 'io'], [0.65, sq(0), 'io'], [1.0, sq(Math.PI / 2), 'io'], [1.35, sq(0), 'io']], [[[0, 'sadK']], [], []], { bareL: true });
  const kn = MARK.knuckle.position.clone(), bz = V3(0, 0, 1).applyQuaternion(KC.o.glL.quaternion);
  MARK.knuckle.position.addScaledVector(bz, 0.006); kn.copy(MARK.knuckle.position);   /* the rubber cap on the back of the ring finger, the fingers nearly open so the curl doesn't hide it */
  { const hx = V3(1, 0, 0).applyQuaternion(KC.o.glL.quaternion), sd = bz.clone().cross(hx).normalize(); look(kn.clone().addScaledVector(bz, 0.3).addScaledVector(sd, -0.2).addScaledVector(hx, 0.08), kn, 34); }
  MARK.knuckle.scale.setScalar(2.2); KNL.visible = true; KNL.position.copy(kn).addScaledVector(bz, 0.18).add(V3(0, 0, 0.1)); POST.push(() => { KNL.visible = false; });
  over(() => { for (const tt of [0.35, 1.0]) popText(k, { t0: tt, dur: 0.4, text: 'squeak', at: P2(kn.clone().add(V3(0, 0, 0.09))), px: 58, col: '#ffd0c4', ang: -0.2 }); });
});
// the elbow out under the half-open door, in the rain
const DOOR_H = [V3(0.35, 0.6, 0), -Math.PI / 2 + 0.6];
function rain(k, n = 160, a = 0.55) { const r = rng(Math.floor(k * 30) % 7 + 3); g.save(); g.strokeStyle = `rgba(200,215,255,${a})`; g.lineWidth = 2;
  for (let i = 0; i < n; i++) { const x = r() * W, y = ((r() * H + k * 2600) % (H + 200)) - 100; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 12, y + 60); g.stroke(); } g.restore(); }
shot(47.5, 50.38, 'garage', (k, d) => {
  const ext = add(KST, { LH: [0.42, 0.32, 1.32], cL: 0.4, prL: 1.0, lean: 0.12, hp: 0.15, hyw: 0.2, poleL: [-0.6, 1.4, -0.2] });
  const J = K(k, DOOR_H, [[0, ext]], [[[0, 'sadK']], [1.6], [[0, 0.3, -0.5]]], { bareL: true, sleevesUp: true });
  const g2 = clamp((k - 0.4) / 2.2, 0, 1), r2 = rng(17), bz = MARK.bark.position, bq = MARK.bark.quaternion;
  KC.marks.moss = g2; kMarks();
  { const dd = J.wrL.clone().sub(J.elL).normalize().multiplyScalar(0.15), mk = KC.marks;   /* the bark sits on the bare forearm below the sleeve roll, moss tufts big enough to read */
    const nb = V3(0, 0, 1).applyQuaternion(mk.parts.bark.quaternion).multiplyScalar(0.012); dd.add(nb); for (const n of ['bark', 'barkRip', 'barkFray']) if (mk.parts[n]) mk.parts[n].position.add(dd);
    if (mk.mossP) mk.mossP.forEach((m, i) => { m.position.add(dd); m.scale.multiplyScalar(1.3); });
    }
  { const nz = V3(0, 0, 1).applyQuaternion(bq), fd = J.wrL.clone().sub(J.elL).normalize(); look(bz.clone().addScaledVector(nz, 0.5).addScaledVector(fd, 0.12).add(V3(0, 0, 0.05)), bz.clone().addScaledVector(fd, -0.03), 40 + 5 * k / d); }   /* from the wrist side: the bark on bare skin, the sleeve roll behind it */
  pre(() => rain(k, 140, 0.45)); over(() => { const [x, y] = P2(bz); g.save(); g.fillStyle = 'rgba(220,235,255,0.9)'; for (let i = 0; i < 4; i++) { const u = ((k * 1.7 + i * 0.27) % 1); g.beginPath(); g.ellipse(x - 40 + i * 30, y - 220 + u * 260, 5, 9, 0, 0, 7); g.fill(); } g.restore(); });
});
// ---- s030 (50.38-57.63) "Lilia keeps the list." the notebook cover | tilt down the packed pages, odometer 147 as she circles it | orbit around him under the swinging bulb, a ring pings on each mark
const DENSE = (() => { const names = ['brass', 'rubber band', 'chalk', 'tinfoil', 'wax', 'cork', 'sponge', 'sandpaper', 'clay', 'copper', 'bubble wrap', 'denim', 'slate', 'felt', 'iron', 'soap', 'marble', 'bamboo', 'velcro', 'pumice', 'lead', 'tin', 'paper', 'leather', 'nylon', 'jelly', 'salt', 'sugar', 'glue', 'brick'];
  return [0, 1].map(pg => texCanvas(512, 700, (c, w, h) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(80,120,200,0.35)'; c.lineWidth = 1; for (let y = 30; y < h; y += 15) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    const r = rng(pg + 5); c.font = '12px "PB Mono", monospace'; for (let col = 0; col < 2; col++) for (let i = 0; i < 44; i++) { const n = pg * 88 + col * 44 + i + 1; if (n > 147) continue; c.fillStyle = n === 147 ? '#7a1a8a' : '#2a2a5a';
      c.fillText(n + '. ' + (n === 147 ? 'wood' : n === 146 ? 'ice' : n === 145 ? 'glass' : n === 144 ? 'rubber ball' : names[(n * 7) % names.length]), 14 + col * 250 + r() * 3, 26 + i * 15.4); } })); })();
const BOOK2 = new THREE.Group(); scene.add(BOOK2); PROP.extra.push(BOOK2);
{ const pm = tx => toon('#ffffff', '#b8ae98', { map: tx, rimAmt: 0.2, mid: '#e0d8c4' }); [-1, 1].forEach((sd, i) => { const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.205), pm(DENSE[i])); p2.position.set(sd * 0.078, 0, 0.004); p2.rotation.y = sd * 0.08; BOOK2.add(p2); });
  BOOK2.add(M(new THREE.BoxGeometry(0.32, 0.215, 0.006), mat('#2a5a8a', '#10243a'), 0.003)); }
shot(50.38, 52.1, 'garage', (k, d) => {
  const J = L(k, [V3(-0.45, 4.85, 0), Math.PI / 2 - 0.2], [[0, P0({ lean: 0.1, hp: 0.25, RH: [0.3, -0.07, 1.1], RHc: CURL.grip, LH: [0.3, 0.07, 1.1], LHc: CURL.grip })], [1.7, P0({ lean: 0.1, hp: 0.3, RH: [0.32, -0.07, 1.12], RHc: CURL.grip, LH: [0.32, 0.07, 1.12], LHc: CURL.grip })]],
    [[[0, 'normal, level, smile']], [0.8], [[0, 0, -0.6]]]);
  NBC.visible = true; const c = LIL.hands.R.palm.position.clone().lerp(LIL.hands.L.palm.position, 0.5).add(V3(0, 0.03, 0.06)); NBC.position.copy(c); NBC.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(-0.1, 0.9, 0.35).normalize()); NBC.rotateZ(Math.PI); NBC.children[0].rotation.set(0, Math.PI / 2, 0); NBC.children[0].position.set(0, 0, 0); PROP.ball.visible = false;   /* the cover face-on to us */
  void J; look(c.clone().add(V3(-0.1, 0.72, 0.3)), c.clone().add(V3(0, 0, 0.14)), 30 + 3 * k); over(() => GARAGE.moths(50.38 + k));
});
shot(52.1, 54.3, 'garage', (k, d) => {
  BOOK2.visible = true; BOOK2.position.set(-0.2, 5.42, BENCH_Z + 0.006); BOOK2.rotation.set(0, 0, 0.0); BOOK2.updateMatrixWorld(true);
  const n147 = BOOK2.localToWorld(V3(0.078 - 0.075 + (14 + 250 + 30) / 512 * 0.15 - 0.0065, 0.1025 - (26 + 14 * 15.4) / 700 * 0.205 - 0.003, 0.004));   /* measured on the frame: the '147.' entry */
  const u = EASE.io(clamp(k / 1.2, 0, 1)); look(V3(-0.2, 5.1, 1.32), V3(-0.2, lerp(5.52, 5.4, u), BENCH_Z), 30);
  const circ = clamp((k - 1.25) / 0.6, 0, 1); const tip = n147.clone().add(V3(0.028 * Math.cos(circ * 6.6), 0.012 * Math.sin(circ * 6.6), 0.003));
  L(k, [V3(0.32, 5.62, 0), Math.PI + 0.25], [[0, P0({ lean: 0.3, hp: 0.4, hz: 0.76, RHc: CURL.pinch, LH: [0.3, 0.25, 0.97], LHc: CURL.open, LHr: 1.5 })]], [[[0, 'normal, level, dash']], [], []], { ht: { R: () => [tip.clone().add(V3(0.11, 0.03, 0.09)), k > 1.0 ? 1 : 0] } });   /* she stands at the right of the bench: her arm comes in from the right edge, the list stays clear */
  if (k > 1.0) { PENCIL.visible = true; const f = LIL.hands.R.palm.position.clone(), pd = f.clone().sub(tip).normalize(); PENCIL.position.copy(tip.clone().addScaledVector(pd, 0.07)); PENCIL.quaternion.setFromUnitVectors(V3(1, 0, 0), pd.clone().multiplyScalar(-1)); }
  over(() => { const [x, y] = P2(n147); if (circ > 0) { g.save(); g.strokeStyle = 'rgba(160,40,180,0.9)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x + 4, y - 2, 56, 22, -0.05, 0, circ * 6.6); g.stroke(); g.restore(); }
    FXC.odometer(k, { t0: 0.25, value: 147, at: [x + 150, y - 140], anchor: [x + 60, y - 10], size: 120, dur: 1.2, hold: 1.0 }); });
});
// orbit: Kirito stands under the swinging bulb, sleeves pushed up, gloves off; a small ring pings on each mark in turn
shot(54.3, 57.63, 'garage', (k, d) => {
  const st = add(KST, { LH: [0.3, 0.3, 0.95], RH: [0.12, -0.25, 0.8], cL: 0.3, prL: 0.6, hp: 0.15, hyw: 0.25 });
  const J = K(k, [V3(0.05, 3.55, 0), Math.PI / 2 + 0.4], [[0, st]], [[[0, 'sadK']], [1.1, 2.6], [[0, 0.4, -0.5], [1.5, 0.2, -0.6]]], { bareL: true, bareR: true, sleevesUp: true });
  const a = 1.15 + k * 0.36, c = J.hip.clone().add(V3(0, 0, 0.45));   /* the orbit runs across his front */ look(c.clone().add(V3(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0.45)), c, 28);
  const pts = [MARK.freckle.position, KC.o.nl0L.position, MARK.knuckle.position, MARK.bark.position];
  over(() => { pts.forEach((p2, i) => { const t0 = 0.5 + i * 0.6, dd = k - t0; if (dd < 0 || dd > 0.5) return; const [x, y] = P2(p2); g.save(); g.globalAlpha = 1 - dd / 0.5; g.strokeStyle = '#c9a8ff'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 18 + dd * 120, 0, 7); g.stroke(); g.restore(); }); GARAGE.moths(54.3 + k); });
});
// ---- s033 (57.63-60.90) school: a boy combs his hair at his locker mirror, hairs drift off the comb; "100 / day"; Kirito walks past behind
const COMB = box(0.15, 0.03, 0.008, mat('#2a2a34', '#0a0a10', { rim: '#ffffff' }), [0, 0, 0], 0.002); SETG.school.add(COMB);
const MIRROR = plane(0.22, 0.3, new THREE.MeshBasicMaterial({ color: hex('#cfe6f4') }), V3(1.38, 12.0, 1.55), V3(-1, 0, 0)); SETG.school.add(MIRROR);
shot(57.63, 60.9, 'school', (k, d) => {
  const ch = PROP.kids[3]; ch._c.clear(); ch.home = [V3(0.95, 12.0, 0), -1.15];   /* turned 3/4 to us, combing the back of his hair, elbow out to the side */ const cb = Math.sin(k * 5);
  ch.keys = [[0, P0({ RH: [-0.02 + 0.03 * cb, -0.2, 1.74], RHc: CURL.grip, RHr: 0.3, poleR: [-0.4, -1, 0.5], LH: [0.05, 0.22, 0.72], hp: -0.08 })]]; ch.face = [[[0, 'normal, level, smile']], [1.4], [[0, 0, 0.1]]]; showP(ch, true); const Jb = CK.pose(ch, k);
  const pal = ch.hands.R.palm.position.clone(), toP = pal.clone().sub(Jb.hc).normalize(), CT = Jb.hc.clone().addScaledVector(toP, 0.235);   /* the comb teeth on the hair */
  COMB.visible = true; COMB.position.copy(CT); COMB.lookAt(CT.clone().add(toP)); COMB.rotateY(Math.PI / 2);
  const kw = kWalk(0, 6, { T: 0.48, L: 0.55 }); K(k, [V3(-1.5, 15.3, 0), 0.0], kw, [[[0, 'calm']], [1.0], [[0, 0, -0.3]]]);   /* small, crossing the corridor behind the boy */
  look(V3(0.15, 10.75, 1.8), V3(0.95, 12.1, 1.55), 30);   /* 3/4 on him, head and comb clear, the corridor behind */
  over(() => { const r = rng(5); g.save(); g.lineCap = 'round';   /* hairs come off the comb and drift down past his shoulder */
    for (let i = 0; i < 10; i++) { const t0 = 0.2 + i * 0.25, u = clamp((k - t0) / 1.4, 0, 1); if (u <= 0 || u >= 1) continue; const p2 = CT.clone().add(V3((r() - 0.5) * 0.08, (r() - 0.5) * 0.08, -u * 0.8)); const [x, y] = P2(p2);
      const sw = Math.sin(k * 3 + i) * 22 - 70 - u * 90, a = 1 - u * 0.5; for (const [col, lw] of [[`rgba(20,12,6,${a})`, 7], [`rgba(226,176,110,${a})`, 3.5]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x + sw, y); g.quadraticCurveTo(x + sw + 26, y + 26, x + sw - 10, y + 62); g.stroke(); } } g.restore();
    popText(k, { t0: 1.4, dur: 1.6, text: '100 / day', at: [W * 0.3, H * 0.25], px: 100, col: '#ffffff', ang: -0.05 }); });
});
// ---- s034 (60.90-67.59) alone at the bench: a bark flake falls from his elbow, the calendar flips to another Friday | push in on his face | pull out wide: the small garage, the long list, the sleeping sister, the rain
const SLEEP = P0({ hz: 0.47, hx: -0.06, lean: 0.95, hp: 0.35, hyw: 0.4, LF: [0.36, 0.13], RF: [0.34, -0.13], LH: [0.42, 0.12, 1.26], RH: [0.42, -0.18, 1.24], LHc: CURL.relax, RHc: CURL.relax, poleL: [-0.5, 1, 0], poleR: [-0.5, -1, 0] });
function sleepingLilia(k) { CRATE.visible = true; CRATE.position.set(1.3, 4.9, 0.2); L(k, [V3(1.3, 4.82, 0), Math.PI / 2], [[0, add(SLEEP, { lean: 0.95 + 0.02 * Math.sin(k * 1.6) })]], [[[0, 'closed, level, dash']], [], []]);
  BOOK2.visible = true; BOOK2.position.set(1.15, 5.45, BENCH_Z + 0.006); BOOK2.rotation.set(0, 0, -0.2); }
const KALONE = sitFace({ LH: [0.36, 0.24, hz2(1.0)], RH: [0.36, -0.2, hz2(0.97)], cL: 0.4, hp: 0.25, hyw: 0.2 });
shot(60.9, 63.6, 'garage', (k, d) => {
  const J = K(k, [KSEAT[0], KSEAT[1] - 0.4], [[0, KALONE]], [[[0, 'sadK']], [1.4], [[0, 0.5, -0.6], [1.2, 0.8, -0.3]]], { bareL: true, bareR: true, sleevesUp: true });
  PROP.cal.position.set(-1.1, 5.962, 1.72); const fl = clamp((k - 1.3) / 0.45, 0, 1); PROP.calFlip.visible = true; PROP.calFlip.position.y = 0.004; PROP.calP.scale.y = 1 - fl; PROP.calP.position.z = 0.265 * fl;
  const fk = clamp((k - 0.4) / 1.4, 0, 1); const fp = MARK.bark.position.clone().add(V3(0.05 * Math.sin(fk * 9), 0.02 * fk, -fk * (MARK.bark.position.z - BENCH_Z - 0.01)));
  PROP.flake.visible = fk > 0; PROP.flake.position.copy(fp); PROP.flake.rotation.set(fk * 7, fk * 5, 0);
  camL(k, d, [V3(1.05, 5.75, 1.42), V3(-0.25, 4.85, 1.25)], [V3(1.0, 5.7, 1.4), V3(-0.25, 4.85, 1.27)], 24); over(() => GARAGE.moths(60.9 + k));
});
shot(63.6, 65.6, 'garage', (k, d) => {
  const J = K(k, [KSEAT[0], KSEAT[1] - 0.4], [[0, KALONE]], [[[0, 'sadK']], [0.9], [[0, 0.5, -0.6], [1.1, 0.2, -0.1]]], { bareL: true, bareR: true, sleevesUp: true });
  const fwd = ap(J.Mh, 1, 0, 0); fwd.z = 0; fwd.normalize(); camL(k, d, [J.hc.clone().addScaledVector(fwd, 1.1).add(V3(0.1, 0, 0.0)), J.hc.clone().add(V3(0, 0, -0.04))], [J.hc.clone().addScaledVector(fwd, 0.75).add(V3(0.08, 0, 0.0)), J.hc.clone().add(V3(0, 0, -0.03))], 32, 36);
  over(() => GARAGE.moths(63.6 + k));
});
shot(65.6, 67.59, 'garage', (k, d) => {
  K(k, [KSEAT[0], KSEAT[1] - 0.4], [[0, KALONE]], [[[0, 'sadK']], [0.8], [[0, 0.5, -0.6]]], { bareL: true, bareR: true, sleevesUp: true }); sleepingLilia(k);
  PROP.cal.position.set(-1.1, 5.962, 1.72); PROP.calFlip.visible = true; PROP.calFlip.position.y = 0.004; PROP.calP.visible = false;
  camL(k, d, [V3(0.9, 3.3, 1.7), V3(0.35, 5.0, 1.05)], [V3(2.6, 0.35, 2.45), V3(0.2, 4.6, 0.9)], 26, 18, 'out');
  pre(() => { const [x0, y0] = P2(V3(-1.3, 0.02, 1.3)), [x1, y1] = P2(V3(1.3, 0.02, 0.0)); g.save(); g.beginPath(); g.rect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0)); g.clip(); rain(k, 120, 0.5); g.restore(); });
  over(() => GARAGE.moths(65.6 + k));
});

// ================================================================ page ready
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
