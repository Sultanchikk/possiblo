// c07 "The quarrel" (absorb_touch, ch-D): the forge at night. Kirito bursts in, rips his gloves off, Bram: "Angry metal cracks.";
// the iron fist on the anvil, the reach for the sky-iron hammer, Bram's grip turns him back ("Not yet."), he walks out into the rain; home, bed, alarm at six.
// Shots and timing: film/absorb_touch/shots/c07.yml (scenes/chd/shots.js). Stills: node render3d.mjs c07 --stills dir t...; video: bash render_par.sh c07 out.mp4
DUR = 49.94;
//#include sets/forge.js
//#include sets/bedroom.js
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
// the bedroom is the shared set sets/bedroom.js (BEDROOM, bedroomShow, bedroomLive, bedroomClock)
const ROOM = BEDROOM; function roomVis(v) { bedroomShow(v); }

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
  fist: at('s011', 0.12), reach: at('s011', 0.72), catch: at('s011', 1.32),
  revert: at('s012', 0.15), letgo: at('s015', 0.6), out: at('s016', 0.0),
};
function kiritoTrack() {
  const doorK = [[0, add(KANG, { hx: 0.15, lean: 0.25, LH: [0.45, 0.3, 1.15], cL: 0.2, hp: 0.1 })], [T.bang, add(KANG, { hx: 0.0, lean: 0.3, LH: [0.62, 0.25, 1.1], cL: 0.1 }), 'snap'],
    [0.55, add(KANG, { hx: 0.45, LF: [0.5, 0.14], RF: [0.3, -0.14], lean: 0.18 }), 'io'], [0.85, add(KANG, { hx: 1.1, hy: -0.5, LF: [1.0, -0.36], RF: [1.2, -0.64], lean: 0.15, hyw: -0.2 }), 'io'], [1.4, add(KANG, { hx: 1.4, hy: -0.85, LF: [1.5, -0.71], RF: [1.3, -0.99], hyw: -0.35 }), 'out']];
  const s2 = at('s002'), s4 = at('s004');
  const point = add(KANG, { LH: [-0.08, 0.36, 1.32], cL: 0.8, ixL: 1, poleL: [-0.2, 1, -0.2], twist: 0.18, hyw: -0.1 });
  const benchK = [[s2, KANG], [s2 + 0.15, add(KANG, { hp: 0.12 }), 'out'], [s2 + 0.5, point, 'snap'], [s2 + 1.4, point], [s2 + 1.7, add(KANG, { lean: 0.18, RH: [0.25, -0.22, 0.95] }), 'io'],
    [s2 + 2.0, add(KANG, { lean: 0.2, RH: [0.32, -0.15, 1.0], cR: 1, hp: 0.12 }), 'snap'], [s2 + 3.0, add(KANG, { lean: 0.16, RH: [0.3, -0.15, 0.98], cR: 1 })],
    // s004: tungsten (right hand slaps the left ribs), diamond (left glove off with the teeth), ready (right glove off, both thrown behind onto the bench)
    [s4 + 0.05, add(KANG, { RH: [0.18, -0.05, 1.05], cR: 0.3 })], [T.slap, add(KANG, { RH: [0.12, 0.13, 1.02], cR: 0.15, prR: 0.4, lean: 0.17, twist: 0.12, hp: 0.12 }), 'snap'],
    [T.slap + 0.8, add(KANG, { RH: [0.13, 0.12, 1.02], cR: 0.2, prR: 0.4, lean: 0.16, twist: 0.1, hp: 0.1 })],
    [T.teeth - 0.15, add(KANG, { LH: [0.32, 0.02, 1.36], cL: 0.4, RH: [0.08, -0.25, 0.82], poleL: [-0.4, 1, -0.4], hp: 0.15 }), 'io'],
    [T.teeth, add(KANG, { LH: [0.32, -0.04, 1.41], cL: 0.45, prL: 0.6, RH: [0.08, -0.25, 0.82], poleL: [-0.4, 1, -0.4], hp: 0.18 }), 'out'],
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
  const X = -2.55, SW = V3(-0.12, 0.28, 0), HYW = -0.95;
  const s11 = at('s011');
  const fistK = [[s11, add(KANG, { LH: [0.22, 0.3, 1.25], cL: 1, lean: 0.12, twist: -0.2, poleL: [-0.5, 0.6, -0.3] })],
    [T.fist, add(KANG, { hx: 0.24, LF: [0.38, 0.14], RF: [0.1, -0.14], LH: [0.42, 0.12, 0.93], aL: 1, cL: 1, lean: 0.3, hz: 0.75, twist: 0.12, hp: 0.25, poleL: [-0.3, 0.8, -1] }), 'snap'],
    [T.reach - 0.25, add(KANG, { hx: 0.24, LF: [0.38, 0.14], RF: [0.1, -0.14], LH: [0.44, 0.12, 0.93], aL: 1, cL: 1, lean: 0.28, hz: 0.75, twist: 0.1, hp: 0.2, poleL: [-0.3, 0.8, -1] })],
    [T.reach - 0.2, turned(KANG, X * 0.45, SW.clone().multiplyScalar(0.3), { LH: [0.3, 0.3, 1.2], aL: 0, cL: 0.6, lean: 0.12, twist: 0.2, hp: 0.0, poleL: [-0.6, 0.7, -0.4] }), 'in'],
    [T.reach, turned(KANG, X, SW, { LH: [0.34, 0.2, 1.18], aL: 1, cL: 0.3, lean: 0.1, twist: 0.15, hp: -0.3, hz: 0.82, poleL: [-0.6, 0.8, -0.3] }), 'out'],   /* full reach, held on the gap under the handle until the catch */
    [T.catch - 0.04, turned(KANG, X, SW, { LH: [0.34, 0.2, 1.18], aL: 1, cL: 0.3, lean: 0.1, twist: 0.15, hp: -0.3, hz: 0.82, poleL: [-0.6, 0.8, -0.3] }), 'out'],
    [T.catch, turned(KANG, X, SW, { LH: [0.34, 0.2, 1.18], aL: 0.93, cL: 0.35, lean: 0.08, twist: 0.12, hp: -0.25, hz: 0.82, poleL: [-0.6, 0.8, -0.3] }), 'snap'],
    [at('s012', 1.8), turned(KANG, -0.55, SW, { LH: [0.42, 0.06, 1.06], aL: 0, cL: 0.45, lean: 0.04, twist: -0.05, hp: 0.38, hyw: 0.0, hz: 0.81, poleL: [-0.6, 0.8, -0.3] }), 'io'],
    [T.letgo, turned(KST, -0.55, SW, { LH: [0.42, 0.06, 1.04], cL: 0.5, lean: 0.03, twist: -0.05, hyw: 0.0, poleL: [-0.6, 0.8, -0.3] })],
    [T.letgo + 0.3, turned(KST, -0.55, SW, { LH: [0.06, 0.24, 0.85], cL: 0.85, lean: 0.06, hyw: 0.0 }), 'io'], [T.out, turned(KST, -0.55, SW, { LH: [0.06, 0.24, 0.85], cL: 0.85 })]];
  return { doorK, benchK, fistK };
}
let KT;
const REACH_T = V3(0.18, 5.8, 1.64), SLAM_T = V3(ANV.x + 0.06, ANV.y + 0.06, ANV_TOP - 0.012);
bagSurface = (t, h) => t >= at('s020') ? BEDROOM.knob.position.clone().add(V3(0.02, 0.0, 0.0)) : t < T.reach ? SLAM_T : REACH_T;
// ---------------------------------------------------------------- faces (words per line and per event; darts lead the body by ~0.15 s)
CHD.kTalk = talksOf(['s002', 's004', 's014', 's017'], 'kirito');
CHD.kFace = [[[0, 'rage, frown, zigzag'], [at('s002', 0.1), 'rage, frown, zigzag'], [at('s003', 0.2), 'rage, frown, grim', 0.3], [at('s004'), 'rage, frown, zigzag', 0.1],
  [T.yank - 0.05, 'closed, frown, grim', 0.05], [T.yank + 0.2, 'rage, frown, zigzag', 0.1], [at('s005', 0.7), 'normal, frown, grim', 0.3], [at('s006', 3.1), 'rage, frown, grim', 0.2],
  [at('s009'), 'normal, frown, grim'], [T.fist - 0.15, 'rage, frown, zigzag', 0.05], [T.catch + 0.02, 'wide, raised, o', 0.05], [T.revert + 0.6, 'normal, raised, o', 0.3],
  [at('s012', 2.0), 'normal, sad, dash', 0.5], [at('s014'), 'normal, sad, tears', 0.2], [at('s015', 0.35), 'wide, sad, o', 0.08], [at('s015', 0.9), 'rage, frown, zigzag', 0.15],
  [at('s018'), 'rage, frown, zigzag'], [at('s019', 1.6), 'normal, sad, grim', 0.4], [at('s020'), 'normal, sad, dash'], [at('s020', 3.4), 'closed, sad, dash', 0.4], [at('s020', 3.9), 'normal, sad, dash', 0.3]],
  [0.9, at('s002', 2.2), at('s004', 0.9), at('s006', 4.2), at('s009', 1.0), at('s012', 2.6), at('s017', 1.2), at('s020', 1.6), at('s020', 5.6)],
  [[0, -0.5, 0], [0.5, 0.4, 0.1], [at('s002'), 0.5, 0.05], [at('s002', 0.4), -0.6, 0.1], [at('s002', 1.6), 0.5, 0.05], [at('s004'), 0.3, 0], [at('s004', 0.2), 0.5, -0.4], [T.slap + 0.2, 0.5, 0.05],
    [at('s005', 0.4), 0.55, 0.05], [at('s006'), 0.4, -0.1], [at('s006', 3.2), 0.6, 0], [T.fist - 0.2, 0.2, -0.6], [T.reach - 0.15, -0.3, 0.6], [T.catch + 0.05, 0.5, -0.4],
    [at('s012', 1.8), 0.6, -0.5], [at('s014'), 0.5, -0.05], [at('s014', 1.5), 0.2, -0.3], [at('s015'), 0.5, 0], [at('s016'), -0.5, 0], [at('s020'), 0, 0.6], [at('s020', 4.2), -0.6, 0], [at('s020', 5.2), 0.5, -0.5]]];
const B_TALK = talksOf(['s003', 's005', 's015'], 'bram');
const BFLAT = { lid: 0.22, by: 0.094, bin: -0.022, bout: 0.008, arch: -0.004, mouth: 'flat' };   // flat, half-lidded: 'Not yet' lands cold, never surprised
const B_FACE = [[[0, 'normal, frown, dash'], [at('s003'), 'normal, frown, dash'], [at('s005', 0.4), BFLAT, 0.3], [T.catch - 0.12, 'normal, frown, grim', 0.05],
  [at('s012', 2.2), 'normal, level, dash', 0.4], [at('s014', 0.6), 'normal, sad, dash', 0.5], [at('s015'), BFLAT, 0.2], [at('s016', 0.4), 'normal, sad, dash', 0.4], [at('s018'), 'normal, sad, dash']],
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
  const reach = PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: 0.45, twist: 0.35, lean: 0.36, hz: 0.6, hx: 0.84, hy: 1.0, LF: [1.06, 1.17], RF: [0.5, 0.69], LH: [0.46, 0.42, 1.36], LHc: CURL.open, LHr: 1.4, hp: -0.25, poleL: [-0.5, 1, -0.2] });
  const settle = PK(reach, { hx: 0.5, hy: 0.42, LF: [0.72, 0.62], RF: [0.2, 0.14], hyw: 0.75, twist: 0.08, lean: 0.1, hp: -0.12, LH: [0.45, 0.1, 1.1], poleL: [-0.5, 1, -0.4], RH: [0.16, -0.34, 0.8], RHa: 0.05, poleR: [-0.3, -1, -0.3] });
  keys.push([at('s011'), free], [T.reach - 0.1, free], [T.catch - 0.04, reach, 'out'], [T.catch, PK(reach, { LHc: CURL.grip }), 'snap'],
    [at('s012', 1.8), PK(settle, { LHc: CURL.grip }), 'io'], [T.letgo - 0.2, PK(settle, { LHc: CURL.grip, LH: [0.44, 0.1, 1.08] })],
    [T.letgo, PK(settle, { LHc: CURL.open, LH: [0.38, 0.12, 1.02] }), 'io'], [T.letgo + 0.8, PK(free, { hx: 0.15, hy: 0.1, LF: [0.25, 0.16], hp: 0.0 }), 'io'],
    [at('s018'), PK(free, { hx: 0.0, hy: 0.0, RH: [0.36, -0.2, 0.92], RHa: 0.05, lean: 0.2, hp: 0.2 })], [at('s018', 0.4), PK(free, { RH: [0.42, -0.25, 1.18], RHa: 1.2, lean: 0.16, hp: 0.1, twist: -0.1 }), 'io'],
    [at('s018', 0.85), PK(free, { RH: [0.42, -0.25, 1.2], RHa: 1.25, lean: 0.17, hp: 0.12, twist: -0.1 })], [at('s018', 1.2), PK(free, { RH: [0.38, -0.2, 0.93], RHa: 0.05, lean: 0.2, hp: 0.22 }), 'io'], [99, PK(free, { RH: [0.38, -0.2, 0.93], RHa: 0.05, lean: 0.2, hp: 0.22 })]);
  return { keys, blows };
}
let BT;

// ================================================================ shots
// the glove props over the chunk: L comes off in the teeth, R ripped by the left hand, both thrown onto the bench; s016 snatched back
const G_REST = { L: [V3(BENCH.front + 0.14, 4.0, BENCH.top + 0.045), V3(0.3, 1, 0).normalize()], R: [V3(BENCH.front + 0.3, 4.08, BENCH.top + 0.05), V3(0.8, 0.6, 0).normalize()] };
function gloves(t) {
  const J = rig('K', story(t)), mouthP = J.hc.clone().add(ap(J.Mh, 0.2, 0.0, -0.1));
  const handP = (s) => { const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); return [J['wr' + s].clone().addScaledVector(d, 0.07), d]; };
  for (const s of ['L', 'R']) {
    const H = GLV[s]; const off = s === 'L' ? T.yank : T.rip;
    const onT = T.out + (s === 'L' ? 0.6 : 0.9);
    if (t < off || t >= onT || t < at('s004') - 0.5) { gloveHide(H); continue; }
    if (t >= T.out + 0.08) {   // s016: snatched off the bench, then pulled on over the hand while walking
      const [hp2, hd] = handP(s), u = ss((t - T.out - 0.08) / 0.22), pull = clamp((t - onT + 0.3) / 0.3, 0, 1), [p1, d1] = G_REST[s];
      const p = p1.clone().lerp(hp2.clone().addScaledVector(hd, 0.06 * (1 - pull)), u); poseGlove(H, p, d1.clone().lerp(hd, u).normalize(), ap(J.Mc, 0, 1, 0), 0.3 + 0.3 * u); continue; }
    if (t > T.throw + 0.3) { const [p, d] = G_REST[s]; poseGlove(H, p.clone().add(V3(0, 0, 0.012)), d, V3(0, 0, 1), 0.85); continue; }   /* lying limp: fingers folded under, an empty glove */
    if (t > T.throw) { const u = (t - T.throw) / 0.3, [p0] = handP('L'), [p1, d1] = G_REST[s]; const p = p0.clone().lerp(p1, ss(u)).add(V3(0, 0, 0.35 * Math.sin(Math.PI * u)));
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
  const revertAt = T.revert + 0.6;   // the third tick of Bram's ring
  if (t < revertAt) { setMat('iron', null); SPREAD.uOrigin.value.copy(fist); const u = clamp((t - (T.fist + 0.08)) / 0.35, 0, 1); SPREAD.uRadius.value = t < T.fist + 0.08 ? 0 : 0.95 * EASE.out(u);   /* iron from the moment of impact, so the whole touch insert shows grey metal */ SPREAD.uSeam.value = u < 1 ? 1 : 0; return; }
  setMat('skin', 'iron'); const grip = J.elL.clone().lerp(J.wrL, 0.28); SPREAD.uOrigin.value.copy(grip);   /* skin flows back out from under Bram's grip on the forearm */
  const u = clamp((t - revertAt) / 0.8, 0, 1); SPREAD.uRadius.value = 0.85 * EASE.io(u); SPREAD.uSeam.value = u < 1 ? 1 : 0;
}

// Bram per frame: tongs/hammer contact on the anvil, the catch on Kirito's wrist
function bramPose(t) {
  castFace(BR, B_FACE, B_TALK, t);
  const hammering = t < at('s005', 0.9);
  BR.held.L = hammering ? TONGS : null; BR.grip.L = hammering; BR.gripDir = hammering ? { L: () => V3(0.6, -0.72, 0.22).normalize() } : null; const holdHam = hammering || t >= at('s018'); BR.held.R = holdHam ? HAM : null; BR.grip.R = holdHam;
  if (!holdHam) { HAM.position.set(ANV.x + 0.08, ANV.y - 0.16, ANV_TOP + 0.03); HAM.quaternion.setFromEuler(new THREE.Euler(0, 0, 0.35)); HAM.scale.setScalar(1); }
  if (!hammering) { TONGS.position.set(ANV.x - 0.5, ANV.y - 0.3, ANV_TOP + 0.02); TONGS.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, -1.45)); TONGS.scale.setScalar(1); }
  BR.hoffV = { L: V3(), R: V3() }; BR._c.clear(); CK.pose(BR, t);
  if (hammering) { CK.fit(BR, 'L', t, BAR_ON, () => TONGS.userData.tip());
    const tb = BT.blows.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a), w = ss(1 - Math.abs(t - tb) / 0.14);
    if (w > 0) CK.fit(BR, 'R', t, BAR_ON.clone().add(V3(0, 0, 0.02)), () => HAM.userData.face(), w); }
  if (t >= T.catch - 0.01 && t < T.letgo) { const J = rig('K', story(t)); const d = J.wrL.clone().sub(J.elL).normalize(); CK.fit(BR, 'L', t, J.elL.clone().lerp(J.wrL, 0.28).add(V3(0, 0, 0.055)), CK.fistAt(BR, 'L')); GRIPKEY.intensity = 1.6; GRIPKEY.position.copy(J.elL.clone().lerp(J.wrL, 0.28)).add(V3(-0.15, -0.3, 0.3)); }   /* the hand closes on TOP of the forearm, knuckles lit warm */   /* Bram catches the forearm just below the elbow (his reach ends there) */
  TONGS.userData.heat(t < at('s005') ? 0.85 : clamp(0.85 - (t - at('s005')) * 0.25, 0.25, 1));
  FORGE_LIVE.bar.visible = false;
}
// sparks off the anvil at each blow, and the fire's spark shower when the door bangs

// shot list: [chunk t0, name, fn(t, k = time in shot)]
const SH = [];
const shot = (t0, name, fn) => SH.push([t0, name, fn]);
function forgeFrame(t, v, seed, opts = {}) {
  variant(v); forgeLive(t); FORGE_LIVE.front.visible = cam.position.y > FORGE_Y0 + 0.05; FORGE_LIVE.bar.visible = false;
  chdOut(); if (opts.rain) chdRain(t, opts.rain, seed, 0.22); forgeGrade(seed);
}
function common(t, kOn, bOn) { IRONKEY.intensity = 0; GRIPKEY.intensity = 0;
  chdVisK(KC, kOn); if (kOn) { kBare(t); kMaterial(t); poseChar(KC, t); kMarks(t); } else { showMarks(KC, false); }
  chdVis(BR, bOn); HAM.visible = bOn; TONGS.visible = true; if (bOn) bramPose(t);
  gloves(t);
}
// ---------------------------------------------------------------- s001: LOW behind the anvil, Bram's back and hammer arm in the foreground; Kirito bangs the door open
shot(0, 's001', (t, k) => {
  setK([DOOR_IN, Math.PI], KT.doorK); common(t, true, true); roomVis(false);
  const SLAM = 1.08;   // bursts in (the door flies open), one step inside, then slams it shut behind him: 2 frames, a bounce, the bang shakes the sparks off the fire
  const open = k < T.bang ? 0.05 + 1.5 * EASE.in(k / T.bang) : k < SLAM ? 1.62 - 0.22 * Math.exp(-(k - T.bang) * 7) * Math.cos((k - T.bang) * 22) : k < SLAM + 0.066 ? lerp(1.5, 0.02, (k - SLAM) / 0.066) : 0.02 + 0.06 * Math.exp(-(k - SLAM - 0.066) * 14) * Math.abs(Math.sin((k - SLAM) * 40));
  FORGE_LIVE.doorG.rotation.z = open;
  const fire = FORGE_LIVE.fireTop; sparks(t, [...BT.blows.map(b => [b, BAR_ON.clone().add(V3(0, 0, 0.03)), 26, 2.4]), [T.bang + 0.04, fire.clone().add(V3(0, 0, 0.1)), 40, 2.0, '#ffb050'], [1.15, fire.clone().add(V3(0, 0, 0.1)), 70, 2.4, '#ffb050']]);
  kSteam(t, 0.8);
  const sh = k > 1.146 && k < 1.4 ? (1 - (k - 1.146) / 0.25) : 0;   // the camera shakes on the slam
  look(V3(-1.35 + 0.01 * sh * Math.sin(k * 90), 3.75, 1.4 + 0.008 * sh * Math.cos(k * 70)), V3(3.8, 2.3, 1.1), 26);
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
  { const J0 = CK.rigC(BR, at('s003')); look(J0.hc.clone().add(ap(J0.Y, 1.05, -0.6, -0.05)), J0.hc.clone().add(V3(0, 0, -0.12)), 34); }   // from his tongs side: the hammer rises behind his head, never across the face
  forgeFrame(t, 'night_rain', 3);
});
// ---------------------------------------------------------------- s004: medium on Kirito, slow push: ribs, teeth, ready; gloves fly onto the bench behind him
shot(at('s004'), 's004', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, true, false); sparks(t, []); kSteam(t, 0.7);
  const J = rig('K', story(t)); const c = K_BENCH.clone().add(V3(0, 0, 1.12)); const push = EASE.io(k / 4.35);
  look(c.clone().add(V3(-2.7 + 0.6 * push, 1.35 - 0.2 * push, 0.12)), c.clone().add(V3(0.15, -0.05, -0.02)), 30 + 6 * push);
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
  variant('fire'); look(V3(0.85, 2.95, 1.45), V3(-0.75, 4.75, 1.3), 26);
  forgeLive(t); FORGE_LIVE.front.visible = true; FORGE_LIVE.bar.visible = false;
  const keepFace = BR.face; const keys0 = BR.keys;
  chdGhosts(GHOSTS.length, (i) => {
    const G = GHOSTS[i]; if (!CHALK_T[G.tally]) CHALK_T[G.tally] = forgeChalkTex(G.tally + Math.floor(k * 4), '');
    FORGE_LIVE.chalkM.map = CHALK_T[G.tally]; FORGE_LIVE.chalkM.needsUpdate = true;
    if (!FORGE_LIVE.views[G.season]) FORGE_LIVE.views[G.season] = forgeWindowView(G.season); FORGE_LIVE.view.map = FORGE_LIVE.views[G.season];
    // Bram at the anvil, each evening a different moment of the same line (head up, mouth on "Angry metal cracks")
    const tt = at('s005') + 0.9 + ((k + G.ph) % 2.2); BR._c.clear(); castFace(BR, [[[0, 'normal, frown, dash']], [], [[0, 0.5, 0.1]]], [talk('bram_07', at('s005') + 0.9 + 0, 0.025, 2.24)].map(w => Object.assign({}, w, { t0: w.t0 })), tt);
    const ang = i % 2 ? 0.05 : -0.05; BR.home = [B_HOME[0].clone().add(V3(0.09 * i - 0.14, 0.12 * (i - 1.5), 0)), ang];
    CK.pose(BR, tt); HAM.visible = true;
  }, [1, 1, 1, 1]);
  BR.home = B_HOME; BR.face = keepFace; FORGE_LIVE.view.map = FORGE_LIVE.views.night || FORGE_LIVE.view.map;
  forgeGrade(6);
  FX.odometer(k, { t0: 0.6, value: 200, suffix: '', at: [W * 0.8, H * 0.78], size: 150, dur: 1.3, hold: 3 });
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
const RAG_M = toon('#86705e', '#3a2c22', { rim: '#e8c8a0', rimAmt: 0.25 });   // a dirty oil rag, not a pale lump
const RAG = M(geo(...ellipGeo(0.15, 0.1, 0.035, 14, 8, (a, b2, cz) => [a, b2, cz + 0.022 * Math.sin(a * 40 + b2 * 20)])), RAG_M, 0.004);
{ const tail = M(geo(...ellipGeo(0.05, 0.11, 0.012, 10, 6, (a, b2, cz) => [a + 0.012 * Math.sin(b2 * 30), b2, cz])), RAG_M, 0.004); tail.position.set(0.12, -0.08, -0.06); tail.rotation.set(0.9, 0.3, 0.5); RAG.add(tail); }   // a corner hangs out of his hands
shot(at('s009'), 's009', (t, k) => {
  setK([K_BENCH, K_BENCH_YAW], KT.benchK); common(t, false, true); sparks(t, []);
  const J = CK.rigC(BR, t); RAG.visible = true; RAG.position.copy(J.wrL.clone().lerp(J.wrR, 0.5).add(ap(J.Mc, 0.07, 0, 0.03))); RAG.rotation.set(0.4 + 0.2 * Math.sin(t * 6), 0.2, t); RAG.scale.setScalar(0.72);
  look(V3(0.75, 3.4, 1.25), J.hc.clone().add(V3(0, 0, -0.28)), 27);
  forgeFrame(t, 'night_rain', 9);
});
// s010: TOP-DOWN on the checkers board on the keg: an old hand hops one black piece over three cream ones (clack clack clack)
const OLDH = CK.makeHand([], toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), null, 0.006, { nails: toon('#c8b8c8', '#6a5a6a', { rim: '#ffffff', rimAmt: 0.8 }) });
for (const m of [OLDH.palm, ...OLDH.f.flat(), ...OLDH.th]) if (m) m.scale.setScalar(1.1);   // makeHand meshes do not follow poseHand's k
const OLDARM = M(geo(...capsuleGeo(0.3, 0.034, 0.03, 12, 3)), toon('#3a2c3e', '#120a14', { rim: '#ffd0a0', rimAmt: 1 }), 0.005), OLDCUFF = M(geo(...capsuleGeo(0.07, 0.05, 0.05, 12, 3)), toon('#c9b79a', '#6e5a40', { rim: '#ffcf9a' }), 0.005);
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
  CK.poseHand(OLDH, tip.clone().addScaledVector(d, -0.13).add(V3(0, 0, 0.03)), d, V3(0, 0, -1), 1, { LHc: CURL.pinch, LHr: 0, LHf: 0.3 }, 'L', 1.1); CK.handVisible(OLDH, true); { const wr = tip.clone().addScaledVector(d, -0.13).add(V3(0, 0, 0.03)), back = V3(-0.75, 0.45, 0.48).normalize(); OLDARM.visible = OLDCUFF.visible = true; segPlace(OLDARM, wr.clone().addScaledVector(back, 0.32), wr.clone().addScaledVector(back, 0.01)); segPlace(OLDCUFF, wr.clone().addScaledVector(back, 0.36), wr.clone().addScaledVector(back, 0.29)); }
  look(TROPHY.keg.clone().add(V3(0.32, -0.5, 0.62)), TROPHY.keg.clone().add(V3(0.0, 0.03, 0.0)), 34);
  forgeFrame(t, 'fire', 10);
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,110,.35)'; g.fillRect(0, 0, W, H); g.restore();   // memory: warm
});
// ---------------------------------------------------------------- s011: touch count (0.6 s) on the fist, then medium handheld: the iron arm swings up, Bram's grip
const IRONKEY = new THREE.PointLight(hex('#dfe6f2'), 0, 1.6, 1.4); scene.add(IRONKEY); const GRIPKEY = new THREE.PointLight(hex('#ffb070'), 0, 1.4, 1.4); scene.add(GRIPKEY);   /* a cool key on the iron fist in the touch insert, so grey iron never reads as black skin */
shot(at('s011'), 's011', (t, k) => {
  const kc = T.catch - at('s011'), frz = k >= kc && k < kc + 0.17; if (frz) t = T.catch + 0.01;   /* a 5-frame freeze on the grip */
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); CK.handVisible(OLDH, false); for (const [m] of TROPHY.pieces) m.visible = true; sparks(t, [[T.fist, ANV.clone().add(V3(0.15, 0.1, ANV_TOP)), 40, 2.0]]);
  const J = rig('K', story(t)), fist = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), 0.08);
  if (k < 0.5) {   // extreme close: fist on the anvil face, purple ring snaps 1-2-3, iron floods up the arm
    look(fist.clone().add(V3(0.45, -0.75, 0.32)), fist.clone().add(V3(-0.08, 0.05, 0.0)), 28);
    IRONKEY.intensity = 2.4; IRONKEY.position.copy(fist).add(V3(0.15, -0.35, -0.05));
    forgeLive(t); FORGE_LIVE.lights.bar.visible = false; FORGE_LIVE.lights.lantern.intensity *= 0.5; chdOut(); forgeGrade(11);
    FX.touchCount(k, { t0: 0.12, at: fist, r: 120, pace: 'snap', tint: '#c8d0dc' });
  } else {
    const hh = chdHand(t, 1.4), w = J.wrL.clone(), B = CK.rigC(BR, t);
    { const u = clamp((k - 0.5) / 1.6, 0, 1);   /* profile at chest height from the door end, tilted up: the hammer, the inch of gap under its handle, Bram's grip on the forearm */
      look(V3(-1.0 + 0.1 * u, 4.55, 2.2).add(hh), V3(0.3, 5.6, 1.6), 21);   /* swung toward Bram's open side: his hand on the forearm, the whole hammer in frame */   /* from the window end, above Bram's head: hammer, gap, Bram's arm clamping the forearm, Kirito's face in profile */
      if (frz) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,240,220,.08)'; g.fillRect(0, 0, W, H); g.restore(); } }
    forgeFrame(t, 'night_rain', 12);
  }
});
// ---------------------------------------------------------------- s012: the grip fills the frame; Bram's orange ring 1-2-3, skin flows back from under his fingers
shot(at('s012'), 's012', (t, k) => {
  if (!CHD._s12off) {   // the close-up offset is fixed once (rigs at s012+1.3) and then follows the wrist, so the camera never flips or swings mid-shot
    const t1 = at('s012', 1.3); setK([K_ANV, K_ANV_YAW], KT.fistK); common(t1, true, true);
    const J = rig('K', story(t1)), wr = J.wrL.clone(), B = CK.rigC(BR, t1), fd = J.wrL.clone().sub(J.elL).normalize(), sd = fd.clone().cross(V3(0, 0, 1)).normalize();
    const bd = B.wrL.clone().sub(wr); bd.z = 0; bd.normalize(); const cand = [1, -1].map(k2 => V3().addScaledVector(sd, 0.42 * k2).addScaledVector(bd, 0.2).add(V3(0, 0, 0.42)));
    const segD = (a, b, p) => { const ab = b.clone().sub(a), u = clamp(p.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1); return a.clone().addScaledVector(ab, u).distanceTo(p); };
    const score = o => { const c = wr.clone().add(o); return Math.min(segD(c, wr, J.hc), segD(c, wr, B.hc), segD(c, wr, J.neck), segD(c, wr, B.neck)) - (c.y > FORGE_Y1 - 0.3 ? 9 : 0); };
    CHD._s12off = score(cand[0]) > score(cand[1]) ? cand[0] : cand[1]; }
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []);
  const J = rig('K', story(t)), wr = J.wrL.clone();
  if (k < 1.9) {
    { const B = CK.rigC(BR, t), gp = J.elL.clone().lerp(J.wrL, 0.28), tip = J.wrL.clone().addScaledVector(J.wrL.clone().sub(J.elL).normalize(), 0.08), bd = B.hc.clone().sub(gp); bd.z = 0; bd.normalize();
      let pp = V3(-bd.y, bd.x, 0); if (gp.clone().addScaledVector(pp, 0.4).distanceTo(J.hc) < gp.clone().addScaledVector(pp, -0.4).distanceTo(J.hc)) pp.negate();   /* the side away from Kirito's head */
      const tg = gp.clone().lerp(tip, 0.45), f = lerp(2.3, 1, EASE.out(clamp(k / 0.95, 0, 1))); look(gp.clone().addScaledVector(bd, 0.22 * f).addScaledVector(pp, 0.42 * f).add(V3(0, 0, -0.1 + 0.25 * (f - 1))).add(chdHand(t, 0.5)), tg, 30); }   /* opens wide and pushes in to the grip */   /* from slightly below: Bram's fingers wrap the forearm in view */   /* Bram's hand on the forearm and the iron hand beyond it in one frame */
    forgeFrame(t, 'night_rain', 13);
    FX.touchCount(k + 0.15, { t0: 0.15, at: J.elL.clone().lerp(J.wrL, 0.28).add(V3(0, 0, 0.055)), r: 170, color: 'orange', pace: 'mid', tint: '#ffd7a8' });
  } else {   // profile two-shot across the anvil, still holding; a ghost of a little girl's hand flickers over the grip
    if (KC.marks && KC.marks.parts) for (const n of ['bark', 'barkRip', 'barkFray', 'tung', 'tungRip']) if (KC.marks.parts[n]) KC.marks.parts[n].visible = false;   // the elbow and rib marks read as stickers at this size
    const u = EASE.io((k - 1.9) / 1.48);
    { const B = CK.rigC(BR, t), mid = J.hc.clone().add(B.hc).multiplyScalar(0.5), tg = mid.clone().lerp(J.elL.clone().lerp(J.wrL, 0.28), 0.4);   /* same side as the s011 catch (window end, wall on screen left): no 180-degree jump */
      look(V3(-0.85 + 0.15 * u, 5.4, 1.22), tg.clone().add(V3(0, 0, 0.04)), 26 + 6 * u); }   /* low enough to see Bram's arm rise to the hand on top of the forearm */
    forgeFrame(t, 'night_rain', 14);
    const fl = 0.6 * Math.exp(-(((k - 2.7) / 0.45) ** 2)) * (0.8 + 0.2 * Math.sin(k * 40));   /* Lilia's ghost: clearly there for ~0.5 s */
    if (fl > 0.02) { const [x, y] = chdXY(J.elL.clone().lerp(J.wrL, 0.28).add(V3(0, 0, 0.055))); g.save(); g.globalAlpha = fl; g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, 70); gr.addColorStop(0, 'rgba(255,220,120,.9)'); gr.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = gr; g.fillRect(x - 80, y - 80, 160, 160); g.restore();
      g.save(); g.globalAlpha = fl * 2; g.strokeStyle = '#ffc93a'; g.lineWidth = 6; g.shadowColor = '#ffc93a'; g.shadowBlur = 20; g.beginPath(); g.arc(x, y, 62, -1.57, -1.57 + 6.283 * clamp((k - 2.2) / 0.5, 0, 1)); g.stroke(); g.restore(); }
  }
});
// ---------------------------------------------------------------- s014: over Bram's shoulder on Kirito: "You never said one thing I did was good."
shot(at('s014'), 's014', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []); CHD.kWet = clamp((k - 1.6) / 0.5, 0, 1);
  const J = rig('K', story(t)), B = CK.rigC(BR, t);
  look(ots(B.hc, J.hc, 0.95, 0.72).add(V3(0, 0, 0.18)), J.hc.clone().add(V3(0, 0, -0.32)), 30);
  forgeFrame(t, 'night_rain', 15); CHD.kWet = 0;
  chdDOF(W * 0.55, H * 0.42, W * 0.25, H * 0.42, 9);
});
// ---------------------------------------------------------------- s015: over Kirito's shoulder on Bram: "Not yet." His hand opens.
shot(at('s015'), 's015', (t, k) => {
  setK([K_ANV, K_ANV_YAW], KT.fistK); common(t, true, true); sparks(t, []);
  const J = rig('K', story(t)), B = CK.rigC(BR, t);
  look(ots(J.hc, B.hc, 0.55, -1.0), B.hc.clone().add(V3(0, 0, -0.1)), 36);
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
  look(V3(4.4 + 0.3 * u, -10.5 + 0.8 * u, 1.45), V3(3.6, -0.5, 1.55), 30);   /* up the street looking back: he walks toward us, the forge's warm window square behind him the whole time (pays off in chunk 8) */
  forgeFrame(t, 'ext_night', 20, { rain: 170 }); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgb(34,30,44)'; g.fillRect(0, 0, W, H); { const gr = g.createRadialGradient(W * 0.95, H * 0.85, 0, W * 0.95, H * 0.85, H * 0.9); gr.addColorStop(0, 'rgba(255,150,60,.35)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } g.restore();   // lift the night a little; warm forge spill from frame right
});
// ---------------------------------------------------------------- s020/s021: home: TOP-DOWN on the bed, gloves on; then the alarm clock insert (two tries at the knob, set to six)
shot(at('s020'), 's020', (t, k) => {
  const B = ROOM.bed, roll = EASE.io(clamp((k - 3.0) / 0.9, 0, 1));
  const reachC = EASE.io(clamp((k - 4.05) / 0.75, 0, 1));
  const lie = add(KST, { air: 1, hz: 0.12, pitch: -Math.PI / 2 + 0.02, twist: -roll * 0.7, lean: 0, hp: 0.45 - 0.6 * roll, hyw: 0.3 * (1 - roll), LFa: [0.05, 0.12, -0.82], RFa: [-0.02, -0.12, -0.8], LH: [0.25 - 0.13 * roll, 0.3 - 0.15 * roll, 0.81 + 0.1 * roll], poleL: [-0.2 - 0.8 * roll, 1 - 0.6 * roll, -0.4], RH: [0.25, -0.3, 0.81], aR: 0.92 * reachC, cL: 0.7, cR: 0.7 - 0.3 * reachC, idle: 0.3 });
  setK([B.clone().add(V3(0.05, 0.08, 0.42)), -Math.PI / 2], [[0, lie]]); common(t, k < 4.95, false); sparks(t, []); roomVis(true);
  variant('night_rain'); FORGE_LIVE.front.visible = false;
  bedroomLive(k);
  if (k < 4.95) {
    look(B.clone().add(V3(1.35, -0.6, 2.15)), B.clone().add(V3(-0.4, 0.35, 0.8)), 24);   // wide enough for the window on the left wall (the mountain dot)
    chdOut(); bedroomGrade(21);
  } else {   // insert: the clock; gloved fingers fumble the tiny knob (two tries), set the hand to 6
    const kk2 = k - 4.95, C = ROOM.clock;
    const hr = 6 / 12 * 6.283 * clamp((kk2 - 0.95) / 0.5, 0, 1) + (11.3 / 12) * 6.283 * (1 - clamp((kk2 - 0.95) / 0.5, 0, 1));
    ROOM.hand.forEach(([m, L], i) => { const a = i === 2 ? hr : i === 0 ? 0.32 * 6.283 + kk2 * 0.01 : (11.8 / 12) * 6.283; const c = ROOM.dial.position.clone().add(V3(0, -0.003 - i * 0.001, 0)); m.position.copy(c).add(V3(Math.sin(a) * L / 2, 0, Math.cos(a) * L / 2)); m.rotation.set(0, a, 0); });
    const tries = [[0.1, 0.5], [0.6, 1.7]], miss = kk2 < 0.5 ? Math.sin(clamp((kk2 - 0.1) / 0.4, 0, 1) * Math.PI) : 0;
    const kp = ROOM.knob.position.clone(); const fing = kp.clone().add(V3(0.02 * miss + 0.004, 0.015 + 0.03 * miss, 0.01 - 0.02 * miss));
    for (const H of [GLV.R]) { const wr = fing.clone().add(V3(0.1, 0.05, 0.03)); CK.poseHand(H, wr, fing.clone().sub(wr).normalize(), V3(0, 0, -1), -1, { RHc: CURL.pinch, RHr: 0, RHf: 0.2 }, 'R', 1.0); for (const m of H.list) m.visible = true; }
    gloveHide(GLV.L);
    look(C.clone().add(V3(0.16, -0.34, 0.2)), C.clone().add(V3(0, 0, 0.09)), 50);
    chdOut(); bedroomGrade(22);
  }
});

const SHOT_VAR = { s006: 'fire', s010: 'fire', s017: 'ext_night', s019: 'ext_night' };
// ================================================================ frame
function renderFrame(t) {
  cache.clear(); if (BR) BR._c.clear();
  const [i, k] = chdShot(SH, t); const [, name, fn] = SH[i];
  if (name !== 's020') roomVis(false);
  RAG.visible = false; CK.handVisible(OLDH, false); OLDARM.visible = OLDCUFF.visible = false; for (const [m] of TROPHY.pieces) m.visible = true; TROPHY.pieces[0][0].position.copy(TROPHY.cellAt(1, 2));
  FORGE.fireK = 1; variant(SHOT_VAR[name] || 'night_rain');
  if (name !== 's001') { FORGE_LIVE.doorG.rotation.z = t < at('s016') ? 0.02 : 1.62; FORGE_LIVE.doorG.rotation.x = 0; FORGE_LIVE.doorG.position.z = 0; }   // he slammed it shut in s001; it stays shut until he walks out in s016
  fn(t, k);
}
// ================================================================ build
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); buildProps(); bedroomBuild();
setupKirito(); setupBram(); BT = bramTrack(); BR.keys = BT.keys; KT = kiritoTrack();
GLV.L = makeGlove(); GLV.R = makeGlove(); gloveHide(GLV.L); gloveHide(GLV.R);
CK.handVisible(OLDH, false); RAG.visible = false;
CK.qa([[BR, 0, at('s006')], [BR, at('s011'), at('s016')]], 0, 0);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
