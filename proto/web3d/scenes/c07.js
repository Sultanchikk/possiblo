// c07 "The quarrel" (absorb_touch, ch-D): the forge at night. Kirito bursts in, rips his gloves off, Bram: "Angry metal cracks.";
// the iron fist on the anvil, the reach for the sky-iron hammer, Bram's grip turns him back ("Not yet."), he walks out into the rain; home, bed, alarm at six.
// Shots and timing: film/absorb_touch/shots/c07.yml (scenes/chd/shots.js). Stills: node render3d.mjs c07 --stills dir t...; video: bash render_par.sh c07 out.mp4
DUR = 49.94;
//#include sets/forge.js
//#include lib/kmat.js
//#include scenes/chd/lips.js
//#include scenes/chd/shots.js
//#include scenes/chd/kit.js
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
chdInit(CK, FX);
const { P0, PK, CURL } = CK;
K_BLIND = false; K_BAND = false; CALM = 1;
const S7 = CHD_SHOTS.c07;
const at = (id, k = 0) => S7[id].t0 + k;              // chunk time of a shot start (+ k s)
const talksOf = (ids, who) => ids.flatMap(id => S7[id].audio.filter(a => a[0].startsWith(who)).map(([f, s, e, a]) => talk(f, S7[id].t0 + a, s, e)));

// ================================================================ places (metres, Z up; forge plan in sets/forge.js)
const ANV = FORGE_ANVIL, ANV_TOP = 0.86;
const B_HOME = [V3(ANV.x - 0.66, ANV.y + 0.02, 0), 0.0];                        // Bram works the anvil facing +x
const K_BENCH = V3(2.85, 3.62, 0), K_BENCH_YAW = Math.atan2(B_HOME[0].y - 3.62, B_HOME[0].x - 2.85);   // Kirito by the bench, facing Bram across the room
const K_ANV = V3(0.74, 5.02, 0), K_ANV_YAW = Math.atan2(ANV.y - 5.02, ANV.x - 0.74) + 0.35;            // Kirito at the anvil (the wall and the hammer behind him)
const DOOR_IN = V3(FORGE_X1 + 0.55, 1.8, 0);
const BENCH = { x: FORGE_X1 - 0.4, top: 0.9, front: FORGE_X1 - 0.68 };

// ================================================================ characters
let KC;
const ARM_L = /^(uaL|faL|cuffL|glL|thL|th2L|f\daL|f\dbL|nl\dL|gcfL)$/;
const KM = { orig: {}, km: {} };
function setupKirito() {
  KC = makeChar('K');
  for (const k in KC.o) { const ob = KC.o[k]; if (ob && ob.isMesh) KM.orig[k] = [ob.material, ob.userData.mats ? Object.assign({}, ob.userData.mats) : null]; }
  kmatChar(KC);
  for (const k in KC.o) { const ob = KC.o[k]; if (ob && ob.isMesh) KM.km[k] = [ob.material, ob.userData.mats ? Object.assign({}, ob.userData.mats) : null]; }
  // marks of a 17-year-old (shots/BIBLE.md): glass nail on the left index, rubber knuckle, brass freckle on the left wrist, diamond chip in the left eyebrow
  const GLASS = toon('#bfeaf4', '#5aa2b8', { rim: '#ffffff', rimAmt: 1 });
  KC.o.nl0L.material = GLASS; KM.orig.nl0L[0] = GLASS; KM.km.nl0L[0] = GLASS;
  KC.mk = { knuck: M(geo(...ellipGeo(0.011, 0.011, 0.007, 12, 8)), toon('#e0503e', '#7a1e16', { rim: '#ffd0c4', rimAmt: 0.9 }), 0.0015),
    freck: M(geo(...ellipGeo(0.008, 0.008, 0.0025, 12, 6)), toon('#f0b040', '#8a5a10', { rim: '#fff3c4', rimAmt: 1 }), 0.001) };
}
// only the left arm takes the material (the flood stops at the shoulder), or the whole body
function kArmOnly(on) { for (const k in KM.orig) { const use = (on && !ARM_L.test(k)) ? KM.orig[k] : KM.km[k], ob = KC.o[k]; if (!ob) continue; if (use[1]) { ob.userData.mats = use[1]; ob.material = use[1][KC.o['bare' + k.slice(-1)] ? 'bare' : 'glove']; } else ob.material = use[0]; } }
function kMarks() { const o = KC.o; const bare = o.bareL;
  o.f1aL.updateMatrixWorld(); KC.mk.knuck.visible = bare; KC.mk.freck.visible = bare;
  if (!bare) return; const q = o.glL.quaternion, X = V3(1, 0, 0).applyQuaternion(q), Z = V3(0, 0, 1).applyQuaternion(q);
  KC.mk.knuck.position.copy(o.f1aL.position).addScaledVector(Z, 0.014); KC.mk.knuck.quaternion.copy(q);
  KC.mk.freck.position.copy(o.glL.position).addScaledVector(X, -0.032).addScaledVector(Z, 0.027); KC.mk.freck.quaternion.copy(q); }
// diamond chip in the left eyebrow (drawn on the face)
const buildFaceK = buildFace;
buildFace = function (who, t) { const F = buildFaceK(who, t); const u0 = 0.112, v0 = 0.118; F.fan([[u0, v0 + 0.014], [u0 + 0.005, v0 + 0.004], [u0 + 0.013, v0], [u0 + 0.005, v0 - 0.004], [u0, v0 - 0.012], [u0 - 0.005, v0 - 0.004], [u0 - 0.012, v0], [u0 - 0.005, v0 + 0.004]], 4, 0.006); return F; };
KMAT.iron = { b: '#7a808a', m: '#4a4e58', s: '#1c1e24', sp: '#e8ecf4', k: 0.08, pat: 1, e: 0.55 };

let BR;
const HAM = CK.hammerProp(), TONGS = CK.tongsProp();
function setupBram() {
  BR = CK.person('bram', { home: B_HOME, keys: [[0, P0()]] }); castFaceSetup(BR);
  BR.held.R = HAM; BR.grip = { R: true, L: true }; HAM.userData.gz = 0.035; TONGS.userData.gz = 0.035; BR.held.L = TONGS;
}
// ---------------------------------------------------------------- props: the gloves (Kirito's white cloth), trophies on the bench, checkers, bedroom
const GLOVE_M = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 });
const GLV = { L: null, R: null };
function makeGlove() { const list = []; const H = CK.makeHand(list, null, GLOVE_M, 0.006, { cuff: toon('#e8e2f0', '#9a92b4', { rimAmt: 0.3 }) }); H.list = list; return H; }
// a limp glove at a world point: palm centre p, finger direction d, palm normal n (down when lying)
function poseGlove(H, p, d, n, curl = 0.25, k = 1.05) { const wr = p.clone().addScaledVector(d, -0.045 * k); CK.poseHand(H, wr, d.clone().normalize(), n.clone().negate(), 1, { LHc: [0.2, curl, curl * 1.1, curl * 1.2, curl * 1.3], LHr: 0, LHf: 0 }, 'L', k); for (const m of H.list) m.visible = true; }
function gloveHide(H) { for (const m of H.list) m.visible = false; }
const TROPHY = {};
function buildProps() {
  const r = rng(707), y = (k) => 4.25 + k * 0.24, x = BENCH.front + 0.12, z = BENCH.top + 0.035;
  const steel = CK.toonT('#aeb8c6', '#3a4050', { map: CK.TX.steel, ts: 9, rim: '#ffffff', rimAmt: 0.9, mid: '#707a88', spec: 0.5 });
  const tung = CK.toonT('#7c7e86', '#26272d', { map: CK.TX.concrete, ts: 14, rim: '#d8dbe4', mid: '#55575f' });
  // the steel bar, the chipped diamond, the tungsten rod (chunk 5), the dented iron plate, the cracked crucible
  TROPHY.steel = M(new THREE.BoxGeometry(0.34, 0.035, 0.035), steel, 0.004); TROPHY.steel.position.set(x, y(0.2), z); TROPHY.steel.rotation.z = 0.08;
  const dg = new THREE.OctahedronGeometry(0.035, 0); dg.scale(1, 1, 0.8); TROPHY.dia = M(dg, toon('#e4f4ff', '#50709c', { rim: '#ffffff', rimAmt: 1, mid: '#9cbcdc' }), 0.003); TROPHY.dia.position.set(x + 0.02, y(1), z + 0.01); TROPHY.dia.rotation.set(0.3, 0.2, 0.5);
  TROPHY.tung = M(geo(...capsuleGeo(0.26, 0.016, 0.016, 12, 3)), tung, 0.003); segPlace(TROPHY.tung, V3(x - 0.02, y(1.55) - 0.13, z - 0.012), V3(x + 0.04, y(1.55) + 0.13, z - 0.012));
  const plate = new THREE.BoxGeometry(0.2, 0.26, 0.02, 12, 12, 1); { const pa = plate.attributes.position; for (let i = 0; i < pa.count; i++) { const px = pa.getX(i), py = pa.getY(i), d = Math.hypot(px - 0.01, py + 0.02); if (pa.getZ(i) > 0) pa.setZ(i, pa.getZ(i) - 0.014 * Math.exp(-((d / 0.035) ** 2))); } plate.computeVertexNormals(); }
  TROPHY.plate = M(plate, CK.toonT('#5a5e66', '#16181c', { map: CK.TX.steel, ts: 6, rim: '#ffb070', mid: '#34383e' }), 0.004); TROPHY.plate.position.set(x - 0.02, y(2.35), z + 0.1); TROPHY.plate.rotation.set(0, -1.2, 0.05);
  const cr = new THREE.CylinderGeometry(0.055, 0.04, 0.09, 16, 1, true); cr.rotateX(Math.PI / 2); const crm = toon('#9a8a7a', '#3a2e26', { rim: '#ffb070' }); crm.side = THREE.DoubleSide; TROPHY.cruc = M(cr, crm, 0.004); TROPHY.cruc.position.set(x + 0.02, y(3.0), z + 0.01);
  forgeRod(V3(x + 0.02 - 0.03, y(3.0) - 0.05, z + 0.055), V3(x + 0.02 + 0.01, y(3.0) - 0.055, z - 0.02), 0.002, flatM('#1a1410'), 0);
  // checkers board on an upturned keg by the stool (left of the anvil): dusty board, black/cream pieces
  const kx = -1.05, ky = 2.75; TROPHY.keg = V3(kx, ky, 0.62);
  const stv = forgePlankTex(1.6, 0.62, 77, { base: '#4a3020', pw: 0.1 }); const kg = new THREE.CylinderGeometry(0.27, 0.24, 0.6, 22, 1, false); kg.rotateX(Math.PI / 2);
  M(kg, toon('#ffffff', '#1a0e06', { map: stv, rimAmt: 0.5, rim: '#ffb070', mid: '#5a3c28' }), 0.008).position.set(kx, ky, 0.3);
  const bt = texCanvas(512, 512, (c, w, h) => { const rr = rng(3); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 2 ? '#3a2418' : '#c8a878'; c.fillRect(i * 64, j * 64, 64, 64); }
    c.strokeStyle = '#2a1a10'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rr() < 0.6 ? '200,190,170' : '20,10,4'},${rr() * 0.18})`; c.fillRect(rr() * w, rr() * h, 2 + rr() * 4, 2); } });
  const board = M(new THREE.BoxGeometry(0.4, 0.4, 0.02), [toon('#5a3a24', '#1e1208'), toon('#5a3a24', '#1e1208'), toon('#5a3a24', '#1e1208'), toon('#5a3a24', '#1e1208'), toon('#ffffff', '#3a2a1a', { map: bt, rimAmt: 0, mid: '#8a7050' }), toon('#5a3a24', '#1e1208')], 0.004);
  board.position.set(kx, ky, 0.61); board.rotation.z = 0.15; TROPHY.board = board;
  TROPHY.pieces = []; const cell = 0.4 / 8, bq = new THREE.Quaternion().setFromAxisAngle(ZUP, 0.15);
  const cellAt = (i, j) => V3((i - 3.5) * cell, (j - 3.5) * cell, 0).applyQuaternion(bq).add(V3(kx, ky, 0.627));
  TROPHY.cellAt = cellAt;
  const pg = new THREE.CylinderGeometry(0.019, 0.02, 0.012, 18); pg.rotateX(Math.PI / 2);
  const PB = toon('#2a2426', '#080606', { rim: '#ffc890', rimAmt: 0.9 }), PW = toon('#efe4cc', '#8a7a5a', { rim: '#ffffff', rimAmt: 0.6 });
  // Bram (black) has one piece left at (1,2); Kirito's cream pieces sit at (2,3), (4,5), (6,5) -> one triple jump
  for (const [i, j, w2] of [[1, 2, 0], [2, 3, 1], [4, 5, 1], [6, 5, 1], [5, 0, 1], [7, 2, 1], [0, 7, 0], [3, 6, 0]]) { const m = M(pg, w2 ? PW : PB, 0.0025); m.position.copy(cellAt(i, j)); TROPHY.pieces.push([m, i, j, w2]); }
}
// ---------------------------------------------------------------- the bedroom (c07_s020/021; apartment_home has no bedroom yet): small, rain on the window, the mountain's orange dot
const ROOM = { g: [], o: V3(30, 0, 0) };
function buildRoom() {
  const O = ROOM.o, r = rng(91), add = m => { ROOM.g.push(m); return m; };
  const wallT = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#5a6478'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + r() * 0.04})`; c.fillRect(i * 26, 0, 13, h); }
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(620, 120, 150, 200); c.fillStyle = '#2a3a5a'; c.fillRect(630, 130, 130, 180); c.fillStyle = '#e8c040'; c.beginPath(); c.moveTo(640, 290); c.lineTo(700, 160); c.lineTo(750, 290); c.fill();   // a poster: a mountain
    c.fillStyle = '#ffd23f'; c.font = 'bold 22px sans-serif'; c.fillText('SUMMIT', 655, 305); });
  const floorT = forgePlankTex(4, 4, 93, { base: '#6a4a34', pw: 0.16, vert: false });
  const wm = toon('#ffffff', '#202838', { map: wallT, rimAmt: 0, mid: '#3a4458' }), fm = toon('#ffffff', '#2a1e16', { map: floorT, rimAmt: 0, mid: '#4a3628' });
  add(plane(4, 4, fm, O.clone().add(V3(0, 0, 0)), V3(0, 0, 1), V3(0, 1, 0)));
  for (const [c, n, w2] of [[V3(0, 1.6, 1.3), V3(0, -1, 0), 4], [V3(-1.6, 0, 1.3), V3(1, 0, 0), 4], [V3(1.6, 0, 1.3), V3(-1, 0, 0), 4]]) { const m = add(plane(w2, 2.6, wm, O.clone().add(c), n)); m.castShadow = true; }
  // bed against the back wall: frame, mattress, crumpled duvet, pillow
  const BED = O.clone().add(V3(-0.3, 0.6, 0));
  add(box(1.0, 2.0, 0.28, toon('#6a4a30', '#24160a', { rim: '#ffd0a0' }), [BED.x, BED.y, 0.14]));
  add(box(0.94, 1.94, 0.18, toon('#d8dce8', '#6a7088', { rim: '#ffffff', rimAmt: 0.4 }), [BED.x, BED.y, 0.37]));
  const duv = new THREE.BoxGeometry(0.95, 1.1, 0.12, 10, 10, 2); { const pa = duv.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, pa.getZ(i) + 0.04 * Math.sin(x * 9 + y * 5) + 0.03 * Math.sin(y * 13)); } duv.computeVertexNormals(); }
  const dv = add(M(duv, toon('#3a5a8a', '#16243a', { rim: '#c8d8ff', rimAmt: 0.6, mid: '#2a4268' }), 0.008)); dv.position.set(BED.x + 0.02, BED.y - 0.42, 0.5); dv.rotation.z = 0.06;
  const pil = add(M(geo(...ellipGeo(0.32, 0.18, 0.07, 20, 10)), toon('#e8ecf4', '#7a8298', { rimAmt: 0.4 }), 0.006)); pil.position.set(BED.x, BED.y + 0.75, 0.5);
  ROOM.bed = BED;
  // nightstand + the wind-up alarm clock
  const NS = O.clone().add(V3(0.48, 1.3, 0)); add(box(0.4, 0.36, 0.5, toon('#7a5a3a', '#2a1a0c', { rim: '#ffd0a0' }), [NS.x, NS.y, 0.25]));
  const CL = NS.clone().add(V3(0.0, -0.02, 0.5)); ROOM.clock = CL;
  const body = add(M(new THREE.CylinderGeometry(0.07, 0.07, 0.045, 28).rotateX(0), toon('#c83a3a', '#4a0a0a', { rim: '#ffd0c0', rimAmt: 0.9 }), 0.004)); body.position.copy(CL).add(V3(0, 0, 0.09));
  const dialT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - 1.5708; c.fillText(String(i), 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); } for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; c.fillRect(128 + Math.cos(a) * 116 - 1, 128 + Math.sin(a) * 116 - 1, 3, 3); } });
  const dial = add(new THREE.Mesh(new THREE.CircleGeometry(0.062, 32), toon('#ffffff', '#8a8070', { map: dialT, rimAmt: 0 }))); dial.position.copy(CL).add(V3(0, -0.024, 0.09)); dial.lookAt(dial.position.clone().add(V3(0, -1, 0))); scene.add(dial);
  ROOM.dial = dial;
  for (const sd of [-1, 1]) { const bell = add(M(geo(...ellipGeo(0.035, 0.035, 0.025, 16, 8, (x, y, z) => [x, y, Math.max(z, -0.004)])), toon('#d8c070', '#5a4a10', { rim: '#ffffff' }), 0.003)); bell.position.copy(CL).add(V3(sd * 0.05, 0, 0.165)); bell.rotation.y = sd * 0.5;
    const leg = add(M(geo(...capsuleGeo(0.05, 0.006, 0.006, 6, 2)), toon('#c83a3a', '#4a0a0a'), 0.002)); segPlace(leg, CL.clone().add(V3(sd * 0.04, 0, 0.06)), CL.clone().add(V3(sd * 0.06, 0, 0.0))); }
  ROOM.hand = []; for (const [L, w2] of [[0.042, 0.005], [0.03, 0.006], [0.045, 0.004]]) { const m = add(new THREE.Mesh(new THREE.BoxGeometry(w2, 0.002, L), flatM(w2 === 0.004 ? '#ff2a2a' : '#141414'))); scene.add(m); ROOM.hand.push([m, L]); }
  const knob = add(M(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 12).rotateX(Math.PI / 2), toon('#d8c070', '#5a4a10', { rim: '#fff' }), 0.002)); knob.position.copy(CL).add(V3(0.0, 0.032, 0.09)); ROOM.knob = knob;
  // a mug, a book, the wet hoodie sleeve shadows
  add(M(new THREE.CylinderGeometry(0.035, 0.03, 0.08, 14).rotateX(Math.PI / 2), toon('#e8e2d0', '#7a7260', { rim: '#fff' }), 0.003)).position.copy(NS).add(V3(-0.12, 0.08, 0.54));
  add(box(0.15, 0.2, 0.03, toon('#4a6a3a', '#1a2a12', { rim: '#ffe' }), [NS.x - 0.06, NS.y - 0.08, 0.515])).rotation.z = 0.3;
  // window in the left wall: rain on the glass, the dark mountain with an orange dot (a lit view plane)
  const viewT = texCanvas(512, 512, (c, w, h) => { let gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#060a18'); gg.addColorStop(1, '#1a2240'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#04060c'; c.beginPath(); c.moveTo(0, h * 0.75); c.lineTo(w * 0.35, h * 0.38); c.lineTo(w * 0.48, h * 0.3); c.lineTo(w * 0.6, h * 0.36); c.lineTo(w, h * 0.7); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    const og = c.createRadialGradient(w * 0.48, h * 0.3, 0, w * 0.48, h * 0.3, 30); og.addColorStop(0, 'rgba(255,140,40,1)'); og.addColorStop(0.3, 'rgba(255,90,20,.6)'); og.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = og; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { c.fillStyle = r() < 0.6 ? '#ffc878' : '#8ab0ff'; c.fillRect(r() * w, h * (0.78 + r() * 0.2), 3, 3); } });
  ROOM.view = add(plane(0.9, 1.0, new THREE.MeshBasicMaterial({ map: viewT, fog: false }), O.clone().add(V3(-1.62, 0.6, 1.45)), V3(1, 0, 0)));
  const frm = toon('#e8e4dc', '#6a6660', { rimAmt: 0.3 }); for (const [a, b] of [[V3(0, -0.47, 0.52), V3(0, 0.47, 0.52)], [V3(0, -0.47, -0.52), V3(0, 0.47, -0.52)], [V3(0, -0.47, 0), V3(0, 0.47, 0)], [V3(0, 0, -0.52), V3(0, 0, 0.52)], [V3(0, -0.47, -0.52), V3(0, -0.47, 0.52)], [V3(0, 0.47, -0.52), V3(0, 0.47, 0.52)]]) { const m = add(M(geo(...capsuleGeo(a.distanceTo(b), 0.02, 0.02, 8, 2)), frm, 0.003)); segPlace(m, O.clone().add(V3(-1.58, 0.6, 1.45)).add(a), O.clone().add(V3(-1.58, 0.6, 1.45)).add(b)); }
  // light: cold rain light through the window (with the rain-shadow cookie made by moving the light), a red TV standby dot, warm hall spill under the door
  const win = new THREE.SpotLight(hex('#7a98e0'), 70, 9, 0.6, 0.5, 1.2); win.position.copy(O).add(V3(-2.8, 0.5, 2.4)); win.target.position.copy(BED).add(V3(0.1, 0, 0.3)); win.castShadow = true; win.shadow.mapSize.set(1024, 1024); scene.add(win, win.target); ROOM.win = win;
  const fill = new THREE.PointLight(hex('#4a5a8a'), 7, 5, 1.4); fill.position.copy(O).add(V3(0.8, -1.0, 2.2)); scene.add(fill); ROOM.fill = fill;
  const tv = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), flatM('#ff2020', 2.5)); tv.position.copy(O).add(V3(1.2, -0.6, 0.6)); scene.add(tv); add(tv);
  // the rain-on-glass shadow: a texture projected as a transparent multiply sheet over the bed (moves down the wall)
  const rsT = texCanvas(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * h, L = 20 + r() * 120; c.strokeStyle = `rgba(0,0,0,${0.15 + r() * 0.25})`; c.lineWidth = 2 + r() * 5; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 3, y + L * 0.3, x - 4, y + L * 0.6, x + 2, y + L); c.stroke(); c.fillStyle = `rgba(0,0,0,${0.2 + r() * 0.2})`; c.beginPath(); c.arc(x + 2, y + L, 4 + r() * 4, 0, 7); c.fill(); } });
  rsT.wrapS = rsT.wrapT = THREE.RepeatWrapping; ROOM.rsT = rsT;
  const rs = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ map: rsT, transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, color: hex('#ffffff') }));
  rs.position.copy(BED).add(V3(0, -0.1, 0.62)); scene.add(rs); add(rs); ROOM.rs = rs;
  for (const m of ROOM.g) m.visible = false;
}
function roomVis(v) { for (const m of ROOM.g) m.visible = v; ROOM.win.visible = v; ROOM.fill.visible = v; }

// ================================================================ poses
const KST = P({ twist: 0, lean: 0.05, hz: 0.8, hp: 0, LF: [0.04, 0.13], RF: [-0.05, -0.13], LH: [0.04, 0.22, 0.73], RH: [0.04, -0.22, 0.73], cL: 0.55, cR: 0.55, idle: 1, poleL: [-0.3, 0.4, -1], poleR: [-0.3, -0.4, -1] });
const KANG = add(KST, { lean: 0.13, hp: 0.06, hz: 0.79, LF: [0.12, 0.14], RF: [-0.12, -0.14], cL: 0.95, cR: 0.95, LH: [0.08, 0.25, 0.8], RH: [0.08, -0.25, 0.8], twist: 0.05 });
const BRAM0 = P0({ lean: 0.14, hp: -0.1, hz: 0.76, LF: [0.08, 0.13], RF: [-0.14, -0.14] });
const tongsHold = PK(BRAM0, { LH: [0.24, 0.2, 0.9], LHc: CURL.grip, LHa: -0.12, poleL: [-0.5, 1, -0.3] });
const BAR_ON = V3(ANV.x - 0.03, ANV.y - 0.02, ANV_TOP + 0.018);

// ---------------------------------------------------------------- Kirito's track over the whole chunk (absolute chunk time)
// s001 enters through the door, s002-s004 by the bench (gloves off), s006 stands, s011 at the anvil (fist, reach), s012-s015 held, s016 out.
const T = {
  bang: 0.22, in0: 0.25,
  slap: at('s004', 0.32), teeth: at('s004', 1.62), yank: at('s004', 1.8), rip: at('s004', 3.3), throw: at('s004', 3.62),
  fist: at('s011', 0.12), reach: at('s011', 0.85), catch: at('s011', 1.32),
  revert: at('s012', 0.15), letgo: at('s015', 0.6), out: at('s016', 0.0),
};
function kiritoTrack() {
  const doorK = [[0, add(KANG, { hx: 0.15, lean: 0.25, LH: [0.45, 0.3, 1.15], cL: 0.2, hp: 0.1 })], [T.bang, add(KANG, { hx: 0.0, lean: 0.3, LH: [0.62, 0.25, 1.1], cL: 0.1 }), 'snap'],
    [0.55, add(KANG, { hx: -0.45, LF: [-0.3, 0.14], RF: [-0.5, -0.14], lean: 0.18 }), 'io'], [0.95, add(KANG, { hx: -0.95, LF: [-0.95, 0.14], RF: [-0.82, -0.14], lean: 0.15, hyw: 0.2 }), 'io'], [1.4, add(KANG, { hx: -1.05, LF: [-0.95, 0.14], RF: [-1.15, -0.14], hyw: 0.35 }), 'out']];
  const s2 = at('s002'), s4 = at('s004');
  const point = add(KANG, { LH: [-0.08, 0.36, 1.32], cL: 0.8, ixL: 1, poleL: [-0.2, 1, -0.2], twist: 0.18, hyw: -0.1 });
  const benchK = [[s2, KANG], [s2 + 0.15, add(KANG, { hp: 0.12 }), 'out'], [s2 + 0.5, point, 'snap'], [s2 + 1.4, point], [s2 + 1.7, add(KANG, { lean: 0.18, RH: [0.25, -0.22, 0.95] }), 'io'],
    [s2 + 2.0, add(KANG, { lean: 0.2, RH: [0.32, -0.15, 1.0], cR: 1, hp: 0.12 }), 'snap'], [s2 + 3.0, add(KANG, { lean: 0.16, RH: [0.3, -0.15, 0.98], cR: 1 })],
    // s004: tungsten (right hand slaps the left ribs), diamond (left glove off with the teeth), ready (right glove off, both thrown behind onto the bench)
    [s4 + 0.05, add(KANG, { RH: [0.18, -0.05, 1.05], cR: 0.3 })], [T.slap, add(KANG, { RH: [0.12, 0.13, 1.02], cR: 0.15, prR: 0.4, lean: 0.17, twist: 0.12, hp: 0.12 }), 'snap'],
    [T.slap + 0.8, add(KANG, { RH: [0.13, 0.12, 1.02], cR: 0.2, prR: 0.4, lean: 0.16, twist: 0.1, hp: 0.1 })],
    [T.teeth - 0.15, add(KANG, { LH: [0.24, 0.05, 1.42], cL: 0.4, RH: [0.08, -0.25, 0.82], poleL: [-0.4, 1, -0.4], hp: 0.15 }), 'io'],
    [T.teeth, add(KANG, { LH: [0.2, 0.03, 1.46], cL: 0.45, prL: 0.6, RH: [0.08, -0.25, 0.82], poleL: [-0.4, 1, -0.4], hp: 0.18 }), 'out'],
    [T.yank, add(KANG, { LH: [0.35, 0.36, 1.25], cL: 0.25, RH: [0.08, -0.25, 0.82], poleL: [-0.4, 1, -0.4], hp: -0.05, hyw: -0.35, twist: -0.1 }), 'snap'],
    [T.yank + 0.35, add(KANG, { LH: [0.26, 0.1, 1.32], cL: 0.7, RH: [0.08, -0.25, 0.82], hp: 0.05, hyw: -0.1 }), 'io'],
    [T.rip - 0.3, add(KANG, { LH: [0.3, -0.02, 1.08], cL: 0.8, RH: [0.32, -0.12, 1.05], cR: 0.2, prR: 0.8, hp: 0.15 }), 'io'],
    [T.rip, add(KANG, { LH: [0.36, 0.3, 1.12], cL: 0.85, RH: [0.28, -0.18, 1.02], cR: 0.4, hp: 0.1, twist: 0.15 }), 'snap'],
    [T.throw - 0.12, add(KANG, { LH: [0.1, 0.34, 1.25], cL: 0.85, RH: [0.15, -0.22, 0.9], twist: 0.28, hyw: 0.1 }), 'out'],
    [T.throw, add(KANG, { LH: [-0.28, 0.28, 1.05], cL: 0.2, RH: [0.15, -0.22, 0.88], twist: 0.35, hyw: 0.15 }), 'snap'],
    [T.throw + 0.5, add(KANG, { LH: [0.02, 0.26, 0.8], cL: 0.9, cR: 0.9, twist: 0.08 }), 'io'], [at('s011') - 0.01, add(KANG, { LH: [0.02, 0.26, 0.8], cL: 0.9, cR: 0.9 })]];
  // s011: at the anvil: wind-up, the fist slams on the anvil face (left), iron; the iron arm swings up toward the hammer on the nail; Bram's grip stops it
  // turning on the spot toward the hammer on the wall: the feet step round (stance rotated by X, plus a step S in world metres)
  const rot2 = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const turned = (base, X, Sw, kw) => { const S = rot2([Sw.x, Sw.y], -K_ANV_YAW), Sh = rot2(S, -X), LF = rot2(base.LF, X), RF = rot2(base.RF, X);
    return add(base, Object.assign({ yaw: X, hx: Sh[0], hy: Sh[1], LF: [LF[0] + S[0], LF[1] + S[1]], RF: [RF[0] + S[0], RF[1] + S[1]] }, kw)); };
  const X = -2.55, SW = V3(-0.12, 0.28, 0);
  const s11 = at('s011');
  const fistK = [[s11, add(KANG, { LH: [0.22, 0.3, 1.25], cL: 1, lean: 0.12, twist: -0.2, poleL: [-0.5, 0.6, -0.3] })],
    [T.fist, add(KANG, { LH: [0.42, 0.12, 0.93], aL: 1, cL: 1, lean: 0.3, hz: 0.75, twist: 0.12, hp: 0.25, poleL: [-0.3, 0.8, -1] }), 'snap'],
    [T.reach - 0.25, add(KANG, { LH: [0.44, 0.12, 0.93], aL: 1, cL: 1, lean: 0.28, hz: 0.75, twist: 0.1, hp: 0.2, poleL: [-0.3, 0.8, -1] })],
    [T.reach, turned(KANG, X * 0.45, SW.clone().multiplyScalar(0.3), { LH: [0.3, 0.3, 1.2], aL: 0, cL: 0.6, lean: 0.12, twist: 0.2, hp: 0.0, poleL: [-0.6, 0.7, -0.4] }), 'in'],
    [T.catch - 0.04, turned(KANG, X, SW, { LH: [0.3, 0.2, 1.5], aL: 1, cL: 0.3, lean: 0.1, twist: 0.15, hp: -0.3, hz: 0.82, poleL: [-0.6, 0.8, -0.3] }), 'out'],
    [T.catch, turned(KANG, X, SW, { LH: [0.3, 0.2, 1.5], aL: 0.93, cL: 0.35, lean: 0.08, twist: 0.12, hp: -0.25, hz: 0.82, poleL: [-0.6, 0.8, -0.3] }), 'snap'],
    [at('s012', 1.8), turned(KANG, -1.3, SW, { LH: [0.3, 0.25, 1.35], aL: 0, cL: 0.45, lean: 0.04, twist: -0.1, hp: 0.0, hyw: 0.45, hz: 0.81, poleL: [-0.6, 0.8, -0.3] }), 'io'],
    [T.letgo, turned(KST, -0.9, SW, { LH: [0.3, 0.25, 1.3], cL: 0.5, lean: 0.03, twist: -0.12, hyw: 0.45, poleL: [-0.6, 0.8, -0.3] })],
    [T.letgo + 0.3, turned(KST, -0.9, SW, { LH: [0.06, 0.24, 0.85], cL: 0.85, lean: 0.06, hyw: 0.1 }), 'io'], [T.out, turned(KST, -0.9, SW, { LH: [0.06, 0.24, 0.85], cL: 0.85 })]];
  return { doorK, benchK, fistK };
}
let KT;
const REACH_T = V3(FORGE_NAIL.x + 0.02, FORGE_Y1 - 0.3, 1.58), SLAM_T = V3(ANV.x + 0.12, ANV.y + 0.12, ANV_TOP + 0.05);
bagSurface = (t, h) => t < T.reach ? SLAM_T : REACH_T;
// ---------------------------------------------------------------- faces (words per line and per event; darts lead the body by ~0.15 s)
CHD.kTalk = talksOf(['s002', 's004', 's014', 's017'], 'kirito');
CHD.kFace = [[[0, 'rage, frown, zigzag'], [at('s002', 0.1), 'rage, frown, zigzag'], [at('s003', 0.2), 'rage, frown, grim', 0.3], [at('s004'), 'rage, frown, zigzag', 0.1],
  [T.yank - 0.05, 'closed, frown, grim', 0.05], [T.yank + 0.2, 'rage, frown, zigzag', 0.1], [at('s005', 0.7), 'normal, frown, grim', 0.3], [at('s006', 3.1), 'rage, frown, grim', 0.2],
  [at('s009'), 'normal, frown, grim'], [T.fist - 0.15, 'rage, frown, zigzag', 0.05], [T.catch + 0.02, 'wide, raised, o', 0.05], [T.revert + 0.6, 'normal, raised, o', 0.3],
  [at('s012', 2.0), 'normal, sad, dash', 0.5], [at('s014'), 'normal, sad, frown', 0.2], [at('s015', 0.35), 'wide, sad, o', 0.08], [at('s015', 0.9), 'rage, frown, zigzag', 0.15],
  [at('s018'), 'rage, frown, zigzag'], [at('s019', 1.6), 'normal, sad, grim', 0.4], [at('s020'), 'normal, sad, dash'], [at('s020', 3.4), 'closed, sad, dash', 0.4], [at('s020', 3.9), 'normal, sad, dash', 0.3]],
  [0.9, at('s002', 2.2), at('s004', 0.9), at('s006', 4.2), at('s009', 1.0), at('s012', 2.6), at('s014', 1.9), at('s017', 1.2), at('s020', 1.6), at('s020', 5.6)],
  [[0, -0.5, 0], [0.5, 0.4, 0.1], [at('s002'), 0.5, 0.05], [at('s002', 0.4), -0.6, 0.1], [at('s002', 1.6), 0.5, 0.05], [at('s004'), 0.3, 0], [at('s004', 0.2), 0.5, -0.4], [T.slap + 0.2, 0.5, 0.05],
    [at('s005', 0.4), 0.55, 0.05], [at('s006'), 0.4, -0.1], [at('s006', 3.2), 0.6, 0], [T.fist - 0.2, 0.2, -0.6], [T.reach - 0.15, -0.3, 0.6], [T.catch + 0.05, 0.5, -0.4],
    [at('s012', 1.8), 0.6, -0.5], [at('s014'), 0.5, -0.05], [at('s014', 1.5), 0.2, -0.3], [at('s015'), 0.5, 0], [at('s016'), -0.5, 0], [at('s020'), 0, 0.6], [at('s020', 4.2), -0.6, 0], [at('s020', 5.2), 0.5, -0.5]]];
const B_TALK = talksOf(['s003', 's005', 's015'], 'bram');
const B_FACE = [[[0, 'normal, frown, dash'], [at('s003'), 'normal, frown, dash'], [at('s005', 0.4), 'normal, frown, dash'], [T.catch - 0.12, 'normal, frown, grim', 0.05],
  [at('s012', 2.2), 'normal, level, dash', 0.4], [at('s014', 0.6), 'normal, sad, dash', 0.5], [at('s015'), 'normal, level, dash', 0.2], [at('s016', 0.4), 'normal, sad, dash', 0.4], [at('s018'), 'normal, sad, dash']],
  [1.0, at('s003', 1.2), at('s005', 1.9), at('s009', 1.2), at('s014', 2.0), at('s018', 0.7)],
  [[0, 0.3, -0.6], [at('s003'), 0.3, -0.7], [at('s005', 0.35), 0.5, 0.15], [at('s009'), 0.2, -0.5], [T.reach - 0.1, 0.5, 0.4], [at('s012', 2.0), 0.5, 0], [at('s016'), 0.6, 0], [at('s018'), 0.0, -0.4]]];

// ---------------------------------------------------------------- Bram's track
function bramTrack() {
  // s001-s003 hammering (does not look up), s005 sets the hammer down and looks up, s009 wipes his hands, s011 the catch, s015 lets go, s018 lifts and sets down
  const blows = [0.3, 0.95, 1.6, 2.6, 3.35, 4.1, at('s003', 0.25), at('s003', 1.45), at('s004', 0.6), at('s004', 1.5), at('s004', 2.5), at('s005', 0.05)];
  const keys = CK.hammerKeys(tongsHold, blows, { up: [-0.04, -0.38, 1.56] });
  const down = PK(tongsHold, { RH: [0.36, -0.2, 0.92], RHc: CURL.grip, RHa: 0.05 });
  const look = PK(down, { hp: -0.32, lean: 0.06 });
  keys.push([at('s005', 0.55), down, 'io'], [at('s005', 0.9), look, 'out'], [at('s006') - 0.01, look]);
  const wipe = (k) => PK(BRAM0, { lean: 0.08, hp: -0.18, LH: [0.3, 0.08, 1.0], RH: [0.3, -0.06, 1.02 + 0.03 * Math.sin(k)], LHc: CURL.hold, RHc: CURL.hold, LHr: 0.6, RHr: 0.6, poleL: [-0.4, 0.8, -0.6], poleR: [-0.4, -0.8, -0.6] });
  keys.push([at('s009'), wipe(0)], [at('s009', 0.5), wipe(2)], [at('s009', 1.0), wipe(4)], [at('s009', 1.5), wipe(6)], [at('s011') - 0.01, wipe(7)]);
  const free = PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, RHa: 0.1, LH: [0.1, 0.22, 0.78], LHc: CURL.relax });
  const reach = PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: 0.45, twist: 0.35, lean: 0.14, hx: 0.62, hy: 0.6, LF: [0.85, 0.82], RF: [0.3, 0.32], LH: [0.62, 0.58, 1.42], LHc: CURL.open, LHr: 1.4, hp: -0.25, poleL: [-0.5, 1, -0.2] });
  keys.push([at('s011'), free], [T.reach - 0.1, free], [T.catch - 0.04, reach, 'out'], [T.catch, PK(reach, { LHc: CURL.grip }), 'snap'],
    [at('s012', 1.8), PK(reach, { LHc: CURL.grip, LH: [0.52, 0.38, 1.3], hp: -0.15 }), 'io'], [T.letgo - 0.2, PK(reach, { LHc: CURL.grip, LH: [0.5, 0.36, 1.25], hp: -0.1 })],
    [T.letgo, PK(reach, { LHc: CURL.open, LH: [0.42, 0.34, 1.2], hp: -0.1 }), 'io'], [T.letgo + 0.8, PK(free, { hx: 0.15, hy: 0.1, LF: [0.25, 0.16], hp: 0.0 }), 'io'],
    [at('s018'), PK(free, { hx: 0.0, hy: 0.0, RH: [0.36, -0.2, 0.92], RHa: 0.05, lean: 0.2, hp: 0.2 })], [at('s018', 0.4), PK(free, { RH: [0.3, -0.28, 1.35], RHa: 1.6, lean: 0.16, hp: 0.1, twist: -0.1 }), 'io'],
    [at('s018', 0.85), PK(free, { RH: [0.3, -0.28, 1.36], RHa: 1.65, lean: 0.17, hp: 0.12, twist: -0.1 })], [at('s018', 1.2), PK(free, { RH: [0.38, -0.2, 0.93], RHa: 0.05, lean: 0.2, hp: 0.22 }), 'io'], [99, PK(free, { RH: [0.38, -0.2, 0.93], RHa: 0.05, lean: 0.2, hp: 0.22 })]);
  return { keys, blows };
}
let BT;

// ================================================================ shots
const VAR = { cur: null }; function variant(v) { if (VAR.cur !== v) { forgeSetVariant(v); VAR.cur = v; } }
function setK(home, keys) { HOME.K = home; KEYS.K = keys; cache.clear(); }
// the glove props over the chunk: L comes off in the teeth, R ripped by the left hand, both thrown onto the bench; s016 snatched back
const G_REST = { L: [V3(BENCH.front + 0.14, 4.0, BENCH.top + 0.045), V3(0.3, 1, 0).normalize()], R: [V3(BENCH.front + 0.3, 4.08, BENCH.top + 0.05), V3(0.8, 0.6, 0).normalize()] };
function gloves(t) {
  const J = rig('K', story(t)), mouthP = J.hc.clone().add(ap(J.Mh, 0.2, 0.0, -0.1));
  const handP = (s) => { const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); return [J['wr' + s].clone().addScaledVector(d, 0.07), d]; };
  for (const s of ['L', 'R']) {
    const H = GLV[s]; const off = s === 'L' ? T.yank : T.rip;
    if (t < off || t >= T.out + 0.35 || t < at('s004') - 0.5) { gloveHide(H); continue; }
    if (t > T.throw + 0.45) { const [p, d] = G_REST[s]; poseGlove(H, p, d, V3(0, 0, -1), 0.15); continue; }
    if (t > T.throw) { const u = (t - T.throw) / 0.45, [p0] = handP('L'), [p1, d1] = G_REST[s]; const p = p0.clone().lerp(p1, ss(u)).add(V3(0, 0, 0.35 * Math.sin(Math.PI * u)));
      const d = d1.clone().applyAxisAngle(ZUP, (1 - u) * 4 * (s === 'L' ? 1 : -1)); poseGlove(H, p, d, V3(Math.sin(u * 9) * 0.5, 0.3, -1).normalize(), 0.2); continue; }
    if (s === 'L' && t < T.yank + 0.33) { const d = ap(J.Mh, 0.3, 0.9, -0.2).normalize(); poseGlove(H, mouthP.clone().addScaledVector(d, 0.06), d, ap(J.Mh, 0, 0, -1), 0.3); continue; }
    const [p, d] = handP('L'); poseGlove(H, p.clone().add(V3(0, 0, -0.03 * (s === 'R' ? 1 : 0))), V3(0, 0, -1).lerp(d, 0.4).normalize(), ap(J.Mc, 0, 1, 0), 0.4);
  }
}
// s016: he snatches them back and pulls them on while walking out (they are on him from T.out + 0.35)
function kBare(t) { const L = (t >= T.yank && t < T.out + 0.6) || (t >= at('s020') && false), R = t >= T.rip && t < T.out + 0.9; if (KC.o.bareL !== L) setBare(KC, 'L', L); if (KC.o.bareR !== R) setBare(KC, 'R', R); }
// the iron arm: flood from the fist (s011), back to skin from Bram's grip (s012)
function kMaterial(t) {
  const J = rig('K', story(t));
  if (t < T.fist + 0.05 || t >= T.letgo + 2) { SPREAD.uRadius.value = 0; SPREAD.uPPat.value = -1; setMat('iron', null); SPREAD.uRadius.value = 0; kArmOnly(true); return; }
  kArmOnly(true);
  const fist = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), 0.08);
  const revertAt = T.revert + 0.95;   // the third tick of Bram's ring
  if (t < revertAt) { setMat('iron', null); SPREAD.uOrigin.value.copy(fist); const u = clamp((t - (T.fist + 0.42)) / 0.4, 0, 1); SPREAD.uRadius.value = t < T.fist + 0.42 ? 0 : 0.95 * EASE.out(u); SPREAD.uSeam.value = u < 1 ? 1 : 0; return; }
  setMat('skin', 'iron'); const grip = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), -0.05); SPREAD.uOrigin.value.copy(grip);
  const u = clamp((t - revertAt) / 1.1, 0, 1); SPREAD.uRadius.value = 0.85 * EASE.io(u); SPREAD.uSeam.value = u < 1 ? 1 : 0;
}

// Bram per frame: tongs/hammer contact on the anvil, the catch on Kirito's wrist
function bramPose(t) {
  castFace(BR, B_FACE, B_TALK, t);
  const hammering = t < at('s005', 0.9);
  BR.held.L = hammering ? TONGS : null; BR.grip.L = hammering;
  if (!hammering) { TONGS.position.set(ANV.x - 0.38, ANV.y + 0.05, ANV_TOP + 0.02); TONGS.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, -1.45)); TONGS.scale.setScalar(1); }
  BR.hoffV = { L: V3(), R: V3() }; BR._c.clear(); CK.pose(BR, t);
  if (hammering) { CK.fit(BR, 'L', t, BAR_ON, () => TONGS.userData.tip());
    const tb = BT.blows.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a), w = ss(1 - Math.abs(t - tb) / 0.14);
    if (w > 0) CK.fit(BR, 'R', t, BAR_ON.clone().add(V3(0, 0, 0.02)), () => HAM.userData.face(), w); }
  if (t >= T.catch - 0.01 && t < T.letgo) { const J = rig('K', story(t)); const d = J.wrL.clone().sub(J.elL).normalize(); CK.fit(BR, 'L', t, J.wrL.clone().addScaledVector(d, -0.06), CK.fistAt(BR, 'L')); }
  TONGS.userData.heat(t < at('s005') ? 0.85 : clamp(0.85 - (t - at('s005')) * 0.25, 0.25, 1));
  FORGE_LIVE.bar.visible = false;
}
// sparks off the anvil at each blow, and the fire's spark shower when the door bangs
const SPK = []; function sparks(t, events) {
  let i = 0;
  for (const [t0, P0w, n, sp0, col] of events) { const k = t - t0; if (k < 0 || k > 0.7) continue; const r = rng(Math.round(t0 * 100));
    for (let q = 0; q < n; q++) { const a = r() * Math.PI * 2, sp = sp0 * (0.4 + r()), vz = sp0 * (0.4 + r() * 0.8); let m = SPK[i++]; if (!m) { m = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 4), flatM(col || '#ffd070', 2.2)); scene.add(m); SPK.push(m); }
      const v = V3(Math.cos(a) * sp, Math.sin(a) * sp, vz), p = P0w.clone().addScaledVector(v, k).add(V3(0, 0, -4.9 * k * k)), vel = v.clone().add(V3(0, 0, -9.8 * k));
      m.position.copy(p); m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.clone().normalize()); m.scale.set(1, clamp(vel.length() * 0.02, 0.01, 0.09) * (1 - k * 1.4), 1); m.visible = k < 0.7 * (0.4 + r() * 0.6) && p.z > 0.02; } }
  for (; i < SPK.length; i++) SPK[i].visible = false;
}
const HEAD_STEAM = (t) => { const J = rig('K', story(t)); return J.hc.clone().add(V3(0, 0, 0.12)); };
const SHOULDER_STEAM = (t) => { const J = rig('K', story(t)); return J.neck.clone().add(V3(0, 0, -0.02)); };
function kSteam(t, k = 1) { chdSteam(t, [{ p: HEAD_STEAM, n: 10, life: 1.4, rise: 0.45, spread: 0.05, size: 0.14, op: 0.22 * k, seed: 3 }, { p: SHOULDER_STEAM, n: 8, life: 1.3, rise: 0.35, spread: 0.08, size: 0.12, op: 0.18 * k, seed: 5, jit: 0.3 }]); }

// shot list: [chunk t0, name, fn(t, k = time in shot)]
const SH = [];
const shot = (t0, name, fn) => SH.push([t0, name, fn]);
function forgeFrame(t, v, seed, opts = {}) {
  variant(v); forgeLive(t); FORGE_LIVE.front.visible = cam.position.y > FORGE_Y0 + 0.05; FORGE_LIVE.bar.visible = false;
  chdOut(); if (opts.rain) chdRain(t, opts.rain, seed, 0.22); forgeGrade(seed);
}
function common(t, kOn, bOn) {
  chdVisK(KC, kOn); if (kOn) { kBare(t); kMaterial(t); poseChar(KC, t); kMarks(); } else { KC.mk.knuck.visible = KC.mk.freck.visible = false; }
  chdVis(BR, bOn); HAM.visible = bOn; TONGS.visible = true; if (bOn) bramPose(t);
  gloves(t);
}
// ---------------------------------------------------------------- s001: LOW behind the anvil, Bram's back and hammer arm in the foreground; Kirito bangs the door open
shot(0, 's001', (t, k) => {
  setK([DOOR_IN, Math.PI], KT.doorK); common(t, true, true); roomVis(false);
  const open = k < T.bang ? 0.05 + 1.5 * EASE.in(k / T.bang) : 1.62 - 0.22 * Math.exp(-(k - T.bang) * 7) * Math.cos((k - T.bang) * 22) - 0.08 * (1 - Math.exp(-(k - T.bang) * 3));
  FORGE_LIVE.doorG.rotation.z = open;
  const fire = FORGE_LIVE.fireTop; sparks(t, [...BT.blows.map(b => [b, BAR_ON.clone().add(V3(0, 0, 0.03)), 26, 2.4]), [T.bang + 0.04, fire.clone().add(V3(0, 0, 0.1)), 60, 2.2, '#ffb050']]);
  kSteam(t, 0.8);
  const sh = k > T.bang && k < T.bang + 0.25 ? (1 - (k - T.bang) / 0.25) : 0;
  look(V3(-1.6 + 0.01 * sh * Math.sin(k * 90), 5.75, 0.85 + 0.008 * sh * Math.cos(k * 70)), V3(3.8, 1.95, 1.25), 20);
  forgeFrame(t, 'night_rain', 1);
  FORGE_LIVE.doorG.rotation.z = open;
});
// ---------------------------------------------------------------- s002: level close on Kirito, hood steaming; jabs back toward the door (the mountain)
shot(at('s002'), 's002', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, true, false);
  sparks(t, []); kSteam(t);
  const J = rig('K', story(t)); const hc = J.hc;
  look(hc.clone().add(V3(-1.25, 0.42, -0.02)), hc.clone().add(V3(0, -0.12, -0.2)), 38);
  forgeFrame(t, 'night_rain', 2);
  chdDOF(W * 0.5, H * 0.5, W * 0.42, H * 0.6, 5);
});
// ---------------------------------------------------------------- s003: level close on Bram: "You're angry." between two strokes, never looks up
shot(at('s003'), 's003', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, true);
  sparks(t, BT.blows.map(b => [b, BAR_ON.clone().add(V3(0, 0, 0.03)), 30, 2.6]));
  const J = BR._c.get(t.toFixed(5)) || CK.rigC(BR, t);
  look(V3(0.85, 3.35, 1.18), J.hc.clone().add(V3(0.05, 0.05, -0.16)), 40);
  forgeFrame(t, 'night_rain', 3);
});
// ---------------------------------------------------------------- s004: medium on Kirito, slow push: ribs, teeth, ready; gloves fly onto the bench behind him
shot(at('s004'), 's004', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, true, false); sparks(t, []); kSteam(t, 0.7);
  const J = rig('K', story(t)); const c = K_BENCH.clone().add(V3(0, 0, 1.12)); const push = EASE.io(k / 4.35);
  look(c.clone().add(V3(-2.7 + 0.6 * push, 0.95 - 0.2 * push, 0.12)), c.clone().add(V3(0.15, -0.05, -0.02)), 30 + 6 * push);
  forgeFrame(t, 'night_rain', 4);
});
// ---------------------------------------------------------------- s005: Bram sets the hammer down and looks up for the first time; the bar dims
shot(at('s005'), 's005', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, true); sparks(t, BT.blows.map(b => [b, BAR_ON.clone().add(V3(0, 0, 0.03)), 30, 2.6]));
  const J = CK.rigC(BR, t);
  look(V3(0.62, 3.95, 1.26), J.hc.clone().add(V3(0.0, 0.0, -0.08)), 46);
  forgeFrame(t, 'night_rain', 5);
});
// ---------------------------------------------------------------- s006: locked-off on the chalk wall: a stack of ghost evenings, Bram mouthing the line; odometer 200
const GHOSTS = [{ season: 'snow', tally: 40, ph: 0.0 }, { season: 'spring', tally: 90, ph: 0.6 }, { season: 'autumn', tally: 150, ph: 1.2 }, { season: 'night', tally: 196, ph: 1.8 }];
const CHALK_T = {}; for (const G of GHOSTS) CHALK_T[G.tally] = null;
shot(at('s006'), 's006', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, true, true); sparks(t, []); roomVis(false);
  variant('fire'); look(V3(2.25, 2.45, 1.45), V3(-0.3, 5.7, 1.45), 20);
  forgeLive(t); FORGE_LIVE.front.visible = true; FORGE_LIVE.bar.visible = false;
  const keepFace = BR.face; const keys0 = BR.keys;
  chdGhosts(GHOSTS.length, (i) => {
    const G = GHOSTS[i]; if (!CHALK_T[G.tally]) CHALK_T[G.tally] = forgeChalkTex(G.tally + Math.floor(k * 4), '');
    FORGE_LIVE.chalkM.map = CHALK_T[G.tally]; FORGE_LIVE.chalkM.needsUpdate = true;
    if (!FORGE_LIVE.views[G.season]) FORGE_LIVE.views[G.season] = forgeWindowView(G.season); FORGE_LIVE.view.map = FORGE_LIVE.views[G.season];
    // Bram at the anvil, each evening a different moment of the same line (head up, mouth on "Angry metal cracks")
    const tt = at('s005') + 0.9 + ((k + G.ph) % 2.2); BR._c.clear(); castFace(BR, [[[0, 'normal, frown, dash']], [], [[0, 0.5, 0.1]]], [talk('bram_07', at('s005') + 0.9 + 0, 0.025, 2.24)].map(w => Object.assign({}, w, { t0: w.t0 })), tt);
    const ang = i % 2 ? 0.05 : -0.05; BR.home = [B_HOME[0].clone().add(V3(0.04 * i - 0.06, 0.05 * (i - 1.5), 0)), ang];
    CK.pose(BR, tt); HAM.visible = true;
  }, [1, 1, 1, 1]);
  BR.home = B_HOME; BR.face = keepFace; FORGE_LIVE.view.map = FORGE_LIVE.views.night || FORGE_LIVE.view.map;
  forgeGrade(6);
  FX.odometer(k, { t0: 0.6, value: 200, suffix: '', at: [W * 0.55, H * 0.2], size: 150, dur: 1.3, hold: 3 });
});
// s007: snap zoom on his eyes and jaw; the fire flares red on his face; a rain drip runs down
shot(at('s006', 3.08), 's007', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, true, false); sparks(t, []); kSteam(t, 0.5);
  const J = rig('K', story(t)), hc = J.hc, z = EASE.snap(clamp(k / 0.18, 0, 1));
  look(hc.clone().add(V3(-1.0, 0.36, 0.02)), hc.clone().add(V3(0, -0.02, -0.03)), 38 + 12 * z);
  FORGE.fireK = 1 + 1.4 * Math.exp(-(((k - 0.5) / 0.35) ** 2));
  forgeFrame(t, 'night_rain', 7); FORGE.fireK = 1;
  g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.55 * Math.exp(-(((k - 0.55) / 0.4) ** 2)); g.fillStyle = '#ff3010'; g.fillRect(0, 0, W, H); g.restore();
  // the drip off his brow: a small bright bead running down the black head
  const [x, y] = chdXY(hc.clone().add(ap(J.Mh, 0.2, -0.09, 0.08 - 0.12 * clamp((k - 0.6) / 1.4, 0, 1))));
  g.save(); g.fillStyle = 'rgba(210,230,255,.9)'; g.beginPath(); g.ellipse(x, y, 7, 10, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 2, y - 3, 2.5, 0, 7); g.fill(); g.restore();
});
// s008: track along the workbench like a trophy shelf; the gloves at the end
shot(at('s006', 5.72), 's008', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, false); sparks(t, []);
  const u = EASE.io(k / 3.16), y = lerp(5.35, 4.45, u);
  look(V3(BENCH.front - 0.5, y, BENCH.top + 0.34), V3(BENCH.front + 0.12, y - 0.42, BENCH.top + 0.03), 34);
  forgeFrame(t, 'night_rain', 8);
  chdDOF(W * 0.5, H * 0.55, W * 0.36, H * 0.45, 4);
});
// ---------------------------------------------------------------- s009: level close on Bram wiping his scarred hands on a rag, unimpressed
const RAG = M(geo(...ellipGeo(0.11, 0.08, 0.03, 14, 8, (a, b2, cz) => [a, b2, cz + 0.015 * Math.sin(a * 40 + b2 * 20)])), toon('#8a7a62', '#2e2618', { rim: '#ffc890' }), 0.004);
shot(at('s009'), 's009', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, true); sparks(t, []);
  const J = CK.rigC(BR, t); RAG.visible = true; RAG.position.copy(J.wrL.clone().lerp(J.wrR, 0.5).add(ap(J.Mc, 0.1, 0, 0.0))); RAG.rotation.set(0.4 + 0.2 * Math.sin(t * 6), 0.2, t);
  look(V3(0.75, 3.4, 1.2), J.hc.clone().add(V3(0, 0, -0.36)), 30);
  forgeFrame(t, 'night_rain', 9);
});
// s010: TOP-DOWN on the checkers board on the keg: an old hand hops one black piece over three cream ones (clack clack clack)
const OLDH = CK.makeHand([], CK.SKIN(), null, 0.006, { nails: toon('#c8b8c8', '#6a5a6a', { rim: '#ffffff', rimAmt: 0.8 }) });
shot(at('s009', 2.42), 's010', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, false); sparks(t, []); RAG.visible = false;
  const hops = [[1, 2], [3, 4], [5, 6], [7, 4]], h0 = 0.35, hd = 0.38;   // over (2,3), (4,5), (6,5)
  const i = clamp(Math.floor((k - h0) / hd), -1, hops.length - 2), u = clamp((k - h0 - Math.max(i, 0) * hd) / hd, 0, 1);
  const a = TROPHY.cellAt(...hops[Math.max(i, 0)]), b = TROPHY.cellAt(...hops[Math.max(i, 0) + 1]);
  const piece = TROPHY.pieces[0][0]; const p = k < h0 ? a : a.clone().lerp(b, EASE.io(u)).add(V3(0, 0, 0.05 * Math.sin(Math.PI * u)));
  piece.position.copy(p);
  TROPHY.pieces.forEach(([m, pi, pj, w2], q) => { if (q === 0 || !w2) return; const jumped = [[2, 3], [4, 5], [6, 5]].findIndex(([x2, y2]) => x2 === pi && y2 === pj); if (jumped < 0) return; const tk = h0 + (jumped + 0.55) * hd; m.visible = k < tk + 0.12; });
  // the old hand: fingertips on the piece (index + thumb pinch), arm from frame top-left
  const tip = p.clone().add(V3(0, 0, 0.012)), d = V3(0.55, -0.6, -0.58).normalize();
  CK.poseHand(OLDH, tip.clone().addScaledVector(d, -0.13).add(V3(0, 0, 0.03)), d, V3(0, 0, -1), 1, { LHc: CURL.pinch, LHr: 0, LHf: 0.3 }, 'L', 1.1); CK.handVisible(OLDH, true);
  look(TROPHY.keg.clone().add(V3(0.02, -0.06, 0.95)), TROPHY.keg.clone().add(V3(0.02, 0, 0)), 34, 0.15);
  forgeFrame(t, 'fire', 10);
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,110,.35)'; g.fillRect(0, 0, W, H); g.restore();   // memory: warm
});
// ---------------------------------------------------------------- s011: touch count (0.6 s) on the fist, then medium handheld: the iron arm swings up, Bram's grip
shot(at('s011'), 's011', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); CK.handVisible(OLDH, false); for (const [m] of TROPHY.pieces) m.visible = true; sparks(t, [[T.fist, ANV.clone().add(V3(0.15, 0.1, ANV_TOP)), 40, 2.0]]);
  const J = rig('K', story(t)), fist = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), 0.08);
  if (k < 0.78) {   // extreme close: fist on the anvil face, purple ring snaps 1-2-3, iron floods up the arm
    look(fist.clone().add(V3(0.55, -0.42, 0.22)), fist.clone().add(V3(0, 0, 0.1)), 30);
    forgeLive(t); FORGE_LIVE.lights.bar.visible = false; FORGE_LIVE.lights.lantern.intensity *= 0.5; chdOut(); forgeGrade(11);
    FX.touchCount(k, { t0: 0.12, at: fist, r: 120, pace: 'snap', tint: '#c8d0dc' });
  } else {
    const hh = chdHand(t, 1.4); look(V3(-1.3, 5.5, 1.62).add(hh), V3(0.5, 5.2, 1.4), 24);
    forgeFrame(t, 'night_rain', 12);
  }
});
// ---------------------------------------------------------------- s012: the grip fills the frame; Bram's orange ring 1-2-3, skin flows back from under his fingers
shot(at('s012'), 's012', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []);
  const J = rig('K', story(t)), wr = J.wrL.clone();
  if (k < 1.85) {
    look(wr.clone().add(V3(-0.6, -0.12, -0.02)), wr.clone().add(V3(0, 0, -0.03)), 40);
    forgeFrame(t, 'night_rain', 13);
    FX.touchCount(k, { t0: 0.15, at: wr, r: 170, color: 'orange', pace: 'mid', tint: '#ffd7a8' });
  } else {   // profile two-shot across the anvil, still holding; a ghost of a little girl's hand flickers over the grip
    const u = EASE.io((k - 1.85) / 1.53);
    look(V3(-0.75 + 0.15 * u, 5.8, 1.5), V3(0.55, 4.8, 1.3), 24 + 4 * u);
    forgeFrame(t, 'night_rain', 14);
    const fl = 0.35 * Math.exp(-(((k - 2.6) / 0.35) ** 2)) * (0.75 + 0.25 * Math.sin(k * 40));
    if (fl > 0.02) { const [x, y] = chdXY(wr); g.save(); g.globalAlpha = fl; g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, 70); gr.addColorStop(0, 'rgba(255,220,120,.9)'); gr.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = gr; g.fillRect(x - 80, y - 80, 160, 160); g.restore();
      g.save(); g.globalAlpha = fl * 2; g.strokeStyle = '#ffc93a'; g.lineWidth = 6; g.shadowColor = '#ffc93a'; g.shadowBlur = 20; g.beginPath(); g.arc(x, y, 62, -1.57, -1.57 + 6.283 * clamp((k - 2.2) / 0.5, 0, 1)); g.stroke(); g.restore(); }
  }
});
const ots = (fg, tg, back, side) => { const d = fg.clone().sub(tg); d.z = 0; d.normalize(); const sd = V3(-d.y, d.x, 0); return fg.clone().addScaledVector(d, back).addScaledVector(sd, side).add(V3(0, 0, 0.06)); };
// ---------------------------------------------------------------- s014: over Bram's shoulder on Kirito: "You never said one thing I did was good."
shot(at('s014'), 's014', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []); CHD.kWet = clamp((k - 1.6) / 0.5, 0, 1);
  const J = rig('K', story(t)), B = CK.rigC(BR, t);
  look(ots(B.hc, J.hc, 0.85, 0.72), J.hc.clone().add(V3(0, 0, -0.08)), 36);
  forgeFrame(t, 'night_rain', 15); CHD.kWet = 0;
  chdDOF(W * 0.55, H * 0.42, W * 0.25, H * 0.42, 9);
});
// ---------------------------------------------------------------- s015: over Kirito's shoulder on Bram: "Not yet." His hand opens.
shot(at('s015'), 's015', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []);
  const J = rig('K', story(t)), B = CK.rigC(BR, t);
  look(ots(J.hc, B.hc, 0.55, 1.0), B.hc.clone().add(V3(0, 0, -0.1)), 36);
  forgeFrame(t, 'night_rain', 16);
  chdDOF(W * 0.45, H * 0.45, W * 0.25, H * 0.45, 9);
});
// ---------------------------------------------------------------- s016: from the forge corner, Bram in the foreground: Kirito snatches the gloves and walks out
function outKeys() { const t0 = T.out, base = add(KST, { cL: 0.6, cR: 0.6, lean: 0.12 });
  // from the anvil (K_ANV) to the bench (gloves) to the door: a walk in world space via hx/hy on a home at K_ANV with yaw toward the bench
  return [[t0, add(base, { yaw: 0, hx: 0, hy: 0 })]]; }
const OUT = { path: [V3(0.86, 4.82), V3(2.4, 4.2), V3(3.05, 3.85), V3(3.3, 2.6), V3(4.6, 1.85)], t: [0, 0.35, 0.55, 0.9, 1.6] };
function outHome(t) { const k = t - T.out; let i = 0; while (i + 1 < OUT.t.length - 1 && OUT.t[i + 1] <= k) i++; const u = clamp((k - OUT.t[i]) / (OUT.t[i + 1] - OUT.t[i]), 0, 1); const a = OUT.path[i], b = OUT.path[i + 1]; const p = a.clone().lerp(b, u); const d = b.clone().sub(a); return [V3(p.x, p.y, 0), Math.atan2(d.y, d.x)]; }
shot(at('s016'), 's016', (t, k) => {
  const [hp, yw] = outHome(t); const ph = (t - T.out) * 2.6 * Math.PI;
  const step = add(KST, { lean: 0.16, hz: 0.78 + 0.02 * Math.cos(ph * 2), LF: [0.18 * Math.sin(ph), 0.12], RF: [-0.18 * Math.sin(ph), -0.12], LFz: 0.06 * Math.max(0, Math.sin(ph)), RFz: 0.06 * Math.max(0, -Math.sin(ph)),
    LH: [0.3, 0.12, 1.0], RH: [0.3, -0.12, 1.0], cL: 0.6, cR: 0.4, twist: 0.05 * Math.sin(ph) });
  setK([hp, yw], [[0, step]]); common(t, true, true); sparks(t, []);
  look(V3(-1.8, 3.3, 1.6), V3(3.3, 3.0, 1.0), 20);
  forgeFrame(t, 'night_rain', 17);
});
// ---------------------------------------------------------------- s017: outside, LOW by a puddle: Kirito half turned in the rain, the orange door behind him
shot(at('s017'), 's017', (t, k) => {
  const turn = add(KANG, { yaw: -0.9 + 0.25 * EASE.io(clamp((k - 0.2) / 0.5, 0, 1)), hyw: 0.55 * EASE.io(clamp((k - 0.2) / 0.5, 0, 1)), cL: 0.95, cR: 0.95, lean: 0.06 });
  setK([V3(FORGE_X1 + 2.1, 0.9, 0), -0.35], [[0, turn]]); common(t, true, false); sparks(t, []);
  kSteam(t, 0.6);
  const J = rig('K', story(t));
  look(V3(FORGE_X1 + 3.55, -0.2, 0.42), J.hc.clone().add(V3(0, 0, -0.38)), 30);
  forgeFrame(t, 'ext_night', 18, { rain: 140 });
});
// ---------------------------------------------------------------- s018: locked-off, high in the corner: Bram alone lifts his hammer and sets it down without striking
shot(at('s018'), 's018', (t, k) => {
  setK([DOOR_IN, Math.PI], KT.doorK); common(t, false, true); sparks(t, []);
  FORGE_LIVE.doorG.rotation.z = 1.45;
  look(V3(3.4, 1.0, 3.2), V3(-0.3, 4.4, 0.7), 22);
  FORGE.fireK = 0.7; forgeFrame(t, 'night_rain', 19); FORGE.fireK = 1;
});
// ---------------------------------------------------------------- s019: outside, pull out up the street: the lit forge window, Kirito small walking away
shot(at('s019'), 's019', (t, k) => {
  const ph = k * 2.4 * Math.PI, walk = add(KST, { lean: 0.12, hz: 0.78 + 0.015 * Math.cos(ph * 2), LF: [0.2 * Math.sin(ph), 0.12], RF: [-0.2 * Math.sin(ph), -0.12], LFz: 0.06 * Math.max(0, Math.sin(ph)), RFz: 0.06 * Math.max(0, -Math.sin(ph)), LH: [0.05 - 0.1 * Math.sin(ph), 0.22, 0.75], RH: [0.05 + 0.1 * Math.sin(ph), -0.22, 0.75], cL: 0.9, cR: 0.9 });
  setK([V3(FORGE_X1 + 2.4, -2.2 - 1.15 * k, 0), -Math.PI / 2], [[0, walk]]); common(t, true, false); sparks(t, []);
  const u = EASE.io(k / 2.53);
  look(V3(FORGE_X1 + 4.6 + 0.6 * u, -6.5 - 1.8 * u, 2.2 + 0.9 * u), V3(FORGE_X1 + 0.8, 0.2, 1.4), 24 - 4 * u);
  forgeFrame(t, 'ext_night', 20, { rain: 170 });
});
// ---------------------------------------------------------------- s020/s021: home: TOP-DOWN on the bed, gloves on; then the alarm clock insert (two tries at the knob, set to six)
shot(at('s020'), 's020', (t, k) => {
  const B = ROOM.bed, roll = EASE.io(clamp((k - 3.0) / 0.9, 0, 1));
  const lie = add(KST, { air: 1, hz: 0.12, pitch: -Math.PI / 2 + 0.02, twist: -roll * 1.2, lean: 0, hp: 0.05 - 0.4 * roll, hyw: 0.3 * (1 - roll), LFa: [0.05, 0.12, -0.82], RFa: [-0.02, -0.12, -0.8], LH: [0.25, 0.3, 0.81], RH: [0.25, -0.3, 0.81], cL: 0.7, cR: 0.7, idle: 0.3 });
  setK([B.clone().add(V3(0.05, 0.25, 0.42)), -Math.PI / 2], [[0, lie]]); common(t, k < 4.95, false); sparks(t, []); roomVis(true);
  variant('night_rain'); FORGE_LIVE.front.visible = false;
  ROOM.rsT.offset.set(0, -k * 0.05); ROOM.win.position.x = ROOM.o.x - 2.8 + 0.02 * Math.sin(k * 0.7);
  if (k < 4.95) {
    look(B.clone().add(V3(1.0, -1.25, 2.0)), B.clone().add(V3(0.0, 0.35, 0.5)), 30);
    chdOut(); forgeGrade(21);
  } else {   // insert: the clock; gloved fingers fumble the tiny knob (two tries), set the hand to 6
    const kk2 = k - 4.95, C = ROOM.clock;
    const hr = 6 / 12 * 6.283 * clamp((kk2 - 0.95) / 0.5, 0, 1) + (11.3 / 12) * 6.283 * (1 - clamp((kk2 - 0.95) / 0.5, 0, 1));
    ROOM.hand.forEach(([m, L], i) => { const a = i === 2 ? hr : i === 0 ? 0.32 * 6.283 + kk2 * 0.01 : (11.8 / 12) * 6.283; const c = ROOM.dial.position.clone().add(V3(0, -0.003 - i * 0.001, 0)); m.position.copy(c).add(V3(Math.sin(a) * L / 2, 0, Math.cos(a) * L / 2)); m.rotation.set(0, a, 0); });
    const tries = [[0.1, 0.5], [0.6, 1.7]], miss = kk2 < 0.5 ? Math.sin(clamp((kk2 - 0.1) / 0.4, 0, 1) * Math.PI) : 0;
    const kp = ROOM.knob.position.clone(); const fing = kp.clone().add(V3(0.02 * miss + 0.004, 0.015 + 0.03 * miss, 0.01 - 0.02 * miss));
    for (const H of [GLV.R]) { CK.poseHand(H, fing.clone().add(V3(0.08, 0.06, 0.02)), fing.clone().sub(fing.clone().add(V3(0.08, 0.06, 0.02))).normalize(), V3(0, 0, -1), -1, { RHc: CURL.pinch, RHr: 0, RHf: 0.2 }, 'R', 1.0); for (const m of H.list) m.visible = true; }
    gloveHide(GLV.L);
    look(C.clone().add(V3(0.16, -0.34, 0.2)), C.clone().add(V3(0, 0, 0.09)), 50);
    chdOut(); forgeGrade(22);
    chdDOF(W * 0.5, H * 0.5, W * 0.3, H * 0.4, 6);
  }
});

const SHOT_VAR = { s006: 'fire', s010: 'fire', s017: 'ext_night', s019: 'ext_night' };
// ================================================================ frame
function renderFrame(t) {
  cache.clear(); if (BR) BR._c.clear();
  const [i, k] = chdShot(SH, t); const [, name, fn] = SH[i];
  if (name !== 's020') roomVis(false);
  RAG.visible = false; CK.handVisible(OLDH, false); for (const [m] of TROPHY.pieces) m.visible = true; TROPHY.pieces[0][0].position.copy(TROPHY.cellAt(1, 2));
  FORGE.fireK = 1; variant(SHOT_VAR[name] || 'night_rain');
  fn(t, k);
}
// ================================================================ build
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); buildProps(); buildRoom();
setupKirito(); setupBram(); BT = bramTrack(); BR.keys = BT.keys; KT = kiritoTrack();
GLV.L = makeGlove(); GLV.R = makeGlove(); gloveHide(GLV.L); gloveHide(GLV.R);
CK.handVisible(OLDH, false); RAG.visible = false;
CK.qa([[BR, 0, at('s006')], [BR, at('s011'), at('s016')]], 0, 0);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
