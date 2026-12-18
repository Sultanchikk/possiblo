// tartarus c06 (film/tartarus/shots/c06.yml, 34 shots, 107.1 s): the shipping archive. Chunk session c06 (effort medium).
// Blocks: A the crates, the question wall, the allocation memory, Nox and the terminal s001-s005 (scenes/tartarus_c06_A.js);
// B the manifests, the map, the chart, the folder, the photo ring s006-s015 (_B); C the cells trade, her file, the clock, the tally wall
// s016-s027 (_C); D Kael's brother, the cube, "now we have to" s028-s038 (_D). Holograms: scenes/tartarus_c06_holo.js.
// Every shot is a pure function of absolute time T (seekable, render_par safe).
// Kirito: jumpsuit_417 worn (year 26, wear .45), toned build (c05_s061 on), the bracelet band on (+ three chain links).
// Sets: sets/junk_corner.js (Nox's workshop), sets/tartarus_corridor.js (cell 417 at night), hologram_space (far void in _holo),
// local vignettes built here: the med pod (stand-in until c05's med_pod_bay lands), the penthouse + golden clinic bed, the pharmacy clock.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/warden.js
//#include characters/kael.js
//#include characters/prisoner_rock.js
//#include characters/nox.js
//#include characters/lyra.js
//#include characters/nox_drone.js
//#include characters/earthkit417.js
//#include characters/broker.js
//#include characters/old_woman.js
//#include characters/billionaire.js
//#include sets/junk_corner.js
//#include sets/tartarus_corridor.js
//#include scenes/data/sync_tartarus_c06.js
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
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C06, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
// ---------------------------------------------------------------- build
const JC = junkCorner(), CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .45, build: 'toned' });
const KA = kael417('KA'), KM = kael417('KM', { memory: true });
const NX = nox417('NX'), LY = lyra417('LY'), ND = noxDrone417('ND');
const R0 = prisonerRock417('R0', { seed: 3, scale: 1.25 });
const BRK = broker417('BR'), OLD = oldWoman417('OW'), BL = billionaire417('BL');
for (const p of [BRK, OLD, BL]) { p.root.visible = false; p.faceAt = t => ({ open: 1, look: {} }); }
const ALL = [K, KA, KM, NX, LY, R0];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) tkWarp(a, a === K ? .045 : .06, a === K ? [K.o.head] : []);   // ink2 module 3 (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();
const PUFF = vfxCombo(90, 420), SPK = vfxSparks(400), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS, keys: [
  { t: 46.9, face: 'normal, frown, grim' }, { t: 47.7, face: 'angry, frown, grim' }, { t: 65.07, face: 'normal, sad, dash' }, { t: 66.2, face: 'wide, sad, o' },
  { t: 93.54, face: 'closed, sad, dash' }, { t: 94.0, face: 'rage, frown, zigzag' }, { t: 94.6, face: 'normal, frown, grim' }] });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
const LIPS = {}; for (const who of ['kael', 'nox']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- props
const PM = (col, sh, mid = null, rim = .3) => cel417(col, sh, mid, rim);
const SPOON = M(new THREE.CylinderGeometry(.006, .006, .16, 6).rotateX(Math.PI / 2), PM('#c8ccd2', '#4c525c', null, .9), .002); SPOON.visible = false;
const BOWL = M(new THREE.CylinderGeometry(.07, .05, .05, 14).rotateX(Math.PI / 2), PM('#9aa2aa', '#363b42', '#666c74', .7), .003); BOWL.visible = false;
const BOWL2 = M(new THREE.CylinderGeometry(.07, .05, .05, 14).rotateX(Math.PI / 2), PM('#9aa2aa', '#363b42', '#666c74', .7), .003); BOWL2.visible = false;
const BLOB = M(new THREE.SphereGeometry(.028, 10, 8), PM('#b4b2a4', '#4c4a40'), .003); BLOB.visible = false;
const SPLAT = new THREE.Mesh(new THREE.CircleGeometry(.07, 14), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = '#a8a698'; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 7, r2 = 34 + (i % 2 ? 18 : 0) + (i % 3) * 6; c.lineTo(64 + Math.cos(a) * r2, 64 + Math.sin(a) * r2); } c.fill(); c.strokeStyle = '#2a2a24'; c.lineWidth = 4; c.stroke(); }), transparent: true, depthWrite: false })); scene.add(SPLAT); SPLAT.visible = false;
const POST = M(new THREE.CylinderGeometry(.07, .07, 3.9, 10).rotateX(Math.PI / 2).translate(0, 0, 1.95), PM('#878a8e', '#26282c', '#55585d', .5), .005); POST.position.set(-2.05, 1.0, 0); JC.root.add(POST);   // the pipe the paste splats on
const BREAD = M(new THREE.SphereGeometry(.07, 12, 8).scale(1.3, .85, .7), PM('#d8a86a', '#6a4220', '#a5743e'), .004); BREAD.visible = false;
const CUP = M(new THREE.CylinderGeometry(.045, .038, .11, 12).rotateX(Math.PI / 2), PM('#6a9a96', '#1e3634', null, .5), .003); CUP.visible = false;
// the data cube: a glowing cube with a progress face (s004, s035, s036)
const cubeC = document.createElement('canvas'); cubeC.width = cubeC.height = 128; const cubeT = new THREE.CanvasTexture(cubeC); cubeT.colorSpace = THREE.SRGBColorSpace;
const CUBE = new THREE.Group(); scene.add(CUBE); CUBE.visible = false;
CUBE.core = new THREE.Mesh(new THREE.BoxGeometry(.075, .075, .075), new THREE.MeshBasicMaterial({ map: cubeT, toneMapped: false })); CUBE.core.layers.enable(2); CUBE.add(CUBE.core);
CUBE.frame = M(new THREE.BoxGeometry(.085, .085, .085), PM('#3a3e45', '#0a0b0d', null, .6), .003); CUBE.frame.material.transparent = true; CUBE.frame.material.opacity = 0; CUBE.add(CUBE.frame);
CUBE.light = new THREE.PointLight(hex('#7fffe0'), 0, 1.6, 2); CUBE.add(CUBE.light);
const cubePaint = (glow, pct = null) => { const c = cubeC.getContext('2d'), g2 = c.createRadialGradient(64, 64, 6, 64, 64, 80); g2.addColorStop(0, `rgba(220,255,245,${.5 + .5 * glow})`); g2.addColorStop(1, `rgba(40,150,140,${.3 + .5 * glow})`); c.fillStyle = g2; c.fillRect(0, 0, 128, 128);
  c.strokeStyle = 'rgba(10,40,40,.8)'; c.lineWidth = 6; c.strokeRect(6, 6, 116, 116); c.strokeStyle = 'rgba(230,255,250,.7)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(20, 30 + i * 22); c.lineTo(60 + i * 14, 30 + i * 22); c.lineTo(70 + i * 14, 40 + i * 22); c.stroke(); }
  if (pct != null) { c.fillStyle = 'rgba(10,40,40,.85)'; c.fillRect(12, 94, 104, 22); c.fillStyle = '#e8fff8'; c.fillRect(14, 96, 100 * pct, 18); }
  cubeT.needsUpdate = true; CUBE.light.intensity = 1.5 + 3 * glow; };
// splinters of Kael's crate (s032) and the bent floor plate (s038)
const SPLN = []; for (let i = 0; i < 12; i++) { const s2 = M(new THREE.BoxGeometry(.03, .14 + tkHash01(i) * .12, .02), PM('#b89a6a', '#4a3416'), .002); s2.visible = false; SPLN.push(s2); }
const PLATE = M(new THREE.BoxGeometry(.9, .9, .03, 8, 8, 1), PM('#8d857a', '#2c261f', '#5c5448'), .004); PLATE.visible = false;
const plate0 = PLATE.geometry.attributes.position.array.slice();
const bendPlate = k => { const P2 = PLATE.geometry.attributes.position; for (let i = 0; i < P2.count; i++) { const x = plate0[i * 3], y = plate0[i * 3 + 1]; P2.setZ(i, plate0[i * 3 + 2] - k * .07 * Math.max(0, 1 - (x * x + y * y) / .2)); } P2.needsUpdate = true; PLATE.geometry.computeVertexNormals(); };
// ---------------------------------------------------------------- holograms
//#include scenes/tartarus_c06_holo.js
// ---------------------------------------------------------------- local vignettes: med pod (stand-in), penthouse + golden clinic, pharmacy clock
const VIG = new THREE.Group(); scene.add(VIG); VIG.position.set(0, -60, 0);
const POD = new THREE.Group(); VIG.add(POD);
{ const steel = PM('#7f8892', '#1a1e24', '#4a525c', .6), white = PM('#dfe6ee', '#6a7686', '#a8b4c2', .6);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), PM('#3a4450', '#0e1218', '#26303a', 0, tkPlate('#5a6470', 61, { chips: 60 }))); fl.receiveShadow = true; POD.add(fl);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), PM('#4a5662', '#121820', '#2e3842', 0, tkPlate('#6a7480', 62, { rivets: [[.1, .1], [.9, .1], [.1, .9], [.9, .9]] }))); back.position.set(0, 2.2, 2.5); back.rotation.x = Math.PI / 2; POD.add(back);
  for (const x of [-3.2, -1.6, 0, 1.6, 3.2]) { const bed = M(new THREE.BoxGeometry(.9, 2.1, .5).translate(0, 0, .25), white, .006); bed.position.set(x, .6, 0); POD.add(bed);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 2.0, 20, 1, true, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x8fdfff, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide })); lid.rotation.x = Math.PI / 2; lid.rotation.order = 'ZXY'; lid.position.set(x, .6, .5); lid.rotation.set(0, Math.PI / 2, Math.PI / 2); POD.add(lid);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.9), new THREE.MeshBasicMaterial({ color: 0x3ab8ff, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.set(x, .6, .51); glow.layers.enable(2); POD.add(glow); POD.userData.glows = (POD.userData.glows || []).concat([glow]);
    const mon = M(new THREE.BoxGeometry(.5, .06, .35), steel, .004); mon.position.set(x + .5, 1.75, 1.4); POD.add(mon);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.44, .3), new THREE.MeshBasicMaterial({ map: holoTex(256, 160, (c, w2, h2) => { c.fillStyle = '#062a12'; c.fillRect(0, 0, w2, h2); c.strokeStyle = '#6aff9a'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < w2; i += 4) c.lineTo(i, 90 + (i % 60 < 8 ? -50 : 0) * Math.sin(i)); c.stroke(); helixLogo(c, 220, 30, 18, '#6aff9a'); }), toneMapped: false })); scr.position.set(x + .5, 1.715, 1.4); scr.rotation.x = Math.PI / 2; scr.rotation.y = Math.PI; scr.layers.enable(2); POD.add(scr); }
  POD.userData.arms = [];
  for (const sd of [-1, 1]) { const arm = new THREE.Group(); arm.position.set(sd * .55, .6, 2.4); POD.add(arm); const a1 = M(new THREE.CylinderGeometry(.03, .03, .9, 8).translate(0, -.45, 0), steel, .003); arm.add(a1); const j2 = new THREE.Group(); j2.position.y = -.9; arm.add(j2); const a2 = M(new THREE.CylinderGeometry(.025, .025, .7, 8).translate(0, -.35, 0), steel, .003); j2.add(a2); const tip = M(new THREE.ConeGeometry(.04, .1, 8).translate(0, -.75, 0), PM('#ff9a4a', '#5a2a0a', null, .8), .002); j2.add(tip); arm.rotation.x = Math.PI / 2; arm.userData.j2 = j2; arm.userData.sd = sd; POD.userData.arms.push(arm); }
  POD.userData.light = new THREE.PointLight(hex('#3ab8ff'), 9, 6, 1.5); POD.userData.light.position.set(0, .6, 1.4); POD.add(POD.userData.light);
  POD.userData.key = new THREE.DirectionalLight(0xbfe4ff, .8); POD.userData.key.position.set(-3, -5, 6); POD.add(POD.userData.key); POD.userData.key.target.position.set(0, .6, 0); POD.add(POD.userData.key.target);
  POD.userData.hemi = new THREE.HemisphereLight(0x9fd0ff, 0x1a2430, .5); POD.add(POD.userData.hemi); }
const PENT = new THREE.Group(); scene.add(PENT); PENT.position.set(60, 0, 0);
{ const goldM = PM('#d8b060', '#5a3a10', '#9a7428', 1), cream = PM('#efe2c8', '#7a6648', '#b8a482', .4), marble = PM('#f2ece2', '#8a8276', '#c4bcb0', .2, texCanvas(512, 512, (c, w2, h2) => { const r = rng(64); c.fillStyle = '#f4efe6'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(120,110,100,.35)'; for (let i = 0; i < 30; i++) { c.lineWidth = .8 + r() * 2; c.beginPath(); let x = r() * w2, y = r() * h2; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .3) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); } }));
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), marble); fl.receiveShadow = true; PENT.add(fl);
  const cityT = texCanvas(1024, 512, (c, w2, h2) => { const g2 = c.createLinearGradient(0, 0, 0, h2); g2.addColorStop(0, '#1a1430'); g2.addColorStop(.6, '#5a3a5a'); g2.addColorStop(1, '#d88a4a'); c.fillStyle = g2; c.fillRect(0, 0, w2, h2); const r = rng(65);
    for (let i = 0; i < 40; i++) { const bw = 20 + r() * 50, bh = 80 + r() * 260, x = r() * w2; c.fillStyle = `rgba(${20 + r() * 20},${16 + r() * 16},${30 + r() * 20},1)`; c.fillRect(x, h2 - bh, bw, bh); c.fillStyle = 'rgba(255,210,140,.8)'; for (let k = 0; k < bh / 14; k++) if (r() < .4) c.fillRect(x + 4 + r() * (bw - 8), h2 - bh + k * 14 + 4, 3, 5); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.2), new THREE.MeshBasicMaterial({ map: cityT, toneMapped: false, fog: false })); win.position.set(0, 3.2, 2.1); win.rotation.x = Math.PI / 2; win.rotation.y = Math.PI; PENT.add(win);
  for (const x of [-4.5, -1.5, 1.5, 4.5]) { const mul = M(new THREE.BoxGeometry(.12, .12, 4.2).translate(0, 0, 2.1), goldM, .004); mul.position.set(x, 3.1, 0); PENT.add(mul); }
  const sofa = M(new THREE.BoxGeometry(2.2, .8, .45).translate(0, 0, .22), PM('#6a2030', '#240810', '#48141e', .5), .006); sofa.position.set(2.6, 1.6, 0); PENT.add(sofa);
  const tbl2 = M(new THREE.CylinderGeometry(.35, .35, .55, 20).rotateX(Math.PI / 2).translate(0, 0, .275), goldM, .004); tbl2.position.set(-1.6, .6, 0); PENT.add(tbl2);
  const vase = M(new THREE.SphereGeometry(.14, 14, 10).scale(1, 1, 1.5).translate(0, 0, .75), PM('#2a6a7a', '#0a2a30', null, 1), .004); vase.position.set(-1.6, .6, 0); PENT.add(vase);
  // the golden clinic bed with the same two robot arms as the pod (s016)
  const bed = new THREE.Group(); bed.position.set(.2, .6, 0); PENT.add(bed); PENT.userData.bed = bed;
  bed.add(M(new THREE.BoxGeometry(.95, 2.1, .5).translate(0, 0, .25), goldM, .006)); bed.add(M(new THREE.BoxGeometry(.85, 2.0, .12).translate(0, 0, .56), cream, .004));
  const pil = M(new THREE.SphereGeometry(.2, 12, 8).scale(1.6, .7, .45).translate(0, .82, .66), cream, .003); bed.add(pil);
  PENT.userData.arms = [];
  for (const sd of [-1, 1]) { const arm = new THREE.Group(); arm.position.set(sd * .55, 0, 2.4); bed.add(arm); const a1 = M(new THREE.CylinderGeometry(.03, .03, .9, 8).translate(0, -.45, 0), goldM, .003); arm.add(a1); const j2 = new THREE.Group(); j2.position.y = -.9; arm.add(j2); j2.add(M(new THREE.CylinderGeometry(.025, .025, .7, 8).translate(0, -.35, 0), goldM, .003)); j2.add(M(new THREE.ConeGeometry(.04, .1, 8).translate(0, -.75, 0), PM('#ff9a4a', '#5a2a0a', null, .8), .002)); arm.rotation.x = Math.PI / 2; arm.userData.j2 = j2; arm.userData.sd = sd; PENT.userData.arms.push(arm); }
  PENT.userData.key = new THREE.SpotLight(hex('#ffd08a'), 30, 12, .9, .6, 1.3); PENT.userData.key.position.set(-1.5, -2.5, 4.2); PENT.userData.key.target.position.set(.2, .8, .5); PENT.add(PENT.userData.key, PENT.userData.key.target); PENT.userData.key.castShadow = true;
  PENT.userData.hemi = new THREE.HemisphereLight(0xffe0b0, 0x5a3a20, .6); PENT.add(PENT.userData.hemi); }
const CLK = new THREE.Group(); scene.add(CLK); CLK.position.set(0, -90, 0);
const clkC = document.createElement('canvas'); clkC.width = clkC.height = 512; const clkT = new THREE.CanvasTexture(clkC); clkT.colorSpace = THREE.SRGBColorSpace;
{ const wall = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), PM('#e8ecef', '#8a929c', '#c0c6ce', 0, tkPlate('#e0e4e8', 66, { chips: 10 }))); wall.rotation.x = Math.PI / 2; wall.position.set(0, .05, 0); CLK.add(wall);
  const rim = M(new THREE.TorusGeometry(.32, .035, 10, 48), PM('#2a2a30', '#0a0a0e', null, .8), .004); rim.rotation.x = Math.PI / 2; CLK.add(rim);
  const face = new THREE.Mesh(new THREE.CircleGeometry(.32, 48), new THREE.MeshBasicMaterial({ map: clkT })); face.rotation.set(Math.PI / 2, 0, Math.PI); face.position.y = -.005; CLK.add(face); CLK.userData.face = face;
  CLK.userData.hand = new THREE.Group(); CLK.add(CLK.userData.hand); CLK.userData.hand.position.y = -.03;
  const sh = M(new THREE.BoxGeometry(.006, .004, .3).translate(0, 0, .12), PM('#c8201a', '#4a0806', null, .3), .0015); CLK.userData.hand.add(sh);
  CLK.userData.light = new THREE.SpotLight(hex('#f4f8ff'), 14, 6, .5, .4, 1.4); CLK.userData.light.position.set(-.9, -1.4, 1.1); CLK.userData.light.target.position.set(0, 0, 0); CLK.add(CLK.userData.light, CLK.userData.light.target); CLK.userData.light.castShadow = true; CLK.userData.light.shadow.mapSize.set(1024, 1024);
  CLK.userData.hemi = new THREE.HemisphereLight(0xe8f0ff, 0x60646a, .45); CLK.add(CLK.userData.hemi);
  const ctx = clkC.getContext('2d'), w2 = 512; ctx.fillStyle = '#f8f8f4'; ctx.fillRect(0, 0, w2, w2); ctx.translate(w2 / 2, w2 / 2);
  for (let i = 0; i < 60; i++) { ctx.save(); ctx.rotate(i / 60 * Math.PI * 2); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-3, -236, 6, i % 5 ? 16 : 36); ctx.restore(); }
  const hand = (a, L, wd) => { ctx.save(); ctx.rotate(a); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-wd / 2, -L, wd, L + 28); ctx.restore(); }; hand((8 + 32 / 60) / 12 * Math.PI * 2, 120, 16); hand(32 / 60 * Math.PI * 2, 180, 12);
  ctx.setTransform(1, 0, 0, 1, 0, 0); clkT.needsUpdate = true; }
// ---------------------------------------------------------------- per-shot actor helpers (as c04)
const use = (a, x, y, yaw, keys, z = 0) => { a.root.visible = true; a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const stage = (a, x, y, yaw) => { a.root.position.set(x, y, 0); HOME[a.id][1] = yaw; };
const useEK = (p, pos, yaw, keys) => { p.root.visible = true; EK.home(p, pos, yaw); KEYS[p.who] = keys; };
const loc = (a, v) => v.clone().sub(a.root.position).divideScalar(a.scale);
const yawTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const sitP = (zs, k = 1, e = {}) => tkAt(0, { hz: (zs + .06) / k, lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .55], RH: [.3, -.2, .55], idle: 1, ...e });
const standP = (e = {}) => tkAt(0, { hz: .9, idle: 1, ...e });
// world hand target for actor a (rig-local, root unrotated: rotate by -yaw)
const wHand = (a, v, wgt = 1) => { const l = v.clone().sub(a.root.position).divideScalar(a.scale); return [l.x, l.y, l.z, wgt]; };   // world point -> rig target (root unrotated, as c04 loc())
const SEAT = JC.seats, TB = V3(.2, 2.2, 0);
const seatYaw = k => yawTo(SEAT[k], TB);

// ---------------------------------------------------------------- collision guard (user 2026-12-16: nothing passes through anything; touch is allowed, penetration is not)
// Plan (scene-local, docs/MODULE_RULES.md; no core module touched):
//  a) colliders: set solids as world Box3 (crates, table, terminal, bench, robots, the pipe post, the pod/clinic beds), the room shell
//     (x > -4.45, y < 4.15), and per visible actor a head sphere (W.hc, R_HEAD x scale x 1.05) and a torso capsule (hip -> neck, .16 x scale);
//  b) hand targets (wL/wR) are pushed out of other actors' head spheres and torso capsules and out of set boxes to the surface + 2 cm
//     (a touch lands ON the surface), then the actor is re-posed; the arm path is checked by the QA (BODY_THROUGH, SET_THROUGH);
//  c) hologram planes (photos, cards, panels) never sit inside a solid or behind a wall: their centres are tested against the colliders
//     and faded out where they would cut through, so the projection reads as light in front of things, not through them.
const SOLIDS = () => { const L = [...Object.values(JC.crates).map(c => c.box), ...JC.table.children.slice(0, 2), ...JC.termG.children.slice(0, 4), JC.bench.children[0], ...JC.forklift.children.slice(0, 2), JC.vacuum.children[0], POST]; return L.filter(o => o && o.visible !== false); };
const boxCache = new Map(); const boxOf = o => { const k = o.uuid + ':' + o.position.toArray().join() + ':' + o.scale.toArray().join(); let b = boxCache.get(k); if (!b) { o.updateMatrixWorld(true); b = new THREE.Box3().setFromObject(o); boxCache.set(k, b); } return b; };
const ROOM = { x0: -4.45, y1: 4.15 };
function insideSolid(p, pad = 0) { if (JC.root.visible) { if (p.x < ROOM.x0 + pad || p.y > ROOM.y1 - pad) return true; for (const o of SOLIDS()) if (boxOf(o).clone().expandByScalar(pad).containsPoint(p)) return true; } return false; }
const segPt = (p, a, b) => { const ab = b.clone().sub(a), t = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, t); };
function bodyColliders(except) { const C = []; for (const a of ALL) { if (!a.root.visible || a === except || !a.W || a === KM) continue; C.push({ a, kind: 'head', c: a.W.hc, r: R_HEAD * a.scale * 1.05 }); C.push({ a, kind: 'torso', s0: a.W.hip, s1: a.W.neck, r: .16 * a.scale }); } return C; }
function pushOut(p, C, margin = .02) { const q = p.clone(); for (const k of C) { const c = k.kind === 'head' ? k.c : segPt(q, k.s0, k.s1), d = q.distanceTo(c), R = k.r + margin; if (d < R) q.copy(c).addScaledVector(d > 1e-6 ? q.clone().sub(c).normalize() : V3(0, 0, 1), R); }
  if (JC.root.visible) for (const o of SOLIDS()) { const b = boxOf(o); if (b.containsPoint(q)) { const opts = [[q.x - b.min.x, V3(-1, 0, 0)], [b.max.x - q.x, V3(1, 0, 0)], [q.y - b.min.y, V3(0, -1, 0)], [b.max.y - q.y, V3(0, 1, 0)], [b.max.z - q.z, V3(0, 0, 1)]].sort((x, y) => x[0] - y[0]); q.addScaledVector(opts[0][1], opts[0][0] + margin); } }
  return q; }
// b) after the first pose pass: push every live hand target out of other bodies and solids, re-pose the actor if a target moved
function guardHands(T) { for (const a of ALL) { if (!a.root.visible || a === KM || a.motion === false) continue; const kk = KEYS[a.id]; if (!kk) continue; const C = bodyColliders(a); let moved = false;
    const fix = p => { for (const sd of ['L', 'R']) { const w2 = p['w' + sd]; if (!w2 || w2[3] <= 0) continue; const wp = a.root.localToWorld(V3(w2[0], w2[1], w2[2])), q = pushOut(wp, C); if (q.distanceTo(wp) > .004) { const l = a.root.worldToLocal(q.clone()); p['w' + sd] = [l.x, l.y, l.z, w2[3]]; moved = true; } } };
    KEYS[a.id] = kk.map(k => { const p = Object.assign({}, k[1]); fix(p); return [k[0], p, k[2]]; });
    if (moved) { cache.clear(); MOTION.pose(a, a.freezeAt ?? T); } } }
// c) holograms: fade any photo or card whose centre cuts into a solid or the room shell
function guardHolo() { if (!JC.root.visible) return; for (const m of [...ringPh, ...cardList]) { if (!m.visible) continue; const p = m.getWorldPosition(V3()); if (insideSolid(p, .12)) m.visible = false; } }
// ---------------------------------------------------------------- 2D overlay + fight kit
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake } = tkOverlay(w, h);
const decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;
const proj = v => S2(v);
// chalk text in screen space (white, slightly rough), x/y in 0..1 of the frame
const chalk = (txt, x, y, size = 64, a = 1, col = 'rgba(250,248,240,', rot = 0) => { if (a <= 0) return; g.save(); g.translate(x * w, y * h); g.rotate(rot); g.font = `900 ${size * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.strokeStyle = `rgba(14,16,21,${.85 * a})`; g.lineWidth = size * PX * .16; g.strokeText(txt, 0, 0); g.fillStyle = col + a + ')'; g.fillText(txt, 0, 0); g.restore(); };
const glitch = (T, k = 1) => { if (k <= 0) return; const r = rng(Math.floor(T * 15) + 7); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { if (r() > .55 * k) continue; const y = r() * h, hh = (2 + r() * 10) * PX; g.fillStyle = `rgba(120,240,255,${.12 + r() * .2})`; g.fillRect(0, y, w, hh); } g.restore();
  if (r() < .35 * k) { const y = r() * h, hh = (20 + r() * 60) * PX, dx = (r() - .5) * 40 * PX; g.drawImage(cv, 0, y, w, hh, dx, y, w, hh); } };
const holoGlow = k => tkGlow(g, cv, w, h, k, 6 * PX);
// ---------------------------------------------------------------- shots
const SH = {};
//#include scenes/tartarus_c06_A.js
//#include scenes/tartarus_c06_B.js
//#include scenes/tartarus_c06_C.js
//#include scenes/tartarus_c06_D.js
tkInk2(scene);
SH._stub = T => { JC.light(T); lookF(V3(0, -3, 1.6), V3(0, 2, 1), 30); return { set: 'junk' }; };

// ---------------------------------------------------------------- motion QA (docs/MOTION_RULES.md §2): scenes/qa_tartarus_c06.js prints the problems
// FOOT_SLIDE planted foot moves > 1.5 cm in a frame (same shot, foot on the floor, no step key), OVERREACH wrist > 4 cm short of a world target,
// HEAD_CLASH two heads closer than .3 m, NAN a non-finite joint, STILL a visible actor whose wrists move < 1.5 cm and head < 3.5 deg for > 1.5 s.
window.QA = (t0 = 0, t1 = 107.1, fps = 15) => {
  const ev = [], last = {}, still = {}; let prevShot = null;
  for (let f = Math.round(t0 * fps); f < t1 * fps; f++) {
    const T = f / fps, S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1];
    cache.clear(); if (S[0] !== prevShot) { for (const k in last) delete last[k]; prevShot = S[0]; }
    for (const a of ALL) { a.root.visible = false; a.freezeAt = undefined; a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); a.live = {}; }
    for (const p of [BRK, OLD, BL]) p.root.visible = false;
    holoHideAll(); PUFF.begin(); SPK.begin(); const rr = (SH[S[0]] || SH._stub)(T, T - S[1]); SPK.end(); for (const k in SETS) SETS[k].visible = rr.set === k;
    MOTION.begin(); const vis = ALL.filter(a => a.root.visible && a !== KM); SceneCollision.beginFrame(); for (const a of vis) MOTION.pose(a, T); SceneCollision.enforce(T, Object.assign({ shot: S[0] }, rr.collision || {}));
    for (const x of SceneCollision.report(Object.assign({ shot: S[0] }, rr.collision || {}))) ev.push([T, S[0], 'BODY_THROUGH', x.a + '.' + x.part + '>' + x.b, x.bpart, x.pen]);
    for (const a of vis) { const W2 = a.W; if (!W2) continue; const C = bodyColliders(a); for (const sd of ['L', 'R']) for (const [p0, p1] of [[W2['sh' + sd], W2['el' + sd]], [W2['el' + sd], W2['wr' + sd]]]) for (let k = 1; k <= 3; k++) { const p = p0.clone().lerp(p1, k / 4);
        for (const c of C) { const cc = c.kind === 'head' ? c.c : segPt(p, c.s0, c.s1), pen = c.r - p.distanceTo(cc); if (pen > .03) ev.push([T, S[0], 'BODY_THROUGH', a.id + sd + '>' + c.a.id, c.kind, pen]); }
        if (SETS.junk.visible && SceneCollision.boxes().some(b => b.obb ? b.obb.lb.clone().expandByScalar(-.04).containsPoint(p.clone().applyMatrix4(b.obb.inv)) : b.clone().expandByScalar(-.04).containsPoint(p))) ev.push([T, S[0], 'SET_THROUGH', a.id + sd, '', 0]); }
      for (const k of ['hc', 'neck']) if (insideSolid(W2[k], -.02)) ev.push([T, S[0], 'SET_THROUGH', a.id, k, 0]); }
    for (const a of vis) { const W2 = a.W; if (!W2) continue;
      for (const k of ['hc', 'wrL', 'wrR', 'anL', 'anR', 'hip']) if (!W2[k] || !isFinite(W2[k].x + W2[k].y + W2[k].z)) ev.push([T, S[0], 'NAN', a.id, k, 0]);
      for (const sd of ['L', 'R']) { const an = W2['an' + sd], key = a.id + sd; if (an && an.z < .12 && last[key] && last[key].z < .12) { const mv = Math.hypot(an.x - last[key].x, an.y - last[key].y); if (mv > .015) ev.push([T, S[0], 'FOOT_SLIDE', a.id, sd, mv]); } if (an) last[key] = an.clone(); }
      const kk = KEYS[a.id] || []; let p = null, pn = null; for (let q = 0; q < kk.length; q++) if (kk[q][0] <= T) { p = kk[q][1]; pn = (kk[q + 1] || kk[q])[1]; }
      for (const sd of ['L', 'R']) { const wt = p && p['w' + sd], wn = pn && pn['w' + sd]; if (wt && wt[3] >= 1 && wn && wn[3] >= 1 && Math.hypot(wt[0] - wn[0], wt[1] - wn[1], wt[2] - wn[2]) < .05) { const want = a.root.localToWorld(V3(wt[0], wt[1], wt[2])); const d = W2['wr' + sd].distanceTo(want); if (d > .06) ev.push([T, S[0], 'OVERREACH', a.id, sd, d]); } }
      const sk = S[0] + a.id, wr = W2.wrL.clone().add(W2.wrR), yaw = Math.atan2(W2.hc.y - W2.hip.y, W2.hc.x - W2.hip.x) + W2.hc.z;
      if (!still[sk]) still[sk] = { t: T, wr, yaw, max: 0, ymax: 0 }; const St = still[sk]; St.max = Math.max(St.max, wr.distanceTo(St.wr) / 2); St.ymax = Math.max(St.ymax, Math.abs(yaw - St.yaw)); St.t1 = T; St.id = S[0]; St.who = a.id; }
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { const d = vis[i].W.hc.distanceTo(vis[j].W.hc); if (d < .3) ev.push([T, S[0], 'HEAD_CLASH', vis[i].id + '+' + vis[j].id, '', d]); }
  }
  for (const [t2, type, who, v] of SceneCollision.log) ev.push([t2, '', type, who, '', v]); SceneCollision.log.length = 0;
  for (const k in still) { const St = still[k]; if (St.t1 - St.t > 1.5 && St.max < .015 && St.ymax < .06) ev.push([St.t, St.id, 'STILL', St.who, '', St.t1 - St.t]); }
  return ev;
};
// ---------------------------------------------------------------- frame
const SETS = { junk: JC.root, corr: CB.root, holo: HSP, pod: POD, pent: PENT, clock: CLK };
const GHOSTED = new Set();
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); a.live = {}; a.motion = undefined; }
  for (const p of [BRK, OLD, BL]) p.root.visible = false;
  for (const o of GHOSTED) { tkGhost(o, false); } GHOSTED.clear();
  const DR = { visible: false }; globalThis.__DR = DR; NX.cubeAt = 'belt'; NX.cubeGlow = 0; LY.cup = null;
  K.display('', 0); K.bandOn = true; K.face = 'idle';
  for (const o of [SPOON, BOWL, BOWL2, BLOB, SPLAT, BREAD, CUP, CUBE, PLATE, ...SPLN]) o.visible = false;
  holoHideAll(); JC.yearDecal.visible = false; JC.term([], 0); CB.restoreDoors(); CB.tallyFresh(null);
  for (const k in JC.crates) { JC.crates[k].scale.set(1, 1, 1); JC.crates[k].visible = true; }
  PUFF.begin(); SPK.begin();
  const r = (SH[S[0]] || SH._stub)(T, u);
  if (K.face && typeof K.face === 'object') Object.assign(K.face, tkSaccade(T));
  SPK.end();
  for (const k in SETS) SETS[k].visible = r.set === k || (r.also || []).includes(k);
  if (r.set === 'void') { scene.background = hex('#06070a'); scene.fog = null; tkLook('#ffffff', [.5, .5, .5]); }
  for (const o of r.ghosts || []) { tkGhost(o.root || o, true, o.col || '#ffffff'); GHOSTED.add(o.root || o); }
  SceneCollision.beginFrame(); MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  SceneCollision.enforce(T, Object.assign({ shot: S[0] }, r.collision || {})); guardHolo();
  for (const p of [BRK, OLD, BL]) if (p.root.visible) poseChar(p, T);
  ND.update(T, __DR.visible ? __DR : { visible: false });
  if (r.post) r.post(T);
  PUFF.ink();
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  if (!r.noFinish) finishFx(g, T);
  paperFx(g, T, r.set === 'void' || r.set === 'holo' ? .35 : 1);
};
window.renderFrame(0); window.DUR = 107.1; window.READY = true;
}
