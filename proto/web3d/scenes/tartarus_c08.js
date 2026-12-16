// tartarus c08 (film/tartarus/shots/c08.yml, 33 shots, 93.97 s): year 99, the plan, the signal to Earth. Lead session.
// Blocks: A cell 417, year 99: push-ups, two clocks, the powder page, the mirror and the photo s001-s005 (scenes/tartarus_c08_A.js);
// B the workshop plan: the station hologram, the map dive, routes, the ship, the crew's skills, Kirito's job s006-s013 (_B);
// C the patrol ring, "we use that", the containment wave, the porthole s014-s023 (_C); D the drone, the signal, Elena, the split chat s024-s034 (_D).
// Holograms: scenes/tartarus_c08_holo.js (the wire station on the table and full-frame in hologram_space).
// Every shot is a pure function of absolute time T (seekable, render_par safe).
// Kirito: jumpsuit_417 worn (year 99, wear .6), athletic build (BIBLE: lean, dry, defined from c07 on), the bracelet band on.
// Sets: sets/tartarus_corridor.js (cell 417), sets/junk_corner.js (Nox's workshop), sets/tartarus/c10sets.js elenaSet (Elena's flat, night rain),
// hologram_space (far void in _holo). Split screens (s028, s030 corner clock, s033) render two shots into halves (see renderFrame).
// Rule 5 (user 2026-12-16): the collision kit is included right after the engine kits; contact beats declare it per shot.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/warden.js
//#include characters/kael.js
//#include characters/lyra.js
//#include characters/nox_drone.js
//#include characters/patrol_ship.js
//#include characters/nox_ship.js
//#include characters/earthkit417.js
//#include characters/elena.js
//#include sets/junk_corner.js
//#include sets/tartarus_corridor.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/c10sets.js
//#include scenes/data/sync_tartarus_c08.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
cam.far = 400; cam.updateProjectionMatrix();
const FXL = (await import('/lib/fx.js')).makeFX({ THREE, g, W: w, H: h, cam, gl, scene, cv }); await FXL.ready;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C08, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const shotT = id => { const s = SHOTS.find(q => q[0] === id); return s ? s[1] : 0; };
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
const DUR = 93.97;   // sync data duration (render_par reads this literal)
// ---------------------------------------------------------------- build
const JC = junkCorner(), CB = tartarusCorridor(), EA = elenaSet(), grade = compose417(w, h);
Object.assign(EA, EA.root.userData);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .6, build: 'athletic' });
const KA = kael417('KA'), LY = lyra417('LY'), ND = noxDrone417('ND');
const EL = elena417('EL');
const ALL = [K, KA, LY, EL];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) { if (!a.id) a.id = a.who; tkWarp(a, a === K ? .045 : .06, a === K ? [K.o.head] : []); }   // ink2 module 3 (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();
const PUFF = vfxCombo(90, 420), SPK = vfxSparks(400), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const FACES = {}, LIPS = {};
for (const who of ['kirito', 'kael', 'lyra', 'elena']) { const F = new FaceActing417(SY, who, { director: AS }); FACES[who] = F; LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS, map: LIP_417, emotion: t => F.emotionAt(t) }); F.o.lips = LIPS[who]; }
const KF = FACES.kirito;
// the Earth rig reads S.open as EYES open (FaceActing's open is the mouth): eyes open with blinks, the mouth from the lip-sync
EL.faceAt = t => { const f = FACES.elena.sample(t), m = mouthOpen('elena', t); return Object.assign({}, f, { open: blinkAt(t, 5) ? 0 : 1, look: Object.assign({}, f.look, m > 0 ? { mh: .018 + .034 * m, mc: .5 } : {}) }); };
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- actor helpers: one API for the Tartarus rig (tk, root moved) and Elena on the Earth rig (EK, root scaled at the origin)
const isEK = a => !!a.D;
function use(a, x, y, yaw, keys, z = 0) { a.root.visible = true; a.used = true;
  if (isEK(a)) { EK.home(a, V3(x, y, z), yaw); KEYS[a.who] = keys; } else { a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; } }
const wtgt = (a, v, wgt = 1) => { const l = isEK(a) ? v.clone().divideScalar(a.s || 1) : v.clone().sub(a.root.position).divideScalar(a.scale); return [l.x, l.y, l.z, wgt]; };   // a world point as a world hand target (wL/wR)
const yawTo = (f, t2) => Math.atan2(t2.y - f.y, t2.x - f.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const standP = (e = {}) => tkAt(0, { hz: .9, idle: 1, ...e });
const stand = (e = {}) => tkAt(0, { hz: .91, lean: .02, hp: .02, LH: [.05, .23, .71], RH: [.05, -.23, .71], cL: .35, cR: .35, idle: 1, ...e });
const sitP = (zs, k = 1, e = {}) => tkAt(0, { hz: (zs + .06) / k, lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .55], RH: [.3, -.2, .55], idle: 1, ...e });
function walk(t0, x0, n, L, T, base = {}) { const out = []; for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, x = x0 + (i + .5) * L, lf = x0 + (i + (s > 0 ? 1 : 0)) * L, rf = x0 + (i + (s < 0 ? 1 : 0)) * L;
  out.push([t0 + (i + 1) * T, tkAt(x, { hz: .925, lean: .05, twist: -s * .12, roll: s * .02, LF: [lf, .1], RF: [rf, -.1], LH: [.05 - s * .16, .23, .71], RH: [.05 + s * .16, -.23, .71], ...base }), 'io']); } return out; }
const SEAT = JC.seats, TB = V3(.2, 2.2, 0), TOP = .75;
const seatYaw = k => yawTo(SEAT[k], TB);
// listener life: alternate two poses every ~1.5 s (absolute keys; a held pose keeps breathing in MOTION)
const lifeKeys = (f, seed, t1 = 95) => { const K2 = []; for (let t = 0, i = 0; t < t1; t += 1.2 + .7 * tkHash01(i + seed), i++) K2.push([t, f(i % 2 ? 1 : -1), 'io']); return K2; };
// ---------------------------------------------------------------- props
const PM = (col, sh, mid = null, rim = .3) => cel417(col, sh, mid, rim);
const steelM = PM('#9aa0a6', '#2b2e33', '#62676e', .6), darkM = PM('#3a3e45', '#0a0b0d', '#202226', .3);
// the data cube (Nox's scratched cube; projects the station)
const cubeT = texCanvas(128, 128, (c, w2, h2) => { const g2 = c.createRadialGradient(64, 64, 6, 64, 64, 80); g2.addColorStop(0, 'rgba(220,255,245,1)'); g2.addColorStop(1, 'rgba(40,150,140,.9)'); c.fillStyle = g2; c.fillRect(0, 0, w2, h2);
  c.strokeStyle = 'rgba(10,40,40,.8)'; c.lineWidth = 6; c.strokeRect(6, 6, 116, 116); c.strokeStyle = 'rgba(230,255,250,.7)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(20, 30 + i * 22); c.lineTo(60 + i * 14, 30 + i * 22); c.lineTo(70 + i * 14, 40 + i * 22); c.stroke(); }
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; const r = rng(81); for (let i = 0; i < 14; i++) { c.beginPath(); const x = r() * 128, y = r() * 128; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 60, y + (r() - .5) * 20); c.stroke(); } });
const CUBE = new THREE.Group(); scene.add(CUBE); CUBE.visible = false;
CUBE.core = new THREE.Mesh(new THREE.BoxGeometry(.075, .075, .075), new THREE.MeshBasicMaterial({ map: cubeT, toneMapped: false })); CUBE.core.layers.enable(2); CUBE.add(CUBE.core);
CUBE.light = new THREE.PointLight(hex('#7fffe0'), 0, 1.6, 2); CUBE.add(CUBE.light);
// the cell props: the smuggled news screen (outside the bars), the guard's wall calendar, the cracked mirror, the prisoner photo, the calendar pages
const tvC = document.createElement('canvas'); tvC.width = 512; tvC.height = 320; const tvT = new THREE.CanvasTexture(tvC); tvT.colorSpace = THREE.SRGBColorSpace;
const TV = new THREE.Group(); CB.root.add(TV);
{ const box = M(new THREE.BoxGeometry(.5, .34, .36).translate(0, .18, 0), PM('#4a4e44', '#14160f', '#2e3128', .4), .005); TV.add(box);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.4, .26), new THREE.MeshBasicMaterial({ map: tvT, toneMapped: false })); scr.position.set(0, -.002, 0); scr.rotation.set(Math.PI / 2, 0, 0); scr.layers.enable(2); TV.add(scr); TV.scr = scr;
  for (const sx of [-.12, .12]) { const wire = M(new THREE.CylinderGeometry(.006, .006, .9, 5).rotateX(Math.PI / 2).translate(0, 0, .45), darkM, .002); wire.position.set(sx, .18, .17); TV.add(wire); }
  const ant = M(new THREE.CylinderGeometry(.005, .005, .35, 5).rotateX(Math.PI / 2).translate(0, 0, .17), steelM, .002); ant.position.set(.15, .2, .17); ant.rotation.y = .5; TV.add(ant);
  TV.glow = new THREE.PointLight(hex('#7ab0ff'), 0, 3.5, 1.6); TV.glow.position.set(0, -.4, 0); TV.add(TV.glow); }
// the screen hangs from two cables just outside the bars of cell 417, facing into the cell (+Y)
TV.position.set(CB.x417 + .55, 2.74, 1.62); TV.rotation.z = Math.PI;
const tvPaint = (T, date = 'APR 03', tick = 0) => { const c = tvC.getContext('2d'); c.fillStyle = '#0c1830'; c.fillRect(0, 0, 512, 320); const r = rng(Math.floor(T * 12));
  c.fillStyle = '#c8201a'; c.fillRect(0, 250, 150, 48); c.fillStyle = '#fff'; c.font = '700 30px "DejaVu Sans", sans-serif'; c.fillText('LIVE', 34, 285); c.fillStyle = '#e8ecf2'; c.fillRect(150, 250, 362, 48); c.fillStyle = '#16203a'; c.font = '700 26px "DejaVu Sans", sans-serif'; c.fillText('EARTH NEWS 24', 168, 284);
  c.fillStyle = '#e8ecf2'; c.font = '900 92px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText(date, 256, 150); c.font = '700 40px "DejaVu Sans", sans-serif'; c.fillText('YEAR 4', 256, 210); c.textAlign = 'left';
  if (tick > 0) { c.strokeStyle = `rgba(255,255,255,${tick})`; c.lineWidth = 6; c.strokeRect(70, 60, 372, 110); }
  for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,255,255,${r() * .12})`; c.fillRect(0, r() * 320, 512, 2 + r() * 4); } tvT.needsUpdate = true; };
// the guard's wall calendar on the corridor wall across from the cell (-Y wall, faces +Y): a pad of numbered sheets; the top sheet flips
const calTex = n => texCanvas(256, 300, (c, w2, h2) => { c.fillStyle = '#f2ead8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#c8201a'; c.fillRect(0, 0, w2, 70); c.fillStyle = '#fff'; c.font = '900 40px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('CYCLE', w2 / 2, 50);
  c.fillStyle = '#1a1a1a'; c.font = '900 120px "DejaVu Sans", sans-serif'; c.fillText(String(n), w2 / 2, 205); c.font = '700 26px "DejaVu Sans Mono", monospace'; c.fillText('TARTARUS', w2 / 2, 265); c.strokeStyle = 'rgba(0,0,0,.25)'; c.strokeRect(6, 6, w2 - 12, h2 - 12); });
const CAL_T = [0, 1, 2, 3, 4, 5, 6, 7].map(i => calTex(36120 + i * 7));
const CAL = new THREE.Group(); CB.root.add(CAL); CAL.position.set(CB.x417 - 1.0, -2.96, 1.55); CAL.rotation.z = Math.PI; CAL.scale.setScalar(1.7);   // on the wall piece across the corridor, faces +Y
{ const back = M(new THREE.BoxGeometry(.4, .03, .5), PM('#5a4a3a', '#1a120a', null, .2), .003); CAL.add(back); }
const calSheet = i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .4), new THREE.MeshLambertMaterial({ map: CAL_T[i % CAL_T.length], side: THREE.DoubleSide })); m.geometry.translate(0, 0, -.2); m.up.set(0, 0, 1); return m; };
const CAL_TOP = calSheet(0); CAL.add(CAL_TOP); CAL_TOP.position.set(0, .02, .22); CAL_TOP.rotation.x = Math.PI / 2;
const CAL_UNDER = calSheet(1); CAL.add(CAL_UNDER); CAL_UNDER.position.set(0, .018, .22); CAL_UNDER.rotation.x = Math.PI / 2;
const PAGES = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .4), new THREE.MeshLambertMaterial({ map: CAL_T[i % CAL_T.length], side: THREE.DoubleSide })); m.visible = false; scene.add(m); return m; });
CAL.light = new THREE.PointLight(hex('#ffc080'), 0, 3, 1.6); CAL.light.position.set(CB.x417 - 1.0, -2.2, 2.3); CB.root.add(CAL.light);
// the cracked mirror on the cell's -X side wall (a real reflector + a crack decal)
const MIR = new THREE.Group(); CB.cell417.add(MIR); MIR.position.set(.712, 1.3, 1.5); MIR.rotation.z = -Math.PI / 2;   // on the +X side wall, faces -X into the cell (the bunk is on the -X side)
const mirRT = new Reflector(new THREE.PlaneGeometry(.6, .8), { textureWidth: 512, textureHeight: 680, color: 0xb8bcc4, clipBias: .003 }); mirRT.rotation.x = Math.PI / 2; mirRT.userData.mirror = true; MIR.add(mirRT);
MIR.rt = mirRT;
{ const fr = M(new THREE.BoxGeometry(.66, .02, .86), steelM, .004); fr.position.y = .012; MIR.add(fr); MIR.frame = fr;
  const crT = texCanvas(512, 680, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(w2 * .5, 0); const r = rng(5); let x = w2 * .5; for (let y = 0; y <= h2; y += 40) { x = w2 * .5 + (r() - .5) * 10; c.lineTo(x, y); } c.stroke();
    c.lineWidth = 2; for (let k = 0; k < 7; k++) { const y0 = 80 + r() * (h2 - 160); c.beginPath(); c.moveTo(w2 * .5, y0); c.lineTo(w2 * .5 + (r() - .5) * 220, y0 + (r() - .5) * 120); c.stroke(); }
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(w2 * .5 + 2, 0); c.lineTo(w2 * .5 + 2, h2); c.stroke(); });
  const cr = new THREE.Mesh(new THREE.PlaneGeometry(.6, .8), new THREE.MeshBasicMaterial({ map: crT, transparent: true, depthWrite: false, toneMapped: false })); cr.rotation.x = Math.PI / 2; cr.position.y = -.003; MIR.add(cr); MIR.crack = cr; }
MIR.lamp = new THREE.Mesh(new THREE.BoxGeometry(.3, .06, .05), flatM('#eef4ff', 2)); MIR.lamp.position.set(0, -.06, .5); MIR.lamp.layers.enable(2); MIR.add(MIR.lamp);
MIR.light = new THREE.SpotLight(hex('#dfe8ff'), 0, 3.5, .9, .6, 1.5); MIR.light.position.set(.1, -.3, .5); MIR.add(MIR.light); MIR.light.target.position.set(0, -1.0, -.3); MIR.add(MIR.light.target);
// the prisoner photo (intake, year 1): rendered once from Kirito himself into a render target (same face: the proof of the never-ageing rule)
const PHRT = new THREE.WebGLRenderTarget(384, 480); PHRT.texture.colorSpace = THREE.SRGBColorSpace;
const phCam = new THREE.PerspectiveCamera(22, 384 / 480, .1, 20); phCam.up.set(0, 0, 1);
const PHOTO = new THREE.Group(); scene.add(PHOTO); PHOTO.visible = false;
{ const card = new THREE.Mesh(new THREE.PlaneGeometry(.1, .13), new THREE.MeshBasicMaterial({ color: 0xf4f0e6, side: THREE.DoubleSide })); card.rotation.x = Math.PI / 2; PHOTO.add(card);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(.086, .1075), new THREE.MeshBasicMaterial({ map: PHRT.texture, toneMapped: false })); pic.rotation.x = Math.PI / 2; pic.position.set(0, -.001, .007); PHOTO.add(pic); PHOTO.pic = pic;
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(.086, .014), new THREE.MeshBasicMaterial({ map: texCanvas(256, 40, (c, w2, h2) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#1a1a1a'; c.font = '700 28px "DejaVu Sans Mono", monospace'; c.fillText('No. 417', 60, 30); }) })); tag.rotation.x = Math.PI / 2; tag.position.set(0, -.001, -.055); PHOTO.add(tag); }
const PHBG = new THREE.Group(); scene.add(PHBG); PHBG.position.set(0, -40, 0); PHBG.visible = false;   // the intake backdrop with the height chart
{ const bg = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: texCanvas(512, 512, (c, w2, h2) => { c.fillStyle = '#c8ccd2'; c.fillRect(0, 0, w2, h2); c.strokeStyle = '#2a2e34'; c.lineWidth = 3; for (let i = 0; i < 16; i++) { const y = 40 + i * 30; c.beginPath(); c.moveTo(0, y); c.lineTo(i % 2 ? 60 : 110, y); c.stroke(); } c.fillStyle = '#2a2e34'; c.font = '700 22px "DejaVu Sans Mono", monospace'; for (let i = 0; i < 8; i++) c.fillText((2.0 - i * .1).toFixed(1), 120, 48 + i * 60); }) })); bg.position.set(0, .6, 1.5); bg.rotation.x = Math.PI / 2; PHBG.add(bg);
  const l = new THREE.DirectionalLight(0xffffff, 1.6); l.position.set(-1, -3, 3); l.target.position.set(0, 0, 1.4); PHBG.add(l, l.target); PHBG.light = l; }
let photoDone = false;
function photoRender() {   // once per page: Kirito at the intake backdrop, scared eyes, the calm barely holding; plain render (no ink pass) like a cheap printed photo
  if (photoDone) return; photoDone = true;
  const keep = []; scene.traverse(o => { if (o !== scene && o.parent === scene) { keep.push([o, o.visible]); } });
  for (const [o] of keep) o.visible = o === PHBG || o === K.root; PHBG.visible = true;
  use(K, 0, -40, -Math.PI / 2, [[0, standP({ hz: .9, LH: [.05, .23, .71], RH: [.05, -.23, .71] })]]); K.face = 'wide, sad, dash'; K.live = { gaze: [0, 0] };
  MOTION.begin(); MOTION.pose(K, 0);
  phCam.position.set(0, -41.9, 1.62); phCam.lookAt(0, -40, 1.6); phCam.updateMatrixWorld();
  const bgKeep = scene.background, fogKeep = scene.fog; scene.background = hex('#c8ccd2'); scene.fog = null;
  gl.setRenderTarget(PHRT); gl.clear(); gl.render(scene, phCam); gl.setRenderTarget(null);
  scene.background = bgKeep; scene.fog = fogKeep; for (const [o, v] of keep) o.visible = v; PHBG.visible = false; K.root.visible = false; cache.clear(); }
// the drone keypad screen (s029, s033): a small canvas on the drone's side, painted per shot
const padC = document.createElement('canvas'); padC.width = 512; padC.height = 256; const padT = new THREE.CanvasTexture(padC); padT.colorSpace = THREE.SRGBColorSpace;
const PAD = new THREE.Group(); scene.add(PAD); PAD.visible = false;
{ const body = M(new THREE.BoxGeometry(.32, .2, .03), PM('#5a5e4a', '#1a1c12', '#3a3d2e', .4), .003); PAD.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.26, .09), new THREE.MeshBasicMaterial({ map: padT, toneMapped: false })); scr.position.set(0, .04, .016); scr.layers.enable(2); PAD.add(scr); PAD.scr = scr;
  PAD.keys = []; for (let i = 0; i < 12; i++) { const k = M(new THREE.BoxGeometry(.034, .022, .012), PM('#d8d2c0', '#5a5444', null, .3), .0015); k.position.set(-.1 + (i % 6) * .04, -.035 - Math.floor(i / 6) * .03, .02); PAD.add(k); PAD.keys.push(k); } }
const padPaint = (txt, cursor = true, col = '#9cffd0') => { const c = padC.getContext('2d'); c.fillStyle = '#04140e'; c.fillRect(0, 0, 512, 256); c.fillStyle = col; c.font = '700 54px "DejaVu Sans Mono", monospace'; c.fillText(txt + (cursor ? '_' : ''), 24, 150); padT.needsUpdate = true; };
// Kael's rifle (s011): eight parts that strip along the rifle axis; RIFLE.strip(k) 0 assembled .. 1 exploded
const RIFLE = new THREE.Group(); scene.add(RIFLE); RIFLE.visible = false;
{ const gm = PM('#3c4048', '#0c0e12', '#24272d', .6), cyanM = new THREE.MeshBasicMaterial({ color: hex('#6ff0ff'), toneMapped: false });
  const parts = [[new THREE.BoxGeometry(.42, .06, .09), gm, 0], [new THREE.CylinderGeometry(.018, .018, .38, 10).rotateZ(Math.PI / 2), gm, .38], [new THREE.BoxGeometry(.16, .05, .1).translate(0, 0, -.02), gm, -.3],
    [new THREE.BoxGeometry(.05, .045, .14).rotateY(-.25), gm, .05], [new THREE.BoxGeometry(.12, .04, .04), gm, .16], [new THREE.CylinderGeometry(.025, .025, .1, 10).rotateZ(Math.PI / 2), cyanM, -.08], [new THREE.BoxGeometry(.08, .03, .03), gm, .26], [new THREE.BoxGeometry(.06, .02, .05), gm, -.16]];
  const off = [[0, 0, 0], [.2, 0, .02], [-.28, 0, -.01], [.02, 0, -.11], [.12, 0, .07], [-.06, 0, .05], [.26, 0, -.04], [-.16, 0, .06]];
  RIFLE.parts = parts.map(([geo, mat], i) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.layers.enable(1); m.userData.home = V3(...off[i]); m.userData.spread = parts[i][2]; RIFLE.add(m); return m; });
  RIFLE.strip = k => RIFLE.parts.forEach((m, i) => { const sp = m.userData.spread, lift = (i % 3 - 1) * .07; m.position.copy(m.userData.home).add(V3(sp * .55 * k, lift * k, (.05 + .03 * (i % 2)) * k)); m.rotation.set(0, .5 * k * (i % 2 ? 1 : -1), .2 * k * (i % 3 - 1)); }); RIFLE.strip(0); }
// the blindfold (s011): a cloth band round Kael's eyes
const BLIND = M(new THREE.TorusGeometry(1, .09, 6, 28).scale(1, 1, 1.5), PM('#3a2a24', '#100a08', null, .1), .003); BLIND.visible = false; scene.add(BLIND);
// two pipes as Lyra's flight sticks (s010)
const STICKS = [0, 1].map(() => { const p = M(new THREE.CylinderGeometry(.018, .018, .38, 8).rotateX(Math.PI / 2), PM('#8f5f43', '#2c1a10', '#5c3a26', .3), .003); p.visible = false; scene.add(p); return p; });
// the overhead pipe for the pull-ups (s030) and the workshop clock (s028/s030 corner clocks are 2D)
const PIPE = M(new THREE.CylinderGeometry(.03, .03, 2.4, 10).rotateZ(Math.PI / 2), PM('#8a8f97', '#24272c', '#55595f', .5), .004); PIPE.position.set(-2.6, 3.3, 2.22); JC.root.add(PIPE);
for (const x of [-3.7, -1.5]) { const hang = M(new THREE.CylinderGeometry(.012, .012, .2, 6).rotateX(Math.PI / 2).translate(0, 0, .1), darkM, .002); hang.position.set(x, 3.3, 2.22); JC.root.add(hang); }
const MUGW = M(new THREE.CylinderGeometry(.045, .038, .11, 12).rotateX(Math.PI / 2), PM('#6a9a96', '#1e3634', null, .5), .003); MUGW.visible = false; scene.add(MUGW);
for (const o of [CUBE, PHOTO, PAD, RIFLE, BLIND, MUGW, ...STICKS]) o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.layers.enable(1); } });
// ---------------------------------------------------------------- holograms
//#include scenes/tartarus_c08_holo.js
// ---------------------------------------------------------------- 2D overlay kit
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, smear, vignette, ghostHuman, dashedPath, strikeArc, shake, tmp, tg } = tkOverlay(w, h);
const proj = v => S2(v), decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;
const chalk = (txt, x, y, size = 64, a = 1, rot = 0, prog = 1) => tkChalk(g, txt, x * w, y * h, size * PX, a, rot, prog);
const holoGlow = k => tkGlow(g, cv, w, h, k, 6 * PX);
function whipSide(u, dir = 1) { if (u <= 0) return; smear(dir * 80 * PX * u, 0, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.5 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function whipVert(u, dir = 1) { if (u <= 0) return; smear(0, dir * 60 * PX * u, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.55 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function flashW(u, col = '255,255,255') { if (u <= 0) return; g.save(); g.fillStyle = `rgba(${col},${Math.min(1, u)})`; g.fillRect(0, 0, w, h); g.restore(); }
function speedLines(k, cx = w / 2, cy = h / 2, seed = 1, col = '255,255,255') { if (k <= 0) return; const r = rng(seed); g.save(); g.strokeStyle = `rgba(${col},${.75 * k})`; g.lineCap = 'round';
  for (let i = 0; i < 44; i++) { const a = r() * Math.PI * 2, r0 = (.32 + r() * .2) * h, r1 = r0 + (.2 + r() * .4) * h * k; g.lineWidth = (1.5 + r() * 3) * PX; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke(); } g.restore(); }
// a small analogue clock (the two clocks of the time rule): hand angle from minutes; spin = the hands blur into a disc
function cornerClock(x, y, r, mins, label, spin = 0, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y);
  g.fillStyle = 'rgba(14,16,21,.85)'; g.beginPath(); g.arc(0, 0, r * 1.12, 0, 7); g.fill(); g.fillStyle = '#f4f0e6'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.strokeStyle = '#1a1a1a'; for (let i = 0; i < 12; i++) { g.lineWidth = (i % 3 ? 1.5 : 3) * PX; g.beginPath(); g.moveTo(Math.cos(i / 6 * Math.PI) * r * .8, Math.sin(i / 6 * Math.PI) * r * .8); g.lineTo(Math.cos(i / 6 * Math.PI) * r * .93, Math.sin(i / 6 * Math.PI) * r * .93); g.stroke(); }
  if (spin > 0) { g.fillStyle = `rgba(26,26,26,${.35 * spin})`; g.beginPath(); g.arc(0, 0, r * .78, 0, 7); g.fill(); }
  const mA = mins / 60 * Math.PI * 2 - Math.PI / 2, hA = mins / 720 * Math.PI * 2 - Math.PI / 2; g.strokeStyle = '#1a1a1a'; g.lineCap = 'round';
  g.lineWidth = 4 * PX; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(hA) * r * .5, Math.sin(hA) * r * .5); g.stroke(); g.lineWidth = 2.5 * PX; g.strokeStyle = '#c8201a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(mA) * r * .78, Math.sin(mA) * r * .78); g.stroke();
  if (label) { g.fillStyle = '#f4f0e6'; g.font = `800 ${r * .42}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.lineWidth = 4 * PX; g.strokeStyle = 'rgba(14,16,21,.9)'; g.strokeText(label, 0, r * 1.62); g.fillText(label, 0, r * 1.62); }
  g.restore(); }
// white outline letters (messages lifting off a screen, arriving on the other side)
function outlineText(txt, x, y, size, a = 1, prog = 1, col = '255,255,255') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${size * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const n = Math.max(0, Math.round(txt.length * clamp(prog, 0, 1))), s = txt.slice(0, n); g.lineWidth = size * PX * .2; g.strokeStyle = 'rgba(14,16,21,.9)'; g.strokeText(s, x, y); g.lineWidth = size * PX * .07; g.strokeStyle = `rgba(${col},1)`; g.strokeText(s, x, y); g.restore(); }
// ---------------------------------------------------------------- collision guard (Rule 5) for the workshop: hands land ON the table, holograms are light (never solid)
const segPt = (p, a, b) => { const ab = b.clone().sub(a), t = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, t); };
function bodyColliders(except) { const C = []; for (const a of ALL) { if (!a.root.visible || a === except || !a.W) continue; const s = isEK(a) ? (a.s || 1) : 1; const hc = a.W.hc.clone().multiplyScalar(s);
    C.push({ a, kind: 'head', c: hc, r: R_HEAD * (a.scale || s) * 1.05 }); C.push({ a, kind: 'torso', s0: a.W.hip.clone().multiplyScalar(s), s1: a.W.neck.clone().multiplyScalar(s), r: .16 * (a.scale || s) }); } return C; }
// ---------------------------------------------------------------- shots
const SETS = { junk: JC.root, corr: CB.root, ea: EA.root, holo: HSP };
const SH = {}, RESETS = [];
//#include scenes/tartarus_c08_A.js
//#include scenes/tartarus_c08_B.js
//#include scenes/tartarus_c08_C.js
//#include scenes/tartarus_c08_D.js
tkInk2(scene);
SH._stub = T => { JC.light(T); lookF(V3(0, -3, 1.6), V3(0, 2, 1), 30); return { set: 'junk', after: () => { g.save(); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, h * .42, w, h * .16); g.fillStyle = '#fff'; g.font = `700 ${40 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('c08 ' + (SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2]) || ['?'])[0] + ' (not built yet)', w / 2, h / 2 + 14 * PX); g.restore(); } }; };
// ---------------------------------------------------------------- motion QA (docs/MOTION_RULES.md §2): node render3d.mjs qa_tartarus_c08 prints the problems
window.QA = (t0 = 0, t1 = DUR, fps = 15) => {
  const ev = [], last = {}, still = {}; let prevShot = null;
  for (let f = Math.round(t0 * fps); f < t1 * fps; f++) {
    const T = f / fps, S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1];
    if (S[0] !== prevShot) { for (const k in last) delete last[k]; prevShot = S[0]; }
    const fn = SH[S[0]] || SH._stub, fns = fn.split ? fn.split : [fn];
    for (const sf of fns) { cache.clear(); resetAll();
      PUFF.begin(); SPK.begin(); const rr = sf(T, T - S[1]); SPK.end(); for (const k in SETS) SETS[k].visible = rr.set === k;
      const vis = ALL.filter(a => a.root.visible); SceneCollision.beginFrame(); MOTION.begin(); for (const a of vis) MOTION.pose(a, a.freezeAt ?? T); SceneCollision.enforce(T, Object.assign({ shot: S[0] }, rr.collision || {}));
      for (const x of SceneCollision.report(Object.assign({ shot: S[0] }, rr.collision || {}))) ev.push([T, S[0], 'BODY_THROUGH', x.a + '.' + x.part + '>' + x.b, x.bpart, x.pen]);
      for (const a of vis) { const W2 = a.W; if (!W2 || isEK(a)) continue; const C = bodyColliders(a); for (const sd of ['L', 'R']) for (const [p0, p1] of [[W2['sh' + sd], W2['el' + sd]], [W2['el' + sd], W2['wr' + sd]]]) for (let k = 1; k <= 3; k++) { const p = p0.clone().lerp(p1, k / 4);
          for (const c of C) { const cc = c.kind === 'head' ? c.c : segPt(p, c.s0, c.s1), pen = c.r - p.distanceTo(cc); if (pen > .03 && !(rr.contact || []).includes(a.id)) ev.push([T, S[0], 'BODY_THROUGH', a.id + sd + '>' + c.a.id, c.kind, +pen.toFixed(3)]); }
          if (!rr.collision?.ignoreBounds && SceneCollision.boxes().some(b => b.obb ? b.obb.lb.clone().expandByScalar(-.04).containsPoint(p.clone().applyMatrix4(b.obb.inv)) : b.clone().expandByScalar(-.04).containsPoint(p))) ev.push([T, S[0], 'SET_THROUGH', a.id + sd, '', 0]); }
        for (const k of ['hc', 'wrL', 'wrR', 'anL', 'anR', 'hip']) if (!W2[k] || !isFinite(W2[k].x + W2[k].y + W2[k].z)) ev.push([T, S[0], 'NAN', a.id, k, 0]);
        for (const sd of ['L', 'R']) { const an = W2['an' + sd], key = a.id + sd + fns.indexOf(sf); if (an && an.z < .12 && last[key] && last[key].z < .12 && !a.root.rotation.x && !a.root.rotation.y) { const mv = Math.hypot(an.x - last[key].x, an.y - last[key].y); if (mv > .015) ev.push([T, S[0], 'FOOT_SLIDE', a.id, sd, +mv.toFixed(3)]); } if (an) last[key] = an.clone(); }
        const sk = S[0] + a.id, wr = W2.wrL.clone().add(W2.wrR), yaw = Math.atan2(W2.hc.y - W2.hip.y, W2.hc.x - W2.hip.x) + W2.hc.z;
        if (!still[sk]) still[sk] = { t: T, wr, yaw, max: 0, ymax: 0 }; const St = still[sk]; St.max = Math.max(St.max, wr.distanceTo(St.wr) / 2); St.ymax = Math.max(St.ymax, Math.abs(yaw - St.yaw)); St.t1 = T; St.id = S[0]; St.who = a.id; }
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { if (!vis[i].W || !vis[j].W || isEK(vis[i]) || isEK(vis[j])) continue; const d = vis[i].W.hc.distanceTo(vis[j].W.hc); if (d < .3) ev.push([T, S[0], 'HEAD_CLASH', vis[i].id + '+' + vis[j].id, '', +d.toFixed(3)]); } }
  }
  for (const [t2, type, who, v] of SceneCollision.log) ev.push([t2, '', type, who, '', v]); SceneCollision.log.length = 0;
  for (const k in still) { const St = still[k]; if (St.t1 - St.t > 1.5 && St.max < .015 && St.ymax < .06) ev.push([St.t, St.id, 'STILL', St.who, '', +(St.t1 - St.t).toFixed(2)]); }
  return ev;
};
// ---------------------------------------------------------------- frame
function resetAll() {
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.motion = undefined; a.cadence = undefined; a.live = {}; if (!isEK(a)) { a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); } }
  K.display('', 0); K.bandOn = true; K.face = 'idle'; LY.cup = null;
  for (const o of [CUBE, PHOTO, PAD, RIFLE, BLIND, MUGW, ...STICKS, ...PAGES]) { o.visible = false; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }
  cam.near = .08; cam.updateProjectionMatrix();
  CUBE.light.intensity = 0; TV.glow.intensity = 0; CAL.light.intensity = 0; MIR.light.intensity = 0; RIFLE.strip(0);
  holoHideAll(); CB.restoreDoors(); CB.tallyFresh(null);
  for (const f of RESETS) f();
}
// one shot into the canvas (the split screens call it twice and composite)
function frameOnce(T, fn, u) {
  cache.clear(); resetAll();
  PUFF.begin(); SPK.begin();
  const r = fn(T, u);
  if (K.face && typeof K.face === 'object') Object.assign(K.face, tkSaccade(T));
  SPK.end();
  for (const k in SETS) SETS[k].visible = r.set === k || (r.also || []).includes(k);
  if (r.set === 'holo') { scene.background = hex('#04070c'); scene.fog = null; tkLook('#ffffff', [.5, .5, .55]); }
  SceneCollision.beginFrame(); MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  SceneCollision.enforce(T, Object.assign({ shot: (SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || ['?'])[0] }, r.collision || {}));
  ND.update(T, r.drone || { visible: false });
  if (r.post) r.post(T);
  PUFF.ink(); tkInk2Tick(T);
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  return r;
}
const PANEL = document.createElement('canvas'); PANEL.width = w; PANEL.height = h; const pg = PANEL.getContext('2d');
window.renderFrame = T => {
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1], fn = SH[S[0]] || SH._stub;
  if (fn.photo) photoRender();
  if (!fn.split) { const r = frameOnce(T, fn, u); if (!r.noFinish) finishFx(g, T); paperFx(g, T, r.set === 'holo' ? .35 : 1); return; }
  // split screen: fn.split = [left, right]; each renders full frame, the middle half of each goes to its side; fn.seam(T, u) gives the seam x (0..1)
  const seam = fn.seam ? fn.seam(T, u) : .5, gw = Math.round(5 * PX);
  pg.fillStyle = '#0E1015'; pg.fillRect(0, 0, w, h);
  frameOnce(T, fn.split[0], u); const lw = Math.round(w * seam); if (lw > 0) pg.drawImage(cv, (w - lw) / 2, 0, lw, h, 0, 0, lw - gw, h);
  frameOnce(T, fn.split[1], u); const rw = w - lw; if (rw > 0) pg.drawImage(cv, (w - rw) / 2, 0, rw, h, lw + gw, 0, rw - gw, h);
  g.drawImage(PANEL, 0, 0); if (fn.after) fn.after(T, u); finishFx(g, T); paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = DUR; window.READY = true;
}
