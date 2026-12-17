// monk_c08: chunk 8 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c08.yml, 61.0 s): the temple
// people, the one noodle, the prayer, the photo. Lead (Opus). Voice clock: scenes/data/sync_monk_crush_c08.js; cuts follow the voice.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | key pose | lens | next match)
//  A  0.00- 2.17 courtyard roll call: monks in a row, brooms upright; every broom taps on "eleven"; chalk "11" | the row | to lens | row L->R | brooms | 26 | the pillar
//  B  2.17- 7.16 corridor: Tofu whispers, the chain of heads turns down the corridor; chalk "BROTHER TOFU · 4:00" | the chain | along | -> | whisper | 30 | barrels
//  C  7.16-10.21 courtyard: Stone carries two barrels, straight mouth with a cobweb; chalk "BROTHER STONE · 20 YRS" | Stone | — | <- | carry | 32 | his brows
//  D 10.21-11.77 Kirito bows; Stone answers with his eyebrows only; Kirito nods | brows | each other | K left, S right | bow | 40 | the pot
//  E 11.77-13.44 kitchen: Mori stirs the giant pot, taps the ladle twice, opens the rice cooker: steam | Mori | pot | — | stir | 32 | the hatch
//  F 13.44-14.70 she peeks through the hatch | the hatch | out | — | peek | 36 | the yard
//  G 14.70-15.50 the yard from the kitchen: Kirito sweeps left, Yuna sweeps right | the two | — | apart | sweep | 30 | chopsticks
//  H 15.50-16.46 Mori walks two chopsticks together on the counter; matchmaker smile, one brow up ("plans") | the plan | — | -><- | — | 45 | Pip
//  I 16.46-19.48 hall: Pip stands on his cushion and points at Kirito's glowing cheeks; the monks beside him hop | Pip | to K | — | point | 32 | doorway
//  J 19.48-22.45 corridor: Kirito and Yuna meet at the narrow spot; the cat sits between, washes, yawns; step left, step right | the cat | each other | K left, Y right | stop | 32 | dinner
//  K 22.45-24.73 dinner: Mori sets ONE huge bowl between them, "We're short of bowls today." | the bowl | — | K left, Y right | — | 28 | the shelf
//  L 24.73-27.04 rack focus past Mori to the shelf of forty bowls; she adds one more, humming | forty bowls | — | — | — | 40 | the noodle
//  M 27.04-27.87 they lift the same noodle from two ends | one noodle | down | — | lift | 40 | the insert
//  N 27.87-28.67 insert: the noodle taut between two chopstick tips | two people | — | — | — | 55 | faces
//  O 28.67-29.88 faces drift closer along the noodle; chalk ruler "40" | 40 cm | each other | — | lean | 40 | monks
//  P 29.88-30.86 every monk stops chewing, chopsticks frozen; a rice grain falls from Tofu | the room | to them | — | freeze | 28 | noses
//  Q 30.86-34.58 noses a hand apart, ruler "20", the cat pops up between them; heartbeat silence | 20 cm | — | — | — | 45 | the bite
//  R 34.58-38.43 he bites through like the red wire: red tint, spark, impact; he falls back, legs up; the tag spins to 0 | the fall | — | — | fall | 32 | Pip
//  S 38.43-40.63 Pip stands and points at the legs, asks Yuna (lip-sync) | Pip | to Yuna | — | point | 34 | Yuna
//  T 40.63-43.43 Yuna wipes her mouth, blank, a tiny receptionist bow (lip-sync); Mori behind raises one brow | Yuna | — | — | bow | 40 | the hall
//  U 43.43-45.49 hall wide: Kirito at the lectern before the altar, the rows face him, he bows | the prayer | to K | — | bow | 26 | his mouth
//  V 45.49-46.18 close: he reads; the candle flames lean away from his breath | out loud | — | — | read | 45 | over shoulder
//  W 46.18-48.88 over his shoulder: every face turned to him; at the back Yuna; his eyes drift to her | everyone | — | — | — | 34 | his face
//  X 48.88-51.48 close: "May Yuna fill every heart." cheeks flare on "Yuna", the tag spins to 0 | the slip | — | — | read | 45 | the glyph
//  Y 51.48-52.84 insert: his finger under the round sun pictogram on the scroll, it glows ("light") | light | — | — | — | 50 | the leaf
//  Z 52.84-54.12 extreme wide: total stillness; one red maple leaf drifts down a gold shaft and lands | the leaf | — | — | frozen | 24 | the photo
//  a 54.12-55.00 the website photo on the top steps: timer blinks, they step together, BONK, flash, freeze-frame photo | the photo | — | -><- | bonk | 28 | the laptop
//  b 55.00-57.40 the laptop: Mori types with one finger; the photo becomes the header | the website | — | — | type | 40 | the button
//  c 57.40-58.74 SUBSCRIBE: her cursor lands on it, click | subscribe | — | — | click | 55 | Tofu
//  d 58.74-60.98 courtyard: Tofu jogs off with a cracker, waving; doors slide open; chalk "4:00" | the news | — | -> | jog | 28 | c09
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/earthkit417.js
//#include characters/yuna.js
//#include characters/yuna_poses.js
//#include characters/monk_extra.js
//#include characters/abbot_sora.js
//#include characters/temple_family.js
//#include sets/tartarus/kit.js
//#include sets/temple_hall.js
//#include sets/temple_gate.js
//#include sets/temple_dining.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c08.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C08, DUR = 60.98, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {}), LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LK = LIP('kirito'), LY = LIP('yuna'), LG = LIP('grandma_mori'), LP = LIP('pip');
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
const backE = (u, c = 1.9) => { u = sat(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const T_TAP = .88, T_BITE = 37.15, T_BONK = 54.62, T_CLICK = 57.6, T_YUNA = 49.2;
// ---------------------------------------------------------------- sets
const TG = buildTempleGate(), TC = buildTempleCorridor(), TD = buildTempleDining(), HALL = buildTempleHall();
const SETS = { yard: TG, cor: TC, din: TD, hall: HALL, gate: TG };
// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const SIT = (e = {}) => P({ ...MONK_SIT, ...e });
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; };
const SH = [['A', 0, 'yard'], ['B', 2.17, 'cor'], ['C', 7.16, 'yard'], ['D', 10.21, 'yard'], ['E', 11.77, 'din'], ['F', 13.44, 'din'], ['G', 14.7, 'yard'], ['H', 15.5, 'din'],
  ['I', 16.46, 'hall'], ['J', 19.48, 'cor'], ['K', 22.45, 'din'], ['L', 24.73, 'din'], ['M', 27.04, 'din'], ['N', 27.87, 'din'], ['O', 28.67, 'din'], ['P', 29.88, 'din'], ['Q', 30.86, 'din'],
  ['R', 34.58, 'din'], ['S', 38.43, 'din'], ['T', 40.63, 'din'], ['U', 43.43, 'hall'], ['V', 45.49, 'hall'], ['W', 46.18, 'hall'], ['X', 48.88, 'hall'], ['Y', 51.48, 'hall'], ['Z', 52.84, 'hall'],
  ['a', 54.12, 'gate'], ['b', 55.0, 'din'], ['c', 57.4, 'din'], ['d', 58.74, 'yard']];
// Kirito in the robe: standing or cross-legged by shot
const KFACE = t => {
  const id = shotAt(t)[0], sp = LK.paramsAt(t), lvl = { brow: [.08, 0, .004] };
  if (id === 'X') return { state: t > T_YUNA ? 'surprised' : 'serious', open: 1, look: t > T_YUNA + .2 ? { brow: [.1, -.015, .012] } : lvl, mouth: sp, ...kiritoSaccade417(t, 3) };
  if (id === 'R' && t > T_BITE) return { state: 'surprised', open: 1, look: { brow: [.1, -.02, .012], mouth: 'o', mw: .014, mh: .018 } };
  if ('MNOQ'.includes(id)) return { state: 'serious', open: 1, look: { brow: [.09, -.01, .008], mouth: 'line', mw: .012 }, gaze: 0 };
  if (id === 'a') return { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .012, mh: .016 } };
  if (id === 'D' && t > 10.9) return { state: 'serious', open: 1, look: { brow: [.09, -.005, .006], mouth: 'line', mw: .016 } };
  return { state: 'serious', open: 1, look: lvl, ...kiritoSaccade417(t, 4) };
};
const KR = kiritoOutfit417('KR', KFACE, { outfit: 'robe', legs: t => 'IKLMNOPQRS'.includes(shotAt(t)[0]) ? 'cross' : 'stand' });
const YU = yuna417('YU', { home: [V3(), 0] });
const AB = abbotSora417('AB', { home: [V3(), 0] });
const GM = grandmaMori417('GM'), TF = tofu417('TF'), STN = stone417('ST'), PP = pip417('PP'), CAT = templeCat417();
const MX = [3, 5, 8, 11, 14, 17, 19, 23].map((seed, i) => monkExtra417('MX' + i, seed));
const MONKS = [...MX, TF, STN, PP];
// props: brooms (one per standing monk + Kirito + Yuna), barrels, chopsticks pairs, the udon bowl, the noodle, Mori's chopsticks, the tripod, the leaf
function broom() { const g = new THREE.Group(); scene.add(g); const st = M(new THREE.CylinderGeometry(.012, .012, 1.35, 6).rotateX(PI / 2), cel417('#c8a060', '#5a3a14', null, .3), .002); st.position.z = .55; g.add(st);
  const br = M(new THREE.ConeGeometry(.14, .4, 10, 1, true).rotateX(-PI / 2), cel417('#d8c070', '#6a5420', null, .3), .004); br.material.side = THREE.DoubleSide; br.position.z = -.25; g.add(br); return g; }
const BROOMS = {}; for (const a of [...MONKS, { id: 'KR' }, { id: 'YU' }]) BROOMS[a.id] = broom();
const BARREL = [0, 1].map(() => { const b = M(new THREE.CylinderGeometry(.17, .17, .38, 18).rotateX(PI / 2), cel417('#9a6a3a', '#3a2410', '#6a4624', .4), .005); for (const z of [-.13, .13]) { const r2 = M(new THREE.TorusGeometry(.172, .01, 6, 24), cel417('#3a3a40', '#101014', null, .8), .002); r2.position.z = z; b.add(r2); } return b; });
const chop = () => { const g = new THREE.Group(); scene.add(g); for (const sd of [-1, 1]) { const s = M(new THREE.CylinderGeometry(.004, .0025, .23, 6).rotateZ(PI / 2), cel417('#c8a070', '#5a3a14', null, .3), .0015); s.position.set(.09, sd * .006, 0); g.add(s); } return g; };
const CHOP = { KR: chop(), YU: chop(), GM1: chop(), GM2: chop() }; const MCHOP = MONKS.map(() => chop());
const UDON = new THREE.Group(); scene.add(UDON); { const b = M(new THREE.CylinderGeometry(.17, .1, .13, 28, 1, true).rotateX(PI / 2), cel417('#2a2a30', '#0a0a0e', null, .6), .005); b.material.side = THREE.DoubleSide; b.position.z = .065; UDON.add(b);
  const broth = new THREE.Mesh(new THREE.CircleGeometry(.16, 28), cel417('#d8a860', '#8a5a20', null, .3)); broth.position.z = .11; UDON.add(broth);
  for (let i = 0; i < 14; i++) { const n = M(new THREE.TorusGeometry(.05 + (i % 5) * .02, .006, 5, 18, PI * (.7 + (i % 3) * .3)), cel417('#f4ecd0', '#a89870', null, .3), .001); n.position.set(Math.sin(i) * .03, Math.cos(i * 1.3) * .03, .113); n.rotation.z = i * .9; UDON.add(n); } }
const noodleM = cel417('#f4ecd0', '#a89870', null, .4); let NOODLE = null;
function setNoodle(a, b, sag, red = 0) { const mid = a.clone().lerp(b, .5); mid.z -= sag; const c = new THREE.QuadraticBezierCurve3(a, mid, b);
  if (NOODLE) { NOODLE.geometry.dispose(); NOODLE.geometry = new THREE.TubeGeometry(c, 30, .005, 6); } else { NOODLE = new THREE.Mesh(new THREE.TubeGeometry(c, 30, .005, 6), noodleM); scene.add(NOODLE); NOODLE.add(new THREE.Mesh(NOODLE.geometry, inkMat(.0015))); }
  NOODLE.children[0].geometry = NOODLE.geometry; NOODLE.material.uniforms ? 0 : 0; NOODLE.visible = true; }
const TRIPOD = new THREE.Group(); scene.add(TRIPOD); { const m = cel417('#2a2a30', '#0a0a0e', null, .6); for (let i = 0; i < 3; i++) { const l = M(new THREE.CylinderGeometry(.01, .01, 1.3, 5).rotateX(PI / 2), m, .002); l.position.set(.2 * Math.cos(i * 2.1), .2 * Math.sin(i * 2.1), .6); l.rotation.set(-.15 * Math.sin(i * 2.1), .15 * Math.cos(i * 2.1), 0); TRIPOD.add(l); }
  const body = M(new RoundedBoxGeometry(.14, .2, .12, 3, .02), m, .003); body.position.z = 1.28; TRIPOD.add(body); const lens = M(new THREE.CylinderGeometry(.04, .045, .08, 14).rotateZ(PI / 2), m, .002); lens.position.set(.1, 0, 1.28); TRIPOD.add(lens);
  TRIPOD.lamp = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), SK.glowM('#ff3030', 1.5)); TRIPOD.lamp.position.set(.05, .08, 1.36); TRIPOD.add(TRIPOD.lamp); }
const LEAF = M(new THREE.CircleGeometry(.05, 5), cel417('#e0402a', '#7a1408', null, .4), .002); LEAF.material.side = THREE.DoubleSide;
const LECTERN = new THREE.Group(); scene.add(LECTERN); { const wd = cel417('#5a3a20', '#1a0e04', null, .4); const top = M(new THREE.BoxGeometry(.4, .5, .04), wd, .004); top.position.z = .95; top.rotation.y = .35; LECTERN.add(top);
  const leg = M(new THREE.BoxGeometry(.06, .06, .92), wd, .003); leg.position.z = .46; LECTERN.add(leg); const scrT = texCanvas(256, 320, (c, a, b) => { c.fillStyle = '#f4ead4'; c.fillRect(0, 0, a, b); c.strokeStyle = '#1a1210'; c.lineWidth = 6;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(40 + i * 40, 30); c.quadraticCurveTo(50 + i * 40, 120, 38 + i * 40, 200); c.stroke(); } c.beginPath(); c.arc(128, 250, 22, 0, 7); c.stroke(); for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(128 + 30 * Math.cos(k * .785), 250 + 30 * Math.sin(k * .785)); c.lineTo(128 + 42 * Math.cos(k * .785), 250 + 42 * Math.sin(k * .785)); c.stroke(); } });
  LECTERN.scroll = new THREE.Mesh(new THREE.PlaneGeometry(.34, .42), cel417('#ffffff', '#9a8e74', null, 0, scrT)); LECTERN.scroll.position.set(.022, 0, .975); LECTERN.scroll.rotation.set(0, PI / 2 - .35, 0); LECTERN.scroll.rotateZ(PI / 2); LECTERN.add(LECTERN.scroll); }
// ---------------------------------------------------------------- faces (shot-table expressions + lip-sync)
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .028, mc: .014, brow: [.078, 0, .006], ...extra } });
GM.faceAt = t => { const sp = LG.paramsAt(t); if (sp) return { open: 1, look: { brow: [.078, -.01, .006] }, mouth: sp };
  const id = shotAt(t)[0]; if (id === 'H' || (id === 'T' && t > 41.6)) return { ...look2('smirk', { brow: [.078, .025, .006] }), brow: .5 };
  if ('EL'.includes(id)) return look2('o', { mw: .01, mh: .012 });   // humming
  return look2('curve', { mc: .016, mw: .026 }); };
const yunaFace = t => { const st = LY.stateAt(t), open = st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0, id = shotAt(t)[0];
  if (id === 'T') return { f: 'half, level, talk', live: { open } };
  if ('MNOQ'.includes(id)) return { f: 'normal, level, dash', live: {} };
  if (id === 'R') return { f: 'half, level, dash', live: {} };
  if (id === 'J') return { f: 'normal, raised, dash', live: { gaze: [-.4, 0] } };
  if (id === 'a') return { f: 'wide, up, o', live: {} };
  return { f: 'normal, level, smile', live: {} }; };
// ---------------------------------------------------------------- keys
const STD = (e = {}) => KP(e), BROOMUP = e => KP({ RH: [.22, -.18, 1.05], cR: .9, LH: [.06, .23, .704], ...e });
const SWEEP = (a, e = {}) => KP({ lean: .25, hp: .25, RH: [.32 + .08 * Math.sin(a), -.1, .82], LH: [.28 + .08 * Math.sin(a), .02, 1.0], cR: .9, cL: .9, ...e });
const KS = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const KEAT = (e = {}) => KS({ RH: [.36, -.1, 1.16], cR: .75, LH: [.28, .14, .95], cL: .4, lean: .1, hp: .15, ...e });
KEYS.KR = [[0, BROOMUP({ hp: -.04 })], [T_TAP - .1, BROOMUP({ hp: -.04 })], [T_TAP, BROOMUP({ hp: -.04, RH: [.22, -.18, 1.0] }), 'snap'], [2.16, BROOMUP({ hp: -.04 })],
  [10.21, STD()], [10.45, STD({ lean: .35, hp: .35 }), 'io'], [10.8, STD(), 'back'], [11.2, STD({ hp: .18 }), 'io'], [11.45, STD({ hp: -.02 }), 'io'],
  ...Array.from({ length: 6 }, (_, i) => [14.7 + i * .14, SWEEP(i * 2.2), 'io']),
  [16.46, KS()], [19.47, KS()],
  [19.48, STD({ hx: -.6 })], [20.4, STD({ hx: 0 }), 'out'], [20.7, STD({ hy: .25, hx: 0 }), 'io'], [21.0, STD({ hy: -.25, hx: 0 }), 'io'], [21.3, STD({ hy: 0, hx: 0 }), 'io'], [22.44, STD()],
  [22.45, KS()], [27.1, KS()], [27.4, KEAT(), 'out'], [28.6, KEAT({ lean: .25 })], [30.0, KEAT({ lean: .45, hp: .2 }), 'io'], [33.0, KEAT({ lean: .55, hp: .22 }), 'io'], [T_BITE - .05, KEAT({ lean: .58, hp: .25 })],
  [T_BITE, KEAT({ lean: .5, hp: .05 }), 'snap'], [38.42, KEAT({ lean: .1, hp: -.1 })], [40.63, KS()],
  [43.43, STD({ RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05], cR: .4, cL: .4 })], [44.3, STD({ lean: .4, hp: .4, RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05] }), 'io'], [45.0, STD({ RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05] }), 'io'],
  [46.18, STD({ RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05], hp: .12 })], [47.6, STD({ RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05], hp: .05, hyw: .25 }), 'io'], [48.87, STD({ RH: [.25, -.15, 1.05], LH: [.25, .15, 1.05], hp: .1 })],
  [51.48, STD({ RH: [.36, -.04, 1.02], cR: .3, ixR: 1, LH: [.25, .15, 1.05], hp: .3 })], [54.11, STD({ RH: [.36, -.04, 1.02], cR: .3, ixR: 1, hp: .3 })],
  [54.12, STD()], [54.45, STD({ hy: .18, lean: .15 }), 'io'], [T_BONK, STD({ hy: .26, lean: .25, hp: .05 }), 'snap'], [55.0, STD({ hy: .2, lean: .05, hp: -.1 })], [DUR, STD()]];
KEYS.KR.sort((a, b) => a[0] - b[0]);
// Yuna: standing (sweep / corridor / photo) uses KEYS; kneeling (dinner, hall back) uses a.kneel
const YS = yunaSeiza(), YEAT = yunaSeiza({ RH: [.36, -.1, .55], cR: .75, poleR: [-.4, -.8, -.4], prR: -1.0 });
KEYS.YU = [[0, KP()], ...Array.from({ length: 6 }, (_, i) => [14.7 + i * .14, SWEEP(i * 2.2 + 1), 'io']), [19.48, KP({ hx: .6 })], [20.4, KP({ hx: 0 }), 'out'], [20.7, KP({ hy: -.25 }), 'io'], [21.0, KP({ hy: .25 }), 'io'], [21.3, KP(), 'io'],
  [54.12, KP()], [54.45, KP({ hy: -.18, lean: .15 }), 'io'], [T_BONK, KP({ hy: -.26, lean: .25, hp: .05 }), 'snap'], [55.0, KP({ hy: -.2, hp: -.1 })], [DUR, KP()]];
const yKneel = [[0, YS], [27.1, YS], [27.4, YEAT, 'out'], [28.6, Object.assign(yuDeep(YEAT), { lean: .15 })], [30.0, Object.assign(yuDeep(YEAT), { lean: .3 }), 'io'], [33.0, Object.assign(yuDeep(YEAT), { lean: .36 }), 'io'],
  [T_BITE + .3, Object.assign(yuDeep(YEAT), { lean: .2 }), 'io'], [40.63, YS], [41.3, yunaSeiza({ RH: [.3, -.04, .7], cR: .6 }), 'io'], [41.9, YS, 'io'], [42.3, yunaSeiza({ lean: .25, hp: .25 }), 'io'], [42.7, YS, 'io'], [DUR, YS]];
// Mori: stir + taps + lid; the peek; the chopsticks; set the bowl; the shelf; the laptop
const MST = (a, e = {}) => KP({ RH: [.32 + .05 * Math.cos(a), -.06 + .05 * Math.sin(a), 1.3], cR: .9, LH: [.2, .2, .9], lean: .1, ...e });
KEYS.GM = [[0, MST(0)], ...Array.from({ length: 6 }, (_, i) => [11.77 + i * .2, MST(i * 1.8), 'io']), [12.95, MST(0, { RH: [.36, -.06, 1.45] }), 'out'], [13.05, MST(0, { RH: [.36, -.06, 1.36] }), 'snap'], [13.15, MST(0, { RH: [.36, -.06, 1.45] }), 'out'], [13.25, MST(0, { RH: [.36, -.06, 1.36] }), 'snap'],
  [13.4, KP({ LH: [.42, .2, 1.3], cL: .5, RH: [.2, -.15, .95], cR: .9 }), 'io'],
  [13.44, KP({ lean: .3, hp: -.05, LH: [.35, .25, 1.35], cL: .2 })], [14.69, KP({ lean: .32, hp: -.05, LH: [.35, .25, 1.35], cL: .2 })],
  [15.5, KP({ lean: .25, hp: .3, RH: [.45, -.22, 1.2], LH: [.45, .22, 1.2], cR: .7, cL: .7 })], [16.2, KP({ lean: .25, hp: .3, RH: [.45, -.04, 1.2], LH: [.45, .04, 1.2], cR: .7, cL: .7 }), 'io'], [16.45, KP({ lean: .25, hp: .2, RH: [.45, -.04, 1.2], LH: [.45, .04, 1.2] })],
  [22.45, KP({ RH: [.35, -.15, 1.0], LH: [.35, .15, 1.0], cR: .7, cL: .7, lean: .1 })], [23.0, KP({ RH: [.45, -.15, .62], LH: [.45, .15, .62], cR: .7, cL: .7, lean: .6, hp: .3 }), 'io'], [23.6, KP({ lean: .05 }), 'io'], [24.72, KP({ hx: -.3 })],
  [24.73, KP({ RH: [.4, -.1, 1.5], cR: .7, LH: [.2, .2, 1.0] })], [25.6, KP({ RH: [.35, -.05, 1.2], LH: [.35, .08, 1.2], cR: .6, cL: .6 }), 'io'], [26.3, KP({ RH: [.4, -.1, 1.55], cR: .7, hyw: .2 }), 'io'], [27.03, KP({ hyw: .2 })],
  [40.63, KP({ LH: [.2, .2, .9] })], [55.0, KP({ lean: .25, hp: .25, RH: [.4, -.05, 1.0], cR: .8, ixR: 1 })], ...Array.from({ length: 6 }, (_, i) => [55.3 + i * .3, KP({ lean: .25, hp: .25, RH: [.4, -.05 + (i % 2) * .03, i % 2 ? .97 : 1.0], cR: .8, ixR: 1 }), 'io']), [DUR, KP({ lean: .25, hp: .25, RH: [.4, -.05, 1.0], cR: .8, ixR: 1 })]];
// monks: standing in the row with brooms (A, d), corridor whisper chain (B), seated in the hall (I, U-Z), seated at dinner (K-T), the photo (a)
const MWHISPER = (i, e = {}) => KP({ ...e });
for (const [i, a] of MONKS.entries()) {
  const ks = [[0, BROOMUP({ hp: .02 })], [T_TAP - .1, BROOMUP()], [T_TAP, BROOMUP({ RH: [.22, -.18, 1.0] }), 'snap'], [2.16, BROOMUP()]];
  // corridor chain: monk i (0..4) turns its head to the next on a 4-frame rhythm
  ks.push([2.17, KP()], [2.6 + i * .5, KP({ hyw: 0 })], [2.73 + i * .5, KP({ hyw: 1.0, lean: .2, RH: [.1, -.15, 1.55], cR: .5 }), 'snap'], [3.4 + i * .5, KP({ hyw: .6 }), 'io'], [7.15, KP({ hyw: .6 })]);
  ks.push([16.46, SIT()], [27.4, SIT({ RH: [.3, -.1, 1.0], cR: .7 }), 'io'], [29.88, SIT({ RH: [.3, -.1, 1.05], cR: .7 })], [29.95, SIT({ RH: [.3, -.1, 1.12], cR: .7, hp: -.05 }), 'snap'], [34.5, SIT({ RH: [.3, -.1, 1.12], cR: .7, hp: -.05 })], [40.6, SIT({ RH: [.3, -.1, 1.0], cR: .7 })]);
  ks.push([43.43, SIT()], [53.0, SIT()], [54.12, KP()], [58.74, KP()], [DUR, KP()]);
  KEYS[a.id] = ks.sort((p, q) => p[0] - q[0]);
}
// Pip: stands on his cushion and points (I and S), the rest seated
KEYS.PP = [[0, BROOMUP()], [2.16, BROOMUP()], [16.46, SIT()], [16.9, KP({ hz: .9, RH: [.55, -.1, 1.25], cR: .1, ixR: 1, lean: .1 }), 'back'], [18.9, KP({ RH: [.55, -.1, 1.25], cR: .1, ixR: 1 })], [19.2, SIT(), 'io'],
  [22.45, SIT()], [38.43, SIT()], [38.7, KP({ RH: [.55, .05, 1.0], cR: .1, ixR: 1, lean: .1 }), 'back'], [40.62, KP({ RH: [.55, .05, 1.0], cR: .1, ixR: 1 })], [40.63, SIT()], [54.12, KP()], [DUR, KP()]];
// Stone: carries the barrels (C), the brows (D)
KEYS.ST = [[0, BROOMUP()], [2.16, BROOMUP()], [7.16, KP({ RH: [.0, -.3, 1.62], LH: [.0, .3, 1.62], cR: .6, cL: .6, hx: -1.2 })], [10.2, KP({ RH: [.0, -.3, 1.62], LH: [.0, .3, 1.62], cR: .6, cL: .6, hx: 1.2 })],
  [10.21, KP()], [11.76, KP()], ...KEYS.ST_tail || []];
KEYS.ST.push(...KEYS[MX[0].id].filter(k => k[0] >= 16.46).map(k => k));
KEYS.ST.sort((a, b) => a[0] - b[0]);
// Tofu: the whisper (cups his mouth) in B; jogs off in d
KEYS.TF = [...KEYS.TF.filter(k => k[0] < 2.17 || (k[0] >= 16.46 && k[0] < 58.74)), [2.17, KP({ RH: [.25, -.12, 1.6], LH: [.25, .12, 1.6], cR: .6, cL: .6, lean: .2, hyw: -.6 })], [2.9, KP({ RH: [.25, -.12, 1.6], LH: [.25, .12, 1.6], cR: .6, cL: .6, lean: .25, hyw: -.6 })], [3.4, KP({ RH: [.32, -.12, 1.3], cR: .8 }), 'io'], [7.15, KP({ RH: [.32, -.12, 1.3], cR: .8 })]];
for (const [tt, p, e] of tkWalk(58.74, 0, 10, .32, .2, { RH: [.3, -.25, 1.5], cR: .3, puR: 1 }, .2, .1)) KEYS.TF.push([tt, p, e]);
KEYS.TF.sort((a, b) => a[0] - b[0]);
KEYS.AB = [[0, ABBOT_STAND()], [DUR, ABBOT_STAND()]];
// ---------------------------------------------------------------- blocking per shot
const placeA = (a, x, y, yaw) => { HOME[a.id] = [V3(x / a.root.scale.x, y / a.root.scale.y, 0), yaw]; a.root.position.set(0, 0, 0); };
const placeKO = (x, y, yaw) => { KR.root.position.set(x, y, 0); KR.root.rotation.set(0, 0, 0); HOME.KR[1] = yaw; };
const placeY = (x, y, yaw) => { YU.root.position.set(0, 0, 0); HOME.YU = [V3(x, y, 0), yaw]; };
const placeGM = (x, y, yaw) => { HOME.GM = [V3(x / GM.s, y / GM.s, 0), yaw]; };
const OFF = (a) => placeA(a, 200, 200, 0);
function block(id, t) {
  for (const a of [...MONKS, AB]) OFF(a); placeKO(200, 200, 0); placeY(200, 200, 0); placeGM(200, 200, 0); CAT.root.position.set(200, 200, 0); YU.kneel = null;
  const row = [STN, MX[0], MX[1], MX[2], TF, MX[3], MX[4], MX[5], MX[6], MX[7], PP];   // tallest to smallest
  if (id === 'A' || id === 'd') { row.forEach((a, i) => placeA(a, 6.4 + i * .62, 2.2, -PI / 2)); if (id === 'A') { placeKO(6.4 + 11 * .62 + .1, 2.2, -PI / 2); placeA(AB, 8.6, .9, -PI / 2 + .4); } }
  if (id === 'd') placeA(TF, 7.5, -.4, 0);
  if (id === 'B') { placeA(TF, 1.4, 1.1, 0); [MX[0], MX[1], MX[2], MX[3], MX[4]].forEach((a, i) => placeA(a, 2.0 + i * 1.75, 1.0 + (i % 2) * .25, i === 0 ? PI : 0)); }
  if (id === 'C') placeA(STN, 9, 1.4, 0);
  if (id === 'D') { placeA(STN, 9.6, 1.4, PI); placeKO(8.75, 1.4, 0); }
  if ('EFHLbc'.includes(id)) placeGM(id === 'E' ? 3.4 : id === 'L' ? 5.95 : id === 'F' ? 7.55 : id === 'H' ? 6.6 : 1.0, id === 'E' ? 4.0 : id === 'L' ? 4.25 : id === 'F' ? 2.5 : id === 'H' ? 2.95 : 4.0, id === 'F' ? 0 : id === 'H' ? -PI / 2 : 'bc'.includes(id) ? 2.5 : PI / 2);
  if (id === 'G') { placeKO(7.6, -1.2, 0); placeY(12.4, -1.4, PI); }
  if (id === 'I' || 'UVWXYZ'.includes(id)) {   // hall: rows of kneeling monks (x -2.6 / -3.8 in c01) facing +X; Kirito on his mat (I) or at the lectern (U-Z)
    const seats = [[-2.6, -1.8], [-2.6, -.6], [-2.6, .6], [-2.6, 1.8], [-3.8, -1.8], [-3.8, -.6], [-3.8, .6], [-3.8, 1.8], [-5.0, -.6], [-5.0, .6], [-1.6, -1.2]];
    MONKS.forEach((a, i) => placeA(a, seats[i][0], seats[i][1], 0));
    if (id === 'I') placeKO(0, 0, 0); else { placeKO(3.2, 0, PI); MONKS.forEach((a, i) => placeA(a, seats[i][0] + 3.6, seats[i][1], 0)); YU.kneel = [[0, YS]]; placeY(-3.2, 2.6, 0); }
  }
  if (id === 'J') { placeKO(4.6, 1.0, 0); placeY(7.0, 1.0, PI); CAT.root.position.set(5.8, 1.0, 0); CAT.root.rotation.z = -PI / 2; }
  if ('KLMNOPQRST'.includes(id)) {
    const S = [[MX[0], 1.5], [STN, 2.5], [TF, 5.5], [MX[1], 6.5]], N = [[MX[2], 1.5], [MX[3], 2.5], [PP, 5.2], [MX[4], 6.5]];
    S.forEach(([a, x]) => placeA(a, x, 1.72, PI / 2)); N.forEach(([a, x]) => placeA(a, x, 3.08, -PI / 2));
    placeKO(4.0, 1.66, PI / 2); YU.kneel = yKneel; placeY(4.0, 3.12, -PI / 2);
    if ('KS'.includes(id) || id === 'T') placeGM(id === 'K' ? 4.0 : 5.0, id === 'K' ? 3.6 : 3.9, -PI / 2);
    if (id === 'Q') { CAT.root.position.set(3.75, 2.4, .02); CAT.root.rotation.z = 0; }
  }
  if (id === 'a') {   // the photo on the top step under the gate, facing down the stair (-X)
    const ln = [STN, MX[0], MX[1], TF, MX[2], MX[3], MX[4], PP];
    ln.forEach((a, i) => placeA(a, .55 + (i % 2) * .5, -1.6 + i * .42, PI)); placeKO(-.45, -.18, PI); placeY(-.45, .38, PI); placeA(AB, -.45, 1.0, PI); placeGM(-.45, -.8, PI);
  }
}
// ---------------------------------------------------------------- cameras
function camAt(id, t, u) {
  const hd = a => a.o.head.getWorldPosition(V3()), kh = () => KR.ch.o.head.getWorldPosition(V3()), yh = () => YU.o.head.getWorldPosition(V3());
  const dofTo = (p, q, ap = .03) => ({ focus: p.distanceTo(q), aperture: ap });
  let p, q, lens, dof;
  switch (id) {
    case 'A': p = V3(9.8, -4.6, 1.7); q = V3(9.8, 2.2, 1.05); lens = 26; break;
    case 'B': { const k = ss(sat(u / 4.8)); p = V3(1.1, -.35, 1.6).lerp(V3(2.4, -.3, 1.55), k); q = V3(4, 1.2, 1.3).lerp(V3(9, 1.2, 1.3), k); lens = 28; break; }
    case 'C': { const s = hd(STN); p = V3(9.0, -3.4, 1.7); q = s.clone().add(V3(0, 0, -.55)); lens = 32; break; }
    case 'D': p = V3(8.25, 1.05, 1.72); q = hd(STN).add(V3(0, 0, -.05)); lens = 34; dof = { focus: 3.0, aperture: .02 }; break;
    case 'E': { const g2 = hd(GM); p = V3(2.5, 4.3, 1.5); q = g2.clone().add(V3(.35, .15, -.15)); lens = 30; dof = dofTo(p, g2, .02); break; }
    case 'F': { const g = hd(GM); p = g.clone().add(V3(-.75, -.6, .05)); q = g.clone().add(V3(.4, .1, -.05)); lens = 34; dof = dofTo(p, g, .04); break; }
    case 'G': p = V3(10, -7.4, 2.0); q = V3(10, -1.3, .9); lens = 24; break;
    case 'H': { const k = ss(sat((t - 15.6) / .5)), g2 = hd(GM), ch = V3(6.6, 2.4, .4); p = ch.clone().add(V3(.05, -.42, .42)); q = ch.clone().add(V3(0, .08, 0)); lens = 34; dof = { focus: p.distanceTo(k < 1 && t < 16.3 ? ch : g2), aperture: .05 }; break; }
    case 'I': { const pp = hd(PP); p = V3(1.2, -2.6, 1.5); q = pp.clone().lerp(kh(), .45).add(V3(0, 0, -.1)); lens = 30; break; }
    case 'J': p = V3(5.8, -1.9, 1.3); q = V3(5.8, 1.0, .8); lens = 24; break;
    case 'K': p = V3(5.6, .25, 1.6); q = V3(4.0, 2.45, .7); lens = 28; break;
    case 'L': { const k = ss(sat((t - 25.0) / .6)); p = V3(5.6, 2.3, 1.45); q = V3(5.95, 4.8, 1.5); lens = 40; dof = { focus: lerp(2.0, 2.55, k), aperture: .06 }; break; }
    case 'M': p = V3(4.95, 2.4, 1.05); q = V3(4.0, 2.4, .62); lens = 36; break;
    case 'N': { const m = CHOP.KR.localToWorld(V3(.2, 0, 0)).lerp(CHOP.YU.localToWorld(V3(.2, 0, 0)), .5); p = m.clone().add(V3(.32, -.06, .08)); q = m; lens = 46; dof = dofTo(p, m, .05); break; }
    case 'O': case 'Q': { const m = kh().lerp(yh(), .5); p = m.clone().add(V3(.95, 0, .02)); q = m.clone().add(V3(0, 0, -.04)); lens = id === 'O' ? 38 : 44; dof = dofTo(p, m, .03); break; }
    case 'P': p = V3(4.0, -.2, 1.25); q = V3(4.0, 2.4, .8); lens = 26; break;
    case 'R': p = V3(2.85, .35, 1.25); q = V3(4.0, 1.65, .45); lens = 30; break;
    case 'S': { const pp = hd(PP); p = V3(4.55, .75, 1.3); q = pp.clone().add(V3(-.5, -.3, -.15)); lens = 32; break; }
    case 'T': { const y = yh(); p = y.clone().add(V3(.2, -.8, -.05)); q = y.clone().add(V3(.05, 0, -.08)); lens = 40; dof = dofTo(p, y, .04); break; }
    case 'U': p = V3(-1.2, -2.2, 1.9); q = V3(2.4, .2, 1.0); lens = 26; break;
    case 'V': { const k = kh(); p = k.clone().add(V3(-.75, -.3, -.02)); q = k.clone().add(V3(.15, 0, -.08)); lens = 44; dof = dofTo(p, k, .04); break; }
    case 'W': { const k = kh(); p = k.clone().add(V3(.35, -.4, .2)); q = V3(-1.5, .5, .8); lens = 32; dof = { focus: 4.0, aperture: .02 }; break; }
    case 'X': { const k = kh(); p = k.clone().add(V3(-.8, .25, -.02)); q = k.clone().add(V3(0, 0, -.06)); lens = 46; dof = dofTo(p, k, .04); break; }
    case 'Y': { const s = LECTERN.scroll.getWorldPosition(V3()); p = s.clone().add(V3(.25, -.3, .5)); q = s; lens = 44; break; }
    case 'Z': p = V3(-6.5, -4.0, 3.6); q = V3(1.0, 0, .6); lens = 22; break;
    case 'a': p = V3(-4.3, .1, -.4); q = V3(.0, .1, 1.0); lens = 28; break;
    case 'b': p = V3(.3, 3.65, 1.05); q = V3(.55, 4.45, .62); lens = 36; break;
    case 'c': p = V3(.5, 4.05, .76); q = V3(.5, 4.57, .64); lens = 40; break;
    case 'd': { const s = hd(TF); p = V3(5.5, -3.5, 1.6); q = s.clone().add(V3(0, 0, -.4)); lens = 28; break; }
  }
  if (id === 'R' && t > T_BITE && t < T_BITE + .4) { const a = t - T_BITE, k = Math.exp(-a * 9); p = p.clone().add(V3(0, Math.sin(a * 97) * .015 * k, Math.sin(a * 71) * .01 * k)); }
  if (id === 'a' && t > T_BONK && t < T_BONK + .3) { const a = t - T_BONK, k = Math.exp(-a * 12); p = p.clone().add(V3(0, Math.sin(a * 97) * .02 * k, 0)); }
  return [p, q, lens, dof];
}
// ---------------------------------------------------------------- 2D helpers: chalk tags, the chalk ruler, the photo
function chalkTag(text, wpos, age, size = 34) { const s = S2(wpos); if (s[2] > 1) return; ST.chalkWrite(text, s[0], s[1], size * PXS, sat(age / .2), { seed: text.length }); }
function photoCanvas() {   // the website header photo (drawn, the same frozen photo every time): both cross-eyed, bumps, grinning monks
  const c = document.createElement('canvas'); c.width = 472; c.height = 180; const g2 = c.getContext('2d');
  const sky = g2.createLinearGradient(0, 0, 0, 180); sky.addColorStop(0, '#f0d8b0'); sky.addColorStop(1, '#a88a60'); g2.fillStyle = sky; g2.fillRect(0, 0, 472, 180);
  g2.fillStyle = '#7a1e14'; g2.fillRect(40, 0, 26, 180); g2.fillRect(406, 0, 26, 180); g2.fillRect(30, 10, 412, 20);
  const head = (x, y, r, robe, eyes) => { g2.fillStyle = robe; g2.beginPath(); g2.moveTo(x - r * 1.3, 180); g2.lineTo(x - r, y + r * 1.2); g2.lineTo(x + r, y + r * 1.2); g2.lineTo(x + r * 1.3, 180); g2.fill();
    g2.fillStyle = '#141218'; g2.beginPath(); g2.arc(x, y, r, 0, 7); g2.fill(); g2.fillStyle = '#fff'; if (eyes === 'x') { for (const sd of [-1, 1]) { g2.beginPath(); g2.arc(x + sd * r * .32, y, r * .2, 0, 7); g2.fill(); g2.fillStyle = '#141218'; g2.beginPath(); g2.arc(x + sd * r * .32 - sd * r * .1, y, r * .09, 0, 7); g2.fill(); g2.fillStyle = '#fff'; } }
    else { g2.strokeStyle = '#fff'; g2.lineWidth = 2; for (const sd of [-1, 1]) { g2.beginPath(); g2.arc(x + sd * r * .32, y + 2, r * .15, PI, 0); g2.stroke(); } g2.beginPath(); g2.arc(x, y + r * .3, r * .3, 0, PI); g2.stroke(); } };
  for (let i = 0; i < 8; i++) head(80 + i * 45 + (i > 3 ? 70 : 0), 70 + (i % 2) * 12, 18, '#8a8e96', 'smile');
  head(225, 95, 26, '#8a8e96', 'x'); head(265, 95, 26, '#4a6070', 'x');
  g2.fillStyle = '#ff4a4a'; for (const x of [237, 253]) { g2.beginPath(); g2.arc(x, 72, 7, 0, 7); g2.fill(); }
  g2.fillStyle = '#5a3a2a'; g2.beginPath(); g2.ellipse(282, 62, 10, 14, .5, 0, 7); g2.fill();   // her ponytail
  return c;
}
const PHOTO = photoCanvas();
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  cache.clear();
  const freeze = T >= T_BONK + .1 && T < 55.0, t = freeze ? T_BONK + .1 : T;   // the photo freezes
  const [id, t0, setName] = shotAt(t), u = t - t0, set = SETS[setName];
  for (const s of [TG, TC, TD, HALL]) s.show(s === set);
  set.env(); set.live(t);
  if (set === TG) { TG.door(1, 1); TG.crow('roof', t); }
  if (set === TD) { TD.lidOpen(id === 'E' ? eo((t - 13.3) / .15) : 0); TD.screen({ photo: (id === 'b' && t > 56.0) || id === 'c' ? PHOTO : null, cursor: id === 'c' ? [lerp(420, 255, eo((t - 57.45) / .3)), lerp(120, 262, eo((t - 57.45) / .3))] : [420, 120], click: id === 'c' && t > T_CLICK ? sat((t - T_CLICK) / .2) : 0 }); }
  block(id, t);
  // visibility
  const vis = a => a.root.position.x < 100 && HOME[a.id] && HOME[a.id][0].x < 100;
  for (const a of [...MONKS, AB]) a.root.visible = HOME[a.id][0].x < 100;
  KR.show(KR.root.position.x < 100); YU.root.visible = HOME.YU[0].x < 100; GM.root.visible = HOME.GM[0].x < 100; CAT.root.visible = CAT.root.position.x < 100;
  for (const a of MONKS) { a.seated = 'IKLMNOPQRSTUVWXYZ'.includes(id) && !(a === PP && (win(t, 16.9, 19.2) || win(t, 38.6, 40.63))); a.eyes = id === 'Z' || 'AU'.includes(id) && a !== PP ? 'open' : 'open'; a.mouth = null; a.hops = id === 'I' && (a === MX[1] || a === MX[4]) ? [17.0] : []; a.gaze = [0, 0]; }
  if ('IKLMNOPQRS'.includes(id) || 'UVWXYZ'.includes(id)) for (const a of MONKS) if (a.seated) KEYS[a.id + '_seat'] = 1;
  PP.mouth = LP.stateAt(t) === 'OPEN_WIDE' || LP.stateAt(t) === 'HALF_OPEN' ? 'o' : (id === 'I' && t > 17.0 ? 'o' : null); PP.teeth = PP.mouth === 'o'; if (id === 'I' || id === 'S') PP.eyes = 'wide';
  if (id === 'P') { MONKS.forEach(a => { a.eyes = 'wide'; }); }
  if (id === 'd') TF.mouth = 'smile';
  STN.brows = id === 'D' ? (t < 10.75 ? [[.02 * eo((t - 10.4) / .1), .1], [.02 * eo((t - 10.4) / .1), .1]] : t < 11.0 ? [[.022, .05], [-.01, -.25]] : t < 11.3 ? [[.015 + .01 * Math.sin(t * 40), .1], [.015 - .01 * Math.sin(t * 40), .1]] : [[-.008, -.1], [-.008, -.1]]) : [[0, 0], [0, 0]];
  STN.mouth = 'line';
  GM.ladle = id === 'E';
  { const yf = yunaFace(t); YU.face = yf.f; YU.live = yf.live; }
  AB.eyes = 'calm'; AB.writing = 0; AB.scroll = id === 'A';
  // pose everyone
  SceneCollision.beat = { disableSeparation: true };
  const KJ = KR.root.visible ? KR.draw(t) : null;
  if (YU.root.visible) tkPose(YU, t);
  if (GM.root.visible) GM.poseVisual(rig('GM', t), t);
  for (const a of [...MONKS, AB]) if (a.root.visible) tkPose(a, t);
  tofuProps417(TF); stoneBrows417(STN); pipTeeth417(PP);
  // Kirito falls backwards (R): rotate the whole outfit root about the floor under his hips, legs up (cartoon), still holding the chopsticks level
  if (id === 'R' || id === 'S') { const a = id === 'S' ? 1 : eo((t - T_BITE - .05) / .3); KR.root.rotation.x = 1.75 * a; KR.root.position.y = 1.66 - .25 * a; }
  if (CAT.root.visible) CAT.update(t, { look: id === 'J' ? (Math.sin(t * 1.2) > 0 ? KR.ch.o.head.getWorldPosition(V3()) : YU.o.head.getWorldPosition(V3())) : id === 'Q' ? YU.o.head.getWorldPosition(V3()) : cam.position.clone() });
  if (id === 'Q') CAT.root.position.z = -.25 + .27 * backE((t - 31.6) / .25);
  // props
  for (const k in BROOMS) BROOMS[k].visible = false;
  const holdBroom = (a, hand) => { const b = BROOMS[a.id]; b.visible = true; hand.updateWorldMatrix(true, false); b.position.copy(hand.getWorldPosition(V3())); b.rotation.set(0, 0, 0); };
  if (id === 'A' || id === 'd') { for (const a of MONKS) if (a.root.visible && !(id === 'd' && a === TF)) holdBroom(a, a.o.glR || a.o.faR); if (KR.root.visible) holdBroom({ id: 'KR' }, KR.ch.o.glR); }
  if (id === 'G') { for (const [a, hand] of [[{ id: 'KR' }, KR.ch.o.glR], [{ id: 'YU' }, YU.o.glR]]) { holdBroom(a, hand); BROOMS[a.id].rotation.set(0, .6, 0); BROOMS[a.id].position.z -= .55; } }
  BARREL.forEach((b, i) => { b.visible = id === 'C'; if (b.visible) { const sh = STN.o.head.getWorldPosition(V3()); b.position.copy(sh).add(V3(0, (i ? 1 : -1) * .42, -.32)); b.rotation.set(PI / 2, 0, 0); } });
  for (const k in CHOP) CHOP[k].visible = false; MCHOP.forEach(c => c.visible = false);
  const ride = (c, hand, rot = 0) => { c.visible = true; hand.updateWorldMatrix(true, false); c.position.copy(hand.getWorldPosition(V3())); c.quaternion.copy(hand.getWorldQuaternion(new THREE.Quaternion())); c.rotateZ(PI / 2 + rot); };
  if ('KLMNOPQRS'.includes(id)) { if (KR.root.visible) ride(CHOP.KR, KR.ch.o.glR); ride(CHOP.YU, YU.o.glR); MONKS.forEach((a, i) => { if (a.root.visible && a !== PP) ride(MCHOP[i], a.o.glR || a.o.faR); }); }
  if (id === 'H') { const k = eo((t - 15.6) / .75); CHOP.GM1.visible = CHOP.GM2.visible = true; CHOP.GM1.position.set(6.6 - .25 + .23 * k, 2.4, .37); CHOP.GM2.position.set(6.6 + .25 - .23 * k, 2.4, .37); CHOP.GM1.rotation.set(0, 0, PI / 2 + .3); CHOP.GM2.rotation.set(0, 0, PI / 2 - .3);
    for (const [c, ph] of [[CHOP.GM1, 0], [CHOP.GM2, PI]]) c.position.z = .375 + .02 * Math.abs(Math.sin(t * 12 + ph)) * (1 - k); }
  UDON.visible = 'KLMNOPQRS'.includes(id); if (UDON.visible) { const land = id === 'K' ? eo((t - 23.0) / .3) : 1; UDON.position.set(4.0, 2.4, .365 + (1 - land) * .4); }
  if (NOODLE) NOODLE.visible = false;
  if ('MNOQR'.includes(id) && !(id === 'R' && t > T_BITE + .3)) { const a = CHOP.KR.localToWorld(V3(.2, 0, 0)), b = CHOP.YU.localToWorld(V3(.2, 0, 0)), lift = id === 'M' ? eo((t - 27.3) / .4) : 1;
    const bowl = V3(4.0, 2.4, .48); const A = bowl.clone().lerp(a, lift), Bp = bowl.clone().lerp(b, lift);
    if (id === 'R' && t > T_BITE) { const m = A.clone().lerp(Bp, .5); setNoodle(m.clone().lerp(Bp, .1), Bp, .02); } else setNoodle(A, Bp, id === 'N' ? .005 : .03); }
  TRIPOD.visible = id === 'a'; TRIPOD.position.set(-2.4, -1.15, -.44); TRIPOD.lamp.visible = Math.floor(t * 6) % 2 === 0;
  LECTERN.visible = 'UVWXYZ'.includes(id); LECTERN.position.set(2.72, 0, 0); LECTERN.rotation.z = 0;
  LEAF.visible = id === 'Z'; if (LEAF.visible) { const k = sat((t - 52.84) / 1.2); LEAF.position.set(.6 + .3 * Math.sin(k * 8), -.6 + .4 * k, Math.max(.01, 3.2 - 3.2 * k)); LEAF.rotation.set(k * 9, k * 5, k * 3); if (k >= 1) LEAF.rotation.set(0, 0, 1); }
  // camera
  let [p, q, lens, dof] = camAt(id, t, u);
  look(p, q, lens); grade(T, 0, dof || null);
  // ---- 2D layer
  const kh = () => KR.ch.o.head;
  if (id === 'A') chalkTag('11', V3(6.0, 2.6, 1.7), t - 1.4, 60);
  if (id === 'B') chalkTag('BROTHER TOFU · 4:00', V3(1.05, 1.7, 1.75), t - 2.4, 30);
  if (id === 'C') chalkTag('BROTHER STONE · 20 YRS', BARREL[1].position.clone().add(V3(0, 0, .3)), t - 7.5, 26);
  if (id === 'J') { chalkTag('CAT', V3(5.8, 1.95, 1.6), t - 19.7, 40); if (t > 20.75) { const s = S2(kh().localToWorld(proj(-.16, .1, .03).clone())); ST.sweatDrop(s[0], s[1], .8, t - 20.75, 30 * PXS); } }
  if (id === 'd') chalkTag('4:00', V3(7.0, 3.0, 1.8), t - 59.0, 50);
  if (id === 'H' && win(t, 16.3, 16.46)) ST.pinkSparkles(t - 16.3, .5);
  // the chalk ruler between their noses (O 40, Q 20) and its stop (R)
  if ('OQR'.includes(id) && !(id === 'R' && t > T_BITE + .5)) { const a = S2(kh().localToWorld(proj(0, -.02, .02).clone())), b = S2(YU.o.head.getWorldPosition(V3())); const y0 = Math.min(a[1], b[1]) - 40 * PXS;
    g.save(); g.strokeStyle = 'rgba(244,242,232,.9)'; g.lineWidth = 3 * PXS; g.beginPath(); g.moveTo(a[0], y0); g.lineTo(b[0], y0); g.stroke(); for (let i = 0; i <= 8; i++) { const x = lerp(a[0], b[0], i / 8); g.beginPath(); g.moveTo(x, y0 - 6 * PXS); g.lineTo(x, y0 + 6 * PXS); g.stroke(); } g.restore();
    ST.chalkWrite(id === 'O' ? '40' : id === 'Q' ? (t < 31.1 ? '30' : '20') : '20', (a[0] + b[0]) / 2, y0 - 28 * PXS, 40 * PXS, 1, { seed: 3 }); }
  // blush on Kirito: Q (max), X on "Yuna"
  if ('QX'.includes(id) || (id === 'O')) { const hd = kh(), cL = S2(hd.localToWorld(proj(.105, -.055, .01).clone())), cR = S2(hd.localToWorld(proj(-.105, -.055, .01).clone())), hc = S2(hd.getWorldPosition(V3())), top = S2(hd.getWorldPosition(V3()).add(V3(0, 0, R_HEAD)));
    const sc = Math.hypot(top[0] - hc[0], top[1] - hc[1]) / 100, k = id === 'Q' ? 1.3 : id === 'X' ? (t > T_YUNA ? 1.4 : 0) : .8; if (k > 0) ST.blushGlow(cL, cR, 26 * sc, k + .15 * Math.sin(t * 9)); }
  if (id === 'I') { const hd = kh(), cL = S2(hd.localToWorld(proj(.105, -.055, .01).clone())), cR = S2(hd.localToWorld(proj(-.105, -.055, .01).clone())); ST.blushGlow(cL, cR, 14 * PXS, 1.0); }
  // the pill tag over Kirito: K, U (DAY 1), Q shakes, R spins to 0, X spins on "Yuna"
  if ('KQRUX'.includes(id) && !(id === 'R' && t > T_BITE + 1.2)) { const hw = kh().getWorldPosition(V3()).add(V3(0, 0, R_HEAD + .2)), tg = S2(hw), tgR = S2(hw.clone().add(V3(0, .17, 0))), px = Math.abs(tgR[0] - tg[0]) * 2;
    const spin = id === 'R' && t > T_BITE ? sat((t - T_BITE) / .6) : id === 'X' && t > T_YUNA ? sat((t - T_YUNA) / .6) : 0, shake = id === 'Q' ? 3 * PXS * Math.sin(t * 60) : 0;
    if (tg[2] < 1) ST.pillTag(tg[0] + shake, tg[1], Math.max(.4, px / (220 * PXS)), (id === 'R' && t > T_BITE + .3) || (id === 'X' && t > T_YUNA + .3) ? 'VOW · DAY 0' : 'VOW · DAY 1', spin, t); }
  // the bite: red tint on the cut end + spark (4 frames), impact frame (3 frames)
  if (id === 'R' && win(t, T_BITE, T_BITE + .1)) { const s = S2(KR.ch.o.head.getWorldPosition(V3())); FX.impactFrame(s[0], s[1], true, Math.floor(t * 15)); }
  if (id === 'R' && win(t, T_BITE + .1, T_BITE + .23)) { const m = S2(V3(4.0, 2.4, .8)); g.save(); g.fillStyle = 'rgba(255,40,40,.35)'; g.fillRect(0, 0, w, h); g.restore(); ST.star(m[0], m[1], 40 * PXS, '#ffe060', 14 * PXS); }
  // the photo: timer blink, flash, impact, then the frozen frame becomes a white-bordered photo
  if (id === 'a' && win(T, T_BONK, T_BONK + .067)) { const m = S2(KR.ch.o.head.getWorldPosition(V3()).lerp(YU.o.head.getWorldPosition(V3()), .5)); FX.impactFrame(m[0], m[1], true, 3); }
  if (id === 'a' && T >= T_BONK + .067) { const k = sat((T - T_BONK - .067) / .15); g.save(); g.fillStyle = `rgba(255,255,255,${1 - k})`; g.fillRect(0, 0, w, h);
    if (T > T_BONK + .1) { const bw = 22 * PXS; g.strokeStyle = '#ffffff'; g.lineWidth = bw * 2; g.strokeRect(0, 0, w, h); for (const hh of [KR.ch.o.head, YU.o.head]) { const s = S2(hh.getWorldPosition(V3()).add(V3(-.05, 0, .14))); g.fillStyle = '#ff4a4a'; g.beginPath(); g.arc(s[0], s[1], 12 * PXS, 0, 7); g.fill(); } } g.restore(); }
  if (id === 'c' && win(t, T_CLICK, T_CLICK + .3)) ST.speedLines(w * .5, h * .55, t - T_CLICK, .5, 'radial', { col: 'rgba(255,255,255,.7)', r0: .2 });
  if (id === 'X' && win(t, T_YUNA, T_YUNA + .4)) { const s = S2(kh().getWorldPosition(V3())); ST.speedLines(s[0], s[1], t - T_YUNA, .6, 'radial', { col: 'rgba(255,120,160,.8)', r0: .25 }); }
  if (id === 'Y') {   // the scroll insert as a drawn plate: paper, brush columns, the round sun pictogram glowing under his black finger
    const k = sat((t - 51.7) / .4), cx = w * .5, cy = h * .56; g.save(); g.fillStyle = '#efe2c4'; g.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,90,40,${r() * .08})`; g.fillRect(r() * w, r() * h, 2, 2); }
    g.strokeStyle = '#1a1210'; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { if (i === 3) continue; const x = w * (.18 + i * .13); g.lineWidth = (10 + (i % 2) * 4) * PXS; g.beginPath(); g.moveTo(x, h * .08); g.quadraticCurveTo(x + 18 * PXS, h * .4, x - 6 * PXS, h * .78); g.stroke(); for (let k2 = 0; k2 < 3; k2++) { g.beginPath(); g.moveTo(x - 20 * PXS, h * (.18 + k2 * .2)); g.lineTo(x + 22 * PXS, h * (.2 + k2 * .2)); g.stroke(); } }
    const gl2 = g.createRadialGradient(cx, cy, 0, cx, cy, 160 * PXS); gl2.addColorStop(0, `rgba(255,210,90,${.75 * k})`); gl2.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gl2; g.fillRect(0, 0, w, h);
    g.lineWidth = 12 * PXS; g.beginPath(); g.arc(cx, cy, 52 * PXS, 0, 7); g.stroke(); for (let k2 = 0; k2 < 8; k2++) { const a2 = k2 * PI / 4; g.beginPath(); g.moveTo(cx + Math.cos(a2) * 72 * PXS, cy + Math.sin(a2) * 72 * PXS); g.lineTo(cx + Math.cos(a2) * 98 * PXS, cy + Math.sin(a2) * 98 * PXS); g.stroke(); }
    g.fillStyle = '#121014'; g.strokeStyle = '#2a2630'; g.lineWidth = 4 * PXS; g.beginPath(); g.roundRect(cx - 16 * PXS, cy + 112 * PXS, 32 * PXS, h, 16 * PXS); g.fill(); g.stroke(); g.restore(); }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
