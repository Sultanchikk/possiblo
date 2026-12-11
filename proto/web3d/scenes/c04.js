// c04 "The forge" (absorb_touch, ch-B): the blacksmith Bram; gloves off, the anvil, "Soft. Again."; a year of evenings (heat, hammer, quench); "Angry metal cracks";
// the sky-iron hammer (planet core, a king's dagger), "Don't touch it." Shot table: film/absorb_touch/shots/c04.yml (26 shots, merged parts split into sub-shots).
// Every sub-shot is one entry of SH: [start, end, set, fn(k)] in chunk time; fn poses everyone for local time k, sets the camera and returns the overlay.
DUR = 78.58;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const { P0, PK, CURL } = CK;
const FXC = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FXC.ready;
cam.far = 900;

// ---------------------------------------------------------------- sets: each set is built into its own group; one group is visible per shot
const SETG = {};
function capture(name, fn) { const before = new Set(scene.children); fn(); const grp = new THREE.Group(); grp.name = name;
  for (const o of [...scene.children]) if (!before.has(o)) grp.add(o); scene.add(grp); SETG[name] = grp; return grp; }
//#include sets/forge.js
//#include sets/school.js
//#include sets/home.js
//#include lib/kmat.js
KMAT.iron = { b: '#6a6670', m: '#45424a', s: '#1c1a20', sp: '#e8c8a0', k: 0.07, pat: 1, e: 0.22 };   // wrought iron (the anvil)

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
  SPREAD.uArmR.value = 0; if (o.mat && o.clipShoulder) { SPREAD.uArmA.value.copy(J.shL); SPREAD.uArmB.value.copy(J.elL); SPREAD.uArmC.value.copy(kTip('L')); SPREAD.uArmR.value = 0.11; }   // the iron stays on the arm (capsule mask), never the hip beside a hanging hand
  if (o.mat) { let [name, prev, rad, org, seam] = o.mat; setMat(name, prev); SPREAD.uOrigin.value.copy(org === 'tipL' ? kTip('L') : org === 'tipR' ? kTip('R') : org); if (o.clipShoulder) rad = Math.min(rad, SPREAD.uOrigin.value.distanceTo(J.shL) * 0.92); SPREAD.uRadius.value = rad; SPREAD.uSeam.value = seam ?? (rad > 0 && rad < 2 ? 1 : 0);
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
const NOTE_LINES = ['brass  (age 6)', 'rubber band', 'chalk', 'tinfoil', 'candle wax', 'cork', 'sponge', 'sandpaper', 'clay', 'copper wire', 'bubble wrap', 'denim', 'slate', 'felt', 'radiator (iron)', 'soap', 'marble', 'bamboo', 'velcro', 'pumice'];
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
function steam(k, base, spread, n = 14, o = {}) { const r = rng(o.seed || 5); for (let i = 0; i < PROP.steam.length; i++) { const sp = PROP.steam[i]; if (i >= n) { sp.visible = false; continue; }
  const ph = (k * (o.rate || 0.5) + r()) % 1, p = base.clone().add(V3((r() - 0.5) * spread[0], (r() - 0.5) * spread[1], 0));
  sp.position.copy(p.add(V3(Math.sin(k * 1.3 + i) * 0.05 + ph * (o.drift || 0.05), 0, ph * (o.rise || 0.6)))); const s = (o.size || 0.25) * (0.5 + ph); sp.scale.set(s, s, s);
  sp.material.opacity = (o.op || 0.45) * Math.sin(Math.PI * ph); sp.visible = true; } }
function noSteam() { for (const sp of PROP.steam) sp.visible = false; }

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
EMO.restK = Object.assign({}, EMO.calm, { lid: 0.97, lidB: 0.1, mouth: 'flat' });   // the slow cooling: eyes closed, still
EMO.angryZ = Object.assign({}, EMO.angry, { mouth: 'zigzag' }); EMO.gritZ = Object.assign({}, EMO.grit, { mouth: 'zigzag' }); EMO.strainK = Object.assign({}, EMO.restK, { mouth: 'zigzag', lid: 0.88 });   // pain/strain: brows up and together, eyes squeezed (not a villain slant)   // anger = zigzag mouth, never teeth (docs/STYLE.md)
const hz2 = z => z + 0.25;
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

const pre = f => POST.push(L2 => { if (L2 === 0) f(); });   // drawn before the grade (part of the picture)
const over = f => POST.push(L2 => { if (L2 === 1) f(); });  // drawn after the grade (devices, cards)


// ---------------------------------------------------------------- Bram (74) with lip-sync (tools/lips.py on lines/bram_0N.mp3)
const LIPS = {"bram_01":["mm","mm","mm","oo","oo","o","o","ah","ah","ah","mm","mm","mm","ah","ah","ah","ah","eh","eh","ah","ah","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","ah","ah","ah","ah","eh","eh","ah","eh","eh","mm","mm","mm","ah","ah","o","o","o","o","oo","oo","mm","mm","mm","mm","mm","mm","mm","mm","mm"],"bram_02":["mm","mm","mm","mm","mm","mm","o","o","o","eh","eh","eh","mm","mm","mm","mm","mm","eh","eh","eh","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","ah","ah","ah","mm","mm","mm","ah","ah","ah","eh","eh","eh","eh","ah","oo","oo","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm"],"bram_03":["mm","mm","ah","ah","ah","ah","eh","eh","oo","oo","oo","oo","o","o","ah","ah","ah","oo","oo","oo","oo","o","o","oo","ah","ah","ah","ah","eh","eh","eh","o","o","o","o","mm","mm","mm","mm","mm","mm","mm","mm","mm","o","o","ah","ah","ah","ah","mm","mm","mm","mm","eh","eh","eh","eh","ah","ah","eh","eh","eh","mm","mm","mm","mm","mm","mm","mm","mm"],"bram_04":["mm","mm","mm","o","o","o","o","oo","oo","oo","oo","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","ah","ah","ah","ah","mm","mm","mm","mm","ah","ah","ah","ah","eh","mm","mm","mm","eh","eh","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm"]};
LIPS.bram_03g = LIPS.bram_03.map(m => m === 'ah' || m === 'o' ? 'eh' : m);   // "Angry metal cracks." is a low grumble: cap the mouth at 'eh'
LIPS.bram_04g = LIPS.bram_04.map(m => m === 'ah' || m === 'o' ? 'eh' : m);   // "Don't touch it." without looking up
const BRAM = CK.person('bram', { home: [V3(-0.3, 4.3, 0), 0], keys: [[0, P0()]] });
{ const hm = BRAM.o && BRAM.o.head && BRAM.o.head.material; const U = hm && hm.userData && hm.userData.U; if (U && U.uRimAmt) U.uRimAmt.value *= 0.25; else if (hm) { hm.userData.c04rim = true; } }   // Bram's head: weak rim (the bright lower rim arc read as a second wide grin)
const HAM = CK.hammerProp(), TONGS = CK.tongsProp(); HAM.userData.gz = 0.035; TONGS.userData.gz = 0.035;
const BRAM0 = P0({ lean: 0.14, hp: -0.1, hz: 0.76, LF: [0.08, 0.13], RF: [-0.14, -0.14] });
const TONGSHOLD = PK(BRAM0, { LH: [0.24, 0.2, 0.9], LHc: CURL.grip, LHa: -0.12, poleL: [-0.5, 1, -0.3] });
// Bram never looks up and never smiles: the 'normal, level, …' words (round eyes) become heavy-lidded and grim
const bramGrim = w => { if (typeof w !== 'string' || !/^normal, level/.test(w)) return w; const m = w.split(',')[2].trim(); return { lid: 0.3, tilt: 0.0, lidB: 0.06, open: 1, pup: 0.8, lx: 0, ly: -0.2, by: 0.084, bin: -0.026, bout: 0.0, arch: -0.004, mouth: m === 'dash' || m === 'grim' ? 'down' : m }; }   /* stern, eyes open, mouth corners down (half-lids + level line read as a villain smirk) */;
function B(k, home, keys, face, o = {}) { BRAM.home = home; BRAM.keys = keys; face = face || [[[0, 'normal, level, dash']], [], []]; BRAM.face = [face[0].map(e => [e[0], bramGrim(e[1]), ...e.slice(2)]), ...face.slice(1)]; BRAM._c.clear();
  BRAM.held = {}; if (o.hammer !== false) BRAM.held.R = HAM; if (o.tongs) BRAM.held.L = TONGS; BRAM.grip = { R: o.hammer !== false, L: !!o.tongs }; BRAM.ht = o.ht || {}; BRAM.gripDir = o.gripDir || {};
  BRAM.lips = o.lips ? [{ t0: o.lips[1], fps: 30, mouth: LIPS[o.lips[0]] }] : null;
  showP(BRAM, true); HAM.visible = o.hammer !== false; TONGS.visible = !!o.tongs; if (TONGS.userData.heat) TONGS.userData.heat(o.heat ?? 1); return CK.pose(BRAM, k); }
// B() with the hammer face landing on a world point: pose once, measure the face, shift the hand by the miss, pose again
function Bhit(k, home, keys, face, o, target, w) { let guess = target.clone();
  { const J0 = B(k, home, keys, face, o), arm = (BRAM.D.ua + BRAM.D.fa) * J0.s + 0.25, d = (o.stepAt || target).clone().sub(J0.shR); d.z = 0; const L0 = Math.hypot(d.length(), (o.stepAt || target).z - J0.shR.z); if (L0 > arm * 0.8) home = [home[0].clone().addScaledVector(d.normalize(), (L0 - arm * 0.8)), home[1]]; }   /* step in so the hammer reaches (QA OVERREACH) */
  if (w <= 0.001) return B(k, home, keys, face, o);
  for (let it = 0; it < 3; it++) { B(k, home, keys, face, Object.assign({}, o, { ht: Object.assign({}, o.ht || {}, { R: () => [guess, w] }) })); HAM.updateMatrixWorld(true); const f = HAM.userData.face(); guess = guess.add(target.clone().sub(f).multiplyScalar(w)); }
  return B(k, home, keys, face, Object.assign({}, o, { ht: Object.assign({}, o.ht || {}, { R: () => [guess, w] }) })); }
const blowsKeys = (blows, o = {}) => CK.hammerKeys(o.base || TONGSHOLD, blows, { up: [-0.04, -0.38, 1.56] });
// 2D spark fan at a world point (every strike) + a 1-frame flash
function sparkFan(k, at, t0, o = {}) { const d = k - t0; if (d < 0 || d > 0.6) return; const [x, y] = P2(at), r = rng(Math.round(t0 * 100) + 3); g.save(); g.lineCap = 'round';
  for (let i = 0; i < (o.n || 26); i++) { const an = -Math.PI * (0.1 + 0.8 * r()) + (o.dir || 0), sp = (500 + r() * 1300) * (o.s || 1), life = 0.2 + r() * 0.4; if (d > life) continue;
    const px = x + Math.cos(an) * sp * d, py = y + Math.sin(an) * sp * d + 1400 * d * d, tx = Math.cos(an) * sp * 0.025, ty = Math.sin(an) * sp * 0.025;
    g.strokeStyle = `rgba(255,${190 + r() * 60},${90 + r() * 80},${1 - d / life})`; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px - tx, py - ty); g.stroke(); }
  if (d < 1 / 30 && o.flash !== false) { g.fillStyle = 'rgba(255,230,190,0.35)'; g.fillRect(0, 0, W, H); } g.restore(); }
const BAR_ON = V3(0.18, 4.29, 0.862);   // where the hot bar lies on the anvil face
// ---------------------------------------------------------------- props
const PROP = {};
{ const sT = texCanvas(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  PROP.steam = []; for (let i = 0; i < 30; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sT, transparent: true, opacity: 0.5, depthWrite: false })); sp.visible = false; scene.add(sp); PROP.steam.push(sp); } }
PROP.gloves = [0, 1].map(() => { const G0 = new THREE.Group(); scene.add(G0); const gm = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 });
  G0.add(M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009)); [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, Lf, a2]) => { const f = M(geo(...capsuleGeo(Lf, 0.017, 0.015)), gm, 0.007); G0.add(f); f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
  const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); G0.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize()); return G0; });
const steelM = (b = '#c8d0d8', s = '#3a4048') => toon(b, s, { rim: '#ffffff', rimAmt: 0.9, mid: '#7a828a' });
// the sky-iron dagger: double-edged blade with a silvery crosshatch grain (it must match-cut to the hammer), crossguard, wrapped grip, gem pommel
function daggerMesh(len = 0.3) { const G0 = new THREE.Group();
  const gt = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#b8c0ca'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(60,66,76,0.55)'; c.lineWidth = 1.4; for (let i = -h; i < w; i += 7) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke(); } c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(0, h * 0.46, w, h * 0.08); });
  const bm = toon('#ffffff', '#3a4048', { map: gt, rim: '#ffffff', rimAmt: 1, mid: '#8a929c' });
  const sh = new THREE.Shape(); sh.moveTo(0, -0.022); sh.lineTo(len * 0.82, -0.016); sh.lineTo(len, 0); sh.lineTo(len * 0.82, 0.016); sh.lineTo(0, 0.022); sh.lineTo(0, -0.022);
  const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.004, bevelSegments: 1 }); bg.translate(0, 0, -0.003);
  { const uv = bg.attributes.uv, pa = bg.attributes.position; for (let i = 0; i < pa.count; i++) uv.setXY(i, pa.getX(i) / len, pa.getY(i) / 0.05 + 0.5); }
  const blade = M(bg, bm, 0.003); G0.add(blade); G0.userData.blade = blade;
  const gold = toon('#e8c060', '#6a4a10', { rim: '#fff4c0', rimAmt: 1, mid: '#b08a30' });
  const guard = M(new RoundedBoxGeometry(0.02, 0.12, 0.022, 2, 0.008), gold, 0.003); guard.position.set(-0.01, 0, 0); G0.add(guard);
  for (const sd of [-1, 1]) { const tip = M(new THREE.SphereGeometry(0.014, 12, 8), gold, 0.002); tip.position.set(-0.01, sd * 0.066, 0); G0.add(tip); }
  const grip = M(geo(...capsuleGeo(0.075, 0.013, 0.013)), toon('#5a2a1a', '#1a0a04', { rim: '#ffc090', rimAmt: 0.6 }), 0.003); grip.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(-1, 0, 0)); grip.position.set(-0.055, 0, 0); G0.add(grip);
  for (let i = 0; i < 4; i++) { const w = M(new THREE.TorusGeometry(0.0145, 0.003, 6, 16), gold, 0); w.rotation.y = Math.PI / 2; w.position.set(-0.03 - i * 0.018, 0, 0); G0.add(w); }
  const pom = M(new THREE.SphereGeometry(0.02, 16, 12), gold, 0.003); pom.position.set(-0.1, 0, 0); G0.add(pom);
  const gem = M(new THREE.SphereGeometry(0.009, 12, 8), toon('#d02a3a', '#4a0810', { rim: '#ffd0d8', rimAmt: 1 }), 0.001); gem.position.set(-0.1, 0, 0.017); G0.add(gem);
  return G0; }
function knifeMesh(len = 0.26, broken = false) { const G0 = new THREE.Group(); const bl = new THREE.Shape(); bl.moveTo(0, 0); bl.lineTo(len, 0.004); bl.quadraticCurveTo(len * 0.9, 0.03, len * 0.15, 0.032); bl.lineTo(0, 0.03); bl.lineTo(0, 0);
  const bm = M(new THREE.ExtrudeGeometry(bl, { depth: 0.004, bevelEnabled: false }), steelM('#e4eaf0', '#5a626c'), 0.002); bm.position.z = -0.002; G0.add(bm);
  const hd = M(new RoundedBoxGeometry(0.11, 0.026, 0.018, 2, 0.006), mat('#5a3420', '#1e0e06'), 0.002); hd.position.set(-0.055, 0.016, 0); G0.add(hd); G0.userData.blade = bm; return G0; }
function brokenKnife() { /* the cracked kitchen knife as two real pieces: handle half and the tip, a zigzag fracture between them */
  const G0 = new THREE.Group(), Z = [[0.16, 0.009], [0.145, 0.016], [0.16, 0.023]];
  const A = new THREE.Shape(); A.moveTo(0, 0); A.lineTo(0.15, 0.002); for (const [x, y] of Z) A.lineTo(x, y); A.lineTo(0.15, 0.031); A.quadraticCurveTo(0.09, 0.033, 0.042, 0.032); A.lineTo(0, 0.03); A.lineTo(0, 0);
  const T = new THREE.Shape(); T.moveTo(0.15, 0.002); T.lineTo(0.28, 0.004); T.quadraticCurveTo(0.252, 0.03, 0.15, 0.031); for (const [x, y] of Z.slice().reverse()) T.lineTo(x, y); T.lineTo(0.15, 0.002);
  const ex = sh => new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false });
  const a = M(ex(A), steelM('#e4eaf0', '#5a626c'), 0.002); a.position.z = -0.002; G0.add(a);
  const t = M(ex(T), steelM('#e4eaf0', '#5a626c'), 0.002); const TP = new THREE.Group(); TP.add(t); t.position.z = -0.002; TP.position.set(0.035, -0.006, 0); TP.rotation.z = -0.12; G0.add(TP);
  const hd = M(new RoundedBoxGeometry(0.11, 0.026, 0.018, 2, 0.006), mat('#5a3420', '#1e0e06'), 0.002); hd.position.set(-0.055, 0.016, 0); G0.add(hd);
  G0.userData.tip = TP; G0.visible = false; return G0; }
function buildC04Props() {
  const F = SETG.forge;
  // knife rack along the left part of the back wall: hundreds of blades in rows
  PROP.rack = new THREE.Group(); F.add(PROP.rack);
  PROP.rack.add(box(2.0, 0.06, 0.05, mat('#6a4428', '#241208'), [-1.3, 5.93, 1.95], 0.003)); PROP.rack.add(box(2.0, 0.06, 0.05, mat('#6a4428', '#241208'), [-1.3, 5.93, 1.55], 0.003));
  const r = rng(77); for (const z of [1.98, 1.58]) for (let i = 0; i < 26; i++) { const kn = knifeMesh(0.2 + r() * 0.12); kn.position.set(-2.25 + i * 0.075, 5.9, z - 0.02); kn.rotation.set(Math.PI / 2, -Math.PI / 2 + (r() - 0.5) * 0.06, 0); PROP.rack.add(kn); }
  // scrap bucket full of perfect knives (by the anvil)
  PROP.bucket = new THREE.Group(); F.add(PROP.bucket); PROP.bucket.position.set(-0.55, 3.55, 0);
  { const bg = new THREE.CylinderGeometry(0.2, 0.17, 0.4, 24, 1, true); bg.rotateX(Math.PI / 2); const bm = steelM('#8a9098', '#2a2e34'); bm.side = THREE.DoubleSide; const b = M(bg, bm, 0.004); b.position.z = 0.2; PROP.bucket.add(b);
    for (let i = 0; i < 14; i++) { const kn = knifeMesh(0.24); kn.position.set((r() - 0.5) * 0.2, (r() - 0.5) * 0.2, 0.3 + r() * 0.08); kn.rotation.set(r() * 3, r() * 3, r() * 3); PROP.bucket.add(kn); } }
  PROP.cracked = knifeMesh(0.28); F.add(PROP.cracked); PROP.broken = brokenKnife(); F.add(PROP.broken); PROP.crackLine = M(geo(...capsuleGeo(0.03, 0.0025, 0.0025)), flatM('#140c08'), 0); PROP.cracked.add(PROP.crackLine); PROP.crackLine.position.set(0.14, 0.017, 0.003); PROP.crackLine.rotation.set(Math.PI / 2, 0, 0.3);
  PROP.shiny = knifeMesh(0.28); F.add(PROP.shiny);
  // grindstone on a frame (right of the hearth)
  PROP.grind = new THREE.Group(); F.add(PROP.grind); PROP.grind.position.set(-2.2, 2.2, 0);
  { const wd = mat('#7a5232', '#2a1608'); for (const y of [-0.12, 0.12]) { PROP.grind.add(box(0.06, 0.05, 0.75, wd, [-0.25, y, 0.37], 0.003)); PROP.grind.add(box(0.06, 0.05, 0.75, wd, [0.25, y, 0.37], 0.003)); }
    PROP.wheel = M(new THREE.CylinderGeometry(0.3, 0.3, 0.09, 32), toon('#a8a49a', '#4a4640', { rim: '#ffd8a8', mid: '#7a766e' }), 0.005); PROP.wheel.position.z = 0.95; PROP.grind.add(PROP.wheel); }
  // the wall clock (for the hour of iron)
  PROP.clock = new THREE.Group(); F.add(PROP.clock); PROP.clock.position.set(1.6, 5.96, 2.3);
  { const face = M(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 32), toon('#f2ead8', '#8a8070', { rimAmt: 0.2 }), 0.006); face.rotation.x = 0; PROP.clock.add(face);
    for (let i = 0; i < 12; i++) { const tk = box(0.012, 0.005, 0.04, flatM('#2a2420'), [Math.sin(i * Math.PI / 6) * 0.18, -0.025, Math.cos(i * Math.PI / 6) * 0.18], 0); tk.rotation.y = i * Math.PI / 6; PROP.clock.add(tk); }
    PROP.minute = new THREE.Group(); PROP.clock.add(PROP.minute); PROP.minute.add(box(0.012, 0.006, 0.17, flatM('#1a1410'), [0, -0.03, 0.08], 0));
    PROP.hour = new THREE.Group(); PROP.clock.add(PROP.hour); PROP.hour.add(box(0.016, 0.006, 0.11, flatM('#1a1410'), [0, -0.031, 0.05], 0)); }
  // stool for Bram (dozing)
  PROP.stool = new THREE.Group(); F.add(PROP.stool); PROP.stool.position.set(-0.9, 4.9, 0);
  { const wd = mat('#7a5232', '#2a1608'); const seat = M(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 20).rotateX(Math.PI / 2), wd, 0.004); seat.position.z = 0.5; PROP.stool.add(seat);
    for (let i = 0; i < 3; i++) { const a = i * 2.094, lg = M(geo(...capsuleGeo(0.5, 0.016, 0.014)), wd, 0.003); segPlace(lg, V3(Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0), V3(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.49)); PROP.stool.add(lg); } }
  // the garden gate in the lane (outside, opposite wall side) and its post
  PROP.gate = new THREE.Group(); F.add(PROP.gate); PROP.gate.position.set(8.2, -1.2, 0);
  { const ir = forgeDark('#3a3430', '#0e0c0a', { rim: '#ffb070', rimAmt: 1 }); PROP.gate.add(box(0.06, 0.06, 1.2, ir, [0, -0.05, 0.6], 0.003));
    PROP.gateLeaf = new THREE.Group(); PROP.gate.add(PROP.gateLeaf); for (const z of [0.15, 0.55, 0.95]) PROP.gateLeaf.add(box(0.03, 1.0, 0.03, ir, [0, 0.5, z], 0.002));
    for (let i = 0; i < 7; i++) PROP.gateLeaf.add(box(0.025, 0.025, 1.0, ir, [0, 0.1 + i * 0.14, 0.55], 0.002)); PROP.gate.add(box(0.06, 0.06, 1.2, ir, [0, 1.05, 0.6], 0.003)); }
  // the pickup (the told story): an old boxy truck with a dent in its door
  PROP.truck = new THREE.Group(); F.add(PROP.truck); PROP.truck.position.set(7.6, 4.2, 0);
  { const pt = mat('#5a8aa0', '#1a3440', { rim: '#fff0d0', mid: '#3a6a80' }), dk = mat('#2a2a30', '#08080a'), cr = steelM();
    const body = M(new RoundedBoxGeometry(1.8, 4.6, 0.7, 3, 0.08), pt, 0.008); body.position.set(0, 0, 0.75); PROP.truck.add(body);
    const cab = M(new RoundedBoxGeometry(1.7, 1.5, 0.75, 3, 0.12), pt, 0.008); cab.position.set(0, 0.4, 1.45); PROP.truck.add(cab);
    const ws = plane(1.5, 0.55, toon('#9ac8e0', '#3a5a6a', { rim: '#ffffff', rimAmt: 1 }), V3(0, 1.16, 1.5), V3(0, 1, 0.3)); PROP.truck.add(ws);
    for (const [y, x] of [[1.5, 0.9], [1.5, -0.9], [-1.4, 0.9], [-1.4, -0.9]]) { const w2 = M(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 24), dk, 0.006); w2.position.set(x, y, 0.36); w2.rotation.z = Math.PI / 2; PROP.truck.add(w2); }
    PROP.dent = M(geo(...ellipGeo(0.02, 0.24, 0.2, 18, 10)), mat('#5486a0', '#1a3440', { rim: '#fff0d0', rimAmt: 0.6 }), 0.004); PROP.dent.position.set(-0.905, 0.35, 1.05); PROP.truck.add(PROP.dent);
    PROP.mirror = M(new RoundedBoxGeometry(0.06, 0.16, 0.2, 2, 0.02), cr, 0.004); PROP.mirror.position.set(-0.98, 1.0, 1.6); PROP.truck.add(PROP.mirror);
    PROP.fistDent = new THREE.Group(); PROP.fistDent.position.set(0.905, 0.35, 1.05); PROP.truck.add(PROP.fistDent);   // four knuckle bumps pushed out from inside
    for (let i = 0; i < 4; i++) { const kb = M(geo(...ellipGeo(0.03, 0.034, 0.03, 12, 8)), mat('#6a9ab0', '#1a3a48', { rim: '#fff0d0', rimAmt: 0.8 }), 0.003); kb.position.set(0.0, (i - 1.5) * 0.07, (i === 0 || i === 3 ? -0.012 : 0)); PROP.fistDent.add(kb); }
    { const th = M(geo(...ellipGeo(0.025, 0.05, 0.028, 12, 8)), mat('#6a9ab0', '#1a3a48'), 0.003); th.position.set(0, -0.06, -0.09); PROP.fistDent.add(th); }
    // a real old pickup: side windows, round fenders, headlights, grille, bumpers, bed rails, door seams, handles
    const gl = toon('#bfe0f0', '#4a6a7a', { rim: '#ffffff', rimAmt: 1, mid: '#8ab0c4' }), ink = mat('#1a2a32', '#06090c');
    for (const sx of [-1, 1]) { PROP.truck.add(plane(1.05, 0.42, gl, V3(sx * 0.862, 0.45, 1.56), V3(sx, 0, 0)));
      for (const y of [1.5, -1.4]) { const f = M(new THREE.CylinderGeometry(0.47, 0.47, 0.34, 24, 1, true, -Math.PI / 2, Math.PI), pt, 0.006); f.material.side = THREE.DoubleSide; f.position.set(sx * 0.83, y, 0.36); f.rotation.set(0, 0, Math.PI / 2); PROP.truck.add(f); }
      for (const y of [1.15, -0.25]) { const sm = M(new THREE.BoxGeometry(0.012, 0.025, 0.6), ink, 0); sm.position.set(sx * 0.905, y, 1.1); PROP.truck.add(sm); }
      const hd = M(new THREE.BoxGeometry(0.03, 0.14, 0.035), cr, 0.002); hd.position.set(sx * 0.915, 0.0, 1.25); PROP.truck.add(hd);
      const hl = M(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 20), toon('#fff4c8', '#c0a060', { rim: '#ffffff', rimAmt: 1 }), 0.003); hl.position.set(sx * 0.6, 2.31, 0.88); PROP.truck.add(hl);
      const rl = M(new THREE.BoxGeometry(0.06, 2.0, 0.06), pt, 0.003); rl.position.set(sx * 0.87, -1.3, 1.13); PROP.truck.add(rl); }
    const gr = M(new THREE.BoxGeometry(1.0, 0.04, 0.34), cr, 0.003); gr.position.set(0, 2.31, 0.72); PROP.truck.add(gr);
    for (const y of [2.36, -2.36]) { const bp = M(new RoundedBoxGeometry(1.9, 0.14, 0.16, 2, 0.04), cr, 0.004); bp.position.set(0, y, 0.48); PROP.truck.add(bp); }
    const tg = M(new THREE.BoxGeometry(1.7, 0.05, 0.4), pt, 0.003); tg.position.set(0, -2.28, 1.1); PROP.truck.add(tg); }
  // the bin he kicks (school)
  PROP.bin = new THREE.Group(); SETG.school.add(PROP.bin);
  { const bg = new THREE.CylinderGeometry(0.2, 0.17, 0.55, 22, 1, true); bg.rotateX(Math.PI / 2); const bm = steelM('#b8c0c8', '#3a4048'); bm.side = THREE.DoubleSide; const b = M(bg, bm, 0.004); b.position.z = 0.275; PROP.bin.add(b); PROP.binBody = b; }
  PROP.papers = []; for (let i = 0; i < 8; i++) { const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), toon('#f4f0e8', '#a8a090', { rimAmt: 0 })); p2.material.side = THREE.DoubleSide; SETG.school.add(p2); PROP.papers.push(p2); }
  // dinner (home): a small table, plates, a steaming pot, the salt shaker
  PROP.dinner = new THREE.Group(); SETG.home.add(PROP.dinner); PROP.dinner.position.set(2.3, 1.6, 0);
  { const wd = mat('#a87a4a', '#3a2410', { mid: '#7a5432' }); PROP.dinner.add(box(1.0, 0.7, 0.04, wd, [0, 0, 0.74], 0.004)); for (const [x, y] of [[0.45, 0.3], [0.45, -0.3], [-0.45, 0.3], [-0.45, -0.3]]) PROP.dinner.add(box(0.04, 0.04, 0.72, wd, [x, y, 0.36], 0.002));
    for (const x of [-0.25, 0.25]) { const pl = M(new THREE.CylinderGeometry(0.11, 0.09, 0.015, 24).rotateX(Math.PI / 2), toon('#f4f0e8', '#9a9488'), 0.002); pl.position.set(x, 0, 0.77); PROP.dinner.add(pl);
      const fd = M(geo(...ellipGeo(0.07, 0.06, 0.025)), mat('#e8a040', '#8a4a10'), 0.002); fd.position.set(x, 0, 0.785); PROP.dinner.add(fd); }
    PROP.salt = M(new THREE.CylinderGeometry(0.018, 0.02, 0.07, 12).rotateX(Math.PI / 2), toon('#ffffff', '#9a9aa8', { rim: '#ffffff' }), 0.002); PROP.salt.position.set(0.05, 0.22, 0.795); PROP.dinner.add(PROP.salt);
    PROP.chairs = []; for (const x of [-0.25, 0.25]) { const ch2 = new THREE.Group(); PROP.dinner.add(ch2); ch2.position.set(x, x < 0 ? -0.5 : 0.5, 0); ch2.rotation.z = x < 0 ? 0 : Math.PI; ch2.add(box(0.4, 0.4, 0.04, wd, [0, 0, 0.45], 0.003)); ch2.add(box(0.4, 0.04, 0.5, wd, [0, -0.19, 0.72], 0.003)); for (const [a, b] of [[0.17, 0.17], [0.17, -0.17], [-0.17, 0.17], [-0.17, -0.17]]) ch2.add(box(0.03, 0.03, 0.45, wd, [a, b, 0.22], 0.002)); } }
  PROP.kids = []; for (let i = 0; i < 8; i++) PROP.kids.push(student(40 + i, i % 2 === 0));
  PROP.town = [0, 1, 2, 3].map(i => CK.townsfolk(60 + i, { umbrella: false }));
  PROP.extra = [PROP.cracked, PROP.shiny, ...PROP.gloves];
}
// ---------------------------------------------------------------- cutaway sets: space (planets colliding), the king's tomb (generic, invented), the scale gag
function buildSpace() {
  const stars = new THREE.BufferGeometry(), r = rng(5), n = 2500, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), R2 = 300; pos.set([R2 * Math.sin(b) * Math.cos(a), R2 * Math.sin(b) * Math.sin(a), R2 * Math.cos(b)], i * 3); }
  stars.setAttribute('position', new THREE.BufferAttribute(pos, 3)); scene.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })));
  const crust = t => toon('#8a6a5a', '#2a1a14', { rim: '#fff0d0', rimAmt: 0.9, mid: '#5a4038' });
  PROP.planetA = M(CK.lumpGeo(6, 6, 6, 11, 0.08, 48, 32), crust(), 0.08); PROP.planetB = M(CK.lumpGeo(4.5, 4.5, 4.5, 12, 0.025, 40, 28), toon('#6a7a8a', '#1a2028', { rim: '#e0f0ff', rimAmt: 0.9 }), 0.06);
  PROP.core = M(new THREE.SphereGeometry(3.2, 40, 28), toon('#c8ccd4', '#4a5058', { rim: '#ffffff', rimAmt: 1, mid: '#8a9098' }), 0.05);
  PROP.chunks = []; for (let i = 0; i < 18; i++) { const c2 = M(CK.lumpGeo(0.4 + r() * 0.7, 0.35 + r() * 0.5, 0.3 + r() * 0.5, 30 + i, 0.3, 14, 10), i % 3 ? toon('#b8bec8', '#3a4048', { rim: '#ffffff', mid: '#7a828c' }) : crust(), 0.02); c2.userData.v = V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(); c2.userData.s = 0.5 + r(); PROP.chunks.push(c2); }
  const sun = new THREE.DirectionalLight(hex('#ffffff'), 3.0); sun.position.set(-40, -30, 20); scene.add(sun); const amb = new THREE.DirectionalLight(hex('#6a5aff'), 0.4); amb.position.set(30, 20, -10); scene.add(amb);
  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 16), new THREE.MeshBasicMaterial({ color: hex('#fff6e0'), fog: false })); sunDisc.position.set(-160, -120, 60); scene.add(sunDisc);
}
function buildTomb() {
  const st = toon('#c8a878', '#3a2814', { rim: '#ffd8a0', rimAmt: 0.4, mid: '#8a6a44' }), r = rng(9);
  const wallT = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#c8a878'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) for (let x = (y / 64 % 2) * 64; x < w; x += 128) { c.strokeStyle = 'rgba(60,40,20,0.5)'; c.lineWidth = 3; c.strokeRect(x, y, 128, 64); }
    c.fillStyle = 'rgba(120,40,30,0.55)'; for (let i = 0; i < 12; i++) { const x = 40 + i * 82; c.fillRect(x, 200, 18, 90); c.beginPath(); c.arc(x + 9, 190, 14, 0, 7); c.fill(); c.fillStyle = i % 2 ? 'rgba(40,90,120,0.5)' : 'rgba(120,40,30,0.55)'; }
    c.fillStyle = 'rgba(200,150,60,0.6)'; for (let i = 0; i < 20; i++) c.fillRect(30 + i * 50, 340, 24, 24); });
  wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(2, 1); const wm = toon('#ffffff', '#3a2814', { map: wallT, rimAmt: 0, mid: '#8a6a44' });
  plane(10, 10, st, V3(0, 0, 0), V3(0, 0, 1), V3(0, 1, 0)); for (const [c, n] of [[V3(0, 3, 2), V3(0, -1, 0)], [V3(0, -3, 2), V3(0, 1, 0)], [V3(-3.5, 0, 2), V3(1, 0, 0)], [V3(3.5, 0, 2), V3(-1, 0, 0)]]) plane(8, 4, wm, c, n);
  plane(8, 7, toon('#5a4428', '#1a1008', { rimAmt: 0 }), V3(0, 0, 3.6), V3(0, 0, -1), V3(0, 1, 0));
  PROP.slab = box(2.0, 0.8, 0.75, st, [0, 0.2, 0.375], 0.008); PROP.lid = box(2.1, 0.9, 0.12, st, [0, 0.2, 0.82], 0.008);
  PROP.king = M(CK.lumpGeo(0.85, 0.22, 0.16, 7, 0.06, 24, 14), toon('#f0e6d0', '#8a7a5a', { rim: '#ffffff', mid: '#c8b890' }), 0.006); PROP.king.position.set(0, 0.2, 0.92);
  PROP.kingHead = M(new THREE.SphereGeometry(0.16, 24, 16), toon('#1c1622', '#06040a', { rim: '#9a8cc8', rimAmt: 0.6 }), 0.008);   // a stickman's black head (reads as a person, not a mummy) with a gold crown
  { const ci = M(new THREE.TorusGeometry(0.155, 0.016, 8, 32), toon('#e8c060', '#6a4a10', { rim: '#fff4c0', rimAmt: 1 }), 0.003); ci.rotation.y = Math.PI / 2; ci.position.x = 0.04; PROP.kingHead.add(ci);
    for (let i = 0; i < 6; i++) { const sp = M(new THREE.ConeGeometry(0.022, 0.07, 6), toon('#e8c060', '#6a4a10', { rim: '#fff4c0', rimAmt: 1 }), 0.002); const an = (i / 6) * Math.PI * 2; sp.position.set(0.04 + 0.0, Math.cos(an) * 0.155, Math.sin(an) * 0.155); sp.rotation.x = an - Math.PI / 2; PROP.kingHead.add(sp); }   /* crown points */
    for (const sd of [-1, 1]) { const A = V3(-0.62, sd * 0.17, 0.15), Bp = V3(-0.17, sd * 0.05, 0.2), arm = M(new THREE.CapsuleGeometry(0.045, A.distanceTo(Bp), 4, 10), toon('#f0e6d0', '#8a7a5a', { rim: '#ffffff', mid: '#c8b890' }), 0.004);
      arm.position.copy(A.clone().lerp(Bp, 0.5)); arm.quaternion.setFromUnitVectors(V3(0, 1, 0), Bp.clone().sub(A).normalize()); PROP.king.add(arm);
      const hand = M(new THREE.SphereGeometry(0.042, 12, 10), toon('#1c1622', '#06040a', { rim: '#9a8cc8', rimAmt: 0.5 }), 0.003); hand.position.set(-0.13, sd * 0.035, 0.22); PROP.king.add(hand); } }   /* robed arms run from the shoulders to the chest; both hands rest on the dagger's hilt */ PROP.kingHead.position.set(-0.85, 0.2, 0.95);
  PROP.dagger = daggerMesh(0.32); scene.add(PROP.dagger); PROP.dagger.position.set(-0.1, 0.2, 1.13); PROP.dagger.rotation.set(0, 0, 0);
  PROP.torches = []; for (const [x, y] of [[-3.3, 2.0], [3.3, 2.0], [-3.3, -1.6], [3.3, -1.6]]) { box(0.1, 0.1, 0.4, mat('#5a3a1a', '#1a0a04'), [x, y, 1.9], 0.003); const L = new THREE.PointLight(hex('#ffa040'), 6, 7, 1.6); L.position.set(x * 0.95, y, 2.25); L.castShadow = x < 0 && y > 0; scene.add(L); PROP.torches.push(L); }
  const key = new THREE.SpotLight(hex('#ffd090'), 30, 12, 0.5, 0.6, 1.3); key.position.set(0, -1.5, 3.4); key.target.position.set(0, 0.2, 0.9); scene.add(key, key.target);
  // the balance scale (the gag): a beam on a post, two pans; coins on one, the dagger on the other
  PROP.scale = new THREE.Group(); scene.add(PROP.scale); PROP.scale.position.set(0, -1.9, 0);
  { const br = toon('#c89a40', '#5a3a10', { rim: '#fff0c0', rimAmt: 1, mid: '#a07a28' }); PROP.scale.add(box(0.08, 0.08, 1.3, br, [0, 0, 0.65], 0.004)); PROP.beam = new THREE.Group(); PROP.beam.position.z = 1.3; PROP.scale.add(PROP.beam);
    PROP.beam.add(box(1.4, 0.05, 0.05, br, [0, 0, 0], 0.003)); PROP.pans = [-1, 1].map(sd => { const pg = new THREE.Group(); PROP.scale.add(pg); const pn = M(new THREE.CylinderGeometry(0.26, 0.2, 0.06, 24, 1).rotateX(Math.PI / 2), br, 0.004); pg.add(pn);
      for (let i = 0; i < 3; i++) { const a = i * 2.094; const rp = M(geo(...capsuleGeo(0.45, 0.006, 0.006)), br, 0.001); segPlace(rp, V3(Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0.03), V3(0, 0, 0.47)); pg.add(rp); } pg.userData.sd = sd; return pg; });
    PROP.coins = []; for (let i = 0; i < 26; i++) { const cn = M(new THREE.CylinderGeometry(0.035, 0.035, 0.008, 14).rotateX(Math.PI / 2), toon('#ffd040', '#9a6a00', { rim: '#ffffff', rimAmt: 1 }), 0.001); scene.add(cn); PROP.coins.push(cn); }
    PROP.cup = M(new THREE.CylinderGeometry(0.06, 0.035, 0.12, 16).rotateX(Math.PI / 2), toon('#ffd040', '#9a6a00', { rim: '#ffffff', rimAmt: 1 }), 0.002); scene.add(PROP.cup);
    PROP.dagger2 = daggerMesh(0.3); scene.add(PROP.dagger2); }
  PROP.mourners = []; for (let i = 0; i < 4; i++) PROP.mourners.push(CK.townsfolk(80 + i, { umbrella: false }));
}

// ---------------------------------------------------------------- build
capture('forge', () => { buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); });
const ENV = {};
capture('school', () => { schoolBuild(); }); ENV.school = [scene.background, scene.fog];
capture('home', () => { homeBuild(); }); ENV.home = [scene.background, scene.fog];
capture('space', buildSpace); ENV.space = [hex('#020208'), null];
capture('tomb', buildTomb); ENV.tomb = [hex('#140a04'), new THREE.FogExp2(hex('#2a1408'), 0.04)];
ENV.blue = [hex('#153a7a'), null];
buildC04Props();
let CURSET = '';
const ROOTS = { forge: FORGE_ROOT, school: SCHOOL_ROOT, home: HOME_ROOT };
function showSet(spec) { const [n, v] = spec.split(':'); for (const s in SETG) SETG[s].visible = s === n; for (const s in ROOTS) ROOTS[s].visible = s === n;
  if (n === 'forge') { if (spec !== CURSET) { scene.fog = FORGE_FOG; forgeSetVariant(v || 'fire'); } } else { scene.background = ENV[n][0]; scene.fog = ENV[n][1]; }
  CURSET = spec; return n; }
// tiny helpers for this chunk
const FWD = (J, d = 1) => { const f = ap(J.Mh, 1, 0, 0); f.z = 0; return f.normalize().multiplyScalar(d); };
function faceCam(J, dist, lens = 34, o = {}) { const f = FWD(J); const side = V3(-f.y, f.x, 0); look(J.hc.clone().addScaledVector(f, dist).addScaledVector(side, o.side || 0).add(V3(0, 0, o.dz || 0)), J.hc.clone().add(V3(0, 0, o.tz ?? -0.03)), lens); }
function chalkWord(k, word, at, o = {}) { const [x, y] = Array.isArray(at) ? at : P2(at); g.save(); g.translate(x, y); g.rotate(o.ang || -0.05); g.font = `900 ${o.px || 120}px ${FXC.FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.globalAlpha = o.a ?? 1; g.fillStyle = 'rgba(240,236,226,0.92)'; g.fillText(word, 0, 0); const r = rng(3); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) g.fillRect((r() - 0.5) * 700, (r() - 0.5) * 140, 3, 2); g.restore(); }
function sepia(a) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,214,150,${a})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(80,50,20,${a * 0.4})`; g.fillRect(0, 0, W, H); g.restore(); }
function vign(a) { const gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(4,2,8,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function stdGrade(seed) { bg2.filter = 'brightness(0.6) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.45; g.drawImage(bloomC, 0, 0, W, H); g.restore(); vign(0.55); const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore(); }

let BLUE = false;
// motion QA (lead rule): node render3d.mjs c04 --stills /tmp/qa -77 prints CK.qa for every cast character in every shot it is visible in
let QA_RUN = false;
function runQA(fps = 10) { const CAST = [BRAM, LIL, ...PROP.kids, ...PROP.town, ...PROP.mourners].filter(Boolean), list = [];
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
  cache.clear(); const S = SH.find(s => t >= s.a && t < s.b) || SH[SH.length - 1], k = t - S.a; const n = showSet(S.set);
  hideK(); showP(LIL, false); showP(BRAM, false); HAM.visible = TONGS.visible = false; for (const c of PROP.kids) showP(c, false); for (const c of PROP.mourners) showP(c, false); for (const c of PROP.town) showP(c, false); VIS(PROP.extra, false); noSteam(); squash(V3(), 1, 1, 1);
  COALL.visible = false; story = u => u; POST = []; GLASS2D = 0; BLUE = false; FORGE.fireK = 1; PROP.truck.visible = PROP.gate.visible = false; PROP.dinner.visible = false; if (n === 'forge') FORGE_LIVE.bar.visible = FORGE_VAR.bar > 0;
  if (n === 'school') schoolLive(t); if (n === 'home') homeLive(t);
  S.fn(k, S.b - S.a);
  if (n === 'forge') forgeLive(t);
  if (!BLUE && !QA_RUN) gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; if (!BLUE) g.drawImage(gl.domElement, 0, 0);
  for (const f of POST) f(0);
  const seed = Math.floor(t * 30);
  if (BLUE) { } else if (n === 'forge') forgeGrade(seed); else if (n === 'school') schoolGrade(seed); else if (n === 'home') { homeOverlay(t); homeGrade(seed); } else stdGrade(seed);
  for (const f of POST) f(1);
}

// ================================================================ SHOTS
function bookFrame(J, o = {}) { const s = J.s, c = J.hip.clone().add(ap(J.Mc, (o.x ?? 0.27) * s, (o.y ?? 0.03) * s, (o.z ?? 0.38) * s));
  const xa = ap(J.Mc, 0, -1, 0), n = ap(J.Mc, -0.75, 0, 0.66).normalize(); const ya = n.clone().cross(xa).normalize(); return [c, xa, ya, n]; }
function holdBook(o = {}) { return { L: (t, J) => { const [c, xa, ya] = bookFrame(J, o); return [c.clone().addScaledVector(xa, -0.15).addScaledVector(ya, -0.04), 1]; },
  R: (t, J) => { const [c, xa, ya, n] = bookFrame(J, o); const w = o.write ? o.write(t) : null; return [w ? c.clone().addScaledVector(xa, w[0]).addScaledVector(ya, w[1]).addScaledVector(n, 0.05) : c.clone().addScaledVector(xa, 0.16).addScaledVector(ya, -0.07), 1]; } }; }
function placeBook(J, o = {}) { const [c, xa, ya, n] = bookFrame(J, o); BOOK.position.copy(c); BOOK.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa, ya, n)); BOOK.visible = true;
  if (o.pencil !== false) { const pr = LIL.hands.R.palm.position.clone(); PENCIL.position.copy(pr.addScaledVector(n, 0.02)); PENCIL.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa.clone().multiplyScalar(-1).addScaledVector(n, -0.6).normalize(), ya, xa.clone().cross(ya).multiplyScalar(-1))); PENCIL.visible = true; } }
const KANV = [V3(1.05, 3.72, 0), 2.53];                 // Kirito in front of the anvil, facing it
const BANV = [V3(-0.3, 4.3, 0), 0];                     // Bram at the anvil, facing +x
const HIT = BAR_ON.clone();
function townWalk(i, k, x, y, yaw, o = {}) { const ch = PROP.town[i]; ch._c.clear(); ch.home = [V3(x, y, 0), yaw]; ch.keys = o.keys || CK.walkKeys(-0.2 - i * 0.13, 0, 10, { L: 0.55, T: 0.5, base: P0(), arm: 0.7 });
  ch.face = o.face || [[[0, 'normal, level, dash']], [0.7 + i * 0.3], []]; showP(ch, true); return CK.pose(ch, k); }
// ---- s001 (0.00-2.10) the lane at dusk: crane down past the spitting chimney to the sign BRAM. IRON.; the door light pulses with every hammer beat
shot(0.0, 2.1, 'forge:ext_dusk', (k, d) => {
  FORGE.fireK = 0.8 + 0.4 * Math.exp(-((k % 0.62) * 9));
  townWalk(0, k, 9.4, -9, Math.PI / 2); townWalk(1, k, 9.0, 12, -Math.PI / 2);
  camL(k, d, [V3(7.4, -3.2, 7.2), V3(3.4, 3.2, 6.5)], [V3(7.6, -1.6, 2.0), V3(4.5, 1.8, 2.55)], 24, 26);
  over(() => { const c = P2(FORGE_LIVE.chimTop); const r = rng(Math.floor(k * 30)); g.save(); for (let i = 0; i < 30; i++) { const u = (i / 30 + k * 0.9) % 1; const x = c[0] + (r() - 0.5) * 60 + Math.sin(u * 8 + i) * 40 * u, y = c[1] - u * 420;
    g.fillStyle = `rgba(255,${160 + r() * 80},60,${1 - u})`; g.fillRect(x, y, 4, 4); } g.restore(); });
});
// ---- s002 (2.10-4.43) low track behind Kirito (gloves on) down the lane; people step away | reverse from inside the door over Bram's shoulder: he just jerks his chin at the anvil
shot(2.1, 3.55, 'forge:ext_dusk', (k, d) => {
  const J = K(k, [V3(6.6, -4.2, 0), Math.PI / 2], kWalk(0, 5, { T: 0.36, L: 0.6 }), [[[0, 'calm']], [0.8], [[0, 0, -0.3]]]);
  townWalk(0, k, 8.6, -1.5, Math.PI, { face: [[[0, 'normal, raised, o']], [], [[0, -0.6, 0]]] });   // a man crosses to the other side
  const st = townWalk(1, k, 5.3, 2.4, -Math.PI / 2 + 0.6, { keys: [[0, PK(P0(), { lean: -0.1, RH: [0.35, -0.1, 1.5], RHc: CURL.open, LH: [0.3, 0.15, 1.45], LHc: CURL.open, hyw: 0.5 })]], face: [[[0, 'normal, raised, o']], [], [[0, 0.6, 0]]] }); void st;
  look(J.hip.clone().add(V3(0.35, -1.7, -0.45)), J.hip.clone().add(V3(0, 2.5, 0.65)), 22);
});
shot(3.55, 4.43, 'forge:ext_dusk', (k, d) => {
  const Jb = B(k, [V3(3.55, 1.8, 0), 0], [[0, P0({ lean: 0.08, hp: -0.05, RHc: CURL.grip, RH: [0.15, -0.24, 0.78] })], [0.35, P0({ lean: 0.08, hp: -0.25, hyw: 0.0, RHc: CURL.grip, RH: [0.15, -0.24, 0.78] }), 'out'], [0.55, P0({ lean: 0.08, hp: 0.12, hyw: -0.5, RHc: CURL.grip, RH: [0.15, -0.24, 0.78] }), 'snap']],
    [[[0, 'normal, level, grim']], [0.2], [[0, 0, 0]]], {});
  K(k, [V3(6.1, 1.55, 0), Math.PI + 0.05], [[0, POCKET]], [[[0, 'calm'], [0.6, 'focus', 0.15]], [], [[0, 0, 0], [0.6, 0.4, -0.2]]]);
  look(V3(5.5, 1.15, 1.5), Jb.hc.clone().add(V3(0, 0, -0.1)), 32);
});
// ---- s003 (4.43-6.53) at anvil height: Bram hammers the glowing bar without looking up; each 2-frame strike throws sparks and a 1-frame flash
const BL3 = [0.35, 0.95, 1.55];
shot(4.43, 6.53, 'forge:fire', (k, d) => {
  B(BL3[0], BANV, blowsKeys(BL3), [[[0, 'normal, level, grim']], [], []], { tongs: true }); HAM.updateMatrixWorld(true); const HF = HAM.userData.face();   /* where the hammer face lands */
  B(k, BANV, blowsKeys(BL3), [[[0, 'normal, level, grim']], [0.7, 1.8], [[0, 0.0, -0.95]]], { tongs: true }); FORGE_LIVE.bar.visible = true; FORGE_LIVE.bar.position.x = HF.x; FORGE_LIVE.bar.position.y = HF.y;   /* the glowing bar sits under the blows; eyes down on it */
  POST.push(() => { FORGE_LIVE.bar.position.set(FORGE_LIVE.bar.userData.x0 ?? FORGE_LIVE.bar.position.x, FORGE_LIVE.bar.userData.y0 ?? FORGE_LIVE.bar.position.y, FORGE_LIVE.bar.position.z); });
  look(V3(0.95, 3.62, 0.9), V3(-0.15, 4.35, 1.12), 26);
  over(() => BL3.forEach(b => sparkFan(k, HIT, b)));
});
// ---- s004 (6.53-12.47) level XCU of Bram's face, "74" | track along the wall of knives to the chalk tally | a perfect knife, squinted at, dropped into the scrap bucket
const BL4 = [0.45, 1.15, 1.85];
shot(6.53, 8.62, 'forge:fire', (k, d) => {
  const J = B(k, BANV, blowsKeys(BL4), [[[0, 'normal, level, grim']], [1.4], [[0, 0.2, -0.6]]], { tongs: true }); FORGE_LIVE.bar.visible = false;
  const f = FWD(J); camL(k, d, [J.hc.clone().addScaledVector(f, 0.95).add(V3(0, 0, 0.02)), J.hc.clone().add(V3(0, 0, -0.02))], [J.hc.clone().addScaledVector(f, 0.75).add(V3(0, 0, 0.02)), J.hc.clone().add(V3(0, 0, -0.02))], 34);
  over(() => { popText(k, { t0: 0.15, dur: 1.8, text: '74', at: [W * 0.76, H * 0.36], px: 190, col: '#f2ece0', ang: -0.08 }); BL4.forEach(b => { if (k > b && k < b + 0.06) { g.fillStyle = 'rgba(255,200,140,0.18)'; g.fillRect(0, 0, W, H); } }); });
});
shot(8.62, 10.4, 'forge:fire', (k, d) => {
  B(k, BANV, blowsKeys([0.3, 1.0, 1.7]), [[[0, 'normal, level, grim']], [], []], { tongs: true }); FORGE_LIVE.bar.visible = false;
  const u = EASE.io(clamp(k / d, 0, 1)); look(V3(lerp(-2.3, 0.4, u), 5.05, 1.75), V3(lerp(-2.1, 0.7, u), 6.0, lerp(1.75, 2.0, u)), 30);
  over(() => { const r = rng(4); for (let i = 0; i < 12; i++) { const ph = (k * 1.6 + i * 0.37) % 2; if (ph > 0.25) continue; const p2 = V3(-2.25 + i * 0.2, 5.88, 1.8 + (i % 2) * -0.4); const [x, y] = P2(p2); FXC.star4(g, x, y, 22 * Math.sin(ph / 0.25 * Math.PI), '#fff4d8'); } });
});
shot(10.4, 12.47, 'forge:fire', (k, d) => {
  const lift = P0({ lean: 0.06, hp: 0.05, hyw: 0.15, RH: [0.45, -0.12, 1.18], RHc: CURL.grip, RHa: 1.2, LH: [0.1, 0.2, 0.78], LHc: CURL.relax });
  const keys = [[0, P0({ lean: 0.1, RH: [0.3, -0.2, 0.92], RHc: CURL.grip })], [0.35, lift, 'io'], [1.15, PK(lift, { hp: 0.04 })], [1.3, PK(lift, { RH: [0.05, -0.55, 1.0], twist: -0.45, hyw: -0.5, hp: 0.3 }), 'out'], [1.45, PK(lift, { RH: [0.0, -0.58, 0.98], twist: -0.45, RHc: CURL.open, hyw: -0.5, hp: 0.35 }), 'out'], [2.07, PK(lift, { RH: [0.05, -0.3, 0.8], RHc: CURL.relax, hyw: 0.2, hp: 0.1 })]];
  FORGE_LIVE.bar.visible = false; const J = B(k, BANV, keys, [[[0, 'normal, level, grim'], [0.5, 'rage, frown, dash', 0.15], [1.2, 'normal, level, grim', 0.15]], [1.6], [[0, 0.3, 0], [0.5, 0.5, 0.2], [1.4, 0.4, -0.2]]], { hammer: false });
  PROP.shiny.visible = true; const rel = 1.42, kn = PROP.shiny;
  if (k < rel) { const h = BRAM.hands.R.frame; kn.position.copy(h.Wr.clone().addScaledVector(h.d, 0.08)); kn.quaternion.copy(CK.frameQ(h.d, h.wT, h.n)); }
  else { const u = clamp((k - rel) / 0.28, 0, 1); kn.position.lerp(V3(-0.55, 3.55, 0.42), u); kn.position.z = lerp(kn.position.z, 0.42, u * u); kn.rotation.x += 0.4; }
  look(V3(0.95, 3.35, 1.45), V3(-0.2, 4.0, 1.15), 28);
  over(() => { if (k > 0.6 && k < 1.1) { const tip = kn.localToWorld(V3(0.15, 0.01, 0)); const [x, y] = P2(tip); const u = (k - 0.6) / 0.5; FXC.star4(g, x + u * 80, y - u * 10, 40 * Math.sin(u * Math.PI), '#ffffff'); }
    popText(k, { t0: 1.72, dur: 0.4, text: 'CLANG', at: P2(V3(-0.55, 3.55, 0.7)), px: 64, col: '#e8ecf0' }); });
});
// ---- s007 (12.47-15.79) insert: a kitchen knife on the spinning grindstone, a comet tail of sparks | outside: three taps straighten a bent garden gate, it swings shut and latches
shot(12.47, 14.3, 'forge:fire', (k, d) => {
  PROP.wheel.rotation.y = k * 18; const W0 = PROP.grind.position.clone().add(V3(0, 0, 0.95)), touch = W0.clone().add(V3(0.04, 0.0, 0.3));   /* the blade's edge on the wheel's rim (top) */
  const KO = touch.clone().add(V3(-0.24, 0, 0.012)), sx = 0.012 * Math.sin(k * 9);   /* the knife lies across the top of the wheel, edge down; small strokes along the rim */
  PROP.shiny.visible = true; PROP.shiny.position.copy(KO).add(V3(sx, 0, 0)); PROP.shiny.rotation.set(Math.PI / 2, 0, Math.PI); PROP.shiny.scale.setScalar(1.6); POST.push(() => PROP.shiny.scale.setScalar(1));
  PROP.shiny.rotation.set(-Math.PI / 2, 0, 0); PROP.shiny.position.add(V3(0, 0, 0)); PROP.shiny.updateMatrixWorld(true);
  const HND = PROP.shiny.localToWorld(V3(-0.06, 0.016, 0)), SPN = PROP.shiny.localToWorld(V3(0.12, 0.03, 0));
  B(k, [V3(W0.x - 0.78, W0.y + 0.05, 0), 0], [[0, P0({ lean: 0.3, hp: 0.35, hz: 0.74, RHc: CURL.grip, LHc: CURL.one })]], [[[0, 'normal, level, grim']], [0.9], [[0, 0, -0.8]]],
    { hammer: false, ht: { R: () => [HND.clone().add(V3(-0.05, 0.0, -0.065)), 1] } }); void SPN;   /* his fist round the handle */
  look(W0.clone().add(V3(0.02, 1.2, 0.42)), W0.clone().add(V3(0.0, 0, 0.12)), 38);   /* face-on to the disc: the round stone, its axle, the knife across the top, his hands on it */
  over(() => { const [cx, cy] = P2(W0), [ex] = P2(W0.clone().add(V3(0.3, 0, 0))), R = Math.abs(ex - cx); g.save(); g.lineCap = 'round';   /* spin streaks on the stone face */
    for (let i = 0; i < 7; i++) { const rr = R * (0.35 + i * 0.09), a0 = -k * 18 + i * 1.3; g.strokeStyle = `rgba(255,240,215,${0.35 - i * 0.03})`; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rr, a0, a0 + 0.9); g.stroke(); } g.restore(); });
  over(() => { const [x, y] = P2(touch); const r = rng(Math.floor(k * 30)); g.save(); g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const u = r(), an = Math.PI - 0.3 + (r() - 0.5) * 0.5, L2 = 120 + u * 900; g.strokeStyle = `rgba(255,${180 + r() * 70},90,${1 - u})`; g.lineWidth = 2 + r() * 3;
    g.beginPath(); g.moveTo(x + Math.cos(an) * L2 * 0.9, y + Math.sin(an) * L2 * 0.9 + u * u * 200); g.lineTo(x + Math.cos(an) * L2, y + Math.sin(an) * L2 + u * u * 220); g.stroke(); } g.restore(); });
});
shot(14.3, 15.79, 'forge:ext_dusk', (k, d) => {
  PROP.gate.visible = true; const taps = [0.25, 0.6, 0.95]; let bend = 0.35; taps.forEach(tp => { if (k > tp) bend -= 0.35 / 3; }); PROP.gateLeaf.rotation.x = bend;
  PROP.gateLeaf.rotation.z = k < 1.05 ? 0.9 : 0.9 * (1 - EASE.out(clamp((k - 1.05) / 0.3, 0, 1)));
  const hk = []; taps.forEach(tp => { hk.push([tp - 0.12, P0({ lean: 0.2, RH: [0.2, -0.3, 1.3], RHc: CURL.grip, RHa: 1.6 }), 'io']); hk.push([tp, P0({ lean: 0.28, RH: [0.42, -0.12, 0.95], RHc: CURL.grip, RHa: -0.1 }), 'in']); });
  hk.unshift([0, P0({ lean: 0.15, RH: [0.3, -0.2, 1.0], RHc: CURL.grip })]); hk.push([1.49, P0({ lean: 0.1, RH: [0.25, -0.22, 0.85], RHc: CURL.grip })]);
  B(k, [V3(8.75, -0.1, 0), -Math.PI / 2 - 0.5], hk, [[[0, 'normal, level, grim']], [1.2], [[0, 0, -0.4]]]);
  look(V3(9.6, -2.75, 1.45), V3(8.4, -0.45, 0.9), 26);
  over(() => { taps.forEach(tp => popText(k, { t0: tp, dur: 0.22, text: 'TINK', at: P2(V3(8.2, -0.5, 1.2)), px: 46, col: '#ffe0b0' })); popText(k, { t0: 1.36, dur: 0.3, text: 'CLICK', at: P2(V3(8.2, -0.1, 0.8)), px: 50, col: '#ffffff' }); });
});
// ---- s008 (15.79-20.17) townsfolk whisper behind their hands, pointing | the told story (warm, grainy): a younger Bram punches the dent out of a pickup's door; the mirror falls off | the fist-shaped dent on the other side
const WHL = new THREE.PointLight(0xffc890, 6, 5, 2); WHL.visible = false; scene.add(WHL);   // warm key from the shop door on the whisperers
shot(15.79, 17.0, 'forge:ext_dusk', (k, d) => {
  WHL.visible = true; WHL.position.set(6.6, -1.6, 2.2); POST.push(() => { WHL.visible = false; });
  const wh = (i, x, y, yaw, kw) => townWalk(i, k, x, y, yaw, { keys: [[0, PK(P0(), kw)]], face: [[[0, 'normal, raised, o']], [0.5 + i * 0.2], [[0, i % 2 ? 0.6 : -0.6, 0]]] });
  wh(0, 7.0, -2.2, Math.PI + 0.2, { RH: [0.2, -0.06, 1.4], RHc: CURL.cup, RHr: 1.3, hyw: -0.5, lean: 0.12 });   /* whisperer: hand cupped at the mouth, turned to the listener */
  wh(1, 7.5, -3.0, Math.PI - 0.9, { hyw: 0.3, lean: 0.06 });   /* listener 3/4 to camera */
  wh(2, 8.3, -2.4, Math.PI + 0.3, { LH: [0.55, 0.2, 1.35], LHc: CURL.one, hyw: 0.5, hp: -0.05 });   /* points off toward the forge */
  look(V3(5.2, -3.6, 1.5), V3(7.6, -2.5, 1.2), 26);
});
shot(17.0, 19.0, 'forge:ext_dusk', (k, d) => {
  PROP.truck.visible = true; const hitT = 0.95; PROP.dent.scale.set(1, 1, 0.02); PROP.fistDent.visible = false;   /* the dent is drawn as crumpled metal; it pops flat on the punch */
  PROP.mirror.visible = true; PROP.mirror.position.set(-0.98, 1.0, k < hitT + 0.1 ? 1.6 : Math.max(0.1, 1.6 - 4.9 * (k - hitT - 0.1) ** 2 * 2)); PROP.mirror.rotation.x = k < hitT + 0.1 ? 0 : (k - hitT) * 6;
  const door = PROP.truck.position.clone().add(V3(-0.92, 0.35, 1.05));
  const wk = CK.walkKeys(0, 0, 3, { L: 0.55, T: 0.25, base: P0({ RHc: CURL.fist, LHc: CURL.fist }) }); const end = kAt(wk, 0.75);
  const keys = wk.concat([[0.82, PK(end, { RH: [-0.12, -0.25, 1.15], RHc: CURL.fist, twist: -0.45, lean: 0.1 }), 'io'], [hitT, PK(end, { RH: [0.62, -0.05, 1.15], RHc: CURL.fist, twist: 0.25, lean: 0.25, LF: [end.LF[0] + 0.2, 0.15] }), 'snap'], [1.95, PK(end, { RH: [0.6, -0.06, 1.15], RHc: CURL.fist, twist: 0.25, lean: 0.25, LF: [end.LF[0] + 0.2, 0.15] })]]);
  B(k, [V3(5.3, 4.55, 0), 0], keys, [[[0, 'normal, level, grim'], [0.85, 'rage, frown, zigzag', 0.05], [1.3, 'normal, level, grim', 0.2]], [], [[0, 0, 0]]], { hammer: false });
  const im = FXC.impactFrame; look(V3(5.75, 2.7, 1.45), door.clone().add(V3(-0.25, 0, 0.05)), 28);
  over(() => { if (k < hitT) { const [x, y] = P2(door), [x2] = P2(door.clone().add(V3(0, 0.3, 0))), R = Math.max(125, Math.abs(x2 - x)), r = rng(11);   /* a big crumpled dent: shadowed bowl, lit lower rim, crease lines */
      g.save(); const gr = g.createRadialGradient(x - R * 0.2, y - R * 0.15, R * 0.1, x, y, R); gr.addColorStop(0, 'rgba(8,20,28,0.85)'); gr.addColorStop(0.7, 'rgba(20,45,58,0.55)'); gr.addColorStop(1, 'rgba(20,45,58,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, R, R * 0.8, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,240,210,0.85)'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, R * 0.85, R * 0.68, 0, 0.3, 2.6); g.stroke();
      g.strokeStyle = 'rgba(6,14,20,0.9)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const an = i * 0.9 + r(), l0 = R * 0.15, l1 = R * (0.6 + r() * 0.3); g.beginPath(); g.moveTo(x + Math.cos(an) * l0, y + Math.sin(an) * l0 * 0.8); g.lineTo(x + Math.cos(an + 0.15) * (l0 + l1) / 2, y + Math.sin(an + 0.15) * (l0 + l1) / 2 * 0.8); g.lineTo(x + Math.cos(an) * l1, y + Math.sin(an) * l1 * 0.8); g.stroke(); } g.restore(); }
    else if (k < hitT + 0.3) { const [x, y] = P2(door), q = (k - hitT) / 0.3; g.save(); g.strokeStyle = `rgba(255,250,230,${1 - q})`; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 60 + 300 * q, (60 + 300 * q) * 0.8, 0, 0, 7); g.stroke(); g.restore(); }   /* the door pops flat: a ring of metal snapping back */
    sepia(0.62); im(k, { t0: hitT, at: door }); popText(k, { t0: hitT, dur: 0.5, text: 'BOOM', at: [W * 0.62, H * 0.28], px: 120, col: '#ffe8b0' }); });
});
shot(19.0, 20.17, 'forge:ext_dusk', (k, d) => {
  PROP.truck.visible = true; PROP.dent.scale.set(1, 1, 0.02); PROP.fistDent.visible = false; PROP.mirror.visible = false;   /* after: the door flat as new, a glint runs across it */
  const fd = PROP.truck.position.clone().add(V3(0.92, 0.35, 1.05)); const u = EASE.snap(clamp(k / 0.18, 0, 1));
  look(fd.clone().add(V3(lerp(2.4, 0.75, u), lerp(-1.6, -0.4, u), 0.1)), fd, 30);
  over(() => { const [x, y] = P2(fd), q = clamp((k - 0.2) / 0.6, 0, 1); g.save(); g.globalCompositeOperation = 'lighter'; const gx = x - 700 + 1400 * q, gr = g.createLinearGradient(gx - 120, 0, gx + 120, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,250,235,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(gx - 160, y - 400); g.lineTo(gx + 40, y - 400); g.lineTo(gx + 160, y + 400); g.lineTo(gx - 40, y + 400); g.fill(); g.restore();
    if (k > 0.75) { const s2 = Math.sin(clamp((k - 0.75) / 0.35, 0, 1) * Math.PI) * 60; g.save(); g.fillStyle = '#fffbe8'; g.beginPath(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, rr = i % 2 ? s2 * 0.2 : s2; g.lineTo(x + 140 + Math.cos(an) * rr, y - 90 + Math.sin(an) * rr); } g.fill(); g.restore(); }   /* a sparkle: good as new */
    sepia(0.62); });
});
// ---- s009 (20.17-23.19) over Bram's shoulder, the anvil between them: "Gloves off. Touch the anvil." (he points with the hammer without looking); Kirito pulls both gloves off and pockets them
const KA0 = add(KST, { LH: [0.12, 0.24, 0.8], RH: [0.12, -0.24, 0.8], hp: 0.05 });
const GL_L = add(KA0, { LH: [0.3, 0.02, 1.12], RH: [0.32, -0.08, 1.12], cL: 0.3, cR: 0.8, prL: 1.0, hp: 0.3 }), GL_L2 = add(GL_L, { RH: [0.3, -0.26, 1.02] });
const GL_R = add(KA0, { LH: [0.3, 0.08, 1.12], RH: [0.3, -0.02, 1.12], cL: 0.8, cR: 0.3, prR: 1.0, hp: 0.3 }), GL_R2 = add(GL_R, { LH: [0.3, 0.26, 1.02] });
const POCK = add(KA0, { LH: [0.17, 0.09, 0.86], RH: [0.17, -0.09, 0.86], cL: 0.6, cR: 0.6, hp: 0.15 });
shot(20.17, 23.19, 'forge:fire', (k, d) => {
  const kk = [[0, KA0], [0.6, GL_L, 'io'], [0.9, GL_L2, 'out'], [1.2, GL_R, 'io'], [1.5, GL_R2, 'out'], [1.85, POCK, 'io'], [3.02, add(POCK, { hp: 0.25 })]];
  const J = K(k, KANV, kk, [[[0, 'focus'], [0.4, 'focus', 0.2], [2.0, 'sadK', 0.3]], [2.3], [[0, -0.3, 0.1], [0.5, 0.2, -0.6], [2.0, -0.4, -0.2]]], { bareL: k > 0.88, bareR: k > 1.48 });
  // the gloves: pulled off, carried, pushed into the pocket
  PROP.gloves.forEach((G0, i) => { const t1 = i ? 1.48 : 0.88; if (k < t1 || k > 2.0) return; G0.visible = true; const h = i ? J.wrR : J.wrL; const p = k < 1.85 ? (i ? J.wrL : J.wrR).clone().add(V3(0, 0, 0.02)) : J.hip.clone().add(ap(J.Mc, 0.13, 0, 0.12)).lerp(J.hip.clone().add(ap(J.Mc, 0.13, 0, 0.1)), (k - 1.85) / 0.15);
    G0.position.copy(p); G0.quaternion.setFromRotationMatrix(mul(Rz(KANV[1]), Ry(1.3))); void h; });
  const bk = [[0, PK(TONGSHOLD, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip })], [0.25, PK(TONGSHOLD, { RH: [0.5, -0.15, 1.12], RHc: CURL.grip, RHa: 0.25, hyw: 0.0 }), 'out'], [1.2, PK(TONGSHOLD, { RH: [0.5, -0.15, 1.12], RHc: CURL.grip, RHa: 0.2 })], [1.6, PK(TONGSHOLD, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip })]];
  const Jb = B(k, BANV, bk, [[[0, 'normal, level, dash']], [2.4], [[0, 0, -0.7]]], { tongs: true, lips: ['bram_01', 0.0] }); FORGE_LIVE.bar.visible = false;
  { const dv = J.hc.clone().sub(Jb.hc).setZ(0).normalize(), sd = V3(-dv.y, dv.x, 0); look(Jb.hc.clone().addScaledVector(dv, -0.55).addScaledVector(sd, 0.75).add(V3(0, 0, 0.15)), J.hc.clone().add(V3(0, 0, -0.5)), 28); }   /* over Bram's shoulder but wide of his head: Kirito's hands at chest height read */
});
// ---- s010 (23.19-24.59) touch_count (slow, three clumsy ticks) on the anvil face; iron floods up the left arm to the shoulder | Bram taps the iron forearm: a deep bell tone
const ANV_TOUCH = V3(0.36, 4.12, 0.845);
const KTA = [[0, add(KST, { LH: [0.5, 0.12, 0.95], cL: 0.85, ixL: 1, prL: 1.45, wfL: 0.3, lean: 0.3, hp: 0.25, hyw: 0.1, LF: [0.14, 0.13], poleL: [-0.3, 1, -0.5] })], [9, KST]];
fitTip(KTA, 0, 'L', KANV, ANV_TOUCH); KTA[1][1] = Object.assign({}, KTA[0][1]);
const IRON_ARM = k => ['iron', null, k, 'tipL'];   // with { clipShoulder: true } the front stops at the left shoulder
shot(23.19, 24.59, 'forge:fire', (k, d) => {
  const xcu = k < 0.92, rad = k < 0.75 ? 0 : 0.62 * EASE.io(clamp((k - 0.75) / 0.3, 0, 1));
  K(k, KANV, KTA, [[[0, 'focus'], [0.78, 'shock', 0.06]], [], [[0, 0.3, -0.7], [0.95, 0.6, -0.6]]], { bareL: true, bareR: true, mat: IRON_ARM(rad), clipShoulder: true });
  const tapT = 1.12; const bk = [[0, PK(TONGSHOLD, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip })], [1.0, PK(TONGSHOLD, { RH: [0.38, -0.05, 1.15], RHc: CURL.grip, RHa: 1.0 }), 'io'], [tapT, PK(TONGSHOLD, { RH: [0.58, 0.02, 1.0], RHc: CURL.grip, RHa: 0.0 }), 'in'], [1.4, PK(TONGSHOLD, { RH: [0.5, 0.0, 1.08], RHc: CURL.grip, RHa: 0.3 }), 'out']];
  const Jk10 = rig('K', story(k)), fm = Jk10.wrL.clone().lerp(KC.o.glL.position, 0.75), hitW = env(k, tapT - 0.1, tapT + 0.02) * (k < tapT + 0.2 ? 1 : 0);   // the hammer face lands on the bare iron hand (not the sleeve)
  Bhit(k, BANV, bk, [[[0, 'normal, level, dash']], [], [[0, 0.5, -0.6]]], { tongs: true }, fm.clone().add(V3(0, 0, 0.045)), hitW); FORGE_LIVE.bar.visible = false;
  if (xcu) { showP(BRAM, false); HAM.visible = false; TONGS.visible = false;   /* only his bare hand on the anvil face in the insert */
    look(ANV_TOUCH.clone().add(V3(0.08, -0.55, 0.12)), ANV_TOUCH.clone().add(V3(0, 0.0, 0.02)), 40); over(() => FXC.touchCount(k, { t0: 0, at: ANV_TOUCH, r: 150, ticks: [0.22, 0.48, 0.74], tint: '#c8c4cc' })); }
  else { look(V3(-0.25, 2.7, 1.55), V3(0.65, 4.05, 1.22), 28);
    over(() => { const dd = k - tapT; if (dd < 0 || dd > 0.35) return; const J = rig('K', story(k)); const [x, y] = P2(J.wrL.clone().lerp(KC.o.glL.position, 0.75)); g.save(); g.strokeStyle = `rgba(255,240,210,${1 - dd / 0.35})`; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x, y, 30 + i * 40 + dd * 300, 0, 7); g.stroke(); } g.restore(); popText(k, { t0: tapT, dur: 0.3, text: 'DONGG', at: [x + 180, y - 120], px: 70, col: '#e0e4ec' }); }); }
});
// ---- s011 (24.59-27.06) level close on Bram: "Soft. Again." - already turning back to his bar, not even a glance
shot(24.59, 27.06, 'forge:fire', (k, d) => {
  const bk = [[0, PK(TONGSHOLD, { RH: [0.5, 0.0, 1.08], RHc: CURL.grip, RHa: 0.3, hyw: 0.2 })], [1.75, PK(TONGSHOLD, { RH: [0.35, -0.15, 1.0], RHc: CURL.grip, RHa: 0.1, hyw: -0.7, twist: -0.3 }), 'io'], [2.47, PK(TONGSHOLD, { RH: [0.32, -0.2, 0.95], RHc: CURL.grip, hyw: -0.75, twist: -0.3 })]];   // already turning back to the bar
  const J = B(k, BANV, bk, [[[0, 'normal, level, dash']], [1.6], [[0, 0.3, -0.6], [1.3, -0.1, -0.7]]], { tongs: true, lips: ['bram_02', 0.0] }); FORGE_LIVE.bar.visible = false;
  { const H0 = BRAM.home[0].clone().add(V3(0, 0, J.hc.z)); look(H0.clone().add(V3(0.95, 0.3, 0.0)), J.hc.clone().add(V3(0, 0, -0.05)), 32); }   // locked: he turns away from us
});
// ---- s012 (27.06-35.42) reaction close, SOFT -> WEAK | the iron fist rises, Bram's scarred finger presses it down | an hour of iron by the wall clock | home for dinner
const IRONL = (J) => ['iron', null, 0.75, 'tipL'];
const KHANG = add(KST, { LH: [0.05, 0.26, 0.52], cL: 0.7, RH: [0.08, -0.24, 0.78], hp: 0.15, lean: 0.06, roll: 0.06 });
shot(27.06, 29.2, 'forge:fire', (k, d) => {
  const J = K(k, KANV, [[0, KHANG]], [[[0, 'sadK'], [1.3, 'irrit', 0.3]], [0.8], [[0, -0.4, -0.3], [1.2, 0.3, -0.5]]], { bareL: true, bareR: true, mat: IRONL(), clipShoulder: true });
  faceCam(J, 0.95, 34, { side: -0.25 });
  over(() => { const [x, y] = P2(J.hc.clone().add(ap(J.Mh, 0, 0.35, 0.05))); const u = clamp((k - 0.9) / 0.35, 0, 1); chalkWord(k, u < 0.5 ? 'SOFT' : 'WEAK', [x + (u > 0 && u < 1 ? Math.sin(k * 80) * 8 : 0), y - 20 * u], { px: 110, a: clamp(k / 0.2, 0, 1) }); });
});
shot(29.2, 31.0, 'forge:fire', (k, d) => {
  const up = add(KHANG, { LH: [0.42, 0.2, 1.28], cL: 1, poleL: [-0.3, 1, -0.6] });   // the iron fist rises like a club, chest high
  const J = K(k, KANV, [[0, KHANG], [0.55, up, 'in'], [0.9, up], [1.6, add(up, { LH: [0.42, 0.2, 0.7] }), 'io']], [[[0, 'irrit']], [], []], { bareL: true, bareR: true, mat: IRONL(), clipShoulder: true, sleevesUp: true });
  const fist = J.wrL.clone().add(J.wrL.clone().sub(J.elL).normalize().multiplyScalar(0.07)); const pr = clamp((k - 0.9) / 0.7, 0, 1);
  const fist0 = (() => { const Jx = rig('K', story(0.9)); return Jx.wrL.clone().add(Jx.wrL.clone().sub(Jx.elL).normalize().multiplyScalar(0.07)); })(); K(k, KANV, [[0, KHANG], [0.55, up, 'in'], [0.9, up], [1.6, add(up, { LH: [0.42, 0.2, 0.7] }), 'io']], [[[0, 'irrit']], [], []], { bareL: true, bareR: true, mat: IRONL(), clipShoulder: true });
  B(k, [fist0.clone().add(V3(-0.42, 0.24, 0)).setZ(0), -0.45], [[0, P0({ lean: 0.2, hp: 0.25, RHc: CURL.one, RHr: 1.4 })]], [[[0, 'normal, level, dash']], [], [[0, 0.3, -0.6]]], { ht: { R: () => [fist.clone().add(V3(-0.02, 0, 0.065)), clamp((k - 0.75) / 0.2, 0, 1)] }, hammer: false });
  { const ad = J.wrL.clone().sub(J.elL).setZ(0).normalize(), sd = V3(-ad.y, ad.x, 0); look(fist.clone().addScaledVector(sd, -0.55).addScaledVector(ad, 0.25).add(V3(0, 0, 0.5)), fist.clone().add(V3(0, 0, 0.04)), 34); }   /* from above and in front of the knuckles: the finger on top reads against the floor */   /* side-on to the forearm at chest height: the iron fist and the one finger on top */ void pr;   /* from Kirito's side: the fist and the finger pressing on top */
});
shot(31.0, 33.4, 'forge:fire', (k, d) => {
  const u = clamp(k / 2.2, 0, 1); FORGE.fireK = lerp(1, 0.18, u); PROP.minute.rotation.y = u * Math.PI * 2; PROP.hour.rotation.y = 0.4 + u * Math.PI / 6;
  K(k, [V3(1.45, 5.35, 0), -Math.PI / 2 - 0.25], [[0, add(KST, { LH: [0.04, 0.24, 0.72], RH: [0.04, -0.24, 0.72], hp: 0.05 })]], [[[0, 'gritZ']], [], [[0, 0, 0]]], { bareL: true, bareR: true, mat: ['iron', null, 60, V3(0, 0, -9)] });
  B(k, [V3(-0.9, 4.9, 0), -0.6], [[0, P0({ hz: 0.47, hx: -0.06, lean: 0.25 + 0.15 * u, hp: 0.2 + 0.5 * u, LF: [0.38, 0.13], RF: [0.36, -0.13], LH: [0.3, 0.15, 0.72], RH: [0.3, -0.15, 0.72] })]], [[[0, 'normal, level, dash'], [0.9, 'closed, level, dash', 0.4]], [], []], { hammer: false });
  look(V3(2.0, 2.4, 1.75), V3(0.45, 5.05, 1.25), 22);   // Bram dozing on his stool and the dying forge in frame
  over(() => { const [x, y] = P2(PROP.clock.position); g.save(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x, y, 90 + i * 6, -Math.PI / 2 + u * 6.28 - 0.5 - i * 0.12, -Math.PI / 2 + u * 6.28 - i * 0.12); g.stroke(); } g.restore();
    popText(k, { t0: 0.1, dur: 2.0, text: '1 HOUR', at: [x, y + 170], px: 56, col: '#f2ece0', ang: 0 }); });
});
shot(33.4, 35.42, 'home', (k, d) => {
  PROP.dinner.visible = true; const D0 = PROP.dinner.position;
  if (window.DUST) { window.DUST.visible = false; POST.push(() => { window.DUST.visible = true; }); }   /* no sunny dust at night: the specks read as snow inside the kitchen */
  const sitD = add(SIT, { LH: [0.36, 0.16, 0.86], RH: [0.36, -0.16, 0.86], cL: 0.3, cR: 0.3, hp: 0.1, lean: 0.25 });   /* slumped, forearms on the table */
  { let sk = null; scene.traverse(m => { if (!sk && m.isMesh && m.material && m.material.map && m.material.isMeshBasicMaterial && Math.abs(m.position.x - 3.9) < 0.01 && Math.abs(m.position.y - 2.1) < 0.01) sk = m; }); if (sk) { sk.material.color.set('#1a2240'); POST.push(() => sk.material.color.set('#ffffff')); } }   /* night outside */
  const dropIn = add(SIT, { hz: 0.75, lean: 0.25, LH: [0.3, 0.25, 1.1], RH: [0.3, -0.25, 1.1] });
  K(k, [D0.clone().add(V3(-0.25, -0.55, 0)), Math.PI / 2], [[0, dropIn], [0.35, sitD, 'in'], [0.45, add(sitD, { hz: 0.53 }), 'out'], [0.6, sitD]], [[[0, 'calm'], [0.7, 'joy', 0.2]], [1.5], [[0, 0, -0.3], [0.9, 0.5, -0.1]]]);
  const salt = clamp((k - 0.8) / 0.35, 0, 1); PROP.salt.position.set(lerp(0.2, -0.1, salt), lerp(0.25, 0.0, salt), 0.795);
  L(k, [D0.clone().add(V3(0.25, 0.55, 0)), -Math.PI / 2], [[0, P0({ hz: 0.53, hx: -0.04, lean: 0.12, LF: [0.38, 0.13], RF: [0.36, -0.13], LH: [0.3, 0.2, 1.0], RH: [0.3, -0.2, 1.0] })], [0.8, P0({ hz: 0.53, hx: -0.04, lean: 0.12, LF: [0.38, 0.13], RF: [0.36, -0.13], LH: [0.3, 0.2, 1.0], RH: [0.32, 0.02, 1.0] })], [1.15, P0({ hz: 0.53, hx: -0.04, lean: 0.25, LF: [0.38, 0.13], RF: [0.36, -0.13], LH: [0.3, 0.2, 1.0], RH: [0.6, 0.0, 1.0], RHc: CURL.open }), 'out']],
    [[[0, 'normal, level, dash'], [0.8, 'happy, level, smile', 0.2]], [0.5], [[0, 0, -0.3]]]);
  look(D0.clone().add(V3(-1.55, 0.35, 1.35)), D0.clone().add(V3(0, 0.05, 0.98)), 24);   /* over his shoulder: Lilia 3/4 front pushing the salt */   // medium two-shot across the table
});
// ---- s015a-e (35.42-40.22) a year of evenings in one locked-off frame, the window the clock of the scene: heat (autumn) | hammer (snow) | the first quench cracks (insert) | Lilia brings him back (spring) | the third quench rings clean (summer)
let SEASON = '';
function season(sn) { if (sn === SEASON) return; SEASON = sn; FORGE_VARIANTS.fire.season = sn; forgeSetVariant('fire'); }
const LOCKED = () => look(V3(2.6, 0.9, 2.2), V3(-1.1, 4.2, 0.95), 23);
const KNEEL_ANV = add(KST, { hz: 0.42, lean: 0.25, LF: [0.25, 0.14], RF: [-0.35, -0.12], RFz: 0, LH: [0.48, 0.05, 0.98], RH: [0.1, -0.25, 0.6], cL: 0.4, hp: 0.0, poleL: [-0.3, 1, -0.4] });
function ghosts(k, n, col) { pre(() => { g.save(); g.globalAlpha = 0.1; for (let i = 0; i < n; i++) { g.fillStyle = col; g.fillRect((i * 37 + k * 900) % W, 0, 6, H); } g.restore(); }); }
shot(35.42, 36.38, 'forge:fire', (k, d) => {
  season('autumn'); over(() => card(k, 'AUTUMN', -0.8, 9.8));   /* the year reads: a season card on every beat */ K(k, [V3(-2.55, 3.1, 0), Math.PI - 0.2], [[0, add(KST, { LH: [0.62, 0.1, 0.88], cL: 0.5, lean: 0.4, hp: 0.15, LF: [0.18, 0.13] })]], [[[0, 'gritZ']], [], []], { bareL: true, bareR: true, mat: IRON_ARM(0.62), clipShoulder: true });
  B(k, [V3(-2.4, 4.3, 0), -Math.PI / 2 - 0.3], [[0, P0({ lean: 0.3 + 0.1 * Math.sin(k * 12), RH: [0.4, -0.15, 0.9 + 0.08 * Math.sin(k * 12)], LH: [0.4, 0.15, 0.9 + 0.08 * Math.sin(k * 12)], RHc: CURL.grip, LHc: CURL.grip })]], [[[0, 'normal, level, dash']], [], []], { hammer: false });
  L(k, [V3(3.2, 1.0, 0), Math.PI - 0.5], [[0, P0({ hz: 0.5, hx: -0.04, lean: 0.15, LF: [0.38, 0.13], RF: [0.36, -0.13], hp: 0.25 })]], [[[0, 'normal, level, dash']], [], []], { ht: holdBook({ write: t => [0.05 + 0.01 * Math.sin(t * 20), -0.03] }) }); placeBook(LIL._c.get(k.toFixed(5)) || CK.rigC(LIL, k));
  LOCKED(); over(() => { const J = rig('K', story(k)); const [x, y] = P2(J.wrL); softDot(x, y, 120, 'rgba(255,110,40,A)', 0.6); });
});
shot(36.38, 37.22, 'forge:fire', (k, d) => {
  season('snow'); over(() => card(k, 'WINTER', -0.8, 9.8));   /* the year reads: a season card on every beat */ const J = K(k, KANV, [[0, KNEEL_ANV]], [[[0, 'gritZ']], [], []], { bareL: true, bareR: true, mat: IRON_ARM(0.62), clipShoulder: true });
  B(k, BANV, blowsKeys([0.15, 0.55]), [[[0, 'normal, level, dash']], [], []], { tongs: false }); FORGE_LIVE.bar.visible = false;
  LOCKED(); over(() => { sparkFan(k, J.wrL.clone().lerp(J.elL, 0.4), 0.15, { s: 0.6 }); sparkFan(k, J.wrL.clone().lerp(J.elL, 0.4), 0.55, { s: 0.6 }); });
});
shot(37.22, 38.06, 'forge:fire', (k, d) => {
  const bar = FORGE_BARREL.clone(); const dunk = EASE.in(clamp(k / 0.12, 0, 1));
  const J = K(k, [bar.clone().add(V3(0.5, -0.32, 0)), 2.55], [[0, add(KST, { LH: [0.55, 0.08, 1.15 - 0.6 * dunk], cL: 0.6, lean: 0.35 + 0.25 * dunk, hz: 0.8 - 0.06 * dunk, hp: 0.25 })], [0.3, add(KST, { LH: [0.5, 0.08, 0.55], cL: 0.6, lean: 0.6, hz: 0.74, hp: 0.25 }), 'snap'], [0.45, add(KST, { LH: [0.5, 0.08, 0.55], cL: 0.6, lean: 0.45, hz: 0.78, hp: -0.1, hz: 0.88, LF: [0.04, 0.12], RF: [-0.03, -0.12] }), 'out']],
    [[[0, 'gritZ'], [0.14, 'pain', 0.04]], [], []], { bareL: true, bareR: true, mat: IRON_ARM(0.62), clipShoulder: true, sleevesUp: true });   /* sleeves pushed up: the crack shows on iron skin, not on cloth */
  const u = EASE.snap(clamp(k / 0.15, 0, 1)), c = bar.clone().add(V3(0.15, -0.1, 0.95)); look(bar.clone().add(V3(lerp(-0.75, -0.6, u), lerp(0.55, 0.45, u), lerp(1.75, 1.65, u))), bar.clone().add(V3(0.2, -0.15, 0.92)), 30);   /* down onto the barrel rim: the arm plunges, steam beside it */   // from across the barrel: his face over the steam
  steam(k, bar.clone().add(V3(0, 0, 0.85)), [0.4, 0.4], 22, { size: 0.45, rise: 1.4, op: 0.6, rate: 1.4 });
  over(() => { const [x, y] = P2(J.wrL.clone().lerp(J.elL, 0.15));   /* the crack is at the waterline on his iron wrist, the hand is under water */
    if (k > 0.1) { const rr = 40 + (k - 0.1) * 500; g.save(); g.strokeStyle = `rgba(220,235,255,${clamp(1 - (k - 0.1) / 0.6, 0, 1)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y + 10, rr, rr * 0.35, 0, 0, 7); g.stroke(); g.restore(); }
    if (k > 0.14) { g.save(); g.strokeStyle = '#fff4c0'; g.shadowColor = '#ffb040'; g.shadowBlur = 20; g.lineWidth = 5; g.beginPath(); const r = rng(5); let px = x - 60, py = y - 20; g.moveTo(px, py); for (let i = 0; i < 7; i++) { px += 18; py += (r() - 0.5) * 30; g.lineTo(px, py); } g.stroke(); g.restore(); }
    if (k > 0.14 && k < 0.14 + 1 / 30) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); } popText(k, { t0: 0.16, dur: 0.5, text: 'CRACK', at: [x + 200, y - 160], px: 96, col: '#ffffff' }); });
});
shot(38.06, 39.02, 'forge:fire', (k, d) => {
  season('spring'); over(() => card(k, 'SPRING', -0.8, 9.8));   /* the year reads: a season card on every beat */ const HJ = V3(1.55, 2.95, 1.0);
  K(k, [V3(1.15, 3.35, 0), -0.4], [[0, add(KST, { RH: [0.38, -0.12, 1.0], cR: 0.55, hp: 0.15 })]], [[[0, 'sadK'], [0.7, 'focus', 0.3]], [], [[0, 0.3, -0.5]]], { bareL: true, bareR: true, mat: ['skin', 'iron', 2.1 * EASE.out(clamp((k - 0.35) / 0.5, 0, 1)), HJ] });
  L(k, [V3(1.76, 3.43, 0), -1.7], [[0, P0({ lean: 0.15, hp: 0.25 })]], [[[0, 'normal, level, dash']], [], []], { bareR: true, ht: { R: () => [HJ.clone().add(V3(0.06, 0.0, 0.0)), 1] } });
  B(k, [V3(-1.0, 3.7, 0), -0.3], [[0, P0({ lean: 0.1 })]], [[[0, 'normal, level, dash']], [], []], { hammer: false });
  LOCKED(); over(() => FXC.touchCount(k, { t0: 0, at: HJ, r: 70, color: 'yellow', ticks: [0.1, 0.2, 0.3], pace: 'snap', tint: '#fff2b8' }));
});
shot(39.02, 40.22, 'forge:fire', (k, d) => {
  season('summer'); over(() => card(k, 'SUMMER', -0.8, 9.8));   /* the year reads: a season card on every beat */ const bar = FORGE_BARREL.clone(); const lift = EASE.out(clamp(k / 0.35, 0, 1));
  const J = K(k, [bar.clone().add(V3(0.5, -0.32, 0)), 2.55], [[0, add(KST, { LH: [0.55, 0.08, 0.75 + 0.35 * lift], cL: 0.6, lean: 0.3, hp: 0.25 })]], [[[0, 'focus'], [0.45, 'awe', 0.12]], [], [[0, 0.1, -0.7], [0.5, 0.1, -0.8]]], { bareL: true, bareR: true, mat: IRON_ARM(0.62), clipShoulder: true });
  const tap = 0.55, fa = KC.o.glL.position.clone().add(V3(0, 0, 0.06)),   /* the tap lands on the bare iron fist, not on the sleeve */ tw = env(k, tap - 0.1, tap + 0.03) * (k < tap + 0.2 ? 1 : 0); Bhit(k, [bar.clone().add(V3(-0.15, -1.05, 0)), 0.9], [[0, P0({ RH: [0.35, -0.1, 1.25], RHc: CURL.grip, RHa: 1.0 })], [tap, P0({ RH: [0.5, 0.05, 1.08], RHc: CURL.grip, RHa: 0.0 }), 'in'], [0.75, P0({ RH: [0.4, -0.1, 1.05], RHc: CURL.grip, hp: 0.0 }), 'out'], [0.9, P0({ RH: [0.4, -0.1, 1.05], RHc: CURL.grip, hp: 0.18 }), 'io'], [1.1, P0({ RH: [0.4, -0.1, 1.05], RHc: CURL.grip, hp: 0.0 }), 'io']],
    [[[0, 'normal, level, dash']], [], [[0, 0.3, -0.3]]], { stepAt: fa.clone() }, fa, tw);   /* step in toward the fist he taps */
  steam(k, J.wrL.clone(), [0.2, 0.2], 10, { size: 0.2, rise: 0.5, op: 0.4 });
  { const f = FWD(J); look(J.wrL.clone().addScaledVector(f, 1.6).add(V3(0, 0, 0.35)), J.wrL.clone().lerp(J.hc, 0.4), 26); }   /* summer payoff: facing him across the raised iron forearm, the tap and the ring read */
  over(() => { const dd = k - tap; if (dd < 0) return; const [x, y] = P2(KC.o.glL.position); g.save(); for (let i = 0; i < 4; i++) { const r = 40 + ((dd * 260 + i * 60) % 260); g.strokeStyle = `rgba(255,245,220,${0.8 * (1 - r / 300) * clamp(1 - dd / 0.65, 0, 1)})`; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } g.restore();
    popText(k, { t0: tap, dur: 0.6, text: 'TINNNG', at: [x + 220, y - 140], px: 70, col: '#fff6d8' }); });
});
// ---- s016 (40.22-44.44) top-down into the forge bed: his iron hand in the coals goes dull red to orange from the fingertips | Bram lowers the glowing arm into the barrel a finger's width at a time
const COALL = new THREE.PointLight(0xff8a3a, 4.5, 1.4, 2); COALL.visible = false; scene.add(COALL);   // warm coal light on the arm in the forge bed (s016a reads in the dusk)
KMAT.hot = { b: '#ff9a3a', m: '#d8521a', s: '#7a1a08', sp: '#fff2a0', k: 0.12, pat: 1, e: 0.2 };
shot(40.22, 41.9, 'forge:fire', (k, d) => {
  season('dusk'); const J = K(k, [V3(-2.55, 3.1, 0), Math.PI - 0.2], [[0, add(KST, { LH: [0.5, 0.12, 0.92], cL: 0.4, lean: 0.3, hp: 0.25 })]], [[[0, 'gritZ']], [], []], { bareL: true, bareR: true, mat: ['hot', 'iron', 0.04 + 0.32 * EASE.io(clamp(k / 1.5, 0, 1)), 'tipL'] , clipShoulder: true });
  const h = J.wrL.clone(); look(h.clone().add(V3(0.55, -0.55, 0.45)), h.clone().add(V3(-0.1, 0, -0.03)), 32);
  COALL.position.copy(h.clone().add(V3(-0.12, 0.05, -0.12))); COALL.intensity = 4.5 * (0.9 + 0.1 * Math.sin(k * 23)); COALL.visible = true;
  pre(() => { const [x, y] = P2(h); const c2 = document.createElement('canvas'); c2.width = 700; c2.height = 500; c2.getContext('2d').drawImage(cv, x - 350, y - 250, 700, 500, 0, 0, 700, 500);
    g.save(); for (let yy = 0; yy < 500; yy += 5) g.drawImage(c2, 0, yy, 700, 5, x - 350 + Math.sin(yy * 0.07 + k * 12) * 5, y - 250 + yy, 700, 5); g.restore(); softDot(x, y, 260, 'rgba(255,120,30,A)', 0.35); });
});
shot(41.9, 44.44, 'forge:fire', (k, d) => {
  const bar = FORGE_BARREL.clone(); const dip = k2 => 0.04 * Math.floor(clamp(k2 / 0.55, 0, 4)) + 0.03 * Math.sin(Math.PI * ((k2 / 0.55) % 1));
  const J = K(k, [bar.clone().add(V3(0.5, -0.32, 0)), 2.55], [[0, add(KST, { LH: [0.5, 0.06, 0.86], cL: 0.6, lean: 0.36, hp: 0.3 })]], [[[0, 'gritZ'], [0.9, 'restK', 0.5]], [], [[0, 0.3, -0.5]]], { bareL: true, bareR: true, mat: ['hot', 'iron', 0.36, 'tipL'] , clipShoulder: true, sleevesUp: true });   /* sleeve up: the glowing forearm joins hand to arm */
  // move the iron arm down in steps (Bram's hands guide it at the wrist and elbow)
  const z = dip(k); for (const n of ['glL', 'thL', 'th2L', 'nl0L', 'nl1L', 'nl2L', 'nl3L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL', 'faL', 'cuffL']) KC.o[n].position.z -= z;
  B(k, [bar.clone().add(V3(-0.38, -0.45, 0)), 0.75], [[0, P0({ lean: 0.38, hz: 0.7, hp: 0.3, RHc: CURL.hold, LHc: CURL.hold })]], [[[0, 'normal, level, dash']], [1.8], [[0, 0, -0.6]]],
    { hammer: false, ht: { R: () => [J.wrL.clone().add(V3(0, 0, 0.05 - z)), 1] } });   /* one hand guides the wrist; he stands upright beside the barrel, his head clear of Kirito's */
  steam(k, bar.clone().add(V3(0, 0, 0.85)), [0.3, 0.3], 9, { size: 0.3, rise: 0.6, op: 0.35, rate: 0.3, drift: 0.15 });
  look(bar.clone().add(V3(-0.15, 1.2, 1.35)), bar.clone().add(V3(0.25, -0.4, 1.05)), 24);   // across the barrel at its height: the glowing arm dips, both faces (heads apart, not one double blob)
  over(() => { const wz = bar.z + 0.86, h = KC.o.glL.position.clone(); h.z = wz; const [x, y] = P2(h); const ph = (k % 0.55) / 0.55;   /* a ripple ring at the waterline on every finger-width dip */
    g.save(); g.strokeStyle = `rgba(220,235,255,${0.8 * (1 - ph)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, 40 + 140 * ph, (40 + 140 * ph) * 0.32, 0, 0, 7); g.stroke(); g.restore(); });
});
// ---- s018 (44.44-46.96) level close on Bram through drifting steam: "Angry metal cracks." - then a beat of stillness
shot(44.44, 46.96, 'forge:fire', (k, d) => {
  const J = B(k, BANV, [[0, PK(TONGSHOLD, { RH: [0.3, -0.2, 0.9], RHc: CURL.grip, hyw: 0.45, hp: 0.0 })]], [[[0, 'normal, level, dash']], [2.1], [[0, 0, 0]]], { tongs: true, lips: ['bram_03g', 0.0] }); FORGE_LIVE.bar.visible = false;
  const f = FWD(J); look(J.hc.clone().addScaledVector(f, 0.9).add(V3(0, 0, 0.02)), J.hc.clone().add(V3(0, 0, -0.03)), 34);
  steam(k, J.hc.clone().addScaledVector(f, 0.45).add(V3(0, 0, -0.35)), [0.5, 0.5], 12, { size: 0.35, rise: 0.5, op: 0.35, rate: 0.25, drift: 0.2 });
});
// ---- s019 (46.96-48.46) "It is real." push in on a rejected blade in the scrap bucket, split clean across the middle
shot(46.96, 48.46, 'forge:fire', (k, d) => {
  const B0 = PROP.bucket.position.clone().add(V3(0.02, 0.0, 0.6)); PROP.broken.visible = true; PROP.broken.position.copy(B0); PROP.broken.rotation.set(0, 0, 0.5);   /* two real pieces on top of the pile, the tip knocked off by a finger's width */
  PROP.broken.scale.setScalar(1.5); const wasC = PROP.cracked.visible; PROP.cracked.visible = false; POST.push(() => { PROP.broken.visible = false; PROP.cracked.visible = wasC; });
  over(() => { PROP.broken.updateMatrixWorld(true); const r = rng(7);   /* a bright fresh fracture face along both edges of the break */
    g.save(); g.strokeStyle = '#fffbe8'; g.shadowColor = '#ffffff'; g.shadowBlur = 8; g.lineWidth = 3; for (const [ox, node] of [[0, PROP.broken], [0, PROP.broken.userData.tip]]) { g.beginPath(); [[0.15, 0.003], [0.16, 0.009], [0.145, 0.016], [0.16, 0.023], [0.15, 0.03]].forEach(([x, y], i) => { const [px, py] = P2(node.localToWorld(V3(x + ox, y, 0.003))); g[i ? 'lineTo' : 'moveTo'](px, py); }); g.stroke(); } void r; g.restore(); });
  camL(k, d, [B0.clone().add(V3(0.35, -0.45, 0.4)), B0.clone().add(V3(0.1, 0.03, 0))], [B0.clone().add(V3(0.32, -0.2, 0.32)), B0.clone().add(V3(0.2, 0.1, 0))], 34, 40);   /* the push-in ends on the break, both pieces in frame */
});
// ---- s020 (48.46-52.47) blueprint: a hot bar dunked too fast; the shell goes dark and squeezes, the core stays hot; cracks open from the inside out; sticker (FACT)
shot(48.46, 52.47, 'forge:fire', (k, d) => {
  BLUE = true; look(V3(0, 0, 10), V3(0, 1, 0), 30);
  over(() => { const bp = FXC.blueprint(k, { t0: 0, title: 'STEEL · QUENCH', sub: 'SECTION A-A' }); const cx = 640, cy = 560, R = 290, u = Math.min(k, 2.0) / 3.4 + Math.max(0, k - 2.6) / 3.4;
    bp.label('BAR, SECTION A-A', cx, 150, ss(u * 6), { size: 40 }); bp.circle(cx, cy, R, ss(u * 4), { w: 6 }); bp.circle(cx, cy, R * 0.62, ss(u * 4 - 0.4), { dash: [16, 12], w: 3 });
    const cool = ss((u - 0.25) * 4); bp.circle(cx, cy, R - 18, cool, { w: 30, color: 'rgba(10,25,70,0.85)' });
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2; bp.arrow(cx + Math.cos(a) * (R + 90), cy + Math.sin(a) * (R + 90), cx + Math.cos(a) * (R + 20), cy + Math.sin(a) * (R + 20), ss((u - 0.3) * 5 - i * 0.05), { w: 4 }); }
    const hot = '#ffb060'; bp.circle(cx, cy, R * 0.55, ss((u - 0.2) * 4), { color: hot, glow: '#ff7a20', w: 7 }); bp.label('CORE: STILL HOT', cx, cy, ss((u - 0.35) * 5), { color: hot, glow: '#ff7a20', size: 32 });
    bp.label('SHELL: COLD, SHRINKS', cx, cy + R + 130, ss((u - 0.4) * 5), { size: 32 });
    const cr = ss((u - 0.5) * 3.5), r = rng(77); for (let j = 0; j < 4; j++) { const a0 = j * 1.6 + 0.5; const pts = [[cx + Math.cos(a0) * R * 0.5, cy + Math.sin(a0) * R * 0.5]]; let a = a0; for (let s2 = 1; s2 <= 7; s2++) { a += (r() - 0.5) * 0.4; const rr = R * (0.5 + s2 * 0.075); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } bp.line(pts, cr, { w: 5, color: '#ffffff' }); }
    const bx = 1420, by = 470; bp.rect(bx - 170, by + 60, 340, 320, ss(u * 4)); bp.line([[bx - 170, by + 150], [bx + 170, by + 150]], ss(u * 4 - 0.5), { dash: [10, 10], w: 3 }); bp.rect(bx - 22, by - 120 + 140 * ss((u - 0.15) * 4), 44, 300, ss(u * 4 - 0.3), { w: 5 });
    bp.dim(bx - 170, by + 420, bx + 170, by + 420, 'WATER 20 °C', ss((u - 0.2) * 4));
    FXC.sticker(k, { t0: 2.0, t1: 3.6, big: 'TOO FAST = CRACK', cap: 'surface hardens before the core', src: 'Production Machining', at: [1420, 190], ang: 0.07, w: 700 }); });
});
// ---- s021 (52.47-55.04) "Bram is not talking about steel." over Kirito's shoulder: Bram drops the cracked blade back in the bucket without looking at it; he is looking at Kirito
shot(52.47, 55.04, 'forge:fire', (k, d) => {
  const J = K(k, KANV, [[0, add(KST, { LH: [0.06, 0.25, 0.76], RH: [0.06, -0.25, 0.76], cL: 0.6, cR: 0.6, hp: 0.05 })]], [[[0, 'calm']], [1.4], []], { bareL: true, bareR: true });
  const rel = 0.6; const keys = [[0, P0({ lean: 0.05, hyw: -0.15, RH: [0.25, -0.38, 1.0], RHc: CURL.pinch, RHr: 0.8 })], [rel, P0({ lean: 0.05, hyw: -0.15, RH: [0.0, -0.42, 0.85], RHc: CURL.open })], [2.57, P0({ lean: 0.05, hyw: -0.15, RH: [0.05, -0.3, 0.75], RHc: CURL.relax })]];
  const Jb = B(k, [V3(-0.35, 4.05, 0), -0.35], keys, [[[0, 'normal, level, dash']], [1.8], [[0, 0.1, 0]]], { hammer: false });
  PROP.cracked.visible = true; if (k < rel) { const h = BRAM.hands.R.frame; PROP.cracked.position.copy(h.Wr.clone().addScaledVector(h.d, 0.08)); PROP.cracked.quaternion.copy(CK.frameQ(h.d, h.wT, h.n)); }
  else { const u = clamp((k - rel) / 0.25, 0, 1); PROP.cracked.position.lerp(PROP.bucket.position.clone().add(V3(0, 0, 0.45)), u); }
  look(J.hc.clone().add(V3(0.75, -0.7, 0.05)), Jb.hc.clone().add(V3(0, 0, -0.2)), 40);
  over(() => popText(k, { t0: rel + 0.25, dur: 0.35, text: 'clank', at: P2(PROP.bucket.position.clone().add(V3(0, 0, 0.5))), px: 48, col: '#e8ecf0' }));
});
// ---- s022 (55.04-59.46) flash: a test sheet "D-" in his gloved hand | low on the steel bin: he kicks it, it dents and rolls spilling paper, students flinch | back in the forge he looks away from Bram's stare
shot(55.04, 55.85, 'school', (k, d) => {
  const J = K(k, [V3(0.2, 14.5, 0), Math.PI / 2], [[0, add(KST, { RH: [0.35, -0.08, 1.2], cR: 0.85, prR: 0.6, hp: 0.35 })]], [[[0, 'irrit']], [], [[0, 0, -0.6]]]);
  look(J.wrR.clone().add(V3(0.05, -0.55, 0.25)), J.wrR.clone().add(V3(0, 0.05, 0.05)), 34);
  over(() => { const [x, y] = P2(J.wrR.clone().add(V3(0, 0.1, 0.14))); g.save(); g.translate(x, y - 60); g.rotate(-0.1 + 0.03 * Math.sin(k * 30)); g.fillStyle = '#f6f2e8'; g.fillRect(-230, -300, 460, 600); g.strokeStyle = 'rgba(80,120,200,0.4)'; g.lineWidth = 2;
    for (let yy = -220; yy < 280; yy += 34) { g.beginPath(); g.moveTo(-210, yy); g.lineTo(210, yy); g.stroke(); } g.fillStyle = '#2a2a5a'; g.font = `700 30px ${FXC.FONT.mono}`; g.fillText('TEST 4 · PHYSICS', -200, -250);
    g.fillStyle = '#d82a2a'; g.font = `900 210px ${FXC.FONT.big}`; g.fillText('D−', -60, 60); g.lineWidth = 8; g.strokeStyle = '#d82a2a'; g.beginPath(); g.ellipse(40, -10, 190, 120, -0.1, 0, 7); g.stroke(); g.restore();
    if (k < 1 / 30) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); } });
});
shot(55.85, 58.2, 'school', (k, d) => {
  const kick = 0.55, B0 = V3(0.25, 15.3, 0);
  const keys = kWalk(0, 2, { T: 0.3, L: 0.45, base: add(KST, { cL: 0.9, cR: 0.9, lean: 0.12 }) }); const e = kAt(keys, 0.42);
  keys.push([kick - 0.12, add(e, { RF: [e.RF[0] - 0.25, -0.12], hz: 0.78, lean: 0.0, twist: 0.25, RH: [-0.05, -0.3, 0.85], LH: [0.15, 0.3, 0.95] }), 'io']);
  keys.push([kick, add(e, { RF: [e.RF[0] + 0.62, -0.05], RFz: 0.32, hz: 0.78, lean: -0.25, twist: -0.25, air: 0, RH: [0.15, -0.35, 0.95], LH: [-0.05, 0.35, 0.9] }), 'snap']);
  keys.push([kick + 0.14, add(e, { RF: [e.RF[0] + 0.62, -0.05], RFz: 0.32, hz: 0.78, lean: -0.25, twist: -0.25, RH: [0.15, -0.35, 0.95], LH: [-0.05, 0.35, 0.9] })]);   /* hold the kick extended */
  keys.push([1.2, add(e, { RF: [e.RF[0] + 0.25, -0.1], hz: 0.8, lean: 0.08 }), 'out']);
  K(k, [V3(0.25, 14.05, 0), Math.PI / 2], keys, [[[0, 'angryZ'], [0.4, 'gritZ', 0.06], [1.2, 'irrit', 0.3]], [], [[0, 0, -0.5]]]);
  const fly = clamp((k - kick) / 1.6, 0, 1); PROP.bin.position.copy(B0.clone().add(V3(0.1 * fly, 1.5 * EASE.out(fly), Math.max(0, Math.sin(Math.PI * clamp(fly * 3, 0, 1)) * 0.2) + 0.17 * ss(fly * 4))));   /* dented, it hits the floor and rolls toward the students, staying in frame */
  if (!window.SCHOOL_BINS) { window.SCHOOL_BINS = []; scene.updateMatrixWorld(true); SETG.school.traverse(m => { if (m.isMesh && !PROP.bin.getObjectById(m.id) && m.getWorldPosition(V3()).distanceTo(V3(1.0, 16.5, 0.275)) < 0.1) window.SCHOOL_BINS.push(m); }); }
  window.SCHOOL_BINS.forEach(m => m.visible = false); POST.push(() => window.SCHOOL_BINS.forEach(m => m.visible = true));   /* no duplicate bin from the set */
  PROP.bin.rotation.set(k > kick ? Math.PI / 2 * ss((k - kick) / 0.25) : 0, 0, 0); PROP.binBody.scale.set(k > kick ? 0.8 : 1, 1, 1); PROP.binBody.rotation.y = k > kick ? (k - kick) * 9 : 0;
  PROP.papers.forEach((p2, i) => { const r = rng(i + 4); const u = clamp((k - kick - 0.1 * i) / 1.2, 0, 1); p2.visible = u > 0; p2.position.copy(B0.clone().add(V3((r() - 0.5) * 1.2 * u, 1.6 * u * (0.5 + r()), 0.6 * Math.sin(Math.PI * u) + 0.01))); p2.rotation.set(r() * 3 * u + (u >= 1 ? 0 : 0), r() * 4 * u, r() * 6); if (u >= 1) p2.rotation.set(0, 0, r() * 6); });
  for (const [i, x, y, yaw] of [[1, -1.0, 16.8, -Math.PI / 2 + 0.3], [2, 1.1, 17.6, -Math.PI / 2 - 0.4], [5, -0.6, 18.8, -Math.PI / 2]]) { const ch = PROP.kids[i]; ch._c.clear(); ch.home = [V3(x, y, 0), yaw]; const fl = k > kick + 0.05;
    ch.keys = [[0, P0()], [kick + 0.05, P0()], [kick + 0.18, P0({ lean: -0.2, hz: 0.74, RH: [0.15, -0.15, 1.35], LH: [0.15, 0.15, 1.35], RHc: CURL.open, LHc: CURL.open, hp: -0.2 }), 'snap']]; ch.face = [[[0, 'normal, level, dash'], [kick + 0.06, 'wide, raised, o', 0.05]], [], [[0, 0, 0]]]; showP(ch, true); CK.pose(ch, k); void fl; }
  look(V3(-1.05, 12.75, 0.55), V3(0.35, 15.0, 0.78), 19);   // low and wide enough for his whole body, the foot on the bin
  over(() => popText(k, { t0: kick, dur: 0.4, text: 'BANG', at: P2(B0.clone().add(V3(0, 0, 0.8))), px: 110, col: '#ffffff' }));
});
shot(58.2, 59.46, 'forge:fire', (k, d) => {
  const J = K(k, KANV, [[0, add(KST, { LH: [0.06, 0.25, 0.76], RH: [0.06, -0.25, 0.76], cL: 0.6, cR: 0.6, hp: 0.05, hyw: 0 })], [0.35, add(KST, { LH: [0.06, 0.25, 0.76], RH: [0.06, -0.25, 0.76], cL: 0.6, cR: 0.6, hp: 0.2, hyw: 0.6 }), 'io']],
    [[[0, 'sadK']], [], [[0, 0, -0.5], [0.25, 0.9, -0.6]]], { bareL: true, bareR: true });
  faceCam(J, 0.9, 34, { side: 0.25 });
});
// ---- s023 (59.46-64.01) tilt up from the anvil past the chalk tally to the sky-iron hammer on its rusty nail, push to the silvery grain | the grain dissolves into a streak of fire over the mountains at night
shot(59.46, 62.3, 'forge:fire', (k, d) => {
  B(k, BANV, blowsKeys([0.5, 1.4, 2.3]), [[[0, 'normal, level, grim']], [], []], { tongs: true }); FORGE_LIVE.bar.visible = false;
  const N = FORGE_NAIL.clone(), u = EASE.io(clamp(k / 2.0, 0, 1)), pu = EASE.io(clamp((k - 1.9) / 0.9, 0, 1));
  look(V3(0.35, 4.6 + 0.35 * pu, lerp(1.0, 2.15, u)), V3(0.2, 6.0, lerp(0.95, 2.2, u)), lerp(28, 48, pu));
  over(() => { const [x, y] = P2(N.clone().add(V3(0, -0.05, -0.25))); g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(Math.floor(k * 8)); for (let i = 0; i < 10; i++) FXC.star4(g, x + (r() - 0.5) * 120, y + (r() - 0.5) * 70, 6 + r() * 8 * pu, 'rgba(230,240,255,0.8)'); g.restore(); });
});
function nightSky(k, streak) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#04061a'); gr.addColorStop(0.7, '#1a2050'); gr.addColorStop(1, '#3a2a40'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const r = rng(3); g.fillStyle = '#fff'; for (let i = 0; i < 300; i++) { g.globalAlpha = 0.3 + r() * 0.7; g.fillRect(r() * W, r() * H * 0.7, 2, 2); } g.globalAlpha = 1;
  g.fillStyle = '#0a0c1a'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 40) g.lineTo(x, H * 0.72 - 120 * Math.sin(x * 0.004) - 60 * Math.sin(x * 0.011 + 1) - (Math.abs(x - W * 0.62) < 260 ? (260 - Math.abs(x - W * 0.62)) * 0.9 : 0)); g.lineTo(W, H); g.fill();
  const u = clamp(streak, 0, 1), x0 = W * 0.1, y0 = H * 0.05, x1 = W * 0.75, y1 = H * 0.62, hx = lerp(x0, x1, u), hy = lerp(y0, y1, u);
  g.save(); g.globalCompositeOperation = 'lighter'; const tg = g.createLinearGradient(hx, hy, hx - (x1 - x0) * 0.4, hy - (y1 - y0) * 0.4); tg.addColorStop(0, 'rgba(255,240,200,1)'); tg.addColorStop(0.2, 'rgba(255,150,60,0.8)'); tg.addColorStop(1, 'rgba(255,80,20,0)');
  g.strokeStyle = tg; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx - (x1 - x0) * 0.4, hy - (y1 - y0) * 0.4); g.stroke(); softDot(hx, hy, 90, 'rgba(255,230,180,A)', 0.9); g.restore(); }
shot(62.3, 64.01, 'forge:fire', (k, d) => {
  BLUE = true; look(V3(0.35, 5.6, 2.2), FORGE_NAIL.clone(), 60);
  over(() => { nightSky(k, k / 1.7); if (k < 0.35) { gl.render(scene, cam); g.save(); g.globalAlpha = 1 - k / 0.35; g.drawImage(gl.domElement, 0, 0); g.restore(); } vign(0.5); });
});
// ---- s025 (64.01-67.31) cutaway: two small planets collide in slow motion; the crust peels, the shining iron core splits into chunks that tumble at the lens | one chunk with the same crosshatch; sticker (FACT)
shot(64.01, 67.31, 'space', (k, d) => {
  const hit = 0.9, u = clamp((k - hit) / 2.4, 0, 1);
  PROP.planetA.position.set(lerp(-14, -6.2, clamp(k / hit, 0, 1)), 0, 0); PROP.planetB.position.set(lerp(12, -1.4, EASE.in(clamp(k / hit, 0, 1))) + (k > hit ? 1.2 * u : 0), 0.5, 0.3);   /* they actually meet: rims overlap at the hit */
  PROP.planetA.visible = k < hit + 0.1; PROP.core.visible = k >= hit; PROP.core.position.set(-6.2 + 2 * u, 0, 0); PROP.core.scale.setScalar(1 - 0.6 * u);
  PROP.chunks.forEach((c2, i) => { c2.visible = k >= hit; c2.position.copy(V3(-4, 0, 0).addScaledVector(c2.userData.v, 3 + 9 * u * c2.userData.s)).add(V3(-14 * u * (i % 3 === 0 ? 1 : 0), 0, 0)); c2.rotation.set(k * c2.userData.s, k * 0.7, k * 0.3 * i); });
  PROP.planetB.visible = true; PROP.planetB.scale.set(k < hit ? 1 : 1 - 0.55 * u, k < hit ? 1 : 1 + 0.2 * u * (1 - u), k < hit ? 1 : 1 - 0.4 * u);   /* the grey planet crumples too */
  look(V3(-2 - 6 * u, -34 + 14 * u, 6 - 3 * u), V3(-3 - 4 * u, 0, 0), 30);
  over(() => { if (k > hit && k < hit + 0.06) { g.fillStyle = 'rgba(255,240,220,0.8)'; g.fillRect(0, 0, W, H); } const [x, y] = P2(V3(-4, 0, 0)); if (k > hit) softDot(x, y, 500 * (1 - u * 0.6), 'rgba(255,170,80,A)', 0.55 * (1 - u));
    FXC.sticker(k, { t0: 1.4, t1: 3.05, big: '4 BILLION YEARS', cap: 'iron from a broken planet core', src: 'Britannica, iron meteorites', at: [W * 0.7, H * 0.8], ang: -0.08, w: 720 }); });
});
// ---- s026 (67.31-74.75) a torchlit stone tomb (generic, invented): mourners kneel around a young king | the dagger of sky iron laid on his chest, the lid slides over | the scale gag: the plain dagger outweighs a heap of gold
function mourners(k) { PROP.mourners.forEach((ch, i) => { const a = [-0.3, -0.95, -1.6, -2.2][i]; ch._c.clear(); ch.home = [V3(Math.cos(a) * 1.75, 0.2 + Math.sin(a) * 1.25, 0), a + Math.PI];   /* all on the near side and ends, a head apart: none hides behind the slab */
  ch.keys = [[0, P0({ hz: 0.36, lean: 0.35, hp: 0.75, LF: [0.25, 0.13], RF: [-0.3, -0.13], LH: [0.25, 0.1, 0.95], RH: [0.25, -0.1, 0.95], LHc: CURL.hold, RHc: CURL.hold })]]; ch.face = [[[0, 'closed, sad, dash']], [], []]; showP(ch, true); CK.pose(ch, k + i); }); }
function tombLive(k) { PROP.torches.forEach((L2, i) => L2.intensity = 6 * (0.8 + 0.25 * Math.sin(k * 11 + i * 2) + 0.1 * Math.sin(k * 23 + i))); }
shot(67.31, 70.6, 'tomb', (k, d) => {
  tombLive(k); mourners(k); PROP.lid.position.set(0, 0.2 - 1.6, 0.82); PROP.scale.visible = false; PROP.coins.forEach(c => c.visible = false); PROP.cup.visible = PROP.dagger2.visible = false;
  camL(k, d, [V3(0.6, -3.0, 2.8), V3(0, 0.2, 0.8)], [V3(0.9, -2.7, 2.15), V3(-0.1, 0.2, 0.9)], 22, 24);   /* stays high enough to see the king over the bowed heads */
  over(() => { const r = rng(2); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const x = (r() * W + k * 20 * (r() - 0.5)) % W, y = (r() * H + k * 15) % H; g.fillStyle = 'rgba(255,220,160,0.35)'; g.fillRect(x, y, 3, 3); } g.restore();
    FXC.sticker(k, { t0: 1.3, t1: 3.0, big: '3,300 YEARS', cap: "a king's dagger of sky iron", src: 'Eos, 2016 study', at: [W * 0.68, H * 0.24], ang: 0.06, w: 680 }); });
});
shot(70.6, 72.55, 'tomb', (k, d) => {
  tombLive(k); PROP.scale.visible = false; PROP.coins.forEach(c => c.visible = false); PROP.cup.visible = PROP.dagger2.visible = false;
  const sl = EASE.io(clamp((k - 0.9) / 0.9, 0, 1)); PROP.lid.position.set(0, 0.2 - 1.6 * (1 - sl), 0.82 + 0.12 * (1 - sl) * 0);
  const D0 = PROP.dagger.position.clone(); mourners(k); camL(k, 1.0, [D0.clone().add(V3(-0.2, -0.75, 1.1)), D0.clone().add(V3(-0.3, 0.02, 0))], [D0.clone().add(V3(-0.22, -0.65, 0.95)), D0.clone().add(V3(-0.3, 0.02, 0))], 28, 30);   /* the crowned head at frame left: the hands on the hilt are his */
  over(() => { const [x, y] = P2(D0); g.save(); g.globalCompositeOperation = 'lighter'; FXC.star4(g, x + 60, y - 10, 30 * Math.max(0, Math.sin(k * 3)), '#ffffff'); g.restore(); });
});
shot(72.55, 74.75, 'tomb', (k, d) => {
  tombLive(k); for (const c of PROP.mourners) { showP(c, false); for (const sk of c.skirts || []) sk.mesh.visible = false; for (const m of c.all || []) m.visible = false; if (c.o && c.o.face) c.o.face.visible = false; } PROP.lid.position.set(0, 0.2, 0.82); PROP.scale.visible = true; const drop = 0.55, u = EASE.back(clamp((k - drop) / 0.25, 0, 1));
  const tilt = lerp(-0.18, 0.38, u); /* rotation about y: end z = -x sin(tilt); gold heavy first, then the dagger end goes down */ PROP.beam.rotation.y = tilt; const S0 = PROP.scale.position;
  PROP.pans.forEach(pg => { const sd = pg.userData.sd; pg.position.set(sd * 0.7 * Math.cos(tilt), 0, 1.3 - sd * 0.7 * Math.sin(tilt) - 0.47); });
  const gold = PROP.pans[0].position.clone().add(S0), dpan = PROP.pans[1].position.clone().add(S0); const fly = clamp((k - drop - 0.12) / 0.8, 0, 1);
  PROP.coins.forEach((c, i) => { c.visible = true; const r = rng(i + 1); const base = gold.clone().add(V3((r() - 0.5) * 0.25, (r() - 0.5) * 0.25, 0.04 + (i % 5) * 0.012));
    const fl = i % 4 === 0 ? fly : 0;   /* only a few coins bounce off; the heap stays in the rising pan */
    c.position.copy(base.add(V3((r() - 0.5) * 0.6 * fl, -0.3 * fl * r(), Math.max(0, 0.6 * fl - 0.9 * fl * fl)))); if (fl > 0.99) c.position.z = Math.max(0.01, c.position.z); c.rotation.set(fl * 9 * r(), fl * 7, 0); });
  PROP.cup.visible = true; PROP.cup.position.copy(gold.clone().add(V3(0.05, 0.02, 0.1))); PROP.cup.rotation.y = 0.3;   /* the goblet stays on the heap */
  PROP.dagger.visible = false; PROP.dagger2.visible = true; const dz = k < drop ? lerp(1.0, 0.05, clamp(k / drop, 0, 1) ** 2) : 0.05; PROP.dagger2.position.copy(dpan.clone().add(V3(-0.12, 0, dz))); PROP.dagger2.rotation.set(Math.PI / 2, 0, 0);
  look(V3(0, -4.4, 1.5), V3(0, -1.9, 1.0), 30);
  over(() => popText(k, { t0: drop, dur: 0.5, text: 'THUNK', at: P2(dpan.clone().add(V3(0, 0, 0.4))), px: 80, col: '#ffffff' }));
});
// ---- s028 (74.75-76.72) "Bram keeps his on a nail." hard cut from the treasure: the priceless hammer swaying on a bent rusty nail each time Bram strikes the anvil below; a web strand
const BL28 = [0.3, 0.95, 1.6];
shot(74.75, 76.72, 'forge:fire', (k, d) => {
  B(k, BANV, blowsKeys(BL28), [[[0, 'normal, level, dash']], [], []], { tongs: true }); FORGE_LIVE.bar.visible = false;
  let sw = 0; for (const b of BL28) if (k > b) sw += Math.sin((k - b) * 14) * Math.exp(-(k - b) * 4) * 0.06; FORGE_LIVE.hammer.rotation.y = sw;
  look(V3(1.0, 2.0, 1.6), V3(0.2, 5.0, 1.75), 40);   // the hammer on its nail top-frame, Bram striking below
  over(() => { { const [hx, hy] = P2(FORGE_NAIL.clone().add(V3(0, 0, -0.2))), sl = 95, cx = y => hx + (hy - y) * 0.6;   /* a hard slit of daylight on the hammer, the wall dark around it */
      g.save(); g.fillStyle = 'rgba(8,4,2,0.5)'; g.beginPath(); g.rect(0, 0, W, H); g.moveTo(cx(-10) - sl, -10); g.lineTo(cx(H * 0.75) - sl, H * 0.75); g.lineTo(cx(H * 0.75) + sl, H * 0.75); g.lineTo(cx(-10) + sl, -10); g.closePath(); g.fill('evenodd');
      g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(hx, hy - 200, hx, hy + 260); gr.addColorStop(0, 'rgba(255,225,170,0.28)'); gr.addColorStop(1, 'rgba(255,225,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx(-10) - sl, -10); g.lineTo(cx(H * 0.75) - sl, H * 0.75); g.lineTo(cx(H * 0.75) + sl, H * 0.75); g.lineTo(cx(-10) + sl, -10); g.closePath(); g.fill(); g.restore(); }
    const a = P2(FORGE_NAIL.clone().add(V3(0.0, -0.02, -0.25))), b = P2(FORGE_NAIL.clone().add(V3(0.6, 0.0, 0.25))); g.save(); g.strokeStyle = 'rgba(230,230,240,0.45)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 30 + sw * 200, b[0], b[1]); g.stroke(); g.restore();
    BL28.forEach(bb => sparkFan(k, HIT, bb, { s: 0.6, flash: false })); });
});
// ---- s029 (76.72-78.58) over Bram's shoulder: Kirito's bare left hand (glass nail, brass freckle) drifts up toward the hammer; "Don't touch it." without looking up, mid-strike; the hand freezes an inch away
const K29 = [V3(0.55, 5.4, 0), Math.PI / 2 + 0.35];   // under the hammer: his hand can get an inch from it
shot(76.72, 78.58, 'forge:fire', (k, d) => {
  const up = add(KST, { cL: 0.18, prL: 1.4, hp: -0.45, hyw: 0.15, lean: 0.1, poleL: [-0.3, 1, -0.2] }); up.LH = toKey(K29, up, FORGE_NAIL.clone().add(V3(0.03, -0.24, -0.4)));   // a hand-width below and beside the handle: clearly NOT touching
  const J = K(k, K29, [[0, add(KST, { hp: -0.3 })], [0.6, add(up, { LH: [0.45, 0.15, 1.5] }), 'io'], [0.95, up, 'out'], [1.86, up]], [[[0, 'awe'], [1.0, 'shock', 0.05]], [], [[0, 0, 0.7], [1.0, 0.4, 0.3]]], { bareL: true, bareR: true });
  const Jb = B(k, BANV, blowsKeys([0.35, 1.0]), [[[0, 'normal, level, dash']], [], [[0, 0.2, -0.7]]], { tongs: true, lips: ['bram_04g', 0.0] }); FORGE_LIVE.bar.visible = false;
  { const f = FWD(J), sd = V3(-f.y, f.x, 0), hp = J.wrL.clone(); look(hp.clone().addScaledVector(sd, 1.3).addScaledVector(f, -0.15).add(V3(0, 0, -0.05)), hp.clone().lerp(FORGE_NAIL, 0.45).addScaledVector(f, -0.05), 26); }   /* side profile along the wall: the frozen hand and the gap to the handle read */   /* behind him: the hand an inch from the hammer on its nail */   /* over Bram's shoulder (he strikes below, back to us): Kirito 3/4 front, his hand at the hammer */
  over(() => { BL28.slice(0, 2).forEach((bb, i) => sparkFan(k, HIT, [0.35, 1.0][i], { s: 0.5, flash: false })); });
});

// ================================================================ page ready
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
