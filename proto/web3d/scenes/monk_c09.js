// monk_c09: chunk 9 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c09.yml, 103.73 s, 54 shots):
// the training montage (candles, the pebble, the waterfall), the bucket, the blindfold and the duck, the slap and the bell, BROTHER SUSPICIOUS,
// the misunderstanding montage (binoculars, sandal, floor slip, apron), BROTHER SHAMELESS, the vow of silence, the thunder night, Tofu's record.
// Helper 1 (Opus). Voice clock: scenes/data/sync_monk_crush_c09.js. The narration prelaps several pictures (negative `at`); the cuts here follow
// the VOICE (each picture lands on its sentence and its key word), like monk_c02 / monk_c06.
//
// Architecture: every shot has its own CLOCK ISLAND for the actors (pose time T = t + 1000 * shot index). Keys are written on the chunk clock
// and stored at T, so the cloth / hair springs (which read 1 s of pose history) never see the previous shot's pose at another place: each
// shot starts settled. Faces, lip-sync, sets and stickers use the real clock t.
// Camera rules (docs/MOTION_RULES.md §4c, user 2026-12-17): few close-ups (only the catch insert, Stone's brow, the clamped mouth, the palm
// top-down, and the sign inserts); every other shot medium or wide; the camera moves (MOVE table below: arcs, slides, cranes; two push-ins);
// depth of field only behind the subject (compose417dof back-only), focus on the nearest face.
// Sets: temple_hall (dawn), temple_dining (+ temple_corridor), waterfall_pool, temple_gate (its courtyard; helper 2's set, 0fc2a49).
// Props built here (BIBLE says missing props go in the scene): 30 candles + the chalk "9 m", the day boards, chopsticks / bowls / the pebble,
// the blindfold, the tansu + rubber duck, the pane with a Kirito-shaped hole, zori, mop + bucket + tea tray, laundry line + flying apron,
// binoculars, the window bay + shutter + towel, the leaf pile, the VOW OF SILENCE sign, a feather, a joke book, the corridor incense clock,
// the water cup, Tofu's lantern, the chalk menu board on an easel, Yuna's duck pyjamas / green face mask / curlers (recoloured second build).
//
// CUT PLAN (time in/out | learns | gaze | screen direction | planted | key pose | lens | next match)
//  s001  0.00- 2.77 hall wide down the candle row: Kirito at the far end, calm statue, the abbot kneels beside | genius | lens | symmetrical |
//        seated | first calm smile | 40 mm slow crane down | the near flame -> s003 tile
//  s003  2.77- 3.63 insert: the abbot's hand slides "12" into the day board on a pillar (clack on "twelve") | DAY 12 | board | — | — | slide | 42 mm
//  s004  3.63- 6.69 low track along the row: one breath, the flames die toward the lens like dominoes, odometer 30, chalk "9 m"; abbot nods |
//        30 candles | down the row | flames race to the lens | seated | "o" breath | 28 mm track back | smoke threads -> dining
//  s005  6.69- 7.50 breakfast from behind: the abbot flicks a pebble at his head without looking up; DAY 20 on the post | the flick | — | — |
//        seiza | thumb flick | 30 mm slide | the pebble
//  s007  7.50- 9.42 insert: chopsticks snap up behind his head and pinch the pebble on "pebble" (2 frames + 6-frame hold) | the catch | — |
//        — | — | snap | 50 mm | his face
//  s008  9.42-10.98 medium: eyes shut, chewing, smile; the abbot nods behind and does NOT open his scroll | genius | — | — | seiza | chew |
//        40 mm arc | spray wipe -> waterfall
//  s009 10.98-12.55 extreme wide: the waterfall on his shoulders, a calm glow; chalk on the rock | scale | — | — | seated | still | 22 mm crane
//  s011 12.55-14.68 medium chest height: time-lapse sun sweep, odometer 6 HOURS | six hours | — | — | seated | still | 48 mm arc | still face
//  s012 14.68-16.70 the calm pool: his reflection, a dragonfly lands on his head | calm lake | — | — | — | — | 95 mm | the bucket
//  s013 16.70-18.48 wide: Yuna walks up the rocks with a bucket; the tag knocked 9 -> 0; he leaps to his feet | she arrives | her | she from
//        right | leap | stand | 26 mm slide | the leap -> the robe in the current
//  s015 18.48-20.00 insert track: the robe tumbles downriver, over the small fall, a fish jumps over it | the robe | downstream | -> | — | — |
//        30 mm track | his standing wide
//  s016 20.00-22.10 the ONE wide (PG): he stands on the rock in rice-ball shorts, mist; Yuna frozen on the bank, her anger vein pops |
//        shorts | each other | — | both feet | hands at sides | 24 mm | her face
//  s017 22.10-24.10 Yuna medium: stares at the sky, pink wash, vein throbs, through her teeth | her question | sky | — | — | — | 40 mm arc
//  s018 24.10-27.20 Kirito medium, chest height (PG): butler posture, cheeks glow, sweat drop | his answer | her | — | — | lip-sync | 40 mm
//  s019 27.20-29.78 wide: the bucket swings and bonks his head (impact frame, shake), he backflips high into the pool; twinkle star |
//        the bonk | — | flies screen left | — | arc, apex hang | 22 mm | the splash
//  s021 29.78-32.00 medium: the splash ring flattens in one second, bubbles, the tag bobs up alone | one second | — | — | — | — | 32 mm
//  s022 32.00-36.11 hall: the abbot ties a black blindfold; BROTHER KIRITO pops above the pill tag | the nickname | — | — | stand, bowing for
//        the knot | 40 mm arc | the corridor
//  s024 36.11-38.02 corridor wide: walks blind, arms out, meets a post, bows to it | excellent student | post | -> | steps | bow | 28 mm
//  s025 38.02-40.20 track on his fingertips along the shoji, the number plaque, then he bows to the cat | care | — | -> | — | bow | 35 mm
//  s026 40.20-43.75 from inside her room: he slides the door, steps in, his hand lands on the rubber duck (squeak); duck pyjamas, mask,
//        curlers, frozen mid-comb | the duck | — | he enters | steps | hand on duck | 28 mm | his face
//  s028 43.75-45.65 medium: the blindfold slides down his nose millimetre by millimetre | eyes | — | — | — | — | 40 mm push-in (1 of 2)
//  s030 45.65-46.90 medium Yuna: red under the green mask, the anger vein | it quits | him | — | — | — | 40 mm
//  s032 46.90-48.96 inside: he bows "I apologise"; on the last syllable she slaps (2-frame strike, 3-frame hold, impact frame); he flies back
//        through the paper (a Kirito-shaped hole); whip-pan | the slap | — | he flies screen left | — | — | 28 mm whip | BONG
//  s033 48.96-49.56 courtyard: the leaf pile under the humming bell, bump + three birds, a monk sweeps on | wordless | — | — | lying | — | 32 mm
//  s034 49.56-53.00 top-down: the slim handprint fades; his hand rises out of habit, stops; he looks at the palm: wrong size | not yours |
//        palm | — | lying | palm up | 40 mm
//  s035 53.00-55.50 dinner: BROTHER SUSPICIOUS; Yuna slides her bowl away; Pip leans in and asks | the rumour | — | — | kneel | lean | 32 mm
//  s037 55.50-57.00 medium Kirito: "Meditation." chopsticks level, cheeks glow | the lie | — | — | — | — | 40 mm
//  s038 57.00-59.08 extreme close: Stone's eyebrow rises like a drawbridge | doubt | — | — | — | — | 85 mm
//  s039 59.08-60.82 insert: the abbot's brush writes, the sheet faces away | the scroll | — | — | — | — | 45 mm
//  s040 60.82-62.02 courtyard: the bird lesson, a row with binoculars; Kirito raises his to the eaves | birds | eaves | — | stand | — | 30 mm
//  s042 62.02-63.66 POV binocular: a sparrow on a sill; the shutter opens, Yuna hangs a towel; reverse: three monks stop and stare; 0 |
//        her window | — | — | — | — | 135 mm / 35 mm
//  s043 63.66-64.83 veranda low: her zori strap snaps; he kneels like a knight and ties it | knight | sandal | — | one knee | — | 32 mm
//  s044 64.83-66.03 medium wide: the abbot rounds the corner, writes without breaking stride; sweat drop | the abbot | — | — | — | — | 30 mm
//  s045 66.03-67.17 side-on from above the rail: he mops, she slips with a tea tray, he slips and freezes in a push-up one hand-width above
//        her, the bucket wedged between (PG) | the slip | — | — | hands | push-up | 26 mm
//  s046 67.17-68.70 same: the shoji behind slides open, the abbot looks, writes, slides it shut; his arms tremble | again | — | — | — | — | 26 mm
//  s047 68.70-71.95 courtyard laundry: a gust tears her apron off the line onto his face; she turns: "Are you smelling my apron?" | the apron
//        | — | apron flies screen left | — | hands up | 28 mm | freeze
//  s049 71.95-73.60 freeze replay, chalk arrows + "CATCH", two frames back, again | he was catching | — | — | — | — | 35 mm
//  s050 73.60-76.59 push in (2 of 2): he holds the apron out by two corners like a bomb, hands tremble; the name plate starts clattering
//  s052 76.59-78.89 the board lands: BROTHER SHAMELESS; three monks read it and nod; Tofu already jogging off | the name | — | — | 35 mm
//  s053 78.89-79.74 veranda: the VOW OF SILENCE sign; Yuna kneels beside him with a feather | week six | — | — | seiza | — | 35 mm
//  s055 79.74-81.27 insert: the sign and his sealed lips | the vow | s056 81.27-82.38 insert: seven chalk boxes "7 DAYS"
//  s057 82.38-84.36 medium two-shot: the feather at his ear; he trembles; black-and-white crack on his face
//  s058 84.36-86.57 low medium past the incense clock: she reads jokes, laughs; six boxes ticked | s059 86.57-87.90 extreme close: clamped lips
//  s060 87.90-89.10 two-shot: "achoo" - "Bless you" - his hand claps over his mouth | s062 89.10-91.28 insert: the last ball hangs
//  s063 91.28-92.70 the abbot passes behind them, writing
//  s064 92.70-95.00 night corridor, storm: lightning (2 frames, lattice shadows); she bursts out and leaps into his arms; the cup flies, the
//        water hangs | thunder | — | she leaps screen right | — | catch | 30 mm
//  s066 95.00-96.40 medium two-shot: stiff as a plank, steam from his ears, tag spins to 0 | s067 96.40-98.10 Tofu opens the next shoji
//        with a lantern and a cracker: "I saw nothing." slides it shut
//  s068 98.10-100.73 dining wide from the door: eleven heads turn like sunflowers (4 frames); Yuna keeps eating | everyone knows
//  s069 100.73-101.72 insert: chalk menu board, "4:00" crossed, "3:00" | s070 101.72-103.73 Tofu bows to small applause; Kirito sinks into
//        his rice bowl
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/kirito_soaked417.js
//#include characters/yuna.js
//#include characters/yuna_poses.js
//#include characters/earthkit417.js
//#include characters/monk_extra.js
//#include characters/temple_family.js
//#include characters/abbot_sora.js
//#include characters/pigeon417.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/temple_hall.js
//#include sets/temple_dining.js
//#include sets/waterfall_pool.js
//#include sets/temple_gate.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c09.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C09, DUR = 103.73, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {});
const LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LK = LIP('kirito'), LY = LIP('yuna'), LA = LIP('abbot_sora'), LP = LIP('pip'), LT = LIP('brother_tofu');
const grade = compose417dof(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, eio = u => { u = sat(u); return u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; }, PXS = w / 1280;
const backO = (u, c = 1.7) => { u = sat(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const openOf = st => st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0;
const QW = new THREE.Quaternion(), NC = o => { o.traverse(m => { m.userData.noCollide = true; }); return o; };
const qYawPitch = (yaw, pitch, roll = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(roll, pitch, yaw, 'ZYX'));
const u01 = (t, a, b) => (t - a) / (b - a);

// ================================================================ shots (cut times follow the voice)
const SH = [
  ['s001', 0, 'hall'], ['s003', 2.77, 'hall'], ['s004', 3.63, 'hall'], ['s005', 6.69, 'dine'], ['s007', 7.50, 'dine'], ['s008', 9.42, 'dine'],
  ['s009', 10.98, 'fall'], ['s011', 12.55, 'fall'], ['s012', 14.68, 'fall'], ['s013', 16.70, 'fall'], ['s015', 18.48, 'fall'], ['s016', 20.0, 'fall'],
  ['s017', 22.10, 'fall'], ['s018', 24.10, 'fall'], ['s019', 27.20, 'fall'], ['s021', 29.78, 'fall'], ['s022', 32.0, 'hall'], ['s024', 36.11, 'corr'],
  ['s025', 38.02, 'corr'], ['s026', 40.20, 'corr'], ['s028', 43.75, 'corr'], ['s030', 45.65, 'corr'], ['s032', 46.90, 'corr'], ['s033', 48.96, 'yard'],
  ['s034', 49.56, 'yard'], ['s035', 53.0, 'dine'], ['s037', 55.5, 'dine'], ['s038', 57.0, 'dine'], ['s039', 59.08, 'dine'], ['s040', 60.82, 'yard'],
  ['s042', 62.02, 'yard'], ['s043', 63.66, 'corr'], ['s044', 64.83, 'corr'], ['s045', 66.03, 'corr'], ['s046', 67.17, 'corr'], ['s047', 68.70, 'yard'],
  ['s049', 71.95, 'yard'], ['s050', 73.60, 'yard'], ['s052', 76.59, 'yard'], ['s053', 78.89, 'corr'], ['s055', 79.74, 'corr'], ['s056', 81.27, 'corr'],
  ['s057', 82.38, 'corr'], ['s058', 84.36, 'corr'], ['s059', 86.57, 'corr'], ['s060', 87.90, 'corr'], ['s062', 89.10, 'corr'], ['s063', 91.28, 'corr'],
  ['s064', 92.70, 'night'], ['s066', 95.0, 'night'], ['s067', 96.40, 'night'], ['s068', 98.10, 'dine'], ['s069', 100.73, 'dine'], ['s070', 101.72, 'dine']
].map(([id, t0, set], i) => ({ id, t0, set, i }));
SH.forEach((s, i) => { s.t1 = i + 1 < SH.length ? SH[i + 1].t0 : DUR; });
const SI = Object.fromEntries(SH.map(s => [s.id, s]));
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x.t0 - 1e-6) s = x; return s; };
const TI = (id, t) => t + 1000 * SI[id].i;                 // the shot's pose clock
const RT = T => T - 1000 * Math.floor(T / 1000);           // pose clock -> chunk clock
const SHT = T => SH[Math.max(0, Math.min(SH.length - 1, Math.floor(T / 1000)))];
// key collection: kk(who, shot, [[t, pose, ease], ...]) on the chunk clock -> KEYS[who] at the shot's island
const KK = {};
const kk = (who, sid, list) => { for (const [t, p, e] of list) (KK[who] ||= []).push([TI(sid, t), p, e === 'lin' ? 'io' : e]); };
const walkKeys = (t0, n, step, dt, base, keepArms = false) => tkWalk(t0, 0, n, step, dt, base).map(([t, p, e]) => [t, keepArms ? Object.assign(p, { LH: base.LH.slice(), RH: base.RH.slice() }) : p, e === 'lin' ? 'io' : e]);
// placement: PL[shot][who] = [V3 pos, yaw, {q}] (the root carries the position; HOME carries the yaw)
const PL = {}; const place = (sid, who, pos, yaw, extra) => { (PL[sid] ||= {})[who] = [pos, yaw, extra || null]; };

// ================================================================ sets
const TH = buildTempleHall(), TD = buildTempleDining(), TC = buildTempleCorridor(), WP = buildWaterfallPool(), TG = buildTempleGate();
const SETS = { hall: TH, dine: TD, corr: TC, night: TC, fall: WP, yard: TG };
const CLIGHTS = []; TC.root.traverse(o => { if (o.isLight) CLIGHTS.push([o, o.intensity, o.color.clone()]); });
// the corridor's shoji panes (16: door i = panes 2i, 2i+1), the set's futon + pillow + duck in room 5 (replaced by this file's), room 5's back wall
const PANES = []; let ROOMWALL = null; const HIDE_ROOM = [];
TC.root.traverse(o => { if (!o.isMesh || !o.geometry || !o.geometry.parameters) return; const p = o.geometry.parameters;
  if (o.geometry.type === 'BoxGeometry' && Math.abs(p.width - .7) < 1e-3 && Math.abs(p.depth - 2.15) < 1e-3 && !(o.parent && o.parent.isMesh)) PANES.push(o);
  if (o.geometry.type === 'BoxGeometry' && Math.abs(p.width - 1.5) < 1e-3 && Math.abs(p.height - .1) < 1e-3 && Math.abs(o.position.y - 3.65) < .02) ROOMWALL = o;
  if (Math.abs(o.position.x - 6.8) < .01 && (Math.abs(o.position.y - 2.9) < .01 || Math.abs(o.position.y - 2.5) < .01) && o.position.z > .05 && o.position.z < .15) HIDE_ROOM.push(o);
  if ((Math.abs(o.position.x - 7.2) < .01 || Math.abs(o.position.x - 7.24) < .01) && o.position.z > 1.22 && o.position.z < 1.35) HIDE_ROOM.push(o); });
PANES.sort((a, b) => a.position.x - b.position.x);
const PANE0 = PANES.map(p => p.position.clone());
for (const o of HIDE_ROOM) o.visible = false;
if (ROOMWALL) ROOMWALL.visible = false;
TC.root.updateMatrixWorld(true); TC.root.traverse(o => { if (!o.isMesh) return; const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V3()), sz = b.getSize(V3()); if (c.x > 6.85 && c.x < 7.55 && c.y > 3.4 && c.y < 3.8 && c.z > 1.1 && c.z < 1.45 && sz.x < .8) o.visible = false; });   // the set's shelf + duck by the back wall
console.log('c09 panes', PANES.length, PANES.map(p => p.position.x.toFixed(2) + '/' + p.position.y.toFixed(2)).join(' '));   // the camera of s026 / s032 stands behind room 5's back wall (a set cheat; the room is lit from inside)
let BELL = null; TG.group.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'LatheGeometry') BELL = o; }); const BELL0 = BELL ? BELL.position.clone() : null;

// ================================================================ cast
const KST = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LF: [.085, .114], RF: [-.085, -.114], LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1, stepH: .1, calm: 1, ...e });
const KSIT = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35,
  LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const KSZ = (e = {}) => KST({ hz: .3, lean: .03, LF: [-.13, .1], RF: [-.13, -.1], stepH: 0, LH: [.27, .1, .84], RH: [.27, -.1, .84], cL: .45, cR: .45, ...e });
const KFACE = T => kFace(RT(T), SHT(T).id);
const legsOf = T => { const s = SHT(T), t = RT(T); return s.cross && (!s.crossUntil || t < s.crossUntil) ? 'cross' : 'stand'; };
const KR = kiritoOutfit417('KR', KFACE, { outfit: 'robe', legs: legsOf });
const KW = kiritoSoaked417('KW', KFACE, { legs: legsOf });
const KN = kiritoOutfit417('KN', KFACE, { outfit: 'robe', legs: legsOf, robe: { base: '#e8e3d6', shade: '#a39c8c', mid: '#cdc6b6', trim: '#b9b0a0', inner: '#f6f2e8', rope: '#9a9282', seed: 4199 } });
for (const K of [KR, KW, KN]) NC(K.root);
const kHead = K => K.ch ? K.ch.o.head.getWorldPosition(V3()) : K.head();
const kO = K => K.ch.o;
// Yuna: the temple build (YT) and a second build in duck pyjamas, green face mask, pink curlers (YP)
const YT = yuna417('YT'), YP = yuna417('YP');
{ const o = YP.o, duckT = texCanvas(256, 256, (c, ww, hh) => { const r = rng(9091); c.fillStyle = '#fff1a8'; c.fillRect(0, 0, ww, hh);
    for (let y = 0; y < hh; y += 4) { c.fillStyle = `rgba(200,150,40,${.04 + r() * .04})`; c.fillRect(0, y, ww, 2); }
    for (let i = 0; i < 14; i++) { const x = (i % 4 + .5 + (Math.floor(i / 4) % 2) * .5) * ww / 4, y = (Math.floor(i / 4) + .5) * hh / 4; c.fillStyle = '#ffd23a'; c.strokeStyle = '#7a5410'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(x, y, 13, 9, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(x + 11, y - 9, 7, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f08a2a'; c.beginPath(); c.moveTo(x + 17, y - 10); c.lineTo(x + 25, y - 8); c.lineTo(x + 17, y - 6); c.fill(); c.fillStyle = '#1a1206'; c.fillRect(x + 12, y - 12, 2, 2); } });
  const pj = cel417('#fff4c0', '#c8a860', '#ecd890', .4, duckT), pjD = cel417('#f4e2a0', '#b08c40', null, .3, duckT);
  for (const k of ['chest', 'shpL', 'shpR', 'uaL', 'uaR', 'faL', 'faR', 'ubL', 'ubR', 'tgL', 'tgR', 'shL', 'shR', 'pelvis']) if (o[k]) o[k].material = (k === 'shL' || k === 'shR') ? pjD : pj;
  for (const k of ['rollL', 'rollR', 'roll2L', 'roll2R', 'skirt', 'skirtIn', 'hem', 'tieL', 'tieR']) if (o[k]) { const m = o[k].isObject3D ? o[k] : o[k].mesh; if (m) { m.visible = false; m.userData.hide = true; } }
  for (const c of o.chest.children) if (c !== o.collar) { c.visible = false; c.userData.hide = true; }
  o.head.material = cel417('#7ec27a', '#2e6a3a', '#5aa45a', .5);   // the green face mask over her whole face
  const curl = cel417('#ff8ab8', '#b03a6a', '#e06a98', .6);
  for (const [a, e] of [[.0, 1.18], [.35, 1.05], [-.35, 1.05], [.15, .82], [-.15, .82], [.55, .75], [-.55, .75]]) { const c = M(new THREE.CylinderGeometry(.022, .022, .07, 12), curl, .004); o.head.add(c);
    c.position.set(YU.HX * 1.16 * Math.cos(e) * Math.cos(a), YU.HY * 1.16 * Math.cos(e) * Math.sin(a), YU.HZ * 1.16 * Math.sin(e) + .004); c.lookAt(o.head.localToWorld(V3(0, 0, .01))); c.rotateX(PI / 2); } }
const yHead = a => yunaHead(a);
const AB = abbotSora417('AB');
const MK = [0, 1, 2, 3, 4, 5, 6].map(i => monkExtra417('M' + i, 40 + i * 3));
const TF = tofu417('TF'), SN = stone417('SN'), PP = pip417('PP');
const CAT = templeCat417(); NC(CAT.root);
const ACT = { YT, YP, AB, TF, SN, PP }; MK.forEach((m, i) => { ACT['M' + i] = m; });
const MONKS = [...MK, TF, SN, PP];
const SPARROW = pigeon417({ perch: V3(13.18, 11.93, 2.02), exit: V3(16, 9, 5), t0: 62.42, dur: .8, seed: 91 });
{ const brown = cel417('#9a6a3a', '#4a2c14', '#7a5028', .5), cream = cel417('#e8d6b4', '#8a7a5a', null, .3); let i = 0; SPARROW.root.traverse(m => { if (m.isMesh && m.material && !m.material.isMeshBasicMaterial && m.material.side !== THREE.BackSide) m.material = (i++ % 3 === 2) ? cream : brown; }); SPARROW.root.scale.setScalar(.5); NC(SPARROW.root); }

// ================================================================ props
const INK = .003, PR = new THREE.Group(); scene.add(PR);
const prop = (g, m, ink = INK, parent = PR) => { const x = M(g, m, ink); parent.add(x); return x; };
const C = (a, b, c = null, r = .3, map = null) => cel417(a, b, c, r, map);
const woodM = C('#8a5a34', '#2e1a0a', '#6a4426', .3), darkWood = C('#4a2c18', '#140a04', '#2e1a0c', .3), whiteM = C('#f6f2ea', '#a09a8e', null, .4);
const bowlM = C('#f4f0e6', '#9a948a', null, .5), rimM = C('#3a6ac0', '#10204a');
const glowMat = (c, k = 1) => { const m = new THREE.MeshBasicMaterial({ color: hex(c) }); m.color.multiplyScalar(k); return m; };
const dside = m => { const m0 = m.material, c = m0.clone(); c.onBeforeCompile = m0.onBeforeCompile; c.customProgramCacheKey = m0.customProgramCacheKey; c.side = THREE.DoubleSide; m.material = c; return m; };
const mkBowl = (parent = PR) => { const g = new THREE.Group(); parent.add(g); const b = dside(prop(new THREE.CylinderGeometry(.065, .04, .055, 18, 1, true).rotateX(PI / 2), bowlM, INK, g)); b.position.z = .028;
  const r = prop(new THREE.TorusGeometry(.065, .004, 6, 20), rimM, .001, g); r.position.z = .055; const rice = prop(geo(...ellipGeo(.058, .058, .025, 14, 6)), whiteM, .002, g); rice.position.z = .045; return g; };
// ---- 30 candles down the middle of the hall + the chalk "9 m"
const CANDLE_X = i => 2.1 - i * .259, CANDLES = new THREE.Group(); PR.add(CANDLES);
const flameM = glowMat('#ffd27a', 1.6), flameCore = glowMat('#fff6e0', 2.0);
const FLAMES = [];
for (let i = 0; i < 30; i++) { const g = new THREE.Group(); g.position.set(CANDLE_X(i), 0, 0); CANDLES.add(g); const ht = .2 + .1 * ((i * 7) % 5) / 4;
  prop(new THREE.CylinderGeometry(.06, .07, .015, 14).rotateX(PI / 2), C('#b08a3a', '#4a3410', '#8a6a2a', 1.2), .002, g).position.z = .008;
  const c = prop(new THREE.CylinderGeometry(.034, .036, ht, 12).rotateX(PI / 2), C('#f6eedc', '#b0a48a', '#dcd2bc', .4), .003, g); c.position.z = .015 + ht / 2;
  const drip = prop(geo(...ellipGeo(.012, .008, .02, 8, 6)), C('#f6eedc', '#b0a48a'), 0, g); drip.position.set(.024, .004, .015 + ht - .02);
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(.002, .002, .014, 4).rotateX(PI / 2), flatM('#1a1208')); wick.position.z = .015 + ht + .007; g.add(wick);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(.013, 10, 8), flameM); fl.scale.set(1, 1, 2.2); fl.position.z = .015 + ht + .03; fl.layers.enable(2); g.add(fl);
  const fc = new THREE.Mesh(new THREE.SphereGeometry(.006, 8, 6), flameCore); fc.scale.set(1, 1, 2); fc.position.z = .015 + ht + .024; fc.layers.enable(2); g.add(fc);
  FLAMES.push({ g, fl, fc, top: .015 + ht + .014 }); }
const T_BLOW0 = 4.30, T_BLOW1 = 6.10, candleOut = i => T_BLOW0 + i * (T_BLOW1 - T_BLOW0) / 29;
const chalkFloorT = texCanvas(1024, 128, (c, ww, hh) => { c.clearRect(0, 0, ww, hh); const r = rng(9093); c.strokeStyle = 'rgba(245,242,232,.85)'; c.lineCap = 'round';
  const dash = (x0, y0, x1, y1, lw) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3); for (let i = 0; i < n; i++) { if (r() < .12) continue; const u = i / n; c.lineWidth = lw * (.6 + r() * .6); c.beginPath(); c.moveTo(x0 + (x1 - x0) * u + (r() - .5) * 2, y0 + (y1 - y0) * u + (r() - .5) * 2); c.lineTo(x0 + (x1 - x0) * (u + 1 / n), y0 + (y1 - y0) * (u + 1 / n) + (r() - .5) * 2); c.stroke(); } };
  dash(20, 40, ww - 20, 40, 5); dash(20, 22, 20, 58, 5); dash(ww - 20, 22, ww - 20, 58, 5); dash(20, 40, 46, 28, 4); dash(20, 40, 46, 52, 4); dash(ww - 20, 40, ww - 46, 28, 4); dash(ww - 20, 40, ww - 46, 52, 4);
  });
const chalkLabT = texCanvas(256, 128, (c, ww, hh) => { c.clearRect(0, 0, ww, hh); c.font = '900 96px "DejaVu Sans", sans-serif'; c.fillStyle = 'rgba(245,242,232,.92)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('9 m', ww / 2, hh / 2); });
const CHALK9 = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), new THREE.MeshBasicMaterial({ map: chalkFloorT, transparent: true, depthWrite: false, fog: true }));
CHALK9.position.set((CANDLE_X(0) + CANDLE_X(29)) / 2 + .25, -.62, .004); PR.add(CHALK9);
{ const lab = new THREE.Mesh(new THREE.PlaneGeometry(.9, .45), new THREE.MeshBasicMaterial({ map: chalkLabT, transparent: true, depthWrite: false, fog: true })); lab.position.set(1.05, -1.02, .005); lab.rotation.z = -PI / 2; CHALK9.add(lab); lab.position.sub(CHALK9.position); lab.scale.setScalar(.75); }
const ZAB = prop(new RoundedBoxGeometry(.62, .62, .06, 3, .025), C('#5a3a7a', '#1e1030', '#3e2858', .3), .004); ZAB.position.set(3.0, 0, .03);
// ---- the day boards (hall pillar s003, dining post s005): a plaque "DAY" + a slot with a number tile that slides in
function dayBoard(pos, nrm, n0, n1) {
  const g = new THREE.Group(); PR.add(g); g.position.copy(pos); g.quaternion.setFromUnitVectors(V3(0, 0, 1), nrm); g.rotateZ(nrm.y > 0 ? PI : 0);
  const plank = prop(new RoundedBoxGeometry(.42, .26, .03, 2, .01), C('#8a5a34', '#2e1a0a', '#6a4426', .3), .004, g); plank.position.z = .015;
  const txt = (s, bg) => texCanvas(128, 96, (c, ww, hh) => { c.fillStyle = bg; c.fillRect(0, 0, ww, hh); c.strokeStyle = '#3a2410'; c.lineWidth = 5; c.strokeRect(3, 3, ww - 6, hh - 6); c.fillStyle = '#1a0e06'; c.font = 'bold 60px "DejaVu Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, ww / 2, hh / 2 + 3); });
  const dayP = new THREE.Mesh(new THREE.PlaneGeometry(.17, .12), C('#ffffff', '#9a8a70', null, 0, txt('DAY', '#e8d6aa'))); dayP.position.set(-.1, 0, .032); g.add(dayP);
  const slot = prop(new THREE.BoxGeometry(.15, .13, .01), C('#2a1a0c', '#0a0604'), .002, g); slot.position.set(.1, 0, .032);
  const tile = new THREE.Group(); g.add(tile); prop(new RoundedBoxGeometry(.13, .11, .018, 2, .006), C('#efe0b8', '#8a7a58', null, .2), .003, tile);
  const tf = new THREE.Mesh(new THREE.PlaneGeometry(.12, .1), C('#ffffff', '#9a8a70', null, 0, txt(String(n1), '#efe0b8'))); tf.position.z = .0095; tile.add(tf);
  const old = new THREE.Group(); g.add(old); prop(new RoundedBoxGeometry(.13, .11, .018, 2, .006), C('#efe0b8', '#8a7a58', null, .2), .003, old);
  const of = new THREE.Mesh(new THREE.PlaneGeometry(.12, .1), C('#ffffff', '#9a8a70', null, 0, txt(String(n0), '#efe0b8'))); of.position.z = .0095; old.add(of);
  g.set = (k, kOld) => { tile.position.set(.1 + .32 * (1 - k), 0, .046); old.position.set(.1 - .3 * kOld, -.02 * kOld, .046 + .03 * kOld); old.rotation.z = .4 * kOld; old.visible = kOld < 1; };
  return g; }
const DB12 = dayBoard(V3(1.2, -2.72, 1.45), V3(0, 1, 0), 11, 12);   // hall pillar (1.2, -3.0)
const DB20 = dayBoard(V3(4.0, 4.86, 1.62), V3(0, -1, 0), 19, 20);   // dining back post x 4
// ---- chopsticks, the pebble, bowls at the empty settings, the bowl in his hand
const CHOP = new THREE.Group(); PR.add(CHOP); for (const s of [-1, 1]) { const c = prop(new THREE.CylinderGeometry(.0035, .0055, .23, 6).rotateX(PI / 2), C('#c8945a', '#5a3414', '#a87a44', .4), .0015, CHOP); c.position.set(s * .006, 0, .115); }
const GRAIN = prop(geo(...ellipGeo(.005, .003, .003, 6, 4)), whiteM, 0, CHOP); GRAIN.position.set(.008, 0, .2);
const PEBBLE = prop(geo(...ellipGeo(.011, .009, .008, 8, 6)), C('#8a8a86', '#3a3a38', '#6a6a66', .6), .002);
const BOWLS = {}; for (const [k, x, y] of [['N2', 3.5, 2.62], ['S2', 3.5, 2.18], ['N3', 4.5, 2.62], ['S3', 4.5, 2.18]]) { const b = mkBowl(); b.position.set(x, y, .365); BOWLS[k] = b; }
const KBOWL = mkBowl();
// ---- the abbot's rolled scroll (s001-s004: the scroll stays rolled while he is a genius)
const ROLLED = new THREE.Group(); PR.add(ROLLED); { const s = prop(new THREE.CylinderGeometry(.03, .03, .3, 14), C('#f2ead6', '#9a9078', null, .2), .003, ROLLED); s.rotation.x = PI / 2; for (const z of [-.16, .16]) { const cp = prop(new THREE.CylinderGeometry(.034, .034, .03, 12), C('#b0201a', '#4a0606', null, .6), .002, ROLLED); cp.rotation.x = PI / 2; cp.position.z = z; } }
// ---- the blindfold: a black band round his eyes + two tails at the back; the loose strip in the abbot's hands before the knot
const BLIND = new THREE.Group(); PR.add(BLIND); const blackCloth = C('#1c1c22', '#060608', '#2a2a32', .5);
{ const band = dside(prop(new THREE.CylinderGeometry(R_HEAD * 1.035, R_HEAD * 1.035, .055, 32, 1, true), blackCloth, .004, BLIND)); band.rotation.x = PI / 2;
  for (const s of [-1, 1]) { const tl = prop(new RoundedBoxGeometry(.03, .012, .16, 2, .004), blackCloth, .002, BLIND); tl.position.set(-R_HEAD * 1.05, s * .03, -.07); tl.rotation.x = s * .25; }
  const knot = prop(geo(...ellipGeo(.022, .03, .022, 8, 6)), blackCloth, .002, BLIND); knot.position.set(-R_HEAD * 1.06, 0, 0); }
const STRIP = prop(new THREE.BoxGeometry(1, .045, .006), blackCloth, .002);
// ---- room 5: a futon + quilt + pillow, a tansu with the rubber duck, a comb; the pane with a Kirito-shaped hole; dark rooms behind doors 2-4
const ROOM = new THREE.Group(); PR.add(ROOM);
{ const fut = prop(new RoundedBoxGeometry(.8, 1.05, .08, 3, .03), C('#f0e6dc', '#8a8070', '#c8beb0', .3), .004, ROOM); fut.position.set(7.08, 3.1, .06);
  const quilt = prop(new RoundedBoxGeometry(.82, .55, .05, 3, .02), C('#d48aa0', '#6a2a3a', '#b06a80', .3), .004, ROOM); quilt.position.set(7.08, 3.36, .12);
  const pil = prop(new RoundedBoxGeometry(.38, .2, .08, 3, .035), C('#ffffff', '#a8a8b0', null, .3), .004, ROOM); pil.position.set(7.08, 3.53, .15);
  const tan = prop(new RoundedBoxGeometry(.36, .3, 1.0, 2, .01), C('#7a4a26', '#2a1406', '#5a3418', .4), .005, ROOM); tan.position.set(6.3, 2.75, .5);
  for (let k = 0; k < 4; k++) { const dr = prop(new THREE.BoxGeometry(.3, .01, .2), C('#8a5a30', '#2a1406'), .002, ROOM); dr.position.set(6.3, 2.595, .15 + k * .24); const kb = prop(new THREE.SphereGeometry(.012, 8, 6), C('#c8a050', '#5a4010', null, 1), 0, ROOM); kb.position.set(6.3, 2.585, .15 + k * .24); } }
const DUCK = new THREE.Group(); ROOM.add(DUCK); DUCK.position.set(6.32, 2.72, 1.0);
{ const y = C('#ffd23a', '#a07010', '#f0b42a', .5); const b = prop(geo(...ellipGeo(.055, .045, .038, 14, 10)), y, .004, DUCK); b.position.z = .036; const hd = prop(geo(...ellipGeo(.03, .03, .03, 12, 8)), y, .003, DUCK); hd.position.set(.035, 0, .085);
  const bk = prop(new THREE.ConeGeometry(.012, .03, 8).rotateZ(-PI / 2), C('#f07a2a', '#7a2a0a'), .002, DUCK); bk.position.set(.07, 0, .082); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.005, 6, 4), flatM('#0a0a0c')); e.position.set(.055, s * .016, .095); DUCK.add(e); } DUCK.rotation.z = -PI / 2; }
const COMB = prop(new RoundedBoxGeometry(.1, .012, .035, 1, .004), C('#e05a8a', '#6a1a3a', null, .4), .002);
const holeT = texCanvas(256, 512, (c, ww, hh) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, ww, hh); c.strokeStyle = '#4a3020'; c.lineWidth = 6; for (let x = 0; x <= ww; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hh); c.stroke(); } for (let y = 0; y <= hh; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(ww, y); c.stroke(); }
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.beginPath(); const cx = ww * .52, top = hh * .14;   // a Kirito-shaped hole: head, arms flung out, legs apart
  c.arc(cx, top + 34, 34, 0, 7); c.fill(); c.beginPath(); c.moveTo(cx - 40, top + 70); c.lineTo(cx - 118, top + 46); c.lineTo(cx - 124, top + 70); c.lineTo(cx - 46, top + 104); c.lineTo(cx - 52, top + 250); c.lineTo(cx - 92, top + 400); c.lineTo(cx - 62, top + 408); c.lineTo(cx - 6, top + 270);
  c.lineTo(cx + 8, top + 270); c.lineTo(cx + 66, top + 408); c.lineTo(cx + 96, top + 398); c.lineTo(cx + 52, top + 250); c.lineTo(cx + 46, top + 104); c.lineTo(cx + 124, top + 72); c.lineTo(cx + 120, top + 46); c.lineTo(cx + 40, top + 70); c.closePath(); c.fill();
  c.globalCompositeOperation = 'source-over'; });
const holeM = cel417('#ffffff', '#b0a080', null, .1, holeT); holeM.alphaTest = .5; holeM.side = THREE.DoubleSide;
const DARKROOMS = [[3.9, 2.7], [5.35, 2.7], [2.45, 2.7]].map(([x, y]) => { const b = prop(new THREE.BoxGeometry(1.45, 1.3, 2.4), C('#2a1c12', '#0a0604'), 0); b.material = b.material.clone(); b.material.side = THREE.BackSide; b.position.set(x, y, 1.2); return b; });
// ---- zori (s043-s044), mop + mop bucket + tea tray (s045-s046)
const ZORI = [0, 1].map(() => { const g = new THREE.Group(); PR.add(g); prop(new RoundedBoxGeometry(.24, .095, .022, 2, .01), C('#c8a86a', '#5a4420', '#a8884a', .3), .002, g).position.set(.04, 0, -.06);
  const st = prop(new THREE.TorusGeometry(.04, .006, 5, 14, PI), C('#c8302a', '#5a0a08'), .0015, g); st.position.set(.09, 0, -.045); st.rotation.set(PI / 2, 0, PI / 2); g.strap = st; return g; });
const MOP = new THREE.Group(); PR.add(MOP); { const st = prop(new THREE.CylinderGeometry(.013, .013, 1.3, 8).rotateX(PI / 2), C('#c8a46a', '#5a4420'), .002, MOP); st.position.z = .65; for (let k = 0; k < 14; k++) { const s = prop(new THREE.CylinderGeometry(.008, .006, .18, 5).rotateX(PI / 2), C('#e8e2d2', '#8a8476'), 0, MOP); const a = k / 14 * PI * 2; s.position.set(Math.cos(a) * .04, Math.sin(a) * .04, -.06); s.rotation.set(Math.sin(a) * .3, -Math.cos(a) * .3, 0); } }
const MBUCKET = new THREE.Group(); PR.add(MBUCKET); { const b = dside(prop(new THREE.CylinderGeometry(.13, .11, .22, 16, 1, true).rotateX(PI / 2), woodM, .003, MBUCKET)); b.position.z = .11; const bt = prop(new THREE.CircleGeometry(.11, 16), woodM, 0, MBUCKET); bt.position.z = .005; for (const z of [.04, .18]) { const hp = prop(new THREE.TorusGeometry(.125, .006, 4, 20), C('#3a3a40', '#0a0a0c'), 0, MBUCKET); hp.position.z = z; } const wt = new THREE.Mesh(new THREE.CircleGeometry(.115, 16), C('#8ab0c8', '#3a5a70', null, .8)); wt.position.z = .15; MBUCKET.add(wt); }
const TRAY = new THREE.Group(); PR.add(TRAY); { prop(new RoundedBoxGeometry(.42, .28, .02, 2, .008), C('#2a1a12', '#0a0604', '#4a2a1a', .6), .003, TRAY); for (const x of [-.1, .08]) { const cup = prop(new THREE.CylinderGeometry(.035, .03, .06, 12).rotateX(PI / 2), C('#e8e0d0', '#8a8070', null, .4), .002, TRAY); cup.position.set(x, .02, .04); } const pot = prop(geo(...ellipGeo(.07, .07, .06, 12, 8)), C('#5a6a5a', '#1a2a1a', null, .5), .003, TRAY); pot.position.set(.0, -.06, .06); }
// ---- the laundry line (courtyard), her basket, the grey apron that flies; binoculars; the window bay with its shutter, the towel
const LINE = new THREE.Group(); PR.add(LINE); { for (const x of [14.0, 19.4]) { const p = prop(new THREE.CylinderGeometry(.05, .06, 2.0, 8).rotateX(PI / 2), woodM, .004, LINE); p.position.set(x, 5.0, 1.0); }
  const r = prop(new THREE.CylinderGeometry(.006, .006, 5.4, 4).rotateZ(PI / 2), C('#e8e2d2', '#7a746a'), 0, LINE); r.position.set(16.7, 5.0, 1.92);
  LINE.cloths = []; for (const [x, col] of [[15.0, '#f4f0e6'], [15.8, '#d8dce4'], [18.6, '#f4f0e6']]) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(.6, .7, 4, 4), C(col, '#7a7a80', null, .2)); cl.material.side = THREE.DoubleSide; cl.position.set(x, 5.0, 1.57); cl.rotation.x = PI / 2; LINE.add(cl); LINE.cloths.push(cl); } }
const BASKET = new THREE.Group(); PR.add(BASKET); { dside(prop(new THREE.CylinderGeometry(.2, .16, .2, 14, 1, true).rotateX(PI / 2), C('#c8a46a', '#5a4420', '#a8884a', .3), .003, BASKET)); const cl = prop(geo(...ellipGeo(.17, .17, .06, 12, 6)), C('#f4f0e6', '#8a8a90'), .002, BASKET); cl.position.z = .07; }
const APRON_G = new THREE.PlaneGeometry(.62, .72, 6, 6), APRON_P0 = APRON_G.attributes.position.array.slice();
const APRON = new THREE.Mesh(APRON_G, C('#9a9da3', '#50535b', '#74777e', .4)); APRON.material.side = THREE.DoubleSide; PR.add(APRON); { const ink = new THREE.Mesh(APRON_G, inkMat(.004)); APRON.add(ink); }
const WRAP = new THREE.Group(); PR.add(WRAP); { const sh = dside(prop(new THREE.SphereGeometry(R_HEAD * 1.1, 20, 14, 0, PI * 2, 0, PI * .72), C('#9a9da3', '#50535b', '#74777e', .4), .004, WRAP)); sh.rotation.y = PI / 2;
  for (const s of [-1, 1]) { const tl = dside(prop(new THREE.PlaneGeometry(.2, .34, 2, 3), C('#9a9da3', '#50535b'), .003, WRAP)); tl.position.set(-.02, s * .14, -.2); tl.rotation.set(PI / 2, 0, s * .3); } }
function binoculars() { const g = new THREE.Group(); PR.add(g); const bm = C('#2a2a30', '#08080a', '#44444c', .8); for (const s of [-1, 1]) { const tb = prop(new THREE.CylinderGeometry(.024, .028, .11, 12), bm, .002, g); tb.rotation.z = PI / 2; tb.position.set(0, s * .034, 0); const ln = new THREE.Mesh(new THREE.CircleGeometry(.022, 12), C('#8ab8e0', '#1a3a5a', null, 1.2)); ln.position.set(.056, s * .034, 0); ln.rotation.y = PI / 2; g.add(ln); }
  prop(new THREE.BoxGeometry(.03, .04, .02), bm, .001, g); return g; }
const BINO = [0, 1, 2, 3, 4].map(binoculars);
const BAY = new THREE.Group(); PR.add(BAY);
{ const frame = darkWood, wall = C('#ece4d0', '#8a7a60', '#c8bca4', .2), x0 = 13.0, y0 = 12.05;
  const B2 = (sx, sy, sz, m, x, y, z) => { const b = prop(new THREE.BoxGeometry(sx, sy, sz), m, .004, BAY); b.position.set(x, y, z); return b; };
  B2(.55, .06, 3.2, wall, x0 - .675, y0, 2.3); B2(.55, .06, 3.2, wall, x0 + .675, y0, 2.3); B2(.8, .06, 1.3, wall, x0, y0, 1.35); B2(.8, .06, .95, wall, x0, y0, 3.4);   // the panel with the window hole
  B2(.06, .46, 3.2, wall, x0 - .95, y0 + .22, 2.3); B2(.06, .46, 3.2, wall, x0 + .95, y0 + .22, 2.3);
  B2(.9, .14, .06, frame, x0, y0 - .04, 2.0); B2(.9, .08, .06, frame, x0, y0 - .02, 2.86); for (const s of [-1, 1]) B2(.06, .08, .9, frame, x0 + s * .42, y0 - .02, 2.43);
  const back = prop(new THREE.PlaneGeometry(1.9, 3.2), C('#3a2a1e', '#100a06'), 0, BAY); back.position.set(x0, y0 + .44, 2.3); back.rotation.x = PI / 2;
  const roof = prop(new THREE.BoxGeometry(2.1, .7, .08), C('#5a6070', '#1a1c24'), .004, BAY); roof.position.set(x0, y0 + .18, 3.95); roof.rotation.x = -.25;
  BAY.shutter = new THREE.Group(); BAY.add(BAY.shutter); BAY.shutter.position.set(x0, y0 - .06, 2.86);
  const sp = prop(new THREE.BoxGeometry(.78, .025, .84), C('#7a4a26', '#2a1406', '#5a3418', .3), .004, BAY.shutter); sp.position.set(0, 0, -.42);
  for (let k = 0; k < 6; k++) { const sl = prop(new THREE.BoxGeometry(.74, .012, .02), C('#5a3418', '#1a0a04'), 0, BAY.shutter); sl.position.set(0, -.016, -.08 - k * .13); } }
const TOWEL = new THREE.Mesh(new THREE.PlaneGeometry(.32, .42, 3, 4), C('#f8f0e0', '#9a9080', null, .2)); TOWEL.material.side = THREE.DoubleSide; PR.add(TOWEL); { const ink = new THREE.Mesh(TOWEL.geometry, inkMat(.003)); TOWEL.add(ink); }
// ---- the leaf pile under the bell (instanced maple leaves), the broom of the sweeping monk
const LEAFP = new THREE.InstancedMesh(new THREE.CircleGeometry(.07, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 420); PR.add(LEAFP);
{ const r = rng(9097), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), cols = ['#d8462a', '#e86a2a', '#b8302a', '#f0a040', '#c84a20'];
  for (let i = 0; i < 420; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 1.15, x = 11.25 + Math.cos(a) * d * 1.3, y = -5.1 + Math.sin(a) * d * .8, z = .02 + Math.max(0, .22 * (1 - d * d)) * r();
    q.setFromEuler(new THREE.Euler(r() * .9, r() * .9, r() * 7)); m4.compose(V3(x, y, z), q, V3(1, 1, 1).multiplyScalar(.8 + r() * .6)); LEAFP.setMatrixAt(i, m4); LEAFP.setColorAt(i, hex(cols[i % 5])); } }
const BROOM = new THREE.Group(); PR.add(BROOM); { const st = prop(new THREE.CylinderGeometry(.015, .015, 1.4, 6).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .002, BROOM); st.position.z = .7; const hd = prop(new THREE.ConeGeometry(.14, .4, 10).rotateX(-PI / 2), C('#a88a4a', '#4a3a1c'), .003, BROOM); hd.position.z = .05; }
// ---- the VOW OF SILENCE sign (cord round the neck), the feather, the joke book, the corridor incense clock
let signTicks = -1; const signC = document.createElement('canvas'); signC.width = 512; signC.height = 220; const signT = new THREE.CanvasTexture(signC); signT.colorSpace = THREE.SRGBColorSpace;
function paintSign(n) { if (n === signTicks) return; signTicks = n; const c = signC.getContext('2d'), ww = 512, hh = 220, r = rng(9099); c.fillStyle = '#b88a52'; c.fillRect(0, 0, ww, hh);
  for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(90,56,20,${.1 + r() * .2})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const y = r() * hh; c.moveTo(0, y); c.bezierCurveTo(ww * .3, y + (r() - .5) * 8, ww * .6, y + (r() - .5) * 8, ww, y + (r() - .5) * 6); c.stroke(); }
  c.strokeStyle = '#4a2c10'; c.lineWidth = 8; c.strokeRect(5, 5, ww - 10, hh - 10); c.fillStyle = '#1e1208'; c.textAlign = 'center'; c.font = '900 50px "DejaVu Sans", sans-serif'; c.fillText('VOW OF SILENCE', ww / 2, 70); c.font = '800 38px "DejaVu Sans", sans-serif'; c.fillText('\u00b7 7 DAYS \u00b7', ww / 2, 118);
  for (let i = 0; i < 7; i++) { const x = 52 + i * 62, y = 146; c.strokeStyle = 'rgba(250,248,240,.95)'; c.lineWidth = 4; c.strokeRect(x, y, 42, 42); if (i < n) { c.lineWidth = 6; c.beginPath(); c.moveTo(x + 6, y + 22); c.lineTo(x + 18, y + 36); c.lineTo(x + 38, y + 6); c.stroke(); } }
  signT.needsUpdate = true; }
paintSign(0);
const SIGN = new THREE.Group(); PR.add(SIGN); { prop(new RoundedBoxGeometry(.36, .155, .018, 2, .006), woodM, .003, SIGN); const f = new THREE.Mesh(new THREE.PlaneGeometry(.35, .15), C('#ffffff', '#8a7a60', null, 0, signT)); f.position.z = .0095; SIGN.add(f); }
const CORD = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0, 0, 1)]), 12, .004, 4), C('#d8c08a', '#6a5a2a')); PR.add(CORD);
const FEATHER = new THREE.Group(); PR.add(FEATHER); { const sh = prop(new THREE.CylinderGeometry(.002, .003, .2, 4).rotateX(PI / 2), C('#e8e2d2', '#8a8476'), 0, FEATHER); sh.position.z = .1; const vane = new THREE.Mesh(geo(...ellipGeo(.025, .004, .08, 10, 4)), C('#ffffff', '#b0b8c8', '#e0e4f0', .5)); vane.position.z = .14; FEATHER.add(vane); }
const BOOK = new THREE.Group(); PR.add(BOOK); { for (const s of [-1, 1]) { const pg = prop(new THREE.BoxGeometry(.13, .19, .012), C('#f4ecd8', '#9a9078'), .002, BOOK); pg.position.set(s * .068, 0, 0); pg.rotation.y = s * .25; } const cv2 = prop(new THREE.BoxGeometry(.28, .2, .006), C('#e05a3a', '#5a1a0a'), .002, BOOK); cv2.position.z = -.012; }
const ICLOCK = new THREE.Group(); PR.add(ICLOCK); const ICL = { balls: [], threads: [] };
{ const tr = prop(new RoundedBoxGeometry(.5, .1, .03, 2, .01), C('#b08a3a', '#4a3410', '#8a6a2a', 1.2), .003, ICLOCK); tr.position.z = .2; for (const x of [-.2, .2]) { const lg = prop(new THREE.CylinderGeometry(.012, .012, .2, 6).rotateX(PI / 2), C('#b08a3a', '#4a3410'), .002, ICLOCK); lg.position.set(x, 0, .1); }
  ICL.stick = prop(new THREE.CylinderGeometry(.005, .005, 1, 6).rotateZ(PI / 2), C('#6a4a2a', '#2a1a0a'), 0, ICLOCK); ICL.stick.position.z = .23;
  ICL.ember = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), glowMat('#ff7a2a', 2)); ICL.ember.layers.enable(2); ICLOCK.add(ICL.ember);
  for (let i = 0; i < 7; i++) { const x = -.18 + i * .06, th = new THREE.Mesh(new THREE.CylinderGeometry(.001, .001, .07, 3).rotateX(PI / 2), flatM('#c83a2a')); th.position.set(x, 0, .195); ICLOCK.add(th); ICL.threads.push(th);
    const b = prop(new THREE.SphereGeometry(.016, 10, 8), C('#d8b04a', '#6a4a10', '#b08a2a', 1.4), .002, ICLOCK); b.position.set(x, 0, .155); ICL.balls.push(b); }
  const dish = prop(new THREE.CylinderGeometry(.24, .2, .02, 18).rotateX(PI / 2), C('#b08a3a', '#4a3410', '#8a6a2a', 1.2), .002, ICLOCK); dish.position.z = .01; }
// ---- the night: the water cup, the water blob; Tofu's lantern
const CUP = dside(prop(new THREE.CylinderGeometry(.035, .03, .08, 12, 1, true).rotateX(PI / 2), C('#e8e0d0', '#8a8070', null, .4), .002));
const WATER = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 10), C('#bfe0f4', '#4a7a9a', '#8ac0e0', 1.4)); WATER.material.transparent = true; WATER.material.opacity = .75; PR.add(WATER);
const LANTERN = new THREE.Group(); PR.add(LANTERN); { const bd = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .22, 14).rotateX(PI / 2), glowMat('#ffd9a0', 1.1)); bd.layers.enable(2); LANTERN.add(bd); for (const z of [-.12, .12]) { const cp = prop(new THREE.CylinderGeometry(.095, .095, .025, 14).rotateX(PI / 2), C('#2a1a10', '#0a0604'), .002, LANTERN); cp.position.z = z; }
  LANTERN.light = new THREE.PointLight(0xffc070, 0, 4, 1.6); LANTERN.add(LANTERN.light); }
// ---- the chalk menu board on an easel (dining, behind the north row)
const menuC = document.createElement('canvas'); menuC.width = 512; menuC.height = 384; const menuT = new THREE.CanvasTexture(menuC); menuT.colorSpace = THREE.SRGBColorSpace; let menuK = -1;
function paintMenu(k) { k = Math.round(k * 40) / 40; if (k === menuK) return; menuK = k; const c = menuC.getContext('2d'), ww = 512, hh = 384; c.fillStyle = '#1e2a24'; c.fillRect(0, 0, ww, hh); const r = rng(9101);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(r() * ww, r() * hh, 2, 2); }
  c.strokeStyle = '#6a4426'; c.lineWidth = 18; c.strokeRect(0, 0, ww, hh); c.fillStyle = 'rgba(240,238,228,.92)'; c.font = '700 40px "DejaVu Sans", sans-serif'; c.textAlign = 'left'; c.fillText('MENU', 30, 62);
  c.font = '600 26px "DejaVu Sans", sans-serif'; c.fillText('RICE \u00b7 MISO \u00b7 PICKLES', 30, 104); c.font = '700 30px "DejaVu Sans", sans-serif'; c.fillText('BROTHER TOFU', 30, 168);
  c.strokeStyle = 'rgba(240,238,228,.9)'; c.lineWidth = 4; c.beginPath(); c.arc(330, 158, 26, 0, 7); c.stroke(); c.beginPath(); c.moveTo(330, 158); c.lineTo(330, 140); c.moveTo(330, 158); c.lineTo(344, 164); c.stroke(); c.fillRect(324, 126, 12, 6);
  c.font = '700 44px "DejaVu Sans", sans-serif'; c.fillText('4:00', 380, 174);
  const u1 = sat(k / .35), u2 = sat((k - .35) / .65);
  if (u1 > 0) { c.strokeStyle = 'rgba(255,250,240,.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(372, 160); c.lineTo(372 + 108 * u1, 146); c.stroke(); }
  if (u2 > 0) { c.save(); c.beginPath(); c.rect(360, 190, 150 * u2, 80); c.clip(); c.font = 'italic 800 52px "DejaVu Sans", sans-serif'; c.fillStyle = 'rgba(255,252,240,.98)'; c.fillText('3:00', 378, 246); c.restore();
    if (u2 > .8) { c.strokeStyle = 'rgba(255,252,240,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(376, 258); c.quadraticCurveTo(440, 276, 500, 250); c.stroke(); } }
  c.font = '600 24px "DejaVu Sans", sans-serif'; c.fillStyle = 'rgba(240,238,228,.6)'; c.fillText('BELL \u00b7 6:00', 30, 300); c.fillText('SWEEP \u00b7 7:00', 30, 336); menuT.needsUpdate = true; }
paintMenu(0);
const EASEL = new THREE.Group(); PR.add(EASEL); EASEL.position.set(2.05, 3.85, 0);
{ for (const s of [-1, 1]) { const lg = prop(new THREE.CylinderGeometry(.015, .015, 1.7, 6).rotateX(PI / 2), woodM, .002, EASEL); lg.position.set(s * .3, .05, .82); lg.rotation.y = s * .12; lg.rotation.x = -.06; }
  const bd = prop(new THREE.BoxGeometry(.66, .025, .5), darkWood, .003, EASEL); bd.position.set(0, -.03, 1.22); const f = new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), C('#ffffff', '#8a8a8a', null, 0, menuT)); f.position.set(0, -.045, 1.22); f.rotation.x = PI / 2; EASEL.add(f); EASEL.face = f; }
const CHALKST = prop(new THREE.CylinderGeometry(.006, .006, .05, 6), whiteM, .001);
const ROPE = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(), V3(0, 0, 1)]), 8, .007, 4), C('#c8b06a', '#5a4a24')); PR.add(ROPE);
const setTube = (mesh, pts, r) => { mesh.geometry.dispose(); mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, r, 5); };
NC(PR);

// ================================================================ staging + keys per shot
const SEAT = WP.anchors.seat, BANK = WP.anchors.bank, LAND = WP.anchors.landing;
const wpH = (x, y) => WP.height ? WP.height(x, y) : .45;
const YB = (e = {}) => tkAt(0, { hz: .9, roll: -.04, hp: .05, LH: [.12, .14, .77], RH: [.14, -.13, .78], cL: .45, cR: .5, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3], ...e });
const YKN = (e = {}) => Object.assign(yunaSeiza(), e);
const ABS = (e = {}) => ABBOT_STAND(e);
const ABK = (e = {}) => ABBOT_STAND({ hz: .44, lean: .16, slump: .4, LF: [-.3, .1], RF: [-.3, -.1], stepH: 0, LH: [.26, .12, .98], RH: [.27, -.06, 1.0], ...e });
const MSIT = (e = {}) => P({ ...MONK_SIT, ...e });
const MST = (e = {}) => tkAt(0, { LH: [.12, .14, .76], RH: [.12, -.14, .76], cL: .4, cR: .4, ...e });
const rigPt = (a, v) => { a.root.updateMatrixWorld(true); const l = a.root.worldToLocal(v.clone()); return [l.x, l.y, l.z]; };
const placeNow = (who, sid) => { const pl = PL[sid] && PL[sid][who]; if (!pl) return; const a = ACT[who] || { KR, KW, KN }[who]; a.root.position.copy(pl[0]); a.root.quaternion.copy(pl[2] && pl[2].q ? pl[2].q : new THREE.Quaternion()); HOME[a.id] = [V3(), pl[2] && pl[2].q ? 0 : pl[1]]; };

// ---------------- HALL: s001 / s003 / s004 (dawn), s022 (the blindfold)
for (const s of ['s001', 's004']) { SI[s].cross = true; place(s, 'KR', V3(3.0, 0, .06), PI); place(s, 'AB', V3(3.35, -1.0, 0), PI * .62); }
kk('KR', 's001', [[0, KSIT()], [2.77, KSIT({ hp: -.01 })]]);
kk('AB', 's001', [[0, ABK()], [2.77, ABK({ hp: .25 })]]);
place('s003', 'AB', V3(1.62, -2.42, 0), PI * 1.22);
const T_TILE = 3.06;   // the tile clacks home on "twelve"
kk('KR', 's004', [[3.63, KSIT()], [4.05, KSIT({ hp: -.06, shrug: .1, lean: -.02 }), 'io'], [4.3, KSIT({ hp: .03, lean: .05, shrug: 0 }), 'out'], [6.1, KSIT({ hp: .06, lean: .07 })], [6.5, KSIT({ hp: .01 }), 'io']]);
kk('AB', 's004', [[3.63, ABK()], [6.2, ABK()], [6.4, ABK({ hp: .45, lean: .24 }), 'io'], [6.69, ABK({ hp: .2 }), 'back']]);   // the nod on the last flame
place('s022', 'KR', V3(.5, .25, 0), PI); place('s022', 'AB', V3(1.0, .3, 0), PI);
const T_KNOT = 33.0, T_NICK = 33.32;
kk('KR', 's022', [[32.0, KST({ lean: .1, hp: .1 })], [32.35, KST({ lean: .34, hp: .22, LH: [.04, .2, .69], RH: [.04, -.2, .69] }), 'io'], [33.15, KST({ lean: .34, hp: .23, LH: [.04, .2, .69], RH: [.04, -.2, .69] })],
  [33.6, KST({ lean: .02, hp: .02 }), 'back'], [36.11, KST({ lean: .01, hp: .03 })]]);

// ---------------- DINING: breakfast s005-s008
const KDINE = V3(3.5, 1.7, .085);
for (const s of ['s005', 's007', 's008']) { place(s, 'KR', KDINE.clone(), PI / 2); place(s, 'AB', V3(4.05, 1.02, 0), PI / 2 + .35); }
const EAT = (e = {}) => KSZ({ LH: [.3, .07, .98], RH: [.33, -.08, 1.02], cL: .7, cR: .6, prL: -.9, poleL: [-.3, .9, -.3], poleR: [-.3, -.9, -.3], hp: .14, ...e });
const T_FLICK = 7.28, T_CATCH = 8.12;
{ const L = [[6.69, EAT()]]; for (let k = 0; k < 4; k++) L.push([6.85 + k * .3, EAT({ RH: [.36, -.05, 1.0 + (k % 2 ? .04 : -.02)], hp: .16 + (k % 2) * .03 }), 'io']);
  L.push([8.0, EAT({ hp: .1 })], [T_CATCH - .066, EAT({ hp: .1, RH: [.1, -.2, 1.25] }), 'in'], [T_CATCH, EAT({ hp: .08, RH: [-.13, -.12, 1.33], poleR: [-.2, -1, .4], cR: .7, prR: -.4 }), 'snap'],
    [T_CATCH + .2, EAT({ hp: .08, RH: [-.13, -.121, 1.331], poleR: [-.2, -1, .4], cR: .7, prR: -.4 })], [8.9, EAT({ hp: .1, RH: [.3, -.12, 1.16] }), 'io'], [9.42, EAT({ hp: .12 }), 'io']);
  for (let k = 0; k < 5; k++) L.push([9.6 + k * .28, EAT({ hp: .12 + (k % 2) * .025, RH: [.35, -.05, 1.02 + (k % 2) * .03] }), 'io']);
  L.push([10.98, EAT()]); for (const s of ['s005', 's007', 's008']) kk('KR', s, L); }
{ const RD = (e = {}) => ABS({ hp: .38, LH: [.26, .1, 1.02], RH: [.27, -.04, 1.03], ...e });
  const L = [[6.69, RD()], [7.1, RD({ RH: [.33, -.12, 1.12], cR: .8 }), 'io'], [T_FLICK - .04, RD({ RH: [.34, -.13, 1.13], cR: .9 }), 'in'], [T_FLICK, RD({ RH: [.42, -.12, 1.2], cR: .5, ixR: 1 }), 'snap'], [7.6, RD({ RH: [.41, -.12, 1.19], cR: .5 })], [8.3, RD(), 'io'],
    [9.42, RD()], [10.2, RD()], [10.42, RD({ hp: .58, lean: .2 }), 'io'], [10.7, RD({ hp: .36 }), 'back'], [10.98, RD()]];
  for (const s of ['s005', 's007', 's008']) kk('AB', s, L); }

// ---------------- WATERFALL
for (const s of ['s009', 's011', 's012']) { SI[s].cross = true; place(s, 'KW', SEAT.clone(), 0); kk('KW', s, [[SI[s].t0, KSIT({ hp: .06 })], [SI[s].t1, KSIT({ hp: .07 })]]); }
SI.s013.cross = true; SI.s013.crossUntil = 17.92; place('s013', 'KW', SEAT.clone(), 0);
const YAW_KY = Math.atan2(BANK.y - SEAT.y, BANK.x - SEAT.x) - .1;
kk('KW', 's013', [[16.7, KSIT({ hp: .06 })], [17.55, KSIT({ hp: .06 })], [17.7, KSIT({ hp: -.12, shrug: .2 }), 'snap'], [17.86, KSIT({ hp: -.1, lean: .2, shrug: .15 })],
  [17.92, KST({ hz: .62, lean: .25, yaw: YAW_KY * .5, LH: [.15, .25, .8], RH: [.15, -.25, .8] }), 'snap'], [18.05, KST({ hz: 1.06, lean: -.05, yaw: YAW_KY, hp: -.08, LH: [.02, .3, 1.0], RH: [.02, -.3, 1.0] }), 'out'],
  [18.2, KST({ hz: .9, yaw: YAW_KY, hp: .02, LH: [.04, .21, .71], RH: [.04, -.21, .71] }), 'back'], [18.48, KST({ yaw: YAW_KY })]]);
const YW0 = V3(2.55, 3.3, wpH(2.55, 3.3)), YW1 = V3(1.1, 1.85, BANK.z), YWYAW = Math.atan2(YW1.y - YW0.y, YW1.x - YW0.x);
place('s013', 'YT', YW0.clone(), YWYAW);
{ const n = 6, step = YW0.distanceTo(YW1) / .95 / n, base = { hz: .9, hp: .08, LH: [.1, .15, .76], RH: [.06, -.2, .74], cR: .85, poleR: [-.3, -.9, -.2] };
  kk('YT', 's013', [[16.7, YB({ ...base, LF: [.06, .1], RF: [-.06, -.1] })], ...walkKeys(16.72, n, step, .19, base, true), [18.0, YB({ ...base, hx: n * step, LF: [n * step + .06, .1], RF: [n * step - .06, -.1], hp: -.05 }), 'out'],
    [18.48, YB({ ...base, hx: n * step, LF: [n * step + .06, .1], RF: [n * step - .06, -.1], hp: -.08 })]]); }
const YBANK = V3(1.05, 1.78, BANK.z), YAW_YK = Math.atan2(SEAT.y - YBANK.y, SEAT.x - YBANK.x);
for (const s of ['s016', 's017', 's018']) { place(s, 'KW', SEAT.clone(), YAW_KY); place(s, 'YT', YBANK.clone(), YAW_YK); }
const KBUTLER = (e = {}) => KST({ hp: -.04, LH: [.0, .2, .7], RH: [.0, -.2, .7], cL: .1, cR: .1, ...e });
kk('KW', 's016', [[20.0, KBUTLER()], [22.1, KBUTLER({ hp: -.02 })]]);
kk('KW', 's017', [[22.1, KBUTLER()], [24.1, KBUTLER()]]);
kk('KW', 's018', [[24.1, KBUTLER({ hp: .02 })], [24.4, KBUTLER({ hp: .08, lean: .06 }), 'io'], [24.8, KBUTLER({ hp: -.02 }), 'back'], [27.2, KBUTLER({ hp: -.03 })]]);
const YBK = (e = {}) => YB({ hp: .0, RH: [.04, -.22, .7], cR: .85, LH: [.06, .18, .74], poleR: [-.3, -.9, -.2], ...e });
kk('YT', 's016', [[20.0, YBK()], [21.15, YBK()], [21.25, YBK({ shrug: .2, hp: -.04 }), 'snap'], [22.1, YBK({ shrug: .12 })]]);
kk('YT', 's017', [[22.1, YBK({ hp: -.28, shrug: .1 })], [22.6, YBK({ hp: -.34, shrug: .14 }), 'io'], [24.1, YBK({ hp: -.32, shrug: .12 })]]);
kk('YT', 's018', [[24.1, YBK({ hp: -.1 })], [27.2, YBK({ hp: -.08 })]]);
// s019: she steps to the bank edge and swings the bucket on its rope over her head; the bonk on "lake" (27.89)
const T_BONK = 27.9, T_FLY0 = 28.0, T_SPLASH = 29.55;
const YEDGE = V3(.62, 1.18, wpH(.62, 1.18)), YAW_YE = Math.atan2(SEAT.y - YEDGE.y, SEAT.x - YEDGE.x);
place('s019', 'YT', YEDGE.clone(), YAW_YE); place('s019', 'KW', SEAT.clone(), YAW_KY);
kk('YT', 's019', [[27.2, YBK({ RH: [-.12, -.2, .72] })], [27.5, YBK({ lean: -.12, twist: .35, RH: [-.3, -.32, 1.55], cR: .9, poleR: [-.5, -.6, .4] }), 'io'],
  [T_BONK - .066, YBK({ lean: -.05, twist: .3, RH: [-.1, -.35, 1.85], cR: .9, poleR: [-.4, -.6, .5] }), 'in'], [T_BONK, YBK({ lean: .25, twist: -.3, RH: [.55, -.12, 1.45], cR: .9, poleR: [.2, -.8, .3] }), 'snap'],
  [T_BONK + .1, YBK({ lean: .26, twist: -.31, RH: [.56, -.12, 1.44], cR: .9, poleR: [.2, -.8, .3] })], [28.5, YBK({ lean: .12, twist: -.4, RH: [.4, -.25, 1.0], cR: .9 }), 'out'], [29.78, YBK({ lean: .05, twist: -.2, RH: [.2, -.25, .85] }), 'io']]);
kk('KW', 's019', [[27.2, KBUTLER()], [T_BONK - .05, KBUTLER()], [T_BONK, KBUTLER({ hyw: -.4, hr: .3, hp: .1, shrug: .2 }), 'snap'], [T_FLY0, KBUTLER({ hyw: -.45, hr: .32, hp: .12, shrug: .2 })],
  [T_FLY0 + .2, KST({ hz: .8, LH: [.1, .45, 1.6], RH: [.1, -.45, 1.6], LF: [.25, .2], RF: [.3, -.2], hp: -.2, cL: 0, cR: 0 }), 'out'], [29.0, KST({ hz: .75, LH: [.2, .35, 1.2], RH: [.2, -.35, 1.2], LF: [.35, .15], RF: [.3, -.15], hp: .2 }), 'io'], [29.78, KST({ LH: [0, .3, 1.7], RH: [0, -.3, 1.7] })]]);
const flyAt = t => { const u = sat((t - T_FLY0) / (T_SPLASH - T_FLY0)), uu = u < .5 ? .5 * (1 - (1 - 2 * u) ** 2.2) : .5 + .5 * (2 * u - 1) ** 2.2;   // apex hang
  const p = SEAT.clone().lerp(LAND.clone().setZ(-.6), uu); p.z += 5.2 * Math.sin(PI * uu) ** .9; return { p, ang: -2.25 * PI * eio(u), u }; };

// ---------------- CORRIDOR (day): s024, s025, s026, s028, s030, s032
const BLINDARMS = (e = {}) => KST({ LH: [.55, .2, 1.28], RH: [.55, -.2, 1.28], cL: .1, cR: .1, prL: -.3, prR: -.3, poleL: [-.3, .9, -.5], poleR: [-.3, -.9, -.5], hp: .05, ...e });
const POST24 = V3(4.5, -.05, 0), DIR24 = V3(.96, -.28, 0).normalize(), STOP24 = POST24.clone().addScaledVector(DIR24, -.62).setZ(0), START24 = STOP24.clone().addScaledVector(DIR24, -2.0);
place('s024', 'KR', START24, Math.atan2(DIR24.y, DIR24.x));
{ const n = 4, st = 2.0 / n, L = [[36.11, BLINDARMS()], ...walkKeys(36.15, n, st, .3, { LH: [.55, .2, 1.28], RH: [.55, -.2, 1.28], cL: .1, cR: .1, hp: .05, stepH: .07 }, true)];
  const at = (e) => BLINDARMS({ hx: 2.0, LF: [2.0 + .085, .114], RF: [2.0 - .085, -.114], ...e });
  L.push([37.35, at({ LH: [.6, .1, 1.3], RH: [.6, -.1, 1.3] }), 'out'], [37.55, at({ LH: [.58, .06, 1.15], RH: [.58, -.06, 1.15], hp: .12 }), 'io'], [37.68, at({ LH: [.1, .2, .7], RH: [.1, -.2, .7] }), 'io'],
    [37.95, at({ lean: .5, hp: .3, LH: [.12, .2, .7], RH: [.12, -.2, .7] }), 'out'], [38.02, at({ lean: .52, hp: .31, LH: [.12, .2, .7], RH: [.12, -.2, .7] })]);
  kk('KR', 's024', L); }
place('s025', 'KR', V3(3.7, 1.42, 0), 0); place('s025', 'CAT', V3(5.95, 1.55, 0), -PI * .2);
{ const n = 5, st = .4, base = { LH: [.18, .5, 1.2], RH: [.5, -.2, 1.25], cL: .05, prL: -1.4, poleL: [-.3, 1, -.2], cR: .1, hp: .05, stepH: .06 };
  const L = [[38.02, KST(base)], ...walkKeys(38.04, n, st, .28, base, true)];
  const X = n * st, at = e => KST({ ...base, hx: X, LF: [X + .085, .114], RF: [X - .085, -.114], ...e });
  L.push([39.5, at({ LH: [.2, .5, 1.25] }), 'io'], [39.62, at({ hp: .25, LH: [.25, .2, .75], RH: [.25, -.2, .75] }), 'io'], [39.95, at({ lean: .55, hp: .35, LH: [.25, .2, .75], RH: [.25, -.2, .75] }), 'out'], [40.2, at({ lean: .56, hp: .36, LH: [.25, .2, .75], RH: [.25, -.2, .75] })]);
  kk('KR', 's025', L); }
// room 5: he slides pane 9 (door 5's right pane) over pane 8, steps in, sidesteps in front of the closed panes; his left hand lands on the duck
const KDOOR = V3(7.15, 1.45, 0), KIN = V3(6.52, 2.38, 0), YROOM = V3(7.2, 2.98, .06);
for (const s of ['s026', 's028', 's030', 's032']) { place(s, 'KR', s === 's026' ? KDOOR.clone() : KIN.clone(), PI / 2); place(s, 'YP', YROOM.clone(), PI); }
const T_SLIDE = 40.32, T_DUCK = 42.93, T_SLAP = 48.36, T_HOLE = 48.48;
const paneSlide = t => eo((t - T_SLIDE) / .25);
{ const toIn = KIN.clone().sub(KDOOR), fw = toIn.y, lf = -toIn.x;   // local (yaw PI/2): x = +Y world, y = -X world
  const B = (e = {}) => BLINDARMS(e), F = (e = {}) => B({ hx: fw, hy: lf, LF: [fw + .085, lf + .114], RF: [fw - .085, lf - .114], ...e });
  kk('KR', 's026', [[40.2, B({ RH: [.35, -.22, 1.3] })], [T_SLIDE - .05, B({ RH: [.5, -.12, 1.25], LH: [.3, .25, 1.0] }), 'io'], [T_SLIDE + .25, B({ RH: [.5, .36, 1.25], LH: [.3, .25, 1.0] }), 'out'],
    [40.75, B(), 'io'], [41.1, B({ hx: fw * .5, hy: lf * .3, LF: [fw * .5 + .1, lf * .3 + .114], RF: [.0, -.114] }), 'io'], [41.45, B({ hx: fw * .85, hy: lf * .75, LF: [fw * .85 + .085, lf * .75 + .114], RF: [fw * .6, lf * .5 - .114] }), 'io'],
    [41.8, F(), 'io'], [42.6, F({ LH: [.38, .2, 1.15] }), 'io'], [T_DUCK, F({ LH: [.4, .2, 1.07], cL: .5 }), 'snap'], [43.75, F({ LH: [.401, .2, 1.07], cL: .55, hp: .1 })]]); }
const KROOM = (e = {}) => KST({ LH: [.4, .2, 1.07], cL: .55, RH: [.06, -.23, .72], hp: .08, ...e });
kk('KR', 's028', [[43.75, KROOM()], [45.65, KROOM({ hp: .1 })]]);
kk('KR', 's030', [[45.65, KROOM()], [46.9, KROOM()]]);
const YAWB = Math.atan2(YROOM.y - KIN.y, YROOM.x - KIN.x) - PI / 2;
kk('KR', 's032', [[46.9, KROOM()], [47.1, KST({ yaw: YAWB, LH: [.06, .2, .7], RH: [.06, -.2, .7] }), 'io'], [47.5, KST({ yaw: YAWB, lean: 1.0, hp: .35, LH: [.12, .2, .55], RH: [.12, -.2, .55] }), 'out'],   // the deep bow
  [T_SLAP - .02, KST({ yaw: YAWB, lean: 1.02, hp: .36, LH: [.12, .2, .55], RH: [.12, -.2, .55] })], [T_SLAP + .066, KST({ yaw: YAWB, lean: .8, hp: .3, hyw: .7, hr: -.3, LH: [.1, .35, .9], RH: [.1, -.35, .9] }), 'snap'],
  [T_HOLE, KST({ yaw: YAWB, lean: .7, hp: .2, hyw: .75, hr: -.35, LH: [.1, .5, 1.4], RH: [.1, -.5, 1.4], LF: [.2, .2], RF: [.15, -.25] })], [48.96, KST({ yaw: YAWB, lean: -.3, LH: [0, .55, 1.6], RH: [0, -.55, 1.6], LF: [.35, .25], RF: [.3, -.25] }), 'out']]);
const flyRoom = t => { const u = sat((t - T_HOLE) / .32); return KIN.clone().add(V3(-.05 * u, -4.5 * u * u - .3 * u, 1.4 * Math.sin(PI * u * .8))); };
{ const Y0 = YKN({ lean: .02, hp: .0, LH: [.1, .2, .98], cL: .8, poleL: [-.4, .9, .3], prL: -.5 }), YF = YKN({ lean: .02, hp: .02, LH: [.1, .2, .98], cL: .8, poleL: [-.4, .9, .3], prL: -.5 });
  for (const s of ['s026', 's028', 's030']) kk('YP', s, [[SI[s].t0, Y0], [SI[s].t1, YF]]); }
// ---------------- COURTYARD: s033, s034 (the leaf pile), s040, s042 (the bird lesson), s047-s052 (the laundry)
const LYQ = yaw => new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), yaw).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), -PI / 2 + .06));   // lying on the back
const KLEAF = V3(10.95, -5.1, .16), KLYAW = PI * .08;
for (const s of ['s033', 's034']) { place(s, 'KR', KLEAF.clone(), 0, { q: LYQ(KLYAW) }); place(s, 'M4', V3(9.6, -7.0, 0), PI * .2); }
const LIE = (e = {}) => KST({ LF: [.12, .16], RF: [.02, -.2], LH: [.0, .42, .95], RH: [.05, -.4, .9], cL: .3, cR: .3, poleL: [-.5, .8, 0], poleR: [-.5, -.8, 0], hp: .1, idle: .3, ...e });
kk('KR', 's033', [[48.96, LIE({ hyw: .3 })], [49.56, LIE({ hyw: .32 })]]);
kk('KR', 's034', [[49.56, LIE({ hyw: .25 })], [50.5, LIE({ hyw: .22 })], [50.85, LIE({ hyw: .1, RH: [.3, -.18, 1.38], cR: .2, prR: 1.2 }), 'io'], [51.0, LIE({ hyw: .1, RH: [.31, -.18, 1.39], cR: .2, prR: 1.2 })],
  [51.3, LIE({ hyw: -.25, hp: .25, RH: [.42, -.12, 1.32], cR: 0, prR: 1.6 }), 'io'], [53.0, LIE({ hyw: -.27, hp: .26, RH: [.42, -.121, 1.322], cR: 0, prR: 1.6 })]]);
const SWEEP = k => MST({ lean: .2, hp: .25, LH: [.25, .08, .95], RH: [.32, -.12, .62], cL: .9, cR: .9, twist: .25 * k, poleL: [-.3, .9, -.3], poleR: [-.3, -.9, -.3] });
for (const s of ['s033', 's034']) { const L = []; for (let k = 0; k < 9; k++) L.push([SI[s].t0 + k * .45, SWEEP(k % 2 ? 1 : -1), 'io']); kk('M4', s, L); }
const ROW = [[10.9, 'M0'], [11.85, 'M1'], [12.8, 'KR'], [13.75, 'M2'], [14.7, 'M3']];
const BIRD_T = 61.3;
for (const [x, who] of ROW) place('s040', who, V3(x, 6.0, 0), PI / 2);
place('s040', 'AB', V3(9.55, 7.35, 0), -PI * .2);
const BINOP = (k, e = {}) => ({ hp: -.32 * k, LH: [lerp(.12, .26, k), lerp(.14, .06, k), lerp(.76, 1.64, k)], RH: [lerp(.12, .26, k), lerp(-.14, -.06, k), lerp(.76, 1.64, k)], cL: .8, cR: .8, poleL: [-.2, .9, -.6], poleR: [-.2, -.9, -.6], ...e });
ROW.forEach(([x, who], i) => { const d = i * .07; const mk = who === 'KR' ? KST : MST; kk(who, 's040', [[60.82, mk(BINOP(0))], [BIRD_T + d, mk(BINOP(0))], [BIRD_T + .3 + d, mk(BINOP(1)), 'out'], [62.02, mk(BINOP(1, { hp: -.34 }))]]); });
kk('AB', 's040', [[60.82, ABS({ hp: -.1 })], [61.0, ABS({ hp: -.25, RH: [.3, -.15, 1.75], cR: 1, ixR: 1, poleR: [-.2, -.9, -.4] }), 'out'], [62.02, ABS({ hp: -.27, RH: [.31, -.15, 1.76], cR: 1, ixR: 1, poleR: [-.2, -.9, -.4] })]]);
const T_REV = 62.92, T_SHUT0 = 62.4, T_STARE = 63.18;
place('s042', 'KR', V3(12.8, 6.0, 0), PI / 2); place('s042', 'YT', V3(13.0, 12.32, .7), -PI / 2);
kk('KR', 's042', [[62.02, KST(BINOP(1, { hp: -.34 }))], [T_STARE + .05, KST(BINOP(1, { hp: -.34 }))], [T_STARE + .25, KST(BINOP(1, { hp: -.3, shrug: .15 })), 'snap'], [63.66, KST(BINOP(1, { hp: -.3, shrug: .12 }))]]);
kk('YT', 's042', [[62.02, YB({ hz: .86, lean: -.05, LH: [.1, .15, .75], RH: [.1, -.15, .75] })], [T_SHUT0 + .05, YB({ hz: .86, lean: .1, LH: [.45, .1, 1.45], RH: [.3, -.15, .8], cL: .3 }), 'out'],
  [62.75, YB({ hz: .86, lean: .45, hp: .1, LH: [.55, .12, 1.15], RH: [.6, -.12, 1.15], cL: .9, cR: .9 }), 'io'], [63.66, YB({ hz: .86, lean: .46, hp: .12, LH: [.56, .12, 1.14], RH: [.61, -.12, 1.14], cL: .9, cR: .9 })]]);
[['M0', 11.0], ['M1', 10.2], ['M2', 9.4]].forEach(([who, x0], i) => { place('s042', who, V3(x0, 4.55, 0), 0);
  const base = { LH: [.1, .14, .76], RH: [.1, -.14, .76] }, n = 4, st = .38; const W = walkKeys(62.3, n, st, .22, base); const X = n * st;
  kk(who, 's042', [[62.02, MST(base)], ...W, [T_STARE + .1 + i * .04, MST({ ...base, hx: X, LF: [X + .085, .114], RF: [X - .085, -.114], yaw: .9, hyw: .5, hp: -.05 }), 'snap'], [63.66, MST({ ...base, hx: X, LF: [X + .085, .114], RF: [X - .085, -.114], yaw: .92, hyw: .52, hp: -.06 })]]); });
const T_GUST = 69.0, T_WRAP = 69.5, T_TURN = 69.75, T_FREEZE = 69.42;
const KLAUND = V3(15.1, 3.15, 0), KLY = -.35;
for (const s of ['s047', 's049', 's050', 's052']) place(s, 'KR', KLAUND.clone(), KLY);
for (const s of ['s047', 's049']) place(s, 'YT', V3(17.55, 4.62, 0), PI / 2);
const KPULL = (k, e = {}) => KST({ LH: [.2, .14, 1.62 + .04 * Math.sin(k * 7)], RH: [.2, -.14, 1.6 + .04 * Math.cos(k * 7)], cL: .7, cR: .7, poleL: [-.3, .9, -.2], poleR: [-.3, -.9, -.2], hp: -.05, ...e });
{ const L = [[68.7, KST({ hp: .02 })], [69.2, KST({ hp: .0, hyw: -.3 }), 'io'], [69.35, KST({ hp: -.1, hyw: -.35, LH: [.35, .18, 1.45], RH: [.35, -.18, 1.45], cL: .3, cR: .3 }), 'out'], [T_WRAP, KPULL(0, { lean: -.15 }), 'snap']];
  for (let k = 1; k < 9; k++) L.push([T_WRAP + k * .28, KPULL(k, { lean: -.08 + .05 * (k % 2), twist: .2 * (k % 2 ? 1 : -1) }), 'io']); L.push([71.95, KPULL(9)]); kk('KR', 's047', L); kk('KR', 's049', L); }
{ const L = [[68.7, YB({ LH: [.3, .12, 1.48], RH: [.3, -.1, 1.5], cL: .8, cR: .8 })], [68.95, YB({ LH: [.32, .14, 1.52], RH: [.3, -.08, 1.46], cL: .8, cR: .8 }), 'io'], [69.2, YB({ LH: [.28, .1, 1.45], RH: [.3, -.12, 1.5], cL: .8, cR: .8, hp: -.1 }), 'io'],
  [T_TURN, YB({ RH: [.25, -.15, .95], LH: [.25, .15, .95], cL: .7, cR: .7 }), 'io'], [T_TURN + .3, YB({ yaw: -PI * .85, RH: [.3, -.15, .9], LH: [.3, .15, .9], cL: .7, cR: .7 }), 'out'], [71.95, YB({ yaw: -PI * .86, RH: [.3, -.15, .9], LH: [.3, .15, .9], cL: .7, cR: .7, hp: .04 })]];
  kk('YT', 's047', L); kk('YT', 's049', L); }
const KBOMB = (k = 0) => KST({ LH: [.58, .16, 1.38 + .006 * Math.sin(k * 29)], RH: [.58, -.16, 1.38 + .006 * Math.cos(k * 31)], cL: .9, cR: .9, poleL: [-.2, .8, -.5], poleR: [-.2, -.8, -.5], lean: -.12, hp: .12 });
kk('KR', 's050', [[73.6, KPULL(0, { lean: -.1 })], [74.0, KST({ LH: [.3, .14, 1.48], RH: [.3, -.14, 1.48], cL: .9, cR: .9, hp: .05 }), 'io'], [74.4, KBOMB(), 'out'], [76.59, KBOMB(1)]]);
kk('KR', 's052', [[76.59, KBOMB()], [78.89, KBOMB(2)]]);
[['M0', 13.1], ['M1', 12.3], ['M2', 11.5]].forEach(([who, x0], i) => { place('s052', who, V3(x0, 1.7, 0), 0); const base = { LH: [.1, .14, .76], RH: [.1, -.14, .76] }, n = 5, st = .36;
  const W = walkKeys(76.65, n, st, .26, base), X = n * st, at = e => MST({ ...base, hx: X, LF: [X + .085, .114], RF: [X - .085, -.114], hyw: .7, ...e });
  kk(who, 's052', [[76.59, MST(base)], ...W, [78.2 + i * .05, at({ hp: .05 }), 'io'], [78.4 + i * .05, at({ hp: .3 }), 'io'], [78.7 + i * .05, at({ hp: .05 }), 'io']]); });
place('s052', 'TF', V3(17.4, 0.4, 0), 0);
{ const base = { LH: [.2, .2, .95], RH: [.25, -.12, 1.1], cR: .8, lean: .2 }, n = 8, st = .32; kk('TF', 's052', [[76.59, MST(base)], ...walkKeys(76.62, n, st, .16, { ...base, stepH: .14 }, true)]); }

// ---------------- CORRIDOR: s043 sandal, s044 the abbot, s045/s046 the floor slip
const YSAND = V3(3.45, .85, 0), KKNEE = V3(2.92, .8, 0);
for (const s of ['s043', 's044']) { place(s, 'YT', YSAND.clone(), PI); place(s, 'KR', KKNEE.clone(), 0); }
const KNIGHT = (e = {}) => KST({ hz: .52, lean: .38, hp: .45, LF: [.3, .15], RF: [-.36, -.08], stepH: 0, LH: [.42, .05, .45], RH: [.44, -.12, .42], cL: .6, cR: .6, poleL: [-.2, .9, -.4], poleR: [-.2, -.9, -.4], ...e });
{ const L = [[63.66, KST({ hp: .1 })], [63.82, KST({ hp: .25, shrug: .15 }), 'snap'], [64.05, KNIGHT(), 'out']]; for (let k = 0; k < 4; k++) L.push([64.15 + k * .17, KNIGHT({ LH: [.43, .02 + .04 * (k % 2), .46], RH: [.45, -.1 - .03 * (k % 2), .44 + .02 * (k % 2)] }), 'io']); L.push([64.83, KNIGHT()]); kk('KR', 's043', L); }
kk('KR', 's044', [[64.83, KNIGHT()], [65.5, KNIGHT({ hp: .3, hyw: .2 })], [65.65, KNIGHT({ hp: .2, hyw: .6, shrug: .2 }), 'snap'], [66.03, KNIGHT({ hp: .2, hyw: .62, shrug: .2 })]]);
const YSTAND = (e = {}) => YB({ RF: [-.02, -.1], LF: [.04, .1], hp: .25, ...e });
kk('YT', 's043', [[63.66, YSTAND()], [63.7, YSTAND({ shrug: .2, hp: .3 }), 'snap'], [64.83, YSTAND({ hp: .32 })]]);
kk('YT', 's044', [[64.83, YSTAND({ hp: .3 })], [65.55, YSTAND({ hp: .1, hyw: -.5 }), 'io'], [66.03, YSTAND({ hp: .1, hyw: -.5 })]]);
place('s044', 'AB', V3(5.9, 1.45, 0), PI);
const ABWALK = { hz: .9, lean: .14, slump: .45, hp: .3, LH: [.24, .1, 1.0], RH: [.26, -.05, 1.02], cL: .75, cR: .7, puL: .6, calm: 1, stepH: .05 };
kk('AB', 's044', [[64.83, ABS(ABWALK)], ...walkKeys(64.9, 8, .29, .14, ABWALK)]);
const T_SLIP = 66.52;
const YSLIP0 = V3(4.45, 1.45, 0), YLIE = V3(2.85, 1.45, .13), KMOP = V3(2.3, .72, 0);
const YLQ = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), PI / 2).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), PI));   // on her back, head +X
const KPQ = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), PI / 2 - .2);   // push-up: face down, head +X, feet low
const KPUSH = V3(2.68, 1.45, .06);
place('s045', 'KR', KMOP.clone(), 0); place('s045', 'YT', YSLIP0.clone(), PI);
place('s046', 'KR', KPUSH.clone(), 0, { q: KPQ }); place('s046', 'YT', YLIE.clone(), 0, { q: YLQ }); place('s046', 'AB', V3(3.55, 2.32, 0), -PI / 2);
const MOPK = k => KST({ lean: .25, hp: .3, LH: [.3, .1, 1.05], RH: [.45, -.08, .7], cL: .9, cR: .9, twist: .25 * k, poleL: [-.3, .9, -.3], poleR: [-.3, -.9, -.3] });
kk('KR', 's045', [[66.03, MOPK(-1)], [66.25, MOPK(1), 'io'], [66.45, MOPK(-1), 'io'], [T_SLIP + .05, KST({ hp: .1, shrug: .2, LH: [.25, .2, .9], RH: [.3, -.2, .95] }), 'snap'],
  [66.72, KST({ lean: .9, hp: .1, LH: [.7, .25, 1.3], RH: [.7, -.25, 1.3], LF: [-.1, .12], RF: [-.3, -.1] }), 'in'], [66.86, KST({ lean: 1.2, LH: [.8, .25, 1.0], RH: [.8, -.25, 1.0], LF: [-.2, .12], RF: [-.35, -.1] }), 'out']]);
const PUSHP = (e = {}) => KST({ hz: .92, hp: .35, LF: [.04, .12], RF: [.04, -.12], ...e });
const YLIEP = (e = {}) => YB({ hp: -.1, LH: [.1, .22, 1.1], RH: [.1, -.22, 1.1], cL: .3, cR: .3, LF: [.06, .1], RF: [-.06, -.1], ...e });
kk('YT', 's045', [[66.03, YB({ LH: [.32, .14, 1.0], RH: [.32, -.14, 1.0], cL: .8, cR: .8 })], ...walkKeys(66.06, 4, .34, .14, { LH: [.32, .14, 1.0], RH: [.32, -.14, 1.0], cL: .8, cR: .8 }, true).filter(k => k[0] < T_SLIP),
  [T_SLIP, YB({ hx: 1.3, LF: [1.6, .1], RF: [1.25, -.1], LH: [.25, .3, 1.4], RH: [.25, -.3, 1.4], lean: -.3, hp: -.2 }), 'snap']]);
kk('YT', 's046', [[67.17, YLIEP()], [68.7, YLIEP({ hp: -.12 })]]);
const ABDOOR = (e = {}) => ABS({ hp: .45, lean: .2, ...e });
kk('AB', 's046', [[67.17, ABDOOR()], [67.6, ABDOOR({ hp: .5 })], [68.2, ABDOOR({ hp: .5 })], [68.4, ABDOOR({ hp: .3, LH: [.3, .25, 1.1], cL: .6 }), 'io'], [68.7, ABDOOR({ hp: .3, LH: [.32, .3, 1.1] })]]);
const T_DOOR46 = 67.35, T_SHUT46 = 68.35, door46 = t => t < T_SHUT46 ? eo((t - T_DOOR46) / .22) : 1 - eo((t - T_SHUT46) / .22);

// ---------------- CORRIDOR veranda: the vow of silence (s053-s063)
const KVOW = V3(9.45, .62, 0), YVOW = V3(10.07, .68, 0);
const VOWS = ['s053', 's055', 's056', 's057', 's058', 's059', 's060', 's062', 's063'];
for (const s of VOWS) { place(s, 'KR', KVOW.clone(), -PI / 2); place(s, 'YT', s === 's058' ? V3(9.05, 1.25, 0) : YVOW.clone(), s === 's058' ? -1.0 : -PI / 2 + .55); }
const KQ = (e = {}) => KSZ({ hp: .02, LH: [.27, .1, .84], RH: [.27, -.1, .84], ...e });
for (const s of ['s053', 's055', 's056', 's063']) kk('KR', s, [[SI[s].t0, KQ()], [SI[s].t1, KQ({ hp: .03 })]]);
{ const L = [[82.38, KQ()]]; for (let k = 0; k < 10; k++) L.push([82.6 + k * .17, KQ({ hyw: (k % 2 ? .05 : -.05), shrug: .15 + .05 * (k % 2), hp: -.03 }), 'io']); L.push([84.36, KQ({ shrug: .15 })]); kk('KR', 's057', L); }
{ const L = [[84.36, KQ({ shrug: .12 })]]; for (let k = 0; k < 10; k++) L.push([84.5 + k * .2, KQ({ hyw: (k % 2 ? .03 : -.03), shrug: .12 + .04 * (k % 2) }), 'io']); kk('KR', 's058', L); }
kk('KR', 's059', [[86.57, KQ({ shrug: .15 })], [87.9, KQ({ shrug: .16 })]]);
const T_SNEEZE = 88.12, T_BLESS = 88.2, T_COVER = 88.74;
kk('KR', 's060', [[87.9, KQ({ shrug: .1 })], [88.2, KQ({ shrug: .05, hp: -.04, hyw: .3 }), 'snap'], [88.62, KQ({ hyw: .3 })], [T_COVER, KQ({ hyw: .25, RH: [.2, -.05, 1.36], cR: .2, prR: -1.2, poleR: [-.2, -.9, -.6], hp: .05, shrug: .2 }), 'snap'], [89.1, KQ({ hyw: .25, RH: [.2, -.05, 1.36], cR: .2, prR: -1.2, poleR: [-.2, -.9, -.6], hp: .06, shrug: .2 })]]);
kk('KR', 's062', [[89.1, KQ()], [91.28, KQ()]]);
const YQ = (e = {}) => YKN({ lean: .08, hp: .0, ...e });
const FEAT = (e = {}) => YQ({ lean: .3, rise: .5, RH: [.36, -.12, .62], cR: .8, poleR: [-.2, -.9, -.2], ...e });
kk('YT', 's053', [[78.89, YQ({ RH: [.25, -.12, .45], cR: .8 })], [79.3, YQ({ RH: [.32, -.15, .62], cR: .8, hp: -.06 }), 'out'], [79.74, YQ({ RH: [.32, -.15, .62], cR: .8, hp: -.05 })]]);
for (const s of ['s055', 's056']) kk('YT', s, [[SI[s].t0, YQ()], [SI[s].t1, YQ()]]);
{ const L = [[82.38, FEAT()]]; for (let k = 0; k < 8; k++) L.push([82.5 + k * .22, FEAT({ RH: [.36 + .02 * (k % 2), -.12, .64 + .02 * (k % 2)] }), 'io']); kk('YT', 's057', L); }
{ const RDY = (e = {}) => YB({ LH: [.32, .1, 1.18], RH: [.32, -.1, 1.18], cL: .7, cR: .7, hp: .2, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], ...e }); const L = [[84.36, RDY()]];
  for (let k = 0; k < 6; k++) L.push([84.6 + k * .33, RDY({ lean: k % 2 ? -.15 : .05, hp: k % 2 ? -.05 : .2, roll: k % 2 ? .06 : -.04 }), 'io']); L.push([86.57, RDY({ lean: -.1, hp: 0 })]); kk('YT', 's058', L); }
kk('YT', 's059', [[86.57, YQ()], [87.9, YQ()]]);
kk('YT', 's060', [[87.9, YQ({ hp: -.15, lean: -.05 })], [88.08, YQ({ hp: -.25, lean: -.1, RH: [.25, -.08, .95], cR: .5 }), 'io'], [88.16, YQ({ hp: .25, lean: .25, RH: [.25, -.08, .95], cR: .5 }), 'snap'], [88.5, YQ({ hp: .05, lean: .1 }), 'io'], [89.1, YQ({ hp: .04, hyw: -.2 })]]);
kk('YT', 's062', [[89.1, YQ()], [91.28, YQ()]]); kk('YT', 's063', [[91.28, YQ({ hp: -.02 })], [92.7, YQ()]]);
place('s063', 'AB', V3(11.4, 1.55, 0), PI);
kk('AB', 's063', [[91.28, ABS({ ...ABWALK, hp: .38 })], ...walkKeys(91.32, 9, .3, .15, { ...ABWALK, hp: .38 })]);

// ---------------- NIGHT: s064, s066, s067
const T_FLASH = 93.78, T_BURST = 93.84, T_LEAP = 93.95, T_CATCH64 = 94.12;
const KNIGHT0 = V3(8.9, 1.15, 0), KCATCH = V3(7.25, 1.15, 0);
for (const s of ['s064', 's066', 's067']) place(s, 'KN', s === 's064' ? KNIGHT0.clone() : KCATCH.clone(), PI);
const C0 = (e = {}) => KST({ LF: [.1, .14], RF: [-.14, -.12], hz: .86, lean: -.08, hp: .05, LH: [.32, .22, 1.02], RH: [.34, -.24, .96], cL: .8, cR: .8, poleL: [-.4, .9, -.3], poleR: [-.4, -.9, -.3], ...e });
{ const base = { LH: [.06, .23, .704], RH: [.28, -.12, 1.05], cR: .8, poleR: [-.3, -.9, -.3], stepH: .06 }, n = 5, st = (KNIGHT0.x - KCATCH.x) / n, X = n * st;
  const CARRY = (e = {}) => C0({ hx: X, LF: [X + .1, .14], RF: [X - .14, -.12], ...e });
  kk('KN', 's064', [[92.7, KST(base)], ...walkKeys(92.75, n, st, .23, base, true).filter(k => k[0] < T_FLASH + .05),
    [T_FLASH + .05, KST({ ...base, hx: X, LF: [X + .085, .114], RF: [X - .085, -.114], shrug: .25, hp: -.1, RH: [.3, -.25, 1.3], cR: .3 }), 'snap'],
    [T_CATCH64 - .05, KST({ hx: X, LF: [X + .1, .14], RF: [X - .1, -.12], LH: [.45, .3, 1.2], RH: [.45, -.3, 1.15], cL: .2, cR: .2, hp: -.05 }), 'out'], [T_CATCH64, CARRY({ hz: .8 }), 'snap'], [T_CATCH64 + .12, CARRY(), 'back'], [95.0, CARRY({ hp: .12 })]]);
  kk('KN', 's066', [[95.0, C0()], [96.4, C0({ hp: .06 })]]); kk('KN', 's067', [[96.4, C0()], [97.3, C0({ hyw: .35 }), 'io'], [98.1, C0({ hyw: .36 })]]); }
for (const s of ['s064', 's066', 's067']) place(s, 'YP', V3(6.85, 2.1, 0), -PI / 2);
const YCURL = (e = {}) => YB({ hz: .5, lean: .25, hp: .15, LF: [.45, .1], RF: [.45, -.1], LH: [.25, .2, 1.05], RH: [.3, -.15, 1.25], cL: .9, cR: .9, poleL: [-.3, .9, .2], poleR: [-.3, -.9, .2], idle: .3, ...e });
kk('YP', 's064', [[92.7, YB()], [T_BURST, YB({ lean: .3, LH: [.3, .2, 1.0], RH: [.3, -.2, 1.0] })], [T_LEAP, YB({ hz: .7, lean: .2, LF: [.2, .1], RF: [-.2, -.1], LH: [.5, .25, 1.4], RH: [.5, -.25, 1.4] }), 'snap'], [T_CATCH64, YCURL(), 'out'], [95.0, YCURL({ hp: .17 })]]);
kk('YP', 's066', [[95.0, YCURL()], [96.4, YCURL({ hp: .17 })]]); kk('YP', 's067', [[96.4, YCURL()], [98.1, YCURL({ hp: .16 })]]);
place('s067', 'TF', V3(5.7, 2.32, 0), -PI / 2);
const T_TOFU_OPEN = 96.5, T_TOFU_SHUT = 97.85, door67 = t => t < T_TOFU_SHUT ? eo((t - T_TOFU_OPEN) / .2) : 1 - eo((t - T_TOFU_SHUT) / .2);
kk('TF', 's067', [[96.4, MST({ LH: [.3, .2, 1.05], RH: [.3, -.1, 1.15], cL: .9, cR: .8 })], [97.6, MST({ LH: [.3, .2, 1.05], RH: [.3, -.1, 1.15], cL: .9, cR: .8, hp: .08 })], [97.8, MST({ LH: [.3, .25, 1.15], RH: [.42, -.3, 1.3], cL: .9, cR: .8 }), 'io'], [98.1, MST({ LH: [.3, .25, 1.15], RH: [.42, -.3, 1.3], cL: .9, cR: .8 })]]);

// ---------------- DINING evening (s035-s039) and morning (s068-s070)
const SEATN = i => V3(1.5 + i, 3.1, .085), SEATS = i => V3(1.5 + i, 1.7, .085);
const EVE = { M0: ['N', 0], PP: ['N', 1], KR: ['N', 2], SN: ['N', 3], M1: ['N', 4], M5: ['N', 5], M2: ['S', 0], M3: ['S', 1], YT: ['S', 2], TF: ['S', 3], M6: ['S', 4] };
const MORN = { M0: ['N', 0], TF: ['N', 1], SN: ['N', 3], M1: ['N', 4], M5: ['N', 5], M2: ['S', 0], PP: ['S', 1], M3: ['S', 2], M4: ['S', 3], M6: ['S', 4], YT: ['S', 5] };
const seatPos = ([s, i]) => (s === 'N' ? SEATN(i) : SEATS(i)), seatYaw = ([s]) => s === 'N' ? -PI / 2 : PI / 2;
for (const s of ['s035', 's037', 's038', 's039']) { for (const who in EVE) { const p = seatPos(EVE[who]); if (who === 'YT') p.z = .03; place(s, who, p, seatYaw(EVE[who])); } place(s, 'AB', V3(7.42, 2.4, 0), PI); }
for (const s of ['s068', 's070']) { for (const who in MORN) { if (s === 's070' && (who === 'TF' || who === 'M3')) continue; const p = seatPos(MORN[who]); if (who === 'YT') p.z = .03; place(s, who, p, seatYaw(MORN[who])); } place(s, 'AB', V3(7.42, 2.4, 0), PI); }
place('s068', 'KR', V3(5.25, -.25, 0), PI / 2); place('s070', 'KR', SEATN(2), -PI / 2); place('s070', 'TF', V3(2.5, 3.55, 0), -PI / 2);
place('s069', 'TF', V3(2.55, 3.45, 0), PI * .82);
const T_TURN68 = 98.58;
const chew = (who, sid, i, look = 0) => { const s = SI[sid], L = []; for (let t = s.t0, k = 0; t < s.t1; t += .55 + .07 * ((i + k) % 3), k++) L.push([t, MSIT({ RH: [.32, -.1, .95 + .06 * ((k + i) % 2)], cR: .8, puR: .4, hp: .12 + .04 * ((k + i) % 2), hyw: look }), 'io']); L.push([s.t1, MSIT({ RH: [.32, -.1, .95], cR: .8, puR: .4, hp: .12, hyw: look })]); kk(who, sid, L); };
['M0', 'M1', 'M2', 'M3', 'M5', 'M6', 'SN', 'TF'].forEach((who, i) => { for (const s of ['s035', 's037', 's038', 's039']) chew(who, s, i); });
kk('PP', 's035', [[53.0, MSIT({ hp: .05 })], [53.15, MSIT({ lean: .35, twist: -.35, hyw: -.6, hp: -.05, LH: [.4, .1, .9], RH: [.35, -.2, 1.05], cR: .2, shrug: .1 }), 'back'], [55.5, MSIT({ lean: .36, twist: -.36, hyw: -.62, hp: -.06, LH: [.4, .1, .9], RH: [.35, -.2, 1.05], cR: .2, shrug: .1 })]]);
for (const s of ['s037', 's038', 's039']) kk('PP', s, [[SI[s].t0, MSIT({ lean: .3, twist: -.3, hyw: -.5 })], [SI[s].t1, MSIT({ lean: .3, twist: -.3, hyw: -.52 })]]);
const KDIN = (e = {}) => KSZ({ hp: .05, LH: [.32, .1, .98], RH: [.36, -.1, 1.04], cL: .7, cR: .7, prL: -.9, poleL: [-.3, .9, -.3], poleR: [-.3, -.9, -.3], ...e });
kk('KR', 's035', [[53.0, KDIN()], [53.3, KDIN({ hp: .02 })], [54.3, KDIN({ hp: -.02, hyw: -.15 }), 'io'], [55.5, KDIN({ hp: -.02, hyw: -.18 })]]);
kk('KR', 's037', [[55.5, KDIN({ RH: [.4, -.1, 1.1] })], [55.6, KDIN({ RH: [.4, -.1, 1.1], hp: -.03 }), 'snap'], [57.0, KDIN({ RH: [.4, -.1, 1.1], hp: -.03 })]]);
for (const s of ['s038', 's039']) kk('KR', s, [[SI[s].t0, KDIN()], [SI[s].t1, KDIN()]]);
const T_PUSH = 53.55;
kk('YT', 's035', [[53.0, YKN({ RH: [.36, -.06, .45], cR: .5 })], [53.4, YKN({ RH: [.4, -.04, .43], cR: .3, lean: .12 }), 'io'], [T_PUSH + .3, YKN({ RH: [.4, .28, .43], cR: .3, lean: .12, hyw: .15 }), 'io'], [54.2, YKN({ lean: .02, hp: .05 }), 'io'], [55.5, YKN({ hp: .05 })]]);
for (const s of ['s037', 's038', 's039']) kk('YT', s, [[SI[s].t0, YKN({ hp: .05 })], [SI[s].t1, YKN({ hp: .05 })]]);
for (const s of ['s035', 's037', 's038', 's039', 's068', 's070']) kk('AB', s, [[SI[s].t0, ABK({ hp: .4 })], [SI[s].t1, ABK({ hp: .42 })]]);
kk('KR', 's068', [[98.1, KST()], ...walkKeys(98.12, 3, .33, .22, { hp: .05 }), [99.1, KST({ hx: .99, LF: [1.075, .114], RF: [.905, -.114], hp: .08 }), 'out'], [100.73, KST({ hx: .99, LF: [1.075, .114], RF: [.905, -.114], hp: .12, shrug: .08 })]]);
for (const who in MORN) { if (who === 'YT') continue; const sd = MORN[who][0], i = MORN[who][1], look = sd === 'S' ? (i < 3 ? -1.2 : 1.2) : (i < 3 ? .3 : -.3);
  const base = MSIT({ RH: [.32, -.1, .98], cR: .8, puR: .4, hp: .14 }), turned = MSIT({ RH: [.32, -.1, 1.0], cR: .8, puR: .4, hp: sd === 'N' ? -.12 : .0, hyw: look, twist: look * .3 });
  kk(who, 's068', [[98.1, base], [T_TURN68 + .01 * i, base], [T_TURN68 + .133 + .01 * i, turned, 'snap'], [100.73, turned]]); }
{ const L = [[98.1, YKN({ RH: [.33, -.08, .62], cR: .8, hp: .15 })]]; for (let k = 0; k < 5; k++) L.push([98.4 + k * .45, YKN({ RH: [.33, -.08, .62 + (k % 2) * .12], cR: .8, hp: .15 + (k % 2) * .04 }), 'io']); kk('YT', 's068', L); kk('YT', 's070', [[101.72, YKN({ hp: .15, RH: [.33, -.08, .62], cR: .8 })], [103.73, YKN({ hp: .16, RH: [.33, -.08, .7], cR: .8 })]]); }
{ placeNow('TF', 's069'); EASEL.updateMatrixWorld(true); const W0 = EASEL.localToWorld(V3(.03, -.1, 1.33)), W1 = EASEL.localToWorld(V3(.24, -.1, 1.33)), W2 = EASEL.localToWorld(V3(.08, -.1, 1.17)), W3 = EASEL.localToWorld(V3(.26, -.1, 1.15));
  const r = v => [...rigPt(TF, v), 1], H = (v, e = {}) => MST({ wR: r(v), cR: .9, hp: .15, ...e });
  kk('TF', 's069', [[100.73, H(W0.clone().add(V3(0, -.05, .05)))], [100.85, H(W0), 'out'], [101.02, H(W1), 'io'], [101.1, H(W2), 'io'], [101.3, H(W3), 'io'], [101.5, MST({ RH: [.15, -.25, .8], cR: .6, hp: .1 }), 'io'], [101.72, MST({ RH: [.14, -.24, .78], cR: .6, hp: .08 })]]); }
kk('TF', 's070', [[101.72, MST({ hp: .1 })], [102.05, MST({ lean: .7, hp: .3, LH: [.1, .2, .8], RH: [.1, -.2, .8] }), 'io'], [102.5, MST({ lean: .72, hp: .32, LH: [.1, .2, .8], RH: [.1, -.2, .8] })], [102.85, MST({ lean: .05, hp: -.05, RH: [.2, -.25, 1.3], cR: .3 }), 'back'], [103.73, MST({ hp: -.04, RH: [.2, -.25, 1.32], cR: .3 })]]);
for (const [who, i] of [['M0', 0], ['M2', 1]]) { const L = [[101.72, MSIT({ hp: .1 })]]; for (let k = 0; k < 8; k++) L.push([102.1 + k * .14 + i * .05, MSIT({ LH: [.35, .03, 1.15 + (k % 2) * .05], RH: [.35, -.03, 1.15 + (k % 2 ? 0 : .05)], cL: .1, cR: .1, hp: .05, poleL: [-.3, .9, -.6], poleR: [-.3, -.9, -.6] }), 'io']); kk(who, 's070', L); }
for (const who of ['M1', 'M3', 'M4', 'M5', 'M6', 'SN', 'PP']) chew(who, 's070', 3);
kk('KR', 's070', [[101.72, KDIN({ hp: .1 })], [102.3, KDIN({ hp: .2, lean: .15 })], [103.0, KDIN({ hp: .5, lean: .62 }), 'in'], [103.12, KDIN({ hp: .55, lean: .66 }), 'snap'], [103.73, KDIN({ hp: .56, lean: .67 })]]);

// ================================================================ world-target poses (need the placements): solved once here
{ placeNow('AB', 's003'); DB12.updateMatrixWorld(true); const tile = DB12.localToWorld(V3(.1, 0, .06)), from = DB12.localToWorld(V3(.42, 0, .1)); const a = rigPt(AB, from), b = rigPt(AB, tile);
  kk('AB', 's003', [[2.77, ABS({ hp: .1, wR: [...a, .2] })], [2.9, ABS({ hp: .1, wR: [...a, 1], cR: .7 }), 'out'], [T_TILE, ABS({ hp: .1, wR: [...b, 1], cR: .7 }), 'in'], [3.63, ABS({ hp: .12, wR: [b[0] + .02, b[1], b[2], 1], cR: .5 }), 'io']]); }
{ for (const w0 in KK) KK[w0].sort((a, b) => a[0] - b[0]); KEYS.KR = KK.KR; placeNow('KR', 's022'); placeNow('AB', 's022'); cache.clear();
  const J = KR.pose(TI('s022', 33.0)), hc = KR.world(J.hc), back = hc.clone().add(V3(.16, 0, .02));
  const l = rigPt(AB, back.clone().add(V3(0, .08, 0))), r = rigPt(AB, back.clone().add(V3(0, -.08, 0)));
  const HB = (e = {}) => ABS({ hp: -.2, lean: .05, slump: .2, ...e });
  kk('AB', 's022', [[32.0, HB({ wL: [l[0] - .1, l[1] + .1, l[2] - .2, 1], wR: [r[0] - .1, r[1] - .1, r[2] - .2, 1], cL: .8, cR: .8 })], [32.4, HB({ wL: [...l, 1], wR: [...r, 1], cL: .8, cR: .8 }), 'out'],
    [32.75, HB({ wL: [l[0], l[1] - .05, l[2], 1], wR: [r[0], r[1] + .05, r[2], 1], cL: .9, cR: .9 }), 'io'], [T_KNOT, HB({ wL: [l[0], l[1] + .04, l[2] + .02, 1], wR: [r[0], r[1] - .04, r[2] + .02, 1], cL: .9, cR: .9 }), 'snap'],
    [33.5, ABS({ hp: .05 }), 'io'], [36.11, ABS({ hp: .07 })]]); }
{ placeNow('KR', 's046'); const hl = rigPt({ root: KR.root }, V3(KPUSH.x + 1.25, 1.45 + .27, .02)), hr = rigPt({ root: KR.root }, V3(KPUSH.x + 1.25, 1.45 - .27, .02));
  const L = []; for (let k = 0; k <= 10; k++) { const tr = .006 * Math.sin(k * 2.3); L.push([67.17 + k * .15, PUSHP({ wL: [hl[0], hl[1] + tr, hl[2], 1], wR: [hr[0], hr[1] - tr, hr[2], 1], cL: .2, cR: .2, poleL: [-.4, .9, .2], poleR: [-.4, -.9, .2] }), 'io']); } kk('KR', 's046', L); }
for (const who in KK) { KK[who].sort((a, b) => a[0] - b[0]); KEYS[who] = KK[who]; }
const YKNEEL = new Set(['s026', 's028', 's030', 's032', 's035', 's037', 's038', 's039', 's053', 's055', 's056', 's057', 's059', 's060', 's062', 's063', 's068', 's070']);
const MSEATED = new Set(['s035', 's037', 's038', 's039', 's068', 's070']);
// Yuna kneels in s032 until she rises for the slap: her kneel keys (pose keys in YKN space) for s032
kk('YP', 's032', [[46.9, YKN({ LH: [.1, .2, .98], cL: .8, poleL: [-.4, .9, .3], prL: -.5 })], [47.5, YKN({ lean: .05, hp: .1 }), 'io'], [48.15, YKN({ rise: 1.0, lean: .1, hp: .05, RH: [.1, -.3, .95], cR: .1, poleR: [-.3, -.9, .3] }), 'out'],
  [T_SLAP - .066, YKN({ rise: 1.0, lean: .05, twist: .4, hp: .05, RH: [.05, -.45, 1.0], cR: .1, poleR: [-.3, -.9, .3] }), 'in'], [T_SLAP, YKN({ rise: 1.0, lean: .2, twist: -.5, hp: 0, RH: [.55, .05, .95], cR: .1, poleR: [.2, -.9, .3] }), 'snap'],
  [T_SLAP + .1, YKN({ rise: 1.0, lean: .21, twist: -.52, hp: 0, RH: [.56, .06, .95], cR: .1, poleR: [.2, -.9, .3] })], [48.96, YKN({ rise: .9, lean: .1, twist: -.3, RH: [.4, -.1, .8], cR: .3 }), 'out']]);
KK.YP.sort((a, b) => a[0] - b[0]);
// Yuna: kneel keys (KL/KR knees, yunaKneelJ) and standing rig keys are separate lists
const YKN_KEYS = {};
for (const who of ['YT', 'YP']) { const all = KK[who] || []; YKN_KEYS[who] = all.filter(k => k[1].KL); const st = all.filter(k => !k[1].KL); KEYS[who] = st.length ? st : [[0, YB()]]; if (!YKN_KEYS[who].length) YKN_KEYS[who] = [[0, YKN()]]; }

// ================================================================ faces
const KCHEW = t => Math.abs(Math.sin(t * PI * 3.4)) > .55 ? 'wavy' : 'line';
function kFace(t, sid) {
  const sp = LK.paramsAt(t), sac = kiritoSaccade417(t, 9), calm = { brow: [.08, 0, .004] }, flust = { brow: [.074, -.03, .006] };
  const shut = (mouth = 'curve', mc = .016) => ({ state: 'serious', open: 0, look: { ...calm, mouth, mw: .03, mc } });
  const wide = (m = 'o') => ({ state: 'surprised', open: 1, ...sac, look: { brow: [.1, -.015, .012], mouth: m, mw: .012, mh: .016 } });
  switch (sid) {
    case 's001': case 's003': return shut('curve', .018);
    case 's004': return t > 4.0 && t < 6.2 ? { state: 'serious', open: 0, look: { ...calm, mouth: 'o', mw: .01, mh: .012 } } : shut('curve', .015);
    case 's005': case 's007': return { state: 'serious', open: 0, look: { ...calm, mouth: KCHEW(t), mw: .028 } };
    case 's008': return { state: 'serious', open: 0, look: { ...calm, mouth: t > 10.2 ? 'curve' : KCHEW(t), mw: .03, mc: .016 } };
    case 's009': case 's011': return { state: 'serious', open: 0, look: { ...calm, mouth: 'line', mw: .026 } };
    case 's012': return shut('curve', .016);
    case 's013': return t < 17.6 ? { state: 'serious', open: 0, look: { ...calm, mouth: 'line', mw: .026 } } : wide();
    case 's016': case 's017': return wide('line');
    case 's018': return { state: 'serious', open: 1, ...sac, look: { brow: [.08, 0, .006] }, mouth: sp };
    case 's019': return t < T_BONK ? { state: 'serious', open: 1, look: { brow: [.08, 0, .006], mouth: 'line', mw: .026 } } : { state: 'surprised', open: t < T_FLY0 + .1 ? 0 : 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .016, mh: .024 } };
    case 's022': return { state: 'serious', open: t > 32.5 ? 0 : 1, look: calm };
    case 's024': case 's025': return { state: 'serious', open: 0, look: { ...calm, mouth: 'line', mw: .026 } };
    case 's026': return { state: 'serious', open: 0, look: calm, mouth: sp };
    case 's028': return t < 45.15 ? { state: 'serious', open: 0, look: calm } : { state: 'surprised', open: 1, gaze: .25, gazeY: -.2, look: { brow: [.1, -.015, .012], mouth: 'line', mw: .02 } };
    case 's030': return wide('line');
    case 's032': return t < T_SLAP ? { state: 'serious', open: t < 47.3 ? 1 : 0, look: flust, mouth: sp } : { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .016, mh: .024 } };
    case 's033': return { state: 'serious', open: 0, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .012, mh: .016 } };
    case 's034': return t < 51.2 ? { state: 'serious', open: 1, gaze: 0, gazeY: .3, look: { brow: [.09, 0, .008], mouth: 'line', mw: .02 } } : { state: 'surprised', open: 1, gaze: -.35, gazeY: -.1, look: { brow: [.095, -.02, .01], mouth: 'line', mw: .018 } };
    case 's035': return { state: 'serious', open: 1, ...sac, look: { ...flust, mouth: 'line', mw: .026 } };
    case 's037': return { state: 'serious', open: 1, gaze: 0, gazeY: 0, look: flust, mouth: sp };
    case 's040': return { state: 'serious', open: 1, gaze: 0, gazeY: .3, look: calm };
    case 's042': return t < T_STARE ? { state: 'serious', open: 1, look: calm } : wide('line');
    case 's043': return { state: 'serious', open: 1, gaze: 0, gazeY: -.4, look: { ...calm, mouth: 'line', mw: .024 } };
    case 's044': return t < 65.6 ? { state: 'serious', open: 1, gaze: 0, gazeY: -.4, look: calm } : wide('o');
    case 's045': case 's046': return t < T_SLIP ? { state: 'serious', open: 1, gazeY: -.3, look: calm } : wide('o');
    case 's047': case 's049': return t < T_WRAP ? { state: 'serious', open: 1, ...sac, look: calm } : { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .012, mh: .016 } };
    case 's050': case 's052': return { state: 'surprised', open: 1, gaze: 0, gazeY: -.1, look: { brow: [.1, -.015, .012], mouth: 'wavy', mw: .028 } };
    case 's053': case 's055': case 's056': case 's063': return { state: 'serious', open: 1, ...sac, look: { ...calm, mouth: 'line', mw: .022 } };
    case 's057': case 's058': case 's059': return { state: 'serious', open: 0, look: { brow: [.074, .035, -.004], mouth: 'wavy', mw: .032 } };
    case 's060': return t < T_BLESS ? { state: 'serious', open: 0, look: { brow: [.074, .035, -.004], mouth: 'wavy', mw: .032 } } : t < T_COVER ? { state: 'serious', open: 1, look: calm, mouth: sp } : wide('line');
    case 's062': return { state: 'serious', open: 0, look: { brow: [.074, .02, -.002], mouth: 'line', mw: .02 } };
    case 's064': return t < T_FLASH ? { state: 'serious', open: .6, look: calm } : wide('o');
    case 's066': case 's067': return { state: 'surprised', open: 1, gaze: 0, gazeY: 0, look: { brow: [.1, -.015, .012], mouth: 'line', mw: .016 } };
    case 's068': return { state: 'serious', open: 1, ...sac, look: { ...calm, mouth: 'line', mw: .022 } };
    case 's070': return { state: 'serious', open: 0, look: { brow: [.074, .03, -.003], mouth: 'line', mw: .02 } };
  }
  return { state: 'serious', open: 1, ...sac, look: calm };
}
const BLINKS = [3.4, 8.9, 13.2, 19.6, 25.6, 33.8, 41.2, 47.0, 53.8, 58.4, 61.5, 64.2, 70.6, 75.2, 77.9, 80.4, 85.6, 90.1, 96.0, 99.4, 102.6];
const yBlink = t => BLINKS.some(b => t > b && t < b + .1) ? 1 : 0;
function yFace(t, sid) {
  const op = openOf(LY.stateAt(t));
  let f = 'normal, level, dash', gaze = [0, 0], blush = 0;
  switch (sid) {
    case 's013': gaze = [-.2, 0]; break;
    case 's016': f = t > 21.2 ? 'normal, frown, zigzag' : 'normal, level, dash'; break;
    case 's017': f = op ? 'normal, frown, talk' : 'normal, frown, zigzag'; gaze = [0, .8]; blush = .7; break;
    case 's018': f = 'normal, frown, zigzag'; break;
    case 's019': f = 'rage, frown, zigzag'; break;
    case 's026': case 's028': f = 'wide, up, o'; gaze = [.4, .1]; break;
    case 's030': f = 'normal, frown, zigzag'; blush = .9; break;
    case 's032': f = t < 47.6 ? 'normal, frown, zigzag' : 'rage, frown, zigzag'; blush = .7; break;
    case 's035': gaze = [.2, -.2]; break;
    case 's037': case 's038': case 's039': f = 'blank, level, dash'; break;
    case 's042': gaze = [0, -.3]; break;
    case 's043': case 's044': f = 'normal, raised, dash'; gaze = [0, -.6]; break;
    case 's045': f = t < T_SLIP ? 'normal, level, dash' : 'wide, up, o'; break;
    case 's046': f = 'normal, frown, dash'; gaze = [0, .4]; break;
    case 's047': f = op ? 'blank, level, talk' : 'blank, level, dash'; break;
    case 's053': case 's055': case 's056': f = 'happy, level, smirk'; gaze = [.4, 0]; break;
    case 's057': f = 'happy, raised, smile'; gaze = [.5, .1]; break;
    case 's058': f = Math.floor(t * 3) % 2 ? 'happy, raised, grin' : 'happy, raised, smile'; break;
    case 's059': case 's062': case 's063': f = 'happy, level, smile'; gaze = [.4, 0]; break;
    case 's060': f = t < T_SNEEZE + .1 ? 'closed, raised, o' : t < T_COVER ? 'wide, raised, o' : 'happy, raised, smirk'; break;
    case 's064': f = 'closed, frown, o'; break;
    case 's066': case 's067': f = 'closed, frown, pout'; blush = .3; break;
    case 's068': case 's070': f = 'blank, level, dash'; break;
  }
  const words = f.split(',').map(s => s.trim()); if (op && words[2] !== 'zigzag') words[2] = 'talk';
  return { f: words.join(', '), live: { blink: words[0] === 'closed' || words[0] === 'rage' ? 0 : yBlink(t), gaze, open: op, blush } };
}

// ================================================================ cameras: base framing per shot + the MOVE table (docs/MOTION_RULES.md §4c)
const ZV = V3(0, 0, 1);
const fromFace = (hd, yaw, dist, side = 0, dz = 0) => hd.clone().add(V3(Math.cos(yaw) * dist - Math.sin(yaw) * side, Math.sin(yaw) * dist + Math.cos(yaw) * side, dz));
function camBase(S, t) {
  const u = t - S.t0;
  switch (S.id) {
    case 's001': return [V3(-6.6, .55, .78), V3(3.0, -.05, .6), 40, { focus: 9.4, aperture: .006 }];
    case 's003': return [V3(1.02, -1.98, 1.52), V3(1.22, -2.72, 1.44), 42, { focus: .78, aperture: .05 }];
    case 's004': { const k = ss(u / 3.06); return [V3(lerp(-.6, -3.9, k), -.78, .3), V3(3.0, -.1, .42), 28, { focus: lerp(3.8, 7, k), aperture: .02 }]; }
    case 's005': return [V3(2.05, -.35, 1.45), V3(3.55, 2.4, .75), 30, { focus: 2.5, aperture: .02 }];
    case 's007': { const p = PEB.catchW; return [p.clone().add(V3(-.32, -.48, .18)), p.clone().add(V3(.02, .02, -.04)), 50, { focus: .6, aperture: .05 }]; }
    case 's008': { const hd = kHead(KR); return [hd.clone().add(V3(-.25, 1.45, .05)), hd.clone().add(V3(0, 0, -.2)), 40, { focus: 1.4, aperture: .05 }]; }
    case 's009': return [WP.cams.s009[0], WP.cams.s009[1], 22, null];
    case 's011': return [WP.cams.s011[0].clone().add(V3(-.6, 0, -.0)), kHead(KW).add(V3(0, 0, .02)), 48, { focus: 2.5, aperture: .03 }];
    case 's012': return [WP.cams.s012[0], WP.cams.s012[1], 95, { focus: WP.cams.s012[0].distanceTo(WP.anchors.reflect), aperture: .04 }];
    case 's013': return [WP.cams.s013[0], WP.cams.s013[1], 26, null];
    case 's015': { const r = TEAR.at(TI('s015', t)); return [r.clone().add(V3(-2.2, -2.8, 1.5)), r.clone().add(V3(.9, .2, -.15)), 30, null]; }
    case 's016': return [WP.cams.s016[0], WP.cams.s016[1], 24, null];
    case 's017': { const hd = yHead(YT); return [fromFace(hd, YAW_YK, 1.5, .15, -.2), hd.clone().add(V3(0, 0, -.15)), 40, { focus: 1.45, aperture: .05 }]; }
    case 's018': { const hd = kHead(KW); return [fromFace(hd, YAW_KY, 1.7, -.2, -.25), hd.clone().add(V3(0, 0, -.2)), 40, { focus: 1.65, aperture: .05 }]; }
    case 's019': return [WP.cams.s019[0], WP.cams.s019[1], 22, null];
    case 's021': return [WP.cams.s021[0], WP.cams.s021[1], 32, null];
    case 's022': return [V3(.62, -2.05, 1.55), V3(.72, .28, 1.45), 35, { focus: 2.2, aperture: .03 }];
    case 's024': return [V3(6.7, 1.05, 1.5), V3(2.9, .45, 1.05), 28, null];
    case 's025': { const hand = kO(KR).glL.getWorldPosition(V3()), k = ss((t - 39.25) / .5); const tg = hand.clone().lerp(V3(5.9, 1.4, .5), k); return [V3(tg.x + .95 - .3 * k, .45 - .1 * k, lerp(1.4, 1.2, k)), tg, lerp(30, 28, k), { focus: lerp(1.5, 1.4, k), aperture: .04 }]; }
    case 's026': case 's032': { const base = [V3(6.95, 4.55, 1.6), V3(6.8, 2.3, 1.0), 28]; if (S.id === 's032' && t > 48.56) { const k = eio((t - 48.56) / .3); base[1] = V3(6.78, 2.25, 1.0).lerp(V3(4.2, 2.0, 2.2), k); } return [...base, { focus: 2.4, aperture: .02 }]; }
    case 's028': { const hd = kHead(KR), k = ss(u / 1.9); return [hd.clone().add(V3(.72 - .1 * k, 1.35 - .3 * k, -.15)), hd.clone().add(V3(0, 0, -.1)), 40, { focus: 1.4 - .4 * k, aperture: .05 }]; }
    case 's030': { const hd = yHead(YP); return [hd.clone().add(V3(-1.0, .95, .3)), hd.clone().add(V3(0, 0, -.12)), 40, { focus: 1.3, aperture: .05 }]; }
    case 's033': return [V3(13.4, -2.6, 1.75), V3(11.1, -5.2, .35), 32, null];
    case 's034': { const hd = kHead(KR); return [hd.clone().add(V3(.22, -.05, .95)), hd.clone().add(V3(.06, -.04, 0)), 40, { focus: .9, aperture: .04 }]; }
    case 's035': return [V3(2.05, .15, 1.6), V3(3.65, 3.0, .75), 30, null];
    case 's037': { const hd = kHead(KR); return [hd.clone().add(V3(.65, -1.25, .05)), hd.clone().add(V3(0, 0, -.15)), 36, { focus: 1.35, aperture: .05 }]; }
    case 's038': { const hd = SN.o.head.getWorldPosition(V3()); return [hd.clone().add(V3(.12, -.95, .05)), hd.clone().add(V3(.02, 0, .04)), 60, { focus: .85, aperture: .08 }]; }
    case 's039': { const sp = abbotScrollPoint(AB); return [sp.clone().add(V3(-.4, -.38, .42)), sp, 45, { focus: .6, aperture: .05 }]; }
    case 's040': return [V3(14.6, 9.4, 1.5), V3(12.2, 6.0, 1.55), 30, null];
    case 's042': if (t < T_REV) return [V3(12.85, 6.6, 1.75), V3(13.0, 12.0, 2.35), 135, null]; else { const hd = kHead(KR); return [hd.clone().add(V3(-.35, 1.6, -.1)), hd.clone().add(V3(-.6, -.3, -.15)), 35, { focus: 1.6, aperture: .03 }]; }
    case 's043': return [V3(3.95, .22, .42), V3(3.22, .85, .25), 30, { focus: .75, aperture: .04 }];
    case 's044': return [V3(2.1, .28, 2.05), V3(4.6, 1.3, .8), 24, null];
    case 's045': return [V3(4.7, .22, 1.1), V3(2.9, 1.3, .5), 24, null];
    case 's046': return [V3(3.3, .2, .36), V3(3.3, 1.6, .5), 22, null];
    case 's047': return [V3(15.0, -1.2, 1.85), V3(16.3, 4.6, 1.3), 26, null];
    case 's049': return [V3(15.9, -.6, 1.75), V3(15.6, 3.6, 1.45), 35, null];
    case 's050': { const k = ss(u / 2.99), hd = kHead(KR); return [fromFace(hd, KLY + .7, 2.3 - .5 * k, 0, -.1), fromFace(hd, KLY, .3, 0, .12), lerp(30, 36, k), { focus: 1.2, aperture: .04 }]; }
    case 's052': { const hd = kHead(KR); return [fromFace(hd, KLY, 1.7, .5, -.25), hd.clone().add(V3(0, 0, .2)), 35, { focus: 1.5, aperture: .03 }]; }
    case 's053': return [V3(9.76, -.95, 1.35), V3(9.76, .65, .8), 32, null];
    case 's055': { const p = SIGN.position; return [p.clone().add(V3(.25, -.42, .3)), p.clone().add(V3(0, 0, .17)), 32, { focus: .62, aperture: .05 }]; }
    case 's056': { const p = SIGN.position; return [p.clone().add(V3(.02, -.33, .0)), p.clone().add(V3(0, 0, -.03)), 50, { focus: .36, aperture: .05 }]; }
    case 's057': { const a = kHead(KR), b = yHead(YT), m = a.clone().lerp(b, .5); return [m.clone().add(V3(0, -1.5, -.05)), m.clone().add(V3(0, 0, -.12)), 38, { focus: 1.45, aperture: .05 }]; }
    case 's058': return [V3(10.6, -.6, 1.25), V3(9.5, .8, .75), 30, { focus: 1.2, aperture: .03 }];
    case 's059': { const hd = kHead(KR); return [hd.clone().add(V3(.05, -.6, -.08)), hd.clone().add(V3(0, 0, -.1)), 60, { focus: .5, aperture: .06 }]; }
    case 's060': return [V3(9.76, -.9, 1.3), V3(9.76, .66, .85), 32, null];
    case 's062': return [V3(9.36, .02, .22), V3(9.28, .3, .17), 40, { focus: .3, aperture: .05 }];
    case 's063': return [V3(9.76, -1.0, 1.4), V3(9.76, 1.0, .9), 30, null];
    case 's064': return [V3(3.2, .55, 1.42), V3(7.6, 1.35, 1.12), 30, null];
    case 's066': { const a = kHead(KN), b = yHead(YP), m = a.clone().lerp(b, .5); return [m.clone().add(V3(-1.5, -.7, .1)), m.clone().add(V3(0, 0, -.1)), 38, { focus: 1.45, aperture: .05 }]; }
    case 's067': return [V3(4.55, .2, 1.45), V3(6.6, 1.55, 1.15), 26, null];
    case 's068': return [V3(3.35, -1.2, 2.15), V3(4.3, 2.6, .6), 28, null];
    case 's069': { const f = EASEL.localToWorld(V3(0, -.05, 1.22)); return [f.clone().add(V3(.2, -.78, .04)), f.clone().add(V3(.18, 0, -.03)), 40, { focus: .6, aperture: .04 }]; }
    case 's070': return [V3(3.0, 1.05, 1.45), V3(3.2, 3.2, .8), 28, null];
  }
  return [V3(0, -5, 2), V3(0, 0, 1), 30, null];
}
// MOVE: [kind, amount] per shot; arc = orbit the target (rad over the shot), slide = truck sideways (m), crane = rise (m, + up / - down),
// dolly = toward the target (m). Eased (ease-in-out cubic over the shot), so every shot breathes; the action cameras stay locked for the hit.
const MOVE = { s001: ['crane', -.35], s003: ['slide', .06], s005: ['slide', .35], s008: ['arc', .22], s009: ['crane', 1.2], s011: ['arc', .18], s012: ['slide', .15], s013: ['slide', -.8],
  s016: ['arc', -.08], s017: ['arc', .25], s018: ['arc', -.2], s019: ['slide', .6], s021: ['crane', .25], s022: ['arc', .3], s024: ['slide', .3], s026: ['slide', -.25], s030: ['arc', .2],
  s033: ['crane', -.3], s034: ['arc', .35], s035: ['slide', -.6], s037: ['arc', .25], s039: ['arc', .2], s040: ['slide', -.8], s043: ['slide', .25], s044: ['arc', .15], s045: ['slide', .3],
  s046: ['arc', -.12], s047: ['arc', .12], s049: ['arc', -.1], s052: ['arc', .25], s053: ['crane', .2], s055: ['slide', .05], s057: ['arc', .3], s058: ['slide', .3], s060: ['arc', -.2],
  s062: ['slide', .08], s063: ['slide', -.4], s064: ['crane', -.25], s066: ['arc', .3], s067: ['slide', .3], s068: ['crane', -.3], s069: ['slide', .06], s070: ['arc', .2] };
function camAt(S, t) {
  const [p0, q, lens, dof] = camBase(S, t), mv = MOVE[S.id]; if (!mv) return [p0, q, lens, dof];
  const k = eio((t - S.t0) / (S.t1 - S.t0)) - .5, [kind, a] = mv, p = p0.clone();
  if (kind === 'arc') { const d = p.clone().sub(q), ang = a * k, c = Math.cos(ang), s = Math.sin(ang); p.set(q.x + d.x * c - d.y * s, q.y + d.x * s + d.y * c, p.z); }
  else if (kind === 'slide') { const d = q.clone().sub(p).setZ(0).normalize(); p.add(V3(-d.y, d.x, 0).multiplyScalar(a * k)); }
  else if (kind === 'crane') p.z += a * k;
  else if (kind === 'dolly') p.add(q.clone().sub(p).normalize().multiplyScalar(a * k));
  return [p, q, lens, dof];
}

// ================================================================ precomputed contact points
const PEB = { flickW: V3(), catchW: V3() };
{ placeNow('AB', 's005'); placeNow('KR', 's007'); cache.clear(); tkPose(AB, TI('s005', T_FLICK)); PEB.flickW.copy(AB.o.glR.getWorldPosition(V3()).add(V3(.03, .03, .04)));
  const J = KR.pose(TI('s007', T_CATCH)), wr = KR.world(J.wrR), el = KR.world(J.elR), d = wr.clone().sub(el).normalize(); PEB.catchW.copy(wr).addScaledVector(d, .26); }
const pebAt = t => { const u = sat((t - T_FLICK) / (T_CATCH - T_FLICK)); const p = PEB.flickW.clone().lerp(PEB.catchW, u); p.z += .55 * Math.sin(PI * u); return p; };
const TEAR = KW.robeTear(TI('s015', 18.3), [V3(8.6, .2, 0), V3(10.2, .3, 0), ...WP.riverPath(30, 0, .32)], { from: V3(8.8, .2, .35), speed: 5.2, autoShorts: false });
WP.fishJump(19.62); WP.splash(T_SPLASH, LAND, 1.2);

// ================================================================ 2D helpers
const tagPos = (hd, lift = .2) => { const tw = hd.clone().add(V3(0, 0, R_HEAD + lift)), tg = S2(tw), tr = S2(tw.clone().add(V3(0, .17, 0))), tz = S2(tw.clone().add(V3(.17, 0, 0))); return [tg[0], tg[1], tg[2], Math.max(Math.hypot(tr[0] - tg[0], tr[1] - tg[1]), Math.hypot(tz[0] - tg[0], tz[1] - tg[1])) * 2 / (220 * PXS)]; };
function pill(hd, txt, t, spin = 0, lift = .2, minS = .32) { const [x, y, z, s] = tagPos(hd, lift), sc = Math.max(minS, Math.min(1.1, s)); if (z < 1) ST.pillTag(x, y, sc, txt, spin, t); return [x, y, sc]; }
const NICKS = ['BROTHER KIRITO', 'BROTHER SUSPICIOUS', 'BROTHER SHAMELESS'], FLAPCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function nickTag(x, y, s, text, t, o = {}) {   // the white game name plate above the pill; o.flip: split-flap clatter (letters cycle on ones)
  const fs = 22 * PXS * s, hh = 38 * PXS * s; g.save(); g.font = `800 ${fs}px "ST Mono", "DejaVu Sans Mono", monospace`; const cw = g.measureText('M').width, n = text.length, ww = n * cw + hh * .9;
  const k = o.pop ?? 1; g.translate(x, y); g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 8 * PXS * s; g.fillStyle = '#fbfaf6'; g.beginPath(); g.roundRect(-ww / 2, -hh / 2, ww, hh, 6 * PXS * s); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 2.4 * PXS * s; g.strokeStyle = '#111317'; g.stroke(); g.fillStyle = '#111317'; g.textBaseline = 'middle'; g.textAlign = 'center';
  for (let i = 0; i < n; i++) { const cx = -ww / 2 + hh * .45 + cw * (i + .5); let ch = text[i];
    if (o.flip && ch !== ' ') { const idx = Math.floor((t * 30 + i * 7) % 26); ch = FLAPCH[idx]; g.save(); const sq = Math.abs(Math.cos(((t * 30 + i * .37) % 1) * PI)); g.translate(cx, 0); g.scale(1, .35 + .65 * sq); g.fillText(ch, 0, fs * .05); g.restore(); }
    else g.fillText(ch, cx, fs * .05);
    if (o.flip !== undefined) { g.strokeStyle = 'rgba(17,19,23,.25)'; g.lineWidth = 1 * PXS; g.beginPath(); g.moveTo(cx - cw * .45, 0); g.lineTo(cx + cw * .45, 0); g.stroke(); } }
  g.restore(); }
function angerVein(x, y, s, age, k = 1) {   // the red cross-shaped vein mark, throbs twice
  if (age < 0) return; const th = 1 + .18 * Math.max(0, Math.sin(age * 2 * PI * 2.2)) * (age < 1.2 ? 1 : .5), pop = ST.pop(age), r = 22 * PXS * s * th * pop * k; if (r <= 0) return;
  g.save(); g.translate(x, y); g.rotate(.2); g.strokeStyle = '#d8141e'; g.lineCap = 'round'; g.lineWidth = r * .32;
  for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * PI / 2); g.beginPath(); g.moveTo(r * .22, r * .22); g.quadraticCurveTo(r * .9, r * .3, r * .95, r * .95); g.moveTo(r * .22, r * .22); g.quadraticCurveTo(r * .3, r * .9, r * .95, r * .95); g.stroke(); g.restore(); }
  g.strokeStyle = '#ff6a6a'; g.lineWidth = r * .1; for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * PI / 2); g.beginPath(); g.moveTo(r * .3, r * .26); g.quadraticCurveTo(r * .75, r * .35, r * .8, r * .7); g.stroke(); g.restore(); } g.restore(); }
function bwCrack(cx, cy, r, age, seed = 1) {   // only his face turns black and white; a glass crack runs across it
  if (age < 0) return; const x0 = Math.max(0, Math.floor(cx - r)), y0 = Math.max(0, Math.floor(cy - r)), x1 = Math.min(w, Math.ceil(cx + r)), y1 = Math.min(h, Math.ceil(cy + r)); if (x1 <= x0 || y1 <= y0) return;
  const im = g.getImageData(x0, y0, x1 - x0, y1 - y0), D = im.data, W2 = x1 - x0;
  for (let j = 0; j < y1 - y0; j++) for (let i = 0; i < W2; i++) { const dx = x0 + i - cx, dy = y0 + j - cy, d = Math.hypot(dx, dy) / r; if (d > 1) continue; const k = (d > .85 ? (1 - d) / .15 : 1) * sat(age / .07), q = (j * W2 + i) * 4, l = (D[q] * .3 + D[q + 1] * .59 + D[q + 2] * .11) * 1.15;
    for (let c = 0; c < 3; c++) D[q + c] = lerp(D[q + c], clamp((l - 128) * 1.5 + 128, 0, 255), k); }
  g.putImageData(im, x0, y0);
  const rr = rng(seed * 31 + 7), grow = sat(age / .12); g.save(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.2 * PXS; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 2;
  for (let b = 0; b < 5; b++) { let x = cx + (rr() - .5) * r * .2, y = cy + (rr() - .5) * r * .2, a = rr() * PI * 2; g.beginPath(); g.moveTo(x, y); const L = r * (.6 + rr() * .5) * grow, n = 6; for (let i = 0; i < n; i++) { a += (rr() - .5) * .9; x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; g.lineTo(x, y); } g.stroke(); }
  g.restore(); }
function bumpBirds(x, y, s, age) {   // the cartoon bump rises like a loaf, three tiny birds circle it
  const rise = backO(sat(age / .15), 2), r = 30 * PXS * s; g.save(); g.fillStyle = '#2a2430'; g.strokeStyle = '#0e1015'; g.lineWidth = 3 * PXS * s; g.beginPath(); g.ellipse(x, y, r * .8, r * .62 * rise, 0, PI, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * .25, y - r * .35 * rise, r * .2, r * .1, -.3, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const a = age * 6 + i * PI * 2 / 3, bx = x + Math.cos(a) * r * 2.0, by = y - r * 1.2 + Math.sin(a) * r * .55, sc = r * .4 * (.85 + .15 * Math.sin(a));
    g.fillStyle = '#ffd23a'; g.strokeStyle = '#0e1015'; g.lineWidth = 2 * PXS * s; g.beginPath(); g.ellipse(bx, by, sc, sc * .75, 0, 0, 7); g.fill(); g.stroke(); const wf = Math.sin(age * 30 + i) > 0 ? -1 : 1;
    g.beginPath(); g.moveTo(bx - sc * .2, by - sc * .1); g.lineTo(bx - sc * .7, by - sc * .9 * wf); g.lineTo(bx + sc * .2, by - sc * .2); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#f07a2a'; g.beginPath(); g.moveTo(bx + sc, by); g.lineTo(bx + sc * 1.5, by + sc * .15); g.lineTo(bx + sc, by + sc * .3); g.fill(); g.fillStyle = '#0e1015'; g.beginPath(); g.arc(bx + sc * .5, by - sc * .2, 1.8 * PXS * s, 0, 7); g.fill(); }
  g.restore(); }
function twinkle(x, y, age, s = 1) { if (age < 0 || age > .55) return; const k = Math.sin(PI * sat(age / .55)), r = 30 * PXS * s * k; g.save(); g.globalCompositeOperation = 'screen'; const gg = g.createRadialGradient(x, y, 0, x, y, r * 1.8 + 1); gg.addColorStop(0, 'rgba(255,255,230,.9)'); gg.addColorStop(1, 'rgba(255,255,230,0)'); g.fillStyle = gg; g.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); g.restore(); ST.star(x, y, r, '#ffffff', 14 * PXS); ST.star(x, y, r * .45, '#fff6c8', 0); }
function smoke(x, y, age, s = 1, seed = 0) { if (age < 0 || age > 1.6) return; const a = (1 - age / 1.6) * .55, L = (40 + 110 * eo(age / 1.2)) * PXS * s; g.save(); g.strokeStyle = `rgba(225,220,214,${a})`; g.lineWidth = 2 * PXS * s; g.beginPath(); g.moveTo(x, y);
  for (let i = 1; i <= 12; i++) { const f = i / 12; g.lineTo(x + Math.sin(f * 7 + age * 3 + seed) * 7 * PXS * s * f, y - L * f); } g.stroke(); g.restore(); }
function glowAura(x, y, r, k) { g.save(); g.globalCompositeOperation = 'screen'; const gg = g.createRadialGradient(x, y, r * .3, x, y, r); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.6, `rgba(255,252,236,${.42 * k})`); gg.addColorStop(1, 'rgba(255,252,236,0)'); g.fillStyle = gg; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
function vignetteBino() { g.save(); g.fillStyle = '#050608'; g.beginPath(); g.rect(0, 0, w, h); const r = h * .43; g.moveTo(w / 2 - r * .78 + r, h / 2); g.arc(w / 2 - r * .78, h / 2, r, 0, PI * 2); g.moveTo(w / 2 + r * .78 + r, h / 2); g.arc(w / 2 + r * .78, h / 2, r, 0, PI * 2); g.fill('evenodd'); g.restore(); }
function rain(t, k = 1) { const r = rng(9200 + Math.floor(t * 15)); g.save(); g.strokeStyle = `rgba(200,215,240,${.35 * k})`; g.lineWidth = 1.2 * PXS; g.beginPath(); for (let i = 0; i < 160; i++) { const x = r() * w * 1.2 - w * .1, y = r() * h, L = (18 + r() * 26) * PXS; g.moveTo(x, y); g.lineTo(x - L * .25, y + L); } g.stroke(); g.restore(); }
function lightning(k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(210,225,255,${.85 * k})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(20,24,50,${.75 * k})`;
  for (let i = -6; i < 16; i++) { g.save(); g.translate(i * 120 * PXS, 0); g.transform(1, 0, -.45, 1, 0, 0); g.fillRect(0, 0, 14 * PXS, h); g.restore(); } for (let j = 0; j < 6; j++) g.fillRect(0, j * h / 5.5 + 40 * PXS, w, 9 * PXS); g.restore(); }
function chalkArrow(pts, prog, lw = 4) { const n = pts.length; if (n < 2 || prog <= 0) return; const m = Math.max(2, Math.floor(n * prog)); g.save(); g.strokeStyle = 'rgba(248,246,238,.92)'; g.lineWidth = lw * PXS; g.lineCap = 'round'; g.setLineDash([9 * PXS, 5 * PXS]); g.beginPath(); for (let i = 0; i < m; i++) i ? g.lineTo(pts[i][0], pts[i][1]) : g.moveTo(pts[i][0], pts[i][1]); g.stroke(); g.setLineDash([]);
  if (prog >= 1) { const a = pts[n - 1], b = pts[n - 3] || pts[0], an = Math.atan2(a[1] - b[1], a[0] - b[0]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0] - Math.cos(an - .5) * 22 * PXS, a[1] - Math.sin(an - .5) * 22 * PXS); g.moveTo(a[0], a[1]); g.lineTo(a[0] - Math.cos(an + .5) * 22 * PXS, a[1] - Math.sin(an + .5) * 22 * PXS); g.stroke(); } g.restore(); }
function chalkCircle(x, y, r, prog) { g.save(); g.strokeStyle = 'rgba(248,246,238,.92)'; g.lineWidth = 4 * PXS; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 40 * prog; i++) { const a = -PI / 2 + i / 40 * PI * 2.15, rr = r * (1 + .06 * Math.sin(i * 1.7)); i ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8); } g.stroke(); g.restore(); }
function kcheeks(K, k) { const hd = K.ch ? K.ch.o.head : null; if (!hd) return; const hcw = hd.getWorldPosition(V3()), hw = (a, b, l = .01) => hd.localToWorld(proj(a, b, l).clone());
  const front = hw(0, 0, 0).sub(hcw).dot(cam.position.clone().sub(hcw)) > 0, cL = S2(hw(.105, -.055)), cR = S2(hw(-.105, -.055)), hc = S2(hcw), top = S2(hcw.clone().add(V3(0, 0, R_HEAD))), sc = Math.hypot(top[0] - hc[0], top[1] - hc[1]) / 100;
  if (front && hc[2] < 1) ST.blushGlow(cL, cR, 26 * sc, k); }
const headPx = hd => { const a = S2(hd), b = S2(hd.clone().add(V3(0, 0, R_HEAD))); return [a[0], a[1], Math.hypot(b[0] - a[0], b[1] - a[1]), a[2]]; };
const APRON_LINE = V3(17.0, 5.0, 1.58);
function apronAt(t, id) {   // the apron's flight: on the line until the gust, tumbles along an arc to his face, wraps
  if (t < T_GUST) return { p: APRON_LINE.clone(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2 + .1 * Math.sin(t * 2), 0, 0)), k: .1, free: true, wrap: false };
  if (t < T_WRAP) { const u = (t - T_GUST) / (T_WRAP - T_GUST); const tgt = KLAUND.clone().add(V3(0, 0, 1.62)); const p = APRON_LINE.clone().lerp(tgt, eio(u)); p.z += .9 * Math.sin(PI * u); p.x += .3 * Math.sin(PI * u * 2);
    return { p, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2 + u * 4.5, u * 2.5, u * 1.5)), k: .6, free: true, wrap: false }; }
  return { p: null, q: null, k: 0, free: false, wrap: id === 's047' || id === 's049' };
}
function flutter(k, t) { const P0 = APRON_P0, Pa = APRON_G.attributes.position; for (let i = 0; i < Pa.count; i++) { const x = P0[i * 3], y = P0[i * 3 + 1]; Pa.setZ(i, k * .12 * Math.sin(x * 9 + t * 14) * (.5 - y) + k * .06 * Math.sin(y * 11 + t * 11)); } Pa.needsUpdate = true; APRON_G.computeVertexNormals(); }

// ================================================================ frame
window.renderFrame = t => {
  cache.clear();
  const S = shotAt(t), T = TI(S.id, t), id = S.id, setN = S.set, SET = SETS[setN];
  for (const k of ['hall', 'dine', 'corr', 'fall', 'yard']) SETS[k].show(SETS[k] === SET);
  SET.env(); if (setN !== 'fall') SET.live(t);
  for (const [L, i0, c0] of CLIGHTS) { const night = setN === 'night'; L.intensity = night ? (L.isPointLight ? i0 * .55 : i0 * .12) : i0; L.color.copy(c0); if (night && !L.isPointLight) L.color.setRGB(.55, .62, .9); }
  if (setN === 'night') { scene.background = hex('#0c1020'); scene.fog = new THREE.Fog(hex('#0c1020'), 6, 18); }
  if (setN === 'dine' && ['s035', 's037', 's038', 's039'].includes(id)) scene.background = hex('#1a0e06');
  // props visibility
  CANDLES.visible = CHALK9.visible = ZAB.visible = setN === 'hall' && ['s001', 's003', 's004'].includes(id);
  DB12.visible = setN === 'hall'; DB20.visible = setN === 'dine'; ROOM.visible = setN === 'corr' || setN === 'night';
  EASEL.visible = setN === 'dine' && ['s068', 's069', 's070'].includes(id); BAY.visible = LINE.visible = setN === 'yard'; LEAFP.visible = setN === 'yard' && ['s033', 's034'].includes(id);
  for (const b of DARKROOMS) b.visible = setN === 'corr' || setN === 'night';
  for (const k in BOWLS) BOWLS[k].visible = setN === 'dine';
  for (const o of [CHOP, PEBBLE, KBOWL, ROLLED, BLIND, STRIP, COMB, ...ZORI, MOP, MBUCKET, TRAY, BASKET, APRON, WRAP, ...BINO, TOWEL, BROOM, SIGN, CORD, FEATHER, BOOK, ICLOCK, CUP, WATER, LANTERN, CHALKST, ROPE]) o.visible = false;
  PANES.forEach((p, i) => { p.position.copy(PANE0[i]); p.material = p.userData.mat0 || (p.userData.mat0 = p.material); });
  if (setN === 'corr' || setN === 'night') {
    if (['s026', 's028', 's030', 's032'].includes(id)) { const k = id === 's026' ? paneSlide(t) : 1; PANES[9].position.x = PANE0[9].x - .7 * k; if (id === 's032' && t >= T_HOLE) { PANES[8].material = holeM; PANES[9].material = holeM; } }
    if (id === 's046') PANES[4].position.x = PANE0[4].x + .7 * door46(t);
    if (id === 's067') PANES[7].position.x = PANE0[7].x - .7 * door67(t);
    if (id === 's064' || id === 's066' || id === 's067') PANES[9].position.x = PANE0[9].x - .7 * (id === 's064' ? eo((t - T_BURST) / .06) : 1);
  }
  // ---- cast
  const pl = PL[id] || {};
  SceneCollision.beat = { disableSeparation: true };
  for (const [K, who] of [[KR, 'KR'], [KW, 'KW'], [KN, 'KN']]) { const p = pl[who]; K.show(!!p || (K === KW && id === 's015')); if (!p) continue;
    K.root.position.copy(p[0]); K.root.quaternion.copy(p[2] && p[2].q ? p[2].q : QW.identity()); HOME[K.id] = [V3(), p[2] && p[2].q ? 0 : p[1]]; }
  if (id === 's013' && t > 17.92) { const u = sat((t - 17.92) / .3); KW.root.position.z = SEAT.z + .18 * Math.sin(PI * u); }
  if (id === 's019' && t >= T_FLY0) { const f = flyAt(t); KW.root.position.copy(f.p); KW.root.quaternion.copy(qYawPitch(YAW_KY, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), f.ang)); HOME.KW = [V3(), 0]; }
  if (id === 's032' && t >= T_HOLE) KR.root.position.copy(flyRoom(t));
  if (id === 's045' && t > 66.72) { const u = eio((t - 66.72) / .2); KR.root.position.copy(KMOP.clone().lerp(KPUSH, u)); KR.root.quaternion.copy(new THREE.Quaternion().slerp(KPQ, u)); HOME.KR = [V3(), 0]; }
  KW.shorts(['s016', 's017', 'S018', 's018', 's019', 's021'].includes(id)); TEAR.show(id === 's015');
  if (pl.KR) KR.draw(T); if (pl.KW || id === 's015') KW.draw(T); if (pl.KN) KN.draw(T);
  if (id === 's015') KW.root.visible = true; if (id === 's015') { KW.show(false); TEAR.show(true); }
  if (id === 's042' && t < T_REV) KR.show(false);
  for (const who of ['YT', 'YP', 'AB', 'TF', 'SN', 'PP', 'M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6']) { const a = ACT[who], p = pl[who]; tkShow(a, !!p); if (!p) continue;
    a.root.position.copy(p[0]); a.root.quaternion.copy(p[2] && p[2].q ? p[2].q : QW.identity()); HOME[a.id] = [V3(), p[2] && p[2].q ? 0 : p[1]];
    if (a === YT || a === YP) { a.kneel = YKNEEL.has(id) ? YKN_KEYS[who] : null; const yf = yFace(t, id); a.face = yf.f; a.live = yf.live; }
    if (MONKS.includes(a)) { a.seated = MSEATED.has(id); a.eyes = 'open'; a.mouth = null; a.gaze = [0, 0]; a.hops = []; } }
  for (const m of MONKS) { if (!m.root.visible) continue; m.eyes = MSEATED.has(id) && id !== 's068' ? (m === SN || m === PP ? 'open' : 'shut') : 'open'; if (id === 's068' && t > T_TURN68) { m.eyes = 'wide'; m.mouth = 'o'; } if (id === 's042' && t > T_STARE) { m.eyes = 'wide'; m.mouth = 'o'; } if (id === 's052') m.mouth = m === TF ? 'smile' : 'line'; }
  PP.mouth = openOf(LP.stateAt(t)) ? 'o' : null; PP.teeth = !!PP.mouth; if (id === 's035') PP.eyes = 'wide';
  TF.mouth = openOf(LT.stateAt(t)) ? 'o' : 'smile'; TF.showCracker = ['s067', 's052', 's068'].includes(id);
  SN.brows = id === 's038' ? [[0, 0], [.03 * eo((t - 57.4) / 1.2), -.25 * eo((t - 57.4) / 1.2)]] : id === 's068' && t > T_TURN68 ? [[.02, .1], [.02, .1]] : [[0, 0], [0, 0]];
  AB.eyes = 'calm'; AB.glint = 0; AB.mouth = openOf(LA.stateAt(t)) ? 'talk' : null; AB.open = openOf(LA.stateAt(t)); AB.gaze = [0, 0];
  AB.scroll = !['s001', 's004', 's022', 's040', 's003', 's005', 's007', 's008'].includes(id); AB.writing = ['s039', 's044', 's063', 's068', 's035'].includes(id) || (id === 's046' && win(t, 67.7, 68.3)) ? 1 : 0; AB.ink = .25 + .6 * sat(t / 103);
  if (id === 's019' && win(t, T_BONK - .1, T_FLY0 + .3)) SceneCollision.beat = { disableSeparation: true, ignoreBounds: true };
  if (id === 's032' && win(t, T_SLAP - .1, 48.96)) SceneCollision.beat = { disableSeparation: true, allowCollisionPairs: [['YP.handL', 'KR.head'], ['YP.handR', 'KR.head']], ignoreBounds: true };
  if (['s064', 's066', 's067'].includes(id)) SceneCollision.beat = { disableSeparation: true, grapple: [['YP', 'KN']], ignoreBounds: true };
  if (['s045', 's046', 's033', 's034'].includes(id)) SceneCollision.beat = { disableSeparation: true, ignoreBounds: true };
  if (id === 's022') SceneCollision.beat = { disableSeparation: true, allowCollisionPairs: [['AB.handL', 'KR.head'], ['AB.handR', 'KR.head']] };
  // Yuna in his arms (s064 after the burst, s066, s067): a bridal carry; her root is tilted back across his forearms (hip on his arms)
  if (pl.YP && ['s064', 's066', 's067'].includes(id) && (id !== 's064' || t >= T_BURST)) { const o = kO(KN); o.glL.updateWorldMatrix(true, false); o.glR.updateWorldMatrix(true, false);
    const mid = o.glL.getWorldPosition(V3()).lerp(o.glR.getWorldPosition(V3()), .5).add(V3(0, 0, .06));
    const q0 = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), -PI / 2), q1 = q0.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), -1.0));
    const u = id === 's064' ? eio((t - T_BURST) / (T_CATCH64 - T_BURST)) : 1, q = q0.clone().slerp(q1, u), hipL = V3(0, 0, .5 * .95).applyQuaternion(q);
    const carry = mid.clone().sub(hipL), start = V3(6.85, 2.1, 0), pos = start.lerp(carry, u); if (u < 1) pos.z += .35 * Math.sin(PI * u);
    YP.root.position.copy(pos); YP.root.quaternion.copy(q); HOME.YP = [V3(), 0]; }
  if (id === 's064' && t < T_BURST) tkShow(YP, false);
  for (const who of ['YT', 'YP', 'AB', 'TF', 'SN', 'PP', 'M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6']) { const a = ACT[who]; if (a.root.visible) tkPose(a, T); }
  if (TF.root.visible) tofuProps417(TF); if (SN.root.visible) stoneBrows417(SN); if (PP.root.visible) pipTeeth417(PP);
  CAT.root.visible = id === 's025'; if (CAT.root.visible) { CAT.root.position.copy(pl.CAT[0]); CAT.root.rotation.z = pl.CAT[1]; CAT.update(t, { look: t > 39.4 ? kHead(KR) : null, sit: false }); }
  SPARROW.root.visible = id === 's042' && t < T_REV; if (SPARROW.root.visible) SPARROW.update(t);
  // ---- props per shot
  const handW = (K, s) => { const o = K.ch ? K.ch.o : K.o; o['gl' + s].updateWorldMatrix(true, false); return o['gl' + s].getWorldPosition(V3()); };
  const handQ = (K, s) => { const o = K.ch ? K.ch.o : K.o; return o['gl' + s].getWorldQuaternion(new THREE.Quaternion()); };
  const fore = (K, s, Tp) => { const J = K.pose(Tp), wr = K.world(J['wr' + s]), el = K.world(J['el' + s]); return [wr, wr.clone().sub(el).normalize()]; };
  if (setN === 'hall') {
    for (let i = 0; i < 30; i++) { const F = FLAMES[i], out = id === 's004' ? t >= candleOut(i) : false, fl = 1 + .08 * Math.sin(t * 13 + i * 2.1) * Math.sin(t * 5.3 + i);
      F.fl.visible = F.fc.visible = !out; F.fl.scale.set(fl, fl, 2.2 * fl); }
    if (id === 's003') DB12.set(eo((t - 2.84) / (T_TILE - 2.84)), eo((t - 2.77) / .1)); else DB12.set(1, 1);
    if (id === 's022') { if (t < T_KNOT) { STRIP.visible = true; const a = handW(AB, 'L'), b = handW(AB, 'R'); STRIP.position.copy(a).lerp(b, .5); STRIP.scale.set(Math.max(.05, a.distanceTo(b)), 1, 1); STRIP.quaternion.setFromUnitVectors(V3(1, 0, 0), b.clone().sub(a).normalize()); }
      BLIND.visible = t >= T_KNOT - .05; }
  }
  if (setN === 'dine') { DB20.set(1, 1);
    if (['s005', 's007', 's008'].includes(id)) { const [wr, d] = fore(KR, 'R', T); CHOP.visible = true; CHOP.position.copy(wr).addScaledVector(d, .03); CHOP.quaternion.setFromUnitVectors(ZV, d.clone().add(V3(0, 0, id === 's007' && t > T_CATCH - .07 && t < 8.9 ? 0 : -.6)).normalize());
      KBOWL.visible = true; KBOWL.position.copy(handW(KR, 'L')).add(V3(0, .04, .02));
      PEBBLE.visible = true; if (t < T_FLICK) PEBBLE.position.copy(PEB.flickW); else if (t < T_CATCH) PEBBLE.position.copy(pebAt(t)); else if (t < 8.85) PEBBLE.position.copy(CHOP.localToWorld(V3(0, 0, .225))); else PEBBLE.position.set(3.62, 2.12, .375);
      GRAIN.visible = true; }
    if (['s035', 's037', 's038', 's039'].includes(id)) { const [wr, d] = fore(KR, 'R', T); CHOP.visible = true; CHOP.position.copy(wr).addScaledVector(d, .03); CHOP.quaternion.setFromUnitVectors(ZV, id === 's037' ? d.clone().setZ(0).normalize() : d.clone().add(V3(0, 0, -.3)).normalize()); GRAIN.visible = false;
      const u = id === 's035' ? eo((t - T_PUSH) / .32) : 1; BOWLS.S2.position.set(3.5 + .3 * u, 2.18, .365); }
    else BOWLS.S2.position.set(3.5, 2.18, .365);
    if (['s068', 's069', 's070'].includes(id)) { paintMenu(id === 's069' ? sat((t - 100.85) / .45) : id === 's070' ? 1 : 0); if (id === 's069' && t < 101.35) { CHALKST.visible = true; CHALKST.position.copy(handW(TF, 'R')).add(V3(0, .03, .02)); } }
  }
  if (setN === 'fall') {
    if (['s013', 's016', 's017', 's018', 's019'].includes(id)) { const hd = handW(YT, 'R');
      if (id === 's019') { const fw = V3(Math.cos(YAW_YE), Math.sin(YAW_YE), 0); let b; if (t < 27.4) b = hd.clone().add(V3(0, 0, -.45)); else if (t < T_BONK + .1) { const k = sat((t - 27.4) / (T_BONK - 27.4)); b = hd.clone().addScaledVector(fw, -.3 + .75 * k).add(V3(0, 0, .25 + .35 * Math.sin(k * PI))); } else { const k = sat((t - T_BONK - .1) / .6); b = hd.clone().addScaledVector(fw, .45 * (1 - k)).add(V3(0, 0, -.5 * k)); }
        WP.bucket.position.copy(b).add(V3(0, 0, -.22)); ROPE.visible = true; setTube(ROPE, [hd, hd.clone().lerp(b, .5).add(V3(0, 0, -.04)), b.clone().add(V3(0, 0, .02))], .007); }
      else WP.bucket.position.copy(hd).add(V3(0, 0, -.42)); WP.bucket.rotation.set(0, 0, 0); }
    else WP.bucket.position.copy(WP.anchors.bucket);
    if (pl.KW) { const top = kHead(KW).add(V3(0, 0, R_HEAD)); WP.setHead(id === 's019' && t >= T_FLY0 ? null : top, top.z - SEAT.z); } else WP.setHead(null);
    WP.flow(id === 's012' ? .2 : id === 's018' ? .5 : 1);
    if (id === 's011') WP.sun(sat(u01(t, 12.55, 14.68))); else WP.morning();
  }
  if (setN === 'corr' || setN === 'night') {
    if (['s026', 's028', 's030', 's032'].includes(id)) { COMB.visible = id !== 's032' || t < 47.6; COMB.position.copy(handW(YP, 'L')).add(V3(0, 0, .03)); COMB.quaternion.copy(handQ(YP, 'L'));
      DUCK.scale.set(1, 1, id === 's026' && t > T_DUCK ? 1 - .25 * Math.exp(-(t - T_DUCK) * 12) : 1); }
    if (['s024', 's025', 's026', 's028', 's030'].includes(id) || (id === 's032' && t < T_SLAP)) BLIND.visible = true;
    if (['s043', 's044'].includes(id)) { ZORI.forEach((z, i) => { const f = YT.o[i ? 'ftL' : 'ftR']; f.updateWorldMatrix(true, false); z.visible = true; z.position.copy(f.getWorldPosition(V3())); z.quaternion.copy(f.getWorldQuaternion(QW)); z.strap.rotation.z = PI / 2 + (i === 0 && t > 63.72 ? .8 + .3 * Math.sin(t * 20) * Math.exp(-(t - 63.72) * 4) : 0); }); }
    if (id === 's045') { MOP.visible = true; const a = handW(KR, 'L'), b = handW(KR, 'R'); if (t < T_SLIP + .1) { const d = b.clone().sub(a).normalize(); MOP.position.copy(b).addScaledVector(d, .55).setZ(.06); MOP.quaternion.setFromUnitVectors(ZV, a.clone().sub(MOP.position).normalize()); } else { const u = sat((t - T_SLIP - .1) / .4); MOP.position.set(1.9 - .4 * u, .9, .06); MOP.quaternion.setFromUnitVectors(ZV, V3(-.3 - .7 * u, .1, 1 - u * .95).normalize()); }
      MBUCKET.visible = true; const ub = sat((t - 66.7) / .25); MBUCKET.position.copy(V3(2.0, 1.0, 0).lerp(V3(3.3, 1.45, .2), eio(ub))); MBUCKET.rotation.set(PI / 2 * eio(ub), 0, .3 * ub);
      TRAY.visible = true; if (t < T_SLIP) { TRAY.position.copy(handW(YT, 'L').lerp(handW(YT, 'R'), .5)).add(V3(0, 0, .02)); TRAY.rotation.set(0, 0, 0); } else { const u = sat((t - T_SLIP) / .45); TRAY.position.set(2.7 - 1.1 * u, 1.6 + .2 * u, 1.0 + 1.2 * Math.sin(PI * u * .9) - 1.0 * u); TRAY.rotation.set(u * 5, u * 3, 0); } }
    if (id === 's046') { MBUCKET.visible = true; MBUCKET.position.set(3.3, 1.45, .2); MBUCKET.rotation.set(PI / 2, 0, .3); TRAY.visible = true; TRAY.position.set(1.55, 1.85, .02); TRAY.rotation.set(0, 0, .4); MOP.visible = true; MOP.position.set(1.5, .9, .06); MOP.quaternion.setFromUnitVectors(ZV, V3(-1, .1, .05).normalize()); }
    if (VOWS.includes(id)) { const J = KR.pose(T), nk = KR.world(J.neck), fw = KR.world(J.neck.clone().add(ap(J.Mc, 1, 0, 0))).sub(nk).setZ(0).normalize(), sd = V3(-fw.y, fw.x, 0); SIGN.visible = CORD.visible = true;
      const sp = nk.clone().addScaledVector(fw, .2).add(V3(0, 0, -.24 + .004 * Math.sin(t * 3.1))); SIGN.position.copy(sp); SIGN.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(sd, ZV, fw)); SIGN.rotateY(.03 * Math.sin(t * 2.3));
      setTube(CORD, [sp.clone().add(V3(0, 0, .07)).addScaledVector(sd, .12), nk.clone().add(V3(0, 0, .03)).addScaledVector(sd, .1), nk.clone().add(V3(0, 0, .04)).addScaledVector(fw, -.06), nk.clone().add(V3(0, 0, .03)).addScaledVector(sd, -.1), sp.clone().add(V3(0, 0, .07)).addScaledVector(sd, -.12)], .004);
      paintSign(t < 82.38 ? 0 : t < 84.36 ? 1 : 6);
      ICLOCK.visible = ['s058', 's062'].includes(id); ICLOCK.position.set(id === 's058' ? 10.3 : 9.1, id === 's058' ? .33 : .3, 0); { const burnt = 6 - (id === 's058' && t < 85.8 ? 1 : 0), x = -.24 + .06 * burnt + .04; ICL.stick.scale.x = Math.max(.05, .25 - x); ICL.stick.position.x = x + (.25 - x) / 2; ICL.ember.position.set(x, 0, .23); ICL.threads.forEach((th, i) => { th.visible = i >= burnt; }); ICL.balls.forEach((b, i) => { b.visible = i >= burnt; }); ICL.ember.scale.setScalar(1 + .2 * Math.sin(t * 9)); }
      if (['s053', 's057'].includes(id)) { FEATHER.visible = true; const hd = handW(YT, 'R'); FEATHER.position.copy(hd); const ear = kHead(KR).add(V3(0, -R_HEAD * .2, -.02)); FEATHER.quaternion.setFromUnitVectors(ZV, ear.clone().sub(hd).normalize()); FEATHER.rotateZ(.4 * Math.sin(t * 17)); }
      if (id === 's058') { BOOK.visible = true; BOOK.position.copy(handW(YT, 'L').lerp(handW(YT, 'R'), .5)).add(V3(0, 0, .05)); BOOK.quaternion.setFromUnitVectors(ZV, yHead(YT).sub(BOOK.position).normalize()); } }
    if (id === 's064') { if (t < T_FLASH + .05) { CUP.visible = true; CUP.position.copy(handW(KN, 'R')).add(V3(0, 0, .04)); CUP.rotation.set(0, 0, 0); } else { const u = sat((t - T_FLASH - .05) / .9); CUP.visible = true; CUP.position.copy(V3(7.6, 1.0, 1.25).add(V3(-.3 * u, -.2 * u, 1.1 * u - .9 * u * u))); CUP.rotation.set(u * 6, u * 4, 0);
        WATER.visible = true; WATER.position.copy(V3(7.55, 1.0, 1.45).add(V3(-.2 * u, -.1 * u, .55 * eo(u)))); WATER.scale.set(1 + .6 * u, 1 + .3 * u, .6 + .2 * Math.sin(t * 9)); } }
    if (id === 's067') { LANTERN.visible = true; LANTERN.position.copy(handW(TF, 'L')).add(V3(0, 0, -.18)); LANTERN.rotation.set(.08 * Math.sin(t * 2.4), 0, 0); LANTERN.light.intensity = 2.2; } else LANTERN.light.intensity = 0;
  }
  if (['s001', 's004', 's005', 's007', 's008'].includes(id)) { ROLLED.visible = true; ROLLED.position.copy(handW(AB, 'L')).add(V3(0, 0, .02)); ROLLED.quaternion.copy(handQ(AB, 'L')); }
  // the blindfold rides his head (slides down his nose in s028)
  if (BLIND.visible && pl.KR) { const hd = kO(KR).head; hd.updateWorldMatrix(true, false); BLIND.position.copy(hd.getWorldPosition(V3())); BLIND.quaternion.copy(hd.getWorldQuaternion(QW)); const slide = id === 's028' ? eio((t - 43.9) / 1.3) : id === 's030' || id === 's032' ? 1 : 0; BLIND.translateZ(.035 - .075 * slide); BLIND.translateX(.006 * slide); }
  if (setN === 'yard') {
    if (BELL) { BELL.position.copy(BELL0); if (['s033', 's034'].includes(id)) BELL.position.x += .006 * Math.sin(t * 90) * Math.exp(-(t - 48.96) * 1.2); }
    if (['s033', 's034'].includes(id)) { BROOM.visible = true; const a = handW(MK[4], 'L'), b = handW(MK[4], 'R'), d = b.clone().sub(a).normalize(); BROOM.position.copy(b).addScaledVector(d, .55).setZ(.05); BROOM.quaternion.setFromUnitVectors(ZV, a.clone().sub(BROOM.position).normalize()); }
    if (id === 's040' || (id === 's042' && t >= T_REV)) { const who = id === 's040' ? ROW.map(r => r[1]) : ['KR']; who.forEach((wh, i) => { const A = wh === 'KR' ? KR : ACT[wh], b = BINO[i]; b.visible = true; const l = handW(A, 'L'), r = handW(A, 'R'), hd = A === KR ? kHead(KR) : A.o.head.getWorldPosition(V3()); b.position.copy(l.lerp(r, .5)).add(V3(0, 0, .03)); const d = b.position.clone().sub(hd).normalize(); b.quaternion.setFromUnitVectors(V3(1, 0, 0), d); }); }
    if (id === 's042') { BAY.shutter.rotation.x = -1.9 * eo((t - T_SHUT0) / .18); TOWEL.visible = t > 62.62; if (TOWEL.visible) { const hl = handW(YT, 'L'), hr = handW(YT, 'R'), u = sat((t - 62.62) / .25); TOWEL.position.copy(hl.lerp(hr, .5)).add(V3(0, -.06, -.12)).lerp(V3(13.0, 11.96, 1.78), u); TOWEL.rotation.set(PI / 2, 0, 0); } } else BAY.shutter.rotation.x = 0;
    if (['s047', 's049', 's050', 's052'].includes(id)) {
      LINE.cloths.forEach((c, i) => { c.rotation.set(PI / 2 + .15 * Math.sin(t * 2.1 + i) + (id === 's047' && t > T_GUST ? .5 * Math.exp(-(t - T_GUST) * 1.2) * Math.sin(t * 9 + i) : 0), 0, 0); });
      const ta = id === 's049' ? (t < 72.6 ? T_FREEZE : t < 72.67 ? T_FREEZE - .066 : Math.min(T_WRAP - .02, T_FREEZE - .066 + (t - 72.67) * .25)) : t;
      if (['s047', 's049'].includes(id)) { BASKET.visible = true; BASKET.position.copy(handW(YT, 'L').lerp(handW(YT, 'R'), .5)).add(V3(0, 0, -.12)); if (ta < T_TURN) BASKET.position.set(18.15, 4.75, .1); }
      if (['s047', 's049'].includes(id)) { const ap0 = apronAt(ta, id); APRON.visible = ap0.free; WRAP.visible = ap0.wrap; if (ap0.free) { APRON.position.copy(ap0.p); APRON.quaternion.copy(ap0.q); flutter(ap0.k, t); } }
      if (WRAP.visible) { const hd = kO(KR).head; hd.updateWorldMatrix(true, false); WRAP.position.copy(hd.getWorldPosition(V3())); WRAP.quaternion.copy(hd.getWorldQuaternion(QW)); WRAP.rotateZ(.15 * Math.sin(t * 7)); }
      if (id === 's050' && t < 73.85) { WRAP.visible = true; const hd = kO(KR).head; WRAP.position.copy(hd.getWorldPosition(V3())).add(V3(0, 0, -.2 * eo((t - 73.6) / .25))); WRAP.quaternion.copy(hd.getWorldQuaternion(QW)); }
      if (id === 's052' || (id === 's050' && t >= 73.85)) { const l = handW(KR, 'L'), r = handW(KR, 'R'); APRON.visible = true; APRON.position.copy(l.clone().lerp(r, .5)).add(V3(0, 0, -.33)); const side = r.clone().sub(l).normalize(); APRON.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, ZV, side.clone().cross(ZV))); flutter(.15, t); } }
  }
  // ---- camera
  let [p, q, lens, dof] = camAt(S, t);
  if (id === 's019' && t > T_BONK && t < T_BONK + .4) { const a = t - T_BONK, k = Math.exp(-a * 9); p = p.clone().add(V3(Math.sin(a * 97) * .06 * k, 0, Math.sin(a * 71 + 1) * .05 * k)); }
  if (id === 's032' && t > T_SLAP && t < T_SLAP + .25) { const a = t - T_SLAP, k = Math.exp(-a * 14); p = p.clone().add(V3(Math.sin(a * 97) * .02 * k, 0, Math.sin(a * 71) * .015 * k)); }
  if (id === 's064' && t > T_FLASH && t < T_FLASH + .3) { const a = t - T_FLASH; p = p.clone().add(V3(0, 0, .01 * Math.sin(a * 80) * Math.exp(-a * 8))); }
  cam.near = setN === 'fall' ? .05 : .03; cam.far = setN === 'fall' ? 4000 : setN === 'yard' ? 600 : 200; cam.updateProjectionMatrix();
  look(p, q, lens);
  if (setN === 'fall') { WP.live(t); if (id === 's012') WP.dragonfly(t - 14.68 + .2, kHead(KW).add(V3(0, 0, R_HEAD)), 1.0); else WP.dragonfly(0, null); }
  grade(t, 0, dof || null);
  // ================================================================ 2D layer
  const KA = pl.KR ? KR : pl.KW ? KW : pl.KN ? KN : null, kh = KA ? kHead(KA) : null;
  const tagTxt = n => 'VOW \u00b7 DAY ' + n;
  const TAGS = { s001: 2, s004: 2, s005: 7, s008: 7, s009: 8, s011: 9, s013: 9, s022: 1, s024: 1, s026: 1, s028: 1, s035: 0, s037: 0, s040: 2, s042: 2, s043: 1, s050: 0, s052: 0, s053: 3, s060: 3, s066: 4 };
  const NAME = { s022: 0, s024: 0, s026: 0, s035: 1, s037: 1, s050: 1, s052: 2 };
  if (KA && kh && id in TAGS && !(id === 's042' && t < T_REV)) {
    let n = TAGS[id], spin = 0; const knock = id === 's013' ? 17.2 : id === 's042' ? T_STARE + .05 : id === 's066' ? 95.55 : id === 's060' ? T_BLESS + .05 : null;
    if (knock !== null && t >= knock) { n = 0; spin = (t - knock) / .6; }
    const [tx, ty, ts] = pill(kh, tagTxt(n), t, spin, .2, id === 's001' ? .22 : .32);
    if (id in NAME) { let txt = NICKS[NAME[id]]; const o = {}; if (id === 's022') { if (t < T_NICK) txt = null; else o.pop = ST.pop(t - T_NICK); }
      if (id === 's050' && t > 74.6) o.flip = true; if (id === 's052' && t < 76.75) o.flip = true; if (id === 's052' && t >= 76.75) o.pop = t < 76.85 ? 1.08 : 1;
      if (txt) nickTag(tx, ty - 46 * PXS * ts, ts, txt, t, o); } }
  if (id === 's009' && kh) { const [x, y, r] = headPx(kh.clone().add(V3(0, 0, -.4))); glowAura(x, y, r * 6, .75 + .1 * Math.sin(t * 3)); }
  if (id === 's011') { ST.odometer(w * .8, h * .17, 6, sat((t - 12.75) / 1.3), .7); g.save(); g.font = `900 ${30 * PXS}px "ST Display", "Arial Black", sans-serif`; g.fillStyle = '#c9a8ff'; g.strokeStyle = '#1a0d33'; g.lineWidth = 6 * PXS; g.textAlign = 'left'; g.globalAlpha = sat((t - 13.0) / .2); g.strokeText('HOURS', w * .8 + 40 * PXS, h * .17 + 12 * PXS); g.fillText('HOURS', w * .8 + 40 * PXS, h * .17 + 12 * PXS); g.restore(); }
  if (id === 's004') { const outN = FLAMES.filter((F, i) => t >= candleOut(i)).length; ST.odometer(w * .84, h * .16, 30, outN / 30, .7);
    FLAMES.forEach((F, i) => { const a = t - candleOut(i); if (a > 0) { const pw = F.g.localToWorld(V3(0, 0, F.top)), sp = S2(pw); if (sp[2] < 1) smoke(sp[0], sp[1], a, Math.min(2.2, 1.2 / Math.max(.3, cam.position.distanceTo(pw))) * 1.4, i); } }); }
  if (id === 's005' && t > T_FLICK) { const a = S2(PEBBLE.position), b = S2(pebAt(Math.max(T_FLICK, t - .08))); g.save(); g.strokeStyle = 'rgba(30,24,20,.7)'; g.lineWidth = 2 * PXS; for (const o of [-4, 0, 4]) { g.beginPath(); g.moveTo(a[0] + o * PXS, a[1] + o * PXS); g.lineTo(b[0] + o * PXS, b[1] + o * PXS); g.stroke(); } g.restore(); }
  if (id === 's007' && win(t, T_CATCH - .1, T_CATCH + .2)) { const c = S2(PEB.catchW); ST.speedLines(c[0], c[1], t - T_CATCH + .1, 1, 'radial', { col: 'rgba(20,16,12,.75)', r0: 60 * PXS, n: 12 }); }
  if (id === 's007' && win(t, T_CATCH, T_CATCH + .5)) { const c = S2(PEB.catchW); ST.star(c[0] + 14 * PXS, c[1] - 12 * PXS, 16 * PXS * Math.sin(PI * sat((t - T_CATCH) / .5)), '#ffffff', 8 * PXS); }
  if (id === 's018') { kcheeks(KW, .9 + .15 * Math.sin(t * 7)); const [x, y, r] = headPx(kHead(KW)); ST.sweatDrop(x + r * .95, y - r * .15, Math.max(.5, r / 120), t - 25.2, 40 * PXS); }
  if (id === 's037') kcheeks(KR, .95);
  if (id === 's030') { const [x, y, r] = headPx(yHead(YP)); angerVein(x + r * .55, y - r * .75, Math.max(.5, r / 110), t - 46.0); }
  if (id === 's016' && t > 21.2) { const [x, y, r] = headPx(yHead(YT)); angerVein(x + r * .6, y - r * .75, Math.max(.6, r / 40), t - 21.2); }
  if (id === 's017') { const [x, y, r] = headPx(yHead(YT)); angerVein(x + r * .55, y - r * .75, Math.max(.5, r / 110), t - 22.15); }
  if (id === 's019' && t < T_BONK) { const [x, y, r] = headPx(yHead(YT)); angerVein(x + r * .6, y - r * .8, Math.max(.5, r / 40), t - 27.2); }
  if (id === 's032' && t > 47.4 && t < T_SLAP) { const [x, y, r] = headPx(yHead(YP)); angerVein(x + r * .6, y - r * .8, Math.max(.6, r / 50), t - 47.4); }
  if (['s044', 's046'].includes(id) && kh) { const t0 = id === 's044' ? 65.65 : 67.6; if (t > t0) { const [x, y, r] = headPx(kh); ST.sweatDrop(x + r * .9, y - r * .2, Math.max(.6, r / 60), t - t0, 30 * PXS); } }
  if (id === 's058' && kh) { const [x, y, r] = headPx(kh); ST.sweatDrop(x + r * .9, y - r * .2, Math.max(.6, r / 60), t - 84.5, 30 * PXS); }
  if (id === 's066') { kcheeks(KN, 1.1); const hd = kO(KN).head, hw = (a, b) => hd.localToWorld(proj(a, b, .01).clone()); const pL = S2(hw(R_HEAD * .97, 0)), pR = S2(hw(-R_HEAD * .97, 0)); const [aE, bE] = pL[0] < pR[0] ? [pL, pR] : [pR, pL]; ST.steamEars([aE[0], aE[1]], [bE[0], bE[1]], 1.0, t - 95.1, 1); }
  if (id === 's064' && t > T_CATCH64 + .1) kcheeks(KN, .9);
  if (['s057', 's059'].includes(id) && kh) { const [x, y, r] = headPx(kh); bwCrack(x, y, r * 1.35, t - (id === 's057' ? 83.0 : 86.7), id === 's057' ? 3 : 5); }
  if (id === 's019') { const hd = kHead(KW); if (win(t, T_BONK - .07, T_BONK)) { const c = S2(hd); ST.speedLines(c[0], c[1], t - T_BONK + .07, 1, 'radial'); }
    if (win(t, T_BONK, T_BONK + .066)) { const c = S2(hd); ST.impactFrame(c[0], c[1], true, Math.floor(t * 15)); }
    if (win(t, T_FLY0, T_FLY0 + .5)) { const c = S2(hd); ST.speedLines(c[0], c[1], t - T_FLY0, .6, 'radial', { col: 'rgba(255,255,255,.7)', r0: 40 * PXS, n: 10 }); }
    if (t > 29.2) { const sp = S2(LAND.clone().add(V3(0, 0, 9))); twinkle(sp[0], Math.max(50 * PXS, sp[1]), t - 29.2, 1); } }
  if (id === 's021' && t > 31.25) { const sp = S2(LAND.clone().add(V3(0, 0, .12 + .03 * Math.sin(t * 3)))); const k = eo((t - 31.25) / .35); ST.pillTag(sp[0], sp[1] + 40 * PXS * (1 - k), .8, tagTxt(0), 0, t, { alpha: k }); }
  if (id === 's032') { if (win(t, T_SLAP - .066, T_SLAP)) ST.speedLines(w * .5, h * .42, t - T_SLAP + .066, 1, 'radial');
    if (win(t, T_SLAP, T_SLAP + .1)) { const c = S2(kO(KR).head.getWorldPosition(V3())); ST.impactFrame(c[0], c[1], true, Math.floor(t * 15)); }
    if (t > T_SLAP + .1 && t < T_HOLE + .05) { const c = S2(kO(KR).head.localToWorld(proj(.105, -.05, .012).clone())); ST.handprint(c[0], c[1], .8, t - T_SLAP, .3, { life: 1 }); }
    if (t > 48.56) { const k = sat((t - 48.56) / .12) * (1 - sat((t - 48.86) / .1)); ST.speedLines(w * .5, h * .5, t - 48.56, k, 'h', { col: 'rgba(250,246,236,.85)', n: 30 }); twinkle(w * .2, h * .16, t - 48.66, 1); }
    if (t < 48.5 && kh) pill(kh, tagTxt(t > T_SLAP ? 0 : 1), t, t > T_SLAP ? (t - T_SLAP) / .6 : 0); }
  if (id === 's033' && kh) { const [x, y, r] = headPx(kh); bumpBirds(x - r * .1, y - r * .85, Math.max(.6, r / 34), t - 48.96); }
  if (id === 's034') { const c = S2(kO(KR).head.localToWorld(proj(-.105, -.05, .012).clone())), [, , r] = headPx(kh); g.save(); g.globalAlpha = 1 - sat((t - 49.6) / 3.2); ST.handprint(c[0], c[1], r / 85, 2.0, -.4, { life: 10 }); g.restore(); }
  if (id === 's042' && t < T_REV) vignetteBino();
  if (id === 's042' && t >= T_REV && t < T_REV + .07) { g.save(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(0, 0, w, h); g.restore(); }
  if (id === 's045' && win(t, T_SLIP, T_SLIP + .4)) ST.speedLines(w * .5, h * .55, t - T_SLIP, 1, 'h', { col: 'rgba(30,26,22,.55)', n: 18 });
  if (id === 's047' && win(t, T_GUST - .1, T_GUST + 1.2)) { const r = rng(9301); g.save(); for (let i = 0; i < 26; i++) { const ph = ((t - T_GUST) * (1.2 + r()) + r()) % 1, x = w * (1.1 - ph * 1.3), y = h * (.25 + r() * .5) + Math.sin(ph * 9 + i) * 20 * PXS, s = (8 + r() * 10) * PXS; g.fillStyle = ['#d8462a', '#e86a2a', '#f0a040'][i % 3]; g.beginPath(); g.ellipse(x, y, s, s * .5, ph * 9 + i, 0, 7); g.fill(); } g.restore(); }
  if (id === 's049') { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.55)'; g.fillRect(0, 0, w, h); g.restore();
    const pts = []; for (let i = 0; i <= 24; i++) { const a = apronAt(T_GUST + (T_WRAP - T_GUST) * i / 24.5, 's047'); pts.push(S2(a.p)); } chalkArrow(pts, sat((t - 72.0) / .5));
    const l = S2(handW(KR, 'L')), r = S2(handW(KR, 'R')); if (t > 72.35) chalkCircle((l[0] + r[0]) / 2, (l[1] + r[1]) / 2, 70 * PXS, sat((t - 72.35) / .3)); if (t > 72.6) ST.chalkWrite('CATCH', (l[0] + r[0]) / 2 + 40 * PXS, (l[1] + r[1]) / 2 + 120 * PXS, 46 * PXS, sat((t - 72.6) / .5));
    if (win(t, 72.6, 72.68)) { g.save(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 0, w, h); g.restore(); } }
  if (id === 's050' && t > 74.4) { for (const s of ['L', 'R']) { const c = S2(handW(KR, s)); g.save(); g.strokeStyle = 'rgba(20,16,12,.7)'; g.lineWidth = 2 * PXS; for (const sd of [-1, 1]) { g.beginPath(); g.arc(c[0], c[1], 22 * PXS, sd > 0 ? -.6 : PI - .6, sd > 0 ? .6 : PI + .6); g.stroke(); } g.restore(); } }
  if (setN === 'night') { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(70,82,140,1)'; g.globalAlpha = .62; g.fillRect(0, 0, w, h); g.restore(); rain(t, id === 's066' ? .5 : 1); if (id === 's064') lightning(win(t, T_FLASH, T_FLASH + .067) ? 1 : win(t, T_FLASH + .1, T_FLASH + .133) ? .5 : 0);
    if (id === 's064' && win(t, T_LEAP, T_CATCH64)) { const c = S2(yHead(YP)); ST.speedLines(c[0], c[1], t - T_LEAP, 1, 'radial', { col: 'rgba(240,240,255,.6)', r0: 60 * PXS, n: 10 }); } }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
