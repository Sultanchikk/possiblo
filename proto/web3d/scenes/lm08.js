// lm08 "Seventy-one" (loyalty_meter chunk 8): he stops answering; dinner with mum; his 71 from her side; the post; notice, leaflet, look; the poster; "Friday. Please come."
const CHUNK = 8;
//#include scenes/data/lm_tl.js
DUR = LM_TL['8'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

const SCH = await loadSet('school', async () => {
//#include sets/school.js
  schoolBuild();
  return { live: schoolLive, grade: schoolGrade };
});
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
// the festival poster on a classroom door (corridor, left wall door at y 14)
grab('school', () => { const pc = texCanvas(512, 720, (c, w, h) => { c.fillStyle = '#2a0f44'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c84a'; c.font = '900 70px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('WINTER', w / 2, 130); c.fillText('FESTIVAL', w / 2, 210);
  c.fillStyle = '#ffffff'; c.font = '800 56px "PB Mono", monospace'; c.fillText('FRIDAY', w / 2, 320); c.fillStyle = '#ff5aa8'; c.beginPath(); c.roundRect(60, 400, w - 120, 130, 65); c.fill(); c.fillStyle = '#fff'; c.font = '900 80px "PB Big", sans-serif'; c.fillText('KISS CAM', w / 2, 495);
  c.fillStyle = '#e8e4f0'; c.font = '600 30px "PB Mono", monospace'; c.fillText('numbers on the big screen', w / 2, 610); });
  plane(0.7, 0.98, new THREE.MeshBasicMaterial({ map: pc }), V3(-1.56, 14.0, 1.5), V3(1, 0, 0)); });
// Mira's kitchen table props: the notice, the leaflet, a newspaper
const NOTICE = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2a2a'; c.font = '800 38px "PB Big", sans-serif'; c.fillText('COUNSELLING NOTICE', 30, 80); c.font = '600 28px "PB Mono", monospace'; c.fillText('Partner: Kirito', 30, 160);
  c.fillStyle = '#d0202a'; c.font = '900 44px "PB Mono", monospace'; c.fillText('INDEX WARNING: 71', 30, 240); c.fillStyle = '#999'; for (let i = 0; i < 8; i++) c.fillRect(30, 300 + i * 34, w - 80 - (i % 3) * 50, 10); });
const LEAF = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#ffe8a0'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a3a6a'; c.font = '900 52px "PB Big", sans-serif'; c.fillText('NORTHFIELD', 30, 90); c.fillText('BANK', 30, 150); c.fillStyle = '#d0202a'; c.font = '800 40px "PB Mono", monospace'; c.fillText('Below 70?', 30, 260); c.fillStyle = '#2a2a2a'; c.font = '600 30px "PB Mono", monospace'; c.fillText('Talk to us before', 30, 330); c.fillText('your next loan.', 30, 370); });
grab('mprops', () => { plane(0.21, 0.28, toon('#ffffff', '#b0a898', { map: NOTICE, rimAmt: 0 }), V3(1.8, 1.6, 0.83), V3(0, 0, 1), V3(0, 1, 0)); const lf = plane(0.21, 0.28, toon('#ffffff', '#b0a898', { map: LEAF, rimAmt: 0 }), V3(2.12, 1.66, 0.831), V3(0, 0, 1), V3(0.2, 1, 0).normalize()); void lf;
  plane(1.5, 1.1, toon('#3a5a8a', '#14243a', { rimAmt: 0 }), V3(1.95, 1.75, 0.825), V3(0, 0, 1), V3(0, 1, 0)); });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(-1.05, 18.6, 0), 0], keys: [[0, SITP()]], face: [[[0, 'sleepy, sad, dash']], [], []] }); CASTL.push(MIRA);
const MOM = person('mom', 'mother', { home: [V3(1.95, 2.3, 0), -Math.PI / 2], keys: [[0, SITP()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MOM);
const MMP = (z, kw = {}) => SITP(Object.assign({ life: 0, LH: [0.35, 0.16, z], RH: [0.35, -0.16, z], LHc: CURL.grip, RHc: CURL.grip, hp: 0.1 }, kw));
const MMOM = person('mmom', 'townsfolk', { seed: 58, female: true, home: [V3(1.95, 2.3, 0), -Math.PI / 2], keys: [[0, MMP(1.12)], [31.2, MMP(1.12)], [32.3, MMP(1.13, { hp: 0.13 }), 'io'], [33.55, MMP(1.12, { hp: 0.1 }), 'io'], [33.85, MMP(1.03, { hp: -0.05, hr: 0.05 }), 'out'], [34.6, MMP(1.03, { hp: -0.04, hr: 0.07 }), 'io'], [99, MMP(1.03, { hp: -0.04, hr: 0.07 })]], face: [[[0, 'normal, frown, dash']], [33.0], [[33.7, 0.6, 0.0]]] }); CASTL.push(MMOM);
const PAPER = M(new THREE.BoxGeometry(0.5, 0.01, 0.34), toon('#e8e4d8', '#8a8478', { rim: '#ffffff' }), 0.004); scene.add(PAPER); GRP.mmom.push(PAPER);
const GIRLS = [71, 72].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [V3(0.55 + i * 0.5, 16.8 + i * 0.35, 0), Math.PI / 2 + 1.9], keys: [[0, P0({ lean: 0.1, hyw: i ? -0.4 : 0.4, RH: i ? [0.3, -0.05, 1.42] : [0.3, -0.12, 1.1], RHc: i ? CURL.cup : CURL.relax, RHr: i ? 1.2 : 0 })]], face: [[[0, i ? 'normal, raised, o' : 'normal, level, smirk']], [], [[0, -0.3, -0.2], [6.8, -0.2, 0.9]]] }); CASTL.push(ch); return ch; });
const KIDS = [81, 82].map((sd, i) => { const ch = person('kid' + i, 'townsfolk', { seed: sd, female: !!i, home: [V3(-0.6 + i * 0.5, 15.2 + i * 0.4, 0), Math.PI + 0.3], keys: [[0, P0({ RH: i ? [0.5, -0.1, 1.4] : [0.3, -0.15, 1.0], RHc: i ? CURL.point : CURL.relax, lean: 0.05 })]], face: [[[0, 'happy, raised, smile']], [], []] }); CASTL.push(ch); return ch; });
const N = [makeNum(), makeNum()];
// ================================================================ ACTING (user 2026-12-11: "чтобы я чувствовал каждое слово"); pattern: lm10 ACT
// Kirito: reads her messages, the thumb hesitates; a small shrug on "giving her space"; locks the phone, looks away. Dinner: eyes on the counter app;
// freezes on "Is Mira okay?", answers the phone, glances up on "seventy-nine"; "I asked if she's okay" lifts his head to her, the phone goes down.
// Gate: avoids her eyes; "Please come" he looks away; "something for you" his eyes drop; "goodbye" lands.
// Mira: on the bench looks up the corridor for him, then down; shrinks when the girls glance. Out of breath at the gate: hands on knees, "Friday" head up,
// "Please come" hands together, "something for you" a hand to her coat pocket (the letter of lm10). Mum: leans in, open hand; pulls back at "seventy-nine"; puts the fork down.
Object.assign(EMO, { kHurt: { lid: 0.3, tilt: -0.55, lidB: 0.06, open: 1.0, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.03, bout: -0.014, arch: 0.004, mouth: 'flat' },
  kFlinch: { lid: 0.02, tilt: -0.2, lidB: 0.02, open: 1.16, pup: 0.68, lx: 0, ly: 0, by: 0.126, bin: 0.02, bout: -0.004, arch: 0.014, mouth: 'line' },
  kGuilt: { lid: 0.52, tilt: -0.6, lidB: 0.08, open: 0.95, pup: 1, lx: 0, ly: -0.5, by: 0.1, bin: 0.032, bout: -0.016, arch: 0.002, mouth: 'down' },
  kDread: { lid: 0.34, tilt: -0.45, lidB: 0.1, open: 1.0, pup: 0.85, lx: 0, ly: 0, by: 0.108, bin: 0.028, bout: -0.012, arch: 0.004, mouth: 'flat' } });
K_FACE = [[[0, 'watch'], [1.4, 'sadK', 0.5], [2.2, 'watch', 0.4], [9.8, 'watch'], [10.85, 'stare', 0.1], [12.8, 'watch', 0.3], [15.45, 'kFlinch', 0.08], [16.6, 'kHurt', 0.35], [17.7, 'watch'], [20.0, 'kHurt', 0.4], [21.5, 'watch', 0.5],
  [40.5, 'watch'], [41.5, 'kHurt', 0.3], [42.7, 'watch', 0.3], [44.3, 'kDread', 0.3], [47.45, 'kGuilt', 0.3]],
  [2.7, 8.1, 11.6, 14.2, 16.5, 19.9, 22.5, 29.4, 36.4, 41.4, 43.1, 44.25, 47.45, 49.4],
  [[0, 0, -0.5], [3.6, -0.4, -0.2], [9.8, 0, -0.6], [13.55, 0, 0.05], [14.2, 0, -0.6], [15.95, 0, 0.15], [17.7, 0, 0], [19.95, -0.5, 0], [21.5, 0, 0], [40.5, -0.3, 0], [41.45, 0, 0.05], [42.65, -0.5, -0.1], [44.3, 0, -0.4], [47.45, 0, -0.5]]];
const KA = [[0, KP({ hp: 0.35, RH: [0.32, -0.05, 1.18], cR: 0.6 })], [0.8, KP({ hp: 0.37, hr: 0.04, RH: [0.33, -0.05, 1.19], cR: 0.6 }), 'io'], [1.5, KP({ hp: 0.33, hr: -0.04, RH: [0.31, -0.06, 1.17], cR: 0.65 }), 'io'],
  [2.3, KP({ hp: 0.3, shrug: 0.18, RH: [0.32, -0.05, 1.18], cR: 0.6 }), 'io'], [3.0, KP({ hp: 0.22, shrug: 0.0, RH: [0.28, -0.08, 1.1], cR: 0.6 }), 'io'], [3.6, KP({ hp: 0.1, hyw: -0.18, RH: [0.12, -0.18, 0.9], cR: 0.6 }), 'io'], [99, KP({ hp: 0.1, hyw: -0.18, RH: [0.12, -0.18, 0.9], cR: 0.6 })]];
const MB = kw => SITP(Object.assign({ life: 0, hp: 0.3, LH: [0.3, 0.06, 0.92], RH: [0.3, -0.06, 0.92], LHc: CURL.relax, RHc: CURL.relax }, kw));
const MBK = [[0, MB({ hp: 0.34 })], [4.25, MB({ hp: 0.34 })], [5.0, MB({ hp: 0.36, LH: [0.31, 0.05, 0.93] }), 'io'], [5.45, MB({ hp: 0.0, hyw: 0.32 }), 'io'], [6.2, MB({ hp: 0.32, hyw: 0.05 }), 'io'],
  [6.9, MB({ hp: 0.34, hyw: 0.02, LH: [0.31, 0.04, 0.93] }), 'io'], [7.6, MB({ hp: 0.4, hyw: -0.1, shrug: 0.35, LHc: CURL.grip, RHc: CURL.grip, LH: [0.3, 0.03, 0.94], RH: [0.3, -0.03, 0.93] }), 'io'],
  [8.6, MB({ hp: 0.38, hyw: -0.06, shrug: 0.4, LHc: CURL.grip, RHc: CURL.grip, LH: [0.31, 0.03, 0.95], RH: [0.3, -0.03, 0.94] }), 'io'], [9.8, MB({ hp: 0.4, hyw: -0.1, shrug: 0.35, LHc: CURL.grip, RHc: CURL.grip, LH: [0.3, 0.03, 0.94], RH: [0.3, -0.03, 0.93] }), 'io']];
const MBF = [[[0, 'sleepy, sad, dash'], [5.4, 'normal, raised, dash', 0.3], [6.2, 'sleepy, sad, dash', 0.4], [7.6, 'normal, sad, dash', 0.2]], [5.2, 6.15, 8.6], [[4.25, 0, -0.6], [5.35, 0.4, 0.3], [6.2, 0, -0.6], [7.55, 0.4, -0.3]]];
const KD = kw => add(KSIT, Object.assign({ life: 0, RH: [0.36, -0.08, 0.86], cR: 0.6, LH: [0.34, 0.16, 0.82] }, kw));
const KDIN = [[0, KD({ hp: 0.35 })], [9.8, KD({ hp: 0.35 })], [10.5, KD({ hp: 0.37, RH: [0.37, -0.06, 0.88] }), 'io'], [10.9, KD({ hp: 0.36 }), 'io'], [11.8, KD({ hp: 0.34, hr: 0.05 }), 'io'], [12.8, KD({ hp: 0.3 }), 'io'],
  [13.6, KD({ hp: 0.08, hyw: 0.05 }), 'io'], [14.2, KD({ hp: 0.3 }), 'io'], [15.0, KD({ hp: 0.33, RH: [0.37, -0.06, 0.88] }), 'io'], [15.5, KD({ hp: 0.35 }), 'io'], [16.1, KD({ hp: 0.16 }), 'io'],
  [16.7, KD({ hp: 0.02, RH: [0.42, -0.08, 0.78], shrug: 0.1 }), 'io'], [17.4, KD({ hp: 0.05, slump: 0.3, RH: [0.42, -0.08, 0.78] }), 'io'], [99, KD({ hp: 0.05, slump: 0.3, RH: [0.42, -0.08, 0.78] })]];
const MM = kw => SITP(Object.assign({ life: 0, hp: 0.05, RH: [0.45, -0.1, 0.86], RHc: CURL.grip }, kw));
const MOMK = [[0, MM({ hp: 0.12 })], [9.8, MM({ hp: 0.12 })], [10.4, MM({ hp: 0.02 }), 'io'], [10.8, MM({ hp: 0.0, lean: 0.1, hr: 0.08, LH: [0.42, 0.12, 0.9], LHc: CURL.open }), 'io'], [11.6, MM({ hp: 0.02, lean: 0.12, hr: 0.1, LH: [0.44, 0.1, 0.9], LHc: CURL.open }), 'io'],
  [12.5, MM({ hp: 0.03, lean: 0.1, hr: 0.06, LH: [0.42, 0.12, 0.9], LHc: CURL.open }), 'io'], [13.6, MM({ hp: -0.05, lean: 0.02, LH: [0.3, 0.16, 0.88] }), 'io'], [14.6, MM({ hp: -0.02, lean: 0.0, LH: [0.3, 0.16, 0.88] }), 'io'],
  [15.3, MM({ hp: 0.05, lean: 0.08, RH: [0.4, -0.12, 0.82], RHc: CURL.relax, LH: [0.3, 0.16, 0.88] }), 'out'], [16.0, MM({ hp: 0.1, lean: 0.14, RH: [0.4, -0.12, 0.82], RHc: CURL.relax, LH: [0.4, 0.1, 0.86] }), 'io'],
  [16.6, MM({ hp: 0.16, lean: 0.14, RH: [0.4, -0.12, 0.82], RHc: CURL.relax, LH: [0.4, 0.1, 0.86] }), 'out'], [17.0, MM({ hp: 0.04, lean: 0.13, RH: [0.4, -0.12, 0.82], RHc: CURL.relax, LH: [0.4, 0.1, 0.86] }), 'io'], [99, MM({ hp: 0.04, lean: 0.13, RH: [0.4, -0.12, 0.82], RHc: CURL.relax, LH: [0.4, 0.1, 0.86] })]];
const MOMF = [[[0, 'normal, level, dash'], [10.4, 'normal, raised, dash', 0.3], [10.8, 'normal, sad, dash', 0.3], [13.6, 'normal, frown, dash', 0.2], [17.0, 'normal, sad, dash', 0.4]], [10.2, 12.6, 14.9, 17.2], [[9.8, 0, -0.3], [10.35, 0, 0.05], [13.6, 0, 0.1]]];
const KG8 = [[0, KP({ hp: 0.0 })], [17.7, KP({ hp: 0.0 })], [18.8, KP({ hp: 0.04, hyw: -0.1 }), 'io'], [20.0, KP({ hp: 0.02, hyw: -0.35 }), 'io'], [21.2, KP({ hp: 0.08, hyw: -0.2 }), 'io'], [22.5, KP({ hp: 0.04, hyw: -0.28 }), 'io'],
  [24.0, KP({ hp: -0.02, hyw: -0.02, shrug: 0.38 }), 'out'], [25.0, KP({ hp: 0.12, hyw: -0.26, shrug: 0.2 }), 'io'], [26.1, KP({ hp: 0.08, hyw: -0.2, shrug: 0.2 }), 'io'],
  [40.5, KP({ hp: 0.08, hyw: -0.2 })], [41.5, KP({ hp: 0.04, hyw: 0.0 }), 'io'], [42.7, KP({ hp: 0.06, hyw: -0.25 }), 'io'], [43.6, KP({ hp: 0.1, hyw: -0.2, shrug: 0.1 }), 'io'], [44.3, KP({ hp: 0.16, hyw: -0.05, shrug: 0.25 }), 'io'],
  [45.2, KP({ hp: 0.18, hyw: -0.04, shrug: 0.2 }), 'io'], [45.9, KP({ hp: 0.12, hyw: -0.02, shrug: 0.15 }), 'io'], [47.4, KP({ hp: 0.15, hyw: 0.0, shrug: 0.12 }), 'io'], [47.8, KP({ hp: 0.25, shrug: -0.1, slump: 0.3 }), 'io'],
  [48.8, KP({ hp: 0.22, hyw: 0.03, shrug: -0.1, slump: 0.35 }), 'io'], [49.8, KP({ hp: 0.26, hyw: -0.02, shrug: -0.12, slump: 0.35 }), 'io'], [99, KP({ hp: 0.26, hyw: -0.02, shrug: -0.12, slump: 0.35 })]];
const MG = kw => MP(Object.assign({ LH: [0.05, 0.2, 0.85], RH: [0.1, -0.2, 1.0], RHc: CURL.grip }, kw));
const MGATE = [[0, MG({ hp: 0.05 })], [17.7, MG({ hp: 0.05 })], [18.9, MG({ hp: 0.02, hr: 0.04 }), 'io'], [19.85, MG({ hp: -0.14 }), 'io'], [21.0, MG({ hp: -0.11, hr: 0.06 }), 'io'], [22.1, MG({ hp: -0.06, shrug: -0.2, slump: 0.3 }), 'io'],
  [23.5, MG({ hp: 0.06, shrug: -0.25, slump: 0.4 }), 'io'], [24.3, MG({ hp: -0.12, hr: -0.08, shrug: 0.1, slump: 0.25 }), 'io'], [25.6, MG({ hp: 0.08, shrug: -0.25, slump: 0.45 }), 'io'], [99, MG({ hp: 0.08, shrug: -0.25, slump: 0.45 })]];
const MRUN = CK.walkKeys(39.6, -1.6, 4, { L: 0.8, T: 0.3, sw: 0.06, base: P0({ lean: 0.2 }) }).filter(k => k[0] < 41.3);
const MH = kw => MP(Object.assign({ LH: [0.08, 0.2, 0.85], RH: [0.08, -0.2, 0.85] }, kw));
const MHEAR = MRUN.concat([[41.3, MH({ lean: 0.3, hp: 0.12, shrug: 0.3, LH: [0.24, 0.18, 0.66], RH: [0.24, -0.18, 0.66] }), 'io'], [41.55, MH({ lean: 0.28, hp: -0.12, shrug: 0.0, LH: [0.24, 0.18, 0.66], RH: [0.24, -0.18, 0.66] }), 'io'],
  [41.85, MH({ lean: 0.27, hp: -0.1, shrug: 0.25, LH: [0.24, 0.18, 0.67], RH: [0.24, -0.18, 0.67] }), 'io'], [42.2, MH({ lean: 0.14, hp: -0.04, shrug: 0.05 }), 'io'],
  [42.75, MH({ lean: 0.08, hp: 0.0, hr: 0.08, shrug: 0.15, LH: [0.25, 0.04, 1.12], RH: [0.25, -0.06, 1.12], LHc: CURL.grip, RHc: CURL.grip }), 'io'], [43.5, MH({ lean: 0.08, hp: 0.04, hr: 0.11, shrug: 0.1, LH: [0.26, 0.04, 1.14], RH: [0.26, -0.06, 1.14], LHc: CURL.grip, RHc: CURL.grip }), 'io'],
  [44.15, MH({ lean: 0.06, hp: 0.0, hr: 0.04, RH: [0.16, 0.06, 1.2], RHc: CURL.relax }), 'io'], [44.8, MH({ lean: 0.06, hp: 0.08, hr: 0.04, RH: [0.16, 0.06, 1.2], RHc: CURL.relax }), 'io'], [45.3, MH({ lean: 0.06, hp: -0.02, hr: 0.05, RH: [0.16, 0.06, 1.19], RHc: CURL.relax }), 'io'],
  [46.2, MH({ lean: 0.05, hp: 0.02, hr: 0.03, RH: [0.15, 0.06, 1.18], RHc: CURL.relax }), 'io'], [47.3, MH({ lean: 0.07, hp: 0.12, hr: 0.08, RH: [0.15, 0.07, 1.16], RHc: CURL.relax }), 'io'], [48.4, MH({ lean: 0.05, hp: -0.03, hr: -0.02, RH: [0.08, 0.2, 0.86] }), 'io'], [49.5, MH({ lean: 0.06, hp: 0.08, hr: 0.05 }), 'io'], [99, MH({ lean: 0.06, hp: 0.08, hr: 0.05 })]]);
const MHF = [[[0, 'normal, raised, dash'], [41.3, 'closed, raised, o', 0.15], [41.5, 'normal, raised, smile', 0.2], [42.6, 'normal, sad, smile', 0.3], [44.0, 'normal, raised, smile, blush', 0.3], [45.5, 'normal, sad, smile', 0.4]], [42.4, 44.9], [[40.5, 0, 0.1]]];
const sGrade = (s, sad = 0) => { SCH.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(120,150,220,0.3)', vig: 0.5 }); sadGrade(sad); };
const kGrade = s => { HOMES.overlay(curT); HOMES.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(255,170,90,0.2)', vig: 0.5 }); };
function inset(x = W - 470, y = 100, w2 = 420) { g.save(); const h2 = w2 * 760 / 360; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(x - 14, y - 14, w2 + 28, h2 + 28, 36); g.fill(); g.drawImage(phoneC, x, y, w2, h2); g.restore(); }
function corridorK(t) { setLook('school'); return poseK(t, [V3(0.2, 9.0, 0), Math.PI / 2], KA); }
// 0-4.25 "You stop answering. You call it giving her space." his phone: her messages, left on Read
shot(0, 4.25, 'a', (k, t) => { const KJ = corridorK(t); show('school', 'K'); SCH.live(t); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone(), t > 3.0 ? Math.PI : 0); if (t > 3.0) { PHONE.rotateX(Math.PI * ss((t - 3.0) / 0.3)); }
  phoneScreen('chat', t, { title: 'Mira', msgs: [['hey', false], ['are you mad?', false], ['call me?', false], ['kirito', false]], read: true });
  look(rel(KJ, 1.0, 0.45, -0.1), KJ.hc.clone().add(V3(0, 0, -0.25)), 26); out3d(); sGrade(1, 0.2); inset(); });
// 4.25-9.8 "Really, it is one more test." Mira alone on the bench; two girls whisper and glance at the air over her head
shot(4.25, 9.8, 'b', (k, t) => { setLook('school'); show('school', 'mira', 'girl0', 'girl1'); SCH.live(t); MIRA.home = [V3(-1.05, 18.6, 0), 0]; MIRA.keys = MBK; MIRA.face = MBF; const MJ = poseP(MIRA, t); for (const gl2 of GIRLS) poseP(gl2, t);
  numAt(N[0], MJ.hc.clone(), 79); if (t < 6.8) look(V3(0.9, 15.0 + k * 0.1, 1.45), MJ.hc.clone().add(V3(0.6, 0, -0.1)), 26); else { look(V3(0.15, 18.5, 1.55), V3(0.8, 16.95, 1.45), 30); } out3d(); sGrade(2, 0.35); });
// 9.8-17.7 dinner: mum passes the bread; his eyes drop to the counter app
function dinner(t) { setLook('home'); show('home', 'K', 'mom'); HOMES.live(t); const KJ = poseK(t, [V3(1.95, 1.22, 0), Math.PI / 2], KDIN);
  MOM.face = MOMF; MOM.keys = MOMK; const MJ = poseP(MOM, t);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.04)), KJ.hc.clone()); phoneScreen('counter', t, { n: 389, clock: '7:12' }); return { KJ, MJ }; }
shot(9.8, 12.7, 'c1', (k, t) => { const { KJ, MJ } = dinner(t); actCam(rel(KJ, -0.4, -0.58, 0.16), MJ.hc.clone().add(V3(0, 0, -0.08)), 30, t); out3d(); kGrade(3); });
shot(12.7, 15.2, 'c2', (k, t) => { const { KJ } = dinner(t); actCam(rel(KJ, 0.6, 0.5, -0.08), KJ.hc.clone().add(V3(0, 0, -0.08)), 22, t); out3d(); kGrade(4); });
shot(15.2, 16.55, 'c3', (k, t) => { const { MJ } = dinner(t); actCam(V3(2.45, 1.35, 1.25), MJ.hc.clone().add(V3(0, 0, -0.02)), 34, t); out3d(); kGrade(5); });
// 16.55-17.7 reaction: "I asked if she's okay" lifts his head to her
shot(16.55, 17.7, 'c4', (k, t) => { const { KJ } = dinner(t); actCam(rel(KJ, 0.6, 0.5, -0.08), KJ.hc.clone().add(V3(0, 0, -0.06)), 24, t); out3d(); kGrade(5); });
// 17.7-26.1 from her side: over Mira's shoulder, over his head: 71, orange; one point from the red zone
function gate(t, mk = MGATE) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 9.4, 0), Math.PI / 2], KG8);
  MIRA.home = [V3(0.1, 10.4, 0), -Math.PI / 2]; MIRA.keys = mk; const MJ = poseP(MIRA, t); return { KJ, MJ }; }
shot(17.7, 26.1, 'd', (k, t) => { const { KJ, MJ } = gate(t); MIRA.face = [[[0, 'normal, sad, dash'], [19.85, 'normal, sad, dash'], [22.1, 'sleepy, sad, dash', 0.4]], [21.0, 24.7], []]; const pul = t > 23.9 ? [24.0, 24.5, 25.0, 25.5] : [18.1];
  numAt(N[0], KJ.hc.clone(), t > 23.9 && Math.floor(t * 4) % 2 ? 70 : 71, 1, popAt(t, pul));
  if (t < 21.1) look(rel(MJ, -0.5, 0.42, 0.18), KJ.hc.clone().add(V3(0, 0, 0.25)), 32); else if (t < 23.9) look(rel(KJ, 1.1, 0.2, 0.25), KJ.hc.clone().add(V3(0, 0, 0.42)), 34 + (t - 21.1) * 4); else look(rel(KJ, 0.7, 0.0, 0.42), KJ.hc.clone().add(V3(0, 0, 0.42)), 46);
  out3d(); sGrade(6); });
// 26.1-31.2 a classmate's phone: the photo of her, "79 lol", the likes climb
shot(26.1, 31.2, 'e', (k, t) => { setLook('school'); show('school', 'girl0'); SCH.live(t); const J = poseP(GIRLS[0], t); phoneScreen('post', t, { likes: Math.floor(lerp(212, 404, ss((t - 26.5) / 4))) });
  look(rel(J, 1.2, 0.4, -0.1), J.hc.clone().add(V3(0, 0, -0.1)), 30); out3d(); sGrade(7); inset(W - 520, 80, 440); });
// 31.2-34.95 "A notice. A leaflet. A look." Mira's kitchen: the notice, the leaflet, her mother's eyes over the newspaper
function mkitchen(t) { setLook('home'); show('home', 'mmom', 'mprops'); HOMES.live(t); const J = poseP(MMOM, t); PAPER.position.copy(MMOM.hands.L.palm.position.clone().lerp(MMOM.hands.R.palm.position, 0.5)).add(V3(0, -0.03, 0.04)); PAPER.rotation.set(1.35, 0, 0); return J; }
const mGrade = s => { HOMES.grade(s); baseGrade(s, { bloom: 0.2, tint: 'rgba(70,110,200,0.5)', vig: 0.55 }); };
shot(31.2, 32.45, 'f1', (k, t) => { mkitchen(t); look(V3(1.8, 1.42, 1.2), V3(1.8, 1.6, 0.83), 40); out3d(); mGrade(8); });
shot(32.45, 33.7, 'f2', (k, t) => { mkitchen(t); look(V3(2.1, 1.42, 1.28), V3(2.12, 1.67, 0.83), 38); out3d(); mGrade(9); });
shot(33.7, 34.95, 'f3', (k, t) => { const J = mkitchen(t); look(rel(J, 1.4, 0.1, -0.05), J.hc.clone().add(V3(0, 0, -0.1)), 30); out3d(); mGrade(10); });
// 34.95-40.5 the poster on the door: WINTER FESTIVAL, FRIDAY, KISS CAM; two kids point and laugh
shot(34.95, 40.5, 'g', (k, t) => { setLook('school'); show('school'); SCH.live(t); const u = ss(k / 5.5); look(V3(0.9 - u * 0.9, 12.6 + u * 0.8, 1.5), V3(-1.56, 14.0, lerp(1.5, 1.35, u)), lerp(28, 44, u)); out3d(); sGrade(11); });
// 40.5-45.9 she catches him at the gate, out of breath; her 79: "Friday. Please come. I have something for you."
shot(40.5, 45.9, 'h', (k, t) => { MIRA.face = MHF; const { KJ, MJ } = gate(t, MHEAR); numAt(N[0], MJ.hc.clone(), 79);
  actCam(rel(KJ, -0.4, -0.62, 0.1), MJ.hc.clone().add(V3(0, 0, 0.1)), 28, t); out3d(); sGrade(12); });
// 45.9-50.1 "Something for you. You hear it as goodbye." his face, cold
shot(45.9, DUR, 'i', (k, t) => { MIRA.face = MHF; const { KJ } = gate(t, MHEAR); numAt(N[1], KJ.hc.clone(), 71); actCam(rel(KJ, 1.15, 0.3, -0.02), KJ.hc.clone().add(V3(0, 0, 0.1)), 32 + k, t); out3d(); sGrade(13, 0.7); });

console.log('lm08 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
