// monk_c07: "the gate" of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c07.yml, 43.71 s).
// Helper 2 (claude/monk-c01-sets-fx), Opus. Kirito = actor417('K') in the live novice robe (characters/kirito_robe417.js), soaked darker;
// Yuna = yuna417 in the temple apron (YT, broom, the MOON RAMEN bag, a juice box) and in her city raincoat in the cable car (YC);
// Abbot Sora (characters/abbot_sora.js). Sets: sets/temple_gate.js (gate + courtyard), sets/thousand_steps.js (step 600, the red cable car).
// Voice clock: scenes/data/sync_monk_crush_c07.js (tools/audio_sync.py).
// The flashback s019-s021a uses the lead's sets/ramen_shop.js, sets/grandpa_house.js, characters/chef.js and characters/grandpa.js.
//
// Plan (Z up, metres; gate centre (0, 0), the doors face -X = the stair; leaf 0 is the -Y leaf, hinge (-.35, -1.97), opens outward):
//   Kirito stands on the top tread (step 1000) at (-.82, .2) facing +X (clear of leaf 0's swing: 2.22 m from its hinge, the leaf is 1.95 wide).
//   Yuna stands just inside the threshold at (0, -.72) (clear of the closed leaf's back face). The abbot shuffles from (2.9, -1.25) to
//   (.45, -1.25), then to (-.1, -.62) to touch the beads. Leaf 0: Kirito pulls it to 20 deg (he can reach its edge to shut it), Yuna pushes it
//   to 35 deg from inside. Sun low from +X (through the gate), so the climber is backlit gold.
//
// CUT PLAN (time in/out | what the viewer learns | gaze target | screen direction | planted | key pose | lens | next cut's matching shape)
//  s001  0.00- 1.40 | he made it: the top of the stair, a giant gate | the gate, the ring | he faces into frame (+X) | both feet | bent, breath,
//        grips the ring | 26 mm low wide | his sandal -> s002
//  s002  1.40- 2.90 | step one thousand | the carved 1000 | — | the right foot lands | odometer locks on 1,000 | 40 mm insert | -> s003 face
//  s003  2.90- 4.40 | he pulls, gold light floods his face, eyes shut in bliss; VOW · DAY 0 | his face | — | both | pull, release | 50 mm push-in
//  s004  4.40- 5.80 | in the doorway: Yuna. Same face. The pink frame tries and glitches | her face | she faces the lens | — | blank, broom |
//        50 mm POV (the c04_s013 size) | -> s005 the door
//  s005  5.80- 6.50 | he shuts the door in her face, stares at the wood, sweat drop | the door | he turns right | both | push the edge | 35 mm
//  s006  6.50- 8.00 | tiny man, huge closed gate, a crow tilts its head | the crow | — | — | stand | 24 mm wide | -> s007 his bow
//  s007  8.00- 9.50 | a correct little bow to a door | his bow | profile, door screen right | both | bow | 35 mm | the door opens on the bow
//  s008  9.50-13.46 | she opens again, bows like a receptionist, holds up the bag: "Is it yours?" | her face, the bag | she faces him | both
//        | bow, bag up | 32 mm two-shot | -> s010 the bag
//  s010 13.46-15.21 | nine strips of tape = nine days; TUE | the bag | — | — | hands | 45 mm insert | she opens it -> s011
//  s011 15.21-17.33 | the ramen did not survive: a green cloud; the crow falls off the roof | the cloud, the crow | tilt up | — | bag open
//        | 60 mm, tilt | whip -> s012
//  s012 17.33-19.70 | "Why is there a girl in a temple?" to the sky; his hand twitches, he pins it | his eyes up | — | both | rigid | 50 mm close
//  s013 19.70-21.98 | the abbot shuffles up: "Because her grandfather runs it." | the abbot | he walks toward the lens | — | writes, nods
//        | 32 mm over Kirito's shoulder | push -> s015
//  s015 21.98-23.48 | Abbot Sora: glasses glint, beard sways | his face | — | — | writing | 55 mm close
//  s016 23.48-24.98 | her grandfather: she straightens his glasses with one finger | her finger | — | — | reach | 35 mm two-shot
//  s017 24.98-26.48 | grandpa's oldest friend: his finger finds the beads | the lighter bead | — | — | touch, smile | 45 mm insert
//  s018 26.48-27.88 | the receipt: MOON RAMEN, 3-7 Kawa Lane | the receipt | — | — | — | push-in | paper flap -> flashback
//  s019 27.88-29.38 | the receipt led her to the shop: Yuna (raincoat) holds it up beside the MOON RAMEN plaque | the two logos | 38 mm
//  s020 29.38-30.88 | the chef taps a napkin map with his ladle; she bows | the napkin | 32 mm
//  s021a 30.88-32.10 | at grandpa's garden: he looks at her, the bag, the sky; winks at his bonsai, picks up the phone | 35 mm push-in
//  s021b 32.10-33.31 | the abbot answers the call, still writing | 45 mm close | paper flap -> s022
//  s022 33.31-34.71 | the red cable car glides past step 600, Kirito gasping | the car | up the slope | — | climbing | 28 mm wide
//  s023 34.71-36.21 | she followed you: Yuna in the car, bag on her lap, a private smile | her face | — | seated | smile | 40 mm close
//  s024 36.21-37.71 | the car is effortless; Kirito is a dot | the car | — | — | — | 30 mm extreme wide
//  s025 37.71-39.21 | SUMMIT · 9 MIN; the straw slurps empty | the sign | — | — | — | 40 mm insert | -> s026 the gate
//  s026 39.21-40.71 | he took three hours: soaked beside her, dry; a crow on his head | both | — | both | panting, sipping | 32 mm
//  s027 40.71-42.21 | the scroll from behind: mirror ink | the ink | — | — | writing | 45 mm insert
//  s028 42.21-43.71 | the courtyard: abbot writes, she sweeps, he stands in the gate; the bell | the bell | — | — | — | 28 mm wide | leaves wipe
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/yuna.js
//#include characters/yuna_city.js
//#include characters/abbot_sora.js
//#include characters/earthkit417.js
//#include characters/chef.js
//#include characters/grandpa.js
//#include sets/tartarus/kit.js
//#include sets/temple_gate.js
//#include sets/thousand_steps.js
//#include sets/city_crossing.js
//#include sets/ramen_shop.js
//#include sets/grandpa_house.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c07.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1; anime.ink2 = true;
const SYNC = SYNC_MONK_CRUSH_C07, DUR = SYNC.duration;
const AS = new AudioSyncDirector(SYNC, {}), KL = new AnimeLipSyncController(SYNC, 'kirito', { director: AS }), YL = new AnimeLipSyncController(SYNC, 'yuna', { director: AS }), AL = new AnimeLipSyncController(SYNC, 'abbot_sora', { director: AS });
const grade = compose417dof(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const PXS = w / 1280, sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, eio = u => { u = sat(u); return u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; };
const PI = Math.PI, D2R = PI / 180;
const openOf = st => st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0;
// ---------------------------------------------------------------- sets
const TG = buildTempleGate(), TS = buildThousandSteps(), RS = buildRamenShop(), GH = buildGrandpaHouse();
const HINGE0 = V3(-.35, -1.97, 0);
const leafPt = (u, r, z, side = -.1) => { const a = u * 100 * D2R, c = Math.cos(a), s = Math.sin(a); return V3(HINGE0.x + side * c - r * s, HINGE0.y + side * s + r * c, z); };   // a point on leaf 0's stair face
const ringPt = u => leafPt(u, 1.55, 1.32, -.16);
// leaf 0 (Kirito pulls to .2 and shuts it; Yuna pushes it to .6 from inside); leaf 1 stays shut
const doorU = t => t < 3.0 ? 0 : t < 3.35 ? .08 * eio((t - 3.0) / .35) : t < 4.3 ? .08 + .12 * eo((t - 3.35) / .95) : t < 5.95 ? .2 : t < 6.25 ? .2 * (1 - eio((t - 5.95) / .3)) : t < 9.55 ? 0 : t < 10.1 ? .6 * eo((t - 9.55) / .55) : .6;
// ---------------------------------------------------------------- timing
const CROWP = V3(-3.3, 1.2, 8.3);   // the crow's perch: the lower roof's front eave (seen from the stair)
const T_LAND = 2.05, T_PULL = 3.0, T_LET = 3.35, T_TAG = 3.75, T_SHUT = 6.25, T_CLOUD = 15.6, T_FALL = 16.55, T_TOUCH = 25.55, T_FB = 27.88, T_PHONE = 32.1, T_STEPS = 33.31, T_BACK = 37.71;
// ---------------------------------------------------------------- pose helpers: keys written in WORLD coordinates (hip x, y, body yaw; hands and feet)
// rig (core/engine.js): hip = home + Rz(yaw0 + p.yaw)(hx, hy); hands relative to the hip in the body-yaw frame; feet absolute in the home frame.
const R2 = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
// H = [home position, home yaw, actor scale]: a tkActor's root carries the home and the scale, so world offsets are divided by the scale.
function wpose(H, e) {
  const hp = H[0], y0 = H[1], sc = H[2] || 1, yw = e.yaw ?? y0, X = e.x ?? hp.x, Y = e.y ?? hp.y, [hx, hy] = R2((X - hp.x) / sc, (Y - hp.y) / sc, -yw);
  const body = (dx, dy) => { const [a, b] = R2(dx * sc, dy * sc, yw); return [X + a, Y + b]; }, foot = v => R2((v[0] - hp.x) / sc, (v[1] - hp.y) / sc, -y0);
  const loc = v => { const [a, b] = R2((v[0] - X) / sc, (v[1] - Y) / sc, -yw); return [a, b, (v[2] - hp.z) / sc]; };
  const o = { ...e, yaw: yw - y0, hx, hy, LF: foot(e.LF || body(.03, .11)), RF: foot(e.RF || body(-.03, -.11)) }; delete o.x; delete o.y;
  if (e.LHb) o.LH = e.LHb; if (e.RHb) o.RH = e.RHb; if (e.LH) o.LH = loc(e.LH); if (e.RH) o.RH = loc(e.RH); delete o.LHb; delete o.RHb;   // a world hand wins over a body-frame default
  return tkAt(0, o);
}
// ---------------------------------------------------------------- Kirito (robe, soaked a shade darker); gate home and the step-600 home
const HK = [V3(-.82, .2, 0), 0]; HOME.K = HK;
const SP600 = TS.stepPoint(600), HKS = [SP600.pos.clone().add(V3(0, 0, .0)), SP600.heading];
const KB = { hz: .915, lean: .03, hp: .05, calm: 1, LHb: [.04, .23, .72], RHb: [.04, -.23, .72], cL: .4, cR: .4 };
const kg = (e = {}) => wpose(HK, { ...KB, ...e });
const RFB = [-.98, .08], RFL = [-.76, .08];   // the right foot: heel at the tread's edge, then the last step lands on the carved 1000
const kPant = (e = {}) => kg({ hz: .8, lean: .55, hp: .1, LHb: [.32, .16, .5], RHb: [.32, -.16, .5], cL: .6, cR: .6, RF: RFB, ...e });   // hands on knees
const RING0 = ringPt(0), kRing = u => { const r = ringPt(u); return [r.x, r.y, r.z]; };
const EDGE = u => { const p = leafPt(u, 1.6, 1.25, -.12); return [p.x, p.y, p.z]; };
const kStand = (e = {}) => kg({ LHb: [.03, .23, .7], RHb: [.03, -.23, .7], cL: .5, cR: .5, ...e });
const kToY = -.78;   // body yaw toward Yuna in the doorway
KEYS.K = [[0, kPant()], [.55, kPant({ hz: .82, lean: .5 }), 'io'],
  [1.0, kg({ RF: RFB, hp: -.18, lean: -.04, shrug: .2, LHb: [.0, .25, .74] }), 'io'],   // the big breath of pure air
  [1.25, kg({ RF: RFB, hp: -.05, RH: kRing(0), cR: .85, puR: .3, poleR: [-.2, -.9, -.3] }), 'out'],   // grips the ring
  [1.75, kg({ RF: RFB, hp: 0, RH: kRing(0), cR: .85, puR: .3, poleR: [-.2, -.9, -.3] })],
  [T_LAND, kg({ RF: RFL, hp: .02, RH: kRing(0), cR: .85, puR: .3, stepH: .12, poleR: [-.2, -.9, -.3] }), 'out'],   // s002: the sandal lands on the carved 1000
  [T_PULL, kg({ hp: .0, RH: kRing(0), cR: .9, puR: .3, poleR: [-.2, -.9, -.3] })],
  [T_LET, kg({ x: -.86, lean: -.1, hp: -.04, RH: kRing(.08), cR: .9, puR: .3, poleR: [-.2, -.9, -.3], twist: -.12 }), 'io'],   // the pull: hips back, hand rides the ring
  [3.7, kStand({ x: -.84, hp: -.12, lean: -.03, hyw: -.35 }), 'out'], [4.4, kStand({ x: -.84, hp: -.14, hyw: -.38 })],
  [5.6, kStand({ x: -.84, hp: .0 }), 'io'], [5.8, kStand({ x: -.84, yaw: -.55, hp: .0 })],
  [5.95, kg({ x: -.84, yaw: -1.45, lean: .12, RH: EDGE(.2), cR: .2, puR: 1, poleR: [-.3, -1, -.2] }), 'out'],   // the hand to the leaf's edge
  [T_SHUT, kg({ x: -.82, yaw: -1.0, lean: .1, RH: EDGE(0), cR: .2, puR: 1, poleR: [-.3, -1, -.2] }), 'io'],   // pushes it shut
  [6.55, kStand({ yaw: -.2, hp: .02 }), 'out'], [8.3, kStand({ hp: .02 }), 'io'],
  [8.75, kg({ lean: .5, hp: .32, hz: .9, LHb: [.12, .18, .62], RHb: [.12, -.18, .62], cL: .2, cR: .2 }), 'io'], [9.6, kg({ lean: .5, hp: .32, hz: .9, LHb: [.12, .18, .62], RHb: [.12, -.18, .62], cL: .2, cR: .2 })],   // the bow
  [10.05, kStand({ lean: -.06, hp: -.06, shrug: .25 }), 'back'], [10.5, kStand({ yaw: kToY * .6, hp: -.02, shrug: .15 }), 'io'],
  [17.2, kStand({ yaw: kToY * .6, hp: -.02, shrug: .15 })],
  [17.5, kStand({ yaw: kToY * .6, hp: -.3, shrug: .3, LHb: [.0, .2, .74], RHb: [.0, -.2, .74], cL: .1, cR: .1, puL: 1, puR: 1 }), 'io'],   // s012: rigid, eyes to the sky, hands pinned
  [18.15, kStand({ yaw: kToY * .6, hp: -.3, shrug: .3, LHb: [.0, .2, .74], RHb: [.0, -.2, .74], cL: .1, cR: .1, puL: 1, puR: 1 })],
  [18.3, kStand({ yaw: kToY * .6, hp: -.3, shrug: .3, LHb: [.0, .2, .74], RHb: [.16, -.24, .92], cL: .1, cR: .6, puL: 1, puR: .3 }), 'snap'],   // the hand twitches up
  [18.5, kStand({ yaw: kToY * .6, hp: -.3, shrug: .32, LHb: [.0, .2, .74], RHb: [.0, -.2, .73], cL: .1, cR: .05, puL: 1, puR: 1 }), 'out'],   // pins it flat
  [19.75, kStand({ yaw: kToY * .6, hp: -.1, shrug: .2, LHb: [.0, .2, .74], RHb: [.0, -.2, .73], cL: .1, cR: .05, puL: 1, puR: 1 }), 'io'],
  [24.8, kStand({ yaw: kToY * .6, hp: .05 })], [25.25, kStand({ yaw: kToY * .6, hp: .18, RHb: [.2, -.24, .86], cR: .4 }), 'io'], [26.5, kStand({ yaw: kToY * .6, hp: .18, RHb: [.2, -.24, .86], cR: .4 })],
  [T_STEPS - .02, kStand({ yaw: kToY * .6 })] ];
// step 600 (HKS frame): climbing, gasping: hands on the knees, the head down, one foot on the next tread
const ks = (e = {}) => wpose(HKS, { hz: .78, lean: .62, hp: .2, LHb: [.33, .15, .5], RHb: [.33, -.15, .5], cL: .6, cR: .6, calm: 1, ...e });
{ const up = V3(Math.cos(HKS[1]), Math.sin(HKS[1]), 0), side = V3(-up.y, up.x, 0), P0 = HKS[0], f = (a, b) => [P0.x + up.x * a + side.x * b, P0.y + up.y * a + side.y * b];
  KEYS.K.push([T_STEPS, ks({ LF: f(.05, .11), RF: f(-.05, -.11) }), 'snap']);
  for (let i = 0; i < 9; i++) KEYS.K.push([T_STEPS + .25 + i * .5, ks({ LF: f(.05, .11), RF: f(-.05, -.11), hp: .2 + .08 * (i % 2), lean: .6 + .04 * (i % 2) }), 'io']);
  KEYS.K.push([T_BACK - .02, ks({ LF: f(.05, .11), RF: f(-.05, -.11) })]); }
// present (s026+): panting beside her; then (s028) in the open gate
const KP = { x: -.82, y: .2, yaw: 0 };
KEYS.K.push([T_BACK, kg({ x: -.55, y: -.35, hz: .86, lean: .3, hp: .05, LHb: [.22, .2, .6], RHb: [.22, -.2, .6], cL: .5, cR: .5 }), 'snap'],
  ...Array.from({ length: 6 }, (_, i) => [39.3 + i * .25, kg({ x: -.55, y: -.35, hz: .86 + .01 * (i % 2), lean: .3 + .05 * (i % 2), hp: .05 - .06 * (i % 2), shrug: .1 * (i % 2), LHb: [.22, .2, .6], RHb: [.22, -.2, .6], cL: .5, cR: .5 }), 'io']),
  [40.75, kg({ x: -.55, y: -.35, hz: .9, lean: .02, hp: .02, LHb: [.03, .22, .7], RHb: [.03, -.22, .7], cL: .5, cR: .5 }), 'snap'], [DUR, kg({ x: -.55, y: -.35, hz: .9, lean: .02, hp: .04, LHb: [.03, .22, .7], RHb: [.03, -.22, .7], cL: .5, cR: .5 })]);
void KP;
POSE_LIFE = (who, p, t) => { if (who !== 'K') return p; if (t < 1.0 || win(t, 39.2, 40.75)) return { ...p, shrug: (p.shrug || 0) + .08 * Math.sin(t * 9), lean: p.lean + .03 * Math.sin(t * 9) };   // panting
  if (win(t, 17.5, 19.7)) return { ...p, hr: .006 * Math.sin(t * 37) }; return p; };   // trembling
const KFACE = t => {
  const sp = KL.paramsAt(REALT), gz = kiritoSaccade417(t);
  let state = 'serious', open = 1, look = { brow: [.08, 0, .004] }, gaze = gz.gaze * .4, gazeY = gz.gazeY * .4, mouth = null;
  if (t < 1.0 || win(t, T_BACK, 40.75)) { state = 'sad'; look = { brow: [.068, -.022, .004], mouth: 'o', mw: .016, mh: .014 + .01 * Math.abs(Math.sin(t * 9)) }; }   // gasping
  if (win(t, 3.5, 4.4)) { open = 0; look = { brow: [.085, -.01, .004], mouth: 'curve', mw: .03, mc: .014 }; }   // eyes shut, bliss
  if (win(t, 4.4, 9.5)) { look = { brow: [.08, 0, .004], mouth: 'line', mw: .02 }; gaze = 0; gazeY = 0; }   // calm, polite, mechanical
  if (win(t, 8.6, 9.7)) open = 0;   // the bow: eyes shut
  if (win(t, 9.7, 17.3)) { state = 'surprised'; look = { brow: [.1, -.012, .012], mouth: 'o', mw: .011, mh: .014 }; gaze = -.3; gazeY = .1; }
  if (win(t, 17.33, 19.7)) { look = { brow: [.1, -.012, .012], mouth: 'line', mw: .02 }; gaze = 0; gazeY = .85; if (sp) mouth = sp; }   // to the sky
  if (win(t, 19.7, 27)) { state = 'surprised'; look = { brow: [.096, -.01, .01], mouth: 'line', mw: .016 }; gaze = .5; gazeY = -.1; }
  if (win(t, 25.2, 27)) { gaze = .2; gazeY = -.6; }   // to his wrist
  if (win(t, T_STEPS, T_BACK)) { open = 0; state = 'sad'; look = { brow: [.068, -.022, .004], mouth: 'o', mw: .016, mh: .02 }; }
  if (t >= 40.75) { look = { brow: [.08, 0, .004], mouth: 'line', mw: .02 }; gaze = 0; gazeY = 0; }
  const blink = [2.4, 6.9, 12.1, 14.8, 23.0, 41.0].some(b => t > b && t < b + .1);
  return { state, open: blink ? 0 : open, look, mouth, gaze, gazeY };
};
const KR = kiritoRobe417(KFACE, { legs: () => 'stand', base: '#5e626c', shade: '#2a2d34', mid: '#444851' });
const kHead = () => KR.ch.o.head.getWorldPosition(V3());
// ---------------------------------------------------------------- Yuna (temple apron) at the gate
const HY = [V3(.06, -.72, 0), PI, .95], yawK = Math.atan2(HK[0].y + .75, HK[0].x + .3);   // her yaw toward Kirito from the doorway (-.3, -.75)
const YT = yuna417('YT', { home: HY });
const YB = { hz: .9, roll: -.04, hp: .05, LHb: [.12, .14, .77], RHb: [.14, -.13, .78], cL: .45, cR: .5, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3] };
const yg = (e = {}) => wpose(HY, { ...YB, ...e });
const yBroom = (e = {}) => yg({ RHb: [.1, -.25, 1.04], LHb: [.15, -.21, .74], cR: .9, cL: .9, ...e });   // both hands on the broom handle
const yBag = (e = {}) => yg({ yaw: yawK, LHb: [.36, .07, 1.12], RHb: [.36, -.07, 1.12], cL: .7, cR: .7, puL: .5, puR: .5, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], ...e });
const yHold = (e = {}) => yg({ yaw: yawK, LHb: [.26, .07, .98], RHb: [.26, -.07, .98], cL: .7, cR: .7, puL: .5, puR: .5, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], ...e });
// ---------------------------------------------------------------- Abbot Sora: courtyard -> beside her -> to Kirito's wrist; the phone beat; the yard
const HA = [V3(2.9, -.4, 0), PI, .74];
const AB = abbotSora417('AB', { home: HA });
const AWb = { hz: .9, lean: .14, slump: .45, hp: .22, LH: [.24, .1, 1.0], RH: [.26, -.05, 1.02], cL: .75, cR: .7, puL: .6, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], calm: 1 };
const ag = (e = {}) => { const s = ABBOT_STAND(), o = { ...s, LF: undefined, RF: undefined, LHb: s.LH, RHb: s.RH }; for (const k of ['LH', 'RH', 'yaw', 'hx', 'hy']) delete o[k]; return wpose(HA, { ...o, ...e }); };
{ const A = []; A.push([0, ag()], [18.3, ag()]);
  const xs = .45, NW = 16, SW = (2.9 - xs) / .74 / NW;   // the shuffle (local +x = world -X; rig units = world / .74)
  for (const [tt, p, e] of tkWalk(18.25, 0, NW, SW, .14, AWb, .05, .08)) A.push([tt, p, e]);
  A.push([20.55, ag({ x: xs, hp: .3, lean: .22 }), 'io'], [20.95, ag({ x: xs, hp: .5, lean: .32 }), 'io'], [21.4, ag({ x: xs, hp: .25 }), 'io'],   // the nod-bow
    [24.0, ag({ x: xs, hp: .12, lean: .1 }), 'io'], [24.5, ag({ x: xs, hp: .14 })]);
  KEYS.AB = A; }
// precompute: Kirito's right wrist at the touch, the abbot's head while she fixes the glasses
const KJt = KR.pose(T_TOUCH), WR = KJt.wrR.clone(); KR.robe.reset && KR.robe.reset();
{ const xs = .45, tx = WR.x + .36, ty = WR.y - .2, yaw = Math.atan2(WR.y - ty, WR.x - tx);
  KEYS.AB.push([24.75, ag({ x: (xs + tx) / 2, y: (-.4 + ty) / 2, yaw: (PI + yaw) / 2, hp: .1 }), 'io'],
    [25.05, ag({ x: tx, y: ty, yaw, hp: .15 }), 'io'],
    [T_TOUCH, ag({ x: tx, y: ty, yaw, hp: .32, lean: .26, RH: [WR.x + .02, WR.y - .03, WR.z + .03], cR: .3, puR: 1, ixR: 1, poleR: [-.2, -.9, -.4] }), 'out'],
    [26.3, ag({ x: tx, y: ty, yaw, hp: .3, lean: .24, RH: [WR.x + .02, WR.y - .03, WR.z + .03], cR: .3, puR: 1, ixR: 1, poleR: [-.2, -.9, -.4] })],
    [26.7, ag({ x: tx, y: ty, yaw, hp: .15 }), 'io'], [31.6, ag({ x: tx, y: ty, yaw, hp: .15 })]);
  // s021b: in the temple (by the bell frame), the phone at his ear in the left hand, the brush still going
  const bx = TG.anchors.bell.x - 2.2, by = TG.anchors.bell.y - 1.6;
  const ear = [bx - .588 * .21, by - .809 * .21, 1.14];   // left of his head (yaw .8 pi)
  KEYS.AB.push([31.65, ag({ x: bx, y: by, yaw: PI * .8, hp: .05, LH: ear, cL: .8, puL: .4, poleL: [-.2, .9, -.6] }), 'snap'], [T_STEPS, ag({ x: bx, y: by, yaw: PI * .8, hp: .05, LH: ear, cL: .8, puL: .4, poleL: [-.2, .9, -.6] })]);
  const ax = TG.anchors.abbot.x, ay = TG.anchors.abbot.y;   // s027-s028: writing in the yard, facing the gate
  KEYS.AB.push([T_STEPS + .02, ag({ x: ax, y: ay, yaw: PI * .9 }), 'snap'], [DUR, ag({ x: ax, y: ay, yaw: PI * .9 })]); }
tkPose(AB, 24.3); const ABH = abbotHead(AB), ABF = ABH.clone().add(V3(-(R_HEAD * .74 + .035), .03, -.005));   // the bridge of the glasses: on the face surface, not inside the head   // the glasses' bridge while she reaches
// ---------------------------------------------------------------- Yuna keys (needs the abbot's head)
const yawA = Math.atan2(ABH.y + .6, ABH.x + .05);
KEYS.YT = [[0, yBroom()], [4.4, yBroom()], [6.2, yBroom()],
  [9.3, yg({ LHb: [.34, .12, 1.18], cL: .2, puL: 1, RHb: [.14, -.13, .78] }), 'io'], [10.1, yg({ x: -.3, y: -.75, LHb: [.5, .14, 1.18], cL: .2, puL: 1 }), 'out'],   // pushes leaf 0 open from inside
  [10.0, yg({ x: -.06, yaw: yawK, LHb: [.14, .07, .8], RHb: [.14, -.07, .8], cL: .6, cR: .6 }), 'io'],
  [10.3, yg({ x: -.06, yaw: yawK, lean: .55, hp: .3, LHb: [.17, .06, .72], RHb: [.17, -.06, .72], cL: .6, cR: .6 }), 'io'], [10.5, yg({ x: -.06, yaw: yawK, lean: .55, hp: .3, LHb: [.17, .06, .72], RHb: [.17, -.06, .72], cL: .6, cR: .6 })],   // receptionist bow
  [10.85, yBag({ x: -.06 }), 'io'], [13.3, yBag({ x: -.06 })], [13.7, yHold({ x: -.06 }), 'io'], [15.3, yHold({ x: -.06 })],
  [15.55, yHold({ x: -.06, LHb: [.27, .12, 1.0], RHb: [.27, -.12, 1.0], hp: .2 }), 'out'], [16.6, yHold({ x: -.06, LHb: [.27, .12, 1.0], RHb: [.27, -.12, 1.0], hp: .2 })],   // opens it a crack
  [17.0, yHold({ x: -.06 }), 'io'], [19.75, yHold({ x: -.06 })], [20.2, yg({ x: -.06, yaw: (yawK + yawA) / 2, RHb: [.06, -.2, .76], LHb: [.08, .18, .76], cR: .8 }), 'io'],   // the bag down at her side
  [23.55, yg({ x: -.06, yaw: yawA, RHb: [.06, -.2, .76], LHb: [.08, .18, .76], cR: .8 })],
  [23.6, yg({ x: -.05, y: -.6, yaw: yawA, RHb: [.06, -.2, .76], LHb: [.08, .18, .76], cR: .8 }), 'io'],
  [23.95, yg({ x: -.05, y: -.6, yaw: yawA, LH: [ABF.x + .03, ABF.y, ABF.z], ixL: 1, cL: .9, puL: 0, poleL: [-.2, 1, -.2], RHb: [.06, -.2, .76], cR: .8 }), 'io'],   // one finger to his glasses
  [24.25, yg({ x: -.05, y: -.6, yaw: yawA, LH: [ABF.x + .015, ABF.y, ABF.z + .012], ixL: 1, cL: .9, puL: 0, poleL: [-.2, 1, -.2], RHb: [.06, -.2, .76], cR: .8 }), 'io'],
  [24.7, yg({ x: -.06, yaw: (yawK + yawA) / 2, RHb: [.06, -.2, .76], LHb: [.08, .18, .76], cR: .8 }), 'io'], [26.3, yg({ x: -.06, yaw: (yawK + yawA) / 2, RHb: [.06, -.2, .76], LHb: [.08, .18, .76], cR: .8 })],
  [26.6, yHold({ x: -.06, yaw: (yawK + yawA) / 2 }), 'io'], [T_BACK - .02, yHold({ x: -.06, yaw: (yawK + yawA) / 2 })],   // s018: the receipt up again
  // s026: beside him on the step, facing the stair, sipping
  [T_BACK + .3, yg({ x: -.45, y: -1.0, yaw: 0, LHb: [.16, .02, 1.33], cL: .8, puL: .5, poleL: [-.3, .9, -.5], RHb: [.1, -.14, .8] }), 'snap'], [40.7, yg({ x: -.45, y: -1.0, yaw: 0, LHb: [.16, .02, 1.33], cL: .8, puL: .5, poleL: [-.3, .9, -.5], RHb: [.1, -.14, .8] })]];
// s028: sweeping the gravel (strokes every .75 s)
{ const sx = 3.4, sy = -2.4; KEYS.YT.push([40.8, yBroom({ x: sx, y: sy, yaw: PI / 2, lean: .25, hp: .3 }), 'snap']);
  for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1; KEYS.YT.push([41.6 + i * .45, yBroom({ x: sx, y: sy, yaw: PI / 2, lean: .3, hp: .32, twist: s * .25, RHb: [.2, -.1 + s * .1, .9], LHb: [.24, s * .12, .62] }), 'io']); } }
const yFace = t => {
  const open = openOf(YL.stateAt(REALT)); let f = 'normal, level, dash', gaze = [0, 0], blush = 0;
  if (win(t, 9.5, 13.46)) f = open ? 'normal, level, talk' : 'normal, level, smile';
  if (win(t, 13.46, 17.33)) { f = 'normal, level, dash'; gaze = [0, -.5]; }
  if (win(t, 20.0, 23.48)) { f = 'normal, level, dash'; gaze = [.4, -.2]; }
  if (win(t, 23.48, 25)) { f = 'happy, level, smile'; gaze = [.3, -.1]; }
  if (t >= T_BACK) { f = 'normal, level, dash'; gaze = [0, 0]; }
  if (t >= 40.75) { f = 'normal, level, dash'; gaze = [0, -.6]; }
  const blink = [5.1, 11.4, 14.6, 21.3, 39.8, 42.7].some(b => t > b && t < b + .1) ? 1 : 0;
  return { f, live: { blink, gaze, open, blush } };
};
// ---------------------------------------------------------------- Yuna (city raincoat) in the cable car: seated on the uphill bench, facing downhill
const YC = yunaCity417(yuna417('YC', { home: [V3(0, 0, -50), 0] }), { phone: false, notes: false, watchMin: 0 });
const yc = (e = {}) => tkAt(0, { hz: .47, lean: -.02, hp: .12, roll: -.02, LF: [.38, .1], RF: [.4, -.08], LH: [.22, .09, .5], RH: [.2, -.1, .5], cL: .6, cR: .6, poleL: [.2, .9, -.2], poleR: [.2, -.9, -.2], ...e });
KEYS.YC = [[0, yc()], [T_STEPS, yc({ LH: [.12, .1, 1.04], cL: .8, RH: [.3, -.26, 1.18], cR: .1, puR: 1 })],   // juice box at the lips, the other hand waves
  ...Array.from({ length: 4 }, (_, i) => [T_STEPS + .2 + i * .25, yc({ LH: [.12, .1, 1.04], cL: .8, RH: [.3, -.26 - (i % 2 ? .08 : -.04), 1.2], cR: .1, puR: 1 }), 'io']),
  [34.8, yc({ hp: .3, LH: [.2, .09, .5], RH: [.2, -.1, .5] }), 'io'], [36.2, yc({ hp: .32, LH: [.2, .09, .5], RH: [.2, -.1, .5] })],
  [37.9, yc({ hp: -.05, LH: [.46, .06, 1.16], cL: .8, puL: .3 }), 'io'], [DUR, yc({ hp: -.05, LH: [.46, .06, 1.16], cL: .8, puL: .3 })]];   // s025: holds the box up under the sign
const ycFace = t => ({ f: t < 34.71 ? 'happy, level, smile' : t < 36.21 ? 'happy, level, smile' : 'normal, level, dash', live: { blink: [35.4, 38.3].some(b => t > b && t < b + .1) ? 1 : 0, gaze: t < 34.71 ? [-.3, -.4] : t < 36.21 ? [-.5, -.7] : [0, 0], open: 0, blush: win(t, 34.71, 36.21) ? .25 : 0 } });
// ---------------------------------------------------------------- props: the MOON RAMEN bag (crumpled, nine tape strips, receipt), broom, juice box, the abbot's phone
const C = SK.col;
const bagT = texCanvas(256, 256, (c, W, H) => { c.fillStyle = '#ece8dc'; c.fillRect(0, 0, W, H); moonRamenLogo417(c, W, H); c.strokeStyle = 'rgba(90,80,60,.35)'; c.lineWidth = 2;
  const r = rng(7301); for (let i = 0; i < 26; i++) { c.beginPath(); const x = r() * W, y = r() * H; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 90, y + (r() - .5) * 90); c.stroke(); } SK.noise(c, W, H, 2200, .07, rng(7302)); });
const BAG = new THREE.Group(); scene.add(BAG);
{ const g0 = new THREE.BoxGeometry(.3, .18, .3, 6, 4, 6), pa = g0.attributes.position, r = rng(7303);
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i); const k = .012 + .02 * (z + .15) / .3; pa.setXYZ(i, x + (r() - .5) * k, y + (r() - .5) * k * 1.4, z + (r() - .5) * k); }
  g0.computeVertexNormals(); const body = M(g0, cel417('#ffffff', '#8a8478', '#c8c2b4', .2, bagT), .004); body.position.z = .15; BAG.add(body);
  const tape = cel417('#e8dca0', '#8a7a40', null, .5); for (let k = 0; k < 9; k++) { const tp = M(new THREE.BoxGeometry(.045, .186, .012), tape, 0, false); tp.position.set(-.12 + (k % 5) * .06 + (k > 4 ? .03 : 0), 0, .06 + (k > 4 ? .17 : .02) + (k % 2) * .02); tp.rotation.y = (k % 3 - 1) * .5; BAG.add(tp); }
  const rcT = texCanvas(96, 220, (c, W, H) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2a2a'; c.font = '700 13px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.fillText('MOON RAMEN', W / 2, 22); c.font = '10px "DejaVu Sans", Arial'; c.fillText('3-7 Kawa Lane', W / 2, 38);
    c.fillStyle = '#555'; for (let y = 54; y < H - 40; y += 12) c.fillRect(10, y, 30 + ((y * 7) % 40), 4); c.fillStyle = '#2a2a2a'; c.font = '700 16px "DejaVu Sans", Arial'; c.fillText('TUE', W / 2, H - 16); });
  const rc = new THREE.Mesh(new THREE.PlaneGeometry(.075, .17), new THREE.MeshBasicMaterial({ map: rcT, side: THREE.DoubleSide })); rc.position.set(.0, -.096, .2); rc.rotation.set(PI / 2, 0, .06); BAG.add(rc); BAG.userData.receipt = rc;
  const stp = M(new THREE.BoxGeometry(.022, .004, .005), cel417('#c8ccd4', '#5a5e66'), 0, false); stp.position.set(.0, -.099, .28); BAG.add(stp);
  BAG.traverse(x => { x.userData.noCollide = true; }); BAG.visible = false; }
const BROOM = new THREE.Group(); scene.add(BROOM);
{ const hnd = M(new THREE.CylinderGeometry(.014, .016, 1.25, 8).rotateX(PI / 2), C('#c8b070', '#6a5428'), .003); hnd.position.z = .62; BROOM.add(hnd);
  const r = rng(7310); for (let i = 0; i < 40; i++) { const tw = M(new THREE.CylinderGeometry(.004, .002, .34, 4).rotateX(PI / 2), C('#a89058', '#5a4422'), 0, false); const a = r() * PI * 2, rr = r() * .07; tw.position.set(Math.cos(a) * rr, Math.sin(a) * rr * .5, -.1); tw.rotation.set((r() - .5) * .4, (r() - .5) * .5, 0); BROOM.add(tw); }
  const bd = M(new THREE.TorusGeometry(.03, .008, 6, 12), C('#3a2a1a', '#1a0e06'), 0, false); bd.position.z = .06; BROOM.add(bd); BROOM.traverse(x => { x.userData.noCollide = true; }); }
const JUICE = new THREE.Group(); scene.add(JUICE);
{ const jT = texCanvas(64, 96, (c, W, H) => { c.fillStyle = '#f2b830'; c.fillRect(0, 0, W, H); c.fillStyle = '#e86a2a'; c.beginPath(); c.arc(W / 2, H * .55, 18, 0, 7); c.fill(); c.fillStyle = '#5a9a3a'; c.fillRect(W / 2 - 2, H * .55 - 26, 5, 10); c.fillStyle = '#fff'; c.fillRect(6, H - 16, W - 12, 8); });
  const bx = M(new THREE.BoxGeometry(.045, .03, .08), cel417('#ffffff', '#8a6a30', null, .3, jT), .003); JUICE.add(bx); JUICE.userData.box = bx;
  const straw = M(new THREE.CylinderGeometry(.003, .003, .07, 5).rotateX(PI / 2), C('#f4f0e8', '#8a8680'), 0, false); straw.position.set(.008, 0, .07); straw.rotation.y = .3; JUICE.add(straw); JUICE.traverse(x => { x.userData.noCollide = true; }); JUICE.visible = false; }
const PHONE = M(new RoundedBoxGeometry(.06, .025, .13, 2, .008), C('#d8d2c4', '#6a665e', '#aaa498', .5), .004);   // grandpa-era flip phone, pale so it reads against the skin scene.add(PHONE); PHONE.userData.noCollide = true; PHONE.visible = false;
// ---------------------------------------------------------------- the flashback (s019-s021a): the shop, the chef's napkin, grandpa's garden
const CF = chef417('CF'), GP = grandpa417('GP');
const placeEK = (ch, x, y, yaw) => { HOME[ch.who] = [V3(x / ch.s, y / ch.s, 0), yaw]; };
const KPe = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: .014, brow: [.078, 0, .006], ...extra } });
const FLA = { YR: [V3(4.5, 1.2, 0), PI], YC2: [V3(4.45, 1.1, 0), 2.0], CF: [3.95, 2.2, -1.14], YG: [V3(2.4, 5.0, 0), -PI / 2], GP: [2.15, 3.45, PI / 2] };
// the chef: the napkin in his left hand, the ladle taps it twice, then points at it
KEYS.CF = [[0, KPe({ LH: [.36, .1, 1.02], cL: .7, RH: [.35, -.12, 1.15], cR: .9, lean: .1 })], [29.6, KPe({ LH: [.36, .1, 1.02], cL: .7, RH: [.35, -.12, 1.15], cR: .9, lean: .1 })],
  [29.8, KPe({ LH: [.36, .1, 1.02], cL: .7, RH: [.37, .02, 1.07], cR: .9, lean: .14, hp: .25 }), 'snap'], [29.95, KPe({ LH: [.36, .1, 1.02], cL: .7, RH: [.37, -.02, 1.13], cR: .9, lean: .14, hp: .25 }), 'out'],
  [30.05, KPe({ LH: [.36, .1, 1.02], cL: .7, RH: [.37, .02, 1.07], cR: .9, lean: .14, hp: .25 }), 'snap'], [30.4, KPe({ LH: [.38, .08, 1.06], cL: .7, RH: [.44, -.02, 1.2], cR: .9, lean: .12, hp: .1 }), 'io'], [DUR, KPe({ LH: [.38, .08, 1.06], cL: .7, RH: [.44, -.02, 1.2], cR: .9, lean: .12, hp: .1 })]];
CF.faceAt = t => t > 30.4 ? look2('smirk', { brow: [.078, -.025, .006] }) : look2('curve', { mc: -.008, brow: [.078, .03, 0] });
// grandpa: looks at her, at the bag, at the sky; the smile; winks at the bonsai (head right); the old phone to his ear
KEYS.GP = [[0, KPe({ LH: [-.1, .12, .8], RH: [-.1, -.12, .8], cL: .6, cR: .6 })], [31.15, KPe({ LH: [-.1, .12, .8], RH: [-.1, -.12, .8], cL: .6, cR: .6, hp: .05 })],
  [31.35, KPe({ LH: [-.1, .12, .8], RH: [-.1, -.12, .8], cL: .6, cR: .6, hp: .32 }), 'io'], [31.6, KPe({ LH: [-.1, .12, .8], RH: [-.1, -.12, .8], cL: .6, cR: .6, hp: -.32 }), 'io'],
  [31.8, KPe({ LH: [-.1, .12, .8], RH: [-.1, -.12, .8], cL: .6, cR: .6, hp: 0, hyw: -.55 }), 'io'], [32.05, KPe({ LH: [-.1, .12, .8], RH: [.04, -.16, 1.42], cR: .8, hp: 0, hyw: -.2 }), 'io'], [DUR, KPe({ LH: [-.1, .12, .8], RH: [.04, -.16, 1.42], cR: .8, hyw: -.2 })]];
GP.faceAt = t => win(t, 31.8, 32.0) ? { open: 1, wink: 1, look: { mouth: 'smirk', mw: .03, brow: [.078, 0, .006] } } : look2('curve', { mc: .018, mw: .028 });
// Yuna in the raincoat: standing keys for the flashback (rig units, the root carries the place)
{ const ys = (e = {}) => tkAt(0, { hz: .9, roll: -.03, hp: .05, LF: [.08, .1], RF: [-.02, -.09], LH: [.05, .2, .76], RH: [.08, -.16, .8], cL: .7, cR: .5, ...e });
  KEYS.YC.push([27.7, ys({ RH: [.22, -.3, 1.5], cR: .6, puR: .2, hp: -.08 }), 'snap'], [29.3, ys({ RH: [.22, -.3, 1.5], cR: .6, puR: .2, hp: -.08 })],
    [29.4, ys({ hp: .1 }), 'snap'], [29.95, ys({ hp: .1 })], [30.3, ys({ lean: .55, hp: .35, LH: [.12, .12, .72], RH: [.12, -.12, .72] }), 'io'], [30.7, ys({ lean: .55, hp: .35, LH: [.12, .12, .72], RH: [.12, -.12, .72] })],
    [30.9, ys({ hp: .05 }), 'snap'], [31.1, ys({ lean: .25, hp: .2 }), 'io'], [31.5, ys({ hp: .0 }), 'io'], [T_STEPS - .02, ys({ hp: .0 })]);
  KEYS.YC.sort((a, b) => a[0] - b[0]); }
const ycFlash = t => ({ f: t < 29.38 ? 'normal, raised, dash' : t < 30.88 ? 'normal, level, dash' : 'normal, level, dash', live: { blink: [28.6, 31.3].some(b => t > b && t < b + .1) ? 1 : 0, gaze: t < 29.38 ? [.2, .1] : [0, 0], open: 0, blush: 0 } });
const PLAQ = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ map: texCanvas(256, 256, (c, W, H) => { c.fillStyle = '#ece8dc'; c.fillRect(0, 0, W, H); moonRamenLogo417(c, W, H); c.strokeStyle = '#3a2a1a'; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10); }) }));
PLAQ.position.set(4.94, 1.62, 1.75); PLAQ.rotation.set(PI / 2, -PI / 2, 0); scene.add(PLAQ);   // the MOON RAMEN plaque over the pass-through (the same logo as the bag)
const RCPT = BAG.userData.receipt.clone(); RCPT.material = BAG.userData.receipt.material; scene.add(RCPT); RCPT.scale.setScalar(1.3);
const NAPK = new THREE.Mesh(new THREE.PlaneGeometry(.22, .16), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: texCanvas(220, 160, (c, W, H) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a2218'; c.lineWidth = 4; c.setLineDash([10, 7]); c.beginPath(); c.moveTo(20, 130); c.lineTo(60, 130); c.lineTo(60, 80); c.lineTo(120, 80); c.lineTo(120, 45); c.lineTo(185, 45); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(172, 45); c.lineTo(185, 22); c.lineTo(198, 45); c.closePath(); c.stroke(); c.fillStyle = '#b8302a'; c.beginPath(); c.arc(20, 130, 8, 0, 7); c.fill(); c.fillStyle = '#2a2218'; c.font = '700 16px "DejaVu Sans", Arial'; c.fillText('GRANDPA', 140, 72); }) }));
scene.add(NAPK); for (const m of [PLAQ, RCPT, NAPK]) m.userData.noCollide = true;
// ---------------------------------------------------------------- the cable car: u where it passes step 600 (closest approach), its glide
TS.cableCar(0, { show: false });
let U600 = 0; { let best = 1e9; for (let i = 0; i <= 400; i++) { const u = i / 400, c = TS.cableCar(u, { show: false }); const d = Math.hypot(c.pos.x - SP600.pos.x, c.pos.y - SP600.pos.y); if (d < best) { best = d; U600 = u; } } }
const carU = t => U600 - .004 + (t - T_STEPS) * .0016;
let CARNOW = null;
// the carved "600" on that step's riser (c07_s022 anchor 7), and a warm key for the profile bow (s007 read against the dark door)
{ const h0 = SP600.heading, dn = V3(-Math.cos(h0), -Math.sin(h0), 0), pl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .17), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false,
    map: texCanvas(256, 64, (c, W, H) => { c.font = '900 50px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,36,30,.5)'; c.fillText('600', W / 2 + 3, H / 2 + 4); c.fillStyle = '#f6f3ea'; c.fillText('600', W / 2, H / 2); }) }));
  pl.position.copy(SP600.pos).addScaledVector(dn, (SP600.run || .4) / 2 + .01).add(V3(0, 0, -(SP600.rise || .2) / 2)); pl.up.set(0, 0, 1); pl.lookAt(pl.position.clone().add(dn)); pl.userData.noCollide = true; TS.group.add(pl); }
const KEYL = new THREE.PointLight(0xffd8a8, 0, 5, 1.2); scene.add(KEYL);
tkInk2(scene);
// ---------------------------------------------------------------- shots
const yHead = a => yunaHead(a);
const SH = [
  { id: 's001', t0: 0, set: 'gate', cam: () => [V3(-3.6, -1.35, -.45), V3(-.65, .1, 1.9), 28] },
  { id: 's002', t0: 1.4, set: 'gate', cam: () => [V3(-2.5, -.75, .02), V3(-.95, .1, .12), 35], dof: { focus: V3(-.7, .05, .05), aperture: .05 } },
  { id: 's003', t0: 2.9, set: 'gate', cam: u => { const hd = kHead(); return [V3(.6, -.75, 1.62), hd.clone().add(V3(0, 0, -.06)), 52]; /* static: no push into the face (user 2026-12-17) */ }, dof: { focus: 'kirito', aperture: .06 } },
  { id: 's004', t0: 4.4, set: 'gate', cam: u => { const hd = yHead(YT); return [V3(-1.75, .45, 1.5), hd.clone().add(V3(0, 0, -.3)), 35]; }, dof: { focus: 'yuna', aperture: .05 }, hideK: true },   // medium: her, the doorway, the yard
  { id: 's005', t0: 5.8, set: 'gate', cam: () => [V3(-3.1, 1.6, 1.45), V3(-.6, -.4, 1.1), 30] },
  { id: 's006', t0: 6.5, set: 'gate', cam: () => [V3(-14, -3, -3), V3(0, 0, 6), 24] },
  { id: 's007', t0: 8.0, set: 'gate', cam: () => [V3(-.8, -1.95, 1.15), V3(-.66, .2, 1.22), 30] },
  { id: 's008', t0: 9.5, set: 'gate', cam: () => [V3(-3.0, .35, 1.5), V3(-.55, -.32, 1.2), 30], dof: { focus: 'yuna', aperture: .03 } },
  { id: 's010', t0: 13.46, set: 'gate', cam: () => { const b = BAG.position.clone().add(V3(0, 0, .15)), d = HK[0].clone().sub(b).setZ(0).normalize(); return [b.clone().addScaledVector(d, .55).add(V3(0, 0, .1)), b, 45]; }, dof: { focus: 'bag', aperture: .05 } },
  { id: 's011', t0: 15.21, set: 'gate', cam: (u, t) => { const hd = yHead(YT), up = eio((t - 16.25) / .4), tg = hd.clone().add(V3(0, 0, -.25)).lerp(CROWP.clone().add(V3(0, 0, -.3)), up); return [V3(-9.5, -1.2, 1.2), tg, lerp(75, 55, up)]; } },
  { id: 's012', t0: 17.33, set: 'gate', cam: () => { const hd = kHead(); return [hd.clone().add(V3(1.1, -1.0, -.1)), hd.clone().add(V3(0, 0, -.25)), 35]; /* medium close: chest up, the door behind */ }, dof: { focus: 'kirito', aperture: .06 } },
  { id: 's013', t0: 19.7, set: 'gate', cam: () => [V3(-3.3, -.35, 1.6), V3(.5, -.55, 1.05), 28], dof: { focus: 'abbot', aperture: .025 } },   // wide: the gate, the three of them, the yard
  { id: 's015', t0: 21.98, set: 'gate', cam: () => { const hd = abbotHead(AB); return [hd.clone().add(V3(-.92, .1, .03)), hd.clone().add(V3(0, 0, -.05)), 55]; }, dof: { focus: 'abbot', aperture: .07 } },
  { id: 's016', t0: 23.48, set: 'gate', cam: () => [V3(.0, 1.45, 1.45), V3(.2, -.55, 1.15), 28], dof: { focus: 'abbot', aperture: .03 } },
  { id: 's017', t0: 24.98, set: 'gate', cam: () => [WR.clone().add(V3(-1.45, -.25, .55)), WR.clone().add(V3(.25, -.12, .2)), 32], /* medium: the old man at his wrist, both faces */ dof: { focus: WR, aperture: .03 } },
  { id: 's018', t0: 26.48, set: 'gate', cam: u => { const rc = BAG.userData.receipt.getWorldPosition(V3()), n = BAG.userData.receipt.getWorldDirection(V3()); return [rc.clone().addScaledVector(n, lerp(.42, .2, eio(u / 1.4))), rc, 40]; } },
  { id: 's019', t0: T_FB, set: 'ramen', cam: u => [V3(lerp(2.75, 2.95, eio(u / 1.5)), 1.05, 1.5), V3(4.6, 1.35, 1.62), 38], dof: { focus: 'yc', aperture: .025 } },
  { id: 's020', t0: 29.38, set: 'ramen', cam: () => [V3(2.85, 2.65, 1.55), V3(4.2, 1.45, 1.22), 30], dof: { focus: 'napkin', aperture: .02 } },
  { id: 's021a', t0: 30.88, set: 'grandpa', cam: u => [V3(lerp(3.4, 3.15, eio(u / 1.2)), lerp(6.9, 6.2, eio(u / 1.2)), 1.45), V3(2.4, 3.55, 1.05), 35], dof: { focus: 'gp', aperture: .02 } },
  { id: 's021b', t0: T_PHONE, set: 'gate', cam: () => { const hd = abbotHead(AB), f = V3(Math.cos(PI * .8), Math.sin(PI * .8), 0); return [hd.clone().addScaledVector(f, .6).add(V3(-f.y * .7, f.x * .7, .02)), hd.clone().add(V3(-f.y * .12, f.x * .12, -.05)), 45]; }, dof: { focus: 'abbot', aperture: .025 } },
  { id: 's022', t0: T_STEPS, set: 'steps', cam: () => { const c = CARNOW, sp = SP600.pos; return [sp.clone().add(V3(-11, -24, 10)), sp.clone().add(V3(0, 0, 1)).lerp(c.pos, .45), 30]; } },
  { id: 's023', t0: 34.71, set: 'steps', cam: (u, t) => { const hd = yHead(YC), c = CARNOW; const n = c.window.clone().sub(c.seat).setZ(0).normalize(), f = c.sign.clone().sub(c.seat).setZ(0).normalize(); return [hd.clone().addScaledVector(f, .7).addScaledVector(n, .28).add(V3(0, 0, -.02)), hd.clone().add(V3(0, 0, -.04)), 40]; }, dof: { focus: 'yc', aperture: .05 } },
  { id: 's024', t0: 36.21, set: 'steps', cam: () => { const sp = SP600.pos; return [sp.clone().add(V3(-120, -170, 40)), sp.clone().add(V3(40, 25, 30)), 30]; } },
  { id: 's025', t0: T_BACK, set: 'steps', cam: () => { const sg = CARNOW.sign, hd = yHead(YC), jb = JUICE.position.clone(); const f = sg.clone().sub(CARNOW.seat).setZ(0).normalize(); const n = CARNOW.window.clone().sub(CARNOW.seat).setZ(0).normalize(); return [jb.clone().addScaledVector(f, -.3).addScaledVector(n, .08).add(V3(0, 0, .1)), jb.clone().lerp(sg, .45), 24]; }, dof: { focus: 'sign', aperture: .02 } },
  { id: 's026', t0: 39.21, set: 'gate', cam: () => [V3(2.5, -.65, 1.4), V3(-.5, -.65, 1.22), 32], dof: { focus: 'kirito', aperture: .03 } },
  { id: 's027', t0: 40.71, set: 'gate', cam: () => { const sp = abbotScrollPoint(AB), n = AB.o.sheet.getWorldDirection(V3()); return [sp.clone().addScaledVector(n, -.48).add(V3(0, 0, .03)), sp, 45]; }, dof: { focus: 'scroll', aperture: .05 } },
  { id: 's028', t0: 42.21, set: 'gate', cam: (u) => [V3(13.5, -1.5, 3.2), V3(.5, -.6, 1.3), lerp(28, 27, u / 1.5)] },
];
// RETIME to the tightened narration (lead 2026-12-17: cut on the voice): [new start, shot, old start, speed]. The scene's keys, events and
// cameras are written on the old shot clock (yml t0s); each shot plays an old window at `speed` so every cut lands on its sentence.
let REALT = 0;
const WARP = [[0, 's001', .4, 1], [.9, 's002', 1.75, 1], [1.61, 's003', 2.9, .84], [3.4, 's004', 4.4, 1], [4.5, 's005', 5.8, 1], [5.3, 's006', 6.6, 1], [6.0, 's007', 8.0, .577],
  [8.6, 's008', 9.5, .815], [13.46, 's010', 13.46, 1], [15.21, 's011', 15.21, 1], [17.33, 's012', 17.33, 1], [19.7, 's013', 19.7, 1], [21.98, 's015', 21.98, 1], [22.86, 's016', 23.55, 1],
  [23.69, 's017', 25.1, 1], [24.9, 's018', 26.9, 1], [25.88, 's019', 27.88, .877], [27.59, 's020', 29.38, .79], [29.48, 's021a', 30.88, .5], [31.9, 's021b', 32.1, .86],
  [33.3, 's022', 33.31, 1], [34.27, 's023', 34.71, 1], [35.0, 's024', 36.21, 1], [35.71, 's025', 37.71, 1], [37.21, 's026', 39.21, .893], [38.89, 's027', 40.71, .735], [40.93, 's028', 42.21, .54]];
const warpAt = tr => { let i = 0; for (let k = 0; k < WARP.length; k++) if (tr >= WARP[k][0] - 1e-6) i = k; const e = WARP[i], n1 = i + 1 < WARP.length ? WARP[i + 1][0] : DUR;
  return { id: e[1], o0: e[2], old: e[2] + (tr - e[0]) * e[3], frac: clamp((tr - e[0]) / (n1 - e[0]), 0, 1) }; };
// camera life (user 2026-12-17: "the camera moves, changes angle; few push-ins"): per shot an arc round the target (rad), a side slide (m),
// a crane (m), eased over the shot; the push-ins stay only on s018 (the receipt) and s021a (grandpa)
const MOVE = { s001: { crane: .5, arc: -.08 }, s004: { slide: .25 }, s005: { arc: .18 }, s006: { slide: 1.5, crane: .6 }, s007: { slide: .35 }, s008: { arc: .28 }, s010: { arc: .3 },
  s012: { arc: -.12 }, s013: { slide: .6, crane: .2 }, s015: { arc: .1 }, s016: { arc: .22 }, s017: { arc: -.2 }, s019: { slide: .3 }, s020: { arc: .2 }, s022: { slide: 3, crane: 1 },
  s024: { arc: .05 }, s026: { arc: .2, slide: .2 }, s027: { arc: .25 }, s028: { crane: 1.2, slide: 1.0 } };
function moveCam(id, p, q, k) { const m = MOVE[id]; if (!m) return p; const e = eio(k) - .5, d = p.clone().sub(q), out = q.clone();
  if (m.arc) d.applyAxisAngle(V3(0, 0, 1), m.arc * e); out.add(d); const side = V3(-d.y, d.x, 0).normalize();
  if (m.slide) out.addScaledVector(side, m.slide * e); if (m.crane) out.z += m.crane * e; return out; }
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x.t0 - 1e-6) s = x; return s; };
// ---------------------------------------------------------------- 2D: the green cartoon cloud, the paper flap, leaves wipe
function greenCloud(x, y, s, age) { if (age < 0) return; const k = eo(age / .25), r = 34 * PXS * s * k, rise = age * 70 * PXS * s; g.save(); g.globalAlpha = sat(1.6 - age * .9);
  const P = [[0, 0, 1], [-.9, .2, .75], [.9, .25, .8], [-.4, -.6, .8], [.5, -.55, .75], [0, -1.0, .6]];
  for (const pass of [0, 1]) for (const [dx, dy, rr] of P) { g.beginPath(); g.arc(x + dx * r * 1.1, y - rise + dy * r * 1.1 + Math.sin(age * 6 + dx * 3) * 3 * PXS, r * rr + (pass ? 0 : 4 * PXS), 0, 7); g.fillStyle = pass ? '#8fd45a' : '#1e2a14'; g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.arc(x - r * .35, y - rise - r * .35, r * .28, 0, 7); g.fill();
  g.strokeStyle = '#1e2a14'; g.lineWidth = 3 * PXS * s; g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * r * .5 - 6 * PXS, y - rise - r * .1 - 6 * PXS); g.lineTo(x + d * r * .5 + 6 * PXS, y - rise - r * .1 + 6 * PXS); g.moveTo(x + d * r * .5 + 6 * PXS, y - rise - r * .1 - 6 * PXS); g.lineTo(x + d * r * .5 - 6 * PXS, y - rise - r * .1 + 6 * PXS); g.stroke(); }
  g.restore(); }
function paperFlap(u, dir = 1) { if (u <= 0 || u >= 1) return; const a = u * PI, x0 = dir > 0 ? 0 : w, wd = Math.abs(Math.cos(a)) * w, sh = Math.sin(a);
  g.save(); g.fillStyle = u < .5 ? '#f3ead6' : '#e8dcc0'; g.beginPath(); const xa = dir > 0 ? x0 + (u < .5 ? w - wd : 0) : x0 - (u < .5 ? w - wd : 0), xb = dir > 0 ? (u < .5 ? w : wd) : (u < .5 ? 0 : w - wd);
  g.moveTo(Math.min(xa, xb), -sh * 30 * PXS); g.lineTo(Math.max(xa, xb), sh * 10 * PXS); g.lineTo(Math.max(xa, xb), h + sh * 10 * PXS); g.lineTo(Math.min(xa, xb), h + sh * 30 * PXS); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(80,60,30,.5)'; g.lineWidth = 2 * PXS; g.stroke(); g.fillStyle = `rgba(0,0,0,${.25 * sh})`; g.fillRect(0, 0, w, h); g.restore(); }
function leavesWipe(u) { if (u <= 0) return; const r = rng(7340); g.save(); for (let i = 0; i < 70; i++) { const y0 = r() * h, sp = .7 + r() * .6, x = (u * sp * 2.2 - .6 - r() * .5) * w, y = y0 + Math.sin(u * 8 + i) * 30 * PXS, s = (10 + r() * 16) * PXS;
  g.save(); g.translate(x, y); g.rotate(u * 9 + i); g.fillStyle = ['#d8462a', '#e86a2a', '#b8302a', '#f0a040'][i % 4]; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * PI * 2 / 5 - PI / 2; g.lineTo(Math.cos(a) * s, Math.sin(a) * s); g.lineTo(Math.cos(a + PI / 5) * s * .45, Math.sin(a + PI / 5) * s * .45); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(60,20,10,.6)'; g.lineWidth = 1.5 * PXS; g.stroke(); g.restore(); }
  g.restore(); }
// ---------------------------------------------------------------- frame
window.renderFrame = tReal => {
  REALT = tReal; const WE = warpAt(tReal), t = WE.old;   // the story clock (all keys) runs on the shot's old window; voices stay on the real clock
  cache.clear();
  const S = SH.find(x => x.id === WE.id), u = t - WE.o0, steps = S.set === 'steps';
  const flash = S.set === 'ramen' || S.set === 'grandpa';
  TG.show(!steps && !flash); TS.show(steps); RS.show(S.set === 'ramen'); GH.show(S.set === 'grandpa');
  if (steps) { TS.env(); TS.live(t); } else if (S.set === 'ramen') { RS.env(); RS.postcard(0); RS.wipe(0); RS.live(t); } else if (S.set === 'grandpa') { GH.env(); GH.shoji(1); GH.night(0); GH.tv(0); GH.live(t); } else { TG.env(); TG.door(doorU(t), 0); }
  // the crow: roof; tilts at the closed gate; falls off on the cloud; sits on his head in s026
  const crowNow = () => { if (t < 6.5) TG.crow('roof', t, CROWP); else if (t < 8.0) TG.crow('tilt', t, CROWP); else if (t < T_FALL) TG.crow('roof', t, CROWP); else if (t < 17.4) TG.crow('fall', t - T_FALL, CROWP); else if (t < 39.21) TG.crow('hide', t); else if (t < 40.71) TG.crow('head', t, kHead().add(V3(-.02, 0, R_HEAD - .02))); else TG.crow('hide', t); TG.live(t); };
  // homes: Kirito on the gate step, or on step 600 during s022-s024
  HOME.K = win(t, T_STEPS, T_BACK) ? HKS : HK;
  const car = steps ? TS.cableCar(carU(t), { show: true, t }) : (TS.cableCar(0, { show: false }), null); CARNOW = car;
  if (car) { const yawC = Math.atan2(car.window.y - car.seat.y, car.window.x - car.seat.x) - PI / 2; YC.root.position.copy(car.seat).add(V3(0, 0, -.38)); HOME.YC = [V3(), Math.atan2(car.seat.y - car.sign.y, car.seat.x - car.sign.x) + PI]; void yawC; }   // tkActor: the root carries the home
  // cast
  SceneCollision.beat = { disableSeparation: true };
  const kVis = !(S.hideK || flash || S.id === 's021b' || S.id === 's025' || S.id === 's027' || (steps && S.id === 's023'));
  KR.robe.show(kVis); kirVisible(KR.ch, kVis); KR.ch.o.chest.visible = false; for (const sd of ['L', 'R']) { KR.ch.o['sleeve' + sd].visible = false; KR.ch.o['crop' + sd].visible = false; }   // the robe covers his shirt
  const KJ = KR.draw(t); void KJ; if (!steps) crowNow();
  { const yf = yFace(t); YT.face = yf.f; YT.live = yf.live; } tkPose(YT, t); tkShow(YT, !steps && !flash && S.id !== 's021b' && S.id !== 's012' && S.id !== 's003');
  if (flash) { const H0 = S.id === 's019' ? FLA.YR : S.id === 's020' ? FLA.YC2 : FLA.YG; YC.root.position.copy(H0[0]); HOME.YC = [V3(), H0[1]]; }
  { const yf = flash ? ycFlash(t) : ycFace(t); YC.face = yf.f; YC.live = yf.live; } tkPose(YC, t); tkShow(YC, (steps && S.id !== 's024') || flash);
  CF.root.visible = S.set === 'ramen'; GP.root.visible = S.set === 'grandpa'; CF.ladle = true; GP.beads = false; GP.scissors = false;
  if (S.set === 'ramen') { placeEK(CF, FLA.CF[0], FLA.CF[1], FLA.CF[2]); poseChar(CF, t); } if (S.set === 'grandpa') { placeEK(GP, FLA.GP[0], FLA.GP[1], FLA.GP[2]); poseChar(GP, t); }
  PLAQ.visible = S.set === 'ramen'; RCPT.visible = S.id === 's019'; if (RCPT.visible) { RCPT.position.copy(YC.o.glR.getWorldPosition(V3())).add(V3(-.03, 0, .1)); RCPT.rotation.set(PI / 2, 0, -PI / 2); }
  NAPK.visible = S.id === 's020'; if (NAPK.visible) { NAPK.position.copy(CF.o.glL.getWorldPosition(V3())).add(V3(0, 0, .03)); NAPK.rotation.set(-.9, 0, FLA.CF[2] + PI / 2); }
  AB.eyes = win(t, 22.3, 22.6) ? 'calm' : 'calm'; AB.glint = win(t, 22.35, 22.75) ? sat(1 - Math.abs(t - 22.55) / .2) : 0; AB.mouth = openOf(AL.stateAt(REALT)) ? 'talk' : win(t, 25.9, 27) || win(t, 24.1, 24.6) ? 'smile' : null; AB.open = openOf(AL.stateAt(REALT));
  AB.writing = win(t, 20.5, 21.4) || win(t, 24.6, 26.7) ? 0 : 1; AB.ink = .3 + .5 * sat((t - 18) / 25); AB.scroll = !win(t, T_PHONE - .5, T_STEPS); AB.gaze = win(t, 25.0, 26.7) ? [.2, -.6] : [0, .3];
  tkPose(AB, t); tkShow(AB, !steps && !flash);
  // props
  const yL = YT.o.glL.getWorldPosition(V3()), yR = YT.o.glR.getWorldPosition(V3());
  BAG.visible = !steps && !flash && t >= 9.9 && t < T_FB; if (BAG.visible) { BAG.position.copy(yL).lerp(yR, win(t, 19.95, 26.45) ? 1 : .5).add(V3(0, 0, win(t, 19.95, 26.45) ? -.3 : -.2));   // one hand while the other fixes his glasses
 BAG.rotation.set(0, 0, Math.atan2(HK[0].y - BAG.position.y, HK[0].x - BAG.position.x) + PI / 2); }
  if (flash) { BAG.visible = true; BAG.position.copy(YC.o.glL.getWorldPosition(V3())).add(V3(0, 0, -.3)); BAG.rotation.set(0, 0, HOME.YC[1]); BAG.scale.setScalar(.85); }
  else if (steps && S.id !== 's024') { const sp = car.seat; BAG.visible = true; const hip = YC.o.glL.getWorldPosition(V3()); BAG.position.copy(sp).lerp(hip, .25).add(V3(0, 0, .02)); BAG.position.z = sp.z + .1; BAG.rotation.set(0, 0, HOME.YC[1]); BAG.scale.setScalar(.8); } else BAG.scale.setScalar(1);
  BROOM.visible = !steps && !flash;
  if (t < 9.3 || t >= 40.75) { const a = YT.o.glR.getWorldPosition(V3()), b = YT.o.glL.getWorldPosition(V3()), d = a.clone().sub(b).normalize(); BROOM.position.copy(b).addScaledVector(d, -.5); BROOM.quaternion.setFromUnitVectors(V3(0, 0, 1), d); if (BROOM.position.z < .2) BROOM.position.z = .2; }
  else { BROOM.position.set(-.05, -1.75, .0); BROOM.quaternion.setFromEuler(new THREE.Euler(.0, -.22, 0)); }   // leaned against the door post
  JUICE.visible = (steps && S.id !== 's024') || win(t, T_BACK, 40.71); if (JUICE.visible) { const hd = steps ? YC.o.glL.getWorldPosition(V3()) : YT.o.glL.getWorldPosition(V3()); JUICE.position.copy(hd).add(V3(0, 0, .03)); JUICE.rotation.set(0, 0, steps ? HOME.YC[1] : PI);
    const sq = S.id === 's025' ? 1 - .35 * sat((t - 38.3) / .5) : 1; JUICE.userData.box.scale.set(1, sq, 1); }
  PHONE.visible = S.id === 's021b' || (S.id === 's021a' && t > 31.95); if (S.id === 's021a' && PHONE.visible) { PHONE.position.copy(GP.o.glR.getWorldPosition(V3())).add(V3(0, 0, .04)); PHONE.rotation.set(0, 0, PI / 2); } else if (PHONE.visible) { PHONE.position.copy(AB.o.glL.getWorldPosition(V3())).lerp(abbotHead(AB), .25); PHONE.rotation.set(0, 0, PI * .8 + PI / 2); }
  KEYL.intensity = S.id === 's007' ? 3.5 : 0; if (S.id === 's007') KEYL.position.copy(kHead()).add(V3(-.2, -1.3, .3));
  // camera
  let [p, q, lens] = S.cam(u, t);
  if (S.id === 's011' && t > T_FALL && t < T_FALL + .3) p = p.clone().add(V3(0, 0, .01 * Math.sin(t * 90)));
  if (S.id === 's005' && win(t, T_SHUT, T_SHUT + .15)) { const k = Math.exp(-(t - T_SHUT) * 20); p = p.clone().add(V3(.01 * k * Math.sin(t * 120), 0, .008 * k)); }
  p = moveCam(S.id, p, q, WE.frac);
  if (globalThis.CAMO && globalThis.CAMO(S)) [p, q, lens] = globalThis.CAMO(S);
  if (globalThis.DBGT && Math.abs(t - globalThis.DBGT) < .02) console.log('DBG', S.id, 'abL', AB.o.glL ? AB.o.glL.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(',') : 'none', 'abH', abbotHead(AB).toArray().map(v => v.toFixed(2)).join(','), 'ph', PHONE.visible, 'sign', CARNOW ? CARNOW.sign.toArray().map(v => v.toFixed(2)).join(',') : '-', 'ycL', YC.o.glL.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'jv', JUICE.visible, 'abR', AB.o.glR.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'WR', WR.toArray().map(v => v.toFixed(2)).join(','), 'kwr', KR.ch.o.glR.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'cam', p.toArray().map(v => v.toFixed(2)).join(','), 'q', q.toArray().map(v => v.toFixed(2)).join(','), 'juice', JUICE.position.toArray().map(v => v.toFixed(2)).join(','), 'seat', car ? car.seat.toArray().map(v => v.toFixed(2)).join(',') : '-', 'yc', yHead(YC).toArray().map(v => v.toFixed(2)).join(','));
  cam.near = steps && (S.id === 's022' || S.id === 's024') ? .5 : .03; cam.far = steps ? 9000 : 600; look(p, q, lens);
  let dof = S.dof ? { ...S.dof } : null;
  if (dof && dof.focus) { const f = dof.focus, tgt = f.isVector3 ? f : { kirito: kHead(), yuna: yHead(YT), yc: yHead(YC), abbot: abbotHead(AB), bag: BAG.position, napkin: NAPK.position, gp: GP.o.head ? GP.o.head.getWorldPosition(V3()) : V3(2.4, 3.45, 1.2), scroll: abbotScrollPoint(AB), sign: CARNOW ? CARNOW.sign : V3() }[f]; dof.focus = cam.position.distanceTo(tgt);
    // user 2026-12-17: no blur in front, only behind: focus on the NEAREST face in frame (its front surface), so nothing between the lens and
    // the subjects goes soft; the composer's circle of confusion then only grows behind them (compose417dof is symmetric: see docs/requests)
    const heads = [KR.ch.o.head.visible !== false && kVis ? kHead() : null, YT.root.visible ? yHead(YT) : null, YC.root.visible ? yHead(YC) : null, AB.root.visible ? abbotHead(AB) : null].filter(Boolean);
    for (const hd0 of heads) { const pr = hd0.clone().project(cam); if (pr.z < 1 && Math.abs(pr.x) < 1.05 && Math.abs(pr.y) < 1.05) dof.focus = Math.min(dof.focus, cam.position.distanceTo(hd0)); }
    dof.focus = Math.max(.15, dof.focus - R_HEAD * .9); }
  grade(t, 0, dof);
  // ---------------------------------------------------------------- 2D layer
  const kh = KR.ch.o.head, kc = kh.getWorldPosition(V3()), khw = (a2, b2, l = .01) => kh.localToWorld(proj(a2, b2, l).clone());
  const kTop = S2(kc.clone().add(V3(0, 0, R_HEAD))), kC = S2(kc), kR = Math.hypot(kTop[0] - kC[0], kTop[1] - kC[1]) / 100;
  const kFront = khw(0, 0, 0).sub(kc).dot(cam.position.clone().sub(kc)) > 0 && kC[2] < 1 && kh.visible !== false;
  const tagAt = (spin = 0) => { const tw = kc.clone().add(V3(0, 0, R_HEAD + .2 + .01 * Math.sin(t * 2.1))), tg = S2(tw), tr = S2(tw.clone().add(V3(0, .17, 0))); if (tg[2] < 1) ST.pillTag(tg[0], tg[1], Math.max(.35, Math.abs(tr[0] - tg[0]) * 2 / (220 * PXS)), 'VOW · DAY 0', spin, t); };
  if (S.id === 's002' && t > T_LAND - .1) ST.odometer(w * .74, h * .2, 1000, sat((t - T_LAND + .1) / .45), .8);
  if (S.id === 's003' && t > T_TAG) { const k = eo((t - T_TAG) / .2); if (k > .05) tagAt(); }
  if (S.id === 's004') { const age = t - 4.4, gl0 = .12 + .45 * sat((age - .6) / .5); ST.pinkSparkles(age, sat(age / .25) * (age > 1.15 ? sat(1 - (age - 1.15) / .2) : 1) * (Math.floor(t * 15) % 3 === 0 ? .35 : 1), { glitch: gl0 * (Math.floor(t * 30) % 2 ? 1 : .4) }); }
  if (S.id === 's005' && t > T_SHUT && kc) { const sp = S2(kc.clone().add(V3(-.04, .12, .05))); ST.sweatDrop(sp[0], sp[1], .9 * Math.max(.5, kR), t - T_SHUT, 40 * PXS); }
  if (S.id === 's011' && t > T_CLOUD) { const bp = S2(BAG.position.clone().add(V3(0, 0, .35))); greenCloud(bp[0], bp[1], 1.1, t - T_CLOUD); }
  if (S.id === 's012') { if (kFront) { const cL = S2(khw(.105, -.055)), cR = S2(khw(-.105, -.055)); ST.blushGlow(cL, cR, 26 * kR, (Math.floor(t * 10) % 3 ? .9 : .3) * sat((t - 17.6) / .3)); } tagAt(win(t, 18.3, 18.9) ? (t - 18.3) / .6 : 0); }
  if (S.id === 's018' && t > T_FB - .2) paperFlap((t - T_FB + .2) / .4, 1);
  if (flash) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,226,180,.55)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; const v = g.createRadialGradient(w / 2, h / 2, h * .35, w / 2, h / 2, w * .7); v.addColorStop(0, 'rgba(60,40,20,0)'); v.addColorStop(1, 'rgba(60,40,20,.45)'); g.fillStyle = v; g.fillRect(0, 0, w, h); g.restore();   // warm-faded memory
    if (t > T_PHONE - .2) paperFlap((t - T_PHONE + .2) / .4, 1); }
  if (S.id === 's021b' && t > T_STEPS - .2) paperFlap((t - T_STEPS + .2) / .4, -1);
  if (S.id === 's026') { tagAt(); if (kFront) { const sp = S2(khw(-.16, .1, .03)); ST.sweatDrop(sp[0] + 14 * kR, sp[1], .9 * kR, t - 39.21, 40 * PXS * kR); } }
  if (S.id === 's028') { tagAt(); leavesWipe((t - 43.1) / .6); }
};
// ---------------------------------------------------------------- motion QA (rule 5): set globalThis.QA417 = true; every 1/6 s it renders the frame and logs
// QA lines: BODY_THROUGH (a wrist, elbow or forearm point inside another actor's head sphere or torso capsule), SET_THROUGH (a wrist or head
// inside a set collider), and the solver's residual penetrations (SceneCollision.report).
function qa417() {
  const segPt = (p, a, b) => { const ab = b.clone().sub(a), k = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, k); };
  const ev = [];
  for (let f = 0; f <= Math.floor(DUR * 6); f++) { const tr = f / 6; window.renderFrame(tr); const t = warpAt(tr).old;
    const A = [];
    if (KR.ch.o.head.visible !== false && KR.ch.o.head.parent && KR.ch.o.head.parent.visible !== false) A.push({ id: 'K', W: KR.pose(t), sc: 1 });
    for (const [id, a, sc] of [['YT', YT, .95], ['YC', YC, .95], ['AB', AB, .74]]) if (a.root.visible && a.W) A.push({ id, W: a.W, sc });
    for (const a of A) for (const b of A) { if (a === b) continue;
      for (const sd of ['L', 'R']) { const pts = [a.W['wr' + sd], a.W['el' + sd], a.W['el' + sd].clone().lerp(a.W['wr' + sd], .5)];
        for (const p of pts) { const ph = R_HEAD * b.sc * 1.02 - p.distanceTo(b.W.hc), pt = .15 * b.sc - p.distanceTo(segPt(p, b.W.hip, b.W.neck));
          if (ph > .02) ev.push([tr, a.id + sd, 'BODY_THROUGH', b.id + '.head', ph.toFixed(3)]); if (pt > .03) ev.push([tr, a.id + sd, 'BODY_THROUGH', b.id + '.torso', pt.toFixed(3)]); } } }
    try { for (const x of SceneCollision.report({ allowCollisionPairs: [] })) ev.push([tr, x.a + '.' + x.part, 'SOLVER', x.b + '.' + x.bpart, (+x.pen).toFixed(3)]); } catch (e) { }
    try { const boxes = SceneCollision.boxes ? SceneCollision.boxes() : []; for (const a of A) for (const k of ['wrL', 'wrR', 'hc']) { const p = a.W[k]; if (boxes.some(bx => bx.isBox3 && bx.clone().expandByScalar(-.04).containsPoint(p))) ev.push([tr, a.id + '.' + k, 'SET_THROUGH', '', '']); } } catch (e) { } }
  console.log('QA417 events', ev.length); const byShot = {}; for (const e of ev) { const id = warpAt(e[0]).id + ' ' + e[2] + ' ' + e[1] + '>' + e[3]; (byShot[id] = byShot[id] || []).push(e[0]); }
  for (const k in byShot) console.log('QA417', k, 'frames', byShot[k].length, 't', byShot[k][0].toFixed(2) + '-' + byShot[k][byShot[k].length - 1].toFixed(2));
}
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { if (globalThis.QA417) setTimeout(() => { qa417(); window.READY = true; }, 10); else window.READY = true; });
}
