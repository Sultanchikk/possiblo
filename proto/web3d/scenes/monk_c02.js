// monk_c02: chunk 2 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c02.yml, 48.8 s): the father, the rule,
// the departure, grandpa, the ramen shop. Lead (Opus). Voice clock: scenes/data/sync_monk_crush_c02.js. The shot table's narration prelaps its
// pictures by 1.4-2.0 s (negative `at`), so the cuts here follow the VOICE: each picture lands on its sentence and its key word.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | planted | key pose | lens | next match)
//  A  0.00- 1.25 flat wide out of the VHS: kid at the table, father combing at the mirror | father | kid left, father right | both | comb flicks | 24 mm | the mirror
//  B  1.25- 1.62 mirror: finger guns at his reflection | his face in the glass | — | father | finger guns | 45 mm | chains (round shapes)
//  C  1.62- 2.90 insert: three gold chains swing and clink on "three" | chains | — | — | chest | 55 mm tilt | the wardrobe doors
//  D  2.90- 4.45 the wardrobe flung open: nine shirts slide past on "nine" | shirts | slide left | — | arms out | 35 mm pan | his spin
//  E  4.45- 5.54 he spins to camera and raises ONE finger on "one" | the finger | — | father | finger up | 40 mm | the table
//  F  5.54- 8.38 father beside the kid, presents the window "kingdom" (lip-sync) | the hand sweep | kid follows the hand | father right | arm round the kid | 30 mm push-in | finger
//  G  8.38-10.34 "One is not enough": the finger wags in the foreground, rack focus to the kid, the spoon stops | finger, then kid | — | — | wag | 60 mm | the door
//  H 10.34-10.95 the door opens on five women with cakes, the father's game-show arms | the row | kid fg left | — | arms out | 24 mm | the kid
//  I 10.95-11.62 the kid counts on his fingers to FIVE ("five") | his hand | to lens | kid | five fingers | 40 mm | his profile
//  J 11.62-12.74 one slow nod, the spoon bobs ("nod") | profile on the lamp | — | kid | nod | 50 mm | the table top
//  K 12.74-14.40 five cakes land around his bowl plonk x5, a fork stabs upright | cakes | — | — | — | 35 mm | his eyes
//  L 14.40-16.24 his eyes sparkle over the table edge; the father leans into frame | eyes | up | — | — | 45 mm | the father kneeling
//  M 16.24-18.80 "Lesson two. The wink." smooth wink + sparkle, the kid's two-eyed crumple | faces | — | father right | kneel | 35 mm | the mirror
//  N 18.80-20.35 a week at the mirror on the stool, seven calendar sheets fall, day/night flicker | the calendar | — | kid | tries | 32 mm | his face
//  O 20.35-22.62 ECU: both eyes shut, nose wrinkles, cheeks puff, both pop open | eyes | to lens | — | — | 50 mm push-in | night
//  P 22.62-24.78 night hallway: suitcase, comb, sunglasses; he ruffles the kid's head (lip-sync) | the comb hand | father faces the kid | — | — | 26 mm | the doorway
//  Q 24.78-27.78 doorway backlit red: shades down, finger guns, spin, walks out; the comb drops on the shelf | the comb falling | exits away | father | spin | 30 mm | the shelf
//  R 27.78-30.68 insert: comb (missing tooth) + sticky note; a small hand takes the note, leaves the comb | the note | — | — | — | 50 mm | the window
//  S 30.68-33.36 at the window in the rain, palm on the glass: "Dad, I'll be just like you." | tail lights | away | kid | palm | 40 mm | grandpa's door
//  T 33.36-35.45 grandpa slides the paper door; the kid with a backpack holds up the note; grandpa takes his hand | the hand | — | — | bend | 28 mm | the table
//  U 35.45-36.95 time-lapse: the boy grows 5-9-14-19, the comb in the half-open drawer, grandpa passes twice | the growth | — | — | sit | 32 mm | the doorframe
//  V 36.95-37.97 the height marks: fourteen pencil lines, grandpa draws the last one with the scissors' tip ("fourteen") | marks | — | — | upright | 34 mm | the TV
//  W 37.97-39.49 "Exactly backwards.": Kirito switches the drama off and turns the bonsai to the wall; grandpa's brows rise | the switch | — | — | reach | 30 mm | the comb diagonal
//  X 39.49-40.30 match cut: the brush at the comb's diagonal; Kirito scrubs the bowl mountain in apron + cap, steam | brush | — | — | scrub | 32 mm | the postcard
//  Y 40.30-41.44 insert: the postcard (father + five women waving) on "many" | the card | — | — | — | 40 mm | his finger
//  Z 41.44-42.86 he flips the card face to the tiles, wipes a clean square with his sleeve | the square | — | — | wipe | 38 mm | the tile
//  a 42.86-43.75 insert: MANY written and struck | word | — | — | — | 40 mm | same framing
//  b 43.75-45.25 insert: ONE written and struck | word | — | — | — | 40 mm | same framing
//  c 45.25-48.80 NONE written and circled, snap out: he nods once, cap straight, brush back; the chef shrugs | his rule | — | — | nod | 40 -> 30 mm | c03
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/earthkit417.js
//#include characters/father.js
//#include characters/grandpa.js
//#include characters/chef.js
//#include characters/father_girlfriend.js
//#include sets/tartarus/kit.js
//#include sets/childhood_flat.js
//#include sets/grandpa_house.js
//#include sets/ramen_shop.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c02.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C02, DUR = 48.8, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {});
const LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LF = LIP('father'), LKl = LIP('little_kirito');
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
// ---------------------------------------------------------------- sets
const FLAT = buildChildhoodFlat(), GH = buildGrandpaHouse(), RS = buildRamenShop();
// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
// little Kirito (5): kid hoodie, big head; sits on the booster (seat top z .61 world = 1.22 local at scale .5)
const kidFaceT = t => {
  const sp = LKl.paramsAt(t), crumple = win(t, 18.3, 18.8) || win(t, 19.0, 20.3) && Math.sin(t * 9) > 0 || win(t, 20.6, 21.9);
  if (crumple) return { state: 'serious', open: 0, look: { brow: [.08, .05, -.01], mouth: 'wavy', mw: .028 } };
  if (win(t, 14.4, 16.24)) return { state: 'surprised', open: 1, gaze: 0, gazeY: .3, look: { mouth: 'o', mw: .012, mh: .014 } };
  if (win(t, 21.9, 22.6)) return { state: 'surprised', open: 1, look: { brow: [.1, -.02, .012] } };
  if (win(t, 30.68, 33.36)) return { state: 'sad', open: 1, ...kiritoSaccade417(t, 4), mouth: sp };
  return { state: 'serious', open: 1, ...kiritoSaccade417(t, 2), look: { mouth: 'line', mw: .02 } };
};
const LK = kiritoOutfit417('LK', kidFaceT, { outfit: 'hoodie', kid: true });
const teenFace = t => ({ state: 'serious', open: 1, ...kiritoSaccade417(t, 5) });
const K9 = kiritoOutfit417('K9', teenFace, { outfit: 'hoodie', kid: true, legs: () => 'cross' }), K14 = kiritoOutfit417('K14', teenFace, { outfit: 'hoodie', kid: true, legs: () => 'cross' });
K9.root.scale.setScalar(.66); K14.root.scale.setScalar(.84);
const KH = kiritoOutfit417('KH', teenFace, { outfit: 'hoodie', legs: t => t < 36.95 ? 'cross' : 'stand' });
const KA = kiritoOutfit417('KA', t => win(t, 47.6, 48.0) ? { state: 'serious', open: 0 } : { state: 'serious', open: 1, ...kiritoSaccade417(t, 7) }, { outfit: 'ramen_apron' });
const FA = father417('FA'), GP = grandpa417('GP'), CF = chef417('CF'), GF = [0, 1, 2, 3, 4].map(i => girlfriend417('G' + i, i));
const EKS = [FA, GP, CF, ...GF];
const placeEK = (ch, x, y, yaw) => { HOME[ch.who] = [V3(x / ch.s, y / ch.s, 0), yaw]; };
const placeKO = (K, x, y, yaw) => { K.root.position.set(x, y, 0); HOME[K.id][1] = yaw; };
// faces of the EK cast: shot-table expressions + lip-sync
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: .014, brow: [.078, 0, .006], ...extra } });
FA.faceAt = t => { const sp = LF.paramsAt(t); if (sp) return { open: 1, look: { brow: [.078, -.015, .006] }, mouth: sp };
  if (win(t, 10.34, 10.95) || win(t, 1.25, 1.62)) return look2('curve', { mc: .02, mw: .036 });
  return look2('smirk', { brow: [.078, win(t, 8.38, 10.34) ? .02 : -.012, .006] }); };
GP.faceAt = t => win(t, 38.6, 39.49) ? look2('o', { mw: .012, mh: .014 }) : look2('curve', { mc: .018, mw: .028 });
CF.faceAt = t => t > 47.9 ? look2('smirk', { brow: [.078, -.025, .006] }) : look2('curve', { mc: -.008, brow: [.078, .03, 0] });
GF.forEach(g => g.faceAt = t => look2('curve', { mc: .022, mw: .028, brow: [.078, -.008, .008] }));
// ---------------------------------------------------------------- props: the comb (anchor 8), the sticky note, the suitcase, the brush, the backpack
function makeComb() { const g = new THREE.Group(); scene.add(g); const combM = cel417('#141218', '#040306', null, .6), goldM = cel417('#e0b048', '#6a4a10', null, 1.2);
  const sp = M(new THREE.BoxGeometry(.16, .012, .008), goldM, .002); g.add(sp); const tl = M(new THREE.BoxGeometry(.1, .006, .005), combM, .002); tl.position.x = -.13; g.add(tl);
  for (let i = 0; i < 16; i++) { if (i === 13) continue; const tt = new THREE.Mesh(new THREE.BoxGeometry(.004, .03, .004), combM); tt.position.set(-.07 + i * .0095, .02, 0); g.add(tt); } return g; }
const COMB = makeComb(), FCOMB = makeComb();   // COMB: the one that falls on the shelf; FCOMB: in the father's hand
const noteT = texCanvas(128, 96, (c, w2, h2) => { c.fillStyle = '#ffe860'; c.fillRect(0, 0, w2, h2); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, w2, 10);
  c.fillStyle = '#1a1a40'; c.font = 'bold 15px sans-serif'; c.save(); c.translate(8, 40); c.rotate(-.05); c.fillText('GRANDPA', 0, 0); c.fillText('04-2271-0386', 0, 26); c.restore(); });
const NOTE = new THREE.Mesh(new THREE.PlaneGeometry(.1, .075), cel417('#ffffff', '#9a9a60', null, 0, noteT)); NOTE.material.side = THREE.DoubleSide; scene.add(NOTE);
const SUIT = new THREE.Group(); scene.add(SUIT); { const b = M(new RoundedBoxGeometry(.5, .16, .38, 3, .03), cel417('#c8a060', '#5a3a10', '#9a7a40', .5), .004); b.position.z = -.22; SUIT.add(b);
  const hd = M(new THREE.TorusGeometry(.05, .012, 6, 14, PI), cel417('#2a1a10', '#0a0604'), .003); hd.rotation.x = PI / 2; SUIT.add(hd);
  for (const sd of [-1, 1]) { const st = M(new THREE.BoxGeometry(.02, .165, .38), cel417('#6a3a1a', '#2a1006'), .002); st.position.set(sd * .14, 0, -.22); SUIT.add(st); } }
const BRUSH = new THREE.Group(); scene.add(BRUSH); { const hnd = M(new RoundedBoxGeometry(.16, .035, .03, 2, .01), cel417('#c89050', '#5a3410', null, .5), .003); BRUSH.add(hnd);
  for (let i = 0; i < 14; i++) { const br = new THREE.Mesh(new THREE.BoxGeometry(.006, .03, .006), cel417('#f0e0a0', '#8a7a40')); br.position.set(-.065 + i * .01, .028, 0); BRUSH.add(br); } }
const PACK = M(new RoundedBoxGeometry(.18, .1, .2, 3, .04), cel417('#3a8ad0', '#10284a', null, .5), .003);
// ---------------------------------------------------------------- keys (pose to pose on the chunk clock; eases, snaps on the accents, never linear mush)
// the kid at the table: hips on the booster, legs dangle; spoon hand to the mouth
const KSIT = (e = {}) => KP({ hz: 1.26, lean: .05, LF: [.32, .16], RF: [.32, -.16], LFz: .62, RFz: .62, stepH: 0, LH: [.36, .2, 1.42], RH: [.3, -.05, 2.02], cR: .75, cL: .3, poleR: [.2, -1, -.4], ...e });
const KSPOON = KSIT(), KDOWN = KSIT({ RH: [.42, -.08, 1.6] }), KFIVE = KSIT({ RH: [.5, -.25, 2.05], cR: 0, prR: -1.3, hp: -.05 });
KEYS.LK = [[0, KSPOON], [5.54, KSPOON], [6.4, KSIT({ hyw: .5 }), 'io'], [7.4, KSIT({ hyw: .9, hp: -.08 }), 'io'], [8.2, KSIT({ hyw: .2 }), 'io'],
  [9.1, KSIT({ RH: [.36, -.06, 1.8] }), 'out'], [9.6, KSIT({ RH: [.361, -.06, 1.801] })],   // the spoon stops halfway
  [10.34, KSIT({ RH: [.36, -.06, 1.8], hyw: .6 })], [10.95, KFIVE, 'out'], [11.62, KFIVE], [11.9, KSIT({ hp: .3 }), 'io'], [12.3, KSIT({ hp: -.05 }), 'back'], [12.74, KSPOON],
  [14.4, KSIT({ hp: -.12, lean: .2 })], [16.24, KSIT({ hp: -.05, hyw: .3 })], [18.3, KSIT({ hp: .08, shrug: .3 }), 'snap'], [18.79, KSIT()],
  // N: on the stool at the mirror (standing on it), a week of tries
  [18.8, KP({ hz: 1.83, LF: [.085, .114], RF: [-.085, -.114], LFz: .88, RFz: .88, stepH: 0 })], [20.34, KP({ hz: 1.83, LF: [.085, .114], RF: [-.085, -.114], LFz: .88, RFz: .88, stepH: 0, hp: .1 })],
  // O: ECU (seated at the table again for continuity of height) | P, Q, R: standing in the hallway at night | S: at the window
  [20.35, KSIT({ hp: .05 })], [22.62, KP({ hp: -.25 })], [23.4, KP({ hp: -.3, shrug: .2 }), 'snap'], [24.2, KP({ hp: -.28 })], [27.78, KP({ hp: -.1 })],
  [28.9, KP({ RH: [.32, -.12, .62], lean: .2, hp: -.2, cR: .6 }), 'out'], [29.6, KP({ RH: [.2, -.15, .95], cR: .8 }), 'io'], [30.68, KP({ LH: [.26, .1, 1.62], cL: .1, puL: 0, prL: -1.2, hp: .05 })],
  [33.35, KP({ LH: [.26, .1, 1.62], cL: .1, prL: -1.2, hp: .08 })],
  // T: outside the paper door, the note held up, then his hand in grandpa's
  [33.36, KP({ RH: [.25, -.12, 1.55], cR: .6, hp: .25 })], [34.3, KP({ RH: [.25, -.12, 1.55], cR: .6, hp: .3 })], [34.9, KP({ LH: [.35, .1, 1.05], cL: .5, hp: .3 }), 'io'], [35.44, KP({ LH: [.35, .1, 1.05], cL: .5, hp: .28 })],
  [35.45, KP({ hz: .25, LF: [.25, .2], RF: [.25, -.2], stepH: 0 })], [DUR, KP({ hz: .25 })]];
// the father: mirror strut, finger guns, chains, wardrobe, one finger, kingdom sweep, wag, game-show arms, kneel + wink, hallway, the spin and exit
const FST = (e = {}) => KP({ hz: .92, lean: -.04, hp: .05, ...e });
const COMBUP = FST({ RH: [.12, -.12, 1.62], cR: .8, LH: [.1, .2, .9], cL: .3, hp: -.05 }), COMBDN = FST({ RH: [.16, -.14, 1.48], cR: .8, hp: .08 });
const GUNS = FST({ RH: [.5, -.12, 1.3], LH: [.5, .12, 1.3], cR: .85, cL: .85, ixR: 1, ixL: 1, lean: -.08 });
KEYS.FA = [[0, COMBUP], [.35, COMBDN, 'out'], [.6, COMBUP, 'back'], [.9, COMBDN, 'out'], [1.25, GUNS, 'snap'], [1.62, FST({ hp: .1 })], [2.6, FST({ twist: .3, lean: .05 }), 'io'],
  [2.9, FST({ RH: [.55, -.45, 1.25], LH: [.55, .45, 1.25], cR: .2, cL: .2, lean: .1 }), 'snap'], [4.2, FST({ RH: [.4, -.5, 1.05], LH: [.4, .5, 1.05], cR: .2, cL: .2 })],
  [4.45, FST({ RH: [.25, -.08, 1.65], cR: .85, ixR: 1, hp: -.04, yaw: 0 }), 'back'], [5.53, FST({ RH: [.25, -.08, 1.66], cR: .85, ixR: 1 })],
  [5.54, FST({ lean: .2, LH: [.25, .35, .95], cL: .4, RH: [.45, -.2, 1.25], cR: .1, puR: 1 })], [6.6, FST({ lean: .15, LH: [.25, .35, .95], cL: .4, RH: [.55, -.55, 1.4], cR: .05, puR: 1, hyw: -.5 }), 'io'],
  [8.0, FST({ lean: .15, LH: [.25, .35, .95], cL: .4, RH: [.5, .2, 1.35], cR: .05, puR: 1, hyw: .2 }), 'io'],
  [8.38, FST({ RH: [.35, -.05, 1.55], cR: .85, ixR: 1 })], [8.9, FST({ RH: [.35, .02, 1.55], cR: .85, ixR: 1 }), 'io'], [9.3, FST({ RH: [.35, -.12, 1.55], cR: .85, ixR: 1 }), 'io'], [9.7, FST({ RH: [.35, .02, 1.55], cR: .85, ixR: 1 }), 'io'], [10.33, FST({ RH: [.35, -.05, 1.55], cR: .85, ixR: 1 })],
  [10.34, FST({ RH: [.1, -.7, 1.35], LH: [.1, .7, 1.35], cR: 0, cL: 0, puR: 1, puL: 1, lean: -.12 })], [10.95, FST({ RH: [.1, -.72, 1.4], LH: [.1, .72, 1.4], cR: 0, cL: 0, puR: 1, puL: 1, lean: -.14 })],
  [14.4, FST({ lean: .35, hp: .1 })], [16.24, FST({ hz: .48, lean: .25, LF: [.25, .15], RF: [-.2, -.15], stepH: 0, RH: [.4, -.2, .75], LH: [.3, .25, .55] })], [17.9, FST({ hz: .48, lean: .25, LF: [.25, .15], RF: [-.2, -.15], stepH: 0, RH: [.35, -.2, 1.0], LH: [.3, .25, .55], hr: .12 }), 'io'],
  [18.79, FST({ hz: .48, lean: .25, LF: [.25, .15], RF: [-.2, -.15], stepH: 0, RH: [.35, -.2, .9], LH: [.3, .25, .55] })],
  [22.62, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.3, .2, 1.05], cL: .4 })], [23.6, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.45, .1, .95], cL: .2, lean: .25, hp: .2 }), 'io'], [24.3, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.3, .2, 1.05], cL: .4 }), 'io'],
  [24.78, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.2, .14, 1.62], cL: .6 })], [25.3, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.5, .12, 1.3], cL: .85, ixL: 1 }), 'snap'], [26.4, FST({ RH: [.12, -.25, .75], cR: .9, LH: [.5, .12, 1.3], cL: .85, ixL: 1 })],
  [26.9, FST({ yaw: PI, RH: [.12, -.25, .75], cR: .9, twist: .3 }), 'out'], [27.78, FST({ yaw: PI, hx: -1.2, RH: [.12, -.25, .75], cR: .9 }), 'in'], [DUR, FST({ yaw: PI, hx: -1.2 })]];
// the five girlfriends on the landing, cakes up, a little finger wave; later nothing
for (let i = 0; i < 5; i++) KEYS['G' + i] = [[0, KP({ RH: [.3, -.09, 1.08], LH: [.3, .09, 1.08], cR: .3, cL: .3, hy: .02 })], [10.6, KP({ RH: [.3, -.09, 1.1], LH: [.3, .09, 1.1], cR: .3, cL: .3, hyw: (i - 2) * .08 })],
  [10.95, KP({ RH: [.3, -.09, 1.08], LH: [.3, .09, 1.08], cR: .3, cL: .3, hr: (i % 2 ? .1 : -.1) }), 'back'], [DUR, KP({ RH: [.3, -.09, 1.08], LH: [.3, .09, 1.08] })]];
// grandpa: the door, the bend + hand, the passes, the pencil mark, the TV watching, brows up
KEYS.GP = [[0, KP()], [33.36, KP({ RH: [.15, -.3, 1.0], cR: .3 })], [34.0, KP({ RH: [.15, .25, 1.0], cR: .3 }), 'io'], [34.6, KP({ lean: .55, hp: .1, RH: [.42, -.05, .62], cR: .4 }), 'out'], [35.44, KP({ lean: .55, hp: .1, RH: [.42, -.05, .62], cR: .4 })],
  [35.45, KP({ RH: [.25, -.18, .95], cR: .7 })], [36.94, KP({ RH: [.25, -.18, .95], cR: .7, hx: 2.2 })],
  [36.95, KP({ RH: [.32, -.1, 1.52], cR: .7, hp: -.15 })], [37.5, KP({ RH: [.32, .0, 1.53], cR: .7, hp: -.15 }), 'io'], [37.96, KP({ RH: [.32, .0, 1.53], cR: .7, hp: -.1 })],
  [37.97, KP({ hz: .32, LF: [.25, .2], RF: [.25, -.2], stepH: 0, RH: [.3, -.2, .6], LH: [.3, .2, .6] })], [38.6, KP({ hz: .32, LF: [.25, .2], RF: [.25, -.2], stepH: 0, RH: [.3, -.2, .6], LH: [.3, .2, .6], hyw: -.4 }), 'io'], [DUR, KP({ hz: .32, LF: [.25, .2], RF: [.25, -.2], stepH: 0, hyw: -.4 })]];
// Kirito at 19 in the grandpa house: by the frame (upright), then through the room: TV off, bonsai turned
KEYS.KH = [[0, KP({ hz: .25, LF: [.25, .2], RF: [.25, -.2], stepH: 0, LH: [.21, .035, .84], RH: [.21, -.035, .86] })], [36.94, KP({ hz: .25, LF: [.25, .2], RF: [.25, -.2], stepH: 0 })],
  [36.95, KP({ hp: -.04, lean: -.04, LH: [-.02, .21, .7], RH: [-.02, -.21, .7] })], [37.96, KP({ hp: -.04, lean: -.04, LH: [-.02, .21, .7], RH: [-.02, -.21, .7] })],
  [37.97, KP({ hx: -.35 })], [38.3, KP({ hx: -.05, LF: [-.02, .11], RF: [-.22, -.11] }), 'io'], [38.6, KP({ RH: [.42, .22, .68], cR: .4, ixR: 1, lean: .3, prR: -.5 }), 'out'], [38.78, KP({ lean: .1 }), 'back'],
  [39.05, KP({ LH: [.55, -.34, .58], RH: [.5, -.2, .58], cL: .5, cR: .5, lean: .42, hp: .15 }), 'out'], [39.4, KP({ LH: [.52, -.42, .58], RH: [.58, -.3, .6], cL: .5, cR: .5, lean: .42, hp: .15 }), 'io'], [DUR, KP({ lean: .1 })]];
for (const id of ['K9', 'K14']) KEYS[id] = [[0, KP({ hz: .25, LF: [.25, .2], RF: [.25, -.2], stepH: 0, LH: [.24, .1, .9], RH: [.26, -.1, .88] })], [DUR, KP({ hz: .25, LF: [.25, .2], RF: [.25, -.2], stepH: 0, LH: [.24, .1, .9], RH: [.26, -.1, .88] })]];
// Kirito in the ramen shop: scrubbing (the brush hand circles), the flip, the wipe, the writing, the nod
const SCR = (a, e = {}) => KP({ lean: .25, hp: .18, RH: [.4 + .05 * Math.cos(a), -.08 + .06 * Math.sin(a), .98], LH: [.38, .15, .95], cR: .7, cL: .5, ...e });
KEYS.KA = [[0, SCR(0)]]; for (let i = 0; i < 12; i++) KEYS.KA.push([39.49 + i * .07, SCR(i * 1.4)]);
KEYS.KA.push([41.44, KP({ lean: .1, RH: [.42, .12, 1.58], cR: .3, ixR: 1 }), 'io'], [41.8, KP({ lean: .1, RH: [.42, .2, 1.58], cR: .3, ixR: 1 }), 'snap'], [42.1, KP({ lean: .1, RH: [.42, -.12, 1.52], cR: .6, prR: -1.2 }), 'io'],
  [42.5, KP({ lean: .1, RH: [.42, -.35, 1.5], cR: .6, prR: -1.2 }), 'io'], [42.85, KP({ lean: .1, RH: [.42, -.35, 1.52], cR: .3, ixR: 1 })],
  [47.25, KP({ lean: .1, RH: [.42, -.35, 1.45], cR: .3, ixR: 1 })], [47.6, KP({ hp: .25, RH: [.2, -.2, .95], cR: .7 }), 'out'], [47.85, KP({ hp: -.05, RH: [.2, -.2, .95], cR: .7 }), 'back'], [DUR, KP({ RH: [.2, -.2, .95], cR: .7 })]);
KEYS.CF = [[0, KP({ RH: [.35, -.1, 1.15], cR: .9, lean: .1 })], [42, KP({ RH: [.35, -.15, 1.15], cR: .9, lean: .1 })], [47.85, KP({ RH: [.35, -.1, 1.15], cR: .9, lean: .1 })],
  [48.15, KP({ RH: [.2, -.4, 1.25], LH: [.2, .4, 1.25], cR: .1, cL: .1, puR: 1, puL: 1, shrug: .9, hyw: -.6 }), 'back'], [DUR, KP({ RH: [.2, -.4, 1.22], LH: [.2, .4, 1.22], cR: .1, cL: .1, puR: 1, puL: 1, shrug: .7, hyw: -.6 })]];
// ---------------------------------------------------------------- shots
const SH = [
  ['A', 0, 'flat'], ['B', 1.25, 'flat'], ['C', 1.62, 'flat'], ['D', 2.9, 'flat'], ['E', 4.45, 'flat'], ['F', 5.54, 'flat'], ['G', 8.38, 'flat'], ['H', 10.34, 'flat'], ['I', 10.95, 'flat'], ['J', 11.62, 'flat'],
  ['K', 12.74, 'flat'], ['L', 14.4, 'flat'], ['M', 16.24, 'flat'], ['N', 18.8, 'flat'], ['O', 20.35, 'flat'], ['P', 22.62, 'night'], ['Q', 24.78, 'night'], ['R', 27.78, 'night'], ['S', 30.68, 'night'],
  ['T', 33.36, 'gh'], ['U', 35.45, 'gh'], ['V', 36.95, 'gh'], ['W', 37.97, 'gh'], ['X', 39.49, 'rs'], ['Y', 40.3, 'rs'], ['Z', 41.44, 'rs'], ['a', 42.86, 'rs'], ['b', 43.75, 'rs'], ['c', 45.25, 'rs']];
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; };
// where everyone stands per shot (teleports happen on cuts only)
function block(id, t) {
  const KX = 1.6, KY = 2.08, kidTable = () => placeKO(LK, KX, KY, -PI / 2);
  if ('ABCDEFGHIJKLMO'.includes(id)) kidTable();
  const fa = { A: [2.75, 3.42, PI / 2], B: [2.75, 3.42, PI / 2], C: [2.75, 3.42, -PI / 2], D: [4.25, 2.2, 0], E: [4.25, 2.2, PI], F: [2.12, 2.18, -PI / 2], G: [2.2, 1.55, -PI / 2 - .5],
    H: [2.85, 3.35, -PI / 2 + .6], L: [2.3, 1.9, PI + .3], M: [2.32, 2.06, PI], P: [3.95, 3.05, -PI / 2], Q: [3.95, 3.8, -PI / 2] }[id];
  placeEK(FA, ...(fa || [30, 30, 0]));
  if (id === 'N') placeKO(LK, 2.75, 3.55, PI / 2);
  if ('PQ'.includes(id)) placeKO(LK, id === 'Q' ? 2.85 : 3.3, id === 'Q' ? 2.6 : 2.4, PI / 2 + (id === 'Q' ? -.3 : 0));
  if (id === 'R') placeKO(LK, 2.88, 3.5, PI / 2 - .4);
  if (id === 'S') placeKO(LK, 1.4, 3.86, PI / 2);
  if (id === 'T') { placeKO(LK, 2.4, 4.15, -PI / 2); placeEK(GP, 2.4, 3.35, PI / 2); }
  if (id === 'U') { for (const K of [LK, K9, K14, KH]) placeKO(K, 1.7, 1.7, 0); placeEK(GP, .6, 4.3, 0); }
  if (id === 'V') { placeKO(KH, .26, .8, 0); placeEK(GP, .58, 1.3, -2.14); }
  if (id === 'W') { placeKO(KH, 3.95, 1.12, -PI / 2); placeEK(GP, 2.3, 2.35, -PI / 2); }
  if ('XYZabc'.includes(id)) { placeKO(KA, 1.8, 2.72, PI / 2); placeEK(CF, 3.9, 2.5, PI / 2); }
  for (let i = 0; i < 5; i++) placeEK(GF[i], 'HI'.includes(id) ? 3.58 + i * .19 : 30, 'HI'.includes(id) ? 4.62 + (i % 2) * .12 : 30, -PI / 2);
}
// cameras per shot: [pos, target, lens, dof]
function camAt(id, t, u) {
  const hd = o => o.head.getWorldPosition(V3()), kh = () => LK.head(), fh = () => hd(FA.o);
  switch (id) {
    case 'A': return [V3(2.25, .35, 1.3), V3(2.15, 3.0, 1.0), 24];
    case 'B': { const f = fh(); return [V3(2.62, 4.12, f.z + .02), f.clone().add(V3(0, 0, -.12)), 26, { focus: .7, aperture: .03 }]; }
    case 'C': { const c = hd(FA.o).add(V3(0, 0, -.42)); return [c.clone().add(V3(.12, -.8, .1 - .22 * eo(u / 1.2))), c.clone().add(V3(0, 0, -.1 * eo(u / 1.2))), 50, { focus: .8, aperture: .05 }]; }
    case 'D': return [V3(3.1, 1.4 + .3 * u, 1.3), V3(5.0, 2.3 - .2 * u, 1.3), 32];
    case 'E': { const f = fh(); return [f.clone().add(V3(-1.6, .1, -.15)), f.clone().add(V3(0, 0, -.1)), 40, { focus: 1.5, aperture: .05 }]; }
    case 'F': return [V3(1.95, .25 + .12 * u, 1.45), V3(1.95, 2.1, 1.22), 26];
    case 'G': { const k = ss(sat((t - 9.1) / .35)); return [V3(2.25, .85, 1.32), V3(1.6, 2.05, 1.05), 45, { focus: lerp(.55, 1.4, k), aperture: .12 }]; }
    case 'H': return [V3(3.35, 1.3, 1.25), V3(3.95, 4.6, 1.1), 28, { focus: 3.4, aperture: .03 }];
    case 'I': { const k = kh(); return [k.clone().add(V3(.1, -.95, -.08)), k.clone().add(V3(0, 0, -.12)), 40, { focus: .9, aperture: .05 }]; }
    case 'J': { const k = kh(); return [k.clone().add(V3(.5, -.68, .02)), k, 50, { focus: .85, aperture: .05 }]; }
    case 'K': return [V3(1.65, .75, 1.35), V3(1.62, 1.62, .8), 35];
    case 'L': { const k = kh(); return [k.clone().add(V3(.05, -.9, -.1)), k.clone().add(V3(0, 0, -.04)), 45, { focus: .85, aperture: .06 }]; }
    case 'M': return [V3(1.95, .7, 1.0), V3(1.95, 2.07, .85), 34, { focus: 1.35, aperture: .04 }];
    case 'N': { const k = kh(); return [V3(2.62, 4.12, k.z + .1), k.clone().add(V3(0, 0, -.1)), 30, { focus: .6, aperture: .03 }]; }
    case 'O': { const k = kh(); return [k.clone().add(V3(0, -.55 + .1 * u / 2.27, 0)), k, 50, { focus: .5, aperture: .06 }]; }
    case 'P': return [V3(2.8, 1.2, 1.2), V3(3.7, 3.6, 1.1), 26];
    case 'Q': return [V3(3.45, 1.55, .78), V3(3.95, 4.3, 1.3), 30];
    case 'R': return [V3(3.3, 3.45, .95), V3(3.05, 4.05, .47), 45];
    case 'S': { const k = kh(); return [V3(2.25, 3.25, 1.0), k.clone().add(V3(-.2, .15, 0)), 38, { focus: 1.0, aperture: .04 }]; }
    case 'T': return [V3(2.65, 5.7, 1.05), V3(2.4, 3.5, .85), 30];
    case 'U': return [V3(2.95, .95, 1.05), V3(1.85, 1.75, .55), 30];
    case 'V': return [V3(1.65, .45, 1.25), V3(.2, .9, 1.15), 30];
    case 'W': return [V3(2.55, 2.1, 1.3), V3(3.9, .6, .72), 28];
    case 'X': return [V3(2.75 - .1 * sat(u), 2.05 + .1 * sat(u), 1.5), V3(1.8, 3.0, 1.2), 32];
    case 'Y': return [V3(2.05, 2.85, 1.55), V3(2.05, 3.4, 1.55), 40];
    case 'Z': return [V3(2.55, 1.95, 1.62), V3(1.85, 3.35, 1.45), 34, { focus: 1.5, aperture: .04 }];
    case 'a': return [V3(1.55, 2.95, 1.62), V3(1.55, 3.4, 1.62), 40];
    case 'b': return [V3(1.55, 2.95, 1.55), V3(1.55, 3.4, 1.55), 40];
    case 'c': { const k = eo((t - 47.25) / .18); return [V3(1.55, 2.95, 1.5).lerp(V3(2.7, 1.6, 1.55), k), V3(1.55, 3.4, 1.5).lerp(V3(2.4, 3.1, 1.2), k), lerp(40, 28, k)]; }
  }
}
// ---------------------------------------------------------------- frame
const CAKE_T = [12.85, 13.05, 13.25, 13.45, 13.65];
window.renderFrame = t => {
  cache.clear();
  const [id, t0, setName] = shotAt(t), u = t - t0;
  const set = setName === 'night' ? FLAT : setName === 'flat' ? FLAT : setName === 'gh' ? GH : RS;
  for (const s of [FLAT, GH, RS]) s.show(s === set);
  FLAT.mode(setName === 'night' ? 'night' : 'evening'); FLAT.door(id === 'H' || id === 'I' ? eo((t - 10.34) / .25) : 'PQ'.includes(id) ? (id === 'Q' ? .9 : .45) : 0);
  FLAT.wardrobe(id === 'D' ? eo((t - 2.9) / .2) : id === 'E' ? 1 : 0, id === 'D' ? eo((t - 2.96) / 1.3) : 0); FLAT.calendar(id === 'N' ? (t - 18.8) / 1.5 * 7 : id === 'O' ? 7 : 0); FLAT.tail('PQRS'.includes(id) ? 1 : 0);
  GH.shoji(id === 'T' ? eo((t - 33.5) / .5) : 1); GH.night(id === 'U' ? (Math.floor((t - 35.45) / .18) % 2 ? .45 : 0) : 0); GH.marks(id === 'V' ? (t > 37.5 ? 14 : 13) : 14); GH.tv(id === 'W' ? (t < 38.62 ? 1 : 0) : 0); GH.bonsaiTurn(id === 'W' ? eo((t - 39.05) / .35) : 0); GH.drawer(.5);
  RS.postcard(id === 'Z' ? eo((t - 41.55) / .25) : 'abc'.includes(id) ? 1 : 0); RS.wipe('Zabc'.includes(id) ? (id === 'Z' ? eo((t - 42.1) / .6) : 1) : 0);
  RS.write({ words: [{ text: 'MANY', t0: 42.95, t1: 43.35, strike: 43.45 }, { text: 'ONE', t0: 43.85, t1: 44.25, strike: 44.35 }, { text: 'NONE', t0: 45.3, t1: 45.75 }], circle: 46.2 }, t);
  set.env(); set.live(t);
  block(id, t);
  // visibility per set
  const inFlat = set === FLAT, inGH = set === GH, inRS = set === RS;
  LK.show(inFlat || (inGH && (id === 'T' || (id === 'U' && t < 35.8)))); K9.show(id === 'U' && t >= 35.8 && t < 36.15); K14.show(id === 'U' && t >= 36.15 && t < 36.5); KH.show((id === 'U' && t >= 36.5) || 'VW'.includes(id)); KA.show(inRS);
  FA.root.visible = inFlat && !'NRS'.includes(id) && !(id === 'Q' && t > 27.75); GP.root.visible = inGH; CF.root.visible = inRS; GF.forEach(g => g.root.visible = inFlat && 'HI'.includes(id));
  FA.comb = 'ABP'.includes(id) || (id === 'Q' && t < 26.95); FA.glassesOn = 'PQ'.includes(id) ? (id === 'Q' && t < 25.0 ? 0 : 1) : 0; FA.wink = id === 'M' && win(t, 17.9, 18.25) ? 1 : 0;
  GP.scissors = id === 'V'; GP.browUp = id === 'W' && t > 38.6 ? eo((t - 38.6) / .15) : 0; GP.beads = true;
  for (const g of GF) g.cake = 'HI'.includes(id);
  // pose everyone
  SceneCollision.beat = { disableSeparation: true };
  for (const K of [LK, K9, K14, KH, KA]) if (K.root.visible) K.draw(t);
  for (const ch of EKS) if (ch.root.visible) ch.poseVisual(rig(ch.who, t), t);
  // props
  COMB.visible = inFlat && (id === 'Q' && t >= 26.95 || id === 'R'); if (COMB.visible) { const k = id === 'Q' ? eo((t - 26.95) / .35) : 1; const from = V3(3.95, 3.7, 1.2), to = V3(3.05, 4.02, .475);
    COMB.position.copy(from.lerp(to, k)); COMB.position.z += k < 1 ? .15 * Math.sin(k * PI) : .02 * Math.max(0, Math.sin((t - 27.3) * 30)) * Math.exp(-(t - 27.3) * 9); COMB.rotation.set(0, 0, -.6 + (1 - k) * 4); }
  FCOMB.visible = FA.root.visible && FA.comb; if (FCOMB.visible) { FA.o.glR.updateWorldMatrix(true, false); FCOMB.position.copy(FA.o.glR.getWorldPosition(V3())); FCOMB.quaternion.copy(FA.o.glR.getWorldQuaternion(new THREE.Quaternion())); FCOMB.rotateZ(PI / 2); }
  NOTE.visible = (inFlat && 'RS'.includes(id)) || id === 'T'; if (NOTE.visible) { if (id === 'R' && t < 29.1) { NOTE.position.set(3.15, 4.0, .48); NOTE.rotation.set(0, 0, .2); }
    else { LK.ch.o.glR.updateWorldMatrix(true, false); NOTE.position.copy(LK.ch.o.glR.getWorldPosition(V3())).add(V3(0, 0, .04)); NOTE.rotation.set(PI / 2, 0, id === 'T' ? -PI / 2 : 0); } }
  SUIT.visible = FA.root.visible && 'PQ'.includes(id); if (SUIT.visible) { FA.o.glL.updateWorldMatrix(true, false); SUIT.position.copy(FA.o.glL.getWorldPosition(V3())); SUIT.rotation.set(0, 0, HOME.FA[1] + rig('FA', t).p.yaw); }
  BRUSH.visible = inRS && !'Zab'.includes(id); if (BRUSH.visible) { KA.ch.o.glR.updateWorldMatrix(true, false); BRUSH.position.copy(KA.ch.o.glR.getWorldPosition(V3())); BRUSH.quaternion.copy(KA.ch.o.glR.getWorldQuaternion(new THREE.Quaternion())); BRUSH.rotateZ(PI / 2); }
  PACK.visible = id === 'T'; if (PACK.visible) PACK.position.copy(LK.world(V3(-.14, 0, 1.45)));
  // camera
  let [p, q, lens, dof] = camAt(id, t, u);
  look(p, q, lens);
  grade(t, 0, dof || null);
  // ---- 2D layer: sparkles on the father's entrances, the wink twinkle, the kid's eye sparkle, the sweat drop, cakes plonk (impact lines), VHS landing
  if (id === 'A' && t < .35) ST.rewind(t + 2.5, 1 - t / .35);
  if ('HB'.includes(id) && u < .45) ST.pinkSparkles(u, .6);
  if (id === 'M' && win(t, 17.95, 18.35)) { const f = S2(FA.o.head.localToWorld(proj(.066, .03, .01).clone())); ST.pinkSparkles(t - 17.95, .5); }
  if (id === 'L') { for (const sd of [-1, 1]) { const e = S2(LK.ch.o.head.localToWorld(proj(sd * .07, .02, .02).clone())); ST.speedLines(e[0], e[1], u, .25, 'radial', { col: 'rgba(255,240,180,.85)', r0: 10 * PXS, n: 8 }); } }
  if (id === 'O' && t > 21.9) { const sp = S2(LK.ch.o.head.localToWorld(proj(-.16, .1, .03).clone())); ST.sweatDrop(sp[0], sp[1], 1.4, t - 21.9, 30 * PXS); }
  if (id === 'K') for (let i = 0; i < 5; i++) if (win(t, CAKE_T[i], CAKE_T[i] + .1)) ST.speedLines(w * (.2 + i * .15), h * .62, t - CAKE_T[i], .5, 'radial', { col: 'rgba(20,16,12,.8)', r0: 30 * PXS, n: 10 });
  if (id === 'c' && t > 47.3 && t < 47.7) ST.speedLines(w / 2, h / 2, t - 47.3, .6, 'radial', { col: 'rgba(255,255,255,.7)' });
};
// the cakes land around the bowl (K): five cake props that drop onto the table in a row (gravity ease + squash)
const CAKES = GF.map(g => { const c = g.o.cake.clone(true); scene.add(c); c.visible = false; return c; });
const _rf = window.renderFrame;
window.renderFrame = t => { _rf(t); const [id] = shotAt(t);
  CAKES.forEach(c => c.visible = false);
  if (id === 'K' || id === 'L') { CAKES.forEach((c, i) => { c.visible = true; const k = id === 'L' ? 1 : eo((t - CAKE_T[i] + .2) / .2); const a = (i - 2) * .55; const tgt = V3(1.62 + .32 * Math.sin(a), 1.62 - .12 * Math.cos(a), .76);
    c.position.copy(tgt).add(V3(0, 0, (1 - k) * .8)); c.scale.set(.72, .72, .72 * (1 - .15 * Math.max(0, Math.sin((t - CAKE_T[i]) * 40)) * Math.exp(-(t - CAKE_T[i]) * 12))); c.quaternion.identity(); }); }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
