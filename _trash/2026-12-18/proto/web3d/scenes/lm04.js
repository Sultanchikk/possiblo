// lm04 "The tick" (loyalty_meter chunk 4): the cinema, the cafe tests, the eleven-o'clock test. Times from LM_TL['4'].
const CHUNK = 4;
//#include scenes/data/lm_tl.js
DUR = LM_TL['4'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

scene.background = hex('#06040a'); scene.fog = null;
await loadSet('cinema', async () => { LM.cinema(); }); LOOKS.cinema = { bg: hex('#06040a'), fog: null };
await loadSet('cafe', async () => { LM.cafe(); }); LOOKS.cafe = { bg: hex('#d8e8f4'), fog: null };
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('dusk');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade };
});
const CIN = LM.sets.cinema, CAF = LM.sets.cafe;

// ================================================================ acting kit (acting pass 2026-12-11, the bar: lm10 ACT): hand-acted keys, life off, timed to the words
const A = kw => Object.assign({ life: 0, hp: 0, hyw: 0, hr: 0, shrug: 0, slump: 0 }, kw);
const over = (base, acts) => t => { const p = typeof base === 'function' ? base(t) : keyed(base, t); const a = keyed(acts, t); for (const k in a) if (k[0] !== '_') p[k] = a[k]; return p; };
const KSP = kw => add(KSIT, Object.assign({ life: 0 }, kw)), KS = kw => add(KST, Object.assign({ life: 0 }, kw));
Object.assign(EMO, { kCheck: { lid: 0.08, tilt: -0.15, lidB: 0.02, open: 1.06, pup: 0.8, lx: 0, ly: 0.8, by: 0.116, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'flat' },
  kFake: { lid: 0.18, tilt: -0.1, lidB: 0.14, open: 1, pup: 0.85, lx: 0.3, ly: 0, by: 0.11, bin: 0.006, bout: 0, arch: 0.01, mouth: 'smile' },
  kTense: { lid: 0.2, tilt: -0.3, lidB: 0.04, open: 1.04, pup: 0.8, lx: 0, ly: 0, by: 0.112, bin: 0.02, bout: -0.008, arch: 0.008, mouth: 'flat' },
  kGuilt: { lid: 0.52, tilt: -0.6, lidB: 0.08, open: 0.95, pup: 1, lx: 0, ly: -0.5, by: 0.1, bin: 0.032, bout: -0.016, arch: 0.002, mouth: 'down' },
  kHollow: { lid: 0.4, tilt: -0.3, lidB: 0.06, open: 0.98, pup: 0.8, lx: 0, ly: 0, by: 0.104, bin: 0.018, bout: -0.008, arch: 0.004, mouth: 'flat' } });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: CIN.seat(3, 0.35), keys: [[0, SITP()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const POP = new THREE.Group(); scene.add(POP); GRP.mira.push(POP);
{ const tub = M(new THREE.CylinderGeometry(0.07, 0.05, 0.16, 14, 1, true), toon('#e8303a', '#6a0a10', { rim: '#ffd0d0' }), 0.004); tub.rotation.x = Math.PI / 2; tub.material.side = THREE.DoubleSide; POP.add(tub);
  for (let i = 0; i < 14; i++) { const k = M(new THREE.SphereGeometry(0.018, 6, 5), toon('#fff4d0', '#c8a060'), 0.002); k.position.set((Math.random() - 0.5) * 0.09, (Math.random() - 0.5) * 0.09, 0.08 + Math.random() * 0.03); POP.add(k); } }
const N = [makeNum(), makeNum()];
const K_SEAT = CIN.seat(3, -0.35);
// Kirito: the phone in the dark; the eyes jump to her number on the tick; the fake-casual lie; the eyes stay up; the room: relief that does not come, the phone comes up again
K_FACE = [[[0, 'watch'], [8.95, 'stare', 0.1], [9.9, 'watch', 0.3], [13.95, 'kCheck', 0.08], [14.6, 'watch', 0.3], [16.9, 'kCheck', 0.08], [17.5, 'watch', 0.3], [18.4, 'calm'],
  [23.7, 'kTense', 0.2], [24.9, 'kCheck', 0.15], [26.7, 'calm', 0.2], [27.7, 'kFake', 0.2], [29.25, 'kCheck', 0.08], [29.7, 'kFake', 0.15], [30.6, 'kCheck', 0.1], [31.7, 'kTense', 0.2], [33.6, 'kCheck', 0.2], [38.9, 'kTense', 0.15], [40.4, 'kGuilt', 0.3], [42.5, 'calm'],
  [48.3, 'kCheck', 0.1], [48.8, 'kHollow', 0.3], [49.6, 'kGuilt', 0.3], [51.2, 'kHollow', 0.4], [53.0, 'kTense', 0.25], [54.2, 'watch', 0.3]],
  [4.1, 10.6, 14.4, 22.0, 26.8, 29.65, 31.8, 37.0, 40.3, 45.3, 49.5, 51.1, 52.95], [[0, 0.2, -0.7], [8.95, 0.6, 0.75], [9.9, 0.2, -0.7], [13.95, 0.6, 0.75], [14.6, 0.2, -0.7], [16.9, 0.6, 0.75], [17.5, 0.2, -0.7], [18.4, 0.3, 0.1],
  [23.7, 0.3, 0.0], [24.9, 0.3, 0.6], [26.7, 0.1, 0.1], [27.8, 0.3, 0.05], [28.6, -0.2, 0.0], [29.25, 0, 0.8], [29.7, 0.1, 0.05], [30.6, 0, 0.8], [31.7, 0, 0.1], [33.6, 0, 0.75], [40.4, 0, -0.5], [42.5, 0.0, -0.4],
  [48.3, 0, -0.6], [48.8, 0, -0.2], [49.6, -0.5, -0.4], [51.2, 0, 0.0], [53.0, -0.6, 0.0], [54.2, 0, -0.6]]];
// ---- the cinema
const LAP = (h = 0, kw = {}) => KSP(Object.assign({ hp: 0.36, hyw: 0.05, LH: [0.3, 0.06, 0.82 + h], RH: [0.32, -0.04, 0.82 + h], cL: 0.5, cR: 0.5 }, kw));
const CHECK = t0 => [[t0 - 0.12, LAP(0.01, { hp: 0.37 }), 'io'], [t0, LAP(0.01, { hp: -0.12, hyw: 0.55, shrug: 0.15 }), 'snap'], [t0 + 0.6, LAP(0.01, { hp: -0.1, hyw: 0.52 }), 'io'], [t0 + 1.0, LAP(0, { hp: 0.36, hyw: 0.05 }), 'io']];
const K_CIN = [[0, LAP(0)], [1.2, LAP(0.02, { hp: 0.4 }), 'io'], [2.4, LAP(0, { hp: 0.32, hr: 0.05 }), 'io'], [3.5, LAP(0.035, { hp: 0.43 }), 'io'], [4.6, LAP(0, { hp: 0.32, hr: -0.04 }), 'io'], [6.0, LAP(0.025, { hp: 0.41 }), 'io'], [7.2, LAP(0.01, { hp: 0.37, hr: 0.04 }), 'io'], [8.4, LAP(0.03, { hp: 0.42, lean: 0.03 }), 'io'],
  [8.95, LAP(0.03, { hp: 0.42, lean: 0.03 })], [9.05, LAP(0.03, { hp: -0.12, hyw: 0.55 }), 'snap'], [9.5, LAP(0.02, { hp: -0.1, hyw: 0.55, shrug: -0.3 }), 'io'], [9.9, LAP(0.02, { hp: -0.1, hyw: 0.53, shrug: -0.25 })], [10.4, LAP(0, { hp: 0.35, hyw: 0.05 }), 'io'],
  [11.6, LAP(0.02, { hp: 0.4 }), 'io'], [12.8, LAP(0, { hp: 0.34, hr: 0.04 }), 'io'], ...CHECK(14.0), [15.8, LAP(0.02, { hp: 0.4 }), 'io'], ...CHECK(16.95), [18.4, LAP(0.02, { hp: 0.38 }), 'io'], [99, LAP(0.02, { hp: 0.38 })]];
// Mira at the film: eats, watches; laughs at the film on "you did not see one scene"
const M_CIN_A = [[0, A({ hp: -0.1 })], [16.2, A({ hp: -0.1 })], [16.5, A({ hp: -0.22, shrug: 0.35, hr: 0.06 }), 'out'], [16.9, A({ hp: -0.05, shrug: 0.1, hr: 0.03 }), 'io'], [17.3, A({ hp: -0.18, shrug: 0.3, hr: 0.06 }), 'io'], [17.8, A({ hp: -0.1, shrug: 0, hr: 0 }), 'io'],
  [99, A({ hp: -0.1 })]];
function cinema(t) { setLook('cinema'); show('cinema', 'K', 'mira'); CIN.live(t);
  const KJ = poseK(t, K_SEAT, K_CIN);
  const eat = (Math.sin(t * 2.4) + 1) / 2 > 0.82;
  MIRA.home = CIN.seat(3, 0.35); MIRA.keys = over(t2 => SITP({ hp: -0.1, LH: [0.3, 0.1, 0.95], LHc: CURL.hold, RH: (Math.sin(t2 * 2.4) + 1) / 2 > 0.82 ? [0.22, -0.06, 1.38] : [0.32, -0.02, 1.0], RHc: CURL.pinch }), M_CIN_A);
  MIRA.face = [[[0, eat ? 'normal, level, o' : 'normal, level, smile'], [16.5, 'happy, raised, o', 0.08], [17.9, eat ? 'normal, level, o' : 'normal, level, smile', 0.2]], [3.6, 7.2, 12.4], []];
  const MJ = poseP(MIRA, t); POP.position.copy(MIRA.hands.L.palm.position).add(V3(0, 0, 0.06));
  const ph = KC.o.glR ? KC.o.glR.position.clone().lerp(KC.o.glL.position, 0.5) : KJ.hip.clone().add(V3(0.3, 0, 0.3)); phoneAt(ph.clone().add(V3(0, 0.06, 0.13)), KJ.hc.clone());
  timerScreen(t); return { KJ, MJ };
}
// the phone shows the minutes of the film; the seconds run to the next tick
function timerScreen(t) { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0d0b14'; c.fillRect(0, 0, w, h); const sec = Math.floor(57 + (t - 5.5)); const s2 = clamp(sec, 50, 60);
  c.fillStyle = '#e8e4f0'; c.font = '800 120px "PB Mono", monospace'; c.textAlign = 'center'; c.fillText(s2 >= 60 ? '1:00' : '0:' + String(s2).padStart(2, '0'), w / 2, 380);
  c.fillStyle = '#8a8aa0'; c.font = '500 26px "PB Mono", monospace'; c.fillText('next tick', w / 2, 440); c.fillStyle = s2 >= 60 ? '#8affc8' : '#ff5aa8'; c.fillRect(40, 500, (w - 80) * clamp((s2 - 50) / 10, 0, 1), 10); phoneTex.needsUpdate = true; }
const cinGrade = s => { baseGrade(s, { bloom: 0.45, tint: 'rgba(90,120,220,0.3)', vig: 0.7 }); };
// 0-2.6 "You start waiting for the tick." his phone glows in his lap in the dark
shot(0, 2.6, 'a', (k, t) => { const { KJ } = cinema(t); const cp = KJ.hc.clone().add(V3(0.04, 0.27, 0.06)); phoneAt(PHONE.position.clone(), cp); look(cp, PHONE.position.clone(), 40); out3d(); cinGrade(1); });
// 2.6-5.5 SILENT: the two of them in the screen light: she eats popcorn and watches; he looks down at his lap
shot(2.6, 5.5, 'b1', (k, t) => { const { KJ, MJ } = cinema(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.2, 2.1, 0.1)), c.clone().add(V3(0, 0, -0.15)), 30); out3d(); cinGrade(2); });
// 5.5-8.95 insert: 0:57, 0:58, 0:59 ...
shot(5.5, 8.95, 'b2', (k, t) => { const { KJ } = cinema(t); const cp = KJ.hc.clone().add(V3(0.03, 0.27, 0.02)); phoneAt(PHONE.position.clone(), cp); look(cp, PHONE.position.clone(), 75); out3d(); cinGrade(3); });
// 8.95-9.9 at 1:00 his eyes jump over her head: 100. He breathes out
shot(8.95, 9.9, 'b3', (k, t) => { const { KJ, MJ } = cinema(t); numAt(N[0], MJ.hc.clone(), 100, 1, popAt(t, [9.0])); look(KJ.hc.clone().add(V3(-0.45, -0.55, 0.18)), MJ.hc.clone().add(V3(0, 0, 0.28)), 30); out3d(); cinGrade(4); });
// 9.9-11.8 the film light flickers on her face; she does not see him
shot(9.9, 11.8, 'b4', (k, t) => { const { MJ } = cinema(t); look(MJ.hc.clone().add(V3(-0.05, 0.75, -0.02)), MJ.hc.clone(), 40); out3d(); cinGrade(5); });
// 11.8-18.4 "A ninety-four minute film. Ninety-four ticks. You did not see one scene." from behind them: the film runs; a counter of ticks runs to 94
shot(11.8, 16.8, 'c', (k, t) => { const { KJ, MJ } = cinema(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.0, -1.8 + k * 0.12, 0.4)), CIN.O.clone().add(V3(0, 9, 3.0)), 24 + k * 1.2); out3d(); cinGrade(6);
  FX.odometer(t, { t0: 13.2, value: 94, suffix: ' ticks', at: [W * 0.5, H * 0.2], size: 96, dur: 3.0, hold: 1.8 }); });
// 16.8-18.4 reaction close-up: "You did not see one scene." she laughs at the film; his eyes are on her number
shot(16.8, 18.4, 'c2', (k, t) => { const { KJ, MJ } = cinema(t); numAt(N[0], MJ.hc.clone(), 100, 0.9); actCam(rel(KJ, 0.95, -0.3, 0.05), KJ.hc.clone().add(V3(0, 0, 0.08)), 32, t); out3d(); cinGrade(6); });
// ---- the cafe
const K_CAF = CAF.bench(-1), M_CAF = CAF.bench(1);
function cafe(t, kIn = true) { setLook('cafe'); show('cafe', 'mira', ...(kIn ? ['K'] : [])); let KJ = null;
  if (kIn) KJ = poseK(t, K_CAF, K_CAFK);
  MIRA.home = M_CAF; MIRA.keys = M_CAFK; MIRA.face = M_CAFF;
  const MJ = poseP(MIRA, t); return { KJ, MJ }; }
// the lie, acted: he leans back, fake-casual, one hand flat on the table; on "asked me out" his eyes flick to her number; she freezes for a blink,
// "Okay." a small shrug and the eyes drop to her cup; "And what did you say?" she looks up, head tilted, a brave little smile; his eyes go up and stay up;
// she follows them up to the air over her own head; "Ninety-seven": the smile goes; "She saw where your eyes went": her hands pull back into her lap, his drop
const TAB = { LH: [0.38, 0.12, 0.84], RH: [0.4, -0.1, 0.86] };
const K_CAFK = [[0, KSP({ hp: 0.0, ...TAB })], [18.4, KSP({ hp: 0.0, ...TAB })], [19.6, KSP({ hp: 0.04, hr: 0.04, ...TAB }), 'io'], [20.8, KSP({ hp: 0.0, ...TAB }), 'io'], [22.0, KSP({ hp: 0.05, hyw: 0.06, ...TAB }), 'io'], [26.7, KSP({ hp: 0.02, ...TAB }), 'io'],
  [27.6, KSP({ hp: -0.04, lean: -0.06, hr: 0.06, LH: [0.4, 0.2, 0.84], RH: [0.12, -0.2, 0.7], cL: 0.1 }), 'io'], [28.6, KSP({ hp: 0.02, lean: -0.06, hr: 0.08, hyw: 0.12, LH: [0.4, 0.2, 0.84], RH: [0.12, -0.2, 0.7], cL: 0.1 }), 'io'],
  [29.25, KSP({ hp: -0.16, lean: -0.05, hr: 0.02, LH: [0.4, 0.2, 0.84], RH: [0.12, -0.2, 0.7], cL: 0.1 }), 'out'], [29.75, KSP({ hp: 0.0, lean: -0.05, hr: 0.06, shrug: 0.3, LH: [0.4, 0.2, 0.84], RH: [0.12, -0.2, 0.7], cL: 0.1 }), 'io'],
  [30.3, KSP({ hp: 0.0, lean: -0.04, hr: 0.04, shrug: 0, LH: [0.4, 0.2, 0.84], RH: [0.12, -0.2, 0.7], cL: 0.1 }), 'io'], [30.65, KSP({ hp: -0.18, lean: -0.02, ...TAB }), 'io'], [31.4, KSP({ hp: -0.04, lean: 0.0, ...TAB }), 'io'],
  [31.9, KSP({ hp: -0.02, lean: 0.02, hr: -0.04, ...TAB }), 'io'], [32.8, KSP({ hp: 0.0, lean: 0.03, ...TAB }), 'io'], [33.6, KSP({ hp: -0.3, ...TAB }), 'io'], [34.8, KSP({ hp: -0.36, hyw: 0.1, ...TAB }), 'io'], [35.9, KSP({ hp: -0.27, hyw: -0.08, ...TAB }), 'io'], [37.0, KSP({ hp: -0.36, hyw: 0.06, ...TAB }), 'io'], [38.0, KSP({ hp: -0.25, hyw: -0.08, ...TAB }), 'io'],
  [38.9, KSP({ hp: -0.3, ...TAB }), 'io'], [39.1, KSP({ hp: -0.22, shrug: 0.3, ...TAB }), 'out'], [40.45, KSP({ hp: -0.2, shrug: 0.2, ...TAB }), 'io'], [41.0, KSP({ hp: 0.3, slump: 0.6, shrug: -0.15, LH: [0.3, 0.12, 0.78], RH: [0.3, -0.1, 0.78] }), 'io'], [42.5, KSP({ hp: 0.34, slump: 0.65, shrug: -0.2, LH: [0.3, 0.12, 0.78], RH: [0.3, -0.1, 0.78] }), 'io'], [99, KSP({ hp: 0.34, slump: 0.65, LH: [0.3, 0.12, 0.78], RH: [0.3, -0.1, 0.78] })]];
const CUP = { LH: [0.34, 0.06, 1.02], RH: [0.34, -0.06, 1.02], LHc: CURL.hold, RHc: CURL.hold }, MTAB = { LH: [0.34, 0.1, 0.86], RH: [0.34, -0.1, 0.86], LHc: CURL.relax, RHc: CURL.relax };
const MS = kw => SITP(Object.assign({ life: 0 }, kw));
const M_CAFK = [[0, MS({ hp: 0.25, ...CUP })], [18.4, MS({ hp: 0.25, ...CUP })], [19.3, MS({ hp: 0.3, hr: 0.06, hyw: 0.1, LH: [0.33, 0.06, 1.07], RH: [0.33, -0.06, 1.07], LHc: CURL.hold, RHc: CURL.hold }), 'io'], [20.8, MS({ hp: 0.22, hyw: 0.08, ...CUP }), 'io'], [22.0, MS({ hp: 0.28, hr: -0.04, ...CUP }), 'io'], [23.4, MS({ hp: 0.24, ...CUP }), 'io'], [24.8, MS({ hp: 0.28, hyw: -0.06, ...CUP }), 'io'],
  [26.2, MS({ hp: 0.22, ...CUP }), 'io'], [27.0, MS({ hp: 0.05, ...MTAB }), 'io'], [27.9, MS({ hp: 0.02, hr: 0.05, ...MTAB }), 'io'],
  [29.25, MS({ hp: 0.0, hr: 0.05, ...MTAB }), 'io'], [29.4, MS({ hp: -0.03, hr: 0.0, shrug: 0.25, lean: 0.03, ...MTAB }), 'out'], [30.3, MS({ hp: -0.02, shrug: 0.2, lean: 0.03, ...MTAB }), 'io'],
  [30.75, MS({ hp: 0.2, hr: -0.08, shrug: 0.35, ...CUP }), 'io'], [31.4, MS({ hp: 0.24, hr: -0.06, shrug: 0.1, ...CUP }), 'io'], [31.9, MS({ hp: -0.04, hr: 0.14, lean: 0.06, ...CUP }), 'io'], [32.9, MS({ hp: -0.02, hr: 0.16, lean: 0.07, ...CUP }), 'io'], [33.6, MS({ hp: 0.0, hr: 0.1, lean: 0.05, ...CUP }), 'io'],
  [34.2, MS({ hp: 0.02, hr: 0.04, ...CUP }), 'io'], [35.0, MS({ hp: -0.5, lean: -0.02, ...CUP }), 'io'], [36.0, MS({ hp: -0.42, lean: -0.02, hyw: 0.16, ...CUP }), 'io'], [37.1, MS({ hp: -0.53, lean: -0.02, hyw: -0.12, ...CUP }), 'io'], [38.0, MS({ hp: -0.46, lean: -0.02, hyw: 0.04, ...CUP }), 'io'], [38.6, MS({ hp: -0.5, ...CUP }), 'io'],
  [39.3, MS({ hp: 0.05, ...CUP }), 'io'], [40.4, MS({ hp: 0.08, ...CUP }), 'io'], [41.0, MS({ hp: 0.3, slump: 0.4, lean: -0.02, LH: [0.22, 0.1, 0.8], RH: [0.22, -0.1, 0.8] }), 'io'], [42.5, MS({ hp: 0.34, slump: 0.45, lean: -0.02, LH: [0.22, 0.1, 0.8], RH: [0.22, -0.1, 0.8] }), 'io'], [99, MS({ hp: 0.34, slump: 0.45, LH: [0.22, 0.1, 0.8], RH: [0.22, -0.1, 0.8] })]];
const M_CAFF = [[[0, 'normal, level, smile'], [27.9, 'normal, level, smile'], [29.3, 'wide, level, dash', 0.06], [29.9, 'normal, level, dash', 0.2], [30.6, 'sleepy, level, smile', 0.15], [31.75, 'normal, raised, smile', 0.15], [33.8, 'normal, raised, dash', 0.2],
  [35.0, 'normal, level, dash', 0.25], [38.9, 'normal, sad, dash', 0.3], [40.4, 'sleepy, sad, dash', 0.3]], [24.4, 29.85, 31.7, 36.6, 40.3], [[29.3, 0, 0.1], [30.7, 0, -0.6], [31.8, 0, 0.05], [34.2, 0, 0.9], [39.1, 0.3, 0.1], [40.45, 0, -0.6]]];
const cafGrade = s => baseGrade(s, { bloom: 0.3, tint: 'rgba(255,190,120,0.18)', vig: 0.4 });
// 18.4-20.4 "Then come the tests." the cafe: the booth by the window
shot(18.4, 20.4, 'd', (k, t) => { cafe(t); look(CAF.O.clone().add(V3(2.6, 0.4, 1.6)), CAF.O.clone().add(V3(0.5, 1.9, 0.9)), 26); out3d(); cafGrade(7); });
// 20.4-23.3 "You leave your phone unlocked, to see if she looks." his phone face up on the table, unlocked; she scrolls her own
shot(20.4, 23.3, 'e1', (k, t) => { const { MJ } = cafe(t, false); phoneAt(CAF.O.clone().add(V3(0.25, 1.82, 0.79)), CAF.O.clone().add(V3(0.25, 1.82, 2.0)), 0.3); phoneScreen('chat', t, { title: 'Bram', msgs: [['u coming tmrw?', false], ['yeah', true]] });
  look(CAF.O.clone().add(V3(0.1, 1.0, 1.4)), CAF.O.clone().add(V3(0.28, 2.0, 0.98)), 27); out3d(); cafGrade(8); });
const PK2 = kw => KS(Object.assign({ lean: 0.18, hyw: 0.35, twist: 0.2, RH: [0.3, -0.25, 1.22], cR: 0.3 }, kw));
const K_PEEK = [[23.3, PK2({ hp: 0.05 })], [23.75, PK2({ hp: 0.08, lean: 0.2 }), 'io'], [24.2, PK2({ hp: 0.15, lean: 0.14, shrug: -0.3, slump: 0.4 }), 'io'], [24.85, PK2({ hp: 0.12, lean: 0.14, shrug: -0.25, slump: 0.4 }), 'io'],
  [25.25, PK2({ hp: -0.1, lean: 0.24, hyw: 0.4, shrug: 0.15 }), 'io'], [26.0, PK2({ hp: -0.14, lean: 0.25, hyw: 0.42, shrug: 0.15 }), 'io'], [26.7, PK2({ hp: -0.1, lean: 0.24, hyw: 0.38 }), 'io']];
// 23.3-26.7 "She does not. You check her anyway." the restroom door, a gap, his eye in it
shot(23.3, 26.7, 'e2', (k, t) => { cafe(t, false); setLook('cafe'); show('cafe', 'mira', 'K'); poseK(t, [CAF.door.clone().add(V3(-0.62, 0.2, -1.0)), Math.PI / 2 - 0.2], K_PEEK);
  look(CAF.O.clone().add(V3(1.2, 2.2, 1.45)), CAF.door.clone().add(V3(0.0, 0.0, 0.45)), 34); out3d(); cafGrade(9); });
// 26.7-33.6 back at the table: "A girl from art class asked me out today." / "Okay. And what did you say?"
shot(26.7, 30.4, 'f1', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100); K_FACE[0].length; look(MJ.hc.clone().add(V3(-0.3, -0.3, 0.0)), KJ.hc.clone().add(V3(0, 0, 0.0)), 34); out3d(); cafGrade(10); });
shot(30.4, 33.6, 'f2', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100); actCam(KJ.hc.clone().add(V3(0.25, 0.3, 0.1)), MJ.hc.clone().add(V3(0, 0, 0.12)), 30, t); out3d(); cafGrade(11); });
// 33.6-38.7 "There is no girl from art class..." his eyes stay up; she follows his gaze up to the empty air over her own head
shot(33.6, 38.7, 'g', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100, ss((t - 34.6) / 0.3)); actCam(MJ.hc.clone().add(V3(0.35, -1.0, -0.05)), MJ.hc.clone().add(V3(0, 0, 0.14)), 30, t); out3d(); cafGrade(12); });
// 38.7-42.5 "Ninety-seven. She saw where your eyes went." close on her: the smile goes; 100 -> 97
shot(38.7, 42.5, 'h', (k, t) => { const { MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), t < 40.0 ? 100 : 97, 1, popAt(t, [40.0])); actCam(MJ.hc.clone().add(V3(0.3, -1.05, 0.08)), MJ.hc.clone().add(V3(0, 0, 0.17)), 28, t); out3d(); cafGrade(13); });
// ---- eleven at night: she runs up the street in slippers (seen from his dark window), then his face in the phone light
const RUN = CK.walkKeys(42.2, 0, 30, { L: 0.95, T: 0.3, sw: 0.06, lift: 0.08, base: P0({ lean: 0.22, LH: [0.15, 0.25, 1.0], RH: [0.15, -0.25, 1.0], LHc: CURL.fist, RHc: CURL.fist }) });
shot(42.5, 48.1, 'i', (k, t) => { setLook('town'); show('town', 'mira'); TOWN.live(t); MIRA.home = [V3(1.5, 12, zr(12)), Math.PI / 2]; MIRA.keys = RUN; MIRA.face = [[[0, 'wide, sad, o'], [44.6, 'normal, sad, grim', 0.2], [46.2, 'wide, sad, o', 0.2]], [44.5, 46.1], [[0, 0, 0.3]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 100);
  look(V3(-2.2, 28, zr(28) + 4.2), MJ.hc.clone().add(V3(0, 0.4, -0.3)), 44); out3d(); TOWN.grade(14); baseGrade(14, { bloom: 0.4, vig: 0.6 });
  g.save(); g.fillStyle = '#05040a'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 90, W, 90); g.fillRect(0, 0, 80, H); g.fillRect(W - 80, 0, 80, H); g.fillRect(W * 0.18 - 18, 0, 36, H); g.restore();
  caption('11:04 PM', t, 42.45, 46.5, { size: 64, y: 150, x: W * 0.62 }); });
// 48.1-55.9 "A hundred. You were not sick." / "You do not feel relief. You feel the next test coming." his face in the phone light, in the dark room
const BEDO = V3(30, 0, 0);
// his room: "A hundred" - the breath goes out; "You were not sick" - the eyes slide away; "no relief" - the phone sinks, he stares at nothing; "the next test" - the eyes narrow, the phone comes up again
const PH = (z = 1.2, kw = {}) => KS(Object.assign({ hp: 0.3, RH: [0.32, -0.05, z], cR: 0.6, LH: [0.05, 0.2, 0.74] }, kw));
const K_ROOM = [[48.1, PH(1.2, { hp: 0.32 })], [48.3, PH(1.2, { hp: 0.34 })], [48.8, PH(1.18, { hp: 0.22, shrug: -0.35 }), 'io'], [49.4, PH(1.17, { hp: 0.24, shrug: -0.3 }), 'io'],
  [49.85, PH(1.15, { hp: 0.36, hyw: -0.3, shrug: -0.2, slump: 0.3 }), 'io'], [50.7, PH(1.14, { hp: 0.38, hyw: -0.34, slump: 0.4 }), 'io'], [51.4, PH(1.04, { hp: 0.08, hyw: -0.05, slump: 0.3 }), 'io'], [52.3, PH(0.98, { hp: 0.04, hyw: 0.04, slump: 0.3 }), 'io'],
  [53.05, PH(0.98, { hp: 0.02, hyw: -0.12, slump: 0.2, shrug: 0.1 }), 'io'], [53.6, PH(1.0, { hp: 0.06, hyw: -0.1, shrug: 0.15 }), 'io'], [54.4, PH(1.19, { hp: 0.3, hyw: 0.0 }), 'io'], [55.2, PH(1.2, { hp: 0.33, hr: 0.03 }), 'io'], [56, PH(1.2, { hp: 0.32 })]];
function room(t) { setLook('bed'); show('bed', 'K'); BED.live(t); const KJ = poseK(t, [BEDO.clone().add(V3(-0.2, 0.3, 0)), Math.PI], K_ROOM);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.35)); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone()); phoneScreen('chat', t, { title: 'Mira', msgs: [['head hurts. can you come?', true], ['on my way', false]] }); return KJ; }
shot(48.1, 51.0, 'j', (k, t) => { const KJ = room(t); actCam(KJ.hc.clone().add(V3(-1.0, 0.3, 0.0)), KJ.hc.clone().add(V3(0, 0, -0.12)), 32, t); out3d(); BED.grade(15);
  const p = FX.project(PHONE.position); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 520); gr.addColorStop(0, 'rgba(140,170,255,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); });
shot(51.0, DUR, 'k', (k, t) => { const KJ = room(t); actCam(KJ.hc.clone().add(V3(-1.1, -0.3 + k * 0.02, 0.0)), KJ.hc.clone().add(V3(0, 0, -0.1)), 32 + k * 1.0, t); out3d(); BED.grade(16); sadGrade(0.4); });

console.log('lm04 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
