// tartarus c05 (film/tartarus/shots/c05.yml, 65 shots, 167.58 s). Chunk session c05. Fights at effort high (docs/TEAM.md), contacts per docs/MOTION_RULES.md §4b.
// Blocks: A the rings and the cargo elevator s001-s007 (scenes/tartarus_c05_A.js), B the first lessons in Kael's gravity chamber s008-s017 (_B),
// C the montage: tally wall, med pods, years 2-7, 5G s018-s030 (_C), D the prisoners, Nox and Lyra s031-s049 (_D),
// E training panels, 10G, the throw, the team, the subscribe gag s050-s070 (_E). Every shot is a pure function of absolute time T (seekable, render_par safe).
// Kirito: jumpsuit_417 slim (years 0-20, wear grows) until s060; toned from s061 (CURRENT.md: slim -> toned from c05_s061 -> athletic from c07).
// Sets: industrial_rings, tartarus_corridor (cell 417 tally wall), mess_hall, outline void, and new: cargo_elevator, gravity_chamber, med_pod_bay, junk_corner.
// Cast: Kirito, Kael, guards, prisoners (rock, insect, four-arm, darkeye, crowd), and new: Nox, Lyra, Nox's drone, Nox's junk robots.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/tartarus_guard.js
//#include characters/prisoner_rock.js
//#include characters/prisoner_insect.js
//#include characters/prisoner_fourarm.js
//#include characters/prisoner_darkeye.js
//#include characters/warden.js
//#include characters/kael.js
//#include characters/nox.js
//#include characters/lyra.js
//#include characters/nox_drone.js
//#include characters/nox_robot.js
//#include sets/industrial_rings.js
//#include sets/tartarus_corridor.js
//#include sets/mess_hall.js
//#include sets/cargo_elevator.js
//#include sets/gravity_chamber.js
//#include sets/med_pod_bay.js
//#include sets/junk_corner.js
//#include scenes/data/sync_tartarus_c05.js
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
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C05, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const DUR5 = SY.duration;
// ---------------------------------------------------------------- build: sets
const IRG = industrialRings(), CB = tartarusCorridor(), MH = messHall(), CE = cargoElevator(), GC = gravityChamber(), MP = medPodBay(), JC = junkCorner(), grade = compose417(w, h);
JC.ceilHole = () => {}; JC.sketch = on => { JCSK.visible = !!on; };   // c06's junk corner has no ceiling hole; the chalk robot sketch is ours, on the planning table
const JCSK = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, map: texCanvas(512, 320, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 7; c.lineCap = 'round';
  c.strokeRect(190, 70, 130, 120); c.beginPath(); c.arc(255, 45, 26, 0, 7); c.moveTo(190, 100); c.lineTo(110, 70); c.moveTo(320, 100); c.lineTo(400, 70); c.stroke(); for (const x of [90, 420]) { c.beginPath(); c.arc(x, 62, 28, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(220, 190); c.lineTo(205, 280); c.moveTo(290, 190); c.lineTo(305, 280); c.stroke(); }) }));
JCSK.position.set(-.05, 2.05, .735); JCSK.rotation.z = -.3; JCSK.visible = false; JC.root.add(JCSK);
const SETS = { rings: IRG.root, corr: CB.root, mess: MH.root, elev: CE.root, gc: GC.root, pods: MP.root, junk: JC.root };
// ---------------------------------------------------------------- build: cast
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .25, build: 'slim' });   // years 0-20 (s003-s060)
const KT = kiritoJumpsuit417({ home: [V3(), 0], wear: .5 }); KT.id = KT.who = 'KT'; HOME.KT = [V3(), 0]; KEYS.KT = KEYS.K.slice();   // toned, year 20 (s061 on)
const KG = kiritoJumpsuit417({ home: [V3(), 0], wear: 0, build: 'slim' }); KG.id = KG.who = 'KG'; HOME.KG = [V3(), 0]; KEYS.KG = KEYS.K.slice();   // ghosts: the skinny Part 4 silhouette, memories
const KA = kael417('KA'), KAG = kael417('KAG');   // Kael; KAG = his white-outline memory double (s068)
const G = [1, 2].map(i => tartarusGuard417('G' + i, { seed: i + 2 }));
const R0 = prisonerRock417('R0', { seed: 3, scale: 1.3 }), I0 = prisonerInsect417('I0', { seed: 2, scale: 1.05 }), F0 = prisonerFourarm417('F0', { seed: 4, scale: 1.18 }), DE = prisonerDarkeye417('DE', { seed: 1 });
const SPEC = [prisonerRock417, prisonerInsect417, prisonerFourarm417, prisonerDarkeye417];
const CROWD = Array.from({ length: 16 }, (_, i) => SPEC[i % 4]('C' + i, { seed: 30 + i, lod: 'low' }));
const NX = nox417('NX'), LY = lyra417('LY');
const NDC = noxDrone417('ND');   // c06's drone: update(t, { pos, aim, mood, laser, beep, visible }); the c05 shots drive it through this adapter
const ND = { root: NDC.root, on: false, pos: V3(), yaw: 0, las: null, mood: 'calm', bp: 0, scr: null, fl: 0,
  set(pos, yaw) { this.on = true; this.pos.copy(pos); this.yaw = yaw; }, laser(on, tgt) { this.las = on ? tgt.clone() : null; }, screen(k) { this.scr = k; this.mood = k === 'happy' ? 'happy' : 'calm'; },
  beep(u) { this.bp = u; }, flash(u) { this.fl = u; }, focus() {}, lensPos() { return this.pos.clone().addScaledVector(fwdOf(this.yaw), .2); },
  reset() { this.on = false; this.las = null; this.scr = null; this.mood = 'calm'; this.bp = 0; this.fl = 0; },
  apply(T) { NDC.update(T, this.on ? { pos: this.pos, aim: this.pos.clone().addScaledVector(fwdOf(this.yaw), 2), mood: this.mood, laser: this.las, beep: this.bp, visible: true } : { pos: V3(0, 0, -50), visible: false }); },
  overlay() { if (!this.on || this.scr !== 'bell') return; const c = proj(this.pos.clone().add(V3(0, 0, -.06)).addScaledVector(fwdOf(this.yaw), .2)), s = 55 * PX;   /* the drone's little screen: a bell and SUBSCRIBE */
    g.save(); g.fillStyle = '#c8302a'; g.strokeStyle = '#0E1015'; g.lineWidth = 4 * PX; g.beginPath(); g.roundRect(c[0] - s, c[1] - s * .42, s * 2, s * .84, 10 * PX); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(c[0] - s * .62, c[1] - s * .05, s * .2, Math.PI, 0); g.lineTo(c[0] - s * .4, c[1] + s * .15); g.lineTo(c[0] - s * .84, c[1] + s * .15); g.fill(); g.beginPath(); g.arc(c[0] - s * .62, c[1] + s * .22, s * .06, 0, 7); g.fill();
    g.font = `800 ${Math.round(s * .27)}px "DejaVu Sans", sans-serif`; g.fillText('SUBSCRIBE', c[0] - s * .32, c[1] + s * .1); g.restore(); } };
// Nox's hand items that c06's nox has no mesh for (the wrench is his own: a.wrenchAt); Lyra's spinning bolt
const SCREWD = ['L', 'R'].map(() => { const sd = new THREE.Group(); sd.add(M(new THREE.CylinderGeometry(.018, .018, .09, 8).rotateX(Math.PI / 2), cel417('#d24a3a', '#4a1410', null, .4), .002), M(new THREE.CylinderGeometry(.005, .005, .12, 6).rotateX(Math.PI / 2).translate(0, 0, .1), cel417('#c8ccd2', '#4c525c', null, .9), .001)); scene.add(sd); sd.visible = false; return sd; });
const SCRAP = M(new THREE.BoxGeometry(.1, .06, .012), cel417('#9aa0a8', '#3a3e46', null, .6), .002); SCRAP.visible = false;
const NXBREAD = M(new THREE.SphereGeometry(.06, 12, 8).scale(1.3, .85, .7), cel417('#d8a86a', '#6a4220', '#a5743e', .3), .003); NXBREAD.visible = false;
const VAC = vacuumFists417('VAC'), FORK = forkliftMean417('FORK'), FB = [0, 1, 2].map(i => fistBot417('FB' + i, { seed: i })), TOAST = toaster417('TOAST');
const BOTS = [VAC, FORK, ...FB, TOAST];
const ALL = [K, KT, KG, KA, KAG, ...G, R0, I0, F0, DE, ...CROWD, NX, LY];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) tkWarp(a, [K, KT, KG].includes(a) ? .045 : .06, [K, KT, KG].includes(a) ? [a.o.head] : []);   // ink2 module 3 (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();
const PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), GLS = vfxGlass(300), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
const LIPS = {}; for (const who of ['kael', 'nox', 'lyra']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- props
const steelM = cel417('#c8ccd2', '#4c525c', '#8e949d', .9), rustM = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3);
const CHAIN_N = 40, chainIM = new THREE.InstancedMesh(new THREE.TorusGeometry(.055, .016, 6, 12).scale(1, 1.5, 1), cel417('#9a9ea4', '#2c2e33', '#64686e', .8), CHAIN_N); chainIM.castShadow = true; scene.add(chainIM); chainIM.visible = false;
const chainM4 = new THREE.Matrix4(), chainQ = new THREE.Quaternion(), chainQ2 = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), Math.PI / 2);
function setChain(pts, n = CHAIN_N, scale = 1) { const cv2 = new THREE.CatmullRomCurve3(pts); for (let i = 0; i < CHAIN_N; i++) { if (i >= n) { chainM4.makeScale(0, 0, 0); chainIM.setMatrixAt(i, chainM4); continue; } const u = i / (n - 1), p = cv2.getPointAt(u), tg = cv2.getTangentAt(u); chainQ.setFromUnitVectors(V3(0, 1, 0), tg); if (i % 2) chainQ.multiply(chainQ2); chainM4.compose(p, chainQ, V3(scale, scale, scale)); chainIM.setMatrixAt(i, chainM4); } chainIM.instanceMatrix.needsUpdate = true; chainIM.visible = true; }
const crateM = cel417('#8a7a5a', '#3a2c18', '#5f5038', .2, tkPlate('#8a7a5a', 551, { chips: 30 }));
const mkCrate = (s = .7) => { const c = M(new THREE.BoxGeometry(s, s, s).translate(0, 0, s / 2), crateM, .008); for (const z of [.18, .82]) { const band = M(new THREE.BoxGeometry(s * 1.02, s * 1.02, .05), cel417('#55585d', '#1a1b1e', null, .5), .004); band.position.z = s * z; c.add(band); } c.visible = false; return c; };
const CRATE = mkCrate(.8), CRATES4 = [0, 1, 2, 3].map(() => mkCrate(.42));
const BAR = M(new THREE.CylinderGeometry(.025, .025, 1.2, 10).rotateZ(Math.PI / 2), steelM, .004); BAR.visible = false;   // the steel bar (s031)
const KNOT = M(new THREE.TorusKnotGeometry(.09, .022, 64, 8, 2, 3), steelM, .004); KNOT.visible = false;   // the knotted bar (s031-s032)
const BREAD = M(new THREE.SphereGeometry(.08, 14, 10).scale(1.3, .85, .7), cel417('#d8a86a', '#6a4220', '#a5743e', .3), .004); BREAD.visible = false;
const CRUST = M(new THREE.SphereGeometry(.035, 10, 8).scale(1.2, .8, .6), cel417('#c8904e', '#5a3418', null, .3), .003); CRUST.visible = false;
const RATION = M(new THREE.BoxGeometry(.16, .1, .06), cel417('#b9b08e', '#4c4630', null, .2), .003); RATION.visible = false;
const BOLTS = [0, 1, 2].map(() => { const b = new THREE.Group(); const hx = M(new THREE.CylinderGeometry(.022, .022, .016, 6).rotateX(Math.PI / 2), steelM, .003); const sh = M(new THREE.CylinderGeometry(.009, .009, .07, 8).rotateX(Math.PI / 2).translate(0, 0, -.04), steelM, .002); b.add(hx, sh); scene.add(b); b.visible = false; return b; });
const DARKL = new THREE.PointLight(0x8a9ad0, 0, 7, 1.4); scene.add(DARKL);   // a faint cool key for the dark corridor (s034)
const CUPP = M(new THREE.CylinderGeometry(.04, .034, .1, 14).rotateX(Math.PI / 2), cel417('#c9c2b0', '#4c4636', null, .6), .003); CUPP.visible = false;   // the falling cup (s041) before she catches it
const TOASTS = [0, 1].map(() => { const t2 = M(new THREE.BoxGeometry(.11, .02, .12), cel417('#c98a46', '#5a3418', '#8e5a2a', .2), .003); t2.visible = false; return t2; });
const FLOORCHALK = []; function floorChalk(text, size = .6, aspect = 3.2) { const tx = texCanvas(512, Math.round(512 / aspect), (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.font = `700 ${Math.round(h2 * .66)}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = Math.max(5, h2 * .06); c.lineJoin = 'round'; c.strokeText(text, w2 / 2, h2 / 2 + 4); const r = rng(text.length + 5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 5, 1 + r() * 2); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * aspect, size), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.visible = false; scene.add(m); FLOORCHALK.push(m); return m; }
const CH3G = floorChalk('3G', .55, 2), CH5G = floorChalk('5G', .55, 2), CH10 = floorChalk('10G = 10 × EARTH', .3, 7), CHREP = floorChalk('STANDING = 1 REP', .26, 7), CHLAP = floorChalk('|||| |||| ||', .3, 4.5), CHX2 = floorChalk('×2 SIZE', .3, 3.4);
const chalkAt = (m, x, y, rotZ = 0, z = .006) => { m.visible = true; m.position.set(x, y, z); m.rotation.set(0, 0, rotZ); };
// a chalk line on the floor, start to end (s024): a thin white strip that draws itself
const CHLINE = new THREE.Mesh(new THREE.PlaneGeometry(1, .05), new THREE.MeshBasicMaterial({ color: '#f4f2ea', transparent: true, opacity: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); CHLINE.visible = false; scene.add(CHLINE);
// ---------------------------------------------------------------- the tally wall of cell 417 (BIBLE §3 anchor 2): grows from the c04 seed (25 marks low by the bunk) across back wall -> right wall -> left wall -> ceiling
const TALLY = (() => { const meshes = CB.tallyMeshes, cache = new Map(), order = [];   // meshes: [back, side -1, side +1, ceiling]
  const cols = 13, rows = 22;   // bundle grid per surface (texture 2048 x 1024)
  for (let s = 0; s < 4; s++) { const cells = []; const sx = s === 0 ? 9.5 : s === 1 ? 0 : s === 2 ? cols - 1 : cols / 2, sy = s === 0 ? 15 : s === 3 ? 0 : rows - 3;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) cells.push([i, j, Math.hypot((i - sx) * 1.6, j - sy) + tkHash01(i * 31 + j * 7 + s) * 1.5]);
    cells.sort((a, b) => a[2] - b[2]); order.push(cells); }
  const tex = (s, f, fresh) => { const key = s + ':' + Math.round(f * 60) + ':' + fresh; if (cache.has(key)) return cache.get(key);
    const c2 = document.createElement('canvas'); c2.width = 2048; c2.height = 1024; const c = c2.getContext('2d'), r = rng(100 + s); c.fillStyle = '#868c94'; c.fillRect(0, 0, 2048, 1024); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * .08})`; c.fillRect(r() * 2048, r() * 1024, 3, 3); }
    const n = Math.floor(order[s].length * Math.round(f * 60) / 60); c.lineCap = 'round';
    for (let q = 0; q < n; q++) { const [i, j] = order[s][q], bx = 70 + i * 150 + (j % 2) * 18, by = 30 + j * 44, r2 = rng(i * 97 + j * 13 + s * 7), nf = q >= n - fresh;
      c.strokeStyle = nf ? 'rgba(255,255,250,.98)' : `rgba(240,240,232,${.62 + r2() * .3})`; c.shadowColor = nf ? 'rgba(220,240,255,.8)' : 'transparent'; c.shadowBlur = nf ? 10 : 0; c.lineWidth = 5 + r2() * 1.5;
      for (let k = 0; k < 4; k++) { const xx = bx + k * 20 + (r2() - .5) * 4; c.beginPath(); c.moveTo(xx, by); c.lineTo(xx + (r2() - .5) * 5, by + 34); c.stroke(); }
      c.beginPath(); c.moveTo(bx - 10, by + 30); c.lineTo(bx + 76, by + 6); c.stroke(); }
    const t2 = new THREE.CanvasTexture(c2); t2.colorSpace = THREE.SRGBColorSpace; const m = cel417('#ffffff', '#3a3d42', '#8a8f97', 0, t2); cache.set(key, m); return m; };
  return (back, right = 0, left = 0, ceil = 0, fresh = 0) => { const f = [back, right, left, ceil]; meshes.forEach((m, i) => { const s = i === 0 ? 0 : i === 1 ? 2 : i === 2 ? 1 : 3; m.material = tex(s, clamp(f[s], 0, 1), s === 0 || f[s] < 1 ? fresh : 0); }); };
})();
// ---------------------------------------------------------------- per-shot actor helpers
const use = (a, x, y, yaw, keys, z = 0) => { a.root.visible = true; a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const loc = (a, v) => { a.root.updateMatrixWorld(true); return a.root.worldToLocal(v.clone()); };   // world point -> the rig's frame: place the root (position, rotation) BEFORE calling
const yawTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const GUARD_IDLE = tkAt(0, { hz: .9, RH: [.14, -.26, .86], LH: [.16, .2, .86], cL: .5, cR: .8, idle: 1 });
// tip an actor about the axis through its feet: + = forward (face down), - = backward (on the back); lift raises the root (half the body depth when flat)
function tip(a, yaw, ang, lift = 0, slide = 0) { const ax = leftOf(yaw); if (ang < 0) ax.negate(); a.root.quaternion.setFromAxisAngle(ax.normalize(), Math.abs(ang)); a.root.position.z += lift; a.root.position.addScaledVector(fwdOf(yaw), slide); }
// heavy-gravity poses in Kirito units (feet at the origin, facing +x of the yaw frame)
const P_LIE = (e = {}) => tkAt(0, { hz: .93, lean: 0, hp: -.1, LF: [.02, .1], RF: [-.02, -.1], LH: [.55, .22, 1.45], RH: [.5, -.24, 1.42], cL: .5, cR: .5, idle: 0, ...e });   // flat body (tipped +PI/2 afterwards), arms up past the head
// hand z in P_KNEE / P_PUSH is height above the floor (the rig puts hands relative to the hip height: z + hz - .8)
const floorHands = (e, hz, L0, R0) => { const L = e.LH || L0, R = e.RH || R0; return { LH: [L[0], L[1], L[2] + .8 - hz], RH: [R[0], R[1], R[2] + .8 - hz] }; };
const P_KNEE = (e = {}) => { const hz = e.hz ?? .52; return tkAt(0, { hz, lean: .38, hp: .2, LF: [.3, .14], RF: [-.34, -.13], RFz: 0, cL: .7, cR: .6, idle: 1, ...e, ...floorHands(e, hz, [.34, .2, .4], [.3, -.2, .32]) }); };   // down on one knee, one palm on the floor
const P_PUSH = (e = {}) => { const hz = e.hz ?? .45; return tkAt(0, { hz, lean: 1.25, hp: -.35, LF: [-.8, .12], RF: [-.8, -.12], cL: .1, cR: .1, idle: 0, ...e, ...floorHands(e, hz, [.55, .22, .03], [.55, -.22, .03]) }); };   // the push-up on hands and toes
const P_STAND = (e = {}) => tkAt(0, { hz: .88, lean: .08, hp: .1, LF: [.1, .15], RF: [-.1, -.15], LH: [.06, .26, .7], RH: [.06, -.26, .7], cL: .6, cR: .6, idle: 1, ...e });
const sitP = (zs, k = 1, e = {}) => tkAt(0, { hz: (zs + .06) / k, lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .55], RH: [.3, -.2, .55], idle: 1, ...e });
const crowdUse = (a, x, y, yaw, keys, z = 0, face = 'normal, level, dash') => { use(a, x, y, yaw, keys, z); a.face = face; a.live = { blink: blinkAt(z + x * 3.1, a.id.length + Math.round(x * 7)) }; };
POSE_LIFE = (who, p, t) => { if (!(p.idle > 0)) return p; const s = who.length * 1.7 + who.charCodeAt(who.length - 1) * .37, k = p.idle;
  const q = Object.assign({}, p); q.hyw = (p.hyw || 0) + k * .1 * Math.sin(t * .8 + s); q.hp = (p.hp || 0) + k * .03 * Math.sin(t * 1.1 + s * 2);
  for (const sd of ['L', 'R']) { const h = p[sd + 'H']; if (h) q[sd + 'H'] = [h[0] - k * .008 * (1 + Math.sin(t * .9 + s + (sd === 'L' ? 0 : 1.3))), h[1], h[2] + k * .016 * Math.sin(t * 1.3 + s * 1.5 + (sd === 'L' ? .7 : 0))]; }
  return q; };
// ---------------------------------------------------------------- 2D overlay + fight kit (lib/tartarusFight417.js)
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, gouges, setGouge, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake } = tkOverlay(w, h);
const faceDir = a => ap(a.J.Mh, 1, 0, 0).applyQuaternion(a.root.quaternion).normalize();   // where a posed head's face points (world)
const inRoom = (p, R = 4.55) => { const r = Math.hypot(p.x, p.y); if (r > R) p.multiplyScalar(R / r); return p; };   // keep a camera inside the round chamber
const decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;
const proj = v => S2(v);
// white outline of a human skeleton (s022, s060): screen-space, feet at (fx, fy), height hh; crumple 0..1 folds it like paper
function ghostSkeleton(fx, fy, hh, a, crumple = 0, limit = null) { if (a <= 0) return; g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 2.4 * PX; g.shadowColor = '#fff'; g.shadowBlur = 8 * PX; g.lineCap = 'round';
  const s = hh, c = crumple, wob = (i) => c * (tkHash01(i * 7.3) - .5) * s * .25, sq = 1 - .62 * c;
  const P = (x, y, i = 0) => [fx + x * s + wob(i), fy - y * s * sq + Math.abs(wob(i + 9)) * .6];
  const L = (pts, i) => { g.beginPath(); pts.forEach((p, k) => { const q = P(p[0], p[1], i + k); k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); };
  { const hc = P(0, .92, 1); g.beginPath(); g.ellipse(hc[0], hc[1], s * .055, s * .07 * sq, c * .6, 0, 7); g.stroke(); }
  L([[0, .84], [0, .5]], 2); for (let k = 0; k < 5; k++) L([[-.09 + k * .004, .78 - k * .05], [0, .76 - k * .05], [.09 - k * .004, .78 - k * .05]], 10 + k);   // spine, ribs
  L([[-.13, .8], [.13, .8]], 20); L([[-.13, .8], [-.17, .62], [-.19, .45]], 21); L([[.13, .8], [.17, .62], [.19, .45]], 22);
  L([[-.09, .5], [.09, .5], [.06, .44], [-.06, .44], [-.09, .5]], 23); L([[-.06, .46], [-.08, .25], [-.08, .02]], 24); L([[.06, .46], [.08, .25], [.08, .02]], 25);
  if (limit) { const y = fy - limit * s; g.strokeStyle = `rgba(255,70,60,${a})`; g.shadowColor = '#ff4a3a'; g.lineWidth = 3 * PX; g.beginPath(); g.moveTo(fx - s * .35, y); g.lineTo(fx + s * .35, y); g.stroke();
    g.font = `700 ${Math.round(s * .07)}px "DejaVu Sans", sans-serif`; g.fillStyle = `rgba(255,90,80,${a})`; g.fillText('LIMIT', fx + s * .37, y + s * .025); }
  g.restore(); }
// ---------------------------------------------------------------- shots
const PROPS = [...SCREWD, SCRAP, NXBREAD, CRATE, ...CRATES4, BAR, KNOT, BREAD, CRUST, RATION, ...BOLTS, CUPP, ...TOASTS, chainIM, CHLINE, ...FLOORCHALK];   // hidden every frame; blocks push their own
const SH = {};
//#include scenes/tartarus_c05_A.js
//#include scenes/tartarus_c05_B.js
//#include scenes/tartarus_c05_C.js
//#include scenes/tartarus_c05_D.js
//#include scenes/tartarus_c05_E.js
tkInk2(scene);   // ink2 line weight on every hull built so far (cast, sets, props)
SH._stub = T => { GC.light(T, { preset: 'lamps' }); lookF(V3(0, -4.5, 1.6), V3(0, 0, 1.2), 30); return { set: 'gc' }; };
// ---------------------------------------------------------------- frame
const GHOSTED = new Set();
function frameOnce(T, fn, u) {   // reset the per-frame state, run one shot function, pose, render and finish into g
  cache.clear();
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.motion = undefined; a.root.rotation.set(0, 0, 0); a.root.quaternion.identity(); a.root.scale.setScalar(a.scale); a.live = {}; }
  for (const b of BOTS) b.root.visible = false; ND.reset(); JC.vacuum.visible = JC.forklift.visible = true; JCSK.visible = false;
  for (const o of GHOSTED) { tkGhost(o, false); tkPaper(o, false); } GHOSTED.clear();
  for (const k of [K, KT, KG]) { k.display('', 0); k.bandOn = true; k.face = 'idle'; }
  DARKL.intensity = 0; if (typeof LY !== 'undefined') LY.wantCup = null;
  for (const o of PROPS) o.visible = false; if (typeof bendMesh !== 'undefined' && bendMesh) bendMesh.visible = false;
  for (const m of gouges) m.visible = false;
  CB.restoreDoors(); CB.tallyFresh(null);
  PUFF.begin(); SPK.begin(); GLS.begin();
  const r = fn(T, u);
  for (const k of [K, KT]) if (k.face && typeof k.face === 'object') Object.assign(k.face, tkSaccade(T));   // live pupils (c02, user 2026-12-16)
  SPK.end(); GLS.end();
  for (const k in SETS) SETS[k].visible = r.set === k;
  if (r.set === 'void') { scene.background = hex('#06070a'); scene.fog = null; tkLook('#ffffff', [.5, .5, .5]); for (const o of r.ghost || []) { tkGhost(o.root || o, true); GHOSTED.add(o.root || o); } }
  for (const o of r.ghosts || []) { tkGhost(o.root || o, true, o.col || '#ffffff'); GHOSTED.add(o.root || o); }
  MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  if (r.post) r.post(T);   // props and cameras that follow posed joints
  ND.apply(T);
  if (LY.root.visible && LY.wantBolt) { const b = BOLTS[2]; b.visible = true; b.position.copy(LY.W['wr' + LY.wantBolt]).add(V3(0, 0, .06)); b.rotation.set(T * 14, .6, 0); }   // the bolt spinning in her fingers
  if (NX.root.visible) for (const sd of ['L', 'R']) { const it = (NX.tool || {})[sd], wr = NX.W['wr' + sd], el = NX.W['el' + sd]; if (!wr) continue; const d = d0(wr.clone().sub(el)), p = wr.clone().addScaledVector(d, .05);
    if (it === 'screwdriver') { const s2 = SCREWD[sd === 'L' ? 0 : 1]; s2.visible = true; s2.position.copy(p); s2.quaternion.setFromUnitVectors(ZUP, d.clone().add(V3(0, 0, .6)).normalize()); }
    else if (it === 'scrap') { SCRAP.visible = true; SCRAP.position.copy(p).add(V3(0, 0, .03)); SCRAP.rotation.set(T * 3, 0, .4); }
    else if (it === 'bread') { NXBREAD.visible = true; NXBREAD.position.copy(p).add(V3(0, 0, .02)); } }
  PUFF.ink();
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  ND.overlay();
  if (r.set !== 'void') finishFx(g, T);
  paperFx(g, T, r.set === 'void' ? .35 : 1);
  return r;
}
// ---------------------------------------------------------------- motion QA (docs/MOTION_RULES.md §2): scenes/qa_tartarus_c05.js prints merged problem ranges
// FOOT_SLIDE a planted foot (on the ground, same home, not stepping, body not tipped) moves > 2.5 cm in 1/15 s; OVERREACH a wrist target > 1.15 x arm length;
// HEAD_CLASH two heads overlap outside the shot's declared contacts; STILL a visible character whose wrists move < 1.5 cm and head < 3.5 deg for > 1.5 s.
window.QA = (t0 = 0, t1 = DUR5, fps = 15) => {
  const ev = [], last = {}, still = {};
  for (let f = Math.round(t0 * fps); f < t1 * fps; f++) {
    const T = f / fps, S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1], fn = SH[S[0]] || SH._stub;
    if (fn.panels) continue;
    cache.clear(); for (const a of ALL) { a.root.visible = false; a.freezeAt = undefined; a.motion = undefined; a.root.quaternion.identity(); a.root.scale.setScalar(a.scale); a.live = {}; }
    for (const o of PROPS) o.visible = false; PUFF.begin(); SPK.begin(); GLS.begin();
    const r = fn(T, u); SPK.end(); GLS.end(); MOTION.begin(); const vis = ALL.filter(a => a.root.visible); for (const a of vis) MOTION.pose(a, a.freezeAt ?? T);
    if (u < .07) { for (const k in last) delete last[k]; for (const k in still) delete still[k]; }
    const tipped = a => Math.abs(a.root.quaternion.w) < .999;
    for (const a of vis) { const J = a.J, W = a.W; if (!J || !W) continue;
      for (const sd of ['L', 'R']) {
        const p2 = J.p, hl = p2[sd + 'H'], g0 = V3(J.hip.x, J.hip.y, 0); let want = g0.add(ap(J.Y, hl[0], hl[1], hl[2] + (p2.hz - .8))); const wt = p2['w' + sd]; if (wt && wt[3] > 0) want.lerp(V3(wt[0], wt[1], wt[2]), Math.min(wt[3], 1));
        const ratio = J['sh' + sd].distanceTo(want) / (DIM.ua + DIM.fa); if (ratio > 1.15) ev.push([T, S[0], 'OVERREACH', a.id + sd, +ratio.toFixed(2)]);
        const an = W['an' + sd], key = a.id + sd, hk = a.root.position.toArray().map(x => x.toFixed(3)).join();
        const st = p2['_step' + sd], ft = (p2[sd + 'F'] || []).join(), stepping = (st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1])) || (last[key] && last[key].ft !== ft);
        if (last[key] && last[key].hk === hk && !tipped(a) && !p2.air && an.z < .16 * a.scale && last[key].p.z < .16 * a.scale) { const mv = Math.hypot(an.x - last[key].p.x, an.y - last[key].p.y); if (mv > .025 && !stepping) ev.push([T, S[0], 'FOOT_SLIDE', key, +mv.toFixed(3)]); }
        last[key] = { p: an.clone(), hk, ft };
      }
      const k2 = a.id, hd = W.hc.clone(), wr = W.wrL.clone().add(W.wrR), yaw = Math.atan2(ap(J.Mh, 1, 0, 0).y, ap(J.Mh, 1, 0, 0).x);
      const s0 = still[k2]; if (!s0 || s0.wr.distanceTo(wr) > .015 || Math.abs(yaw - s0.yaw) > .061) still[k2] = { t: T, wr, yaw }; else if (T - s0.t > 1.5 && !a.freezeAt) ev.push([T, S[0], 'STILL', k2, +(T - s0.t).toFixed(2)]);
    }
    const ok = r.contact || [];
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { const A = vis[i], B = vis[j]; if (!A.W || !B.W || ok.includes(A.id) || ok.includes(B.id)) continue;
      const d = A.W.hc.distanceTo(B.W.hc), lim = .85 * (R_HEAD * A.scale + R_HEAD * B.scale); if (d < lim) ev.push([T, S[0], 'HEAD_CLASH', A.id + '+' + B.id, +(lim - d).toFixed(3)]); }
  }
  return ev;
};
const PANEL = document.createElement('canvas'); PANEL.width = w; PANEL.height = h; const pg = PANEL.getContext('2d');
window.renderFrame = T => {
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1], fn = SH[S[0]] || SH._stub;
  if (!fn.panels) { frameOnce(T, fn, u); return; }
  // comic grid (s053): four shots rendered one after another into the quadrants, ink gutters between them
  pg.fillStyle = '#0E1015'; pg.fillRect(0, 0, w, h); const gw = Math.round(6 * PX);
  fn.panels.forEach((pf, i) => { frameOnce(T, pf, u); const x = (i % 2) * w / 2, y = Math.floor(i / 2) * h / 2; pg.drawImage(cv, w * .1, h * .1, w * .8, h * .8, x + gw, y + gw, w / 2 - 2 * gw, h / 2 - 2 * gw); });
  g.drawImage(PANEL, 0, 0); if (fn.after) fn.after(T);
};
window.renderFrame(0); window.DUR = 167.58; window.READY = true;
}
