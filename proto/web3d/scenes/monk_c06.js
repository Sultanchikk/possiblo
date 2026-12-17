// monk_c06: chunk 6 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c06.yml, 41.9 s): grandpa, the photo,
// the beads, the map and the vow, the nine-second record, the thousand steps. Helper 1 (Opus). Voice clock: scenes/data/sync_monk_crush_c06.js.
// The shot table's narration prelaps its pictures by 1.0-1.8 s (negative `at`), so the cuts here follow the VOICE (like monk_c02): each picture
// lands on its sentence and its key word.
// Staging note: the set's low table and its drawer are inside the room, so the two kneel at the table just inside the open shoji (not on the
// porch); the "single ancient bonsai" is a prop on the table (this file); the drawer is the set's drawer (anchor 8, the comb), pulled far out.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | planted | key pose | lens | next match)
//  A s001  0.00- 1.00 wide from the garden through the open shoji: grandpa trims, Kirito kneels | the house | both at the table | grandpa
//          right, Kirito left | seiza | snip, snip | 24 mm slow push | grandpa's head
//  B s002  1.00- 2.10 close: the cloud brows rise on "grandfather", one tiny snip | his face | the bonsai | faces screen left | seiza |
//          brows up | 45 mm | his hand on the pot
//  C s003  2.10- 3.30 insert: the thin gold ring on the pot; the thumb turns it once on "one wife" | the ring | — | — | — | thumb roll | 50 mm
//          | the bonsai crown
//  D s004  3.30- 4.45 medium: the bonsai and grandpa; he winks at it on "bonsai" | the tree | the tree | — | seiza | wink | 32 mm | the step
//  E s005  4.45- 6.30 insert: one pair of mended wooden sandals, Kirito's sneakers parallel; a sandal tap; tilt up to Kirito inside | the
//          shoes | — | — | — | — | 40 mm tilt | Kirito kneeling
//  F s006  6.30-10.75 two-shot: Kirito asks (lip-sync); on "girl" the blush and the right hand jerks up, the left grabs it and pulls it down
//          (ANCHOR 1) | his hands | each other | Kirito left, grandpa right | seiza | hand held down | 28 mm | grandpa's face
//  G s007 10.75-13.45 grandpa close over Kirito's glowing cheek: "Ah. Your face told me." sly smile, reaches for the drawer | his smile |
//          Kirito | — | seiza | reach | 50 mm | the drawer
//  H s008 13.45-14.75 top-down insert: the drawer slides out (the comb, one tooth missing), he lifts the sepia photo; push in until it fills
//          the frame (ANCHOR 7 plant) | the photo | — | — | — | lift | 40 mm push | the photo beside his face
//  I s009 14.75-16.40 match: the photo beside grandpa's face, same tilt; he does the young monk's pose, ears glow red | the likeness | lens |
//          — | seiza | chin up, gassho | 45 mm | his tap
//  J s010 16.40-20.45 two-shot push in: two taps on the staircase ("Thousand", "Steps"); Kirito leans in, eyes wide; "Tell them I sent you"
//          | the photo | the photo | Kirito left | seiza | lean in | 30 -> 36 mm | the beads slip
//  K s011 20.45-22.45 top-down insert: the beads drop into Kirito's palm on "beads"; the map unfolds on "map"; the girl's face for 8 frames,
//          then grandpa's thumb covers it (ANCHOR 6 plant) | beads, map | — | — | — | drop, unfold, cover | 35 mm | pull out
//  L s012 22.45-23.60 medium: Kirito winds the beads round his wrist, holds the folded map; grandpa's one finger on "vow" | the finger | — |
//          — | seiza | finger up | 32 mm | grandpa's face
//  M s013 23.60-27.70 close, slow push: the vow, serious for the first time; a paper screen glows behind him | his face | Kirito | — | seiza
//          | level | 45 -> 52 mm | his hand
//  N s014 27.70-31.20 extreme close: the finger-and-thumb zero, his eye fills the hole on "zero" (ting) | the zero | lens | — | — | the O
//          | 60 mm | Kirito's face (match through the zero)
//  O s015 31.20-33.70 Kirito close: a solemn nod; the wall clock ticks nine; a pink sparkle, the blush, the self-slap on "seconds"
//          (2-frame strike, impact frame) | the clock, the hand | — | — | seiza | slap | 50 mm, grandpa soft in the foreground | impact cut
//  P s016 33.70-34.70 the foot of the stairs at dawn, low crane up: Kirito in the novice robe starts climbing; the CABLE CAR sign half hidden
//          by a pine branch, the red car parked empty at the lower station; crows lift; the odometer tracks 10 . 20 . 30 | the climb | up the
//          stair | climbs screen right to left | each foot on a tread | step up | 28 mm crane | the stair into the clouds
//  Q s017 34.70-35.45 extreme wide from below: the stair climbs into the clouds, Kirito a dot; odometer rolls to 1,000 on "up" | scale | up
//          | — | — | — | 35 mm crane | the map
//  R s018 35.45-37.10 insert: the map in his hands: "1,000 DAYS . 0 THOUGHTS", the corner with the face folded under, beads on the wrist |
//          the vow | down | — | — | — | 40 mm | the valley
//  S s019 37.10-39.25 from step 300, the view down: valley, river, the tiny grey city; a white blueprint line "11 km" draws from him to it
//          | the distance | away | back to camera | both feet | stand | 30 mm high | his face
//  T s020 39.25-41.90 close, slow push in: he faces the sun, eyes closed, the first smile; behind him, soft, the empty cable hums on its
//          pylons | his smile | sun | — | both feet | breath out | 50 -> 60 mm | c07's gust
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/earthkit417.js
//#include characters/grandpa.js
//#include characters/pigeon417.js
//#include sets/tartarus/kit.js
//#include sets/grandpa_house.js
//#include sets/thousand_steps.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c06.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C06, DUR = 41.9, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {});
const LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LK = LIP('kirito'), LG = LIP('grandpa');
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
const QW = new THREE.Quaternion();

// ---------------------------------------------------------------- sets
const GH = buildGrandpaHouse(), TS = buildThousandSteps();
// the set's straw slippers on the engawa would make "one pair of shoes" two pairs: hide them (the mended sandals below are his one pair)
GH.root.traverse(m => { if (m.isMesh && Math.abs(m.position.y - 3.95) < .02 && Math.abs(m.position.z - .37) < .02) m.visible = false; });
// the thousand-steps set: find the terrain and the far ranges (for ground heights), the mist sprites and the mist base plane (hidden per shot)
let TERR = null, FAR = null, MISTBASE = null; const MISTS = [];
TS.group.traverse(m => {
  if (m.isMesh && m.geometry && m.geometry.type === 'PlaneGeometry') { const p = m.geometry.parameters; if (p.width === 580) TERR = m; else if (p.width === 9000) FAR = m; else if (p.width === 12000) MISTBASE = m; }
  if (m.isSprite && m.material && m.material.map && m.scale.x > 50) MISTS.push(m);
});
const RC = new THREE.Raycaster();
const ground = (x, y) => { RC.set(V3(x, y, 2000), V3(0, 0, -1)); const hit = RC.intersectObject(TERR, false)[0] || (FAR && RC.intersectObject(FAR, false)[0]); return hit ? hit.point.z : 0; };
TS.group.updateMatrixWorld(true);
const TCOL = TERR.geometry.attributes.color, TCOL0 = TCOL.array.slice(), TCOL1 = TCOL.array.slice();
{ const P0 = TERR.geometry.attributes.position; for (let i = 0; i < P0.count; i++) { const z = P0.getZ(i), k = clamp((60 - z) / 22, 0, 1); if (!k) continue; const n = .5 + .5 * Math.sin(P0.getX(i) * .37 + P0.getY(i) * .23);
  const tgt = [lerp(.34, .46, n), lerp(.48, .52, n), lerp(.3, .32, n)]; for (let c = 0; c < 3; c++) TCOL1[i * 3 + c] = lerp(TCOL0[i * 3 + c], tgt[c], k); } }
let tcolMode = -1; const terrColors = m => { if (m === tcolMode) return; tcolMode = m; TCOL.array.set(m ? TCOL1 : TCOL0); TCOL.needsUpdate = true; };

// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
// seiza: hips on the heels, knees forward on the floor, ankles under the seat, hands on the thighs (hand keys are hip-relative: z - .8)
const SZ = (e = {}) => KP({ hz: .3, lean: .03, LF: [-.13, .1], RF: [-.13, -.1], stepH: 0, LH: [.27, .1, .84], RH: [.27, -.1, .84], cL: .45, cR: .45, ...e });
// Kirito's face (approved face417): shot-table expressions + lip-sync + saccades
const KFACE = t => {
  const sp = LK.paramsAt(t), sac = kiritoSaccade417(t, 6);
  if (win(t, 33.56, 33.7)) return { state: 'serious', open: 0, look: { brow: [.07, .035, -.004], mouth: 'wavy', mw: .03 } };   // the slap: squeezed shut
  if (win(t, 16.75, 20.45)) return { state: 'surprised', open: 1, gaze: .1, gazeY: -.45, look: { mouth: 'o', mw: .013, mh: .02 } };   // the photo: eyes wide
  if (win(t, 9.96, 13.45)) return { state: 'serious', open: 1, ...sac, look: { brow: [.074, -.03, .006], mouth: sp ? undefined : 'wavy', mw: .03 }, mouth: sp };   // flustered
  if (win(t, 20.45, 23.6)) return { state: 'serious', open: 1, gaze: .05, gazeY: -.5, look: { brow: [.08, 0, .006] } };
  if (win(t, 32.72, 33.56)) return { state: 'serious', open: 1, gaze: .3, gazeY: .2, look: { brow: [.074, -.026, .006], mouth: 'wavy', mw: .028 } };   // the thought arrives
  if (t >= 39.25) { const op = t > 39.75 ? 0 : 1; return { state: 'serious', open: op, look: { brow: [.084, -.006, .008], mouth: 'curve', mw: .032, mc: t > 39.9 ? .02 * eo((t - 39.9) / .3) : 0 } }; }   // eyes close, then the first smile
  return { state: 'serious', open: 1, ...sac, look: { brow: win(t, 6.3, 11) ? [.074, -.022, .006] : [.08, 0, .006] }, mouth: sp };
};
const KH = kiritoOutfit417('KH', KFACE, { outfit: 'hoodie' });
const KR = kiritoOutfit417('KR', KFACE, { outfit: 'robe' });
// in the house he kneels in socks (his sneakers are on the step outside)
{ const sock = cel417('#e9e6ee', '#8d8a99', '#bdbac8', .4); for (const s of ['L', 'R']) { KH.ch.o['ft' + s].material = sock; KH.ch.o['ft' + s].scale.set(.85, .9, .8); } }
const GP = grandpa417('GP');
GP.beads = false;   // c06: his beads are on his right WRIST (shot note), the wrist bracelet below
const GPS = GP.s;
const placeEK = (ch, x, y, z, yaw) => { HOME[ch.who] = [V3(x / ch.s, y / ch.s, z / ch.s), yaw]; };
const placeKO = (K, x, y, z, yaw) => { K.root.position.set(x, y, z); HOME[K.id][1] = yaw; };
// blocking at the low table (centre 2.3, 1.7, top .36): grandpa at its -X side a little toward -Y (clear of the drawer's path), Kirito at +X
const G0 = V3(1.5, 1.4, .06), K0 = V3(2.85, 1.5, .06), GYAW = Math.atan2(K0.y - G0.y, K0.x - G0.x), KYAW = Math.atan2(G0.y - K0.y, G0.x - K0.x);
const toG = v => V3(v.x / GPS, v.y / GPS, v.z / GPS);   // world -> grandpa rig units (his root sits at the origin, scaled)

// ---------------------------------------------------------------- props
const INKW = .003;
// the single ancient bonsai on the table: a gnarled trunk, a dark glazed pot, cloud pads (grandpa's "one bonsai")
const BONSAI = new THREE.Group(); scene.add(BONSAI); BONSAI.position.set(2.1, 1.3, .36); BONSAI.rotation.z = .5;
{ const potM = cel417('#46566a', '#131a24', '#2c3846', .7), barkM = cel417('#6a4c36', '#22160c', '#4a3220', .25), leafM = cel417('#4e9440', '#173c12', '#2f6a26', .35), mossM = cel417('#6a9a44', '#22401a', null, .2);
  const pot = M(new RoundedBoxGeometry(.26, .17, .07, 3, .015), potM, INKW); pot.position.z = .035; BONSAI.add(pot);
  for (const [x, y] of [[-.11, -.07], [.11, -.07], [-.11, .07], [.11, .07]]) { const ft = M(new THREE.BoxGeometry(.03, .03, .012), potM, .002); ft.position.set(x, y, -.004); BONSAI.add(ft); }
  const moss = M(geo(...ellipGeo(.13, .085, .012, 16, 6)), mossM, .002); moss.position.z = .07; BONSAI.add(moss);
  const trunk = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.02, 0, .06), V3(.04, .01, .13), V3(-.05, -.01, .2), V3(-.01, .02, .27), V3(.07, .0, .31)]), 24, .028, 8), barkM, INKW); BONSAI.add(trunk);
  const br = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.04, 0, .19), V3(-.11, .02, .22), V3(-.16, .0, .24)]), 10, .011, 6), barkM, .002); BONSAI.add(br);
  const rootL = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.01, 0, .08), V3(-.06, .03, .072), V3(-.1, .04, .07)]), 8, .012, 6), barkM, .002); BONSAI.add(rootL);
  BONSAI.pads = [];
  for (const [x, y, z, s] of [[.08, 0, .33, .085], [-.16, .01, .26, .065], [-.02, .02, .37, .07], [.13, -.02, .27, .055], [-.07, -.03, .31, .05]]) {
    const pad = M(geo(...ellipGeo(s * 1.45, s * 1.1, s * .5, 14, 8)), leafM, INKW); pad.position.set(x, y, z); BONSAI.add(pad); BONSAI.pads.push(pad); } }
// a wall clock with a big second hand on the +X wall behind Kirito (s015: it ticks nine)
const CLOCK = new THREE.Group(); scene.add(CLOCK); CLOCK.position.set(4.76, 1.1, 1.45); CLOCK.rotation.set(0, -PI / 2, 0); CLOCK.rotateZ(-PI / 2);
const clockFace = texCanvas(256, 256, (c, ww, hh) => { c.fillStyle = '#f2ead8'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, r0 = i % 5 ? 108 : 96; c.lineWidth = i % 5 ? 2 : 6; c.beginPath(); c.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); c.lineTo(128 + Math.sin(a) * 116, 128 - Math.cos(a) * 116); c.stroke(); } });
{ const rim = M(new THREE.CylinderGeometry(.17, .17, .04, 32), cel417('#6a4428', '#24140a', null, .4), INKW); rim.rotation.x = PI / 2; rim.position.z = 0; CLOCK.add(rim);
  const face = new THREE.Mesh(new THREE.CircleGeometry(.15, 40), cel417('#ffffff', '#b8b0a0', null, 0, clockFace)); face.position.set(0, 0, .021); face.rotation.z = 0; CLOCK.add(face);
  CLOCK.hour = M(new THREE.BoxGeometry(.012, .075, .004), cel417('#2a1a10', '#0a0604'), 0, false); CLOCK.add(CLOCK.hour); CLOCK.min = M(new THREE.BoxGeometry(.009, .11, .004), cel417('#2a1a10', '#0a0604'), 0, false); CLOCK.add(CLOCK.min);
  CLOCK.sec = M(new THREE.BoxGeometry(.005, .13, .003), cel417('#c8302a', '#5a1010'), 0, false); CLOCK.add(CLOCK.sec);
  CLOCK.add(M(new THREE.CylinderGeometry(.008, .008, .01, 12).rotateX(PI / 2), cel417('#c8302a', '#5a1010'), 0, false)); CLOCK.children[CLOCK.children.length - 1].position.z = .032; }
const setHand = (m, a, len, z) => { m.rotation.set(0, 0, -a); m.position.set(Math.sin(a) * len / 2, Math.cos(a) * len / 2, z); };
const TICK0 = 31.35, TICKD = .165;   // nine ticks, the ninth on "nine" (32.67)
const ticksAt = t => t < TICK0 ? 0 : Math.min(9, Math.floor((t - TICK0) / TICKD) + 1);
// the shoes on the stone step (s005): one pair of mended wooden sandals, Kirito's white sneakers, perfectly parallel
const SHOES = new THREE.Group(); scene.add(SHOES); SHOES.position.set(2.4, 4.95, .2);
{ const woodM = cel417('#a6784a', '#4a2c14', '#7a5430', .3), strapM = cel417('#3a2a2a', '#100a0a', null, .2), tapeM = cel417('#d8d0b8', '#7a7464', null, .2), snM = cel417('#f6f4f8', '#9e9aa8', '#cfcbd6', .5), snA = cel417('#7b52dc', '#3a1e80', null, .5);
  for (const [x, i] of [[-.2, 0], [-.08, 1]]) { const sole = M(new RoundedBoxGeometry(.1, .24, .03, 2, .012), woodM, INKW); sole.position.set(x, 0, .015 + .002 * i); sole.rotation.z = .02 * (i ? -1 : 1); SHOES.add(sole);
    for (const s of [-1, 1]) { const st = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(x, -.05, .03), V3(x + s * .03, -.02, .055), V3(x + s * .046, .03, .03)]), 8, .006, 5), strapM, .0015); SHOES.add(st); }
    if (i) { const tp = M(new THREE.BoxGeometry(.03, .016, .012), tapeM, .001); tp.position.set(x + .03, -.012, .05); tp.rotation.z = .5; SHOES.add(tp); }   // the mended strap
    for (let k = 0; k < 3; k++) { const sc = new THREE.Mesh(new THREE.PlaneGeometry(.06, .003), new THREE.MeshBasicMaterial({ color: 0x5a3a20, transparent: true, opacity: .5 })); sc.position.set(x + (k - 1) * .012, .02 + k * .03, .0315); SHOES.add(sc); } }
  for (const x of [.08, .2]) { const sh = new THREE.Group(); sh.position.set(x, 0, 0); SHOES.add(sh);
    const sole = M(new RoundedBoxGeometry(.105, .27, .03, 3, .012), snM, INKW); sole.position.z = .015; sh.add(sole);
    const up = M(geo(...ellipGeo(.05, .12, .05, 16, 10)), snM, INKW); up.position.set(0, -.01, .045); sh.add(up);
    const stripe = M(new THREE.BoxGeometry(.004, .09, .018), snA, .001); stripe.position.set(x > .1 ? .05 : -.05, 0, .045); sh.add(stripe);
    const lace = M(new THREE.BoxGeometry(.04, .05, .004), cel417('#ffffff', '#a0a0a8'), .001); lace.position.set(0, .04, .093); sh.add(lace); } }
// the bead bracelet: dark brown wood with one lighter bead (BIBLE anchor note); rides a wrist (Z along the forearm) or sits as a cluster in a hand
function makeBeads(rr = .036) { const g = new THREE.Group(); scene.add(g); const wood = cel417('#6a3a1e', '#24100a', '#4a2412', 1.0), light = cel417('#c89a62', '#5a3a1a', '#9a7040', 1.0);
  for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, b = M(new THREE.SphereGeometry(.0085, 10, 8), i === 4 ? light : wood, .0018); b.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0); g.add(b); } return g; }
const BEADS = makeBeads();
// the gold wedding ring (s003) on grandpa's left ring finger
const RING = M(new THREE.TorusGeometry(.0125, .0036, 8, 22), cel417('#f2c454', '#7a5010', '#c8902a', 1.6), .0012); RING.material.side = THREE.DoubleSide;
// the OK-sign zero (s014): finger and thumb ring on grandpa's right fist (skin, ink outline)
const ZERO = new THREE.Group(); scene.add(ZERO);
{ const sk = cel417('#2a2428', '#0b090d', '#1a1618', .9); const ring = M(new THREE.TorusGeometry(.03, .0095, 10, 28), sk, .003); ZERO.add(ring);
  const stem = M(geo(...capsuleGeo(.07, .011, .011)), sk, .003); stem.position.set(0, -.03, 0); stem.rotation.x = PI; ZERO.add(stem); ZERO.ring = ring; }
// the drawer rims: the set's drawer is a block; four low walls turn its top into a tray (they ride the drawer's position)
const RIMS = new THREE.Group(); scene.add(RIMS);
{ const rm = cel417('#6a4428', '#24140a', '#4a2c18', .35); for (const [x, y, sx, sy] of [[-.195, 0, .01, .34], [.195, 0, .01, .34], [0, -.165, .4, .01], [0, .165, .4, .01]]) { const b = M(new THREE.BoxGeometry(sx, sy, .03), rm, .0015); b.position.set(x, y, .335); RIMS.add(b); }
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(.38, .32), cel417('#3a2a22', '#120a06', null, 0)); felt.position.z = .3215; RIMS.add(felt); }
const drawerX = k => 2.3 - .1 - .25 * k;
// the sepia photo (ANCHOR 7 plant): young grandpa alone on the right third at step 1000, the gate behind; the LEFT THIRD empty mist
function paintPhoto(c, ww, hh) {
  const r = rng(6061), sep = (l, a = 1) => `rgba(${Math.round(80 + 150 * l)},${Math.round(58 + 128 * l)},${Math.round(36 + 96 * l)},${a})`;
  const bg = c.createLinearGradient(0, 0, 0, hh); bg.addColorStop(0, sep(.92)); bg.addColorStop(.6, sep(.8)); bg.addColorStop(1, sep(.62)); c.fillStyle = bg; c.fillRect(0, 0, ww, hh);
  // far ridges in the mist (right two thirds)
  c.fillStyle = sep(.66, .5); c.beginPath(); c.moveTo(ww * .3, hh * .5); for (let x = ww * .3; x <= ww; x += 8) c.lineTo(x, hh * (.42 + .06 * Math.sin(x * .03) + .03 * Math.sin(x * .11))); c.lineTo(ww, hh); c.lineTo(ww * .3, hh); c.fill();
  // the gate behind him: two posts, a lintel, a two-tier roof
  const gx = ww * .74; c.fillStyle = sep(.3); c.fillRect(gx - 60, hh * .2, 12, hh * .44); c.fillRect(gx + 48, hh * .2, 12, hh * .44); c.fillRect(gx - 70, hh * .27, 140, 9);
  c.beginPath(); c.moveTo(gx - 96, hh * .2); c.quadraticCurveTo(gx, hh * .13, gx + 96, hh * .2); c.lineTo(gx + 74, hh * .16); c.quadraticCurveTo(gx, hh * .09, gx - 74, hh * .16); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(gx - 70, hh * .12); c.quadraticCurveTo(gx, hh * .06, gx + 70, hh * .12); c.lineTo(gx + 50, hh * .085); c.lineTo(gx - 50, hh * .085); c.closePath(); c.fill();
  c.fillStyle = sep(.45, .8); c.fillRect(gx - 48, hh * .3, 96, hh * .34);   // the dark gateway
  // the steps across the bottom, the top one carved 1000
  for (let i = 0; i < 6; i++) { const y = hh * (.64 + i * .065); c.fillStyle = sep(.7 - i * .05); c.fillRect(0, y, ww, hh * .065); c.fillStyle = sep(.35, .7); c.fillRect(0, y, ww, 2); }
  c.fillStyle = sep(.95); c.font = 'bold 22px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('1000', ww * .7, hh * .69);
  // young grandpa: right third, full figure, shaved round head, grey robe, prayer beads, hands together
  const fx = ww * .7, fy = hh * .64;
  c.fillStyle = sep(.52); c.beginPath(); c.moveTo(fx - 26, fy - 104); c.lineTo(fx + 26, fy - 104); c.lineTo(fx + 36, fy - 4); c.lineTo(fx - 36, fy - 4); c.closePath(); c.fill();   // robe
  c.fillStyle = sep(.38); c.fillRect(fx - 28, fy - 64, 56, 7);   // sash
  c.fillStyle = "#1a120a"; c.beginPath(); c.arc(fx, fy - 126, 22, 0, 7); c.fill();   // head (dark skin, shaved)
  c.fillStyle = sep(.12); c.fillRect(fx - 6, fy - 108, 12, 8);
  c.fillStyle = sep(.12); c.beginPath(); c.ellipse(fx, fy - 82, 7, 12, 0, 0, 7); c.fill();   // hands together
  c.strokeStyle = sep(.25); c.lineWidth = 3; c.beginPath(); c.arc(fx, fy - 96, 15, .3, PI - .3); c.stroke();   // beads
  c.fillStyle = sep(.12); c.fillRect(fx - 20, fy - 6, 14, 6); c.fillRect(fx + 6, fy - 6, 14, 6);   // feet
  c.fillStyle = sep(.95); c.beginPath(); c.arc(fx - 8, fy - 128, 3, 0, 7); c.arc(fx + 8, fy - 128, 3, 0, 7); c.fill();   // the channel's white eyes
  // left third: empty mist (keep it EMPTY: c12_s028 fills it)
  const ms = c.createLinearGradient(0, 0, ww * .38, 0); ms.addColorStop(0, sep(.95, .85)); ms.addColorStop(1, sep(.9, 0)); c.fillStyle = ms; c.fillRect(0, 0, ww * .38, hh * .66);
  // grain, scratches, vignette, the white border
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${r() < .5 ? '40,26,10' : '255,240,210'},${r() * .12})`; c.fillRect(r() * ww, r() * hh, 1.5, 1.5); }
  c.strokeStyle = 'rgba(255,244,220,.35)'; c.lineWidth = 1; for (let i = 0; i < 6; i++) { c.beginPath(); const x = r() * ww; c.moveTo(x, 0); c.lineTo(x + (r() - .5) * 30, hh); c.stroke(); }
  const vg = c.createRadialGradient(ww / 2, hh / 2, hh * .3, ww / 2, hh / 2, ww * .62); vg.addColorStop(0, 'rgba(60,36,14,0)'); vg.addColorStop(1, 'rgba(60,36,14,.55)'); c.fillStyle = vg; c.fillRect(0, 0, ww, hh);
  { const im = c.getImageData(0, 0, ww, hh), D = im.data; for (let i = 0; i < D.length; i += 4) for (let k = 0; k < 3; k++) D[i + k] = clamp((D[i + k] - 128) * 1.55 + 128, 0, 255); c.putImageData(im, 0, 0); }
  c.strokeStyle = '#efe6d2'; c.lineWidth = 16; c.strokeRect(8, 8, ww - 16, hh - 16);
}
const photoT = texCanvas(512, 384, paintPhoto);
const PHOTO = new THREE.Group(); scene.add(PHOTO);
{ const fr = new THREE.Mesh(new THREE.PlaneGeometry(.13, .0975), new THREE.MeshBasicMaterial({ map: photoT, toneMapped: false, fog: false })); fr.material.side = THREE.DoubleSide; PHOTO.add(fr);
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(.13, .0975), cel417('#e8e0cc', '#8a8070')); bk.position.z = -.0006; bk.rotation.x = PI; PHOTO.add(bk); }
// the hand-drawn map (ANCHOR 6 plant): mountain, zigzag stair, temple at the top; "1,000 DAYS . 0 THOUGHTS"; the girl's face bottom-left
function paintMap(c, ww, hh, folded) {
  const r = rng(6062); c.fillStyle = '#efe3c4'; c.fillRect(0, 0, ww, hh); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '120,90,40' : '255,250,230'},${r() * .1})`; c.fillRect(r() * ww, r() * hh, 2, 2); }
  c.strokeStyle = 'rgba(150,120,70,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ww / 2, 0); c.lineTo(ww / 2, hh); c.stroke();   // the fold
  const ink = '#1d1610'; c.strokeStyle = ink; c.lineCap = 'round'; c.lineJoin = 'round';
  // the mountain
  c.lineWidth = 7; c.beginPath(); c.moveTo(ww * .06, hh * .92); c.quadraticCurveTo(ww * .3, hh * .55, ww * .5, hh * .26); c.quadraticCurveTo(ww * .7, hh * .5, ww * .96, hh * .9); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(ww * .62, hh * .55); c.quadraticCurveTo(ww * .72, hh * .62, ww * .8, hh * .8); c.stroke();
  // the zigzag stair from the foot (bottom-left of the mountain) to the temple
  const zz = [[.24, .9], [.46, .82], [.3, .72], [.52, .62], [.38, .52], [.54, .42], [.47, .33]]; c.lineWidth = 5; c.beginPath(); zz.forEach(([x, y], i) => i ? c.lineTo(ww * x, hh * y) : c.moveTo(ww * x, hh * y)); c.stroke();
  c.lineWidth = 2; for (let i = 0; i < zz.length - 1; i++) for (let k = 1; k < 6; k++) { const u = k / 6, x = lerp(zz[i][0], zz[i + 1][0], u) * ww, y = lerp(zz[i][1], zz[i + 1][1], u) * hh; c.beginPath(); c.moveTo(x - 5, y - 6); c.lineTo(x + 5, y + 6); c.stroke(); }
  // the temple at the top
  const tx = ww * .5, ty = hh * .24; c.fillStyle = ink; c.beginPath(); c.moveTo(tx - 40, ty + 4); c.quadraticCurveTo(tx, ty - 18, tx + 40, ty + 4); c.lineTo(tx + 28, ty - 6); c.lineTo(tx - 28, ty - 6); c.fill(); c.fillRect(tx - 24, ty + 4, 6, 22); c.fillRect(tx + 18, ty + 4, 6, 22);
  // the vow in grandpa's brush hand
  c.fillStyle = ink; c.font = 'italic 900 34px "DejaVu Serif", Georgia, serif'; c.textAlign = 'center'; c.save(); c.translate(ww * .5, hh * .1); c.rotate(-.02); c.fillText('1,000 DAYS \u00b7 0 THOUGHTS', 0, 0); c.restore();
  // a little arrow and 11 km toward the city (bottom right)
  c.lineWidth = 3; c.beginPath(); c.moveTo(ww * .7, hh * .93); c.lineTo(ww * .9, hh * .93); c.lineTo(ww * .87, hh * .9); c.moveTo(ww * .9, hh * .93); c.lineTo(ww * .87, hh * .96); c.stroke();
  // the girl's face, bottom-left at the foot of the stairs (young grandma): round face, short bob, a small white flower clip, a mole under
  // her left eye, dimples, a smile
  const fx = ww * .13, fy = hh * .8, R0 = 34;
  c.fillStyle = '#2a1c14'; c.beginPath(); c.moveTo(fx - R0 - 6, fy + 12); c.quadraticCurveTo(fx - R0 - 10, fy - R0 - 12, fx, fy - R0 - 10); c.quadraticCurveTo(fx + R0 + 10, fy - R0 - 12, fx + R0 + 6, fy + 12); c.lineTo(fx + R0 - 4, fy + 14); c.lineTo(fx - R0 + 4, fy + 14); c.fill();   // the bob
  c.fillStyle = '#f2e4c8'; c.beginPath(); c.arc(fx, fy + 4, R0 - 6, 0, 7); c.fill(); c.lineWidth = 3; c.strokeStyle = ink; c.stroke();
  c.fillStyle = '#2a1c14'; c.beginPath(); c.moveTo(fx - R0 + 4, fy - 6); c.quadraticCurveTo(fx - 6, fy - 26, fx + 10, fy - 14); c.quadraticCurveTo(fx + 20, fy - 26, fx + R0 - 4, fy - 6); c.lineTo(fx + R0 - 2, fy - 22); c.quadraticCurveTo(fx, fy - R0 - 6, fx - R0 + 2, fy - 22); c.fill();   // fringe
  c.fillStyle = '#ffffff'; c.strokeStyle = ink; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; c.beginPath(); c.arc(fx + 22 + Math.cos(a) * 5, fy - 20 + Math.sin(a) * 5, 4, 0, 7); c.fill(); c.stroke(); } c.fillStyle = '#e8c040'; c.beginPath(); c.arc(fx + 22, fy - 20, 2.5, 0, 7); c.fill();   // flower clip
  c.strokeStyle = ink; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.arc(fx + s * 11, fy + 2, 5, PI * 1.1, PI * 1.9); c.stroke(); }   // smiling eyes
  c.fillStyle = ink; c.beginPath(); c.arc(fx + 12, fy + 11, 1.8, 0, 7); c.fill();   // the mole under her left eye (screen right)
  c.lineWidth = 2.5; c.beginPath(); c.arc(fx, fy + 12, 11, .25 * PI, .75 * PI); c.stroke();   // smile
  for (const s of [-1, 1]) { c.beginPath(); c.arc(fx + s * 15, fy + 15, 2, 0, 7); c.stroke(); }   // dimples
  if (folded) {   // s018: the bottom-left corner folded under (he never sees the face): the paper's back shows in a triangle with a fold shadow
    
    c.fillStyle = 'rgba(0,0,0,0)'; c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.moveTo(0, hh * .45); c.lineTo(ww * .4, hh); c.lineTo(0, hh); c.closePath(); c.fill(); c.globalCompositeOperation = 'source-over';
    c.strokeStyle = 'rgba(90,70,40,.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, hh * .45); c.lineTo(ww * .4, hh); c.stroke(); }
}
const MW = .32, MH = .24;
const mapT = texCanvas(512, 384, (c, ww, hh) => paintMap(c, ww, hh, false)), mapTF = texCanvas(512, 384, (c, ww, hh) => paintMap(c, ww, hh, true));
const paperBack = cel417('#e6d8b8', '#8a7a5a', null, 0);
function halfPlane(tex, u0, u1) { const g2 = new THREE.PlaneGeometry(MW / 2, MH), uv = g2.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, lerp(u0, u1, uv.getX(i))); const m = new THREE.Mesh(g2, cel417('#ffffff', '#a89a7a', null, 0, tex)); m.material.transparent = true; m.material.alphaTest = .5; return m; }
const MAP = new THREE.Group(); scene.add(MAP);
MAP.right = new THREE.Group(); MAP.add(MAP.right); MAP.left = new THREE.Group(); MAP.add(MAP.left);
{ const rf = halfPlane(mapT, .5, 1); rf.position.x = MW / 4; MAP.right.add(rf); const rb = new THREE.Mesh(new THREE.PlaneGeometry(MW / 2, MH), paperBack); rb.rotation.x = PI; rb.position.set(MW / 4, 0, -.0005); MAP.right.add(rb);
  const lf = halfPlane(mapT, 0, .5); lf.position.x = -MW / 4; MAP.left.add(lf); const lb = new THREE.Mesh(new THREE.PlaneGeometry(MW / 2, MH), paperBack); lb.rotation.x = PI; lb.position.set(-MW / 4, 0, -.0005); MAP.left.add(lb); }
const MAPF = new THREE.Group(); scene.add(MAPF);   // the robe-phase map (s018): corner folded under
{ const g2 = new THREE.PlaneGeometry(MW, MH), m = new THREE.Mesh(g2, cel417('#ffffff', '#a89a7a', null, 0, mapTF)); m.material.transparent = true; m.material.alphaTest = .5; MAPF.add(m);
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), paperBack); bk.rotation.x = PI; bk.position.z = -.0005; MAPF.add(bk);
  const flap = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V3(-MW / 2, MH * .05, -.001), V3(-MW / 2 + MW * .4, -MH / 2, -.001), V3(-MW / 2, -MH / 2, -.001)]), paperBack); flap.geometry.computeVertexNormals(); flap.material = cel417('#d8c8a4', '#8a7a5a'); flap.material.side = THREE.DoubleSide; MAPF.add(flap); }
const FOLDED = new THREE.Group(); scene.add(FOLDED);   // the folded map in Kirito's hand (s012)
{ const a = new THREE.Mesh(new THREE.PlaneGeometry(MW / 4, MH / 2), cel417('#efe3c4', '#9a8a68')); a.material.side = THREE.DoubleSide; FOLDED.add(a); FOLDED.add(new THREE.Mesh(new THREE.EdgesGeometry(a.geometry), new THREE.LineBasicMaterial({ color: 0x5a4a30 }))); }

// ---------------------------------------------------------------- the thousand steps: positions, the cable car plant (not in the set: this file)
const SP = n => TS.stepPoint(n), FWD = sp => V3(Math.cos(sp.heading), Math.sin(sp.heading), 0), LEFT = sp => V3(-Math.sin(sp.heading), Math.cos(sp.heading), 0);
const tread = n => { const sp = SP(n); return sp.pos.clone().addScaledVector(FWD(sp), -sp.run * .5); };   // the centre of tread n (top)
const S300 = SP(300), K300 = tread(300), SUN = TS.sun.clone(); SUN.z = 0; SUN.normalize();
// the cable line: lower station beside the foot, an angle pylon on the anti-sun side of step 300 (so it hums behind him in s020), the top station
// below the temple wall; pylons on the ground, the cable sagging between them
const S1 = SP(1), FOOT = tread(1);
const stLow = FOOT.clone().addScaledVector(LEFT(S1), -7).addScaledVector(FWD(S1), 2.5); stLow.z = ground(stLow.x, stLow.y);
const anglePt = K300.clone().addScaledVector(SUN, -45); anglePt.z = ground(anglePt.x, anglePt.y);
const stTop = V3(-42, -31, 0); stTop.z = ground(stTop.x, stTop.y);
const CABLE = [], PYLONS = [];
{ const legs = [[stLow, anglePt], [anglePt, stTop]]; const tops = [];
  legs.forEach(([a, b], li) => { const n = Math.max(2, Math.round(a.distanceTo(b) / 70)); for (let i = li ? 1 : 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); p.z = ground(p.x, p.y); tops.push(p); } });
  tops.forEach((p, i) => { const end = i === 0 || i === tops.length - 1; p.top = p.z + (end ? 6 : p.distanceTo(anglePt) < 1 ? 6 : 16); });
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < tops.length - 1; i++) { const a = tops[i], b = tops[i + 1]; for (let k = 1; k < 10; k++) { const u = k / 10, x = lerp(a.x, b.x, u), y = lerp(a.y, b.y, u), gz = ground(x, y), cz = lerp(a.top, b.top, u) - 1.2 * Math.sin(PI * u); if (cz < gz + 6) { const d = gz + 6 - cz; a.top += d; b.top += d; } } }
  for (let i = 0; i < tops.length - 1; i++) { const a = tops[i], b = tops[i + 1]; for (let k = 0; k <= 20; k++) { const u = k / 20; CABLE.push(V3(lerp(a.x, b.x, u), lerp(a.y, b.y, u), lerp(a.top, b.top, u) - 1.2 * Math.sin(PI * u))); } }
  PYLONS.push(...tops); }
const CAB = new THREE.Group(); scene.add(CAB);
{ const steel = cel417('#8a8e98', '#2a2c34', '#5a5e68', .6), wood = cel417('#7a5034', '#2a160a', '#4a2e1a', .3), red = cel417('#d8322a', '#6a0e0c', '#a82018', .8), glass = cel417('#bcd8e8', '#4a6a80', null, .9), roofM = cel417('#4a5060', '#16181e');
  for (const off of [-.6, .6]) { const pts = CABLE.map(p => p.clone().add(V3(0, 0, off * .0))).map((p, i) => { const d = (CABLE[Math.min(i + 1, CABLE.length - 1)].clone().sub(CABLE[Math.max(i - 1, 0)])).normalize(); return p.clone().add(V3(-d.y, d.x, 0).multiplyScalar(off)); });
    const tube = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, .045, 5), cel417('#2a2a30', '#08080a'), .01); CAB.add(tube); }
  PYLONS.forEach((p, i) => { if (i === 0 || i === PYLONS.length - 1) return; const hgt = p.top - p.z + .4; const mast = M(new THREE.CylinderGeometry(.35, .6, hgt, 6).rotateX(PI / 2), steel, .02); mast.position.set(p.x, p.y, p.z + hgt / 2); CAB.add(mast);
    const arm = M(new THREE.BoxGeometry(.4, 2.4, .4), steel, .015); const nx = PYLONS[i + 1].clone().sub(PYLONS[i - 1]); arm.position.set(p.x, p.y, p.top + .2); arm.rotation.z = Math.atan2(nx.y, nx.x); CAB.add(arm); });
  // the lower station: a timber shed with a tiled roof and a platform; the red car parked in it, empty
  const st = new THREE.Group(); st.position.copy(stLow); st.rotation.z = Math.atan2(PYLONS[1].y - stLow.y, PYLONS[1].x - stLow.x); CAB.add(st); CAB.lowStation = st;
  const plat = M(new THREE.BoxGeometry(6, 4.4, 3), cel417('#9a9a94', '#3a3a3a'), .01); plat.position.z = -1.0; st.add(plat);
  for (const [x, y] of [[-2.8, -2], [2.8, -2], [-2.8, 2], [2.8, 2]]) { const post = M(new THREE.BoxGeometry(.25, .25, 5.2), wood, .01); post.position.set(x, y, 2.85); st.add(post); }
  const roof = M(new THREE.ConeGeometry(4.6, 1.6, 4).rotateX(PI / 2), roofM, .02); roof.rotation.y = 0; roof.rotation.z = PI / 4; roof.scale.set(1, .75, 1); roof.position.z = 6.2; st.add(roof);
  const back = M(new THREE.BoxGeometry(6, .15, 3.2), wood, .01); back.position.set(0, 2.05, 2.1); st.add(back);
  const car = new THREE.Group(); car.position.set(.6, 0, 1.2); st.add(car); CAB.car = car;
  const body = M(new RoundedBoxGeometry(2.6, 1.9, 2.0, 4, .25), red, .02); body.position.z = 1.0; car.add(body);
  for (const s of [-1, 1]) { const win2 = M(new THREE.BoxGeometry(2.1, .02, .75), glass, .006); win2.position.set(0, s * .96, 1.35); car.add(win2); }
  for (const s of [-1, 1]) { const win3 = M(new THREE.BoxGeometry(.02, 1.4, .75), glass, .006); win3.position.set(s * 1.31, 0, 1.35); car.add(win3); }
  const band = M(new THREE.BoxGeometry(2.64, 1.94, .12), cel417('#f4efe4', '#8a8478'), .006); band.position.z = .55; car.add(band);
  const hanger = M(new THREE.BoxGeometry(.14, .14, 2.6), steel, .01); hanger.position.z = 3.2; car.add(hanger);
  const grip = M(new THREE.BoxGeometry(.9, .3, .3), steel, .01); grip.position.z = 4.5; car.add(grip);
  // the sign "CABLE CAR ->" at the foot of the stairs, half hidden by a pine branch
  const signT = texCanvas(256, 96, (c, ww, hh) => { c.fillStyle = '#8a5a34'; c.fillRect(0, 0, ww, hh); c.strokeStyle = '#3a2210'; c.lineWidth = 6; c.strokeRect(3, 3, ww - 6, hh - 6);
    c.fillStyle = '#f4ead0'; c.font = 'bold 34px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CABLE CAR \u2192', ww / 2, hh / 2 + 2); });
  const sgn = new THREE.Group(); const sp1 = FOOT.clone().addScaledVector(LEFT(S1), -2.7).addScaledVector(FWD(S1), -1.2); sp1.z = ground(sp1.x, sp1.y); sgn.position.copy(sp1); { const pc = FOOT.clone().addScaledVector(FWD(S1), -9.5).addScaledVector(LEFT(S1), 1.6).sub(sp1); sgn.rotation.z = Math.atan2(pc.y, pc.x) - PI / 2; } CAB.add(sgn); CAB.sign = sgn;
  const pole = M(new THREE.BoxGeometry(.09, .09, 1.5), wood, .006); pole.position.z = .75; sgn.add(pole);
  const board = M(new THREE.BoxGeometry(.9, .04, .34), wood, .006); board.position.set(0, 0, 1.35); sgn.add(board);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.86, .32), cel417('#ffffff', '#8a7a6a', null, 0, signT)); face.position.set(0, .022, 1.35); face.rotation.x = PI / 2; face.rotation.y = PI; face.rotation.z = 0; sgn.add(face);
  const face2 = face.clone(); face2.rotation.set(PI / 2, 0, 0); face2.position.y = -.022; sgn.add(face2);
  const pineM = cel417('#3e6a48', '#142a24', '#24443a'), barkM = cel417('#5a3a2a', '#1e140e');
  const branch = new THREE.Group(); branch.position.set(.55, -.35, 2.1); sgn.add(branch); CAB.branch = branch;
  const bt = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(1.4, .3, .5), V3(.6, .1, .05), V3(-.1, -.05, -.25)]), 10, .035, 6), barkM, .004); branch.add(bt);
  for (const [x, y, z, s] of [[.1, -.08, -.3, .32], [.5, .0, -.12, .36], [-.12, -.1, -.5, .26], [.9, .15, .2, .3]]) { const pd = M(geo(...ellipGeo(s * 1.4, s, s * .45, 12, 8)), pineM, .006); pd.position.set(x, y, z); branch.add(pd); } }
// the tiny grey city in the valley 11 km away (s019), a river that runs toward it
const CITY = new THREE.Group(); scene.add(CITY);
const downDir = FWD(S300).multiplyScalar(-1);
const CITYC = K300.clone().addScaledVector(downDir, 900).addScaledVector(V3(-downDir.y, downDir.x, 0), 160); CITYC.z = ground(CITYC.x, CITYC.y);
{ const r = rng(611), grey = cel417('#9aa0aa', '#4a505c', '#7a808a', .3), grey2 = cel417('#b4b8c0', '#5a5e68', null, .3);
  for (let i = 0; i < 160; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 90, x = CITYC.x + Math.cos(a) * d, y = CITYC.y + Math.sin(a) * d, hh2 = 8 + r() * r() * 50, b = M(new THREE.BoxGeometry(8 + r() * 10, 8 + r() * 10, hh2), r() < .5 ? grey : grey2, .04);
    b.position.set(x, y, ground(x, y) + hh2 / 2 - .5); CITY.add(b); } }
const RIVER = new THREE.Group(); scene.add(RIVER);
{ const pts = []; const a0 = FOOT.clone().addScaledVector(downDir, 60); for (let i = 0; i <= 40; i++) { const u = i / 40, p = a0.clone().lerp(CITYC, u).addScaledVector(V3(-downDir.y, downDir.x, 0), 40 * Math.sin(u * 7) - 60 * u); p.z = ground(p.x, p.y) + .6; pts.push(p); }
  const pos = [], idx = []; pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize(), sd = V3(-q.y, q.x, 0).multiplyScalar(5 + i * .12); pos.push(...p.clone().add(sd).toArray(), ...p.clone().sub(sd).toArray()); if (i) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } });
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.setIndex(idx); g2.computeVertexNormals();
  const rv = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ color: hex('#a8c8e0'), side: THREE.DoubleSide, fog: true })); rv.position.z = .2; RIVER.add(rv); scene.add(RIVER); }
for (const o of [CAB, CITY, RIVER]) o.traverse(m => { m.userData.noCollide = true; });
// three crows at the foot (pigeon417 rebuilt black): perched on rocks by the stair, they lift off as he starts up
const crowM = cel417('#1c1c24', '#07070a', '#121218', .5);
const CROWS = [[-2.4, 3, 33.95], [3.2, 6, 34.05], [-3.6, 9, 34.12]].map(([side, along, t0], i) => {
  const perch = FOOT.clone().addScaledVector(LEFT(S1), side).addScaledVector(FWD(S1), along); perch.z = Math.max(ground(perch.x, perch.y), SP(1 + Math.round(along / S1.run)).pos.z) + .5;
  const exit = perch.clone().addScaledVector(LEFT(S1), side * 6).add(V3(0, 0, 18)).addScaledVector(FWD(S1), 20);
  const pg = pigeon417({ perch, exit, t0, dur: 1.4, seed: 30 + i });
  pg.root.traverse(m => { if (m.isMesh && m.material && m.material.side !== THREE.BackSide && !(m.material.isMeshBasicMaterial)) m.material = crowM; });
  pg.root.scale.setScalar(1.35); return pg; });
console.log('c06 probe', JSON.stringify({ run: S1.run, rise: S1.rise, foot: FOOT.toArray().map(v => +v.toFixed(2)), s1h: +S1.heading.toFixed(3), k300: K300.toArray().map(v => +v.toFixed(1)), angle: anglePt.toArray().map(v => +v.toFixed(1)), stLow: stLow.toArray().map(v => +v.toFixed(1)), city: CITYC.toArray().map(v => +v.toFixed(0)), pylons: PYLONS.length }));

// ---------------------------------------------------------------- keys (pose to pose on the chunk clock; eases, snaps on the accents, never linear mush)
// Kirito in the house (hoodie, seiza facing grandpa)
const KHOLD = (e = {}) => SZ({ RH: [.32, -.09, .86], LH: [.31, -.03, .9], cL: .9, cR: .55, hp: .07, ...e });   // the left hand pins the right wrist to the knee
const T_SLAP = 33.6;
KEYS.KH = [[0, SZ()], [6.3, SZ()], [7.25, SZ({ lean: .06, hp: .06 }), 'io'], [7.45, SZ({ lean: .13, hp: -.02 }), 'out'], [8.4, SZ({ lean: .1, hp: .03 }), 'io'],
  [9.9, SZ({ lean: .1, hp: .05, shrug: .1 })], [9.98, SZ({ lean: .1, hp: .05, shrug: .12 })],
  [10.05, SZ({ RH: [.22, -.2, 1.22], cR: .2, prR: -.6, shrug: .28, hp: -.03, lean: .08 }), 'snap'],   // "girl": the hand jerks up (2 frames)
  [10.15, SZ({ RH: [.23, -.19, 1.21], LH: [.25, -.13, 1.25], cR: .2, cL: .9, prR: -.6, shrug: .28, hp: -.03, lean: .08 }), 'snap'],   // the left hand grabs its wrist (3 frames)
  [10.55, KHOLD({ shrug: .1 }), 'out'], [10.75, KHOLD()], [13.2, KHOLD({ hp: .1 })], [13.9, SZ(), 'io'],
  [16.4, SZ()], [16.85, SZ({ lean: .32, hp: .16 }), 'out'], [19.6, SZ({ lean: .34, hp: .18 })], [20.3, SZ({ lean: .2, hp: .1 }), 'io'],
  [20.75, SZ({ lean: .5, hx: .03, RH: [.66, -.12, .96], cR: .15, prR: -1.6, hp: .3 }), 'out'], [21.3, SZ({ lean: .5, hx: .03, RH: [.66, -.12, .95], cR: .15, prR: -1.6, hp: .3 })],
  [21.36, SZ({ lean: .5, hx: .03, RH: [.66, -.12, .93], cR: .75, prR: -1.6, hp: .3 }), 'snap'],   // the beads land: the hand dips and closes
  [21.8, SZ({ lean: .18, RH: [.33, -.08, 1.08], cR: .8, prR: -.8, hp: .25 }), 'io'], [22.45, SZ({ lean: .15, RH: [.33, -.08, 1.08], cR: .8, hp: .2 })],
  // s012: the left hand winds the beads round the right wrist (two loops), then takes the folded map
  [22.62, SZ({ lean: .12, RH: [.34, -.06, 1.1], LH: [.33, -.1, 1.16], cL: .5, cR: .8, hp: .22 }), 'out'], [22.76, SZ({ lean: .12, RH: [.34, -.06, 1.1], LH: [.36, -.02, 1.08], cL: .5, cR: .8, hp: .22 }), 'io'],
  [22.9, SZ({ lean: .12, RH: [.34, -.06, 1.1], LH: [.33, -.1, 1.16], cL: .5, cR: .8, hp: .22 }), 'io'], [23.05, SZ({ lean: .1, RH: [.34, -.06, 1.08], LH: [.36, .06, 1.0], cL: .7, cR: .7, hp: .1 }), 'io'],
  [23.6, SZ({ lean: .08, RH: [.3, -.08, .9], LH: [.32, .08, .92], cL: .7, cR: .5, hp: .05 })], [31.2, SZ({ RH: [.29, -.09, .86], LH: [.29, .09, .86], cL: .6 })],
  [31.45, SZ({ hp: .2, lean: .06 }), 'io'], [31.75, SZ({ hp: .02 }), 'back'], [32.7, SZ({ hp: .03 })], [32.86, SZ({ hp: -.05, shrug: .15 }), 'snap'],   // a solemn nod; the thought arrives
  [33.05, SZ({ hp: -.04, shrug: .15, RH: [.24, -.16, 1.18], cR: .3, puR: .5 }), 'out'], [33.45, SZ({ RH: [.05, -.3, 1.55], cR: .12, prR: -.5, hp: .03, shrug: .1 }), 'io'],   // the hand rises to the ear
  [33.53, SZ({ RH: [.02, -.33, 1.58], cR: .12, prR: -.5, hp: .03, shrug: .1 }), 'out'],   // wind-up
  [T_SLAP, SZ({ RH: [.155, -.222, 1.38], prR: -1.1, wfR: .15, cR: .05, hyw: .28, hr: -.12, poleR: [-.2, -1, -.55], shrug: .1 }), 'snap'],   // 2-frame strike
  [DUR, SZ({ RH: [.16, -.226, 1.375], prR: -1.1, wfR: .15, cR: .05, hyw: .3, hr: -.13, poleR: [-.2, -1, -.55], shrug: .1 })]];
// Kirito on the steps (robe): a climb on the tread centres from tread 1 (P, Q), then standing at step 300 (S, T)
const CLIMB_T0 = 33.8, CLIMB_DT = .42, NSTEPS = 5;
const climbFrame = (() => { const sp = S1, o = FOOT.clone(), c = Math.cos(-sp.heading), s = Math.sin(-sp.heading);
  const loc = v => { const d = v.clone().sub(o); return [d.x * c - d.y * s, d.x * s + d.y * c, d.z]; }; return { o, yaw: sp.heading, loc }; })();
{ const tr = k => climbFrame.loc(tread(1 + k)), foot = (k, sd) => { const p = tr(k); return [p[0], p[1] + sd * .1, p[2]]; };
  const pose = (l, r, extra = {}) => { const L = foot(l, 1), R = foot(r, -1), ax = (L[0] + R[0]) / 2, ay = (L[1] + R[1]) / 2, z = Math.max(L[2], R[2]) * .65 + Math.min(L[2], R[2]) * .35;
    const sw = (l - r) * .1; return KP({ hx: ax + .06, hy: ay, hz: .9 + z, lean: .16, hp: .1, stepH: .2, LF: [L[0], L[1]], RF: [R[0], R[1]], LFz: L[2], RFz: R[2],
      LH: [.06 - sw, .22, .72], RH: [.06 + sw, -.22, .72], cL: .4, cR: .4, ...extra }); };
  const K = [[0, pose(0, 0)], [CLIMB_T0, pose(0, 0)]]; let l = 0, r = 0;
  for (let i = 1; i <= NSTEPS; i++) { if (i % 2) l = Math.max(l, r) + 1; else r = Math.max(l, r) + 1; K.push([CLIMB_T0 + i * CLIMB_DT, pose(l, r), 'io']); }
  // step 300 (S, T): standing, both feet planted; S faces downhill, T faces the sun (HOME yaw changes on the cut)
  K.push([37.09, pose(l, r)], [37.1, KP({ hp: .12 })], [39.24, KP({ hp: .14, lean: .02 })], [39.25, KP({ hp: .05, LH: [.06, .22, .72], RH: [.06, -.22, .72] })],
    [39.75, KP({ hp: -.12, lean: -.04, shrug: .12 }), 'io'], [40.6, KP({ hp: -.14, lean: -.05, shrug: .04 }), 'out'], [DUR, KP({ hp: -.13, lean: -.04 })]);
  // R (the map insert, 35.45-37.1): both hands hold the map in front of the chest (overrides the climb keys in that window)
  const MAPPOSE = KP({ hp: .32, lean: .08, LH: [.33, .16, 1.0], RH: [.33, -.16, 1.0], cL: .6, cR: .6, prL: -.9, prR: -.9 });
  KEYS.KR = K.filter(k => k[0] < 35.45 || k[0] >= 37.1); KEYS.KR.push([35.45, MAPPOSE], [37.09, add(MAPPOSE, { hp: .34 })]); KEYS.KR.sort((a, b) => a[0] - b[0]); }
// grandpa (his own rig units; the table work uses world targets through POSE_LIFE)
const GZ = (e = {}) => SZ({ lean: .08, ...e });
const TRIM = (e = {}) => GZ({ lean: .22, hp: .24, RH: [.56, -.2, 1.06], cR: .6, LH: [.56, -.06, .98], cL: .45, ...e });
KEYS.GP = [[0, TRIM()], [1.2, TRIM({ hp: .2 })], [1.32, TRIM({ hp: .1, hr: .05 }), 'out'], [2.0, TRIM({ hp: .2 })], [2.1, TRIM({ hp: .2, cL: .1, prL: .3 })], [3.25, TRIM({ hp: .2, cL: .12, prL: .3 })],
  [3.3, TRIM({ hp: .18 })], [3.65, TRIM({ hp: .08, hr: .14, lean: .16 }), 'io'], [4.3, TRIM({ hp: .1, hr: .12, lean: .16 })], [4.8, TRIM(), 'io'],
  [10.0, TRIM()], [10.82, TRIM({ hp: -.04, lean: .14 }), 'out'], [11.3, GZ({ hp: -.04, lean: .1, RH: [.4, -.14, .9], LH: [.38, .1, .88], cR: .6 }), 'io'],
  [12.9, GZ({ hp: -.02, lean: .1, hr: .06, RH: [.4, -.14, .9], LH: [.38, .1, .88], cR: .6 })], [13.42, GZ({ lean: .35, hp: .25, RH: [.5, .12, .58], cR: .4 }), 'in'],
  [13.45, GZ({ lean: .32, hp: .3 })], [14.75, GZ({ lean: .1, hp: .05 })],
  [14.76, GZ({ lean: -.04, hp: -.12, RH: [.24, -.3, 1.5], cR: .5, LH: [.3, .02, 1.2], cL: 0, prL: -1.4 })], [15.15, GZ({ lean: -.06, hp: -.16, hr: -.06, RH: [.24, -.3, 1.5], cR: .5, LH: [.3, .02, 1.22], cL: 0, prL: -1.4 }), 'back'],
  [16.39, GZ({ lean: -.06, hp: -.15, hr: -.06, RH: [.24, -.3, 1.5], cR: .5, LH: [.3, .02, 1.22], cL: 0, prL: -1.4 })],
  [16.4, GZ({ lean: .3, hp: .12 })], [20.45, GZ({ lean: .45, hp: .25 })], [22.45, GZ({ lean: .45, hp: .2 })],
  [22.6, GZ({ lean: .1, hp: .02, RH: [.36, -.14, .9], cR: .6, LH: [.36, .12, .88] }), 'io'], [22.86, GZ({ lean: .06, hp: -.04, RH: [.34, -.14, 1.5], cR: 1, ixR: 1, LH: [.36, .12, .88] }), 'snap'],   // one finger on "vow"
  [23.55, GZ({ lean: .06, hp: -.03, RH: [.34, -.14, 1.51], cR: 1, ixR: 1, LH: [.36, .12, .88] })], [24.1, GZ({ lean: .1, hp: .0, RH: [.36, -.14, .9], cR: .6, LH: [.36, .12, .88] }), 'io'],
  [24.3, GZ({ lean: .1, hp: .1 }), 'io'], [24.6, GZ({ lean: .1, hp: -.02 }), 'back'], [25.8, GZ({ lean: .12, hp: 0 })], [26.0, GZ({ lean: .14, hp: .08, RH: [.36, -.14, 1.2], cR: 1, ixR: 1 }), 'out'],
  [26.95, GZ({ lean: .14, hp: .02, RH: [.36, -.14, 1.22], cR: 1, ixR: 1 })], [27.2, GZ({ lean: .16, hp: .12, RH: [.36, -.14, 1.2], cR: 1, ixR: 1 }), 'io'], [27.7, GZ({ lean: .12, hp: 0 })],
  [31.2, TRIM()], [DUR, TRIM()]];
// world-target holds (grandpa's hands on props): POSE_LIFE writes wL / wR from the same time functions that move the props
const DRAWER_K = t => t < 13.5 ? 0 : 1.9 * eo((t - 13.5) / .35);   // the drawer slides out far (its block sits under the table top until ~1.7)
const PHOTO_IN = () => V3(drawerX(DRAWER_K(14)) + .02, 1.7 - .06, .338);   // the photo lies in the drawer beside the comb
const BEAD_DROP = V3(2.18, 1.62, .5), MAPC = V3(1.98, 1.55, .362), mapCorner = () => MAPC.clone().add(V3(-MH / 2 + .045, MW / 2 - .055, .015));
const PJ = t => V3(2.06, 1.68, .64).lerp(V3(2.12, 1.7, .364), eo((t - 19.5) / .3));   // the photo held out to Kirito, then laid on the table
const UNFOLD = t => eo((t - 21.6) / .38);   // 0 folded .. 1 open (the face shows from 21.98, 8 frames before the thumb at 22.25)
const flapEdge = t => { const b = -PI * (1 - UNFOLD(t)); return MAPC.clone().add(V3(.05, -MW / 2 * Math.cos(b), -MW / 2 * Math.sin(b) + .02)); };
const handTargets = t => {   // world targets for grandpa's hands (or null), weights eased in and out
  const T = {};
  if (win(t, 13.42, 14.75)) { const k = DRAWER_K(t), pull = V3(drawerX(k) - .21, 1.7, .3); T.R = [pull.add(V3(-.02, 0, .03)), sat((t - 13.42) / .08)];
    if (t > 13.9) { const u = eo((t - 13.9) / .25), lift = eo((t - 14.2) / .4); const p = PHOTO_IN().add(V3(.04, -.03, .03)).lerp(PHOTO_IN().add(V3(0, -.04, .16)), lift); T.R = [V3().lerpVectors(T.R[0], p, u), 1]; } }
  if (win(t, 16.4, 20.45)) { const ph = PJ(t); T.R = [ph.clone().add(V3(-.03, -.05, -.03)), t > 19.75 ? 1 - eo((t - 19.75) / .25) : 1];
    const tap = [17.46, 17.94].reduce((a, tt) => Math.max(a, Math.exp(-(((t - tt) / .06) ** 2))), 0);
    T.L = [ph.clone().add(V3(-.02, .02, .075 - .06 * tap)), sat((t - 16.6) / .3) * (t > 19.75 ? 1 - sat((t - 19.75) / .12) : 1)];
    if (t > 19.95) { const wr = gpWrist(t, 'R'); T.L = [wr.clone().add(V3(.02, .03, .03)), sat((t - 19.95) / .2)]; } }
  if (win(t, 20.45, 22.45)) { const above = BEAD_DROP.clone().add(V3(-.03, -.01, .11)); T.L = [above, 1];
    const hover = mapCorner().add(V3(-.06, .12, .1)), cover = mapCorner().add(V3(-.03, .02, .02));
    if (t > 21.4) T.L = [above.clone().lerp(hover, eo((t - 21.4) / .3)), 1];
    if (t > 22.12) T.L = [hover.clone().lerp(cover, eo((t - 22.12) / .1)), 1];
    T.R = [V3(1.9, 1.3, .5), .5]; if (t > 21.35) T.R = [V3(1.9, 1.3, .5).lerp(flapEdge(t), eo((t - 21.35) / .22)), 1]; }
  return T; };
let gpWrist = () => V3();
POSE_LIFE = (who, p, t) => {
  if (who === 'GP' && !inWrist) { const T = handTargets(t); if (!T.L && !T.R) return p; const q = { ...p };
    if (T.L) { const v = toG(T.L[0]); q.wL = [v.x, v.y, v.z, T.L[1]]; q.cL = win(t, 21.15, 21.4) ? .05 : t > 21.4 && t < 22.45 ? .15 : q.cL; if (win(t, 16.4, 19.9)) { q.ixL = 1; q.cL = 1; } }
    if (T.R) { const v = toG(T.R[0]); q.wR = [v.x, v.y, v.z, T.R[1]];  }
    return q; }
  if (who === 'KH') {   // the trembling held hand (its own will) and the trembling hand by the ear
    let a = 0, f = 23; if (win(t, 10.15, 13.6)) a = .0035 * (t < 10.6 ? 2 : 1); else if (win(t, 33.05, 33.53)) { a = .006; f = 29; }
    if (!a) return p; const q = { ...p, RH: p.RH.slice(), LH: p.LH.slice() }, dy = a * Math.sin(t * f * 2 * PI), dz = a * .6 * Math.sin(t * f * 1.7 * 2 * PI + 1);
    q.RH[1] += dy; q.RH[2] += dz; if (win(t, 10.15, 13.6)) { q.LH[1] += dy; q.LH[2] += dz; } return q; }
  return p; };
let inWrist = false;
gpWrist = (t, s) => { if (inWrist) return V3(); inWrist = true; const k = 'GPw' + t.toFixed(5); cache.delete('GP' + t.toFixed(5)); const J = rig('GP', t + 1e-4); inWrist = false; return GP.root.localToWorld(J['wr' + s].clone()); };
// grandpa's face: crinkled smile, the cloud brows, the wink (one eye: a patch over the eye + a closed arc), lip-sync
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: .014, brow: [.078, 0, .006], ...extra } });
GP.D.face.extra = (F, S, LW) => { if (!S.wink) return; const FD = GP.D.face, sd = S.wink, cx = sd * FD.eyeX, cy = FD.eyeY, r = FD.eyeR;
  F.fan(ell(cx, cy, r * 1.35, r * FD.eyeH * 1.5, 20), 2, .0062); F.stroke(quad([cx - r * 1.25, cy + .002], [cx, cy - r * .9], [cx + r * 1.25, cy + .002]), LW, LW, 0, .0068); };
GP.faceAt = t => {
  const sp = LG.paramsAt(t);
  let f;
  if (win(t, 23.6, 27.7)) f = look2('line', { mw: .028 });   // serious for the first time
  else if (win(t, 27.7, 31.2)) f = look2('smirk', { mw: .03 });
  else if (win(t, 14.75, 16.4)) f = look2('line', { mw: .022 });   // the young monk's solemn face
  else if (win(t, 11.6, 13.45)) f = look2('smirk', { mw: .032 });
  else f = look2('curve', { mc: .018, mw: .028 });
  if (sp) f.mouth = sp;
  if (win(t, 3.72, 4.08)) f.wink = 1;
  if (t > 13.45 && t < 16.4) f.gaze = .004;
  return f; };
const browUpAt = t => Math.max(win(t, 1.25, 2.2) ? eo((t - 1.25) / .12) * (1 - sat((t - 2.0) / .2)) : 0, win(t, 3.6, 4.4) ? .6 * eo((t - 3.6) / .1) : 0,
  win(t, 10.8, 11.7) ? .8 * eo((t - 10.8) / .1) * (1 - sat((t - 11.5) / .2)) : 0, win(t, 27.7, 31.2) ? .55 : 0, win(t, 16.4, 20.4) ? .5 : 0);
// the snips: blade angle on the snip times (the set's own continuous blade loop is replaced)
const SNIPS = [.35, .7, 1.48, 4.9, 5.8, 7.0, 8.2, 9.3, 33.66];
const snipAt = t => SNIPS.reduce((a, s) => Math.max(a, t >= s - .08 && t < s + .1 ? Math.sin(PI * sat((t - s + .08) / .18)) : 0), 0);

// ---------------------------------------------------------------- shots
const SH = [['A', 0, 'gh'], ['B', 1.0, 'gh'], ['C', 2.1, 'gh'], ['D', 3.3, 'gh'], ['E', 4.45, 'gh'], ['F', 6.3, 'gh'], ['G', 10.75, 'gh'], ['H', 13.45, 'gh'], ['I', 14.75, 'gh'],
  ['J', 16.4, 'gh'], ['K', 20.45, 'gh'], ['L', 22.45, 'gh'], ['M', 23.6, 'gh'], ['N', 27.7, 'gh'], ['O', 31.2, 'gh'], ['P', 33.7, 'ts'], ['Q', 34.7, 'ts'], ['R', 35.45, 'ts'], ['S', 37.1, 'ts'], ['T', 39.25, 'ts']];
const shotAt = t => { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; };
const GHEAD = () => GP.o.head.getWorldPosition(V3()), KHEAD = () => KH.ch.o.head.getWorldPosition(V3()), KRHEAD = () => KR.ch.o.head.getWorldPosition(V3());
function camAt(id, t, u) {
  switch (id) {
    case 'A': return [V3(1.75, 5.75 - .3 * ss(u / 1.0), 1.4), V3(2.2, 1.45, .7), 26, { focus: 4.2, aperture: .02 }];
    case 'B': { const g = GHEAD(); return [g.clone().add(V3(.8, .42, -.02)), g.clone().add(V3(0, 0, -.04)), 45, { focus: .88, aperture: .06 }]; }
    case 'C': { const p = GP.o.glL.getWorldPosition(V3()); return [p.clone().add(V3(.26, .34, .2)), p.clone().add(V3(.03, 0, 0)), 50, { focus: .47, aperture: .05 }]; }
    case 'D': return [V3(2.6, 2.15, .92), V3(1.9, 1.36, .66), 32, { focus: 1.0, aperture: .04 }];
    case 'E': { const k = ss(sat((t - 5.45) / .7)); const p = V3(2.45, 5.72, .62).lerp(V3(2.5, 5.75, .95), k); return [p, V3(2.38, 4.93, .24).lerp(V3(2.8, 1.7, .95), k), 40, { focus: lerp(.65, 3.9, k), aperture: .04 }]; }
    case 'F': return [V3(1.6, 3.4, 1.05), V3(2.3, 1.45, .8), 28, { focus: 2.05, aperture: .025 }];
    case 'G': { const g = GHEAD(), k = KHEAD(); const p = k.clone().add(V3(.3, .55, .08)); return [p, g.clone().add(V3(0, 0, -.03)), 50, { focus: p.distanceTo(g) - .1, aperture: .07 }]; }
    case 'H': { const k = eo((t - 14.2) / .4); const ph = PHOTO.position.clone(); const top = V3(drawerX(DRAWER_K(t)) + .02, 1.7, .33);
      const tg = top.clone().lerp(ph, k), p = top.clone().add(V3(.05, .32, .55)).lerp(ph.clone().add(V3(0, .05, .17)), k); return [p, tg, 40, { focus: p.distanceTo(tg), aperture: .04 }]; }
    case 'I': { const g = GHEAD(); return [g.clone().add(V3(.85, -.02, -.02)), g.clone().add(V3(0, -.13, -.01)), 45, { focus: .72, aperture: .06 }]; }
    case 'J': { const k = ss(u / 4.05); return [V3(1.6, 3.2 - .4 * k, 1.02 - .05 * k), V3(2.25, 1.45, .72), lerp(32, 40, k), { focus: 1.85 - .3 * k, aperture: .03 }]; }
    case 'K': { const k = ss(sat((t - 21.45) / .3)), tg = khPalm(Math.min(t, 21.4)).lerp(V3(2.0, 1.58, .37), k); return [V3(2.22, 1.98, 1.3).lerp(V3(2.2, 1.95, 1.3), k), tg, lerp(55, 38, k), { focus: .95, aperture: .03 }]; }
    case 'L': return [V3(1.6, 3.15, 1.0), V3(2.3, 1.45, .8), 32, { focus: 1.5, aperture: .03 }];
    case 'M': { const g = GHEAD(), k = ss(u / 4.1); const p = g.clone().add(V3(1.0, .62, .05).multiplyScalar(1 - .2 * k)); return [p, g.clone().add(V3(0, 0, -.03)), lerp(45, 52, k), { focus: p.distanceTo(g) - .1, aperture: .07 }]; }
    case 'N': { const g = GHEAD(), f = V3(Math.cos(GYAW), Math.sin(GYAW), 0), r = V3(Math.sin(GYAW), -Math.cos(GYAW), 0); return [g.clone().addScaledVector(f, .7).addScaledVector(r, .08).add(V3(0, 0, -.05)), g.clone().addScaledVector(r, .05).add(V3(0, 0, -.01)), 75, { focus: .55, aperture: .08 }]; }
    case 'O': { const k = KHEAD(); const p = V3(1.95, 1.22, 1.0); return [p, k.clone().add(V3(0, 0, -.04)), 40, { focus: p.distanceTo(k) - .1, aperture: .07 }]; }
    case 'P': { const k = ss(u / 1.0), a = FOOT.clone().addScaledVector(FWD(S1), -9.5).addScaledVector(LEFT(S1), 1.6); a.z = Math.max(ground(a.x, a.y), FOOT.z) + 1.5;
      const b = a.clone().add(V3(0, 0, 3.6)).addScaledVector(FWD(S1), 1.0), tg0 = FOOT.clone().addScaledVector(FWD(S1), 1.5).addScaledVector(LEFT(S1), -2.2).add(V3(0, 0, 1.4)), tg1 = tread(24).add(V3(0, 0, .5));
      return [a.lerp(b, k), tg0.lerp(tg1, k), 24, null]; }
    case 'Q': { const k = ss(u / .75), a = tread(1).addScaledVector(FWD(S1), -34).addScaledVector(LEFT(S1), -3); a.z = Math.max(ground(a.x, a.y), FOOT.z) + 6 + 5 * k;
      return [a, tread(22).add(V3(0, 0, 6 + 6 * k)), 30, null]; }
    case 'R': { const p = MAP_R_POS.clone().addScaledVector(FWD(S1), -.12).add(V3(0, 0, .5)).addScaledVector(LEFT(S1), -.42); return [p, MAP_R_POS.clone(), 35, null]; }
    case 'S': { const k = K300.clone(), back = K300.clone().sub(CITYC).setZ(0).normalize(); return [k.clone().addScaledVector(back, 5.5).add(V3(0, 0, 3.0)), k.clone().addScaledVector(back, -60).add(V3(0, 0, -9)), 30, null]; }
    case 'T': { const kh = KRHEAD(), toCam = FACE_T.clone(), k = ss(u / 2.65); const p = kh.clone().addScaledVector(toCam, 1.6 - .35 * k).add(V3(0, 0, -.3)); return [p, kh.clone().add(V3(0, 0, .1)), lerp(50, 60, k), { focus: p.distanceTo(kh), aperture: .08 }]; }
  }
}
// s020: he faces away from the cable (the cable hums behind him), toward the light
const toCable = anglePt.clone().sub(K300); toCable.z = 0; toCable.normalize();
const FACE_T = toCable.clone().multiplyScalar(-1);
const MAP_R_POS = V3(), MAPROT = PI / 2;

// ---------------------------------------------------------------- frame
window.renderFrame = t => {
  cache.clear();
  const [id, t0, setName] = shotAt(t), u = t - t0, inGH = setName === 'gh', inTS = !inGH;
  GH.show(inGH); TS.show(inTS);
  for (const o of [CAB, CITY, RIVER]) o.visible = inTS; for (const c of CROWS) c.root.visible = inTS && 'PQ'.includes(id);
  for (const o of [BONSAI, CLOCK, SHOES, RIMS, BEADS, RING, ZERO, PHOTO, MAP, FOLDED]) o.visible = inGH;
  MAPF.visible = id === 'R';
  if (inGH) {
    GH.shoji(1); GH.night(0); GH.marks(14); GH.tv(0); GH.bonsaiTurn(0); GH.drawer(DRAWER_K(t)); GH.env(); GH.live(t);
    cam.far = 200;
  } else {
    TS.env(); TS.live(t); TS.crows(1e9); terrColors('PQ'.includes(id) ? 1 : 0);
    // the mist: thin it where it would hide the valley (S, T) and the foot (P); the base plane is invisible from below anyway
    const near = 'ST'.includes(id) ? 480 : 0; for (const m of MISTS) m.visible = !(near && m.position.distanceTo(K300) < near);
    if (MISTBASE) MISTBASE.visible = !'ST'.includes(id); if (FAR) FAR.visible = !'PQR'.includes(id);
    if (id === 'P') scene.fog = new THREE.FogExp2(hex('#e2e0e4'), .012); if (id === 'Q') scene.fog = new THREE.FogExp2(hex('#dfe2ea'), .0016);
    cam.far = 9000;
  }
  cam.updateProjectionMatrix();
  // cast placement (teleports only on cuts)
  placeEK(GP, G0.x, G0.y, G0.z, GYAW); placeKO(KH, K0.x, K0.y, K0.z, KYAW);
  if ('PQR'.includes(id)) placeKO(KR, climbFrame.o.x, climbFrame.o.y, climbFrame.o.z, climbFrame.yaw);
  else { const yaw = id === 'S' ? Math.atan2(downDir.y, downDir.x) : Math.atan2(FACE_T.y, FACE_T.x); placeKO(KR, K300.x, K300.y, K300.z, yaw); }
  KH.show(inGH); KR.show(inTS); GP.root.visible = inGH;
  GP.scissors = inGH && (t < 13.42 || id === 'O'); GP.browUp = browUpAt(t);
  // pose everyone
  SceneCollision.beat = { disableSeparation: true, allowCollisionPairs: [['KH.handL', 'KH.handR'], ['KH.forearmL', 'KH.handR'], ['KH.handR', 'KH.head']] };
  if (KH.root.visible) KH.draw(t);
  if (KR.root.visible) KR.draw(t);
  if (GP.root.visible) { GP.poseVisual(rig('GP', t), t); const sn = snipAt(t); GP.o.scissors.children.forEach((c, i) => { if (i > 1) c.rotation.z = (i % 2 ? 1 : -1) * .3 * sn; }); }
  for (const c of CROWS) if (c.root.visible) c.update(t);
  // ---- props
  if (inGH) {
    // the drawer tray rims ride the set's drawer; the photo lies in it, then rides grandpa's right hand
    RIMS.position.set(drawerX(DRAWER_K(t)) - 2.3 + 2.3, 1.7, 0); RIMS.position.x = drawerX(DRAWER_K(t));
    GP.o.glR.updateWorldMatrix(true, false); GP.o.glL.updateWorldMatrix(true, false);
    const hR = GP.o.glR.getWorldPosition(V3()), hL = GP.o.glL.getWorldPosition(V3());
    PHOTO.visible = t >= 13.45 && t < 20.45;
    if (PHOTO.visible) {
      if (t < 14.12) { PHOTO.position.copy(PHOTO_IN()); PHOTO.position.x = drawerX(DRAWER_K(t)) + .02; PHOTO.rotation.set(0, 0, PI + .08); }
      else if (id === 'H') { const k = eo((t - 14.12) / .25); PHOTO.position.copy(V3(drawerX(DRAWER_K(t)) + .02, 1.64, .338).lerp(hR.clone().add(V3(0, .11, -.03)), k)); PHOTO.rotation.set(0, 0, PI + .08); }
      else if (id === 'I') { PHOTO.position.copy(hR).add(V3(.02, 0, .085)); }
      else { const lay = eo((t - 19.5) / .3); PHOTO.position.copy(PJ(t)); PHOTO.rotation.set(-.85 * (1 - lay), .45 * (1 - lay), .1); }
    }
    // the beads: on grandpa's right wrist; slipped off by his left hand (20.1); held above Kirito's palm; dropped (21.15); a fist; on Kirito's right wrist (22.75)
    const onWrist = (B, wr, el, sc = 1) => { B.position.copy(wr); B.quaternion.setFromUnitVectors(ZUP, wr.clone().sub(el).normalize()); B.scale.setScalar(sc); };
    if (t < 20.15) { const J = rig('GP', t), wr = GP.root.localToWorld(J.wrR.clone()), el = GP.root.localToWorld(J.elR.clone()); onWrist(BEADS, wr.clone().addScaledVector(wr.clone().sub(el).normalize(), -.03), el, .95); }
    else if (t < 21.15) { BEADS.position.copy(gpPalm(t)).add(V3(0, 0, -.03)); BEADS.rotation.set(.3, .2, 0); BEADS.scale.setScalar(.75); }
    else if (t < 21.32) { const k = sat((t - 21.15) / .17), a = gpPalm(t).add(V3(0, 0, -.03)), b = khPalm(t); BEADS.position.copy(a.lerp(b, k * k)); BEADS.rotation.set(.3 + k, .2, k); BEADS.scale.setScalar(.75); }
    else if (t < 22.75) { BEADS.position.copy(khPalm(t)).add(V3(0, 0, .01 * Math.max(0, Math.sin((t - 21.32) * 40)) * Math.exp(-(t - 21.32) * 12))); BEADS.rotation.set(.3, .2, 1.3); BEADS.scale.setScalar(1.0); }
    else { const J = KH.pose(t), wr = KH.world(J.wrR), el = KH.world(J.elR); onWrist(BEADS, wr.clone().addScaledVector(wr.clone().sub(el).normalize(), -.03), el, .82); }
    // the ring rides grandpa's left hand (ring finger root)
    { const fg = GP.o.f2aL; fg.updateWorldMatrix(true, false); RING.position.copy(fg.getWorldPosition(V3())); RING.quaternion.copy(fg.getWorldQuaternion(QW)); RING.translateZ(.012); } RING.visible = inGH && !win(t, 13.42, 22.45);
    // the thumb turns the ring once on "one wife" (a quarter-turn wobble on the ring) in the insert
    if (id === 'C') RING.rotateX(.25 * Math.sin(PI * sat((t - 2.45) / .45)));
    // the map: folded on the table, unfolds on "map", the face shows 8 frames, the thumb covers it; refolded into Kirito's left hand in s012
    MAP.visible = win(t, 20.45, 22.45); if (MAP.visible) { MAP.position.copy(MAPC); MAP.rotation.z = -PI / 2; MAP.right.rotation.y = -PI * (1 - UNFOLD(t)); MAP.right.position.z = .002 * (1 - UNFOLD(t)); }
    FOLDED.visible = win(t, 22.45, 31.2) && t > 22.95; if (FOLDED.visible) { KH.ch.o.glL.updateWorldMatrix(true, false); FOLDED.position.copy(KH.ch.o.glL.getWorldPosition(V3())); FOLDED.quaternion.copy(KH.ch.o.glL.getWorldQuaternion(QW)); FOLDED.rotateY(PI / 2); FOLDED.translateX(.03); }
    // the zero (s014): in front of grandpa's right eye, his right fist under it
    ZERO.visible = id === 'N' && t > 28.9; if (ZERO.visible) { const hd = GP.o.head, k = eo((t - 28.9) / .35), lean = eo((t - 30.3) / .2);
      const eyeW = hd.localToWorld(V3(R_HEAD * 1.02 * 1.04, -.064 / 1.0, .012 + .0));
      const fwd = hd.localToWorld(V3(1, 0, 0)).sub(hd.getWorldPosition(V3())).normalize();
      ZERO.position.copy(eyeW).addScaledVector(fwd, .055 - .02 * lean).add(V3(0, 0, -.16 * (1 - k))); ZERO.quaternion.setFromUnitVectors(ZUP, fwd); ZERO.rotateZ(PI / 2); }
    // clock: hands at 7:10, the second hand ticks nine times (each tick snaps 2 frames with a tiny overshoot)
    { const n = ticksAt(t), tk = t - (TICK0 + (n - 1) * TICKD), ov = n > 0 && tk < .07 ? .05 * Math.sin(tk / .07 * PI) : 0; setHand(CLOCK.hour, 7.2 / 12 * PI * 2, .075, .026); setHand(CLOCK.min, 10 / 60 * PI * 2, .11, .028); setHand(CLOCK.sec, (40 + n) / 60 * PI * 2 + ov, .13, .03); }
    // the bonsai pads breathe in the garden air; the snip trims a leaf tuft (a tiny scale pop)
    BONSAI.pads.forEach((p, i) => { p.rotation.z = .02 * Math.sin(t * 1.3 + i); });
  }
  if (id === 'R') { const J = KR.pose(t), a = KR.world(J.wrL), b = KR.world(J.wrR), c = a.clone().add(b).multiplyScalar(.5); MAP_R_POS.copy(c).add(V3(0, 0, -.005)).addScaledVector(FWD(S1), .04);
    MAPF.position.copy(MAP_R_POS); const fw = FWD(S1); MAPF.quaternion.setFromUnitVectors(ZUP, V3(0, 0, 1).addScaledVector(fw, -.9).normalize()); MAPF.rotateZ(S1.heading - PI / 2 + MAPROT); }
  // camera
  let [p, q, lens, dof] = camAt(id, t, u);
  look(p, q, lens);
  if (id === 'I') PHOTO.quaternion.copy(cam.quaternion);
  grade(t, 0, dof || null);
  // ---- 2D layer
  const kcheeks = (K, k = 1) => { const hd = K.ch.o.head, hcw = hd.getWorldPosition(V3()), hw = (a, b, l = .01) => hd.localToWorld(proj(a, b, l).clone());
    const front = hw(0, 0, 0).sub(hcw).dot(cam.position.clone().sub(hcw)) > 0, cL = S2(hw(.105, -.055)), cR = S2(hw(-.105, -.055)), hc = S2(hcw), top = S2(hcw.clone().add(V3(0, 0, R_HEAD))), sc = Math.hypot(top[0] - hc[0], top[1] - hc[1]) / 100;
    if (front && hc[2] < 1) ST.blushGlow(cL, cR, 26 * sc, k); return { hw, sc, front }; };
  // the blush: on "girl", faint through grandpa's reply (his face told him), and on the ninth second
  if (KH.root.visible && inGH) { let k = 0; if (win(t, 9.92, 13.45)) k = t < 10.75 ? .95 * eo((t - 9.92) / .1) : .55; if (win(t, 32.86, 33.7)) k = 1.0 * eo((t - 32.86) / .1); if (k) kcheeks(KH, k + .1 * Math.max(0, Math.sin(t * 2 * PI * 1.25)) ** 6); }
  // grandpa's ears glow red with the photo (young_grandpa signature)
  if (id === 'I' && t > 15.05) { const hd = GP.o.head; for (const sd of [-1, 1]) { const e = S2(hd.localToWorld(V3(-.01, sd * .215, -.01))); if (e[2] < 1) { const r = 34 * PXS * eo((t - 15.05) / .3), gg = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], r); gg.addColorStop(0, 'rgba(255,90,110,.75)'); gg.addColorStop(1, 'rgba(255,90,110,0)'); g.fillStyle = gg; g.fillRect(e[0] - r, e[1] - r, r * 2, r * 2); } } }
  // the ring glint (s003)
  if (id === 'C' && win(t, 2.6, 3.1)) { const e = S2(RING.getWorldPosition(V3())); sparkle(e[0] + 6 * PXS, e[1] - 6 * PXS, 22 * PXS * Math.sin(PI * sat((t - 2.6) / .5)), '#fff6d8'); }
  // the wink twinkle (s004)
  if (id === 'D' && win(t, 3.72, 4.2)) { const hd = GP.o.head, e = S2(hd.localToWorld(V3(R_HEAD, GP.D.face.eyeX, .03))); sparkle(e[0] - 14 * PXS, e[1] - 10 * PXS, 26 * PXS * Math.sin(PI * sat((t - 3.72) / .48)), '#ffffff'); }
  // s006: the hand jerk: short speed lines by the cheek
  if (id === 'F' && win(t, 9.98, 10.15)) { const e = S2(KH.ch.o.head.getWorldPosition(V3())); ST.speedLines(e[0], e[1] + 20 * PXS, t - 9.98, .5, 'radial', { col: 'rgba(20,16,12,.7)', r0: 50 * PXS, n: 8 }); }
  // s010: the two taps on the photo (tiny impact ticks)
  if (id === 'J') for (const tt of [17.46, 17.94]) if (win(t, tt, tt + .12)) { const e = S2(PHOTO.getWorldPosition(V3())); ST.speedLines(e[0], e[1], t - tt, .4, 'radial', { col: 'rgba(255,255,255,.8)', r0: 18 * PXS, n: 7 }); }
  // s014: the ting on "zero": a twinkle in the hole
  if (id === 'N' && win(t, 30.38, 30.8)) { const e = S2(ZERO.getWorldPosition(V3())); sparkle(e[0] + 40 * PXS, e[1] - 40 * PXS, 30 * PXS * Math.sin(PI * sat((t - 30.38) / .42)), '#ffffff'); }
  // s015: the pink sparkle at the corner of his eye on the ninth tick, the handprint, the impact frame (2 frames) that cuts to the mountain
  if (id === 'O') { const hd = KH.ch.o.head, hw = (a, b, l = .01) => hd.localToWorld(proj(a, b, l).clone());
    if (win(t, 32.72, 33.2)) { const e = S2(hw(.11, .03)); sparkle(e[0], e[1], 20 * PXS * Math.sin(PI * sat((t - 32.72) / .48)), '#ff8ac0'); }
    if (t >= T_SLAP) { const e = S2(hw(-.105, -.05, .012)); ST.handprint(e[0], e[1], .9 * Math.hypot(1, 1) * .7, t - T_SLAP, -.3, { life: 1.2 }); }
    if (win(t, T_SLAP - .07, T_SLAP)) ST.speedLines(w * .55, h * .45, t - T_SLAP + .07, 1, 'radial');
    if (t >= T_SLAP && t < T_SLAP + .07) { const e = S2(hw(-.105, -.05, .012)); ST.impactFrame(e[0], e[1], true, Math.floor(t * 15)); } }
  // s016-s017: the odometer in Kirito purple tracks the carved numbers 10, 20, 30, then rolls to 1,000 on "up"
  if (id === 'P') ST.odometer(w * .8, h * .16, 30, sat((t - 33.82) / .8), .75);
  if (id === 'Q') ST.odometer(w * .8, h * .16, 1000, .0138 + .9862 * sat((t - 34.72) / .5), .75);
  // s019: the blueprint line (white, thin) from him to the city with the label "11 km", drawn on "eleven kilometres"
  if (id === 'S') { const a = S2(KR.head().add(V3(0, 0, -.3))), b = S2(CITYC.clone().add(V3(0, 0, 20))), k = eo((t - 37.85) / .9); if (k > 0 && b[2] < 1) {
    const x1 = lerp(a[0], b[0], k), y1 = lerp(a[1], b[1], k); g.save(); g.strokeStyle = 'rgba(240,248,255,.95)'; g.lineWidth = 2.2 * PXS; g.setLineDash([10 * PXS, 6 * PXS]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]);
    for (const [x, y] of [[a[0], a[1]], [x1, y1]]) { g.beginPath(); g.arc(x, y, 5 * PXS, 0, 7); g.stroke(); }
    if (k > .6) { const al = sat((k - .6) / .3), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; g.globalAlpha = al; g.font = `700 ${34 * PXS}px "ST Mono", "DejaVu Sans Mono", monospace`; g.textAlign = 'center'; g.fillStyle = '#f4f8ff'; g.strokeStyle = 'rgba(20,40,70,.6)'; g.lineWidth = 4 * PXS; g.strokeText('11 km', mx, my - 18 * PXS); g.fillText('11 km', mx, my - 18 * PXS);
      g.lineWidth = 1.5 * PXS; g.strokeStyle = '#f4f8ff'; g.beginPath(); g.moveTo(mx - 50 * PXS, my - 8 * PXS); g.lineTo(mx + 50 * PXS, my - 8 * PXS); g.stroke(); }
    g.restore(); } }
  // s020: gold lens bloom from the sun (upper left), breathing
  if (id === 'T') { const k = .55 + .1 * Math.sin(t * 2.1), x = w * .12, y = h * .1, gg = g.createRadialGradient(x, y, 0, x, y, w * .55); gg.addColorStop(0, `rgba(255,236,180,${.75 * k})`); gg.addColorStop(.25, `rgba(255,205,120,${.3 * k})`); gg.addColorStop(1, 'rgba(255,200,120,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gg; g.fillRect(0, 0, w, h); for (const [f, r, a] of [[.35, 30, .25], [.6, 16, .3], [.85, 44, .12]]) { g.fillStyle = `rgba(255,220,150,${a * k})`; g.beginPath(); g.arc(lerp(x, w * .6, f), lerp(y, h * .62, f), r * PXS, 0, 7); g.fill(); } g.restore(); }
};
// palms: a point 8 cm past the wrist along the forearm, lifted a little (where a held cluster sits)
function khPalm(t) { const J = KH.pose(t), wr = KH.world(J.wrR), el = KH.world(J.elR); return wr.clone().addScaledVector(wr.clone().sub(el).normalize(), .07).add(V3(0, 0, .05)); }
function gpPalm(t) { const J = rig('GP', t), wr = GP.root.localToWorld(J.wrL.clone()), el = GP.root.localToWorld(J.elL.clone()); return wr.clone().addScaledVector(wr.clone().sub(el).normalize(), .065); }
// a small 4-point star with a glow (twinkles, the ring glint, the eye sparkle)
function sparkle(x, y, r, col) { if (r <= .5) return; g.save(); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = r * .8; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, rr = i % 2 ? r * .22 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); g.restore(); }
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
