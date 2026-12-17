// monk_c04: "the crossing" of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c04.yml, 40.04 s).
// Helper 2 (claude/monk-c01-sets-fx), Opus. Kirito = actor417('K') in the approved hoodie (kirito417, characters/earthkit417.js) with the white
// takeaway bag; Yuna = yuna417 (helper 1's approved build) in her city look (characters/yuna_city.js); commuters with umbrellas (commuter417 seeds).
// Voice clock: scenes/data/sync_monk_crush_c04.js (tools/audio_sync.py). World: sets/city_crossing.js (rain, 9 a.m.); the meeting point (0, -7.5)
// on the south crosswalk; people walk along X (Yuna from screen left = -X, Kirito from screen right = +X; the main cameras look north, +Y).
//
// CUT PLAN (time in/out | what the viewer learns | gaze target | screen direction | planted | key pose | lens | next cut's matching shape)
//  s001   0.00- 1.40 | two people on a collision course in the rain | her phone glow, his white bag | she -> right, he <- left | walking feet
//         | she reads, he carries the bag | 30 mm wide, static | her yellow coat -> s002 the same coat, close
//  s002   1.40- 2.90 | this is Yuna: ponytail, big eyes on the phone, bites her lip | her face | moving right | walking | head down to the phone
//         | 50 mm tracking with her | her wrist -> s003
//  s003   2.90- 4.40 | she is late: 8:59 -> 9:00 | the watch hand | — | walking | wrist up | 85 mm insert | the phone below the wrist -> s004
//  s004   4.40- 5.90 | MINA: "where are you going"; she types "on my w—" | the bubble | — | — | thumb typing | 70 mm push-in | the phone edge -> s005
//  s005a  5.90- 6.46 | impact: she walks into his chest; notebooks explode | the hit | she -> right into him | both | 2-frame bump, 3-frame
//         hit-stop, notebooks fly | 40 mm medium, side | the flying notebooks -> s005b
//  s005b  6.46-10.82 | she apologises (hands on mouth, a bow); he stands rigid, eyes on the pavement; notebooks flutter down like doves
//         | her face | she faces right | both | hands to mouth, bow, points at herself | 40 mm, slow crane up | her bow -> s007
//  s007  10.82-14.50 | she offers a coffee, points at the café across the street; he stares at the pavement | her smile, her finger | she
//         leans into his eye line | both | lean in, point | 45 mm static | his eye -> s008
//  s008  14.50-17.96 | nineteen years, no girl ever said "I owe you": his eye trembles, a sweat drop | his eye | — | — | eye wide | 100 mm
//         slow push-in, ECU | the eye looks down -> s009 the notebooks on the ground
//  s009  17.96-19.36 | the polite thing: he gathers the nine notebooks at superhuman speed | his hands | — | crouch | hands flicker on ones
//         | 40 mm medium | the stack -> s010
//  s010  19.36-20.86 | the stack forms, edges aligned like a ruler | the stack | — | crouch | taps square | 50 mm top-down | covers -> s011
//  s011  20.86-22.36 | nine notebooks, nine cat doodles | the covers | — | — | covers flip | 60 mm insert | the stack held up -> s012
//  s012  22.36-23.86 | two seconds: the stack under her nose; she blinks | her eyes over the stack | — | both | stack held up | 45 mm
//  s013  23.86-25.68 | then he looks up: slow motion, her face in pink sparkles; his pupils turn into hearts | her face, then his eyes
//         | — | both | head up | 85 mm push-in close (her), then his face | his face -> s015
//  s015  25.68-27.18 | the blush fills his cheeks bottom-up in under a second; the signal behind him ticks 1 -> 0 | his cheeks | — | — | rigid
//         | 70 mm close | -> s016a
//  s016a 27.18-27.88 | steam from his ears; he shoves the notebooks at her, spins on a heel and is gone; the bag drops | the spin | exits
//         screen right | heel | spin, sprint | 40 mm medium | the dust ghost -> s016b
//  s016b 27.88-29.38 | "Where are you going?" to a dust ghost that blows apart | her face, the ghost | — | — | her line | 45 mm
//  s018  29.38-30.58 | she stands alone, hand out; a plastic bag rolls past | her hand | hand toward screen right | feet | hand out, blank
//         face | 30 mm wide (the s001 frame, anchor 2) | her hand -> s019
//  s019  30.58-33.88 | eleven seconds; rain fills her palm; the signal ticks 11 -> 0 | her palm | — | — | hand out | 60 mm side profile
//  s020  33.88-35.38 | far down the street he sprints between umbrellas | the dust trail | -> right | running | sprint | 50 mm long track
//  s021  35.38-36.88 | his dinner at her feet; her boots step in, her hand picks it up | the bag | — | crouch | reach | 55 mm insert
//  s022  36.88-40.04 | under an awning, out of breath; every drop holds her face; one lands on his head: the blush | the drops | — | hands on
//         knees | panting | 40 mm push-in
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/earthkit417.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/commuter.js
//#include characters/yuna.js
//#include characters/yuna_city.js
//#include sets/tartarus/kit.js
//#include src/vehicles/Fleet.js
//#include sets/city_crossing.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c04.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1; anime.ink2 = true;
const SYNC = SYNC_MONK_CRUSH_C04, DUR = SYNC.duration;
const AS = new AudioSyncDirector(SYNC, {}), YL = new AnimeLipSyncController(SYNC, 'yuna', { director: AS });
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const PXS = w / 1280, sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, eio = u => { u = sat(u); return u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; };
const word = (txt, n = 0, who = null) => (SYNC.words.filter(x => x.word.toLowerCase().replace(/[^a-z'-]/g, '') === txt && (!who || x.speaker === who))[n] || {}).start;
const PI = Math.PI, onWalk = (x, y) => Math.abs(x) > 5 && Math.abs(y) > 5;   // sidewalks are .15 m up
// ---------------------------------------------------------------- the set
const CC = buildCityCrossing();
// ---------------------------------------------------------------- timing (chunk clock)
const T_HIT = 5.9, T_GATHER = 17.98, T_UP = 24.05, T_SPIN = 27.36, T_GONE = 27.7, T_PICK = 36.15;
const T_OWE = word('owe', 1) ?? 17.2;   // the narrator's "I owe you."
// ---------------------------------------------------------------- Kirito (hoodie), HOME at the meeting point facing -X (local +x = world -X)
const KFACE = t => {
  let state = 'serious', look = { brow: [.08, 0, .004] }, gz = kiritoSaccade417(t), gaze = gz.gaze * .4, gazeY = gz.gazeY * .4;
  if (t > 6.2 && t < T_UP) { gazeY = -.5; gaze = 0; }   // eyes on the pavement
  if (win(t, T_HIT, 6.3)) { state = 'surprised'; look = { brow: [.098, -.008, .01], mouth: 'o', mw: .012, mh: .016 }; }
  if (win(t, 14.5, 17.96)) { state = 'surprised'; look = { brow: [.1, -.012, .012], mouth: 'line', mw: .02 }; gaze = 0; gazeY = -.35; }
  if (win(t, T_UP, 27.5)) { state = 'surprised'; look = { brow: [.1, -.015, .012], mouth: 'o', mw: .01, mh: .012 }; gaze = 0; gazeY = .05; }
  if (t > 36.88) { state = 'worried'; look = { brow: [.074, -.024, .006], mouth: 'o', mw: .014, mh: .02 * (.6 + .4 * Math.abs(Math.sin(t * 7))) }; }
  const blink = [3.1, 8.4, 12.2, 20.9, 31.0, 38.2].some(b => t > b && t < b + .1);
  return { state, open: blink ? 0 : 1, look, gaze, gazeY };
};
const KO = kiritoOutfit417('K', KFACE, { outfit: 'hoodie' }), K = KO.ch; K.root = KO.root;   // lead 2026-12-17: Kirito's live hoodie (Hoodie417) on actor417
HOME.K = [V3(0, -7.6, 0), PI];
// keys are written in ABSOLUTE home-frame coordinates (hip x, y; hands; feet). The rig wants the hip in the body-yaw frame and the hands
// relative to the hip in that frame (core/engine.js rig): absKeys converts, so the spin and the sprint (body yaw pi) stay where they are written.
function absKeys(x, e) { const y = e.hy ?? 0, yw = e.yaw || 0, c = Math.cos(yw), sn = Math.sin(yw), rel = v => { const dx = v[0] - x, dy = v[1] - y; return [dx * c + dy * sn, dy * c - dx * sn, v[2]]; };
  const o = { ...e, hx: x * c + y * sn, hy: y * c - x * sn }; for (const k of ['LH', 'RH']) if (e[k]) o[k] = rel(e[k]); return o; }
const kp = (x, e = {}) => { const y = e.hy ?? 0; return tkAt(x, absKeys(x, { hz: .9, lean: .02, twist: 0, hp: .04, LF: [x + .07, y + .11], RF: [x - .07, y - .11], LH: [x + .04, y + .22, .74], RH: [x + .02, y - .2, .74], cR: .9, idle: 1, ...e })); };
// walk keys with the bag hand steady (right) and the left arm swinging; feet planted alternately
function walkK(t0, x0, n, step, dt, base = {}, swingL = .16) { const K0 = []; let fl = x0 + .07, fr = x0 - .07;
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, hx = x0 + (i + 1) * step, last = i === n - 1; if (s > 0) fl = last ? hx + .07 : hx + step * .5; else fr = last ? hx - .07 : hx + step * .5;
    K0.push([t0 + (i + 1) * dt, kp(hx, { ...base, LF: [fl, .1], RF: [fr, -.1], hz: .9 - (last ? 0 : .018), roll: last ? 0 : s * .02, lean: (base.lean ?? .02) + (last ? 0 : .05), twist: last ? 0 : -s * .1,
      LH: [hx + .06 - s * swingL, .22, .76], RH: [hx + .02, -.21, .74 + (last ? 0 : .01 * s)], stepH: .08 }), last ? 'out' : 'lin']); }
  return K0; }
const KX0 = -5.6, KHIT = -.17;   // local x: start (world +5.6) and the contact point (world +.17)
const kDown = (x, e = {}) => kp(x, { hp: .42, shrug: .06, LH: [x + .03, .2, .72], RH: [x + .02, -.2, .73], ...e });   // rigid, eyes on the pavement
const kCrouch = (x, e = {}) => kp(x, { hz: .52, lean: .62, hp: .35, LF: [x + .1, .13], RF: [x - .05, -.13], LH: [x + .42, .14, .18], RH: [x + .44, -.12, .2], cL: .5, cR: .5, ...e });
const stackHold = (x, z = 1.05, e = {}) => kp(x, { LH: [x + .42, .1, z], RH: [x + .42, -.1, z], cL: .55, cR: .55, puL: .6, puR: .6, poleL: [-.3, .8, -.4], poleR: [-.3, -.8, -.4], ...e });
KEYS.K = [[0, kp(KX0)], ...walkK(.05, KX0, 18, (KHIT - KX0) / 18, (T_HIT - .05) / 18),
  [T_HIT + .066, kp(KHIT, { lean: -.05, hp: .1, shrug: .2 }), 'snap'], [T_HIT + .166, kp(KHIT, { lean: -.06, hp: .12, shrug: .22 })],   // the bump: 2 frames, 3-frame hit-stop
  [6.7, kDown(KHIT), 'out'], [T_GATHER - .05, kDown(KHIT)],
  // the gather: a crouch in 2 frames, hands flicker on ones (on the ground, then to the stack in front of the knees), 9 notebooks in 1.3 s
  [T_GATHER + .066, kCrouch(KHIT), 'snap'], ...Array.from({ length: 9 }, (_, k) => { const a = k * 1.9, x = KHIT + .45 + .3 * Math.cos(a), y = .55 * Math.sin(a);
    return [T_GATHER + .14 + k * .14, kCrouch(KHIT, { RH: [x, y - .1, .06], LH: [KHIT + .38, .06, .32], hp: .5 }), 'snap']; }),
  [T_GATHER + 1.45, kCrouch(KHIT, { LH: [KHIT + .36, .1, .34], RH: [KHIT + .36, -.1, .34], cL: .55, cR: .55, puL: .6, puR: .6 }), 'out'],
  [19.8, kCrouch(KHIT, { LH: [KHIT + .34, .11, .36], RH: [KHIT + .38, -.1, .35] }), 'snap'], [20.0, kCrouch(KHIT, { LH: [KHIT + .36, .1, .34], RH: [KHIT + .36, -.1, .34] }), 'out'],   // a tap: edges square
  [20.4, kCrouch(KHIT, { LH: [KHIT + .36, .1, .34], RH: [KHIT + .36, -.1, .34] })],
  [21.6, stackHold(KHIT, .95, { hp: .5 }), 'io'], [22.3, stackHold(KHIT, 1.32, { hp: .55 }), 'out'], [T_UP - .05, stackHold(KHIT, 1.32, { hp: .55 })],
  [T_UP + .6, stackHold(KHIT, 1.32, { hp: -.02 }), 'io'], [T_SPIN - .2, stackHold(KHIT, 1.32, { hp: -.03 })],
  [T_SPIN - .05, kp(KHIT, { LH: [KHIT + .42, .08, 1.15], RH: [KHIT + .42, -.08, 1.15], lean: .15, hp: 0 }), 'snap'],   // the shove
  [T_SPIN + .05, kp(KHIT, { yaw: PI * .5, twist: .3, LH: [KHIT, .3, 1.0], RH: [KHIT, -.3, 1.0] }), 'snap'], [T_SPIN + .12, kp(KHIT - .1, { yaw: PI, lean: .45, hz: .82, RH: [KHIT - .3, -.25, 1.0], LH: [KHIT + .1, .25, .9] }), 'snap'],
  ...Array.from({ length: 6 }, (_, i) => { const s = i % 2 ? -1 : 1, hx = KHIT - .5 - i * 1.6; return [T_SPIN + .19 + i * .06, kp(hx, { yaw: PI, lean: .5, hz: .8, LF: [hx - (s > 0 ? .6 : -.2), .09], RF: [hx - (s > 0 ? -.2 : .6), -.09], stepH: .25, LH: [hx - .1 + s * .3, .25, .95], RH: [hx - .1 - s * .3, -.25, .95], cL: .8, cR: .8, idle: 0 }), 'lin']; }),
  [T_GONE + .1, kp(-14, { yaw: PI })],
  // s020: the sprint down the street (world x 9 -> 40 on the south sidewalk, y -8.4): local x = -world x, local y = -7.6 - world y
  [33.85, kp(-9, { yaw: PI, hy: .8, LF: [-9, .9], RF: [-9.1, .7] })], ...Array.from({ length: 22 }, (_, i) => { const s = i % 2 ? -1 : 1, hx = -9 - (i + 1) * 1.45, wy = .8 + .5 * Math.sin(i * .9);
    return [33.85 + (i + 1) * .068, kp(hx, { yaw: PI, hy: wy, lean: .52, hz: .8, LF: [hx + (s > 0 ? -.55 : .25), wy + .09], RF: [hx + (s > 0 ? .25 : -.55), wy - .09], stepH: .26, LH: [hx - .1 + s * .32, wy + .25, .98], RH: [hx - .1 - s * .32, wy - .25, .98], cL: .8, cR: .8, idle: 0 }), 'lin']; }),
  // s022: under the awning (world (37, -8.6)), facing the street (world +Y = local -y): hands on knees, panting
  [36.85, kp(-37, { yaw: -PI / 2, hy: 1.0, LF: [-36.9, 1.1], RF: [-37.1, .9], hz: .7, lean: .55, hp: .1, LH: [-37 + .08, 1.0 + .1, .5], RH: [-37 - .08, 1.0 + .1, .5] })],
  [38.0, kp(-37, { yaw: -PI / 2, hy: 1.0, LF: [-36.9, 1.1], RF: [-37.1, .9], hz: .72, lean: .5, hp: -.05, LH: [-37 + .08, 1.1, .52], RH: [-37 - .08, 1.1, .52] }), 'io'],
  [39.2, kp(-37, { yaw: -PI / 2, hy: 1.0, LF: [-36.9, 1.1], RF: [-37.1, .9], hz: .74, lean: .45, hp: -.18, LH: [-37 + .08, 1.1, .54], RH: [-37 - .08, 1.1, .54] }), 'io'], [DUR, kp(-37, { yaw: -PI / 2, hy: 1.0, LF: [-36.9, 1.1], RF: [-37.1, .9], hz: .74, lean: .45, hp: -.2, LH: [-37 + .08, 1.1, .54], RH: [-37 - .08, 1.1, .54] })]];
// panting: the chest heaves (s022); a shiver of nerves while she talks (s005b-s008)
POSE_LIFE = (who, p, t) => { if (who !== 'K') return p; if (t > 36.9) return { ...p, lean: p.lean + .04 * Math.sin(t * 9), shrug: .08 + .06 * Math.sin(t * 9) }; if (win(t, 6.7, 17.9)) return { ...p, hr: .006 * Math.sin(t * 31) }; return p; };
// ---------------------------------------------------------------- Yuna (city look), HOME at the meeting point facing +X
const YA = yunaCity417(yuna417('YA', { home: [V3(0, -7.4, 0), 0] }), { phone: true, notes: true, watchMin: 59 });
const yp = (x, e = {}) => tkAt(x, absKeys(x, { hz: .9, hy: 0, roll: -.03, LF: [x + .08, .1], RF: [x - .02, -.09], LH: [x + .06, .18, .84], RH: [x + .24, -.07, 1.14], cL: .6, cR: .55, hp: .3, poleR: [-.3, -.9, -.4], ...e }));
function walkY(t0, x0, n, step, dt, base = {}) { const K0 = []; let fl = x0 + .08, fr = x0 - .08;
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, hx = x0 + (i + 1) * step, last = i === n - 1; if (s > 0) fl = last ? hx + .08 : hx + step * .5; else fr = last ? hx - .08 : hx + step * .5;
    K0.push([t0 + (i + 1) * dt, yp(hx, { ...base, LF: [fl, .085], RF: [fr, -.085], hz: .9 - (last ? 0 : .02), roll: last ? 0 : s * .035, lean: last ? 0 : .07, twist: last ? 0 : -s * .12, hy: s * .012,
      LH: [hx + .06, .18, .84], RH: [hx + .24, -.07, 1.14 + .008 * s], stepH: .07 }), last ? 'out' : 'lin']); }
  return K0; }
const YX0 = -6.55, YHIT = -.17;
const yMouth = (x, e = {}) => yp(x, { hp: .05, LH: [x + .2, .03, 1.33], RH: [x + .2, -.04, 1.31], cL: .2, cR: .2, puL: .3, puR: .3, poleL: [-.3, .9, -.5], poleR: [-.3, -.9, -.5], ...e });
const yBow = (x, e = {}) => yp(x, { hp: .35, lean: .72, hz: .86, LH: [x + .1, .08, .75], RH: [x + .1, -.08, .74], cL: .3, cR: .3, ...e });
const yLean = (x, e = {}) => yp(x, { hp: .22, lean: .38, hz: .86, hyw: .1, LH: [x + .05, .17, .86], RH: [x + .2, -.12, .95], ...e });
const yPoint = (x, e = {}) => yLean(x, { lean: .25, LH: [x + .45, .5, 1.45], ixL: 1, cL: .85, puL: 0, hyw: .35, hp: .1, poleL: [-.2, 1, -.2], ...e });   // the café is across the street to her left-front (north-east)
const yHandOut = (x, e = {}) => yp(x, { hp: .02, lean: 0, RH: [x + .58, -.1, 1.28], cR: .15, puR: 1, ixR: 0, poleR: [-.3, -.9, -.2], LH: [x + .06, .18, .84], ...e });
KEYS.YA = [[0, yp(YX0)], ...walkY(.01, YX0, 19, (YHIT - YX0) / 19, (T_HIT - .01) / 19),
  [T_HIT + .066, yp(YHIT - .06, { lean: -.15, hp: -.05, roll: .02, LH: [YHIT + .05, .3, 1.0], RH: [YHIT + .15, -.3, 1.15], cL: .1, cR: .1 }), 'snap'], [T_HIT + .166, yp(YHIT - .07, { lean: -.16, hp: -.06, LH: [YHIT + .05, .31, 1.02], RH: [YHIT + .15, -.31, 1.17], cL: .1, cR: .1 })],
  [6.6, yMouth(YHIT - .5), 'back'], [7.6, yMouth(YHIT - .5)], [8.0, yBow(YHIT - .5), 'back'], [9.2, yBow(YHIT - .5)], [9.6, yp(YHIT - .5, { hp: .05, RH: [YHIT - .1, -.03, 1.15], LH: [YHIT - .05, .16, .84], cR: .5, ixR: 1 }), 'back'],
  [10.6, yp(YHIT - .5, { hp: .05, RH: [YHIT - .1, -.03, 1.15], cR: .5, ixR: 1 })], [11.2, yLean(YHIT - .5), 'back'], [12.1, yLean(YHIT - .5)], [12.4, yPoint(YHIT - .5), 'back'], [13.9, yPoint(YHIT - .5)],
  [14.3, yLean(YHIT - .5, { RH: [YHIT, -.12, .95] }), 'io'], [T_GATHER, yLean(YHIT - .5, { RH: [YHIT, -.12, .95] })],
  [19.0, yp(YHIT - .5, { hp: .3, RH: [YHIT - .1, -.1, .84], LH: [YHIT - .1, .14, .84] }), 'io'], [22.2, yp(YHIT - .5, { hp: .3, RH: [YHIT - .1, -.1, .84], LH: [YHIT - .1, .14, .84] })],
  [22.5, yp(YHIT - .5, { hp: -.08, RH: [YHIT - .1, -.1, .84], LH: [YHIT - .1, .14, .84] }), 'back'], [T_SPIN - .05, yp(YHIT - .5, { hp: -.1, RH: [YHIT - .1, -.1, .84], LH: [YHIT - .1, .14, .84] })],
  [T_SPIN + .1, yp(YHIT - .5, { hp: 0, lean: -.05, LH: [YHIT - .25, .18, .86], RH: [YHIT - .1, -.12, .95] }), 'snap'],   // the notebooks shoved into her arms
  [28.1, yp(YHIT - .5, { hp: -.05, LH: [YHIT - .25, .18, .86], RH: [YHIT, -.15, 1.05], hyw: -.2 }), 'io'], [29.2, yHandOut(YHIT - .5, { cR: .3, puR: .5 }), 'back'], [T_PICK - .6, yHandOut(YHIT - .5)],
  [T_PICK - .3, yp(0, { hy: -.25, LF: [.08, -.15], RF: [-.05, -.35], hp: .3 }), 'io'], [T_PICK, yp(.05, { hy: -.3, hz: .6, lean: .6, hp: .5, LF: [.15, -.2], RF: [0, -.42], RH: [.42, -.55, .36], cR: .7, LH: [.1, -.1, .8] }), 'out'],
  [T_PICK + .35, yp(.05, { hy: -.3, hp: .25, LF: [.15, -.2], RF: [0, -.42], RH: [.22, -.5, .7], cR: .9, LH: [.1, -.12, .84] }), 'io'], [DUR, yp(.05, { hy: -.3, hp: .2, LF: [.15, -.2], RF: [0, -.42], RH: [.22, -.5, .7], cR: .9, LH: [.1, -.12, .84] })]];
const yFace = t => {
  const st = YL.stateAt(t), open = st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0;
  let f = 'normal, level, pout', gaze = [0, -.6], blush = 0;
  if (t > 2.2 && t < 2.9) f = 'half, level, pout';   // bites her lip at the screen
  if (win(t, T_HIT, 6.5)) { f = 'wide, raised, o'; gaze = [0, 0]; }
  else if (win(t, 6.5, 10.82)) { f = 'wide, raised, talk'; gaze = [0, -.1]; if (t > 9.4) f = 'happy, raised, talk'; }
  else if (win(t, 10.82, 17.96)) { f = 'happy, raised, smile'; gaze = [.1, -.3]; if (open) f = 'happy, raised, talk'; }
  else if (win(t, 17.96, 22.4)) { f = 'wide, raised, o'; gaze = [0, -.5]; }
  else if (win(t, 22.4, T_SPIN)) { f = 'normal, level, smile'; gaze = [0, 0]; blush = win(t, 23.86, 25.7) ? .3 : 0; }
  else if (win(t, T_SPIN, 27.88)) { f = 'wide, raised, o'; }
  else if (win(t, 27.88, 29.38)) { f = 'normal, level, talk'; gaze = [.4, 0]; }
  else if (t >= 29.38) { f = 'blank, level, dash'; gaze = [0, 0]; }
  const blink = [4.0, 11.6, 22.6, 22.75, 31.4, 33.2].some(b => t > b && t < b + .1) ? 1 : 0;
  return { f, live: { blink, gaze, open, blush } };
};
// ---------------------------------------------------------------- commuters with umbrellas (background crowd; seeded builds from the studio's commuter role)
const UMB_COL = ['#1e1e24', '#2a3a5a', '#e8e8f0', '#8a2a2a', '#2a4a3a', '#1e1e24'];
const COM = [0, 1, 2, 3, 4, 5].map(i => { const c = commuter417('CM' + i, 11 + i); c.faceAt = t => ({ open: (t * 5 + i) % 4.1 < .1 ? 0 : 1, look: { brow: [.072, -.012, .004], mouth: 'line', mw: .024 } });
  const u = new THREE.Group(), clear = i === 2, canM = clear ? new THREE.MeshBasicMaterial({ color: hex('#d8e4f0'), transparent: true, opacity: .45, depthWrite: false, side: THREE.DoubleSide }) : cel417(UMB_COL[i], '#08080c', null, .3);
  const can = M(new THREE.ConeGeometry(.55, .28, 8, 1, true).rotateX(PI / 2), canM, clear ? 0 : .01); can.position.z = 1.0; u.add(can); if (!clear) { can.material = canM.clone(); can.material.onBeforeCompile = canM.onBeforeCompile; can.material.customProgramCacheKey = canM.customProgramCacheKey; can.material.side = THREE.DoubleSide; }
  for (let k = 0; k < 8; k++) { const rib = M(new THREE.CylinderGeometry(.005, .005, .62, 4).rotateZ(PI / 2), cel417('#3a3a40', '#0a0a0e'), 0, false); const a = k * PI / 4 + PI / 8; rib.position.set(Math.cos(a) * .27, Math.sin(a) * .27, .89); rib.rotation.z = a; rib.rotation.y = .46; u.add(rib); }
  const sh = M(new THREE.CylinderGeometry(.01, .01, 1.0, 6).rotateX(PI / 2), cel417('#2a2a30', '#0a0a0e'), .003); sh.position.z = .55; u.add(sh); scene.add(u); c.umb = u; u.traverse(x => { x.userData.noCollide = true; }); c.root.traverse(x => { x.userData.noCollide = true; }); return c; });
// placements per shot group: [x, y, yaw, walk speed] (world)
const CROWD = {
  wide: [[-8, 7.4, 0, 1.0], [6, 7.8, PI, .9], [-2, 8.2, 0, .8], [12, -11.2, PI, .9], [-13, -12.4, 0, .85], [3, 11.5, -PI / 2, .9]],
  street: [[14, -8.0, PI, .5], [19, -9.0, 0, .4], [23, -7.4, PI, .5], [27, -8.8, PI / 2, 0], [31, -7.8, 0, .45], [35, -9.2, PI, .5]],
  none: null };
for (const c of COM) KEYS[c.who] = tkWalk(0, 0, 120, .33, .36, { LH: [.1, .18, .9], RH: [.18, -.05, .95], cR: .9 });
// ---------------------------------------------------------------- the nine notebooks (world props) with their cat-doodle covers
const NB = Array.from({ length: 9 }, (_, k) => { void 0; const side = cel417(NOTE_COLS417[k], '#3a3a44', null, .3), pages = cel417('#f4f0e4', '#9a968c'), cover = cel417('#ffffff', '#6a6a72', '#b0b0b4', 0, notebookCover417(k));
  const m = M(new THREE.BoxGeometry(.21, .15, .011), [pages, pages, pages, pages, cover, side], .003); m.visible = false; m.userData.noCollide = true; return m; });
const rr = k => rng(900 + k * 31);
const NBR = NB.map((_, k) => { const r = rr(k); return { vx: (r() - .5) * 1.6, vy: -.9 - r() * .9, vz: 2.4 + r() * 1.4, sp: [r() * 9, r() * 9, r() * 9], land: V3(.05 + Math.cos(k * 1.9) * (.35 + r() * .5), -7.5 + Math.sin(k * 1.9) * (.45 + r() * .45), .006), tl: 7.6 + k * .32 + r() * .4, yaw: r() * 6 }; });
const NB0 = V3(-.3, -7.45, 1.1);   // under her left arm at the hit
const kHandW = () => K.o.glR ? K.o.glR.getWorldPosition(V3()) : V3(0, -7.6, 1);
function notebookAt(k, t) {   // world position + rotation of notebook k at chunk time t (pure function of t)
  const R0 = NBR[k], m = NB[k];
  if (t < T_HIT) return null;
  const tz = T_GATHER + .14 + k * .14;
  if (t < tz - .07) { const a = t - T_HIT, tUp = .45;
    if (a < tUp) { const p = NB0.clone().add(V3(R0.vx * a, R0.vy * a, R0.vz * a - 4.9 * a * a)); return { p, r: [R0.sp[0] * a * 3, R0.sp[1] * a * 3, R0.sp[2] * a] }; }
    const top = NB0.clone().add(V3(R0.vx * tUp, R0.vy * tUp, R0.vz * tUp - 4.9 * tUp * tUp)), u = sat((t - T_HIT - tUp) / (R0.tl - T_HIT - tUp)), e = 1 - (1 - u) ** 1.6;
    const p = top.clone().lerp(R0.land, e); p.x += .22 * Math.sin(u * 9 + k) * (1 - u); p.y += .12 * Math.cos(u * 7 + k) * (1 - u); p.z = lerp(top.z, R0.land.z, u ** 1.15);
    const fl = (1 - u) ** 2; return { p, r: [Math.sin(u * 12 + k) * .9 * fl, Math.cos(u * 10 + k) * .6 * fl, R0.yaw + u * 2] }; }
  if (t < tz) { const u = sat((t - tz + .07) / .07), hp = stackPos(k); return { p: R0.land.clone().lerp(hp, eo(u)), r: [0, 0, lerp(R0.yaw + 2, 0, u)] }; }
  return null; }
const stackN = t => { let n = 0; for (let k = 0; k < 9; k++) if (t >= T_GATHER + .14 + k * .14) n++; return n; };
function stackPos(k) { return V3(0, 0, 0); }   // replaced every frame by the held-stack frame (below)
// ---------------------------------------------------------------- shots: camera per cut (pos, target, lens, dof)
const yHead = () => yunaHead(YA), kHead = () => K.o.head.getWorldPosition(V3());
const SH = [
  { id: 's001', t0: 0, cam: () => [V3(0, -19, 1.7), V3(0, -6.8, 1.2), 30], crowd: 'wide' },
  { id: 's002', t0: 1.4, cam: (u, t) => { const hd = yHead(); return [hd.clone().add(V3(1.15, -.55, -.08)), hd.clone().add(V3(0, 0, -.05)), 50]; }, dof: () => ({ focus: 'yuna', aperture: .09 }) },
  { id: 's003', t0: 2.9, cam: (u, t) => { const wf = YA.o.watchFace.getWorldPosition(V3()), n = YA.o.watchFace.getWorldDirection(V3()); return [wf.clone().addScaledVector(n, .34).add(V3(0, 0, .03)), wf, 50]; }, dof: () => ({ focus: 'watch', aperture: .04 }) },
  { id: 's004', t0: 4.4, cam: (u, t) => { const ph = YA.o.phone.getWorldPosition(V3()), n = YA.o.phone.getWorldDirection(V3()); return [ph.clone().addScaledVector(n, lerp(.2, .16, eo(u / 1.5))).add(V3(.004, 0, .006)), ph, 24]; }, dof: () => ({ focus: 'phone', aperture: .04 }) },
  { id: 's005a', t0: 5.9, cam: (u) => [V3(.15, -10.4, 1.35), V3(0, -7.5, 1.25), 40], crowd: 'wide' },
  { id: 's005b', t0: 6.46, cam: (u) => [V3(.25, -10.6, lerp(1.3, 1.75, ss(sat(u / 4.3)))), V3(0, -7.5, lerp(1.15, 1.05, ss(sat(u / 4.3)))), 40], crowd: 'wide' },
  { id: 's007', t0: 10.82, cam: () => [V3(-1.7, -5.7, 1.45), V3(-.1, -7.5, 1.25), 40], dof: () => ({ focus: 'yuna', aperture: .05 }), crowd: 'wide' },
  { id: 's008', t0: 14.5, cam: (u) => { const hd = kHead(); const d = V3(-1, -.2, -.35).normalize(); return [hd.clone().addScaledVector(d, lerp(1.0, .62, ss(sat(u / 3.4)))), hd.clone().add(V3(-.08, -.04, -.01)), 100]; }, dof: () => ({ focus: 'kirito', aperture: .06 }) },
  { id: 's009', t0: 17.96, cam: () => [V3(-.8, -10.0, .95), V3(-.2, -7.5, .45), 40], crowd: 'wide' },
  { id: 's010', t0: 19.36, cam: () => { const c = stackC(); return [c.clone().add(V3(-.5, -.12, .55)), c, 45]; } },
  { id: 's011', t0: 20.86, cam: () => { const c = stackC(); return [c.clone().add(V3(-.42, -.1, .3)), c, 55]; } },
  { id: 's012', t0: 22.36, cam: () => { const hd = yHead(); return [hd.clone().add(V3(.75, .95, .02)), hd.clone().add(V3(.2, 0, -.08)), 45]; }, dof: () => ({ focus: 'yuna', aperture: .06 }) },
  { id: 's013', t0: 23.86, cam: (u, t) => { if (t < 24.9) { const hd = yHead(), p0 = hd.clone().add(V3(.62, .82, .03)); return [p0.lerp(hd, eo(u / 1.0) * .15), hd.clone().add(V3(0, 0, -.02)), 58]; } const hd = kHead(); return [hd.clone().add(V3(-.95, -.2, .02)), hd, 85]; },
    dof: (t) => ({ focus: t < 24.9 ? 'yuna' : 'kirito', aperture: .1 }) },
  { id: 's015', t0: 25.68, cam: () => { const hd = kHead(); return [hd.clone().add(V3(-1.0, -.12, .02)), hd.clone().add(V3(0, 0, -.01)), 70]; }, dof: () => ({ focus: 'kirito', aperture: .06 }) },
  { id: 's016a', t0: 27.18, cam: () => [V3(.1, -10.3, 1.3), V3(.3, -7.5, 1.2), 40], crowd: 'wide' },
  { id: 's016b', t0: 27.88, cam: () => [V3(.15, -10.4, 1.3), V3(0, -7.5, 1.15), 40], dof: () => ({ focus: 'yuna', aperture: .05 }), crowd: 'wide' },
  { id: 's018', t0: 29.38, cam: () => [V3(-.4, -18.5, 1.7), V3(-.4, -6.5, 1.25), 30], crowd: 'wide' },
  { id: 's019', t0: 30.58, cam: () => { const pm = YA.o.glR.getWorldPosition(V3()); return [pm.clone().add(V3(-.15, -1.9, .1)), pm.clone().add(V3(-.35, 0, .05)), 50]; }, dof: () => ({ focus: 'palm', aperture: .05 }) },
  { id: 's020', t0: 33.88, cam: (u) => { const kx = kHead(); return [V3(kx.x - 7, -4.6, 1.6), V3(kx.x + 6, -8.4, 1.0), 50]; }, crowd: 'street' },
  { id: 's021', t0: 35.38, cam: () => [V3(-.05, -9.0, .55), V3(.25, -7.3, .08), 55], dof: () => ({ focus: 'bag', aperture: .05 }) },
  { id: 's022', t0: 36.88, cam: (u) => [V3(37.15, -5.9 - .7 * ss(sat(u / 3)), 1.5), V3(37, -8.6, 1.45), 42], dof: () => ({ focus: 'kirito', aperture: .04 }) },
];
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x.t0 - 1e-6) s = x; return s; };
const stackC = () => { const l = K.o.glL.getWorldPosition(V3()), r = K.o.glR.getWorldPosition(V3()); return l.add(r).multiplyScalar(.5).add(V3(0, 0, .04)); };
// slow motion in s013 (the pose clock runs at 30 %), a hold on the hit
const poseT = t => t < 23.86 ? t : t < 25.68 ? 23.86 + (t - 23.86) * .3 + (t > 24.9 ? (t - 24.9) * .2 : 0) : t;
const TAG = { YA: 'YA', K: 'K' };
// ---------------------------------------------------------------- frame
window.renderFrame = t => {
  cache.clear();
  const S = shotAt(t), u = t - S.t0, tp = poseT(t);
  HOME.K = [V3(0, -7.6, tp >= 33.8 ? .15 : 0), PI];
  CC.env(); CC.live(t);
  // the pedestrian signal: walk counting down (20 -> 2) until s015, then 1 -> 0 behind him, red; s019 a new cycle 11 -> 0
  if (t < 25.68) CC.signal(Math.max(2, 20 - Math.floor(t / 1.3)), true); else if (t < 26.6) CC.signal(1, true); else if (t < 30.58) CC.signal(-1, false); else if (t < 33.88) CC.signal(Math.max(0, 11 - Math.floor((t - 30.58) / .3)), true); else CC.signal(-1, false);
  CC.bag(t, 29.5);
  // cast
  YA.city.phone = t < T_HIT + .1; YA.city.notes = t < T_HIT || t >= T_SPIN + .02; YA.city.watchMin = t < 3.55 ? 59 : 60; YA.city.typed = t < 4.9 ? '' : 'on my w'.slice(0, Math.floor((t - 4.9) / .12)); YA.city.bubble = t > .7;
  { const yf = yFace(tp); YA.face = yf.f; YA.live = yf.live; }
  SceneCollision.beat = win(tp, T_HIT - .2, 6.8) ? { grapple: [['YA', 'K']], allowCollisionPairs: [['YA.torso', 'K.torso']] } : win(tp, 22.0, T_SPIN + .3) ? { grapple: [['YA', 'K']] } : {};
  const KJ = KO.draw(tp); const YW = tkPose(YA, tp);
  tkShow(YA, !(S.id === 's020' || S.id === 's022' || S.id === 's008' || S.id === 's015' || S.id === 's010' || S.id === 's011'));
  KO.show(!(S.id === 's002' || S.id === 's003' || S.id === 's004' || S.id === 's018' || S.id === 's019' || S.id === 's021' || (t > T_GONE && t < 33.88)));
  // the takeaway bag: in his right hand until the spin, then on the ground at her feet; she picks it up in s021
  { const bagFloor = V3(.42, -7.95, .002); let at = null;
    if (tp < T_GATHER) { const hw = kHandW(); at = hw.clone().add(V3(0, 0, -.38)); }
    else if (t < T_PICK + .05) at = bagFloor;   // set down in 2 frames as he drops into the crouch; forgotten there
    else { const yh = YA.o.glR.getWorldPosition(V3()); at = yh.add(V3(0, 0, -.36)); }
    CC.takeaway(true, at); }
  // notebooks: flying / on the ground / gathered into the held stack / in her arm after the shove
  const sc0 = stackC(), Kq = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), PI), nStack = stackN(tp);
  NB.forEach((m, k) => { const s = notebookAt(k, tp); if (s) { m.visible = true; m.position.copy(s.p); m.rotation.set(...s.r); return; }
    if (tp >= T_GATHER + .14 + k * .14 && tp < T_SPIN + .02) { m.visible = true; m.position.copy(sc0).add(V3(0, 0, k * .0122 - .05)); m.quaternion.copy(Kq); m.rotateZ(k % 2 ? .004 : -.004);
      if (S.id === 's011' && k === 8) { const ci = Math.min(8, Math.floor((t - 20.86) / .16)); m.material[4].map = NB[ci].material[4].map; } else if (k === 8) m.material[4].map = NB[8].material[4].map; return; }
    m.visible = false; });
  // commuters by shot group
  const grp = S.crowd ? CROWD[S.crowd] : null;
  COM.forEach((c, i) => { const vis = !!grp; c.root.visible = vis; c.umb.visible = vis; if (!vis) return; const [x, y, yaw, sp] = grp[i];
    const tc = sp > 0 ? t - S.t0 + 2 + i * .7 : 0, d0w = tc * .33 / .36;   // each walks forward from its mark during the shot (feet planted, no sliding)
    EK.home(c, V3(x - Math.cos(yaw) * d0w * .5, y - Math.sin(yaw) * d0w * .5, onWalk(x, y) ? .15 : 0), yaw);
    const Jc = poseChar(c, tc); const hd = c.o.glR.getWorldPosition(V3()); c.umb.position.copy(hd).add(V3(0, 0, -.55)); c.umb.rotation.set(.08 * Math.sin(t + i), .06, 0); });
  // camera
  let [p, q, lens] = S.cam(u, t);
  if (S.id === 's005a' && t < T_HIT + .1) { const a = t - T_HIT, k = Math.exp(-a * 9); p = p.clone().add(V3(Math.sin(a * 97) * .02 * k, 0, Math.sin(a * 71) * .014 * k)); lens += 6 * (a < .1 ? 1 : 0); }
  if (S.id === 's016a' && t > T_SPIN) { const a = t - T_SPIN, k = Math.exp(-a * 7); p = p.clone().add(V3(Math.sin(a * 80) * .015 * k, 0, 0)); }
  if (globalThis.CAMO) [p, q, lens] = globalThis.CAMO; cam.far = 300; look(p, q, lens);
  if (globalThis.DBGT && Math.abs(t - globalThis.DBGT) < .02) console.log("DBG", S.id, "khead", kHead().toArray().map(v => v.toFixed(2)).join(","), "yhead", yHead().toArray().map(v => v.toFixed(2)).join(","), "cam", p.toArray().map(v => v.toFixed(2)).join(","), "kvis", K.o.head.visible, K.o.chest.visible);
  CC.rainAt(p.clone().lerp(q, .35));
  let dof = S.dof ? S.dof(t) : null;
  if (dof && typeof dof.focus === 'string') { const tgt = { yuna: yHead(), kirito: kHead(), watch: YA.o.watchFace.getWorldPosition(V3()), phone: YA.o.phone.getWorldPosition(V3()), palm: YA.o.glR.getWorldPosition(V3()), bag: CC.takeaway(true).position }[dof.focus]; dof = { ...dof, focus: cam.position.distanceTo(tgt) }; }
  grade(t, 0, dof);
  // ---------------------------------------------------------------- 2D anime layer
  const kh = K.o.head, kc = kh.getWorldPosition(V3()), khw = (a2, b2, l = .01) => kh.localToWorld(proj(a2, b2, l).clone());
  const kTop = S2(kc.clone().add(V3(0, 0, R_HEAD))), kC = S2(kc), kR = Math.hypot(kTop[0] - kC[0], kTop[1] - kC[1]) / 100;   // 1 = head radius 100 px
  const kFront = khw(0, 0, 0).sub(kc).dot(cam.position.clone().sub(kc)) > 0 && kC[2] < 1 && K.root.visible !== false && kirVisibleNow();
  function kirVisibleNow() { return K.o.head.visible !== false && kh.parent && kh.parent.visible !== false; }
  // s001: the message pops beside her phone
  if (S.id === 's001' && t > .7) { const ph = S2(YA.o.phone.getWorldPosition(V3())); ST.phoneBanner(ph[0] - 40 * PXS, ph[1] - 70 * PXS, .75, t - .7); }
  // s005a: speed lines into the hit, the impact frame for 3 frames
  if (S.id === 's005a' && win(t, T_HIT - .07, T_HIT)) ST.speedLines(w * .5, h * .45, t, 1, 'radial');
  if (S.id === 's005a' && win(t, T_HIT, T_HIT + .1)) { const c0 = S2(V3(0, -7.5, 1.3)); ST.impactFrame(c0[0], c0[1], true, Math.floor(t * 15)); }
  // s008: the sweat drop pops on his temple on the narrator's "I owe you"; his eye trembles (camera micro shake above)
  if (S.id === 's008') { if (t >= T_OWE) ST.sweatDrop(w * .8, h * .18, 2.2, t - T_OWE, 90 * PXS); if (win(t, 15.4, 16.6)) { const e0 = S2(khw(-.05, .1, .02)); ST.sweatDrop(e0[0], e0[1] - 10 * PXS, 1.2, t - 15.4, 120 * PXS); } }   // the sweat drop on "I owe you"; a raindrop slides off his brow first
  // s009: speed lines while the hands flicker
  if (S.id === 's009' && t > T_GATHER + .1) ST.speedLines(w * .5, h * .5, t, .55, 'h', { col: 'rgba(255,255,255,.8)', clear: .12, n: 40 });
  // s013: the shoujo frame around her face; then his pupils turn into hearts for 6 frames
  if (S.id === 's013') { ST.pinkSparkles(t - 23.86, sat((t - 23.86) / .3)); if (t >= 24.9 && t < 25.1 && kFront) { const eL = S2(khw(.055, .03)), eR = S2(khw(-.055, .03)); ST.heartEyes(eL, eR, kR * .32, t - 24.9); } }
  // blush: on his cheeks whenever he looks at her (s013 second half, s015 thermometer fill, s022 after the drop)
  const cL = S2(khw(.105, -.055)), cR = S2(khw(-.105, -.055));
  if (kFront && (win(t, 24.9, 25.68) || win(t, 25.68, T_GONE))) { const fill = t < 25.68 ? .35 : sat((t - 25.85) / .8), lvl = Math.max(cL[1], cR[1]) + 30 * kR - fill * 60 * kR;
    g.save(); g.beginPath(); g.rect(0, lvl, w, h); g.clip(); ST.blushGlow(cL, cR, 26 * kR, .8 + .5 * fill); g.restore(); }
  // s016a: steam from his ears, then the dust ghost where he stood; it hangs while she speaks and blows apart
  if (S.id === 's016a' && t < T_SPIN + .05 && kFront) { const eL = S2(khw(0, 0, 0).add(V3(0, .16, -.02))), eR = S2(kc.clone().add(V3(0, -.16, -.02))); ST.steamEars(S2(kc.clone().add(V3(0, .14, 0))), S2(kc.clone().add(V3(0, -.14, 0))), kR * 1.2, t - 27.18); void eL; void eR; }
  if ((S.id === 's016a' && t > T_SPIN + .14) || S.id === 's016b') { const g0 = S2(V3(.17, -7.6, 0)), g1 = S2(V3(.17, -7.6, 1.75)); ST.dustGhost(g0[0], g0[1], Math.abs(g0[1] - g1[1]), t - T_SPIN - .14, S.id === 's016b' ? sat((t - 28.6) / .75) : 0); }
  if (S.id === 's016a' && win(t, T_SPIN + .1, T_GONE + .2)) ST.speedLines(w * .5, h * .5, t, .9, 'h', { col: '#0E1015', clear: .2, n: 50 });
  // s019: rain collecting in her palm (a little puddle that grows)
  if (S.id === 's019') { const pm = YA.o.glR.getWorldPosition(V3()), pp = S2(pm.clone().add(V3(0, 0, .02))), rad = (6 + 14 * sat(u / 3.2)) * PXS * (60 / 40);
    g.save(); g.fillStyle = 'rgba(170,200,235,.75)'; g.strokeStyle = 'rgba(230,240,255,.9)'; g.lineWidth = 2 * PXS; g.beginPath(); g.ellipse(pp[0], pp[1], rad, rad * .35, 0, 0, 7); g.fill(); g.stroke();
    if (Math.floor(t * 6) % 3 === 0) { g.beginPath(); g.ellipse(pp[0] + 4 * PXS, pp[1], rad * .5, rad * .17, 0, 0, 7); g.stroke(); } g.restore(); }
  // s020: speed lines on the sprint
  if (S.id === 's020') ST.speedLines(w * .5, h * .5, t, .5, 'h', { col: 'rgba(255,255,255,.7)', clear: .25, n: 30 });
  // s022: drops from the awning edge, each with her smiling face; the one at 38.4 lands on his head -> the blush
  if (S.id === 's022') { for (let i = 0; i < 5; i++) { const t0 = 37.0 + i * .55, a = t - t0; if (a < 0 || a > .9) continue; const x0 = 36.4 + i * .3 + (i === 2 ? .6 : 0), d = V3(x0, -8.33, 2.84 - 4.9 * a * a), dp = S2(d);
      if (i === 2 && d.z < kc.z + R_HEAD) continue; ST.faceDrop(dp[0], dp[1], 2.0, 1); }
    if (t > 38.35) { const sp = S2(kc.clone().add(V3(0, 0, R_HEAD))); if (t < 38.6) { g.save(); g.strokeStyle = 'rgba(220,235,255,.9)'; g.lineWidth = 3 * PXS; g.beginPath(); g.arc(sp[0], sp[1], (t - 38.35) * 160 * PXS, 0, 7); g.stroke(); g.restore(); }
      if (kFront) ST.blushGlow(cL, cR, 26 * kR, sat((t - 38.5) / .4) * (1 + .2 * Math.sin(t * 8))); } }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
