// tartarus c07 (film/tartarus/shots/c07.yml, 41 shots, 104 s). Lead scene. Year forty: Kirito is athletic now, feared; the Level Nine run; Nox stays behind.
// Blocks: A the rings, the mess hall, the guards s001-s006 (scenes/tartarus_c07_A.js); B the Warden's control room s007-s008, s012 (_B);
// C the cargo elevator and the Level Nine landing s009-s011, s013-s019 (_C); D Level Nine and the containment chamber s020-s038 (_D);
// E the junk corner after Nox s039-s042 (_E). Every shot is a pure function of absolute time T (seekable, render_par safe).
// Kirito here: jumpsuit_417, wear .55 (faded, sleeves rolled), athletic build, the bracelet band on. Contacts per docs/MOTION_RULES.md §4b.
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
//#include characters/grunt.js
//#include characters/kael.js
//#include characters/nox.js
//#include characters/lyra.js
//#include characters/nox_drone.js
//#include characters/level9_inmate.js
//#include sets/mess_hall.js
//#include sets/tartarus_corridor.js
//#include sets/industrial_rings.js
//#include sets/warden_control.js
//#include sets/cargo_elevator_c07.js
//#include sets/level_nine.js
//#include sets/junk_corner.js
//#include scenes/data/sync_tartarus_c07.js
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
const SY = SYNC_TARTARUS_C07, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
const DUR = 104.26;   // sync data duration (render_par reads this literal)
// ---------------------------------------------------------------- build
const MH = messHall(), CB = tartarusCorridor(), IRG = industrialRings(), WC = wardenControl(), CE = cargoElevatorC07(), L9 = levelNine(), JC = junkCorner(), grade = compose417(w, h);
const SETS = { mess: MH.root, corr: CB.root, rings: IRG.root, warden: WC.root, cargo: CE.root, l9: L9.root, junk: JC.root };
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .55 });
const G = [1, 2].map(i => tartarusGuard417('G' + i, { seed: i === 1 ? 7 : 2 }));   // G1 young and twitchy, G2 old with the scarred visor
const WD = warden417('W');
const GR = grunt417('GR');
const KA = kael417('KA'), NX = nox417('NX'), LY = lyra417('LY');
const R = [0, 1, 2, 3].map(i => prisonerRock417('R' + i, { seed: 3 + i * 2, scale: 1.2 + .03 * i }));
const F0 = prisonerFourarm417('F0', { seed: 4, scale: 1.18 }), I = [0, 1].map(i => prisonerInsect417('I' + i, { seed: 2 + i * 3, scale: 1.05 }));
const SPEC = [prisonerRock417, prisonerInsect417, prisonerFourarm417];
const CROWD = Array.from({ length: 12 }, (_, i) => SPEC[i % 3]('C' + i, { seed: 30 + i, lod: 'low' }));
const ALL = [K, ...G, WD, GR, KA, NX, LY, ...R, F0, ...I, ...CROWD];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) tkWarp(a, a === K ? .045 : .06, a === K ? [a.o.head] : []);   // ink2 module 3 (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();
const SLASH = [vfxSlash(), vfxSlash()], PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), GLS = vfxGlass(300), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
const LIPS = {}; for (const who of ['guard_1', 'guard_2', 'warden', 'kael', 'nox', 'lyra']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- props
const steelM = cel417('#9aa0a6', '#2b2e33', '#62676e', .6, tkPlate('#8a9097', 7101, { chips: 90 })), darkM = cel417('#3a3e45', '#0a0b0d', '#202226', .3);
const hazM = cel417('#d9a31c', '#5a3e08', '#9a7212', .3), redM = cel417('#b8343a', '#4a1013', null, .3);
// the reactor component (car-sized: 2.3 x 1.3 x 1.2 m): a ribbed drum on a frame with pipe stubs, hazard bands, a stencil; pivot at the bottom centre
const COMP = new THREE.Group(); scene.add(COMP); COMP.visible = false;
{ const drum = M(new THREE.CylinderGeometry(.55, .55, 2.0, 22).rotateZ(Math.PI / 2).translate(0, 0, .62), steelM, .01); COMP.add(drum);
  for (const x of [-.9, -.45, 0, .45, .9]) { const rib = M(new THREE.TorusGeometry(.57, .045, 6, 22).rotateY(Math.PI / 2).translate(x, 0, .62), darkM, .005); COMP.add(rib); }
  for (const x of [-1.08, 1.08]) { const cap = M(new THREE.CylinderGeometry(.42, .5, .16, 20).rotateZ(Math.PI / 2).translate(x, 0, .62), hazM, .006); COMP.add(cap); }
  for (const [x, y, z, r2, l] of [[.3, -.5, 1.05, .09, .5], [-.5, .45, 1.1, .07, .4], [.8, .2, 1.15, .06, .35]]) { const p = M(new THREE.CylinderGeometry(r2, r2, l, 10).rotateX(Math.PI / 2).translate(x, y, z + l / 2 - .1), steelM, .005); COMP.add(p); const fl = M(new THREE.CylinderGeometry(r2 * 1.5, r2 * 1.5, .05, 12).rotateX(Math.PI / 2).translate(x, y, z + l - .1), redM, .004); COMP.add(fl); }
  const skid = M(new THREE.BoxGeometry(2.1, 1.1, .12).translate(0, 0, .06), darkM, .006); COMP.add(skid);
  const st = tkStencil('R-7'), lab = new THREE.Mesh(new THREE.PlaneGeometry(.34, .2), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); lab.position.set(.22, -.565, .66); lab.rotation.set(Math.PI / 2, 0, 0); COMP.add(lab); }
const TRAY = new THREE.Group(); scene.add(TRAY); TRAY.visible = false;
{ const t2 = M(new THREE.BoxGeometry(.46, .32, .025), cel417('#9aa2aa', '#363b42', '#666c74', .7), .004); TRAY.add(t2); for (const [sx, sy, r2] of [[-.1, 0, .09], [.11, .07, .06], [.11, -.07, .05]]) { const b = M(new THREE.SphereGeometry(r2 * .85, 12, 8).scale(1, 1, .35), cel417('#a7a596', '#4c4a40', null, 0), .003); b.position.set(sx, sy, .022); TRAY.add(b); } }
const TRAYG = TRAY.clone(); scene.add(TRAYG); TRAYG.visible = false;   // Grunt's tray
const RATIONS = [0, 1, 2].map(i => { const r2 = M(new THREE.BoxGeometry(.2, .12, .07).translate(0, 0, .035), cel417(i === 1 ? '#c9b27a' : '#a7a596', '#4c4a40', null, .2), .003); r2.visible = false; scene.add(r2); return r2; });
const SPLAT = new THREE.Mesh(new THREE.CircleGeometry(.35, 18), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); const r = rng(77); c.fillStyle = '#b8b5a3'; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, rr = 34 + r() * 22; c.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); } c.fill(); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(64 + (r() - .5) * 120, 64 + (r() - .5) * 120, 3 + r() * 6, 0, 7); c.fill(); } c.strokeStyle = '#0e1015'; c.lineWidth = 3; c.stroke(); }), transparent: true, depthWrite: false }));
SPLAT.visible = false; scene.add(SPLAT);
const PASTE = M(new THREE.SphereGeometry(.07, 10, 8), cel417('#b8b5a3', '#4c4a40', null, 0), .004); PASTE.visible = false; scene.add(PASTE);
// the crooked pipe (s005): a bent run on the pillar wall; P.bend(u) 1 crooked .. 0 straight
const PIPE = new THREE.Group(); scene.add(PIPE); PIPE.visible = false;
{ const segs = []; for (let i = 0; i < 6; i++) { const s = M(new THREE.CylinderGeometry(.075, .075, .42, 10), cel417('#8f5f43', '#2c1a10', '#5c3a26', .3), .004); PIPE.add(s); segs.push(s); }
  PIPE.bend = u => { for (let i = 0; i < 6; i++) { const q = (i - 2.5) / 2.5, x = q * 1.05, z = .3 * u * (1 - q * q), dz = -2 * .3 * u * q / 2.5 / 1.05; const s = segs[i]; s.position.set(x, 0, z); s.rotation.set(0, 0, Math.PI / 2 - Math.atan(dz)); s.rotation.order = 'XYZ'; } }; PIPE.bend(1); }
const PILLAR = M(new THREE.BoxGeometry(.7, .7, 6).translate(0, 0, 3), cel417('#7a6f62', '#2b241d', '#5a5046', .4, tkPlate('#7a6f62', 7102, { chips: 120, rivets: [[.1, .05], [.9, .05], [.1, .95], [.9, .95]] })), .008); PILLAR.visible = false; scene.add(PILLAR);
const CAMDOME = new THREE.Group(); scene.add(CAMDOME); CAMDOME.visible = false;
{ const mount = M(new THREE.CylinderGeometry(.05, .05, .3, 8).rotateX(Math.PI / 2).translate(0, 0, -.15), darkM, .004); CAMDOME.add(mount);
  const head = new THREE.Group(); head.position.z = -.32; CAMDOME.add(head); CAMDOME.head = head;
  const body = M(new THREE.BoxGeometry(.34, .16, .16), cel417('#d8dce0', '#4a4e55', '#8a8f97', .5), .004); head.add(body);
  const lens = M(new THREE.CylinderGeometry(.06, .07, .06, 16).rotateZ(Math.PI / 2).translate(.19, 0, 0), darkM, .003); head.add(lens);
  const iris = new THREE.Mesh(new THREE.CircleGeometry(.045, 16), new THREE.MeshBasicMaterial({ color: hex('#ff3030'), toneMapped: false })); iris.position.set(.222, 0, 0); iris.rotation.y = Math.PI / 2; head.add(iris); CAMDOME.iris = iris; }
for (const o of [COMP, TRAY, TRAYG, PIPE, PILLAR, CAMDOME, ...RATIONS]) o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.layers.enable(1); } });
// ---------------------------------------------------------------- per-shot actor helpers
const use = (a, x, y, yaw, keys, z = 0) => { a.root.visible = true; a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const loc = (a, v) => v.clone().sub(a.root.position).divideScalar(a.scale);   // world point -> the rig's frame (root unrotated)
const yawTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const GUARD_IDLE = tkAt(0, { hz: .9, RH: [.14, -.26, .86], LH: [.16, .2, .86], cL: .5, cR: .8, idle: 1 });
// Kirito's year-40 walk: unhurried, heavy-footed but upright (2 G is nothing now); contact keys + a small settle; arms swing low
function kWalk(t0, x0, n, step, dt, base = {}) {
  const Kk = []; for (const [t, p, e] of tkWalk(t0, x0, n, step, dt, { hz: .92, lean: .04, hp: -.04, ...base }, .1, .1)) { Kk.push([t, p, e]); Kk.push([t + Math.min(.12, dt * .3), { ...p, hz: p.hz - .02 }, 'out']); }
  return Kk; }
const crowdStand = (a, x, y, yaw, e = {}) => { use(a, x, y, yaw, [[0, tkAt(0, { hz: .88, lean: .08, hp: .05, idle: 1, ...e })]]); a.face = 'normal, raised, o'; };
// ---------------------------------------------------------------- 2D overlay + fight kit (lib/tartarusFight417.js)
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, gouges, setGouge, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake } = tkOverlay(w, h);
const decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;
const proj = v => S2(v);
// a white chalk-line car (side view) centred at screen (x, y), width cw px; drawn on, prog 0..1
function ghostCar(x, y, cw, a, prog = 1) {
  if (a <= 0) return; const P = [[-.5, .18], [-.47, -.02], [-.3, -.06], [-.18, -.26], [.16, -.26], [.3, -.06], [.48, -.03], [.5, .18], [.34, .18], [.3, .1], [.2, .1], [.16, .18], [-.16, .18], [-.2, .1], [-.3, .1], [-.34, .18], [-.5, .18]];
  const n = Math.max(2, Math.round(P.length * prog)); g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 3.2 * PX; g.lineJoin = 'round'; g.lineCap = 'round'; g.shadowColor = 'rgba(255,255,255,.7)'; g.shadowBlur = 8 * PX;
  g.beginPath(); for (let i = 0; i < n; i++) { const [px, py] = P[i]; i ? g.lineTo(x + px * cw, y + py * cw) : g.moveTo(x + px * cw, y + py * cw); } g.stroke();
  if (prog > .9) for (const wx of [-.25, .25]) { g.beginPath(); g.arc(x + wx * cw, y + .17 * cw, .075 * cw, 0, 7); g.stroke(); }
  g.restore(); }
// ---------------------------------------------------------------- shots
const SH = {};
//#include scenes/tartarus_c07_A.js
//#include scenes/tartarus_c07_B.js
//#include scenes/tartarus_c07_C.js
//#include scenes/tartarus_c07_D.js
//#include scenes/tartarus_c07_D2.js
//#include scenes/tartarus_c07_E.js
tkInk2(scene);
SH._stub = T => { IRG.light(T); lookF(V3(0, -8, 2), V3(0, 0, 1.5), 30); return { set: 'rings', after: () => { g.save(); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, h * .42, w, h * .16); g.fillStyle = '#fff'; g.font = `700 ${40 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('c07 ' + (SHOTS.find(s => T >= s[1] && T < s[2]) || ['?'])[0] + ' (not built yet)', w / 2, h / 2 + 14 * PX); g.restore(); } }; };
// ---------------------------------------------------------------- frame
const RESET = [COMP, TRAY, TRAYG, SPLAT, PASTE, PIPE, PILLAR, CAMDOME, ...RATIONS];
const GHOSTED = new Set();
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.motion = undefined; a.cadence = undefined; a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); a.live = {}; a.screenFace = null; }
  for (const o of GHOSTED) { tkGhost(o, false); tkPaper(o, false); } GHOSTED.clear();
  K.display('', 0); K.bandOn = true; K.face = 'idle';
  for (const o of RESET) { o.visible = false; o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); }
  IRG.dent(0); MH.dentDecal.visible = false; WC.stamp.position.copy(WC.stampHome); WC.stamp.rotation.set(0, 0, 0); WC.slip.visible = true; WC.slip.position.set(4.4, 1.95, 1.052); WC.slip.rotation.set(0, 0, .08); WC.slip.scale.setScalar(1); STAMPMARK.visible = false; MH.nearWall.visible = true;
  CE.shaft.visible = false; CRATE.visible = false; BOLT.visible = false; HOLE.visible = false; SLAB7.visible = false; for (const m of CEIL) m.visible = false; HOOK9.visible = false; L9.barrier(0); L9.lever(0); L9.crack(0); L9.readout('CONTAINMENT\nNOMINAL', '#40ff70'); if (NX.o.cube.parent === scene) { NX.o.cube.scale.setScalar(1); } INM.root.visible = false; ND.root.visible = false; BOWL.visible = false; DRIVER.visible = false; NX.cubeGlow = 0; if (NX.o.cube.parent === scene) NX.o.cube.visible = true; JC.mean.visible = true; for (const b of [...BAG, ...SLIPS]) { b.visible = false; b.scale.set(1, 1, 1); } NX.cubeAt = 'belt'; NX.wrenchAt = 'belt'; LY.cup = null; L9.beam.visible = false; L9.housing(0); L9.turbines[0].hous.visible = true;
  PUFF.begin(); SPK.begin(); GLS.begin(); for (const x of SLASH) x.hide();
  const r = (SH[S[0]] || SH._stub)(T, u);
  if (K.face && typeof K.face === 'object') Object.assign(K.face, tkSaccade(T));   // live pupils
  SPK.end(); GLS.end();
  for (const k in SETS) SETS[k].visible = r.set === k;
  for (const o of r.ghosts || []) { tkGhost(o.root || o, true, o.col || '#ffffff'); GHOSTED.add(o.root || o); }
  MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  if (r.post) r.post(T);   // props that follow posed hands
  PUFF.ink();
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  finishFx(g, T);
  paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = DUR; window.READY = true;
}
