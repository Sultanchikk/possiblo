// c10 "Round one, round two" (film/absorb_touch/shots/c10.yml, 43.22 s): the main road in the rain, the lava giant, steel then diamond, back to skin at the bridge.
// Shots (chunk time): s001 0-1.40 crowd flees, Kirito walks uphill | s002 1.40 "Get everyone to the river." | s003 3.27 Lilia "Don't make me count from far" |
// s004 6.79 touch count: steel | s005-008 8.89 charge, speed insert, shoulder ram + hold + 540 kg, carried on the shin | s009a-d 14.49 the arm heats and sags |
// s010-011 17.49 thermal, 600 / 1,200 °C, sticker | s012 23.71 roll clear, pocket, touch count: diamond | s013-014 25.11 crane up, snap zoom |
// s015 26.61 fist, top-down impact, cracks | s016-018 28.71 Bram ghost, crack catches fire, sticker, flames | s019-021 34.59 burning hands, pull-out, pieces left |
// s022 39.41 the bridge: Lilia reaches down | s023 40.81 joined hands, "One, two, three", back to skin.
//#include sets/town.js
//#include sets/river.js
//#include scenes/kit_e.js
DUR = 43.22;
useKmarks({ freckle: true, glassNail: true, rubber: true, bark: true, tungsten: true });
Object.assign(KMAT.diamond, { b: '#c4d8ea', m: '#86a4c4', s: '#46648e' });   // c10 night: the shared diamond blew out to pure white under the rim light
registerSet('town', grabNew(() => { buildTown(); buildVolcano(); townLights(); }), { def: 'lava', variant: townSetVariant, live: townLive, rain: townRain2d, grade: townGrade });
registerSet('river', grabNew(() => { buildRiver(); riverLights(); }), { def: 'lava', variant: riverSetVariant, live: riverLive, rain: riverRain2d, grade: riverGrade });
const RIVER_OBJS = SETS.river.objs;

// ================================================================ shots
// each: [t0, t1, name]; per shot functions set HOME, keys, cameras and the overlays
const SH = [
  [0.00, 1.40, 's001'], [1.40, 3.27, 's002'], [3.27, 6.79, 's003'], [6.79, 8.52, 's004'], [8.52, 8.89, 's004e'],
  [8.89, 10.30, 's005'], [10.30, 10.80, 's006'], [10.80, 12.60, 's007'], [12.60, 14.49, 's008'],
  [14.49, 15.21, 's009a'], [15.21, 15.99, 's009b'], [15.99, 16.89, 's009c'], [16.89, 17.49, 's009d'],
  [17.49, 21.80, 's010'], [21.80, 23.71, 's011'], [23.71, 24.15, 's012a'], [24.15, 24.45, 's012b'], [24.45, 25.11, 's012c'],
  [25.11, 26.00, 's013'], [26.00, 26.61, 's014'], [26.61, 27.06, 's015a'], [27.06, 27.80, 's015b'], [27.80, 28.71, 's015c'],
  [28.71, 30.45, 's016'], [30.45, 32.95, 's017'], [32.95, 34.59, 's018'], [34.59, 35.95, 's019'], [35.95, 37.25, 's020'], [37.25, 39.41, 's021'],
  [39.41, 40.81, 's022'], [40.81, 43.22, 's023'],
];
const shotAt = t => { for (const s of SH) if (t < s[1]) return s; return SH[SH.length - 1]; };

// ---------------------------------------------------------------- places (metres)
const KY1 = 20.2;                                  // s001: Kirito walks uphill from here (x 0.7)
const KTALK = V3(0.7, 22.3, 0), LTALK = V3(-0.25, 21.95, 0);   // s002-003
const POST = V3(-3.95, 28, 0); POST.z = townZ(28) + 0.14;  // the flickering steel lamp post (sets/town.js lamp k = 2), radius 0.06
const KPYAW = Math.PI + 1.0, KPOST = V3(-3.78, 28.55, townZ(28.55) + 0.155);   // Kirito on the pavement at the post, facing south-west (post front-left)
// the giant mid-stride on the main road, facing downhill: front LEFT foot (east) at y 32, rear RIGHT foot (west) at y 42
const GH0 = V3(0, 37, townZ(37) - 0.4);
const G_FRONT = 0.303, G_SW = 0.14;
const gStand = P0({ hz: 0.66, lean: 0.16, hp: 0.14, LH: [0.1, 0.33, 0.68], RH: [-0.04, -0.33, 0.68], LHc: CURL.fist, RHc: CURL.fist, LF: [G_FRONT, G_SW], RF: [-G_FRONT, -G_SW] });

// ---------------------------------------------------------------- the crowd (s001-s003): runners downhill, a man with a child on his shoulders, a woman with a dog, a suitcase
const RUN = [];
const RUNSPEC = [[-2.6, 1.0, 4.6], [2.4, 2.2, 4.2], [-1.5, 3.6, 5.0], [1.7, 0.2, 4.4], [3.0, 4.8, 3.9], [-3.0, 5.5, 4.3], [-0.5, 6.5, 4.8], [-2.0, 7.4, 4.0], [2.2, 8.2, 4.5], [-1.0, -1.0, 4.1], [2.0, 11.0, 4.7], [-3.2, 12.0, 3.8], [3.2, -1.5, 4.4], [-2.4, -2.5, 4.2]];
RUNSPEC.forEach(([x, dy, v], i) => { const ch = CK.townsfolk(40 + i * 3, { umbrella: false, id: 'r' + i });
  ch.rs = { x, dy, v, ph: (i * 0.37) % 1 }; const go = { Tc: 0.62 * (4.4 / v) ** 0.3, v: v / ch.s, duty: 0.36, lift: 0.2, bob: 0.03, sw: 0.1, lean: 0.24, armSw: 0.34, armZ: [1.08, 1.5, 1.12, 1.18][i % 4], armZR: [1.08, 1.1, 1.12, 1.55][i % 4] };   /* pumping or shielding arms, not akimbo */
  const look = i % 3 === 0 ? 0.9 * (i % 2 ? 1 : -1) : 0;   // some look back over the shoulder at the danger
  ch.keys = t => { const ts = ch.ts || 0, ph = ch.rs.ph * go.Tc; return PK(runKeysC(ts - ph, Object.assign({ x0: -go.v * ph }, go))(t), { hyw: look * ss(Math.sin((t + i) * 1.3) * 2), hp: look ? 0.1 : -0.05 }); };
  if (ch.held.R) { ch.grip = { R: true }; ch.keys = (k0 => t => PK(k0(t), { RH: [0.18, -0.16, 1.15], RHc: CURL.grip, RHa: 1.35 }))(ch.keys); }
  RUN.push(ch); });
// per shot: where the stream of runners passes (y of the crowd's front at the shot start, x shift)
const CROWD = { s001: { y0: KY1 + 2.5, dx: 0 }, s002: { y0: KTALK.y + 3, dx: 0 }, s003: { y0: KTALK.y + 5, dx: 0 } };
const RIDER = CK.person('child', { id: 'c', home: [V3(), 0], keys: [[0, P0()]], face: [[[0, 'wide, raised, o']], [0.8], []] });
const DOG = makeDog(), CASE = makeCase();
function crowdHome(ch, t, sh) { const C = CROWD[sh]; if (!C) return null; const t0 = SH.find(s => s[2] === sh)[0]; ch.ts = t0;
  const y0 = C.y0 + ch.rs.dy, yh = y0 - ch.rs.v * (t - t0); return [V3(ch.rs.x + C.dx, y0, GZ(ch.rs.x, yh)), -Math.PI / 2]; }

POPS = [
  { t0: 6.87, t1: 8.2, text: 'ROUND 1', x: 110, y: 150, size: 130 }, { t0: 7.79, t1: 9.0, text: 'STEEL', x: 128, y: 290, size: 96, col: '#d8e2ee', shadow: '#3e4650' },
  { t0: 23.75, t1: 24.9, text: 'ROUND 2', x: 110, y: 150, size: 130 }, { t0: 25.10, t1: 25.92, text: 'DIAMOND', x: 128, y: 290, size: 96, col: '#e8f8ff', shadow: '#4c78b8' },
  { t0: 36.13, t1: 37.25, text: '2 / 4', x: W - 120, y: 120, size: 84, align: 'right', rot: 0.04 },
];
// ================================================================ timelines
// ---- Kirito: material, flood, heat; face
function kMaterial(t) {
  // steel from the fingertip on the post (3 at 7.79), diamond from the palm (3 at 24.94), skin from Lilia's grip (3 at 42.63)
  if (t < 7.79) KM = { name: null, prev: null, r: 0, seam: 0 };
  else if (t < 24.94) KM = { name: 'steel', prev: null, r: t < 8.9 ? 2.1 * EASE.io(clamp((t - 7.79) / 1.0, 0, 1)) ** 1.1 : 9, seam: t < 8.8 ? 1 : 0, org: 'tipL' };
  else if (t < 42.63) KM = { name: 'diamond', prev: 'steel', r: t < 26.2 ? 2.1 * EASE.io(clamp((t - 24.94) / 1.1, 0, 1)) : 9, seam: t < 26.0 ? 1 : 0, org: 'palmL' };   /* palm, wrist, then the head last (critic: the head flooded before the hand) */
  else KM = { name: 'skin', prev: 'diamond', r: 2.2 * EASE.io(clamp((t - 42.63) / 0.55, 0, 1)), seam: 1, org: 'grip' };
}
// ---- Kirito pose per shot (chunk time)
const L1 = [[1.40, 'grim'], [1.47, 'grimE', 0.03]];
function lipKeys(t0, str, base) { const map = { m: base, e: base + 'E', a: base + 'A', o: base + 'U', u: base + 'U' }; const out = []; let last = null;
  for (let i = 0; i < str.length; i++) { const e = map[str[i]]; if (e !== last) { out.push([t0 + i / 30, e, 0.03]); last = e; } } out.push([t0 + str.length / 30, base, 0.05]); return out; }
K_FACE = [[
  [0, 'grim'], [0.9, 'focus', 0.2],
  ...lipKeys(1.40, 'mmaaaammmmmaaaaeeauuuaaaeeeaaaaeeaaaaeeaeeemmmmmmmmm', 'grim'),
  [3.0, 'grim', 0.2], [5.55, 'focus', 0.15], [6.2, 'grim', 0.2],
  [6.79, 'focus', 0.1], [7.85, 'strain', 0.05], [8.6, 'focus', 0.1],
  [8.89, 'focus'], [10.9, 'strain', 0.04], [12.0, 'strain'], [13.2, 'alarm', 0.12],
  [14.49, 'strain'], [15.3, 'deadpan', 0.2], [16.2, 'alarm', 0.06], [16.5, 'deadpan', 0.25],
  [17.49, 'deadpan'], [23.71, 'alarm', 0.05], [24.2, 'focus', 0.08], [24.9, 'strain', 0.05], [25.15, 'focus', 0.15],
  [26.0, 'grim', 0.1], [26.95, 'alarm', 0.05], [27.13, 'hurt', 0.03], [27.9, 'dazed', 0.2], [29.0, 'alarm', 0.2], [30.6, 'dazed', 0.3],
  [32.9, 'alarm', 0.08], [34.6, 'deadpan', 0.2], [36.0, 'dazed', 0.2], [39.41, 'hurt', 0.05], [40.0, 'grim', 0.2], [40.81, 'hurt'], [42.7, 'dazed', 0.3],
], [0.6, 3.1, 4.4, 9.8, 15.0, 18.6, 21.0, 22.6, 26.3, 31.0, 35.2, 38.2, 41.3], [[1.3, -0.6, 0], [1.8, 0.7, -0.2], [3.3, 0.6, 0], [5.6, 0.5, 0.3], [6.85, 0.3, -0.6], [8.6, 0, 0.1], [9.0, 0, 0.3],
  [14.6, -0.5, -0.6], [15.25, 0.0, -0.95], [16.0, -0.2, -0.95], [17.5, -0.2, -0.9], [21.4, 0.2, 0.9], [23.75, 0.7, 0.4], [24.5, -0.3, -0.7], [25.2, 0, 0.3], [26.1, 0, 0.5], [27.9, 0.3, 0.6], [29.0, -0.2, -0.6],
  [32.9, -0.4, -0.3], [34.6, 0.05, -0.15], [36.0, -0.2, -0.4], [39.5, 0.3, 0.8], [40.85, 0.4, 0.6], [42.7, 0.2, 0.4]]];

let kShot = null;   // the active Kirito setup
const KDEF = {};    // per shot: { home: [V3, yaw], pose: tl => pose, ground, xf }
// s001 walk uphill
KDEF.s001 = { home: [V3(0.7, KY1, townZ(KY1)), Math.PI / 2], ground: true, pose: tl => kWalk(tl + 0.4, { x0: -0.55 }) };
// s002 turns to Lilia, points downhill with the bare left hand
{ const face = Math.PI + 0.32, A = KA({ hz: 0.84, twist: 0.05, hp: 0.0, hyw: 0.05, LF: [0.08, 0.13], RF: [-0.06, -0.13] });
  const PT = add(A, { LH: [0.36, 0.5, 1.28], cL: 0.92, ixL: 1, prL: 0.5, twist: 0.25, hyw: -0.12, lean: 0.02, poleL: [-0.3, 1, -0.2] });
  KDEF.s002 = { home: [KTALK.clone().setZ(townZ(KTALK.y)), face], ground: true, pose: tl => keyed0([[0, A], [0.35, A], [0.62, PT, 'out'], [1.4, add(PT, { LH: [0.38, 0.52, 1.3] })], [1.87, add(PT, { LH: [0.34, 0.48, 1.26] })]], tl) };
  const NOD = add(A, { hp: 0.22 }), A2 = add(A, { hp: -0.02, hyw: -0.05 });
  KDEF.s003 = { home: KDEF.s002.home, ground: true, pose: tl => keyed0([[0, add(PT, { LH: [0.2, 0.32, 1.0] })], [0.35, A2], [2.9, A2], [3.05, NOD, 'out'], [3.25, A2, 'io'], [3.52, add(A2, { hyw: -0.35 })]], tl) }; }
// s004 palm on the post, fingertips flat: the hand's target is fitted at load (fitPost)
const TOUCH = KA({ hz: 0.84, lean: 0.08, twist: 0.12, hp: 0.12, hyw: 0.2, LF: [0.1, 0.14], RF: [-0.08, -0.12], LH: [0.48, 0.16, 1.22], cL: 0.85, ixL: 1, prL: 0.2, wfL: -0.2, poleL: [-0.2, 0.9, -0.4] });
KDEF.s004 = { home: [KPOST, KPYAW], ground: true, pose: tl => keyed0([[0, add(TOUCH, { LH: [TOUCH.LH[0] - 0.08, TOUCH.LH[1] + 0.04, TOUCH.LH[2] - 0.02] })], [0.08, TOUCH, 'out'], [2.0, add(TOUCH, { hp: 0.14 })]], tl) };
KDEF.s004e = { home: [KPOST, KPYAW], ground: true, pose: tl => add(TOUCH, { hp: 0.06, hyw: -0.1, lean: 0.08 }) };
// s005-s006 the charge uphill along x = -2.1 (run starts at the post, y 29.6 at 8.89)
const RUNO = { Tc: 0.58, v: 5.4, duty: 0.34, lift: 0.28, bob: 0.035, sw: 0.1 };
let RUN_T0 = 8.2;   // run clock start (chunk time), fitted at load so the run reaches the shin at T_RAM
KDEF.run = { home: [V3(-2.1, 26.0, townZ(26)), Math.PI / 2], ground: true, pose: tl => kRun(tl, RUNO) };
// s007 the ram: last strides, the left shoulder drops and leads (twist toward the shin), 2-frame strike at T_RAM, hold, slide down
const T_RAM = 10.95;
// filled at load by fitRam(): world position of the contact point on the right shin, Kirito's home at the ram
let RAM = { contact: V3(), home: V3(), x: 0 };
function ramPose(tl) { // tl = chunk time
  const run = kRun(tl - RUN_T0, RUNO);
  const pre = add(run, { twist: run.twist * 0.5 - 0.25, lean: 0.42 });
  const hitP = KA({ hx: RAM.x, hz: 0.72, air: 0, lean: 0.35, twist: -0.9, roll: 0.75, hp: 0.12, hyw: 0.85, LF: [RAM.x + 0.25, 0.16], RF: [RAM.x - 0.75, -0.12], cL: 1, cR: 1, LH: [0.12, 0.22, 1.02], RH: [0.18, -0.12, 0.98], poleL: [-0.6, 1, -0.2], poleR: [-0.6, -0.4, -0.4], idle: 0 });   // arms swept back: the left shoulder leads
  if (tl < T_RAM - 0.12) return run;
  if (tl < T_RAM - 0.066) return pre;
  if (tl < T_RAM) return keyed0([[T_RAM - 0.066, pre], [T_RAM, hitP, 'snap']], tl);
  return keyed0([[T_RAM, hitP], [T_RAM + 1.0, add(hitP, { lean: 0.6, hp: -0.25 })], [12.6, add(hitP, { lean: 0.62, hp: -0.18, hz: 0.68 }), 'io']], tl);
}

// story time (no global warp: holds are authored in the keys; the two sticker freezes are applied in renderFrame)
story = t => t;
// Kirito's keys: one function for the whole chunk, dispatching to the shot's setup (local time unless abs)
KEYS = { K: t => { const s = shotAt(t), d = KDEF[s[2]] || KDEF.s001; return d.pose(t - (d.abs ? 0 : s[0])); } };
function kUse(name) { const d = KDEF[name]; HOME.K = [d.home[0].clone(), d.home[1]]; KGROUND = d.ground ? (x, y) => GZ(x, y) : null; }

// ---------------------------------------------------------------- per-frame
// ---------------------------------------------------------------- frame hooks of this chunk
FREEZES = [[20.10, 0.6], [31.20, 0.6]];
STICKERS = [{ t0: 20.12, t1: 21.62, big: '≈50 %', cap: 'steel strength at 600 °C', src: 'Eurocode 3, fire design (EN 1993-1-2)', at: [W * 0.3, H * 0.22], w: 640 },
  { t0: 31.22, t1: 32.85, big: '≈900 °C', cap: 'diamond burns in air', src: 'West Texas A&M, Science Questions (700–900 °C)', at: [W * 0.76, H * 0.78], w: 620 }];   /* off the burning crack */
CASTS = [RIDER, ...RUN];
FRAME.set = sh => [sh === 's022' || sh === 's023' ? 'river' : 'town'];
FRAME.pre = (t, sh) => { kMaterial(t); marksAfter = sh === 's023' && t > 42.75; };
FRAME.crowd = t => { for (const c2 of RUN) { const hm = CROWD_ON && LANE_OK[CROWD_ON](c2) ? crowdHome0(c2, t, CROWD_ON) : null; setVis(c2, !!hm); if (hm) { c2.home = hm; c2._c.clear(); CK.pose(c2, t); } } crowdExtras(t); };
FRAME.live = t => { if (curSet === 'town' && t > 8.25) { const lm = TOWN_LIVE.lamps[2]; lm.sp.intensity = 0; lm.bulb.material.color.setScalar(0.22); } };
// ================================================================ load-time fits
function poseGiantAt(t) { GIANT._c.clear(); CK.poseGiant(GIANT, t); }
const gRay = new THREE.Raycaster();
function shinHit(from, dir) { for (const L of GIANT.lumps) L.m.updateMatrixWorld(true); gRay.set(from, dir); const hits = gRay.intersectObjects(GIANT.lumps.filter(L => /^shnR|^footR|^tgR/.test(L.bn)).map(L => L.m), false); return hits.length ? hits[0].point : null; }

const gStep = (t) => keyed0([[12.62, gStand], [14.45, PK(gStand, { RF: [G_FRONT + 0.48, -G_SW], hx: 0.3, lean: 0.2, stepH: 0.14 }), 'io'], [99, PK(gStand, { RF: [G_FRONT + 0.48, -G_SW], hx: 0.3, lean: 0.17, stepH: 0.14 })]], t);
const KDROP = V3(-2.15, 19.3, townZ(19.3)), KDYAW = Math.PI / 2 + 0.75;
const KNEEL = KA({ hz: 0.47, lean: 0.12, hp: 0.05, LF: [0.34, 0.15], RF: [-0.32, -0.1], LH: [0.32, 0.24, 1.15], RH: [0.1, -0.24, 0.6], cL: 0.3, idle: 0.6, poleL: [-0.3, 0.8, -0.6] });
const DROOP = KA({ hz: 0.83, lean: 0.06, hp: 0.16, hyw: 0.18, LF: [0.07, 0.13], RF: [-0.06, -0.13], LH: [0.52, 0.2, 1.24], cL: 0.15, wfL: 0.9, RH: [0.05, -0.26, 0.8], poleL: [-0.2, 0.9, -0.6] });
// ---------------------------------------------------------------- s001: the crowd runs down, Kirito walks up, Lilia cuts across and skids beside him
const L1A = V3(-3.1, KY1 + 5.6, 0), L1B = LTALK.clone(), L1DIR = L1B.clone().sub(L1A).setZ(0), L1LEN = L1DIR.length(); L1DIR.normalize();
const L1YAW = Math.atan2(L1DIR.y, L1DIR.x), L1T0 = 0.05, L1V = 4.6, L1STOP = L1T0 + (L1LEN - 0.95) / L1V;   /* stops a step short of him (she slid into his silhouette) */
const L1RUN = runKeysC(L1T0, { Tc: 0.56, v: L1V / LS, duty: 0.5, lift: 0.08, bob: 0.03, sw: 0.09, lean: 0.18, armZ: 1.05, armSw: 0.32 });
const LSTAND = P0({ lean: 0.04, hp: -0.04, LF: [0.03, 0.11], RF: [-0.03, -0.11] });
function lilS1(t) { if (t < L1STOP) return L1RUN(t); const r = L1RUN(L1STOP), hx = r.hx;
  const skid = PK(LSTAND, { hx: hx + 0.32 / LS, hz: 0.8, lean: -0.2, LF: [hx + 0.36 / LS, 0.13], RF: [hx - 0.12 / LS, -0.1], yaw: 0.25, LH: [0.05, 0.42, 1.1], RH: [0.0, -0.42, 1.0] });   /* leaning back into the skid, arms out for balance, clear of him */
  const st = PK(LSTAND, { hx: hx + 0.42 / LS, LF: [hx + 0.55 / LS, 0.1], RF: [hx + 0.3 / LS, -0.12], yaw: L1YAW > 0 ? 0 : -L1YAW + 0.35 - 0 , hp: -0.02 });
  void skid; return keyed0([[L1STOP, r], [L1STOP + 0.35, PK(st, { lean: -0.12 }), 'out'], [L1STOP + 0.7, st, 'io']], t); }   /* plain braking into a stand (the skid key folded her horizontal) */
SHOT.s001 = (t, tl) => { kUse('s001'); CROWD_ON = 's001'; LIL_ON = true;
  LIL.home = [L1A.clone().setZ(GZ(L1A.x, L1A.y)), L1YAW]; LIL.keys = lilS1; LIL.face = [[[0, 'normal, frown, dash'], [1.15, 'normal, frown, o', 0.08]], [0.7], [[0.9, 0.6, 0]]];
  const J = kJ(t), y = J.hip.y; const cy = y + 4.4 + 0.35 * tl;
  return { cam: [V3(0.25, cy, townZ(cy) + 0.42), V3(0.55, y - 0.4, townZ(y) + 1.05), 22] }; };
// ---------------------------------------------------------------- s002 / s003: the exchange
const LTFACE = (() => { const map = { m: 'normal, frown, dash', e: 'normal, frown, o', a: 'normal, frown, shout', o: 'normal, frown, o', u: 'normal, frown, o' };
  const str = 'eaaoommmaaaoooommmmmmmmmmeeeeaammmmmmmmmuummeeeoooouaaaaeeaammmaaaammmaaammmmaaaaeeeeaaemmmmmmm', out = [[0, 'normal, frown, dash']];
  for (let i = 0; i < str.length; i++) { const ft = i / 30, ct = ft < 1.304 ? 3.27 + ft - 0.005 : 4.77 + ft - 1.304; out.push([ct, map[str[i]], 0.03]); }
  out.push([6.3, 'normal, frown, dash', 0.1]); out.push([6.35, 'normal, frown, grim', 0.2]); return out.sort((a, b) => a[0] - b[0]); })();
const LYAW = Math.atan2(KTALK.y - LTALK.y, KTALK.x - LTALK.x);
const LTALKP = PK(LSTAND, { hp: -0.06, lean: 0.06, LH: [0.06, 0.22, 0.74], RH: [0.08, -0.2, 0.78] });
const LCOUNT = CK.countKeys(LTALKP, 'L', [5.6, 5.84, 6.06], { down: 6.3 });
const LRUN3 = runKeysC(6.42, { Tc: 0.56, v: 4.4 / LS, duty: 0.36, lift: 0.2, bob: 0.03, sw: 0.09, lean: 0.26 });
function lilTalk(t) { if (t < 6.25) { const p = keyed0(LCOUNT, t); return p; }
  // pivot to face downhill (-y), then run: feet re-expressed in the run frame at 6.42
  return t < 6.42 ? keyed0([[6.25, (({ _stepL, _stepR, ...q }) => q)(keyed0(LCOUNT, 6.25))], [6.42, PK(LSTAND, { yaw: -Math.PI / 2 - LYAW + 0.0, lean: 0.2, hz: 0.74, hp: -0.08, LF: [0.12, 0.05], RF: [-0.05, -0.14] }), 'in']], t) : LRUN3(t); }
const lilHomeTalk = t => t < 6.42 ? [LTALK.clone().setZ(GZ(LTALK.x, LTALK.y)), LYAW] : [LTALK.clone().setZ(GZ(LTALK.x, LTALK.y)), -Math.PI / 2];
SHOT.s002 = (t, tl) => { kUse('s002'); CROWD_ON = 's002'; LIL_ON = true; LIL.home = lilHomeTalk; LIL.keys = lilTalk;
  LIL.face = [[[0, 'normal, frown, dash'], [2.05, 'normal, raised, dash', 0.15], [2.7, 'normal, frown, dash', 0.2], ...LTFACE.filter(k => k[0] > 3)], [2.4], [[1.45, 0.2, 0.3], [2.0, 0.8, -0.3], [2.75, 0.2, 0.3]]];
  const kz = townZ(KTALK.y), back = V3(Math.cos(LYAW), Math.sin(LYAW), 0).multiplyScalar(-1);
  const side = V3(-back.y, back.x, 0); const cp = LTALK.clone().addScaledVector(back, 1.25).addScaledVector(side, 0.62).add(V3(0, 0, kz + 1.5));
  return { cam: [cp, KTALK.clone().add(V3(-0.05, 0.05, kz + 1.42)), 42] }; };
SHOT.s003 = (t, tl) => { kUse('s003'); CROWD_ON = 's003'; LIL_ON = true; LIL.home = lilHomeTalk; LIL.keys = lilTalk; LIL.face = [LTFACE, [3.9, 5.2], [[3.3, 0.1, 0.25], [5.5, 0.2, 0.2], [6.3, -0.8, -0.2]]];
  const kz = townZ(KTALK.y), f = V3(Math.cos(KDEF.s002.home[1]), Math.sin(KDEF.s002.home[1]), 0), right = V3(f.y, -f.x, 0);
  const cp = KTALK.clone().addScaledVector(f, -1.2).addScaledVector(right, 0.85).add(V3(0, 0, kz + 1.58)), k = EASE.io(tl / 3.52);
  return { cam: [cp.clone().addScaledVector(f, 0.18 * k), LTALK.clone().add(V3(0, 0.1, kz + 1.22)), 38 + 8 * k] }; };
// ---------------------------------------------------------------- s004: the touch count on the steel lamp post (fitted at load: the index fingertip on the post)
let CONTACT = V3();
const TC1 = { t0: 6.85, ticks: [0.3, 0.62, 0.94], color: 'purple', tint: '#e8f0f8', r: 150 };
SHOT.s004 = (t, tl) => { kUse('s004');
  const off = V3(-0.2, 0.55, 0.12), camP = CONTACT.clone().add(off), tgt = CONTACT.clone().add(V3(0.02, 0.06, -0.01));
  return { cam: [camP.addScaledVector(off.clone().normalize(), -0.05 * tl), tgt, 36],
    post: [t2 => { const r = FX.touchCount(t2, Object.assign({ at: CONTACT }, TC1)); }] }; };
SHOT.s004e = (t, tl) => { kUse('s004e'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0);
  return { cam: [J.hc.clone().addScaledVector(f, 0.62).addScaledVector(right, 0.08).add(V3(0, 0, 0.0)), J.hc.clone().add(V3(0, 0, 0.0)), 52 + 10 * tl] }; };
// ---------------------------------------------------------------- s005-s007: the charge and the ram
KDEF.s005 = { home: [V3(-2.1, 26.0, townZ(26)), Math.PI / 2], ground: true, abs: true, pose: t => ramPose(t) };
KDEF.s006 = { home: KDEF.s005.home, ground: true, abs: true, pose: t => add(ramPose(t), { twist: -0.42, roll: 0.12, hyw: 0.3 }) };
KDEF.s007 = KDEF.s005;
const gKeysRam = t => PK(gStand, { hx: 0.02 * clamp((t - 8.9) / 3.7, 0, 1), hp: 0.14 });
function footStrikes(t, t0, t1, cb) { // Kirito's run touchdowns (chunk time) in [t0, t1]
  for (const off of [0, 0.5]) { const c0 = Math.floor((t0 - RUN_T0) / RUNO.Tc + off) - 1; for (let n = c0; n < c0 + 6; n++) { const td = RUN_T0 + (n - off) * RUNO.Tc; if (td >= t0 && td <= Math.min(t1, T_RAM - 0.1) && t >= td) cb(td, off === 0 ? 'L' : 'R'); } } }
function runFx(t, a, b) { // sparks + splashes at Kirito's touchdowns
  return t2 => footStrikes(t2, a, b, (td, s) => { const J = rig('K', story(td + 0.01)), p = J['an' + s], [x, y, z] = prj(p); if (z < 1) sparks2d(x, y + 8, t2 - td, Math.floor(td * 100), 16); }); }
function runEmit(a, b) { footStrikes(b, a, b, (td, s) => { const J = rig('K', story(td + 0.01)), p = J['an' + s].clone(); EMIT.push({ at: () => p, t0: td, t1: td + 0.05, n: 4, life: 0.5, rise: 0.3, spread: 0.25, size: 0.35, grow: 1.5, op: 0.35, col: '#e0d0d0', seed: Math.floor(td * 77) }); }); }
SHOT.s005 = (t, tl) => { kUse('s005'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam; runEmit(8.6, t);
  const J = kJ(t), y = J.hip.y, cy = y + 0.4;
  return { cam: [V3(J.hip.x + 3.4, cy, townZ(cy) + 0.55), V3(J.hip.x, y + 2.2, townZ(y + 2.2) + 1.6), 20], post: [runFx(t, 8.6, 10.3)] }; };
SHOT.s006 = (t, tl) => { kUse('s006'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam;
  const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0); const tgt = J.hc.clone().add(V3(0, 0, -0.18)).addScaledVector(left, 0.05);
  return { cam: [tgt.clone().addScaledVector(left, -0.78).addScaledVector(f, 0.62).add(V3(0, 0, 0.05)), tgt, 34],   /* same side as s005/s007: he keeps running screen-right */
    render: t2 => { FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), ...CRACK_MESH, TOFFEE], () => FX.speedBG(t2, { dir: 0.04, dark: 0.5 })); },
    over: [t2 => { const J2 = kJ(t2), [x, y] = prj(J2.hc), [x2, y2] = prj(J2.hip); FX.windLines(t2, [Math.min(x, x2) - 250, y - 160, 420, y2 - y + 300], { n: 16 });
      const r = rng(Math.floor(t2 * 30)); g.save(); g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 5; i++) { const a = r() * 6.28, d = 40 + r() * 60; g.globalAlpha = 0.5 + r() * 0.5; g.fillRect(x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d - 20, 3, 3); } g.restore(); }] }; };
const RAMFX = { swoosh: { t0: T_RAM - 0.1, t1: T_RAM, life: 0.45, w: 60, path: s => rig('K', T_RAM - 0.1 + 0.1 * s).shL.clone() } };
SHOT.s007 = (t, tl) => { kUse('s007'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam;
  const c = RAM.contact;
  if (t > T_RAM) { EMIT.push({ at: () => c.clone().add(V3(0, 0, 0.1)), t0: T_RAM, t1: T_RAM + 0.25, n: 26, life: 1.6, rise: 1.4, spread: 1.2, size: 0.9, grow: 2.5, op: 0.5, col: '#f0e4e0', drift: V3(1.2, -0.6, 0), seed: 3 });
    EMIT.push({ at: () => c.clone().add(V3(0, 0, -1.0)), t0: T_RAM, t1: 12.6, n: 10, life: 1.2, rise: 1.6, spread: 0.6, size: 0.6, grow: 2, op: 0.3, col: '#ffc8b0', seed: 9 }); }
  ripples(t, V3(c.x, c.y - 0.3, 0), T_RAM + 0.02, 5);
  const camP = V3(1.6, c.y - 1.2, townZ(c.y - 1.2) + 0.7);   // profile on the ram: shoulder into the shin
  /* lead: 3/4 from behind him, his leading shoulder in the foreground, the head tucked behind it, the giant's toe cap cracking */
  return { strike: 1, noClear: true, cam: t < T_RAM - 0.5 ? [camP, V3(c.x - 0.1, c.y - 0.3, townZ(c.y) + 1.35), 24] : [c.clone().add(V3(0.95, -1.55, 0.2)), c.clone().add(V3(-0.05, 0.45, 0.05)), 30], shake: t > T_RAM && t < T_RAM + 0.3 ? 0.06 * (1 - (t - T_RAM) / 0.3) : 0,
    post: [runFx(t, 10.6, T_RAM), t2 => FX.swoosh(t2, RAMFX.swoosh), t2 => FX.impactFrame(t2, { t0: T_RAM, at: c, color: '#ffffff', sparkColor: '#ffd8a0' }), t2 => chips(t2, c, T_RAM)],
    over: [t2 => FX.odometer(t2, { t0: T_RAM + 0.12, dur: 0.95, value: 540, suffix: ' kg', at: (() => { const [x, y] = prj(kJ(t2).hc); return [x - 480, y - 210]; })(), size: 104, hold: 0.55 })] }; };
// ---------------------------------------------------------------- s008: the giant's next step carries him on the shin
KDEF.s008 = { home: KDEF.s005.home, ground: false, abs: true, pose: t => { const h = ramPose(12.6), k = ss((t - 12.75) / 0.6);
  return add(h, { air: 0.9 * k, LFa: [0.1, 0.12, -0.74], RFa: [-0.12, -0.12, -0.72], lean: h.lean + 0.05 * k, hp: h.hp + 0.2 * k * Math.sin((t - 12.6) * 3) }); } };
function rideXF(t) { if (!RIDE0) return null; const F = shinFrame(t); const dq = F.q.clone().multiply(RIDE0.q.clone().invert()); return { pivot: RIDE0.a, q: dq, off: F.a.clone().sub(RIDE0.a) }; }
SHOT.s008 = (t, tl) => { kUse('s008'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gStep; KXF = rideXF;
  const J = kJ(t), u = EASE.io(tl / 1.89); return { cam: [J.hip.clone().add(V3(4.6 - 0.8 * u, -6.0, 0.6 + 0.4 * u)), J.hip.clone().add(V3(0, 0, 0.8)), 22], krim: 60 }; };
// ---------------------------------------------------------------- s009a-d: heat climbs the steel arm, the arm sags like toffee
KDEF.s009a = KDEF.s008;
SHOT.s009a = (t, tl) => { kUse('s009a'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gStep; KXF = rideXF;
  const J = kJ(t), a = J.shL.clone(), b = J.wrL.clone(), u = EASE.io(tl / 0.72), p = a.clone().lerp(b, 0.1 + 0.8 * u), out = ap(J.Mc, 0.2, 1, 0.3).normalize();
  const hd = KC.o.glL.position.clone(); HEATU.uO.value.copy(hd.clone().addScaledVector(b.clone().sub(a).normalize(), 0.08)); HEATU.uR.value = 0.03 + 0.16 * u; HEATU.uK.value = 0.12 + 0.3 * u;   /* the red climbs from the fingertips on the shin toward the cuff */
  EMIT.push({ at: () => p.clone(), t0: 14.49, t1: 15.21, n: 10, life: 0.5, rise: 0.25, spread: 0.12, size: 0.07, grow: 3, op: 0.6, col: '#f4e8e4', seed: 31 });
  const tg = hd.clone().lerp(b, 0.35); const fwd = hd.clone().sub(b).normalize(); return { cam: [tg.clone().addScaledVector(fwd, 0.42 - 0.06 * u).addScaledVector(out, 0.22).add(V3(0, 0, 0.1)), tg, 34], heat: 1 }; };   /* the steel hand and wrist on the shin, sleeve at the edge */
KDEF.s009b = { home: [KDROP, KDYAW], ground: true, pose: tl => add(KNEEL, { LH: [0.44 + 0.02 * tl, 0.14, 1.12 + 0.03 * tl], hp: 0.36, hyw: 0.3 }) };   /* the glowing forearm held out in front, head bent to it */
const GH1 = GH0.clone().add(V3(0, -0.3 * GS, 0));   // the giant after the step (hips moved 5 m downhill)
const gAfter = t => PK(gStand, { RF: [G_FRONT + 0.48 - 0.3, -G_SW], LF: [G_FRONT - 0.3, G_SW], hx: 0.02, lean: 0.17 });
SHOT.s009b = (t, tl) => { kUse('s009b'); GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = lerp(0.25, 0.85, ss(tl / 0.7));
  EMIT.push({ at: () => J.elL.clone().lerp(J.wrL, 0.5), t0: 15.21, t1: 16.0, n: 22, life: 0.9, rise: 1.0, spread: 0.08, size: 0.12, grow: 3, op: 0.55, col: '#f0e0dc', seed: 33 });
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hc.clone().lerp(J.wrL, 0.45);
  return { cam: [tg.clone().addScaledVector(f, 1.15).addScaledVector(right, -0.3).add(V3(0, 0, 0.02)), tg, 34], heat: 1 }; };   /* face and the glowing arm both in frame */
KDEF.s009c = { home: [KDROP, KDYAW], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.32, 0.22, 1.18] })], [0.32, add(DROOP, { hz: 0.8, LH: [0.68, 0.16, 1.4], poleL: [0.3, 0.9, 0.2] }), 'out'], [0.9, add(DROOP, { LH: [0.68, 0.16, 1.4], poleL: [0.3, 0.9, 0.2] })]], tl) };   /* upper arm out in front at shoulder height so the toffee forearm can hang from it */
SHOT.s009c = (t, tl) => { kUse('s009c'); GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter; TOFF = t2 => ss((t2 - 16.22) / 0.55);
  const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.85;
  EMIT.push({ at: () => (J._wr0 || J.wrL).clone().lerp(J.elL, 0.4), t0: 15.99, t1: 16.9, n: 20, life: 0.9, rise: 1.0, spread: 0.1, size: 0.14, grow: 3, op: 0.5, col: '#f0e0dc', seed: 35 });
  // the drip: a bright bead falls from the fingertips at 16.62, sizzles on the asphalt
  const d0 = 16.62, kd = t - d0; if (kd > 0) { const J0 = kJ(d0), p0 = KC.o.f1bL.position.clone(); const z = Math.max(GZ(p0.x, p0.y) + 0.01, p0.z - 4.9 * kd * kd); DIA.visible = false;
    BEAD.visible = kd < 0.8; BEAD.position.set(p0.x, p0.y, z); BEAD.scale.set(1, 1, z > GZ(p0.x, p0.y) + 0.02 ? 1.4 : 0.35); if (z <= GZ(p0.x, p0.y) + 0.02) EMIT.push({ at: () => BEAD.position.clone(), t0: d0 + 0.3, t1: d0 + 0.5, n: 6, life: 0.6, rise: 0.4, spread: 0.06, size: 0.08, grow: 3, op: 0.6, seed: 37 }); void J0; }
  const f = facing(J), left = V3(-f.y, f.x, 0), tg = J.hip.clone().add(V3(0, 0, 0.32)).addScaledVector(f, 0.25);
  return { cam: [tg.clone().addScaledVector(left, 1.85).addScaledVector(f, 1.45).add(V3(0, 0, 0.2)), tg, 30], heat: 1, toffee: 1 }; };   /* turned ~25 deg toward his face */
KDEF.s009d = { home: [KDROP, KDYAW], ground: true, pose: tl => add(DROOP, { hp: 0.2 + 0.02 * tl }) };
SHOT.s009d = (t, tl) => { kUse('s009d'); TOFF = () => 1; const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.85;
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hc.clone().add(V3(0, 0, -0.04));
  return { cam: [tg.clone().addScaledVector(f, 1.15 - 0.12 * tl).addScaledVector(right, 0.3).add(V3(0, 0, -0.18)), tg.clone().add(V3(0, 0, -0.08)), 45], heat: 1, toffee: 1,
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), TOFFEE, ...HEATS.map(h => h[1]), HEATT], () => FX.bokehBG(t2, { blur: 20, dark: 0.7 })),
    over: [t2 => { const k = t2 - 17.12; if (k < 0 || k > 0.3) return; const [x, y] = prj(kJ(t2).hc.clone().add(V3(0, 0, 0.17))); g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.globalAlpha = 1 - k / 0.3;
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 6); g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); g.lineTo(x + Math.cos(a) * (14 + 70 * k), y + Math.sin(a) * (14 + 70 * k) + 200 * k * k); g.stroke(); } g.restore(); }] }; };
// ---------------------------------------------------------------- s010-s011: thermal (the film's single use)
const KHOT = new Set(['uaL', 'faL', 'cuffL', 'glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL'].map(k => KC.o[k]));
const KALL = new Set([...KPARTS, ...Object.values(KC.o).filter(o => o && o.isObject3D)]), GALL = new Set(GIANT.all);   /* every Kirito mesh, not only the KPARTS list (his body rendered as background) */
function heatOf(m) { if (KHOT.has(m) || m === TOFFEE) return m === KC.o.uaL ? 0.5 : 0.66; if (KALL.has(m) || m.parent && KALL.has(m.parent)) return 0.3;   /* a readable cool-violet body, not a ghost on the background */ if (GALL.has(m)) return 1; if (m === HAMMER || HAMMER.children.includes(m)) return 0.2;
  if (m.material && m.material.isMeshBasicMaterial && m.material.color && m.material.color.r > 0.8 && m.material.color.g < 0.7) return 0.9; return 0.07; }
const KHULLS = []; scene.traverse(o => { if (o.isMesh && o.material && o.material.isShaderMaterial && o.material.side === THREE.BackSide && (KALL.has(o.parent) || KALL.has(o) || o.parent === TOFFEE)) KHULLS.push(o); });
function thermalRender(spot) { return t2 => { for (const s of STEAM) s.visible = false; if (TOWN_LIVE.rain) TOWN_LIVE.rain.visible = false; const hv = KHULLS.map(h => h.visible); KHULLS.forEach(h => { h.visible = false; });   /* his ink hulls, flattened to cold, covered his body */
    FX.thermal(heatOf, { spot, max: 1200, min: 0, seed: t2 }); KHULLS.forEach((h, i) => { h.visible = hv[i]; }); if (TOWN_LIVE.rain) TOWN_LIVE.rain.visible = true; }; }
KDEF.s010 = { home: [KDROP, KDYAW], ground: true, pose: tl => add(DROOP, { hp: 0.18 + 0.05 * Math.sin(tl * 1.3), hyw: 0.12 - 0.15 * ss((tl - 1.5) / 0.8), hx: 0.03 * Math.sin(tl * 0.9), roll: 0.04 * Math.sin(tl * 0.9), LH: [0.52, 0.2, 1.24 - 0.04 * ss(tl / 3)] }) };
SHOT.s010 = (t, tl) => { kUse('s010'); TOFF = () => 1; GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(V3(0, 0, 0.35)), arm = J.elL.clone().lerp(J.wrL, 0.6);
  return { cam: [tg.clone().addScaledVector(f, 3.0 - 0.45 * EASE.io(tl / 3.8)).addScaledVector(right, -1.4 + 0.3 * EASE.io(tl / 3.8)).add(V3(0, 0, 0.1)), tg.clone().add(V3(0, 0, 0.3)), 30 + 4 * EASE.io(tl / 3.8)], toffee: 1, noRain: true, noGrade: true,
    render: thermalRender(arm),
    over: [t2 => FX.odometer(t2, { t0: 17.8, dur: 1.0, value: 600, suffix: '°C', sep: ',', at: [W * 0.6, H * 0.6], anchor: arm, size: 100, hold: 2.25 })] }; };
KDEF.s011 = KDEF.s010;
SHOT.s011 = (t, tl) => { kUse('s011'); TOFF = () => 1; GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t), GJ = CK.rigC(GIANT, t), u = EASE.io(clamp((tl - 0.1) / 1.4, 0, 1));
  const tg = J.hip.clone().add(V3(0, 0, 0.5)).lerp(GJ.neck.clone().add(V3(0, 0, -2)), 0.62 * u);   /* tiny red Kirito stays in the bottom of frame for scale */
  return { cam: [V3(-3.2, 1.5, townZ(1.5) + 1.0), tg, 26 - 4 * u], toffee: 1, noRain: true, noGrade: true, render: thermalRender(J.wrL),
    over: [t2 => FX.odometer(t2, { t0: 21.62, dur: 1.1, value: 1200, from: 600, suffix: '°C', sep: ',', at: (() => { const [x, y] = prj(CK.rigC(GIANT, t2).neck); return [Math.min(x + 260, W - 640), Math.max(140, y)]; })(), size: 110, hold: 0.95 })] }; };
// ---------------------------------------------------------------- s012: the foot comes down, he rolls clear; the hand dives into the pocket; touch count: diamond
const KROLL = V3(-3.55, 19.4, townZ(19.4));
KDEF.s012a = { home: [KDROP, KDYAW], ground: true, pose: tl => { const k = ss((tl - 0.03) / 0.3); return add(DROOP, { hz: lerp(0.83, 0.5, k), lean: lerp(0.06, 0.4, k), air: 0.85 * k, LFa: [0.2, 0.12, -0.42], RFa: [0.15, -0.12, -0.4], hp: 0.1, RH: [0.25, -0.2, 0.9] }); } };
function rollXF(t) { const k = ss((t - 23.74) / 0.36), J0 = rig0('K', 23.72); const ax = V3(Math.cos(KDYAW), Math.sin(KDYAW), 0); const q = new THREE.Quaternion().setFromAxisAngle(ax, -2.6 * k);
  const piv = J0.hip.clone(); return { pivot: piv, q, off: KROLL.clone().sub(KDROP).setZ(0).multiplyScalar(k).add(V3(0, 0, -0.32 * Math.sin(Math.PI * k))) }; }
const gSlam = t => keyed0([[23.6, PK(gStand, { LF: [-0.3, -0.06], RF: [0, -G_SW], hx: -0.15, lean: 0.2 })], [23.92, PK(gStand, { LF: [0.6, -0.06], RF: [0, -G_SW], hx: 0.3, lean: 0.24, stepH: 0.06 }), 'in'], [30, PK(gStand, { LF: [0.6, -0.06], RF: [0, -G_SW], hx: 0.3, lean: 0.2 })]], t);
const GH12 = V3(-1.0, 19.7 + 0.6 * GS, townZ(19.7 + 0.3 * GS) - 0.4);
SHOT.s012a = (t, tl) => { kUse('s012a'); TOFF = () => 1; KGROUND = null; KXF = rollXF; GIANT_ON = true; GIANT.home = [GH12, -Math.PI / 2]; GIANT.keys = gSlam;
  const fp = V3(-2.0, 19.7, townZ(19.7)); if (t > 23.92) { EMIT.push({ at: () => fp.clone().add(V3(0, 0, 0.3)), t0: 23.92, t1: 24.1, n: 30, life: 1.4, rise: 2.4, spread: 2.2, size: 1.0, grow: 2, op: 0.45, col: '#f0dcd8', seed: 41 }); }
  ripples(t, fp, 23.93, 7);
  return { cam: [V3(-5.6, 13.0, townZ(13) + 0.35), V3(-2.6, 20.2, townZ(20) + 1.6), 20], toffee: 1, heat: 0.6, shake: t > 23.92 && t < 24.15 ? 0.08 : 0 }; };
KDEF.s012b = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.35, 0.3, 0.9], cL: 0.2, wfL: 0.6, hp: 0.25 })], [0.28, add(KNEEL, { LH: [0.13, 0.04, 0.86], cL: 0.5, wfL: 0.2, hp: 0.3, lean: 0.2 }), 'out']], tl) };
SHOT.s012b = (t, tl) => { kUse('s012b'); TOFF = t2 => 0.75; const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0), tg = J.hip.clone().add(ap(J.Mc, 0.14, 0.02, 0.12));
  HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.7;
  return { cam: [tg.clone().addScaledVector(f, 0.95).addScaledVector(left, 0.3).add(V3(0, 0, 0.32)), tg.clone().addScaledVector(left, 0.06).add(V3(0, 0, 0.08)), 30], toffee: 1, heat: 0.8,
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), TOFFEE, ...HEATS.map(h => h[1]), HEATT], () => FX.speedBG(t2, { dir: -0.6, dark: 0.45 })) }; };
const TC2 = { t0: 24.5, ticks: [0.12, 0.27, 0.44], pace: 'snap', color: 'purple', tint: '#f0fbff', r: 140 };
KDEF.s012c = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.24, 0.1, 1.2], cL: 0.5, wfL: 0.4, hp: 0.3, lean: 0.2 })], [0.25, add(KNEEL, { LH: [0.36, 0.12, 1.45], cL: 0.55, prL: -1.2, wfL: 0.2, hp: 0.32, lean: 0.18 }), 'out'],
  [0.49, add(KNEEL, { LH: [0.34, 0.12, 1.14], cL: 0.8, prL: -1.2, wfL: 0, hp: 0.32, lean: 0.18 })], [0.56, add(KNEEL, { LH: [0.36, 0.14, 1.2], cL: 0.95, prL: -1.0, wfL: 0, hp: 0.25, lean: 0.14 }), 'snap']], tl) };
SHOT.s012c = (t, tl) => { kUse('s012c'); TOFF = t2 => t2 < 24.93 ? 0.6 : 0.6 * (1 - ss((t2 - 24.93) / 0.07)); const J = kJ(t);
  HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = t < 24.94 ? 0.6 : 0.6 * (1 - ss((t - 24.94) / 0.12));
  const pal = () => { const o = KC.o.glL; return o.position.clone().addScaledVector(V3(0, 0, -1).applyQuaternion(o.quaternion), 0.035).addScaledVector(V3(1, 0, 0).applyQuaternion(o.quaternion), 0.02).add(V3(0, 0, 0.05)); };   /* the stone sits on top of the fingers, in view */
  const f = facing(J), left = V3(-f.y, f.x, 0); const tg = J.wrL.clone().lerp(J.hc, 0.2);
  return { cam: [tg.clone().addScaledVector(f, 0.85).addScaledVector(left, 0.55).add(V3(0, 0, 0.05)), tg, 36], toffee: 1, heat: t < 25.1 ? 1 : 0, dia: pal, diaK: 2.0,
    post: [t2 => { FX.touchCount(t2, Object.assign({ at: pal() }, TC2)); burst(t2, pal(), 24.94); }] }; };
// ---------------------------------------------------------------- s013-s014: he rises, a clear blazing figure; snap zoom on the faceted face
KDEF.s013 = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.3, 0.2, 1.1], cL: 0.95 })], [0.2, add(KNEEL, { LH: [0.3, 0.2, 1.1], cL: 0.95 })], [0.75, KA({ hz: 0.82, lean: 0.06, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.12, 0.3, 0.9], cL: 1, cR: 1, hp: -0.04 }), 'io']], tl) };
SHOT.s013 = (t, tl) => { kUse('s013'); const J = kJ(t); flecks(t, J.hip, 4.5, 1); const u = EASE.io(tl / 0.89), f = facing(J), right = V3(f.y, -f.x, 0);
  const base = KROLL.clone(); return { cam: [base.clone().addScaledVector(f, 3.4 - 0.4 * u).addScaledVector(right, 1.3).add(V3(0, 0, 0.3 + 1.3 * u)), base.clone().add(V3(0, 0, 0.9)), 24], noClear: true }; };   /* the crane stays under the awning line: at 2.7 m it hid him */
KDEF.s014 = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => KA({ hz: 0.82, lean: 0.06, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.12, 0.3, 0.9], cL: 1, cR: 1, hp: -0.06 }) };
SHOT.s014 = (t, tl) => { kUse('s014'); const J = kJ(t); flecks(t, J.hip, 4.5, 1); const f = facing(J), z = EASE.snap(clamp(tl / 0.1, 0, 1));
  return { cam: [J.hc.clone().addScaledVector(f, 2.6 - 1.85 * z).add(V3(0, 0, -0.04)), J.hc.clone(), 30 + 22 * z],
    over: [t2 => { const [x, y] = prj(kJ(t2).hc), r = rng(3); g.save(); g.fillStyle = 'rgba(230,245,255,0.9)'; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 80 + r() * 140, yy = y + Math.sin(a) * d + ((t2 * 120 + r() * 200) % 200); g.beginPath(); g.ellipse(x + Math.cos(a) * d, yy, 4, 7, 0, 0, 7); g.fill(); } g.restore(); }] }; };
// ---------------------------------------------------------------- s015: the fist (speed insert), top-down impact, cracks race across the chest
const KHIT = V3(-2.7, 16.6, townZ(16.6)), T_FIST = 27.13;
const GUARD = KA({ hz: 0.76, lean: 0.12, hp: -0.25, LF: [0.18, 0.17], RF: [-0.2, -0.15], LH: [0.28, -0.02, 1.36], RH: [0.26, 0.04, 1.3], cL: 1, cR: 1, poleL: [-0.5, 0.8, -0.2], poleR: [-0.5, -0.8, -0.2] });
const HITK = KA({ hz: 0.47, lean: 0.3, hp: 0.25, LF: [0.22, 0.2], RF: [-0.32, -0.16], LH: [0.26, 0.12, 0.98], RH: [0.26, -0.12, 0.95], cL: 0.9, cR: 0.9, poleL: [-0.5, 0.8, -0.2], poleR: [-0.5, -0.8, -0.2] });
const KFIST = t => keyed0([[26.6, GUARD], [T_FIST - 0.04, GUARD], [T_FIST, add(GUARD, { hz: 0.66, lean: -0.1 }), 'snap'], [T_FIST + 0.05, HITK, 'out'], [27.8, add(HITK, { hz: 0.58 })], [28.71, add(HITK, { hz: 0.62, lean: -0.15, hp: -0.15 }), 'io']], t);
KDEF.s015a = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, abs: true, pose: KFIST };
KDEF.s015b = KDEF.s015a; KDEF.s015c = KDEF.s015a;
const GH15 = V3(-1.2, KHIT.y + 9.5, townZ(KHIT.y + 9.5) - 0.4);
const gPunch0 = PK(gStand, { LF: [0.15, G_SW], RF: [-0.2, -G_SW], hz: 0.5, lean: 0.55, hp: 0.4, RH: [-0.25, -0.5, 1.4], RHc: CURL.fist, LH: [0.3, 0.45, 0.55] });
const gPunch1 = PK(gStand, { LF: [0.15, G_SW], RF: [-0.2, -G_SW], hz: 0.42, lean: 0.9, hp: 0.6, RH: [0.55, -0.12, 0.05], RHc: CURL.fist, LH: [0.3, 0.45, 0.35] });
const gPunch = t => keyed0([[26.3, gPunch0], [T_FIST - 0.07, gPunch0], [T_FIST, gPunch1, 'snap'], [27.8, gPunch1], [28.7, PK(gPunch1, { RH: [0.4, -0.3, 0.7], lean: 0.7, hz: 0.48 }), 'io']], t);
function fistOnChest(t) { if (t < T_FIST - 0.07) return; const J = kJ(Math.min(t, 27.8)), tgt = J.hip.clone().add(ap(J.Mc, 0.14, 0, 0.32)).add(V3(0, 1.95, 1.5));   /* lead: the knuckles land on his head, where the cracks appear */ const w = t < T_FIST ? ss((t - T_FIST + 0.07) / 0.07) : t < 27.8 ? 1 : 1 - ss((t - 27.8) / 0.5); fitGiant('R', t, tgt, w); }
const G_FIST = { R: GIANT.lumps.find(L => L.bn === 'fistR'), L: GIANT.lumps.find(L => L.bn === 'fistL') };
function fitGiant(sn, t, target, w = 1) { if (GIANT._hoffT !== t) GIANT.hoffV = {}; GIANT._hoffT = t;   /* engine 24a68e8: an offset only applies in the frame it was fitted in */ const acc = V3(); for (let i = 0; i < 3; i++) { GIANT.hoffV[sn] = acc.clone(); GIANT._c.clear(); CK.poseGiant(GIANT, t); acc.add(target.clone().sub(G_FIST[sn].m.position)); } GIANT.hoffV[sn] = acc.multiplyScalar(w); GIANT._c.clear(); }
SHOT.s015a = (t, tl) => { kUse('s015a'); GIANT_ON = true; GIANT.home = [GH15, -Math.PI / 2]; GIANT.keys = gPunch; GIANT.hoffV = {};
  const GJ = CK.rigC(GIANT, t), fist = GJ.wrR.clone(), d = GJ.wrR.clone().sub(GJ.elR).normalize(), side = V3(-d.y, d.x, 0).normalize();
  return { cam: [fist.clone().addScaledVector(side, 9).add(V3(0, 0, 1.5)).addScaledVector(d, -2), fist.clone().addScaledVector(d, 2), 26], k: false,
    render: t2 => FX.split(GIANT.lumps.filter(L => /R/.test(L.bn) && /fa|fist|fing/.test(L.bn)).map(L => L.m), () => FX.speedBG(t2, { dir: -0.9, dark: 0.5 })) }; };
SHOT.s015b = (t, tl) => { kUse('s015b'); GIANT_ON = true; GIANT.home = [GH15, -Math.PI / 2]; GIANT.keys = gPunch; GIANT.hoffV = {}; fistOnChest(t);
  const c = KHIT.clone().add(V3(0, 0, 0.1)), hitC = kJ(Math.min(t, 27.8)).hc.clone().add(V3(0, 0.15, 0.05)); if (t > T_FIST) { CRATER.visible = true; CRATER.position.set(c.x, c.y, GZ(c.x, c.y) + 0.015); CRATER.rotation.x = Math.atan(TOWN_SLOPE); CRATER.scale.setScalar(1);
    EMIT.push({ at: () => c.clone(), t0: T_FIST, t1: T_FIST + 0.2, n: 26, life: 1.3, rise: 1.5, spread: 3.0, size: 0.8, grow: 2, op: 0.45, col: '#f0e0dc', seed: 51 }); }
  ripples(t, c, T_FIST + 0.01, 9);
  const J = kJ(t), cp = J.hip.clone();
  return { cam: [cp.clone().add(V3(0.9, -1.6, 4.4)), cp.clone().add(V3(0, 0.75, 0.6)), 30], shake: t > T_FIST && t < T_FIST + 0.3 ? 0.25 * (1 - (t - T_FIST) / 0.3) : 0,
    post: [t2 => FX.swoosh(t2, { t0: T_FIST - 0.07, t1: T_FIST, life: 0.45, w: 120, path: s => { GIANT._c.clear(); return CK.rigC(GIANT, T_FIST - 0.07 + 0.07 * s).wrR.clone(); } }), t2 => FX.impactFrame(t2, { t0: T_FIST, at: hitC, flat: 1, shake: 30 }),
      t2 => shockRing(t2, hitC, T_FIST)] }; };
SHOT.s015c = (t, tl) => { kUse('s015c'); const J = kJ(t), cr = clamp((t - 27.85) / 0.75, 0, 1);
  EMIT.push({ at: () => J.hc.clone().add(ap(J.Mh, 0.2, 0, 0.05)), t0: 27.95, t1: 28.71, n: 12, life: 1.1, rise: 0.6, spread: 0.08, size: 0.08, grow: 4, op: 0.4, col: '#9a9aa4', seed: 55 });
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hc.clone().add(V3(0, 0, 0.05));   // the cracks run over his diamond face (skin), not the hoodie
  return { cam: [J.hc.clone().add(ap(J.Mh, 0.82 - 0.06 * tl, -0.16, 0.06)), J.hc.clone().add(ap(J.Mh, 0, 0, 0.04)), 38], crack: EASE.out(cr) }; };   /* square to the face whatever the head pitch: from above the features slid to the chin */
// ---------------------------------------------------------------- s016-s018: Bram's ghost taps the same crack; the crack catches fire; flames over the body
KDEF.s016 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => add(HITK, { hz: 0.74, lean: 0.24 + 0.04 * Math.sin(tl * 3.1), roll: 0.08 * Math.sin(tl * 2.3), hp: 0.3, LF: [0.2, 0.15], RF: [-0.36, -0.18], LH: [0.32, 0.3, 1.42], RH: [0.22, -0.5, 1.02], cL: 0.4, cR: 0.3 }) };   /* staggered: weight forward, a foot back, the glass hand to the cracked brow, the glove out for balance, swaying */
KDEF.s017 = KDEF.s016; KDEF.s018 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => { const fl = tl > 0.25 ? Math.sin((tl - 0.25) * 2 * Math.PI * 3.2) : 0;
  return KA({ hz: 0.8, lean: 0.02, hp: 0.12, hyw: 0.35, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.32, 0.36 + 0.06 * fl, 1.15 + 0.22 * fl], cL: 0.3, wfL: 0.4 * fl, RH: [0.15, -0.28, 0.85], idle: 0.5 }); } };
const BRAMP = P0({ lean: 0.1, hp: 0.05, LH: [0.06, 0.25, 0.74], RHc: CURL.grip, RHa: 0.1 });
function bramKeys(t) { return keyed0(CK.hammerKeys(BRAMP, [29.3], { hit: [0.42, -0.08, 1.02], up: [0.15, -0.24, 1.45] }), t); }
function ghostRender(t) { // normal render without Bram, then Bram alone (screen blend, warm, soft): a memory of chunk 5 over the same crack
  setVis(BRAM, false); gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  const keep = new Set([...BRAM.all, ...BHAM.children, BHAM, ...BRAM.skirts.map(s => s.mesh), BRAM.o.face]); const saved = []; const bg = scene.background, fog = scene.fog;
  for (const c of scene.children) { if (c.isLight) continue; saved.push([c, c.visible]); c.visible = keep.has(c); } setVis(BRAM, true); CK.pose(BRAM, t); { const w = 1 - ss(Math.abs(t - 29.3) / 0.18); if (w > 0) CK.fit(BRAM, 'R', t, crackWorld(kJ(t), 0, 0), () => BHAM.userData.face(), w); } BRAM.held.R.visible = true;
  scene.background = hex('#000000'); scene.fog = null; gl.render(scene, cam); scene.background = bg; scene.fog = fog; for (const [c, v] of saved) c.visible = v; setVis(BRAM, false);
  const a = Math.sin(Math.PI * clamp((t - 28.75) / 1.6, 0, 1)) ** 0.7;
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.75 * a; g.filter = 'sepia(1) saturate(2.2) hue-rotate(-12deg) brightness(1.25) blur(1.5px)'; g.drawImage(gl.domElement, 0, 0); g.restore(); }
SHOT.s016 = (t, tl) => { kUse('s016'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(ap(J.Mc, 0.1, 0, 0.34)), u = EASE.io(tl / 1.74);
  BRAM.home = [J.hip.clone().addScaledVector(f, -0.3).addScaledVector(right, 0.62).setZ(GZ(J.hip.x, J.hip.y)), Math.atan2(-right.y + 0.4 * f.y, -right.x + 0.4 * f.x)];   /* lead: the ghost just behind him, its hammer tap over his cracked head from the lens */ BRAM.keys = bramKeys;
  EMIT.push({ at: () => J.hc.clone().add(ap(J.Mh, 0.2, 0, 0.05)), t0: 28.7, t1: 30.5, n: 10, life: 1.2, rise: 0.6, spread: 0.08, size: 0.08, grow: 4, op: 0.4, col: '#9a9aa4', seed: 57 });
  return { cam: [tg.clone().addScaledVector(f, 2.1 - 0.7 * u).addScaledVector(right, 0.35).add(V3(0, 0, 0.2)), tg.clone().addScaledVector(right, 0.28).add(V3(0, 0, 0.12)), 30], crack: 1, render: ghostRender,
    post: [t2 => { const k = t2 - 29.3; if (k > 0 && k < 0.35) { const [x, y] = prj(crackWorld(kJ(t2), 0, 0)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - k / 0.35; FX.star4(g, x, y, 60 + 200 * k, '#ffe0b0'); g.restore(); } }] }; };
function crackFlames(J, u, t, step = 2) { const pts = []; CRACKS.forEach((c, i) => { const n = c.pts.length; for (let j = 0; j < n; j += step) { const v = j / (n - 1); if (v > u * (1.2 + c.lv * 0.4)) continue; pts.push([crackWorld(J, i, v).add(ap(J.Mc, 0.012, 0, 0)), 0.09 + 0.03 * Math.sin(i + j), i * 13 + j, (i + j) % 3 ? '#2f86ff' : '#9fd4ff']); } }); return pts; }
function bodyFlames(J, u, t) { const pts = []; const segs = [['elL', 'wrL', 5], ['elR', 'wrR', 5]];   // fire on skin only (hands/forearms); the hoodie and jeans don't burn   // none on the face (they read as a streak through it)
  let k = 0; for (const [a, b, n] of segs) for (let i = 0; i < n; i++) { k++; if ((k * 0.37) % 1 > u) continue; const v = (i + 0.5) / n, p = J[a].clone().lerp(J[b], v), r = rng(k * 7); p.add(V3((r() - 0.5) * 0.12, (r() - 0.5) * 0.12, (r() - 0.5) * 0.08)); pts.push([p, 0.26 + 0.12 * r(), k, k % 3 ? '#a8ccff' : '#ff9a40']); }
  return pts; }
SHOT.s017 = (t, tl) => { kUse('s017'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = crackWorld(J, 0, 0.3);
  const fu = clamp((t - 30.95) / 1.0, 0, 1), sm = clamp((t - 30.45) / 0.5, 0, 1);
  EMIT.push({ at: () => tg.clone(), t0: 30.45, t1: 32.75, n: 16, life: 1.0, rise: 0.35, spread: 0.06, size: 0.04 + 0.04 * sm, grow: 4, op: 0.35 + 0.2 * sm, col: '#8a8a96', seed: 61 });
  FLAMEL.intensity = 2 * fu; FLAMEL.position.copy(tg).addScaledVector(f, 0.15);
  return { cam: [tg.clone().addScaledVector(f, 0.62).addScaledVector(right, 0.12).add(V3(0, 0, 0.06)), tg, 42], crack: 1, flames: fu > 0 ? crackFlames(J, fu, t) : [] }; };
SHOT.s018 = (t, tl) => { kUse('s018'); const J = kJ(t), f = facing(J), tg = J.hip.clone().add(V3(0, 0, 0.35)), fu = clamp((t - 32.75) / 0.8, 0, 1);
  EMIT.push({ at: () => J.hip.clone().add(V3(0, 0, 0.4)), t0: 32.75, t1: 34.6, n: 22, life: 1.2, rise: 1.2, spread: 0.5, size: 0.4, grow: 2, op: 0.25, col: '#e8e0e8', seed: 63 });
  FLAMEL.intensity = 3; FLAMEL.color.set('#ffb070'); FLAMEL.position.copy(J.hip).addScaledVector(f, 0.4).add(V3(0, 0, 0.5));
  return { cam: [tg.clone().addScaledVector(f, 2.7).add(V3(0, 0, 0.12)), tg, 34], crack: 1, flames: [...crackFlames(J, 1, t, 3), ...bodyFlames(J, fu, t)] }; };
// ---------------------------------------------------------------- s019-s021: burning hands; the pull-out; what he left in the road
KDEF.s019 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => KA({ hz: 0.82, lean: 0.02, hp: 0.16, LF: [0.1, 0.14], RF: [-0.1, -0.14], LH: [0.5, 0.2, 1.38], RH: [0.5, -0.2, 1.36], cL: 0.3, cR: 0.3, prL: -2.4, prR: -2.4, wfL: 0.2, wfR: 0.2, hp: 0.12, poleL: [-0.4, 0.9, -0.3], poleR: [-0.4, -0.9, -0.3], idle: 0.6 }) };
SHOT.s019 = (t, tl) => { kUse('s019'); const J = kJ(t), f = facing(J), tg = J.hc.clone().add(V3(0, 0, -0.3));
  FLAMEL.intensity = 4; FLAMEL.position.copy(J.wrL.clone().lerp(J.wrR, 0.5)).addScaledVector(f, 0.05);
  const pts = []; for (const s of ['L', 'R']) for (let i = 0; i < 7; i++) { const r = rng(i + (s === 'L' ? 0 : 9)), p = J['wr' + s].clone().lerp(J['el' + s], -0.2 + 0.25 * r()).add(V3((r() - 0.5) * 0.1, (r() - 0.5) * 0.1, (r() - 0.3) * 0.06)); pts.push([p, 0.09 + 0.05 * r(), i * 3 + (s === 'L' ? 1 : 2)]); }
  return { cam: [tg.clone().addScaledVector(f, 1.6 - 0.1 * tl).add(V3(0, 0, 0.05)), tg, 38], crack: 1, flames: [...pts, ...bodyFlames(J, 0.6, t)],
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), ...CRACK_MESH, ...FLAMES], () => FX.bokehBG(t2, { blur: 22, dark: 0.7 })) }; };
const KSTAG = V3(-1.6, 14.6, townZ(14.6));
KDEF.s020 = { home: [KSTAG, -Math.PI / 2 + 0.15], ground: true, pose: tl => { const w = kWalk(tl, { v: 1.2, Tc: 1.1, lift: 0.06 }); return add(w, { lean: 0.15, hp: 0.25, roll: 0.12 * Math.sin(tl * 2.6), LH: [0.2, 0.3, 1.0], cL: 0.3, RH: [0.15, -0.3, 0.95] }); } };
const gFollow = t => { const k = (t - 35.95) / 1.3; return keyed0(CK.walkKeys(35.6, 0, 3, { L: 0.5, T: 1.0, sw: G_SW, base: gStand, lift: 0.06 }), t); };
SHOT.s020 = (t, tl) => { kUse('s020'); GIANT_ON = true; GIANT.home = [V3(-0.6, KSTAG.y + 11, townZ(KSTAG.y + 11) - 0.4), -Math.PI / 2]; GIANT.keys = gFollow;
  const J = kJ(t), u = EASE.io(tl / 1.3), c = J.hip.clone(); return { noClear: true, cam: [c.clone().add(V3(0.4, -5 - 5 * u, 12 + 14 * u)), c.clone().add(V3(0, 4.5 + 2 * u, 0)), 28], flames: bodyFlames(J, 1, t), crack: 1 }; };   /* the path is clear of the giant; the auto-clear snapped onto its foot round the target */
const DRIPP = V3(-1.7, 17.4, 0), SPLP = V3(-2.4, 18.5, 0), FOOTP = V3(-1.6, 21.8, 0);
SHOT.s021 = (t, tl) => { const u = EASE.io(tl / 2.16); DRIP.visible = true; DRIP.scale.set(0.85, 0.55, 0.55); DRIP.position.set(DRIPP.x, DRIPP.y, GZ(DRIPP.x, DRIPP.y) + 0.005); DRIP.rotation.set(Math.atan(TOWN_SLOPE), 0, 0.7);
  SPLINT.visible = true; SPLINT.position.set(SPLP.x, SPLP.y, GZ(SPLP.x, SPLP.y) + 0.03); SPLINT.rotation.set(0.2, 0.1, 0.5);
  FOOTPRINT.visible = true; FOOTPRINT.position.set(FOOTP.x, FOOTP.y, GZ(FOOTP.x, FOOTP.y) + 0.01); FOOTPRINT.rotation.x = Math.atan(TOWN_SLOPE); FOOTPRINT.scale.set(1.8, 2.6, 1); FOOTPRINT.material.opacity = 0.32 + 0.08 * Math.sin(t * 5);
  const fo = clamp((t - 38.3) / 0.6, 0, 1), sp = SPLINT.position.clone();
  EMIT.push({ at: () => sp.clone(), t0: 37.25, t1: 39.41, n: 12, life: 1.2, rise: 0.5, spread: 0.03, size: 0.04, grow: 4, op: 0.3 + 0.3 * fo, col: '#8a8a96', seed: 71 });
  EMIT.push({ at: () => DRIP.position.clone(), t0: 37.25, t1: 39.41, n: 8, life: 1.0, rise: 0.25, spread: 0.1, size: 0.06, grow: 3, op: 0.25, col: '#e0d8d8', seed: 73 });
  const fl = fo < 1 ? [[sp.clone().add(V3(0, 0, 0.02)), 0.09 * (1 - fo), 3], [sp.clone().add(V3(0.04, 0.02, 0.02)), 0.06 * (1 - fo), 5]] : [];
  const p = DRIPP.clone().lerp(SPLP, u); p.z = GZ(p.x, p.y);
  const q = p.clone().add(V3(0.22, -0.85, 0.0)); q.z = GZ(q.x, q.y) + 0.13; return { k: false, cam: [q, p.clone().add(V3(-0.05, 0.6, 0.06)), 28], flames: fl }; };
// ---------------------------------------------------------------- s022-s023: the bridge: Lilia reaches down, "One, two, three"
let BR = { k: V3(), l: V3() };   // filled at load: Kirito's spot at the foot of the bridge, Lilia on the deck
KDEF.s022 = { home: [V3(), 0], ground: false, pose: tl => keyed0([[0, KA({ hz: 0.95, lean: 0.4, hp: 0.1, LF: [-0.2, 0.15], RF: [-0.3, -0.12], LH: [0.3, 0.4, 1.2], RH: [0.3, -0.4, 1.15], air: 0.8, LFa: [0.1, 0.12, -0.6], RFa: [-0.1, -0.12, -0.55] })], [0.12, KA({ hz: 0.42, lean: 0.55, hp: 0.25, LF: [0.25, 0.16], RF: [-0.25, -0.13], LH: [0.32, 0.3, 0.5], RH: [0.3, -0.3, 0.48] }), 'in'],
  [0.45, KA({ hz: 0.55, lean: 0.1, hp: -0.3, LF: [0.25, 0.15], RF: [-0.25, -0.12], LH: [0.2, 0.25, 0.8], RH: [0.15, -0.3, 0.6] }), 'out'],
  [1.0, KA({ hz: 0.8, lean: -0.05, hp: -0.6, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.0], cL: 0.4, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2] }), 'io'], [1.4, KA({ hz: 0.8, lean: -0.05, hp: -0.62, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.02], cL: 0.55, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2] })]], tl) };
KDEF.s023 = { home: [V3(), 0], ground: false, pose: tl => KA({ hz: 0.8, lean: -0.05, hp: -0.62, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.02], cL: 0.55, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2], idle: 0.4 }) };
const LLEAN = P0({ hz: 0.74, lean: 1.2, hp: 0.45, LF: [-0.08, 0.12], RF: [-0.16, -0.12], LH: [0.42, 0.3, 1.02], RH: [0.2, -0.2, 0.9], poleL: [-0.3, 0.8, -0.3] });
const LREACH = PK(LLEAN, { RH: [0.72, -0.05, 0.42], RHc: CURL.grip, poleR: [-0.4, -0.6, -0.3] });
function lilBridge(t) { return keyed0([[39.41, PK(LLEAN, { RH: [0.25, -0.12, 1.45], RHc: CURL.grip, lean: 0.8, hp: 0.1 })], [39.62, PK(LLEAN, { RH: [0.28, -0.08, 1.48], lean: 0.8, hp: 0.05, hyw: 0.3 })], [39.8, PK(LLEAN, { RH: [0.35, -0.2, 1.2], lean: 0.9 }), 'out'],
  [40.3, LREACH, 'io'], [43.3, PK(LREACH, { hp: 0.4 })]], t); }
SHOT.s022 = (t, tl) => { kUse('s022'); HOME.K = [BR.k.clone(), BR.kyaw]; LIL_ON = true; LIL.home = [BR.l.clone(), BR.lyaw]; LIL.keys = lilBridge; LIL.gl.R.on = t2 => t2 < 39.66 ? 1 : 0;
  LIL.face = [[[0, 'normal, frown, shout'], [39.5, 'normal, frown, grim', 0.1], [39.85, 'normal, frown, shout', 0.08], [40.3, 'normal, frown, dash', 0.2]], [40.1], [[39.5, 0.4, -0.8], [40.0, 0.2, -0.9]]];
  if (t > 40.25) CK.fit(LIL, 'R', t, KC.o.glL.position.clone().lerp(rig('K', t).wrL, 0.12), CK.palmAt(LIL, 'R'), ss((t - 40.25) / 0.3));
  const P2 = BR.k.clone(); KGROUND = () => BR.k.z; PUDDLE.visible = true; PUDDLE.position.set(P2.x - 0.35, P2.y, P2.z + 0.012); PUDDLE.scale.set(0.8, 1.2, 1);
  EMIT.push({ at: () => P2.clone().add(V3(0, 0, 0.2)), t0: 39.41, t1: 39.85, n: 46, life: 1.5, rise: 2.2, spread: 1.1, size: 0.8, grow: 2.4, op: 0.7, col: '#f2ecec', seed: 81 });   /* a big hiss of steam swallows the flames as he lands in the puddle */
  const fl = t < 39.6 ? bodyFlames(kJ(t), 1 - (t - 39.41) / 0.19, t) : [];
  return { cam: [P2.clone().add(BR.camOff.clone().multiplyScalar(0.82)), P2.clone().add(V3(0.2, 0, 1.3)).lerp(BR.l.clone().add(V3(0, 0, 0.9)), 0.5), 22], crack: 1, flames: fl }; };
const TC3 = { t0: 40.75, ticks: [0.08, 0.95, 1.92], color: 'yellow', tint: '#ffe8a0', r: 170 };
SHOT.s023 = (t, tl) => { kUse('s023'); HOME.K = [BR.k.clone(), BR.kyaw]; KGROUND = () => BR.k.z; LIL_ON = true; LIL.home = [BR.l.clone(), BR.lyaw]; LIL.keys = lilBridge; LIL.gl.R.on = 0;
  LIL.face = [[[0, 'normal, frown, dash']], [], []];
  CK.fit(LIL, 'R', t, KC.o.glL.position.clone().lerp(rig('K', t).wrL, 0.12), CK.palmAt(LIL, 'R'), 1);
  const J = kJ(t), hp = KC.o.glL.position.clone().lerp(J.wrL, 0.5);
  FLAMEL.intensity = 3.5; FLAMEL.color.set('#ffe2b0'); FLAMEL.position.copy(hp).add(V3(-0.05, -0.35, -0.1));   /* warm key on the two cuffs: her yellow sleeve into her hand, his purple cuff into his */
  return { krim: 2.5, cam: [hp.clone().add(V3(-0.06, -0.42, -0.3)), hp.clone().add(V3(0.02, 0.02, 0.02)), 40],   /* tighter: the clasp fills the frame, the heads out of it */ crack: t < 42.7 ? 1 : 0,
    post: [t2 => FX.touchCount(t2, Object.assign({ at: hp }, TC3))] }; };

// ================================================================ the crowd's extras: a child on a man's shoulders, a dog under an arm, a suitcase dragged
const MAN = RUN[2], WOMAN = RUN[5], DRAG = RUN[7];
MAN.keys = (k0 => t => PK(k0(t), { LH: [0.02, 0.17, 1.62], RH: [0.02, -0.17, 1.62], LHc: CURL.grip, RHc: CURL.grip, poleL: [-0.3, 1, 0.2], poleR: [-0.3, -1, 0.2], lean: 0.12, twist: 0 }))(MAN.keys);
WOMAN.keys = (k0 => t => PK(k0(t), { LH: [0.22, 0.05, 1.08], LHc: CURL.hold, poleL: [-0.4, 0.9, -0.4] }))(WOMAN.keys);
DRAG.keys = (k0 => t => PK(k0(t), { RH: [-0.32, -0.24, 0.62], RHc: CURL.grip, lean: 0.18 }))(DRAG.keys);
RIDER.keys = [[0, P0({ hz: 0.5, LH: [0.15, 0.2, 0.95], RH: [0.15, -0.2, 0.95], air: 1, LFa: [0.25, 0.14, -0.22], RFa: [0.25, -0.14, -0.22], LHc: CURL.grip, RHc: CURL.grip })]];
function crowdExtras(t) {
  const on = !!CROWD_ON && MAN.all[0].visible; setVis(RIDER, on); DOG.visible = on && WOMAN.all[0].visible; CASE.visible = on && DRAG.all[0].visible;
  if (on) { const J = CK.rigC(MAN, t), f = ap(J.Mc, 1, 0, 0); RIDER.home = [J.neck.clone().add(V3(0, 0, -0.12)).addScaledVector(f, -0.05), Math.atan2(f.y, f.x)]; RIDER._c.clear(); CK.pose(RIDER, t); }
  if (DOG.visible) { const J = CK.rigC(WOMAN, t); DOG.position.copy(J.hip).add(ap(J.Mc, 0.16, 0.12, 0.36)); DOG.quaternion.setFromRotationMatrix(mul(J.Mc, Rz(0.3))); }
  if (CASE.visible) { const J = CK.rigC(DRAG, t), f = ap(J.Y, 1, 0, 0), w = J.wrR; CASE.position.set(w.x, w.y, 0).addScaledVector(f, -0.55); CASE.position.z = GZ(CASE.position.x, CASE.position.y) + Math.abs(Math.sin(t * 14)) * 0.03;
    CASE.quaternion.setFromRotationMatrix(mul(Rz(Math.atan2(f.y, f.x)), Ry(-0.55))); }
}
// per-shot crowd filter: lanes that do not cross the two of them in s002 / s003
const LANE_OK = { s001: ch => Math.abs(ch.rs.x - 0.7) > 0.9, s002: ch => ch.rs.x > 1.3, s003: ch => ch.rs.x > 2.3 || ch.rs.x < -1.7 };
const crowdHome0 = crowdHome;

// ================================================================ load-time fits
// 1. the index fingertip flat on the lamp post (s004): move the hand target until the tip sits on the post's skin facing Kirito
{ kUse('s004'); const tk = 7.2; const surf = (p) => { const d = V3(p.x - POST.x, p.y - POST.y, 0); const L = d.length() || 1; return V3(POST.x + d.x / L * 0.072, POST.y + d.y / L * 0.072, p.z); };
  const fb = KC.o.f1bL.geometry; fb.computeBoundingBox();   // the drawn fingertip: the end of the last index bone farther from the palm
  for (let it = 0; it < 8; it++) { cache.clear(); poseChar(KC, tk); const o = KC.o, zq = V3(0, 0, 1).applyQuaternion(o.f1bL.quaternion), sz = o.f1bL.scale.z, eA = o.f1bL.position.clone().addScaledVector(zq, fb.boundingBox.max.z * sz), eB = o.f1bL.position.clone().addScaledVector(zq, fb.boundingBox.min.z * sz);
    const tip = eA.distanceTo(o.glL.position) > eB.distanceTo(o.glL.position) ? eA : eB, fdir = tip.clone().sub(o.glL.position).normalize();
    /* the finger must point INTO the post: the tip goes where the finger's own line meets the post skin (nearest-point fitting slid it along the face and past the edge) */
    const fh = fdir.clone().setZ(0).normalize(), want = V3(POST.x - fh.x * 0.075, POST.y - fh.y * 0.075, POST.z + 1.22), dd = want.sub(tip); TOUCH.LH = [TOUCH.LH[0] + (dd.x * Math.cos(KPYAW) + dd.y * Math.sin(KPYAW)), TOUCH.LH[1] + (-dd.x * Math.sin(KPYAW) + dd.y * Math.cos(KPYAW)), TOUCH.LH[2] + dd.z];
    if (it === 7) { CONTACT = surf(tip); console.log('post fit err', dd.length().toFixed(4)); } } }
// 2. the ram: ray from Kirito's lane at shoulder height into the giant's right shin; contact point, his hip x at the hit, the run clock
{ GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam; poseGiantAt(T_RAM);
  const from = V3(-2.1, 33, townZ(33) + 1.34), hit = shinHit(from, V3(0, 1, TOWN_SLOPE).normalize()) || V3(-2.1, 40, townZ(40) + 1.3);
  RAM.contact = hit.clone(); RAM.x = hit.y - 0.38 - 26.0; console.log('ram contact', hit.x.toFixed(2), hit.y.toFixed(2), hit.z.toFixed(2), 'run x', RAM.x.toFixed(2));
  // the run reaches the hit at T_RAM: hx(t) = v (t - RUN_T0)  ->  RUN_T0 = T_RAM - (RAM.x - 0.1) / v
  RUN_T0 = T_RAM - (RAM.x - 0.1) / RUNO.v;
  // the shoulder itself must land on the shin (critic: 'no contact', it stopped 0.37 m short): cast again from the posed left shoulder, move the run x until the deltoid touches
  kUse('s007'); for (let it = 0; it < 5; it++) { cache.clear(); const sh = rig('K', T_RAM + 0.05).shL, h2 = shinHit(V3(sh.x, 33, sh.z + (33 - sh.y) * TOWN_SLOPE), V3(0, 1, TOWN_SLOPE).normalize());
    if (!h2) break; const hc = rig('K', T_RAM + 0.05).hc, hh = shinHit(V3(hc.x, 33, hc.z + (33 - hc.y) * TOWN_SLOPE), V3(0, 1, TOWN_SLOPE).normalize());
    const dy = Math.min(h2.y - 0.075 - sh.y, hh ? hh.y - 0.24 - hc.y : 9);   /* the head must stay outside the overhanging knee */ RAM.x += dy; RAM.contact = sh.clone().add(V3(0, Math.min(h2.y - sh.y, 0.12), 0));   /* chips and impact on his leading shoulder (rolled up into the foot's bulge) */ RUN_T0 = T_RAM - (RAM.x - 0.1) / RUNO.v; if (it === 4) console.log('ram shoulder gap', dy.toFixed(3), 'shoulder to shin', (h2.y - sh.y).toFixed(3)); }
  console.log('run clock', RUN_T0.toFixed(3)); }
// 3. the shin ride: Kirito's frame at the hold end, relative to the shin
{ GIANT.keys = gStep; RIDE0 = shinFrame(12.62); }
// 4. the bridge: Kirito at the south foot of the bridge (west side, under the parapet), Lilia on the deck leaning over
{ const ky = -21.3, kx = -4.02; BR.k = V3(kx, ky, 4.23); BR.kyaw = 0.12; BR.l = V3(-3.3, ky + 0.06, RIVER_DECK); BR.lyaw = Math.PI;
  // a stone apron at the foot of the spandrel wall: a flat ledge he lands on, a rain pool on it
  const ap2 = box(2.0, 2.8, 1.4, toon('#8a8478', '#3a3630', { rim: '#ffc8a0', rimAmt: 0.6, mid: '#625c52' }), [kx - 0.55, ky, 4.23 - 0.7], 0.01); RIVER_OBJS.push(ap2); ap2.visible = false;
  BR.camOff = V3(-2.3, 1.35, -0.1); console.log('bridge: kirito ground', BR.k.z.toFixed(2), 'deck', RIVER_DECK, 'drop', (RIVER_DECK + 1.05 - BR.k.z).toFixed(2)); }
CK.qa([[LIL, 0, 6.79], [GIANT, 8.89, 14.49]]);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
