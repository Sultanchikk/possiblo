// monk_c10: chunk 10 of "What If You Became a Monk but Your Crush Followed You?" (film/monk_crush/shots/c10.yml, 119.7 s): Brother Shameless,
// the letter, Pip's diary, the dream, forty-eight escapes, the big robe, the wrong chat, the rope bridge in the storm, the bench.
// Helper 2 (claude/monk-c01-sets-fx), Opus. Built on the lead's c08 cast and sets (characters/temple_family.js, sets/temple_dining.js,
// kiritoOutfit417 'robe'); the rope bridge + storm is sets/rope_bridge.js. Voice clock: scenes/data/sync_monk_crush_c10.js; cuts on the voice.
// Framing (docs/MOTION_RULES.md §4c, user 2026-12-17): few close-ups (only the key moments), the camera moves (MOVE table), push-ins rare,
// blur only behind the subject (compose417dof back-only).
//
// CUT PLAN (id time | learns | key pose | lens | move)
//  A  0.00 yard: Yuna waves; Kirito waves back; she meant Tofu behind him | wave | 26 wide | slide
//  B  1.75 the raised hand smooths his bald head; he walks into a pillar: bonk | hand on the dome | 32 medium track | track
//  C  4.20 dining counter: Yuna sets the bowl on his tray, receptionist bow | bow | 30 medium | arc
//  D  5.77 "You too. I mean, thanks. I mean, I love... rice." the tray up like a trophy; the tag knocked to 0 | trophy | 35 medium | arc
//  E 11.57 Stone stops chewing, brows up one notch | brows | 40 medium close (key) | slow arc
//  F 14.16 corridor: day 74, he stops sweeping: a letter in a shaft of light | stop | 26 wide | slide
//  G 15.32 he picks it up like glass | crouch | 35 medium low | —
//  H 16.61 the letter plate: "I have loved you for a long time." | thumbs tremble | plate | —
//  I 18.81 no name: turned over, held to the light | blank | plate | —
//  J 19.45 time-lapse: nine hours of smiling sweeping; the sun swings round | sweep | 26 wide | crane
//  K 21.81 Tofu jogs up, takes the letter: "Ah, my letter. It's for Grandma Mori." | the pluck | 30 medium | slide
//  L 25.17 Kirito turns to stone and blows away | dust | 30 medium | —
//  M 25.77 dinner: Pip stands on his cushion reading Kirito's diary | Pip | 26 wide | arc
//  N 30.93 the notebook: KIRITO + a slap-hand doodle | insert (key) | 40 | —
//  O 32.62 Pip can read: finger under the words, gap tooth | 36 medium close | arc
//  P 34.13 "Day ten..." the monks lean in | 28 wide | slide
//  Q 38.81 Yuna chokes on her tea; Mori pats her back | 34 medium | arc
//  R 40.58 his soul leaves through his mouth to the rafters | 32 medium, tilt up | —
//  S 42.10 the dream: lying side by side holding her hand, petals, pink (top-down) | 30 | slow turn
//  T 43.84 the same frame: it is Brother Stone | 30 | —
//  U 45.75 Stone's left brow climbs (key close) | 44 | tilt
//  V 49.38 yard: "Wait. I need to tell you something." He spins and is gone | 32 medium | slide
//  W 52.42 forty-eight escapes: she alone, hand out (the c04_s018 layout), a leaf rolls past, chalk 48 | 35 wide | —
//  X 54.19 "Again?" an eyelid twitches | 40 medium close | arc
//  Y 55.69 day 80: she comes out in his robe, far too big; Mori behind the laundry; Kirito stops | 26 wide | slide
//  Z 56.80 Mori swaps the folded robe and apron in the baskets | 34 medium | arc
//  a 58.81 "On purpose": Mori winks, finger to lips | 38 medium close (key) | —
//  b 59.83 Yuna goes red: steam, sleeves over her face | 32 medium | arc
//  c 62.11 "It suits you." a small bow | 36 medium | arc
//  d 63.61 the slap; he spins like a top | 30 medium | —
//  e 65.08 he wobbles, sits on the gravel | 30 medium | slide
//  f 66.93 night: under the blanket, the phone glow, the whisper | 36 medium | arc
//  g 69.32 the phone: YUNA, GRANDPA one row down, two blue ticks | plate | —
//  h 71.02 breakfast: her phone plays it on speaker; DAY 90 · SLAPS TODAY: 41 | 28 wide | slide
//  i 75.14 eleven monks frozen, a rice grain falls from Tofu's lip | 26 wide | —
//  j 76.83 Pip: one finger, again; a crack across Kirito, the soul; Haru pings | 32 medium | —
//  k 78.93 the gorge in the storm: the abbot points them across | 22 extreme wide -> push | push
//  l 82.29 her hands on the wet rope, shaking | 40 insert | —
//  m 83.60 1974: blueprint outline woman hands slips to men on a swaying bridge | 26 wide + blueprint | slide
//  n 88.00 half of them called | blueprint | —
//  o 89.45 the low solid bridge: one in eight; freeze + sticker fact | blueprint | —
//  p 92.36 her heart races from fear (blueprint pulse) | 36 medium | arc
//  q 94.22 she glances at him: the pulse loops into a heart | 36 medium | —
//  r 95.42 his was racing before: a scribble off the frame | 36 medium | arc
//  s 97.57 a plank snaps; she drops; his right hand catches her wrist | 30 medium | —
//  t 99.48 the hand that holds on (key insert) | 45 | —
//  u 101.87 the shelter: soaked on the bench, the dry cat between; purple grade | 30 medium | slide
//  v 105.59 "But you run every time I come near." | 36 medium close | arc
//  w 108.67 she stands, bows, steps to the rain | 30 medium | slide
//  x 112.27 nineteen years of running: ghosts of him running | 36 medium | arc
//  y 114.32 his palm, the beads, ghost handprints (insert) | 45 | —
//  z 115.99 lightning: the thousand steps on the far mountain | 35 extreme wide | —
//  Z 117.34 he opens his mouth; the cat meows | 34 medium | arc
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
//#include sets/temple_gate.js
//#include sets/temple_dining.js
//#include sets/rope_bridge.js
//#include lib/tartarusFight417.js
//#include lib/stickers417.js
//#include scenes/data/sync_monk_crush_c10.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1; anime.ink2 = true;
const SYNC = SYNC_MONK_CRUSH_C10, DUR = SYNC.duration, PI = Math.PI;
const AS = new AudioSyncDirector(SYNC, {}), LIP = who => new AnimeLipSyncController(SYNC, who, { director: AS });
const LK = LIP('kirito'), LY = LIP('yuna'), LT = LIP('brother_tofu'), LP = LIP('pip');
const grade = compose417dof(w, h), FX = tkOverlay(w, h), ST = stickers417(w, h);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const sat = x => clamp(x, 0, 1), win = (t, a, b) => t >= a && t < b, eo = u => 1 - (1 - sat(u)) ** 3, eio = u => { u = sat(u); return u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; }, PXS = w / 1280;
const word = (txt, n = 0) => (SYNC.words.filter(x => x.word.toLowerCase().replace(/[^a-z'-]/g, '') === txt)[n] || {}).start;
const openOf = st => st === 'OPEN_WIDE' || st === 'EMOTION_ALT' ? 1 : st === 'HALF_OPEN' ? .5 : 0;
// ---------------------------------------------------------------- timing
const T_BONK = 3.85, T_LOVE = word('love') ?? 9.9, T_RICE = word('rice') ?? 10.6, T_SPIN = (word('something') ?? 51.6) + .1, T_SLAP = 63.95, T_SNAP = 97.75, T_CATCH = 98.0;
const SH = [['A', 0, 'yard'], ['B', 1.75, 'yard'], ['C', 4.2, 'din'], ['D', 5.77, 'din'], ['E', 11.57, 'din'], ['F', 14.16, 'cor'], ['G', 15.32, 'cor'], ['H', 16.61, 'plate'], ['I', 18.81, 'plate'],
  ['J', 19.45, 'yard'], ['K', 21.81, 'yard'], ['L', 25.17, 'yard'], ['M', 25.77, 'din'], ['N', 30.93, 'din'], ['O', 32.62, 'din'], ['P', 34.13, 'din'], ['Q', 38.81, 'din'], ['R', 40.58, 'din'],
  ['S', 42.1, 'cor'], ['T', 43.84, 'cor'], ['U', 45.75, 'cor'], ['V', 49.38, 'yard'], ['W', 52.42, 'yard'], ['X', 54.19, 'yard'], ['Y', 55.69, 'yard'], ['Z', 56.8, 'yard'], ['a', 58.81, 'yard'],
  ['b', 59.83, 'yard'], ['c', 62.11, 'yard'], ['d', 63.61, 'yard'], ['e', 65.08, 'yard'], ['f', 66.93, 'cor'], ['g', 69.32, 'plate'], ['h', 71.02, 'din'], ['i', 75.14, 'din'], ['j', 76.83, 'din'],
  ['k', 78.93, 'bridge'], ['l', 82.29, 'bridge'], ['m', 83.6, 'bridge'], ['n', 88.0, 'bridge'], ['o', 89.45, 'bridge'], ['p', 92.36, 'bridge'], ['q', 94.22, 'bridge'], ['r', 95.42, 'bridge'],
  ['s', 97.57, 'bridge'], ['t', 99.48, 'bridge'], ['u', 101.87, 'bridge'], ['v', 105.59, 'bridge'], ['w', 108.67, 'bridge'], ['x', 112.27, 'bridge'], ['y', 114.32, 'bridge'], ['z', 115.99, 'bridge'], ['Zz', 117.34, 'bridge']];
const shotAt = t => { let i = 0; for (let k = 0; k < SH.length; k++) if (t >= SH[k][1] - 1e-6) i = k; return { id: SH[i][0], t0: SH[i][1], set: SH[i][2], t1: i + 1 < SH.length ? SH[i + 1][1] : DUR }; };
// ---------------------------------------------------------------- sets
const TG = buildTempleGate(), TD = buildTempleDining(), TC = buildTempleCorridor(), RB = buildRopeBridge();
const SETS = { yard: TG, din: TD, cor: TC, bridge: RB };
// ---------------------------------------------------------------- cast
const KP = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const SIT = (e = {}) => P({ ...MONK_SIT, ...e });
const KS = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const SEATED_K = 'EMNOPQRhij', CROSS = id => SEATED_K.includes(id);
let SHOT = shotAt(0);
const KFACE = t => {
  const id = shotAt(t).id, sp = LK.paramsAt(t), gz = kiritoSaccade417(t, 3);
  const lvl = { brow: [.08, 0, .004] }, sur = { brow: [.1, -.015, .012], mouth: 'o', mw: .013, mh: .017 }, smile = { brow: [.085, -.01, .004], mouth: 'curve', mw: .03, mc: .015 };
  if ('AJK'.includes(id)) return { state: 'serious', open: 1, look: smile, ...gz };
  if (id === 'B') return { state: 'serious', open: t > T_BONK && t < T_BONK + .3 ? 0 : 1, look: t > T_BONK ? sur : smile, ...gz };
  if (id === 'D' || id === 'c') return { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012] }, mouth: sp, gaze: 0, gazeY: id === 'D' ? .3 : 0 };
  if ('FGHI'.includes(id)) return { state: 'surprised', open: 1, look: { brow: [.1, -.012, .012], mouth: 'o', mw: .011, mh: .014 }, gaze: 0, gazeY: -.4 };
  if (id === 'L') return { state: 'serious', open: 1, look: smile };
  if ('MNOPQRhij'.includes(id)) return { state: 'surprised', open: 1, look: id === 'R' || id === 'j' ? { brow: [.1, -.02, .012], mouth: 'o', mw: .016, mh: .022 } : sur };
  if (id === 'S') return { state: 'serious', open: 0, look: smile };
  if (id === 'T') return { state: 'surprised', open: t > 44.3 ? 1 : 0, look: sur };
  if (id === 'V') return { state: 'surprised', open: 1, look: sur, gaze: 0 };
  if ('Ybd'.includes(id)) return { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .011, mh: .014 }, gaze: 0 };
  if (id === 'e') return { state: 'surprised', open: 1, look: sur };
  if (id === 'f') return { state: 'serious', open: 1, look: lvl, mouth: sp, gaze: 0, gazeY: -.2 };
  if ('klmpr'.includes(id)) return { state: 'serious', open: 1, look: lvl, ...gz };
  if (id === 's' || id === 't') return { state: 'angry', open: 1, look: { brow: [.07, .03, -.004], mouth: 'line', mw: .02 } };
  if ('uvwxyZz'.includes(id)) return { state: 'sad', open: 1, look: id === 'Zz' && t > 117.7 ? { brow: [.068, -.022, .004], mouth: 'o', mw: .014, mh: .02 } : { brow: [.068, -.022, .004], mouth: 'line', mw: .02 }, gaze: id === 'v' ? .3 : 0 };
  return { state: 'serious', open: 1, look: lvl, ...gz };
};
const KR = kiritoOutfit417('KR', KFACE, { outfit: 'robe', legs: t => CROSS(shotAt(t).id) ? 'cross' : 'stand', robe: { base: '#7e828c', shade: '#3a3e48', mid: '#5e636d' } });
const YU = yuna417('YU', { home: [V3(), 0] });
const AB = abbotSora417('AB', { home: [V3(), 0] });
const GM = grandmaMori417('GM'), TF = tofu417('TF'), STN = stone417('ST'), PP = pip417('PP'), CAT = templeCat417();
const MX = [3, 5, 8, 11, 14, 17, 19, 23].map((seed, i) => monkExtra417('MX' + i, seed));
const MONKS = [...MX, TF, STN, PP];
// Yuna's "big robe" (Y-e, his robe from the laundry): her apron and top swap to his robe grey, long sleeves hang past her hands
const ROBE_M = cel417('#8f939b', '#474c57', '#6c717b', .5), YU_SWAP = ['bib', 'skirt', 'band', 'hem', 'knot'].map(k => YU.o[k]).filter(Boolean);
const YU_ORIG = new Map(); for (const m0 of YU_SWAP) for (const m of [m0, m0.mesh, m0.m].filter(x => x && x.traverse)) m.traverse(x => { if (x.isMesh && x.material && !x.material.isShaderMaterial) YU_ORIG.set(x, x.material); });
const SLEEVES = [0, 1].map(() => { const s = M(new THREE.CylinderGeometry(.075, .11, .42, 12, 1, true), ROBE_M, .006); s.material = ROBE_M.clone(); s.material.onBeforeCompile = ROBE_M.onBeforeCompile; s.material.customProgramCacheKey = ROBE_M.customProgramCacheKey; s.material.side = THREE.DoubleSide; scene.add(s); s.userData.noCollide = true; return s; });
function yunaRobe(on) { for (const [m, mat] of YU_ORIG) m.material = on ? ROBE_M : mat; SLEEVES.forEach(s => { s.visible = on && YU.root.visible; }); }
function placeSleeves() { for (const [s, sd] of [[SLEEVES[0], 'L'], [SLEEVES[1], 'R']]) { if (!s.visible) continue; const el = YU.o['fa' + sd] ? YU.o['fa' + sd].getWorldPosition(V3()) : null, wr = YU.o['gl' + sd].getWorldPosition(V3()); const a = el || wr.clone().add(V3(0, 0, .25)), d = wr.clone().sub(a).normalize();
  s.position.copy(wr).addScaledVector(d, .04); s.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().negate()); } }
// ---------------------------------------------------------------- props
const C = SK.col;
function broom() { const g = new THREE.Group(); scene.add(g); const st = M(new THREE.CylinderGeometry(.012, .012, 1.35, 6).rotateX(PI / 2), cel417('#c8a060', '#5a3a14', null, .3), .002); st.position.z = .55; g.add(st);
  const br = M(new THREE.ConeGeometry(.14, .4, 10, 1, true).rotateX(-PI / 2), cel417('#d8c070', '#6a5420', null, .3), .004); br.material.side = THREE.DoubleSide; br.position.z = -.25; g.add(br); g.traverse(x => x.userData.noCollide = true); return g; }
const KBROOM = broom();
const STONE_M = cel417('#9a9a96', '#44444a', '#707074', .2, texCanvas(256, 256, (c, W, H) => { const r = rng(4242); c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(40,40,46,${r() * .25})`; c.fillRect(r() * W, r() * H, 3 + r() * 8, 2 + r() * 5); } c.strokeStyle = 'rgba(30,30,34,.7)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { c.beginPath(); let x = r() * W, y = r() * H; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - .5) * 50; y += r() * 40; c.lineTo(x, y); } c.stroke(); } }));
let KR_MATS = null; function kStone(on) { if (on && !KR_MATS) { KR_MATS = new Map(); KR.root.traverse(m => { if (m.isMesh && m.material && !m.material.isLineBasicMaterial && m.visible) { KR_MATS.set(m, m.material); if (!(m.material.isShaderMaterial && m.material.uniforms && m.material.uniforms.ink)) m.material = STONE_M; } }); }
  if (!on && KR_MATS) { for (const [m, mat] of KR_MATS) m.material = mat; KR_MATS = null; } }
const PILLAR = M(new THREE.CylinderGeometry(.16, .17, 3.2, 14), C('#9a2a1e', '#3a0a06', '#6a1a10', .6), .01); PILLAR.rotation.x = PI / 2; PILLAR.position.set(12.25, -1.2, 1.6); scene.add(PILLAR);
const pillarBase = M(new THREE.CylinderGeometry(.24, .26, .2, 14).rotateX(PI / 2), C('#8a8478', '#34343c'), .006); pillarBase.position.set(12.25, -1.2, .1); scene.add(pillarBase);
const TRAY = new THREE.Group(); scene.add(TRAY); { const tr = M(new RoundedBoxGeometry(.42, .3, .03, 2, .01), C('#6a3a1e', '#2a140a', '#4a2614', .4), .004); TRAY.add(tr);
  const bowl = M(new THREE.CylinderGeometry(.075, .045, .065, 20, 1, true).rotateX(PI / 2), C('#f4f2ec', '#9a968c', null, .4), .004); bowl.material.side = THREE.DoubleSide; bowl.position.set(.05, 0, .05); TRAY.add(bowl); TRAY.bowl = bowl;
  const rice = M(new THREE.SphereGeometry(.07, 14, 8, 0, PI * 2, 0, PI / 2).rotateX(PI / 2), C('#ffffff', '#c8c4bc'), .002); rice.position.set(.05, 0, .075); TRAY.add(rice); TRAY.rice = rice; }
const LETTER = M(new THREE.BoxGeometry(.14, .09, .004), C('#fbf6ea', '#b8ae98'), .002); scene.add(LETTER);
const NOTEB = M(new THREE.BoxGeometry(.15, .21, .012), [C('#eae2d0', '#9a9280'), C('#eae2d0', '#9a9280'), C('#eae2d0', '#9a9280'), C('#eae2d0', '#9a9280'),
  cel417('#ffffff', '#8a8a92', null, 0, texCanvas(150, 210, (c, W, H) => { c.fillStyle = '#c84a3a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff8ea'; c.fillRect(12, 30, W - 24, 46); c.fillStyle = '#1a1210'; c.font = '700 26px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.fillText('KIRITO', W / 2, 63);
    c.strokeStyle = '#fff8ea'; c.lineWidth = 4; c.beginPath(); for (const [x, y] of [[60, 150], [62, 120], [70, 112], [76, 122], [80, 108], [88, 106], [92, 120], [100, 112], [106, 122], [104, 150], [86, 172], [66, 168]]) c.lineTo(x, y); c.closePath(); c.stroke(); })), C('#c84a3a', '#5a1a10')], .003);
scene.add(NOTEB);
const CUP = M(new THREE.CylinderGeometry(.04, .033, .07, 14).rotateX(PI / 2), C('#d8d0c0', '#7a7266', '#b0a898', .3), .003); scene.add(CUP);
const PHONE = M(new RoundedBoxGeometry(.075, .15, .009, 2, .006), C('#1a1c22', '#08080c'), .003); scene.add(PHONE); const PGLOW = new THREE.PointLight(0x9ab8ff, 0, 1.6, 1.5); scene.add(PGLOW);
const BLANKET = M(new RoundedBoxGeometry(1.5, .9, .14, 3, .06), C('#5a6a8a', '#1a2234', '#3a4866', .3), .006); scene.add(BLANKET);
const FUTON = [0, 1].map(() => { const f = M(new RoundedBoxGeometry(2.0, .85, .08, 2, .03), C('#f2eee4', '#8a867c', '#c8c4ba', .2), .005); scene.add(f); return f; });
const PILLOW = [0, 1].map(() => { const p = M(new RoundedBoxGeometry(.34, .5, .1, 2, .04), C('#e8e2d4', '#8a8478'), .004); scene.add(p); return p; });
const UMB = new THREE.Group(); scene.add(UMB); { const can = M(new THREE.ConeGeometry(.7, .35, 16, 1, true).rotateX(PI / 2), C('#c8a868', '#5a4420', '#9a7a40', .3), .008); can.material.side = THREE.DoubleSide; can.position.z = .55; UMB.add(can);
  for (let k = 0; k < 16; k++) { const rb = M(new THREE.CylinderGeometry(.004, .004, .75, 4).rotateZ(PI / 2), C('#5a3a1a', '#1a0a04'), 0, false); const a = k * PI / 8; rb.position.set(Math.cos(a) * .35, Math.sin(a) * .35, .5); rb.rotation.z = a; rb.rotation.y = .45; UMB.add(rb); }
  const sh = M(new THREE.CylinderGeometry(.012, .012, 1.0, 6).rotateX(PI / 2), C('#5a3a1a', '#1a0a04'), .003); UMB.add(sh); }
const BASKET = M(new THREE.CylinderGeometry(.2, .15, .3, 12, 1, true).rotateX(PI / 2), C('#b89860', '#5a4420'), .005); BASKET.material.side = THREE.DoubleSide; scene.add(BASKET);
const LBASK = [0, 1].map(() => { const b = M(new THREE.CylinderGeometry(.28, .24, .22, 14, 1, true).rotateX(PI / 2), C('#b89860', '#5a4420'), .005); b.material.side = THREE.DoubleSide; scene.add(b); return b; });
const FOLD = { apron: M(new RoundedBoxGeometry(.3, .22, .06, 2, .02), C('#9a9da3', '#50535b'), .003), robe: M(new RoundedBoxGeometry(.3, .22, .07, 2, .02), C('#8f939b', '#474c57', '#6c717b'), .003) }; for (const k in FOLD) scene.add(FOLD[k]);
const RICE = new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 4), flatM('#ffffff')); scene.add(RICE);
const LEAF = M(new THREE.CircleGeometry(.06, 5), cel417('#e0402a', '#7a1408', null, .4), .002); LEAF.material.side = THREE.DoubleSide; scene.add(LEAF);
PILLAR.visible = pillarBase.visible = false;
for (const o of [TRAY, LETTER, NOTEB, CUP, PHONE, BLANKET, ...FUTON, ...PILLOW, UMB, BASKET, ...LBASK, FOLD.apron, FOLD.robe, RICE, LEAF, PILLAR, pillarBase]) o.traverse(x => { x.userData.noCollide = true; });
// ---------------------------------------------------------------- faces
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .028, mc: .014, brow: [.078, 0, .006], ...extra } });
GM.faceAt = t => { const id = shotAt(t).id; if (id === 'a') return t > 59.0 && t < 59.35 ? { open: 0, look: { mouth: 'smirk', mw: .028, brow: [.078, .02, .006] } } : look2('smirk', { brow: [.078, .025, .006] });
  if ('YZe'.includes(id)) return look2('o', { mw: .01, mh: .012 }); return look2('curve', { mc: .016, mw: .026 }); };
const yunaFace = t => { const open = openOf(LY.stateAt(t)), id = shotAt(t).id; let f = 'normal, level, smile', gaze = [0, 0], blush = 0;
  if (id === 'A') { f = 'happy, level, smile'; }
  if (id === 'C') f = open ? 'normal, level, talk' : 'normal, level, dash';
  if (id === 'D') f = 'normal, raised, dash';
  if ('MNOP'.includes(id)) f = 'normal, level, dash';
  if (id === 'Q') { f = 'closed, raised, o'; blush = .5; }
  if ('Sa'.includes(id)) f = 'happy, level, smile';
  if (id === 'V') f = open ? 'normal, sad, talk' : 'normal, sad, dash';
  if (id === 'W') { f = 'blank, level, dash'; gaze = [-.4, 0]; }
  if (id === 'X') f = open ? 'blank, level, talk' : (t > 55.0 && t < 55.1 ? 'half, level, dash' : 'blank, level, dash');
  if (id === 'Y') f = 'normal, level, dash';
  if (id === 'b') { f = 'wide, raised, o'; blush = 1; }
  if (id === 'd') { f = 'normal, frown, zigzag'; blush = .8; }
  if ('hij'.includes(id)) { f = 'wide, raised, o'; blush = .7; }
  if ('klmnop'.includes(id)) f = 'normal, raised, grim';
  if (id === 'q') { f = 'normal, raised, dash'; blush = .5; gaze = [.5, 0]; }
  if (id === 's' || id === 't') f = 'wide, raised, o';
  if ('uvw'.includes(id)) { f = open ? 'normal, sad, talk' : 'normal, sad, dash'; gaze = id === 'w' ? [0, 0] : [0, -.6]; }
  const blink = [3.0, 8.1, 33.1, 50.9, 60.9, 87.2, 103.4, 110.0].some(b => t > b && t < b + .1) ? 1 : 0;
  return { f, live: { blink, gaze, open, blush } }; };
// ---------------------------------------------------------------- keys (one global timeline per actor, written per shot in local rig units)
const KEYS_ = {}; const seg = (id, t0, list) => { (KEYS_[id] = KEYS_[id] || []).push(...list.map(([dt, p, e], i) => [t0 + dt, p, i === 0 ? 'snap' : e])); };
const WALK = (t0, x0, n, step, dt, base) => tkWalk(t0, x0, n, step, dt, base, .19, .1).map(([tt, p, e]) => [tt - t0, p, e]);
const WAVE = (e = {}) => KP({ RH: [.15, -.32, 1.72], cR: .2, puR: .5, ...e });
const SWEEP = (a, e = {}) => KP({ lean: .25, hp: .25, RH: [.32 + .08 * Math.sin(a), -.1, .82], LH: [.28 + .08 * Math.sin(a), .02, 1.0], cR: .9, cL: .9, ...e });
const TRAYH = (z = 1.0, e = {}) => KP({ LH: [.34, .17, z], RH: [.34, -.17, z], cL: .6, cR: .6, puL: .5, puR: .5, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], ...e });
// Kirito
seg('KR', 0, [[0, WAVE({ hx: 0 })], ...WALK(0, 0, 5, .3, .3, { RH: [.15, -.32, 1.72], cR: .2 }).map(k => [k[0] + .1, k[1], k[2]])]);
seg('KR', 1.75, [[0, WAVE({ hx: 0 })], [.3, KP({ RH: [.02, -.08, 1.82], cR: .4, hp: .1 }), 'io'], ...Array.from({ length: 10 }, (_, i) => [.5 + i * .19, KP({ hx: .23 * (i + 1), RH: [.02 + .05 * Math.sin(i * 1.9), -.06 + .05 * Math.cos(i * 1.9), 1.84], cR: .3, hp: .08, LF: [.23 * (i + 1) + (i % 2 ? .1 : -.05), .1], RF: [.23 * (i + 1) + (i % 2 ? -.05 : .1), -.1], stepH: .07 }), 'lin']),
  [T_BONK - 1.75, KP({ hx: 2.35, lean: .1, RH: [.02, -.06, 1.84], cR: .3, LF: [2.4, .1], RF: [2.3, -.1] })], [T_BONK - 1.75 + .07, KP({ hx: 2.2, lean: -.2, hp: -.15, LH: [.1, .3, 1.1], RH: [.1, -.3, 1.1], LF: [2.4, .1], RF: [2.3, -.1] }), 'snap'], [2.4, KP({ hx: 2.15, lean: -.12, hp: .1, LH: [.15, .05, 1.55], RH: [.15, -.05, 1.55], cL: .4, cR: .4, LF: [2.25, .1], RF: [2.15, -.1] }), 'out']]);
seg('KR', 4.2, [[0, TRAYH(1.0)], [1.4, TRAYH(1.0)]]);
seg('KR', 5.77, [[0, TRAYH(1.0)], [.4, TRAYH(1.38, { shrug: .2 }), 'back'], [T_LOVE - 5.77, TRAYH(1.38, { shrug: .25 })], [T_LOVE - 5.77 + .1, TRAYH(1.4, { shrug: .35, hp: -.05 }), 'snap'], [T_RICE - 5.77, TRAYH(1.4, { shrug: .25 })], [T_RICE - 5.77 + .25, TRAYH(1.5, { shrug: .2, hp: -.1 }), 'back'], [5.7, TRAYH(1.5, { shrug: .2 })]]);
seg('KR', 11.57, [[0, KS({ RH: [.3, -.1, 1.0], cR: .7 })], [2.5, KS({ RH: [.3, -.1, 1.0], cR: .7 })]]);
seg('KR', 14.16, [...Array.from({ length: 5 }, (_, i) => [i * .16, SWEEP(i * 2.2)]), [.85, SWEEP(0, { lean: .15, hp: .35 }), 'io'], [1.15, SWEEP(0, { lean: .15, hp: .45 })]]);
seg('KR', 15.32, [[0, KP({ hp: .4, lean: .1 })], [.5, KP({ hz: .55, lean: .55, hp: .5, RH: [.55, -.05, .08], cR: .3, puR: 1, LF: [.12, .12], RF: [-.08, -.12] }), 'io'], [.95, KP({ hz: .55, lean: .55, hp: .5, RH: [.55, -.05, .06], cR: .55, puR: 1, LF: [.12, .12], RF: [-.08, -.12] }), 'out'], [1.3, KP({ hz: .6, lean: .35, hp: .45, RH: [.35, -.04, .45], cR: .55, LH: [.35, .06, .45], cL: .55, LF: [.12, .12], RF: [-.08, -.12] }), 'io']]);
seg('KR', 19.45, [...Array.from({ length: 12 }, (_, i) => [i * .2, SWEEP(i * 2.2, { hx: i * .5, LF: [i * .5 + .1, .1], RF: [i * .5 - .1, -.1] })])]);
seg('KR', 21.81, [[0, KP({ LH: [.1, .15, 1.1], RH: [.06, -.23, .704] })], [1.0, KP({ LH: [.1, .15, 1.1] })], [1.3, KP({ hp: .1, shrug: .1 }), 'io'], [3.3, KP({ hp: .1 })]]);
seg('KR', 25.17, [[0, KP({ hp: .1 })], [.6, KP({ hp: .1 })]]);
seg('KR', 25.77, [[0, KS()], [15.0, KS({ lean: .05 })]]);
seg('KR', 42.1, [[0, KP({ LH: [.05, .26, .7], RH: [.06, -.23, .704] })], [3.6, KP({ LH: [.05, .26, .7] })]]);   // lying (root rotated); the left hand holds her / his
seg('KR', 49.38, [[0, KP()], [T_SPIN - 49.38, KP({ hp: -.1, shrug: .3 })], [T_SPIN - 49.38 + .07, KP({ yaw: PI * .5, twist: .3 }), 'snap'], [T_SPIN - 49.38 + .14, KP({ yaw: PI, lean: .45, hz: .82 }), 'snap'],
  ...Array.from({ length: 6 }, (_, i) => { const s = i % 2 ? -1 : 1, hx = -.5 - i * 1.6; return [T_SPIN - 49.38 + .2 + i * .06, KP({ yaw: PI, hx: -hx * -1, lean: .5, hz: .8, LF: [hx - (s > 0 ? .6 : -.2), .09], RF: [hx - (s > 0 ? -.2 : .6), -.09], stepH: .25, idle: 0 }), 'lin']; }), [3.0, KP({ yaw: PI, hx: -12 })]]);
seg('KR', 55.69, [...Array.from({ length: 4 }, (_, i) => [i * .2, SWEEP(i * 2.2)]), [.85, KP({ RH: [.22, -.18, 1.05], cR: .9, hp: -.05, shrug: .2 }), 'io'], [1.1, KP({ RH: [.22, -.18, 1.05], cR: .9, hp: -.05 })]]);
seg('KR', 59.83, [[0, KP({ RH: [.22, -.18, 1.05], cR: .9 })], [2.2, KP({ RH: [.22, -.18, 1.05], cR: .9 })]]);
seg('KR', 62.11, [[0, KP()], [.4, KP({ lean: .3, hp: .3 }), 'io'], [.9, KP(), 'io'], [1.5, KP()]]);
seg('KR', 63.61, [[0, KP()], [T_SLAP - 63.61, KP({ hyw: .1 })], [T_SLAP - 63.61 + .07, KP({ hyw: -.6, hr: .15, shrug: .2 }), 'snap'], ...Array.from({ length: 14 }, (_, i) => [T_SLAP - 63.61 + .15 + i * .08, KP({ yaw: (i + 1) * 1.1, LH: [.05, .45, 1.0], RH: [.05, -.45, 1.0], cL: .2, cR: .2, idle: 0 }), 'lin'])]);
seg('KR', 65.08, [[0, KP({ yaw: 15.4 + .0, hr: .2 })], [.5, KP({ yaw: 16.0, hr: -.15 }), 'io'], [.9, KP({ yaw: 16.2, hr: .1 }), 'io'], [1.2, KP({ yaw: 16.2, hz: .35, lean: -.1, hp: .05, LF: [.45, .15], RF: [.45, -.15], LH: [-.15, .25, .12], RH: [-.15, -.25, .12] }), 'back'], [1.85, KP({ yaw: 16.2, hz: .35, lean: -.1, LF: [.45, .15], RF: [.45, -.15], LH: [-.15, .25, .12], RH: [-.15, -.25, .12] })]]);
seg('KR', 66.93, [[0, KP({ RH: [.3, -.05, 1.45], cR: .6, LH: [.3, .05, 1.42], cL: .6, hp: .2 })], [1.9, KP({ RH: [.3, -.05, 1.45], cR: .6, LH: [.3, .05, 1.42], cL: .6, hp: .2 })], [2.0, KP({ RH: [.3, -.05, 1.47], cR: .6, LH: [.3, .05, 1.42], cL: .6, ixL: 1, hp: .2 }), 'snap'], [2.4, KP({ RH: [.3, -.05, 1.45], cR: .6, LH: [.3, .05, 1.42], cL: .6, hp: .2 })]]);
seg('KR', 71.02, [[0, KS()], [7.9, KS()]]);
seg('KR', 78.93, [[0, KP({ LH: [.1, .3, 1.0], cL: .5 })], [1.0, KP({ LH: [.35, .25, 1.1], cL: .8 }), 'io'], ...Array.from({ length: 6 }, (_, i) => [1.4 + i * .3, KP({ hx: .25 * (i + 1), LH: [.25 * (i + 1) + .1, .5, 1.0], cL: .9, RH: [.25 * (i + 1) + .1, -.5, 1.0], cR: .9, LF: [.25 * (i + 1) + (i % 2 ? .1 : -.05), .1], RF: [.25 * (i + 1) + (i % 2 ? -.05 : .1), -.1], stepH: .05 }), 'lin'])]);
seg('KR', 83.6, [...Array.from({ length: 30 }, (_, i) => [i * .47, KP({ hx: .18 * i, lean: .1, LH: [.18 * i + .05, .52, 1.0], cL: .9, RH: [.18 * i + .05, -.52, 1.0], cR: .9, LF: [.18 * i + (i % 2 ? .08 : -.04), .1], RF: [.18 * i + (i % 2 ? -.04 : .08), -.1], stepH: .04, hp: .05 }), 'lin'])]);
seg('KR', 97.57, [[0, KP({ lean: .1, LH: [.05, .52, 1.0], cL: .9, RH: [.05, -.52, 1.0], cR: .9 })], [T_CATCH - 97.57, KP({ hz: .4, lean: .85, hp: .6, LH: [.15, .52, .6], cL: .9, RH: [.5, -.05, .12], cR: .7, puR: 1, LF: [-.2, .15], RF: [-.2, -.15] }), 'snap'], [2.0, KP({ hz: .4, lean: .85, hp: .5, LH: [.15, .52, .6], cL: .9, RH: [.5, -.05, .1], cR: .7, puR: 1, LF: [-.2, .15], RF: [-.2, -.15] })], [4.28, KP({ hz: .4, lean: .85, hp: .5, LH: [.15, .52, .6], cL: .9, RH: [.5, -.05, .1], cR: .7, puR: 1, LF: [-.2, .15], RF: [-.2, -.15] })]]);
seg('KR', 101.87, [[0, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.3, -.15, .58], lean: .0, hp: .15 })], [17.9, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.3, -.15, .58], hp: .2 })]]);
seg('KR', 114.32, [[0, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.35, -.12, .85], cR: .05, puR: 0, hp: .45 })], [1.6, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.35, -.12, .85], cR: .05, puR: 0, hp: .45 })]]);
seg('KR', 115.99, [[0, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.3, -.15, .58], hp: .2 })], [3.8, P({ ...KS(), hz: .5, LF: [.45, .15], RF: [.45, -.15], LH: [.3, .15, .58], RH: [.3, -.15, .58], hp: .1 })]]);
// Yuna (standing rig; kneeling uses YU.kneel set in block())
seg('YU', 0, [[0, WAVE({ RH: [.12, -.3, 1.62] })], ...Array.from({ length: 6 }, (_, i) => [.25 + i * .25, WAVE({ RH: [.12, -.3 - (i % 2 ? .1 : -.05), 1.62] }), 'io'])]);
seg('YU', 4.2, [[0, KP({ RH: [.38, -.05, 1.0], cR: .6 })], [.5, KP({ RH: [.45, -.05, .95], cR: .6, lean: .15 }), 'io'], [.85, KP({ lean: .55, hp: .3, LH: [.17, .06, .72], RH: [.17, -.06, .72] }), 'io'], [1.3, KP({ lean: .5, hp: .3, LH: [.17, .06, .72], RH: [.17, -.06, .72] })], [1.57, KP(), 'io']]);
seg('YU', 5.77, [[0, KP({ LH: [.14, .07, .8], RH: [.14, -.07, .8], cL: .6, cR: .6 })], [5.8, KP({ LH: [.14, .07, .8], RH: [.14, -.07, .8], cL: .6, cR: .6, hp: .1 })]]);
seg('YU', 49.38, [[0, KP({ hx: .7 })], ...WALK(49.38, .7, 3, -.22, .3, {}).map(k => [k[0], k[1], k[2]]), [1.2, KP({ LH: [.16, .03, 1.0], RH: [.16, -.03, 1.0], cL: .6, cR: .6, hp: .05 }), 'io'], [3.0, KP({ LH: [.16, .03, 1.0], RH: [.16, -.03, 1.0], cL: .6, cR: .6, hp: .05 })]]);
seg('YU', 52.42, [[0, KP({ RH: [.6, -.18, 1.3], cR: .15, puR: 1, ixR: 0, poleR: [-.3, -.9, -.2] })], [3.2, KP({ RH: [.6, -.18, 1.3], cR: .15, puR: 1, ixR: 0, poleR: [-.3, -.9, -.2] })]]);
seg('YU', 55.69, [[0, KP({ hx: 0 })], ...WALK(55.69, 0, 4, .28, .27, { LH: [.08, .25, .72], RH: [.08, -.25, .72] }), [4.0, KP({ hx: 1.12 })]]);
seg('YU', 59.83, [[0, KP()], [.5, KP({ hp: .1, LH: [.18, .12, 1.45], RH: [.18, -.12, 1.45], cL: .2, cR: .2 }), 'snap'], ...Array.from({ length: 6 }, (_, i) => [.7 + i * .2, KP({ hp: .15, LH: [.2, .14 - (i % 2) * .05, 1.48 + (i % 2) * .04], RH: [.2, -.14 + (i % 2) * .05, 1.48 + (i % 2) * .04], cL: .2, cR: .2 }), 'io'])]);
seg('YU', 63.61, [[0, KP({ hp: .1 })], [T_SLAP - 63.61 - .12, KP({ RH: [.1, -.45, 1.4], cR: .1, puR: 1, twist: -.3 })], [T_SLAP - 63.61, KP({ RH: [.5, .1, 1.45], cR: .1, puR: 1, twist: .35 }), 'snap'], [T_SLAP - 63.61 + .25, KP({ yaw: PI * .7, lean: .3 }), 'io'],
  ...Array.from({ length: 6 }, (_, i) => [T_SLAP - 63.61 + .3 + i * .1, KP({ yaw: PI * .7, hx: -.4 * (i + 1) * Math.cos(PI * .7) * -1, lean: .45, hz: .82, LH: [.3, .3, 1.35], RH: [.3, -.3, 1.35], cL: .2, cR: .2, idle: 0 }), 'lin'])]);
seg('YU', 78.93, [[0, KP({ LH: [.25, .5, 1.0], RH: [.25, -.5, 1.0], cL: .9, cR: .9 })], ...Array.from({ length: 6 }, (_, i) => [1.4 + i * .3, KP({ hx: .25 * (i + 1), LH: [.25 * (i + 1) + .15, .5, 1.0], cL: .95, RH: [.25 * (i + 1) + .15, -.5, 1.0], cR: .95, LF: [.25 * (i + 1) + (i % 2 ? .1 : -.05), .1], RF: [.25 * (i + 1) + (i % 2 ? -.05 : .1), -.1], stepH: .04, lean: .15, hp: .2 }), 'lin'])]);
seg('YU', 82.29, [[0, KP({ LH: [.15, .5, 1.0], RH: [.15, -.5, 1.0], cL: .95, cR: .95, lean: .15, hp: .25 })], [1.3, KP({ LH: [.15, .5, 1.0], RH: [.15, -.5, 1.0], cL: .95, cR: .95, lean: .15, hp: .25 })]]);
seg('YU', 83.6, [...Array.from({ length: 30 }, (_, i) => [i * .47, KP({ hx: .18 * i, lean: .18, hp: .25, LH: [.18 * i + .1, .5, 1.0], cL: .95, RH: [.18 * i + .1, -.5, 1.0], cR: .95, LF: [.18 * i + (i % 2 ? .08 : -.04), .1], RF: [.18 * i + (i % 2 ? -.04 : .08), -.1], stepH: .04 }), 'lin'])]);
seg('YU', 97.57, [[0, KP({ lean: .18, hp: .25, LH: [.1, .5, 1.0], cL: .95, RH: [.1, -.5, 1.0], cR: .95 })], [T_SNAP - 97.57, KP({ lean: .18, hp: .25, LH: [.1, .5, 1.0], cL: .95, RH: [.1, -.5, 1.0], cR: .95 })],
  [T_SNAP - 97.57 + .07, KP({ hp: -.3, LH: [.0, .3, 1.9], cL: .2, RH: [.05, -.35, 1.95], cR: .2, LF: [.05, .1], RF: [-.05, -.12] }), 'snap'], [2.0, KP({ hp: -.35, LH: [-.05, .35, 1.92], cL: .3, RH: [.08, -.15, 2.05], cR: .7, LF: [.0, .12], RF: [-.08, -.1], hr: .1 })], [4.28, KP({ hp: -.35, LH: [-.05, .35, 1.92], cL: .3, RH: [.08, -.15, 2.05], cR: .7, LF: [.0, .12], RF: [-.08, -.1], hr: .1 })]]);
const YSITB = (e = {}) => KP({ hz: .5, LF: [.45, .12], RF: [.45, -.1], LH: [.3, .12, .58], RH: [.3, -.12, .58], cL: .5, cR: .5, hp: .3, ...e });
seg('YU', 101.87, [[0, YSITB()], [6.5, YSITB({ hp: .35 })], [6.8, KP(), 'io'], [7.2, KP({ lean: .45, hp: .3, LH: [.17, .06, .72], RH: [.17, -.06, .72] }), 'io'], [7.7, KP(), 'io'], ...WALK(109.57, 0, 3, .3, .3, {}).map(k => [k[0] + 7.7, k[1], k[2]]), [10.4, KP({ hx: .9 })]]);
// Tofu: waves with the cracker (A), jogs up and takes the letter (K)
seg('TF', 0, [[0, WAVE()], ...Array.from({ length: 6 }, (_, i) => [.25 + i * .25, WAVE({ RH: [.15, -.32 - (i % 2 ? .1 : 0), 1.72] }), 'io'])]);
seg('TF', 21.81, [[0, KP()], ...WALK(21.81, 0, 8, .3, .14, { LH: [.2, .2, 1.0], RH: [.2, -.2, 1.0], lean: .2 }), [1.25, KP({ hx: 2.4, RH: [.5, .05, 1.05], cR: .3 }), 'io'], [1.55, KP({ hx: 2.4, RH: [.2, .05, 1.15], cR: .9 }), 'io'],
  [1.9, KP({ hx: 2.4, lean: .5, hp: .3, RH: [.25, .0, 1.05], cR: .9 }), 'io'], [2.3, KP({ hx: 2.4, RH: [.12, .02, 1.25], cR: .9 }), 'io'], [3.36, KP({ hx: 2.4, RH: [.1, .0, 1.2], cR: .9, hp: -.05 })]]);
// Pip: stands on his cushion reading the diary (M-P), points one finger (j)
seg('PP', 25.77, [[0, KP({ LH: [.32, .07, 1.05], RH: [.32, -.07, 1.05], cL: .6, cR: .6, hp: .3 })], [12.8, KP({ LH: [.32, .07, 1.05], RH: [.32, -.07, 1.05], cL: .6, cR: .6, hp: .3 })]]);
seg('PP', 32.62, [[0, KP({ LH: [.32, .07, 1.05], cL: .6, RH: [.3, -.02, 1.08], cR: .2, ixR: 1, hp: .3 })], [.75, KP({ LH: [.32, .07, 1.05], cL: .6, RH: [.3, .06, 1.08], cR: .2, ixR: 1, hp: .3 }), 'io'], [1.5, KP({ LH: [.32, .07, 1.05], cL: .6, RH: [.3, -.02, 1.08], cR: .2, ixR: 1, hp: .3 }), 'io']]);
seg('PP', 34.13, [[0, KP({ LH: [.32, .07, 1.05], RH: [.32, -.07, 1.05], cL: .6, cR: .6, hp: .3 })], [.3, KP({ LH: [.32, .07, 1.05], RH: [.3, .1, 1.12], cL: .6, cR: .5, hp: .3 }), 'io'], [.6, KP({ LH: [.32, .07, 1.05], RH: [.32, -.07, 1.05], cL: .6, cR: .6, hp: .3 }), 'io'], [4.6, KP({ LH: [.32, .07, 1.05], RH: [.32, -.07, 1.05], cL: .6, cR: .6, hp: .3 })]]);
seg('PP', 38.81, [[0, SIT()], [32, SIT()]]);
seg('PP', 71.02, [[0, SIT()], [5.8, SIT()]]);
seg('PP', 76.83, [[0, KP({ RH: [.4, -.12, 1.35], cR: .1, ixR: 1, hp: -.05 })], [2.1, KP({ RH: [.4, -.12, 1.38], cR: .1, ixR: 1, hp: -.05 })]]);
// monks seated at dinner (lean in on P, freeze chopsticks up on i)
const DINNER = [[0, SIT()], [34.13, SIT()], [34.6, SIT({ lean: .3, hp: .15 }), 'io'], [38.8, SIT({ lean: .3, hp: .15 })], [38.81, SIT()], [71.02, SIT({ RH: [.3, -.1, 1.0], cR: .7 })], [75.14, SIT({ RH: [.3, -.1, 1.25], cR: .7, hp: -.05 })], [76.82, SIT({ RH: [.3, -.1, 1.25], cR: .7, hp: -.05 })], [DUR, SIT()]];
const dinnerSeg = (id, t0, t1) => seg(id, t0, DINNER.filter(k => k[0] >= t0 && k[0] < t1).map(k => [k[0] - t0, k[1], k[2]]).concat([[0, SIT()]]).sort((x, y) => x[0] - y[0]).filter((k, i, A) => i === 0 || k[0] > A[i - 1][0]));
for (const a of MX) seg(a.id, 0, DINNER);
for (const [t0, t1] of [[11.57, 14.16], [25.77, 42.1], [71.02, 78.93]]) { dinnerSeg('TF', t0, t1); if (t0 !== 25.77) dinnerSeg('ST', t0 === 11.57 ? 14.16 : t0, t1); }
dinnerSeg('ST', 25.77, 42.1); seg('PP', 11.57, [[0, SIT()], [2.6, SIT()]]);
seg('ST', 11.57, [[0, SIT({ RH: [.3, -.1, 1.1], cR: .7, hp: .05 })], [2.6, SIT({ RH: [.3, -.1, 1.1], cR: .7, hp: .05 })]]);
seg('ST', 42.1, [[0, KP()], [7.3, KP()]]);   // lying on his back (root rotated)
// Mori: pats Yuna's back (Q), the laundry (Y-a), humming (e)
seg('GM', 38.81, [[0, KP({ RH: [.35, -.1, 1.0], cR: .5 })], ...Array.from({ length: 5 }, (_, i) => [.2 + i * .3, KP({ RH: [.4, -.1, i % 2 ? .95 : 1.05], cR: .3, lean: .15 }), 'io'])]);
seg('GM', 55.69, [[0, KP({ RH: [.4, -.15, 1.35], LH: [.4, .15, 1.35], cR: .6, cL: .6 })], [1.1, KP({ RH: [.4, -.15, 1.4], LH: [.4, .15, 1.4], cR: .6, cL: .6 })]]);
seg('GM', 56.8, [[0, KP({ RH: [.35, -.25, .75], LH: [.35, .25, .75], cR: .6, cL: .6, lean: .3, hp: .3 })], [.6, KP({ RH: [.35, .05, .8], LH: [.35, -.05, .8], cR: .6, cL: .6, lean: .3, hp: .3 }), 'io'], [1.2, KP({ RH: [.35, -.25, .75], LH: [.35, .25, .75], cR: .6, cL: .6, lean: .3, hp: .3 }), 'io'], [2.0, KP({ lean: .1 }), 'io']]);
seg('GM', 58.81, [[0, KP()], [.3, KP({ RH: [.12, -.02, 1.08], cR: .2, ixR: 1, hp: -.05 }), 'back'], [1.0, KP({ RH: [.12, -.02, 1.08], cR: .2, ixR: 1, hp: -.05 })]]);
seg('GM', 65.08, [[0, KP({ RH: [.4, -.15, 1.35], LH: [.4, .15, 1.35], cR: .6, cL: .6 })], [1.85, KP({ RH: [.4, -.15, 1.4], LH: [.4, .15, 1.4], cR: .6, cL: .6 })]]);
// the abbot under the umbrella, pointing across (k)
seg('AB', 78.93, [[0, ABBOT_STAND({ RH: [.2, -.1, 1.15], cR: .8 })], [1.2, ABBOT_STAND({ RH: [.2, -.1, 1.15], cR: .8, LH: [.45, .2, 1.05], cL: .2, ixL: 1 }), 'io'], [3.3, ABBOT_STAND({ RH: [.2, -.1, 1.15], cR: .8, LH: [.45, .2, 1.05], cL: .2, ixL: 1 })]]);
for (const id in KEYS_) KEYS[id] = KEYS_[id].sort((a, b) => a[0] - b[0]);
for (const a of [YU, AB, GM, ...MONKS]) if (!KEYS[a.id] || !KEYS[a.id].length) KEYS[a.id] = [[0, a === AB ? ABBOT_STAND() : KP()]];
// Yuna kneeling at dinner (M-Q, h-j): seiza, the cup sip, the choke
const YS = yunaSeiza(), YSIP = yunaSeiza({ RH: [.3, -.04, .7], cR: .6, LH: [.28, .04, .5], cL: .5 });
const YKNEEL = [[0, YS], [38.81, YSIP], [39.5, Object.assign(yuDeep(YSIP), { lean: .35, hp: .3 }), 'snap'], [40.3, Object.assign(yuDeep(YSIP), { lean: .25, hp: .2 }), 'io'], [71.02, YS], [DUR, YS]];
// ---------------------------------------------------------------- blocking per shot (world placement; actors not in the shot go far away)
const placeA = (a, x, y, yaw, z = 0) => { HOME[a.id] = [V3(x / a.root.scale.x, y / a.root.scale.y, z / a.root.scale.z), yaw]; a.root.position.set(0, 0, 0); a.root.rotation.set(0, 0, 0); };
const placeKO = (x, y, yaw, z = 0) => { KR.root.position.set(x, y, z); KR.root.rotation.set(0, 0, 0); HOME.KR[1] = yaw; };
const placeY = (x, y, yaw, z = 0) => { YU.root.position.set(x, y, z); YU.root.rotation.set(0, 0, 0); HOME.YU = [V3(), yaw]; };
const placeGM = (x, y, yaw) => { HOME.GM = [V3(x / GM.s, y / GM.s, 0), yaw]; };
const OFF = a => placeA(a, 300, 300, 0);
const DIN_S = [[MX[0], 1.5], [STN, 2.5], [MX[5], 4.5], [TF, 5.5], [MX[1], 6.5]], DIN_N = [[MX[2], 1.5], [MX[3], 2.5], [PP, 5.2], [MX[4], 6.5], [MX[6], 3.2]];
function block(id, t) {
  for (const a of [...MONKS, AB]) OFF(a); placeKO(300, 300, 0); placeY(300, 300, 0); placeGM(300, 300, 0); CAT.root.position.set(300, 300, 0); YU.kneel = null;
  if (id === 'A') { placeY(15.4, -1.1, PI); placeKO(9.0, -1.2, 0); placeA(TF, 7.7, -.95, 0); }
  if (id === 'B') placeKO(9.6, -1.2, 0);
  if (id === 'C' || id === 'D') { placeY(5.95, 4.55, -PI / 2); placeKO(5.95, 3.72, PI / 2); placeGM(3.4, 4.5, -PI / 2); }
  if ('EMNOPQRhij'.includes(id)) { DIN_S.forEach(([a, x]) => placeA(a, x, 1.72, PI / 2)); DIN_N.forEach(([a, x]) => placeA(a, x, 3.08, -PI / 2)); placeKO(3.5, 1.66, PI / 2); YU.kneel = YKNEEL; placeY(4.2, 3.12, -PI / 2);
    if ('MNOP'.includes(id) || id === 'j') placeA(PP, 5.2, 3.08, -PI / 2, .09);
    if (id === 'Q') placeGM(4.55, 3.55, -PI / 2 - .5); }
  if ('FG'.includes(id)) placeKO(4.6, 1.0, 0);
  if (id === 'J') placeKO(6.5, -2.2, 0);
  if ('KL'.includes(id)) { placeKO(10.0, -2.1, PI / 2 - .3); placeA(TF, 7.0, -2.05, 0); }
  if (id === 'S' || id === 'T' || id === 'U') {   // two futons side by side along X; lying on their backs, heads toward -X
    placeKO(5.6, .55, 0, .16); KR.root.rotation.set(0, -PI / 2, 0);
    if (id === 'S') { placeY(5.55, 1.25, 0, .16); YU.root.rotation.set(0, -PI / 2, 0); } else { HOME.ST = [V3(), 0]; STN.root.position.set(5.75, 1.3, .2); STN.root.rotation.set(0, -PI / 2, 0); } }
  if (id === 'V') { placeKO(9.6, -1.2, 0); placeY(10.75, -1.2, PI); }
  if (id === 'W' || id === 'X') placeY(10.75, -1.2, PI);
  if ('YZabcde'.includes(id)) { placeKO(12.4, 6.2, 1.15); placeGM(16.5, 10.6, -PI / 2); if ('Yb'.includes(id)) placeY(14.0, 12.0 - (id === 'b' ? 1.12 : 0), -PI / 2); if ('cd'.includes(id)) placeY(12.95, 7.0, -PI + 1.15); }
  if (id === 'f') { placeKO(5.6, .55, 0, .16); KR.root.rotation.set(0, -PI / 2, 0); }
  if ('kl'.includes(id)) { placeA(AB, -1.6, 1.05, -.3); placeKO(-.6, -.32, 0); placeY(-.95, .42, 0); }
  if ('mnopqr'.includes(id)) { const dx = (id === 'm' ? 0 : 'no'.includes(id) ? 4 : 6.5); placeKO(2.2 + dx + .9, 0, 0); placeY(1.0 + dx + .9, 0, 0); }
  if ('st'.includes(id)) { placeKO(9.55, 0, 0); placeY(10.52, 0, PI); }
  if ('uvwxyzZz'.includes(id)) { placeKO(35.35, .6, PI); placeY(35.35, -.6, PI); CAT.root.position.set(35.4, 0, .54); CAT.root.rotation.z = PI; }
  if (id === 'w') placeY(35.35, -.6, PI);
}
// ---------------------------------------------------------------- cameras (+ per-shot moves: arc rad, slide m, crane m)
const MOVE = { A: { slide: 1.2 }, C: { arc: .2 }, D: { arc: .1 }, E: { arc: .12 }, F: { slide: .8 }, J: { crane: 1.0, slide: 2 }, K: { slide: .7 }, M: { arc: .2 }, O: { arc: .15 }, P: { slide: .8 }, Q: { arc: .2 },
  S: { arc: .3 }, V: { slide: .5 }, X: { arc: .12 }, Y: { slide: 1.0 }, Z: { arc: .2 }, b: { arc: .2 }, c: { arc: .15 }, e: { slide: .4 }, f: { arc: .15 }, h: { slide: .8 }, m: { slide: 1.5 }, p: { arc: .18 },
  r: { arc: .18 }, u: { slide: .5 }, v: { arc: .12 }, w: { slide: .4 }, x: { arc: .15 }, Zz: { arc: .15 } };
function moveCam(id, p, q, k) { const m = MOVE[id]; if (!m) return p; const e = eio(k) - .5, d = p.clone().sub(q), out = q.clone(); if (m.arc) d.applyAxisAngle(V3(0, 0, 1), m.arc * e); out.add(d);
  const side = V3(-d.y, d.x, 0).normalize(); if (m.slide) out.addScaledVector(side, m.slide * e); if (m.crane) out.z += m.crane * e; return out; }
const hd = a => a.o.head.getWorldPosition(V3()), kh = () => KR.ch.o.head.getWorldPosition(V3()), yh = () => YU.o.head.getWorldPosition(V3());
function camAt(id, t, u) {
  let p, q, lens;
  switch (id) {
    case 'A': p = V3(11.6, -7.2, 1.6); q = V3(11.6, -1.1, 1.15); lens = 26; break;
    case 'B': { const k = kh(); p = V3(k.x + .3, -4.3, 1.45); q = V3(k.x + .6, -1.2, 1.35); lens = 32; break; }
    case 'C': p = V3(3.3, 4.15, 1.5); q = V3(5.95, 4.1, 1.25); lens = 32; break;
    case 'D': p = V3(7.3, 4.6, 1.55); q = kh().add(V3(.2, .2, -.3)); lens = 32; break;
    case 'E': { const s = hd(STN); p = s.clone().add(V3(.25, 1.55, .05)); q = s.clone().add(V3(0, 0, -.12)); lens = 40; break; }
    case 'F': p = V3(1.2, .35, 1.45); q = V3(5.4, 1.0, .7); lens = 26; break;
    case 'G': p = V3(6.4, .2, 1.05); q = V3(5.3, 1.0, .35); lens = 30; break;
    case 'J': p = V3(9.0, -9.5, 2.4); q = V3(9.0, -2.0, .8); lens = 26; break;
    case 'K': case 'L': p = V3(9.4, 1.2, 1.45); q = V3(9.6, -2.1, 1.15); lens = 30; break;
    case 'M': p = V3(6.9, .5, 1.75); q = V3(4.8, 2.9, 1.0); lens = 26; break;
    case 'N': { const n = NOTEB.position.clone(); p = n.clone().add(V3(0, -.5, .12)); q = n; lens = 40; break; }
    case 'O': { const pp = hd(PP); p = pp.clone().add(V3(-.2, -1.05, .02)); q = pp.clone().add(V3(0, 0, -.12)); lens = 36; break; }
    case 'P': p = V3(1.8, 4.3, 1.55); q = V3(4.2, 2.4, .85); lens = 28; break;
    case 'Q': { const y = yh(); p = V3(4.15, 1.0, 1.85); q = y.clone().add(V3(.15, 0, -.2)); lens = 34; break; }
    case 'R': { const k = kh(), up = eio((t - 40.9) / 1.0); p = k.clone().add(V3(.1, 1.9, .2)); q = k.clone().add(V3(0, 0, lerp(-.15, 1.2, up))); lens = 32; break; }
    case 'S': case 'T': p = V3(4.15, .9, 2.3); q = V3(4.3, .9, .1); lens = 30; break;
    case 'U': { const s = hd(STN), up = eio((t - 46.2) / 2.6); p = s.clone().add(V3(.3, 0, .95)); q = s.clone().add(V3(lerp(.03, -.08, up), 0, 0)); lens = 40; break; }
    case 'V': p = V3(10.2, -4.6, 1.45); q = V3(10.2, -1.2, 1.2); lens = 32; break;
    case 'W': p = V3(9.9, -5.6, 1.25); q = V3(9.7, -1.2, 1.1); lens = 35; break;
    case 'X': { const y = yh(); p = y.clone().add(V3(-1.25, -.45, 0)); q = y.clone().add(V3(0, 0, -.15)); lens = 40; break; }
    case 'Y': p = V3(11.0, 2.0, 1.8); q = V3(14.2, 10.2, 1.1); lens = 26; break;
    case 'Z': p = V3(16.4, 8.7, 1.4); q = V3(16.5, 10.2, .85); lens = 32; break;
    case 'a': { const g2 = hd(GM); p = g2.clone().add(V3(.05, -1.05, .05)); q = g2.clone().add(V3(0, 0, -.12)); lens = 38; break; }
    case 'b': { const y = yh(); p = y.clone().add(V3(-1.0, -1.6, .05)); q = y.clone().add(V3(0, 0, -.2)); lens = 32; break; }
    case 'c': { const k = kh(); p = k.clone().add(V3(-.35, 1.2, .0)); q = k.clone().add(V3(0, 0, -.2)); lens = 36; break; }
    case 'd': p = V3(12.2, 4.3, 1.45); q = V3(12.7, 6.6, 1.15); lens = 30; break;
    case 'e': p = V3(12.0, 4.0, 1.2); q = V3(12.4, 6.2, .6); lens = 30; break;
    case 'f': { const k = kh(); p = k.clone().add(V3(.55, .95, .85)); q = k.clone().add(V3(.3, 0, -.05)); lens = 34; break; }
    case 'h': p = V3(7.1, .55, 1.85); q = V3(4.3, 2.9, .85); lens = 28; break;
    case 'i': p = V3(.2, 2.4, 1.35); q = V3(4.5, 2.4, .8); lens = 26; break;
    case 'j': { const pp = hd(PP); p = pp.clone().add(V3(.25, 1.0, .1)); q = kh().lerp(pp, .35).add(V3(0, 0, -.1)); lens = 32; break; }
    case 'k': { const k2 = eio((t - 80.0) / 2.2); p = V3(-9, -14, 6).lerp(V3(-4.2, -3.4, 2.2), k2); q = V3(12, 0, -1).lerp(V3(-.4, .3, .9), k2); lens = lerp(22, 28, k2); break; }
    case 'l': { const y = yh(); p = y.clone().add(V3(1.3, .35, -.25)); q = y.clone().add(V3(0, 0, -.35)); lens = 36; break; }
    case 'm': case 'n': case 'o': p = V3(4.5, -8.5, 1.2); q = V3(5.5, 0, .2); lens = 26; break;
    case 'p': case 'q': { const y = yh(); p = y.clone().add(V3(.95, -.85, .05)); q = y.clone().add(V3(0, 0, -.15)); lens = 36; break; }
    case 'r': { const k = kh(); p = k.clone().add(V3(.95, .8, .05)); q = k.clone().add(V3(0, 0, -.15)); lens = 36; break; }
    case 's': { const dz = RB.deck(10, t).z; p = V3(9.9, -3.4, dz - .5); q = V3(10.05, 0, dz - .75); lens = 30; break; }
    case 't': { const w0 = KR.ch.o.glR.getWorldPosition(V3()); p = w0.clone().add(V3(.2, -.8, -.12)); q = w0.clone().add(V3(0, 0, -.08)); lens = 45; break; }   // the grip, beside the gap
    case 'u': p = V3(32.4, -.3, 1.05); q = V3(35.3, 0, .75); lens = 30; break;
    case 'v': { const y = yh(); p = y.clone().add(V3(-1.15, -.4, .05)); q = y.clone().add(V3(0, 0, -.15)); lens = 36; break; }
    case 'w': p = V3(32.4, -1.6, 1.25); q = V3(34.6, -.3, .95); lens = 30; break;
    case 'x': { const k = kh(); p = k.clone().add(V3(-1.15, .35, .05)); q = k.clone().add(V3(0, 0, -.12)); lens = 36; break; }
    case 'y': { const w0 = KR.ch.o.glR.getWorldPosition(V3()); p = w0.clone().add(V3(-.3, .15, .35)); q = w0; lens = 45; break; }
    case 'z': p = V3(33.2, -2.6, 2.3); q = RB.anchors.stepsMtn.clone().add(V3(0, 0, -20)); lens = 28; break;
    case 'Zz': { const k = kh(); p = k.clone().add(V3(-1.35, -.6, -.05)); q = k.clone().add(V3(0, -.3, -.3)); lens = 34; break; }
    default: p = V3(0, -5, 2); q = V3(0, 0, 1); lens = 30;
  }
  return [p, q, lens];
}
// ---------------------------------------------------------------- 2D helpers
const chalk = (text, wpos, age, size = 34) => { const s = S2(wpos); if (s[2] > 1) return; ST.chalkWrite(text, s[0], s[1], size * PXS, sat(age / .3), { seed: text.length }); };
const headPx = hh => { const c = S2(hh.getWorldPosition(V3())), tp = S2(hh.getWorldPosition(V3()).add(V3(0, 0, R_HEAD))); return { c, r: Math.hypot(tp[0] - c[0], tp[1] - c[1]) / 100 }; };
const kFront = () => { const hh = KR.ch.o.head, c = hh.getWorldPosition(V3()); return hh.localToWorld(proj(0, 0, 0).clone()).sub(c).dot(cam.position.clone().sub(c)) > 0; };
function kBlush(k) { if (!KR.root.visible || !kFront()) return; const hh = KR.ch.o.head, P0 = headPx(hh); if (P0.c[2] > 1) return; ST.blushGlow(S2(hh.localToWorld(proj(.105, -.055, .01).clone())), S2(hh.localToWorld(proj(-.105, -.055, .01).clone())), 26 * P0.r, k); }
function tagOver(hh, text, spin = 0, t = 0) { const p0 = hh.getWorldPosition(V3()).add(V3(0, 0, R_HEAD + .22)), tg = S2(p0), tr = S2(p0.clone().add(V3(0, .17, 0))); if (tg[2] < 1) ST.pillTag(tg[0], tg[1], Math.max(.35, Math.abs(tr[0] - tg[0]) * 2 / (220 * PXS)), text, spin, t); }
function letterPlate(t, side) {   // H / I: the letter in his hands, full frame
  g.save(); g.fillStyle = '#2a241c'; g.fillRect(0, 0, w, h); const cx = w / 2, cy = h * .52, pw = w * .56, ph = h * .62, shake = 2 * PXS * Math.sin(t * 47);
  const k = side === 'front' ? eo((t - 16.61) / .35) : 1, flip = side === 'back' ? Math.abs(Math.cos(sat((t - 18.81) / .25) * PI)) : 1, light = side === 'back' && t > 19.1 ? sat((t - 19.1) / .2) : 0;
  g.translate(cx + shake, cy); g.scale(flip, 1); const gr = g.createLinearGradient(0, -ph / 2, 0, ph / 2); gr.addColorStop(0, '#fbf6ea'); gr.addColorStop(1, '#efe6d2'); g.fillStyle = gr; g.fillRect(-pw / 2, -ph / 2 * k, pw, ph * k);
  g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 2 * PXS; g.beginPath(); g.moveTo(-pw / 2, 0); g.lineTo(pw / 2, 0); g.stroke();
  if (side === 'front' && k > .9) { g.fillStyle = '#3a2a5a'; g.font = `italic 600 ${44 * PXS}px "DejaVu Serif", Georgia, serif`; g.textAlign = 'center'; g.fillText('I have loved you', 0, -30 * PXS); g.fillText('for a long time.', 0, 30 * PXS); }
  if (light) { const lg = g.createRadialGradient(0, 0, 0, 0, 0, pw * .7); lg.addColorStop(0, `rgba(255,250,220,${.8 * light})`); lg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = lg; g.fillRect(-pw, -ph, pw * 2, ph * 2); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  for (const sd of [-1, 1]) { g.fillStyle = '#121014'; g.strokeStyle = '#2a2630'; g.lineWidth = 3 * PXS; g.beginPath(); g.roundRect(cx + sd * pw / 2 * flip - 28 * PXS + shake, cy - 40 * PXS + sd * 10 * PXS, 56 * PXS, 110 * PXS, 26 * PXS); g.fill(); g.stroke(); }
  g.restore(); }
function phonePlate(t) {   // g: the chat screen
  g.save(); g.fillStyle = '#0c0e14'; g.fillRect(0, 0, w, h); const pw = 360 * PXS, ph = 640 * PXS, x0 = w / 2 - pw / 2, y0 = h / 2 - ph / 2 + 40 * PXS;
  g.fillStyle = '#1a1c24'; g.beginPath(); g.roundRect(x0 - 14 * PXS, y0 - 14 * PXS, pw + 28 * PXS, ph + 28 * PXS, 40 * PXS); g.fill(); g.fillStyle = '#f4f4f8'; g.fillRect(x0, y0, pw, ph);
  g.fillStyle = '#e8e2f4'; g.fillRect(x0, y0, pw, 70 * PXS); g.fillStyle = '#1a1210'; g.font = `700 ${30 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'center'; g.fillText('YUNA', w / 2, y0 + 46 * PXS);
  g.fillStyle = '#7a5cc8'; g.beginPath(); g.roundRect(x0 + pw - 250 * PXS, y0 + 110 * PXS, 230 * PXS, 60 * PXS, 24 * PXS); g.fill(); g.fillStyle = '#fff'; g.font = `600 ${22 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'left';
  g.fillText('▶  ▂▃▅▃▂▅▇▅▃  0:04', x0 + pw - 238 * PXS, y0 + 148 * PXS); const tk = t > 70.1 ? '#3a8af0' : '#9a9aa8'; g.fillStyle = tk; g.font = `700 ${20 * PXS}px "DejaVu Sans", Arial`; g.fillText('✓✓', x0 + pw - 70 * PXS, y0 + 196 * PXS);
  g.fillStyle = '#dcdce4'; g.fillRect(x0, y0 + ph - 200 * PXS, pw, 2 * PXS); g.fillStyle = '#5a5a68'; g.font = `600 ${22 * PXS}px "DejaVu Sans", Arial`; g.fillText('YUNA', x0 + 30 * PXS, y0 + ph - 150 * PXS); g.fillText('GRANDPA', x0 + 30 * PXS, y0 + ph - 95 * PXS);
  g.strokeStyle = '#d83a3a'; g.lineWidth = 4 * PXS; g.beginPath(); g.ellipse(x0 + 95 * PXS, y0 + ph - 102 * PXS, 90 * PXS, 26 * PXS, 0, 0, 7); g.stroke(); g.restore(); }
function blueprint(id, t) {   // m / n / o: white outline figures over the dimmed storm (generic, no likeness)
  g.save(); g.fillStyle = 'rgba(10,30,70,.45)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(235,245,255,.92)'; g.fillStyle = 'rgba(235,245,255,.92)'; g.lineWidth = 3 * PXS; g.lineCap = 'round';
  const man = (x, y, s, ring) => { g.beginPath(); g.arc(x, y - 52 * s, 11 * s, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 40 * s); g.lineTo(x, y - 12 * s); g.moveTo(x, y - 12 * s); g.lineTo(x - 8 * s, y + 10 * s); g.moveTo(x, y - 12 * s); g.lineTo(x + 8 * s, y + 10 * s); g.moveTo(x, y - 32 * s); g.lineTo(x - 12 * s, y - 18 * s); g.moveTo(x, y - 32 * s); g.lineTo(x + 12 * s, y - 20 * s); g.stroke();
    if (ring) { g.strokeRect(x + 12 * s, y - 30 * s, 8 * s, 14 * s); for (let k = 1; k <= 2; k++) { g.beginPath(); g.arc(x + 16 * s, y - 23 * s, (8 + k * 7) * s * (1 + .2 * Math.sin(t * 20)), -.8, .8); g.stroke(); } } };
  const bridgeLine = (x0, x1, y, sagPx, swayK) => { g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, x = lerp(x0, x1, u), yy = y + sagPx * 4 * u * (1 - u) + swayK * Math.sin(t * 3) * 4 * u * (1 - u); i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); };
  const sw = Math.sin(t * 2.2) * 10 * PXS;
  if (id === 'm') { const y = h * .55; bridgeLine(w * .1, w * .9, y, 60 * PXS, 8 * PXS); bridgeLine(w * .1, w * .9, y - 50 * PXS, 50 * PXS, 8 * PXS);
    const k = sat((t - 84.2) / 3); const mx = lerp(w * .2, w * .62, Math.min(1, k * 3) ), mid = w / 2 + sw; man(mid - 30 * PXS, y + 55 * PXS, 1.3 * PXS, false); g.strokeRect(mid - 20 * PXS, y + 8 * PXS, 14 * PXS, 18 * PXS);   // the woman with the clipboard
    for (let i = 0; i < 3; i++) if (k > i * .3) { man(mid + 40 * PXS + i * 60 * PXS, y + 58 * PXS, 1.3 * PXS, false); g.fillRect(mid + 14 * PXS + i * 30 * PXS * eo((k - i * .3) * 3), y + 10 * PXS, 8 * PXS, 6 * PXS); } void mx;
    g.font = `700 ${60 * PXS}px "DejaVu Sans Mono", monospace`; g.textAlign = 'left'; g.fillText('1974', w * .06, h * .16); }
  if (id === 'n' || id === 'o') { const y = h * .42; bridgeLine(w * .08, w * .92, y, 60 * PXS, 10 * PXS); for (let i = 0; i < 8; i++) man(w * .16 + i * w * .095, y + 60 * PXS + 4 * PXS * Math.sin(t * 3 + i), 1.1 * PXS, i % 2 === 0 && t > 88.5);
    g.font = `900 ${90 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'center'; if (t > 88.6) g.fillText('½', w * .88, h * .2);
    if (id === 'o') { const y2 = h * .82; g.beginPath(); g.moveTo(w * .08, y2); g.lineTo(w * .92, y2); g.stroke(); g.strokeRect(w * .08, y2, w * .84, 14 * PXS); for (let i = 0; i < 8; i++) man(w * .16 + i * w * .095, y2 - 4 * PXS, 1.0 * PXS, i === 3 && t > 90.3);
      if (t > 90.6) g.fillText('⅛', w * .88, h * .66); } }
  g.restore(); }
function stickerFact(age) { if (age < 0) return; const k = backE(age / .2); g.save(); g.translate(w * .5, h * .5); g.rotate(-.09); g.scale(k, k); const sw = 560 * PXS, sh = 150 * PXS;
  g.fillStyle = '#ff8ac0'; g.strokeStyle = '#ffffff'; g.lineWidth = 8 * PXS; g.beginPath(); g.roundRect(-sw / 2, -sh / 2, sw, sh, 22 * PXS); g.fill(); g.stroke(); const r = rng(9);
  for (let i = 0; i < 22; i++) ST.star((r() - .5) * sw * .95, (r() - .5) * sh * .9, (5 + r() * 7) * PXS, 'rgba(255,255,255,.55)');
  g.fillStyle = '#2a0a1a'; g.font = `900 ${50 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HALF CALLED · 1 IN 8', 0, 4 * PXS); g.restore();
  g.save(); g.fillStyle = 'rgba(255,255,255,.75)'; g.font = `${16 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'left'; g.fillText('bridge study, 1974 (high bridge vs low bridge)', 24 * PXS, h - 22 * PXS); g.restore(); }
const backE = (u, c = 1.9) => { u = sat(u); return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
function pulseLine(cx, cy, t, k, mode) {   // blueprint heartbeat beside a head: k = speed; mode 'heart' loops into a heart and pops, 'scribble' climbs off the frame
  g.save(); g.strokeStyle = 'rgba(235,245,255,.95)'; g.lineWidth = 3.5 * PXS; g.lineJoin = 'round'; g.beginPath(); const L = 260 * PXS;
  for (let i = 0; i <= 80; i++) { const u = i / 80, x = cx + u * L, ph = (u * 6 + t * k) % 1, spike = ph < .08 ? -60 * PXS * Math.sin(ph / .08 * PI) : ph < .14 ? 30 * PXS * Math.sin((ph - .08) / .06 * PI) : 0;
    let y = cy + spike; if (mode === 'scribble') y = cy - u * 420 * PXS + 40 * PXS * Math.sin(u * 60 + t * 30); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (mode === 'heart') { const a = sat((t - 94.6) / .4), x = cx + L + 30 * PXS, y = cy - 20 * PXS, s = 26 * PXS * (1 + a * .6); if (a < 1) { g.fillStyle = `rgba(255,120,170,${1 - a * .7})`; g.beginPath(); g.moveTo(x, y + s * .6); g.bezierCurveTo(x - s * 1.4, y - s * .3, x - s * .5, y - s * 1.3, x, y - s * .4); g.bezierCurveTo(x + s * .5, y - s * 1.3, x + s * 1.4, y - s * .3, x, y + s * .6); g.fill(); } else ST.star(x, y, 30 * PXS, '#ffffff', 10 * PXS); }
  g.restore(); }
function crack(cx, cy, s, age) { if (age < 0) return; g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3 * PXS; const r = rng(5); const n = Math.min(1, age / .15); g.beginPath(); let x = cx - 80 * s, y = cy - 30 * s; g.moveTo(x, y);
  for (let i = 0; i < 9 * n; i++) { x += 18 * s; y += (r() - .5) * 30 * s; g.lineTo(x, y); } g.stroke(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, w, h); g.restore(); }
function ghostRunners(t, k) { g.save(); for (let i = 0; i < 6; i++) { const x = w * (.15 + .14 * i) + ((t * 120 + i * 80) % (w * .14)), y = h * .62, s = (1 - i * .08) * PXS; g.strokeStyle = `rgba(220,210,255,${(.18 + .1 * (i % 2)) * k})`; g.lineWidth = 3 * s;
  g.beginPath(); g.arc(x, y - 90 * s, 20 * s, 0, 7); g.moveTo(x, y - 70 * s); g.lineTo(x - 8 * s, y - 20 * s); g.lineTo(x - 30 * s, y + 20 * s); g.moveTo(x - 8 * s, y - 20 * s); g.lineTo(x + 18 * s, y + 18 * s); g.moveTo(x - 4 * s, y - 55 * s); g.lineTo(x + 26 * s, y - 40 * s); g.moveTo(x - 4 * s, y - 55 * s); g.lineTo(x - 30 * s, y - 68 * s); g.stroke(); } g.restore(); }
function purpleGrade(k) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(178,150,230,${.55 * k})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; g.restore(); }
function pinkDream(t) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,170,205,.25)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  const v = g.createRadialGradient(w / 2, h / 2, h * .28, w / 2, h / 2, w * .62); v.addColorStop(0, 'rgba(255,190,220,0)'); v.addColorStop(1, 'rgba(255,150,200,.85)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
  const r = rng(77); for (let i = 0; i < 40; i++) { const x = ((r() * w + t * 40 * (r() + .5)) % w), y = ((r() * h + t * 70 * (r() + .4)) % h); g.fillStyle = 'rgba(255,220,235,.9)'; g.beginPath(); g.ellipse(x, y, 7 * PXS, 4 * PXS, t + i, 0, 7); g.fill(); }
  // the frame edge ripples like water (it is a dream)
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 10 * PXS; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, x = u * w, y = 14 * PXS + 6 * PXS * Math.sin(u * 20 + t * 5); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
// ---------------------------------------------------------------- frame
window.renderFrame = t => {
  cache.clear();
  const S = shotAt(t), id = S.id, u = t - S.t0, frac = sat(u / Math.max(.01, S.t1 - S.t0)); SHOT = S;
  const set = SETS[S.set] || null; for (const s of [TG, TD, TC, RB]) s.show(s === set);
  if (set) { set.env(); if (set === TG) { TG.door(1, 1); TG.crow('roof', t); } set.live(t); }
  if (set === RB && id === 's') RB.snap(31, T_SNAP); else if (set === RB) RB.snap(-1, 1e9);
  if (id === 'z') scene.fog = new THREE.FogExp2(hex('#3a4252'), .0012);
  if (set === TC && (id === 'f')) { scene.background = hex('#0a0c14'); scene.fog = new THREE.Fog(hex('#0a0c14'), 3, 14); }
  block(id, t);
  // visibility
  for (const a of [...MONKS, AB]) a.root.visible = HOME[a.id][0].x * a.root.scale.x < 200;
  KR.show(KR.root.position.x < 200 && !(id === 'L' && t > 25.5)); YU.root.visible = YU.root.position.x < 200; GM.root.visible = HOME.GM[0].x * GM.s < 200; CAT.root.visible = CAT.root.position.x < 200;
  if (S.set === 'plate') { KR.show(false); YU.root.visible = false; }
  for (const a of MONKS) { a.seated = 'EMNOPQRhij'.includes(id) && !(a === PP && 'MNOPj'.includes(id)); a.eyes = 'open'; a.mouth = null; a.hops = []; a.gaze = [0, 0]; }
  PP.mouth = openOf(LP.stateAt(t)) ? 'o' : null; PP.teeth = PP.mouth === 'o' || id === 'O'; if ('MOP'.includes(id)) PP.eyes = 'wide';
  TF.mouth = openOf(LT.stateAt(t)) ? 'o' : 'smile'; TF.showCracker = 'AK'.includes(id) || 'EMNOPQRhij'.includes(id);
  if (id === 'i') MONKS.forEach(a => { a.eyes = 'wide'; a.mouth = 'o'; });
  STN.brows = id === 'E' ? [[.012 * eo((t - 12.6) / .4), .05], [.012 * eo((t - 12.6) / .4), .05]] : id === 'U' ? [[.075 * eio((t - 46.2) / 2.6), .25 * eio((t - 46.2) / 2.6)], [0, 0]] : [[0, 0], [0, 0]];
  STN.mouth = 'line';
  { const yf = yunaFace(t); YU.face = yf.f; YU.live = yf.live; }
  AB.eyes = 'calm'; AB.writing = 0; AB.scroll = true; AB.mouth = null;
  // pose everyone
  SceneCollision.beat = id === 's' || id === 't' ? { disableSeparation: true, allowCollisionPairs: [['KR.handR', 'YU.handL']], grapple: [['KR', 'YU']] } : { disableSeparation: true };
  kStone(id === 'L' && t > 25.2);   // turns to grey stone, then blows away as dust
  if (KR.root.visible) KR.draw(t);
  yunaRobe('Yabcde'.includes(id)); if (YU.root.visible) tkPose(YU, t); placeSleeves();
  if (id === 's' || id === 't') { const dz0 = RB.deck(YU.root.position.x, t).z, k = id === 't' ? 1 : eo((t - T_SNAP) / .25) * (t > T_SNAP ? 1 : 0); YU.root.position.z = dz0 - 1.8 * k + (t > T_CATCH ? .05 * Math.sin((t - T_CATCH) * 14) * Math.exp(-(t - T_CATCH) * 3) : 0); }   // she drops through the gap and hangs from his hand
  if (GM.root.visible) GM.poseVisual(rig('GM', t), t);
  for (const a of [...MONKS, AB]) if (a.root.visible) tkPose(a, t);
  tofuProps417(TF); stoneBrows417(STN); pipTeeth417(PP);
  // on the bridge the root rides the sagging deck
  if (set === RB && !'uvwxyzZz'.includes(id)) { for (const [o, isK] of [[KR.root, 1], [YU.root, 0]]) { if (o.position.x > 200) continue; const dz = RB.deck(o.position.x + (isK ? 0 : 0), t); if (!(id === 's' && !isK) && !(id === 't' && !isK)) { o.position.z = dz.z; o.position.y += dz.y; } } }
  if ((id === 's' && t > T_CATCH) || id === 't') { KR.root.updateMatrixWorld(true); KR.draw(t); YU.root.updateMatrixWorld(true); const dk = KR.ch.o.glR.getWorldPosition(V3()).sub(YU.o.glR.getWorldPosition(V3())).add(V3(0, 0, -.06)); YU.root.position.add(dk); YU.root.updateMatrixWorld(true); }   // the catch: her wrist in his hand
  if (CAT.root.visible) CAT.update(t, { look: 'uvwxyzZz'.includes(id) ? (id === 'Zz' ? cam.position.clone() : yh()) : null });
  // props
  KBROOM.visible = 'FJY'.includes(id) || id === 'b' || id === 'c'; if (KBROOM.visible) { const hd0 = KR.ch.o.glR.getWorldPosition(V3()); KBROOM.position.copy(hd0); KBROOM.rotation.set(0, id === 'c' ? 0 : .5, 0); if (KBROOM.position.z > .6) KBROOM.position.z -= .5; }
  TRAY.visible = id === 'C' || id === 'D'; if (TRAY.visible) { const l = KR.ch.o.glL.getWorldPosition(V3()), r = KR.ch.o.glR.getWorldPosition(V3()); TRAY.position.copy(l).lerp(r, .5).add(V3(.04, 0, .04)); TRAY.rotation.set(0, 0, PI / 2);
    TRAY.bowl.visible = TRAY.rice.visible = id === 'D' || t > 4.75; if (id === 'D' && t > T_RICE) { TRAY.bowl.position.z = .05 + .08 * eo((t - T_RICE) / .3); TRAY.rice.position.z = .075 + .08 * eo((t - T_RICE) / .3); } else { TRAY.bowl.position.z = .05; TRAY.rice.position.z = .075; } }
  LETTER.visible = 'FGK'.includes(id); if (LETTER.visible) { if (id === 'F' || (id === 'G' && t < 16.2)) { LETTER.position.set(5.55, 1.0, .006); LETTER.rotation.set(0, 0, .3); }
    else if (id === 'G') { LETTER.position.copy(KR.ch.o.glR.getWorldPosition(V3())).add(V3(.04, 0, .0)); LETTER.rotation.set(.3, 0, .3); }
    else { const a = t < 23.1 ? KR.ch.o.glL.getWorldPosition(V3()).add(V3(.06, 0, .02)) : TF.o.glR.getWorldPosition(V3()); LETTER.position.copy(a); LETTER.rotation.set(1.2, 0, 0); if (t > 24.3) LETTER.visible = false; } }
  NOTEB.visible = 'MNOPj'.includes(id) && PP.root.visible; if (NOTEB.visible) { const l = PP.o.glL ? PP.o.glL.getWorldPosition(V3()) : V3(), r = PP.o.glR ? PP.o.glR.getWorldPosition(V3()) : l; NOTEB.position.copy(l).lerp(r, .5).add(V3(.0, -.02, .06)); NOTEB.rotation.set(1.1, 0, 0); }
  CUP.visible = 'MNOPQ'.includes(id) || 'hij'.includes(id); if (CUP.visible) { const r = YU.o.glR.getWorldPosition(V3()); CUP.position.copy(id === 'Q' ? r : V3(4.3, 2.75, .41)); }
  PHONE.visible = 'fhj'.includes(id); PGLOW.intensity = 0; if (id === 'f') { const l = KR.ch.o.glL.getWorldPosition(V3()); PHONE.position.copy(l).add(V3(0, 0, .06)); PHONE.rotation.set(0, 0, 0); PGLOW.position.copy(PHONE.position).add(V3(0, 0, .25)); PGLOW.intensity = 2.5; }
  if (id === 'h' || id === 'j') { PHONE.position.set(4.35, 2.68, .385); PHONE.rotation.set(0, 0, .3); PGLOW.position.set(4.35, 2.68, .6); PGLOW.intensity = id === 'h' ? 1.4 : 0; }
  BLANKET.visible = 'f'.includes(id) || 'TU'.includes(id); FUTON.forEach(f => f.visible = 'STUf'.includes(id)); PILLOW.forEach(p => p.visible = 'STUf'.includes(id));
  if (FUTON[0].visible) { FUTON[0].position.set(4.9, .55, .04); FUTON[1].position.set(4.9, 1.28, .04); PILLOW[0].position.set(3.85, .55, .12); PILLOW[1].position.set(3.85, 1.28, .12); FUTON[1].visible = id !== 'f';
    BLANKET.position.set(5.25, .55, .25); BLANKET.scale.set(1, 1, 1); if (id !== 'f') { BLANKET.position.set(5.3, .9, .28); BLANKET.scale.set(1, 1.7, 1); } }
  UMB.visible = 'kl'.includes(id); if (UMB.visible) { const r = AB.o.glR.getWorldPosition(V3()); UMB.position.copy(r).add(V3(0, 0, .45)); }
  BASKET.visible = 'kl'.includes(id); if (BASKET.visible) { const lp = KR.ch.o.chest ? KR.ch.o.head.getWorldPosition(V3()).add(V3(-.28, 0, -.45)) : V3(); BASKET.position.copy(lp); }
  LBASK.forEach((b, i) => { b.visible = 'YZabcde'.includes(id); b.position.set(16.2 + i * .6, 10.05, .11); }); FOLD.apron.visible = FOLD.robe.visible = 'YZa'.includes(id);
  if (FOLD.apron.visible) { const sw = id === 'Z' ? eo((t - 57.2) / .6) : id === 'a' ? 1 : 0; FOLD.apron.position.set(lerp(16.2, 16.8, sw), 10.05, .24 + .25 * Math.sin(PI * sw)); FOLD.robe.position.set(lerp(16.8, 16.2, sw), 10.05, .25 + .25 * Math.sin(PI * sw)); }
  RICE.visible = id === 'i'; if (RICE.visible) { const m = hd(TF).add(V3(.12, 0, -.09)); RICE.position.copy(m).add(V3(0, 0, -Math.min(.5, 4.9 * (t - 75.6) ** 2 * (t > 75.6 ? 1 : 0)))); }
  LEAF.visible = id === 'W'; if (LEAF.visible) { const k = sat((t - 52.6) / 1.5); LEAF.position.set(lerp(8.4, 11.6, k), -.9, .06 + .05 * Math.abs(Math.sin(k * 12))); LEAF.rotation.set(k * 14, 0, k * 6); }
  PILLAR.visible = pillarBase.visible = id === 'B';
  // camera
  let [p, q, lens] = camAt(id, t, u); p = moveCam(id, p, q, frac);
  if (id === 'B' && win(t, T_BONK, T_BONK + .25)) { const a = t - T_BONK, k = Math.exp(-a * 12); p = p.clone().add(V3(0, Math.sin(a * 90) * .02 * k, Math.sin(a * 70) * .015 * k)); }
  if (id === 's' && win(t, T_CATCH, T_CATCH + .3)) { const a = t - T_CATCH, k = Math.exp(-a * 10); p = p.clone().add(V3(0, 0, Math.sin(a * 80) * .03 * k)); }
  if (globalThis.DBGT && Math.abs(t - globalThis.DBGT) < .02) console.log('DBG', id, 'kR', KR.ch.o.glR.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'yR', YU.o.glR.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'yL', YU.o.glL.getWorldPosition(V3()).toArray().map(v => v.toFixed(2)).join(','), 'kh', kh().toArray().map(v => v.toFixed(2)).join(','), 'deck', RB.deck(10, t).z.toFixed(2));
  cam.near = set === RB ? .05 : .03; cam.far = set === RB ? 2500 : 300; look(p, q, lens);
  if (set === RB) RB.rainAt(p.clone().lerp(q, .3));
  // focus on the nearest face in frame (back-only blur in compose417dof)
  let dof = null; if (S.set !== 'plate') { let fd = 1e9; for (const hh of [KR.root.visible ? kh() : null, YU.root.visible ? yh() : null, ...[...MONKS, AB].filter(a => a.root.visible).map(hd), GM.root.visible ? hd(GM) : null].filter(Boolean)) { const pr = hh.clone().project(cam); if (pr.z < 1 && Math.abs(pr.x) < 1 && Math.abs(pr.y) < 1) fd = Math.min(fd, cam.position.distanceTo(hh)); }
    if (fd < 1e8) dof = { focus: Math.max(.2, fd - R_HEAD * .8), aperture: lens > 38 ? .04 : .025 }; if ('NltyU'.includes(id)) dof = null; }
  grade(t, 0, dof);
  // ---------------------------------------------------------------- 2D layer
  const KH = KR.ch.o.head;
  if (id === 'A') { if (KR.root.visible) { chalk('BROTHER SHAMELESS', kh().add(V3(0, 0, .75)), t - .3, 26); tagOver(KH, 'VOW · DAY 0', 0, t); } }
  if (id === 'B') { if (t > T_BONK) { const s = S2(kh()); if (t < T_BONK + .1) FX.impactFrame(s[0], s[1], true, Math.floor(t * 15)); ST.sweatDrop(s[0] + 40 * PXS, s[1] - 50 * PXS, 1.0, t - T_BONK, 30 * PXS); for (let i = 0; i < 3; i++) ST.star(s[0] + 60 * PXS * Math.cos(t * 6 + i * 2.1), s[1] - 70 * PXS + 18 * PXS * Math.sin(t * 6 + i * 2.1), 12 * PXS, '#ffe060', 6 * PXS); } }
  if (id === 'D') { const red = sat((t - 6.84) / 4.2); kBlush(.3 + 1.0 * red); if (KR.root.visible && kFront()) { const P0 = headPx(KH); ST.sweatDrop(P0.c[0] + 70 * P0.r, P0.c[1] - 60 * P0.r, .9 * P0.r, t - 7.5, 30 * PXS); } tagOver(KH, t > T_LOVE + .3 ? 'VOW · DAY 0' : 'VOW · DAY 1', win(t, T_LOVE, T_LOVE + .6) ? (t - T_LOVE) / .6 : 0, t); }
  if (id === 'F') chalk('DAY 74', V3(6.6, 1.95, 1.75), t - 14.3, 50);
  if (id === 'H') { letterPlate(t, 'front'); ST.pinkSparkles(t - 16.61, .55); }
  if (id === 'I') letterPlate(t, 'back');
  if (id === 'J') { ST.pinkSparkles(t - 19.45, .45); g.save(); g.fillStyle = `rgba(255,${200 - 60 * frac},${120 - 40 * frac},${.18 + .12 * Math.sin(frac * PI)})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, w, h); g.restore(); }
  if (id === 'L' && t > 25.45) { const b = S2(V3(10.0, -2.1, 0)), tp = S2(V3(10.0, -2.1, 1.75)); ST.dustGhost(b[0], b[1], Math.abs(b[1] - tp[1]), t - 25.45, sat((t - 25.5) / .27), { wind: 1 }); }
  if (id === 'R' && t > 40.75) { const m = S2(kh().add(V3(.12, 0, -.08))), top = S2(kh().add(V3(0, 0, 1.4))); ST.soulOut([[m[0], m[1]], [m[0] + 30 * PXS, (m[1] + top[1]) / 2], [top[0], top[1]]], .9, t - 40.75); }
  if (id === 'S') pinkDream(t);
  if (id === 'T' && t > 44.35) { const P0 = headPx(KH); ST.sweatDrop(P0.c[0] + 60 * P0.r, P0.c[1] - 40 * P0.r, .8 * P0.r, t - 44.35, 20 * PXS); }
  if (id === 'U' && t > 48.6) chalk('20 YRS', hd(STN).add(V3(-.12, .16, .02)), t - 48.6, 30);
  if (id === 'V' && t > T_SPIN + .14) { const b = S2(V3(9.6, -1.2, 0)), tp = S2(V3(9.6, -1.2, 1.75)); ST.dustGhost(b[0], b[1], Math.abs(b[1] - tp[1]), t - T_SPIN - .14, 0); if (t < T_SPIN + .5) ST.speedLines(w * .5, h * .5, t, .9, 'h', { col: '#0E1015', clear: .2, n: 50 }); }
  if (id === 'V' && KR.root.visible && t < T_SPIN) tagOver(KH, 'VOW · DAY 0', 0, t);
  if (id === 'W') { const b = S2(V3(9.6, -1.2, 0)), tp = S2(V3(9.6, -1.2, 1.75)); ST.dustGhost(b[0], b[1], Math.abs(b[1] - tp[1]), t - 52.0, sat((t - 52.6) / 1.0)); chalk('48', TG.anchors.bell.clone().add(V3(-1.8, 1.6, .6)), t - 53.2, 60); }
  if (id === 'Y') chalk('DAY 80', V3(13.0, 12.4, 2.0), t - 55.8, 50);
  if (id === 'a' && t > 59.0) ST.pinkSparkles(t - 59.0, .3);
  if (id === 'b') { const P0 = headPx(YU.o.head), hw = YU.o.head.getWorldPosition(V3()); if (P0.c[2] < 1) { ST.blushGlow(S2(YU.o.head.localToWorld(proj(.1, -.05, .01).clone())), S2(YU.o.head.localToWorld(proj(-.1, -.05, .01).clone())), 26 * P0.r, 1.3); if (t > 60.3) ST.steamEars(S2(hw.clone().add(V3(0, .14, 0))), S2(hw.clone().add(V3(0, -.14, 0))), P0.r * 1.2, t - 60.3); } }
  if (id === 'c') kBlush(.9);
  if (id === 'd') { if (win(t, T_SLAP, T_SLAP + .1)) { const s = S2(kh()); FX.impactFrame(s[0], s[1], true, Math.floor(t * 15)); } if (t > T_SLAP + .1) ST.speedLines(w * .5, h * .5, t, .6, 'radial', { col: 'rgba(255,255,255,.7)', r0: .25 }); if (KR.root.visible) tagOver(KH, 'VOW · DAY 0', win(t, T_SLAP, T_SLAP + .6) ? (t - T_SLAP) / .6 : 0, t); }
  if (id === 'e' && t > 65.9) { const P0 = headPx(KH); ST.sweatDrop(P0.c[0] + 50 * P0.r, P0.c[1] - 70 * P0.r, .9 * P0.r, t - 65.9, 25 * PXS); g.save(); g.fillStyle = '#ffffff'; g.font = `900 ${46 * P0.r}px "DejaVu Sans", Arial`; g.fillText('?', P0.c[0] + 40 * P0.r, P0.c[1] - 110 * P0.r); g.restore(); }
  if (id === 'f' && t > 68.9) ST.phoneBanner(w * .62, h * .2, .7, t - 68.9, 'SENT', 'voice message · 0:04');
  if (id === 'f') { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(40,50,95,.82)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'screen'; const pp = S2(PHONE.position), gr = g.createRadialGradient(pp[0], pp[1], 0, pp[0], pp[1], 260 * PXS); gr.addColorStop(0, 'rgba(150,180,255,.55)'); gr.addColorStop(1, 'rgba(150,180,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
  if (id === 'g') phonePlate(t);
  if (id === 'h') { g.save(); g.fillStyle = 'rgba(20,14,30,.82)'; g.fillRect(0, 0, w, 64 * PXS); g.fillStyle = '#ffffff'; g.font = `700 ${30 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'left'; g.fillText('DAY 90 · SLAPS TODAY:', 30 * PXS, 44 * PXS); g.restore(); ST.odometer(w * .53, 32 * PXS, 41, sat((t - 71.3) / 1.2), .5, { align: 'left' }); if (t < 71.8) ST.phoneBanner(w * .55, h * .62, .7, t - 71.02, 'KIRITO', 'voice message ▶'); }
  if (id === 'j') { const s = S2(kh()); crack(s[0], s[1], .9 * PXS, t - 77.3); if (t > 77.4) { const top = S2(kh().add(V3(0, 0, 1.2))); ST.soulOut([[s[0], s[1] + 10 * PXS], [s[0] + 40 * PXS, (s[1] + top[1]) / 2], [top[0], top[1]]], .7, t - 77.4); } if (t > 78.1) ST.phoneBanner(w * .7, h * .18, .7, t - 78.1, 'HARU', 'Group date Friday?'); }
  if (id === 'k' && t > 80.4) chalk('200 m', V3(12, 4, -6), t - 80.4, 50);
  if ('mno'.includes(id)) { blueprint(id, t); if (id === 'o' && t > 90.8) stickerFact(t - 90.8); }
  if (id === 'p' || id === 'q') { const P0 = headPx(YU.o.head); pulseLine(P0.c[0] + 110 * P0.r, P0.c[1], t, id === 'p' ? 3.2 : 2.5, id === 'q' ? 'heart' : 'pulse'); if (id === 'q') { const hw = YU.o.head; ST.blushGlow(S2(hw.localToWorld(proj(.1, -.05, .01).clone())), S2(hw.localToWorld(proj(-.1, -.05, .01).clone())), 24 * P0.r, .7); } }
  if (id === 'r') { const P0 = headPx(KH); pulseLine(P0.c[0] + 100 * P0.r, P0.c[1], t, 6, 'scribble'); kBlush(1.1); }
  if (id === 's') { if (win(t, T_CATCH, T_CATCH + .1)) { const s = S2(KR.ch.o.glR.getWorldPosition(V3())); FX.impactFrame(s[0], s[1], true, Math.floor(t * 15)); } if (win(t, T_SNAP - .05, T_SNAP + .3)) ST.speedLines(w * .5, h * .5, t, .7, 'v', { col: 'rgba(255,255,255,.6)', clear: .25, n: 40 }); }
  if ('uvwxyzZz'.includes(id)) { purpleGrade(sat((t - 101.87) / .8)); }
  if (id === 'x') ghostRunners(t, sat((t - 112.4) / .4));
  if (id === 'y') { const s = S2(KR.ch.o.glR.getWorldPosition(V3())); for (let i = 0; i < 4; i++) ST.handprint(s[0] + (i - 1.5) * 50 * PXS, s[1] + Math.sin(i * 2) * 30 * PXS, .8, (t - 114.4 - i * .25) % 1.0, i * .4, { life: .8 }); }
  if (id === 'Zz' && t > 118.5) { const c0 = S2(CAT.root.position.clone().add(V3(0, 0, .45))); g.save(); g.fillStyle = '#fff'; g.font = `700 ${40 * PXS}px "DejaVu Sans", Arial`; g.textAlign = 'center'; g.fillText('meow', c0[0], c0[1] - 20 * PXS); g.restore(); }
  if (set === RB && RB.flash(t) > .05) { g.save(); g.fillStyle = `rgba(230,240,255,${.35 * RB.flash(t)})`; g.fillRect(0, 0, w, h); g.restore(); }
};
// motion QA (rule 5): globalThis.QA417 = true renders every 1/5 s and logs wrists/elbows inside another actor's head or torso (BODY_THROUGH) and the
// solver's residuals; intentional contacts (the catch s/t, the slap d, Mori's pats Q, the glasses) are listed as allowed.
function qa417() { const segPt = (p, a, b) => { const ab = b.clone().sub(a), k = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, k); }; const ev = [];
  for (let f = 0; f <= Math.floor(DUR * 5); f++) { const t = f / 5; window.renderFrame(t); const id = shotAt(t).id; if ('stdQ'.includes(id)) continue;
    const A = []; if (KR.root.visible) A.push({ id: 'K', W: (() => { const J = KR.pose(t), W = {}; for (const k in J) W[k] = J[k] && J[k].isVector3 ? KR.root.localToWorld(J[k].clone()) : J[k]; return W; })(), sc: 1 });
    for (const a of [YU, ...MONKS, AB]) if (a.root.visible && a.W) A.push({ id: a.id, W: a.W, sc: a.root.scale.x });
    for (const a of A) for (const b of A) { if (a === b || !a.W.wrL || !b.W.hc) continue; for (const sd of ['L', 'R']) for (const p of [a.W['wr' + sd], a.W['el' + sd]]) { if (!p) continue;
      const ph = R_HEAD * b.sc - p.distanceTo(b.W.hc), pt = .14 * b.sc - p.distanceTo(segPt(p, b.W.hip, b.W.neck)); if (ph > .03) ev.push([t, id, a.id + sd + '>' + b.id + '.head', ph]); if (pt > .04) ev.push([t, id, a.id + sd + '>' + b.id + '.torso', pt]); } } }
  console.log('QA417 events', ev.length); const by = {}; for (const e of ev) { const k = e[1] + ' ' + e[2]; (by[k] = by[k] || []).push(e[0]); } for (const k in by) console.log('QA417', k, by[k].length, by[k][0].toFixed(1) + '-' + by[k][by[k].length - 1].toFixed(1)); }
window.renderFrame(0); window.DUR = DUR; ST.ready.then(() => { if (globalThis.QA417) setTimeout(() => { qa417(); window.READY = true; }, 10); else window.READY = true; });
}
