// tartarus c04 (film/tartarus/shots/c04.yml, 32 shots, 90.4 s). Lead scene. Fights at effort high (docs/TEAM.md), contacts per docs/MOTION_RULES.md §4b.
// Blocks: A intake ring s001-s005 (scenes/tartarus_c04_A.js), B mess hall + the three humiliations s006-s015 (_B), C cell 417 / Kael's cell / memory
// s016-s023 (_C), D the work line s024-s034 (_D). Every shot is a pure function of absolute time T (seekable, render_par safe).
// Kirito here: jumpsuit_417 new and baggy (wear 0), slim build; the bracelet band goes on in s005 (before: only the old cuff ring + three links).
// Sets: sets/intake_ring.js, sets/mess_hall.js, sets/tartarus_corridor.js (cell 417, Kael's cell, night preset), sets/industrial_rings.js, the
// outline void (black + tkGhost on everything). Cast: Kirito, intake guard, two station guards, the Warden, Grunt, Kael (+ memory uniform, brother ghost),
// memory soldiers, a darkeye prisoner, hero prisoners (rock R0..R2, four-arm F0, insect I0) and a crowd of low-LOD prisoners.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/tartarus_guard.js
//#include characters/warden.js
//#include characters/prisoner_rock.js
//#include characters/prisoner_insect.js
//#include characters/prisoner_fourarm.js
//#include characters/prisoner_darkeye.js
//#include characters/intake_guard.js
//#include characters/grunt.js
//#include characters/kael.js
//#include characters/kael_soldier.js
//#include sets/intake_ring.js
//#include sets/mess_hall.js
//#include sets/tartarus_corridor.js
//#include sets/industrial_rings.js
//#include scenes/data/sync_tartarus_c04.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
{
const w = globalThis.testFilm ? 960 : W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const FXL = (await import('/lib/fx.js')).makeFX({ THREE, g, W: w, H: h, cam, gl, scene, cv }); await FXL.ready;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C04, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
// ---------------------------------------------------------------- build
const IR = intakeRing(), MH = messHall(), CB = tartarusCorridor(), IRG = industrialRings(), grade = compose417(w, h);
const SETS = { ring: IR.root, mess: MH.root, corr: CB.root, rings: IRG.root };
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: 0, build: 'slim' });
const KG = kiritoJumpsuit417({ home: [V3(), 0], wear: 0, build: 'slim' }); KG.id = KG.who = 'KG'; HOME.KG = [V3(), 0]; KEYS.KG = KEYS.K.slice();   // the ghost passenger (s007): a second build, shown only as a white outline
const IG = intakeGuard417('IG');
const G = [1, 2].map(i => tartarusGuard417('G' + i, { seed: i + 2 }));
const WD = warden417('W');
const GR = grunt417('GR');
const KA = kael417('KA'), KM = kael417('KM', { memory: true }), KB = kael417('KB', { brother: true });
const SOL = [1, 2, 3, 4, 5].map(i => kaelSoldier417('S' + i, { seed: i })), GDS = [1, 2, 3].map(i => kaelSoldier417('Q' + i, { seed: 10 + i, guard: true }));
const DE = prisonerDarkeye417('DE', { seed: 1 });
const R0 = prisonerRock417('R0', { seed: 3, scale: 1.3 }), R1 = prisonerRock417('R1', { seed: 5, scale: 1.25 }), R2 = prisonerRock417('R2', { seed: 2, scale: 1.2 });
const F0 = prisonerFourarm417('F0', { seed: 4, scale: 1.18 }), I0 = prisonerInsect417('I0', { seed: 2, scale: 1.05 });
const SPEC = [prisonerRock417, prisonerInsect417, prisonerFourarm417];
const CROWD = Array.from({ length: 18 }, (_, i) => SPEC[i % 3]('C' + i, { seed: 20 + i, lod: 'low' }));
const ALL = [K, KG, IG, ...G, WD, GR, KA, KM, KB, ...SOL, ...GDS, DE, R0, R1, R2, F0, I0, ...CROWD];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) tkWarp(a, a === K || a === KG ? .045 : .06, a === K || a === KG ? [a.o.head] : []);   // ink2 module 3: irregular volumes (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();   // universal procedural motion (cadence, chain delay, springs, anticipation, alive layer, smears)
const SLASH = [vfxSlash(), vfxSlash()], PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), GLS = vfxGlass(300), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
const LIPS = {}; for (const who of ['guard', 'warden', 'grunt', 'kael']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- props
const stool = M(new THREE.CylinderGeometry(.2, .22, .5, 14).rotateX(Math.PI / 2).translate(0, 0, .25), cel417('#3a3e45', '#0a0b0d', '#1f2226', .3), .006); stool.visible = false;
const trayM = cel417('#9aa2aa', '#363b42', '#666c74', .7), pasteM = cel417('#a7a596', '#4c4a40', null, 0);
function mkTrayProp() { const g2 = new THREE.Group(); scene.add(g2); const t2 = M(new THREE.BoxGeometry(.46, .32, .025), trayM, .004); g2.add(t2);
  g2.paste = [[-.1, 0, .09], [.11, .07, .06], [.11, -.07, .05]].map(([sx, sy, r2]) => { const b = M(new THREE.SphereGeometry(r2 * .85, 12, 8).scale(1, 1, .35), pasteM, .003); b.position.set(sx, sy, .022); g2.add(b); return b; });
  g2.visible = false; return g2; }
const TRAY = mkTrayProp(), TRAY2 = mkTrayProp(), TRAYG = mkTrayProp();   // Kirito's tray, the heavyweight's tray, the ghost second tray (s006)
const pebble = M(tkRockGeo(.05, .045, .04, 77, 0, .2), cel417('#9c8a76', '#3c3129', null, .3), .004); pebble.visible = false;
const BREAD = M(new THREE.SphereGeometry(.08, 14, 10).scale(1.3, .85, .7), cel417('#d8a86a', '#6a4220', '#a5743e', .3), .004); BREAD.visible = false;
const BREAD2 = M(new THREE.SphereGeometry(.07, 12, 8).scale(.9, .85, .7), cel417('#d8a86a', '#6a4220', '#a5743e', .3), .004); BREAD2.visible = false;
const SPOON = M(new THREE.CylinderGeometry(.006, .006, .16, 6).rotateX(Math.PI / 2), cel417('#c8ccd2', '#4c525c', null, .9), .002); SPOON.visible = false;
const BAND = M(new THREE.CylinderGeometry(.05, .047, .062, 20, 1, true).rotateX(Math.PI / 2), cel417('#16171b', '#050507', '#0d0e11', 1), .004); BAND.visible = false;   // the band while the guard carries it (s005)
const FILE = new THREE.Group(); scene.add(FILE); { const fb = M(new THREE.BoxGeometry(.34, .24, .02), cel417('#3a3e45', '#0a0b0d', null, .5), .003); FILE.add(fb); FILE.scr = new THREE.Mesh(new THREE.PlaneGeometry(.32, .2), IRG.fileMesh.material); FILE.scr.position.z = .011; FILE.scr.layers.enable(2); FILE.add(FILE.scr); FILE.glow = new THREE.PointLight(hex('#7fd8ff'), 0, 1.6, 2); FILE.glow.position.z = .25; FILE.add(FILE.glow); } FILE.visible = false;
const SLAB = M(new THREE.BoxGeometry(.3, 1.4, 2.1).translate(0, .7, 1.05), cel417('#7d838d', '#16181c', '#454a52', .5), .01); SLAB.visible = false;   // memory blast door (s021)
const FAC = new THREE.Group(); scene.add(FAC); FAC.visible = false;   // memory facility facade: wall blocks, a door frame, a stair, a lamp post, all ghost lines
{ const wm = cel417('#ffffff', '#888888', null, 0); for (const [x, y, z, sx, sy, sz] of [[-3.2, 3, 2.2, 4.4, .6, 4.4], [3.2, 3, 2.2, 4.4, .6, 4.4], [0, 3, 3.6, 2.0, .6, 1.6], [0, 3.2, 5.6, 11, .8, .4], [-5.8, 2.6, 1.4, .5, .5, 2.8], [5.8, 2.6, 1.4, .5, .5, 2.8], [0, 1.6, .1, 3, 1.4, .2]])
  { const b = M(new THREE.BoxGeometry(sx, sy, sz), wm, .02); b.position.set(x, y, z); FAC.add(b); } }
const CHAIN_N = 34, chainIM = new THREE.InstancedMesh(new THREE.TorusGeometry(.055, .016, 6, 12).scale(1, 1.5, 1), cel417('#9a9ea4', '#2c2e33', '#64686e', .8), CHAIN_N); chainIM.castShadow = true; scene.add(chainIM); chainIM.visible = false;
const chainM4 = new THREE.Matrix4(), chainQ = new THREE.Quaternion();
function setChain(pts, n = CHAIN_N) { const cv2 = new THREE.CatmullRomCurve3(pts); for (let i = 0; i < CHAIN_N; i++) { if (i >= n) { chainM4.makeScale(0, 0, 0); chainIM.setMatrixAt(i, chainM4); continue; } const u = i / (n - 1), p = cv2.getPointAt(u), tg = cv2.getTangentAt(u); chainQ.setFromUnitVectors(V3(0, 1, 0), tg); if (i % 2) chainQ.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), Math.PI / 2)); chainM4.compose(p, chainQ, V3(1, 1, 1)); chainIM.setMatrixAt(i, chainM4); } chainIM.instanceMatrix.needsUpdate = true; chainIM.visible = true; }
const FLOORCHALK = []; function floorChalk(text, size = .6) { const tx = texCanvas(512, 160, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.font = '700 110px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 10; c.lineJoin = 'round'; c.strokeText(text, w2 / 2, h2 / 2 + 6); const r = rng(text.length + 5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 5, 1 + r() * 2); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 3.2, size), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.visible = false; scene.add(m); FLOORCHALK.push(m); return m; }
const CH2G = floorChalk('2G', .5), CH4 = floorChalk('4G', .45), CH6 = floorChalk('6G', .45), CH9 = floorChalk('9G', .45), CHHW = floorChalk('HOME WORLD', .32), CH2Gb = floorChalk('2G', .4);
// a tray scratch "1" (s012) and the work-line chain heap of Kirito (s025 on)
const KH = IRG.mkChain([V3(3.4, 2.4, .06), V3(3.9, 2.6, .08), V3(3.7, 2.1, .1), V3(3.3, 2.3, .12), V3(3.6, 2.5, .15)], 40); KH.visible = false;
// ---------------------------------------------------------------- per-shot actor helpers
const use = (a, x, y, yaw, keys, z = 0) => { a.root.visible = true; a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const loc = (a, v) => v.clone().sub(a.root.position).divideScalar(a.scale);   // world point -> the rig's frame (root unrotated)
const yawTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const marchBase = { hz: .9, RH: [.1, -.27, .8], cR: .8, LH: [.04, .25, .72] };
const GUARD_IDLE = tkAt(0, { hz: .9, RH: [.14, -.26, .86], LH: [.16, .2, .86], cL: .5, cR: .8, idle: 1 });
// heavy walk at 2 G: each contact key, then a knee buckle 0.12 s later (the weight lands), head down, arms hang
function heavyWalk(t0, x0, n, step, dt, base = {}) {
  const Kk = []; for (const [t, p, e] of tkWalk(t0, x0, n, step, dt, { hz: .88, lean: .16, hp: .14, ...base }, .08, .1)) { Kk.push([t, p, e]); Kk.push([t + Math.min(.14, dt * .3), { ...p, hz: p.hz - .045, lean: p.lean + .05 }, 'out']); }
  return Kk; }
// a sit pose on a seat of height zs (world), for an actor of scale k, feet forward
const sitP = (zs, k = 1, e = {}) => tkAt(0, { hz: (zs + .06) / k, lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .55], RH: [.3, -.2, .55], idle: 1, ...e });
const crowdLean = (a, x, y, z, yaw) => { use(a, x, y, yaw, [[0, tkAt(0, { hz: .88, lean: .42, hp: .35, LH: [.5, .24, .95], RH: [.5, -.24, .95], cL: .7, cR: .7, idle: 1 })]], z); a.face = 'normal, level, dash'; };
// ---------------------------------------------------------------- 2D overlay + fight kit (lib/tartarusFight417.js)
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, gouges, setGouge, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake } = tkOverlay(w, h);
const decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;   // exponential camera shake from a contact
const proj = v => S2(v);
// ---------------------------------------------------------------- shots
const SH = {};
//#include scenes/tartarus_c04_A.js
//#include scenes/tartarus_c04_B.js
//#include scenes/tartarus_c04_C.js
//#include scenes/tartarus_c04_D.js
tkInk2(scene);   // ink2 line weight on every hull built so far (cast, sets, props)
SH._stub = T => { IR.light(T); lookF(V3(0, -12, 2), V3(0, 0, 3), 30); return { set: 'ring' }; };
// ---------------------------------------------------------------- frame
const GHOSTED = new Set();
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.motion = undefined; a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); a.live = {}; a.screenFace = null; a.chainAway = null; }
  for (const o of GHOSTED) { tkGhost(o, false); tkPaper(o, false); } GHOSTED.clear();
  K.display('', 0); K.bandOn = false; K.face = 'idle';
  for (const o of [stool, TRAY, TRAY2, TRAYG, pebble, BREAD, BREAD2, SPOON, BAND, FILE, SLAB, FAC, chainIM, ...FLOORCHALK]) o.visible = false;
  BREAD.scale.set(1, 1, 1);
  for (const t2 of [TRAY, TRAY2, TRAYG]) { t2.rotation.set(0, 0, 0); t2.paste.forEach(p => p.visible = true); }
  for (const m of gouges) m.visible = false;
  CB.restoreDoors(); CB.tallyFresh(null); CB.board.visible = false; IRG.dent(0); MH.dentDecal.visible = false; MH.nearWall.visible = true;
  PUFF.begin(); SPK.begin(); GLS.begin(); for (const x of SLASH) x.hide();
  const r = (SH[S[0]] || SH._stub)(T, u);
  if (K.face && typeof K.face === 'object') Object.assign(K.face, tkSaccade(T));   // live pupils (c02, user 2026-12-16)
  SPK.end(); GLS.end();
  for (const k in SETS) SETS[k].visible = r.set === k;
  if (r.set === 'void') { scene.background = hex('#06070a'); scene.fog = null; tkLook('#ffffff', [.5, .5, .5]); for (const o of [FAC, SLAB, ...r.ghost || []]) { tkGhost(o.root || o, true); GHOSTED.add(o.root || o); } }
  for (const o of r.ghosts || []) { tkGhost(o.root || o, true, o.col || '#ffffff'); GHOSTED.add(o.root || o); }
  for (const o of r.paper || []) { tkPaper(o.root || o, true); GHOSTED.add(o.root || o); }
  MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  if (r.post) r.post(T);   // props that follow posed hands
  PUFF.ink();
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  if (r.set !== 'void') finishFx(g, T);
  paperFx(g, T, r.set === 'void' ? .35 : 1);
};
window.renderFrame(0); window.DUR = 90.4; window.READY = true;
}
