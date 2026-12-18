// c09 "Not yet" (absorb_touch, ch-D): the cold forge at night, the sky iron in Kirito's gloved fist; the chalk tally "TOUCHES: 214" and "SOFT.";
// Lilia: "He liked you. He just said it in metal."; the left glove on Bram's nail; the mountain answers; the town map; Vey rises from the crater, 30 m of magma.
// Shots and timing: film/absorb_touch/shots/c09.yml (scenes/chd/shots.js). Stills: node render3d.mjs c09 --stills dir t...; video: bash render_par.sh c09 out.mp4
DUR = 54.75;
//#include sets/forge.js
//#include sets/town.js
//#include lib/kmat.js
//#include scenes/chd/lips.js
//#include scenes/chd/shots.js
//#include scenes/chd/kit.js
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
chdInit(CK, FX);
//#include lib/kmarks.js
//#include scenes/chd/kirito.js
const { P0, PK, CURL } = CK;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;   // no strikes by Kirito here: the smear would read as a blade
const S9 = CHD_SHOTS.c09;
const at = (id, k = 0) => S9[id].t0 + k;

// ================================================================ places
const ANV = FORGE_ANVIL, ANV_TOP = 0.86, NAIL = FORGE_NAIL;
const B_HOME = [V3(ANV.x - 0.66, ANV.y + 0.02, 0), 0.0];
const K_ANV = V3(1.45, 3.75, 0), K_ANV_YAW = Math.atan2(ANV.y - 3.75, ANV.x - 1.45);          // Kirito at the cold anvil, the nail and the chalk wall behind it
const L_BENCH = V3(3.05, 5.2, 0), L_YAW = Math.atan2(3.75 - 5.2, 1.45 - 3.05);                   // Lilia on a crate by the bench, in the shadow
const CHALK_C = V3(1.85, FORGE_Y1 - 0.012, 1.75);                                                 // the chalk board on the back wall (sets/forge.js)

// ================================================================ sets (forge and town share the origin: one per shot; the volcano can join the forge exterior)
const SETS = { forge: [], town: [], volc: [] };
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); buildTown(); townLights();
const VOLC_ROOT = new THREE.Group(); scene.add(VOLC_ROOT);
{ const a0 = new Set(TOWN_ROOT.children), n0 = scene.children.length; buildVolcano(); for (const o of [...TOWN_ROOT.children.filter(c => !a0.has(c)), ...scene.children.slice(n0).filter(c => c !== VOLC_ROOT)]) VOLC_ROOT.add(o); }
const SETV = { cur: null, v: null };
function useSet(name, v, volc = false) {
  const key = name + (volc ? '+v' : '');
  if (SETV.cur !== key) { townShow(name === 'town'); forgeShow(name === 'forge'); VOLC_ROOT.visible = name === 'town' || volc; for (const k in SETS) for (const o of SETS[k]) o.visible = k === name; SETV.cur = key; SETV.v = null; cam.far = name === 'town' || volc ? 1400 : 200; cam.updateProjectionMatrix(); }
  if (SETV.v !== v) { if (name === 'forge') { forgeSetVariant(v); VAR.cur = v; } else townSetVariant(v); SETV.v = v; }
}
const ANVIL_M = FORGE_ROOT.children.filter(o => o.isMesh && Math.hypot(o.position.x - ANV.x, o.position.y - ANV.y) < 0.5 && o.position.z > 0.45 && o.position.z < 1.0);
ANVIL_M.forEach(o => { o.scale.multiplyScalar(1 - 0.55 * 0.6); o.position.z = lerp(o.position.z, 0.52, 0.6); });   // the anvil as Vey left it (chunk 8): sunk and thinned

// ================================================================ the chalk wall: rows of strokes in fives, "TOUCHES: 214" in heavy capitals, "SOFT." below
function chalkTex(count, word, o = {}) {
  return texCanvas(1100, 640, (c, w, h) => {
    const r = rng(9); c.clearRect(0, 0, w, h);
    const g2 = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.6); g2.addColorStop(0, 'rgba(14,10,8,.55)'); g2.addColorStop(1, 'rgba(14,10,8,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(236,232,222,.9)'; c.lineCap = 'round';
    let n = 0; const cols = 19, gw = 52, gh = 50;
    for (let gi = 0; n < count; gi++) { const gx = 40 + (gi % cols) * gw, gy = 22 + (o.dy || 0) + Math.floor(gi / cols) * (gh + 6);
      for (let k = 0; k < 4 && n < count; k++, n++) { c.lineWidth = 3 + r() * 1.5; c.beginPath(); const x = gx + k * 9 + (r() - 0.5) * 3; c.moveTo(x, gy + (r() - 0.5) * 4); c.lineTo(x + (r() - 0.5) * 5, gy + gh - 10 + (r() - 0.5) * 6); c.stroke(); }
      if (n < count) { c.lineWidth = 3.4; c.beginPath(); c.moveTo(gx - 6, gy + gh - 16); c.lineTo(gx + 40, gy + 8); c.stroke(); n++; } }
    for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(230,226,216,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); }
    const chalk = (txt, x, y, size, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.textAlign = 'left'; c.lineJoin = 'round'; c.lineCap = 'round';   /* hand-lettered: every letter its own tilt, size and baseline, stroked twice like a chalk stick */
      c.font = `800 ${size}px "PB Display", "Arial Black", sans-serif`; const tw = c.measureText(txt).width * 1.06; let cx = -tw / 2;
      for (const ch of txt) { const sz = size * (0.92 + r() * 0.16), a = (r() - 0.5) * 0.16, dy = (r() - 0.5) * size * 0.1; c.save(); c.translate(cx, dy); c.rotate(a); c.font = `800 ${sz}px "PB Display", "Arial Black", sans-serif`;
        c.fillStyle = 'rgba(240,236,226,.9)'; c.fillText(ch, 0, 0); c.fillStyle = 'rgba(240,236,226,.25)'; c.fillText(ch, 2 + r() * 3, -1 - r() * 2); c.restore();
        cx += c.measureText(ch).width * (1.02 + r() * 0.08); }
      c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.6})`; c.fillRect((r() - 0.5) * size * txt.length * 0.7, -size + r() * size, 1 + r() * 3, 1 + r() * 2); } c.restore(); };
    if (o.header) chalk(o.header, w * 0.5, h * 0.72, 74, -0.02);
    if (word) chalk(word, w * 0.5, h * 0.94, 92, 0.015);
  });
}
const CH_TEX = { full: chalkTex(214, 'SOFT.', { header: 'TOUCHES: 214' }), hid: chalkTex(214, '', { header: 'TOUCHES: 214' }) };
const CHALK_FLAT = FORGE_LIVE.chalkM, CHALK_LIT = new THREE.MeshLambertMaterial({ map: CH_TEX.full, transparent: true, depthWrite: false, color: hex('#ffffff') }); FORGE_LIVE.chalk.material = CHALK_LIT; FORGE_LIVE.chalkM = CHALK_LIT;   /* chalk is lit by the scene: it shows in the moonbeam and falls off in the dark, not an overlay */
for (const o of FORGE_ROOT.children) if (o.geometry && o.geometry.type === 'TorusGeometry' && Math.abs(o.position.x - 1.0) < 0.06 && o.position.y > FORGE_Y1 - 0.1 && o.position.z > 1.9) o.position.x = -0.55;
FORGE_LIVE.chalk.scale.set(1.15, 1.15, 1);

// ================================================================ props
function skyHammer(snap) {
  const G = new THREE.Group(), inner = FORGE_LIVE.hammer.clone(true); inner.rotation.set(-Math.PI / 2, 0, 0); inner.position.set(0, 0.3, 0); G.add(inner); scene.add(G);
  if (snap) inner.position.y = 0.16;
  if (snap) { inner.children.forEach((c, i) => { if (i === 2) c.scale.z = 0.4; if (i >= 3) c.visible = false; });
    const spl = M(new THREE.ConeGeometry(0.014, 0.05, 5), toon('#c8a070', '#4a3018', { rim: '#ffe0b0' }), 0.003); scene.remove(spl); spl.position.set(0.004, -0.06, -0.24); spl.rotation.x = Math.PI / 2; inner.add(spl);
    const spl2 = M(new THREE.ConeGeometry(0.009, 0.035, 4), toon('#c8a070', '#4a3018'), 0.002); scene.remove(spl2); spl2.position.set(-0.008, -0.06, -0.23); spl2.rotation.set(Math.PI / 2 + 0.3, 0, 0.2); inner.add(spl2); }
  G.userData.inner = inner; return G;
}
const SNAP = skyHammer(true); SNAP.userData.gz = 0.03;
FORGE_LIVE.hammer.visible = false;   // the nail is empty since chunk 8
// a crate for Lilia, kid-size things Bram made (apron on a hook, a low stool, tongs with leather-wrapped handles), two pickle jars on a shelf
const CRATE = box(0.5, 0.4, 0.42, toon('#7a5a3a', '#2a1a0c', { rim: '#ffd0a0', mid: '#5a3e26' }), [L_BENCH.x, L_BENCH.y + 0.05, 0.21]);
const KIDAPRON = M(geo(...ellipGeo(0.02, 0.15, 0.26, 14, 8)), toon('#8a5a36', '#2a1408', { rim: '#ffb070', mid: '#5a3820' }), 0.004); KIDAPRON.position.set(FORGE_X1 - 0.05, 2.75, 1.45);
const LOWSTOOL = new THREE.Group(); { const m = toon('#8a6a44', '#2a1a0c', { rim: '#ffd0a0' }); const top = M(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 16).rotateX(Math.PI / 2), m, 0.005); scene.remove(top); top.position.z = 0.3; LOWSTOOL.add(top);
  for (let k = 0; k < 3; k++) { const a = k * 2.09, leg = M(geo(...capsuleGeo(0.3, 0.014, 0.014, 6, 2)), m, 0.003); scene.remove(leg); segPlace(leg, V3(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.29), V3(Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0)); LOWSTOOL.add(leg); }
  LOWSTOOL.position.set(0.95, 5.15, 0); scene.add(LOWSTOOL); }
const JARS = [0, 1].map(i => { const j = new THREE.Group(); const gl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 16).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: hex('#9ab89a'), transparent: true, opacity: 0.7 })); j.add(gl2);
  const lid = M(new THREE.CylinderGeometry(0.063, 0.063, 0.02, 16).rotateX(Math.PI / 2), toon('#c8a040', '#5a4010', { rim: '#fff' }), 0.002); scene.remove(lid); lid.position.z = 0.09; j.add(lid);
  const pk = M(geo(...ellipGeo(0.025, 0.025, 0.06, 10, 6)), toon('#6a8a3a', '#2a3a10'), 0.002); scene.remove(pk); j.add(pk); scene.add(j); return j; });
const SHELF = V3(-0.8, FORGE_Y1 - 0.18, 1.62);
const SHARDS = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(0.025 + (i % 3) * 0.01), new THREE.MeshLambertMaterial({ color: hex('#b8d8b8'), transparent: true, opacity: 0.8 })); scene.add(m); return m; });
FORGE_ROOT.add(box(0.6, 0.22, 0.03, toon('#6a4a30', '#20140a', { rim: '#ffd0a0' }), [SHELF.x, SHELF.y, SHELF.z - 0.1])); FORGE_ROOT.add(CRATE, KIDAPRON, LOWSTOOL, ...JARS);
// the left glove hung on the nail (a limp glove prop)
const BARS = new THREE.Group(); scene.add(BARS); FORGE_ROOT.add(BARS);
const IRONB = toon('#3a3a42', '#0e0e12', { rim: '#ffb080', rimAmt: 1 }), HOTB = flatM('#ff7a20', 1.6);
function barHalf(hot) { const g2 = new THREE.Group(); const m = M(new THREE.BoxGeometry(0.2, 0.026, 0.026), IRONB, 0.004); scene.remove(m); m.position.x = 0.1; g2.add(m); if (hot) { const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.028, 0.028), HOTB); h2.position.x = 0.17; g2.add(h2); } BARS.add(g2); return g2; }
const BA1 = barHalf(false), BA2 = barHalf(false), BA2b = barHalf(false), BA2c = barHalf(true), BB1 = barHalf(false), BB2 = barHalf(false);
const BRH2 = CK.makeHand([], toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), null, 0.005), BRARM2 = M(geo(...capsuleGeo(0.45, 0.034, 0.03, 12, 3)), toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), 0.005);   // Bram's right hand and forearm on the hammer in the bend insert
{ const HOTA = flatM('#4a3830', 1), COLDB = toon('#2a2e3c', '#06070c', { rim: '#b8c8ff', rimAmt: 1.2 }); for (const b of [BA1, BA2, BA2b, BA2c]) b.children[0].material = HOTA; for (const b of [BB1, BB2]) b.children[0].material = COLDB; }   /* bar A is cooled, dull iron with a faint warm cast (it bends); bar B is quenched, blue-black (it snaps): both dark against the pale anvil */
const BAR_A_OLD = new THREE.Group(), BAR_A = BAR_A_OLD, BAR_B = new THREE.Group();

const GHOSTMARK = (() => { const tx = texCanvas(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(235,215,190,.16)'; c.filter = 'blur(12px)'; c.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.16); c.fillRect(w * 0.43, h * 0.18, w * 0.14, h * 0.74); });
  const m = plane(0.26, 0.52, new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, color: hex('#c8b8a0') }), V3(FORGE_NAIL.x, FORGE_Y1 - 0.008, FORGE_NAIL.z - 0.24), V3(0, -1, 0)); FORGE_ROOT.add(m); return m; })();
// ================================================================ characters
setupKirito(); setupBram(); BR.home = B_HOME;
const LI = CK.person('lilia14', { home: [L_BENCH, L_YAW], keys: [[0, P0()]] }); castFaceSetup(LI);
const NB = CK.notebookProp(); LI.held.L = NB; NB.userData.gz = 0.03;
const VEYP = CK.person('vey', { home: [V3(0, 0, 0), 0], keys: [[0, P0()]] }); castFaceSetup(VEYP);
const GIANT = CK.lavaGiant({ home: [V3(0, 0, 0), -Math.PI / 2], keys: [[0, P0({ hz: 0.7, lean: 0.14 })]] });
const FOLK = Array.from({ length: 5 }, (_, i) => { const f = CK.townsfolk(41 + i * 5, { umbrella: false, home: [V3(0, 0, 0), 0] }); castFaceSetup(f); return f; });
function visG(ch, v) { for (const m of ch.all) m.visible = v; ch.light.visible = ch.light2.visible = v; }
const KST = P({ twist: 0, lean: 0.05, hz: 0.8, hp: 0, LF: [0.04, 0.13], RF: [-0.05, -0.13], LH: [0.04, 0.22, 0.73], RH: [0.04, -0.22, 0.73], cL: 0.55, cR: 0.55, idle: 1, poleL: [-0.3, 0.4, -1], poleR: [-0.3, -0.4, -1] });
// Kirito holds the snapped sky-iron hammer in his gloved right fist (head up), the left glove until s014
const T = { look: at('s002', 2.6), brush: at('s005', 6.2), step: at('s008', 0.15), turn: at('s011', 0.1), glOff: at('s014', 0.4), hang: at('s014', 0.75), out: at('s014', 1.1), quake: at('s014', 1.25) };
const KH = add(KST, { RH: [0.25, -0.2, 0.95], cR: 0.9, prR: 0.3, poleR: [-0.4, -1, -0.6] });
const KUP = add(KST, { RH: [0.36, -0.04, 1.4], cR: 0.9, prR: 0.1, hp: 0.12, hyw: -0.12, poleR: [-0.5, -1, -0.2] });
const KBR = add(KH, { LH: [0.42, 0.22, 1.35], cL: 0.1, prL: 1.2, lean: 0.12, hp: 0.15, hyw: 0.1 });
const kKeys = [[0, KH], [at('s002', 0.4), KH], [at('s002', 1.6), add(KH, { cR: 0.82 }), 'io'], [at('s002', 1.75), add(KH, { cR: 0.92 }), 'snap'],
  [T.look - 0.45, add(KH, { cR: 0.92 })], [T.look - 0.02, KUP, 'io'], [at('s004') - 0.01, KUP], [at('s004'), add(KH, { hyw: 0.9, hp: -0.15 })], [at('s005', 4.4), add(KH, { hyw: 0.5, hp: -0.1 }), 'io'],
  [T.brush - 0.4, KBR, 'io'], [T.brush + 0.3, add(KBR, { LH: [0.42, 0.26, 1.28] }), 'io'], [T.step, add(KH, { hx: -0.35, hy: -0.25, hyw: 0.8 }), 'io'],
  [T.turn, add(KH, { hx: -0.35, hy: -0.25, hyw: -0.6, hp: 0.05 }), 'io'], [at('s011', 2.9), add(KH, { hx: -0.35, hy: -0.25, hyw: -0.75, hp: 0.0 })],
  [at('s012', 3.0), add(KH, { hx: -0.35, hy: -0.25, hyw: 0.8, hp: -0.1 })], [at('s014') - 0.01, add(KH, { hx: -0.35, hy: -0.25, hyw: 0.8, hp: -0.1 })]];
const K_FACE9 = [[[0, 'normal, level, grim'], [at('s002', 1.6), 'normal, frown, grim', 0.2], [T.look, 'normal, sad, dash', 0.3], [at('s004'), 'normal, raised, dash', 0.1], [at('s005', 4.6), 'normal, frown, dash', 0.3],
  [at('s008'), 'normal, raised, o', 0.2], [at('s009', 0.1), 'rage, frown, zigzag', 0.1], [at('s011', 0.4), 'normal, raised, dash', 0.2], [at('s011', 2.0), 'normal, sad, dash', 0.3], [at('s012', 3.0), 'normal, level, grim', 0.3],
  [at('s014'), 'normal, level, grim'], [at('s015'), 'wide, raised, o', 0.1], [at('s021'), 'normal, level, grim']],
  [at('s002', 1.0), at('s004', 0.8), at('s005', 5.5), at('s011', 1.4), at('s012', 4.0), at('s014', 0.6)], [[0, 0.2, -0.3], [T.look, 0.4, 0.2], [at('s004', 0.1), 0.8, 0.3], [T.brush - 0.3, 0.6, 0.3], [at('s008'), 0.5, 0.1], [T.turn - 0.1, -0.6, 0], [at('s012', 3.0), 0.5, 0.3], [at('s015'), 0, 0.8]]];
CHD.kFace = K_FACE9; CHD.kTalk = [];
// Lilia: sits on the crate in the shadow, notebook on her knees; stands into the moonlight for her line, points round the forge on "metal"
const LSIT = P0({ hz: 0.48, lean: 0.12, hp: 0.15, LF: [0.38, 0.12], RF: [0.36, -0.12], LH: [0.24, 0.1, 0.66], RH: [0.25, -0.09, 0.67], LHc: CURL.hold, RHc: CURL.relax, LHr: 0.6 });
const LST = P0({ LH: [0.12, 0.18, 0.85], LHc: CURL.hold, LHr: 0.8, RH: [0.05, -0.2, 0.74] });
const LPT = PK(LST, { RH: [0.45, -0.3, 1.3], RHc: CURL.point, RHr: 0.3, twist: -0.25, hyw: -0.4 });
/* two real steps out of the shadow into the moon slab, then on "metal" the arm sweeps OUT: the low stool (her right), then across to the kid apron on the wall (her left) */
const LW = (hx, lf, rf, o = {}) => PK(LST, Object.assign({ LF: [Math.max(-0.12, Math.min(0.14, lf - hx)), 0.1], RF: [Math.max(-0.12, Math.min(0.14, rf - hx)), -0.1], hz: 0.94 }, o));   /* steps stay under the hips; legs nearly straight */   /* hx = how far along her walk (the walk itself moves LI.home in s011) */
LI.keys = [[0, LSIT], [at('s011') - 0.4, LSIT], [at('s011', 0.1), LW(0.1, 0.1, 0.05), 'io'], [at('s011', 0.45), LW(0.35, 0.55, 0.05, { LFz: 0 }), 'io'], [at('s011', 0.8), LW(0.62, 0.55, 0.75), 'io'], [at('s011', 1.3), LW(0.68, 0.62, 0.75), 'io'],
  [at('s011', 1.55), LW(0.68, 0.62, 0.75, { RH: [0.5, -0.3, 1.12], RHc: CURL.point, RHr: 0.3, twist: -0.25, hyw: -0.5 }), 'out'],
  [at('s011', 2.3), LW(0.68, 0.62, 0.75, { RH: [0.55, -0.35, 1.05], RHc: CURL.point, RHr: 0.3, twist: -0.3, hyw: -0.55 }), 'io'], [at('s011', 3.0), LW(0.68, 0.62, 0.75), 'io'], [at('s014', 1.0), LW(0.68, 0.62, 0.75)]];
const LI_TALK = S9.s011.audio.map(([f, s, e, a]) => talk(f, at('s011') + a, s, e));
const LI_FACE = [[[0, 'normal, sad, dash'], [at('s011', 0.1), 'normal, sad, smile', 0.3], [at('s011', 2.0), 'normal, raised, smile', 0.2], [at('s012', 3.5), 'normal, raised, o', 0.2], [at('s012', 4.6), 'normal, sad, sad', 0.3], [at('s015'), 'wide, raised, o', 0.1]],
  [at('s001', 0.6), at('s011', 1.0), at('s012', 5.0)], [[0, 0.4, 0], [at('s011'), 0.5, 0.1], [at('s011', 1.6), -0.5, 0.2], [at('s011', 2.4), 0.6, 0.3], [at('s011', 2.9), 0.5, 0.05]]];

const NAILSPOT = new THREE.SpotLight(hex('#9ab4ff'), 60, 6, 0.35, 0.6, 1.2); NAILSPOT.position.set(1.6, 3.6, 3.0); NAILSPOT.target.position.set(NAIL.x + 0.3, FORGE_Y1, 1.7); scene.add(NAILSPOT, NAILSPOT.target); SETS.forge.push(NAILSPOT);
const CHALKSPOT = new THREE.SpotLight(hex('#a8bcff'), 0, 6, 0.16, 0.55, 1.2); CHALKSPOT.position.set(CHALK_C.x - 0.6, CHALK_C.y - 3.0, 2.6); CHALKSPOT.target.position.set(CHALK_C.x, FORGE_Y1, 1.5); scene.add(CHALKSPOT, CHALKSPOT.target); SETS.forge.push(CHALKSPOT);   /* the moon slab that settles on TOUCHES: 214 (the door shadow keeps the real beam off it) */
// ================================================================ per-frame helpers
function kPose(t, home = [K_ANV, K_ANV_YAW], keys = kKeys) { chdVisK(KC, true); setK(home, keys); const bL = t >= T.glOff; if (KC.o.bareL !== bL) setBare(KC, 'L', bL); if (KC.o.bareR) setBare(KC, 'R', false);
  kArmOnly(true); SPREAD.uRadius.value = 0; poseChar(KC, t); kMarks(t); holdSnap(t); }
let HX9 = 0.012;
function holdSnap(t) { const J = rig('K', story(t)); const d = J.wrR.clone().sub(J.elR).normalize(); const y = ap(J.Mc, 0.15, 0.1, 1).normalize(); const z = d.clone().addScaledVector(y, -d.dot(y)).normalize(), x = y.clone().cross(z);
  SNAP.visible = true; SNAP.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); SNAP.position.copy(J.wrR).addScaledVector(d, 0.075).addScaledVector(x, HX9).addScaledVector(ap(J.Y, 0.6, -0.45, 0).normalize(), -0.03); }   /* ch-c: the handle sits inside the fist (it ran in front of the fingers) */
function hideAll() { if (typeof PEG !== 'undefined') PEG.visible = false; for (const c of [BR, LI, VEYP, GIANT, ...FOLK]) c.hoffV = {};   /* CK.fit leaves its IK offsets in ch.hoffV: without this reset a fit in one shot bends the arm in every later frame of a sequential render */ if (typeof RIVER !== "undefined") RIVER.visible = false; chdVisK(KC, false); showMarks(KC, false); chdVis(BR, false); chdVis(LI, false); chdVis(VEYP, false); visG(GIANT, false); for (const f of FOLK) chdVis(f, false);
  SNAP.visible = false; HAM.visible = TONGS.visible = false; BAR_A.visible = BAR_B.visible = false; gloveHide(GLV.L); gloveHide(GLV.R); for (const s of SHARDS) s.visible = false; }
function lilia(t, on = true) { chdVis(LI, on); if (!on) return; castFace(LI, LI_FACE, LI_TALK, t); LI._c.clear(); CK.pose(LI, t); }
function forgeOut(t, seed, o = {}) { NAILSPOT.visible = FORGE_VAR === FORGE_VARIANTS.moon; forgeLive(t); FORGE_LIVE.hammer.visible = false; FORGE_LIVE.front.visible = cam.position.y > FORGE_Y0 + 0.05 || !!o.front; FORGE_LIVE.bar.visible = false;
  if (o.moon !== undefined) FORGE_LIVE.lights.moon.target.position.copy(o.moon); FORGE_LIVE.lights.moon.angle = 0.2; CHALKSPOT.intensity = o.chalk || 0; if (o.chalkX !== undefined) CHALKSPOT.target.position.set(o.chalkX, FORGE_Y1, 1.5);
  chdOut(); if (o.rain) chdRain(t, o.rain, seed, 0.22); forgeGrade(seed);
  if (o.memory) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,110,.45)'; g.fillRect(0, 0, W, H); g.restore(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(60,80,140,0)'); gr.addColorStop(1, 'rgba(60,80,140,.45)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); } }
function townOut(t, seed) { townLive(t); chdOut(); townRain2d(seed); townGrade(seed); }
// the jars on the shelf (they walk off and smash in the quake)
function jars(t) { const q = t - T.quake; JARS.forEach((j, i) => { const x0 = SHELF.x - 0.12 + i * 0.22, fall = q - 0.45 - i * 0.2; let p = V3(x0, SHELF.y, SHELF.z - 0.0);
  if (q > 0) p.x += 0.04 * Math.sin(q * 60 + i) * Math.min(q * 3, 1) + Math.min(q, 0.45 + i * 0.2) * 0.12; if (fall > 0) { p.y -= fall * 0.6; p.z -= 4.9 * fall * fall; } j.visible = p.z > 0.06; j.position.copy(p); j.rotation.set(fall > 0 ? fall * 6 : 0, 0, 0);
  const sm = fall - Math.sqrt((SHELF.z - 0.06) / 4.9); if (sm > 0) { const r = rng(5 + i); for (let s = 0; s < 7; s++) { const m = SHARDS[i * 7 + s], a = r() * 6.28, v = 0.8 + r() * 1.5, k = Math.min(sm, 0.4); m.visible = true; m.position.set(p.x + Math.cos(a) * v * k, p.y - 0.6 * fall + Math.sin(a) * v * k * 0.5, 0.02 + Math.max(0, 1.2 * k - 4.9 * k * k)); m.rotation.set(sm * 9 + s, s, sm * 5); } } }); }

// ================================================================ shots
const SH = []; const shot = (id, k0, fn) => SH.push([at(id, k0), id + (k0 ? '+' + k0 : ''), fn]);
// s001: low behind the anvil horn: Kirito small in the moonlight slab with the snapped hammer; the broken door knocks in the wind; Lilia's outline far back
shot('s001', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll(); kPose(t); lilia(t); FORGE_LIVE.doorG.rotation.z = 1.35 + 0.12 * Math.sin(t * 2.3);
  const u = EASE.io(k / 1.4); look(V3(-0.35 + 0.08 * u, 4.55, 0.92), V3(2.2, 3.25, 1.05), 20 + 2 * u);
  forgeOut(t, 1, { moon: V3(1.6, 3.3, 0) });
});
// s002: insert: his gloved right hand on the snapped handle, slow push; the thumb twitches toward the bare metal, stops | over the shoulder: the iron ghost of himself
const GHOST = { on: false };
shot('s002', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll(); kPose(t); FORGE_LIVE.doorG.rotation.z = 1.4;
  const J = rig('K', story(t)), hand = J.wrR.clone().addScaledVector(J.wrR.clone().sub(J.elR).normalize(), 0.07), u = EASE.io(k / 2.6);
  look(hand.clone().add(ap(J.Y, 0.62 - 0.15 * u, -0.5 + 0.1 * u, 0.05)), hand.clone().add(V3(0, 0, 0.06)), 40 + 10 * u);
  forgeOut(t, 2, { moon: hand.clone().setZ(0) }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,172,190)'; g.fillRect(0, 0, W, H); g.restore();   // the close glove blooms to flat white: bring it down so the fingers read
  const pulse = 0.5 + 0.5 * Math.sin(k * 4); const [x, y] = chdXY(SNAP.localToWorld(V3(0, 0.3, 0))); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, 140); gr.addColorStop(0, `rgba(200,215,255,${0.18 * pulse})`); gr.addColorStop(1, 'rgba(200,215,255,0)'); g.fillStyle = gr; g.fillRect(x - 140, y - 140, 280, 280); g.restore();
});
shot('s002', 2.6, (t, k) => {
  useSet('forge', 'moon'); hideAll(); kPose(t); lilia(t, false); FORGE_LIVE.doorG.rotation.z = 1.4;
  const J = rig('K', story(t)); const u = EASE.io(k / 2.49);
  const hh = SNAP.localToWorld(V3(0, 0.3, 0)), hw = SNAP.localToWorld(V3(0, 0.13, 0)), ins = false;   /* (the reflection insert is retired: the ghost stands behind him in the main frame) */
  const GH = K_ANV.clone().add(ap(J.Y, -0.75, 0.55, 0)).setZ(0), ghc = J.hc.clone().add(ap(J.Y, -0.75, 0.55, 0));   /* the ghost: iron Kirito standing behind his left shoulder */
  if (ins) look(ghc.clone().add(ap(J.Y, 0.9, -0.35, 0.05)), ghc.clone().add(V3(0, 0, -0.25)), 30); else look(J.hc.clone().add(ap(J.Y, 0.45, -0.95, -0.02)), hh.clone().lerp(J.hc, 0.45).lerp(ghc, 0.3 * ss((k - 0.4) / 0.6)).add(V3(0, 0, -0.06)), 28 + 6 * u - 4 * ss((k - 0.4) / 0.6));   /* drift toward the ghost as it appears so it sits inside the frame */
  forgeLive(t); FORGE_LIVE.hammer.visible = false; FORGE_LIVE.front.visible = true;
  // the ghost: Kirito as black meteorite iron standing on the floor; the boards splinter in a slow ring around him (two passes, the second at 35 %)
  const g0 = ss((k - 0.95) / 0.5) * 0.78;   /* first the reflection in the striking face, then the ghost steps out of it */
  chdGhosts(1, () => { kArmOnly(false); SPREAD.uRadius.value = 0; }, [1]);   /* lead (round 2, ch-c): the ghost pass is dropped here: averaged with the hero's pass it turned his head see-through; a plain over-the-shoulder shot */
  kPose(t); SNAP.visible = true; kArmOnly(true); SPREAD.uRadius.value = 0; faceMaterial(KC, 0, null);
  forgeGrade(3);
  if (false && g0 > 0.02) { const [hx, hy] = chdXY(ghc),   /* round 1 (ch-c): the 2D crosshatch head disc read as a helmet; the 3D meteor-iron ghost carries it */ [, hy2] = chdXY(ghc.clone().add(V3(0, 0, 0.17))), R = Math.abs(hy - hy2), r9 = rng(19);   /* the ghost's head as black meteorite iron: dark, silver crosshatch, metal eyes */
    g.save(); g.globalAlpha = Math.min(1, g0 * 1.25); g.beginPath(); g.arc(hx, hy, R, 0, 7); g.clip(); const ig = g.createRadialGradient(hx - R * 0.3, hy - R * 0.4, R * 0.1, hx, hy, R); ig.addColorStop(0, '#5a606c'); ig.addColorStop(1, '#14161c'); g.fillStyle = ig; g.fillRect(hx - R, hy - R, 2 * R, 2 * R);
    g.strokeStyle = 'rgba(220,228,245,.55)'; g.lineWidth = Math.max(1, R * 0.03); for (const a of [0.52, -0.52, 1.57]) for (let i = 0; i < 14; i++) { const ox = hx + (r9() - 0.5) * 2 * R, oy = hy + (r9() - 0.5) * 2 * R, L = R * (0.2 + r9() * 0.5); g.beginPath(); g.moveTo(ox - Math.cos(a) * L, oy - Math.sin(a) * L); g.lineTo(ox + Math.cos(a) * L, oy + Math.sin(a) * L); g.stroke(); }
    for (const ex of [-0.32, 0.18]) { const eg = g.createRadialGradient(hx + ex * R, hy - 0.05 * R, 0, hx + ex * R, hy - 0.05 * R, R * 0.16); eg.addColorStop(0, '#ffffff'); eg.addColorStop(0.5, '#c8d4ea'); eg.addColorStop(1, 'rgba(120,130,150,0)'); g.fillStyle = eg; g.beginPath(); g.ellipse(hx + ex * R, hy - 0.05 * R, R * 0.13, R * 0.17, 0, 0, 7); g.fill(); }
    g.restore(); }
  { const rf = ss((k - 0.4) / 0.25) * (1 - ss((k - 1.0) / 0.25)); if (rf > 0) {   /* the reflection in the striking face comes first */ const [fx, fy] = chdXY(hw), sc = 1; g.save(); g.globalAlpha = rf; g.translate(fx, fy); g.scale(ins ? 3.4 : 0.8, ins ? 3.4 : 0.8);   /* the reflection card: in the polished striking face, Kirito stands as black meteorite iron */
      g.beginPath(); g.ellipse(0, 0, 46 * sc, 40 * sc, 0, 0, Math.PI * 2); g.clip(); const bg = g.createLinearGradient(-46, -40, 46, 40); bg.addColorStop(0, 'rgba(70,80,96,.85)'); bg.addColorStop(1, 'rgba(18,20,28,.9)'); g.fillStyle = bg; g.fillRect(-50, -45, 100, 90);
      g.fillStyle = '#0c0d12'; g.beginPath(); g.arc(0, -14, 15, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(7, 20); g.lineTo(-7, 20); g.closePath(); g.fill();   /* Kirito's shape: the big round head, a small body, arms out */
      g.lineCap = 'round'; g.strokeStyle = '#0c0d12'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(-7, 4); g.lineTo(-17, 16); g.moveTo(7, 4); g.lineTo(17, 14); g.moveTo(-4, 20); g.lineTo(-6, 34); g.moveTo(4, 20); g.lineTo(6, 34); g.stroke();
      g.strokeStyle = 'rgba(200,215,240,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(0, -14, 15, -2.5, -1.0); g.stroke();   /* a cold metal sheen */
      const sw = ((k * 0.7) % 1) * 140 - 70; const sg = g.createLinearGradient(sw - 20, -40, sw + 20, 40); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(230,240,255,.35)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg; g.fillRect(-50, -45, 100, 90);
      g.restore(); } }
  if (k > 1.0) { const [x, y] = chdXY(GH.clone()); const rr = (k - 1.0) * 260, r = rng(3); g.save(); g.globalAlpha = g0 * 1.6; g.strokeStyle = '#e8eef8'; g.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = r() * 6.28; g.beginPath(); g.moveTo(x + Math.cos(a) * rr * 0.4, y + Math.sin(a) * rr * 0.15); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.35); g.stroke(); } g.restore(); }
});
// s004: the swinging door sweeps the moonbeam across the dark wall; the tally appears, "TOUCHES: 214"; "SOFT." stays in shadow; chalk dust slides off the ledge
shot('s004', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll(); FORGE_LIVE.chalkM.map = CH_TEX.hid; FORGE_LIVE.doorG.rotation.z = 1.2 + 0.5 * Math.sin(k * 1.6);
  const u = EASE.io(k / 1.3); look(V3(CHALK_C.x + 0.9 - 0.65 * u, CHALK_C.y - 2.4, 1.6), CHALK_C.clone().add(V3(-0.2 + 0.2 * u, 0, 0.1 - 0.22 * u)), 30);   /* the beam sweeps the tally and settles on the line TOUCHES: 214 */
  forgeOut(t, 4, { moon: V3(lerp(-1.8, 2.6, u), FORGE_Y1 - 0.3, 1.7), chalk: 90 * ss((k - 0.5) / 0.6), chalkX: lerp(CHALK_C.x - 0.9, CHALK_C.x, ss((k - 0.5) / 0.7)) });
     // the word below stays in shadow
  const [x, y] = chdXY(CHALK_C.clone().add(V3(0, -0.02, -0.5)));
  const r = rng(7); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const ph = (k * 0.5 + r()) % 1; g.fillStyle = 'rgba(240,236,226,.7)'; g.fillRect(x - 300 + r() * 600 + Math.sin(ph * 9) * 8, y - 300 + ph * 400, 2, 2); } g.restore();
});
// s005: memory ghosts in warm forge light: Kirito sulks out through the orange door; only then Bram turns and adds one chalk stroke (three evenings) | track along the tally, odometer 214 | over his shoulder, tilt down to the word in his shadow, his glove brushes the dust
const EVE = ['snow', 'night', 'autumn'];
shot('s005', 0, (t, k) => {
  useSet('forge', 'fire'); hideAll(); FORGE_LIVE.doorG.rotation.z = 0.02;
  GHOSTMARK.visible = false;
  forgeLive(t); FORGE_LIVE.hammer.visible = true; FORGE_LIVE.front.visible = false;   /* one door only: the plank door in the wall */ FORGE_LIVE.bar.visible = false;
  const cyc = 1.02, i0 = Math.min(2, Math.floor(k / cyc)), kk = k - i0 * cyc; FORGE_LIVE.doorG.rotation.z = 1.1 * (kk < 0.5 ? ss((kk - 0.02) / 0.16) : 1 - ss((kk - 0.52) / 0.12));   /* the door swings open for him and bangs shut behind */
  const TC = 60 + i0 * 70, TGI = Math.floor((TC - 1) / 5), TSK = clamp((kk - 0.75) / 0.2, 0, 1), TPX = 40 + (TGI % 19) * 52 + 22, TPY = 432 + Math.floor(TGI / 19) * 56 + 6 + 34 * TSK, TG = V3(CHALK_C.x + (TPX / 1100 - 0.5) * 1.9, FORGE_Y1 - 0.06, CHALK_C.z + (0.5 - TPY / 640) * 1.1);
  if (kk < 0.6) look(V3(1.0, 4.9, 1.65), V3(3.7, 1.9, 1.15), 22);   /* from Bram's corner: the ghost Kirito sulks out through the door */
  else look(TG.clone().add(V3(-1.05, -1.0, 0.1)), TG.clone().add(V3(0.05, 0, -0.1)), 30);   /* cut in: his hand and chalk on the new stroke */
  if (!FORGE_LIVE.views[EVE[i0]]) FORGE_LIVE.views[EVE[i0]] = forgeWindowView(EVE[i0]); FORGE_LIVE.view.map = FORGE_LIVE.views[EVE[i0]];
  const nk = 'm' + i0 + (kk > 0.82 ? '' : 'a'), tex = CH_TEX[nk] || (CH_TEX[nk] = chalkTex(60 + i0 * 70 - (kk > 0.82 ? 0 : 1), '', { dy: 410 })); FORGE_LIVE.chalkM.map = tex;   /* the new stroke lands as the chalk passes */
  // Kirito walks out (0 .. 0.5), the door closes (0.5 .. 0.6), Bram turns to the wall and strokes (0.6 .. 1.0)
  const GH5 = [];
  chdGhosts(2, i => {
    if (i === 0) { chdVisK(KC, false); showMarks(KC, false); chdVis(BR, false); HAM.visible = false; return; }
    const kx = kk < 0.5 ? EASE.io(kk / 0.5) : 1; const kp = V3(lerp(2.2, 4.8, kx), lerp(2.8, 1.8, kx), 0);   /* out through the doorway and gone */
    if (kk < 0.47) { chdVisK(KC, true); setK([kp, Math.atan2(1.85 - 2.8, 3.9 - 2.2)], [[0, add(KST, { lean: 0.18, hp: 0.3, LH: [0.0, 0.22, 0.75], RH: [0.0, -0.22, 0.75], cL: 0.9, cR: 0.9 })]]); if (KC.o.bareL) setBare(KC, 'L', false); kArmOnly(false); SPREAD.uRadius.value = 0; poseChar(KC, t); { const Jg = rig('K', story(t)); GH5.push([Jg.hc.clone(), 0.2]); } }
    else { chdVisK(KC, false); showMarks(KC, false); }
    chdVis(BR, true); BR.held.R = null; BR.held.L = null; HAM.visible = TONGS.visible = false; const st = kk > 0.6 ? ss((kk - 0.6) / 0.15) : 0, stroke = kk > 0.75 ? Math.sin(Math.PI * clamp((kk - 0.75) / 0.2, 0, 1)) : 0;
    BR.home = [V3(TG.x + 0.2, CHALK_C.y - 0.5, 0), lerp(-0.95, Math.PI / 2, st)]; BR.keys = [[0, P0({ lean: 0.05, LH: [0.34 * st, 0.18, 0.75 + 0.45 * st + 0.08 * stroke], LHc: CURL.pinch, LHr: 1.2 * st, hp: -0.15 * st, poleL: [-0.4, 1, -0.3] })]];
    castFace(BR, [[[0, 'normal, level, dash']], [], [[0, 0.3, 0.2]]], [], t); BR._c.clear(); CK.pose(BR, t); { const Jb = CK.rigC(BR, t); GH5.push([Jb.hc.clone(), ((BR.D && BR.D.headR) || 0.13) * Jb.s]); }
    if (st > 0.3) { const c = 60 + i0 * 70, gi = Math.floor((c - 1) / 5), col = gi % 19, row = Math.floor(gi / 19), sk = clamp((kk - 0.75) / 0.2, 0, 1);   /* chalk on the newest stroke: top of the stroke down to its foot */
      const tg = TG;
      CK.fit(BR, 'L', t, tg, CK.fistAt(BR, 'L'), ss((st - 0.3) / 0.5)); }
  }, [1, 2.4]);
  for (const [hp, r3] of GH5) { const [hx, hy] = chdXY(hp), [, hy2] = chdXY(hp.clone().add(V3(0, 0, r3))); let R = Math.abs(hy - hy2); if (!(R > 2)) continue; if (R > H) R = H; g.save(); g.globalAlpha = 0.96; g.fillStyle = '#0d0c14'; g.beginPath(); g.arc(hx, hy, R * 1.03, 0, 7); g.fill(); g.restore(); }   /* lead (round 2, ch-c): a full disc over the ring: at .7 the heads read as outline-only spots */   /* chdGhosts renders only the GL pass: fill the ghost heads the 2D head pass would have drawn */   /* the memory layer at about 70 %: heads read as heads, not empty rings */
  BR.home = B_HOME; BR.held.R = HAM; BR.held.L = TONGS; FORGE_LIVE.chalkM.map = CH_TEX.full; FORGE_LIVE.view.map = FORGE_LIVE.views.red || FORGE_LIVE.view.map;
  forgeGrade(5); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,110,.4)'; g.fillRect(0, 0, W, H); g.restore();
  const gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0); gr.addColorStop(0, 'rgba(40,60,140,0)'); gr.addColorStop(1, 'rgba(40,60,140,.55)'); g.save(); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
});
shot('s005', 3.05, (t, k) => {
  useSet('forge', 'moon'); hideAll(); FORGE_LIVE.doorG.rotation.z = 1.4; FORGE_LIVE.chalkM.map = CH_TEX.hid;
  const u = EASE.io(k / 1.55), x = lerp(CHALK_C.x - 1.0, CHALK_C.x + 0.02, u);
  const zz = lerp(2.2, 1.55, u); look(V3(x - 0.1, CHALK_C.y - 1.0 - 0.6 * u, zz + 0.05), V3(x + 0.12 - 0.12 * u, CHALK_C.y, zz), 32);   /* ends on the lit line TOUCHES: 214 beside the odometer */
  forgeOut(t, 6, { moon: V3(x, FORGE_Y1 - 0.4, 1.8), chalk: 90 * ss((u - 0.4) / 0.4), chalkX: x });
  const r = rng(Math.floor(k * 30)); if (r() < 0.25) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(W * (0.3 + r() * 0.4), 0, 30, H); g.restore(); }   // a group of five flashes as it passes
  FX.odometer(k, { t0: 0.6, value: 214, suffix: '', at: [W * 0.8, H * 0.28], size: 140, dur: 0.8, hold: 3 });
  // a moth crawling in the moonlight
  const [mx, my] = [W * 0.2 + k * 40, H * 0.3 + 10 * Math.sin(k * 5)]; g.save(); g.fillStyle = '#d8ccb8'; g.beginPath(); g.ellipse(mx, my, 14, 9, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(mx + 4, my + 12, 12, 7, -0.3, 0, 7); g.fill(); g.restore();
});
shot('s005', 4.6, (t, k) => {
  useSet('forge', 'moon'); hideAll(); FORGE_LIVE.chalkM.map = CH_TEX.full; FORGE_LIVE.doorG.rotation.z = 1.4;   /* SOFT. is on the wall, under 214, but in the shadow below the moon slab */
  const u = EASE.io(k / 2.61), r = ss((k - 1.0) / 0.9);   // he steps up to the wall; the left (gloved) hand reaches to brush the dust off the word
  kPose(t, [V3(CHALK_C.x + 0.3, CHALK_C.y - 0.62, 0), Math.PI / 2 + 0.15], [[0, add(KH, { lean: 0.1, hp: -0.1 - 0.25 * u, LH: [0.22 + 0.36 * r, 0.2 - 0.1 * r + 0.05 * Math.sin(k * 9) * ss((k - 1.9) / 0.2), 0.95 + 0.33 * r], cL: 0.5 - 0.35 * r, RH: [0.05, -0.24, 0.8] })]]);   /* close enough that the glove fingertips reach the wall; a small brushing wiggle */
  const J = rig('K', story(t));
  look(J.hc.clone().add(ap(J.Y, -0.7, 1.15, 0.12)), CHALK_C.clone().add(V3(-0.1, 0, lerp(0.2, -0.38, u))), 28);   /* from his side: head at the frame edge, the wall and the hand in the middle */
  CHALKSPOT.angle = 0.1; CHALKSPOT.target.position.set(CHALK_C.x + 0.1, FORGE_Y1, 1.64); forgeOut(t, 7, { moon: V3(1.9, 3.4, 0), chalk: 70 * ss((k - 0.3) / 0.6) }); CHALKSPOT.angle = 0.16;
  if (r > 0.85) { const [hx, hy] = chdXY(J.wrL.clone().add(V3(0, 0.06, 0))), rr = rng(Math.floor(k * 15)), q = (k - 1.75) * 1.2; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const ph = (q + rr()) % 1; g.fillStyle = `rgba(240,236,226,${0.7 * (1 - ph)})`; g.fillRect(hx + (rr() - 0.5) * 80, hy + 10 + ph * 260, 3, 3); } g.restore(); }   /* chalk dust off the glove, sparkling down through the beam */
  
});
// s008: flat-on insert: "SOFT." in Bram's heavy chalk capitals; a few grains drift down past it
shot('s008', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll(); FORGE_LIVE.chalk.material = CHALK_FLAT; CHALK_FLAT.map = CH_TEX.full;   /* the flat-on insert: the word as the moon shows it (reset to the lit chalk in renderFrame) */
  const c = CHALK_C.clone().add(V3(0, 0, -0.5)); look(c.clone().add(V3(0.0, -1.05, 0.0)), c, 40 + 2 * k);
  forgeOut(t, 8, { moon: V3(1.85, 4.8, 0.8) });
  const r = rng(9); g.save(); g.fillStyle = 'rgba(240,236,226,.8)'; for (let i = 0; i < 16; i++) { const ph = (k * 0.35 + r()) % 1; g.fillRect(W * (0.25 + r() * 0.5), H * (0.1 + ph * 0.9), 3, 3); } g.restore();
});
// s009: memory: Bram taps memory-Kirito's iron arm: "Soft."; snap zoom on his jaw; SOFT scribbles out and rewrites as WEAK | insert on the horn: a bar bends round smooth, sparks; a quenched bar snaps
const SIDE9 = 1;
shot('s009', 0, (t, k) => {
  useSet('forge', 'fire'); hideAll(); FORGE_LIVE.doorG.rotation.z = 0.02;
  const kp = V3(ANV.x + 0.62, ANV.y - 0.25, 0); setK([kp, Math.PI - 0.3], [[0, add(KST, { LH: [0.4, 0.22, 0.95], cL: 1, lean: 0.12 })]]); chdVisK(KC, true); if (!KC.o.bareL) setBare(KC, 'L', true);   /* bare: the iron hand must show */
  kArmOnly(true); setMat('iron', null); const J = rig('K', story(t)); SPREAD.uOrigin.value.copy(J.wrL); SPREAD.uRadius.value = 0.9; SPREAD.uSeam.value = 0; poseChar(KC, t); kMarks(t);
  chdVis(BR, true); BR.held.R = null; BR.held.L = null; BR.home = [B_HOME[0].clone().add(V3(0.38, -0.05, 0)), B_HOME[1] - 0.12]; BR.keys = [[0, P0({ lean: 0.14, hp: 0.15, LH: [0.5, 0.15, 1.15], LHc: CURL.point, poleL: [-0.4, 1, 0.2] })]]; castFace(BR, [[[0, 'normal, level, dash']], [], [[0, 0.5, 0.1]]], [talk('bram_08', at('s009', 0.2), 0.2, 0.7)], t); BR._c.clear(); CK.pose(BR, t);
  { const dd = J.wrL.clone().sub(J.elL).normalize(), tap = 0.03 * Math.max(0, Math.sin(Math.PI * clamp((k - 0.35) / 0.25, 0, 1))); CK.fit(BR, 'L', t, J.wrL.clone().addScaledVector(dd, 0.05).add(V3(0, 0, 0.05 + tap)), () => BR.hands.L.f[1][1].position.clone()); }   /* one finger taps down on the back of the iron hand (not a fist bump) */
  const z = EASE.snap(clamp((k - 0.7) / 0.15, 0, 1)); if (k > 0.28 && k < 0.7) { look(J.wrL.clone().add(ap(J.Y, 0.32, SIDE9 * 0.42, 0.42)), J.wrL.clone().add(V3(0, 0, 0.03)), 34); } else { const c0 = J.hc.clone().add(ap(J.Y, 0.55, SIDE9 * 2.1, -0.05)), t0 = J.hc.clone().add(ap(J.Y, 0.6, 0, -0.2)), c1 = J.hc.clone().add(ap(J.Y, 0.8, 0.35, -0.1)), t1 = J.hc.clone().add(ap(J.Y, 0, 0, -0.12)); look(c0.lerp(c1, z), t0.lerp(t1, z), 26 + 22 * z); } GHOSTMARK.visible = false;
  forgeOut(t, 9, { memory: true }); BR.held.R = HAM; BR.held.L = TONGS;
  if (k > 0.9) { const [x, y] = [W * 0.5, H * 0.18], s1 = clamp((k - 0.9) / 0.35, 0, 1), s2 = clamp((k - 1.4) / 0.4, 0, 1); g.save(); g.font = `900 120px ${FX.FONT.big}`; g.textAlign = 'center'; g.fillStyle = 'rgba(240,236,226,.92)';
    g.save(); g.beginPath(); g.rect(x - 260, y - 130, 520 * s1, 160); g.clip(); g.fillText('SOFT', x, y); g.restore();
    if (s2 > 0) { g.strokeStyle = 'rgba(240,236,226,.95)'; g.lineWidth = 12; g.beginPath(); for (let i = 0; i < 5; i++) { const xx = x - 240 + 480 * Math.min(1, s2 * 1.6) * (i / 4); g.lineTo(xx, y - 50 + (i % 2 ? -30 : 30)); } g.stroke(); }
    if (k > 1.75) { const s3 = clamp((k - 1.75) / 0.35, 0, 1); g.save(); g.beginPath(); g.rect(x - 280, y + 20, 560 * s3, 170); g.clip(); g.fillStyle = '#f4ece0'; g.fillText('WEAK', x, y + 140); g.restore(); } g.restore(); }
});
const TROD1 = M(geo(...capsuleGeo(0.3, 0.007, 0.007, 8, 2)), toon('#4a4a52', '#141418', { rim: '#ffb080', rimAmt: 0.9 }), 0.002), TROD2 = M(geo(...capsuleGeo(0.3, 0.007, 0.007, 8, 2)), toon('#4a4a52', '#141418', { rim: '#ffb080', rimAmt: 0.9 }), 0.002);
const BRH = CK.makeHand([], toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), null, 0.005), BRARM = M(geo(...capsuleGeo(0.3, 0.032, 0.028, 12, 3)), toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), 0.005);   // Bram's burned left hand on the tongs (memory insert)
shot('s009', 2.16, (t, k) => {
  useSet('forge', 'fire'); hideAll(); FORGE_LIVE.doorG.rotation.z = 0.02;
  // anvil-local frame (this memory's anvil is the 0.67-scale copy: yaw 0.12, horn tip at local x -0.39 z 0.69, face z 0.728); bar A lies on the face and runs out over the horn,
  // one blow at 0.6 bends its outer end down round the horn in a smooth three-segment arc; bar B (quenched, brittle) lies on the face and snaps at 2.7
  const AY = 0.12, aw = (lx, ly, z) => V3(ANV.x + lx * Math.cos(AY) - ly * Math.sin(AY), ANV.y + lx * Math.sin(AY) + ly * Math.cos(AY), z);
  const horn = aw(-0.3, 0, 0.7); BAR_A.visible = true; BAR_B.visible = k > 1.3;
  BARS.visible = true; const bend = EASE.snap(clamp((k - 0.6) / 0.1, 0, 1)), tip = aw(-0.41, 0, 0.742);   /* the bend starts past the horn tip: the arc hangs in air, never inside the anvil */
  BA1.position.copy(tip); BA1.rotation.set(0, 0, AY, 'ZYX'); BA1.scale.set(1.9, 0.8, 0.8);
  { let p0 = tip.clone(), ang = 0; for (const [m, frac] of [[BA2, 0.34], [BA2b, 0.33], [BA2c, 0.33]]) { ang += 2.0 * bend * frac; m.visible = true; m.position.copy(p0); m.rotation.set(0, ang, Math.PI + AY, 'ZYX'); m.scale.set(0.42, 0.8, 0.8);
      p0 = p0.clone().add(V3(-Math.cos(AY) * Math.cos(ang), -Math.sin(AY) * Math.cos(ang), -Math.sin(ang)).multiplyScalar(0.082)); } }
  const snp = clamp((k - 2.0) / 0.45, 0, 1), on = k > 1.3; BB1.visible = BB2.visible = on; const tb = aw(0.02, -0.03, 0.742);
  BB1.position.copy(tb); BB1.rotation.set(0, 0, AY + 0.1 * snp, 'ZYX'); BB1.scale.set(0.6, 0.7, 0.7); BB2.scale.set(0.6, 0.7, 0.7); BB2.position.copy(tb).add(V3(0.004 - 0.16 * snp, -0.05 * snp, 0.16 * Math.sin(Math.PI * snp)));   /* the broken end jumps, spins once and clatters down on the face beside its other half: it stays in frame */ BB2.rotation.set(0, 0, AY + Math.PI + 0.5 * snp + 2 * Math.PI * EASE.out(snp));
  // Bram's tongs hold the inner end of bar A; one hammer blow comes down on the outer half at 0.6 and lifts away
  TONGS.visible = false; { BA1.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(BA1); let far = tip.clone(), dm = 0;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) { const q = V3(x, y, tip.z); const dd = q.distanceTo(tip); if (dd > dm) { dm = dd; far = q; } }
    const dir = far.clone().sub(tip).setZ(0).normalize(), hand = far.clone().addScaledVector(dir, 0.3).add(V3(0, 0, 0.06)), side = V3(-dir.y, dir.x, 0);
    for (const [m, sd] of [[TROD1, 1], [TROD2, -1]]) { m.visible = true; segPlace(m, hand.clone().addScaledVector(side, 0.012 * sd), far.clone().addScaledVector(dir, -0.03).addScaledVector(side, 0.008 * sd).add(V3(0, 0, 0.012))); }
    CK.poseHand(BRH, hand, dir.clone().negate().add(V3(0, 0, -0.2)).normalize(), V3(0, 0, -1), 1, { LHc: CURL.grip, LHr: 0 }, 'L', 1.0); CK.handVisible(BRH, true);
    BRARM.visible = true; segPlace(BRARM, hand.clone().addScaledVector(dir, 0.34).add(V3(0, 0, 0.1)), hand.clone().addScaledVector(dir, 0.04)); }
  { const hz = k < 0.3 ? 0.5 : k < 0.6 ? lerp(0.5, 0.0, EASE.in((k - 0.3) / 0.3)) : k < 1.3 ? 0.18 * Math.sin(Math.PI * clamp((k - 0.6) / 0.7, 0, 1)) + 0.5 * clamp((k - 0.95) / 0.35, 0, 1) : 0.8;
    const hit = aw(-0.45 - 0.03 * bend, 0, 0.742 + 0.025 - 0.06 * bend + hz); HAM.visible = k < 1.5; HAM.scale.setScalar(1.25);
    HAM.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, -1), V3(-0.9, 0.42, 0).normalize(), V3(0, 0, -1).cross(V3(-0.9, 0.42, 0).normalize())));
    HAM.position.copy(hit); HAM.updateMatrixWorld(true); HAM.position.add(hit.clone().sub(HAM.userData.face())); HAM.updateMatrixWorld(true);
    if (HAM.visible) { const gp = HAM.localToWorld(V3(0, -0.03, 0)), hd = HAM.localToWorld(V3(0, 0.26, 0)), ad = gp.clone().sub(hd).normalize();   /* Bram's fist on the handle, his forearm running out of frame: the hammer is swung, not flying */
      CK.poseHand(BRH2, gp, ad.clone().negate(), V3(0, 0, -1), 1, { LHc: CURL.grip, LHr: 0 }, 'L', 1.0); CK.handVisible(BRH2, true); BRARM2.visible = true; segPlace(BRARM2, gp.clone().addScaledVector(ad, 0.42).add(V3(0, 0, 0.25)), gp.clone().addScaledVector(ad, 0.03)); } }
  look(aw(-0.02, -0.8, 1.0), aw(-0.18, 0, 0.7), 30);
  forgeOut(t, 10, { memory: true });
  if (k > 0.6 && k < 1.0) { const [x, y] = chdXY(horn.clone().add(V3(0, 0, 0.08))); const r = rng(4); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 28; i++) { const a = r() * 6.28, d = (k - 0.6) * (400 + r() * 500); g.fillStyle = '#ffd070'; g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6 + 300 * (k - 0.6) ** 2, 5, 3); } g.restore(); }
  if (k > 2.0 && k < 2.3) { const [x, y] = chdXY(tb.clone().add(V3(0.05, 0, 0.02))); const r = rng(8); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 24; i++) { const a = r() * 6.28, d = (k - 2.0) * (300 + r() * 400); g.fillStyle = '#ffe0a0'; g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 4, 3); } g.restore(); }
});
// s011: Lilia steps out of the shadow into the moonlight, the notebook under her arm: "He liked you. He just said it in metal."; on "metal" she points round: kid apron, low stool, wrapped tongs
const KY11 = 0.4, LY11 = 1.1;   /* both turned a little toward the lens: 3/4 to each other, faces in view */
shot('s011', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll(); FORGE_LIVE.doorG.rotation.z = 1.4;
  kPose(t, [K_ANV, lerp(K_ANV_YAW, Math.atan2(3.4 - 3.75, 2.6 - 1.45) + KY11, ss((k - 0.35) / 0.5))], [[0, add(KST, { hz: 0.95, lean: 0.1, LF: [0.06, 0.12], RF: [-0.04, -0.12], RH: [0.12, -0.22, 0.85], cR: 0.9 })]]);   /* upright, hips over the feet, a small lean toward her */   /* head and shoulders turn together to her as she comes out */
  { const w = ss((k - 0.1) / 0.75), p = L_BENCH.clone().lerp(V3(2.6, 3.4, 0), w); LI.home = [p, lerp(L_YAW, Math.atan2(3.75 - 3.4, 1.45 - 2.6) + LY11, w)]; lilia(t); }   /* she walks out of the bench shadow to Kirito's side, into the moon */
  const J = rig('K', story(t)), L = CK.rigC(LI, t), mid = J.hc.clone().lerp(L.hc, 0.5);
  if (k > 2.05 && k < 2.6) look(V3(1.45, 4.25, 0.75), LOWSTOOL.position.clone().add(V3(0, 0, 0.25)), 30); else look(V3(1.6, 0.95, 1.45), V3(2.05, 3.9, 0.95), 24);   /* on "metal": a half-second insert on the cut-down kid stool she points at */   /* one two-shot across the anvil: she walks out of the bench shadow toward us and turns to him; the stool and the tongs on the bench behind her stay in frame for her point on "metal" */
  const ins11 = k > 2.05 && k < 2.6; if (ins11) { CHALKSPOT.position.copy(LOWSTOOL.position).add(V3(0.4, -1.4, 2.6)); CHALKSPOT.target.position.copy(LOWSTOOL.position); }   /* a moon pool on the stool */
  forgeOut(t, 11, { moon: L.hip.clone().setZ(0), chalk: ins11 ? 85 : 0 }); if (ins11) { CHALKSPOT.target.position.copy(LOWSTOOL.position); }
  CHALKSPOT.position.set(CHALK_C.x - 0.6, CHALK_C.y - 3.0, 2.6);
  LI.home = [L_BENCH, L_YAW];
});
// s012: memory of the first week: Kirito hammers badly, back to camera; Bram, arms crossed, watches; his mouth twitches once; only Lilia sees it | close on Lilia: she opens her mouth, closes the notebook; the window pulses red
shot('s012', 0, (t, k) => {
  useSet('forge', 'fire'); hideAll(); FORGE_LIVE.doorG.rotation.z = 0.02;
  if (!FORGE_LIVE.views.snow) FORGE_LIVE.views.snow = forgeWindowView('snow'); FORGE_LIVE.view.map = FORGE_LIVE.views.snow;
  const kb = [0.3, 0.85, 1.5, 2.2].map(x => x + at('s012'));
  setK([V3(ANV.x - 0.62, ANV.y - 0.05, 0), 0], CK.hammerKeys(add(KST, { LH: [0.3, 0.18, 0.92], cL: 0.9, lean: 0.14 }), kb, { up: [0.05, -0.4, 1.45], hit: [0.55, -0.02, 0.5] }).map(([tt, p, e]) => [tt, Object.assign({}, p, { cR: 0.9 }), e]));
  chdVisK(KC, true); if (KC.o.bareL) setBare(KC, 'L', false); kArmOnly(true); SPREAD.uRadius.value = 0; poseChar(KC, t); HAM.visible = true; { const Jk = rig('K', story(t)), d = Jk.wrR.clone().sub(Jk.elR).normalize(); HAM.position.copy(Jk.wrR).addScaledVector(d, 0.07); HAM.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, ap(Jk.Mc, 0, 0, 1).cross(d).normalize(), ap(Jk.Mc, 0, 0, 1))); }
  chdVis(BR, true); BR.held.R = null; BR.held.L = null; BR.home = [V3(-0.9, 2.9, 0), 0.75]; BR.keys = [[0, P0({ LH: [0.13, -0.17, 1.12], RH: [0.16, 0.16, 1.08], LHc: CURL.relax, RHc: CURL.relax, poleL: [0.3, 1, -0.5], poleR: [0.3, -1, -0.5], hp: 0.05 })]];   /* arms folded tight on the chest, hands tucked under the opposite elbows */
  const tw = k > 1.6 && k < 1.75; castFace(BR, [[[0, tw ? 'normal, level, smirk' : 'normal, level, dash']], [], [[0, 0.5, 0]]], [], t); BR._c.clear(); CK.pose(BR, t);
  LI.home = [L_BENCH, L_YAW - 0.6]; LI.keys = [[0, LSIT]]; lilia(t);
  FORGE_LIVE.chalkM.map = CH_TEX.week || (CH_TEX.week = chalkTex(4, '', {})); GHOSTMARK.visible = false;
  if (k < 2.8) { const L = CK.rigC(LI, t), tg = V3(ANV.x * 0.5 - 0.35, (ANV.y + 2.9) * 0.5, 1.05); const d = tg.clone().sub(L.hc); d.z = 0; d.normalize(); look(L.hc.clone().addScaledVector(d, -1.25).add(V3(-d.y * 0.62, d.x * 0.62, 0.22)), tg, 28); }
  else { const L = CK.rigC(LI, t), u = EASE.io((k - 2.8) / 3.03); look(L.hc.clone().add(ap(L.Y, 1.3 - 0.3 * u, 0.5, 0.05)), L.hc.clone().add(V3(0, 0, -0.05)), 34 + 10 * u); }
  forgeOut(t, 12, { memory: true });
  if (k > 4.3) { const p = Math.sin(Math.PI * clamp((k - 4.3) / 0.6, 0, 1)); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,60,20,${0.18 * p})`; g.fillRect(0, 0, W, H); g.restore(); }
  BR.home = B_HOME; BR.held.R = HAM; BR.held.L = TONGS; LI.home = [L_BENCH, L_YAW]; LI.keys = LIKEYS; FORGE_LIVE.view.map = FORGE_LIVE.views.red;
});
const LIKEYS = LI.keys;
// s014: insert on the empty nail: his gloved right hand pulls the LEFT glove off, hangs it on the nail; it swings; they walk out behind (soft); the rumble: the glove swings harder, chalk dust, two jars walk off the shelf and smash
shot('s014', 0, (t, k) => {
  useSet('forge', 'moon'); hideAll();
  const walk = k > 1.1 ? (k - 1.1) : 0; const hop = 0.4 * Math.sin(Math.PI * clamp((t - T.hang + 0.22) / 0.42, 0, 1)), kh = [V3(NAIL.x + 0.12, NAIL.y - 0.38, hop), Math.atan2(0.38, -0.12)];   /* the nail is above his reach: he hops and hooks the glove on it */
  const kk = [[at('s014'), add(KH, { LH: [0.32, 0.1, 1.3], cL: 0.4, RH: [0.3, 0.06, 1.28], cR: 0.9 })], [T.glOff - 0.08, add(KH, { LH: [0.36, 0.22, 1.22], cL: 0.3, RH: [0.26, -0.08, 1.24], cR: 0.9 }), 'io'],   /* ch-c: the hammer fist pins the cuff, the left hand pulls out of the glove */
    [T.glOff + 0.15, add(KH, { LH: [0.36, 0.2, 1.4], cL: 0.8, RH: [0.3, -0.2, 1.0], cR: 0.9 }), 'io'],
    [T.hang - 0.12, add(KH, { LH: [0.32, 0.08, 2.3], cL: 0.8, RH: [0.3, -0.2, 1.0], cR: 0.9, hp: -0.55 }), 'io'], [T.hang + 0.1, add(KH, { LH: [0.32, 0.08, 2.28], cL: 0.2, RH: [0.3, -0.2, 1.0], cR: 0.9, hp: -0.55 })], [T.out, add(KH, { LH: [0.25, 0.2, 0.95], RH: [0.25, -0.2, 0.95], hp: 0.0, hyw: 0.0 }), 'io']];   /* ch-c (lead): the FREE (bare left) hand hangs the glove; the right fist keeps the hammer */
  if (k < 1.1) kPose(t, kh, kk); else { kPose(t, [kh[0].clone().add(V3(0.9 * walk, -1.3 * walk, 0)), -1.0], [[0, add(KH, { lean: 0.12 })]]); }
  LI.home = [V3(NAIL.x + 1.4 + 0.8 * walk, NAIL.y - 1.4 - 1.2 * walk, 0), -1.0]; LI.keys = [[0, LST]]; lilia(t, k > 0.6); LI.home = [L_BENCH, L_YAW]; LI.keys = LIKEYS;
  // the glove: from the left hand to the nail, then it swings
  const J = rig('K', story(t)); const nailP = V3(NAIL.x, NAIL.y - 0.06, NAIL.z - 0.02);   /* Bram's own nail */
  if (t < T.glOff) gloveHide(GLV.L);
  else if (t < T.hang) { const d = J.wrL.clone().sub(J.elL).normalize(); poseGlove(GLV.L, J.wrL.clone().addScaledVector(d, 0.1), V3(0, 0, -1), V3(0, -1, 0), 0.25); }   /* pinched by the cuff in the bare left hand */
  else { const q = t - T.quake, amp = 0.25 * Math.exp(-(t - T.hang) * 1.5) + (q > 0 ? 0.35 * Math.min(1, q * 2) : 0), sw = amp * Math.sin((t - T.hang) * 7); const d = V3(Math.sin(sw) * 0.4, 0, -1).normalize();
    poseGlove(GLV.L, nailP.clone().addScaledVector(d, 0.065), d, V3(0, -1, 0.1).normalize(), 0.75); }   /* hangs limp by the cuff, fingers folded: an empty glove, not a hand */
  jars(t);
  const sh = k > 1.25 ? 0.012 * Math.sin(k * 55) * Math.min(1, (k - 1.25) * 3) : 0;
  look(V3(0.1 + sh, 3.95, 1.78 + sh), V3(0.2, 5.75, 1.92), 30);   /* round 1 (ch-c): tighter: the glove on the nail reads (it was a speck in the wide) */   /* wide enough for all three: his hands stripping the glove, the nail, and the jar shelf that walks off in the quake */
  forgeOut(t, 13, { moon: V3(0.9, 5.2, 0.9) });   // the moon patch below the nail: the hung glove must not glow like a lamp
  chdDOF(W * 0.5, H * 0.45, W * 0.45, H * 0.45, 4);
  if (t >= T.glOff) { const [gx, gy] = chdXY(GLV.L.position || nailP); g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createRadialGradient(gx, gy, 0, gx, gy, H * 0.16); gr.addColorStop(0, 'rgb(150,146,160)'); gr.addColorStop(1, 'rgb(255,255,255)'); g.fillStyle = gr; g.fillRect(gx - H * 0.2, gy - H * 0.2, H * 0.4, H * 0.4); g.restore(); }   // the white glove blooms in the moon patch: bring it down to the wall's value
  if (k > 1.25) { const r = rng(Math.floor(k * 20)); g.save(); g.fillStyle = 'rgba(240,236,226,.7)'; for (let i = 0; i < 40; i++) g.fillRect(W * (0.55 + r() * 0.45), H * r(), 2, 3); g.restore();
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,50,20,${0.15 + 0.12 * Math.sin(k * 9)})`; g.fillRect(0, 0, W, H); g.restore(); }
});
// s015: outside the broken door, crane up from the two of them to the peak behind the roofs: it flares red; the street flushes from blue to deep red; first drops
let DOOR_SPILL9 = null; scene.traverse(o => { if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.width === 4.2 && o.geometry.parameters.height === 3.6 && o.material.blending === THREE.AdditiveBlending) DOOR_SPILL9 = o; });
const deadForge = on => { for (const m of [DOOR_SPILL9, FORGE_LIVE.glowCard]) if (m) m.visible = !on; if (on) { deadForge.v = {}; for (const n of ['fire', 'lamp', 'lantern', 'bar', 'sparks']) { deadForge.v[n] = FORGE_VAR[n]; FORGE_VAR[n] = 0; } FORGE_LIVE.lights.doorGlow.intensity = 0; FORGE_LIVE.doorG.rotation.z = 1.15; FORGE_LIVE.doorG.rotation.x = -0.32; FORGE_LIVE.doorG.position.z = -0.12; } else if (deadForge.v) { for (const n in deadForge.v) FORGE_VAR[n] = deadForge.v[n]; deadForge.v = null; FORGE_LIVE.doorG.rotation.x = 0; FORGE_LIVE.doorG.position.z = 0; } };   /* dead fire, door hanging off its bottom hinge, no warm spill (matches s001 and s014) */
shot('s015', 0, (t, k) => {
  if (k >= 0.8) {   // the tilt ends on the mountain: cut to the town side, the peak flares red over the roofs
    useSet('town', 'lava'); hideAll(); noLavaYet(); const u = EASE.out(clamp((k - 0.8) / 0.7, 0, 1));
    look(V3(1.2, -8, townZ(-8) + 2.5 + 2 * u), V3(0, 300, lerp(140, 230, u)), 24 - 3 * u); townOut(t, 16);
    const c = chdXY(TOWN_VOLC.peak.clone().add(V3(0, 0, 6))), f = 0.5 + 0.5 * Math.sin(Math.min(1, (k - 0.8) / 0.25) * Math.PI / 2);
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], 260); gr.addColorStop(0, `rgba(255,120,50,${0.75 * f})`); gr.addColorStop(1, 'rgba(255,60,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
    return; }
  useSet('forge', 'ext_night', true); hideAll(); TOWN_LIVE.magM.color.setScalar(1); deadForge(true);
  const u = EASE.io(k / 0.8), walk = 0.5 + k * 0.9;
  kPose(t, [V3(FORGE_X1 + 0.8 + walk * 0.8, 1.8 - walk * 0.2, 0), -0.25], [[0, add(KH, { hp: -0.2 * u, lean: 0.05 })]]);
  LI.home = [V3(FORGE_X1 + 0.5 + walk * 0.8, 2.6 - walk * 0.2, 0), -0.25]; LI.keys = [[0, PK(LST, { hp: -0.2 * u })]]; lilia(t); LI.home = [L_BENCH, L_YAW]; LI.keys = LIKEYS;
  const P = V3(FORGE_X1 + 1.3, 2.0, 0); look(P.clone().add(V3(0.6, -0.4, 3.6 + 2.2 * u)), P.clone().add(V3(0.2 - 0.4 * u, 0.2 + 1.2 * u, 0.3 + 0.8 * u)), 22 + 4 * u);
  forgeLive(t); FORGE_LIVE.front.visible = false; chdOut(); chdRain(t, 30 + 40 * u, 15, 0.2);
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,${80 - 40 * u},40,${0.25 + 0.3 * u})`; g.fillRect(0, 0, W, H); g.restore(); forgeGrade(14);
  deadForge(false);
});
// s016: high top-down over the town, almost a map: windows light up; odometer 4,000 over the roofs; a chalk circle on the bridge; a chalk line along the one road | tilt up the road to the crater, the chalk line racing up it
function chalkStroke(pts, u, w = 10) { if (u <= 0) return; const n = Math.max(2, Math.floor(pts.length * u)); g.save(); g.strokeStyle = 'rgba(245,240,230,.9)'; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = 'rgba(255,255,255,.6)'; g.shadowBlur = 8;
  g.beginPath(); pts.slice(0, n).forEach(([x, y], i) => { const r = rng(i); const jx = x + (r() - 0.5) * 4, jy = y + (r() - 0.5) * 4; i ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); g.restore(); }
function noLavaYet() { for (const m of TOWN_LIVE.flows || []) m.visible = false; TOWN_LIVE.lava.visible = false; for (const m of TOWN_LIVE.lavaExtra) if (m !== TOWN_LIVE.craterGlow) m.visible = false; }   // s016 comes before the giant rises: only the crater glows
shot('s016', 0, (t, k) => {
  useSet('town', 'lava'); hideAll();
  noLavaYet(); TOWN_FOG.density = 0.0032;   /* before the giant rises: no lava on the slope yet; thin fog so the roofs sit on the ground from 120 m */
  RIVER.visible = true; const u = EASE.io(k / 4.0); look(V3(-55 + 6 * u, -75 + 4 * u, 150 - 10 * u), V3(0, 4, townZ(4)), 40, 0);   /* the river and its one bridge sit in the bottom third */   /* long lens, slightly oblique: a map, not a fisheye */
  for (const gm of TOWN_LIVE.glowMats) gm.opacity = clamp(k / 2.5, 0.15, 1);
  townOut(t, 16);
  FX.odometer(k, { t0: 0.3, value: 4000, suffix: '', at: [W * 0.5, H * 0.2], size: 140, dur: 1.4, hold: 3 });
  const B = chdXY(V3(0, -26, townZ(-19) + 0.5)); if (k > 1.6) { const s = clamp((k - 1.6) / 0.6, 0, 1); g.save(); g.strokeStyle = 'rgba(245,240,230,.9)'; g.lineWidth = 9; g.beginPath(); g.ellipse(B[0], B[1], 150, 90, 0.1, -1.6, -1.6 + 6.4 * s); g.stroke(); g.font = `900 46px ${FX.FONT.big}`; g.fillStyle = 'rgba(245,240,230,.9)'; if (s > 0.9) g.fillText('ONE BRIDGE', B[0] + 140, B[1] + 20); g.restore(); }
  const road = Array.from({ length: 66 }, (_, i) => chdXY(V3(0, -16 + i * 3, townZ(-16 + i * 3) + 0.2))); chalkStroke(road, clamp((k - 2.6) / 1.2, 0, 1));
});
shot('s016', 4.0, (t, k) => {
  useSet('town', 'lava'); hideAll();
  noLavaYet();
  const u = EASE.io(k / 2.06); look(V3(0.5, -6, townZ(-6) + 6 + 10 * u), V3(0, lerp(40, 600, u), lerp(townZ(40), 330, u)), 24 - 4 * u);
  townOut(t, 17);
  const road = Array.from({ length: 80 }, (_, i) => { const y = -6 + i * 8; return chdXY(V3(0, y, Math.max(townZ(y), townTerrainH(0, y)) + 0.3)); }).filter(p => p[0] > -200 && p[0] < W + 200 && p[1] > -200);
  chalkStroke(road, clamp(k / 1.6, 0, 1), 8);
  if (k > 1.5) { const c = chdXY(TOWN_VOLC.peak.clone().add(V3(0, 0, 6))); const s = clamp((k - 1.5) / 0.4, 0, 1); g.save(); g.strokeStyle = 'rgba(255,90,60,.95)'; g.lineWidth = 8; for (const rr of [50, 80]) { g.beginPath(); g.arc(c[0], c[1], rr * (2 - s), 0, 7); g.stroke(); } g.restore(); }
});
const PEG = M(new THREE.CylinderGeometry(0.008, 0.01, 0.08, 6), toon('#3a3430', '#0c0a08', { rim: '#ffd0a0' }), 0.003); PEG.position.set(NAIL.x + 0.44, FORGE_Y1 - 0.04, 1.84); PEG.visible = false; FORGE_ROOT.add(PEG);   // the low peg the glove goes on (c09 s014)
// the river below the town and its one bridge (the town set has neither): a dark water ribbon across the valley floor at y -26, the road crossing it on a stone bridge
const RIVER = new THREE.Group(); { const ry = -26, wz = Math.max(townTerrainH(0, ry), townTerrainH(-60, ry), townTerrainH(60, ry)) + 0.3;
  const wt = texCanvas(512, 64, (c, w, h) => { const rr = rng(31); c.fillStyle = '#1a2840'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '120,150,200' : '255,120,70'},${rr() * 0.35})`; c.fillRect(rr() * w, rr() * h, 6 + rr() * 30, 1); } });
  wt.wrapS = THREE.RepeatWrapping; wt.repeat.set(8, 1);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(420, 9), new THREE.MeshBasicMaterial({ map: wt, color: hex('#ffffff') })); water.position.set(0, ry, wz); RIVER.add(water);
  for (const sd of [-1, 1]) { const bank = new THREE.Mesh(new THREE.PlaneGeometry(420, 1.2), new THREE.MeshBasicMaterial({ color: hex('#0c0e12') })); bank.position.set(0, ry + sd * 5.0, wz + 0.02); RIVER.add(bank); }
  const stone = toon('#8a8078', '#2a2420', { rim: '#ff9060', rimAmt: 0.6, mid: '#5a524c' }), dz = wz + 0.8;
  const deck = M(new THREE.BoxGeometry(7.4, 15, 0.7), stone, 0.04); scene.remove(deck); deck.position.set(0, ry, dz + 0.2); RIVER.add(deck);
  for (const sx of [-1, 1]) { const par = M(new THREE.BoxGeometry(0.5, 15, 1.0), stone, 0.03); scene.remove(par); par.position.set(sx * 3.5, ry, dz + 0.9); RIVER.add(par); }
  const arch = M(new THREE.CylinderGeometry(3.2, 3.2, 7.2, 20, 1, true, 0, Math.PI), stone, 0.03); scene.remove(arch); arch.rotation.set(0, 0, Math.PI / 2); arch.position.set(0, ry, wz); RIVER.add(arch);
  scene.add(RIVER); RIVER.visible = false; }
// s018: very low on the crater rim, the burnt tree for scale: black-crusted head and shoulders rise out of the magma, orange pouring off in sheets; sirens far below
function crust(t) { }
const BURNT = new THREE.Group(); { const bm = toon('#1a1210', '#050302', { rim: '#ff7a30', rimAmt: 1 }); const tr = M(geo(...capsuleGeo(3.2, 0.16, 0.09, 8, 3)), bm, 0.02); tr.position.z = 1.6; BURNT.add(tr);   /* a burnt tree on the crater rim, for scale */
  for (const [h, a, l] of [[2.2, 0.6, 1.3], [2.7, -2.2, 1.0], [1.7, 2.6, 0.9], [3.0, 1.2, 0.7]]) { const br = M(geo(...capsuleGeo(l, 0.06, 0.03, 6, 2)), bm, 0.015); br.position.set(Math.cos(a) * l * 0.4, Math.sin(a) * l * 0.4, h + l * 0.3); br.rotation.set(Math.sin(a) * 0.9, -Math.cos(a) * 0.9, 0); BURNT.add(br); }
  scene.add(BURNT); BURNT.visible = false; }
shot('s018', 0, (t, k) => {
  useSet('town', 'lava'); hideAll(); visG(GIANT, true);
  const P0c = TOWN_VOLC.peak, rise = EASE.out(clamp(k / 2.1, 0, 1));
  GIANT.home = [V3(P0c.x - 4, P0c.y + 2, P0c.z - 12 - 24 - 2 + 11 * rise), -0.4];   /* sunk to the chest: only head and shoulders clear the magma */ GIANT.keys = [[0, P0({ hz: 0.72, lean: 0.25, hp: 0.25, LH: [0.3, 0.4, 0.9], RH: [0.3, -0.4, 0.9], LHc: CURL.fist, RHc: CURL.fist })]]; GIANT.face = [[[0, 'closed, level, dash']], [], []];
  GIANT._c.clear(); CK.poseGiant(GIANT, t); GIANT.faceM.visible = false; /* silhouette only: head and shoulders out of the magma, no face yet */ GIANT.light.position.copy(P0c).add(V3(0, 0, 6)); GIANT.light2.position.copy(P0c).add(V3(10, -10, 4));
  const R0 = TOWN_LIVE.rim, GJ = CK.rigC(GIANT, t), gh = GJ.hc.clone().add(V3(0, 0, 11 * (1 - rise))), dc = V3(0.55, -0.83, 0), cp = gh.clone().addScaledVector(dc, 34).add(V3(0, 0, -5));   /* low on the magma shore, looking up at the head as it rises; the burnt tree in the near ground */
  BURNT.visible = true; BURNT.position.copy(cp).addScaledVector(dc, -7).add(V3(-4.2, -1.5, -2.4)); BURNT.scale.setScalar(1.1);
  GIANT._c.clear(); CK.poseGiant(GIANT, t); GIANT.faceM.visible = false;   /* rigC at the end time re-posed him: pose him at t again */
  look(cp, gh.clone().add(V3(0, 0, -9 + 2 * rise)), 28);   /* gh is the head's final height: the camera holds still while he rises into frame */
  townOut(t, 18);
  { const GJ2 = CK.rigC(GIANT, t); GIANT._c.clear(); CK.poseGiant(GIANT, t); const [hx, hy] = chdXY(GJ2.hc), [, hy2] = chdXY(GJ2.hc.clone().add(V3(0, 0, 3))), rr = Math.abs(hy - hy2), mag = chdXY(GJ2.hc.clone().add(V3(0, 0, -14)))[1], r2 = rng(12);   /* magma pouring off the head and shoulders in sheets */
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 11; i++) { const x = hx + (r2() - 0.5) * rr * 3.4, y0 = hy + rr * (0.3 + Math.abs(x - hx) / rr * 0.35) + r2() * rr * 0.3, w = 4 + r2() * 10, sp = (k * (0.6 + r2()) + r2()) % 1;
      const y1 = y0 + rr * (1.0 + r2() * 1.1), gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(255,170,60,0)'); gr.addColorStop(Math.min(0.9, 0.2 + 0.7 * sp), 'rgba(255,140,40,.55)'); gr.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y0); g.quadraticCurveTo(x, y0 - 4, x + w / 2, y0); g.lineTo(x + w * 0.2, y1); g.lineTo(x - w * 0.2, y1); g.fill(); }   /* tapered drips that die before the shore, never bars */ g.restore(); }
  const r = rng(7); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const ph = (k * 0.8 + r()) % 1; const x = W * (0.35 + r() * 0.3), y = H * (0.35 + r() * 0.2) + ph * ph * H * 0.5; g.fillStyle = `rgba(255,${120 + r() * 80},40,${1 - ph})`; g.beginPath(); g.arc(x, y, 3 + r() * 5, 0, 7); g.fill(); } g.restore();
});
// s019: insert (minutes earlier): Vey's concrete palm flat on the magma crust; the grey ring spins past 3 and keeps going; orange floods up his wrist, the concrete flakes | his human eyes, wet, calm, as the orange reaches his chin | ground level on the slope, a pylon for scale, tilt up his full height, chalk scale bar 30 m + odometer
const VPALM = CK.makeHand([], CK.CONC(), null, 0.008); for (const m of [VPALM.palm, ...VPALM.f.flat(), ...VPALM.th]) m.scale.setScalar(3.4);
const VARM = M(geo(...capsuleGeo(0.9, 0.1, 0.09, 16, 4)), CK.CONC(), 0.008);
const MAGPOOL = new THREE.Mesh(new THREE.CircleGeometry(3.2, 40), new THREE.MeshBasicMaterial({ map: (() => { const tx = texCanvas(512, 512, (c, w, h) => { const r = rng(4); c.fillStyle = '#ff8a2a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = r() < 0.5 ? '#1a0c08' : '#ffd070'; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 6; k++) c.lineTo(x + (r() - 0.5) * 90, y + (r() - 0.5) * 90); c.fill(); } }); return tx; })(), fog: false })); scene.add(MAGPOOL); MAGPOOL.visible = false;
const LAVAM = CK.toonT('#ff8a30', '#c0300a', { map: CK.TX.crust, ts: 6, emap: CK.TX.cracks, ecol: '#ffd070', eAmt: 1.2, rim: '#ffd0a0' });
const PYLON = new THREE.Group(); {   /* a 20 m lattice power pylon: a known size beside the 30 m giant */
  const pm = toon('#4a4a52', '#121216', { rim: '#ff9a60', rimAmt: 1 }), H2 = 20, b0 = 3.0, b1 = 0.8;
  const pt = (sx, sy, h) => { const w = lerp(b0, b1, h / H2); return V3(sx * w, sy * w, h); };
  const bar = (a2, b2, r) => { const m = M(geo(...capsuleGeo(a2.distanceTo(b2), r, r, 5, 1)), pm, 0.02); scene.remove(m); segPlace(m, a2, b2); PYLON.add(m); };
  for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) bar(pt(sx, sy, 0), pt(sx, sy, H2), 0.09);
  for (let h = 0; h < H2; h += 2.5) for (const [s1, s2] of [[[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]], [[-1, 1], [1, 1]]]) { bar(pt(...s1, h), pt(...s2, h + 2.5), 0.04); bar(pt(...s2, h), pt(...s1, h + 2.5), 0.04); }
  for (const h of [H2 - 1, H2 - 4]) bar(V3(-4.5, 0, h), V3(4.5, 0, h), 0.08);
  scene.add(PYLON); PYLON.visible = false; }
shot('s019', 0, (t, k) => {
  useSet('town', 'lava'); hideAll(); visG(GIANT, false);
  const P0c = TOWN_VOLC.peak, spot = P0c.clone().add(V3(cr2(), 0, -11.95));
  if (k < 1.3) {
    const hd = V3(-0.45, 0.88, -0.12).normalize(), wr = spot.clone().addScaledVector(hd, -0.12 * 3.4).add(V3(0, 0, 0.14));
    MAGPOOL.visible = true; MAGPOOL.position.copy(spot).add(V3(0, 0, -0.02)); CK.poseHand(VPALM, wr, hd, V3(0, 0, -1), -1, { RHc: CURL.open, RHr: 0, RHf: -0.6 }, 'R', 3.4); CK.handVisible(VPALM, true); VARM.visible = true; segPlace(VARM, wr.clone().addScaledVector(hd, -0.45).add(V3(0, 0, 0.7)), wr.clone().addScaledVector(hd, 0.3).add(V3(0, 0, -0.03)));
    const fl = clamp((k - 0.6) / 0.6, 0, 1); for (const m of [VPALM.palm, ...VPALM.f.flat(), ...VPALM.th]) m.material = fl > 0.3 ? LAVAM : CK.CONC(); VARM.material = fl > 0.8 ? LAVAM : CK.CONC();
    look(spot.clone().add(V3(0.95, -0.45, 0.62)), spot.clone().add(V3(-0.05, 0.05, 0.08)), 32);
    townOut(t, 19);
    FX.touchCount(k, { t0: 0.1, at: wr.clone().addScaledVector(hd, 0.42), r: 190, color: 'grey', mode: 'spin', pace: 'mid', fadeAt: 1.3, labels: false });
  } else if (k < 2.0) {
    CK.handVisible(VPALM, false); VARM.visible = false; chdVis(VEYP, true); VEYP.home = [spot.clone().add(V3(1.2, -0.8, 0.1)), 2.5]; VEYP.keys = [[0, P0({ lean: 0.4, hz: 0.7, hp: 0.2 })]];
    castFace(VEYP, [[[0, 'normal, level, dash']], [1e9], []], [], t); VEYP._c.clear(); CK.pose(VEYP, t); const J = CK.rigC(VEYP, t);
    look(J.hc.clone().add(ap(J.Mh, 1.1, 0.1, -0.05)), J.hc.clone(), 48);
    townOut(t, 20);
    const u = clamp((k - 1.3) / 0.7, 0, 1); g.save(); const gr = g.createLinearGradient(0, H, 0, H * (1 - u * 0.7)); gr.addColorStop(0, 'rgba(255,120,30,.95)'); gr.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = gr; g.globalCompositeOperation = 'screen'; g.fillRect(0, 0, W, H); g.restore();
  } else {
    CK.handVisible(VPALM, false); VARM.visible = false; visG(GIANT, true);
    const gy = 215; GIANT.home = [V3(0, gy, townTerrainH(0, gy) - 0.6), -Math.PI / 2]; GIANT.keys = [[0, P0({ hz: 0.72, lean: 0.12, LH: [0.1, 0.36, 0.66], RH: [0.1, -0.36, 0.66], LHc: CURL.fist, RHc: CURL.fist })]]; GIANT.face = [[[0, 'normal, level, dash']], [], []];
    GIANT._c.clear(); CK.poseGiant(GIANT, t); const J = CK.rigC(GIANT, t); GIANT.light.position.copy(J.neck).add(V3(0, -8, 0)); GIANT.light2.position.copy(J.hip).add(V3(0, -6, 0));
    PYLON.visible = true; PYLON.position.set(-13, gy + 1, townTerrainH(-13, gy + 1) - 0.2); PYLON.rotation.z = 0.3;
    const u = EASE.io((k - 2.0) / 1.79); look(V3(3, gy - 27, townTerrainH(3, gy - 27) + 1.4), V3(-1, gy, townTerrainH(0, gy) + lerp(5, 24, u)), 22);
    townOut(t, 21);
    const base = chdXY(V3(-9, gy, townTerrainH(0, gy))), top = chdXY(V3(-9, gy, townTerrainH(0, gy) + 30)); const s = clamp((k - 2.1) / 0.8, 0, 1); const yTop = lerp(base[1], top[1], s);
    g.save(); g.strokeStyle = 'rgba(245,240,230,.9)'; g.lineWidth = 8; g.beginPath(); g.moveTo(base[0], base[1]); g.lineTo(base[0], yTop); g.moveTo(base[0] - 30, base[1]); g.lineTo(base[0] + 30, base[1]); if (s >= 1) { g.moveTo(base[0] - 30, yTop); g.lineTo(base[0] + 30, yTop); } g.stroke(); g.restore();
    FX.odometer(k, { t0: 2.2, value: 30, suffix: ' m', at: [base[0] - 140, Math.max(120, yTop)], size: 110, dur: 0.7, hold: 3 });
  }
});
function cr2() { return -6; }
// s021: low on the road at the top switchback: the giant's foot lands, the asphalt glows; a road sign droops; pines flare | close on the small human eyes, a slow blink | magma oozes off his heel and swallows a parked bicycle | over the shoulders of Kirito and Lilia at the bottom of the road, pull out
const BIKE = new THREE.Group(); { const m = toon('#c8283a', '#5a0a14', { rim: '#ffd0c0' }), tm = toon('#1a1a1a', '#050505', { rim: '#ffb080' }), cm = toon('#c8ccd4', '#4a4e58', { rim: '#fff' });
  const rod = (a, b, r2, mt) => { const q = M(geo(...capsuleGeo(a.distanceTo(b), r2, r2, 8, 2)), mt, 0.003); scene.remove(q); segPlace(q, a, b); BIKE.add(q); };
  for (const x of [-0.52, 0.52]) { const w = M(new THREE.TorusGeometry(0.33, 0.028, 8, 28), tm, 0.004); scene.remove(w); w.position.set(x, 0, 0.35); w.rotation.x = Math.PI / 2; BIKE.add(w);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI; rod(V3(x + 0.31 * Math.cos(a), 0, 0.35 + 0.31 * Math.sin(a)), V3(x - 0.31 * Math.cos(a), 0, 0.35 - 0.31 * Math.sin(a)), 0.004, cm); } }
  const BB = V3(-0.05, 0, 0.32), ST = V3(-0.15, 0, 0.78), HT = V3(0.4, 0, 0.8);
  rod(V3(-0.52, 0, 0.35), BB, 0.022, m); rod(BB, ST, 0.024, m); rod(ST, HT, 0.022, m); rod(BB, HT.clone().add(V3(0, 0, -0.08)), 0.024, m); rod(V3(-0.52, 0, 0.35), ST, 0.018, m); rod(HT, V3(0.52, 0, 0.35), 0.02, cm);
  rod(ST, ST.clone().add(V3(-0.02, 0, 0.12)), 0.014, cm); const sad = M(geo(...ellipGeo(0.11, 0.05, 0.025, 14, 8)), tm, 0.003); scene.remove(sad); sad.position.copy(ST).add(V3(0, 0, 0.14)); BIKE.add(sad);
  rod(HT, HT.clone().add(V3(-0.04, 0, 0.16)), 0.016, cm); rod(HT.clone().add(V3(-0.04, -0.24, 0.16)), HT.clone().add(V3(-0.04, 0.24, 0.16)), 0.014, cm);
  for (const y of [-0.24, 0.24]) { const gr = M(geo(...capsuleGeo(0.08, 0.02, 0.02, 8, 2)), tm, 0.002); scene.remove(gr); segPlace(gr, HT.clone().add(V3(-0.04, y, 0.16)), HT.clone().add(V3(-0.04, y + Math.sign(y) * 0.08, 0.16))); BIKE.add(gr); }
  const ch = M(geo(...tubeGeo([V3(-0.52, 0.03, 0.35), V3(-0.05, 0.03, 0.4), V3(-0.05, 0.03, 0.25), V3(-0.52, 0.03, 0.3)], 0.006, 5)), cm, 0.001); scene.remove(ch); BIKE.add(ch); scene.add(BIKE); }
const GLOWPRINT = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: hex('#ff8a30'), transparent: true, opacity: 0.85 })); scene.add(GLOWPRINT);
const OOZE = M(geo(...ellipGeo(1, 1, 0.3, 20, 10)), LAVAM, 0.01); OOZE.castShadow = false; OOZE.receiveShadow = false;
const OOZE2 = M(geo(...ellipGeo(1, 1, 0.3, 16, 8, (x, y, z) => [x + 0.12 * Math.sin(y * 5), y, z])), LAVAM, 0.01), OOZE3 = M(geo(...ellipGeo(1, 1, 0.3, 16, 8, (x, y, z) => [x, y + 0.1 * Math.sin(x * 6), z])), LAVAM, 0.01); OOZE2.visible = OOZE3.visible = false;
shot('s021', 0, (t, k) => {
  useSet('town', 'lava'); hideAll(); visG(GIANT, true); BIKE.visible = GLOWPRINT.visible = OOZE.visible = OOZE2.visible = OOZE3.visible = false;
  const gy0 = 120, wk = CK.walkKeys(at('s021') - 1.0, 0, 6, { L: 0.62, T: 1.25, sw: 0.14, base: P0({ hz: 0.7, lean: 0.14, hp: 0.12, stepH: 0.2, LH: [0.14, 0.24, 0.7], RH: [0.14, -0.24, 0.7], LHc: CURL.fist, RHc: CURL.fist }), lift: 0.05 });
  GIANT.keys = wk; { const hx = keyed(wk, t).hx || 0, yy = gy0 - hx * 16.5; GIANT.home = [V3(0, gy0, townZ(yy) - 0.3), -Math.PI / 2]; } GIANT.face = [[[0, 'sleepy, level, dash']], [at('s021', 3.0), at('s021', 3.9)], [[0, 0, -0.3]]]; /* calm, almost sleepy: half lids, slow blinks (Vey's eyes) */ GIANT._c.clear(); CK.poseGiant(GIANT, t);
  const J = CK.rigC(GIANT, t); GIANT.light.position.copy(J.neck).add(V3(0, -10, -4)); GIANT.light2.position.copy(J.hip).add(V3(0, -8, -6));
  if (k < 2.3) { const f = J.anR; GLOWPRINT.visible = true; GLOWPRINT.position.set(f.x, f.y, townZ(f.y) + 0.05); GLOWPRINT.scale.set(2.2, 3.4, 1);
    look(V3(2.8, f.y - 15, townZ(f.y - 15) + 0.5), f.clone().add(V3(0, 0, 5)), 20); townOut(t, 22); }
  else if (k < 4.3) { const hc = J.hc, fw = ap(J.Mh, 1, 0, 0); look(hc.clone().addScaledVector(fw, 11).add(ap(J.Mh, 0, 2.0, 0.2)), hc.clone().add(ap(J.Mh, 0, 0.6, 0.5)), 40); townOut(t, 23); }
  else if (k < 6.2) { const u = (k - 4.3) / 1.9, f = CK.rigC(GIANT, at('s021', 4.3)).anL.clone(), bp = V3(clamp(f.x + 3.2, -2.8, 2.8), f.y - 2.5, townZ(f.y - 2.5)); BIKE.visible = true; const sink = ss((u - 0.25) / 0.7); BIKE.position.copy(bp).add(V3(0, 0, 0.05 - 0.55 * sink)); BIKE.rotation.set(Math.PI / 2 - 0.1 - 0.35 * sink, 0.2 * sink, 0.3);
    OOZE.visible = true; OOZE.position.copy(bp).add(V3(-1.3 + 0.5 * u, 0.2, -0.06)); OOZE.scale.set(1.0 + 0.9 * u, 0.8 + 1.3 * u, 0.3 + 0.15 * u);   // a thin pool spreading on the asphalt, not a disc above it
    GIANT._c.clear(); CK.poseGiant(GIANT, t); OOZE2.visible = OOZE3.visible = true; OOZE2.position.copy(OOZE.position).add(V3(-0.9 - 0.6 * u, 0.9 + 0.5 * u, 0.01)); OOZE2.scale.set(0.7 + 0.6 * u, 0.9 + 0.5 * u, 0.3); OOZE3.position.copy(OOZE.position).add(V3(0.5 * u, -0.9 - 0.4 * u, 0.0)); OOZE3.scale.set(0.5 + 0.5 * u, 0.6 + 0.4 * u, 0.28);   /* lobed tongue, not a disc */
    look(bp.clone().add(V3(-2.6, -6.8, 3.8)), bp.clone().add(V3(-0.8, 1.2, 0.6)), 26); townOut(t, 24); }
  else { const u = EASE.io((k - 6.2) / 1.76), base = V3(0, 20, townZ(20));
    kPose(t, [base.clone().add(V3(0.6, 0, 0)), Math.PI / 2], [[0, add(KH, { hp: -0.35, LH: [0.04, 0.22, 0.73], cL: 0.6 })]]);
    LI.home = [base.clone().add(V3(-0.5, 0.1, 0)), Math.PI / 2]; LI.keys = [[0, PK(LST, { hp: -0.35 })]]; lilia(t); LI.home = [L_BENCH, L_YAW]; LI.keys = LIKEYS;
    look(base.clone().add(V3(1.0, -4.2 - 4 * u, 2.3 + 1.4 * u)), V3(0, gy0 - 20, townZ(gy0) + 3.6), 22 - 4 * u); townOut(t, 25); }
});

// ================================================================ frame
SH.sort((a, b) => a[0] - b[0]);
function renderFrame(t) {
  cache.clear(); for (const c of [BR, LI, VEYP, GIANT, ...FOLK]) c._c.clear();
  const [i, k] = chdShot(SH, t); const [, , fn] = SH[i];
  CK.handVisible(VPALM, false); VARM.visible = false; MAGPOOL.visible = false; TROD1.visible = TROD2.visible = BRARM.visible = BRARM2.visible = false; CK.handVisible(BRH, false); CK.handVisible(BRH2, false); BIKE.visible = GLOWPRINT.visible = OOZE.visible = OOZE2.visible = OOZE3.visible = BURNT.visible = PYLON.visible = false; FORGE_LIVE.chalk.material = CHALK_LIT; FORGE.fireK = 1;
  for (const j of JARS) { j.visible = true; } FORGE_LIVE.chalkM.map = CH_TEX.full; GHOSTMARK.visible = true; BARS.visible = false; for (const s of SHARDS) s.visible = false;
  fn(t, k);
}
GLV.L = makeGlove(); GLV.R = makeGlove(); gloveHide(GLV.L); gloveHide(GLV.R);
// motion QA (lead): Bram where he is on screen with his own keys (s009 is skipped: CK.fit puts his hand on Kirito's arm after the pose, QA does not see the fit), Lilia on her bench track
CK.qa([[BR, at('s005'), at('s005', 3.0)], [BR, at('s012'), at('s014')], [LI, at('s011'), at('s015')]], 0, 0, t => renderFrame(t), 4);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
