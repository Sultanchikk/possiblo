// monk_c05: chunk 5 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c05.yml, 28.78 s): the white bear.
// Lead (Opus). Voice clock: scenes/data/sync_monk_crush_c05.js; the shot table's narration prelaps its pictures, so the cuts follow the VOICE.
//
// CUT PLAN (time in/out | learns | gaze | screen direction | key pose | lens | next match)
//  A  0.00- 1.10 over the sink: the foam in the bowl forms her face, a glint; he blinks, it is foam again | foam face | down | — | scrub | 38 mm | his eyes
//  B  1.10- 2.00 his face, push in: eyes squeezed shut, head shake, scrubbing twice as fast ("not to think about her") | resolve | shut | — | scrub fast | 32 mm | the bowl
//  C  2.00- 3.50 medium: the foam winks, blush, the 2-frame SELF-SLAP on "mistake"; the chef behind drops his ladle | the slap | bowl | Kirito left, chef right | slap | 28 mm | the ladle -> wall
//  D  3.50- 8.98 wide pan from Kirito to the dark tiles: chalk draws a 1987 lab; the sticker fact slaps on at "bear" (0.6 s freeze) | the fact | wall | pan left | watch | 26-30 mm | the chalk head
//  E  8.98-11.71 the chalk lab: a thought bubble, the bear comes back on "bear"; DING on "bell" | the bell | — | — | — | 34 mm | the bell
//  F 11.71-12.86 five bears crowd the bubble, one on his head, the figure rings two bells; Kirito nods grimly in the foreground | the bells | wall | Kirito right fg | nod | 30 mm | his look down
//  G 12.86-14.10 he looks at the sink: bowls, brush, no bell; shrug | no bell | sink | — | shrug | 34 mm | his hand
//  H 14.10-15.45 ECU: his wet right hand rises, fingers spread, backlit by the bulb, a glint ("hand") | the hand | to the hand | — | hand up | 50 mm | whip
//  I 15.45-16.00 library insert over his shoulder: the page becomes her face | page | down | — | read | 40 mm | his face
//  J 16.00-16.95 library front: blush, SLAP; two readers look up; caption bar "SLAPS THIS WEEK: 1" | the count | — | — | slap | 32 mm | whip
//  K 16.95-18.40 dinner at his desk: the rice forms her smile, SLAP, caption 96, the chopsticks fly and stick in the ceiling | chopsticks | up | — | slap | 30 mm | whip
//  L 18.40-19.95 the bus: the window fog draws her face by itself; SLAP; caption 204 | the window | right | — | slap | 30 mm | snap out
//  M 19.95-22.90 down the aisle: every passenger turns to him at once on "turns", an umbrella drops; a sweat drop | the bus | to him | — | stiff | 26 mm | numbers wipe
//  N 22.90-25.82 his room: the calendar, the odometer locks on 312, his cheeks puff up | 312 | calendar -> lens | — | puff | 28 mm | the corkboard
//  O 25.82-28.78 the corkboard, slow push: the faded note GRANDPA · 04-2271-0386; he unpins it and lifts the phone; chimes | the note | — | — | unpin | 40 mm | c06
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/earthkit417.js
//#include characters/chef.js
//#include characters/commuter.js
//#include sets/tartarus/kit.js
//#include sets/ramen_shop.js
//#include sets/monk_c05_sets.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c05.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
const SYNC = SYNC_MONK_CRUSH_C05, DUR = 28.78, PI = Math.PI;
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, PXS = w / 1280;
const backE = (u, c = 1.9) => { u = sat(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
// slaps (the 2-frame strike lands on the key word), the bell dings, the sticker freeze
const SL1 = 2.68, SL2 = 16.45, SL3 = 17.62, SL4 = 19.3, DING = [11.25, 11.78, 11.98, 12.16, 12.3, 12.45, 12.6], FREEZE = [7.5, 8.1];
// ---------------------------------------------------------------- sets
const RS = buildRamenShop(), ROOM = buildKiritoRoom(), BUS = buildBusInterior(), LIB = buildLibrary();
const SETS = [RS, ROOM, BUS, LIB];
// ---------------------------------------------------------------- the crush's face, drawn by the world (foam, page, rice): one drawing, many materials
function crushFace(c, x, y, s, k, o = {}) {   // k 0..1 how much of it has formed; o.wink: 0..1 the right eye closes; o.col, o.lw
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.col || 'rgba(70,90,120,.75)'; c.lineWidth = (o.lw || 5);
  const seg = (f, a, b) => { const u = sat((k - a) / (b - a)); if (u <= 0) return; c.globalAlpha = u; c.beginPath(); f(); c.stroke(); c.globalAlpha = 1; };
  seg(() => c.ellipse(0, 6, 62, 70, 0, 0, 2 * PI), 0, .4);   // the face
  seg(() => { c.moveTo(-64, -10); c.quadraticCurveTo(-40, -70, 10, -64); c.quadraticCurveTo(50, -58, 64, -10); c.moveTo(-20, -60); c.quadraticCurveTo(-24, -30, -40, -14); c.moveTo(14, -62); c.quadraticCurveTo(20, -32, 36, -16); }, .2, .55);   // bangs
  seg(() => { c.moveTo(56, -46); c.quadraticCurveTo(110, -60, 96, 10); c.quadraticCurveTo(90, 50, 112, 70); }, .3, .6);   // the ponytail
  for (const sd of [-1, 1]) seg(() => { if (sd > 0 && o.wink > .5) { c.moveTo(14, 4); c.lineTo(38, 0); } else { c.moveTo(sd * 26 - 12, 6); c.quadraticCurveTo(sd * 26, -8, sd * 26 + 12, 6); } }, .45, .7);   // happy closed eyes / the wink
  seg(() => { c.moveTo(-22, 34); c.quadraticCurveTo(0, 54, 22, 34); }, .6, .85);   // the smile
  if (k > .8) { c.globalAlpha = (k - .8) * 5 * .5; c.fillStyle = 'rgba(255,120,150,.8)'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 40, 24, 11, 6, 0, 0, 2 * PI); c.fill(); } }
  c.restore(); }
// ---------------------------------------------------------------- props: the foam bowl, the falling ladle, the book, the rice face, chopsticks, umbrella, phone, cheek buns
const foamC = document.createElement('canvas'); foamC.width = foamC.height = 256; const foamT = new THREE.CanvasTexture(foamC);
const FOAM = new THREE.Group(); scene.add(FOAM); { const b = M(new THREE.CylinderGeometry(.085, .05, .07, 24, 1, true).rotateX(PI / 2), cel417('#f4f0e6', '#9a948a', null, .5), .004); b.material.side = THREE.DoubleSide; FOAM.add(b);
  const rim = M(new THREE.TorusGeometry(.085, .005, 6, 28), cel417('#3a6ac0', '#10204a'), .002); rim.position.z = .035; FOAM.add(rim);
  const top = new THREE.Mesh(new THREE.CircleGeometry(.08, 32), new THREE.MeshBasicMaterial({ map: foamT, transparent: true })); top.position.z = .026; FOAM.add(top); }
function drawFoam(k, wink, t) { const c = foamC.getContext('2d'), r = rng(33 + Math.floor(t * 6)); c.clearRect(0, 0, 256, 256); c.save(); c.beginPath(); c.arc(128, 128, 126, 0, 2 * PI); c.clip();
  c.fillStyle = '#f2f6fa'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 256, rr = 4 + r() * 16; c.strokeStyle = 'rgba(150,170,200,.35)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, rr, 0, 2 * PI); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(x - rr * .3, y - rr * .3, rr * .25, 0, 2 * PI); c.fill(); }
  crushFace(c, 128, 124, 1.25, k, { wink, col: 'rgba(40,60,120,.95)', lw: 9 }); c.restore(); foamT.needsUpdate = true; }
const LADLE = new THREE.Group(); scene.add(LADLE); { const steel = cel417('#c8ccd4', '#4a5058', '#8a9098', 1.0); const hd = M(new THREE.CylinderGeometry(.008, .007, .34, 8).rotateZ(PI / 2), steel, .002); hd.position.x = -.17; LADLE.add(hd);
  const cup = M(new THREE.SphereGeometry(.045, 16, 10, 0, PI * 2, PI / 2, PI / 2), steel, .003); cup.material.side = THREE.DoubleSide; cup.position.z = .02; LADLE.add(cup); }
const pageC = document.createElement('canvas'); pageC.width = 256; pageC.height = 320; const pageT = new THREE.CanvasTexture(pageC);
const BOOK = new THREE.Group(); scene.add(BOOK); { const pm = cel417('#ffffff', '#9a9282', null, .1, pageT); for (const sd of [-1, 1]) { const pg = new THREE.Mesh(new THREE.PlaneGeometry(.15, .2), sd > 0 ? pm : cel417('#f4efe2', '#9a9282', null, .1, texCanvas(128, 160, (c, a, b) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, a, b); c.fillStyle = 'rgba(40,40,50,.55)'; for (let i = 0; i < 16; i++) c.fillRect(12, 14 + i * 8.5, 96 + (i % 3) * 6, 2.5); })));
    pg.position.set(sd * .075, 0, 0); pg.rotation.y = -sd * .12; pg.material.side = THREE.DoubleSide; BOOK.add(pg); }
  const cv2 = M(new THREE.BoxGeometry(.31, .21, .008), cel417('#8a2a2a', '#300808', null, .3), .003); cv2.position.z = -.008; BOOK.add(cv2); }
function drawPage(k) { const c = pageC.getContext('2d'); c.fillStyle = '#f6f1e4'; c.fillRect(0, 0, 256, 320); c.fillStyle = `rgba(40,40,50,${.55 * (1 - k)})`; for (let i = 0; i < 18; i++) c.fillRect(22, 26 + i * 15, 190 + (i % 4) * 8, 4);
  crushFace(c, 128, 160, 1.15, k, { col: 'rgba(30,30,44,.9)', lw: 4 }); pageT.needsUpdate = true; }
const riceC = document.createElement('canvas'); riceC.width = riceC.height = 256; const riceT = new THREE.CanvasTexture(riceC);
const RICEFACE = new THREE.Mesh(new THREE.CircleGeometry(.062, 28), new THREE.MeshBasicMaterial({ map: riceT, transparent: true, depthWrite: false })); scene.add(RICEFACE);
function drawRice(k) { const c = riceC.getContext('2d'), r = rng(77); c.clearRect(0, 0, 256, 256); for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(200,196,186,.5)'; c.save(); c.translate(r() * 256, r() * 256); c.rotate(r() * 3); c.fillRect(-5, -2, 10, 4); c.restore(); }
  crushFace(c, 128, 124, 1.3, k, { col: 'rgba(150,140,120,.9)', lw: 7 }); riceT.needsUpdate = true; }
const CHOP = new THREE.Group(); scene.add(CHOP); for (const sd of [-1, 1]) { const s = M(new THREE.CylinderGeometry(.004, .0025, .23, 6).rotateZ(PI / 2), cel417('#c8a070', '#5a3a14', null, .3), .002); s.position.set(-.08, sd * .006, 0); s.rotation.z = sd * .03; CHOP.add(s); }
const UMB = new THREE.Group(); scene.add(UMB); { const m = cel417('#2a3a5a', '#0a1020', null, .3); const sh = M(new THREE.CylinderGeometry(.008, .008, .8, 8), m, .002); sh.position.z = .4; UMB.add(sh);
  const fold = M(new THREE.CylinderGeometry(.035, .012, .55, 10), m, .003); fold.position.z = .5; UMB.add(fold); const hk = M(new THREE.TorusGeometry(.04, .008, 6, 14, PI), cel417('#6a3a1a', '#2a1006'), .002); hk.rotation.x = PI / 2; hk.position.set(.04, 0, 0); UMB.add(hk); }
const BRUSH = new THREE.Group(); scene.add(BRUSH); { const hnd = M(new RoundedBoxGeometry(.16, .035, .03, 2, .01), cel417('#c89050', '#5a3410', null, .5), .003); BRUSH.add(hnd);
  for (let i = 0; i < 14; i++) { const br = new THREE.Mesh(new THREE.BoxGeometry(.006, .03, .006), cel417('#f0e0a0', '#8a7a40')); br.position.set(-.065 + i * .01, .028, 0); BRUSH.add(br); } }
const PHONE = M(new RoundedBoxGeometry(.075, .15, .012, 2, .006), cel417('#1a1a20', '#050508', null, .8), .002); { const scr = new THREE.Mesh(new THREE.PlaneGeometry(.065, .135), SK.glowM('#8ab8ff', .9)); scr.position.z = .007; PHONE.add(scr); }
const NOTEH = ROOM.note.clone(); scene.add(NOTEH); NOTEH.material = ROOM.note.material.clone(); NOTEH.material.side = THREE.DoubleSide;
// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const SEAT = (e = {}) => KP({ hz: .55, LF: [.42, .14], RF: [.42, -.14], stepH: 0, LH: [.28, .12, .85], RH: [.28, -.12, .85], ...e });
const ear = e => ({ RH: [.05, -.3, 1.55], puR: 0, prR: -.5, cR: .12, ...e });
const cheek = e => ({ RH: [.155, -.222, 1.38], poleR: [-.2, -1, -.55], prR: -1.1, wfR: .15, cR: .05, hyw: .26, hr: -.1, ...e });
// a slap on base pose B (a function of overrides): wind-up, 2-frame strike, 3-frame hit-stop, settle; hy: the head yaw it starts from
const slapKeys = (B, T, hy = 0) => [[T - .34, B(ear({ hyw: hy })), 'io'], [T - .07, B(ear({ RH: [-.02, -.36, 1.6], hyw: hy - .05 })), 'out'], [T, B(cheek({ hyw: hy + .26 })), 'snap'], [T + .1, B(cheek({ RH: [.16, -.226, 1.375], hyw: hy + .28, hr: -.12 }))],
  [T + .3, B(ear({ RH: [.12, -.29, 1.45], hyw: hy - .04, hr: .02 })), 'back']];
const KFACE = t => {
  const sh = shotAt(t)[0], clsd = { state: 'serious', open: 0, look: { brow: [.08, .04, -.004], mouth: 'wavy', mw: .026 } }, oo = { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .012, mh: .016 } };
  const dash = (b = [.09, -.008, .008]) => ({ state: 'serious', open: 1, look: { brow: b, mouth: 'line', mw: .016 }, ...kiritoSaccade417(t, 5) });
  for (const S of [SL1, SL2, SL3, SL4]) if (win(t, S, S + .6)) return clsd;
  if (sh === 'A') return win(t, .86, .96) ? { state: 'serious', open: 0 } : oo;
  if (sh === 'B') return { state: 'serious', open: 0, look: { brow: [.078, .045, -.006], mouth: 'line', mw: .03 } };
  const SLAPOF = { C: SL1, J: SL2, K: SL3, L: SL4 }[sh];
  if (sh === 'I' || (SLAPOF && t < SLAPOF)) return SLAPOF && t > SLAPOF - .5 ? { ...oo, look: { ...oo.look, brow: [.1, -.025, .014] } } : oo;
  if (sh === 'F') return { state: 'sad', open: 1, look: { brow: [.07, -.022, .004], mouth: 'curve', mw: .026, mc: -.012 } };
  if (sh === 'N') return t > 24.85 ? { state: 'serious', open: 1, look: { brow: [.07, -.02, .004], mouth: 'line', mw: .012 } } : { state: 'sad', open: 1, look: { brow: [.068, -.022, .004], mouth: 'line', mw: .018 } };
  if (sh === 'M') return { state: 'serious', open: 1, look: { brow: [.08, 0, .004], mouth: 'line', mw: .014 }, gaze: 0 };
  return dash(sh === 'H' || sh === 'O' ? [.08, 0, .004] : undefined);
};
const KA = kiritoOutfit417('KA', KFACE, { outfit: 'ramen_apron' }), KH = kiritoOutfit417('KH', KFACE, { outfit: 'hoodie' });
const CF = chef417('CF'), RD = [commuter417('RD1', 1), commuter417('RD2', 3)];
const PSG = [[0, -.35], [0, .8], [1, -.8], [1, .35], [2, .8], [2, -.35], [3, .35], [4, .8], [4, .35], [5, .8]].map(([row, y], i) => ({ ch: commuter417('PS' + i, i + 5), x: .78 + row * 1.3, y, row }));
const EKS = [CF, ...RD, ...PSG.map(p => p.ch)];
const placeEK = (ch, x, y, yaw) => { HOME[ch.who] = [V3(x / ch.s, y / ch.s, 0), yaw]; };
const placeKO = (K, x, y, yaw) => { K.root.position.set(x, y, 0); HOME[K.id][1] = yaw; };
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: .014, brow: [.078, 0, .006], ...extra } });
CF.faceAt = t => t > SL1 ? look2('o', { mw: .014, mh: .018, brow: [.095, -.02, .012] }) : look2('line', { brow: [.078, .02, 0] });
RD.forEach(r => r.faceAt = t => t > SL2 + .05 ? look2('o', { mw: .012, mh: .016, brow: [.095, -.02, .012] }) : look2('line', { brow: [.078, .01, 0] }));
PSG.forEach(p => p.ch.faceAt = t => t > 21.05 ? { open: 1, look: { mouth: 'line', mw: .02, brow: [.09, .02, .002] } } : look2('line', { brow: [.078, 0, .004] }));
// cheek buns (N): two head-black spheres that inflate on the cheeks
const BUNS = [-1, 1].map(sd => { const m = M(new THREE.SphereGeometry(.07, 18, 14), KH.ch.o.head.material, .006); KH.ch.o.head.add(m); m.position.copy(proj(sd * .11, -.06, -.005)); m.scale.setScalar(.001); return m; });
// ---------------------------------------------------------------- keys (pose to pose on the chunk clock; eases, snaps on the accents)
const SCR = (a, e = {}) => KP({ lean: .25, hp: .18, RH: [.4 + .05 * Math.cos(a), -.08 + .06 * Math.sin(a), .98], LH: [.38, .15, .95], cR: .7, cL: .5, ...e });
KEYS.KA = [];
for (let i = 0; i < 5; i++) KEYS.KA.push([i * .22, SCR(i * 1.6, { hp: .3 }), 'io']);
for (let i = 0; i < 13; i++) KEYS.KA.push([1.1 + i * .07, SCR(i * 1.5, { hyw: i < 7 ? (i % 2 ? .14 : -.14) : 0, hp: .22 }), 'io']);   // shut eyes, head shake, twice as fast
KEYS.KA.push([2.05, SCR(0, { hp: .28 }), 'io'], [2.3, SCR(1, { hp: .3, shrug: .15 }), 'out']);
const STD = e => SCR(0, { lean: .2, hp: .2, ...e });
KEYS.KA.push(...slapKeys(STD, SL1), [3.0, STD(ear({ RH: [.1, -.29, 1.46] }))], [3.4, SCR(0), 'io']);
for (let i = 0; i < 8; i++) KEYS.KA.push([3.6 + i * .3, SCR(i * 1.3, { hyw: .65 * eo((3.6 + i * .3 - 4.2) / 1.2), twist: .25 * eo((3.6 + i * .3 - 4.2) / 1.2), hp: .05 }), 'io']);
KEYS.KA.push([8.97, SCR(0, { hyw: .65, twist: .25, hp: .05 })], [11.7, SCR(0, { hyw: .65, twist: .25, hp: .02 })],
  [11.9, SCR(0, { hyw: .65, twist: .25, hp: .26 }), 'io'], [12.15, SCR(0, { hyw: .65, twist: .25, hp: .04 }), 'out'], [12.4, SCR(0, { hyw: .65, twist: .25, hp: .26 }), 'io'], [12.75, SCR(0, { hyw: .6, twist: .25, hp: .1 }), 'out'],
  [13.1, SCR(0, { hp: .26, hyw: .1 }), 'io'], [13.4, SCR(0, { hp: .26, hyw: -.15 }), 'io'],
  [13.65, KP({ lean: .1, hp: .1, shrug: .9, RH: [.3, -.42, 1.12], LH: [.3, .42, 1.12], cR: .1, cL: .1, puR: 1, puL: 1, hyw: .12 }), 'back'], [14.05, KP({ lean: .1, hp: .1, shrug: .6, RH: [.3, -.4, 1.1], LH: [.3, .4, 1.1], cR: .1, cL: .1, puR: 1, puL: 1 }), 'io'],
  [14.1, KP({ lean: .1, hp: .05, RH: [.32, -.15, .95], LH: [.38, .15, .95], cR: .3, cL: .5 })], [14.62, KP({ lean: .05, hp: -.18, RH: [.4, -.08, 1.62], cR: 0, prR: -1.3, LH: [.38, .15, .95], cL: .5 }), 'out'],
  [15.4, KP({ lean: .05, hp: -.2, RH: [.42, -.07, 1.66], cR: 0, prR: -1.3, LH: [.38, .15, .95], cL: .5 }), 'io'], [DUR, KP()]);
// KH: library (seated, the book up), dinner (seated at the desk), the bus (seated), the room (standing)
const READ = e => SEAT({ LH: [.34, .1, 1.2], RH: [.34, -.1, 1.2], cL: .6, cR: .6, hp: .28, ...e });
const EAT = e => SEAT({ LH: [.45, .12, 1.05], cL: .5, RH: [.32, -.08, 1.3], cR: .75, hp: .2, ...e });
const BUSS = e => SEAT({ hp: .02, ...e });
KEYS.KH = [[0, READ()], [15.45, READ()], [15.95, READ({ hp: .32 })], [16.05, READ({ hp: .1 }), 'out'], ...slapKeys(SEAT, SL2), [16.94, SEAT(ear({ RH: [.12, -.29, 1.45] }))],
  [16.95, EAT()], [17.2, EAT({ hp: .3 }), 'io'], ...slapKeys(SEAT, SL3), [18.39, SEAT(ear({ RH: [.12, -.29, 1.45], hp: -.25 }))],
  [18.4, BUSS({ hyw: -.55 })], [18.9, BUSS({ hyw: -.62, lean: .06 }), 'io'], ...slapKeys(BUSS, SL4, -.62), [19.9, BUSS({ hyw: -.4 }), 'io'],
  [19.95, BUSS({ hp: -.06 })], [21.0, BUSS({ hp: -.06 })], [21.15, BUSS({ hp: -.1, shrug: .35 }), 'snap'], [22.89, BUSS({ hp: -.08, shrug: .3 })],
  [22.9, KP({ hp: .22, hyw: -.9 })], [24.6, KP({ hp: .1, hyw: -.85 }), 'io'], [24.85, KP({ hp: -.05, hyw: .7, shrug: .35 }), 'back'], [25.81, KP({ hp: -.05, hyw: .7, shrug: .3 })],
  [25.82, KP({ hp: .08 })], [26.4, KP({ hp: .12, RH: [.28, -.22, 1.3], cR: .5 }), 'io'], [26.8, KP({ hp: .12, RH: [.4, -.27, 1.47], cR: .85, ixR: 0 }), 'out'], [27.05, KP({ hp: .12, RH: [.4, -.27, 1.47], cR: .9 })],
  [27.3, KP({ hp: .08, RH: [.25, -.14, 1.38], cR: .9 }), 'io'], [27.6, KP({ hp: .05, RH: [.25, -.14, 1.36], cR: .9, LH: [.2, .2, 1.3], cL: .7 }), 'io'],
  [28.05, KP({ hp: .02, RH: [.25, -.14, 1.36], cR: .9, LH: [.02, .22, 1.62], cL: .75, prL: -.4 }), 'io'], [DUR, KP({ RH: [.25, -.14, 1.36], cR: .9, LH: [.02, .22, 1.62], cL: .75, prL: -.4 })]];
KEYS.KH.sort((a, b) => a[0] - b[0]);
// the chef: stirring at the stove, the slap turns him, the ladle drops (2.75)
const CST = (a, e = {}) => KP({ RH: [.35 + .04 * Math.cos(a), -.1 + .04 * Math.sin(a), 1.15], cR: .9, lean: .1, ...e });
KEYS.CF = []; for (let i = 0; i < 9; i++) KEYS.CF.push([i * .3, CST(i * 1.7), 'io']);
KEYS.CF.push([SL1 + .03, CST(0)], [SL1 + .2, CST(0, { hyw: -1.1, twist: -.35, hp: -.05, shrug: .4 }), 'snap'], [SL1 + .32, KP({ hyw: -1.15, twist: -.4, RH: [.2, -.25, .9], cR: 0, puR: 1, shrug: .3 }), 'out'], [DUR, KP({ hyw: -1.1, twist: -.38, RH: [.18, -.24, .85], cR: 0, puR: 1 })]);
// readers: reading, then look up at Kirito on the slap (they sit across: RD1 to his right at the table, RD2 opposite)
RD.forEach((r, i) => { const yaw = i ? -1 : 1; KEYS[r.who] = [[0, SEAT({ LH: [.36, .1, 1.05], RH: [.36, -.1, 1.05], hp: .3 })], [SL2 + .06, SEAT({ LH: [.36, .1, 1.05], RH: [.36, -.1, 1.05], hp: .3 })],
  [SL2 + .25 + i * .06, SEAT({ LH: [.36, .1, 1.05], RH: [.36, -.1, 1.05], hp: -.05, hyw: i ? .45 : .9, twist: i ? .1 : .3 }), 'snap'], [DUR, SEAT({ LH: [.36, .1, 1.05], RH: [.36, -.1, 1.05], hp: -.05, hyw: i ? .45 : .9, twist: i ? .1 : .3 })]]; });
// passengers: on "turns" (21.07) all heads turn to him in one beat; the rows ahead twist round
PSG.forEach((p, i) => { const dx = 4.68 - p.x, dy = -.8 - p.y, ang = Math.atan2(dy, dx), tw = ang > 1.6 || ang < -1.6 ? Math.sign(ang) * .55 : ang * .3, hy = clamp(ang - tw, -1.35, 1.35);
  const B = e => SEAT({ LH: [.28, .12, .85], RH: [.28, -.12, .85], hp: .05 + (i % 3) * .03, ...e });
  KEYS[p.ch.who] = [[0, B()], [21.0, B({ hyw: (i % 2 ? .06 : -.06) })], [21.12, B({ hyw: hy, twist: tw, hp: -.02 }), 'snap'], [DUR, B({ hyw: hy, twist: tw, hp: -.02 })]]; });
// ---------------------------------------------------------------- shots
const SH = [['A', 0, 'rs'], ['B', 1.1, 'rs'], ['C', 2.0, 'rs'], ['D', 3.5, 'rs'], ['E', 8.98, 'rs'], ['F', 11.71, 'rs'], ['G', 12.86, 'rs'], ['H', 14.1, 'rs'],
  ['I', 15.45, 'lib'], ['J', 16.0, 'lib'], ['K', 16.95, 'room'], ['L', 18.4, 'bus'], ['M', 19.95, 'bus'], ['N', 22.9, 'room'], ['O', 25.82, 'room']];
function shotAt(t) { let s = SH[0]; for (const x of SH) if (t >= x[1] - 1e-6) s = x; return s; }
function block(id) {
  placeKO(KA, 1.8, 2.72, PI / 2); placeEK(CF, 3.9, 2.55, PI / 2);
  if ('IJ'.includes(id)) placeKO(KH, 2.2, 1.98, PI / 2);
  if (id === 'K') placeKO(KH, 1.55, 1.98, PI / 2);
  if ('LM'.includes(id)) placeKO(KH, 4.68, -.8, 0);
  if (id === 'N') placeKO(KH, .95, 1.7, -1.6);
  if (id === 'O') placeKO(KH, 2.55, 2.55, PI / 2);
  placeEK(RD[0], 3.8, 1.98, PI / 2); placeEK(RD[1], 3.4, 3.22, -PI / 2);
  for (const p of PSG) placeEK(p.ch, p.x, p.y, 0);
}
// ---------------------------------------------------------------- the chalk lab on the dark tiles left of the sink (a canvas panel; strokes draw themselves)
const chC = document.createElement('canvas'); chC.width = 1024; chC.height = 768; const chT = new THREE.CanvasTexture(chC);
const CHALK = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .75), new THREE.MeshBasicMaterial({ map: chT, transparent: true, depthWrite: false })); CHALK.position.set(.72, 3.372, 1.45); CHALK.rotation.set(PI / 2, 0, 0); scene.add(CHALK); RS.root.add(CHALK);
const BOARD = B_(1.12, .02, .86, cel417('#1f3a2e', '#0a1a12', '#163024', .2), [.72, 3.395, 1.45]); RS.root.add(BOARD);
function B_(sx, sy, sz, m, p) { const b = M(new THREE.BoxGeometry(sx, sy, sz), m, .004); b.position.set(...p); return b; }
function chalkPath(c, pts, u, lw = 6, seed = 1) {   // a chalk stroke over a polyline, drawn to fraction u of its length
  if (u <= 0 || pts.length < 2) return; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let left = L * sat(u); const r = rng(seed); c.fillStyle = 'rgba(244,242,232,.9)';
  for (let i = 1; i < pts.length && left > 0; i++) { const l = Math.min(seg[i - 1], left), [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(2, Math.floor(l / 2)); left -= l;
    for (let k = 0; k <= n; k++) { if (r() < .15) continue; const f = k / n * l / seg[i - 1]; c.globalAlpha = .45 + r() * .55; c.beginPath(); c.ellipse(x0 + (x1 - x0) * f + (r() - .5) * 2.4, y0 + (y1 - y0) * f + (r() - .5) * 2.4, lw * (.35 + r() * .25), lw * (.25 + r() * .2), r() * 3, 0, 2 * PI); c.fill(); } }
  c.globalAlpha = 1; }
const circ = (x, y, rx, ry = rx, a0 = 0, a1 = 2 * PI, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
const bear = (x, y, s) => [circ(x, y, 34 * s), circ(x - 26 * s, y - 28 * s, 11 * s), circ(x + 26 * s, y - 28 * s, 11 * s), circ(x, y + 10 * s, 13 * s, 9 * s), circ(x - 12 * s, y - 6 * s, 2.5 * s), circ(x + 12 * s, y - 6 * s, 2.5 * s)];
function drawChalk(t) {
  const c = chC.getContext('2d'); c.clearRect(0, 0, 1024, 768); let sd = 1; const P_ = (pts, a, b, lw = 6) => chalkPath(c, pts, (t - a) / (b - a), lw, sd++);
  // the lab: desk, stool, the seated stick figure, the bell, the clock 5:00
  P_([[250, 560], [780, 560]], 3.7, 4.1); P_([[290, 560], [290, 690]], 4.0, 4.15); P_([[740, 560], [740, 690]], 4.05, 4.2);
  const ringing = t > 11.71, armA = ringing ? Math.sin(t * 38) : (win(t, 11.1, 11.5) ? Math.sin((t - 11.1) * 30) : 0);
  P_(circ(430, 400, 42), 4.2, 4.6, 7); P_([[430, 442], [436, 560]], 4.5, 4.65, 7); P_([[436, 555], [400, 640], [398, 690]], 4.6, 4.75); P_([[436, 555], [470, 640], [472, 690]], 4.62, 4.78);
  P_([[433, 480], [520 + 30 * armA, 520 - 10 * armA], [600 + 20 * armA, 500 - 16 * armA]], 4.7, 4.9, 6); P_([[433, 480], [380, 540], [330 - (ringing ? 20 * armA : 0), 520 - (ringing ? 60 : 0)]], 4.75, 4.95);
  const bellAt = (x, y, sh) => { P_([[x - 30 + sh, y], [x - 24 + sh, y - 30], [x + sh, y - 44], [x + 24 + sh, y - 30], [x + 30 + sh, y], [x - 30 + sh, y]], 5.0, 5.4, 6); P_(circ(x + sh, y - 50, 6), 5.3, 5.45, 5); };
  bellAt(640, 556, win(t, 11.2, 11.5) || ringing ? 6 * Math.sin(t * 60) : 0); if (ringing) bellAt(300, 500, 6 * Math.sin(t * 60 + 1));
  P_(circ(840, 170, 74), 5.4, 5.9, 6); P_([[840, 170], [840, 112]], 5.85, 5.95, 6); P_([[840, 170], [886, 170]], 5.9, 6.0, 6);
  c.fillStyle = 'rgba(244,242,232,.9)'; c.font = 'bold 46px "Comic Sans MS", "Chalkboard", sans-serif'; c.textAlign = 'center';
  if (t > 6.0) { c.globalAlpha = sat((t - 6.0) / .3); c.fillText('5:00', 840, 290); c.globalAlpha = 1; }
  if (t > 4.0) { c.globalAlpha = sat((t - 4.0) / .4) * .85; c.font = 'bold 40px "Comic Sans MS", sans-serif'; c.fillText('LAB · 1987', 180, 90); c.globalAlpha = 1; }
  // the thought bubble and the bear(s)
  if (t > 9.4) { P_(circ(480, 330, 10), 9.4, 9.5, 5); P_(circ(515, 290, 15), 9.45, 9.55, 5); P_(circ(640, 175, 165, 110), 9.5, 9.75, 6);
    const back = t < 11.3 || t > 11.6;   // the bell makes it fade, then it pops straight back
    if (back) for (const p of bear(640, 175, t > 9.65 && t < 9.8 ? (t - 9.65) / .15 * 1.2 : 1)) P_(p, 9.65, 9.85, 6);
    if (ringing) { const r = rng(9); for (let i = 0; i < 4; i++) if (t > 11.78 + i * .17) for (const p of bear(540 + i * 70 + (r() - .5) * 20, 150 + (i % 2) * 60, .65)) P_(p, 11.78 + i * .17, 11.86 + i * .17, 5);
      if (t > 12.45) for (const p of bear(430, 335, .7)) P_(p, 12.45, 12.55, 5); } }
  for (const d of DING) if (win(t, d, d + .45)) { c.globalAlpha = 1 - sat((t - d - .25) / .2); c.save(); c.translate(t > 11.7 ? (d * 977 % 1) * 500 + 200 : 700, t > 11.7 ? 460 - (d * 331 % 1) * 200 : 460); c.rotate(-.15); c.scale(.6 + .4 * backE((t - d) / .12), .6 + .4 * backE((t - d) / .12));
    c.font = 'bold 64px "Comic Sans MS", sans-serif'; c.fillText('DING!', 0, 0); c.restore(); c.globalAlpha = 1; }
  chT.needsUpdate = true; }
// ---------------------------------------------------------------- 2D: sticker fact, caption bar, glints
function stickerFact(age, now) {
  if (age < 0) return; const k = backE(age / .18, 2.6), x = w * .64, y = h * .2; g.save(); g.translate(x, y); g.rotate(-.07); g.scale(k, k);
  const W = 520 * PXS, H = 110 * PXS; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14 * PXS; g.shadowOffsetY = 6 * PXS; g.fillStyle = '#ff8fb8'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 22 * PXS); g.fill(); g.shadowColor = 'transparent';
  g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.35)'; const r = rng(5); for (let i = 0; i < 16; i++) ST.star(-W / 2 + r() * W, -H / 2 + r() * H, (6 + r() * 8) * PXS, 'rgba(255,255,255,.5)', 0); g.restore();
  g.lineWidth = 5 * PXS; g.strokeStyle = '#ffffff'; g.beginPath(); g.roundRect(-W / 2 + 7 * PXS, -H / 2 + 7 * PXS, W - 14 * PXS, H - 14 * PXS, 16 * PXS); g.stroke();
  g.fillStyle = '#2a0a1e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${36 * PXS}px "ST Display", "Arial Black", sans-serif`; g.fillText('5 MINUTES · 1 WHITE BEAR', 0, 2 * PXS); g.restore();
  g.save(); g.globalAlpha = sat(age / .3) * .85; g.fillStyle = '#ffffff'; g.font = `600 ${17 * PXS}px "ST Mono", monospace`; g.textAlign = 'left'; g.fillText('Wegner et al., 1987', 26 * PXS, h - 26 * PXS); g.restore(); }
const COUNT = [[SL2, 1], [SL3, 96], [SL4, 204]];
function captionBar(t) {
  let v = 0, prev = 0, tk = 9; for (const [a, n] of COUNT) if (t >= a) { prev = v; v = n; tk = t - a; } if (!v) return;
  const roll = Math.round(prev + (v - prev) * eo(tk / .3)), y0 = 0, bh = 54 * PXS, slide = eo(tk / .15);
  g.save(); g.fillStyle = 'rgba(12,12,18,.82)'; g.fillRect(0, y0, w, bh); g.fillStyle = '#ffffff'; g.font = `900 ${30 * PXS}px "ST Display", "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('SLAPS THIS WEEK: ', w / 2 - 40 * PXS, bh / 2); const pop = tk < .3 ? 1 + .25 * Math.sin(sat(tk / .3) * PI) : 1; g.save(); g.translate(w / 2 + 150 * PXS, bh / 2); g.scale(pop, pop); g.fillStyle = '#ff6a9a'; g.textAlign = 'left'; g.fillText(String(roll), -30 * PXS, 0); g.restore(); g.restore(); }
function glint(x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; ST.star(x, y, s, '#ffffff', 12 * PXS); g.restore(); }
// slap overlay on a Kirito head: blush before, impact frame for 2 frames, the handprint
function slapFX(KO, t, T) {
  const hd = KO.ch.o.head, hcw = hd.getWorldPosition(V3()), hw = (u, v, l = .01) => hd.localToWorld(proj(u, v, l).clone());
  const cL = S2(hw(.105, -.055)), cR = S2(hw(-.105, -.055)), hc = S2(hcw), top = S2(hcw.clone().add(V3(0, 0, R_HEAD))), sc = Math.hypot(top[0] - hc[0], top[1] - hc[1]) / 100;
  const front = hw(0, 0, 0).sub(hcw).dot(cam.position.clone().sub(hcw)) > 0;
  if (front && win(t, T - .55, T)) ST.blushGlow(cL, cR, 26 * sc, .7 + .5 * sat((t - T + .55) / .5));
  if (win(t, T - .07, T)) ST.speedLines(hc[0], hc[1], t - T + .07, .8, 'radial', { r0: .2 });
  if (win(t, T, T + 1.6)) { const hp = S2(hw(-.105, -.05, .012)); ST.handprint(hp[0], hp[1], .9 * sc, t - T, -.3, { life: 1.6 }); }
  if (win(t, T, T + .067)) { const hp = S2(hw(-.105, -.05, .012)); FX.impactFrame(hp[0], hp[1], true, Math.floor(t * 15)); }
  return { hc, sc, cL, cR };
}
const BOUNDS = { rs: [.15, 4.85, .15, 3.3], room: [.15, 3.25, .15, 2.88], lib: [.15, 6.85, .15, 5.85], bus: [.2, 8.8, -1.05, 1.05] };
// a camera placed from the face: d metres along the face direction turned by ang (+ = to his left), up metres; clamped inside the set
function faceCam(K, d, ang, up, setName) { const hd = K.ch.o.head, hc = hd.getWorldPosition(V3()), f = hd.localToWorld(V3(1, 0, 0)).sub(hc); f.z = 0; f.normalize().applyAxisAngle(V3(0, 0, 1), ang);
  const p = hc.clone().addScaledVector(f, d).add(V3(0, 0, up)), b = BOUNDS[setName]; p.x = clamp(p.x, b[0], b[1]); p.y = clamp(p.y, b[2], b[3]); return [p, hc]; }
// ---------------------------------------------------------------- cameras per shot: [pos, target, lens, dof]
function camAt(id, t, u) {
  const kh = K => K.ch.o.head.getWorldPosition(V3());
  const dofTo = (p, q, ap = .04) => ({ focus: p.distanceTo(q), aperture: ap });
  let p, q, lens, dof;
  switch (id) {
    case 'A': p = FOAM.position.clone().add(V3(.04, .2, .32)); q = FOAM.position.clone(); lens = 40; dof = dofTo(p, q, .05); break;
    case 'B': { const hh = kh(KA), k = eo(u / .9); [p, q] = faceCam(KA, .72, -1.05, -.04, 'rs'); lens = 30 + 6 * k; dof = dofTo(p, q, .05); break; }
    case 'C': p = V3(.6, 3.26, 1.62); q = V3(2.6, 2.62, 1.35); lens = 26; dof = dofTo(p, kh(KA), .02); break;
    case 'D': { const k = ss(sat((u - .4) / 2.2)); p = V3(2.7, 1.1, 1.55).lerp(V3(1.6, 1.9, 1.5), k); q = V3(1.8, 2.8, 1.45).lerp(V3(.74, 3.39, 1.45), k); lens = 26 + 4 * k; break; }
    case 'E': p = V3(.82, 2.3, 1.5); q = V3(.74, 3.39, 1.5); lens = 30; break;
    case 'F': p = V3(1.5, 1.75, 1.65); q = V3(.9, 3.3, 1.5); lens = 30; dof = { focus: 1.65, aperture: .05 }; break;
    case 'G': [p, q] = faceCam(KA, 1.0, 1.0, -.22, 'rs'); q.z -= .12; lens = 30; dof = dofTo(p, kh(KA), .03); break;
    case 'H': { const hd = KA.ch.o.glR.getWorldPosition(V3()); p = hd.clone().add(V3(.44, .04, -.2)); q = hd.clone().add(V3(0, 0, .02)); lens = 44; dof = dofTo(p, hd, .08); break; }
    case 'I': { const hh = kh(KH); p = BOOK.position.clone().add(V3(.26, -.24, .42)); q = BOOK.position.clone().add(V3(.06, 0, 0)); lens = 44; dof = dofTo(p, q, .05); break; }
    case 'J': p = V3(2.72, 3.5, 1.3); q = kh(KH).add(V3(.25, 0, -.12)); lens = 30; dof = dofTo(p, kh(KH), .02); break;
    case 'K': { const k = ss(sat((t - SL3 - .12) / .3)); p = V3(.42, 2.85, 1.38); q = kh(KH).add(V3(0, .22, -.15)).lerp(V3(1.45, 2.4, 2.35), k); lens = 30; break; }
    case 'L': p = V3(5.45, -.22, 1.36); q = V3(4.72, -.95, 1.25); lens = 28; dof = dofTo(p, kh(KH), .02); break;
    case 'M': p = V3(6.95, .05, 1.62); q = V3(4.5, -.55, 1.1); lens = 26; break;
    case 'N': p = V3(1.95, .55, 1.5); q = V3(.45, 1.45, 1.45); lens = 28; break;
    case 'O': { const k = ss(sat(u / 2.9)); p = V3(3.22, 1.5, 1.6).lerp(V3(3.18, 1.62, 1.58), k); q = V3(2.86, 2.97, 1.5).lerp(kh(KH).lerp(V3(2.86, 2.97, 1.5), .7), sat((t - 27.0) / .5)); lens = 38 + 6 * k; dof = dofTo(p, q, .04); break; }
  }
  // the slap shakes the camera; the hit-stop punches in
  for (const S of [SL1, SL2, SL3, SL4]) if (t > S && t < S + .5) { const a = t - S, k = Math.exp(-a * 9) * (a < .1 ? 1 : .6); p = p.clone().add(V3(Math.sin(a * 83) * .008 * k, Math.sin(a * 97) * .012 * k, Math.sin(a * 71 + 1) * .008 * k)); if (a < .1) lens += 4; }
  return [p, q, lens, dof];
}
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  cache.clear();
  const t = T >= FREEZE[0] && T < FREEZE[1] ? FREEZE[0] : T;   // the sticker slap freezes the picture 0.6 s
  const [id, t0, setName] = shotAt(t), u = t - t0;
  const set = { rs: RS, room: ROOM, bus: BUS, lib: LIB }[setName];
  for (const s of SETS) s.show(s === set);
  set.env(); set.live(t);
  BUS.fog(id === 'L' ? sat((t - 18.45) / .8) : id === 'M' ? 1 : 0);
  block(id);
  const inRS = set === RS;
  KA.show(inRS); KH.show(!inRS); CF.root.visible = inRS && 'CD'.includes(id); RD.forEach(r => r.root.visible = set === LIB); PSG.forEach(p => p.ch.root.visible = set === BUS);
  CF.ladle = t < SL1 + .08;
  SceneCollision.beat = { disableSeparation: true };
  if (KA.root.visible) KA.draw(t); if (KH.root.visible) KH.draw(t);
  for (const ch of EKS) if (ch.root.visible) ch.poseVisual(rig(ch.who, t), t);
  // props
  drawChalk(t);
  FOAM.visible = inRS && 'ABC'.includes(id); KA.ch.o.glL.updateWorldMatrix(true, false); FOAM.position.copy(KA.ch.o.glL.getWorldPosition(V3())).add(V3(-.02, .03, .05));
  BRUSH.visible = inRS && 'ABCDEFG'.includes(id); if (BRUSH.visible) { KA.ch.o.glR.updateWorldMatrix(true, false); BRUSH.position.copy(KA.ch.o.glR.getWorldPosition(V3())); BRUSH.quaternion.copy(KA.ch.o.glR.getWorldQuaternion(new THREE.Quaternion())); BRUSH.rotateZ(PI / 2); }
  if (FOAM.visible) drawFoam(id === 'A' ? (t < .86 ? sat((t - .15) / .55) : 0) : id === 'C' ? sat((t - 2.05) / .25) : 0, id === 'C' ? (win(t, 2.25, 2.5) ? 1 : 0) : 0, t);
  LADLE.visible = inRS && t >= SL1 + .08 && 'CD'.includes(id); if (LADLE.visible) { const a = t - SL1 - .08, from = V3(3.75, 2.35, 1.0), fall = Math.min(1, a / .32), bounce = a > .32 ? .05 * Math.abs(Math.sin((a - .32) * 18)) * Math.exp(-(a - .32) * 8) : 0;
    LADLE.position.set(from.x - .1 * fall, from.y - .15 * fall, Math.max(.02, from.z - 4.9 * Math.min(a, .45) ** 2 + bounce)); LADLE.rotation.set(fall * 1.4, 0, fall * 2.2); }
  BOOK.visible = 'IJ'.includes(id) && t < SL2; if (BOOK.visible) { const a = KH.ch.o.glL.getWorldPosition(V3()), b = KH.ch.o.glR.getWorldPosition(V3()); BOOK.position.copy(a.add(b).multiplyScalar(.5)).add(V3(0, .03, .05)); BOOK.rotation.set(PI / 2 - .55, 0, 0); drawPage(id === 'I' ? sat((t - 15.55) / .4) : 1); }
  RICEFACE.visible = id === 'K'; if (RICEFACE.visible) { RICEFACE.position.set(1.45, 2.55, .842); drawRice(sat((t - 17.05) / .35)); }
  CHOP.visible = id === 'K'; if (CHOP.visible) { if (t < SL3 + .03) { KH.ch.o.glR.updateWorldMatrix(true, false); CHOP.position.copy(KH.ch.o.glR.getWorldPosition(V3())); CHOP.quaternion.copy(KH.ch.o.glR.getWorldQuaternion(new THREE.Quaternion())); CHOP.rotateZ(PI / 2); }
    else { const a = eo((t - SL3 - .03) / .3), stick = V3(1.45, 2.42, 2.42); KH.ch.o.glR.updateWorldMatrix(true, false); const from = KH.ch.o.glR.getWorldPosition(V3()); CHOP.position.copy(from.lerp(stick, a)); const wob = a >= 1 ? .12 * Math.sin((t - SL3 - .33) * 40) * Math.exp(-(t - SL3 - .33) * 6) : 0;
      CHOP.rotation.set(0, -PI / 2 + wob + (1 - a) * 9, 0); } }
  UMB.visible = set === BUS; if (UMB.visible) { const pz = PSG[8].ch, a = t - 21.15; const base = V3(PSG[8].x + .32, PSG[8].y - .2, 0); UMB.position.copy(base); UMB.rotation.set(0, 0, 0);
    if (a > 0) { const k = Math.min(1, a / .35); UMB.rotation.set(-(k * k) * 1.5, 0, 0); if (a > .35) UMB.rotation.x = -1.5 + .08 * Math.abs(Math.sin((a - .35) * 20)) * Math.exp(-(a - .35) * 7); } else UMB.rotation.x = -.25; }
  ROOM.note.visible = !(id === 'O' && t > 27.0); NOTEH.visible = id === 'O' && t > 27.0; if (NOTEH.visible) { KH.ch.o.glR.updateWorldMatrix(true, false); NOTEH.position.copy(KH.ch.o.glR.getWorldPosition(V3())).add(V3(0, .02, .05)); NOTEH.rotation.set(PI / 2 - .3, 0, 0); }
  ROOM.phone.visible = !(id === 'O' && t > 27.6); PHONE.visible = id === 'O' && t > 27.6; if (PHONE.visible) { KH.ch.o.glL.updateWorldMatrix(true, false); PHONE.position.copy(KH.ch.o.glL.getWorldPosition(V3())); PHONE.quaternion.copy(KH.ch.o.glL.getWorldQuaternion(new THREE.Quaternion())); }
  const bun = id === 'N' ? backE((t - 24.85) / .22, 2.2) : 0; BUNS.forEach(b => b.scale.setScalar(Math.max(.001, bun)));
  // camera
  const [p, q, lens, dof] = camAt(id, t, u);
  look(p, q, lens);
  grade(T, 0, dof || null);
  // ---- 2D layer
  if (id === 'A' && win(t, .5, .86)) { const f = S2(FOAM.position.clone().add(V3(0, 0, .03))); glint(f[0] + 30 * PXS, f[1] - 20 * PXS, 18 * PXS * Math.sin(sat((t - .5) / .36) * PI), 1); }
  if (id === 'C' && win(t, 2.25, 2.55)) { const f = S2(FOAM.position.clone().add(V3(.02, 0, .03))); glint(f[0], f[1], 16 * PXS * Math.sin(sat((t - 2.25) / .3) * PI), 1); }
  if (id === 'C') slapFX(KA, t, SL1);
  if (id === 'J') slapFX(KH, t, SL2); if (id === 'K') slapFX(KH, t, SL3); if (id === 'L') slapFX(KH, t, SL4);
  if (id === 'H' && win(t, 14.55, 14.9)) { const hd = S2(KA.ch.o.glR.getWorldPosition(V3())); glint(hd[0] + 10 * PXS, hd[1] - 30 * PXS, 26 * PXS * Math.sin(sat((t - 14.55) / .35) * PI), 1); }
  if (id === 'D' && T >= FREEZE[0]) stickerFact(T - FREEZE[0], T);
  if (id === 'D' && win(T, FREEZE[0], FREEZE[0] + .08)) ST.speedLines(w * .64, h * .2, T - FREEZE[0], .6, 'radial', { col: 'rgba(255,255,255,.8)', r0: .25 });
  if (id === 'M') { const hd = KH.ch.o.head, s = S2(hd.localToWorld(proj(-.16, .1, .03).clone())); if (t > 21.25) ST.sweatDrop(s[0], s[1], .7, t - 21.25, 26 * PXS);
    const hp = S2(hd.localToWorld(proj(-.105, -.05, .012).clone())); ST.handprint(hp[0], hp[1], .35, .2, -.3, { life: 9, alpha: .5 }); }
  if ('JKLM'.includes(id) || (id === 'N' && t < 23.1)) captionBar(Math.min(T, 22.9));
  if (id === 'M' && T > 22.7) { g.save(); g.globalAlpha = sat((T - 22.7) / .2); g.filter = `blur(${8 * PXS}px)`; g.fillStyle = '#ff6a9a'; g.font = `900 ${90 * PXS}px "ST Display", sans-serif`; for (let i = 0; i < 6; i++) g.fillText(String(204 + i * 17), (i * 230 + (T - 22.7) * 4000) % (w + 300) - 200, h * (.3 + i * .1)); g.restore(); }
  if (id === 'N') { const cp = S2(V3(.02, 1.2, 1.9)); ST.odometer(cp[0] + 140 * PXS, cp[1] - 10 * PXS, 312, sat((T - 23.1) / .95), .75); }
};
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { window.READY = true; });
}
