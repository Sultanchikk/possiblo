// monk_c03: chunk 3 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c03.yml, 50.1 s): the ramen shop and the
// group-date plan, the café "study group", the three escapes, the tally of 47, the Tuesday crossing. Helper 1 (Opus). Voice clock:
// scenes/data/sync_monk_crush_c03.js. Like c02 the cuts follow the VOICE (the table's prelaps), each picture lands on its sentence and key word.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | planted | key pose | lens | next match)
//  s001a  0.00- 2.10 back door bangs open, Haru + Ben lean in, Haru steps in phone-first | the friends | Kirito turns to the door | friends L, Kirito R | Kirito's feet (pivot) | phone up | 24 mm | the phone
//  s001b  2.10- 3.76 side two-shot: the phone at Kirito's nose, banner "GROUP DATE · FRIDAY · 3 vs 3" | the date | phone -> nose | Haru L | both | phone at nose | 30 mm | his face
//  s003   3.76- 5.88 close: bowl + brush raised like a shield (lip-sync), Haru's finger pushes the bowl down | refusal | to Haru (L) | — | Kirito | shield | 40 mm | the push
//  s004   5.88- 7.92 close: Ben ducks under the frame, holds up the Santa-hat photo (tinsel twinkle) | Christmas | to Kirito (R) | Ben L | Ben | phone up | 40 mm | the phone
//  s005   7.92-11.02 the shift board KIRITO x7, slow pull out to the whole shop; the chef taps it twice ("never"), shrugs ("evening") | his plan | chef -> board | — | chef | tap, shrug | 30 -> 22 mm | the tower
//  s006  11.02-13.56 crane up the bowl tower to the ceiling; purple odometer 0 -> 11,000 locks on "thousand" | 11,000 | up | — | — | — | 28 mm crane | a single bowl
//  s007  13.56-15.66 close: a clean bowl at eye level like a date across a table; one drip; he nods, sets it down | no number | into the bowl | — | Kirito | bowl up | 35 mm | Haru
//  s008  15.66-17.41 Haru in the doorway points the phone like an accusing finger, sighs on "problem"; Ben nods | the problem | to lens (Kirito) | friends L | both | point | 32 mm | Kirito
//  s009  17.41-19.16 Kirito sets the bowl on the tower top: click on "plan", tiny proud smile; Ben's sweat drop in the soft background | the plan | up | Ben L | Kirito | reach | 32 mm | the round clock
//  s010  19.16-20.56 café wide from the back corner: door bell, Haru shoves Kirito (books in his arms) in, the girls wave | Friday | door L | enters R | — | stumble | 22 mm | the phone
//  s011a 20.56-21.50 insert: Haru's text "STUDY GROUP · FRI 7PM · bring books" pops on the phone (Kirito soft behind) | the lie | — | — | — | — | 30 mm | the door
//  s011b 21.50-22.15 (time back) Kirito outside the café door, upright and eager, books hugged | eager | to the door | — | Kirito | hug | 30 mm | reverse
//  s012  22.15-24.58 reverse on the table of six: girls wave, the books slide out one by one, thud x3 ("books") | no books | Kirito -> girls | Kirito fg R | Kirito | o-mouth | 24 mm | the menu
//  s013  24.58-26.70 locked-off time-lapse: everyone smears in fast motion (ghost frame), clock spins 2 h, window to night; he does not move | 2 hours | — | — | all | shield | 26 mm | over the shoulder
//  s014  26.70-28.47 insert over the shoulder: the menu, 9 items with pencil tallies; his finger traces down to WATER ("nine") | 9 items | down | — | — | point | 35 mm | the water glass
//  s015  28.47-31.75 two-shot: the water glass, the finger still on WATER; Haru flat (lip-sync), the girls' shared sweat drop ("pointing") | water | Haru -> Kirito | Kirito L, Haru R | — | point | 30 mm | panels
//  s016  31.75-32.90 three panels slide in (swooshes): bus stop tap -> sprint (speed lines, dust ghost); class wave -> dive behind the machine; glove handed back eyes shut | 3 escapes | — | all exit R->L / R | — | — | 24-26 mm | panel 1
//  s017  32.90-34.03 panel one snaps full: his dust ghost hangs, blows apart; she taps her bare wrist, shrugs, phone ("time") | the time | to the ghost | — | girl | wrist | 40 mm | whip
//  s018  34.03-35.69 the classmate keeps waving at the machine; only his sneakers poke out; a can thunks ("hi") | hi | to the machine | — | girl | wave | 30 mm | whip
//  s019  35.69-37.73 the glove girl "thank you" to his back; eyes shut he walks into the lamp post: 2-frame strike, 3-frame hit-stop, impact frame, shake, gong wobble, stars; walks on | thank you | — | walks L->R | Kirito | bonk | 24 mm | whip to the wall
//  s020  37.73-39.55 insert: the tally counts up mark by mark, his chalk adds the last mark, odometer locks 47 ("Forty-seven") | 47 | — | — | — | chalk | 35 mm | pan right
//  s022  39.55-41.19 pan right: "TALKS" and one lonely "0", a pigeon pecks at it | 0 | — | — | — | — | 35 mm | Kirito
//  s023  41.19-43.28 at the shelter glass; for 6 frames on "disaster" his reflection is his father in shades, hands on his face | father | into the glass | — | Kirito | stare | 35 mm | turn
//  s024  43.28-45.15 close: he underlines the 47 ("perfect"), dusts his hands (chalk puff), stands up straight, proud | record | to the wall | — | Kirito | upright | 45 mm | crane up
//  s025a 45.15-46.25 crane up over the wet rooftops of the crossing in the rain | a new day | — | — | — | — | 28 mm | the board
//  s025b 46.25-47.15 the corner chalk board "TUESDAY SPECIAL" ("Tuesday", music turns) | Tuesday | — | — | — | — | 35 mm | the crowd
//  s025c 47.15-50.10 the camera drops into black umbrellas and tracks one yellow raincoat fast against the flow, phone glow, face away | her | down at the phone | she L->R, crowd R->L | her | walk | 30 mm | c04_s001
// Plan (docs/MODULE_RULES.md §2, scene only, no engine module changed): a) pose-to-pose keys on the chunk clock with io / out / back / snap eases
//   (sprints and the bonk on snaps; holds keep the rig's breath); walk / run keys put one key per foot contact (feet rotate with the body yaw, so a
//   foot never slides); b) only this scene's actors and props (props follow the hand bones' world transforms each frame); c) every state is a pure
//   function of t (the hit-stop is a time warp, the ghost frame re-renders t - 1/30), so stills and parallel ranges agree; contacts are declared
//   per beat via SceneCollision.beat; the two-panel / ghost composites draw g from full renders.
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
//#include characters/chef.js
//#include characters/commuter.js
//#include characters/friends417_kit.js
//#include characters/haru.js
//#include characters/ben.js
//#include characters/yuna.js
//#include characters/yuna_city.js
//#include characters/girl417_kit.js
//#include characters/cafe_girl.js
//#include characters/girl_busstop.js
//#include characters/girl_class.js
//#include characters/girl_glove.js
//#include characters/pigeon417.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/ramen_shop.js
//#include sets/cafe_groupdate.js
//#include sets/bus_stop.js
//#include src/interiors/Rooms.js
//#include sets/classroom_hall.js
//#include sets/street_lamp.js
//#include src/vehicles/Fleet.js
//#include sets/city_crossing.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c03.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1; cam.far = 400;
const SYNC = SYNC_MONK_CRUSH_C03, DUR = 50.1, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {});
const LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LKi = LIP('kirito'), LHa = LIP('haru'), LBe = LIP('ben');
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const openOf = (L, t) => ({ CLOSED: 0, HALF_OPEN: .5, OPEN_WIDE: 1, EMOTION_ALT: 1 })[L.stateAt(t)] || 0;
// ---------------------------------------------------------------- sets
const RS = buildRamenShop(), CF = buildCafeGroupdate(), BS = buildBusStop(), CH = buildClassroomHall(), SL = buildStreetLamp(), CC = buildCityCrossing();
const BS_AD = [], BS_ADL = []; BS.root.traverse(m => { const im = m.material && m.material.map && m.material.map.image; if (m.isMesh && m.material.isMeshBasicMaterial && im && im.width === 512 && im.height === 860) BS_AD.push(m); if (m.isPointLight && Math.abs(m.distance - 3.2) < 1e-3) BS_ADL.push(m); });
const RS_SPR = []; RS.root.traverse(m => { if (m.isSprite) RS_SPR.push(m); });
const SETS = { rs: RS, cf: CF, bs: BS, ch: CH, sl: SL, cc: CC };
const showSet = (s, v) => { if (s.show) s.show(v); else s.root.visible = v; };
// the ramen shop's back door: the set's leaf is fixed open, so this scene hides it and hangs its own leaf that swings (hinge at the far jamb)
RS.root.traverse(m => { const p = m.geometry && m.geometry.parameters; if (m.isMesh && p && Math.abs(p.width - .05) < 1e-4 && Math.abs(p.height - .9) < 1e-4 && Math.abs(p.depth - 2.05) < 1e-4) m.visible = false; });
const DOOR = new THREE.Group(); DOOR.position.set(.03, 2.1, 0); RS.root.add(DOOR);
{ const dm = cel417('#3e5468', '#121c26', '#283a4a', .3); const leaf = M(new THREE.BoxGeometry(.05, .9, 2.04), dm, .005); leaf.position.set(0, -.45, 1.02); DOOR.add(leaf);
  const kick = M(new THREE.BoxGeometry(.056, .86, .2), cel417('#9aa2aa', '#3a4048', null, .8), .003); kick.position.set(0, -.45, .12); DOOR.add(kick);
  const knob = M(new THREE.SphereGeometry(.03, 10, 8), cel417('#d8c070', '#6a5020', null, 1.2), .002); knob.position.set(.05, -.8, 1.0); DOOR.add(knob);
  const win2 = new THREE.Mesh(new THREE.PlaneGeometry(.5, .35), cel417('#8ab0d0', '#2a4a6a', null, .5)); win2.position.set(.03, -.45, 1.6); win2.rotation.set(PI / 2, 0, PI / 2); DOOR.add(win2); }
const doorAng = t => { const a = t - .08; if (a < 0) return 0; return -2.1 * (1 - Math.exp(-a * 9) * Math.cos(a * 11)) * Math.min(1, a / .05); };   // flung open, bounces off the stop
// the shift board (prop of this scene): Monday to Sunday, every evening KIRITO
const boardT = texCanvas(640, 800, (c, W, H) => { c.fillStyle = '#f6f6f2'; c.fillRect(0, 0, W, H); const r = rng(3301);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(120,130,150,${.03 + r() * .04})`; c.fillRect(r() * W, r() * H, 40 + r() * 120, 6 + r() * 20); }
  c.fillStyle = '#c0282a'; c.font = 'bold 64px sans-serif'; c.textAlign = 'center'; c.fillText('EVENING SHIFTS', W / 2, 78); c.fillRect(70, 96, W - 140, 6);
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => { const y = 170 + i * 88; c.save(); c.translate(0, y); c.rotate((r() - .5) * .03);
    c.fillStyle = '#1a2a6a'; c.font = 'bold 54px sans-serif'; c.textAlign = 'left'; c.fillText(d, 52, 0); c.fillStyle = '#16181e'; c.font = 'bold 66px sans-serif'; c.fillText('KIRITO', 250, 4); c.restore();
    c.strokeStyle = 'rgba(30,40,90,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, y + 26); c.lineTo(W - 40, y + 26); c.stroke(); });
  c.strokeStyle = '#c0282a'; c.lineWidth = 7; c.beginPath(); c.ellipse(420, 170 + 4 * 88 - 18, 175, 52, -.03, 0, PI * 2); c.stroke(); });
const BOARD = new THREE.Group(); RS.root.add(BOARD); BOARD.position.set(2.78, 3.36, 1.52);
{ const pl = new THREE.Mesh(new THREE.PlaneGeometry(.62, .78), cel417('#ffffff', '#b8b8c0', null, 0, boardT)); pl.rotation.x = PI / 2; pl.position.y = -.012; BOARD.add(pl);
  const fr = cel417('#c8ccd2', '#5a5e66', null, .9); for (const [x, z, ww, hh] of [[0, .4, .66, .025], [0, -.4, .66, .025], [-.32, 0, .025, .82], [.32, 0, .025, .82]]) { const b = M(new THREE.BoxGeometry(ww, .03, hh), fr, .003); b.position.set(x, .005, z); BOARD.add(b); }
  const tray = M(new THREE.BoxGeometry(.5, .06, .02), fr, .003); tray.position.set(0, -.03, -.42); BOARD.add(tray);
  for (const [x, cc] of [[-.12, '#c0282a'], [.05, '#1a2a6a']]) { const mk = M(new THREE.CylinderGeometry(.009, .009, .12, 8).rotateZ(PI / 2), cel417(cc, '#200808', null, .5), .002); mk.position.set(x, -.05, -.4); BOARD.add(mk); } }
// bowls: white, blue rim band; the bowl tower (floor to 1.8 m) beside the sink
const bowlT = texCanvas(64, 256, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a5ab0'; c.fillRect(0, H * .08, W, H * .07); c.fillRect(0, H * .19, W, H * .02); });
const bowlGeo = new THREE.LatheGeometry([[0, 0], [.035, 0], [.036, .008], [.05, .012], [.072, .045], [.084, .074], [.086, .08], [.08, .08], [.068, .05], [.045, .02], [0, .018]].map(([a, b]) => new THREE.Vector2(a, b)), 24).rotateX(PI / 2);
const bowlM = cel417('#f6f4ee', '#a9b2c0', '#d6dbe2', .6, bowlT); bowlM.side = THREE.DoubleSide;
const makeBowl = () => M(bowlGeo, bowlM, .0025);
const TOWER = new THREE.Group(); RS.root.add(TOWER); TOWER.position.set(1.02, 3.08, 0); const TB = [];
{ const r = rng(3302); const ped = M(new THREE.BoxGeometry(.24, .24, .06), cel417('#6a4a32', '#2a1a10', null, .2), .003); ped.position.z = .03; TOWER.add(ped);
  for (let i = 0; i < 44; i++) { const b = makeBowl(); b.position.set((r() - .5) * .012, (r() - .5) * .012, .06 + i * .04); b.rotation.z = r() * 6; TOWER.add(b); TB.push(b); } }
const TOWER_TOP = V3(1.02, 3.08, .06 + 44 * .04);
const HB = makeBowl(); scene.add(HB);   // the bowl in Kirito's hands
const BRUSH = new THREE.Group(); scene.add(BRUSH); { const hnd = M(new RoundedBoxGeometry(.16, .035, .03, 2, .01), cel417('#c89050', '#5a3410', null, .5), .003); BRUSH.add(hnd);
  for (let i = 0; i < 14; i++) { const br = new THREE.Mesh(new THREE.BoxGeometry(.006, .03, .006), cel417('#f0e0a0', '#8a7a40')); br.position.set(-.065 + i * .01, .028, 0); BRUSH.add(br); } }
const DRIP = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), cel417('#cfe6ff', '#6a8ab0', null, 1)); scene.add(DRIP);
// textbooks (s010-s012), chalk (s020, s024), the menu is the café's
const BOOKS = [['#c8402a', '#f2e8d0'], ['#2a5a9a', '#f2e8d0'], ['#3a8a4a', '#f2e8d0']].map(([cv0, pg], i) => { const g0 = new THREE.Group(); scene.add(g0);
  const cvr = M(new THREE.BoxGeometry(.25, .18, .045), cel417(cv0, hex(cv0).multiplyScalar(.35).getStyle(), null, .4), .003); g0.add(cvr);
  const pages = new THREE.Mesh(new THREE.BoxGeometry(.235, .17, .047), cel417(pg, '#9a9070')); pages.position.x = .01; g0.add(pages); return g0; });
const CHALK = M(new THREE.CylinderGeometry(.007, .007, .07, 8).rotateZ(PI / 2), cel417('#f4f2ec', '#a8a49a'), .002); scene.add(CHALK);
// the TUESDAY SPECIAL A-board on the crossing's south-east corner (s025b)
const tuesT = texCanvas(512, 640, (c, W, H) => { c.fillStyle = '#1e2a26'; c.fillRect(0, 0, W, H); const r = rng(3303); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(r() * W, r() * H, 3, 3); }
  MCK.chalkText(c, 'TUESDAY', 36, 70, 76, rng(3304), .95, 9); MCK.chalkText(c, 'SPECIAL', 40, 200, 76, rng(3305), .95, 10, '255,220,120');
  MCK.chalkText(c, 'MISO RAMEN', 60, 380, 52, rng(3306), .85, 6); MCK.chalkText(c, '680', 180, 470, 70, rng(3307), .9, 8, '255,170,170'); });
const ABOARD = new THREE.Group(); CC.group ? CC.group.add(ABOARD) : scene.add(ABOARD); ABOARD.position.set(6.6, -10.3, .15);
{ const wood = cel417('#8a5a32', '#3a2010', null, .3), face = cel417('#ffffff', '#606a66', null, 0, tuesT);
  for (const sd of [-1, 1]) { const g0 = new THREE.Group(); g0.rotation.x = sd * .1; ABOARD.add(g0); const fr = M(new THREE.BoxGeometry(.66, .03, .86), wood, .004); fr.position.set(0, sd * .1, .46); g0.add(fr);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(.56, .72), face); pl.position.set(0, sd * .1 + sd * .035, .48); pl.rotation.x = sd > 0 ? -PI / 2 : PI / 2; if (sd > 0) pl.rotation.z = PI; g0.add(pl); } }
// umbrellas for the crossing crowd
function umbrella(seed) { const g0 = new THREE.Group(); scene.add(g0); const r = rng(seed); const blk = cel417(r() < .85 ? '#16171c' : '#2a2a40', '#050508', '#0e0e14', .6);
  const can = M(new THREE.SphereGeometry(.52, 16, 5, 0, PI * 2, 0, 1.0).rotateX(PI / 2), blk, .004); can.scale.z = .55; can.position.z = .78; can.material.side = THREE.DoubleSide; g0.add(can);
  const pole = M(new THREE.CylinderGeometry(.008, .008, .95, 6).rotateX(PI / 2), cel417('#6a6a70', '#202024', null, 1), .002); pole.position.z = .45; g0.add(pole);
  const tip = M(new THREE.SphereGeometry(.015, 6, 4), blk, .002); tip.position.z = 1.07; g0.add(tip); return g0; }
// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const rot2 = (a, v) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
// a standing pose turned by yaw a (relative to home) with the feet turned too (planted), hips at [x, y] of the home frame
const KT = (a, e = {}, x = 0, y = 0, base = KP) => { const f = (v) => { const r = rot2(a, v); return [r[0] + x, r[1] + y]; }; const c = Math.cos(a), s = Math.sin(a);
  return base({ yaw: a, LF: f([.085, .114]), RF: f([-.085, -.114]), hx: x * c + y * s, hy: y * c - x * s, ...e }); };
// run / walk keys along home-frame direction a from [x0, y0] (feet in the home frame: one key per contact)
function runA(t0, x0, y0, a, n, stride, dt, e = {}) { const K = [], c = Math.cos(a), s = Math.sin(a);
  for (let i = 0; i < n; i++) { const sd = i % 2 ? -1 : 1, d = (i + 1) * stride * .5, hx = x0 + c * d, hy = y0 + s * d, fd = d + stride * .3, fp = (lat) => [x0 + c * fd - s * lat, y0 + s * fd + c * lat];
    const prev = K.length ? K[K.length - 1][1] : null;
    K.push([t0 + (i + 1) * dt, KP({ yaw: a, hx: hx * c + hy * s, hy: hy * c - hx * s, hz: .8, lean: .42, hp: -.14, twist: -sd * .3, roll: sd * .05, stepH: .22, idle: 0,
      LF: sd > 0 ? fp(.09) : prev ? prev.LF : fp(.09), RF: sd < 0 ? fp(-.09) : prev ? prev.RF : fp(-.09),
      LH: [.14 - sd * .36, .24, 1.02 - sd * .14], RH: [.14 + sd * .36, -.24, 1.02 + sd * .14], cL: .8, cR: .8, poleL: [-1, .3, -.3], poleR: [-1, -.3, -.3], ...e }), 'lin']); }
  return K; }
function walkA(t0, x0, y0, a, n, step, dt, e = {}, base = KP, sw = .17) { const K = [], c = Math.cos(a), s = Math.sin(a); let fl = null, fr = null;
  const fp = (d, lat) => [x0 + c * d - s * lat, y0 + s * d + c * lat];
  fl = fp(.085, .1); fr = fp(-.085, -.1);
  for (let i = 0; i < n; i++) { const sd = i % 2 ? -1 : 1, last = i === n - 1, d = (i + 1) * step, hx = x0 + c * d, hy = y0 + s * d;
    if (sd > 0) fl = fp(last ? d + .085 : d + step * .5, .1); else fr = fp(last ? d - .085 : d + step * .5, -.1);
    K.push([t0 + (i + 1) * dt, base({ yaw: a, hx: hx * c + hy * s, hy: hy * c - hx * s, hz: last ? .915 : .895, roll: last ? 0 : sd * .028, lean: last ? 0 : .06, twist: last ? 0 : -sd * .15, stepH: .085,
      LF: fl.slice(), RF: fr.slice(), LH: [.06 - sd * sw, .22, .75], RH: [.06 + sd * sw, -.22, .75], ...e }), last ? 'out' : 'lin']); }
  return K; }
// world point -> rig-local hand target [x, y, z, weight] for an actor whose root is at `rp` (scale s)
const wt = (rp, p, wgt = 1, s = 1) => [(p.x - rp.x) / s, (p.y - rp.y) / s, (p.z - rp.z) / s, wgt];
// Kirito: KA apron (ramen shop), KH hoodie (café, bus stop), KC hoodie (class panel), KL hoodie (street lamp)
const blinkAt = (t, seed) => { const T = 2.6 + 1.7 * hsh(seed), ph = ((t + seed * .37) % T + T) % T; return ph < .1; };
const smile = { look: { mouth: 'curve', mc: .016, mw: .026 } };
const KAface = t => { const sp = LKi.paramsAt(t), op = blinkAt(t, 1) ? 0 : 1;
  if (win(t, 3.76, 5.88)) return { state: 'serious', open: 1, gaze: .25, gazeY: 0, mouth: sp };
  if (win(t, 18.75, 19.16)) return { state: 'serious', open: op, ...smile, ...kiritoSaccade417(t, 3) };
  if (win(t, 13.56, 15.66)) return { state: 'serious', open: op, gaze: 0, gazeY: -.1 };
  if (win(t, 0.45, 2.1)) return { state: 'serious', open: op, gaze: -.35, gazeY: 0 };
  return { state: 'serious', open: op, ...kiritoSaccade417(t, 4) }; };
const KHface = t => { const op = blinkAt(t, 2) ? 0 : 1;
  if (win(t, 21.5, 22.15)) return { state: 'serious', open: 1, look: { mouth: 'curve', mc: .02, mw: .03, brow: [.09, -.01, .01] }, gaze: 0, gazeY: .1 };
  if (win(t, 22.15, 24.58)) return { state: 'surprised', open: 1, gaze: -.1, gazeY: 0 };
  if (win(t, 24.58, 31.75)) return { state: 'serious', open: win(t, 24.58, 26.7) ? 1 : op, gaze: 0, gazeY: win(t, 26.7, 28.47) ? -.25 : -.05 };
  if (win(t, 31.75, 32.9)) return t < 32.05 ? { state: 'serious', open: 1 } : { state: 'surprised', open: 1 };
  if (win(t, 44.95, DUR)) return { state: 'serious', open: op, ...smile };
  return { state: 'serious', open: op, ...kiritoSaccade417(t, 6) }; };
const KA = kiritoOutfit417('KA', KAface, { outfit: 'ramen_apron' });
const KH = kiritoOutfit417('KH', KHface, { outfit: 'hoodie' });
const KC = kiritoOutfit417('KC', t => (t > 32.15 ? { state: 'serious', open: 0 } : { state: 'surprised', open: 1 }), { outfit: 'hoodie' });
const KL = kiritoOutfit417('KL', t => (win(t, 36.75, 37.3) ? { state: 'surprised', open: 0, look: { mouth: 'o', mw: .014, mh: .02 } } : { state: 'serious', open: 0 }), { outfit: 'hoodie' });
const KOS = [KA, KH, KC, KL];
const placeKO = (K, x, y, yaw) => { K.root.position.set(x, y, 0); HOME[K.id][1] = yaw; };
// friends, girls, Yuna, chef, father, commuters
const HA = haru417('HA'), BE = ben417('BE');
const CG = [0, 1, 2].map(s => cafeGirl417('CG' + s, s));
const GB = girlBusstop417('GB'), GC = girlClass417('GC'), GG = girlGlove417('GG');
const YU = yunaCity417(yuna417('YU', { home: [V3(-4.8, -7.3, 0), 0] }), { notes: true, phone: true, watchMin: 12 });
const CHEF = chef417('CFc'), FA = father417('FA');
const COM = Array.from({ length: 16 }, (_, i) => commuter417('CM' + i, i + 20));
const UMB = COM.map((_, i) => umbrella(3400 + i));
const EKS = [CHEF, FA, ...COM];
const TKS = [HA, BE, ...CG, GB, GC, GG, YU];
const placeEK = (ch, x, y, yaw) => { HOME[ch.who] = [V3(x / ch.s, y / ch.s, 0), yaw]; };
const placeTK = (a, x, y, yaw, z = 0) => { a.root.position.set(x, y, z); HOME[a.id][1] = yaw; };
const PG = pigeon417({ perch: BS.anchors.pigeonLedge, exit: BS.anchors.pigeonLedge.clone().add(V3(-.6, 6, 4)), t0: Infinity, peck: 1.5, seed: 5 });
// faces of the EK cast
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: .014, brow: [.078, 0, .006], ...extra } });
CHEF.faceAt = t => t > 10.25 ? look2('curve', { mc: -.012, brow: [.078, .035, 0] }) : look2('line', { brow: [.078, -.02, .006] });
FA.faceAt = t => look2('o', { mw: .02, mh: .03, brow: [.078, .04, .012] });
COM.forEach((c, i) => c.faceAt = t => look2('line', { brow: [.078, -.01, .006] }));
// ---------------------------------------------------------------- blocking constants
const RK = V3(1.8, 2.72, 0);                                     // Kirito at the sink
const HA_DOOR = V3(.2, 1.42, 0), BE_DOOR = V3(-.12, 1.95, 0);     // friends in the back door
const HA_NEAR = V3(1.12, 2.5, 0);                                 // Haru at Kirito's nose (s001b-s003)
const KTURN = 1.75;                                               // Kirito's yaw (rel. to facing the sink) once he faces Haru
const CA = CF.anchors, SEAT = CA.seats;
const BA = BS.anchors, CHA = CH.anchors, SLA = SL.anchors;
const BUS_K = V3(1.12, 2.5, 0), CLS_K = V3(.05, .32, 0), LMP_K = V3(-.75, .72, 0);
const T_TAP = 31.98, T_SPIN = 32.06, T_DIVE = 32.14, T_BONK = 36.75, T_FA = 42.6;
// ---------------------------------------------------------------- keys: Kirito in the ramen shop (KA)
const SCR = (a, e = {}) => KP({ lean: .25, hp: .18, RH: [.4 + .05 * Math.cos(a), -.08 + .06 * Math.sin(a), .98], LH: [.38, .15, .95], cR: .7, cL: .5, ...e });
KEYS.KA = [];
for (let i = 0; i < 8; i++) KEYS.KA.push([i * .07, SCR(i * 1.4)]);
KEYS.KA.push([.62, SCR(0, { hyw: .5, hp: .1 }), 'snap'], [1.0, SCR(0, { hyw: 1.0, hp: .05, lean: .18 }), 'io'],
  [1.28, KT(.85, { hyw: .5, LH: [.25, .16, .9], RH: [.3, -.12, .95], cL: .5, cR: .6 }), 'out'], [1.5, KT(KTURN, { hyw: .1, LH: [.2, .16, .85], RH: [.22, -.14, .88], cL: .5, cR: .6 }), 'out'],
  [2.09, KT(KTURN, { hp: -.04, LH: [.2, .16, .85], RH: [.22, -.14, .88], cL: .5, cR: .6 })]);
// s001b / s003: deadpan at the phone, then the bowl + brush shield, the push
const SH0 = { LH: [.22, .14, .88], RH: [.24, -.15, .9], cL: .5, cR: .7 }, SHIELD = { LH: [.3, .07, 1.36], RH: [.31, -.11, 1.44], cL: .55, cR: .75, prL: -.6, poleL: [-.4, .9, -.5], poleR: [-.4, -.9, -.5] };
KEYS.KA.push([2.1, KT(KTURN, { hp: -.06, ...SH0 })], [3.7, KT(KTURN, { hp: -.08, lean: -.02, ...SH0 })], [3.98, KT(KTURN, { hp: .02, lean: -.04, ...SHIELD }), 'snap'],
  [5.62, KT(KTURN, { hp: .02, lean: -.04, ...SHIELD, LH: [.3, .07, 1.37] })], [5.74, KT(KTURN, { hp: .06, lean: .02, ...SHIELD, LH: [.32, .07, 1.16] }), 'snap'], [5.87, KT(KTURN, { hp: .06, ...SHIELD, LH: [.32, .07, 1.17] })]);
// s004 (off) / s005 scrubbing at the sink / s006 stack / s007 bowl at eye level / s009 reach to the top
for (let i = 0; i < 102; i++) KEYS.KA.push([5.88 + i * .075, SCR(i * 1.3)]);
// s007: home yaw PI (side to the sink); the bowl raised to eye level, a look, a nod, set down
const EYE = { LH: [.3, .085, 1.42], RH: [.3, -.085, 1.42], cL: .6, cR: .6, prL: -.3, prR: -.3, poleL: [-.3, .9, -.6], poleR: [-.3, -.9, -.6] };
KEYS.KA.push([13.56, KP({ LH: [.3, .1, 1.05], RH: [.3, -.1, 1.05], cL: .6, cR: .6 })], [13.86, KP({ ...EYE, hp: .02 }), 'out'], [14.9, KP({ ...EYE, hp: .04 })],
  [15.08, KP({ ...EYE, hp: .3 }), 'io'], [15.25, KP({ ...EYE, hp: -.02 }), 'back'], [15.65, KP({ LH: [.32, .1, 1.0], RH: [.32, -.1, 1.0], cL: .6, cR: .6, hp: .1 }), 'io']);
// s008 off; s009: root beside the tower, bowl up to the top: click on "plan"
const K9P = V3(1.3, 2.62, 0), K9Y = Math.atan2(TOWER_TOP.y - K9P.y, TOWER_TOP.x - K9P.x);
const topW = wt(K9P, TOWER_TOP.clone().add(V3(0, 0, .02)).add(V3(Math.cos(K9Y), Math.sin(K9Y), 0).multiplyScalar(-.13)), 1);
KEYS.KA.push([17.41, KP({ RH: [.32, -.12, 1.2], cR: .6, LH: [.1, .2, .8] })], [18.25, KP({ RH: [.33, -.12, 1.5], cR: .6, LH: [.1, .2, .8], hz: .94, hp: -.2 }), 'io'],
  [18.62, KP({ wR: topW, cR: .6, hz: .97, hp: -.3, shrug: .3, LH: [.1, .2, .8] }), 'out'], [18.7, KP({ wR: [topW[0], topW[1], topW[2] - .012, 1], cR: .6, hz: .97, hp: -.3, shrug: .3, LH: [.1, .2, .8] }), 'snap'],
  [18.95, KP({ RH: [.25, -.15, 1.05], cR: .5, hp: -.08, LH: [.1, .2, .8] }), 'io'], [19.16, KP({ RH: [.2, -.18, .9], cR: .5, hp: -.1, lean: -.03, LH: [.08, .2, .78] })]);
// ---------------------------------------------------------------- keys: Haru (HA, scale 1)
const HP = HARU_POSE;
KEYS.HA = [[0, P({ ...HP.lean, lean: .1, hp: .1 })], [.3, P({ ...HP.phoneUp, lean: .16, hy: 0 }), 'back'], [1.15, P({ ...HP.phoneUp, lean: .1 })]];
// steps in toward Kirito, phone first (home yaw toward HA_NEAR)
const HAY = Math.atan2(HA_NEAR.y - HA_DOOR.y, HA_NEAR.x - HA_DOOR.x), HAD = HA_DOOR.distanceTo(HA_NEAR);
for (const k of walkA(1.15, 0, 0, 0, 3, HAD / 3, .3, { RH: HP.phoneUp.RH, cR: .15, prR: -1.5, wfR: -1.2, poleR: [-.4, -.9, -.4], LH: [.13, .1, .86], cL: .55 }, P)) KEYS.HA.push(k);
// s001b-s003 at the nose; the finger push at 5.62
const HAN = P({ ...HP.phoneUp, hyw: .1 });
KEYS.HA.push([2.1, HAN], [3.6, P({ ...HP.phoneUp, hp: -.08, hyw: .15 })], [3.95, P({ ...HP.rest, hp: .05 }), 'io'], [5.45, P({ ...HP.rest, hp: .05, RH: [.34, -.04, 1.2], cR: .9, ixR: 1, prR: -.4 }), 'io'],
  [5.62, P({ ...HP.rest, RH: [.52, .02, 1.3], cR: .9, ixR: 1, prR: -.4, lean: .08 }), 'out'], [5.75, P({ ...HP.rest, RH: [.52, .02, 1.1], cR: .9, ixR: 1, prR: -.4, lean: .1 }), 'snap'], [5.87, P({ ...HP.rest, RH: [.48, .02, 1.12], cR: .9, ixR: 1 })]);
// s005 in the door frame (lean, frown), s008 the accusing phone + the sigh
KEYS.HA.push([5.88, P({ ...HP.lean })], [15.65, P({ ...HP.lean })], [15.66, P({ ...HP.lean, hp: .1 })], [16.0, P({ ...HP.phoneUp, RH: [.5, -.12, 1.33], lean: .12, hp: -.02 }), 'back'],
  [16.75, P({ ...HP.phoneUp, RH: [.52, -.12, 1.33], lean: .12, shrug: .45, hp: -.12 }), 'io'], [17.05, P({ ...HP.phoneUp, RH: [.47, -.12, 1.22], lean: .06, shrug: 0, hp: .16, slump: .25 }), 'out'], [17.41, P({ ...HP.lean, hp: .14 })]);
// café: s010 shoves Kirito through the door; s012 / s013 / s015 seated (chair top .48)
const SITK = (s, e = {}) => { const hz = .48 / s + .11; const hz8 = hz - .8, tab = .79 / s; return P({ hz, lean: .05, hp: .05, LF: [.44, .12], RF: [.44, -.12], stepH: 0, idle: 1, calm: 1,
  LH: [.3, .17, tab - hz8], RH: [.3, -.17, tab - hz8], cL: .4, cR: .4, poleL: [-.5, .8, -.5], poleR: [-.5, -.8, -.5], ...e }); };
const HSIT = SITK(1);
KEYS.HA.push([19.16, P({ ...HP.rest, hx: -.05, LH: [.4, .14, 1.22], RH: [.4, -.14, 1.22], cL: .2, cR: .2, puL: 1, puR: 1, lean: .25 })]);
for (const k of walkA(19.2, -.05, 0, 0, 3, .27, .17, { LH: [.42, .14, 1.22], RH: [.42, -.14, 1.22], cL: .2, cR: .2, puL: 1, puR: 1, lean: .3 }, P)) KEYS.HA.push(k);
KEYS.HA.push([20.55, P({ ...HP.rest, hx: .76, LF: [.84, .1], RF: [.68, -.1] })], [22.15, { ...HSIT, hyw: .5, hr: .05 }], [24.57, { ...HSIT, hyw: .5 }]);
for (let i = 0; i < 21; i++) KEYS.HA.push([24.58 + i * .1, { ...HSIT, hyw: (hsh(i + 50) - .3) * 1.2, lean: .05 + hsh(i + 60) * .2, hp: (hsh(i + 70) - .5) * .3, RH: [.3 + hsh(i) * .15, -.17, .9 + hsh(i + 3) * .4], cR: .3 }, 'snap']);
KEYS.HA.push([28.47, { ...HSIT, hyw: .85, hp: .08, lean: .02 }], [29.9, { ...HSIT, hyw: .9, hp: .12, lean: .02 }], [30.3, { ...HSIT, hyw: .9, hp: .02, RH: [.32, -.2, .96], cR: .9, ixR: 1, prR: -.5 }, 'io'], [31.75, { ...HSIT, hyw: .9, hp: .06, RH: [.32, -.2, .96], cR: .9, ixR: 1 }]);
// ---------------------------------------------------------------- keys: Ben (BE, scale 1.22)
const BP = BEN_POSE;
const BPH = P({ ...BP.duck, RH: [.42, -.06, 1.28], cR: .15, prR: -1.5, wfR: -1.2, poleR: [-.4, -.9, -.4], hp: .15 });
KEYS.BE = [[0, P(BP.duck)], [.45, P({ ...BP.duck, ...{ LH: BP.waveA.LH, cL: .08, prL: -1.45, wfL: .12, poleL: [-.2, 1, -.4] } }), 'back'], [.75, P({ ...BP.duck, LH: BP.waveB.LH, cL: .08, prL: -1.45, wfL: -.12, poleL: [-.2, 1, -.4] }), 'io'],
  [1.05, P({ ...BP.duck, LH: BP.waveA.LH, cL: .08, prL: -1.45, poleL: [-.2, 1, -.4] }), 'io'], [1.5, P(BP.duck), 'io'],
  [5.88, P({ ...BP.duck, RH: [.25, -.2, .95] })], [6.25, BPH, 'out'], [7.0, P({ ...BPH, hr: .06 }), 'io'], [7.91, P({ ...BPH, hr: -.03 }), 'io'],
  [7.92, P(BP.duck)], [16.4, P(BP.duck)], [16.6, P({ ...BP.duck, hp: .42 }), 'io'], [16.8, P({ ...BP.duck, hp: .2 }), 'io'], [17.0, P({ ...BP.duck, hp: .42 }), 'io'], [17.25, P({ ...BP.duck, hp: .22 }), 'io'],
  [18.75, P({ ...BP.duck, hp: .18 })], [18.9, P({ ...BP.duck, hp: .3, shrug: .4, hr: .06 }), 'back'], [19.15, P({ ...BP.duck, hp: .3, shrug: .4, hr: .06 })]];
// café: outside waving (s010), seated (s012+)
const BSIT = SITK(1.22);
KEYS.BE.push([19.16, P({ ...BP.waveA })], [19.4, P({ ...BP.waveB }), 'io'], [19.65, P({ ...BP.waveA }), 'io'], [19.9, P({ ...BP.waveB }), 'io'], [20.2, P({ ...BP.waveA }), 'io'], [20.55, P(BP.rest)],
  [22.15, { ...BSIT, hyw: -.3 }], [22.6, { ...BSIT, hyw: -.4, LH: [.22, .3, 1.05], cL: .08, prL: -1.4, poleL: [-.2, 1, -.4] }, 'back'], [22.85, { ...BSIT, hyw: -.4, LH: [.23, .26, 1.06], cL: .08, prL: -1.4, poleL: [-.2, 1, -.4] }, 'io'],
  [23.1, { ...BSIT, hyw: -.4, LH: [.22, .3, 1.05], cL: .08, prL: -1.4, poleL: [-.2, 1, -.4] }, 'io'], [23.6, { ...BSIT, hyw: -.3 }, 'io'], [24.57, { ...BSIT, hyw: -.2 }]);
for (let i = 0; i < 21; i++) KEYS.BE.push([24.58 + i * .1, { ...BSIT, hyw: (hsh(i + 80) - .5) * .8, lean: .05 + hsh(i + 90) * .25, hp: hsh(i + 95) * .3, LH: [.26, .12, .62 + hsh(i + 7) * .3], cL: .7 }, 'snap']);
KEYS.BE.push([28.47, { ...BSIT, hyw: .3, hp: .1 }], [31.75, { ...BSIT, hyw: .35, hp: .12 }]);
// ---------------------------------------------------------------- keys: Kirito in the hoodie (KH): café, the bus stop panel, the tally, the glass
const HUG = { LH: [.24, .11, 1.12], RH: [.24, -.11, 1.12], cL: .7, cR: .7, prL: .9, prR: .9, poleL: [-.4, .9, -.5], poleR: [-.4, -.9, -.5] };
KEYS.KH = [[19.16, KP({ ...HUG, lean: -.08 })]];
for (const k of walkA(19.22, 0, 0, 0, 3, .3, .16, { ...HUG, lean: .2, hp: -.05 })) KEYS.KH.push(k);
KEYS.KH.push([20.2, KP({ ...HUG, hx: .9, LF: [.98, .1], RF: [.84, -.1], lean: -.1, hp: -.1 }), 'back'], [20.55, KP({ ...HUG, hx: .9, LF: [.98, .1], RF: [.84, -.1], hp: -.08 })],
  // s011b outside the door (upright, eager), s012 the books slide out
  [20.56, KP({ ...HUG, hp: -.12, lean: -.06 })], [21.5, KP({ ...HUG, hp: -.12, lean: -.06 })], [21.8, KP({ ...HUG, hp: -.16, lean: -.08, hz: .93 }), 'io'], [22.14, KP({ ...HUG, hp: -.12, lean: -.06 }), 'io'],
  [22.15, KP({ ...HUG, hp: -.02 })], [22.6, KP({ ...HUG, hp: -.06, LH: [.24, .11, 1.06], RH: [.24, -.11, 1.06] }), 'io'], [23.4, KP({ ...HUG, hp: -.1, LH: [.25, .12, 1.0], RH: [.25, -.12, 1.0], cL: .4, cR: .4 }), 'io'],
  [24.1, KP({ LH: [.14, .16, .86], RH: [.14, -.16, .86], cL: .3, cR: .3, hp: -.12 }), 'io'], [24.57, KP({ LH: [.1, .18, .8], RH: [.1, -.18, .8], cL: .3, cR: .3, hp: -.1 })]);
// seated with the menu shield (s013, s014), the point (s015). Menu centre + grips are fixed world points (set below), the hands go there.
const KS = SITK(1, { lean: .02, hp: .06 });
const KSEAT = V3(SEAT.kirito[0].x, SEAT.kirito[0].y, 0);
CF.menuAt(V3(.3, -1.08, 1.12), V3(0, 1, .12).normalize()); const MENU_HOLD = { L: CF.menu.localToWorld(V3(.115, 0, -.02)), R: CF.menu.localToWorld(V3(-.115, 0, -.02)) };
const ITEM_UP = Array.from({ length: 9 }, (_, i) => CF.menuItem(i));
CF.menuOnTable(); const ITEM_TABS = Array.from({ length: 9 }, (_, i) => CF.menuItem(i)), ITEM_TAB = ITEM_TABS[8];
const shR = V3(.15, -.72, 1.05), fingerW = (p, back = .14) => p.clone().addScaledVector(p.clone().sub(shR).normalize(), -back);
KEYS.KH.push([24.58, { ...KS, wL: wt(KSEAT, MENU_HOLD.L), wR: wt(KSEAT, MENU_HOLD.R), cL: .8, cR: .8 }], [26.69, { ...KS, wL: wt(KSEAT, MENU_HOLD.L), wR: wt(KSEAT, MENU_HOLD.R), cL: .8, cR: .8 }]);
for (let i = 0; i < 9; i++) KEYS.KH.push([26.8 + i * .17 * (i < 4 ? 1 : 1.15), { ...KS, hp: .2, wR: wt(KSEAT, fingerW(ITEM_TABS[i].clone().add(V3(0, 0, .012)))), cL: .4, cR: .9, ixR: 1 }, i ? 'out' : 'io']);
KEYS.KH.push([28.46, { ...KS, hp: .2, wR: wt(KSEAT, fingerW(ITEM_TAB.clone().add(V3(0, 0, .012)))), cL: .4, cR: .9, ixR: 1 }],
  [28.47, { ...KS, hp: .2, wR: wt(KSEAT, fingerW(ITEM_TAB.clone().add(V3(0, .0, .012)))), cR: .9, ixR: 1 }], [31.74, { ...KS, hp: .22, wR: wt(KSEAT, fingerW(ITEM_TAB.clone().add(V3(0, .0, .012)))), cR: .9, ixR: 1 }]);
// bus stop panel: home yaw PI (sprint direction -X); waiting turned to the road (rel +PI/2); the tap, flinch, spin on the heel, anime sprint
KEYS.KH.push([31.75, KT(PI / 2, { hp: .05, LH: [.08, .2, .75], RH: [.08, -.2, .75] })], [T_TAP + .02, KT(PI / 2, { hp: .05 })], [T_TAP + .06, KT(PI / 2, { shrug: .7, hz: .95, hp: -.15, LH: [.2, .25, 1.1], RH: [.2, -.25, 1.1] }), 'snap'],
  [T_SPIN, KT(PI / 4, { shrug: .3, hz: .86, lean: .3, LH: [.0, .25, 1.0], RH: [.3, -.2, 1.05] }), 'snap'], [T_SPIN + .05, KP({ hz: .82, lean: .45, LF: [.1, .1], RF: [-.15, -.1], LH: [-.1, .24, 1.0], RH: [.35, -.24, 1.1], cL: .8, cR: .8 }), 'snap']);
for (const k of runA(T_SPIN + .05, 0, 0, 0, 10, 1.6, .075)) KEYS.KH.push(k);
// the tally (s020): home at tallyStand facing +Y; chalk hand to mark 47; s023 glass; s024 underline, dust hands, upright
const TS = BA.tallyStand.clone(), STROKE = BS.tallyStroke(46), UL = BA.underline;
const chalkW = p => wt(TS, p.clone().add(V3(.02, -.075, -.03)), 1);
KEYS.KH.push([37.73, KP({ RH: [.3, -.15, 1.25], cR: .8 })], [38.05, KP({ wR: chalkW(STROKE[0]), cR: .85, lean: .1 }), 'out'], [38.17, KP({ wR: chalkW(STROKE[0]), cR: .85, lean: .1 })],
  [38.34, KP({ wR: chalkW(STROKE[1]), cR: .85, lean: .1 }), 'snap'], [38.7, KP({ RH: [.32, -.15, 1.3], cR: .8, lean: .04 }), 'io'], [39.54, KP({ RH: [.3, -.16, 1.22], cR: .8 })],
  [41.19, KP({ hp: .02, LH: [.05, .2, .72], RH: [.05, -.2, .72] })], [42.4, KP({ hp: .04, LH: [.05, .2, .72], RH: [.05, -.2, .72] })], [43.27, KP({ hp: -.02, hyw: -.15 }), 'io'],
  [43.28, KP({ RH: [.3, -.15, 1.25], cR: .8, hp: .1 })], [44.2, KP({ wR: chalkW(UL[0]), cR: .85, lean: .08, hp: .15 }), 'io'], [44.3, KP({ wR: chalkW(UL[0]), cR: .85, lean: .08, hp: .15 })],
  [44.6, KP({ wR: chalkW(UL[1]), cR: .85, lean: .08, hp: .15 }), 'io'],
  [44.66, KP({ LH: [.3, .02, 1.12], RH: [.3, -.02, 1.16], cL: .2, cR: .2, puL: 1, puR: 1, hp: .1 }), 'out'], [44.72, KP({ LH: [.3, .05, 1.1], RH: [.3, -.05, 1.18], cL: .2, cR: .2, hp: .1 }), 'snap'],
  [44.78, KP({ LH: [.3, .02, 1.12], RH: [.3, -.02, 1.16], cL: .2, cR: .2, hp: .1 }), 'snap'], [44.84, KP({ LH: [.3, .05, 1.1], RH: [.3, -.05, 1.18], cL: .2, cR: .2, hp: .1 }), 'snap'],
  [45.02, KT(-1.1, { hz: .935, hp: -.1, lean: -.05, LH: [.0, .2, .72], RH: [.0, -.2, .72] }), 'back'], [45.15, KT(-1.1, { hz: .935, hp: -.1, lean: -.05, LH: [.0, .2, .72], RH: [.0, -.2, .72] })]);
// ---------------------------------------------------------------- keys: KC (class): faces the girl, the wave, the dive into the hiding gap, crouched
const HIDE = V3(1.25, 1.42, 0), KCY = Math.atan2(HIDE.y - CLS_K.y, HIDE.x - CLS_K.x), KCD = Math.hypot(HIDE.y - CLS_K.y, HIDE.x - CLS_K.x);
const KCG = PI - KCY, KCH = -PI / 2 - KCY;   // rel yaw to the girl (-X), to hideFacing (-Y)
const CROUCH = (e = {}) => { const c = Math.cos(KCH), s0 = Math.sin(KCH), ft = lat => [KCD + c * .58 - s0 * lat, s0 * .58 + c * lat];
  return KT(KCH, { hz: .52, lean: -.06, hp: .12, LH: [.22, .2, .6], RH: [.22, -.2, .6], cL: .7, cR: .7, stepH: 0, LF: ft(.12), RF: ft(-.12), ...e }, KCD, 0); };
KEYS.KC = [[31.75, KT(KCG, { hp: .02 })], [32.02, KT(KCG, { hp: -.1, shrug: .5, hz: .94 }), 'snap'], [T_DIVE, KT(KCG * .4, { hz: .78, lean: .5, LH: [.1, .2, .8], RH: [.1, -.2, .8] }), 'snap'],
  [T_DIVE + .1, KP({ hx: KCD * .5, hz: 1.0, lean: .7, air: .6, LH: [.5, .2, 1.1], RH: [.5, -.2, 1.1], cL: .2, cR: .2 }), 'out'], [T_DIVE + .2, CROUCH({ hz: .62 }), 'snap'], [T_DIVE + .32, CROUCH(), 'back'],
  [DUR, CROUCH({ hp: .25 })]];
// ---------------------------------------------------------------- keys: KL (street): hands the glove back eyes shut, the blind walk, the bonk, walks on
const KLG = Math.atan2(SLA.girlMark.y - LMP_K.y, SLA.girlMark.x - LMP_K.x);
const BLIND = { LH: [.32, .2, 1.05], RH: [.32, -.2, 1.05], cL: .3, cR: .3, prL: 1, prR: 1, hp: -.04 };
KEYS.KL = [[31.75, KT(KLG, { RH: [.42, -.05, 1.15], cR: .6, hp: .08, lean: .08 })], [32.2, KT(KLG, { RH: [.44, -.05, 1.15], cR: .6, hp: .08, lean: .1 })], [32.4, KT(KLG * .5, { hp: .02 }), 'io'], [32.6, KT(0, { ...BLIND }), 'io'], [35.69, KP({ ...BLIND, hx: .3, LF: [.385, .1], RF: [.215, -.1] })]];
{ const xEnd = SLA.walkLine[1].x - LMP_K.x + .07, n = 5, st = (xEnd - .3) / n; for (const k of walkA(35.69, .3, 0, 0, n, st, (T_BONK - 35.69) / n, BLIND)) KEYS.KL.push(k);
  const end = KEYS.KL[KEYS.KL.length - 1][1]; KEYS.KL[KEYS.KL.length - 1] = [T_BONK - .066, { ...end, lean: .12, hp: .05, hz: .9 }, 'in'];
  KEYS.KL.push([T_BONK, { ...end, lean: -.08, hp: -.3, hz: .9, LH: [.25, .3, 1.15], RH: [.25, -.3, 1.15] }, 'snap'],
    [T_BONK + .3, KP({ hx: xEnd - .18, LF: [xEnd - .1, .14], RF: [xEnd - .32, -.1], lean: -.2, hp: -.25, roll: .1, LH: [.1, .35, 1.0], RH: [.1, -.35, 1.0], cL: .2, cR: .2 }), 'out'],
    [T_BONK + .55, KP({ hx: xEnd - .2, hy: -.3, LF: [xEnd - .1, -.2], RF: [xEnd - .32, -.42], roll: -.06, hp: .05 }), 'io']);
  for (const k of walkA(T_BONK + .55, xEnd - .2, -.3, -.12, 3, .4, .2, BLIND)) KEYS.KL.push(k); }
// ---------------------------------------------------------------- keys: café girls, bus-stop girl, class girl, glove girl
const cs = a => a.scale || 1;
const gSit = (a, pose, e = {}) => { const s = cs(a), dz = .48 / s - .42; return P({ ...pose, hz: pose.hz + dz, LH: [pose.LH[0], pose.LH[1], pose.LH[2] + dz * 0], RH: [pose.RH[0], pose.RH[1], pose.RH[2]], ...e }); };
CG.forEach((a, i) => { const C0 = CAFE_POSE; const wv = y => gSit(a, C0.sitWave, { RH: [.32, y, 1.24] });
  const K = [[19.16, gSit(a, C0.sit)], [19.25 + i * .06, wv(-.26), 'back'], [19.45 + i * .06, wv(-.16), 'io'], [19.65 + i * .06, wv(-.27), 'io'], [19.85 + i * .06, wv(-.16), 'io'], [20.05 + i * .06, wv(-.26), 'io'], [20.55, gSit(a, C0.sit), 'io'],
    [22.15, gSit(a, C0.sit)], [22.25 + i * .05, wv(-.26), 'back'], [22.45 + i * .05, wv(-.16), 'io'], [22.65 + i * .05, wv(-.27), 'io'], [22.85 + i * .05, wv(-.16), 'io'], [23.2, gSit(a, C0.sitStare), 'io'], [24.57, gSit(a, C0.sitStare)]];
  const PS = [C0.sitLaugh, C0.sitPhone, C0.sitWave, C0.sit, C0.sitStare, C0.sitLaugh];
  for (let k = 0; k < 21; k++) K.push([24.58 + k * .1, gSit(a, PS[Math.floor(hsh(k * 3 + i * 17) * PS.length)], { hyw: (hsh(k + i * 7) - .5) * .9 }), 'snap']);
  K.push([28.47, gSit(a, C0.sitStare, { hyw: .15 * (1 - i) })], [30.35, gSit(a, C0.sitStare, { hyw: .15 * (1 - i) })], [30.45, gSit(a, C0.sitStare, { hyw: .15 * (1 - i), lean: -.08, hp: -.05, shrug: .3 }), 'snap'], [31.75, gSit(a, C0.sitStare, { lean: -.08, shrug: .3 })]);
  KEYS[a.id] = K; });
const GBY = Math.atan2(BUS_K.y - BA.girlMark.y, BUS_K.x - BA.girlMark.x);
KEYS.GB = [[31.75, P({ ...GB_POSE.stand })], [T_TAP - .12, GB_POSE.tap(.42, 1.46), 'io'], [T_TAP, GB_POSE.tap(.5, 1.44), 'out'], [T_TAP + .08, GB_POSE.tap(.46, 1.46), 'io'], [32.4, GB_POSE.tap(.4, 1.42)], [32.89, P({ ...GB_POSE.stand, hp: .05 }), 'io'],
  [32.9, GB_POSE.tap(.4, 1.42)], [33.0, GB_POSE.wrist, 'io'], [33.12, GB_POSE.wristTap, 'snap'], [33.22, GB_POSE.wrist, 'snap'], [33.32, GB_POSE.wristTap, 'snap'], [33.42, GB_POSE.wrist, 'snap'],
  [33.62, GB_POSE.shrug, 'back'], [33.78, GB_POSE.shrug], [34.02, GB_POSE.phone, 'io']];
KEYS.GC = [[31.75, GC_POSE.stand]]; for (let i = 0; i < 20; i++) KEYS.GC.push([31.85 + i * .2 + (i >= 6 ? 1.2 : 0), GC_POSE.wave(i % 2), i ? 'io' : 'back']);
KEYS.GC.push([DUR, GC_POSE.wave(0)]);
KEYS.GG = [[31.75, P({ ...GG_POSE.reach, hz: .86, lean: .25, LH: [.36, .12, .95], cL: .4 })], [32.2, GG_POSE.hold, 'io'], [35.69, GG_POSE.hold], [37.1, GG_POSE.hold], [37.3, GG_POSE.bow, 'io'], [37.55, GG_POSE.hold, 'io'], [DUR, GG_POSE.hold]];
// father (mirror only): sunglasses, hands on his face in horror
KEYS.FA = [[0, KP({ lean: -.08, hp: -.06, RH: [.1, -.075, 1.58], LH: [.1, .075, 1.58], cR: .2, cL: .2, prR: 1.2, prL: 1.2, poleR: [-.3, -.9, -.6], poleL: [-.3, .9, -.6], shrug: .5 })]];
// chef: the ladle on the board twice ("never"), the shrug ("evening")
const CHP = V3(3.38, 2.92, 0), CHY = Math.atan2(BOARD.position.y - CHP.y, BOARD.position.x - CHP.x);
const ladleW = (dz) => wt(V3(CHP.x / 1, CHP.y, 0), BOARD.position.clone().add(V3(.22, -.2, dz)), 1);
KEYS.CFc = [[7.92, KP({ RH: [.35, -.1, 1.15], cR: .9, lean: .1 })], [9.25, KP({ RH: [.4, -.1, 1.3], cR: .9, lean: .12 }), 'io'], [9.5, KP({ wR: ladleW(.1), cR: .9, lean: .2 }), 'snap'], [9.62, KP({ RH: [.42, -.1, 1.45], cR: .9, lean: .18 }), 'out'],
  [9.74, KP({ wR: ladleW(.06), cR: .9, lean: .2 }), 'snap'], [10.0, KP({ RH: [.35, -.1, 1.2], cR: .9, lean: .1 }), 'io'],
  [10.32, KP({ RH: [.2, -.4, 1.25], LH: [.2, .4, 1.25], cR: .9, cL: .1, puL: 1, shrug: .9, hyw: -.5 }), 'back'], [11.02, KP({ RH: [.2, -.4, 1.22], LH: [.2, .4, 1.22], cR: .9, cL: .1, puL: 1, shrug: .7, hyw: -.5 })]];
// ---------------------------------------------------------------- the crossing: Yuna fast against the flow, commuters with black umbrellas
KEYS.YU = [[47.0, tkAt(0, { hz: .9, hp: .25, LH: [.05, .2, .82], RH: [.22, -.08, 1.12], cL: .6, cR: .55, poleR: [-.3, -.9, -.4] })]];
for (const k of tkWalk(47.0, 0, 13, .36, .235, { hz: .9, hp: .25, LH: [.05, .2, .82], RH: [.22, -.08, 1.12], cL: .6, cR: .55, poleR: [-.3, -.9, -.4] }, .05)) KEYS.YU.push(k);
const COMP = COM.map((c, i) => { const r = rng(900 + i * 13), dir = i % 5 === 3 ? 1 : -1; const x0 = dir < 0 ? -1.8 + r() * 8.5 : -4.6 + r() * 2.2, y0 = -8.7 + r() * 2.8;
  const step = (.31 + r() * .06), dt = .3 + r() * .06; const base = { RH: [.22, -.1, 1.18], cR: .9, poleR: [-.4, -.9, -.4], hp: .1 + r() * .1 };
  return { x0, y0, dir, step, dt, base, t0: 45.15 - r() * .3 }; });
COM.forEach((c, i) => { const p = COMP[i]; KEYS[c.who] = [[p.t0, tkAt(0, p.base)]]; for (const k of tkWalk(p.t0, 0, 18, p.step, p.dt, p.base, .12)) KEYS[c.who].push(k); });
// ---------------------------------------------------------------- shots
const SH = [['s001a', 0, 'rs'], ['s001b', 2.1, 'rs'], ['s003', 3.76, 'rs'], ['s004', 5.88, 'rs'], ['s005', 7.92, 'rs'], ['s006', 11.02, 'rs'], ['s007', 13.56, 'rs'], ['s008', 15.66, 'rs'], ['s009', 17.41, 'rs'],
  ['s010', 19.16, 'cf'], ['s011a', 20.56, 'cf'], ['s011b', 21.5, 'cf'], ['s012', 22.15, 'cf'], ['s013', 24.58, 'cf'], ['s014', 26.7, 'cf'], ['s015', 28.47, 'cf'], ['s015b', 30.3, 'cf'],
  ['s016', 31.75, 'bs'], ['s017', 32.9, 'bs'], ['s018', 34.03, 'ch'], ['s019', 35.69, 'sl'], ['s020', 37.73, 'bs'], ['s022', 39.55, 'bs'], ['s023', 41.19, 'bs'], ['s024', 43.28, 'bs'],
  ['s025a', 45.15, 'cc'], ['s025b', 46.25, 'cc'], ['s025c', 47.15, 'cc']];
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; };
const SHE = id => { const i = SH.findIndex(s => s[0] === id); return i + 1 < SH.length ? SH[i + 1][1] : DUR; };
// who is on stage per shot
const CAST = {
  s001a: [KA, HA, BE], s001b: [KA, HA, BE], s003: [KA, HA], s004: [KA, BE, HA], s005: [KA, HA, BE, CHEF], s006: [KA, CHEF], s007: [KA], s008: [HA, BE, KA], s009: [KA, BE, HA],
  s010: [KH, HA, BE, ...CG], s011a: [KH], s011b: [KH], s012: [KH, HA, BE, ...CG], s013: [KH, HA, BE, ...CG], s014: [KH, HA, BE, ...CG], s015: [KH, HA, BE, ...CG], s015b: [KH, HA, BE, ...CG],
  p1: [KH, GB], p2: [KC, GC], p3: [KL, GG], s017: [GB], s018: [KC, GC], s019: [KL, GG], s020: [KH], s022: [], s023: [KH], s024: [KH], s025a: [YU, ...COM], s025b: [...COM], s025c: [YU, ...COM] };
// where everyone stands per shot (teleports on cuts only)
function block(id, t) {
  if ('s001a s001b s003 s004 s005 s006 s008'.includes(id)) placeKO(KA, RK.x, RK.y, PI / 2);
  if (id === 's007') placeKO(KA, RK.x - .05, RK.y - .02, PI);
  if (id === 's009') placeKO(KA, K9P.x, K9P.y, K9Y);
  if (id === 's001a') placeTK(HA, HA_DOOR.x, HA_DOOR.y, HAY); else if ('s001b s003'.includes(id)) placeTK(HA, HA_NEAR.x, HA_NEAR.y, Math.atan2(RK.y - HA_NEAR.y, RK.x - HA_NEAR.x) - .25);
  else placeTK(HA, HA_DOOR.x, HA_DOOR.y, .55);
  placeTK(BE, BE_DOOR.x, BE_DOOR.y, .35);
  placeEK(CHEF, CHP.x, CHP.y, CHY);
  if (id === 's010') { placeKO(KH, -2.55, -3.45, PI / 2); placeTK(HA, -2.55, -3.95, PI / 2); placeTK(BE, -1.85, -4.55, PI / 2 + .5); }
  if ('s011a s011b'.includes(id)) placeKO(KH, CA.doorOutside.x, CA.doorOutside.y + .3, PI / 2);
  if (id === 's012') placeKO(KH, CA.standByTable.x, CA.standByTable.y, PI + .15);
  if ('s012 s013 s014 s015 s015b'.includes(id)) { placeTK(HA, SEAT.haru[0].x, SEAT.haru[0].y, -PI / 2); placeTK(BE, SEAT.ben[0].x, SEAT.ben[0].y, -PI / 2); }
  if ('s013 s014 s015 s015b'.includes(id)) placeKO(KH, KSEAT.x, KSEAT.y, -PI / 2);
  ['girlA', 'girlB', 'girlC'].forEach((k, i) => placeTK(CG[i], SEAT[k][0].x, SEAT[k][0].y, PI / 2));
  if (id === 'p1' || id === 's017') { placeKO(KH, BUS_K.x, BUS_K.y, PI); placeTK(GB, BA.girlMark.x, BA.girlMark.y, GBY); }
  if ('s020 s022 s024'.includes(id)) placeKO(KH, TS.x, TS.y, PI / 2);
  if (id === 's023') placeKO(KH, BA.mirrorStand.x, BA.mirrorStand.y, PI / 2);
  if (id === 'p2' || id === 's018') { placeKO(KC, CLS_K.x, CLS_K.y, KCY); placeTK(GC, CHA.girlMark.x, CHA.girlMark.y, Math.atan2(CHA.girlFacing.y, CHA.girlFacing.x)); }
  if (id === 'p3' || id === 's019') { placeKO(KL, LMP_K.x, LMP_K.y, 0); placeTK(GG, SLA.girlMark.x, SLA.girlMark.y, Math.atan2(LMP_K.y - SLA.girlMark.y, LMP_K.x - SLA.girlMark.x)); }
  placeEK(FA, BA.mirrorStand.x, BA.mirrorStand.y, PI / 2);
  placeTK(YU, -4.8, -7.3, 0);
  COM.forEach((c, i) => { const p = COMP[i]; placeEK(c, p.x0, p.y0, p.dir < 0 ? PI : 0); });
}
// cameras per shot: [pos, target, lens, dof]
function camAt(id, t, u) {
  const kh = K => K.head(), hd = a => a.o.head.getWorldPosition(V3());
  switch (id) {
    case 's001a': return [V3(3.55, .55, 1.5), V3(.9, 2.15, 1.2), 24, { focus: 3.0, aperture: .02 }];
    case 's001b': return [V3(1.4, .9, 1.6), V3(1.5, 2.6, 1.5), 35, { focus: 1.8, aperture: .03 }];
    case 's003': { const k = kh(KA); return [V3(1.55, 1.5, 1.6), k.clone().add(V3(-.1, 0, -.16)), 40, { focus: 1.4, aperture: .05 }]; }
    case 's004': { const b = benHead(BE), A = [V3(1.45, 2.5, b.z - .25), b.clone().add(V3(.1, -.05, -.22))]; BE.o.phone.g.updateWorldMatrix(true, false); const ph = BE.o.phone.g.getWorldPosition(V3()), Q = BE.o.phone.g.getWorldQuaternion(new THREE.Quaternion());
      const Z = V3(0, 0, 1).applyQuaternion(Q), X = V3(1, 0, 0).applyQuaternion(Q), k = ss(sat((t - 6.5) / .35)); return [A[0].clone().lerp(ph.clone().addScaledVector(Z, .36), k), A[1].clone().lerp(ph, k), lerp(40, 35, k), { focus: lerp(1.5, .3, k), aperture: .06 }, k > 0 ? V3(0, 0, 1).lerp(X, k).normalize() : null]; }
    case 's005': { const k = ss(sat((t - 9.0) / 1.9)); return [V3(2.66, 2.32, 1.55).lerp(V3(4.0, .25, 1.75), k), V3(2.78, 3.37, 1.5).lerp(V3(1.7, 2.6, 1.05), k), lerp(30, 22, k), { focus: lerp(.95, 3.0, k), aperture: .03 }]; }
    case 's006': { const k = ss(sat(u / 2.3)); return [V3(.65, 1.6, 1.05 + 1.25 * k), V3(1.1, 3.08, .95 + 1.0 * k), 28, { focus: 1.6, aperture: .03 }]; }
    case 's007': { const k = kh(KA); return [V3(k.x - 1.1, k.y - .75, k.z - .05), k.clone().add(V3(-.18, 0, -.14)), 35, { focus: 1.3, aperture: .05 }]; }
    case 's008': return [V3(1.6, 2.35, 1.45), V3(.05, 1.6, 1.38), 32, { focus: 1.7, aperture: .04 }];
    case 's009': return [V3(2.25, 2.3, 1.65), V3(1.1, 2.85, 1.72), 30, { focus: 1.05, aperture: .04 }];
    case 's010': { const c = CF.cams.s010; return [c[0], c[1], c[2], { focus: c[3], aperture: .02 }]; }
    case 's011a': { const c = CF.cams.s011; return [c[0], c[1], c[2], { focus: .6, aperture: .12 }]; }
    case 's011b': return [V3(-2.45, -2.35, 1.42), V3(-2.55, -4.3, 1.35), 30, { focus: 1.95, aperture: .03 }];
    case 's012': return [V3(-1.6, -2.0, 1.55), V3(1.6, -1.4, 1.0), 26, { focus: 3.4, aperture: .025 }];
    case 's013': return [V3(2.4, -2.6, 1.45), V3(-.6, -1.1, 1.2), 26, { focus: 2.5, aperture: .03 }];
    case 's014': return [V3(.32, -1.17, 1.34), V3(.3, -1.2, .77), 30, { focus: .52, aperture: .03 }, V3(0, -1, 0)];
    case 's015': { const c = CF.cams.s015; return [c[0], c[1], c[2], { focus: c[3], aperture: .03 }]; }
    case 's015b': return [V3(2.2, -.3, 2.15), V3(.1, -2.6, .95), 28, { focus: 2.6, aperture: .03 }];
    case 'p1': { const c = BS.cams.s016; return [c[0].clone().add(V3(.9, 1.2, 0)), c[1].clone().add(V3(.7, 0, 0)), 26, { focus: 5, aperture: .015 }]; }
    case 'p2': { const c = CH.cams.s016; return [c[0], c[1], c[2], { focus: c[3], aperture: .015 }]; }
    case 'p3': { const c = SL.cams.s016; return [V3(-.6, -4.4, 1.5), V3(-.6, 1.2, 1.3), 30, { focus: 5, aperture: .015 }]; }
    case 's017': return [V3(.4, -.2, 1.5), V3(1.6, 2.9, 1.3), 32, { focus: 3.1, aperture: .03 }];
    case 's018': { const c = CH.cams.s018; return [c[0], c[1], c[2], { focus: c[3], aperture: .03 }]; }
    case 's019': { const c = SL.cams.s019, sh = win(t, T_BONK, T_BONK + .35) ? .05 * Math.exp(-(t - T_BONK) * 9) * Math.sin((t - T_BONK) * 70) : 0; return [c[0].clone().add(V3(sh, 0, sh * .6)), c[1], c[2], { focus: c[3], aperture: .02 }]; }
    case 's020': return [V3(2.0, 3.35, 1.5), V3(3.05, 4.2, 1.45), 32, { focus: 1.3, aperture: .04 }];
    case 's022': { const a = [V3(2.0, 3.35, 1.5), V3(3.05, 4.2, 1.45), 32, 1.3], b = BS.cams.s022, k = eo(u / .4); return [a[0].clone().lerp(b[0], k).add(V3(.04 * u, 0, 0)), a[1].clone().lerp(b[1], k), lerp(a[2], b[2], k), { focus: lerp(a[3], b[3], k), aperture: .05 }]; }
    case 's023': { const c = BS.cams.s023; return [c[0], c[1], c[2], { focus: c[3], aperture: .03 }]; }
    case 's024': return [V3(4.45, 3.85, 1.45), V3(3.25, 3.85, 1.4), 30, { focus: 1.4, aperture: .03 }];
    case 's025a': { const k = ss(sat(u / 1.1)); return [V3(.5, -32, 6).lerp(V3(0, -26, 25), k), V3(0, -5, 4).lerp(V3(0, -4, 0), k), 28]; }
    case 's025b': return [V3(6.62 + .05 * u, -12.15, .95 - .05 * u), V3(6.64, -10.3, .62), 35, { focus: 1.85, aperture: .04 }];
    case 's025c': { const y = hd(YU), k = eo(u / 1.6); return [V3(y.x - 2.0 - .4 * k, lerp(-13.5, -9.4, k), lerp(8.5, 1.55, k)), V3(y.x + .6, y.y, lerp(.6, 1.15, k)), 30, { focus: lerp(9, 2.3, k), aperture: .02 }]; }
  }
}
// ---------------------------------------------------------------- 2D helpers
function banner(x, y, s, text, age, sub) {   // a chat notification card that pops with a bounce
  const k = ST.pop(age) * s; if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-.03);
  const W = 600 * PXS, H = 92 * PXS; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14 * PXS; g.fillStyle = '#fbfbfd'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 22 * PXS); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 3 * PXS; g.strokeStyle = '#0e1015'; g.stroke(); g.fillStyle = '#ff7a1a'; g.beginPath(); g.roundRect(-W / 2 + 16 * PXS, -26 * PXS, 52 * PXS, 52 * PXS, 12 * PXS); g.fill();
  g.fillStyle = '#fff'; g.font = `900 ${30 * PXS}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', -W / 2 + 42 * PXS, 2 * PXS);
  g.textAlign = 'left'; g.fillStyle = '#7a7e88'; g.font = `700 ${17 * PXS}px sans-serif`; g.fillText(sub || 'HARU · group chat', -W / 2 + 84 * PXS, -18 * PXS);
  g.fillStyle = '#0e1015'; g.font = `900 ${27 * PXS}px sans-serif`; g.fillText(text, -W / 2 + 84 * PXS, 14 * PXS); g.restore(); }
function twinkle(x, y, r, age, seed) { const r0 = rng(seed); g.save(); for (let i = 0; i < 5; i++) { const ph = (age * 3 + r0()) % 1, k = Math.sin(ph * PI), a = r0() * 6.28, d = r * (.4 + r0()); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, s = (6 + 10 * k) * PXS;
  g.fillStyle = i % 2 ? '#ffe070' : '#ffffff'; g.globalAlpha = k; g.beginPath(); g.moveTo(px, py - s); g.quadraticCurveTo(px, py, px + s, py); g.quadraticCurveTo(px, py, px, py + s); g.quadraticCurveTo(px, py, px - s, py); g.quadraticCurveTo(px, py, px, py - s); g.fill(); } g.restore(); }
function stars(x, y, r, age) { g.save(); for (let i = 0; i < 3; i++) { const a = age * 7 + i * 2.09, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .35, s = 11 * PXS;
  g.fillStyle = '#ffd84a'; g.strokeStyle = '#0e1015'; g.lineWidth = 2 * PXS; g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? s * .45 : s, aa = k * PI / 5 - PI / 2; g.lineTo(px + Math.cos(aa) * rr, py + Math.sin(aa) * rr); } g.closePath(); g.fill(); g.stroke(); } g.restore(); }
// the dust ghost: a dust cloud shaped like him (from his joints at the moment he left), blows apart with the wind
const GHOST = (() => { const J = KH.pose(T_SPIN + .03), out = []; const add = (a, b, n, r) => { for (let i = 0; i <= n; i++) out.push([a.clone().lerp(b, i / n), r]); };
  add(J.hip, J.neck, 6, .1); out.push([J.hc, .13]); out.push([J.hc.clone().add(V3(0, 0, .05)), .12]); for (const s of ['L', 'R']) { add(J['sh' + s], J['el' + s], 3, .055); add(J['el' + s], J['wr' + s], 3, .05); add(J['hj' + s], J['kn' + s], 4, .07); add(J['kn' + s], J['an' + s], 4, .06); }
  return out.map(([p, r]) => [p.clone(), r]); })();
function dustGhost(rootPos, yaw, age, k = 1) { if (age < 0) return; const R = new THREE.Matrix4().makeRotationZ(yaw), rr = rng(77); const blow = sat((age - .95) / .7);
  g.save(); for (let i = 0; i < GHOST.length; i++) { const [p, r] = GHOST[i]; const wp = p.clone().applyMatrix4(R).add(rootPos); const n1 = rr(), n2 = rr(), n3 = rr();
    wp.add(V3((n1 - .3) * blow * 1.6, (n2 - .5) * blow * .5, (n3 - .2) * blow * .7));
    const s = S2(wp), s2 = S2(wp.clone().add(V3(0, 0, r * (1 + blow)))); const rad = Math.abs(s2[1] - s[1]) * (1.2 + .3 * Math.sin(age * 8 + i));
    const a = k * (1 - blow) * .75 * Math.min(1, age * 12); if (a <= 0 || s[2] > 1) continue;
    const gr = g.createRadialGradient(s[0], s[1], 0, s[0], s[1], rad); gr.addColorStop(0, `rgba(214,200,172,${a})`); gr.addColorStop(.6, `rgba(190,176,150,${a * .6})`); gr.addColorStop(1, 'rgba(190,176,150,0)'); g.fillStyle = gr; g.beginPath(); g.arc(s[0], s[1], rad, 0, 6.29); g.fill(); }
  g.restore(); }
function chalkPuff(x, y, age) { if (age < 0 || age > .8) return; const r = rng(91); g.save(); for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = (20 + r() * 60) * eo(age / .6) * PXS, rad = (8 + r() * 16) * PXS * (1 + age);
  g.globalAlpha = .55 * (1 - age / .8); g.fillStyle = '#f2f0ea'; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d - age * 30 * PXS, rad, 0, 6.29); g.fill(); } g.restore(); }
function phoneInsert(age) {   // s011a: Haru's text on Kirito's phone, held up in his hand (2D card over the soft café door)
  const x = w * .5, y = h * .55, s = PXS, k = eo(age / .18); g.save(); g.translate(x, y + (1 - k) * 80 * s); g.rotate(-.06);
  g.fillStyle = '#1b1720'; g.beginPath(); g.roundRect(-150 * s, -290 * s, 300 * s, 580 * s, 40 * s); g.fill(); g.lineWidth = 4 * s; g.strokeStyle = '#0a090c'; g.stroke();
  g.fillStyle = '#eef1f6'; g.beginPath(); g.roundRect(-134 * s, -262 * s, 268 * s, 524 * s, 26 * s); g.fill();
  g.fillStyle = '#ff7a1a'; g.fillRect(-134 * s, -262 * s, 268 * s, 70 * s); g.fillStyle = '#fff'; g.font = `900 ${26 * s}px sans-serif`; g.textAlign = 'center'; g.fillText('HARU', 0, -218 * s);
  const bk = ST.pop(age - .2); if (bk > 0) { g.save(); g.translate(-10 * s, -60 * s); g.scale(bk, bk); g.fillStyle = '#ffffff'; g.strokeStyle = '#c8ccd6'; g.lineWidth = 2 * s; g.beginPath(); g.roundRect(-110 * s, -70 * s, 230 * s, 150 * s, 20 * s); g.fill(); g.stroke();
    g.fillStyle = '#0e1015'; g.textAlign = 'left'; g.font = `900 ${28 * s}px sans-serif`; g.fillText('STUDY GROUP', -95 * s, -28 * s); g.font = `800 ${24 * s}px sans-serif`; g.fillText('FRI 7PM', -95 * s, 8 * s);
    g.fillStyle = '#4a5060'; g.font = `700 ${21 * s}px sans-serif`; g.fillText('bring books', -95 * s, 44 * s); g.restore(); }
  // his thumb
  g.fillStyle = '#16141c'; g.beginPath(); g.ellipse(150 * s, 120 * s, 46 * s, 90 * s, .5, 0, 6.29); g.fill(); g.restore(); }
// ben's Santa-hat photo on his phone screen
BE.phoneScreen((c, W, H) => { c.fillStyle = '#2a3a4a'; c.fillRect(0, 0, W, H); c.fillStyle = '#e8e4dc'; for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) c.fillRect(i * 44 + 2, j * 44 + 2, 40, 40);
  c.fillStyle = '#9aa4ae'; c.fillRect(0, 330, W, 182); c.fillStyle = '#c8ccd0'; c.fillRect(20, 300, 216, 40);
  c.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(60 + (i % 3) * 18, 290 - i * 14, 34, 10, 0, 0, 6.29); c.fill(); }
  c.fillStyle = '#121016'; c.beginPath(); c.arc(170, 230, 44, 0, 6.29); c.fill(); c.fillRect(140, 268, 60, 120); c.fillStyle = '#f2f2f2'; c.beginPath(); c.moveTo(150, 235); c.lineTo(160, 220); c.lineTo(166, 235); c.lineTo(174, 220); c.lineTo(182, 236); c.stroke();
  c.fillStyle = '#d8202a'; c.beginPath(); c.moveTo(124, 205); c.quadraticCurveTo(170, 150, 222, 200); c.lineTo(124, 205); c.fill(); c.beginPath(); c.moveTo(170, 168); c.quadraticCurveTo(230, 150, 236, 196); c.lineTo(200, 180); c.fill();
  c.fillStyle = '#fff'; c.fillRect(120, 198, 106, 16); c.beginPath(); c.arc(238, 198, 13, 0, 6.29); c.fill();
  c.fillStyle = '#f4f4f4'; c.beginPath(); c.arc(156, 236, 5, 0, 6.29); c.arc(184, 236, 5, 0, 6.29); c.fill();
  c.strokeStyle = '#e8c040'; c.lineWidth = 6; c.beginPath(); for (let x = 0; x < W; x += 8) c.lineTo(x, 20 + 10 * Math.sin(x / 14)); c.stroke(); c.strokeStyle = '#40c060'; c.beginPath(); for (let x = 0; x < W; x += 8) c.lineTo(x, 34 + 10 * Math.cos(x / 14)); c.stroke();
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, H - 60, W, 60); c.fillStyle = '#fff'; c.font = 'bold 26px sans-serif'; c.fillText('Dec 25 · Kirito', 20, H - 22); });
HA.phoneScreen((c, W, H) => { c.fillStyle = '#eef1f6'; c.fillRect(0, 0, W, H); c.fillStyle = '#ff7a1a'; c.fillRect(0, 0, W, 70); c.fillStyle = '#fff'; c.font = 'bold 28px sans-serif'; c.fillText('GROUP DATE', 24, 46);
  c.fillStyle = '#fff'; c.fillRect(20, 120, 216, 90); c.fillStyle = '#0e1015'; c.font = 'bold 30px sans-serif'; c.fillText('FRIDAY', 36, 160); c.fillText('3 vs 3', 36, 196); });
// ---------------------------------------------------------------- frame
CH.drop(35.3); SL.hit(T_BONK, V3(1, 0, 0)); SL.mood('overcast');
const SPL = document.createElement('canvas'); SPL.width = w; SPL.height = h; const sg = SPL.getContext('2d');
const PREV = document.createElement('canvas'); PREV.width = w; PREV.height = h; const pg2 = PREV.getContext('2d');
const ALL = [...KOS, ...TKS, ...EKS];
const hideAll = () => { for (const K of KOS) K.show(false); for (const a of TKS) a.root.visible = false; for (const c of EKS) c.root.visible = false; UMB.forEach(u => u.visible = false); };
const isKO = a => KOS.includes(a), isEK = a => EKS.includes(a);
// the father reflection: only the mirror pass sees him (and not Kirito) for 6 frames on "disaster"
let FA_SWAP = false;
{ const mir = BS.glassPane.mirror, ob = mir.onBeforeRender; mir.onBeforeRender = function (...a) { if (!FA_SWAP) return ob.apply(this, a); const kv = KH.root.visible; KH.root.visible = false; FA.root.visible = true; ob.apply(this, a); KH.root.visible = kv; FA.root.visible = false; }; }
function drawShot(id, t) {
  cache.clear();
  const setKey = id === 'p1' ? 'bs' : id === 'p2' ? 'ch' : id === 'p3' ? 'sl' : shotAt(t)[2], set = SETS[setKey];
  const t0 = id[0] === 'p' ? 31.75 : SH.find(s => s[0] === id)[1], u = t - t0;
  for (const k in SETS) showSet(SETS[k], SETS[k] === set);
  // set states
  CF.timeOfDay(id === 's013' ? ss(sat(u / 2.0)) : t >= 26.7 ? 1 : 0); CF.clock(id === 's013' ? 16.5 + 2 * ss(sat(u / 2.0)) : t >= 26.7 ? 18.5 : 16.5 + (t - 19) / 3600 * 60);
  CF.door(id === 's010' ? eo((t - 19.18) / .2) * (1 - eo((t - 20.2) / .35)) * .9 : 0); CF.water(t >= 28.47); CF.drinks(id === 's013' ? [0, 1, 2, 3, 4].map(i => .5 + .5 * Math.sin(t * 9 + i * 1.7)) : t >= 26.7 ? [.2, .1, .4, 0, .3] : [1, 1, .9, 1, .8]);
  if (id === 's013') CF.menuAt(V3(.3, -1.08, 1.12), V3(0, 1, .12).normalize()); else CF.menuOnTable();
  BS.tally(id === 's020' ? (t < 38.15 ? 46 * eo((t - 37.76) / .38) : 46 + sat((t - 38.17) / .17)) : t >= 38.3 ? 47 : 46, { number: t >= 38.36, underline: id === 's024' ? sat((t - 44.3) / .3) : t > 44.6 ? 1 : 0, talks: true });
  CC.signal(Math.max(1, 9 - Math.floor(t - 45)), true); CC.bag(t, 46.5);
  DOOR.rotation.z = doorAng(t);
  set.env(); (set.live || set.update)(t);
  { const dim = id === 's017' || id === 's024'; BS_AD.forEach(m => { if (dim) { m.material.color.set('#7a6a72').multiplyScalar(.55); m.layers.disable(2); } else m.layers.enable(2); }); if (dim) BS_ADL.forEach(l => l.intensity *= .25); }
  if (id === 's009' || id === 's003' || id === 's001b') RS_SPR.forEach(sp => sp.material.opacity *= .2);
  if (setKey === 'cc') { const cp = camAt(id, t, u)[0]; CC.rainAt(cp.clone()); }
  block(id, t);
  hideAll();
  const cast = CAST[id] || [];
  for (const a of cast) { if (isKO(a)) a.show(true); else a.root.visible = true; }
  if (id === 's025a' || id === 's025b' || id === 's025c') COM.forEach((c, i) => UMB[i].visible = true);
  // collisions: intended contacts per beat
  SceneCollision.beat = id === 'p1' && win(t, T_TAP - .1, T_TAP + .15) ? { allowCollisionPairs: [['GB.handR', 'KH.torso'], ['GB.forearmR', 'KH.torso']] }
    : 's013 s014 s015 s015b s012 s010'.includes(id) ? { disableSeparation: true, ignoreBounds: true } : id === 's019' && win(t, T_BONK - .1, T_BONK + .2) ? { ignoreBounds: true } : { disableSeparation: true };
  // faces + props of the tk cast
  const hf = 'normal, level, smirk';
  HA.face = id === 's015b' ? (LHa.talking(t) ? 'half, level, talk' : 'half, level, dash') : id === 's008' ? (t > 16.75 ? 'half, frown, frown' : 'normal, frown, frown') : id === 's005' ? 'half, frown, dash' : (id === 's012' ? 'happy, raised, smirk' : id === 's015' ? (LHa.talking(t) ? 'half, level, talk' : 'half, level, dash') : (LHa.talking(t) ? 'normal, raised, talk' : 'normal, raised, smirk'));
  HA.live = { blink: blinkAt(t, 5) ? 1 : 0, gaze: id === 's015' ? [.4, -.2] : [0, 0], open: openOf(LHa, t) };
  HA.phone = 's001a s001b s008 s005 s010'.includes(id) ? 'R' : null;
  BE.face = id === 's004' ? (LBe.talking(t) ? 'normal, sad, talk' : 'normal, sad, smile') : id === 's009' ? 'normal, raised, dash' : id === 's008' ? 'normal, sad, dash' : 'happy, level, smile';
  BE.live = { blink: blinkAt(t, 6) ? 1 : 0, gaze: [0, 0], open: openOf(LBe, t) }; BE.phone = id === 's004' ? 'R' : null;
  CG.forEach((a, i) => { const st = id === 's015' || id === 's015b' || (id === 's012' && t > 23.2); a.face = st ? 'normal, raised, dash' : id === 's013' ? ['happy, up, laugh', 'happy, level, smile', 'half, level, smile'][Math.floor(hsh(Math.floor(t * 10) + i) * 3)] : 'happy, level, smile';
    a.live = { blink: blinkAt(t, 10 + i) ? 1 : 0, gaze: st ? [0, 0] : [-.2, 0] }; a.seat = .48 / cs(a); a.phone = id === 's013' && hsh(Math.floor(t * 10) * 3 + i * 17) > .66 ? 'R' : null; });
  GB.face = id === 's017' ? (t > 33.55 ? 'half, raised, smirk' : 'normal, raised, o') : 'normal, level, smile'; GB.live = { blink: blinkAt(t, 12) ? 1 : 0, gaze: [0, 0] }; GB.phone = id === 's017' && t > 33.95;
  GC.face = 'happy, level, smile'; GC.live = { blink: blinkAt(t, 13) ? 1 : 0, gaze: [.2, 0] };
  GG.face = id === 's019' ? (t > T_BONK ? 'wide, up, o' : win(t, 36.9, 37.6) ? 'happy, level, talk' : 'happy, level, smile') : 'normal, raised, o'; GG.live = { blink: blinkAt(t, 14) ? 1 : 0, open: win(t, 37.1, 37.55) ? .5 + .5 * Math.sin(t * 30) : 0 };
  GG.glove = id === 'p3' ? (t < 32.2 ? 'free' : 'held') : 'held';
  YU.face = 'normal, level, dash'; YU.live = { gaze: [0, -.6] };
  // pose everyone on stage (KL hit-stop: 3 frames frozen at the contact)
  for (const a of cast) {
    if (isKO(a)) { const tp = a === KL && win(t, T_BONK, T_BONK + .1) ? T_BONK : t; a.draw(tp); }
    else if (isEK(a)) a.poseVisual(rig(a.who, t), t);
    else { if (a === GG && id === 'p3' && t < 32.2) { KL.ch.o.glR.updateWorldMatrix(true, false); GG.gloveFree = { pos: KL.ch.o.glR.getWorldPosition(V3()).add(V3(0, 0, .03)), quat: KL.ch.o.glR.getWorldQuaternion(new THREE.Quaternion()) }; } tkPose(a, t); }
  }
  if (FA_SWAP) { FA.glassesOn = 1; FA.comb = false; FA.root.visible = true; FA.poseVisual(rig('FA', t), t); FA.root.visible = false; }
  // props
  const onHand = (ob, K, s = 'R', rz = PI / 2, off = null) => { const gl0 = K.ch ? K.ch.o['gl' + s] : K.o['gl' + s]; gl0.updateWorldMatrix(true, false); ob.position.copy(gl0.getWorldPosition(V3())); ob.quaternion.copy(gl0.getWorldQuaternion(new THREE.Quaternion())); ob.rotateZ(rz); if (off) ob.translateX(off); };
  BRUSH.visible = setKey === 'rs' && 's001a s005 s003 s006 s008 s004'.includes(id) && KA.root.visible; if (BRUSH.visible) onHand(BRUSH, KA);
  HB.visible = setKey === 'rs' && 's001a s003 s007 s009'.includes(id);
  if (HB.visible) { if (id === 's007') { const a = KA.ch.o.glL.getWorldPosition(V3()), b = KA.ch.o.glR.getWorldPosition(V3()); HB.position.copy(a.lerp(b, .5)).add(V3(0, 0, .02)); HB.rotation.set(0, -.5, 0); }
    else if (id === 's009' && t >= 18.7) { HB.position.copy(TOWER_TOP).add(V3(0, 0, .0)); HB.rotation.set(0, 0, 1); }
    else if (id === 's009') { onHand(HB, KA, 'R', 0); HB.rotation.set(0, 0, 0); HB.position.add(V3(0, 0, .03)); }
    else { onHand(HB, KA, 'L', 0); HB.rotation.set(0, 0, 0); HB.position.add(V3(0, 0, .02)); } }
  TB[TB.length - 1].position.x = id === 's006' && t > 13.15 ? .012 * Math.exp(-(t - 13.15) * 6) * Math.sin((t - 13.15) * 40) : 0;
  DRIP.visible = id === 's007' && win(t, 14.25, 14.75); if (DRIP.visible) { const a = t - 14.25; DRIP.position.copy(HB.position).add(V3(.0, 0, -.01 - 4.9 * Math.max(0, a - .2) ** 2)); DRIP.scale.set(1, 1, 1 + Math.min(1, a * 4)); }
  BOOKS.forEach((b, i) => { b.visible = false; });
  if ('s010 s011a s011b s012'.includes(id)) { const a = KH.ch.o.glL.getWorldPosition(V3()), b = KH.ch.o.glR.getWorldPosition(V3()), c = a.lerp(b, .5); const Y = HOME.KH[1] + rig('KH', t).p.yaw;
    const fwd = V3(Math.cos(Y), Math.sin(Y), 0), TD = [22.75, 23.3, 24.0];
    BOOKS.forEach((bk, i) => { bk.visible = true; let p = c.clone().addScaledVector(fwd, .06).add(V3(0, 0, .02 + i * .048)); let rz = Y + (i - 1) * .06, rx = 0;
      if (id === 's012') { const k = sat((t - TD[2 - i] + .25) / .25); const land = c.clone().addScaledVector(fwd, .25 + i * .07).setZ(.025 + (2 - i) * .0); const fall = k * k;
        if (k > 0) { p = p.lerp(land, fall); rx = fall * PI / 2 * (i % 2 ? 1 : -1) * 0 ; rz += k * (i - 1) * .7; } }
      bk.position.copy(p); bk.rotation.set(rx, 0, rz); }); }
  CHALK.visible = setKey === 'bs' && 's020 s024'.includes(id) && !(id === 's024' && t > 44.62); if (CHALK.visible) onHand(CHALK, KH, 'R', 0, .06);
  UMB.forEach((um, i) => { if (!um.visible) return; const c = COM[i]; c.o.glR.updateWorldMatrix(true, false); um.position.copy(c.o.glR.getWorldPosition(V3())).add(V3(0, 0, -.12)); um.rotation.set(.08 * Math.sin(t * 2 + i), .1 * Math.cos(t * 1.7 + i), 0); });
  PG.root.visible = setKey === 'bs'; if (PG.root.visible) PG.update(t);
  // camera
  const [p, q, lens, dof, up] = camAt(id, t, u); look(p, q, lens); if (up) { cam.up.copy(up); cam.lookAt(q); cam.updateProjectionMatrix(); }
  grade(t, 0, dof || null);
  return { id, u };
}
function overlays(id, t, u) {
  if (id === 's001a' && t > .35) { HA.o.phone.g.updateWorldMatrix(true, false); const s = S2(HA.o.phone.g.getWorldPosition(V3())); banner(s[0] + 60 * PXS, s[1] - 70 * PXS, .8, 'GROUP DATE · FRIDAY · 3 vs 3', t - .35); }
  if (id === 's001b') { HA.o.phone.g.updateWorldMatrix(true, false); const s = S2(HA.o.phone.g.getWorldPosition(V3())); banner(w * .5, h * .13, 1.05, 'GROUP DATE · FRIDAY · 3 vs 3', u + .1); }
  if (id === 's004' && t > 6.25) { BE.o.phone.g.updateWorldMatrix(true, false); const s = S2(BE.o.phone.g.getWorldPosition(V3())); twinkle(s[0], s[1], 60 * PXS, t - 6.25, 5); }
  if (id === 's006') { const s = S2(V3(1.42, 3.0, .6 + 1.5 * ss(sat(u / 2.3)))); ST.odometer(clamp(s[0] + 90 * PXS, w * .2, w * .8), clamp(s[1], h * .25, h * .75), 11000, sat((t - 11.1) / 1.45), .85); }
  if (id === 's009' && t > 18.8) { const b = benHead(BE).add(V3(.05, -.1, .16)), s = S2(b); ST.sweatDrop(s[0], s[1], .55, t - 18.8, 18 * PXS); }
  if (id === 's009' && win(t, 18.7, 18.85)) { const s = S2(TOWER_TOP.clone().add(V3(0, 0, .06))); ST.speedLines(s[0], s[1], t - 18.7, .45, 'radial', { col: 'rgba(255,255,255,.9)', r0: .04, n: 12 }); }
  if (id === 's011a') phoneInsert(u);
  if (id === 's015b' && t > 30.4) { const c = cafeGirlHead(CG[1]).add(V3(.12, 0, .2)), s = S2(c); ST.sweatDrop(s[0], s[1], 1.0, t - 30.4, 26 * PXS); }
  if (id === 's017') { dustGhost(BUS_K, PI, t - T_SPIN); }
  if (id === 's017' && u > .97) ST.speedLines(w / 2, h / 2, u, .9, 'h', { col: 'rgba(240,240,240,.85)' });
  if (id === 's018' && u < .08) ST.speedLines(w / 2, h / 2, u, .9, 'h', { col: 'rgba(240,240,240,.85)' });
  if (id === 's018' && u > 1.58) ST.speedLines(w / 2, h / 2, u, .9, 'h', { col: 'rgba(240,240,240,.85)' });
  if (id === 's019' && u < .08) ST.speedLines(w / 2, h / 2, u, .9, 'h', { col: 'rgba(240,240,240,.85)' });
  if (id === 's019' && win(t, T_BONK - .066, T_BONK)) ST.speedLines(w * .5, h * .4, t - T_BONK, 1, 'radial');
  if (id === 's019' && win(t, T_BONK, T_BONK + .067)) { const s = S2(SLA.lampContact); ST.impactFrame(s[0], s[1], true, Math.floor(t * 15)); }
  if (id === 's019' && t > T_BONK + .1) { const hc = KL.head(), s = S2(hc.clone().add(V3(0, 0, .2))); stars(s[0], s[1], 34 * PXS, t - T_BONK); }
  if (id === 's020') { const s = S2(BA.number47.clone().add(V3(.62, 0, .05))); ST.odometer(s[0], s[1], 47, sat((t - 37.78) / .55), .75); }
  if (id === 's023' && win(t, T_FA - .05, T_FA + .25)) { const k = Math.sin(PI * sat((t - T_FA + .05) / .3)); g.save(); g.globalAlpha = .35 * k; const s = S2(BS.glassPane.centre); const gr = g.createLinearGradient(s[0] - 160 * PXS, 0, s[0] + 160 * PXS, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
  if (id === 's024' && t > 44.66) { const a = KH.ch.o.glL.getWorldPosition(V3()), s = S2(a); chalkPuff(s[0], s[1], t - 44.66); }
}
window.renderFrame = t => {
  const [id] = shotAt(t);
  FA_SWAP = id === 's023' && win(t, T_FA, T_FA + 6 / 30);
  if (id === 's016') {   // three panels slide in over the last café frame
    const kIn = i => eo((t - 31.75 - i * .14) / .22), bw = w / 3;
    drawShot('s015', 31.74); sg.clearRect(0, 0, w, h); sg.drawImage(cv, 0, 0);
    const P3 = ['p1', 'p2', 'p3'];
    for (let i = 0; i < 3; i++) { if (kIn(i) <= 0) continue; drawShot(P3[i], t); if (i === 0) { const s = S2(BUS_K.clone().add(V3(0, 0, 1))); if (t > T_SPIN) { dustGhost(BUS_K, PI, t - T_SPIN); ST.speedLines(s[0], s[1], t - T_SPIN, .8, 'h', { clear: .0 }); } }
      const x = i * bw + (1 - kIn(i)) * (w - i * bw + 20); sg.drawImage(cv, w / 3, 0, bw, h, x, 0, bw, h); sg.fillStyle = '#0e1015'; sg.fillRect(x - 4 * PXS, 0, 8 * PXS, h); }
    g.drawImage(SPL, 0, 0);
    return;
  }
  if (id === 's013') {   // the time-lapse: the frame before smears into this one (he alone is still, so he stays sharp)
    drawShot('s013', Math.max(24.58, t - 2 / 30)); pg2.clearRect(0, 0, w, h); pg2.drawImage(cv, 0, 0);
    const r = drawShot('s013', t); g.save(); g.globalAlpha = .42; g.drawImage(PREV, 0, 0); g.restore(); overlays(r.id, t, r.u); return;
  }
  const r = drawShot(id, t);
  if (id === 's017' && r.u < .1) {   // snap zoom: panel one grows to the full frame
    const k = eo(r.u / .1), ww = lerp(w / 3, w, k); sg.clearRect(0, 0, w, h); sg.drawImage(cv, 0, 0); g.fillStyle = '#0e1015'; g.fillRect(0, 0, w, h);
    g.drawImage(SPL, lerp(w / 3, 0, k), 0, ww, h, 0, 0, ww, h);
  }
  overlays(r.id, t, r.u);
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
