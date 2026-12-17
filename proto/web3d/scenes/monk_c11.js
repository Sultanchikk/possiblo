// monk_c11: chunk 11 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c11.yml, 46.8 s): she keeps her
// word, the pumpkin, fifty years earlier, the abbot's scroll. Lead (Opus). Voice clock: scenes/data/sync_monk_crush_c11.js; cuts follow
// the voice. Framing (user 2026-12-17, MOTION_RULES §4c): few close-ups (the slip of his hand on his cheek, the abbot over his glasses,
// the blush that tints the lamp); everything else medium or wide; the camera arcs, slides and cranes; blur only behind the subject.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | key pose | lens | camera move)
//  A  0.00- 1.25 dining time-lapse: monks flicker, Kirito at one end, Yuna at the far end; caption DAY 91..110 | her word | — | K left, Y right | kneel | 24 | slide
//  B  1.25- 4.54 corridor mornings: she passes, a blank bow, he bows back; seasons through the screens; caption to DAY 200 | 110 days | each other | Y -> | bow | 28 | arc
//  C  4.54- 5.96 his chalk bar chart of slaps per day: bars shrink (drawn plate on the wall) | slaps go down | — | — | — | — | slide
//  D  5.96- 7.98 he touches his clean cheek as if something were missing; the tag reads 9, still | the worst part | down | — | hand | 40 | slow arc
//  E  7.98-13.42 kneeling before a pumpkin with an ink face: "Yuna, I... no. Yuna, you are... no." bows, starts over | rehearsal | pumpkin | K left | bow | 30 | crane down
//  F 13.42-15.52 the shoji slides: Pip with tea, "Did the pumpkin say yes?" | Pip | pumpkin | P right | — | 30 | slide
//  G 15.52-19.32 VHS rewind + cassette FIFTY YEARS EARLIER; sepia: young grandpa meditates in the hall, the cold-open angle | the past | — | — | meditate | 30 | push (rare)
//  H 19.32-20.34 the hall door slides: a young woman with a picnic basket, panting, smiles | she followed | to him | — | stand | 28 | static drift
//  I 20.34-21.97 her dusty sandals on the threshold; through the gate the carved 1000 | 1000 steps | — | — | — | 34 | crane up
//  J 21.97-22.66 she lifts the cloth: rice balls, two pairs of chopsticks | lunch | — | — | lift | 40 | —
//  K 22.66-25.58 young grandpa's ears go red, his hand rises; her smile dissolves into the ink face on grandpa's map; an old thumb lifts | the face | — | — | hand | 36 | arc
//  L 25.58-28.89 night, the abbot's room: Tofu hurries out bowing; the abbot calls Kirito in with one finger; he kneels; the scroll lifts; chalk 4:00 | the call | — | — | kneel | 28 | slide
//  M 28.89-30.76 the scroll unrolls across the floor, past his knees, out of the door, down the corridor | the length | — | -> | — | 24 | crane
//  N 30.76-33.34 insert (drawn): Day 33 ... Day 90: did not let go. | the list | — | — | — | — | slide
//  O 33.34-36.19 the abbot looks up over his round glasses: "A rascal does not blush like that." | the verdict | to K | — | — | 40 | slow arc
//  P 36.19-40.91 his blush tints the paper lamp pink; freeze 0.6 s: the sticker "1872 · DARWIN" | human | — | — | — | 36 | arc
//  Q 40.91-43.95 the last metre of the scroll: a field of tally bundles; odometer 4,800 | 4,800 | — | -> | — | 30 | track
//  R 43.95-46.80 the red seal at the end, he rolls it up in one move, nods at the door (Yuna's room); Kirito stares at the door | go | door | — | nod | 28 | slide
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
//#include characters/father_girlfriend.js
//#include sets/tartarus/kit.js
//#include sets/temple_hall.js
//#include sets/temple_gate.js
//#include sets/temple_dining.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c11.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C11, DUR = 46.8, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {}), LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LK = LIP('kirito'), LP = LIP('pip'), LA = LIP('abbot_sora');
const grade = compose417dof(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
const backE = (u, c = 1.9) => { u = sat(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const T_REW = 15.52, T_CAS = 16.1, T_SEPIA = 16.9, FREEZE = [36.4, 37.0], T_SEAL = 44.4, T_ROLL = 45.1;
// ---------------------------------------------------------------- sets
const TD = buildTempleDining(), TC = buildTempleCorridor(), HALL = buildTempleHall(), TG = buildTempleGate(), AR = buildAbbotRoom();
const SETS = { din: TD, cor: TC, hall: HALL, gate: TG, abbot: AR, plate: null };
// ---------------------------------------------------------------- cast
const SH = [['A', 0, 'din'], ['B', 1.25, 'cor'], ['C', 4.54, 'plate'], ['D', 5.96, 'cor'], ['E', 7.98, 'cor'], ['F', 13.42, 'cor'], ['G', 15.52, 'hall'], ['H', 19.32, 'hall'], ['I', 20.34, 'gate'], ['J', 21.97, 'hall'],
  ['K', 22.66, 'hall'], ['L', 25.58, 'abbot'], ['M', 28.89, 'abbot'], ['N', 30.76, 'plate'], ['O', 33.34, 'abbot'], ['P', 36.19, 'abbot'], ['Q', 40.91, 'abbot'], ['R', 43.95, 'abbot']];
function shotAt(t) { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; }
const KFACE = t => { const id = shotAt(t)[0], sp = LK.paramsAt(t);
  if (id === 'E') return { state: 'serious', open: 1, look: { brow: [.078, .02, .002] }, mouth: sp, ...kiritoSaccade417(t, 2) };
  if (id === 'D') return { state: 'sad', open: 1, look: { brow: [.07, -.02, .004], mouth: 'line', mw: .014 }, gaze: 0 };
  if (id === 'P' || id === 'O') return { state: 'surprised', open: 1, look: { brow: [.1, -.02, .012], mouth: 'line', mw: .012 } };
  if (id === 'R') return { state: 'serious', open: 1, look: { brow: [.09, -.01, .008], mouth: 'line', mw: .012 } };
  return { state: 'serious', open: 1, look: { brow: [.08, 0, .004] }, ...kiritoSaccade417(t, 6) }; };
const KR = kiritoOutfit417('KR', KFACE, { outfit: 'robe', legs: t => 'AELMOPQR'.includes(shotAt(t)[0]) ? 'cross' : 'stand' });
const YU = yuna417('YU', { home: [V3(), 0] });
const AB = abbotSora417('AB', { home: [V3(), 0] });
const TF = tofu417('TF'), PP = pip417('PP');
const MX = [3, 5, 8, 11, 14, 17].map((seed, i) => monkExtra417('MX' + i, seed));
const YG = monkExtra417('YG', 61, { style: { scale: 1.0, hx: .98, hy: .96, hz: 1.04, skull: 'egg', brow: 'thick', mouth0: 'line', glasses: null, lines: 0, slump: 0, age: .05, eyeR: .019, nose: 'tick', mole: null, earOut: .55, ear: .036, robe: '#8e9298', robeSeed: 661 } });
const YM = girlfriend417('YM', 5);
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const KS = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const cheek = e => ({ RH: [.13, -.265, 1.385], poleR: [-.2, -1, -.55], prR: -1.1, wfR: .15, cR: .3, ...e });
// props: the pumpkin with the ink face, Pip's tea, the basket + cloth + rice balls, beads, the abbot's long scroll (a floor strip), the seal
const pumpT = texCanvas(256, 256, (c, a, b) => { c.fillStyle = '#e8862a'; c.fillRect(0, 0, a, b); c.strokeStyle = 'rgba(120,50,0,.5)'; c.lineWidth = 5; for (let x = 20; x < a; x += 40) { c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 10, b / 2, x, b); c.stroke(); }
  c.strokeStyle = '#140c08'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(98, 110, 12, PI, 0); c.stroke(); c.beginPath(); c.arc(158, 110, 12, PI, 0); c.stroke(); c.beginPath(); c.arc(128, 150, 22, .2, PI - .2); c.stroke();
  c.beginPath(); c.moveTo(70, 70); c.quadraticCurveTo(128, 40, 186, 70); c.stroke(); c.beginPath(); c.moveTo(186, 70); c.quadraticCurveTo(220, 110, 214, 170); c.stroke(); });
const PUMP = new THREE.Group(); scene.add(PUMP); { const b = M(geo(...ellipGeo(.17, .17, .13, 28, 16)), cel417('#ffffff', '#8a3a08', '#d0701c', .4, pumpT), .006); b.position.z = .13; b.rotation.z = -PI / 2; PUMP.add(b);
  const st = M(new THREE.CylinderGeometry(.015, .02, .07, 8).rotateX(PI / 2), cel417('#5a6a2a', '#1a2408'), .003); st.position.z = .29; PUMP.add(st); }
const CUP = M(new THREE.CylinderGeometry(.04, .033, .07, 16).rotateX(PI / 2), cel417('#6a8a6a', '#1a2a1a', null, .6), .003);
const BASKET = new THREE.Group(); scene.add(BASKET); { const bm = cel417('#c8a060', '#5a3a14', '#9a7a40', .4, texCanvas(64, 64, (c, a, b) => { c.fillStyle = '#c8a060'; c.fillRect(0, 0, a, b); c.strokeStyle = 'rgba(80,50,10,.5)'; for (let i = 0; i < a; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, b); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(a, i); c.stroke(); } }));
  const bx = M(new RoundedBoxGeometry(.34, .22, .16, 3, .03), bm, .004); bx.position.z = .08; BASKET.add(bx); const hd = M(new THREE.TorusGeometry(.13, .01, 6, 20, PI), bm, .003); hd.rotation.x = PI / 2; hd.position.z = .16; BASKET.add(hd);
  BASKET.cloth = M(new THREE.BoxGeometry(.36, .24, .01), cel417('#e85a5a', '#6a1a1a', null, .3, texCanvas(64, 64, (c, a, b) => { c.fillStyle = '#e85a5a'; c.fillRect(0, 0, a, b); c.fillStyle = '#fff'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) c.fillRect(i * 8, j * 8, 8, 8); })), .002); BASKET.cloth.position.z = .165; BASKET.add(BASKET.cloth);
  BASKET.rice = []; for (let i = 0; i < 4; i++) { const r2 = M(new THREE.ConeGeometry(.04, .05, 3).rotateX(PI / 2), cel417('#fbfaf4', '#a8a49a'), .003); r2.position.set(-.1 + i * .065, 0, .16); const nori = new THREE.Mesh(new THREE.BoxGeometry(.03, .045, .02), cel417('#1a2a1a', '#050a05')); nori.position.set(0, 0, -.012); r2.add(nori); BASKET.add(r2); BASKET.rice.push(r2); } }
// the long scroll: a paper strip on the floor (unrolls along +X from the abbot's hands); canvas with brush lines then the tally field
const scrC = document.createElement('canvas'); scrC.width = 4096; scrC.height = 128; const scrT = new THREE.CanvasTexture(scrC); scrT.anisotropy = 4;
{ const c = scrC.getContext('2d'), r = rng(1104); c.fillStyle = '#f2e8cc'; c.fillRect(0, 0, 4096, 128); c.strokeStyle = '#1a1210'; c.lineCap = 'round';
  for (let x = 40; x < 2400; x += 30) { c.lineWidth = 3 + r() * 2; c.beginPath(); c.moveTo(x, 16 + r() * 6); c.quadraticCurveTo(x + 6, 64, x - 2, 100 + r() * 12); c.stroke(); }
  for (let x = 2440; x < 4000; x += 34) for (let row = 0; row < 3; row++) { const y = 18 + row * 36; c.lineWidth = 2.5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 5, y); c.lineTo(x + k * 5 + 1, y + 24); c.stroke(); } c.beginPath(); c.moveTo(x - 3, y + 20); c.lineTo(x + 22, y + 4); c.stroke(); }
  c.fillStyle = '#c02020'; c.beginPath(); c.arc(4040, 64, 32, 0, 7); c.fill(); c.strokeStyle = '#f2e8cc'; c.lineWidth = 5; c.beginPath(); c.arc(4040, 64, 18, 0, 5); c.stroke(); scrT.needsUpdate = true; }
const LQ = new THREE.PointLight(0xffe0b0, 0, 4.5, 1.4); scene.add(LQ);
const SCROLLM = cel417('#ffffff', '#9a8e70', null, 0, scrT); SCROLLM.side = THREE.DoubleSide;
const SCROLL = new THREE.Mesh(new THREE.PlaneGeometry(1, .3), SCROLLM); scene.add(SCROLL);
const ROLL = M(new THREE.CylinderGeometry(.03, .03, .32, 14), cel417('#f2e8cc', '#8a7a5a', null, .2), .003);
const SEAL = M(new THREE.CylinderGeometry(.03, .03, .06, 12).rotateX(PI / 2), cel417('#b02020', '#400808'), .002);
function setScroll(x0, len, y = 1.8, z = .052) { SCROLL.scale.set(Math.max(.01, len), 1, 1); SCROLL.position.set(x0 + len / 2, y, z); SCROLL.rotation.set(0, 0, 0); SCROLL.renderOrder = 2; scrT.repeat.set(Math.min(1, len / 8.1), 1); scrT.offset.set(0, 0); }
// ---------------------------------------------------------------- keys
const BOW = (k, e = {}) => KS({ lean: .55 * k, hp: .35 * k, LH: [.3 + .1 * k, .12, .55], RH: [.3 + .1 * k, -.12, .55], cL: .2, cR: .2, ...e });
KEYS.KR = [[0, KS({ RH: [.32, -.1, 1.05], cR: .7 })], [1.24, KS({ RH: [.32, -.1, 1.05], cR: .7 })],
  [1.25, KP()], [2.4, KP()], [2.75, KP({ lean: .3, hp: .3 }), 'io'], [3.2, KP(), 'io'], [3.8, KP({ hyw: .5 }), 'io'], [4.53, KP({ hyw: .4 })],
  [5.96, KP({ hp: .12 })], [6.5, KP(cheek({ hp: .15, hyw: .1 })), 'io'], [7.4, KP(cheek({ RH: [.135, -.262, 1.38], hp: .18 })), 'io'], [7.97, KP(cheek({ hp: .18 }))],
  [7.98, KS()], [8.6, BOW(1), 'io'], [9.2, KS(), 'io'], [9.6, KS({ hp: -.1, hyw: .3 }), 'snap'], [10.3, KS(), 'io'], [11.2, BOW(1), 'io'], [11.8, KS(), 'io'], [12.6, KS({ hp: -.12, RH: [.3, -.2, 1.25], cR: .1, puR: 1 }), 'snap'], [13.41, KS({ hp: -.05 })],
  [13.42, KS({ hyw: -.9, hp: .02 })], [14.0, KS({ hyw: -1.1, twist: -.2 }), 'snap'], [15.5, KS({ hyw: -1.1, twist: -.2 })],
  [25.58, KP({ hx: .6 })], [26.6, KP({ hx: 0 }), 'io'], [27.2, KS(), 'out'], [DUR, KS()],
];
KEYS.KR.push([28.89, KS({ hp: .1 })], [33.34, KS({ hp: -.05 })], [36.19, KS({ hp: .05 })], [43.95, KS({ hp: .02 })], [45.6, KS({ hyw: -.8, twist: -.1 }), 'io'], [DUR, KS({ hyw: -.85, twist: -.1 })]);
KEYS.KR.sort((a, b) => a[0] - b[0]);
// Yuna in the corridor: walks past (B), the blank bow; kneels at the far end of the table (A)
for (const [tt, p, e] of tkWalk(1.25, -.6, 6, .3, .26, { calm: 1 }, .19, .1)) (KEYS.YU = KEYS.YU || [[0, KP()]]).push([tt, p, e]);
KEYS.YU.push([2.75, KP({ hx: 1.2, lean: .25, hp: .25 }), 'io'], [3.2, KP({ hx: 1.2 }), 'io']); for (const [tt, p, e] of tkWalk(3.3, 1.2, 4, .3, .26, { calm: 1 }, .19, .1)) KEYS.YU.push([tt, p, e]);
KEYS.YU.push([DUR, KP({ hx: 2.4 })]); KEYS.YU.sort((a, b) => a[0] - b[0]);
// Pip: holds the tea in both hands (F)
KEYS.PP = [[0, KP({ RH: [.25, -.05, 1.0], LH: [.25, .05, 1.0], cR: .6, cL: .6, hp: .1 })], [DUR, KP({ RH: [.25, -.05, 1.0], LH: [.25, .05, 1.0], cR: .6, cL: .6, hp: .1 })]];
// Tofu hurries out bowing (L)
KEYS.TF = [[0, KP({ RH: [.3, -.12, 1.3], cR: .8 })]]; for (const [tt, p, e] of tkWalk(25.58, 0, 5, .3, .2, { lean: .3, hp: .2, RH: [.3, -.12, 1.3], cR: .8 }, .2, .1)) KEYS.TF.push([tt, p, e]);
// the abbot: beckons with one finger (L), holds the scroll (M), looks up over the glasses (O), the seal, the roll, the nod (R)
KEYS.AB = [[0, ABBOT_STAND()], [26.2, ABBOT_STAND({ RH: [.35, -.05, 1.15], cR: .3, ixR: 1 })], [26.4, ABBOT_STAND({ RH: [.32, -.05, 1.12], cR: .5, ixR: 1 }), 'io'], [26.6, ABBOT_STAND({ RH: [.35, -.05, 1.15], cR: .3, ixR: 1 }), 'io'], [26.8, ABBOT_STAND({ RH: [.32, -.05, 1.12], cR: .5, ixR: 1 }), 'io'],
  [27.6, ABBOT_STAND({ RH: [.3, -.1, 1.15], LH: [.3, .1, 1.15], cR: .7, cL: .7, hp: .1 }), 'io'], [28.89, ABBOT_STAND({ RH: [.32, -.12, 1.2], LH: [.32, .12, 1.2], cR: .7, cL: .7 })],
  [29.3, ABBOT_STAND({ RH: [.38, -.14, .9], LH: [.38, .14, .9], cR: .7, cL: .7, hp: .25 }), 'out'], [33.34, ABBOT_STAND({ RH: [.3, -.12, 1.0], LH: [.3, .12, 1.0], cR: .7, cL: .7, hp: .3 })],
  [33.8, ABBOT_STAND({ RH: [.3, -.12, 1.0], LH: [.3, .12, 1.0], cR: .7, cL: .7, hp: -.05 }), 'io'], [43.95, ABBOT_STAND({ RH: [.3, -.12, 1.0], LH: [.3, .12, 1.0], cR: .7, cL: .7, hp: .05 })],
  [T_SEAL, ABBOT_STAND({ RH: [.42, -.1, .75], cR: .8, hp: .3, lean: .25 }), 'out'], [T_SEAL + .12, ABBOT_STAND({ RH: [.42, -.1, .7], cR: .8, hp: .3, lean: .25 }), 'snap'], [T_ROLL, ABBOT_STAND({ RH: [.3, -.12, 1.0], LH: [.3, .12, 1.0], cR: .7, cL: .7 }), 'back'],
  [45.7, ABBOT_STAND({ hp: .25, hyw: .5 }), 'io'], [46.0, ABBOT_STAND({ hp: 0, hyw: .5 }), 'io'], [DUR, ABBOT_STAND({ hyw: .5 })]];
// young grandpa meditates (seated, hands in the lap), the hand rises toward the cheek (K)
KEYS.YG = [[0, P({ ...MONK_SIT })], [23.0, P({ ...MONK_SIT })], [23.6, P({ ...MONK_SIT, RH: [.18, -.2, 1.25], cR: .4 }), 'io'], [DUR, P({ ...MONK_SIT, RH: [.18, -.2, 1.28], cR: .4 })]];
// young grandma: arrives panting with the basket, smiles; lifts the cloth (J)
KEYS.YM = [[0, KP({ RH: [.15, -.3, .78], cR: .9, LH: [.1, .25, .8] })], [19.32, KP({ RH: [.15, -.3, .78], cR: .9, hp: .15, lean: .1 })], [19.8, KP({ RH: [.15, -.3, .78], cR: .9, hp: 0 }), 'io'],
  [21.97, KP({ RH: [.32, -.12, .82], LH: [.3, .12, .86], cR: .9, cL: .4, lean: .2, hp: .2 })], [22.4, KP({ RH: [.32, -.12, .82], LH: [.35, .3, 1.05], cR: .9, cL: .4, lean: .2, hp: .2 }), 'out'], [DUR, KP({ RH: [.15, -.3, .78], cR: .9 })]];
for (const [i, a] of MX.entries()) KEYS[a.id] = [[0, P({ ...MONK_SIT, RH: [.3, -.1, 1.0], cR: .7 })]];
YM.faceAt = t => ({ open: 1, look: { mouth: 'curve', mc: .02, mw: .03, brow: [.078, -.01, .008] } });
// ---------------------------------------------------------------- blocking
const placeA = (a, x, y, yaw) => { HOME[a.id] = [V3(x / a.root.scale.x, y / a.root.scale.y, 0), yaw]; a.root.position.set(0, 0, 0); };
const placeKO = (x, y, yaw) => { KR.root.position.set(x, y, 0); HOME.KR[1] = yaw; };
function block(id, t) {
  for (const a of [...MX, TF, PP, AB, YG, YU]) placeA(a, 300, 300, 0); placeKO(300, 300, 0); HOME.YM = [V3(300, 300, 0), 0];
  if (id === 'A') { placeKO(1.5, 1.72, PI / 2); placeA(YU, 6.5, 3.08, -PI / 2); YU.kneel = [[0, yunaSeiza()]];
    const flick = Math.floor(t * 9); MX.forEach((a, i) => { if ((flick + i * 3) % 4 < 2) placeA(a, 2.5 + i * .8, i % 2 ? 3.08 : 1.72, i % 2 ? -PI / 2 : PI / 2); }); }
  else YU.kneel = null;
  if (id === 'B') { placeKO(5.2, .9, PI); placeA(YU, 3.0, 1.3, 0); }
  if (id === 'D') placeKO(5.4, 1.0, PI / 2 + .4);
  if (id === 'E' || id === 'F') { placeKO(4.4, 1.0, 0); if (id === 'F') placeA(PP, 5.4, 1.75, -PI / 2 - .3); }
  if ('GHJK'.includes(id)) { placeA(YG, 0, 0, 0); HOME.YM = [V3(-2.2 / YM.s, .25 / YM.s, 0), 0]; }
  if (id === 'I') HOME.YM = [V3(-.2 / YM.s, .2 / YM.s, 0), PI];
  if ('LMOPQR'.includes(id)) { placeA(AB, 1.2, 1.8, 0); if (id === 'L') { placeKO(3.4, 1.8, PI); placeA(TF, 2.4, 1.3, 0); } else placeKO(2.3, 1.8, PI); }
}
// ---------------------------------------------------------------- cameras (moving: arcs, slides, cranes; few close-ups)
function camAt(id, t, u, d) {
  const kh = () => KR.ch.o.head.getWorldPosition(V3()), ah = () => abbotHead(AB);
  const arc = (c, r, a0, a1, z, k) => { const a = lerp(a0, a1, k); return V3(c.x + r * Math.cos(a), c.y + r * Math.sin(a), z); };
  const K = ss(sat(u / d));
  let p, q, lens, dof;
  switch (id) {
    case 'A': p = V3(1.0 + 2.0 * K, .1, 1.7); q = V3(4.0 + .5 * K, 2.4, .6); lens = 24; break;
    case 'B': p = arc(V3(4.2, 1.0, 0), 2.4, -1.9, -1.3, 1.5, K); q = V3(4.2, 1.1, 1.2); lens = 28; break;
    case 'D': { const k0 = kh(); p = arc(k0, 1.0, 1.97 - .45, 1.97 - .2, k0.z - .05, K); q = k0.clone().add(V3(0, 0, -.12)); lens = 40; dof = { focus: 1.05, aperture: .03 }; break; }
    case 'E': p = V3(5.2, -.95 + .2 * K, 1.75 - .55 * K); q = V3(4.7, 1.0, .6); lens = 30; break;
    case 'F': p = V3(4.9 + .3 * K, -1.3, 1.3); q = V3(5.0, 1.4, .8); lens = 30; break;
    case 'G': { const k = eo((t - T_SEPIA) / 2.4); p = V3(1.6, 1.3 - .25 * k, 1.05); q = V3(0, 0, .8); lens = 30 + 4 * k; break; }
    case 'H': p = V3(1.3, 1.2, 1.25); q = V3(-1.2, .1, 1.0); lens = 28; break;
    case 'I': p = V3(.9, .35, .15 + .4 * K); q = V3(-.4, .2, .2 + .2 * K); lens = 34; break;
    case 'J': { const b = BASKET.position; p = b.clone().add(V3(.45, -.25, .35)); q = b.clone().add(V3(0, 0, .12)); lens = 40; dof = { focus: p.distanceTo(b), aperture: .04 }; break; }
    case 'K': { const yg = YG.o.head.getWorldPosition(V3()); p = arc(yg, 1.1, -.5, -.2, yg.z, K); q = yg.clone().lerp(YM.o.head.getWorldPosition(V3()), .3); lens = 36; dof = { focus: 1.1, aperture: .03 }; break; }
    case 'L': p = V3(3.0 - .3 * K, -.0, 1.6); q = V3(2.3, 1.8, .8); lens = 28; break;
    case 'M': p = V3(.55 + .3 * K, 1.45, 1.35 + .3 * K); q = V3(3.4 + 2.6 * K, 1.8, .05); lens = 24; break;
    case 'O': { const a2 = ah(); p = arc(a2, .95, -.6, -.35, a2.z + .05, K); q = a2.clone().add(V3(0, 0, -.04)); lens = 40; dof = { focus: .95, aperture: .03 }; break; }
    case 'P': { const k0 = kh(); p = arc(k0, 1.2, -1.2, -.85, k0.z + .02, K); q = k0.clone().add(V3(-.25, .35, -.1)); lens = 36; dof = { focus: 1.2, aperture: .02 }; break; }
    case 'Q': p = V3(5.6 + 3.0 * K, 1.3, .75); q = V3(6.3 + 3.0 * K, 1.8, .02); lens = 30; break;
    case 'R': p = V3(1.6 + .25 * K, .3, 1.3); q = V3(1.75, 1.8, .8); lens = 28; break;
    default: p = V3(0, -3, 1.5); q = V3(0, 0, 1); lens = 30;
  }
  return [p, q, lens, dof];
}
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  cache.clear();
  const t = T >= FREEZE[0] && T < FREEZE[1] ? FREEZE[0] : T;
  const [id, t0, setName] = shotAt(t), u = t - t0, d = (SH[SH.findIndex(s => s[0] === id) + 1] || [0, DUR])[1] - t0, set = SETS[setName];
  for (const s of [TD, TC, HALL, TG, AR]) s.show(s === set);
  if (set) { set.env(); set.live(t); } else { scene.background = hex('#120e0a'); }
  if (set === TG) { TG.door(1, 1); TG.crow('hide', t); }
  if (set === AR) AR.tint(id === 'P' ? eo((t - 36.6) / .8) : id === 'Q' || id === 'R' ? .5 : 0);
  block(id, t);
  for (const a of [...MX, TF, PP, AB, YG, YU]) a.root.visible = HOME[a.id][0].x < 100;
  KR.show(KR.root.position.x < 100); YM.root.visible = HOME.YM[0].x < 100 && !!set;
  for (const a of [...MX, TF, PP, YG]) { a.seated = a === YG || MX.includes(a); a.eyes = a === YG ? (id === 'K' ? 'open' : 'shut') : 'open'; a.mouth = null; a.hops = []; }
  PP.seated = false; TF.seated = false; PP.mouth = LP.stateAt(t) === 'OPEN_WIDE' || LP.stateAt(t) === 'HALF_OPEN' ? 'o' : null; PP.teeth = PP.mouth === 'o';
  YU.face = id === 'B' ? 'half, level, dash' : 'normal, level, dash'; YU.live = {};
  { const st = LA.stateAt(t); AB.open = st === 'OPEN_WIDE' ? 1 : st === 'HALF_OPEN' ? .5 : 0; AB.mouth = AB.open > 0 ? 'talk' : (id === 'R' && t > 45.6 ? 'smile' : null); }
  AB.eyes = id === 'O' && t > 33.8 ? 'peek' : 'calm'; AB.scroll = false; AB.writing = 0; AB.glint = id === 'O' && win(t, 33.8, 34.3) ? 1 : 0;
  SceneCollision.beat = { disableSeparation: true };
  if (KR.root.visible) KR.draw(t);
  if (YM.root.visible) YM.poseVisual(rig('YM', t), t);
  for (const a of [...MX, TF, PP, AB, YG, YU]) if (a.root.visible) tkPose(a, t);
  tofuProps417(TF); pipTeeth417(PP);
  // props
  PUMP.visible = 'EF'.includes(id); PUMP.position.set(4.95, 1.0, .0); PUMP.rotation.z = PI;
  CUP.visible = id === 'F'; if (CUP.visible) { const a = PP.o.glR.getWorldPosition(V3()), b = PP.o.glL.getWorldPosition(V3()); CUP.position.copy(a.lerp(b, .5)).add(V3(0, 0, .03)); }
  BASKET.visible = 'HJK'.includes(id); if (BASKET.visible) { YM.o.glR.updateWorldMatrix(true, false); BASKET.position.copy(YM.o.glR.getWorldPosition(V3())).add(V3(0, 0, -.16)); BASKET.rotation.z = 0;
    const lift = id === 'J' ? eo((t - 22.05) / .35) : 0; BASKET.cloth.position.set(-.05 * lift, .1 * lift, .165 + .25 * lift); BASKET.cloth.rotation.x = -1.2 * lift; }
  // the scroll: lifted in his hands (L), unrolls along +X out of the door (M), lies there (N-Q), rolls up (R)
  const unroll = id === 'M' ? eo((t - 29.25) / 1.3) : 'NOPQ'.includes(id) ? 1 : id === 'R' ? 1 - eo((t - T_ROLL) / .3) : 0;
  SCROLL.visible = 'MNOPQR'.includes(id) && unroll > .01; if (SCROLL.visible) setScroll(1.45, .1 + 8.0 * unroll);
  ROLL.visible = 'LMOPQR'.includes(id); if (ROLL.visible) { if (id === 'L' || (id === 'R' && t > T_ROLL + .3)) { AB.o.glR.updateWorldMatrix(true, false); ROLL.position.copy(AB.o.glR.getWorldPosition(V3()).lerp(AB.o.glL.getWorldPosition(V3()), .5)); ROLL.rotation.set(0, 0, 0); }
    else { ROLL.position.set(1.45 + .1 + 8.0 * unroll, 1.8, .082); ROLL.rotation.set(0, 0, 0); } }
  SEAL.visible = id === 'R' && t > T_SEAL; if (SEAL.visible) { AB.o.glR.updateWorldMatrix(true, false); SEAL.position.copy(AB.o.glR.getWorldPosition(V3())); }
  // camera
  const [p, q, lens, dof] = camAt(id, t, u, d);
  LQ.intensity = 'MQ'.includes(id) ? 3.5 : 0; LQ.position.copy(q).add(V3(0, -.3, .9));
  look(p, q, lens); grade(T, 0, dof || null);
  // ---- 2D layer
  const caption = (txt) => { const bh = 54 * PXS; g.save(); g.fillStyle = 'rgba(12,12,18,.82)'; g.fillRect(0, 0, w, bh); g.fillStyle = '#fff'; g.font = `900 ${30 * PXS}px "ST Display", "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, bh / 2); g.restore(); };
  if (id === 'A') caption('DAY ' + (91 + Math.floor(u / 1.25 * 19)));
  if (id === 'B') caption('DAY ' + Math.round(110 + 90 * eo(u / 3.1)));
  if (id === 'B') { const k = u / 3.29; g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = k < .33 ? 'rgba(255,120,40,.35)' : k < .66 ? 'rgba(200,220,255,.45)' : 'rgba(255,170,210,.4)'; g.fillRect(0, 0, w, h); g.restore();
    if (k > .33 && k < .66) { const r = rng(Math.floor(T * 15)); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 80; i++) { g.beginPath(); g.arc(r() * w, ((r() * h) + T * 60 * PXS) % h, (1.5 + r() * 2.5) * PXS, 0, 7); g.fill(); } }
    if (k >= .66) { const r = rng(Math.floor(T * 15) + 9); g.fillStyle = 'rgba(255,190,215,.9)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(r() * w, ((r() * h) + T * 40 * PXS) % h, 4 * PXS, 2.5 * PXS, r() * 3, 0, 7); g.fill(); } } }
  if (id === 'C') {   // the chalk bar chart on his wall: slaps per day, the bars shrink, his hand draws each shorter bar
    g.save(); g.fillStyle = '#25302a'; g.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(255,255,255,${r() * .04})`; g.fillRect(r() * w, r() * h, 2, 2); }
    const n = Math.floor(3 + 14 * sat(u / 1.2)), x0 = w * .1, y0 = h * .82; for (let i = 0; i < n; i++) { const hh = h * .6 * Math.pow(.84, i) + h * .02, bw = w * .04, x = x0 + i * w * .048; g.strokeStyle = 'rgba(244,242,232,.9)'; g.lineWidth = 4 * PXS; g.strokeRect(x, y0 - hh, bw, hh); g.fillStyle = 'rgba(244,242,232,.25)'; g.fillRect(x, y0 - hh, bw, hh); }
    g.strokeStyle = 'rgba(244,242,232,.9)'; g.lineWidth = 5 * PXS; g.beginPath(); g.moveTo(x0 - 20 * PXS, h * .12); g.lineTo(x0 - 20 * PXS, y0); g.lineTo(w * .92, y0); g.stroke(); g.restore();
    ST.chalkWrite('SLAPS / DAY', w * .5, h * .1, 40 * PXS, 1, { seed: 4 });
    const hx = x0 + n * w * .048, hy = y0 - (h * .6 * Math.pow(.84, n) + h * .02); g.save(); g.fillStyle = '#121014'; g.beginPath(); g.ellipse(hx + 30 * PXS, hy + 40 * PXS, 34 * PXS, 46 * PXS, -.5, 0, 7); g.fill(); g.fillStyle = '#6a48b0'; g.fillRect(hx + 30 * PXS, hy + 70 * PXS, 60 * PXS, h); g.restore(); }
  if ('DE'.includes(id)) { const hw = KR.ch.o.head.getWorldPosition(V3()).add(V3(0, 0, R_HEAD + .2)), tg = S2(hw), tgR = S2(hw.clone().add(V3(0, .17, 0))), px = Math.abs(tgR[0] - tg[0]) * 2; if (tg[2] < 1) ST.pillTag(tg[0], tg[1], Math.max(.4, px / (220 * PXS)), 'VOW · DAY 9', 0, t); }
  if (id === 'L') { const s = S2(V3(3.55, 1.3, 1.9)); if (s[2] < 1) ST.chalkWrite('4:00', s[0], s[1], 46 * PXS, sat((t - 25.8) / .25), { seed: 2 }); }
  // fifty years earlier: VHS rewind 0.6 s, the cassette, then sepia over G-K
  if (id === 'G' && T < T_SEPIA) { ST.rewind(T - T_REW, 1); if (T > T_CAS) ST.cassette(T - T_CAS, 1, { label: 'FIFTY YEARS\nEARLIER' }); }
  if ('GHIJK'.includes(id) && T >= T_SEPIA) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e8c898'; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over'; const v = g.createRadialGradient(w / 2, h / 2, h * .35, w / 2, h / 2, w * .7); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,.55)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
    const r = rng(Math.floor(T * 15)); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(40,20,0,${r() * .12})`; g.fillRect(r() * w, r() * h, 2, 2); } g.restore(); }
  if (id === 'K' && t > 23.0) { const hd = YG.o.head; for (const sd of [-1, 1]) { const e = S2(hd.localToWorld(V3(-.02, sd * .21, .0))); g.save(); g.globalCompositeOperation = 'lighter'; const gg = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], 28 * PXS); gg.addColorStop(0, `rgba(255,60,60,${.8 * sat((t - 23) / .4)})`); gg.addColorStop(1, 'rgba(255,60,60,0)'); g.fillStyle = gg; g.fillRect(e[0] - 40 * PXS, e[1] - 40 * PXS, 80 * PXS, 80 * PXS); g.restore(); } }
  if (id === 'K' && t > 24.3) {   // match-dissolve to the tiny ink face on grandpa's hand-drawn map, an old thumb lifts off it
    const k = sat((t - 24.3) / .4); g.save(); g.globalAlpha = k; g.fillStyle = '#efe0bc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a1a'; g.lineWidth = 3 * PXS; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, h * (.15 + i * .14)); g.bezierCurveTo(w * .3, h * (.1 + i * .15), w * .6, h * (.25 + i * .12), w, h * (.18 + i * .14)); g.stroke(); }
    const cx = w * .5, cy = h * .48, s = 1.6 * PXS; g.lineWidth = 4 * PXS; g.strokeStyle = '#1a120c'; g.beginPath(); g.ellipse(cx, cy, 40 * s, 46 * s, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(cx - 15 * s, cy - 2 * s, 8 * s, PI, 0); g.stroke(); g.beginPath(); g.arc(cx + 15 * s, cy - 2 * s, 8 * s, PI, 0); g.stroke(); g.beginPath(); g.arc(cx, cy + 16 * s, 12 * s, .2, PI - .2); g.stroke();
    g.beginPath(); g.moveTo(cx + 30 * s, cy - 36 * s); g.quadraticCurveTo(cx + 70 * s, cy - 30 * s, cx + 60 * s, cy + 20 * s); g.stroke();
    const lift = eo((t - 24.9) / .5); g.fillStyle = '#2a1e1a'; g.beginPath(); g.ellipse(cx + 20 * s + 60 * s * lift, cy + 10 * s + 120 * s * lift, 46 * s, 58 * s, -.6, 0, 7); g.fill(); g.restore(); }
  if (id === 'N') {   // the list: neat brush lines, readable
    g.save(); g.fillStyle = '#f2e8cc'; g.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(120,90,40,${r() * .07})`; g.fillRect(r() * w, r() * h, 2, 2); }
    g.fillStyle = '#1a1210'; g.font = `600 ${40 * PXS}px Georgia, serif`; g.textAlign = 'left'; const L = ['Day 33: carried her water.', 'Day 36: fixed her sandal.', 'Day 38: mopped the floor so she would not slip.', 'Day 90: did not let go.'];
    L.forEach((l, i) => { const k = sat((t - 30.9 - i * .5) / .35); g.save(); g.beginPath(); g.rect(w * .1, h * (.22 + i * .16) - 50 * PXS, w * .85 * k, 80 * PXS); g.clip(); g.fillText(l, w * .1, h * (.22 + i * .16)); g.restore(); }); g.restore(); }
  if (id === 'P' && T >= FREEZE[0]) {   // the sticker fact slaps on (freeze 0.6 s)
    const age = T - FREEZE[0], k = backE(age / .18, 2.6); g.save(); g.translate(w * .7, h * .22); g.rotate(-.06); g.scale(k, k); const W = 420 * PXS, H = 100 * PXS; g.fillStyle = '#ff8fb8'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 22 * PXS); g.fill();
    g.lineWidth = 5 * PXS; g.strokeStyle = '#fff'; g.beginPath(); g.roundRect(-W / 2 + 7 * PXS, -H / 2 + 7 * PXS, W - 14 * PXS, H - 14 * PXS, 16 * PXS); g.stroke(); g.fillStyle = '#2a0a1e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${40 * PXS}px "ST Display", "Arial Black", sans-serif`; g.fillText('1872 · DARWIN', 0, 2 * PXS); g.restore(); }
  if ('OP'.includes(id)) { const hd = KR.ch.o.head, cL = S2(hd.localToWorld(proj(.105, -.055, .01).clone())), cR = S2(hd.localToWorld(proj(-.105, -.055, .01).clone())), hc = S2(hd.getWorldPosition(V3())), top = S2(hd.getWorldPosition(V3()).add(V3(0, 0, R_HEAD)));
    const sc = Math.hypot(top[0] - hc[0], top[1] - hc[1]) / 100; ST.blushGlow(cL, cR, 26 * sc, id === 'P' ? 1.5 : 1.0); }
  if (id === 'Q') { const op = S2(V3(8.6 + 3.0 * eo(u / 3), 1.55, .05)); ST.odometer(Math.min(w * .85, op[0]), h * .2, 4800, sat((T - 41.4) / 2.2), .7); }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
