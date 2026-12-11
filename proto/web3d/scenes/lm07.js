// lm07 "The calculator" (loyalty_meter chunk 7): the roof talk with Bram; the 1989 gaze fact; the cat goes from 3 to 4.
const CHUNK = 7;
//#include scenes/data/lm_tl.js
DUR = LM_TL['7'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

scene.background = hex('#9ac0dc'); scene.fog = new THREE.FogExp2(hex('#b8d0e0'), 0.004);
await loadSet('roof', async () => { LM.roof(); }); LOOKS.roof = { bg: hex('#9ac0dc'), fog: new THREE.FogExp2(hex('#b8d0e0'), 0.004) };
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade, B: BEDROOM };
});
const RO = LM.sets.roof.O, BO = BED.B.o;
grab('bed', () => { const L = new THREE.PointLight(hex('#9ab8ff'), 6, 4, 1.4); L.position.copy(BO).add(V3(-1.0, 0.9, 1.5)); scene.add(L); const L2 = new THREE.PointLight(hex('#ffc890'), 3, 3, 1.5); L2.position.copy(BO).add(V3(0.8, -1.2, 1.2)); scene.add(L2); });

// ================================================================ cast
const BRAM = person('bram', 'townsfolk', { seed: 61, female: false, s: 1.12, home: [RO.clone().add(V3(0.9, 0.2, 0)), Math.PI + 0.2], keys: [[0, P0()]] }); CASTL.push(BRAM);
const GIRLS = [71, 72, 73].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [RO.clone().add(V3(-3.2 - (i % 2) * 0.4, -3.6 - i * 0.75, 0)), Math.PI / 2], keys: CK.walkKeys(8.6 + i * 0.1, 0, 16, { L: 0.6, T: 0.55, sw: 0.1 }) }); CASTL.push(ch); return ch; });
const SAND = M(new THREE.BoxGeometry(0.12, 0.1, 0.05), toon('#f2d8a0', '#a07a40', { rim: '#fff0c8' }), 0.004); scene.add(SAND); GRP.bram.push(SAND);
const CAT = makeCat(); GRP.cat = [CAT];
const N = [makeNum(), makeNum(), makeNum()];
const K_ROOF = [RO.clone().add(V3(-0.2, 0, 0)), 0.1];
// ================================================================ ACTING (user 2026-12-11: "чтобы я чувствовал каждое слово"); pattern: lm10 ACT
// Kirito: shoves the photo at Bram on "Eighty-two", jabs it on "Every Thursday", taps the screen on "Dax's back room", opens his hand on "What else is it?";
// scoffs at "happy with my zeros"; "I know it's real" and "calculator" hit him (eyes up, then down and away); "her face" freezes him; defensive "Easy for you";
// points at the air over Bram's head on "a hundred"; "sixty-four" lands, he sinks; the phone goes down; eyes shut trying to see her face, then the 100.
// Bram: chews, leans to the photo, waits; waves at the girls; grins "Zero"; pats his chest; nods on "real"; points at the phone on "calculator"; open hand on "her face";
// looks down while Kirito snaps; looks up, shrugs "either"; offers half his sandwich, takes it back.
const PH = [0.45, -0.1, 1.28];
const KK = [[0, KP({ RH: PH, cR: 0.6, hp: 0.06, hyw: 0.08, lean: 0.06, LH: [0.06, 0.2, 0.74] })], [0.9, KP({ RH: [0.46, -0.1, 1.17], cR: 0.6, hp: 0.03, hyw: 0.11, lean: 0.07 }), 'io'], [1.75, KP({ RH: [0.47, -0.1, 1.19], cR: 0.6, hp: 0.06, hyw: 0.08, lean: 0.07 }), 'io'],
  [2.0, KP({ RH: [0.53, -0.08, 1.23], cR: 0.6, hp: 0.0, hyw: 0.08, lean: 0.11, shrug: 0.15 }), 'out'], [2.8, KP({ RH: [0.5, -0.09, 1.2], cR: 0.6, hp: 0.03, hyw: 0.08, lean: 0.1 }), 'io'], [3.3, KP({ RH: [0.5, -0.09, 1.2], cR: 0.6, hp: 0.06, hyw: 0.04, lean: 0.1 }), 'io'],
  [3.6, KP({ RH: [0.54, -0.08, 1.24], cR: 0.6, hp: 0.02, hyw: 0.06, lean: 0.12, shrug: 0.2 }), 'out'], [4.0, KP({ RH: [0.5, -0.09, 1.2], cR: 0.6, hp: 0.06, hyw: 0.08, lean: 0.11 }), 'io'], [4.3, KP({ RH: [0.54, -0.08, 1.23], cR: 0.6, hp: 0.0, hyw: 0.08, lean: 0.12, shrug: 0.15 }), 'out'],
  [4.9, KP({ RH: [0.48, -0.1, 1.18], cR: 0.6, LH: [0.3, 0.12, 1.05], cL: 0.7, ixL: 1, hp: 0.08, hyw: 0.06, lean: 0.1 }), 'io'], [5.3, KP({ RH: [0.48, -0.1, 1.18], cR: 0.6, LH: [0.44, 0.0, 1.14], cL: 0.8, ixL: 1, hp: 0.12, hyw: 0.04, lean: 0.12 }), 'out'],
  [5.55, KP({ RH: [0.48, -0.1, 1.18], cR: 0.6, LH: [0.4, 0.03, 1.18], cL: 0.8, ixL: 1, hp: 0.1, hyw: 0.04, lean: 0.12 }), 'io'], [5.85, KP({ RH: [0.48, -0.1, 1.18], cR: 0.6, LH: [0.45, 0.0, 1.14], cL: 0.8, ixL: 1, hp: 0.12, hyw: 0.04, lean: 0.12 }), 'out'],
  [6.4, KP({ RH: [0.44, -0.12, 1.16], cR: 0.6, LH: [0.38, 0.06, 1.13], cL: 0.7, ixL: 1, hp: 0.05, hyw: 0.08, lean: 0.1 }), 'io'],
  [6.95, KP({ RH: [0.36, -0.2, 1.12], cR: 0.6, LH: [0.4, 0.18, 1.1], cL: 0.1, puL: 1, hp: -0.04, hyw: 0.08, hr: 0.08, lean: 0.06, shrug: 0.15 }), 'io'],
  [7.5, KP({ RH: [0.36, -0.22, 1.12], cR: 0.6, LH: [0.43, 0.2, 1.13], cL: 0.05, puL: 1, hp: -0.07, hyw: 0.08, hr: 0.1, lean: 0.05, shrug: 0.45 }), 'out'],
  [8.3, KP({ RH: [0.34, -0.2, 1.1], cR: 0.6, LH: [0.4, 0.19, 1.09], cL: 0.1, puL: 1, hp: -0.03, hyw: 0.08, hr: 0.08, lean: 0.05, shrug: 0.3 }), 'io'],
  [9.0, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.08, 0.2, 0.78], hp: 0.05, hyw: 0.1 }), 'io'], [9.7, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.03, hyw: 0.04, hy: 0.02 }), 'io'],
  [10.25, KP({ RH: [0.2, -0.18, 0.9], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.0, hyw: -0.75, twist: -0.15 }), 'io'], [11.0, KP({ RH: [0.21, -0.18, 0.91], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.04, hyw: 0.08 }), 'io'],
  [12.0, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.0, hyw: 0.08, lean: -0.01 }), 'io'], [12.9, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.04, hyw: 0.06, lean: 0.02 }), 'io'],
  [13.9, KP({ RH: [0.26, -0.17, 0.98], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: -0.06, hyw: 0.2, lean: 0.0 }), 'io'], [14.6, KP({ RH: [0.25, -0.17, 0.96], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.04, hyw: 0.06 }), 'io'],
  [15.6, KP({ RH: [0.3, -0.12, 1.02], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.26, hyw: 0.0, lean: 0.05 }), 'io'], [16.6, KP({ RH: [0.31, -0.11, 1.03], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.28, hyw: -0.03, lean: 0.06 }), 'io'],
  [17.5, KP({ RH: [0.3, -0.12, 1.02], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.25, hyw: 0.0, lean: 0.05 }), 'io'], [18.0, KP({ RH: [0.3, -0.12, 1.02], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.04, hyw: 0.06, lean: 0.02 }), 'out'],
  [18.8, KP({ RH: [0.29, -0.12, 1.01], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.06, hyw: 0.08, lean: 0.02 }), 'io'], [19.95, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.14, hyw: 0.06, shrug: -0.12, slump: 0.3 }), 'out'],
  [20.6, KP({ RH: [0.21, -0.18, 0.91], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.17, hyw: -0.28, shrug: -0.1, slump: 0.35 }), 'io'], [21.4, KP({ RH: [0.21, -0.18, 0.91], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.2, hyw: -0.22, slump: 0.35 }), 'io'],
  [22.4, KP({ RH: [0.21, -0.18, 0.91], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.15, hyw: -0.12, slump: 0.3 }), 'io'], [23.3, KP({ RH: [0.22, -0.18, 0.92], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.0, hyw: 0.07, slump: 0.1 }), 'out'],
  [23.9, KP({ RH: [0.24, -0.17, 0.95], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: -0.02, hyw: 0.08, lean: -0.03, shrug: 0.3 }), 'io'],
  [24.5, KP({ RH: [0.26, -0.17, 0.98], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: -0.06, hyw: 0.08, lean: 0.03, shrug: 0.15 }), 'io'], [25.2, KP({ RH: [0.4, -0.12, 1.14], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: -0.04, hyw: 0.08, lean: 0.07, shrug: 0.2 }), 'out'],
  [25.7, KP({ RH: [0.3, -0.15, 1.02], cR: 0.6, LH: [0.06, 0.2, 0.76], hp: 0.0, hyw: 0.08, lean: 0.05 }), 'io'], [26.4, KP({ RH: [0.28, -0.16, 1.0], cR: 0.6, LH: [0.3, 0.14, 1.2], cL: 0.8, ixL: 1, hp: -0.04, hyw: 0.08, lean: 0.05 }), 'io'],
  [27.0, KP({ RH: [0.28, -0.16, 1.0], cR: 0.6, LH: [0.36, 0.26, 1.5], cL: 0.8, ixL: 1, hp: -0.1, hyw: 0.06, lean: 0.06, shrug: 0.25 }), 'out'], [27.5, KP({ RH: [0.28, -0.16, 1.0], cR: 0.6, LH: [0.34, 0.27, 1.47], cL: 0.8, ixL: 1, hp: -0.08, hyw: 0.06, lean: 0.06, shrug: 0.2 }), 'io'],
  [28.1, KP({ RH: [0.26, -0.17, 0.97], cR: 0.6, LH: [0.08, 0.2, 0.78], hp: 0.0, hyw: 0.08, lean: 0.04 }), 'io'], [28.9, KP({ RH: [0.26, -0.17, 0.97], cR: 0.6, LH: [0.07, 0.2, 0.77], hp: 0.03, hyw: 0.1, lean: 0.04 }), 'io'],
  [29.65, KP({ RH: [0.26, -0.17, 0.97], cR: 0.6, LH: [0.07, 0.2, 0.77], hp: -0.04, hyw: 0.08, lean: -0.03, shrug: 0.2 }), 'out'], [30.3, KP({ RH: [0.25, -0.17, 0.96], cR: 0.6, LH: [0.06, 0.2, 0.75], hp: 0.24, hyw: 0.04, lean: 0.04, slump: 0.5, shrug: -0.15 }), 'io'],
  [31.4, KP({ RH: [0.35, -0.12, 1.1], cR: 0.6, LH: [0.06, 0.2, 0.74], hp: 0.28, hyw: 0.02, slump: 0.5 }), 'io'], [32.3, KP({ RH: [0.2, -0.17, 0.9], cR: 0.6, LH: [0.05, 0.2, 0.73], hp: 0.33, hyw: 0.0, slump: 0.6, shrug: -0.3 }), 'io'],
  [33.4, KP({ RH: [0.05, -0.2, 0.75], cR: 0.6, LH: [0.04, 0.21, 0.72], hp: 0.38, hyw: -0.02, slump: 0.6, shrug: -0.2 }), 'io'],
  [34.0, KP({ RH: [0.05, -0.2, 0.75], cR: 0.6, hp: 0.0, hyw: 0.0, slump: 0.3 }), 'io'], [34.7, KP({ RH: [0.05, -0.2, 0.75], cR: 0.7, hp: -0.05, hr: 0.07, slump: 0.25, shrug: 0.15 }), 'io'], [35.4, KP({ RH: [0.05, -0.2, 0.75], cR: 0.8, hp: -0.03, hr: -0.05, slump: 0.25, shrug: 0.2 }), 'io'],
  [36.25, KP({ RH: [0.05, -0.2, 0.75], cR: 0.6, hp: -0.08, hr: 0.0, lean: -0.03, slump: 0.2, shrug: 0.1 }), 'out'], [37.0, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.15, slump: 0.45, shrug: -0.2 }), 'io'],
  [37.9, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.2, hyw: 0.08, slump: 0.45 }), 'io'], [39.0, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.22, hyw: 0.16, slump: 0.45 }), 'io'], [40.1, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.17, hyw: 0.06, slump: 0.4 }), 'io'],
  [41.1, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.26, hyw: 0.12, slump: 0.4 }), 'io'], [41.6, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.25, hyw: -0.02, slump: 0.4 }), 'io'], [42.0, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.24, hyw: 0.1, slump: 0.4 }), 'io'],
  [43.2, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.19, hyw: 0.02, slump: 0.45 }), 'io'], [44.4, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.24, hyw: -0.1, slump: 0.45 }), 'io'], [45.6, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.19, hyw: 0.02, slump: 0.4 }), 'io'],
  [46.9, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.17, hyw: 0.0, slump: 0.4 }), 'io'], [48.3, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.28, hyw: -0.04, slump: 0.55, shrug: -0.2 }), 'io'],
  [49.3, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.24, hyw: -0.02, slump: 0.55, shrug: -0.15 }), 'io'], [49.6, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.3, hyw: -0.02, slump: 0.55, shrug: -0.2 }), 'io'],
  [50.6, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.33, hyw: 0.02, slump: 0.6, shrug: -0.25 }), 'io'], [99, KP({ RH: [0.05, -0.2, 0.74], cR: 0.6, hp: 0.33, hyw: 0.02, slump: 0.6, shrug: -0.25 })]];
Object.assign(EMO, { kTense: { lid: 0.3, tilt: 0.25, lidB: 0.08, open: 1, pup: 0.95, lx: 0, ly: 0, by: 0.1, bin: -0.01, bout: 0.004, arch: 0.004, mouth: 'flat' },
  kHurt: { lid: 0.3, tilt: -0.55, lidB: 0.06, open: 1.0, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.03, bout: -0.014, arch: 0.004, mouth: 'flat' },
  kFlinch: { lid: 0.02, tilt: -0.2, lidB: 0.02, open: 1.16, pup: 0.68, lx: 0, ly: 0, by: 0.126, bin: 0.02, bout: -0.004, arch: 0.014, mouth: 'line' },
  kGuilt: { lid: 0.52, tilt: -0.6, lidB: 0.08, open: 0.95, pup: 1, lx: 0, ly: -0.5, by: 0.1, bin: 0.032, bout: -0.016, arch: 0.002, mouth: 'down' },
  kAsk: { lid: 0.2, tilt: -0.3, lidB: 0.04, open: 1.04, pup: 1, lx: 0, ly: 0, by: 0.116, bin: 0.024, bout: -0.008, arch: 0.01, mouth: 'flat' },
  kScoff: { lid: 0.45, tilt: 0.15, lidB: 0.16, open: 1, pup: 0.95, lx: 0.5, ly: 0.35, by: 0.104, bin: -0.008, bout: 0.004, arch: 0.004, mouth: 'flat' },
  kStrain: { lid: 0.95, tilt: -0.6, lidB: 0.22, open: 1, pup: 1, lx: 0, ly: 0, by: 0.097, bin: 0.03, bout: -0.014, arch: 0.002, mouth: 'flat' },
  kHollow: { lid: 0.06, tilt: -0.3, lidB: 0.02, open: 1.1, pup: 0.6, lx: 0, ly: 0, by: 0.118, bin: 0.024, bout: -0.01, arch: 0.012, mouth: 'flat' },
  kWarm: { lid: 0.3, tilt: -0.3, lidB: 0.16, open: 1, pup: 1.05, lx: 0, ly: 0, by: 0.11, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'smile' },
  kPeace: { lid: 0.48, tilt: -0.2, lidB: 0.2, open: 1, pup: 1, lx: 0, ly: 0, by: 0.106, bin: 0.01, bout: -0.004, arch: 0.008, mouth: 'smile' } });
K_FACE = [[[0, 'kTense'], [6.9, 'kAsk', 0.25], [8.6, 'kTense', 0.4], [10.2, 'watch', 0.3], [11.95, 'irrit', 0.2], [13.85, 'kScoff', 0.15], [14.7, 'irrit', 0.3], [15.6, 'sadK', 0.4], [17.95, 'kFlinch', 0.08], [18.5, 'kHurt', 0.4],
  [19.9, 'kGuilt', 0.3], [23.25, 'kFlinch', 0.08], [23.9, 'kTense', 0.3], [24.4, 'irrit', 0.15], [26.2, 'kTense', 0.3], [28.3, 'kHurt', 0.4], [29.6, 'kFlinch', 0.08], [30.2, 'kGuilt', 0.35], [33.85, 'kStrain', 0.3], [36.2, 'kHollow', 0.1],
  [37.2, 'lost', 0.5], [41.6, 'sadK', 0.4], [48.3, 'kGuilt', 0.4], [50.7, 'sadK'], [54.7, 'watch', 0.2], [56.4, 'soft', 1.0], [58.6, 'kWarm', 0.5], [64.9, 'kPeace', 0.8]],
  [3.0, 6.5, 9.2, 11.0, 13.8, 16.2, 18.9, 21.5, 26.0, 29.0, 32.6, 38.5, 41.3, 44.0, 47.4, 51.5, 54.9, 59.5, 63.0, 67.3],
  [[0, 0, -0.1], [5.0, 0.0, -0.3], [6.9, 0.0, 0.05], [10.15, -0.6, 0], [11.0, 0, 0.05], [13.85, 0.5, 0.35], [14.6, 0, 0.05], [15.5, 0, -0.5], [17.9, 0, 0.15], [20.5, -0.4, -0.2], [23.25, 0, 0.1], [26.6, 0.1, 0.5], [27.7, 0, 0.05],
    [30.2, 0, -0.5], [36.2, 0, 0.4], [37.2, 0, -0.2], [41.0, 0.3, -0.4], [41.6, 0, -0.3], [50.7, 0, -0.4], [54.7, -0.2, 0.4], [55.6, 0.4, -0.3], [56.5, 0.4, -0.5], [66.6, 0, 0.6], [67.1, 0.3, -0.5]]];
const BS = kw => MP(Object.assign({ RH: [0.3, -0.1, 1.15], RHc: CURL.hold, LH: [0.05, 0.22, 0.8], LHc: CURL.relax }, kw));
const B_KEYS = [[0, BS({ hp: 0.12 })], [1.0, BS({ hp: 0.15, hyw: 0.05 }), 'io'], [2.0, BS({ hp: 0.17, lean: 0.07 }), 'io'], [3.2, BS({ hp: 0.12, lean: 0.05, hyw: -0.04 }), 'io'], [4.3, BS({ hp: 0.02, lean: 0.02, hyw: 0.05 }), 'io'],
  [5.4, BS({ hp: 0.07, hr: 0.06 }), 'io'], [6.6, BS({ hp: 0.03, hr: 0.08, RH: [0.25, -0.12, 1.05] }), 'io'], [7.6, BS({ hp: 0.0, hr: 0.04, shrug: 0.12, RH: [0.24, -0.12, 1.02] }), 'io'],
  [8.6, BS({ hp: 0.04, hyw: 0.3, RH: [0.25, -0.12, 1.02] }), 'io'], [9.6, BS({ hp: 0.06, hyw: 0.55, twist: 0.1, LH: [0.33, 0.3, 1.1], LHc: CURL.open, RH: [0.25, -0.12, 1.02] }), 'io'],
  [10.6, BS({ hp: 0.04, hyw: 0.62, twist: 0.12, LH: [0.36, 0.32, 1.13], LHc: CURL.open, RH: [0.25, -0.12, 1.02] }), 'io'], [11.3, BS({ hp: 0.05, hyw: 0.45, twist: 0.08, LH: [0.3, 0.28, 1.06], LHc: CURL.open, RH: [0.25, -0.12, 1.02] }), 'io'],
  [11.95, BS({ hp: 0.0, hyw: 0.0, shrug: 0.3, LH: [0.14, 0.22, 0.88], RH: [0.25, -0.12, 1.04] }), 'out'], [12.6, BS({ hp: 0.04, hyw: 0.02, shrug: 0.0, LH: [0.1, 0.22, 0.84] }), 'io'],
  [13.3, BS({ hp: 0.0, RH: [0.28, -0.1, 1.1] }), 'io'], [13.7, BS({ hp: -0.04, lean: -0.02, LH: [0.18, 0.08, 1.2], LHc: CURL.open }), 'io'], [14.1, BS({ hp: -0.02, lean: -0.02, LH: [0.16, 0.08, 1.16], LHc: CURL.open }), 'io'],
  [14.6, BS({ hp: 0.05, shrug: 0.15, LH: [0.12, 0.2, 0.9] }), 'io'], [15.4, BS({ hp: 0.06, lean: 0.05, LH: [0.3, 0.2, 1.05] }), 'io'], [16.3, BS({ hp: 0.02, lean: 0.06, hr: 0.06, LH: [0.35, 0.18, 1.12], LHc: CURL.open }), 'io'],
  [17.2, BS({ hp: 0.04, lean: 0.07, hr: 0.04, LH: [0.34, 0.16, 1.1], LHc: CURL.open }), 'io'], [17.9, BS({ hp: 0.17, lean: 0.08, LH: [0.3, 0.16, 1.06], LHc: CURL.open }), 'out'], [18.4, BS({ hp: 0.04, lean: 0.06, LH: [0.2, 0.2, 0.95] }), 'io'],
  [19.2, BS({ hp: 0.02, lean: 0.08, LH: [0.36, 0.1, 1.12], LHc: CURL.point }), 'io'], [19.95, BS({ hp: 0.07, lean: 0.1, LH: [0.45, 0.06, 1.1], LHc: CURL.point }), 'out'], [20.8, BS({ hp: 0.06, lean: 0.08, LH: [0.38, 0.12, 1.08], LHc: CURL.point }), 'io'],
  [21.6, BS({ hp: 0.09, lean: 0.06, LH: [0.15, 0.2, 0.88] }), 'io'], [22.3, BS({ hp: 0.0, hr: 0.08, lean: 0.06, LH: [0.32, 0.2, 1.05], LHc: CURL.open }), 'io'], [23.3, BS({ hp: -0.02, hr: 0.11, lean: 0.08, LH: [0.36, 0.2, 1.08], LHc: CURL.open }), 'io'],
  [24.2, BS({ hp: 0.04, hr: 0.06, lean: 0.05, LH: [0.12, 0.2, 0.85] }), 'io'], [25.3, BS({ hp: 0.09, hyw: 0.05 }), 'io'], [26.6, BS({ hp: 0.13, hyw: -0.04 }), 'io'], [27.4, BS({ hp: 0.22, hyw: 0.0, RH: [0.25, -0.12, 1.0] }), 'io'],
  [28.2, BS({ hp: 0.19, RH: [0.25, -0.12, 1.0] }), 'io'], [28.7, BS({ hp: 0.0, RH: [0.25, -0.12, 1.0] }), 'io'], [29.6, BS({ hp: -0.02, hr: 0.06, LH: [0.3, 0.2, 1.0], LHc: CURL.open, RH: [0.25, -0.12, 1.0] }), 'io'],
  [30.6, BS({ hp: 0.02, hr: 0.08, shrug: 0.4, LH: [0.32, 0.24, 1.02], LHc: CURL.open, RH: [0.27, -0.14, 1.02] }), 'out'], [31.3, BS({ hp: 0.04, hr: 0.05, RH: [0.27, -0.12, 1.06] }), 'io'],
  [32.4, BS({ hp: 0.1, hyw: -0.1 }), 'io'], [33.6, BS({ hp: 0.06, hyw: 0.2 }), 'io'], [38.0, BS({ hp: 0.06, hyw: 0.15 }), 'io'], [39.2, BS({ hp: 0.03, hyw: -0.05 }), 'io'],
  [40.4, BS({ hp: 0.08, RH: [0.4, -0.1, 1.1] }), 'io'], [41.0, BS({ hp: 0.1, lean: 0.08, RH: [0.52, -0.06, 1.12] }), 'io'], [42.0, BS({ hp: 0.06, lean: 0.08, RH: [0.5, -0.06, 1.1] }), 'io'],
  [42.7, BS({ hp: 0.04, lean: 0.03, shrug: 0.2, RH: [0.3, -0.1, 1.12] }), 'io'], [43.6, BS({ hp: 0.02, hyw: 0.2 }), 'io'], [44.8, BS({ hp: -0.02, hyw: 0.3 }), 'io'], [46.0, BS({ hp: 0.0, hyw: 0.15 }), 'io'], [99, BS({ hp: 0.0, hyw: 0.15 })]];
const B_FACE = [[[0, 'normal, level, dash'], [2.0, 'normal, raised, dash', 0.2], [4.3, 'normal, sad, dash', 0.3], [7.5, 'normal, raised, o', 0.15], [8.4, 'normal, level, smile', 0.3], [11.9, 'happy, level, smile', 0.2], [13.3, 'normal, level, smile', 0.3],
  [15.3, 'normal, raised, smile', 0.3], [18.6, 'normal, level, dash', 0.3], [19.9, 'normal, frown, dash', 0.2], [22.1, 'normal, sad, dash', 0.3], [24.5, 'normal, level, dash', 0.3], [27.3, 'sleepy, sad, dash', 0.4], [28.6, 'normal, sad, smile', 0.3],
  [30.6, 'happy, sad, smile', 0.25], [31.6, 'normal, level, smile', 0.4], [40.4, 'normal, raised, smile', 0.3], [42.7, 'normal, level, smile', 0.3]],
  [3.2, 6.1, 8.5, 11.8, 14.4, 17.0, 19.0, 22.0, 24.6, 27.2, 30.0, 33.0, 39.5, 43.3, 45.8], [[0, 0, -0.4], [4.3, 0, 0.05], [8.5, 0.4, 0], [11.9, 0, 0.05], [27.3, 0, -0.6], [28.6, 0, 0.05], [40.4, 0, -0.2], [41.3, 0, 0.05], [43.6, 0.3, 0.1]]];
function roof(t, names = ['roof', 'K', 'bram']) { setLook('roof'); show(...names); const KJ = poseK(t, K_ROOF, KK);
  BRAM.keys = B_KEYS; BRAM.face = B_FACE;
  const BJ = poseP(BRAM, t); SAND.position.copy(BRAM.hands.R.palm.position).add(V3(0.03, 0, 0.05));
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.1)), t < 9 ? BJ.hc.clone() : KJ.hc.clone()); photoScreen(); return { KJ, BJ }; }
function photoScreen() { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0a0a12'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2244'; c.fillRect(20, 150, 320, 400); const gr = c.createRadialGradient(180, 330, 10, 180, 330, 150); gr.addColorStop(0, '#ffb060'); gr.addColorStop(1, 'rgba(255,150,60,0.1)'); c.fillStyle = gr; c.fillRect(40, 190, 280, 300); const rr = rng(5); for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(190,210,255,0.45)'; c.fillRect(20 + rr() * 320, 150 + rr() * 400, 2, 14 + rr() * 22); } c.strokeStyle = '#3a3a4a'; c.lineWidth = 10; c.strokeRect(40, 190, 280, 300); c.beginPath(); c.moveTo(180, 190); c.lineTo(180, 490); c.stroke(); drawNum(c, 180, 110, 82, 0.9);
  c.fillStyle = 'rgba(30,14,20,0.9)'; c.beginPath(); c.arc(130, 300, 30, 0, 7); c.fill(); c.fillRect(110, 325, 40, 120); c.beginPath(); c.arc(230, 290, 32, 0, 7); c.fill(); c.fillRect(210, 318, 44, 130); c.fillStyle = '#fff'; c.font = '600 22px "PB Mono", monospace'; c.fillText('Thu 7:41 PM', 30, 520); phoneTex.needsUpdate = true; }
const rGrade = s => baseGrade(s, { bloom: 0.3, tint: 'rgba(160,190,230,0.2)', vig: 0.4 });
const rel2 = (J, f, s2, u) => J.hc.clone().add(ap(J.Y, f, s2, u));
// 0-1.8 the roof at lunch, wind: he holds out the phone to Bram
shot(0, 1.8, 'a', (k, t) => { const { KJ, BJ } = roof(t); const c = KJ.hc.clone().lerp(BJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.6, 2.4, 0.4)), c.clone().add(V3(0, 0, -0.2)), 24); out3d(); rGrade(1); });
// 1.8-5.0 the photo: a wet window, two shapes behind it
shot(1.8, 5.0, 'b1', (k, t) => { const { BJ } = roof(t); look(BJ.hc.clone().lerp(PHONE.position, 0.3).add(V3(0, 0, 0.05)), PHONE.position.clone(), 40); out3d(); rGrade(2);
  g.save(); const iw = 330, ih = 696, ix = W - iw - 160, iy = 190; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
// 5.0-8.4 Kirito: "Dax's back room. What else is it?"
shot(5.0, 8.4, 'b2', (k, t) => { const { KJ } = roof(t); actCam(rel2(KJ, 1.2, -0.4, -0.12), KJ.hc.clone().add(V3(0, 0, -0.2)), 30, t); out3d(); rGrade(3); });
// 8.4-13.0 Bram chews, looks at the photo, at the girls passing: 0, 0, 0. "You know my number with every girl here? Zero."
shot(8.4, 13.0, 'c', (k, t) => { const { BJ } = roof(t, ['roof', 'K', 'bram', 'girl0', 'girl1', 'girl2']); for (const [i, gl2] of GIRLS.entries()) { const Jg = poseP(gl2, t); numAt(N[i], Jg.hc.clone(), 0, ss((t - 9.6 - i * 0.2) / 0.15), 1.4); }
  look(rel2(BJ, -1.1, 0.35, 0.25), RO.clone().add(V3(-3.2, -0.6, 1.3)), 26); out3d(); rGrade(4); });
// 13.0-18.6 "I'm happy with my zeros. When a girl laughs at my joke, I know it's real."
shot(13.0, 18.6, 'd1', (k, t) => { const { BJ } = roof(t); actCam(rel2(BJ, 0.9, 0.58, -0.08), BJ.hc.clone().add(V3(0, 0, -0.06)), 34 + k * 0.5, t); out3d(); rGrade(5); });
// 18.6-24.2 "You've lived with a calculator for three months. When did you last look at her face?" over Bram's shoulder on Kirito
shot(18.6, 22.0, 'd2', (k, t) => { const { KJ, BJ } = roof(t); actCam(rel2(BJ, -0.4, 0.68, 0.08), KJ.hc.clone().add(V3(0, 0, -0.02)), 34, t); out3d(); rGrade(6); });
shot(22.0, 23.2, 'd3', (k, t) => { const { BJ } = roof(t); actCam(rel2(BJ, 1.0, 0.35, -0.06), BJ.hc.clone().add(V3(0, 0, -0.03)), 36, t); out3d(); rGrade(6); });
// 23.2-24.2 reaction: "her face" freezes him
shot(23.2, 24.2, 'd4', (k, t) => { const { KJ } = roof(t); actCam(rel2(KJ, 0.95, 0.25, -0.06), KJ.hc.clone().add(V3(0, 0, -0.03)), 38, t); out3d(); rGrade(6); });
// 24.2-28.4 Kirito: "Easy for you. Nobody's ever been a hundred for you."
shot(24.2, 28.4, 'e', (k, t) => { const { KJ } = roof(t); actCam(rel2(KJ, 1.15, -0.42, -0.1), KJ.hc.clone().add(V3(0, 0, -0.06)), 31, t); out3d(); rGrade(7); });
// 28.4-31.4 Bram: "Nobody's ever been sixty-four for me either."
shot(28.4, 29.55, 'f', (k, t) => { const { BJ } = roof(t); actCam(rel2(BJ, 1.1, 0.4, -0.08), BJ.hc.clone().add(V3(0, 0, -0.06)), 33, t); out3d(); rGrade(8); });
// 29.55-31.4 reaction: "sixty-four" lands; he sinks
shot(29.55, 31.4, 'f2', (k, t) => { const { KJ } = roof(t); actCam(rel2(KJ, 0.95, 0.25, -0.1), KJ.hc.clone().add(V3(0, 0, -0.06)), 36, t); out3d(); rGrade(8); sadGrade(0.15); });
// 31.4-33.7 HOLD: Kirito, silent, the phone slowly lowering
shot(31.4, 33.7, 'g', (k, t) => { const { KJ } = roof(t); look(rel2(KJ, 1.25, -0.45, -0.45), KJ.hip.clone().add(V3(0, 0, 0.3)), 28); out3d(); rGrade(9); sadGrade(0.3); });
// 33.7-37.9 "You try to remember her face. You remember a number." eyes closed; a ghost of the 100 instead of a face
shot(33.7, 37.9, 'h', (k, t) => { const { KJ } = roof(t, ['roof', 'K']); actCam(rel2(KJ, 1.05, 0.0, 0.02), KJ.hc.clone().add(V3(0, 0, 0.08)), 32 + k, t); out3d(); rGrade(10);
  const a = ss((t - 36.1) / 0.4); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = (0.3 + 0.55 * a) * (0.85 + 0.15 * Math.sin(t * 13)); g.filter = `blur(${(1 - a) * 18}px)`; drawNum(g, W * 0.5, H * 0.13, 100, 1.5); g.restore(); });
// 37.9-46.8 the fact (1989): two strangers, two minutes of eye contact; a sticker over the two friends on the roof
shot(37.9, 46.8, 'i', (k, t) => { const { KJ, BJ } = roof(t); const c = KJ.hc.clone().lerp(BJ.hc, 0.5); if (t < 40.9) look(c.clone().add(ap(KJ.Y, -1.2, 2.6, 0.6)), c.clone().add(V3(0, 0, -0.1)), 24 + k * 1.2); else look(c.clone().add(ap(KJ.Y, 0.4 + (t - 40.9) * 0.06, 1.5, 0.05)), c.clone().add(V3(0, 0, 0.0)), 30); out3d(); rGrade(11);
  FX.sticker(t, { t0: 38.4, t1: 46.3, big: '2 minutes', cap: 'of eye contact: strangers felt more love', src: 'Kellerman, Lewis & Laird, 1989', at: [W * 0.64, H * 0.26], ang: -0.08, w: 820 }); });
// 46.8-50.7 "In three months, you have not given her two minutes."
shot(46.8, 50.7, 'j', (k, t) => { const { KJ } = roof(t, ['roof', 'K']); actCam(rel2(KJ, 0.95, -0.22, -0.14), KJ.hc.clone().add(V3(0, 0, -0.06)), 36 + k, t); out3d(); rGrade(12); sadGrade(0.4); });
// ---- 50.7-68.6 his room, night: he sits on the floor by the window; phone face down; the cat comes down and sits against his leg: 3 -> 4
// room acting: the phone in his hand, then face down; the cat jumps: he looks up, then down at her; his hand hovers, settles on her back (3 -> 4), strokes;
// "You did not check": his eyes start up toward the number and come back to the cat
const KF = kw => add(KFLOOR, Object.assign({ life: 0 }, kw)), CATH = (x, kw = {}) => KF(Object.assign({ hp: 0.32, hyw: 0.55, LH: [x, 0.21, 0.86], cL: 0.3 }, kw));
const KROOM = [[0, KF({ hp: 0.3, RH: [0.42, -0.12, 0.5], cR: 0.6 })], [50.7, KF({ hp: 0.3, RH: [0.42, -0.12, 0.5], cR: 0.6 })], [51.5, KF({ hp: 0.33, hr: 0.05, RH: [0.44, -0.12, 0.53], cR: 0.6 }), 'io'],
  [52.0, KF({ hp: 0.26, RH: [0.5, -0.1, 0.32], cR: 0.6 }), 'io'], [52.7, KF({ hp: 0.22, RH: [0.5, -0.1, 0.32], cR: 0.3 }), 'io'], [53.5, KF({ hp: 0.18, RH: [0.42, -0.14, 0.42], slump: 0.4 }), 'io'],
  [54.4, KF({ hp: 0.21, hyw: 0.05, slump: 0.45 }), 'io'], [54.75, KF({ hp: -0.1, hyw: -0.12, shrug: 0.15, slump: 0.2 }), 'out'], [55.4, KF({ hp: 0.1, hyw: 0.25, slump: 0.2 }), 'io'],
  [56.0, KF({ hp: 0.3, hyw: 0.55, hr: 0.05 }), 'io'], [56.8, KF({ hp: 0.34, hyw: 0.58, hr: 0.06, LH: [0.1, 0.24, 0.98], cL: 0.2 }), 'io'], [57.6, KF({ hp: 0.32, hyw: 0.55, LH: [0.0, 0.23, 0.96], cL: 0.2 }), 'io'],
  [58.4, CATH(-0.07), 'io'], [59.4, CATH(-0.13, { hr: 0.05 }), 'io'], [60.4, CATH(-0.06), 'io'], [61.4, CATH(-0.13, { hp: 0.3, hr: 0.06 }), 'io'], [62.4, CATH(-0.06, { hr: 0.08 }), 'io'], [63.4, CATH(-0.13, { hr: 0.1 }), 'io'],
  [64.4, CATH(-0.06, { hr: 0.1 }), 'io'], [65.3, CATH(-0.12, { hp: 0.28, hr: 0.12 }), 'io'], [66.6, CATH(-0.08, { hp: 0.12, hyw: 0.42, hr: 0.06 }), 'io'], [67.15, CATH(-0.1, { hp: 0.32, hyw: 0.55, hr: 0.1 }), 'io'],
  [68.0, CATH(-0.05, { hr: 0.1 }), 'io'], [99, CATH(-0.05, { hr: 0.1 })]];
const SILL = BO.clone().add(V3(0.45, 1.25, 0.62)), FLOOR = BO.clone().add(V3(0.05, -0.55, 0));
function catAt(t) { const u = ss((t - 54.6) / 1.1); const p = SILL.clone().lerp(BO.clone().add(V3(-0.2, -0.6, 0)), u); p.z += Math.sin(Math.PI * u) * 0.25; const walk = ss((t - 55.8) / 1.2); p.add(V3(0.1 * walk, -0.12 * walk, 0)); CAT.position.copy(p);
  CAT.rotation.z = t < 55.8 ? -2.0 : lerp(-2.0, -1.0, walk); CAT.userData.pose(t, t > 56.5 ? 0.6 : null); return CAT.localToWorld(V3(0.1, 0, 0.35)); }
function room(t) { setLook('bed'); show('bed', 'K', 'cat'); BED.live(t); const KJ = poseK(t, [FLOOR, Math.PI / 2 + 0.2], KROOM);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hip.clone(); if (t < 52.6) phoneAt(pa.clone().add(V3(0, 0, 0.05)), KJ.hc.clone()); else { PHONE.position.copy(FLOOR.clone().add(V3(-0.45, -0.05, 0.006))); PHONE.rotation.set(Math.PI, 0, 0.4); PHONE.visible = true; }
  const ch = catAt(t); numAt(N[0], ch, t < 58.6 ? 3 : 4, ss((t - 51.5) / 0.2), popAt(t, [58.6]), 0.22); return { KJ, ch }; }
const bGrade = s => { BED.grade(s); };
shot(50.7, 54.6, 'k1', (k, t) => { const { KJ } = room(t); look(BO.clone().add(V3(-1.2, -1.45, 1.3)), BO.clone().add(V3(0.3, 0.3, 0.4)), 24); out3d(); bGrade(13); });
shot(54.6, 57.6, 'k2', (k, t) => { const { ch } = room(t); look(BO.clone().add(V3(-0.9, -1.5, 0.8)), ch.clone().add(V3(0, 0, -0.1)), 30); out3d(); bGrade(14); });
shot(57.6, 60.9, 'k3', (k, t) => { const { KJ, ch } = room(t); const c = ch.clone().lerp(KJ.hc, 0.4); look(ch.clone().add(V3(1.0, -1.1, 0.45)), c.clone(), 30 + k); out3d(); bGrade(15); });
// 60.9-64.9 "Four. For the first time in two years." the cat close, the 4
shot(60.9, 64.9, 'l1', (k, t) => { const { ch } = room(t); look(ch.clone().add(V3(0.5, -0.7, 0.12)), ch.clone().add(V3(0, 0, 0.06)), 34); out3d(); bGrade(16); });
// 64.9-68.6 "You did not call it. You did not check." his face, soft, in the dark
shot(64.9, DUR, 'l2', (k, t) => { const { KJ } = room(t); actCam(rel2(KJ, 0.6, 0.55, -0.04), KJ.hc.clone().add(V3(0, 0, -0.05)), 34 + k, t); out3d(); bGrade(17); });

console.log('lm07 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
