// lm06 "Eighty-two" (loyalty_meter chunk 6): "I'm at my aunt's", 93 -> 82; following her in the rain to the pawn shop; goodnight.
const CHUNK = 6;
//#include scenes/data/lm_tl.js
DUR = LM_TL['6'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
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
  buildTown(); buildVolcano(); townLights(); townSetVariant('rain_red');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  if (TOWN_LIVE.lights && TOWN_LIVE.lights.crater) TOWN_LIVE.lights.crater.intensity = 0; if (TOWN_LIVE.lights && TOWN_LIVE.lights.glow) TOWN_LIVE.lights.glow.intensity = 0;
  return { live: townLive, grade: townGrade, rain: townRain2d, zr: townZ };
});
const zr = TOWN.zr;
LM.pawn(V3(5.55, 63, zr(63)), 0); GRP.town = GRP.town.concat(GRP.pawn); delete GRP.pawn;
const PAWN = LM.sets.pawn;
// a street sign BIRCH ST at the corner
grab('town', () => { const sg = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#1f6a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.font = '900 72px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('BIRCH ST →', w / 2, 92); });
  const post = cyl(0.04, 3.0, toon('#5a5a62', '#16161a', { rim: '#fff' }), [-4.6, 40.12, zr(40) + 1.5], 0.003); scene.add(post);
  plane(1.2, 0.3, new THREE.MeshBasicMaterial({ map: sg }), V3(-4.6, 39.95, zr(40) + 2.7), V3(0, -1, 0)); });
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade, B: BEDROOM };
});

// ================================================================ acting kit (acting pass 2026-12-11, the bar: lm10 ACT): hand-acted keys, life off, timed to the words
const A = kw => Object.assign({ life: 0, hp: 0, hyw: 0, hr: 0, shrug: 0, slump: 0 }, kw);
const over = (base, acts) => t => { const p = typeof base === 'function' ? base(t) : keyed(base, t); const a = keyed(acts, t); for (const k in a) if (k[0] !== '_') p[k] = a[k]; return p; };
const KS = kw => add(KST, Object.assign({ life: 0 }, kw));
Object.assign(EMO, { kCheck: { lid: 0.08, tilt: -0.15, lidB: 0.02, open: 1.06, pup: 0.8, lx: 0, ly: 0.8, by: 0.116, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'flat' },
  kFlinch: { lid: 0.02, tilt: -0.2, lidB: 0.02, open: 1.16, pup: 0.68, lx: 0, ly: 0.7, by: 0.126, bin: 0.02, bout: -0.004, arch: 0.014, mouth: 'line' },
  kSusp: { lid: 0.42, tilt: 0.3, lidB: 0.14, open: 1, pup: 0.7, lx: 0, ly: 0.2, by: 0.098, bin: -0.016, bout: 0.006, arch: 0, mouth: 'flat' },
  kHard: { lid: 0.46, tilt: 0.45, lidB: 0.16, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.094, bin: -0.026, bout: 0.01, arch: -0.002, mouth: 'down' },
  kGuilt: { lid: 0.52, tilt: -0.6, lidB: 0.08, open: 0.95, pup: 1, lx: 0, ly: -0.5, by: 0.1, bin: 0.032, bout: -0.016, arch: 0.002, mouth: 'down' },
  kAngry: { lid: 0.36, tilt: 0.6, lidB: 0.1, open: 1, pup: 0.75, lx: 0, ly: -0.5, by: 0.094, bin: -0.03, bout: 0.014, arch: -0.004, mouth: 'flat' } });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(0.15, 20.6, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const DAX = person('dax', 'townsfolk', { seed: 91, female: false, s: 1.06, home: [V3(4.85, 64.9, zr(64.9)), Math.PI + 0.4], keys: [[0, P0({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip })]] }); CASTL.push(DAX);
const N = [makeNum(), makeNum()];
const HOOD = { hp: 0.15, lean: 0.06 };
K_FACE = [[[0, 'watch'], [2.95, 'kFlinch', 0.06], [3.9, 'stare', 0.3], [5.15, 'lost', 0.3], [6.4, 'kCheck', 0.2], [7.6, 'kSusp', 0.4], [10.0, 'stare'], [23.9, 'watch'], [36.1, 'stare', 0.2], [38.0, 'kSusp', 0.4], [41.2, 'lost', 0.6], [43.0, 'stare', 0.4], [45.7, 'lost', 0.5],
  [47.6, 'stare', 0.3], [51.8, 'kHard', 0.4], [53.8, 'lost'], [55.9, 'kHard'], [58.1, 'kGuilt', 0.25], [59.4, 'kAngry', 0.2], [61.4, 'kGuilt', 0.3], [62.7, 'lost', 0.4], [64.5, 'lost'], [66.05, 'kCheck', 0.1], [67.2, 'kGuilt', 0.3], [68.5, 'lost', 0.5]],
  [3.1, 5.6, 9.2, 15.6, 29.4, 36.05, 41.15, 44.2, 50.1, 51.75, 58.05, 61.35, 66.4, 67.15], [[0, 0, 0.4], [2.95, 0, 0.75], [3.9, 0, 0.1], [5.15, 0, -0.3], [6.4, 0, 0.8], [7.6, 0, 0.2], [8.6, 0, 0.05], [36.1, 0, 0.1], [38.0, 0, 0.3], [41.2, 0, 0.1], [45.7, 0, -0.4],
  [51.8, 0, 0.0], [55.9, 0, -0.5], [58.1, 0, -0.4], [59.4, 0, -0.5], [61.4, 0, -0.6], [64.5, 0, 0], [66.05, 0, 0.8], [67.2, 0, -0.5], [68.5, -0.5, -0.4]]];
const miraVal = t => t < 2.95 ? 93 : 82;
// ---- the gate (end of the school corridor, grey light)
// the lie at the gate: a breath in, the eyes go off to the side on "aunt's" (82), a hand rubs her own arm; "Again." a small shrug, the eyes come up to him; "Sorry." the head dips, fingers fidget;
// he flinches on the drop, stares at the number, nods without a word; she sees his eyes go up, holds her strap and turns to go
const GDN = { LH: [0.1, 0.2, 0.95], RH: [0.1, -0.2, 0.95], LHc: CURL.relax, RHc: CURL.relax }, RUB = { LH: [0.1, 0.2, 0.95], RH: [0.12, 0.17, 1.13], LHc: CURL.relax, RHc: CURL.open };
const M_GATE = [[0, MP({ hp: 0.15, LH: [0.18, 0.08, 1.38], RH: [0.18, -0.08, 1.36], LHc: CURL.grip, RHc: CURL.grip })], [1.4, MP({ hp: 0.15, ...GDN }), 'io'], [1.75, MP({ hp: 0.05, shrug: 0.25, ...GDN }), 'io'],
  [2.5, MP({ hp: 0.02, hyw: 0.05, shrug: 0.1, ...GDN }), 'io'], [2.95, MP({ hp: 0.08, hyw: 0.3, hr: 0.05, ...RUB }), 'io'], [3.5, MP({ hp: 0.1, hyw: 0.32, hr: 0.06, LH: [0.1, 0.2, 0.95], RH: [0.12, 0.18, 1.1], RHc: CURL.open }), 'io'],
  [3.9, MP({ hp: 0.0, hyw: 0.05, shrug: 0.3, ...RUB }), 'io'], [4.6, MP({ hp: -0.02, hyw: 0.0, shrug: 0.05, ...RUB }), 'io'], [5.15, MP({ hp: 0.2, lean: 0.04, slump: 0.3, LH: [0.2, 0.05, 0.95], RH: [0.2, -0.03, 0.97], LHc: CURL.relax, RHc: CURL.relax }), 'io'],
  [5.7, MP({ hp: 0.22, lean: 0.04, slump: 0.35, LH: [0.2, 0.03, 0.97], RH: [0.21, -0.04, 0.95], LHc: CURL.grip, RHc: CURL.relax }), 'io'], [6.4, MP({ hp: 0.05, lean: 0.02, slump: 0.2, LH: [0.2, 0.04, 0.96], RH: [0.2, -0.03, 0.97] }), 'io'],
  [7.3, MP({ hp: 0.0, hyw: -0.05, shrug: 0.2, LH: [0.18, 0.08, 1.36], RH: [0.18, -0.08, 1.34], LHc: CURL.grip, RHc: CURL.grip }), 'io'], [8.4, MP({ hp: 0.12, hyw: 0.2, shrug: 0.25, LH: [0.18, 0.08, 1.36], RH: [0.18, -0.08, 1.34], LHc: CURL.grip, RHc: CURL.grip }), 'io'],
  [9.4, MP({ hp: 0.18, hyw: 0.55, shrug: 0.2, LH: [0.18, 0.08, 1.36], RH: [0.18, -0.08, 1.34], LHc: CURL.grip, RHc: CURL.grip }), 'io'], [10.0, MP({ hp: 0.18, hyw: 0.6, LH: [0.18, 0.08, 1.36], RH: [0.18, -0.08, 1.34], LHc: CURL.grip, RHc: CURL.grip }), 'io']];
const M_GF = [[[0, 'normal, sad, dash'], [1.75, 'normal, raised, dash', 0.15], [2.95, 'normal, sad, smile', 0.15], [3.9, 'normal, sad, dash', 0.2], [5.15, 'sleepy, sad, dash', 0.25], [6.6, 'normal, sad, dash', 0.2], [7.3, 'wide, sad, dash', 0.1], [8.4, 'sleepy, sad, grim', 0.3]],
  [1.7, 4.6, 7.25], [[0, 0.35, -0.45], [1.8, 0, 0.05], [2.9, 0.6, -0.2], [3.9, 0, 0.1], [5.15, 0, -0.6], [6.6, 0, 0.1], [7.35, 0, 0.05], [8.4, 0.5, -0.4]]];
const K_GT = [[0, KS({ hp: -0.15 })], [1.8, KS({ hp: -0.1, hr: 0.04 }), 'io'], [2.95, KS({ hp: -0.12 }), 'io'], [3.05, KS({ hp: -0.3, lean: -0.05, shrug: 0.4, cL: 0.7, cR: 0.7 }), 'out'], [3.9, KS({ hp: -0.26, lean: -0.04, shrug: 0.3, cL: 0.75, cR: 0.75 }), 'io'],
  [5.2, KS({ hp: -0.05, shrug: 0.1, cL: 0.6, cR: 0.6 }), 'io'], [5.6, KS({ hp: 0.12, cL: 0.6, cR: 0.6 }), 'io'], [6.0, KS({ hp: -0.05, cL: 0.6, cR: 0.6 }), 'io'], [6.45, KS({ hp: -0.3, cL: 0.7, cR: 0.7 }), 'io'], [7.6, KS({ hp: -0.25, lean: 0.03, cL: 0.8, cR: 0.8 }), 'io'],
  [8.6, KS({ hp: -0.12, lean: 0.03, cL: 0.8, cR: 0.8 }), 'io'], [10.0, KS({ hp: -0.1, hyw: 0.1, cL: 0.7, cR: 0.7 }), 'io']];
function gate(t) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 19.4, 0), Math.PI / 2], K_GT);
  MIRA.home = [V3(0.1, 20.4, 0), -Math.PI / 2]; MIRA.keys = M_GATE;
  MIRA.face = M_GF; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), miraVal(t), 1, popAt(t, [2.95])); return { KJ, MJ }; }
const gGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.2, tint: 'rgba(110,130,160,0.45)', vig: 0.55 }); drainColour(0.45); };
shot(0, 1.8, 'a', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.55, 1.15, 0.0)), c.clone(), 24); out3d(); gGrade(1); });
shot(1.8, 3.6, 'b', (k, t) => { const { KJ, MJ } = gate(t); actCam(rel(KJ, -0.4, 0.8, 0.15), MJ.hc.clone().add(V3(0, 0, 0.13)), 35, t); out3d(); gGrade(2); shakeAt(t, 2.95, 10); });
// 3.6-5.0 reaction: his face on "Again."
shot(3.6, 5.0, 'b2', (k, t) => { const { KJ } = gate(t); actCam(rel(KJ, 0.95, -0.3, 0.02), KJ.hc.clone().add(V3(0, 0, 0.1)), 32, t); out3d(); gGrade(2); });
shot(5.0, 6.37, 'b3', (k, t) => { const { KJ, MJ } = gate(t); actCam(rel(KJ, -0.4, 0.8, 0.15), MJ.hc.clone().add(V3(0, 0, 0.13)), 35, t); out3d(); gGrade(2); });
shot(6.37, 10.0, 'c', (k, t) => { const { MJ } = gate(t); look(rel(MJ, 1.1 - k * 0.04, 0.45, -0.02), MJ.hc.clone().add(V3(0, 0, 0.16)), 30); out3d(); gGrade(3); });
// 10.0-17.6 every Thursday, six to nine: she walks away down the corridor; the caption; 82 over her
shot(10.0, 17.6, 'd', (k, t) => { setLook('school'); show('school', 'mira'); SCH.live(t); MIRA.home = [V3(0.1, 20.4, 0), -Math.PI / 2]; MIRA.keys = over(CK.walkKeys(10.2, 0, 14, { L: 0.6, T: 0.6, sw: 0.1 }), [[0, A({ hp: 0.15 })], [12.2, A({ hp: 0.15 })], [12.7, A({ hp: 0.05, hyw: 0.85, hr: -0.05 }), 'io'], [13.4, A({ hp: 0.06, hyw: 0.85 }), 'io'], [14.0, A({ hp: 0.2, hyw: 0.0 }), 'io'], [15.5, A({ hp: 0.25, hyw: -0.05, slump: 0.3 }), 'io'], [20, A({ hp: 0.25, slump: 0.3 })]]);
  MIRA.face = [[[0, 'normal, sad, dash'], [12.7, 'normal, sad, dash'], [14.0, 'sleepy, sad, dash', 0.3]], [12.6, 14.1], []]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(0.4, 22.6, 1.6), MJ.hc.clone().add(V3(0, 0, -0.2)), 26); out3d(); gGrade(4); caption('THURSDAY · 6 – 9 PM', t, 10.2, 17.5, { size: 54, y: 120 }); });
// 17.6-23.9 his phone: the map, Birch Street, 12 min
function mapScreen(t) { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#e8e4dc'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 22; for (const y of [180, 380, 580]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 40); c.stroke(); } for (const x of [90, 250]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x - 30, h); c.stroke(); }
  c.fillStyle = '#2a2a2a'; c.font = '800 34px "PB Mono", monospace'; c.fillText('BIRCH ST', 110, 360); const u = clamp((t - 18.2) / 3, 0, 1); c.strokeStyle = '#6a3aa8'; c.lineWidth = 8; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(80, 690); c.lineTo(80, 600 - 200 * u); c.lineTo(80 + 150 * u, 400 - 10 * u); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#6a3aa8'; c.beginPath(); c.arc(80, 690, 14, 0, 7); c.fill(); c.fillStyle = '#ff3b4a'; c.beginPath(); c.arc(230, 390, 16, 0, 7); c.fill(); c.fillStyle = '#1a1a22'; c.beginPath(); c.roundRect(20, 30, w - 40, 70, 20); c.fill(); c.fillStyle = '#fff'; c.font = '800 34px "PB Mono", monospace'; c.fillText('Birch St · 12 min', 34, 78); phoneTex.needsUpdate = true; }
shot(17.6, 23.9, 'e', (k, t) => { setLook('school'); show('school'); const cp = V3(0.4, 15.2, 1.5), pp = V3(0.4, 14.85, 1.42); phoneAt(pp, cp, 0.05); mapScreen(t); look(cp, pp, 40); out3d(); gGrade(5); });
// ---- 23.9-35.9 SILENT: night and rain; he follows; she passes Birch Street; Dax holds the back door; two shapes behind the wet window
const KFOLLOW = CK.walkKeys(23.6, 0, 30, { L: 0.55, T: 0.62, sw: 0.1, base: add(KST, HOOD) });
const MWALK = over(CK.walkKeys(23.6, 0, 40, { L: 0.62, T: 0.58, sw: 0.1, base: P0({ hp: 0.1 }) }), [[0, A({ hp: 0.2, shrug: 0.35, LH: [0.07, 0.19, 0.95], RH: [0.02, 0.12, 1.05], LHc: CURL.relax, RHc: CURL.grip })], [27, A({ hp: 0.24, shrug: 0.4, hyw: 0.08, LH: [0.07, 0.19, 0.95], RH: [0.02, 0.12, 1.05], LHc: CURL.relax, RHc: CURL.grip })], [40, A({ hp: 0.2, shrug: 0.35, LH: [0.07, 0.19, 0.95], RH: [0.02, 0.12, 1.05], LHc: CURL.relax, RHc: CURL.grip })]]);
function street(t, names = ['town', 'K', 'mira', 'dax']) { setLook('town'); show(...names); TOWN.live(t); }
const rain = (t, a = 0.6) => { TOWN.rain(Math.floor(t * 30)); FX.vignette(0.55); };
const sGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.45, tint: 'rgba(80,90,170,0.35)', vig: 0.6 }); };
shot(23.9, 27.0, 'f1', (k, t) => { street(t); const KJ = poseK(t, [V3(-3.9, 30, zr(30)), Math.PI / 2], KFOLLOW); MIRA.home = [V3(-4.1, 36, zr(36)), Math.PI / 2]; MIRA.keys = MWALK; MIRA.face = [[[0, 'normal, sad, dash']], [], []]; const MJ = poseP(MIRA, t); poseP(DAX, t);
  numAt(N[0], MJ.hc.clone(), 82, 0.85); look(rel(KJ, -1.4, 0.3, 0.25), KJ.hc.clone().add(ap(KJ.Y, 3, 0, -0.3)), 26); out3d(); sGrade(6); rain(t); });
shot(27.0, 30.0, 'f2', (k, t) => { street(t); MIRA.home = [V3(-4.1, 36, zr(36)), Math.PI / 2]; MIRA.keys = MWALK; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(-2.6, 37.2, zr(37.2) + 1.6), V3(-4.3, 40.0, zr(40) + 1.8), 30); out3d(); sGrade(7); rain(t); });
shot(30.0, 33.0, 'f3', (k, t) => { street(t, ['town', 'mira', 'dax']); MIRA.home = [V3(3.9, 60.5, zr(60.5)), Math.PI / 2 - 0.2]; MIRA.keys = CK.walkKeys(30.0, 0, 6, { L: 0.6, T: 0.6, sw: 0.1 }); const MJ = poseP(MIRA, t);
  DAX.keys = [[0, P0({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: -0.4 })], [29.95, P0({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: -0.4 })], [30.0, MP({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: -0.4, hp: 0.0 })], [30.8, MP({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: 0.3, hp: 0.05 }), 'io'], [31.4, MP({ lean: 0.0, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: 0.3, hp: 0.2, RH: [0.3, -0.2, 1.0], RHc: CURL.open }), 'io'],
    [31.9, MP({ lean: 0.0, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: 0.35, hp: 0.08, twist: 0.15, RH: [0.2, -0.3, 0.98], RHc: CURL.open }), 'io'], [33.0, MP({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: 0.45, hp: 0.05, twist: 0.15, RH: [0.06, -0.21, 0.82], RHc: CURL.relax }), 'io']];
  DAX.face = [[[0, 'normal, level, dash'], [31.4, 'sleepy, level, dash', 0.2]], [30.6], []]; poseP(DAX, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(3.6, 59.0, zr(59) + 1.3), V3(4.75, 64.6, zr(64.6) + 1.2), 30); out3d(); sGrade(8); rain(t); });
shot(33.0, 35.9, 'f4', (k, t) => { street(t, ['town']); const wpos = PAWN.window(); look(wpos.clone().add(V3(-3.2, -0.8, 0.1)), wpos.clone(), 52 + k);
  out3d(); sGrade(9); const p = FX.project(wpos); g.save(); g.fillStyle = 'rgba(30,14,20,0.92)'; const lean = Math.sin(t * 0.6) * 6;
  g.beginPath(); g.ellipse(p[0] - 60, p[1] - 60 + lean, 34, 38, 0, 0, 7); g.fill(); g.fillRect(p[0] - 80, p[1] - 30 + lean, 44, 120); g.beginPath(); g.ellipse(p[0] + 60, p[1] - 70 - lean, 38, 42, 0, 0, 7); g.fill(); g.fillRect(p[0] + 40, p[1] - 36 - lean, 48, 130);
  g.fillStyle = 'rgba(255,220,150,0.6)'; g.beginPath(); g.arc(p[0], p[1] - 150, 26, 0, 7); g.fill(); g.restore(); drawNum(g, p[0] - 60, p[1] - 150, 82, 0.9); rain(t); });
// 35.9-41.2 "Not her aunt's. Dax's back room. Three hours." he stands across the road under a streetlamp, hood up, watching the window
const K_WATCH = [V3(-3.9, 62.5, zr(62.5)), -0.05];
const KH = kw => KS(Object.assign({ ...HOOD }, kw));
const K_RAIN = [[35.9, KH({})], [36.15, KH({ hp: 0.1, shrug: 0.3, cL: 0.85, cR: 0.85 }), 'io'], [37.0, KH({ hp: 0.12, shrug: 0.25, cL: 0.9, cR: 0.9 }), 'io'], [38.0, KH({ hp: 0.25, shrug: 0.25, cL: 0.9, cR: 0.9 }), 'io'], [39.0, KH({ hp: 0.22, shrug: 0.2, hyw: 0.06, cL: 0.9, cR: 0.9 }), 'io'],
  [39.85, KH({ hp: 0.18, hy: 0.04, shrug: 0.15, cL: 0.85, cR: 0.85 }), 'io'], [41.0, KH({ hp: 0.16, hy: 0.04, shrug: 0.15, cL: 0.85, cR: 0.85 }), 'io'], [41.4, KH({ hp: 0.1, lean: 0.15, hy: 0.0, cL: 0.85, cR: 0.85 }), 'io'], [42.0, KH({ hp: 0.12, lean: 0.17, cL: 0.85, cR: 0.85 }), 'io'],
  [42.6, KH({ hp: 0.2, lean: 0.04, shrug: 0.1, cL: 0.7, cR: 0.7 }), 'io'], [43.4, KH({ hp: 0.22, shrug: 0.45, cL: 0.75, cR: 0.75 }), 'io'], [44.6, KH({ hp: 0.24, shrug: 0.5, hyw: -0.05, cL: 0.75, cR: 0.75 }), 'io'], [45.8, KH({ hp: 0.32, shrug: 0.35, slump: 0.4, cL: 0.7, cR: 0.7 }), 'io'],
  [46.6, KH({ hp: 0.5, shrug: 0.15, slump: 0.65, hyw: -0.08, cL: 0.6, cR: 0.6 }), 'io'], [48.2, KH({ hp: 0.3, slump: 0.5 }), 'io'], [49.4, KH({ hp: 0.15, slump: 0.3, hyw: 0.08 }), 'io'], [50.6, KH({ hp: 0.18, slump: 0.3 }), 'io'], [51.8, KH({ hp: 0.05, lean: 0.03, slump: 0.1, cL: 0.85, cR: 0.85 }), 'io'],
  [52.9, KH({ hp: 0.1, lean: 0.03, cL: 0.9, cR: 0.9 }), 'io'], [54.0, KH({ hp: 0.28, slump: 0.4, cL: 0.7, cR: 0.7 }), 'io'], [55.2, KH({ hp: 0.32, slump: 0.45, hyw: 0.05, cL: 0.7, cR: 0.7 }), 'io'], [56, KH({ hp: 0.32, slump: 0.45 })]];
shot(35.9, 41.2, 'g', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, K_RAIN); look(rel(KJ, -1.3, 0.45, 0.25), PAWN.window().clone().add(V3(0, 0, -0.3)), 26 + k * 0.6); out3d(); sGrade(10); rain(t); });
// 41.2-47.6 "You do not knock. You stand in the rain and count the ticks. A hundred and eighty of them."
shot(41.2, 47.6, 'h', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, K_RAIN); look(rel(KJ, -1.8, 1.1, 0.5), PAWN.window().clone(), 24); out3d(); sGrade(11); rain(t);
  FX.odometer(t, { t0: 41.4, value: 180, suffix: ' ticks', at: [W * 0.3, H * 0.22], size: 104, dur: 4.6, hold: 1.4 }); });
// 47.6-53.8 at nine she walks out alone and wipes her eyes with her sleeve
shot(47.6, 51.6, 'i', (k, t) => { street(t, ['town', 'mira']); MIRA.home = [V3(4.7, 64.6, zr(64.6)), Math.PI + 0.6]; MIRA.keys = [[0, P0({ hp: 0.25 })], [48.6, P0({ hp: 0.3, RH: [0.26, -0.04, 1.4], RHc: CURL.relax, RHr: 1.2 }), 'io'], [50.6, P0({ hp: 0.3, RH: [0.26, -0.04, 1.4], RHr: 1.2 })], [51.4, P0({ hp: 0.25 }), 'io']];
  MIRA.face = [[[0, 'closed, sad, dash'], [51.5, 'normal, sad, dash', 0.3]], [], []]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(rel(MJ, 1.6, -0.4, -0.1), MJ.hc.clone().add(V3(0, 0, -0.1)), 32); out3d(); sGrade(12); rain(t); });
// 51.6-53.8 reaction: "You decide it means guilt." his face hardens under the hood
shot(51.6, 53.8, 'i2', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, K_RAIN); actCam(rel(KJ, 1.0, 0.25, 0.0), KJ.hc.clone().add(V3(0, 0, 0.02)), 32, t); out3d(); sGrade(12); rain(t); });
// 53.8-55.9 HOLD: him alone under the streetlamp; cold, purple
shot(53.8, 55.9, 'j', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, K_RAIN); look(KJ.hc.clone().add(V3(1.6, -2.2, 0.9)), KJ.hc.clone().add(V3(0, 0, -0.4)), 28); out3d(); sGrade(13); rain(t); sadGrade(1.0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,100,200,0.5)'; g.fillRect(0, 0, W, H); g.restore(); });
// ---- 55.9-70.7 later, his bed: he types "who is he", deletes; "I saw you", deletes; sends "goodnight". His number for her drops two points.
const BEDO = BED.B.o;
// typing: jaw set over the phone; delete - the breath out; "I saw you" - angry, leaning in; delete - the eyes close, the head drops; "goodnight" - soft, defeated; the phone sinks;
// the drop (89): his eyes go up to it, then shut; "She does not ask": the head turns away
const PB = (z = 1.2, kw = {}) => KS(Object.assign({ hp: 0.3, RH: [0.32, -0.05, z], cR: 0.6, LH: [0.05, 0.2, 0.74] }, kw));
const K_BED = [[55.9, PB(1.2, { hp: 0.32 })], [56.1, PB(1.2, { hp: 0.4, lean: 0.06, shrug: 0.2 }), 'io'], [56.7, PB(1.23, { hp: 0.44, lean: 0.07, shrug: 0.25, hyw: 0.06 }), 'io'], [57.3, PB(1.18, { hp: 0.38, lean: 0.06, shrug: 0.25, hyw: -0.04 }), 'io'], [58.1, PB(1.2, { hp: 0.42, lean: 0.07, shrug: 0.25 }), 'io'],
  [58.6, PB(1.16, { hp: 0.18, lean: 0.0, shrug: -0.3 }), 'io'], [59.4, PB(1.2, { hp: 0.4, lean: 0.06, shrug: 0.0 }), 'io'], [59.6, PB(1.22, { hp: 0.45, lean: 0.1, shrug: 0.35 }), 'out'], [60.15, PB(1.25, { hp: 0.52, lean: 0.11, shrug: 0.4, hyw: 0.07 }), 'io'], [60.8, PB(1.2, { hp: 0.44, lean: 0.1, shrug: 0.36, hyw: -0.04 }), 'io'], [61.4, PB(1.21, { hp: 0.44, lean: 0.09, shrug: 0.3 }), 'io'],
  [61.9, PB(1.14, { hp: 0.55, lean: 0.04, slump: 0.6, shrug: -0.2 }), 'io'], [62.7, PB(1.16, { hp: 0.42, slump: 0.4 }), 'io'], [63.6, PB(1.17, { hp: 0.38, slump: 0.4 }), 'io'], [64.3, PB(0.98, { hp: 0.28, slump: 0.4 }), 'io'], [65.3, PB(0.96, { hp: 0.22, slump: 0.4, hyw: 0.05 }), 'io'],
  [66.05, PB(0.96, { hp: -0.2, slump: 0.2 }), 'io'], [67.2, PB(0.95, { hp: 0.15, slump: 0.4 }), 'io'], [68.5, PB(0.94, { hp: 0.32, hyw: -0.35, slump: 0.55, shrug: -0.2 }), 'io'], [69.7, PB(0.93, { hp: 0.36, hyw: -0.4, slump: 0.6, shrug: -0.25 }), 'io'], [71, PB(0.93, { hp: 0.38, hyw: -0.38, slump: 0.6 })]];
function typed(t) { const steps = [[56.1, 'who is he'], [58.1, ''], [59.4, 'I saw you'], [61.4, ''], [62.7, 'goodnight']]; let s = ''; for (const [a, txt] of steps) if (t >= a) { const n = Math.floor((t - a) / 0.09); s = txt === '' ? '' : txt.slice(0, n); } return t > 63.6 ? '' : s; }
function room(t) { setLook('bed'); show('bed', 'K'); BED.live(t); const KJ = poseK(t, [BEDO.clone().add(V3(-0.2, 0.3, 0)), Math.PI], K_BED);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone()); phoneScreen('text', t, { title: 'Mira', typed: typed(t), msgs: t > 63.6 ? [['goodnight', true]] : [] }); return KJ; }
shot(55.9, 64.5, 'k1', (k, t) => { const KJ = room(t); look(rel(KJ, -0.55, -0.4, 0.25), KJ.hc.clone().add(V3(0, 0, -0.2)), 28); out3d(); BED.grade(14);
  g.save(); const iw = 420, ih = 887, ix = W - iw - 200, iy = 100; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
shot(64.5, DUR, 'k2', (k, t) => { const KJ = room(t); numAt(N[1], KJ.hc.clone(), t < 66.0 ? 91 : 89, t > 66.0 && t < 66.15 ? 0.4 : 1, popAt(t, [66.0])); look(rel(KJ, 1.4 - k * 0.05, 0.2, 0.05), KJ.hc.clone().add(V3(0, 0, 0.1)), 29); out3d(); BED.grade(15); sadGrade(0.5); });

console.log('lm06 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
