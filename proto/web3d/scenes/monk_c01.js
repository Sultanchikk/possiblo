// monk_c01: the hook (cold open) of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c01.yml, 30.08 s).
// Lead, Opus high. Kirito = actor417('K') (approved face + bolt) in the live novice robe (src/animation/Robe417.js), seated cross-legged.
// Voice clock: scenes/data/sync_monk_crush_c01.js (tools/audio_sync.py). Named monk_c01 (scenes/c01.js belongs to absorb_touch).
//
// CUT PLAN (STUDIO417: time in/out | what the viewer learns | gaze target | screen direction | planted | key pose | lens | next cut's matching shape)
//  s001  0.00- 2.80 | a monk meditates, blushing, sweating; a girl smiles behind him | his face, then her soft yellow tie | he faces the lens, she is
//        screen right behind his left shoulder | hips + knees on the mat | upright, eyes shut | 85 mm locked, f/1.8 feel (only his face sharp) | the
//        crown at top -> s003 tilts up from it
//  s003  2.80- 4.30 | the vow counter: VOW · DAY 0 | the red tag | tilt up | — | tag bobs, smoke parts round it | 60 mm fast tilt, settles | tag
//        centre -> s004 a small round shape (the eye) at the same screen spot
//  s004  4.30- 8.07 | the vow; his eyelid betrays him (twitches on thousand / single / thought); the bubble on "girl" | the left eyelid | — | — | brow
//        level, lid twitches | 50 mm slow push-in | the bubble's round shape -> s006 his round head centre
//  s006  8.07-10.07 | the hand rises by itself; she watches like a cat | his right hand | hand rises screen left | seated | lap -> chest (hold 4 f)
//        -> beside the ear | 55 mm push-in | the hand by the ear -> s007 same hand, same side
//  s007 10.07-12.36 | every thought costs a slap | the hand | strike toward screen right (his left) | seated | trembling hand, wind-up, 2-frame strike
//        on "slap", 3-frame hit-stop, head snaps, settles | 70 mm locked + shake | raised hand silhouette -> s009 the same hand in profile
//  s009 12.36-13.86 | the geography: hall, Yuna behind, monks hop, a pigeon bolts | the raised hand against the gold shaft | he faces screen right
//        | seated | hand quivers, then goes to the lap in an arc | 32 mm static, from his right 3/4 back | the falling feather -> s010
//  s010 13.86-15.36 | she keeps score: 23 | the chalk | — | her kneel | the 23rd stroke and a tap | 45 mm static, top-down 45° | the brass ball -> s011
//  s011 15.36-16.86 | nine o'clock: the incense clock drops its ninth ball | the ember, the ball | — | — | ball drops on "nine" | 60 mm rack focus
//        to the statue | back to the master -> s012
//  s012 16.86-19.66 | her whisper; his soul leaves through the mouth to the rafters (4,812) | her lips, then the soul | she leans in screen right
//        | his seat | she leans to his left ear, his mouth falls open on "again" | 85 mm, one size wider; tilt up at 19.16 | the beam -> s014 face
//  s014 19.66-22.02 | the calm lie, the brightest blush | his mouth | — | seated | lip-sync, soul zips back | 85 mm static | -> s015 exterior
//  s015 22.02-24.58 | the thousand steps: absurd scale | the stair zigzag | crane up and back | — | — | wide, crane | -> s016 back inside on her
//  s016 24.58-26.08 | she followed him | her face, yellow tie | screen right | kneel | smile, head tilt | 135 mm rack focus from his blur to her | -> s017
//  s017 26.08-27.28 | the hug, the stopped slap: the cold-open freeze | the gap between palm and cheek | — | seated | arms close, eyes snap open,
//        hand rises 8 frames, stops 2.5 cm from the cheek; freeze + pink duotone | 85 mm (master C) | -> s019 VHS rewind
//  s019 27.28-30.08 | rewind to fourteen years earlier | the cassette label | rewind | — | plates run backwards, a shirt glint, the tape label
//        | montage | -> c02
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/yuna.js
//#include characters/yuna_poses.js
//#include characters/monk_extra.js
//#include characters/pigeon417.js
//#include sets/tartarus/kit.js
//#include sets/temple_hall.js
//#include sets/thousand_steps.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c01.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C01, DUR = SYNC.duration;
const AS = new AudioSyncDirector(SYNC, {}), KL = new AnimeLipSyncController(SYNC, 'kirito', { director: AS });
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const PXS = w / 1280, sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3;
const word = (txt, n = 0) => (SYNC.words.filter(x => x.word.toLowerCase().replace(/[^a-z'-]/g, '') === txt)[n] || {}).start;

// ---------------------------------------------------------------- sets
const HALL = buildTempleHall(), STEPS = buildThousandSteps();
// ---------------------------------------------------------------- Kirito: keys on the chunk clock (pose to pose, eased; strikes snap)
HOME.K = [V3(), 0];
const sit = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35,
  LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const chest = sit({ RH: [.24, -.1, 1.17], puR: .25, cR: .2 }), ear = sit({ RH: [.05, -.3, 1.55], puR: 0, prR: -.5, cR: .12, hp: .03 });
const cheek = (e = {}) => add(ear, { RH: [.13, -.265, 1.385], poleR: [-.2, -1, -.55], prR: -1.1, wfR: .15, cR: .05, ...e });
const T_SLAP = 11.887, T_STOP = 26.72, T_FREEZE = 26.86, T_REW = 27.28;
KEYS.K = [[0, sit()], [8.07, sit()],
  [8.9, chest, 'io'], [9.03, add(chest, { RH: [.245, -.1, 1.18] })], [9.75, ear, 'out'],   // s006: lap -> chest (hesitates 4 frames) -> beside the ear
  [11.6, add(ear, { RH: [.03, -.33, 1.57] })], [11.82, add(ear, { RH: [-.02, -.36, 1.6], hp: .01 }), 'out'],   // wind-up: the hand draws back
  [T_SLAP, cheek({ RH: [.155, -.222, 1.38], hyw: .26, hr: -.1 }), 'snap'], [T_SLAP + .1, cheek({ RH: [.16, -.226, 1.375], hyw: .28, hr: -.12 })],   // 2-frame strike, 3-frame hit-stop
  [T_SLAP + .3, add(ear, { RH: [.12, -.29, 1.45], hyw: -.04, hr: .02 }), 'back'], [12.5, add(ear, { RH: [.1, -.29, 1.46] })],   // head settles in 6 frames, hand hangs
  [12.95, add(ear, { RH: [.1, -.29, 1.46] })], [13.25, sit({ RH: [.24, -.16, 1.18], puR: .5 }), 'io'], [13.55, sit(), 'out'],   // s009: the hand goes back to the lap
  [16.86, sit()], [18.3, sit({ hp: -.04 })], [18.5, sit({ hp: -.07, shrug: .1 }), 'out'], [19.66, sit({ hp: -.03 })], [20.2, sit()],
  [26.4, sit()], [26.44, sit({ hp: -.05, shrug: .25 }), 'snap'],   // the hug lands: eyes snap open, shoulders jump
  [T_STOP - .02, cheek({ RH: [.11, -.31, 1.39], cR: .1, hp: -.05, shrug: .2 }), 'out'], [T_STOP + .1, cheek({ RH: [.11, -.311, 1.391], cR: .1, hp: -.05, shrug: .2 })],
  [DUR, cheek({ RH: [.11, -.311, 1.391], cR: .1, hp: -.05, shrug: .2 })]];
// trembling hand (it has its own will): 2 px quiver beside the ear, a tuning-fork quiver after the slap, 1 px at the stop
POSE_LIFE = (who, p, t) => { if (who !== 'K') return p; let a = 0, f = 23;
  if (win(t, 9.0, 11.6)) a = .004 + .004 * eo((t - 9.0) / 2.4); else if (win(t, T_SLAP + .3, 12.95)) { a = .012 * Math.exp(-(t - T_SLAP - .3) * 3); f = 31; } else if (t > T_STOP) a = .0015;
  if (!a) return p; const q = { ...p, RH: p.RH.slice() }; q.RH[1] += a * Math.sin(t * f * 2 * Math.PI); q.RH[2] += a * .6 * Math.sin(t * f * 1.7 * 2 * Math.PI + 1); return q; };
const KFACE = t => {   // face417 state on the chunk clock
  const tw = [[5.38, .5], [6.66, .58], [7.05, .7]].reduce((a, [t0, k]) => t >= t0 && t < t0 + .1 ? k : a, 0);
  const open = t >= 26.42 && t < 27.3 ? 1 : tw, sp = KL.paramsAt(t), lvl = { brow: [.08, 0, .004] }, frown = { brow: [.08, .03, -.002] };
  let look = lvl, state = 'serious';
  if (win(t, 8.6, T_SLAP + .3)) look = frown;
  if (win(t, 18.3, 19.7)) { state = 'surprised'; look = { brow: [.098, -.012, .01], mouth: 'o', mw: .016, mh: .024 }; }
  if (tw) look = { brow: [.08, .045, -.006] };
  if (open >= 1) { state = 'surprised'; look = { brow: [.1, -.015, .012], mouth: 'o', mw: .011, mh: .014 }; }
  return { state, open, look, mouth: sp && t > 19.6 && t < 22 ? sp : null, ...(open >= 1 ? kiritoSaccade417(t) : {}) };
};
const KR = kiritoRobe417(KFACE, { legs: () => 'cross' });
// ---------------------------------------------------------------- Yuna (helper 1's build), kneeling behind his left shoulder
const YU = yuna417('YU', { home: [V3(-1.15, .3, 0), 0] });
const YL = new AnimeLipSyncController(SYNC, 'yuna', { director: AS });
const KJ0 = KR.pose(16.0), KJh = KR.pose(26.3), leftOf = J => { const l = J.shL.clone().sub(J.shR); l.z = 0; return l.normalize(); };
const EAR = KJ0.hc.clone().addScaledVector(leftOf(KJ0), R_HEAD * .98).add(V3(-.01, 0, -.01));
if (typeof yunaChalkStub === 'function') yunaChalkStub(YU);
const tally = (HALL.anchors && HALL.anchors.floorTally) ? HALL.anchors.floorTally.clone() : V3(-.55, .55, 0); tally.z = 0;
const YS = yunaSeiza(), YT = yunaTilt(YS, 5), YC = yunaChinFists(), YW = yunaWhisper(YU, EAR, KJ0.hc), YH = yunaHug(YU, { shL: KJh.shL, shR: KJh.shR, neck: KJh.neck, hc: KJh.hc, hip: KJh.hip });
const YCH0 = yunaChalk(YU, tally, V3(1, .25, 0), 0), YCH1 = yunaChalk(YU, tally, V3(1, .25, 0), 1);
const preW = Object.assign(yuDeep(YW), { lean: .3, hp: -.05, wR: [0, 0, 0, 0], wL: [0, 0, 0, 0], LH: YS.LH, RH: YS.RH });
const YWb = Object.assign(yuDeep(YW), { lean: .45, hp: .02, wR: [0, 0, 0, 0], LH: YS.LH, RH: YS.RH });   // s014: eases back an inch, eyebrow up
YU.kneel = [[0, YS], [2.35, YS], [2.6, YT, 'back'], [7.3, YT], [7.75, YC, 'back'], [13.55, YC], [13.95, YCH0, 'out'], [14.25, YCH0], [14.6, YCH1, 'io'],
  [14.72, Object.assign(yuDeep(YCH1), { wR: [YCH1.wR[0], YCH1.wR[1], YCH1.wR[2] + .03, 1] }), 'out'], [14.8, YCH1, 'snap'], [15.4, YS, 'out'],
  ...yunaKneelWalkSafe(15.6, YS, preW), [16.75, YW, 'back'], [19.0, YW], [19.75, YWb, 'out'], [22.0, YWb],
  ...yunaKneelWalkSafe(22.2, Object.assign(yuDeep(YWb), { wR: [0, 0, 0, 0] }), YS), [24.3, YC, 'back'], [25.4, yunaTilt(YC, 6), 'back'], [26.08, yunaTilt(YC, 6)],
  [26.36, YH, 'snap'], [26.5, Object.assign(yuDeep(YH), { lean: YH.lean + .02 })], [T_FREEZE, Object.assign(yuDeep(YH), { lean: YH.lean + .025 })], [DUR, Object.assign(yuDeep(YH), { lean: YH.lean + .025 })]];
function yunaKneelWalkSafe(t0, A, B) { try { return yunaKneeWalk(t0, A, B, 2, .3); } catch (e) { return [[t0 + .6, B, 'out']]; } }
const yunaFace = t => {   // shot-table faces; live: blink, gaze, lip-sync, blush on the hug
  const st = YL.stateAt(t), open = st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0;
  let f = 'happy, raised, smile', gaze = [0, 0], blush = 0, brow = {};
  if (t >= 7.6 && t < 12.36) { f = 'normal, raised, smirk'; gaze = [.3, .35]; }
  else if (t >= 12.36 && t < 13.9) f = 'happy, level, smile';
  else if (t >= 13.9 && t < 15.6) { f = 'normal, level, smirk'; gaze = [-.3, -.8]; }
  else if (t >= 16.6 && t < 19.66) { f = 'normal, level, smirk'; gaze = [.6, -.2]; }
  else if (t >= 19.66 && t < 22.1) { f = 'normal, raised, smirk'; gaze = [.5, 0]; }
  else if (t >= 26.3) { f = 'closed, level, smile'; blush = .6; }
  const blink = [1.9, 6.2, 10.8, 15.1, 23.5, 25.0].some(b => t > b && t < b + .1) ? 1 : 0;
  return { f, live: { blink, gaze, open, blush, ...brow } };
};
// ---------------------------------------------------------------- the monks (two rows behind Yuna) and the pigeon on the rafter
const MROW = [[-2.6, -1.8], [-2.6, -.6], [-2.6, .6], [-2.6, 1.8], [-3.8, -1.8], [-3.8, -.6], [-3.8, .6], [-3.8, 1.8]];
const MONKS = MROW.map(([x, y], i) => { const m = monkExtra417('MK' + i, i, { home: [V3(x, y, 0), 0] }); return m; });
MONKS[5].hops = [12.48]; MONKS[6].hops = [12.53];   // s009: two back-row monks jump a foot straight up at the slap's echo
const PERCH = V3(-2.2, 1.9, 3.05), PEXIT = V3(-.4, -4.7, 3.7);
const PG = pigeon417({ perch: PERCH, exit: PEXIT, t0: 12.55, dur: 1.0, seed: 7 });
const FE = featherFall417({ from: PERCH.clone().add(V3(.05, -.05, -.05)), to: tally.clone().add(V3(.16, -.1, 0)), t0: 12.7, dur: 1.32, seed: 3 });
// ---------------------------------------------------------------- shots: camera per cut (pos, target, lens, dof)
const head = () => KR.ch.o.head.getWorldPosition(V3());
const SH = [
  { id: 's001', t0: 0, set: 'hall', cam: (u, t) => [V3(2.28, .2, 1.0), V3(0, .17, 1.0), 85], dof: () => ({ focus: 'face', aperture: .11 }) },
  { id: 's003', t0: 2.8, set: 'hall', cam: (u, t) => { const k = eo((t - 2.8) / .35); return [V3(1.25, .12, 1.05 + .15 * k), V3(0, 0, lerp(1.2, 1.4, k)), 60]; }, dof: () => ({ focus: 1.3, aperture: .06 }) },
  { id: 's004', t0: 4.3, set: 'hall', cam: (u, t) => { const k = ss(sat((t - 4.3) / 3.77)); return [V3(lerp(.95, .7, k), lerp(.28, .2, k), 1.06), V3(.17, .07, 1.03), 50]; }, dof: () => ({ focus: .7, aperture: .05 }) },
  { id: 's006', t0: 8.07, set: 'hall', cam: (u, t) => { const k = ss(sat((t - 8.07) / 2)); return [V3(lerp(2.5, 2.2, k), .25, .9), V3(0, .08, .78), 55]; }, dof: () => ({ focus: 'face', aperture: .07 }) },
  { id: 's007', t0: 10.07, set: 'hall', cam: (u, t) => [V3(1.9, .15, 1.0), V3(0, .02, .93), 70], dof: () => ({ focus: 'face', aperture: .07 }) },
  { id: 's009', t0: 12.36, set: 'hall', cam: (u, t) => [V3(2.3 - .06 * u, -2.25, 1.3), V3(-2.6, 1.0, .7), 24], dof: () => null },
  { id: 's010', t0: 13.86, set: 'hall', cam: (u, t) => [V3(-.28, .25, .5), V3(-.55, .55, 0), 45], dof: () => ({ focus: .55, aperture: .05 }) },
  { id: 's011', t0: 15.36, set: 'hall', cam: (u, t) => { const a = HALL.anchors.clock; return [a.clone().add(V3(-.6, -.45, .12)), a.clone().add(V3(0, 0, .02)), 60]; },
    dof: (t) => ({ focus: lerp(.76, 1.6, ss(sat((t - 16.0) / .5))), aperture: .06 }) },
  { id: 's012', t0: 16.86, set: 'hall', cam: (u, t) => { const k = ss(sat((t - 18.75) / .45)); return [V3(2.9, .25, 1.0), V3(0, .17, lerp(.98, 3.95, k)).lerp(V3(-.3, 0, 4.0), k * 0), lerp(85, 60, k)]; },
    dof: (t) => t < 18.75 ? { focus: 'face', aperture: .1 } : null },
  { id: 's014', t0: 19.66, set: 'hall', cam: (u, t) => [V3(2.9, .25, 1.0), V3(0, .17, .98), 85], dof: () => ({ focus: 'face', aperture: .1 }) },
  { id: 's015', t0: 22.02, set: 'steps', cam: (u, t) => STEPS.crane ? STEPS.crane(sat((t - 22.02) / 2.56)) : [V3(60, 380, 40), V3(20, 400, 20), 30], dof: () => null },
  { id: 's016', t0: 24.58, set: 'hall', cam: (u, t) => [V3(2.45, .75, 1.05), yunaHead(YU).add(V3(0, -.12, -.02)), 135], dof: (t) => ({ focus: lerp(cam.position.distanceTo(head()) - .18, cam.position.distanceTo(yunaHead(YU)) - .1, ss(sat((t - 24.75) / .45))), aperture: .14 }) },
  { id: 's017', t0: 26.08, set: 'hall', cam: (u, t) => [V3(2.9, .25, 1.0), V3(0, .17, .98), 85], dof: () => ({ focus: 'face', aperture: .1 }) },
  { id: 's019', t0: 27.28, set: 'rewind', cam: (u, t) => [V3(2.9, .25, 1.0), V3(0, .17, .98), 85], dof: () => null },
];
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x.t0 - 1e-6) s = x; return s; };
// ---------------------------------------------------------------- frame
// pose clock: the freeze holds the pose from T_FREEZE; the rewind's first plate plays the hall backwards (the hug unfolds, the hand sinks)
const R1 = 27.7, R2 = 28.45, R3 = 28.95, T_CLUNK = 29.72, R4 = T_CLUNK - ST.CLUNK;
const poseT = t => t < T_FREEZE ? t : t < T_REW ? T_FREEZE : t < R1 ? T_FREEZE - (t - T_REW) * 2.2 : T_FREEZE;
const tagText = 'VOW \u00b7 DAY 0';
window.renderFrame = t => {
  cache.clear();
  const S = shotAt(t), tp = poseT(t);
  const set = S.set === 'rewind' ? (t < R1 ? 'hall' : t < R2 ? 'steps' : 'plate') : S.set;
  HALL.show(set === 'hall'); STEPS.show(set === 'steps'); if (set !== 'plate') { (set === 'steps' ? STEPS : HALL).env(); (set === 'steps' ? STEPS : HALL).live(tp); }
  if (set === 'hall') { HALL.incenseClock && HALL.incenseClock(tp, 15.52); HALL.chalkTally && HALL.chalkTally(14.25, 14.6); }
  KR.robe.show(set === 'hall'); kirVisible(KR.ch, set === 'hall'); KR.ch.o.chest.visible = false;
  for (const s of ['L', 'R']) { KR.ch.o['sleeve' + s].visible = false; KR.ch.o['crop' + s].visible = false; }
  const J = KR.draw(tp);
  tkShow(YU, set === 'hall'); { const yf = yunaFace(tp); YU.face = yf.f; YU.live = yf.live; }
  SceneCollision.beat = win(tp, 26.2, DUR) ? { allowCollisionPairs: [['YU.handL', 'K.torso'], ['YU.handR', 'K.torso'], ['YU.forearmL', 'K.torso'], ['YU.forearmR', 'K.torso'], ['YU.forearmL', 'K.head'], ['YU.forearmR', 'K.head'], ['YU.handL', 'K.head'], ['YU.handR', 'K.head']], grapple: [['YU', 'K']] }
    : win(tp, 12.3, 13.9) ? { disableSeparation: true } : win(tp, 16.6, 22.1) ? { grapple: [['YU', 'K']], allowCollisionPairs: [['YU.handR', 'YU.head'], ['YU.forearmR', 'YU.head']] } : {};
  const YWJ = tkPose(YU, tp);
  for (const m of MONKS) { tkShow(m, set === 'hall'); if (set !== 'hall') continue; const air = m.hops ? monkHop417(m.hops, tp).air : 0;
    m.eyes = air > .02 ? 'wide' : 'shut'; m.mouth = air > .02 ? 'o' : null; m.gaze = [0, 0]; tkPose(m, tp); }
  if (set === 'hall') { PG.update(tp); FE.update(tp); } PG.root.visible = set === 'hall' && tp < 14; FE.root.visible = set === 'hall' && tp >= 12.7 && tp < 15.4;
  if (YU.o.chalk) YU.o.chalk.visible = win(tp, 13.95, 14.9); if (YU.o.chalk && YU.o.chalk.visible && typeof yunaChalkPose === 'function') yunaChalkPose(YU);
  let [p, q, lens] = S.id === 's019' ? (t < R1 ? SH[SH.length - 2].cam(0, tp) : STEPS.crane ? STEPS.crane(1 - sat((t - R1) / (R2 - R1))) : [V3(60, 380, 40), V3(20, 400, 20), 30]) : S.cam(t - S.t0, t);
  if (S.id === 's007' && t > T_SLAP) { const a = t - T_SLAP, k = Math.exp(-a * 9) * (a < .1 ? 1 : .6); p = p.clone().add(V3(0, Math.sin(a * 97) * .012 * k, Math.sin(a * 71 + 1) * .008 * k)); }
  if (S.id === 's007' && t > T_SLAP - .001 && t < T_SLAP + .1) lens += 4;   // punch-in during the hit-stop
  cam.far = set === 'steps' ? 9000 : 200; cam.updateProjectionMatrix();
  look(p, q, lens);
  let dof = S.id === 's019' ? null : S.dof(t); if (dof && dof.focus === 'face') dof = { ...dof, focus: cam.position.distanceTo(head()) - R_HEAD * .85 };
  grade(t, 0, dof);
  if (set === 'plate') { ST.rewindPlate(t < R3 ? 'city_fog' : 'flat_lamp', t - (t < R3 ? R2 : R3), { glintAt: 29.1 - R3 }); }
  // ---- 2D anime layer (stickers417): positions from the 3D head, so stickers stick to him through every camera
  if (set === 'hall') {
    const hd = KR.ch.o.head, hcw = hd.getWorldPosition(V3()), hw = (u, v, l = .01) => hd.localToWorld(proj(u, v, l).clone());
    const cL = S2(hw(.105, -.055)), cR = S2(hw(-.105, -.055)), hc = S2(hcw), top = S2(hcw.clone().add(V3(0, 0, R_HEAD))), rpx = Math.hypot(top[0] - hc[0], top[1] - hc[1]);
    const front = hw(0, 0, 0).sub(hcw).dot(cam.position.clone().sub(hcw)) > 0;
    const sc = rpx / 100;   // 1 = head radius 100 px
    // blush: pulses with the heartbeat; brighter while he lies (s014)
    if (front && hc[2] < 1) { const lie = win(t, 19.66, 22.02) ? .25 * sat((t - 19.66) / 2.2) : 0;
      ST.blushGlow(cL, cR, 26 * sc, Math.min(1.3, .72 + lie + .18 * Math.max(0, Math.sin(t * 2 * Math.PI * 1.25)) ** 6)); }
    // the vow tag 20 cm over his crown, bobbing; the slap knocks its digit (slot spin 0-1-0), it settles with a bounce
    const tagW = hcw.clone().add(V3(0, 0, R_HEAD + .2 + .01 * Math.sin(t * 2.1))), tg = S2(tagW), tgR = S2(tagW.clone().add(V3(0, .17, 0)));
    const tagPx = Math.abs(tgR[0] - tg[0]) * 2, spin = win(t, T_SLAP, T_SLAP + .6) ? (t - T_SLAP) / .6 : 0;
    if (tg[2] < 1 && S.id !== 's009') ST.pillTag(tg[0], tg[1], tagPx / (220 * PXS), tagText, spin, t);
    // sweat drop on his left temple (screen right in the front shots)
    if (win(t, 1.2, 2.8) || win(t, 19.9, 22.02)) { const t0 = t < 3 ? 1.2 : 19.9, sp = S2(hw(-.16, .1, .03)); ST.sweatDrop(sp[0] + 18 * sc, sp[1], .8 * sc, t - t0, 40 * PXS * sc); }
    // the thought bubble on "girl" (6 frames) and a breath of pink sparkles
    if (win(t, 7.6, 7.82)) { ST.pinkSparkles(t - 7.6, 1); ST.thoughtBubble(w * .72, h * .3, 1.1, t - 7.6, { from: [w * .5, h * .55] }); }
    // the handprint blooms on his right cheek at the slap and fades by the end of s009
    if (win(t, T_SLAP, 13.86)) { const hp = S2(hw(-.105, -.05, .012)); ST.handprint(hp[0], hp[1], .9 * sc, t - T_SLAP, -.3, { life: 2.0 }); }
    // the soul: out of the open mouth on "again", up to the rafters (the camera tilts with it), hugs the beam; zips back at s014
    const mouthW = hw(0, -.1, .02), beam = HALL.anchors.beamTally || V3(-.3, 0, 4.0);
    if (win(t, 18.3, 19.9)) { const path = []; for (let i = 0; i <= 8; i++) { const u = i / 8, pw = mouthW.clone().lerp(beam.clone().add(V3(.25, .62, -.12)), u); pw.x += .12 * Math.sin(u * Math.PI * 2); path.push(S2(pw).slice(0, 2)); }
      if (t < 19.66) ST.soulOut(path, sc * .9, t - 18.3, true, { dur: .8, arms: t > 19.1 }); else ST.soulOut(path.slice().reverse(), sc * .9, t - 19.66, true, { dur: .22 }); }
    // the odometer 4,812 beside the beam tally (Kirito purple), rolls up while the camera arrives
    if (win(t, 19.1, 19.66)) { const op = S2(beam.clone().add(V3(.1, -.35, .25))); ST.odometer(op[0], op[1], 4812, sat((t - 19.1) / .35), .8); }
  }
  // ---- action editing: speed lines on the strike, a 3-frame impact frame on contact (s007)
  if (S.id === 's007' && win(t, T_SLAP - .07, T_SLAP)) ST.speedLines(w * .42, h * .45, t - T_SLAP + .07, 1, 'radial');
  if (S.id === 's007' && win(t, T_SLAP, T_SLAP + .1)) { const hp = S2(KR.ch.o.head.localToWorld(proj(-.105, -.05, .01).clone())); FX.impactFrame(hp[0], hp[1], true, Math.floor(t * 15)); }
  // ---- the cold-open freeze: the colours drain to a pink duotone and hold
  if (t >= T_FREEZE && t < T_REW + .12) { ST.freezeDuotone(sat((t - T_FREEZE) / .1)); const hd = KR.ch.o.head, c1 = S2(hd.localToWorld(proj(.105, -.055, .01).clone())), c2 = S2(hd.localToWorld(proj(-.105, -.055, .01).clone())), top = S2(hd.getWorldPosition(V3()).add(V3(0, 0, R_HEAD))), hc0 = S2(hd.getWorldPosition(V3())); ST.blushGlow(c1, c2, 26 * Math.hypot(top[0] - hc0[0], top[1] - hc0[1]) / 100, 1.2); }
  // ---- the rewind (channel device 2): VHS lines over every plate; the cassette slides up and stops on the label
  if (t >= T_REW) { ST.rewind(t - T_REW, t < R4 ? 1 : .5); if (t >= R4) ST.cassette(t - R4, sat((t - R4) / (T_CLUNK - R4))); }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
