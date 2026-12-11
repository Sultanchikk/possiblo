// lm03 "Over her head" (loyalty_meter chunk 3). Shots follow script.md chunk 3; times from LM_TL['3'].
const CHUNK = 3;
//#include scenes/data/lm_tl.js
DUR = LM_TL['3'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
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
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('sunrise');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
LM.pawn(V3(5.55, 63, zr(63)), 0); GRP.town = GRP.town.concat(GRP.pawn); delete GRP.pawn;

// ================================================================ acting kit (acting pass 2026-12-11, the bar: lm10 ACT): hand-acted keys, life off, timed to the words
const A = kw => Object.assign({ life: 0, hp: 0, hyw: 0, hr: 0, shrug: 0, slump: 0 }, kw);
const over = (base, acts) => t => { const p = typeof base === 'function' ? base(t) : keyed(base, t); const a = keyed(acts, t); for (const k in a) if (k[0] !== '_') p[k] = a[k]; return p; };
const DOWNH = { LH: [0.06, 0.2, 0.86], RH: [0.06, -0.2, 0.86], LHc: CURL.relax, RHc: CURL.relax }, FOLD = { LH: [0.17, -0.1, 1.17], RH: [0.17, 0.1, 1.13], LHc: CURL.relax, RHc: CURL.relax };
Object.assign(EMO, { kCheck: { lid: 0.08, tilt: -0.15, lidB: 0.02, open: 1.06, pup: 0.8, lx: 0, ly: 0.8, by: 0.116, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'flat' },
  kBlank: { lid: 0.1, tilt: 0, lidB: 0.02, open: 1.1, pup: 0.7, lx: 0, ly: 0, by: 0.124, bin: 0.01, bout: 0, arch: 0.014, mouth: 'o' } });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(1.05, 9.6, 0), 0.15], keys: [[0, P0({ hyw: -0.6 })]], face: [[[0, 'happy, raised, smile']], [], []] }); CASTL.push(MIRA);
const BRAM = person('bram', 'townsfolk', { seed: 61, female: false, s: 1.12, home: [V3(-1.05, 18.6, 0), 0], keys: [[0, SITP()]] }); CASTL.push(BRAM);
const GIRLS = [71, 72, 73].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [V3(-0.1 + i * 0.5, 24 - (i % 2) * 0.3, 0), -Math.PI / 2], keys: over(CK.walkKeys(37.2 + i * 0.1, 0, 20, { L: 0.6, T: 0.55, sw: 0.1 }), i === 1 ? [[0, A({ hp: 0.04 })], [38.4, A({ hp: 0.04 })], [38.8, A({ hp: 0.02, hyw: -0.6 }), 'io'], [39.3, A({ hp: 0.02, hyw: -0.6 }), 'io'], [39.7, A({ hp: -0.08, hyw: 0.1, hr: 0.06 }), 'io'], [48, A({ hp: -0.06, hyw: 0.05 })]]
    : [[0, A({ hp: 0.04, hyw: i ? -0.2 : 0.2 })], [38.5, A({ hp: 0.02, hyw: i ? -0.25 : 0.25, hr: 0.04 }), 'io'], [40.0, A({ hp: 0.06, hyw: i ? -0.2 : 0.22 }), 'io'], [48, A({ hp: 0.04, hyw: 0 })]]),
    face: [[[0, i === 1 ? 'normal, level, dash' : 'happy, level, smile'], [38.8, i === 1 ? 'sleepy, level, smirk' : 'happy, level, smile', 0.2]], [39.9], []] }); CASTL.push(ch); return ch; });
const TEACH = person('teach', 'townsfolk', { seed: 81, female: false, s: 1.42, home: [V3(0.1, 12.6, 0), -Math.PI / 2], keys: [[0, P0({ lean: 0.04, hp: 0.15, RH: [0.32, -0.12, 1.15], RHc: CURL.point })]] }); CASTL.push(TEACH);
const DAX = person('dax', 'townsfolk', { seed: 91, female: false, s: 1.06, home: [V3(3.9, 60.4, zr(60.4)), Math.PI + 0.35], keys: t => P0({ life: 0, hp: -0.05, lean: -0.06, hx: -0.12, LH: [-0.05, 0.22, 0.8], RH: [0.32, -0.18, 1.15 + (t < 55.6 ? 0.03 * Math.sin(t * 9) : 0)], RHc: CURL.point, LF: [0.12, 0.18], RF: [-0.05, -0.12] }) }); CASTL.push(DAX);
const DAXA = (kw) => Object.assign({ life: 0, hp: -0.05, hyw: 0, hr: 0, shrug: 0, lean: -0.06, LH: [-0.05, 0.22, 0.8], LHc: CURL.relax }, kw);
DAX.keys = over(DAX.keys, [[48.9, DAXA({ hyw: 0.3 })], [50.0, DAXA({ hyw: 0.25, hp: -0.02 }), 'io'], [50.95, DAXA({ hyw: 0.05, hp: -0.18, hr: -0.06 }), 'io'], [51.9, DAXA({ hyw: 0.02, hp: -0.15, hr: -0.08 }), 'io'],
  [52.6, DAXA({ hyw: -0.15, hp: -0.06, LH: [-0.02, 0.3, 1.32], LHc: CURL.point }), 'out'], [53.3, DAXA({ hyw: -0.35, hp: -0.04, LH: [-0.02, 0.31, 1.33], LHc: CURL.point }), 'io'], [54.0, DAXA({ hyw: 0.0, hp: -0.05, LH: [-0.04, 0.24, 0.84] }), 'io'],
  [55.2, DAXA({ hyw: 0.08, hp: 0.04, lean: -0.03 }), 'io'], [55.8, DAXA({ hyw: 0.1, hp: 0.1, hr: 0.08, lean: -0.02 }), 'io'], [56.8, DAXA({ hyw: 0.1, hp: 0.06, hr: 0.1 }), 'io'], [57.5, DAXA({ hyw: 0.08, hp: 0.0, shrug: 0.45, LH: [0.1, 0.32, 0.92], LHc: CURL.open }), 'io'],
  [58.1, DAXA({ hyw: 0.06, hp: -0.02, shrug: 0.0, LH: [-0.04, 0.23, 0.82] }), 'io'], [59.2, DAXA({ hyw: 0.12, hp: -0.06 }), 'io']]);
DAX.face = [[[0, 'normal, level, smirk'], [50.95, 'sleepy, raised, smirk', 0.2], [52.6, 'normal, level, smirk', 0.2], [55.8, 'sleepy, level, smirk', 0.3], [57.5, 'normal, raised, smirk', 0.15]], [50.4, 55.6, 58.4], [[48.9, 0.4, 0], [50.95, 0, 0], [52.6, -0.6, 0], [54.0, 0, 0]]];
const SAND = M(new THREE.BoxGeometry(0.12, 0.1, 0.05), toon('#f2d8a0', '#a07a40', { rim: '#fff0c8' }), 0.004); scene.add(SAND); GRP.bram.push(SAND);
const PEN = CK.pencilProp(); MIRA.held.R = PEN; GRP.mira.push(PEN);
const KEYR = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16), toon('#c8c8d0', '#4a4a54', { rim: '#ffffff' })); scene.add(KEYR); GRP.dax.push(KEYR);
const N = [makeNum(), makeNum(), makeNum(), makeNum()];
const HEAD = ch => CK.rigC(ch, curT).hc.clone();
const corridor = (t, names) => { setLook('school'); show('school', ...names); SCH.live(t); };
const cGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.4, tint: 'rgba(255,120,60,0.55)', vig: 0.55 }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,190,150,0.55)'; g.fillRect(0, 0, W, H); g.restore(); };
// Kirito: walks up to her locker, stands, the hug; on the bench (comets); with the phone
const KWALK = CK.walkKeys(0.0, 0, 6, { L: 0.55, T: 0.55, sw: 0.1, base: KST });
K_FACE = [[[0, 'soft'], [13.4, 'soft', 0.4], [14.45, 'kCheck', 0.1], [15.0, 'soft', 0.3], [16.65, 'kCheck', 0.1], [17.15, 'soft', 0.3], [18.0, 'kCheck', 0.1], [18.6, 'calm', 0.3],
  [19.4, 'soft', 0.3], [20.5, 'watch', 0.4], [25.2, 'watch'], [31.3, 'kCheck', 0.15], [33.75, 'kBlank', 0.08], [34.3, 'shy', 0.3], [35.55, 'kCheck', 0.12], [37, 'calm']],
  [2.4, 7.5, 11.9, 14.4, 16.6, 17.95, 23.4, 29.9, 33.7, 35.5],
  [[0, 0.4, 0.1], [14.45, 0, 0.85], [15.0, 0.3, 0.1], [16.65, 0, 0.85], [17.15, 0.3, 0.1], [18.0, 0, 0.85], [18.6, 0.3, 0.1], [19.6, 0.1, 0.1], [20.6, 0.0, 0.75], [22.4, 0.1, 0.8], [25.2, 0.2, -0.6], [31.3, 0.2, 0.8], [33.75, 0.2, 0.0], [34.3, 0.3, -0.1], [35.55, 0.3, 0.75]]];
const KS = kw => add(KST, Object.assign({ life: 0 }, kw));
const K_HUG = add(KST, { lean: 0.08, LH: [0.3, 0.2, 1.28], RH: [0.3, -0.22, 1.24], cL: 0.2, cR: 0.2, hp: -0.25 });

// ================================================================ shots
// 0-3.3 "Mira. Eleven months together." sunset corridor; Mira laughs at her locker; Kirito walks up
const M_A = [[0, MP({ hyw: 0.3, hp: 0.1, ...DOWNH })], [0.35, MP({ hyw: 0.3, hp: 0.1, ...DOWNH })], [0.75, MP({ hyw: -0.55, hp: -0.04, hr: 0.06, ...DOWNH }), 'io'],
  [1.25, MP({ hyw: -0.6, hp: -0.06, hr: 0.08, LH: [0.06, 0.2, 0.86], RH: [0.2, -0.28, 1.42], LHc: CURL.relax, RHc: CURL.open }), 'out'], [1.55, MP({ hyw: -0.6, hp: -0.06, hr: 0.1, LH: [0.06, 0.2, 0.86], RH: [0.22, -0.22, 1.44], LHc: CURL.relax, RHc: CURL.open }), 'io'],
  [1.85, MP({ hyw: -0.6, hp: -0.06, hr: 0.08, LH: [0.06, 0.2, 0.86], RH: [0.2, -0.29, 1.42], LHc: CURL.relax, RHc: CURL.open }), 'io'], [2.4, MP({ hyw: -0.55, hp: -0.14, hr: -0.08, shrug: 0.25, ...DOWNH }), 'io'], [3.3, MP({ hyw: -0.5, hp: 0.0, hr: 0.04, ...DOWNH }), 'io']];
shot(0, 3.3, 'a', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(-0.2, 5.6, 0), Math.PI / 2 - 0.15], KWALK); MIRA.home = [V3(1.05, 9.6, 0), 0.15]; MIRA.keys = M_A;
  MIRA.face = [[[0, 'normal, level, dash'], [0.7, 'normal, raised, smile', 0.15], [2.4, 'happy, raised, smile', 0.15]], [0.6], [[0.6, -0.6, 0]]]; const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100);
  look(V3(0.7, 6.8, 1.5), V3(0.95, 9.6, 1.42), 30); out3d(); cGrade(1); });
// 3.3-8.6 "She draws small comets on your hand in maths. She knows you take three sugars." on the bench: her pen on his glove, comets appear
const BENCH_K = [V3(-1.05, 18.3, 0), 0], BENCH_M = [V3(-1.05, 18.9, 0), 0];
function bench(t) { corridor(t, ['K', 'mira']); const KJ = poseK(t, BENCH_K, [[0, add(KSIT, { LH: [0.42, 0.28, 0.86], cL: 0.1, prL: -0.2, hp: 0.2, hyw: 0.35 })]]);
  const glove = KC.o.glL ? KC.o.glL.position.clone() : KJ.hip.clone().add(V3(0.4, 0, 0.3));
  MIRA.home = BENCH_M; MIRA.keys = [[0, SITP({ hp: 0.3, hyw: -0.3, lean: 0.2, RH: [0.42, -0.38, 0.92], RHc: CURL.pinch, LH: [0.3, 0.12, 0.92] })]]; MIRA.face = [[[0, 'normal, level, smile']], [5.1], [[0, -0.3, -0.6]]]; const MJ = poseP(MIRA, t);
  CK.fit(MIRA, 'R', t, glove.clone().add(V3(0.03, 0.02, 0.06)), CK.palmAt(MIRA, 'R'), 0.9); return { KJ, MJ, glove }; }
shot(3.3, 8.6, 'b', (k, t) => { const { glove } = bench(t); look(glove.clone().add(V3(0.7, -0.35, 0.42)), glove.clone().add(V3(0.05, 0.08, 0.0)), 40); out3d(); cGrade(2);
  const n = Math.floor(clamp((t - 3.8) / 0.9, 0, 5)); for (let i = 0; i < n; i++) { const p = FX.project(glove.clone().add(V3(0.0, -0.04 + i * 0.02, 0.035 + (i % 2) * 0.012))); FX.star4(g, p[0], p[1], 18, '#2a6ad0'); g.strokeStyle = '#2a6ad0'; g.lineWidth = 3; g.beginPath(); g.moveTo(p[0] - 8, p[1] + 6); g.lineTo(p[0] - 38, p[1] + 22); g.stroke(); } });
const HIPS = { LH: [-0.02, 0.27, 0.98], RH: [-0.02, -0.27, 0.98], LHc: CURL.fist, RHc: CURL.fist };
const M_C = [[0, MP({ hp: -0.35, lean: -0.04, ...HIPS })], [8.7, MP({ hp: -0.35, lean: -0.04, ...HIPS })], [9.0, MP({ hp: -0.42, lean: 0.08, shrug: 0.3, LH: [-0.02, 0.27, 0.98], RH: [0.36, -0.12, 1.42], LHc: CURL.fist, RHc: CURL.point }), 'out'],
  [9.5, MP({ hp: -0.38, lean: 0.06, shrug: 0.25, LH: [-0.02, 0.27, 0.98], RH: [0.33, -0.12, 1.36], LHc: CURL.fist, RHc: CURL.point }), 'io'], [9.85, MP({ hp: -0.42, lean: 0.09, shrug: 0.3, LH: [-0.02, 0.27, 0.98], RH: [0.37, -0.11, 1.43], LHc: CURL.fist, RHc: CURL.point }), 'out'],
  [10.4, MP({ hp: -0.38, lean: 0.05, shrug: 0.2, LH: [-0.02, 0.27, 0.98], RH: [0.32, -0.12, 1.34], LHc: CURL.fist, RHc: CURL.point }), 'io'], [10.9, MP({ hp: -0.4, lean: 0.02, ...HIPS }), 'io'],
  [11.45, MP({ hp: -0.48, lean: -0.05, hyw: 0.15, ...FOLD }), 'io'], [12.4, MP({ hp: -0.45, lean: -0.05, hyw: 0.25, hr: 0.08, ...FOLD }), 'io'], [13.4, MP({ hp: -0.42, lean: -0.05, hyw: 0.2, hr: 0.1, ...FOLD }), 'io']];
const T_C = [[0, MP({ lean: 0.04, hp: 0.3, RH: [0.32, -0.12, 1.15], RHc: CURL.point, LH: [0.06, 0.2, 0.86] })], [8.8, MP({ lean: 0.04, hp: 0.3, RH: [0.32, -0.12, 1.15], RHc: CURL.point, LH: [0.06, 0.2, 0.86] })],
  [9.1, MP({ lean: -0.06, hp: 0.22, shrug: 0.3, RH: [0.2, -0.16, 1.05], RHc: CURL.relax, LH: [0.06, 0.2, 0.86] }), 'out'], [9.9, MP({ lean: -0.04, hp: 0.3, RH: [0.18, -0.17, 1.02], RHc: CURL.relax, LH: [0.06, 0.2, 0.86] }), 'io'],
  [10.6, MP({ lean: 0.06, hp: 0.42, RH: [0.38, -0.1, 1.1], RHc: CURL.point, LH: [0.06, 0.2, 0.86] }), 'io'], [11.25, MP({ lean: 0.04, hp: 0.2, hyw: -0.45, twist: -0.1, RH: [0.25, -0.5, 1.3], RHc: CURL.point, LH: [0.06, 0.2, 0.86] }), 'out'],
  [12.2, MP({ lean: 0.04, hp: 0.25, hyw: -0.4, twist: -0.1, RH: [0.25, -0.5, 1.28], RHc: CURL.point, LH: [0.06, 0.2, 0.86] }), 'io'], [13.4, MP({ lean: 0.04, hp: 0.35, hyw: 0.0, RH: [0.25, -0.48, 1.28], RHc: CURL.point, LH: [0.06, 0.2, 0.86] }), 'io']];
// 8.6-13.4 "In October she told a teacher off for you, and got two days of detention for it." Mira, hands on hips, up at a tall teacher who points; the stamp
shot(8.6, 13.4, 'c', (k, t) => { corridor(t, ['mira', 'teach']); MIRA.home = [V3(0.1, 11.7, 0), Math.PI / 2]; MIRA.keys = M_C; TEACH.keys = T_C; TEACH.face = [[[0, 'normal, frown, dash'], [8.9, 'wide, raised, o', 0.08], [9.9, 'normal, frown, grim', 0.2], [11.0, 'normal, frown, shout', 0.15], [12.2, 'normal, frown, grim', 0.2]], [10.6], [[0, 0, -0.6]]];
  MIRA.face = [[[0, 'normal, frown, shout'], [9.8, 'normal, frown, zigzag', 0.1], [11.3, 'normal, frown, grim', 0.1], [12.4, 'sleepy, frown, smirk', 0.3]], [11.25], [[0, 0, 0.6], [11.3, 0.5, 0.2], [12.4, 0, 0.6]]]; poseP(MIRA, t); poseP(TEACH, t);
  look(V3(0.75, 10.55, 0.95), V3(0.15, 12.0, 1.55), 24); out3d(); cGrade(3); drainColour(0.85, false); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(230,190,140,0.6)'; g.fillRect(0, 0, W, H); g.restore(); FX.vignette(0.7);
  FX.titleStamp(t, { t0: 11.3, text: 'DETENTION · 2 DAYS', at: [W * 0.5, H * 0.5], w: 900 }); });
// 13.4-19.3 "Over her head, for you, a hundred. Every minute. Every day." two-shot at the locker; the 100 blinks on each tick
const M_D = [[13.4, MP({ hyw: 0.15, hp: 0.0, ...DOWNH })], [13.8, MP({ hyw: 0.12, hp: -0.04, hr: 0.06, LH: [0.06, 0.2, 0.86], RH: [0.3, -0.14, 1.06], LHc: CURL.relax, RHc: CURL.open }), 'io'],
  [14.4, MP({ hyw: 0.18, hp: 0.04, hr: 0.04, LH: [0.06, 0.2, 0.86], RH: [0.33, -0.18, 1.1], LHc: CURL.relax, RHc: CURL.open }), 'io'], [14.9, MP({ hyw: 0.14, hp: -0.02, hr: 0.08, LH: [0.28, 0.14, 1.04], RH: [0.3, -0.16, 1.06], LHc: CURL.open, RHc: CURL.open }), 'io'],
  [15.6, MP({ hyw: 0.2, hp: -0.12, hr: -0.06, shrug: 0.3, ...DOWNH }), 'io'], [16.2, MP({ hyw: 0.16, hp: 0.06, hr: 0.04, ...DOWNH }), 'io'],   // laughs at her own story
  [16.9, MP({ hyw: 0.15, hp: 0.0, hr: 0.1, LH: [-0.08, 0.16, 0.92], RH: [-0.08, -0.16, 0.92], LHc: CURL.relax, RHc: CURL.relax }), 'io'], [17.8, MP({ hyw: 0.1, hp: 0.03, hr: 0.12, LH: [-0.08, 0.16, 0.92], RH: [-0.08, -0.16, 0.92] }), 'io'],   // hands behind her back
  [18.6, MP({ hyw: 0.18, hp: -0.04, hr: 0.06, LH: [-0.08, 0.16, 0.92], RH: [-0.08, -0.16, 0.92] }), 'io'], [19.3, MP({ hyw: 0.15, hp: 0.0, hr: 0.04, LH: [-0.08, 0.16, 0.92], RH: [-0.08, -0.16, 0.92] }), 'io']];
const K_D = [[13.4, KS({ hyw: 0.4, hp: 0.04 })], [14.3, KS({ hyw: 0.4, hp: 0.06, hr: 0.05 }), 'io'], [14.45, KS({ hyw: 0.42, hp: -0.12 }), 'out'], [15.0, KS({ hyw: 0.4, hp: 0.04, hr: 0.04 }), 'io'], [15.7, KS({ hyw: 0.38, hp: 0.0, hr: 0.06, lean: 0.05 }), 'io'],
  [16.55, KS({ hyw: 0.4, hp: 0.04 }), 'io'], [16.7, KS({ hyw: 0.42, hp: -0.12 }), 'out'], [17.2, KS({ hyw: 0.4, hp: 0.04, hr: 0.03 }), 'io'], [17.9, KS({ hyw: 0.4, hp: 0.05 }), 'io'], [18.05, KS({ hyw: 0.42, hp: -0.12 }), 'out'], [18.6, KS({ hyw: 0.38, hp: 0.02 }), 'io'], [19.3, KS({ hyw: 0.4, hp: 0.04, hr: 0.04 }), 'io']];
shot(13.4, 19.3, 'd', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(0.3, 9.6, 0), 0.1], K_D); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; MIRA.keys = M_D;
  MIRA.face = [[[0, 'normal, raised, smile'], [14.4, 'normal, raised, o', 0.1], [14.9, 'normal, raised, smile', 0.15], [15.6, 'happy, raised, o', 0.1], [16.2, 'happy, raised, smile', 0.2], [16.9, 'normal, level, smile', 0.3]], [16.8, 18.9], [[13.4, -0.4, 0], [16.9, -0.4, 0.05]]];
  const J = poseP(MIRA, t); const blink = [14.0, 17.0].some(x => t > x && t < x + 0.12) ? 0.35 : 1; numAt(N[0], J.hc.clone(), 100, blink, popAt(t, [14.0, 17.0]));
  look(V3(-0.5, 11.6, 1.52), V3(0.62, 9.8, 1.62), 28); out3d(); cGrade(4); });
// 19.3-22.1 the hug: over her shoulder, his eyes drift up, over her head, to the number
const HUGM = (o = 0, z = 1.22) => ({ LH: [0.32 + o, 0.24, z], RH: [0.32 + o, -0.24, z], LHc: CURL.relax, RHc: CURL.relax });
const M_HUG = [[19.3, MP({ lean: 0.08, hyw: 0.25, hp: -0.02, ...HUGM(0.06, 1.18) })], [19.6, MP({ lean: 0.13, hyw: 0.25, hp: -0.05, hr: 0.06, shrug: 0.25, ...HUGM(-0.01, 1.22) }), 'io'], [20.5, MP({ lean: 0.13, hyw: 0.28, hp: -0.04, hr: 0.12, shrug: 0.1, ...HUGM(0, 1.22) }), 'io'],
  [21.4, MP({ lean: 0.12, hyw: 0.3, hp: -0.03, hr: 0.14, ...HUGM(0, 1.21) }), 'io'], [22.3, MP({ lean: 0.12, hyw: 0.28, hp: -0.04, hr: 0.12, ...HUGM(0, 1.21) }), 'io'], [22.9, MP({ lean: 0.11, hyw: 0.2, hp: -0.06, hr: 0.04, ...HUGM(0.01, 1.2) }), 'io'],
  [24.0, MP({ lean: 0.1, hyw: 0.18, hp: -0.16, hr: 0.0, ...HUGM(0.02, 1.19) }), 'io'], [24.6, MP({ lean: 0.06, hyw: 0.15, hp: 0.02, slump: 0.3, ...HUGM(0.06, 1.12) }), 'io'], [25.2, MP({ lean: 0.05, hyw: 0.12, hp: 0.06, slump: 0.4, ...HUGM(0.08, 1.08) }), 'io']];
const K_HUGK = [[19.3, KS({ lean: 0.06, LH: [0.34, 0.2, 1.22], RH: [0.34, -0.22, 1.18], cL: 0.2, cR: 0.2, hp: -0.12 })], [19.6, KS({ ...K_HUG, life: 0, hp: -0.18 }), 'io'], [20.4, KS({ ...K_HUG, life: 0, hp: -0.2, hr: 0.04 }), 'io'],
  [20.75, KS({ ...K_HUG, life: 0, hp: -0.42, hr: 0.0 }), 'io'], [21.8, KS({ ...K_HUG, life: 0, hp: -0.44, hyw: 0.05 }), 'io'], [23.4, KS({ ...K_HUG, life: 0, hp: -0.34, hyw: 0.14, hr: 0.05 }), 'io'], [24.0, KS({ ...K_HUG, life: 0, hp: -0.43 }), 'io'], [25.2, KS({ ...K_HUG, life: 0, hp: -0.4, hyw: 0.04 }), 'io']];
function hug(t) { corridor(t, ['K', 'mira']); const KJ = poseK(t, [V3(0.45, 9.75, 0), 0.25], K_HUGK); MIRA.home = [V3(0.88, 9.95, 0), Math.PI + 0.25]; MIRA.keys = M_HUG;
  MIRA.face = [[[0, 'closed, level, smile'], [19.6, 'happy, level, smile', 0.15], [21.4, 'closed, level, smile', 0.3], [22.4, 'normal, level, dash', 0.25], [24.0, 'normal, sad, dash', 0.2], [24.6, 'sleepy, sad, dash', 0.3]], [23.4], [[22.4, -0.6, 0.4], [24.0, 0, 0.8], [24.6, 0, -0.4]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 100); return { KJ, MJ }; }
shot(19.3, 22.1, 'e1', (k, t) => { const { KJ, MJ } = hug(t); actCam(rel(KJ, 1.45, 0.3, 0.1), KJ.hc.clone().add(V3(0, 0, 0.1)), 32, t); out3d(); cGrade(5); });
// 22.1-25.2 "You do not notice you do it. She does." reverse on her face: her eyes open, she sees where his eyes went
shot(22.1, 25.2, 'e2', (k, t) => { const { KJ, MJ } = hug(t); actCam(MJ.hc.clone().add(V3(-0.1, -1.2, 0.2)), MJ.hc.clone().add(V3(0.05, 0, 0.12)), 32, t); out3d(); cGrade(6); });
// 25.2-31.2 "Three months ago, you downloaded a counter. You check her number two hundred and twelve times a day." the tally app: 212 -> 213
shot(25.2, 31.2, 'f1', (k, t) => { corridor(t, ['K']); const KJ = poseK(t, [V3(0.3, 9.6, 0), 0.1], [[0, add(KST, { hp: 0.35, RH: [0.35, -0.05, 1.12], cR: 0.6 })]]); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.4));
  phoneAt(pa.clone().add(V3(0.02, 0, 0.06)), KJ.hc.clone()); phoneScreen('counter', t, { n: t < 29.0 ? 212 : 213, clock: '6:40' });
  look(PHONE.position.clone().add(V3(-0.05, -0.16, 0.34)), PHONE.position.clone().add(V3(0, 0.02, 0)), 38); out3d(); cGrade(7); FX.odometer(t, { t0: 28.95, from: 212, value: 213, at: [W * 0.72, H * 0.3], size: 110, dur: 0.4, hold: 1.8 }); });
const M_F2 = [[31.2, MP({ hyw: 0.4, hp: 0.0, hr: 0.06, LH: [0.06, 0.2, 0.86], RH: [0.3, -0.14, 1.06], LHc: CURL.relax, RHc: CURL.open })], [31.9, MP({ hyw: 0.36, hp: -0.04, hr: 0.04, LH: [0.06, 0.2, 0.86], RH: [0.32, -0.18, 1.1], LHc: CURL.relax, RHc: CURL.open }), 'io'],
  [32.6, MP({ hyw: 0.4, hp: -0.06, hr: -0.04, ...DOWNH }), 'io'], [33.4, MP({ hyw: 0.4, lean: 0.12, hp: -0.06, LH: [0.06, 0.2, 0.86], RH: [0.44, -0.04, 1.44], LHc: CURL.relax, RHc: CURL.open }), 'io'],
  [33.65, MP({ hyw: 0.4, lean: 0.13, hp: -0.06, LH: [0.06, 0.2, 0.86], RH: [0.45, 0.06, 1.45], LHc: CURL.relax, RHc: CURL.open }), 'io'], [33.9, MP({ hyw: 0.4, lean: 0.13, hp: -0.06, LH: [0.06, 0.2, 0.86], RH: [0.44, -0.08, 1.44], LHc: CURL.relax, RHc: CURL.open }), 'io'],
  [34.4, MP({ hyw: 0.38, lean: 0.03, hp: 0.0, hr: 0.06, ...DOWNH }), 'io'], [35.4, MP({ hyw: 0.4, hp: 0.02, hr: 0.08, ...DOWNH }), 'io'], [36.3, MP({ hyw: 0.3, hp: 0.12, hr: -0.06, ...DOWNH }), 'io'], [37.3, MP({ hyw: 0.4, hp: 0.04, hr: 0.06, ...DOWNH }), 'io']];
const K_F2 = [[31.2, KS({ hp: -0.2, hyw: 0.3 })], [32.2, KS({ hp: -0.04, hyw: 0.38, hr: 0.05 }), 'io'], [32.8, KS({ hp: -0.22, hyw: 0.3 }), 'io'], [33.5, KS({ hp: -0.22, hyw: 0.3 }), 'io'], [33.75, KS({ hp: -0.08, hyw: 0.3, lean: -0.04, shrug: 0.3 }), 'out'],
  [34.3, KS({ hp: 0.08, hyw: 0.36, hr: 0.06, shrug: 0.1, LH: [0.04, 0.21, 0.72], RH: [0.1, -0.12, 0.98], cR: 0.5 }), 'io'], [35.0, KS({ hp: 0.06, hyw: 0.36, hr: 0.04 }), 'io'], [35.55, KS({ hp: -0.25, hyw: 0.35 }), 'io'], [36.4, KS({ hp: -0.27, hyw: 0.33 }), 'io'], [37.3, KS({ hp: -0.25, hyw: 0.35 }), 'io']];
// 31.2-35.4 the fact: the average American checks a phone 144 times a day (sticker)
shot(31.2, 35.4, 'f2', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(0.3, 9.6, 0), 0.1], K_F2); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; MIRA.keys = M_F2;
  MIRA.face = [[[0, 'normal, raised, smile'], [32.6, 'normal, level, dash', 0.2], [33.5, 'normal, raised, o', 0.1], [34.3, 'normal, level, smile', 0.25], [35.5, 'normal, level, dash', 0.2]], [33.4, 35.4], [[31.2, -0.4, 0], [32.6, -0.4, 0.3]]];
  const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100); look(V3(-1.0, 12.8, 1.7), V3(0.6, 9.8, 1.6), 30); out3d(); cGrade(8);
  FX.sticker(t, { t0: 31.4, t1: 35.0, big: '144 times a day', cap: 'how often an American checks a phone', src: 'Reviews.org, 2023', at: [W * 0.7, H * 0.24], ang: -0.08, w: 820 }); });
// 35.4-37.3 "You check a girl." his eyes over her head, close
shot(35.4, 37.3, 'f3', (k, t) => { corridor(t, ['K', 'mira']); const KJ = poseK(t, [V3(0.3, 9.6, 0), 0.1], K_F2); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; MIRA.keys = M_F2; const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100);
  actCam(rel(KJ, 1.25, -0.45, 0.12), KJ.hc.clone().add(V3(0, 0, 0.18)), 30, t); out3d(); cGrade(9); });
// 37.3-46.9 Bram on the bench with a sandwich; three girls walk past: 0, 0, 0; "Zero, zero, zero. Consistent. I respect that."
// Bram: chews, watches the girls pass; "Zero, zero, zero" - a finger counts each one as she goes; "Consistent" - a firm nod, the sandwich raised like a toast;
// "I respect that" - hand to his chest, eyes closed, a solemn nod; "He sleeps like a baby" - a big happy bite
const BS = (kw, sw = [0.34, -0.1, 1.2]) => SITP(Object.assign({ life: 0, RH: sw, RHc: CURL.hold, LH: [0.3, 0.16, 0.92], LHc: CURL.relax }, kw));
const BRAMK = [[37.3, BS({ hp: 0.1, hyw: 0.2 })], [38.0, BS({ hp: 0.05, hyw: 0.55 }), 'io'], [38.6, BS({ hp: 0.04, hyw: 0.62 }), 'io'], [39.4, BS({ hp: 0.06, hyw: 0.7, hr: 0.06 }), 'io'], [40.3, BS({ hp: 0.05, hyw: 0.78, hr: 0.08 }), 'io'], [41.2, BS({ hp: 0.02, hyw: 0.6 }), 'io'],
  [41.55, BS({ hp: 0.0, hyw: 0.5, LH: [0.42, 0.3, 1.12], LHc: CURL.point }), 'out'], [41.95, BS({ hp: 0.02, hyw: 0.62, LH: [0.42, 0.36, 1.12], LHc: CURL.point }), 'out'], [42.35, BS({ hp: 0.0, hyw: 0.74, LH: [0.4, 0.42, 1.12], LHc: CURL.point }), 'out'],
  [42.9, BS({ hp: 0.04, hyw: 0.3, LH: [0.3, 0.16, 0.95] }), 'io'], [43.3, BS({ hp: -0.08, hyw: 0.05 }, [0.4, -0.08, 1.32]), 'io'], [43.6, BS({ hp: 0.14, hyw: 0.05 }, [0.4, -0.08, 1.34]), 'out'], [44.0, BS({ hp: 0.02, hyw: 0.05 }, [0.38, -0.08, 1.3]), 'io'],
  [44.6, BS({ hp: -0.05, hyw: 0.08, LH: [0.2, 0.04, 1.02] }), 'io'], [45.3, BS({ hp: 0.15, hyw: 0.08, hr: 0.05, LH: [0.2, 0.04, 1.02] }), 'io'], [45.8, BS({ hp: 0.02, hyw: 0.08, LH: [0.2, 0.04, 1.02] }), 'io'], [46.6, BS({ hp: 0.04, hyw: 0.1, LH: [0.3, 0.16, 0.95] }), 'io'],
  [47.2, BS({ hp: -0.05, hyw: 0.12 }, [0.3, -0.06, 1.28]), 'io'], [47.7, BS({ hp: 0.04, hyw: 0.1, hr: 0.06 }, [0.36, -0.1, 1.22]), 'io'], [48.3, BS({ hp: 0.1, hyw: 0.08, hr: 0.1, shrug: -0.2 }, [0.36, -0.1, 1.2]), 'io'], [48.9, BS({ hp: 0.12, hyw: 0.08, hr: 0.12, shrug: -0.2 }, [0.35, -0.1, 1.19]), 'io']];
const BRAMF = [[[37.3, 'normal, level, smile'], [38.2, 'normal, raised, smile', 0.15], [41.5, 'normal, raised, smile', 0.1], [43.2, 'sleepy, level, smirk', 0.15], [44.5, 'closed, raised, smile', 0.2], [45.9, 'happy, raised, smile', 0.2], [47.2, 'closed, level, o', 0.1], [47.6, 'closed, level, smile', 0.1], [48.0, 'happy, level, smile', 0.2]],
  [39.1, 43.1], [[37.3, 0.6, 0], [41.5, 0.7, 0], [42.9, 0, 0]]];
function bramShot(t) { corridor(t, ['bram', 'girl0', 'girl1', 'girl2']); BRAM.keys = BRAMK; BRAM.face = BRAMF; const J = poseP(BRAM, t); SAND.position.copy(BRAM.hands.R.palm.position).add(V3(0.03, 0, 0.05));
  for (const [i, gl2] of GIRLS.entries()) { const Jg = poseP(gl2, t); numAt(N[i], Jg.hc.clone(), 0, ss((t - 38.2 - i * 0.2) / 0.15), 1.5 * popAt(t, [38.2 + i * 0.2])); }
  return J; }
shot(37.3, 43.1, 'g1', (k, t) => { const J = bramShot(t); look(V3(1.1, 15.6 + k * 0.08, 1.4), J.hc.clone().add(V3(0.8, 2.2, -0.1)), 28); out3d(); cGrade(10); });
shot(43.1, 46.9, 'g1b', (k, t) => { const J = bramShot(t); look(J.hc.clone().add(V3(1.15, -0.35, -0.05)), J.hc.clone().add(V3(0, 0, -0.02)), 36 + k * 0.6); out3d(); cGrade(10); });
// 46.9-48.9 "He sleeps like a baby." Bram close, chewing, content
shot(46.9, 48.9, 'g2', (k, t) => { corridor(t, ['bram']); BRAM.keys = BRAMK; BRAM.face = BRAMF; const J = poseP(BRAM, t);
  look(J.hc.clone().add(V3(1.0, 0.2, 0.0)), J.hc.clone().add(V3(0, 0, -0.05)), 40); out3d(); cGrade(11); });
// 48.9-59.1 "And then there is Dax..." the street at sunset: a senior in a leather jacket leans on a car, spinning keys; the PAWN neon behind
shot(48.9, 52.3, 'h1', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); const J = poseP(DAX, t); const pa = DAX.hands.R.palm.position.clone(); KEYR.position.copy(pa).add(V3(0.04 * Math.cos(t * 12), 0.04 * Math.sin(t * 12), 0.04)); KEYR.rotation.set(t * 12, 0.3, 0);
  look(V3(-0.4, 55.6 + k * 0.15, zr(55.6) + 1.5), J.hc.clone().add(V3(0.9, 2.2, 0.1)), 26); out3d(); TOWN.grade(12); baseGrade(12, { bloom: 0.45, tint: 'rgba(255,120,40,0.45)', vig: 0.5 }); keyArc(); });
// 52.3-54.9 medium on Dax: the thumb over his shoulder to the shop
shot(52.3, 54.9, 'h1b', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); const J = poseP(DAX, t); const pa = DAX.hands.R.palm.position.clone(); KEYR.position.copy(pa).add(V3(0.04 * Math.cos(t * 12), 0.04 * Math.sin(t * 12), 0.04)); KEYR.rotation.set(t * 12, 0.3, 0);
  actCam(J.hc.clone().add(V3(-1.95, -0.7, -0.2)), J.hc.clone().add(V3(0.15, 0.3, -0.3)), 30, t); out3d(); TOWN.grade(12); baseGrade(12, { bloom: 0.45, tint: 'rgba(255,120,40,0.45)', vig: 0.5 }); keyArc(); });
shot(54.9, DUR, 'h2', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); const J = poseP(DAX, t); const pa = DAX.hands.R.palm.position.clone(); const sp = t < 55.6 ? 1 : 0; KEYR.position.copy(pa).add(V3(0.04 * Math.cos(t * 12) * sp, 0.04 * Math.sin(t * 12) * sp, 0.04)); KEYR.rotation.set(sp ? t * 12 : 0.4, 0.3, 0);
  look(J.hc.clone().add(V3(-1.55, -1.05, -0.12)), J.hc.clone().add(V3(0.25, 0.4, -0.1)), 32 + k); out3d(); TOWN.grade(13); baseGrade(13, { bloom: 0.45, tint: 'rgba(255,120,40,0.45)', vig: 0.55 }); keyArc(); });
function keyArc() { if (curT > 55.6) return; const p = FX.project(KEYR.position); g.save(); g.strokeStyle = 'rgba(255,240,210,0.7)'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1], 34, curT * 12, curT * 12 + 2.2); g.stroke(); g.restore(); }

console.log('lm03 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
