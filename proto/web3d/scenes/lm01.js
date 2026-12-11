// lm01 "Sixty-four" (film loyalty_meter, chunk 1, cold open). One scene for the whole chunk; scene files of this film are lmNN.js
// (the cNN.js files belong to absorb_touch). No shot table for this film (user 2026-12-11: animate straight from the script);
// the shots below follow film/loyalty_meter/script.md chunk 1 line by line, cut on the narrator's phrases (lines/timing.json).
// Audio plan (film time): n01 [0, 10.009] at 0.3; crowd_01 at 10.45; n01 [10.009, 28.08] at 13.7. DUR 32.2.
DUR = 32.2; SMEAR_MIN = 9;
K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFSoftShadowMap;

//#include scenes/data/lm_tl.js
//#include lib/life.js
LIFE.segs = LM_TL['1'].segs; POSE_LIFE = lifeK;
//#include scenes/data/lm_lips.js
const lipsFor = who => LM_TL['1'].segs.filter(sg => sg[5] === who && LM_LIPS[sg[1].replace('.mp3', '')]).map(sg => ({ t0: sg[0], fps: 30, mouth: LM_LIPS[sg[1].replace('.mp3', '')].slice(Math.round(sg[2] * 30), Math.round(sg[3] * 30)) }));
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
EMO.lost = { lid: 0.3, tilt: -0.5, lidB: 0.06, open: 1.0, pup: 0.85, lx: 0, ly: 0, by: 0.108, bin: 0.026, bout: -0.012, arch: 0.004, mouth: 'down' };
const K_HOME = rigHome(ROW, -0.36), M_HOME = rigHome(ROW, 0.36);
// a seated pose (feet on the tier below, hips on the seat edge); hyw = head yaw (+ = to his left = toward +x for people facing -y)
const SITK = P({ cL: 0.4, cR: 0.4, hz: 0.55, hx: -0.04, lean: 0.06, twist: 0, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
const SITP = (kw = {}) => P0(Object.assign({ hz: 0.55, hx: -0.04, lean: 0.06, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], LHc: CURL.relax, RHc: CURL.relax }, kw));
// Kirito: up at the screen (kiss cam), turns to Mira when her number falls, then stares at the red number over her head
KEYS.K = [[0, add(SITK, { hp: -0.12, hyw: 0.0 })], [3.9, add(SITK, { hp: -0.14, hyw: 0.0, lean: 0.02 })], [4.4, add(SITK, { hp: -0.1, hyw: 0.18, lean: 0.02 }), 'io'],
  [8.25, add(SITK, { hp: -0.12, hyw: 0.05 })], [9.25, add(SITK, { hp: -0.12, hyw: 0.62, twist: 0.12 }), 'out'], [13.7, add(SITK, { hp: -0.2, hyw: 0.7, twist: 0.14 }), 'io'],
  [26.0, add(SITK, { hp: -0.34, hyw: 0.62, twist: 0.16, lean: 0.03 }), 'io'], [40, add(SITK, { hp: -0.34, hyw: 0.62, twist: 0.16, lean: 0.03 })]];
K_FACE = [[[0, 'calm'], [3.95, 'shy', 0.25], [8.3, 'calm', 0.2], [9.1, 'stare', 0.12], [16.0, 'lost', 0.6], [26.1, 'stare', 0.3]],
  [1.2, 5.1, 7.9, 12.2, 15.1, 19.6, 23.4], [[0, 0, 0.35], [4.4, 0.3, 0.35], [8.4, 0.2, 0.3], [9.2, 0.55, 0.1], [13.7, 0.6, 0.35], [26.1, 0.5, 0.65]]];
function poseK(t) { HOME.K = K_HOME; poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
// Mira (ponytail, yellow): laughs at the kiss cam, her smile goes when she sees her own number on the screen, then fear; she looks at him
const MIRA = CK.person('lilia14', { home: M_HOME, keys: t => {
  const up = { hp: -0.12 };
  if (t < 3.9) return SITP(Object.assign({}, up));
  if (t < 8.2) return SITP(Object.assign({}, up, { hyw: -0.12 * ss((t - 3.9) / 0.4), LH: [0.3, 0.12, 1.02], RH: [0.32, -0.08, 1.05], LHc: CURL.relax, RHc: CURL.relax }));
  if (t < 9.1) return SITP(Object.assign({}, up, { hyw: -0.05 }));
  const u = ss((t - 9.1) / 0.35), v = ss((t - 13.9) / 0.5);
  return SITP({ hp: lerp(-0.12, 0.08, u), hyw: lerp(-0.05, -0.55, v), lean: lerp(0.06, 0.16, u), LH: [lerp(0.3, 0.22, u), lerp(0.18, 0.04, u), lerp(0.95, 1.12, u)], RH: [lerp(0.3, 0.24, u), lerp(-0.18, -0.06, u), lerp(0.95, 1.08, u)], LHc: CURL.relax, RHc: CURL.grip });
}, face: [[[0, 'normal, level, smile'], [3.9, 'happy, raised, smile', 0.2], [8.25, 'normal, level, dash', 0.25], [9.08, 'wide, raised, o', 0.08], [13.9, 'wide, sad, dash', 0.4], [22.5, 'normal, sad, dash', 0.6], [26.2, 'wide, sad, dash', 0.3]],
  [2.1, 6.6, 12.9, 18.4, 21.7, 25.2], [[0, 0, 0.3], [9.1, 0, 0.35], [13.9, -0.55, 0.05], [26.2, -0.6, 0.0]]] });
MIRA.who = 'mira'; MIRA.lips = lipsFor('mira'); MIRA.life = (p, t) => lifeApply('mira', p, t, 5); CK.pose(MIRA, 0); GRP.mira = MIRA.all.concat([MIRA.o.face], MIRA.skirts.map(s => s.mesh));
// neighbours (rigged, so close shots have real people): row 8 left and right, row 9 behind, row 7 in front
const NB = [];
const nbDef = [
  { seed: 11, i: 8, x: -1.32, react: 9.6, kind: 'turn', female: true },
  { seed: 12, i: 8, x: 1.3, react: 9.4, kind: 'phone', female: false },
  { seed: 13, i: 9, x: -0.75, react: 9.8, kind: 'point', female: false },
  { seed: 14, i: 9, x: 0.95, react: 9.5, kind: 'cup', female: false },
  { seed: 15, i: 7, x: -1.45, react: 9.7, kind: 'turnback', female: true },
  { seed: 16, i: 7, x: 1.55, react: 9.9, kind: 'turnback', female: false },
  { seed: 17, i: 9, x: -1.6, react: 10.2, kind: 'turn', female: true },
  { seed: 18, i: 7, x: -2.6, react: 10.1, kind: 'turnback', female: false },
];
const miraHead = () => M_HOME[0].clone().add(V3(0, 0, 1.38));
for (const d of nbDef) {
  const home = rigHome(d.i, d.x);
  const dx = M_HOME[0].x - d.x, behind = d.i > ROW, front = d.i < ROW;
  const keys = t => {
    const u = ss((t - d.react) / 0.35), w = ss((t - 10.45) / 0.3);
    const base = { hp: -0.12, hyw: 0 };
    if (t < d.react) return SITP(Object.assign(base, t > 3.9 && t < 8.2 ? { LH: [0.32, 0.06, 1.05], RH: [0.32, -0.06, 1.05], LHc: CURL.open, RHc: CURL.open } : {}));
    const look = front ? clamp(-Math.sign(dx) * 1.2, -1.4, 1.4) : clamp(Math.atan2(dx, 0.6) * 1.0, -1.2, 1.2);
    if (d.kind === 'cup') return SITP({ hyw: lerp(0, look, u), lean: 0.16, hp: lerp(-0.12, 0.12, u), LH: [lerp(0.3, 0.3, w), lerp(0.18, 0.075, w), lerp(0.95, 1.3, w)], RH: [lerp(0.3, 0.3, w), lerp(-0.18, -0.075, w), lerp(0.95, 1.3, w)], LHc: w > 0.5 ? CURL.cup : CURL.relax, RHc: w > 0.5 ? CURL.cup : CURL.relax, LHr: -1.4 * w, RHr: 1.4 * w });
    if (d.kind === 'point') return SITP({ hyw: lerp(0, look, u), hp: lerp(-0.12, 0.1, u), lean: 0.12, RH: [lerp(0.3, 0.52, w), lerp(-0.18, -0.25, w), lerp(0.95, 1.18, w)], RHc: w > 0.5 ? CURL.point : CURL.relax });
    if (d.kind === 'phone') return SITP({ hyw: lerp(0, -0.9, u), twist: -0.3 * u, hp: lerp(-0.12, 0.25, u), lean: 0.14, RH: [lerp(0.3, 0.38, u), lerp(-0.18, -0.02, u), lerp(0.95, 1.2, u)], RHc: CURL.hold, LH: [0.34, 0.08, 1.12], LHc: CURL.relax });
    if (d.kind === 'turnback') return SITP({ hyw: lerp(0, look, u), twist: lerp(0, -Math.sign(dx) * 0.4, u), hp: lerp(-0.12, -0.25, u) });
    return SITP({ hyw: lerp(0, look, u), hp: -0.05 * u, lean: 0.1 });
  };
  const face = [[[0, 'normal, level, dash'], [3.9, 'happy, raised, smile', 0.3], [d.react, 'normal, raised, o', 0.15], [10.45, d.kind === 'cup' ? 'normal, frown, shout' : d.kind === 'point' ? 'normal, frown, smirk' : 'normal, raised, dash', 0.2]], [1.7 + d.seed * 0.13, 7.1 + d.seed * 0.1], []];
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
const T_NUMS = 6.25, T_DROP = [8.2, 8.55, 9.05];
const miraVal = t => t < T_DROP[0] ? 100 : t < T_DROP[1] ? 91 : t < T_DROP[2] ? 77 : 64;
const KIR_VAL = 71;
function placeNums(t, headK, headM) {
  const a = ss((t - T_NUMS) / 0.12), pop = 1 + 0.25 * Math.exp(-Math.max(0, t - T_NUMS) * 9) * (t > T_NUMS ? 1 : 0);
  const dropPop = T_DROP.reduce((acc, td) => acc + (t > td ? 0.3 * Math.exp(-(t - td) * 10) : 0), 0);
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
  const u = ss((t - 2.6) / 1.2); return V3(lerp(-6.5, couple.x, u), couple.y + (1 - u) * 1.2, couple.z + (1 - u) * 0.6);
}
function renderFeed(t, headK, headM) {
  if (QA_RUN) return;
  const tg = feedTarget(t); feedCam.position.copy(CAMPOS).add(V3(0.5, 0.15, 0.02)); feedCam.lookAt(tg); feedCam.fov = 13; feedCam.updateProjectionMatrix();
  const nv = [NUM_K.visible, NUM_M.visible]; NUM_K.visible = NUM_M.visible = false; GY.SC.visible = false;
  gl.setRenderTarget(RT); gl.render(scene, feedCam); gl.setRenderTarget(null);
  NUM_K.visible = nv[0]; NUM_M.visible = nv[1]; GY.SC.visible = true;
  // overlay: the pink heart frame (after the camera finds them) and the numbers over their heads
  const c = ovC.getContext('2d'), w = 1024, h = 576; c.clearRect(0, 0, w, h);
  const fr = ss((t - 3.85) / 0.25);
  if (fr > 0) { c.save(); c.globalAlpha = fr; c.strokeStyle = '#ff5aa8'; c.lineWidth = 26; c.strokeRect(13, 13, w - 26, h - 26); c.lineWidth = 6; c.strokeStyle = '#ffd0e8'; c.strokeRect(34, 34, w - 68, h - 68);
    const sc = 1 + 0.1 * Math.sin(t * 7) * Math.exp(-Math.max(0, t - 3.85) * 0.3); c.save(); c.translate(w / 2, h * 0.1); c.scale(sc, sc); c.lineWidth = 9; c.strokeStyle = '#ff5aa8'; heart(c, 0, -10, 560 * 0.95); c.restore();
    c.save(); c.translate(w / 2, h * 0.1); c.scale(sc, sc); c.lineWidth = 9; c.strokeStyle = '#ff5aa8'; c.globalAlpha = 0.0; c.restore();
    c.fillStyle = '#ff5aa8'; c.beginPath(); c.roundRect(w / 2 - 170, h - 96, 340, 70, 35); c.fill(); c.fillStyle = '#ffffff'; c.font = '900 50px "PB Big", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KISS CAM', w / 2, h - 58);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + t * 0.6; const x = w / 2 + Math.cos(a) * 470, y = h / 2 + Math.sin(a) * 250; if (Math.abs(x - w / 2) < 260 && (y > h - 150 || y < 160)) continue; c.fillStyle = k % 2 ? '#ff9ad0' : '#ffffff'; heart(c, x, y - 14, 34); c.fill(); }
    c.restore(); }
  const p = v => { const q = v.clone().project(feedCam); return [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h]; };
  const a = ss((t - T_NUMS) / 0.12);
  if (a > 0) { const [kx, ky] = p(headK.clone().add(V3(0, 0, 0.45))), [mx, my] = p(headM.clone().add(V3(0, 0, 0.45)));
    const pop = 1 + 0.3 * Math.exp(-(t - T_NUMS) * 9), dp = T_DROP.reduce((acc, td) => acc + (t > td ? 0.35 * Math.exp(-(t - td) * 9) : 0), 0);
    drawNum(c, kx, ky, KIR_VAL, 1.05 * pop, a); drawNum(c, mx, my, miraVal(t), 1.05 * (pop + dp), a);
    if (t > T_DROP[2]) { const k = t - T_DROP[2], on = Math.floor(k * 4) % 2 === 0 || k > 1.6; c.save(); c.globalAlpha = (on ? 0.32 : 0.12) * Math.min(1, k / 0.1); c.fillStyle = '#ff2030'; c.fillRect(0, 0, w, h); c.restore();
      c.save(); c.globalAlpha = Math.min(1, k / 0.15); c.fillStyle = '#ff3b4a'; c.font = '900 56px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('RED ZONE', w / 2, 120); c.restore(); } }
  ovTex.needsUpdate = true; GY.overlayTex(ovTex);
  // the screen's light on the room: pink, then red
  const red = ss((t - T_DROP[2]) / 0.2); const col = new THREE.Color('#ff8ac8').lerp(new THREE.Color('#ff2a3a'), red); GY.screenLight.color.copy(col); GY.screenLight2.color.copy(col); GY.screenLight.intensity = GY.screenLight2.intensity = 30 + red * 25;
}

// ================================================================ crowd behaviour per time
const CROWD = GY.crowdList();
function crowdState(t) {
  const scr = GY.SC.position, mh = miraHead();
  return (k, Pc) => {
    const r = Pc.react, turnT = 9.4 + r * 2.0, look = t > turnT ? mh : scr.clone().add(V3(0, Pc.s > 0 ? 1.5 : -1.5, 0));
    if (t < 3.9) return { look, arm: r < 0.15 ? 'clap' : 'down' };
    if (t < 9.05) return { look, arm: r < 0.55 ? 'clap' : 'down' };
    if (t < 10.0 + r * 1.4) return { look, arm: 'down', lean: 0.12 };
    if (r < 0.42) return { look, arm: 'phone', raise: 0.1 + r * 0.3, lean: 0.14 };
    if (t < 10.45) return { look, arm: 'down', lean: 0.14 };
    if (r < 0.75) return t < 13.6 ? { look, arm: 'pump', at: mh, lean: 0.1 } : { look, arm: 'point', at: mh, lean: 0.14 };
    return { look, arm: 'boo', lean: 0.12 };
  };
}

// ================================================================ helpers
const ALL = () => Object.keys(GRP);
function show(...names) { const on = new Set(names); for (const n of ALL()) for (const o of GRP[n]) o.visible = on.has(n); if (!on.has('gym')) GY.crowdVisible(false); else GY.crowdVisible(true); }
const out3d = () => { if (QA_RUN) return; gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); };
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

// ================================================================ the shots
const SHOTS = [];
const shot = (t0, t1, id, fn) => SHOTS.push({ t0, t1, id, fn });
const stage = (t, names = ['gym', 'K', 'mira', 'nb', 'op', 'camrig', 'nums']) => {
  setLook('gym'); show(...names); const h = poseAll(t); if (!QA_RUN) { GY.crowd(t, crowdState(t)); GY.live(t); }
  CAMRIG.userData.head.rotation.z = Math.atan2(feedTarget(t).y - CAMPOS.y, feedTarget(t).x - CAMPOS.x); CAMRIG.userData.head.rotation.y = -0.33;
  placeNums(t, h.hK, h.hM); if (t > 9.5) placePhone(t, t < 20.58 ? 'bank' : 'flat', NB[1], h); renderFeed(t, h.hK, h.hM); return h; };
const KM = () => K_HOME[0].clone().lerp(M_HOME[0], 0.5);
// s01 (0-1.63) "Two thousand people." extreme wide from the top corner of the south stand: the packed north stand, the hanging screen, the festival
shot(0, 1.63, 's01', (k, t) => { stage(t); const u = k / 1.63;
  look(V3(lerp(-12.5, -11.6, u), lerp(-16.5, -15.6, u), lerp(9.6, 9.3, u)), V3(1.5, 9, 3.4), 17); out3d(); GY.grade(1); });
// s02 (1.63-2.88) "One camera." the operator swings the broadcast camera up toward the stand; the red tally light comes on
shot(1.63, 2.88, 's02', (k, t) => { stage(t); const tg = CAMPOS.clone();
  look(CAMPOS.clone().add(V3(1.25 - k * 0.08, 0.55, -0.12)), CAMPOS.clone().add(V3(-0.15, 0.05, 0.06)), 30); CAMRIG.userData.tally.visible = true; out3d(); GY.grade(2); });
// s03 (2.88-5.88) "One pink heart around you and your girlfriend." the big screen seen from the stand: the feed sweeps the crowd, finds them, the heart frame lands
shot(2.88, 5.88, 's03', (k, t) => { stage(t); const u = ss(k / 3.0);
  look(V3(lerp(-2.6, -2.3, u), 13.2, lerp(4.9, 5.0, u)), V3(0, 1.5, lerp(7.0, 7.15, u)), lerp(30, 34, u)); out3d(); GY.grade(3); });
// s04 (5.88-7.6) "In this world, the screen also shows the numbers." closer on the screen: a number pops over each head (71, 100)
shot(5.88, 7.6, 's04', (k, t) => { stage(t);
  look(V3(-0.9, 9.2, 5.6), V3(0, 1.46, 7.2), 34 + k * 3); out3d(); GY.grade(4); });
// s05 (7.6-9.01) the real two-shot in row nine, numbers over their heads; hers starts falling (91, 77); her smile goes
shot(7.6, 9.01, 's05', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5);
  look(c.clone().add(V3(0.15, -2.3 + k * 0.25, -0.15)), c.clone().add(V3(0, 0, 0.18)), 30); out3d(); GY.grade(5); });
// s06 (9.01-10.31) "Sixty-four." extreme close-up of the big screen: 77 -> 64, red, the RED ZONE flash; the frame jolts
shot(9.01, 10.31, 's06', (k, t) => { const h = stage(t);
  const q = h.hM.clone().add(V3(0, 0, 0.45)).project(feedCam), u = (q.x + 1) / 2, v = (1 - q.y) / 2;
  const P2 = GY.SC.position.clone().add(V3(-(u - 0.5) * 4.4, 1.66, (0.5 - v) * 2.6));
  look(P2.clone().add(V3(0.12, 2.6 - k * 0.3, -0.25)), P2.clone().add(V3(0.15, 0, 0.3)), 34); out3d(); GY.grade(6, { bloom: 0.55 }); shakeAt(t, T_DROP[2], 16); });
// s07 (10.31-12.0) the crowd turns to row nine; phones rise; the chant starts
shot(10.31, 12.0, 's07', (k, t) => { stage(t);
  look(V3(lerp(2.4, 2.0, k / 1.7), lerp(10.6, 11.2, k / 1.7), 3.9), V3(0.05, 15.7, 5.15), 30); out3d(); GY.grade(7); });
// s08 (12.0-13.7) the boy behind them, hands cupped round his mouth: "Red zone."
shot(12.0, 13.7, 's08', (k, t) => { stage(t); const J = CK.rigC(NB[3], t);
  look(J.hc.clone().add(V3(-0.78, -0.95, 0.02)), J.hc.clone().add(V3(0, 0, -0.08)), 30); out3d(); GY.grade(8); });
// s09 (13.7-16.31) "Here, sixty-four is not a number." Mira close, the red 64 over her head; she shrinks, looks at him
shot(13.7, 16.31, 's09', (k, t) => { const h = stage(t);
  look(h.hM.clone().add(V3(-0.5, -1.2 + k * 0.08, 0.12)), h.hM.clone().add(V3(0.02, 0, 0.22)), 32); out3d(); GY.grade(9, { vig: 0.7 }); });
// s10 (16.31-17.55) "It is a verdict." behind their heads: the red 64 on the big screen, the far stand pointing
shot(16.31, 17.55, 's10', (k, t) => { const h = stage(t); const c = h.hK.clone().lerp(h.hM, 0.5);
  NUM_K.visible = NUM_M.visible = false; look(c.clone().add(V3(0.05, 1.1, 0.12)), V3(0, 1.63, 7.0), 62 + k * 4); out3d(); GY.grade(10); });
// s11 (17.55-20.58) "Below seventy, no bank gives you a shared loan." a neighbour's phone: the joint-loan app, DENIED
function placePhone(t, kind, nb, h) { const pa = nb.hands.R.palm.position.clone();
  const toCam = h.hM.clone().sub(pa).setZ(0).normalize(); PHONE.position.copy(pa).add(V3(0, 0, 0.07)).addScaledVector(toCam, 0.03);
  PHONE.up.set(0, 0, 1); PHONE.lookAt(PHONE.position.clone().add(V3(-toCam.x, -toCam.y, 0.55).normalize())); PHONE.visible = true; drawPhone(kind, t); }
function phoneInsert(t, kind, nb) { const h = stage(t); return { h }; }
shot(17.55, 20.58, 's11', (k, t) => { const { h } = phoneInsert(t, 'bank', NB[1]);
  const p = PHONE.position.clone(), n = V3(0, 0, 1).applyQuaternion(PHONE.quaternion);
  look(p.clone().addScaledVector(n, 0.42 - k * 0.03).add(V3(0, 0, 0.05)), p.clone(), 38); out3d(); GY.grade(11); void h; });
// s12 (20.58-22.79) "No landlord rents you a flat together." the same phone scrolls on: the flat app, REJECTED; Mira soft behind it
shot(20.58, 22.79, 's12', (k, t) => { phoneInsert(t, 'flat', NB[1]);
  const p = PHONE.position.clone(), n = V3(0, 0, 1).applyQuaternion(PHONE.quaternion);
  look(p.clone().addScaledVector(n, 0.4).add(V3(-0.06, 0, 0.1)), p.clone().add(V3(0, 0, 0.02)), 36); out3d(); GY.grade(12); });
// s13 (22.79-26.43) "And two thousand strangers decide she is a cheat." wide from the court: the whole section turned on her, pointing, filming; slow push
shot(22.79, 26.43, 's13', (k, t) => { const h = stage(t); const u = ss(k / 3.64);
  look(h.hM.clone().add(V3(0.32, 0.75 - u * 0.15, 0.42)), V3(lerp(1.5, 0.8, u), -12, lerp(3.4, 3.8, u)), lerp(28, 34, u)); out3d(); GY.grade(13); });
// s14 (26.43-29.18) "What if everyone had a visible loyalty meter?" Kirito stares up at the red number over her head, she stares at him; FREEZE + title
const T_FREEZE = 26.85;
function s14Frame(t) { const tt = Math.min(t, T_FREEZE); const h = stage(tt);
  look(h.hK.clone().add(V3(0.3, -1.1, -0.02)), h.hK.clone().lerp(h.hM.clone().add(V3(0, 0, 0.42)), 0.5).add(V3(0, 0, 0.05)), 24); out3d(); GY.grade(14); }
shot(26.43, 29.18, 's14', (k, t) => { s14Frame(t); if (t >= T_FREEZE) { drainColour(ss((t - T_FREEZE) / 0.4) * 0.9);
  FX.titleStamp(t, { t0: T_FREEZE + 0.05, text: 'WHAT IF…', sub: 'everyone had a visible loyalty meter?', at: [W * 0.5, H * 0.17], w: 760 }); } });
// s15 (29.18-DUR) VHS rewind through the chunk, then "THREE MONTHS EARLIER" over the cold morning kitchen
shot(29.18, DUR, 's15', (k, t) => {
  if (k < 1.0) { const back = 26.8 - Math.pow(k, 1.15) * 26.5; const S = SHOTS.find(s => back >= s.t0 && back < s.t1 && s.id !== 's15' && s.id !== 's14') || SHOTS[0]; S.fn(back - S.t0, back, S); FX.rewind(t, { t0: 29.18, dur: 1.0, from: 27, speed: 26.5 }); return; }
  setLook('home'); show('home'); HOMES.live(t);
  look(V3(1.35 + (k - 1) * 0.04, 1.0, 1.55), V3(3.0, 3.0, 1.0), 22); out3d(); HOMES.overlay(t); HOMES.grade(15);
  FX.timeCard(t, { t0: 30.2, text: 'THREE MONTHS EARLIER', dur: 1.5 }); });

// ================================================================ frame
let QA_RUN = false;
function runQA(fps = 5) { const CASTL = [MIRA, ...NB, OP], list = [];
  QA_RUN = true; for (const S of SHOTS) { renderFrame(S.t0 + 0.02); for (const ch of CASTL) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, S.t0 + 0.02, S.t1 - 0.02]); }
  const r = CK.qa(list, 0, 0, t => renderFrame(t), fps); QA_RUN = false; return r; }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  t = clamp(t, 0, DUR - 1e-4); curT = t;
  cache.clear(); for (const c of [MIRA, ...NB, OP]) c._c.clear();
  PHONE.visible = false;
  const S = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  S.fn(t - S.t0, t, S);
}
console.log('lm01 shots', SHOTS.length, 'crowd', CROWD.length);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
