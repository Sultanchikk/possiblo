// lm09 "Kiss Cam" (loyalty_meter chunk 9, the climax), built from lm01 (same gym, crowd, feed). Times from LM_TL['9'].
//#include scenes/data/lm_tl.js
// (lm01 header follows) One scene for the whole chunk; scene files of this film are lmNN.js
// (the cNN.js files belong to absorb_touch). No shot table for this film (user 2026-12-11: animate straight from the script);
// the shots below follow film/loyalty_meter/script.md chunk 1 line by line, cut on the narrator's phrases (lines/timing.json).
// Audio plan (film time): n01 [0, 10.009] at 0.3; crowd_01 at 10.45; n01 [10.009, 28.08] at 13.7. DUR 32.2.
DUR = LM_TL['9'].dur; SMEAR_MIN = 9;
K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFSoftShadowMap;

//#include lib/life.js
LIFE.segs = LM_TL['9'].segs; POSE_LIFE = lifeK;
//#include scenes/data/lm_lips.js
const lipsFor = who => LM_TL['9'].segs.filter(sg => sg[5] === who && LM_LIPS[sg[1].replace('.mp3', '')]).map(sg => ({ t0: sg[0], fps: 30, mouth: LM_LIPS[sg[1].replace('.mp3', '')].slice(Math.round(sg[2] * 30), Math.round(sg[3] * 30)) }));
{ const KL = lipsFor('kirito'), MAP = { mm: 'line', eh: 'teeth', ah: 'o', o: 'o', oo: 'o' }; K_LIPS = t => { const L = KL.find(l => t >= l.t0 && t < l.t0 + l.mouth.length / 30); return L ? MAP[L.mouth[Math.floor((t - L.t0) * 30)]] : null; }; }
// ================================================================ sets
const GRP = {}, LOOKS = {};
async function loadSet(name, fn) { const before = new Set(scene.children); const api = await fn(); GRP[name] = scene.children.filter(c => !before.has(c));
  LOOKS[name] = { bg: scene.background && scene.background.clone ? scene.background.clone() : scene.background, fog: scene.fog ? scene.fog.clone() : null }; return api; }
const GY = await loadSet('gym', async () => {
//#include sets/gym.js
  GYM.hole(-2.1, 2.1, 6, 9, 1);
  gymBuild();
  return GYM;
});
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
function setLook(name) { const L = LOOKS[name]; scene.background = L.bg; scene.fog = L.fog ? L.fog.clone() : null; }

// ================================================================ cast: Kirito and Mira in row nine (tier 8), neighbours around them
const ROW = 8, S_N = 1, FWD = V3(0, -1, 0);
const rigHome = (i, x, s = 1) => { const hipY = s * (GY.Y0 + (i + 1) * GY.TIER + 0.12); return [V3(x, hipY - s * 0.04, (i + 1) * GY.RISE), s > 0 ? -Math.PI / 2 : Math.PI / 2]; };
const KC = makeChar('K'); GRP.K = Object.values(KC.o).filter(m => m && m.isObject3D);
EMO.calm.mouth = 'flat';
EMO.shy = { lid: 0.15, tilt: -0.15, lidB: 0.12, open: 1, pup: 1, lx: 0.3, ly: 0, by: 0.112, bin: 0.008, bout: 0.0, arch: 0.01, mouth: 'smile' };
EMO.stare = { lid: 0.12, tilt: -0.2, lidB: 0.02, open: 1.08, pup: 0.75, lx: 0, ly: 0, by: 0.118, bin: 0.018, bout: -0.006, arch: 0.01, mouth: 'flat' };
EMO.talk = { lid: 0.2, tilt: 0, lidB: 0.04, open: 1, pup: 1, lx: 0, ly: 0, by: 0.105, bin: 0, bout: 0, arch: 0.008, mouth: 'o' };
EMO.soft = { lid: 0.18, tilt: -0.2, lidB: 0.04, open: 1.02, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.012, bout: -0.004, arch: 0.01, mouth: 'smile' };
EMO.lost = { lid: 0.3, tilt: -0.5, lidB: 0.06, open: 1.0, pup: 0.85, lx: 0, ly: 0, by: 0.108, bin: 0.026, bout: -0.012, arch: 0.004, mouth: 'down' };
const K_HOME = rigHome(ROW, -0.36), M_HOME = rigHome(ROW, 0.36);
// a seated pose (feet on the tier below, hips on the seat edge); hyw = head yaw (+ = to his left = toward +x for people facing -y)
const SITK = P({ cL: 0.4, cR: 0.4, hz: 0.55, hx: -0.04, lean: 0.06, twist: 0, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
const SITP = (kw = {}) => P0(Object.assign({ hz: 0.55, hx: -0.04, lean: 0.06, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], LHc: CURL.relax, RHc: CURL.relax }, kw));
// ================================================================ ACTING (user 2026-12-11: "чтобы я чувствовал каждое слово"); pattern: lm10 ACT. Life layer off for the two of them: every beat is hand-keyed.
// Kirito: shy when she grabs his hand; watches her laugh ("You came"); turns to her just as she slaps the phone down; flinches at 77/64; frozen under the chant;
// under the red 64 he closes his eyes, breathes, lets the screen go, turns his back on it, covers her hand, and says the line only to her;
// on "burning up there" a small backhand toss over his shoulder without looking; then he never looks back.
const MS = kw => SITP(Object.assign({ life: 0 }, kw));
const KS = kw => add(SITK, Object.assign({ life: 0 }, kw));
const hh = (t, a = 1) => V3(0.006 * Math.sin(t * 1.3), 0.006 * Math.sin(t * 1.7 + 1), 0.005 * Math.sin(t * 2.1 + 2)).multiplyScalar(a);
const actCam = (pos, tgt, lens, t) => look(pos.add(hh(t)), tgt.add(hh(t + 7, 0.6)), lens);
const KHOLD = { LH: [0.34, 0.37, 0.99], cL: 0.3 }, KG = { cL: 0.8, cR: 0.8 };   // his left hand on hers (the hands meet between them); fists on the knees
const KTURN = { hyw: 0.95, twist: 0.55, lean: 0.24, hx: 0.06, ...KHOLD };
KEYS.K = [[0, KS({ hp: -0.14, hyw: 0.1 })], [1.0, KS({ hp: -0.16, hyw: 0.08 }), 'io'],
  [1.8, KS({ hp: -0.06, hyw: 0.35, shrug: 0.35, ...KHOLD }), 'out'], [2.3, KS({ hp: -0.02, hyw: 0.3, shrug: 0.3, ...KHOLD }), 'io'], [2.8, KS({ hp: -0.1, hyw: 0.12, shrug: 0.12, ...KHOLD }), 'io'],
  [3.55, KS({ hp: -0.02, hyw: 0.55, ...KHOLD }), 'io'], [4.0, KS({ hp: 0.0, hyw: 0.55, shrug: 0.2, ...KHOLD }), 'io'], [4.5, KS({ hp: 0.02, hyw: 0.56, shrug: -0.05, ...KHOLD }), 'io'],
  [5.3, KS({ hp: 0.0, hyw: 0.62, hr: -0.08, ...KHOLD }), 'io'], [6.5, KS({ hp: -0.04, hyw: 0.45, hr: -0.06, ...KHOLD }), 'io'], [7.5, KS({ hp: -0.12, hyw: 0.15, ...KHOLD }), 'io'],
  [8.2, KS({ hp: -0.13, hyw: 0.13, ...KHOLD }), 'io'], [8.75, KS({ hp: -0.13, hyw: 0.12 }), 'io'], [9.5, KS({ hp: -0.15, hyw: 0.06, shrug: 0.18 }), 'io'], [10.0, KS({ hp: -0.14, hyw: 0.08, shrug: 0.0 }), 'io'], [11.2, KS({ hp: -0.16, hyw: 0.12 }), 'io'], [12.6, KS({ hp: -0.13, hyw: 0.1 }), 'io'],
  [13.15, KS({ hp: -0.02, hyw: 0.52, twist: 0.08 }), 'io'], [13.9, KS({ hp: 0.0, hyw: 0.55, twist: 0.08, hr: -0.05 }), 'io'], [14.3, KS({ hp: 0.06, hyw: 0.54, twist: 0.08 }), 'io'], [14.6, KS({ hp: 0.0, hyw: 0.53, twist: 0.08 }), 'io'],
  [15.3, KS({ hp: -0.13, hyw: 0.12 }), 'io'], [16.6, KS({ hp: -0.15, hyw: 0.06 }), 'io'], [17.9, KS({ hp: -0.14, hyw: 0.14 }), 'io'], [19.2, KS({ hp: -0.16, hyw: 0.08 }), 'io'], [20.5, KS({ hp: -0.15, hyw: 0.1 }), 'io'],
  [20.95, KS({ hp: -0.18, hyw: 0.02, lean: 0.1 }), 'io'], [21.3, KS({ hp: -0.2, hyw: 0.0, lean: 0.02, shrug: 0.3, ...KG }), 'out'], [21.7, KS({ hp: -0.22, hyw: 0.0, lean: -0.03, shrug: 0.45, ...KG }), 'out'],
  [22.25, KS({ hp: -0.2, lean: -0.02, shrug: 0.4, ...KG }), 'out'], [23.5, KS({ hp: -0.22, hyw: 0.03, lean: -0.03, shrug: 0.45, ...KG }), 'out'], [25.0, KS({ hp: -0.2, hyw: -0.02, lean: -0.02, shrug: 0.42, ...KG }), 'out'],
  [26.5, KS({ hp: -0.27, hyw: -0.03, lean: -0.03, shrug: 0.5, ...KG }), 'io'], [28.4, KS({ hp: -0.2, hyw: -0.03, lean: -0.01, shrug: 0.42, ...KG }), 'io'], [29.6, KS({ hp: -0.27, hyw: -0.05, shrug: 0.45, ...KG }), 'io'],
  [30.55, KS({ hp: -0.25, hyw: -0.05, shrug: 0.45, ...KG }), 'io'], [30.8, KS({ hp: -0.29, hyw: -0.05, shrug: 0.48, ...KG }), 'io'], [31.4, KS({ hp: -0.31, hyw: -0.05, shrug: 0.45, ...KG }), 'io'],
  [32.0, KS({ hp: -0.27, hyw: -0.04, lean: -0.03, shrug: 0.62, ...KG }), 'io'], [32.45, KS({ hp: -0.06, hyw: 0.02, lean: 0.04, shrug: -0.12 }), 'io'], [32.75, KS({ hp: -0.02, hyw: 0.3, lean: 0.06, shrug: -0.1 }), 'io'],
  [33.25, KS({ hp: 0.02, hyw: 0.85, twist: 0.3, lean: 0.14, hx: 0.03, LH: [0.3, 0.3, 1.08], cL: 0.25 }), 'io'], [33.6, KS({ hp: 0.03, ...KTURN, LH: [0.35, 0.37, 1.07], _ap: 1 }), 'io'], [33.8, KS({ hp: 0.04, ...KTURN }), 'out'], [34.15, KS({ hp: 0.03, ...KTURN, lean: 0.26 }), 'io'],
  [34.5, KS({ hp: 0.04, ...KTURN, hyw: 1.02 }), 'io'], [34.8, KS({ hp: 0.05, ...KTURN, hyw: 0.88 }), 'io'], [35.1, KS({ hp: 0.06, ...KTURN, hyw: 0.96, lean: 0.28 }), 'io'],
  [35.4, KS({ hp: 0.04, ...KTURN, lean: 0.28, RH: [0.32, -0.1, 1.22], cR: 0.45 }), 'io'], [35.75, KS({ hp: 0.0, ...KTURN, lean: 0.27, RH: [0.14, -0.3, 1.4], cR: 0.15 }), 'out'],
  [36.2, KS({ hp: 0.05, ...KTURN, lean: 0.27, RH: [0.26, -0.2, 0.97], cR: 0.4 }), 'io'], [36.6, KS({ hp: 0.08, ...KTURN, lean: 0.26, cL: 0.75 }), 'io'],
  [37.6, KS({ hp: 0.06, hr: 0.06, ...KTURN, cL: 0.75 }), 'io'], [38.8, KS({ hp: 0.09, hr: 0.08, ...KTURN, cL: 0.7 }), 'io'], [40.0, KS({ hp: 0.05, hr: 0.1, ...KTURN, hyw: 0.92, cL: 0.75 }), 'io'],
  [41.3, KS({ hp: 0.08, hr: 0.06, ...KTURN, hyw: 0.97, cL: 0.75 }), 'io'], [42.6, KS({ hp: 0.04, hr: 0.09, ...KTURN, cL: 0.72 }), 'io'], [43.9, KS({ hp: 0.1, hr: 0.05, ...KTURN, hyw: 0.93, cL: 0.75 }), 'io'],
  [45.1, KS({ hp: 0.06, hr: 0.08, ...KTURN, cL: 0.75 }), 'io'], [46.3, KS({ hp: 0.04, hr: 0.1, ...KTURN, hyw: 0.97, cL: 0.75 }), 'io'], [47.6, KS({ hp: 0.07, hr: 0.06, ...KTURN, cL: 0.72 }), 'io'],
  [48.9, KS({ hp: 0.03, hr: 0.09, ...KTURN, hyw: 0.93, cL: 0.75 }), 'io'], [50.2, KS({ hp: 0.07, hr: 0.05, ...KTURN, cL: 0.75 }), 'io'], [51.5, KS({ hp: 0.04, hr: 0.11, ...KTURN, hyw: 0.98, cL: 0.75 }), 'io'],
  [52.8, KS({ hp: 0.08, hr: 0.08, ...KTURN, cL: 0.72 }), 'io'], [54.1, KS({ hp: 0.05, hr: 0.1, ...KTURN, hyw: 0.94, cL: 0.75 }), 'io'], [99, KS({ hp: 0.05, hr: 0.1, ...KTURN, hyw: 0.94, cL: 0.75 })]];
Object.assign(EMO, { kFlinch: { lid: 0.02, tilt: -0.2, lidB: 0.02, open: 1.16, pup: 0.68, lx: 0, ly: 0, by: 0.126, bin: 0.02, bout: -0.004, arch: 0.014, mouth: 'line' },
  kHurt: { lid: 0.3, tilt: -0.55, lidB: 0.06, open: 1.0, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.03, bout: -0.014, arch: 0.004, mouth: 'flat' },
  kClose: { lid: 0.94, tilt: -0.45, lidB: 0.12, open: 1, pup: 1, lx: 0, ly: 0, by: 0.104, bin: 0.03, bout: -0.012, arch: 0.004, mouth: 'flat' },
  kResolve: { lid: 0.24, tilt: -0.1, lidB: 0.05, open: 1.02, pup: 1, lx: 0, ly: 0, by: 0.103, bin: 0.004, bout: 0, arch: 0.006, mouth: 'flat' },
  kTender: { lid: 0.2, tilt: -0.35, lidB: 0.1, open: 1.02, pup: 1.06, lx: 0, ly: 0, by: 0.11, bin: 0.018, bout: -0.006, arch: 0.01, mouth: 'flat' },
  kFirm: { lid: 0.22, tilt: -0.22, lidB: 0.07, open: 1.04, pup: 1.06, lx: 0, ly: 0, by: 0.108, bin: 0.012, bout: -0.003, arch: 0.01, mouth: 'flat' },
  kWarm: { lid: 0.26, tilt: -0.3, lidB: 0.16, open: 1, pup: 1.06, lx: 0, ly: 0, by: 0.11, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'smile' } });
K_FACE = [[[0, 'calm'], [1.75, 'shy', 0.15], [3.45, 'soft', 0.4], [7.4, 'calm', 0.5], [9.4, 'soft', 0.3], [10.4, 'calm', 0.4], [13.0, 'soft', 0.3], [15.0, 'calm', 0.5],
  [20.9, 'stare', 0.15], [21.65, 'kFlinch', 0.06], [22.1, 'stare', 0.3], [28.3, 'kHurt', 0.6], [29.5, 'stare', 0.4], [31.85, 'kClose', 0.18], [32.42, 'kResolve', 0.12], [33.4, 'kTender', 0.35],
  [34.2, 'kFirm', 0.15], [35.3, 'kTender', 0.3], [36.6, 'kTender'], [37.8, 'kWarm', 1.0], [51.3, 'soft', 0.5]],
  [2.5, 5.9, 9.0, 11.2, 12.85, 14.75, 17.8, 25.6, 29.2, 33.15, 36.4, 39.6, 42.9, 46.2, 49.0, 52.6, 57.0],
  [[0, 0.1, 0.35], [1.8, 0.45, 0.1], [2.7, 0.1, 0.35], [3.45, 0.5, 0.05], [7.4, 0.1, 0.35], [13.0, 0.5, 0.05], [15.0, 0.1, 0.35], [20.9, 0, 0.5], [26.5, -0.05, 0.6], [28.3, 0, 0.35], [29.5, -0.05, 0.6], [31.2, -0.1, 0.8],
    [32.45, 0.0, 0.15], [32.6, 0.6, 0.0], [33.4, 0.35, 0.0], [35.45, 0.3, 0.05], [35.6, 0.35, 0.0], [46.0, 0.35, 0.0]]];
function poseK(t) { HOME.K = K_HOME; poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
// Mira (ponytail, yellow): laughs at the kiss cam, her smile goes when she sees her own number on the screen, then fear; she looks at him
// Mira: grabs his hand laughing; "You came" (tender); laughs, a hundred again; the phone lights (her hand leaves his); darts; slaps it face-down as he turns;
// frozen forced smile; shrinks under the chant; head down from behind; startles when he turns; listens; the fear drains; sob, then tears and a smile; looks up at the white, then back at him.
const MHOLD = { RH: [0.34, -0.35, 0.97], RHc: CURL.grip }, MPH = { LH: [0.32, 0.07, 0.9], RH: [0.32, -0.07, 0.9], LHc: CURL.hold, RHc: CURL.hold }, MCH = { LH: [0.22, 0.04, 1.12], RH: [0.24, -0.06, 1.08], LHc: CURL.relax, RHc: CURL.grip };
const MSLAP = { RH: [0.32, -0.03, 0.87], RHc: CURL.open, LH: [0.3, 0.07, 0.9], LHc: CURL.relax }, MHAND = { RH: [0.34, -0.34, 0.97], RHc: CURL.relax, LH: [0.3, 0.14, 0.95] };
const M_KEYS = [[0, MS({ hp: -0.12, hyw: -0.15, lean: 0.1, LH: [0.3, 0.05, 1.12], RH: [0.3, -0.07, 1.12], LHc: CURL.open, RHc: CURL.open })], [1.0, MS({ hp: -0.14, hyw: -0.1, lean: 0.1, LH: [0.3, 0.05, 1.1], RH: [0.3, -0.07, 1.1], LHc: CURL.open, RHc: CURL.open }), 'io'],
  [1.75, MS({ hp: -0.05, hyw: -0.38, lean: 0.12, shrug: 0.4, LH: [0.28, 0.08, 1.08], ...MHOLD }), 'out'], [2.1, MS({ hp: -0.1, hyw: -0.36, lean: 0.1, shrug: 0.1, LH: [0.28, 0.08, 1.06], ...MHOLD }), 'io'],
  [2.4, MS({ hp: -0.12, hyw: -0.33, lean: 0.1, shrug: 0.35, LH: [0.28, 0.08, 1.06], ...MHOLD }), 'io'], [2.75, MS({ hp: -0.15, hyw: -0.1, lean: 0.1, shrug: 0.05, LH: [0.3, 0.12, 0.98], ...MHOLD }), 'io'],
  [3.45, MS({ hp: 0.0, hyw: -0.55, hr: -0.1, lean: 0.1, LH: [0.3, 0.12, 0.98], ...MHOLD }), 'io'], [4.3, MS({ hp: 0.03, hyw: -0.52, hr: -0.12, lean: 0.12, LH: [0.3, 0.14, 0.97], ...MHOLD }), 'io'],
  [5.05, MS({ hp: -0.2, hyw: -0.25, lean: 0.06, shrug: 0.35, LH: [0.24, 0.05, 1.14], LHc: CURL.relax, ...MHOLD }), 'io'], [5.35, MS({ hp: -0.1, hyw: -0.25, lean: 0.1, shrug: 0.05, LH: [0.24, 0.05, 1.12], ...MHOLD }), 'io'],
  [5.65, MS({ hp: -0.18, hyw: -0.27, lean: 0.07, shrug: 0.3, LH: [0.24, 0.05, 1.13], ...MHOLD }), 'io'], [5.95, MS({ hp: -0.08, hyw: -0.3, lean: 0.11, shrug: 0.05, LH: [0.26, 0.08, 1.06], ...MHOLD }), 'io'],
  [6.5, MS({ hp: -0.02, hyw: -0.48, hr: -0.14, lean: 0.12, LH: [0.3, 0.13, 0.97], ...MHOLD }), 'io'], [7.3, MS({ hp: -0.13, hyw: -0.18, hr: -0.05, lean: 0.1, LH: [0.3, 0.13, 0.97], ...MHOLD }), 'io'],
  [8.1, MS({ hp: -0.1, hyw: -0.12, lean: 0.1, LH: [0.3, 0.12, 0.96], ...MHOLD })], [8.45, MS({ hp: 0.3, hyw: -0.05, lean: 0.13, shrug: 0.15, ...MPH }), 'io'], [9.2, MS({ hp: 0.37, hyw: -0.04, lean: 0.15, shrug: 0.1, ...MPH }), 'io'],
  [9.95, MS({ hp: 0.38, hyw: -0.03, lean: 0.16, slump: 0.4, shrug: -0.15, ...MPH }), 'io'], [10.4, MS({ hp: 0.36, hyw: -0.05, lean: 0.16, slump: 0.4, shrug: -0.12, ...MPH }), 'io'],
  [10.8, MS({ hp: 0.04, hyw: -0.42, lean: 0.12, shrug: 0.3, ...MPH }), 'out'], [11.4, MS({ hp: -0.02, hyw: 0.12, lean: 0.12, shrug: 0.32, ...MPH }), 'out'], [11.9, MS({ hp: -0.15, hyw: -0.05, lean: 0.1, shrug: 0.3, ...MPH }), 'out'],
  [12.45, MS({ hp: 0.3, hyw: -0.05, lean: 0.14, shrug: 0.25, ...MPH }), 'out'], [12.85, MS({ hp: 0.22, hyw: -0.2, lean: 0.14, shrug: 0.35, ...MPH, RH: [0.36, -0.04, 1.0], RHc: CURL.open }), 'out'],
  [12.95, MS({ hp: 0.12, hyw: -0.3, lean: 0.15, shrug: 0.5, ...MSLAP }), 'out'], [13.6, MS({ hp: 0.0, hyw: -0.55, lean: 0.1, shrug: 0.55, ...MSLAP }), 'io'], [14.3, MS({ hp: 0.04, hyw: -0.5, lean: 0.1, shrug: 0.5, ...MSLAP }), 'io'],
  [14.95, MS({ hp: 0.13, hyw: -0.2, lean: 0.12, shrug: 0.2, ...MSLAP }), 'io'], [15.6, MS({ hp: 0.05, hyw: -0.1, lean: 0.12, shrug: 0.3, ...MSLAP }), 'io'], [16.8, MS({ hp: -0.1, hyw: -0.05, lean: 0.1, shrug: 0.32, ...MSLAP }), 'io'],
  [17.6, MS({ hp: -0.16, hyw: -0.16, lean: 0.11, shrug: 0.3, ...MSLAP }), 'io'], [18.4, MS({ hp: -0.1, hyw: -0.02, lean: 0.1, shrug: 0.36, ...MSLAP }), 'io'], [19.2, MS({ hp: -0.16, hyw: -0.14, lean: 0.11, shrug: 0.3, ...MSLAP }), 'io'], [20.4, MS({ hp: -0.14, hyw: -0.06, lean: 0.1, shrug: 0.3, ...MSLAP }), 'io'],
  [20.9, MS({ hp: -0.16, hyw: -0.04, lean: 0.06, shrug: 0.5, ...MSLAP }), 'out'], [21.3, MS({ hp: -0.17, lean: 0.06, shrug: 0.55, ...MCH }), 'io'], [21.7, MS({ hp: -0.12, lean: 0.14, shrug: 0.6, ...MCH }), 'out'],
  [22.3, MS({ hp: 0.12, hyw: 0.15, lean: 0.16, shrug: 0.55, slump: 0.5, ...MCH }), 'out'], [23.5, MS({ hp: 0.16, hyw: -0.1, lean: 0.16, shrug: 0.6, slump: 0.6, ...MCH }), 'out'], [25.0, MS({ hp: 0.14, hyw: 0.05, lean: 0.17, shrug: 0.55, slump: 0.6, ...MCH }), 'out'],
  [26.6, MS({ hp: 0.1, hyw: -0.5, lean: 0.16, shrug: 0.45, slump: 0.5, ...MCH }), 'io'], [27.5, MS({ hp: 0.3, hyw: -0.35, lean: 0.17, shrug: 0.3, slump: 0.7, ...MCH }), 'io'], [28.5, MS({ hp: 0.35, hyw: -0.3, lean: 0.18, shrug: 0.25, slump: 0.75, ...MCH }), 'io'],
  [29.5, MS({ hp: 0.32, hyw: -0.38, lean: 0.17, shrug: 0.3, slump: 0.7, ...MCH }), 'io'], [30.7, MS({ hp: 0.3, hyw: -0.3, lean: 0.17, shrug: 0.35, slump: 0.7, ...MCH }), 'io'], [31.6, MS({ hp: 0.26, hyw: -0.36, lean: 0.16, shrug: 0.3, slump: 0.65, ...MCH }), 'io'],
  [32.5, MS({ hp: 0.16, hyw: -0.55, lean: 0.14, shrug: 0.25, slump: 0.5, ...MCH }), 'io'], [33.0, MS({ hp: 0.14, hyw: -0.55, lean: 0.13, shrug: 0.2, slump: 0.4, ...MHAND }), 'io'],
  [33.3, MS({ hp: -0.04, hyw: -0.62, lean: 0.06, shrug: 0.45, slump: 0.2, ...MHAND }), 'out'], [33.85, MS({ hp: 0.0, hyw: -0.68, lean: 0.08, shrug: 0.4, ...MHAND }), 'io'],
  [34.4, MS({ hp: -0.03, hyw: -0.7, lean: 0.1, shrug: 0.35, ...MHAND }), 'io'], [34.9, MS({ hp: 0.0, hyw: -0.7, hr: -0.08, lean: 0.11, shrug: 0.2, ...MHAND }), 'io'],
  [35.45, MS({ hp: -0.08, hyw: -0.6, hr: -0.06, lean: 0.11, shrug: 0.22, ...MHAND }), 'io'], [35.9, MS({ hp: 0.03, hyw: -0.7, hr: -0.1, lean: 0.12, shrug: 0.18, ...MHAND }), 'io'],
  [36.1, MS({ hp: 0.06, hyw: -0.7, hr: -0.1, lean: 0.12, shrug: 0.2, ...MHAND }), 'io'], [36.3, MS({ hp: 0.02, hyw: -0.7, hr: -0.1, lean: 0.12, shrug: 0.15, ...MHAND }), 'io'],
  [36.55, MS({ hp: 0.05, hyw: -0.68, hr: -0.08, lean: 0.14, shrug: -0.35, slump: 0.2, ...MHAND }), 'io'], [36.85, MS({ hp: 0.16, hyw: -0.6, lean: 0.16, shrug: 0.15, slump: 0.3, ...MHAND }), 'io'],
  [37.15, MS({ hp: 0.12, hyw: -0.62, lean: 0.15, shrug: -0.2, slump: 0.2, ...MHAND }), 'io'], [37.45, MS({ hp: 0.14, hyw: -0.62, lean: 0.15, shrug: 0.1, slump: 0.2, ...MHAND }), 'io'],
  [37.85, MS({ hp: -0.02, hyw: -0.7, hr: -0.1, lean: 0.13, shrug: -0.1, ...MHAND }), 'io'], [38.6, MS({ hp: 0.0, hyw: -0.68, hr: -0.12, lean: 0.13, ...MHAND, LH: [0.27, 0.02, 1.3], LHc: CURL.relax }), 'io'],
  [39.2, MS({ hp: 0.06, hyw: -0.66, hr: -0.12, lean: 0.14, shrug: 0.2, ...MHAND, LH: [0.27, 0.02, 1.32], LHc: CURL.relax }), 'io'], [39.5, MS({ hp: 0.02, hyw: -0.66, hr: -0.12, lean: 0.14, shrug: 0.0, ...MHAND, LH: [0.27, 0.02, 1.31] }), 'io'],
  [40.1, MS({ hp: 0.04, hyw: -0.68, hr: -0.1, lean: 0.13, ...MHAND, LH: [0.27, 0.04, 1.28] }), 'io'], [41.0, MS({ hp: 0.02, hyw: -0.7, hr: -0.1, lean: 0.13, ...MHAND }), 'io'],
  [41.9, MS({ hp: 0.08, hyw: -0.66, hr: -0.08, lean: 0.14, ...MHAND, LH: [0.26, -0.06, 1.34], LHc: CURL.relax, LHr: 1.0 }), 'io'], [42.35, MS({ hp: 0.06, hyw: -0.64, hr: -0.08, lean: 0.14, ...MHAND, LH: [0.24, -0.1, 1.36], LHr: 1.0 }), 'io'],
  [42.8, MS({ hp: -0.06, hyw: -0.66, hr: -0.1, lean: 0.12, shrug: 0.3, ...MHAND }), 'io'], [43.1, MS({ hp: 0.0, hyw: -0.68, hr: -0.1, lean: 0.13, shrug: 0.05, ...MHAND }), 'io'],
  [43.4, MS({ hp: -0.05, hyw: -0.68, hr: -0.1, lean: 0.13, shrug: 0.25, ...MHAND }), 'io'], [43.85, MS({ hp: 0.12, hyw: -0.7, hr: -0.12, lean: 0.14, ...MHAND, RHc: CURL.grip }), 'io'],
  [44.2, MS({ hp: 0.0, hyw: -0.7, hr: -0.12, lean: 0.14, ...MHAND, RHc: CURL.grip }), 'io'], [45.4, MS({ hp: 0.02, hyw: -0.68, hr: -0.14, lean: 0.15, ...MHAND, RHc: CURL.grip }), 'io'],
  [46.5, MS({ hp: 0.04, hyw: -0.7, hr: -0.1, lean: 0.14, ...MHAND, RHc: CURL.grip }), 'io'], [47.2, MS({ hp: -0.28, hyw: -0.08, lean: 0.1, shrug: 0.25, ...MHAND, RHc: CURL.grip }), 'io'],
  [48.4, MS({ hp: -0.31, hyw: -0.04, lean: 0.09, shrug: 0.15, ...MHAND, RHc: CURL.grip }), 'io'], [49.7, MS({ hp: -0.27, hyw: -0.08, lean: 0.1, shrug: 0.1, ...MHAND, RHc: CURL.grip }), 'io'],
  [50.9, MS({ hp: -0.12, hyw: -0.35, lean: 0.11, ...MHAND, RHc: CURL.grip }), 'io'], [51.4, MS({ hp: 0.0, hyw: -0.7, lean: 0.12, ...MHAND, RHc: CURL.grip }), 'io'],
  [52.5, MS({ hp: 0.04, hyw: -0.68, hr: -0.14, lean: 0.15, ...MHAND, RHc: CURL.grip }), 'io'], [53.8, MS({ hp: 0.0, hyw: -0.7, hr: -0.1, lean: 0.14, ...MHAND, RHc: CURL.grip }), 'io'],
  [55.1, MS({ hp: 0.05, hyw: -0.66, hr: -0.13, lean: 0.15, ...MHAND, RHc: CURL.grip }), 'io'], [99, MS({ hp: 0.05, hyw: -0.66, hr: -0.13, lean: 0.15, ...MHAND, RHc: CURL.grip })]];
const M_FACE = [[[0, 'happy, raised, smile'], [1.75, 'happy, raised, o', 0.1], [2.6, 'happy, raised, smile', 0.2], [3.4, 'normal, sad, smile, blush', 0.3], [5.0, 'happy, raised, o', 0.1], [5.9, 'happy, raised, smile', 0.2],
  [6.45, 'normal, raised, smile, blush', 0.3], [8.2, 'normal, level, dash', 0.2], [9.4, 'normal, sad, dash', 0.4], [9.9, 'sleepy, sad, sad', 0.4], [10.75, 'wide, raised, o', 0.08], [11.4, 'wide, sad, dash', 0.15], [11.9, 'wide, sad, smile', 0.15],
  [12.45, 'wide, sad, dash', 0.15], [12.9, 'wide, raised, grim', 0.05], [13.5, 'normal, sad, smile, sweat', 0.2], [14.9, 'normal, sad, dash, sweat', 0.3], [20.85, 'wide, sad, o', 0.1], [22.2, 'wide, sad, grim', 0.2], [26.5, 'normal, sad, sad', 0.3],
  [27.3, 'closed, sad, sad', 0.4], [31.4, 'sleepy, sad, sad', 0.3], [32.45, 'normal, sad, dash', 0.3], [33.25, 'wide, raised, o', 0.1], [34.3, 'normal, sad, dash', 0.3], [34.8, 'normal, raised, o', 0.3], [35.9, 'normal, sad, tears', 0.3],
  [36.75, 'closed, sad, tears', 0.15], [37.7, 'normal, sad, smile, blush', 0.35], [39.0, 'happy, sad, smile, blush', 0.4], [40.4, 'normal, sad, smile, blush', 0.4], [41.9, 'closed, sad, smile, blush', 0.3], [42.75, 'happy, raised, smile, blush', 0.25],
  [43.7, 'normal, raised, smile, blush', 0.3], [47.1, 'wide, raised, o', 0.2], [48.3, 'normal, raised, smile', 0.4], [51.4, 'normal, sad, smile, blush', 0.3], [52.5, 'happy, raised, smile, blush', 0.4]],
  [2.2, 4.6, 7.0, 9.6, 11.38, 15.6, 18.2, 24.0, 30.3, 32.45, 34.7, 38.4, 40.0, 44.5, 47.0, 49.8, 52.8],
  [[0, -0.2, 0.4], [1.75, -0.5, 0.1], [2.7, 0, 0.4], [3.4, -0.3, 0.05], [5.0, 0, 0.3], [6.4, -0.5, 0], [7.2, 0, 0.35], [8.15, 0, -0.8], [10.7, -0.6, 0], [11.35, 0.3, 0.1], [11.85, 0, 0.5], [12.45, 0, -0.7], [12.88, -0.6, 0],
    [14.85, 0, -0.5], [15.7, 0, 0.4], [20.8, 0, 0.5], [26.45, -0.5, -0.2], [27.3, 0, -0.6], [32.4, -0.6, -0.2], [33.25, -0.55, 0.05], [35.45, -0.3, 0.35], [35.85, -0.55, 0.05], [38.6, -0.5, 0.0], [46.95, 0, 0.6], [50.9, -0.4, 0.3], [51.4, -0.6, 0.05]]];
const MIRA = CK.person('lilia14', { home: M_HOME, keys: M_KEYS, face: M_FACE });
// the hands meet where her right hand rests (world target for his left hand): under hers while she holds his (1.8-8.2), over hers from the turn (33.6-)
{ CK.pose(MIRA, 36.0); const pm = MIRA.hands.R.palm.position.clone(); for (const k of KEYS.K) { const q = k[1]; if (q.LH === KHOLD.LH) q.wL = k[0] < 9 ? [pm.x - 0.02, pm.y + 0.01, pm.z - 0.035, 1] : [pm.x + 0.015, pm.y + 0.05, pm.z + 0.045, 1]; if (q._ap) q.wL = [pm.x - 0.03, pm.y + 0.06, pm.z + 0.15, 1]; if (!q.wL || !q.wL[3]) q.wL = [pm.x - 0.045, pm.y + 0.01, pm.z + 0.045, 0]; } }
MIRA.who = 'mira'; MIRA.lips = lipsFor('mira'); MIRA.life = (p, t) => lifeApply('mira', p, t, 5); CK.pose(MIRA, 0); GRP.mira = MIRA.all.concat([MIRA.o.face], MIRA.skirts.map(s => s.mesh));
// neighbours (rigged, so close shots have real people): row 8 left and right, row 9 behind, row 7 in front
const NB = [];
const nbDef = [
  { seed: 11, i: 8, x: -1.32, react: 21.9, kind: 'turn', female: true },
  { seed: 12, i: 8, x: 1.3, react: 21.7, kind: 'phone', female: false },
  { seed: 13, i: 9, x: -0.75, react: 22.1, kind: 'point', female: false },
  { seed: 14, i: 9, x: 0.95, react: 21.8, kind: 'cup', female: false },
  { seed: 15, i: 7, x: -1.45, react: 22.0, kind: 'turnback', female: true },
  { seed: 16, i: 7, x: 1.55, react: 22.2, kind: 'turnback', female: false },
  { seed: 17, i: 9, x: -1.6, react: 22.5, kind: 'turn', female: true },
  { seed: 18, i: 7, x: -2.6, react: 22.4, kind: 'turnback', female: false },
];
const miraHead = () => M_HOME[0].clone().add(V3(0, 0, 1.38));
for (const d of nbDef) {
  const home = rigHome(d.i, d.x);
  const dx = M_HOME[0].x - d.x, behind = d.i > ROW, front = d.i < ROW;
  const keys = t => {
    const hush = 34.7 + (d.seed - 11) * 0.16, u = ss((t - d.react) / 0.35), w = ss((t - 22.17) / 0.3) * (1 - ss((t - hush) / 0.7));
    if (t > 39.5) return SITP({ hp: -0.32, hyw: 0, lean: 0.06 });
    const base = { hp: -0.12, hyw: 0 };
    if (t < d.react) return SITP(Object.assign(base, t < 8.0 ? { LH: [0.32, 0.06, 1.05], RH: [0.32, -0.06, 1.05], LHc: CURL.open, RHc: CURL.open } : {}));
    const look = front ? clamp(-Math.sign(dx) * 1.2, -1.4, 1.4) : clamp(Math.atan2(dx, 0.6) * 1.0, -1.2, 1.2);
    if (d.kind === 'cup') return SITP({ hyw: lerp(0, look, u), lean: 0.16, hp: lerp(-0.12, 0.12, u), LH: [lerp(0.3, 0.3, w), lerp(0.18, 0.075, w), lerp(0.95, 1.3, w)], RH: [lerp(0.3, 0.3, w), lerp(-0.18, -0.075, w), lerp(0.95, 1.3, w)], LHc: w > 0.5 ? CURL.cup : CURL.relax, RHc: w > 0.5 ? CURL.cup : CURL.relax, LHr: -1.4 * w, RHr: 1.4 * w });
    if (d.kind === 'point') return SITP({ hyw: lerp(0, look, u), hp: lerp(-0.12, 0.1, u), lean: 0.12, RH: [lerp(0.3, 0.52, w), lerp(-0.18, -0.25, w), lerp(0.95, 1.18, w)], RHc: w > 0.5 ? CURL.point : CURL.relax });
    if (d.kind === 'phone') return SITP({ hyw: lerp(0, -0.9, u), twist: -0.3 * u, hp: lerp(-0.12, 0.25, u), lean: 0.14, RH: [lerp(0.3, 0.38, u), lerp(-0.18, -0.02, u), lerp(0.95, 1.2, u)], RHc: CURL.hold, LH: [0.34, 0.08, 1.12], LHc: CURL.relax });
    if (d.kind === 'turnback') return SITP({ hyw: lerp(0, look, u), twist: lerp(0, -Math.sign(dx) * 0.4, u), hp: lerp(-0.12, -0.25, u) });
    return SITP({ hyw: lerp(0, look, u), hp: -0.05 * u, lean: 0.1 });
  };
  const face = [[[0, 'normal, level, dash'], [3.9, 'happy, raised, smile', 0.3], [d.react, 'normal, raised, o', 0.15], [d.react + 0.45, d.kind === 'cup' ? 'normal, frown, shout' : d.kind === 'point' ? 'normal, frown, smirk' : 'normal, raised, dash', 0.2], [34.7 + (d.seed - 11) * 0.16, 'normal, raised, dash', 0.35], [38.9, 'wide, raised, o', 0.15], [41.2, 'normal, raised, smile', 0.8]], [1.7 + d.seed * 0.13, 7.1 + d.seed * 0.1], []];
  const ch = CK.townsfolk(d.seed, { umbrella: false, female: d.female, home, keys, face });
  ch.who = 'nb' + d.seed; ch.life = (p, t) => lifeApply('nb' + d.seed, p, t, d.seed); CK.pose(ch, 0); NB.push(ch);
}
GRP.nb = NB.flatMap(f => f.all.concat([f.o.face], f.skirts.map(s => s.mesh), Object.values(f.held).filter(Boolean)));
// the kiss-cam operator on the court, a broadcast camera on a tripod
const OP_HOME = [V3(1.55, 4.35, 0), Math.PI / 2 + 0.2];
const CAMPOS = V3(1.25, 4.95, 1.5);
const OP = CK.townsfolk(21, { umbrella: false, female: false, home: OP_HOME, keys: [[0, P0({ lean: 0.12, hp: 0.1, LH: [0.28, 0.2, 1.42], RH: [0.3, -0.12, 1.4], LHc: CURL.grip, RHc: CURL.grip })]], face: [[[0, 'normal, level, dash']], [2.2], []] });
OP.who = 'op'; OP.life = (p, t) => lifeApply('op', p, t, 21); CK.pose(OP, 0); GRP.op = OP.all.concat([OP.o.face], OP.skirts.map(s => s.mesh));
const CAMRIG = new THREE.Group(); scene.add(CAMRIG); CAMRIG.position.copy(CAMPOS);
{ const dk = toon('#2a2a32', '#08080c', { rim: '#c8c8ff', rimAmt: 0.6 }), st = toon('#8a8a96', '#2a2a34', { rim: '#ffffff' });
  const head = new THREE.Group(); CAMRIG.add(head); CAMRIG.userData.head = head;
  head.add(Object.assign(M(new THREE.BoxGeometry(0.42, 0.2, 0.24), dk, 0.008), {}));
  const lens = M(new THREE.CylinderGeometry(0.075, 0.09, 0.32, 18), dk, 0.006); lens.rotation.z = Math.PI / 2; lens.position.set(0.34, 0, 0.0); head.add(lens);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.066, 18), new THREE.MeshBasicMaterial({ color: hex('#3a5a8a') })); glass.position.set(0.505, 0, 0); glass.rotation.y = Math.PI / 2; head.add(glass);
  const ringL = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 8, 24), new THREE.MeshBasicMaterial({ color: hex('#d8d8e8') })); ringL.position.set(0.5, 0, 0); ringL.rotation.y = Math.PI / 2; head.add(ringL);
  const vf = M(new THREE.BoxGeometry(0.1, 0.16, 0.1), dk, 0.004); vf.position.set(0.02, 0.16, 0.06); head.add(vf);
  const tally = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ff2a3a'), toneMapped: false })); tally.position.set(0.12, 0, 0.14); head.add(tally); CAMRIG.userData.tally = tally;
  const hb = M(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 6), st, 0.003); hb.rotation.z = Math.PI / 2; hb.position.set(-0.36, -0.12, -0.08); head.add(hb);
  for (let k = 0; k < 3; k++) { const a = k * 2.094, leg = M(new THREE.CylinderGeometry(0.014, 0.014, 1.62, 6), st, 0.003); leg.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, -0.78); leg.rotation.set(Math.sin(a) * 0.4, -Math.cos(a) * 0.4, 0); CAMRIG.add(leg); }
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, -0.1), V3(0.3, -0.3, -1.45), V3(1.6, -1.2, -1.49), V3(4, -0.4, -1.49)]), 30, 0.012, 6), dk); CAMRIG.add(cable); }
GRP.camrig = [CAMRIG];
// a phone in a neighbour's hand (inserts): body + live screen texture
const PHONE = new THREE.Group(); scene.add(PHONE);
const phoneScreenC = document.createElement('canvas'); phoneScreenC.width = 360; phoneScreenC.height = 760; const phoneTex = new THREE.CanvasTexture(phoneScreenC); phoneTex.colorSpace = THREE.SRGBColorSpace;
{ const body = M(new THREE.BoxGeometry(0.078, 0.162, 0.009), toon('#1a1a22', '#050508', { rim: '#9a9ab8', rimAmt: 0.7 }), 0.003); PHONE.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.148), new THREE.MeshBasicMaterial({ map: phoneTex, toneMapped: false })); scr.position.z = 0.0052; PHONE.add(scr); }
GRP.phone = [PHONE];
function drawPhone(kind, t) {
  const c = phoneScreenC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0d0b14'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#e8e4f0'; c.font = '600 22px "PB Mono", monospace'; c.textAlign = 'left'; c.fillText('9:41', 22, 36); c.textAlign = 'right'; c.fillText('▮▮▮ 64%', w - 22, 36);
  const card = (y, hh, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(18, y, w - 36, hh, 22); c.fill(); };
  c.textAlign = 'left';
  if (kind === 'bank') {
    card(70, 120, '#1e1a2c'); c.fillStyle = '#9ad0ff'; c.font = '800 30px "PB Big", sans-serif'; c.fillText('NORTHFIELD BANK', 38, 118); c.fillStyle = '#b8b0c8'; c.font = '500 22px "PB Mono", monospace'; c.fillText('Joint loan application', 38, 158);
    card(210, 300, '#251a26'); c.fillStyle = '#cfc6dc'; c.font = '500 24px "PB Mono", monospace'; c.fillText('Applicant A', 38, 262); c.fillText('Applicant B', 38, 306); c.textAlign = 'right'; c.fillText('index 71', w - 38, 262); c.fillText('index', w - 112, 306); c.textAlign = 'left';
    c.fillStyle = '#ff3b4a'; c.font = '800 38px "PB Mono", monospace'; c.fillText('64', w - 92, 308);
    c.fillStyle = '#cfc6dc'; c.font = '500 22px "PB Mono", monospace'; c.fillText('Minimum for joint credit: 70', 38, 360);
    const k = ss((t - 18.0) / 0.25); c.save(); c.translate(w / 2, 440); c.rotate(-0.12); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; c.strokeStyle = '#ff3b4a'; c.lineWidth = 8; c.strokeRect(-120, -42, 240, 84); c.fillStyle = '#ff3b4a'; c.font = '900 52px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('DENIED', 0, 20); c.restore();
  } else {
    card(70, 120, '#1a2226'); c.fillStyle = '#8affc8'; c.font = '800 30px "PB Big", sans-serif'; c.fillText('HOMEFINDER', 38, 118); c.fillStyle = '#b8c8c0'; c.font = '500 22px "PB Mono", monospace'; c.fillText('2-room flat · Elm Row', 38, 158);
    card(210, 230, '#22262a'); c.fillStyle = '#cfd6dc'; c.font = '500 24px "PB Mono", monospace'; c.fillText('Couple index check', 38, 262); c.fillStyle = '#ff3b4a'; c.font = '800 34px "PB Mono", monospace'; c.fillText('64 · RED ZONE', 38, 318);
    const k = ss((t - 21.0) / 0.25); c.save(); c.translate(w / 2, 400); c.rotate(-0.12); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; c.strokeStyle = '#ff3b4a'; c.lineWidth = 8; c.strokeRect(-140, -42, 280, 84); c.fillStyle = '#ff3b4a'; c.font = '900 50px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('REJECTED', 0, 18); c.restore();
  }
  phoneTex.needsUpdate = true;
}

// ================================================================ the numbers: over heads in the world, and on the big screen
const numCol = v => v >= 85 ? '#eafff2' : v >= 70 ? '#ffb347' : '#ff3b4a';
function drawNum(c, x, y, v, s = 1, a = 1) {
  const col = numCol(v), txt = String(v); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  c.font = '800 64px "PB Mono", monospace'; const tw = c.measureText(txt).width + 40;
  c.fillStyle = 'rgba(10,6,20,0.72)'; c.beginPath(); c.roundRect(-tw / 2, -40, tw, 80, 40); c.fill();
  c.strokeStyle = col; c.lineWidth = 5; c.stroke();
  c.shadowColor = col; c.shadowBlur = 22; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore();
}
const numCache = new Map();
function numTexOf(v) { if (numCache.has(v)) return numCache.get(v); const tx = texCanvas(256, 128, (c, w, h) => drawNum(c, w / 2, h / 2, v, 1.25)); numCache.set(v, tx); return tx; }
function makeNumSprite() { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: numTexOf(100), transparent: true, depthWrite: false, toneMapped: false, fog: false })); s.scale.set(0.5, 0.25, 1); scene.add(s); return s; }
const NUM_K = makeNumSprite(), NUM_M = makeNumSprite(); GRP.nums = [NUM_K, NUM_M];
const T_NUMS = -1, T_DROP = [20.85, 21.25, 21.65], T_UP = [38.2, 40.6, 42.8], T_K100 = 45.6;
let PILL = null;
const miraVal = t => t < T_DROP[0] ? 100 : t < T_DROP[1] ? 91 : t < T_DROP[2] ? 77 : t < T_UP[0] ? 64 : t < T_UP[1] ? 80 : t < T_UP[2] ? 97 : 100;
let KIR_VAL = 71;
function placeNums(t, headK, headM) {
  const a = ss((t - T_NUMS) / 0.12), pop = 1 + 0.25 * Math.exp(-Math.max(0, t - T_NUMS) * 9) * (t > T_NUMS ? 1 : 0);
  const dropPop = T_DROP.concat(T_UP).reduce((acc, td) => acc + (t > td ? 0.3 * Math.exp(-(t - td) * 10) : 0), 0); KIR_VAL = t < T_K100 ? 71 : t < T_K100 + 0.5 ? Math.round(lerp(71, 100, ss((t - T_K100) / 0.5))) : 100;
  PILL = { t, hK: headK.clone(), hM: headM.clone(), dp: dropPop, kp: t > T_K100 ? 0.35 * Math.exp(-(t - T_K100 - 0.5) * 8) * (t > T_K100 + 0.5 ? 1 : 0) : 0 };
  NUM_K.material.map = numTexOf(KIR_VAL); NUM_M.material.map = numTexOf(miraVal(t));
  NUM_K.position.copy(headK).add(V3(0, 0, 0.42)); NUM_M.position.copy(headM).add(V3(0, 0, 0.42));
  NUM_K.scale.set(0.5 * pop, 0.25 * pop, 1); NUM_M.scale.set(0.5 * (pop + dropPop), 0.25 * (pop + dropPop), 1);
  NUM_K.material.opacity = NUM_M.material.opacity = a; NUM_K.visible = NUM_M.visible = a > 0.01;
}

// ================================================================ the kiss cam: a live feed (render target) + a canvas overlay on the big screen
const RT = new THREE.WebGLRenderTarget(768, 432); RT.texture.colorSpace = THREE.SRGBColorSpace;
const feedCam = new THREE.PerspectiveCamera(20, 16 / 9, 0.1, 120); feedCam.up.set(0, 0, 1);
const ovC = document.createElement('canvas'); ovC.width = 1024; ovC.height = 576; const ovTex = new THREE.CanvasTexture(ovC); ovTex.colorSpace = THREE.SRGBColorSpace;
GY.screenTex(RT.texture);
function heart(c, x, y, s) { c.beginPath(); c.moveTo(x, y + s * 0.3); c.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3); c.bezierCurveTo(x - s * 0.5, y + s * 0.65, x, y + s * 0.8, x, y + s); c.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.65, x + s * 0.5, y + s * 0.3); c.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.3); }
function feedTarget(t) {   // where the operator aims: sweeps along the stand, finds the couple, holds
  const couple = K_HOME[0].clone().lerp(M_HOME[0], 0.5).add(V3(0, 0, 1.32));
  const u = 1; return V3(lerp(-6.5, couple.x, u), couple.y + (1 - u) * 1.2, couple.z + (1 - u) * 0.6);
}
function renderFeed(t, headK, headM) {
  if (QA_RUN) return;
  const tg = feedTarget(t); feedCam.position.copy(CAMPOS).add(V3(0.5, 0.15, 0.02)); feedCam.lookAt(tg); feedCam.fov = 13; feedCam.updateProjectionMatrix();
  const nv = [NUM_K.visible, NUM_M.visible]; NUM_K.visible = NUM_M.visible = false; GY.SC.visible = false;
  gl.setRenderTarget(RT); gl.render(scene, feedCam); gl.setRenderTarget(null);
  NUM_K.visible = nv[0]; NUM_M.visible = nv[1]; GY.SC.visible = true;
  // overlay: the pink heart frame (after the camera finds them) and the numbers over their heads
  const c = ovC.getContext('2d'), w = 1024, h = 576; c.clearRect(0, 0, w, h);
  const fr = 1;
  if (fr > 0) { c.save(); c.globalAlpha = fr; c.strokeStyle = '#ff5aa8'; c.lineWidth = 26; c.strokeRect(13, 13, w - 26, h - 26); c.lineWidth = 6; c.strokeStyle = '#ffd0e8'; c.strokeRect(34, 34, w - 68, h - 68);
    const sc = 1 + 0.1 * Math.sin(t * 7) * Math.exp(-Math.max(0, t - 3.85) * 0.3); c.save(); c.translate(w / 2, h * 0.1); c.scale(sc, sc); c.lineWidth = 9; c.strokeStyle = '#ff5aa8'; heart(c, 0, -10, 560 * 0.95); c.restore();
    c.save(); c.translate(w / 2, h * 0.1); c.scale(sc, sc); c.lineWidth = 9; c.strokeStyle = '#ff5aa8'; c.globalAlpha = 0.0; c.restore();
    c.fillStyle = '#ff5aa8'; c.beginPath(); c.roundRect(w / 2 - 170, h - 96, 340, 70, 35); c.fill(); c.fillStyle = '#ffffff'; c.font = '900 50px "PB Big", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KISS CAM', w / 2, h - 58);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + t * 0.6; const x = w / 2 + Math.cos(a) * 470, y = h / 2 + Math.sin(a) * 250; if (Math.abs(x - w / 2) < 260 && (y > h - 150 || y < 160)) continue; c.fillStyle = k % 2 ? '#ff9ad0' : '#ffffff'; heart(c, x, y - 14, 34); c.fill(); }
    c.restore(); }
  const p = v => { const q = v.clone().project(feedCam); return [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h]; };
  const a = ss((t - T_NUMS) / 0.12);
  if (a > 0) { const [kx, ky] = p(headK.clone().add(V3(0, 0, 0.45))), [mx, my] = p(headM.clone().add(V3(0, 0, 0.45)));
    const pop = 1, dp = T_DROP.concat(T_UP).reduce((acc, td) => acc + (t > td ? 0.35 * Math.exp(-(t - td) * 9) : 0), 0);
    drawNum(c, kx, ky, KIR_VAL, 1.05 * pop, a); drawNum(c, mx, my, miraVal(t), 1.05 * (pop + dp), a);
    if (t > T_DROP[2] && t < T_UP[0]) { const k = t - T_DROP[2], on = Math.floor(k * 4) % 2 === 0 || k > 1.6; c.save(); c.globalAlpha = (on ? 0.32 : 0.12) * Math.min(1, k / 0.1); c.fillStyle = '#ff2030'; c.fillRect(0, 0, w, h); c.restore();
      c.save(); c.globalAlpha = Math.min(1, k / 0.15); c.fillStyle = '#ff3b4a'; c.font = '900 56px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('RED ZONE', w / 2, 120); c.restore(); } }
  ovTex.needsUpdate = true; GY.overlayTex(ovTex);
  // the screen's light on the room: pink, then red
  const red = ss((t - T_DROP[2]) / 0.2) * (1 - ss((t - T_UP[0]) / 4.5)); const col = new THREE.Color('#ff8ac8').lerp(new THREE.Color('#ff2a3a'), red); GY.screenLight.color.copy(col); GY.screenLight2.color.copy(col); GY.screenLight.intensity = GY.screenLight2.intensity = 30 + red * 25;
}

// ================================================================ crowd behaviour per time
const CROWD = GY.crowdList();
function crowdState(t) {
  const scr = GY.SC.position, mh = miraHead();
  return (k, Pc) => {
    const r = Pc.react, turnT = 21.9 + r * 2.0, look0 = scr.clone().add(V3(0, Pc.s > 0 ? 1.5 : -1.5, 0)), look = t > turnT && t < 38 + r * 3 ? mh : look0;
    if (t > 38 + r * 3) return { look, arm: r < 0.25 ? 'phone' : 'down', raise: 0.2, lean: 0.1 };
    if (t < 21.65) return { look, arm: r < 0.5 ? 'clap' : 'down' };
    if (t < 22.0 + r * 1.4) return { look, arm: 'down', lean: 0.12 };
    if (r < 0.42) return { look, arm: 'phone', raise: 0.1 + r * 0.3, lean: 0.14 };
    if (t > 34.6 + r * 1.8) return { look, arm: 'down', lean: 0.04 + 0.06 * r };   // his line: the chant dies, row by row
    if (t < 22.17) return { look, arm: 'down', lean: 0.14 };
    if (r < 0.75) return t < 26.4 || (t > 33 && t < 36) ? { look, arm: 'pump', at: mh, lean: 0.1 } : { look, arm: 'point', at: mh, lean: 0.14 };
    return { look, arm: 'boo', lean: 0.12 };
  };
}

// ================================================================ helpers
const ALL = () => Object.keys(GRP);
function show(...names) { const on = new Set(names); for (const n of ALL()) for (const o of GRP[n]) o.visible = on.has(n); if (!on.has('gym')) GY.crowdVisible(false); else GY.crowdVisible(true); }
function pill2D(head, v, extra) { const c0 = head.clone().project(cam); if (c0.z > 1 || c0.z < -1) return; const top = head.clone().add(V3(0, 0, 0.16)).project(cam);
  const x = (c0.x + 1) / 2 * W, y = (1 - c0.y) / 2 * H, r = Math.hypot((top.x - c0.x) / 2 * W, (top.y - c0.y) / 2 * H); if (r < 5 || x < -100 || x > W + 100) return;
  const s = clamp(r / 95, 0.32, 1.25) * (1 + extra); let py = y - r * 1.75 - 30 * s; py = Math.max(py, 46 * s + 14); const px = clamp(x, 80 * s + 14, W - 80 * s - 14); drawNum(g, px, py, v, s, 1); }
const out3d = () => { if (QA_RUN) return; const nk = NUM_K.visible, nm = NUM_M.visible; NUM_K.visible = NUM_M.visible = false; gl.render(scene, cam); NUM_K.visible = nk; NUM_M.visible = nm;
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  if (PILL && nk) pill2D(PILL.hK, KIR_VAL, PILL.kp); if (PILL && nm) pill2D(PILL.hM, miraVal(PILL.t), PILL.dp); };
function headOf(ch) { const J = CK.rigC(ch, curT); return J.hc.clone(); }
let curT = 0;
function poseAll(t) {
  poseK(t); CK.pose(MIRA, t); for (const n of NB) CK.pose(n, t); CK.pose(OP, t);
  const JK = rig('K', t), hK = JK.hc ? JK.hc.clone() : JK.head.clone(), hM = CK.rigC(MIRA, t).hc.clone();
  return { hK, hM };
}
function drainColour(u) { if (u <= 0) return; const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0; let h = 0;
    if (mx !== mn) { if (mx === r) h = ((gg - b) / (mx - mn) + 6) % 6; else if (mx === gg) h = (b - r) / (mx - mn) + 2; else h = (r - gg) / (mx - mn) + 4; } h *= 60;
    const keep = sat > 0.45 && mx > 90 && ((h < 15 || h > 340) && mx > 150 || (h > 255 && h < 295)) ? 1 : 0, l = 0.3 * r + 0.59 * gg + 0.11 * b, k = u * (1 - keep);
    d[i] = lerp(r, l * 0.92, k); d[i + 1] = lerp(gg, l * 0.92, k); d[i + 2] = lerp(b, l * 1.0, k); }
  g.putImageData(id, 0, 0); }
function shake(px) { if (!px) return; const s = snapC(); g.drawImage(s, (Math.random() - 0.5) * 0, 0); }
const snapCv = document.createElement('canvas'); snapCv.width = W; snapCv.height = H; function snapC() { snapCv.getContext('2d').drawImage(cv, 0, 0); return snapCv; }
function shakeAt(t, t0, amp) { const k = t - t0; if (k < 0 || k > 0.35) return; const a = amp * Math.exp(-k * 12), s = snapC(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(s, Math.sin(k * 120) * a, Math.cos(k * 97) * a * 0.7); }

// ---- lm09 extras: Mira's own phone in her lap (Dax's text), the announcer with a microphone
const PHONE2 = new THREE.Group(); scene.add(PHONE2); GRP.mira.push(PHONE2);
const p2C = document.createElement('canvas'); p2C.width = 360; p2C.height = 760; const p2T = new THREE.CanvasTexture(p2C); p2T.colorSpace = THREE.SRGBColorSpace;
{ const body = M(new THREE.BoxGeometry(0.078, 0.162, 0.009), toon('#1a1a22', '#050508', { rim: '#9a9ab8', rimAmt: 0.7 }), 0.003); PHONE2.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.148), new THREE.MeshBasicMaterial({ map: p2T, toneMapped: false })); scr.position.z = 0.0052; PHONE2.add(scr); }
function drawDax(t) { const c = p2C.getContext('2d'), w = 360, h = 760; const lit = t > 8.05 && t < 13.4; c.fillStyle = lit ? '#14101e' : '#020203'; c.fillRect(0, 0, w, h); if (!lit) { p2T.needsUpdate = true; return; }
  c.textAlign = 'center'; c.fillStyle = '#e8e4f0'; c.font = '200 96px "PB Big", sans-serif'; c.fillText('8:52', w / 2, 150); c.font = '500 22px "PB Mono", monospace'; c.fillText('Friday, Winter Fest', w / 2, 190); c.textAlign = 'left';
  c.fillStyle = '#2a2a3a'; c.beginPath(); c.roundRect(16, 240, w - 32, 280, 26); c.fill();
  c.fillStyle = '#ffb347'; c.font = '800 34px "PB Big", sans-serif'; c.fillText('DAX', 36, 290); c.fillStyle = '#ffffff'; c.font = '600 27px "PB Mono", monospace';
  ['Buyer paid this', 'morning. 4,800.', 'Your grandma\'s watch', 'is gone. Sorry.'].forEach((l, i) => c.fillText(l, 36, 345 + i * 42)); p2T.needsUpdate = true; }
function placeMiraPhone(t) { const lap = M_HOME[0].clone().add(V3(0, -0.32, 0.65)); const flip = t < 12.9 ? 0 : t < 12.97 ? (t - 12.9) / 0.07 : 1; const bounce = t > 12.97 && t < 13.3 ? Math.abs(Math.sin((t - 12.97) * 19)) * 0.02 * Math.exp(-(t - 12.97) * 9) : 0;
  PHONE2.position.copy(lap).add(V3(0, 0, bounce)); PHONE2.rotation.set(-0.25 + flip * Math.PI, 0, 0.3); drawDax(t); PHONE2.visible = t > 7.5 && t < 21; }
const ANN = CK.townsfolk(25, { umbrella: false, female: false, home: [V3(-0.6, GY.Y0 + 8 * GY.TIER - 0.12, 8 * GY.RISE), Math.PI / 2 - 0.2], keys: t => P0({ lean: 0.22, hyw: 0.1, hp: -0.1, RH: [lerp(0.35, 0.8, ss((t - 29.9) / 0.25)), -0.04, lerp(1.1, 1.68, ss((t - 29.9) / 0.25))], RHc: CURL.grip, LH: [0.1, 0.25, 0.95] }), face: [[[0, 'happy, raised, smile'], [30.7, 'normal, raised, smile', 0.2]], [], []] });
ANN.life = (p, t) => lifeApply('ann', p, t, 25); CK.pose(ANN, 0); GRP.ann = ANN.all.concat([ANN.o.face], ANN.skirts.map(s => s.mesh));
const MIC = new THREE.Group(); scene.add(MIC); GRP.ann.push(MIC); { const h = M(new THREE.CylinderGeometry(0.018, 0.014, 0.18, 10), toon('#2a2a30', '#08080a', { rim: '#ffffff' }), 0.003); h.rotation.x = Math.PI / 2; MIC.add(h); const b = M(new THREE.SphereGeometry(0.034, 12, 10), toon('#8a8a94', '#2a2a30', { rim: '#ffffff' }), 0.003); b.position.z = 0.1; MIC.add(b); }
function annPose(t) { ANN._c.clear(); CK.pose(ANN, t); MIC.position.copy(ANN.hands.R.palm.position); const d = kHeadW().sub(MIC.position).normalize(); MIC.quaternion.setFromUnitVectors(V3(0, 0, 1), d); }
const kHeadW = () => { const J = rig('K', curT); return (J.hc || J.head).clone(); };

// ================================================================ the shots (lm09)
const SHOTS = [];
const shot = (t0, t1, id, fn) => SHOTS.push({ t0, t1, id, fn });
const stage = (t, names = ['gym', 'K', 'mira', 'nb', 'op', 'camrig', 'nums']) => {
  setLook('gym'); show(...names); const h = poseAll(t); annPose(t); if (!QA_RUN) { GY.crowd(t, crowdState(t)); GY.live(t); }
  CAMRIG.userData.head.rotation.z = Math.atan2(feedTarget(t).y - CAMPOS.y, feedTarget(t).x - CAMPOS.x); CAMRIG.userData.head.rotation.y = -0.33;
  placeNums(t, h.hK, h.hM); if (t > 22.3 && t < 39) placePhone(t, 'bank', NB[1], h); placeMiraPhone(t); renderFeed(t, h.hK, h.hM); return h; };
const muffle = (t, a, b) => { };
// 0-1.6 "Row nine." the big screen: the pink heart frame on the two of them
shot(0, 1.6, 'a', (k, t) => { stage(t); look(V3(-0.9, 9.2, 5.6), V3(0, 1.46, 7.2), 36 + k * 2); out3d(); GY.grade(1); });
// 1.6-3.35 "The pink heart." in the stand: she grabs his hand, half laughing; 100 over her, 71 over him
shot(1.6, 3.35, 'b', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5); look(c.clone().add(V3(0.15, -2.2, -0.15)), c.clone().add(V3(0, 0, 0.18)), 30); out3d(); GY.grade(2); });
// 3.35-8.0 "You came. For one minute, she is a hundred again." close on her laughing, the 100
shot(3.35, 8.0, 'c', (k, t) => { const h = stage(t); look(h.hM.clone().add(V3(-0.35, -1.2, 0.1)), h.hM.clone().add(V3(0.0, 0, 0.22)), 34 + k * 0.6); out3d(); GY.grade(3); });
// 8.0-10.7 "In her lap, her phone lights up." insert: DAX: Buyer paid this morning. 4,800. Your grandma's watch is gone. Sorry.
shot(8.0, 10.7, 'd', (k, t) => { stage(t); const p = PHONE2.position.clone(); look(p.clone().add(V3(0.04, -0.26, 0.2)), p.clone(), 52); out3d(); GY.grade(4); });
// 10.7-12.9 "She is not choosing someone else." her face: phone, him, the camera, the screen; a forced smile
shot(10.7, 12.9, 'e', (k, t) => { const h = stage(t); look(h.hM.clone().add(V3(-0.15, -1.05, 0.0)), h.hM.clone().add(V3(0, 0, 0.1)), 38); out3d(); GY.grade(5); });
// 12.9-13.5 insert: the phone slapped face-down on her knee (2-frame snap, small bounce)
shot(12.9, 13.5, 'e2', (k, t) => { stage(t); const p = PHONE2.position.clone(); look(p.clone().add(V3(0.32, -0.3, 0.16)), p.clone().add(V3(0, 0, 0.02)), 40); out3d(); GY.grade(5); shakeAt(t, 12.97, 10); });
// 13.5-15.7 "She is terrified you will see the phone." two-shot: he watches the screen, she freezes beside him
shot(13.5, 15.7, 'f', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5); look(c.clone().add(V3(-0.4, -1.9, -0.1)), c.clone().add(V3(0, 0, 0.1)), 32); out3d(); GY.grade(6); });
// 15.7-20.7 "Three months of secrets, about to end on a screen the size of a house." the screen from below, the crowd cheering
shot(15.7, 20.7, 'g', (k, t) => { stage(t); const u = ss(k / 5); look(V3(lerp(-2.6, -1.4, u), lerp(12.8, 11.2, u), lerp(4.6, 5.0, u)), V3(0, 1.5, 7.1), lerp(28, 36, u)); out3d(); GY.grade(7); });
// 20.7-22.17 the whole screen: 100, 91, 77, 64. Red flash when it crosses into the red
shot(20.7, 22.17, 'h', (k, t) => { stage(t); const S = GY.SC.position.clone().add(V3(0, 1.63, 0)); look(S.clone().add(V3(0.4, 6.2 - k * 0.6, -0.9)), S.clone().add(V3(0, 0, -0.1)), 30); out3d(); GY.grade(8, { bloom: 0.55 });
  const f = t - T_DROP[2]; if (f > 0 && f < 0.5) { g.save(); g.globalAlpha = 0.55 * Math.exp(-f * 7); g.fillStyle = '#ff1a2a'; g.fillRect(0, 0, W, H); g.restore(); } shakeAt(t, T_DROP[2], 16); });
// 22.17-26.4 "Red zone. Red zone. Red zone." the crowd turns on them, phones up, pumping
shot(22.17, 26.4, 'i', (k, t) => { stage(t); look(V3(lerp(2.4, 2.0, k / 4.2), lerp(10.6, 11.2, k / 4.2), 3.9), V3(0.05, 15.7, 5.15), 30); out3d(); GY.grade(9); });
// 26.4-30.2 "The screen turns red. It does not ask why." from behind them: the red 64 on the big screen
shot(26.4, 30.2, 'j', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5); NUM_K.visible = NUM_M.visible = false; look(c.clone().add(V3(0.05, 1.1, 0.12)), V3(0, 1.63, 7.0), 60 + k * 2); out3d(); GY.grade(10); });
// 30.2-31.2 over the announcer's shoulder: the microphone 40 cm from Kirito's face; his eyes stay up, his hands stay down
shot(30.2, 31.2, 'k', (k, t) => { const h = stage(t, ['gym', 'K', 'mira', 'nb', 'nums', 'ann']); annPose(t); PHONE.visible = false; const J = CK.rigC(ANN, t);
  look(J.hc.clone().add(V3(0.75, -0.4, 0.06)), h.hK.clone().lerp(MIC.position, 0.4).add(V3(0, 0, 0.03)), 30); out3d(); GY.grade(11); });
// 31.2-32.9 low on his face under the red 64: eyes up; he closes them, breathes in, lets it out; the eyes leave the screen and go to her
shot(31.2, 32.9, 'l1', (k, t) => { const h = stage(t); PHONE.visible = false; actCam(h.hK.clone().add(V3(0.15, -0.95, -0.28)), h.hK.clone().add(V3(0, 0, 0.12)), 32 + k, t); out3d(); GY.grade(12, { vig: 0.75 }); });
// 32.9-33.6 from her side: the head leads, then the whole body turns its back on the screen
shot(32.9, 33.6, 'l2', (k, t) => { const h = stage(t); PHONE.visible = false; actCam(h.hM.clone().add(V3(0.3, -0.62, 0.06)), h.hK.clone().add(V3(0, 0, -0.06)), 30, t); out3d(); GY.grade(12, { vig: 0.75 }); });
// 33.6-34.2 insert: his hand comes down over hers
shot(33.6, 34.2, 'l3', (k, t) => { stage(t); PHONE.visible = false; NUM_K.visible = NUM_M.visible = false; const hp = KC.o.glL ? KC.o.glL.position.clone() : MIRA.hands.R.palm.position.clone(); actCam(hp.clone().add(V3(0.12, -0.5, 0.24)), hp.clone().add(V3(0, 0, 0.0)), 40, t); out3d(); GY.grade(12, { vig: 0.75 }); });
// 34.2-35.85 "I don't care what's burning up there." over her shoulder, his face three-quarter, only to her; the toss of the hand over his shoulder
shot(34.2, 35.85, 'm', (k, t) => { const h = stage(t); PHONE.visible = false; actCam(h.hM.clone().add(V3(0.5, -0.5, 0.04)), h.hK.clone().add(V3(-0.04, 0, -0.12)), 31, t); out3d(); GY.grade(13, { vig: 0.8 }); });
// 35.85-36.7 her face on "up there": the chin trembles; the fear drains out in one breath
shot(35.85, 36.7, 'm2', (k, t) => { const h = stage(t); PHONE.visible = false; NUM_K.visible = false; actCam(h.hM.clone().add(V3(-0.42, -0.85, 0.0)), h.hM.clone().add(V3(0, 0, 0.06)), 38, t); out3d(); GY.grade(13, { vig: 0.8 }); });
// 36.7-46.85 SILENT: the screen climbs 64 -> 80 -> 97 -> 100 behind his back; the boos turn to gasps; she cries and smiles; his own 71 becomes 100
shot(36.7, 38.7, 'n1', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5); NUM_K.visible = NUM_M.visible = false; look(c.clone().add(V3(0.05, 1.1, 0.12)), V3(0, 1.63, 7.0), 56 + k * 2); out3d(); GY.grade(14); });
shot(38.7, 40.2, 'n1b', (k, t) => { const h = stage(t); PHONE.visible = false; NUM_K.visible = false; actCam(h.hM.clone().add(V3(-0.5, -0.85, 0.02)), h.hM.clone().add(V3(0, 0, 0.1)), 36, t); out3d(); GY.grade(14); tears(t, h.hM, 38.75); });
shot(40.2, 41.8, 'n2', (k, t) => { stage(t); const S = GY.SC.position.clone().add(V3(0, 1.63, 0)); look(S.clone().add(V3(0.3, 7.0 - k * 0.8, -1.0)), S.clone(), 30); out3d(); GY.grade(15); });
shot(41.8, 45.2, 'n3', (k, t) => { const h = stage(t); PHONE.visible = false; NUM_K.visible = false; actCam(h.hM.clone().add(V3(-0.42, -0.92, 0.0)), h.hM.clone().add(V3(0, 0, 0.06)), 34 + k * 1.2, t); out3d(); GY.grade(16); tears(t, h.hM, 41.9); });
shot(45.2, 46.85, 'n4', (k, t) => { const h = stage(t); PHONE.visible = false; NUM_M.visible = false; actCam(h.hK.clone().add(V3(0.62, -0.85, 0.0)), h.hK.clone().add(V3(0, 0, 0.26)), 30, t); out3d(); GY.grade(16); });
// 46.85-50.1 "Two thousand people watch the number turn white." open on the white 100 and pull out over the crowd's heads
shot(46.85, 50.1, 'o', (k, t) => { stage(t, ['gym', 'K', 'mira', 'nb', 'nums']); const u = ss(k / 3.25); const S = GY.SC.position.clone().add(V3(0, 1.63, 0)); look(V3(lerp(0.3, 0.6, u), lerp(5.2, 17.5, u), lerp(7.0, 8.6, u)), S.clone().add(V3(0, 0, lerp(0, -0.8, u))), lerp(34, 24, u)); out3d(); GY.grade(17); });
// 50.1-53.7 "The only person in the gym who does not look is you." everyone faces the screen, he faces her
shot(50.1, 53.7, 'p', (k, t) => { const h = stage(t); PHONE.visible = false; look(h.hK.clone().add(V3(1.5, -2.5, 0.8)), h.hK.clone().lerp(h.hM, 0.3).add(V3(0, 0, -0.05)), 30 + k); out3d(); GY.grade(18); });
// 53.7-DUR "By morning, the clip has nine million views..." a phone in a hand: the clip, the counter, the comments
shot(53.7, DUR, 'q', (k, t) => { stage(t); look(V3(-0.9, 9.2, 5.6), V3(0, 1.46, 7.2), 36); out3d(); GY.grade(19); const clip = snapC(); const clean = document.createElement('canvas'); clean.width = W; clean.height = H; clean.getContext('2d').drawImage(clip, 0, 0);
  g.save(); g.filter = 'blur(14px) brightness(0.4)'; g.drawImage(clean, 0, 0); g.restore();
  const sc = 1 + k * 0.012; g.save(); g.translate(W / 2, H / 2 + 30); g.rotate(-0.045); g.scale(sc, sc); g.translate(-W / 2, -H / 2);
  const pw = 540, ph = 1020, px = W / 2 - pw / 2, py = 40; g.shadowColor = 'rgba(160,190,255,0.5)'; g.shadowBlur = 60; g.fillStyle = '#0c0a12'; g.beginPath(); g.roundRect(px, py, pw, ph, 50); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#3a3a4a'; g.lineWidth = 6; g.stroke();
  const vx = px + 20, vy = py + 90, vw = pw - 40, vh = vw * 9 / 16; g.drawImage(clean, W / 2 - 560, H / 2 - 315, 1120, 630, vx, vy, vw, vh);
  g.fillStyle = '#ffffff'; g.font = '800 40px "PB Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const views = Math.round(lerp(120000, 9200000, ss((t - 54.0) / 2.6))); g.fillText(views.toLocaleString('en-US') + ' views', px + 26, vy + vh + 62);
  const cm = [['why doesn\'t he turn around??', 57.2], ['bro didn\'t even look', 58.2], ['he doesn\'t need to.', 59.6]]; g.font = '600 28px "PB Mono", monospace'; let y = vy + vh + 100;
  cm.forEach(([txt, at]) => { if (t < at) return; const words = txt.split(' '), lines = ['']; for (const w of words) { const tr = (lines[lines.length - 1] + ' ' + w).trim(); if (g.measureText(tr).width > vw - 50) lines.push(w); else lines[lines.length - 1] = tr; }
    const bh = 30 + lines.length * 36; g.fillStyle = '#2a2836'; g.beginPath(); g.roundRect(vx, y, vw, bh, 22); g.fill(); g.fillStyle = '#d8d0e8'; lines.forEach((l, i) => g.fillText(l, vx + 22, y + 44 + i * 36)); y += bh + 18; });
  g.fillStyle = '#060608'; g.beginPath(); g.ellipse(px - 6, py + 640, 46, 120, -0.15, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(px + pw + 8, py + 430 + i * 110, 40, 50, 0.2, 0, 7); g.fill(); }
  g.restore(); FX.vignette(0.5); });
// two cel tears down her cheeks (screen space from her head)
function tears(t, head, t0) { if (t < t0) return; const c0 = head.clone().project(cam), top = head.clone().add(V3(0, 0, 0.16)).project(cam); const x = (c0.x + 1) / 2 * W, y = (1 - c0.y) / 2 * H, r = Math.hypot((top.x - c0.x) / 2 * W, (top.y - c0.y) / 2 * H);
  g.save(); for (const [ex, d] of [[-0.42, 0], [0.22, 0.9]]) { const k = ((t - t0 - d) % 2.4 + 2.4) % 2.4 / 2.4, tx = x + ex * r, ty = y + r * (0.18 + k * 0.6);
    g.globalAlpha = Math.min(1, (1 - k) * 2); g.fillStyle = '#bfe6ff'; g.strokeStyle = '#1a2a4a'; g.lineWidth = Math.max(2, r * 0.03); g.beginPath(); g.moveTo(tx, ty - r * 0.12); g.quadraticCurveTo(tx + r * 0.07, ty, tx, ty + r * 0.06); g.quadraticCurveTo(tx - r * 0.07, ty, tx, ty - r * 0.12); g.fill(); g.stroke();
    g.globalAlpha = 0.7; g.strokeStyle = '#d8f0ff'; g.lineWidth = Math.max(2, r * 0.025); g.beginPath(); g.moveTo(tx, y + r * 0.12); g.lineTo(tx, ty - r * 0.1); g.stroke(); } g.restore(); }

function placePhone(t, kind, nb, h) { const pa = nb.hands.R.palm.position.clone();
  const toCam = h.hM.clone().sub(pa).setZ(0).normalize(); PHONE.position.copy(pa).add(V3(0, 0, 0.07)).addScaledVector(toCam, 0.03);
  PHONE.up.set(0, 0, 1); PHONE.lookAt(PHONE.position.clone().add(V3(-toCam.x, -toCam.y, 0.55).normalize())); PHONE.visible = true; drawPhone(kind, t); }

// ================================================================ frame
let QA_RUN = false;
function runQA(fps = 5) { const CASTL = [MIRA, ...NB, OP], list = [];
  QA_RUN = true; for (const S of SHOTS) { if (S.id === 'q') continue; renderFrame(S.t0 + 0.02);   // q: the people are only a blurred clip inside the phone
 for (const ch of CASTL) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, S.t0 + 0.02, S.t1 - 0.02]); }
  const r = CK.qa(list, 0, 0, t => renderFrame(t), fps); QA_RUN = false; return r; }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  t = clamp(t, 0, DUR - 1e-4); curT = t;
  cache.clear(); for (const c of [MIRA, ...NB, OP, ANN]) c._c.clear();
  PHONE.visible = false;
  const S = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  S.fn(t - S.t0, t, S);
}
console.log('lm09 shots', SHOTS.length, 'crowd', CROWD.length);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
