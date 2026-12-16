globalThis.DBG = false; globalThis.TOPV = false;
// tartarus_c02: "What If You Escaped the Most Dangerous Prison in the Galaxy?", chunk 2 (Earth, a hundred years earlier).
// One scene for the chunk on the 417 cel engine; shots from film/tartarus/shots/c02.yml, timed by the voice
// (scenes/data/sync_tartarus_c02.js). The old film's scenes/c02.js is a different film: do not confuse them.
// Shot plan (one row per cut: what the viewer learns, the gaze, the key pose, the lens motive) is in film/tartarus/shots/c02_plan.md.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include scenes/data/sync_tartarus_c02.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/director.js
//#include characters/broker.js
//#include characters/supervisor.js
//#include characters/pharmacist.js
//#include characters/old_woman.js
//#include characters/officer.js
//#include characters/swat.js
//#include characters/helix_security.js
//#include characters/commuter.js
//#include characters/father_kid.js
//#include characters/anchor.js
//#include characters/scientist.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/apartment.js
//#include sets/tartarus/shop.js
//#include sets/tartarus/pharmacy.js
//#include sets/tartarus/street.js
//#include sets/tartarus/helix.js
//#include src/vehicles/Fleet.js
//#include characters/tartarus417_kit.js
//#include lib/tartarusVFX417.js
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const SYNC = SYNC_TARTARUS_C02, DURC = SYNC.duration;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
// the Tartarus flat look (lead brief, user 2026-12-16): dark ink, crisp outlines, rim capped by tkLook every frame, Sobel creases, light grain; set before any material
INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
cam.far = 600; cam.updateProjectionMatrix();
const finish = compose417(W, H), paperFx = vfxPaper(W, H);
const PUFF = vfxCombo(90, 300), SPK = vfxSparks(400), GLS = vfxGlass(300);   // toon smoke (opaque 2-tone, inked), sparks, glass (lib/tartarusVFX417.js)
// hit-stop: the story clock holds `n` frames at the contact time tc, then runs on (late by n frames)
const hitStop = (tc, n = 3) => t => t < tc ? t : t < tc + n / 30 ? tc : t - n / 30;
const camShake = (k, amp) => k < 0 || k > .3 ? V3() : V3(Math.sin(k * 120), Math.cos(k * 97) * .6, Math.sin(k * 83 + 1) * .5).multiplyScalar(amp * (1 - k / .3));
// impact frame (2 frames at contact): black-and-white silhouette with radial lines toward the contact point; no rings
function hitFrame(cx, cy, invert = true, seed = 1) {
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over'; const img = g.getImageData(0, 0, W, H), D = img.data; let mean = 0; for (let i = 0; i < D.length; i += 64) mean += D[i]; mean /= D.length / 64;
  for (let i = 0; i < D.length; i += 4) { const v = D[i] > mean * .78 ? 255 : 0, o = invert ? 255 - v : v; D[i] = D[i + 1] = D[i + 2] = o; }
  g.putImageData(img, 0, 0); const r = rng(seed); g.fillStyle = invert ? '#000' : '#fff';
  for (let k = 0; k < 70; k++) { const a = r() * Math.PI * 2, da = .004 + r() * .012, r0 = (.12 + r() * .25) * W; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a - da) * W * 1.2, cy + Math.sin(a - da) * W * 1.2); g.lineTo(cx + Math.cos(a + da) * W * 1.2, cy + Math.sin(a + da) * W * 1.2); g.fill(); }
  g.restore(); }
const ease = (x, a, b) => ss(clamp((x - a) / (b - a), 0, 1));
const outE = u => 1 - (1 - clamp(u, 0, 1)) ** 3;
const spring = u => FaceActing417.spring(clamp(u, 0, 1));

// ================================================================ voice: director, faces, lips
const AS = new AudioSyncDirector(SYNC, { wordTriggers: [{ match: 'twenty-two', fire: 'age' }, { match: 'Hold', speaker: 'director', fire: 'hold' }] });
const LIPS = {}, FACES = {};
for (const who of ['kirito', 'director', 'broker', 'supervisor', 'pharmacist', 'old_woman', 'officer', 'scientist']) {
  const F = new FaceActing417(SYNC, who, { director: AS }); FACES[who] = F;
  const L = new AnimeLipSyncController(SYNC, who, { director: AS, map: LIP_417, emotion: t => F.emotionAt(t) }); LIPS[who] = L; F.o.lips = L;
}
const KF = FACES.kirito;
// extra face beats inside shots (t on the chunk clock)
KF.add(0.0, 'closed, level, dash').add(13.0, 'normal, sad, dash').add(15.9, 'blink, sad, dash').add(32.4, 'normal, sad, dash').add(33.1, 'normal, raised, dash')
  .add(46.4, 'normal, raised, dash').add(63.7, 'wide, raised, o').add(88.0, 'wide, raised, o').add(89.5, 'normal, frown, grim').add(95.6, 'normal, level, dash')
  .add(97.6, 'closed, level, dash').add(99.6, 'blink, level, dash').add(100.3, 'wide, raised, o').add(105.45, 'closed, frown, grim').add(105.75, 'wide, sad, dash');
FACES.director.add(78.44, 'normal, level, grim').add(85.9, 'happy, level, smile').add(88.1, 'normal, frown, grim').add(53.9, 'happy, level, smile');
FACES.old_woman.add(29.0, 'normal, sad, dash').add(31.2, 'closed, sad, smile').add(31.6, 'normal, sad, dash');

// ================================================================ cast (every role is a full build: characters/<id>.js)
// live pupils (user 2026-12-16): held glances that jump in 2 frames (saccades), seeded per 0.5-1.3 s step; gaze, gazeY in eye radii
const hash01 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function saccade(t) { let t0 = 0, i = 0; while (true) { const d = .5 + .8 * hash01(i * 3 + 1); if (t0 + d > t) break; t0 += d; i++; }
  const at = k => k < 0 ? [0, 0] : [(hash01(k * 3 + 2) - .5) * .5, (hash01(k * 3 + 3) - .5) * .28], a = at(i - 1), b = at(i), u = Math.min(1, (t - t0) / .066);
  return { gaze: a[0] + (b[0] - a[0]) * u, gazeY: a[1] + (b[1] - a[1]) * u }; }
const KFL = t => Object.assign(KF.sample(t), saccade(t));
const KH = kirito417('KH', 'hoodie', KFL), KO = kirito417('K', 'office', KFL), KS = kirito417('KS', 'office_slept', KFL);
const DIR = director417('D'), BRK = broker417('B'), SUP = supervisor417('S'), PHA = pharmacist417('F'), OLD = oldWoman417('W'), SCI = scientist417('SC'), ANC = anchor417('AN');
const OFF = officer417('O'), SWAT = [0, 1, 2, 3, 4].map(i => swat417('SW' + i, i)), SEC = [helixSecurity417('H0', 0), helixSecurity417('H1', 1)];
const COM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => commuter417('C' + i, i)), FAT = father417('FA'), KID = kid417('KD');
const ALL = [KH, KO, KS, DIR, BRK, SUP, PHA, OLD, SCI, ANC, OFF, ...SWAT, ...SEC, ...COM, FAT, KID];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });   // crease lines inside silhouettes
DIR.faceAt = t => FACES.director.sample(t); BRK.faceAt = t => FACES.broker.sample(t); SUP.faceAt = t => FACES.supervisor.sample(t); PHA.faceAt = t => FACES.pharmacist.sample(t);
OLD.faceAt = t => FACES.old_woman.sample(t); OFF.faceAt = t => FACES.officer.sample(t); SCI.faceAt = t => FACES.scientist.sample(t);
const ANF = new FaceActing417(SYNC, 'anchor', { keys: [{ t: 0, face: 'normal, level, smile' }, { t: 15.0, face: 'normal, raised, dash' }] }); ANC.faceAt = t => { const s = ANF.sample(t); s.mouth = Math.sin(t * 17) > .1 ? { mouth: 'o', mw: .016, mh: .009 } : null; return s; };
for (const c of COM) c.faceAt = t => ({ open: (t * 7 + c.who.length) % 4.3 < .12 ? 0 : 1, look: { brow: [.072, -.012, .004], mouth: 'line', mw: .024 } });
FAT.faceAt = t => ({ open: (t % 3.7) < .1 ? 0 : 1, look: { brow: [.074, -.016, .004], mouth: 'line', mw: .026 } }); KID.faceAt = t => ({ open: 1, look: { er: 1.1, mouth: 'o', mw: .012, mh: .014 } });
for (const s of SWAT) s.laser = true; OFF.laser = true;
BRK.collarLevel = t => clamp(AS.rms('broker', t) * 1.6, .15, 1) + (t > 86.0 && t < 87.6 ? .5 * Math.abs(Math.sin(t * 31)) : 0);
BRK.drum = (t, i, s) => s === 'R' && t > 68.36 && t < 71.9 ? .5 * Math.max(0, Math.sin(t * 14 - i * 1.1)) : 0;
OLD.shake = t => t > 24.2 && t < 28.3 ? .08 : 0;
const vis = (ch, v) => { ch.root.visible = v; };

// ================================================================ sets (each a root group with its own lights; one look per set)
const A = apartmentSet(), SH = shopSet(), PH = pharmacySet(), ST = streetSet(), OF = helixOfficeSet(), TP = helixTopSet(), DO = directorOfficeSet();
DO.root.position.set(17.4, 1.6, 0);                                     // the Director's office docks onto the 77th-floor hall door
const SETS = { apt: A, shop: SH, ph: PH, st: ST, off: OF, top: TP, dir: DO };
const DOW = (x, y, z = 0) => V3(17.4 + x, 1.6 + y, z);                   // director office local -> world
const LOOK = {
  apt: { bg: '#10141c', fog: null }, shop: { bg: '#d8dce0', fog: null }, ph: { bg: '#d8e0e4', fog: null },
  st: { bg: '#b4bcc8', fog: ['#b8c0cc', .012] }, off: { bg: '#0a0e18', fog: null }, top: { bg: '#e4e8f0', fog: null }, dir: { bg: '#0a0e18', fog: null },
};
// the limo (Fleet): a long black sedan with the silver logo on the door
const LIMO = vehicles.spawn('Atlas_S90', { color: 0x0b0c10, headlights: true }); ST.root.add(LIMO.root); LIMO.root.scale.set(1.25, 1.02, 1.0);
const limoLogo = new THREE.Mesh(new THREE.CircleGeometry(.22, 32), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (c) => { c.fillStyle = '#0b0c10'; c.fillRect(0, 0, 128, 128); helixLogo417(c, 64, 64, 34, '#d8dee8'); }) }));
LIMO.root.add(limoLogo); limoLogo.position.set(-.3, -.93, .72); limoLogo.rotation.x = Math.PI / 2;
// the anchor's TV studio far away (renders into the shop TV through a render target)
const TVRT = new THREE.WebGLRenderTarget(640, 360), tvCam = new THREE.PerspectiveCamera(30, 16 / 9, .1, 50); tvCam.up.set(0, 0, 1);
const STUDIO = SK.build('news_studio', root => {
  const { col, B, sign } = SK;
  B(3, .6, .8, col('#1b2236', '#070a12', null, .6), [0, .35, .4]);
  const bg = texCanvas(1024, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#0e1a3a'); g2.addColorStop(1, '#2a3a6a'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c8ccd4'; c.fillRect(560, 90, 360, 260); c.fillStyle = '#e8eaee'; for (let i = 0; i < 4; i++) { c.fillRect(580, 110 + i * 60, 320, 8); } c.fillStyle = '#d83030'; c.font = 'bold 40px sans-serif'; c.fillText('EMPTY', 660, 400); c.strokeStyle = '#d83030'; c.lineWidth = 10; c.beginPath(); c.moveTo(560, 90); c.lineTo(920, 350); c.stroke(); });
  sign(5, 2.5, bg, V3(0, 1.6, 1.4), V3(0, -1, 0), true);
  const lt = texCanvas(1024, 128, (c, w, h) => { c.fillStyle = '#c8201a'; c.fillRect(0, 0, 300, h); c.fillStyle = '#fff'; c.font = 'bold 52px sans-serif'; c.fillText('LIVE', 80, 84); c.fillStyle = '#f2f2f2'; c.fillRect(300, 0, w - 300, h); c.fillStyle = '#1a1a1a'; c.font = 'bold 56px sans-serif'; c.fillText('SHORTAGE DAY 312', 330, 86); });
  root.userData.lower = sign(2.6, .32, lt, V3(0, -.9, .55), V3(0, -1, 0), true);
  const kl = new THREE.PointLight(0xffffff, 6, 5, 1.2); kl.position.set(.8, -2, 2.2); scene.add(kl);
  const fl = new THREE.PointLight(0x9ab8ff, 3, 5, 1.2); fl.position.set(-1.5, -1.5, 1.8); scene.add(fl);
});
STUDIO.root.position.set(200, 0, -50);
ANC.root.position.set(200, 0, -50);
tvCam.position.set(200, -3.1, -48.6); tvCam.lookAt(200, 0, -48.75);

// ================================================================ props
const P3 = {};
{ const C = EK.C, add = m => { scene.add(m); m.visible = false; return m; };
  P3.brush = add(new THREE.Group()); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .17, 8).rotateZ(Math.PI / 2), C('#3ab0e0', '#105070', null, .5)); P3.brush.add(h); const b = new THREE.Mesh(new THREE.BoxGeometry(.03, .016, .018), C('#f4f4f4', '#9a9a9a')); b.position.set(.09, 0, .01); P3.brush.add(b);
    const foam = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), C('#ffffff', '#c8d0d8')); foam.position.set(.1, 0, .02); P3.brush.add(foam); }
  P3.cup = add(new THREE.Group()); { const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.045, .036, .13, 18).rotateX(Math.PI / 2), C('#f2ead8', '#9a8a6a', null, .3)); P3.cup.add(c2); c2.add(new THREE.Mesh(c2.geometry, inkMat(.003)));
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(.044, .042, .05, 18, 1, true).rotateX(Math.PI / 2), C('#6a4a2a', '#2a1808')); P3.cup.add(sl); const lid = new THREE.Mesh(new THREE.CylinderGeometry(.048, .048, .015, 18).rotateX(Math.PI / 2), C('#f4f4f4', '#9a9a9a')); lid.position.z = .072; P3.cup.add(lid); }
  P3.cereal = add(new THREE.Mesh(new THREE.BoxGeometry(.07, .2, .3), cel417('#ffffff', '#6a6a6a', null, .2, texCanvas(128, 192, (c, w, h) => { c.fillStyle = '#e8b02a'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8301e'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText("CRUNCH O'S", w / 2, 40); c.fillStyle = '#f8f0dc'; c.beginPath(); c.arc(64, 120, 34, 0, 7); c.fill(); }))));
  P3.cereal.add(new THREE.Mesh(P3.cereal.geometry, inkMat(.003)));
  P3.jar = add(new THREE.Group()); { const j = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .15, 16).rotateX(Math.PI / 2), C('#4a2a16', '#1a0a04', null, .4)); P3.jar.add(j); const l = new THREE.Mesh(new THREE.CylinderGeometry(.052, .052, .03, 16).rotateX(Math.PI / 2), C('#c83a2a', '#5a1010', null, .6)); l.position.z = .09; P3.jar.add(l);
    const lb = new THREE.Mesh(new THREE.CylinderGeometry(.051, .051, .07, 16, 1, true).rotateX(Math.PI / 2), C('#f0e4c8', '#9a8a6a')); P3.jar.add(lb); }
  P3.wallet = add(new THREE.Mesh(new RoundedBoxGeometry(.1, .02, .08, 2, .006), C('#3a2418', '#120804', null, .4)));
  P3.coins = add(new THREE.Group()); for (let i = 0; i < 5; i++) { const c3 = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .003, 14).rotateX(Math.PI / 2), C(i % 2 ? '#d8b860' : '#c8ccd4', '#6a5a30', null, 1.2)); c3.position.set((i % 3 - 1) * .018, (Math.floor(i / 3) - .5) * .02, .02 + i * .001); P3.coins.add(c3); }
  P3.coinsK = add(P3.coins.clone());
  P3.folder = OF.root.userData.folder; P3.folder.visible = false;
  P3.phone = add(new THREE.Group()); { const b = new THREE.Mesh(new RoundedBoxGeometry(.075, .15, .009, 3, .008), C('#1a1c22', '#050608', null, .8)); P3.phone.add(b); b.add(new THREE.Mesh(b.geometry, inkMat(.003)));
    P3.phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(.068, .14), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); P3.phoneScreen.position.z = .0052; P3.phoneScreen.layers.enable(2); P3.phone.add(P3.phoneScreen); }
  P3.cuffs = add(new THREE.Group()); { const steel = C('#c8ccd4', '#4a4e56', '#8a8e96', 1.3); P3.cuffL = new THREE.Mesh(new THREE.TorusGeometry(.066, .013, 10, 28), steel); P3.cuffR = new THREE.Mesh(new THREE.TorusGeometry(.066, .013, 10, 28), steel); P3.cuffL.add(new THREE.Mesh(P3.cuffL.geometry, inkMat(.004))); P3.cuffR.add(new THREE.Mesh(P3.cuffR.geometry, inkMat(.004))); P3.cuffs.add(P3.cuffL, P3.cuffR);
    P3.chain = []; for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.018, .005, 6, 12), steel); P3.cuffs.add(l); P3.chain.push(l); } }
  P3.blanket = add(new THREE.Mesh(new THREE.PlaneGeometry(4, 3, 20, 14), new THREE.MeshBasicMaterial({ color: 0x3a4050, side: THREE.DoubleSide })));
}
// phone screen: a render target fed by a camera at the phone (the recording), then 2D UI on top via a canvas
const PRT = new THREE.WebGLRenderTarget(360, 640), phoneCam = new THREE.PerspectiveCamera(48, 9 / 16, .05, 60); phoneCam.up.set(0, 0, 1);
const phoneUI = document.createElement('canvas'); phoneUI.width = 360; phoneUI.height = 640; const phoneUITex = new THREE.CanvasTexture(phoneUI); phoneUITex.colorSpace = THREE.SRGBColorSpace;
const phoneOverlay = new THREE.Mesh(new THREE.PlaneGeometry(.068, .14), new THREE.MeshBasicMaterial({ map: phoneUITex, transparent: true, toneMapped: false })); phoneOverlay.position.z = .0056; P3.phone.add(phoneOverlay);
// CCTV (guard room monitor): a camera in the hall rendering into the monitor texture
const CRT = new THREE.WebGLRenderTarget(640, 360), cctvCam = new THREE.PerspectiveCamera(50, 16 / 9, .1, 60); cctvCam.up.set(0, 0, 1);

// ================================================================ holograms (director office): crates, revenue chart, Earth with lines and beads
const HOLO = new THREE.Group(); DO.root.add(HOLO); HOLO.position.set(0, 4.05, .8);
const holoM = (op = .55) => new THREE.MeshBasicMaterial({ color: 0x7ff3ff, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const holoL = (op = .9) => new THREE.LineBasicMaterial({ color: 0xbffaff, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
const HC = new THREE.Group(); HOLO.add(HC); const crates = [];
{ const r = rng(201); for (let i = 0; i < 18; i++) { const b = new THREE.BoxGeometry(.11, .11, .08), m = new THREE.Mesh(b, holoM(.18)); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(b), holoL(.95)));
    const cross = new THREE.Mesh(new THREE.PlaneGeometry(.05, .016), holoM(.8)); cross.position.z = .041; m.add(cross); const cross2 = cross.clone(); cross2.rotation.z = Math.PI / 2; m.add(cross2);
    const a = i / 18 * Math.PI * 2, ring = i % 3; m.userData.home = V3(Math.cos(a) * (.16 + ring * .07), Math.sin(a) * (.16 + ring * .07), .15 + (i % 4) * .1); m.userData.seed = [r(), r(), r()]; HC.add(m); crates.push(m); } }
const HR = new THREE.Group(); HOLO.add(HR); const bars = [];
for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .07, 1), holoM(.35)); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), holoL())); m.position.set(-.35 + i * .1, 0, 0); HR.add(m); bars.push(m); }
const roof = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .3), holoM(.12)); roof.position.z = .9; roof.rotation.x = Math.PI / 2; HR.add(roof); const roofEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.0, .3)), holoL()); roofEdge.position.z = .9; HR.add(roofEdge);
const HE = new THREE.Group(); HOLO.add(HE);
const earth = new THREE.Mesh(new THREE.SphereGeometry(.16, 28, 18), holoM(.25)); earth.position.z = .45; HE.add(earth); earth.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(.16, 14, 8)), holoL(.4)));
const continents = new THREE.Mesh(new THREE.SphereGeometry(.163, 28, 18), new THREE.MeshBasicMaterial({ map: texCanvas(256, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(200,255,255,.9)'; for (const [x, y, rx, ry] of [[50, 50, 30, 22], [70, 90, 14, 26], [130, 45, 40, 20], [140, 80, 16, 22], [200, 90, 22, 12], [190, 40, 30, 14]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
earth.add(continents);
const PLANETS = [], LINES = [], BEADS = [];
{ const r = rng(203); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + r() * .3, d = .55 + r() * .25, p = V3(Math.cos(a) * d, Math.sin(a) * d * .6, .3 + r() * .55);
    const pm = new THREE.Mesh(new THREE.SphereGeometry(.03 + r() * .03, 12, 8), holoM(.6)); pm.position.copy(p); HE.add(pm); PLANETS.push(pm);
    const curve = new THREE.QuadraticBezierCurve3(earth.position.clone(), earth.position.clone().lerp(p, .5).add(V3(0, 0, .12)), p);
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(30)), holoL(.6)); HE.add(ln); LINES.push({ ln, curve }); } }
{ const p = V3(.46, -.59, .55), pm = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 8), holoM(.6)); pm.position.copy(p); HE.add(pm); PLANETS.push(pm);   // the line toward the Broker's seat (he touches it in s025)
  const curve = new THREE.QuadraticBezierCurve3(earth.position.clone(), earth.position.clone().lerp(p, .5).add(V3(0, 0, .1)), p); const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(30)), holoL(.6)); HE.add(ln); LINES.push({ ln, curve }); }
const beadM = holoM(.95); for (let i = 0; i < 60; i++) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.006, .012, 3, 6).rotateX(Math.PI / 2), beadM); HE.add(b); BEADS.push(b); }
const riot = new THREE.Mesh(new THREE.CircleGeometry(.03, 12), new THREE.MeshBasicMaterial({ color: 0xff5a3a, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending })); HE.add(riot);
const holoText = (txt, w = .5, col2 = '#bffaff') => { const t2 = texCanvas(512, 96, (c, ww, hh) => { c.clearRect(0, 0, ww, hh); c.fillStyle = col2; c.font = 'bold 54px monospace'; c.textAlign = 'center'; c.fillText(txt, ww / 2, 68); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 512), new THREE.MeshBasicMaterial({ map: t2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); HOLO.add(m); m.visible = false; return m; };
const HT = { doses: holoText('10,000,000 DOSES · READY', .8), alloc: holoText('HUMAN ALLOCATION · Q3', .62), best: holoText('BEST QUARTER', .5, '#ffe08a'), plus12: holoText('+12%', .22, '#ffe08a') };
for (const k in HT) HT[k].up.set(0, 0, 1);
function holoMode(mode, t, opt = {}) {
  HC.visible = mode === 'crates'; HR.visible = mode === 'chart'; HE.visible = mode === 'earth'; for (const k in HT) HT[k].visible = false;
  DO.root.userData.holoLight.intensity = mode ? 4 : 0;
  const face = opt.face || V3(0, -1, 0);
  if (mode === 'crates') {
    const spin = opt.frozen != null ? Math.min(t, opt.frozen) : t, scat = opt.scatter || 0;
    HC.rotation.z = spin * .5;
    crates.forEach((m, i) => { const h = m.userData.home, s = m.userData.seed, fl = scat > 0 ? V3((s[0] - .5) * .9, (s[1] - .5) * .9, (s[2] - .3) * .4).multiplyScalar(outE(scat)) : V3();
      m.position.copy(h).add(fl).add(V3(0, 0, opt.frozen != null && t > opt.frozen ? 0 : .015 * Math.sin(t * 2 + i)));
      m.rotation.set(spin * .7 + i, spin * .5, i + scat * s[2] * 6); m.visible = !(opt.glitch && ((Math.floor(t * 30) + i) % 5 === 0)); });
    if (opt.doses) { HT.doses.visible = true; HT.doses.position.set(0, 0, .72); HT.doses.lookAt(HT.doses.getWorldPosition(V3()).add(face)); }
  } else if (mode === 'chart') {
    const k = opt.grow ?? 1; bars.forEach((m, i) => { const hgt = .08 + .09 * i * (1 + .25 * i) * outE(clamp(k * 8 - i, 0, 1)); m.scale.z = Math.max(.001, i === 7 ? Math.max(hgt, (.6 + 1.2 * outE(clamp(k * 8 - 7, 0, 1)))) : hgt); m.position.z = m.scale.z / 2; });
    roof.visible = roofEdge.visible = true; roof.material.opacity = .12 * (bars[7].scale.z > .9 ? .5 + .5 * Math.sin(t * 40) : 1);
    HT.best.visible = k > .9; HT.best.position.set(.1, 0, 1.12); HT.best.lookAt(HT.best.getWorldPosition(V3()).add(face));
  } else if (mode === 'earth') {
    earth.rotation.z = t * .25; const flow = opt.flow ?? .3;
    BEADS.forEach((b, i) => { const L = LINES[opt.line != null && i % 2 === 0 ? opt.line : i % LINES.length], u = ((t * .35 + i * .137) % 1); b.position.copy(L.curve.getPoint(u)); b.visible = (i / BEADS.length) < flow; });
    riot.visible = !!opt.riot; if (opt.riot) { riot.position.copy(earth.position).add(V3(0, -.165, .04)); riot.material.opacity = opt.riot * (.6 + .4 * Math.sin(t * 50)); riot.lookAt(riot.getWorldPosition(V3()).add(face)); }
    LINES.forEach((L, i) => L.ln.material.opacity = opt.line === i ? .95 : .5);
    if (opt.alloc) { HT.alloc.visible = true; HT.alloc.position.set(0, 0, 1.0); HT.alloc.lookAt(HT.alloc.getWorldPosition(V3()).add(face)); }
    if (opt.plus12) { HT.plus12.visible = true; HT.plus12.position.set(.25, -.1, .75); HT.plus12.lookAt(HT.plus12.getWorldPosition(V3()).add(face)); }
  }
}

// ================================================================ pose helpers (rig units; hands [forward, left, height] from the ground under the hip)
const PX = ST.root.userData.pharmacyX;
const stand = (x = 0, y = 0, e = {}) => P(Object.assign({ hz: .9, lean: .02, twist: 0, hp: 0, hx: x, hy: y, LF: [x + .06, y + .11], RF: [x - .06, y - .11], LH: [.05, .22, .72], RH: [.05, -.22, .72], cL: .3, cR: .3, stepH: .08, idle: 1 }, e));
const seat = (x = 0, e = {}) => stand(x, 0, Object.assign({ _dz: .1, hz: .53, lean: .12, LF: [x + .42, .12], RF: [x + .42, -.12], LH: [.32, .2, .75], RH: [.32, -.2, .75], poleL: [-.35, .55, -1], poleR: [-.35, -.55, -1] }, e));   /* elbows back, out and down: never forward (a forward pole reads as a broken arm) */
const lieBack = (e = {}) => P(Object.assign({ air: 1, pitch: -1.5, hz: .6, lean: 0, twist: 0, hp: .15, LFa: [0, .1, -.84], RFa: [0, -.1, -.84], LH: [.0, .24, .72], RH: [.0, -.24, .72], cL: .4, cR: .4, idle: .3 }, e));
const prone = (e = {}) => P(Object.assign({ _dz: .62, air: 1, pitch: 1.5, hz: .14, lean: 0, twist: 0, hp: -.1, hr: 0, hyw: 1.3, LFa: [0, .12, -.84], RFa: [0, -.12, -.84], LH: [-.1, .3, .2], RH: [-.1, -.3, .2], cL: .4, cR: .4, idle: .2 }, e));
// walking / running along the home frame's +X: n steps from x0 with stride L and step time T; returns [keys, end time]
function steps(t0, x0, n, L, T, run = false, base = {}) {
  const K = [];
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, x = x0 + (i + .5) * L, lf = x0 + (i + (s > 0 ? 1 : 0)) * L, rf = x0 + (i + (s < 0 ? 1 : 0)) * L;
    K.push([t0 + (i + 1) * T, stand(x, 0, Object.assign(run ? { hz: .82, lean: .42, hp: -.1, twist: -s * .3, roll: s * .04, LF: [lf, .1], RF: [rf, -.1], LFz: s < 0 ? .16 : 0, RFz: s > 0 ? .16 : 0, LH: [.12 - s * .36, .24, 1.0 - s * .14], RH: [.12 + s * .36, -.24, 1.0 + s * .14], cL: .75, cR: .75, stepH: .14 }
      : { hz: .925, lean: .05, twist: -s * .12, roll: s * .02, LF: [lf, .1], RF: [rf, -.1], LH: [.05 - s * .16, .23, .71], RH: [.05 + s * .16, -.23, .71] }, base)), run ? 'out' : 'io']); }
  return [K, t0 + n * T, x0 + n * L];
}
const wT = (ch, v, w = 1) => { const s = ch.s || 1; return [v.x / s, v.y / s, v.z / s, w]; };
const at0 = (sh, list) => list.map(([dt, p, e]) => [sh.t0 + dt, p, e]);
const home = (ch, v, yaw) => EK.home(ch, v, yaw);
const wpos = m => m.getWorldPosition(V3());
const headOf = ch => { const J = rig(ch.who, story(T_NOW)), s = ch.s || 1, base = ch.root.position; return J.hc.clone().multiplyScalar(s).add(base); };
let T_NOW = 0;

// ================================================================ 2D overlays: chalk, stamps, ghost outlines, banners, breath
const CHALK = "'Comic Sans MS', 'Chalkboard SE', 'Patrick Hand', cursive";
const toXY = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
function chalk(txt, x, y, k, size = 80, rot = 0, col2 = '#f4f6f0') {   // writes itself left to right (k 0..1)
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.font = `bold ${size}px ${CHALK}`; g.textBaseline = 'middle'; const w = g.measureText(txt).width;
  g.beginPath(); g.rect(-10, -size, (w + 20) * clamp(k, 0, 1), size * 2); g.clip(); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText(txt, 4, 4); g.fillStyle = col2; g.fillText(txt, 0, 0);
  const r = rng(Math.floor(x + y)); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 160; i++) g.fillRect(r() * w, (r() - .5) * size, 2, 2); g.restore();
}
function chalkLine(pts, k, wd = 8, col2 = '#f4f6f0') { if (k <= 0 || pts.length < 2) return; const n = Math.max(2, Math.floor(pts.length * clamp(k, 0, 1))); g.save(); g.strokeStyle = col2; g.lineWidth = wd; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < n; i++) g.lineTo(...pts[i]); g.stroke(); g.restore(); }
function stamp(txt, x, y, k, size = 110, rot = -.08, col2 = '#d8261c') {   // slams in (scale 1.6 -> 1) and holds
  if (k <= 0) return; const s = 1 + .6 * Math.max(0, 1 - k / .12) ** 2, a = Math.min(1, k / .06);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = a; g.font = `900 ${size}px 'Impact', 'Arial Black', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt).width; g.lineWidth = size * .09; g.strokeStyle = col2; g.strokeRect(-w / 2 - size * .3, -size * .7, w + size * .6, size * 1.4); g.fillStyle = col2; g.fillText(txt, 0, size * .04);
  g.globalCompositeOperation = 'destination-out'; const r = rng(txt.length); for (let i = 0; i < 260; i++) g.fillRect((r() - .5) * (w + size * .6), (r() - .5) * size * 1.4, 3 + r() * 6, 2 + r() * 3); g.restore();
}
function ghost(pts3, k, closed = false, wd = 3) {   // the film's special device: a thin white outline that draws itself on, with a slight glow
  if (k <= 0) return; const P2 = pts3.map(toXY).filter(p => p[2] < 1); if (P2.length < 2) return; const n = Math.max(2, Math.floor(P2.length * clamp(k, 0, 1)));
  g.save(); g.lineCap = g.lineJoin = 'round'; g.shadowColor = 'rgba(200,235,255,.9)'; g.shadowBlur = 14; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = wd; g.beginPath(); g.moveTo(P2[0][0], P2[0][1]);
  for (let i = 1; i < n; i++) g.lineTo(P2[i][0], P2[i][1]); if (closed && n === P2.length) g.closePath(); g.stroke(); g.restore();
}
function humanGhost(base, yaw, h = 1.75) {   // an average human silhouette in 3D points (for scale beside the Broker)
  const f = V3(Math.cos(yaw), Math.sin(yaw), 0), s = V3(-Math.sin(yaw), Math.cos(yaw), 0), Q = (a, b, z) => base.clone().addScaledVector(f, a).addScaledVector(s, b).add(V3(0, 0, z * h / 1.75));
  const pts = [Q(0, .1, 0), Q(0, .12, .82), Q(0, .2, .92), Q(0, .24, 1.42), Q(0, .1, 1.48)];
  for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + i / 16 * Math.PI * 2; pts.push(Q(0, Math.sin(a) * .11 * -1 + 0, 1.6 + Math.cos(a) * .12)); }
  pts.push(Q(0, -.1, 1.48), Q(0, -.24, 1.42), Q(0, -.2, .92), Q(0, -.12, .82), Q(0, -.1, 0), Q(0, 0, .8), Q(0, .1, 0)); return pts;
}
function vign(a = .55) { FX.vignette(a, .32); }
function puff(v, t, seed = 1) { const [x, y, z] = toXY(v); if (z > 1) return; const r = rng(seed); g.save(); for (let i = 0; i < 4; i++) { const ph = ((t * .9 + r() + i * .25) % 1); g.globalAlpha = .28 * Math.sin(Math.PI * ph); g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(x + 40 * ph + (r() - .5) * 20, y - 30 * ph, 14 + 40 * ph, 0, 7); g.fill(); } g.restore(); }
function speedStreaks(t, a = .8, cx = W / 2, cy = H / 2) { const r = rng(Math.floor(t * 30) + 3); g.save(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineCap = 'round';
  for (let i = 0; i < 44; i++) { const an = r() * 6.283, d0 = 380 + r() * 400, L = 120 + r() * 260; g.globalAlpha = a * (.4 + .6 * r()); g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(cx + Math.cos(an) * d0, cy + Math.sin(an) * d0 * .6); g.lineTo(cx + Math.cos(an) * (d0 + L), cy + Math.sin(an) * (d0 + L) * .6); g.stroke(); } g.restore(); }
function phoneScreen(mode, k, t) {   // the phone UI over the live recording (render target)
  const c = phoneUI.getContext('2d'), w = 360, h = 640; c.clearRect(0, 0, w, h);
  if (mode === 'rec' || mode === 'banner') { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 0, w, 64); c.fillStyle = (Math.floor(t * 2) % 2) ? '#ff2a2a' : '#a01010'; c.beginPath(); c.arc(34, 32, 13, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 28px monospace'; c.fillText('REC  00:0' + Math.min(9, Math.floor(1 + k)), 58, 42); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, h - 70, 34, 0, 7); c.stroke(); c.fillStyle = '#ff2a2a'; c.beginPath(); c.arc(w / 2, h - 70, 24, 0, 7); c.fill(); }
  if (mode === 'banner') { const y = -150 + 220 * outE(k); c.fillStyle = 'rgba(30,32,40,.96)'; c.beginPath(); c.roundRect(14, y, w - 28, 132, 22); c.fill(); c.fillStyle = '#9ab'; c.font = '20px sans-serif'; c.fillText('Reminders · now', 34, y + 36);
    c.fillStyle = '#fff'; c.font = 'bold 26px sans-serif'; c.fillText('Tomorrow: wake up early.', 34, y + 76); c.fillText('Seriously.', 34, y + 110); }
  phoneUITex.needsUpdate = true;
}
function myScreen(mode, k) {   // his monitor at the office
  if (!OF.root.userData.scrCv) { OF.root.userData.scrCv = document.createElement('canvas'); OF.root.userData.scrCv.width = 512; OF.root.userData.scrCv.height = 300; OF.root.userData.scrTex = new THREE.CanvasTexture(OF.root.userData.scrCv); OF.root.userData.scrTex.colorSpace = THREE.SRGBColorSpace; OF.root.userData.myScreen.material.map = OF.root.userData.scrTex; OF.root.userData.myScreen.material.needsUpdate = true; }
  const c = OF.root.userData.scrCv.getContext('2d'), w = 512, h = 300; c.fillStyle = '#f2f4f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a3a5a'; c.fillRect(0, 0, w, 26); c.fillStyle = '#fff'; c.font = 'bold 15px sans-serif'; c.fillText('Q3_report_FINAL_v7.xlsx', 10, 18);
  c.fillStyle = '#c8ccd8'; for (let i = 0; i < 14; i++) c.fillRect(0, 30 + i * 18, w, 1); for (let j = 0; j < 6; j++) c.fillRect(j * 86, 26, 1, h);
  c.fillStyle = '#334'; c.font = '13px monospace'; for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) c.fillText(((i * 37 + j * 91) % 900 + 100) + '.' + (i * j % 90 + 10), 6 + j * 86, 44 + i * 18);
  if (mode === 'jjj') { c.fillStyle = '#f2f4f8'; c.fillRect(6, 210, 500, 80); c.fillStyle = '#123'; c.font = 'bold 22px monospace'; const n = Math.floor(k * 120); let s = ''; for (let i = 0; i < n; i++) s += 'j'; for (let r2 = 0; r2 < 4; r2++) c.fillText(s.slice(r2 * 38, r2 * 38 + 38), 8, 234 + r2 * 22); }
  OF.root.userData.scrTex.needsUpdate = true;
}
function monitorCCTV(k) {   // guard room monitor: the CCTV render with a grey grade and the IDENTIFIED stamp
  const c = TP.root.userData.monCanvas.getContext('2d'), w = 640, h = 360; c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,255,255,.08)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1); c.fillStyle = '#fff'; c.font = 'bold 20px monospace'; c.fillText('CAM 77-04  21:47:12', 14, 28); c.fillStyle = '#ff3030'; c.fillText('● REC', w - 90, 28);
  TP.root.userData.monTex.needsUpdate = true;
}

// ================================================================ the shots (times from the voice; u = seconds into the shot)
const SHOT_IDS = SYNC.shots.map(s => s.id);
const SD = {};   // per-shot definitions
const shotT = id => SYNC.shots.find(s => s.id === id);
// ---- s001: the alarm clock; slap, miss, bounce, snooze; tilt up to his face (hoodie, in bed). In: VHS rewind 01:54 -> 6:00
SD.c02_s001 = { sets: ['apt'], cast: [KH], light: 'dawn',
  init(sh) { home(KH, V3(1.49, 2.78, 0), 0);
    const rest = lieBack({ hp: .25, hr: -.25, RH: [.1, -.2, .74], LH: [.1, .2, .74], wR: [1.3, 2.6, .62, 0] });
    sh.K = { KH: at0(sh, [[0, rest], [.85, rest],
      [1.0, add(rest, { roll: -.12, wR: [.82, 2.34, .82, 1], cR: .1 }), 'out'], [1.18, add(rest, { roll: -.15, wR: [.6, 2.3, .64, 1], cR: .05 }), 'in'],
      [1.5, add(rest, { roll: -.15, wR: [.62, 2.3, .66, 1], cR: .2 })], [2.2, add(rest, { roll: -.25, wR: [.95, 2.38, .28, 1], cR: .3 }), 'io'],
      [2.6, add(rest, { roll: -.3, wR: [1.05, 2.33, .2, 1], cR: .5 }), 'io'], [2.85, add(rest, { roll: -.3, wR: [1.0, 2.33, .22, 1], cR: .4, ixR: .8 })],
      [3.0, add(rest, { roll: -.3, wR: [1.0, 2.32, .15, 1], cR: .5, ixR: 1 }), 'in'], [3.3, add(rest, { roll: -.3, wR: [1.0, 2.32, .17, 1], cR: .5, ixR: 1 })], [4.2, add(rest, { roll: -.2, wR: [1.0, 2.34, .3, 1], cR: .4 })]]) }; },
  frame(u, t, sh) {
    const c = A.root.userData.clock, P0 = V3(.68, 2.26, .5), bounce = [V3(.85, 1.98, 0), V3(.95, 2.2, 0), V3(1.0, 2.32, 0)];
    let pos = P0.clone(), rz = 0, tilt = 0;
    if (u > 1.18) { const k = u - 1.18;   // knocked off: arc to the floor, two bounces, rest
      if (k < .32) { const v = k / .32; pos = P0.clone().lerp(bounce[0], v); pos.z = lerp(.5, 0, v * v) + .25 * Math.sin(Math.PI * v); rz = v * 2.5; tilt = v * 1.6; }
      else if (k < .62) { const v = (k - .32) / .3; pos = bounce[0].clone().lerp(bounce[1], v); pos.z = .22 * Math.sin(Math.PI * v); rz = 2.5 + v * 1.4; tilt = 1.6 + v * 1.2; }
      else if (k < .82) { const v = (k - .62) / .2; pos = bounce[1].clone().lerp(bounce[2], v); pos.z = .07 * Math.sin(Math.PI * v); rz = 3.9 + v * .5; tilt = 2.8 + v * .34; }
      else { pos = bounce[2].clone(); rz = 4.4; tilt = Math.PI; }
    }
    const buzz = u > .5 && u < 3.0 ? .004 * Math.sin(t * 160) : 0;
    c.position.copy(pos).add(V3(buzz, 0, 0)); c.rotation.set(tilt > 3.1 ? Math.PI : tilt * .0, tilt < 3.1 ? tilt : 0, rz);
    if (u > 2.0) c.rotation.set(0, 0, rz);   // it lands upright, face toward the bed
    A.root.userData.snooze.position.z = u > 3.0 && u < 3.25 ? .095 : .105;
    apartmentClock(A, u < .45 ? (u < .15 ? '1:54' : u < .3 ? '1:00' : '5:59') : '6:00', u > 3.0 || Math.floor(t * 4) % 2 === 0);
    // camera: close on the nightstand, then a hard tilt up to top-down on his face
    const head = headOf(KH), k = ease(u, 3.15, 3.45), pin = ease(u, 2.1, 2.9);
    const e0 = V3(1.42, 1.38, .82).lerp(V3(1.3, 1.85, .55), pin), t0 = V3(.86, 2.12, .42).lerp(V3(1.0, 2.32, .1), pin), e1 = head.clone().add(V3(.25, -.32, .95)), t1 = head.clone().add(V3(0, 0, -.02));
    sh.clockPos = pos;
    return { eye: e0.lerp(e1, k), tgt: t0.lerp(t1, k), lens: lerp(30, 34, k), roll: 0 };
  },
  post(u, t, sh) {
    if (u < .5) FX.rewind(t, { t0: sh.t0 - .02, dur: .52 });
    if (u > 1.2 && u < 2.9) { const path = []; for (let i = 0; i <= 40; i++) { const k = i / 40 * .82, b = [V3(.68, 2.26, .5), V3(.85, 1.98, 0), V3(.95, 2.2, 0), V3(1.0, 2.32, 0)];
        let p; if (k < .32) { const v = k / .32; p = b[0].clone().lerp(b[1], v); p.z = lerp(.5, 0, v * v) + .25 * Math.sin(Math.PI * v); } else if (k < .62) { const v = (k - .32) / .3; p = b[1].clone().lerp(b[2], v); p.z = .22 * Math.sin(Math.PI * v); } else { const v = (k - .62) / .2; p = b[2].clone().lerp(b[3], v); p.z = .07 * Math.sin(Math.PI * v); }
        path.push(p.add(V3(0, 0, .05))); }
      g.save(); g.globalAlpha = 1 - ease(u, 2.5, 2.9); ghost(path, ease(u, 1.2, 2.05), false, 4); g.restore(); }
    if (u > 3.96) { const k = ease(u, 3.96, 4.07); g.save(); g.fillStyle = '#3a4050'; g.beginPath(); g.ellipse(W / 2, H / 2 + (1 - k) * H, W * (.2 + .8 * k), H * (.2 + .9 * k), .2, 0, 7); g.fill(); g.restore(); }   // body wipe: the blanket hits the lens
  } };
// ---- s002: "You're twenty-two." bathroom mirror, brushing and buttoning; fog "22"
SD.c02_s002 = { sets: ['apt'], cast: [KO], light: 'bath',
  init(sh) { home(KO, V3(5.4, 2.35, 0), 0);
    const b = stand(0, 0, { hp: -.02, RH: [.2, -.04, 1.42], cR: .8, LH: [.17, .02, 1.12], cL: .7, ixL: .6, twist: .05 });
    sh.K = { K: at0(sh, [[0, b], [1.05, add(b, { LH: [.17, .03, 1.02] })], [1.25, add(b, { yaw: .9, twist: .4, lean: .1, RH: [.25, -.25, 1.1], LH: [.1, .35, .95] }), 'out'], [1.6, add(b, { yaw: 1.2, twist: .2, RH: [.2, -.25, 1.0], LH: [.1, .3, .9] })]]) }; },
  frame(u, t) { EK.ride(P3.brush, KO.o.glR, [.03, 0, -.02], [0, 0, Math.PI / 2 + .3 * Math.sin(t * 26)]); P3.brush.visible = true;
    A.root.userData.faucetHandle.rotation.z = u * 2;
    const k = ease(u, 0, 1.5); return { eye: V3(4.7, 2.95, 1.72).lerp(V3(4.85, 2.92, 1.7), k), tgt: V3(5.99, 2.45, 1.5), lens: lerp(24, 29, k) }; } };
// ---- s003: badge macro, whip out wide: sprint for the bus, leap on the step; the Helix tower and its ghost outline
SD.c02_s003 = { ride: true, sets: ['st'], cast: [KO, ...COM.slice(0, 6)], light: 'winter',
  init(sh) { home(KO, V3(-4.2, 4.7, .15), 0);
    const [R1, tE, xE] = steps(.75, 0, 14, .8, .132, true);
    sh.runEnd = tE; sh.runX = xE;
    sh.K = { K: at0(sh, [[0, stand(0, 0, { lean: .1, hp: -.05 })], [.6, stand(0, 0, { hz: .84, lean: .3, LH: [.3, .24, .95], RH: [-.2, -.24, .8], cL: .7, cR: .7 })], ...R1,
      [tE - .75 + .15, stand(xE, 0, { hz: .7, lean: .5, LF: [xE + .1, .1], RF: [xE - .3, -.1], LH: [.3, .2, 1.2], RH: [-.3, -.3, 1.0] }), 'in'],
      [tE - .75 + .4, stand(xE + .6, -.9, { hz: .95, lean: .1, LF: [xE + .6, -.8], RF: [xE + .5, -1.0], LFz: .3, RFz: .3, LH: [.15, .15, 1.45], RH: [.1, -.3, .95], cL: .9 }), 'out'], [3.3, stand(xE + .6, -.9, { hz: .95, lean: .05, LF: [xE + .6, -.8], RF: [xE + .5, -1.0], LFz: .3, RFz: .3, LH: [.12, .15, 1.48], RH: [.1, -.3, .95], cL: .9 })]]) };
    COM.slice(0, 6).forEach((c, i) => { const x = -1.5 + i * 1.55, y = 5.7 + (i % 2) * .6; home(c, V3(x, y, .15), i % 2 ? Math.PI * .9 : -Math.PI * .1);
      const pass = .75 + (x + 4.2) / (.8 / .132) * .9; const b = stand(0, 0, { LH: [.12, .18, .95], RH: [.12, -.18, .95], cL: .8, cR: .8 });
      sh.K[c.who] = at0(sh, [[0, b], [pass - .2, b], [pass, add(b, { hy: .35, LF: [0, .45], RF: [-.06, .25], lean: -.15, hp: .1 }), 'out'], [pass + .9, add(b, { hy: .3, LF: [0, .42], RF: [-.06, .22] })]]); });
  },
  pre(u, t, sh) {
    const bus = ST.root.userData.bus, bx = u < 1.5 ? 2.8 : 2.8 + 1.6 * (u - 1.5) ** 2;
    bus.position.set(bx, 1.8, 0); ST.root.userData.busDoor.position.x = 3.2 + (u > 2.95 ? -.55 * ease(u, 2.95, 3.1) : 0);
    const tl = sh.runEnd - .75 + .4; if (u > tl) { const d = bx - (2.8 + 1.6 * Math.max(0, tl - 1.5) ** 2); HOME.K[0].x = -4.2 + d; }
  },
  frame(u, t, sh) {
    if (u < .62) { const J = rig('K', story(t)), b = KO.o.badge.getWorldPosition(V3()); KO.o.badge.rotation.y = Math.sin(u * 14) * .6; return { eye: b.clone().add(V3(.32, -.18, .02)), tgt: b, lens: 46 }; }
    const hip = rig('K', story(t)).hip, kx = hip.x, w = ease(u, .62, .8);
    if (u < 1.75) return { eye: V3(-3.5, -6.5, 4.8), tgt: V3(9, 10, 9 + 4 * w), lens: 29.4, noDolly: true, roll: (1 - w) * .2, speed: .3 * (1 - ease(u, .82, .92)) };
    return { eye: V3(kx + 4.5, 3.55, 1.3), tgt: V3(kx - .3, 5.1, 1.35), lens: 22, speed: 0 };
  },
  post(u, t, sh) {
    if (u > .58 && u < .8) { const src = FX; g.save(); g.globalAlpha = .7; g.filter = 'blur(18px)'; g.drawImage(cv, -60, 0, W + 120, H); g.restore(); }
    if (u > .9) { const tw = ST.root.userData.tower, c0 = V3(14, 13, 0), k = ease(u, 1.1, 2.4), Hh = 150;   // the tower's height laid down along the street as a white outline
      const pts = [c0.clone(), c0.clone().add(V3(0, 0, Hh)), c0.clone().add(V3(13, 0, Hh)), c0.clone().add(V3(13, 0, 0))]; ghost(pts, k, false, 3);
      if (u > 1.6) { const tv = toXY(V3(14, 13, 40)); chalk('HELIX DYNAMICS', tv[0] - 180, 120, ease(u, 1.7, 2.3), 46, 0); } }
    if (u > .8 && u < 1.1) FX.windLines(t, [0, H * .35, W, H * .4], { color: 'rgba(255,255,255,.6)' });   // speed lines only 0.3 s on the dash
  } };
// ---- s004: three identical payslips; the newest slapped on; chalk +0% x3
SD.c02_s004 = { sets: ['apt'], cast: [KO], light: 'dawn',
  init(sh) { home(KO, V3(2.98, 3.22, 0), 0);
    const b = stand(0, 0, { hp: .08, RH: [.25, -.25, 1.05], cR: .6, LH: [.05, .22, .72] });
    sh.K = { K: at0(sh, [[0, b], [.2, add(b, { RH: [.3, -.05, 1.3], cR: .2 })], [.42, add(b, { wR: [3.5, 3.36, 1.4, 1], cR: .05, lean: .12 }), 'in'], [.9, add(b, { wR: [3.5, 3.36, 1.4, 1], cR: .05, lean: .12 })], [1.4, add(b, { RH: [.2, -.25, 1.0], cR: .4 })]]) }; },
  frame(u) { A.root.userData.slips[2].visible = u > .42; A.root.userData.fridgeDoor.rotation.z = -1.25 * ease(u, 2.2, 2.34) ** 2;
    const k = ease(u, .18, .3); return { eye: V3(3.08, 2.86, 1.42), tgt: V3(3.52, 3.18, 1.36), lens: lerp(30, 44, k) }; },
  post(u) { const s = A.root.userData.slips.map(m => toXY(m.getWorldPosition(V3()))); const k = u - .9;
    if (u > 2.0) return; for (let i = 0; i < 3; i++) chalk('+0%', s[i][0] - 95, s[i][1] + 10, clamp((k - i * .22) / .3, 0, 1), 110, -.1); } };
// ---- s005: the mechanical price tag flips 4.99 -> 6.49 in front of his nose; chalk 1.09 crossed out, x6
SD.c02_s005 = { sets: ['shop'], cast: [KO], light: 'shop',
  init(sh) { home(KO, V3(.2, 2.42, 0), -.6); const b = stand(0, 0, { hp: .22, lean: .22, hyw: -.15, LH: [.05, .22, .72], RH: [.05, -.22, .72] });
    sh.K = { K: at0(sh, [[0, b], [1.0, add(b, { hp: .26, lean: .25 })], [2.0, add(b, { hp: .18, lean: .2 })]]) };
    const tg = SH.root.userData.heroTag.g; tg.rotation.z = .55; },
  frame(u) { const seq = [[0, '4.99'], [.55, '5.99'], [.95, '6.99'], [1.35, '6.49']]; let txt = '4.99', fl = 0; for (const [a, s] of seq) if (u >= a) txt = s; for (const [a] of seq) if (u >= a - .12 && u < a && a > 0) fl = (u - a + .12) / .12;
    shopTag(SH, txt, fl); return { eye: V3(.3, 1.62, 1.45), tgt: V3(.58, 2.1, 1.46), lens: 36 }; },
  post(u) { const tg = toXY(V3(.62, 2.0, 1.2)); chalk('1.09', tg[0] - 330, tg[1] + 150, ease(u, 1.5, 1.85), 70, -.05); if (u > 1.9) chalkLine([[tg[0] - 345, tg[1] + 160], [tg[0] - 170, tg[1] + 140]], ease(u, 1.9, 2.05), 9);
    chalk('×6', tg[0] - 120, tg[1] + 150, ease(u, 2.05, 2.3), 96, -.08); } };
// ---- s006: cereal or coffee; the wallet in his teeth; the cereal goes back; TV: SHORTAGE DAY 312
SD.c02_s006 = { sets: ['shop'], cast: [KO, ANC], light: 'shop', tv: true,
  init(sh) { home(KO, V3(-.12, 2.45, 0), Math.PI - .75); home(ANC, V3(0, -.15, 0), -Math.PI / 2);
    const b = stand(0, 0, { LH: [.3, .17, 1.12], RH: [.3, -.17, 1.12], cL: .9, cR: .9, hp: .1 });
    sh.K = { K: at0(sh, [[0, add(b, { hyw: .3 })], [.6, add(b, { hyw: -.3 })], [1.1, add(b, { hyw: 0, hp: .05 })], [1.85, add(b, { hp: .12, slump: .4, shrug: -.3 }), 'out'], [2.2, add(b, { hp: .2, slump: .5 })],
      [2.7, add(b, { LH: [.55, .3, 1.15], twist: .3, lean: .12 }), 'io'], [3.0, add(b, { LH: [.1, .22, .78], cL: .3, twist: 0, RH: [.32, -.12, 1.2], hp: 0, slump: .1 })]]),
      AN: [[0, seat(0, { hz: .55, LH: [.35, .15, .78], RH: [.35, -.15, .78] })]] }; },
  frame(u, t) { const cerOn = u < 2.75; P3.cereal.visible = true; P3.jar.visible = true;
    if (cerOn) EK.ride(P3.cereal, KO.o.glL, [.04, -.02, -.03], [0, 0, 0]); else { P3.cereal.position.set(-.72, 2.7, 1.07); P3.cereal.rotation.set(0, 0, 0); }
    EK.ride(P3.jar, KO.o.glR, [.04, .02, -.03], [0, 0, 0]);
    P3.wallet.visible = u > 1.1 && u < 2.1; if (P3.wallet.visible) { const J = rig('K', story(t)); P3.wallet.position.copy(J.hc).add(ap(J.Mh, .23, 0, -.09)); P3.wallet.quaternion.setFromRotationMatrix(J.Mh); P3.wallet.scale.set(1, 1, 1 + ease(u, 1.25, 1.4)); }
    const k = ease(u, 0, 3.45); return { eye: V3(.42, 3.75, 1.62).lerp(V3(.3, 3.4, 1.58), k), tgt: V3(-.2, 2.2, 1.6), lens: lerp(22, 27, k) }; },
  post(u) {} };
// ---- s007: Food. Power. Medicine. Three inserts with stamps
SD.c02_s007 = { sets: ['shop', 'st'], cast: [...COM.slice(0, 8)], light: 'shop',
  init(sh) { const b = stand(0, 0, { LH: [.1, .18, .95], RH: [.1, -.18, .95], cL: .8, cR: .8, hp: .1 });
    COM.slice(0, 8).forEach((c, i) => { home(c, V3(PX + .5 + i * .72, 6.1 + (i % 2) * .15, .15), Math.PI + (i % 3 - 1) * .1); sh.K[c.who] = [[0, add(b, { hyw: (i % 3 - 1) * .2 })]]; }); },
  sub(u) { return u < .58 ? 0 : u < 1.36 ? 1 : 2; },
  pre(u, t, sh) { const s = this.sub(u); SETS.shop.root.visible = s === 0; SETS.st.root.visible = s > 0; sh.lightKey = s === 0 ? 'shop' : s === 1 ? 'dusk' : 'winter';
    for (const c of COM.slice(0, 8)) vis(c, s === 2); },
  frame(u, t, sh) { const s = this.sub(u);
    const lamp = ST.root.userData.lamps[5]; lamp.material.color.setScalar(s === 1 ? (u < 1.0 ? (Math.sin(t * 90) > .2 ? 1.1 : .2) : (u < 1.1 ? .6 : .05)) : 1.1);
    if (s === 0) return { eye: V3(-.32, 2.02, 1.2), tgt: V3(-.9, 2.42, 1.0), lens: 32 };
    if (s === 1) { const lp = lamp.position; return { eye: lp.clone().add(V3(-2.5, -6.5, -3.6)), tgt: lp.clone().add(V3(0, 0, -.6)), lens: 22, look: 'dusk' }; }
    return { eye: V3(PX + 7.5, -.5, 1.4), tgt: V3(PX + 1, 6.6, 1.5), lens: 24 };
  },
  post(u) { const s = this.sub(u), k = s === 0 ? u : s === 1 ? u - .58 : u - 1.36;
    if (s === 0) stamp('SOLD OUT', W * .62, H * .3, k - .05, 120, -.1); if (s === 1) stamp('POWER RATIONED 18:00–06:00', W * .5, H * .78, k - .08, 64, .04, '#f0c040');
    if (s === 2) stamp('LIMIT 1 PER PERSON', W * .5, H * .22, k - .05, 82, -.06); } };
// ---- s008: the queue in the cold under WE ALL SACRIFICE; the father lifts his kid; he waits with a coffee
const QUEUE = i => V3(PX + 1.0 + i * .78, 6.05 + (i % 2) * .12, .15);
function queueKeys(sh, flinchAt = null) {
  const b = stand(0, 0, { LH: [.1, .18, .98], RH: [.1, -.18, .98], cL: .8, cR: .8, hp: .08 });
  const who = [COM[0], COM[1], FAT, COM[2], KO, COM[3], COM[4], COM[5], COM[6]];
  who.forEach((c, i) => { home(c, QUEUE(i), Math.PI + ((i * 7) % 3 - 1) * .12);
    const stamp2 = i % 3 === 1 ? [[.3, add(b, { LFz: .08, hz: .9 })], [.5, b], [.75, add(b, { RFz: .08 })], [.95, b]] : [];
    let K = [[0, b], ...stamp2];
    if (c === KO) K = [[0, stand(0, 0, { RH: [.22, -.1, 1.22], cR: .85, LH: [.05, .22, .72], hp: .05 })], [.9, stand(0, 0, { RH: [.2, -.02, 1.45], cR: .85, hp: -.12, LH: [.05, .22, .72] })], [1.5, stand(0, 0, { RH: [.22, -.1, 1.22], cR: .85, hp: .05 })]];
    if (c === FAT) K = [[0, stand(0, 0, { LH: [.25, .2, 1.0], RH: [.25, -.2, 1.0], cL: .6, cR: .6 })], [.5, stand(0, 0, { hz: .8, lean: .15, LH: [.32, .2, 1.4], RH: [.32, -.2, 1.4] })], [1.1, stand(0, 0, { LH: [.12, .16, 1.62], RH: [.12, -.16, 1.62], cL: .7, cR: .7 }), 'out']];
    if (flinchAt != null) K = [[0, K[K.length - 1][1]], [flinchAt - .1 + i * .05, K[K.length - 1][1]], [flinchAt + .15 + i * .05, add(K[K.length - 1][1], { lean: -.18, hy: .15, hp: .15 }), 'out'], [flinchAt + 1.4, K[K.length - 1][1]]];
    sh.K[c.who] = at0(sh, K); });
  return who;
}
function kidOnShoulders(u, lift) {   // the kid sits on the father's shoulders (or is lifted from the ground)
  const J = rig('FA', story(T_NOW)), s = FAT.s, sh = J.neck.clone().multiplyScalar(s), ks = KID.s;
  const ground = QUEUE(2).clone().add(V3(.35, -.2, 0)), top = sh.clone().add(ap(J.Mc, -.2, 0, .16).multiplyScalar(s));
  const p = ground.clone().lerp(top, lift); HOME.KD = [V3(p.x / ks, p.y / ks, p.z / ks), Math.PI];
  KEYS.KD = [[0, P({ hz: lerp(.9, .25, lift), lean: lerp(.02, .1, lift), twist: 0, hp: 0, LF: lift > .5 ? [.25, .32] : [.06, .11], RF: lift > .5 ? [.25, -.32] : [-.06, -.11], LFz: lift * .2, RFz: lift * .2, LH: [.1, .25, lerp(.72, 1.25, lift)], RH: [.1, -.25, lerp(.72, 1.25, lift)], cL: .6, cR: .6, air: lift > .5 ? 1 : 0, LFa: [.32, .3, -.25], RFa: [.32, -.3, -.25] })]];
}
SD.c02_s008 = { contact: [['FA', 'KD']], sets: ['st'], cast: [COM[0], COM[1], COM[2], COM[3], COM[4], COM[5], COM[6], FAT, KID, KO], light: 'winter',
  init(sh) { queueKeys(sh); },
  pre(u) { kidOnShoulders(u, ease(u, .45, 1.1)); },
  frame(u, t) { EK.ride(P3.cup, KO.o.glR, [.02, .03, .0], [0, -Math.PI / 2, 0]); P3.cup.visible = true;
    return { eye: V3(PX + 1.6 + u * 1.2, 2.6, 1.5), tgt: V3(PX + 3.4 + u * 1.2, 6.5, 2.4), lens: 20 }; },
  post(u, t) { [COM[0], COM[1], FAT, COM[3], KO, COM[4]].forEach((c, i) => puff(headOf(c).add(V3(-.25, 0, -.05)), t + i * .3, i + 2)); } };
// ---- s009: the limo glides past in slow motion; the Director behind the tinted glass; the queue flinches
SD.c02_s009 = { contact: [['FA', 'KD']], sets: ['st'], cast: [COM[0], COM[1], COM[2], COM[3], COM[4], COM[5], COM[6], FAT, KID, KO, DIR], light: 'winter',
  init(sh) { queueKeys(sh, 1.0); },
  pre(u, t) { kidOnShoulders(u, 1);
    const x = PX - 8 + 5.2 * u; LIMO.root.position.set(x, 2.0, 0); LIMO.drive(x, 0); LIMO.root.updateMatrixWorld(true);
    const seatP = LIMO.root.localToWorld(V3(-.6, -.35, .25)); HOME.D = [seatP.clone().multiplyScalar(1 / DIR.s), 0];
    KEYS.D = [[0, seat(0, { hz: .52, LH: [.28, .12, .98], RH: [.28, -.12, .98], cL: .5, cR: .5, hp: .25 })]]; },
  frame(u, t) { EK.ride(P3.cup, KO.o.glR, [.02, .03, .0], [0, -Math.PI / 2, 0]); P3.cup.visible = true;
    return { eye: V3(PX + 2.6, -2.6, .9), tgt: V3(PX + 2.6, 3.2, 1.45), lens: 19 }; },
  post(u, t) { if (u > .3 && u < 2.6) { const lp = toXY(LIMO.root.localToWorld(V3(-.3, -.95, .72))); g.save(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(lp[0] - 120 - i * 30, lp[1] - 60 + i * 24); g.lineTo(lp[0] - 320 - i * 40, lp[1] - 60 + i * 24); g.stroke(); } g.restore(); } } };
// ---- s011: "Could I buy just half?": she counts her coins twice; he waits behind
SD.c02_s011 = { sets: ['ph'], cast: [OLD, KO, PHA], light: 'pharm',
  init(sh) { home(OLD, V3(-.22, 1.58, 0), Math.PI / 2); home(KO, V3(-.85, .72, 0), Math.PI / 2 + .2); home(PHA, V3(-.3, 2.78, 0), -Math.PI / 2);
    const b = stand(0, 0, { slump: .35, hp: .3, lean: .12, RH: [.26, -.05, .98], cR: .1, puR: 1, LH: [.25, .06, 1.0], cL: .55, ixL: 1 });
    const cnt = (d) => [[d + 0, add(b, { LH: [.27, .02, 1.0] })], [d + .25, add(b, { LH: [.27, -.04, 1.0] })], [d + .5, add(b, { LH: [.27, -.08, .99] })], [d + .75, add(b, { LH: [.27, -.02, 1.0] })]];
    sh.K = { W: at0(sh, [[0, b], ...cnt(.2), ...cnt(1.0), [1.9, add(b, { hp: .1, hyw: .0 })], ...cnt(2.0), ...cnt(2.8), [3.7, add(b, { hp: .05 })]]),
      K: at0(sh, [[0, stand(0, 0, { hp: .1, LH: [.05, .22, .72], RH: [.05, -.22, .72] })]]), F: at0(sh, [[0, stand(0, 0, { hp: .35, hyw: .4, LH: [.3, .2, .95], RH: [.3, -.15, .95] })]]) }; },
  frame(u, t) { const J = rig('W', story(t)); P3.coins.visible = true; EK.ride(P3.coins, OLD.o.glR, [.03, 0, -.03], [0, 0, 0]);
    return { eye: V3(.32, 2.5, 1.38), tgt: V3(-.35, 1.45, 1.12), lens: 27 }; } };
// ---- s012: "Company policy. Full packs only." The pharmacist looks at the till; she nods and leaves
SD.c02_s012 = { sets: ['ph'], cast: [OLD, KO, PHA], light: 'pharm',
  init(sh) { home(OLD, V3(-.22, 1.58, 0), Math.PI / 2); home(KO, V3(-.85, .72, 0), Math.PI / 2 + .2); home(PHA, V3(-.3, 2.78, 0), -Math.PI / 2);
    const b = stand(0, 0, { slump: .35, hp: .25, lean: .1, RH: [.22, -.05, .95], cR: .7, LH: [.1, .2, .75] });
    const [Wk] = steps(3.55, 0, 6, .32, .3, false, { slump: .4, hp: .3, RH: [.15, -.1, .9], cR: .7 });
    sh.K = { W: at0(sh, [[0, b], [2.6, b], [2.8, add(b, { hp: .45 }), 'out'], [3.0, add(b, { hp: .2 })], [3.15, add(b, { hp: .42 })], [3.35, add(b, { hp: .3 })], [3.55, add(b, { yaw: -2.27, hp: .35 }), 'io'], [3.56, b], ...Wk.map(([tt, p, e]) => [tt + .1, p, e])]),
      K: at0(sh, [[0, stand(0, 0, { hp: .05 })], [3.0, stand(0, 0, { hp: .05, hyw: -.35 })]]),
      F: at0(sh, [[0, stand(0, 0, { hp: .4, hyw: .45, lean: .1, LH: [.32, .18, .95], RH: [.32, -.12, .95], cR: .5 })], [1.0, stand(0, 0, { hp: .38, hyw: .42, lean: .1, LH: [.32, .18, .95], RH: [.35, -.1, 1.0], cR: .5 })], [3.0, stand(0, 0, { hp: .4, hyw: .45, lean: .1, LH: [.32, .18, .95], RH: [.32, -.12, .95] })]]) };
    // her walk turns her toward the door: re-home the walk along the new heading
    sh.walkDir = -.70; },
  pre(u, t, sh) { if (u >= 3.56) HOME.W[1] = sh.walkDir; },
  frame(u, t, sh) { P3.coins.visible = u < 3.5; if (P3.coins.visible) EK.ride(P3.coins, OLD.o.glR, [.03, 0, -.03], [0, 0, 0]);
    return { eye: V3(.28, .55, 1.55), tgt: V3(-.3, 2.6, 1.42), lens: 25 }; } };
// ---- s013: (wordless under the narration) the coins in his own palm, the door, the one tick of the wall clock
SD.c02_s013 = { sets: ['ph'], cast: [KO], light: 'pharm',
  init(sh) { home(KO, V3(-.6, 1.25, 0), Math.PI / 2 - .2);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { hp: .45, RH: [.3, -.05, 1.12], cR: .15, puR: 1 })], [.7, stand(0, 0, { hp: .4, RH: [.3, -.05, 1.12], cR: .15, puR: 1 })], [.95, stand(0, 0, { hp: -.15, hyw: -1.1, RH: [.25, -.1, 1.0], cR: .8 }), 'out'], [1.4, stand(0, 0, { hp: -.2, hyw: -1.15, RH: [.25, -.1, 1.0], cR: .95 })]]) }; },
  frame(u, t) { P3.coinsK.visible = u < .95; if (P3.coinsK.visible) EK.ride(P3.coinsK, KO.o.glR, [.03, 0, -.03], [0, 0, 0]);
    pharmacyClock(PH, u < 1.02 ? 12 : 13, 32, 8);
    const head = headOf(KO), k = ease(u, .8, 1.15);
    return { eye: V3(-.1, 2.15, 1.55).lerp(V3(-.1, 1.4, 1.45), k), tgt: head.clone().add(V3(.08, -.05, -.22)).lerp(V3(1.65, .08, 2.45), k), lens: lerp(30, 28, k) }; },
  post(u) { vign(.6); } };
// ---- s014: "You'll think about that one second...": at the glass door, fist of coins; outside the line moves on; one chalk tick on the glass
SD.c02_s014 = { sets: ['ph'], cast: [KO, COM[7], COM[8], COM[9], COM[1]], light: 'pharm',
  init(sh) { home(KO, V3(1.62, .62, 0), -Math.PI / 2 + .15);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { hp: .1, RH: [.18, -.18, .95], cR: 1, LH: [.05, .22, .72] })], [2.0, stand(0, 0, { hp: .12, RH: [.2, -.16, .98], cR: 1 })]]) };
    [COM[7], COM[8], COM[9], COM[1]].forEach((c, i) => { home(c, V3(1.65 + (i % 2) * .2, -.75 - i * .75, 0), Math.PI / 2); const [Wk] = steps(.4 + i * .1, 0, 2, .3, .35, false, { LH: [.1, .18, .95], RH: [.1, -.18, .95], cL: .8, cR: .8 });
      sh.K[c.who] = at0(sh, [[0, stand(0, 0, { LH: [.1, .18, .95], RH: [.1, -.18, .95], cL: .8, cR: .8 })], ...Wk]); }); },
  frame(u) { return { eye: V3(2.3, 1.25, 1.55), tgt: V3(1.42, -1.0, 1.3), lens: 28 }; },
  post(u) { const p = toXY(V3(1.38, -.005, 1.45)); chalkLine([[p[0], p[1] - 60], [p[0] + 6, p[1] + 60]], ease(u, .5, .75), 10); } };
// ---- s015: 7:04 PM; every desk dark but his; the supervisor drops the folder on his keyboard: jjjjjj
SD.c02_s015 = { sets: ['off'], cast: [KO, SUP], light: 'night_office',
  init(sh) { home(KO, V3(-1.9, -.52, 0), Math.PI / 2); home(SUP, V3(-5.6, -1.25, 0), 0);
    const typ = i => seat(0, { LH: [.42, .14, .92 + (i % 2) * .02], RH: [.42, -.14, .92 + ((i + 1) % 2) * .02], cL: .5, cR: .5, hp: .12, lean: .15 });
    const KK = []; for (let i = 0; i < 18; i++) KK.push([i * .14, typ(i), 'snap']);
    KK.push([2.45, add(typ(0), { lean: -.12, hp: -.05, LH: [.3, .2, .95], RH: [.3, -.2, .95] }), 'out'], [5.88, add(typ(0), { lean: -.05, hp: .05, LH: [.35, .2, .93], RH: [.35, -.2, .93] })]);
    const [Wk, tE, xE] = steps(0, 0, 9, .38, .25, false, { LH: [.15, .2, .95], RH: [.2, -.12, 1.08], cR: .85 });
    const [Wk2] = steps(4.6, 0, 6, .38, .25, false);
    sh.rehome = [[tE, SUP, V3(-5.6 + xE, -1.25, 0), 0]];
    sh.K = { K: at0(sh, KK), S: at0(sh, [[0, stand(0, 0, { RH: [.2, -.12, 1.08], cR: .85 })], ...Wk, [tE + .001, stand(0, 0, { RH: [.2, -.12, 1.08], cR: .85 })], [2.4, stand(0, 0, { yaw: .6, RH: [.42, -.05, 1.05], cR: .85, lean: .15 }), 'out'], [2.5, stand(0, 0, { yaw: .6, RH: [.45, -.05, .9], cR: .3, lean: .2 }), 'snap'],
      [3.0, stand(0, 0, { yaw: .7, hp: .1, LH: [.2, .25, 1.05], RH: [.25, -.1, 1.0] })], [4.4, stand(0, 0, { yaw: .7, hp: .05, RH: [.3, -.08, 1.25], ixR: 1, cR: .6 })], [4.6, stand(0, 0, {})], ...Wk2]) }; },
  frame(u, t, sh) { const f = P3.folder; f.visible = true;
    if (u < 2.45) { EK.ride(f, SUP.o.glR, [.08, 0, -.03], [0, Math.PI / 2, 0]); } else { const k = ease(u, 2.45, 2.6); f.position.set(-1.9, -.05, lerp(.95, .83, k)); f.rotation.set(0, 0, .12); }
    myScreen(u < 2.55 ? 'sheet' : 'jjj', ease(u, 2.55, 4.5));
    if (u < 2.2) return { eye: V3(-4.7, -4.4, 1.85), tgt: V3(-2.4, -.3, .98), lens: 21 };
    return { eye: V3(-.75, -1.75, 1.5), tgt: V3(-2.0, -.25, .95), lens: 24 }; } };
// ---- s016: "Thanks. I try.": a tired thumbs-up at the screen; folder under the arm; he stands
SD.c02_s016 = { sets: ['off'], cast: [KO], light: 'night_office',
  init(sh) { home(KO, V3(-1.9, -.52, 0), Math.PI / 2);
    const s0 = seat(0, { lean: .05, hp: .05, LH: [.35, .2, .93], RH: [.35, -.2, .93] });
    sh.K = { K: at0(sh, [[0, s0], [.25, add(s0, { RH: [.22, -.28, 1.35], cR: 1 }), 'out'], [1.2, add(s0, { RH: [.22, -.28, 1.35], cR: 1 })], [1.45, add(s0, { LH: [.35, .05, .93], cL: .7, RH: [.3, -.2, .93], cR: .4 }), 'io'],
      [2.05, stand(0, 0, { LH: [.0, .2, 1.12], cL: .7, hp: .05 }), 'out']]) }; },
  frame(u) { const f = P3.folder; f.visible = true; if (u < 1.6) { f.position.set(-1.9, -.05, .83); f.rotation.set(0, 0, .12); } else EK.ride(f, KO.o.glL, [.06, .05, .0], [Math.PI / 2, 0, 0]);
    if (u > .25 && u < 1.3) { const o = KO.o, gl2 = o.glR, up = V3(0, 0, 1); const b = gl2.position.clone().add(V3(0, 0, .03)); segPlace(o.thR, b, b.clone().addScaledVector(up, .036)); segPlace(o.th2R, b.clone().addScaledVector(up, .036), b.clone().addScaledVector(up, .07)); }
    myScreen('jjj', 1);
    const k = ease(u, .05, .2); return { eye: V3(-1.6, .12, 1.3), tgt: V3(-1.95, -.55, 1.15), lens: lerp(22, 30, k) }; } };
// ---- s018: the 77th floor; he walks to the Director's door, the knock freezes a centimetre from the wood; through the crack: 10,000,000 doses
SD.c02_s018 = { sets: ['top', 'dir'], cast: [KO, DIR, SCI], light: 'top', holo: 'crates',
  init(sh) { home(KO, V3(14.6, -.35, 0), 0); home(DIR, DOW(0, 4.95), -Math.PI / 2); home(SCI, DOW(-.85, 3.25), Math.PI / 2 - .4);
    const [Wk, tE, xE] = steps(0, 0, 8, .5, .36, false, { LH: [.05, .2, 1.05], cL: .7, RH: [.05 + 0, -.23, .71] });
    const st0 = stand(0, 0, { LH: [.0, .2, 1.05], cL: .7 });
    sh.rehome = [[tE, KO, V3(14.6 + xE, -.35, 0), 0]];
    sh.K = { K: at0(sh, [[0, stand(0, 0, { LH: [.0, .2, 1.05], cL: .7 })], ...Wk, [tE + .001, st0], [tE + .3, add(st0, { yaw: 1.2 }), 'io'], [tE + .55, add(st0, { yaw: 1.35, RH: [.32, -.1, 1.55], cR: 1, lean: .05 }), 'out'],
      [tE + .75, add(st0, { yaw: 1.35, RH: [.42, -.08, 1.52], cR: 1, lean: .08 }), 'in'], [tE + .78, add(st0, { yaw: 1.35, RH: [.42, -.08, 1.52], cR: 1, lean: .08, hp: -.05 })], [6.5, add(st0, { yaw: 1.35, RH: [.415, -.08, 1.515], cR: 1, lean: .1, hp: -.08, hyw: .25 })]]),
      D: at0(sh, [[0, seat(0, { lean: -.08, hp: .05, LH: [.35, .15, .9], RH: [.35, -.15, .9] })]]),
      SC: at0(sh, [[0, stand(0, 0, { RH: [.3, -.1, 1.15], LH: [.25, .12, 1.1], cL: .8, hp: .1 })], [3, stand(0, 0, { RH: [.45, -.1, 1.25], LH: [.25, .12, 1.1], cL: .8, hp: .05, lean: .1 })]]) };
    sh.tE = tE; sh.xE = xE; },
  frame(u, t, sh) { holoMode('crates', t, { doses: u > 4.6, face: V3(.4, -1, 0) });
    if (u < 3.0) { const hip = rig('K', story(t)).hip; return { eye: V3(hip.x + 2.6, -1.1, 1.5), tgt: V3(hip.x, -.2, 1.25), lens: 24 }; }
    if (u < 4.4) { const k = ease(u, 3.0, 4.3), fist = wpos(KO.o.glR); return { eye: V3(17.3, .5, 1.65).lerp(V3(17.75, .95, 1.6), k), tgt: fist.clone().add(V3(.2, .2, 0)), lens: lerp(26, 40, k) }; }
    const k = ease(u, 4.4, 6.44); return { eye: V3(19.15, .75, 1.45).lerp(V3(19.1, 1.0, 1.42), k), tgt: DOW(.2, 3.9, 1.15), lens: lerp(26, 32, k) }; },
  post(u, t, sh) { if (u < 1.6) FX.odometer(t, { t0: sh.t0 + .05, from: 12, value: 77, prefix: 'FL ', at: [W * .78, H * .2], size: 110, dur: 1.0, hold: .4 });
    if (u > 4.4) { vign(.8); FX.odometer(t, { t0: sh.t0 + 4.65, value: 10000000, suffix: ' DOSES', at: [W * .5, H * .82], size: 84, dur: 1.2, hold: 1.0 }); } } };
// ---- s019: "Hold it.": a manicured hand flat on the glass; the crates freeze mid-turn
SD.c02_s019 = { sets: ['dir'], cast: [DIR], light: 'dir', holo: 'crates',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); const b = seat(0, { lean: .05, hp: .1, RH: [.35, -.15, .9], LH: [.35, .15, .9] });
    sh.K = { D: at0(sh, [[0, b], [.12, add(b, { wL: wT(DIR, DOW(-.2, 4.5, .79), 1), cL: 0, lean: .3 }), 'in'], [1.5, add(b, { wL: wT(DIR, DOW(-.2, 4.5, .79), 1), cL: 0, lean: .3 })]]) }; },
  frame(u, t, sh) { holoMode('crates', t, { frozen: sh.t0 + .15, face: V3(-.4, -1, 0) }); return { eye: DOW(-.72, 3.55, 1.12), tgt: DOW(-.22, 4.2, .86), lens: 36 }; } };
// ---- s020: "Hold it? People are-": the grey finger jabs the frozen hologram; the crates scatter
SD.c02_s020 = { sets: ['dir'], cast: [DIR, SCI], light: 'dir', holo: 'crates',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); home(SCI, DOW(-.78, 3.3), Math.PI / 2 - .45);
    sh.K = { D: at0(sh, [[0, seat(0, { lean: .02, hp: .05, LH: [.38, .15, .9], RH: [.38, -.15, .9] })]]),
      SC: at0(sh, [[0, stand(0, 0, { RH: [.3, -.12, 1.1], cR: .6, hp: .05, LH: [.2, .15, .95], cL: .7 })], [.5, stand(0, 0, { RH: [.25, -.18, 1.25], cR: .9, ixR: 1, lean: .05, LH: [.2, .15, .95], cL: .7 }), 'out'],
        [.7, stand(0, 0, { wR: wT(SCI, DOW(-.38, 3.78, 1.2), 1), cR: .9, ixR: 1, lean: .2, LH: [.2, .15, .95], cL: .7 }), 'snap'], [2.24, stand(0, 0, { wR: wT(SCI, DOW(-.4, 3.76, 1.2), 1), cR: .9, ixR: 1, lean: .22, hp: -.05, LH: [.2, .15, .95], cL: .7 })]]) }; },
  frame(u, t, sh) { holoMode('crates', t, { frozen: shotT('c02_s019').t0 + .15, scatter: ease(u, .7, 1.4), glitch: u > .7 && u < 1.6, face: V3(.6, -1, 0) }); return { eye: DOW(1.05, 2.55, 1.45), tgt: DOW(-.32, 3.85, 1.12), lens: 25 }; } };
// ---- s021: revenue +400 %; the chart pierces the hologram's ceiling; he leans back and smiles at it like at a child's drawing
SD.c02_s021 = { sets: ['dir'], cast: [DIR], light: 'dir', holo: 'chart',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); const b = seat(0, { lean: .04, hp: .05, LH: [.36, .16, .9], RH: [.36, -.16, .9] });
    sh.K = { D: at0(sh, [[0, b], [2.0, b], [2.8, add(b, { lean: -.2, hp: -.12, LH: [.2, .2, .95], RH: [.2, -.2, .95] }), 'io'], [7.2, add(b, { lean: -.22, hp: -.15, hr: .05, LH: [.22, .2, .95], RH: [.22, -.2, .95] })]]) }; },
  frame(u, t) { holoMode('chart', t, { grow: ease(u, .3, 3.6), face: V3(.4, -1, 0) });
    if (u < 4.0) { const k = ease(u, 0, 4); return { eye: DOW(1.25, 2.85, 1.4).lerp(DOW(1.05, 3.1, 1.38), k), tgt: DOW(-.05, 4.45, 1.3), lens: lerp(24, 28, k) }; }
    const k = ease(u, 4, 7.2); return { eye: DOW(.62, 3.9, 1.32).lerp(DOW(.5, 4.1, 1.32), k), tgt: DOW(0, 4.95, 1.28), lens: lerp(34, 40, k) }; },
  post(u, t, sh) { if (u > .8 && u < 4.0) { const top = toXY(DOW(.35, 4.05, 2.1)); FX.odometer(t, { t0: sh.t0 + 1.0, value: 400, prefix: '+', suffix: '%', at: [W * .3, H * .2], anchor: [Math.min(W - 40, top[0]), Math.max(40, top[1])], size: 120, dur: 1.4, hold: 1.4 }); } } };
// ---- s022: "And this is the moment you see your first alien.": POV through the crack, his reaction, the Broker with the Earth hologram
SD.c02_s022 = { sets: ['top', 'dir'], cast: [KO, DIR, BRK], light: 'dir', holo: 'earth',
  init(sh) { home(KO, V3(19.05, 1.02, 0), Math.PI / 2); home(DIR, DOW(0, 4.95), -Math.PI / 2); home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { lean: .18, hp: .05, LH: [.3, .25, 1.4], cL: .3, RH: [.05, -.22, .75] })], [2.9, stand(0, 0, { lean: .2, hp: .02, LH: [.3, .25, 1.4], cL: .3 })], [3.1, stand(0, 0, { lean: .05, hp: -.05, LH: [.3, .25, 1.4], cL: .3 }), 'snap']]),
      D: at0(sh, [[0, seat(0, { lean: -.15, hp: -.05, LH: [.25, .2, .95], RH: [.25, -.2, .95] })]]),
      B: at0(sh, [[0, seat(0, { hz: .45, lean: .18, hp: .05, LH: [.5, .15, .78], RH: [.5, -.15, .8], cL: .3, cR: .3, LF: [.5, .14], RF: [.5, -.14] })]]) }; },
  frame(u, t, sh) { holoMode('earth', t, { flow: .3, face: V3(0, -1, 0) });
    if (u < 2.74) { const k = ease(u, 0, 2.74), h = headOf(KO); return { eye: h.clone().add(V3(0, .24, -.02)).lerp(h.clone().add(V3(0, .34, -.02)), k), tgt: DOW(.55, 3.3, 1.15), lens: lerp(24, 30, k), hideK: true }; }
    if (u < 4.5) { const head = headOf(KO); return { eye: head.clone().add(V3(.18, .58, .02)), tgt: head.clone().add(V3(.0, 0, -.06)), lens: 32 }; }
    const k = ease(u, 4.5, 7.36); return { eye: DOW(2.0, 4.35, 1.45).lerp(DOW(1.8, 4.2, 1.42), k), tgt: DOW(.4, 3.35, 1.1), lens: 22 }; },
  post(u, t) { if (u < 2.74) vign(.85);
    if (u > 2.74 && u < 4.5) { const e = toXY(headOf(KO).add(V3(.21, .0, .01))); g.save(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; g.beginPath(); g.moveTo(e[0] + Math.cos(a) * 260, e[1] + Math.sin(a) * 260); g.lineTo(e[0] + Math.cos(a) * 420, e[1] + Math.sin(a) * 420); g.stroke(); } g.restore(); }
    if (u > 4.8) { const bp = DOW(1.25, 2.85, 0); ghost(humanGhost(bp, Math.PI / 2 - .25, 1.75), ease(u, 4.8, 5.8), false, 3); } } };
// ---- s023: "Your population grows... restless.": the collar glows with each syllable; spider-drumming fingers
SD.c02_s023 = { sets: ['dir'], cast: [BRK, DIR], light: 'dir', holo: 'earth',
  init(sh) { home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25); home(DIR, DOW(0, 4.95), -Math.PI / 2);
    sh.K = { B: at0(sh, [[0, seat(0, { hz: .45, lean: .2, hp: .0, hyw: .1, LH: [.5, .15, .78], RH: [.52, -.12, .815], cL: .3, cR: .2, LF: [.5, .14], RF: [.5, -.14] })], [3.56, seat(0, { hz: .45, lean: .22, hp: -.05, hyw: .05, LH: [.5, .15, .78], RH: [.52, -.12, .815], cL: .3, cR: .2, LF: [.5, .14], RF: [.5, -.14] })]]),
      D: at0(sh, [[0, seat(0, { lean: -.15, LH: [.25, .2, .95], RH: [.25, -.2, .95] })]]) }; },
  frame(u, t) { holoMode('earth', t, { flow: .3 }); const h = headOf(BRK); return { eye: DOW(1.05, 3.95, 1.35), tgt: h.clone().add(V3(.0, .1, -.12)), lens: 26 }; } };
// ---- s024: "People complain. Then they get used to it.": he waves through the Earth; a riot flickers; he flicks it away like dust
SD.c02_s024 = { sets: ['dir'], cast: [DIR, BRK], light: 'dir', holo: 'earth',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25); const b = seat(0, { lean: -.05, LH: [.3, .18, .92], RH: [.3, -.18, .92] });
    sh.K = { D: at0(sh, [[0, b], [1.4, add(b, { RH: [.55, .05, 1.25], cR: .2, lean: .1 }), 'out'], [2.1, add(b, { RH: [.55, -.2, 1.25], cR: .3, lean: .1 }), 'io'], [2.25, add(b, { RH: [.5, -.35, 1.3], cR: .0, wfR: .5 }), 'snap'], [3.0, add(b, { lean: -.12 })]]),
      B: at0(sh, [[0, seat(0, { hz: .45, lean: .18, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })]]) }; },
  frame(u, t) { holoMode('earth', t, { flow: .35, riot: u > .7 && u < 2.25 ? 1 : 0, face: V3(-.5, -1, 0) }); return { eye: DOW(-1.45, 2.95, 1.5), tgt: DOW(.05, 4.25, 1.18), lens: 24 }; } };
// ---- s025: "And the human allocation for next quarter?": a finger on a line; tiny people flow along it like beads
SD.c02_s025 = { sets: ['dir'], cast: [BRK, DIR], light: 'dir', holo: 'earth',
  init(sh) { home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25); home(DIR, DOW(0, 4.95), -Math.PI / 2);
    DO.root.updateMatrixWorld(true); const li = LINES.length - 1, L = LINES[li].curve.getPoint(.95).applyMatrix4(HOLO.matrixWorld); sh.li = li;
    sh.K = { B: at0(sh, [[0, seat(0, { hz: .45, lean: .2, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })], [.6, seat(0, { hz: .52, lean: .48, LH: [.5, .15, .78], wR: wT(BRK, L, 1), cR: .2, LF: [.5, .14], RF: [.5, -.14] }), 'io'], [2.76, seat(0, { hz: .52, lean: .48, LH: [.5, .15, .78], wR: wT(BRK, L, 1), cR: .2, LF: [.5, .14], RF: [.5, -.14] })]]),
      D: at0(sh, [[0, seat(0, { lean: -.15, LH: [.25, .2, .95], RH: [.25, -.2, .95] })]]) }; sh.L = L; },
  frame(u, t, sh) { holoMode('earth', t, { flow: .7, line: sh.li, alloc: u > .8, face: V3(.3, -1, 0) }); const k = ease(u, 0, 2.76); return { eye: DOW(1.75, 3.95, 1.5).lerp(DOW(1.6, 3.9, 1.48), k), tgt: sh.L.clone().add(V3(0, -.1, 0)), lens: lerp(28, 34, k) }; } };
// ---- s026: "Raise it twelve percent. Start with the ones nobody will look for.": he types +12 % without looking; the flow thickens
SD.c02_s026 = { sets: ['dir'], cast: [DIR], light: 'dir', holo: 'earth',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); const b = seat(0, { lean: -.06, hp: -.08, LH: [.3, .18, .92] });
    const KK = [[0, add(b, { RH: [.45, -.15, 1.05], cR: .7, ixR: 1 })]]; for (let i = 0; i < 6; i++) KK.push([.4 + i * .22, add(b, { RH: [.47 + (i % 2) * .02, -.12 - (i % 3) * .03, 1.02 - (i % 2) * .03], cR: .7, ixR: 1 }), 'snap']);
    KK.push([4.88, add(b, { RH: [.3, -.18, .92], cR: .4 })]); sh.K = { D: at0(sh, KK) }; },
  frame(u, t) { holoMode('earth', t, { flow: u > 1.5 ? 1 : .7, line: 3, plus12: u > 1.2, face: V3(.4, -1, 0) }); return { eye: DOW(.6, 3.45, 1.32), tgt: DOW(.02, 4.88, 1.35), lens: 33 }; } };
// ---- s027: "Your government approves of this?": Record; the phone shows them tiny and sharp; his hand trembles, steadies on the frame
SD.c02_s027 = { sets: ['top', 'dir'], cast: [KO, DIR, BRK], light: 'top', holo: 'earth', phone: 'rec',
  init(sh) { home(KO, V3(19.08, .98, 0), Math.PI / 2); home(DIR, DOW(0, 4.95), -Math.PI / 2); home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { lean: .15, wR: [19.02, 1.3, 1.42, 1], cR: .5, LH: [.25, .28, 1.4], cL: .2, hp: .2 })], [1.2, stand(0, 0, { lean: .15, wR: [19.02, 1.3, 1.42, 1], cR: .5, LH: [.4, .45, 1.42], cL: .1, hp: .2 })]]),
      D: at0(sh, [[0, seat(0, { lean: -.12, LH: [.25, .2, .95], RH: [.25, -.2, .95] })]]), B: at0(sh, [[0, seat(0, { hz: .45, lean: .18, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })]]) }; },
  pre(u, t) { const tr = u < 1.2 ? .006 : .0015; const w = KEYS.K[0][1].wR; KEYS.K = KEYS.K.map(([tt, p, e]) => [tt, add(p, { wR: [19.02 + tr * Math.sin(t * 41), 1.3, 1.42 + tr * Math.cos(t * 37), 1] }), e]); },
  frame(u, t) { holoMode('earth', t, { flow: .7, line: 3 }); EK.ride(P3.phone, KO.o.glR, [.05, 0, .01], [0, Math.PI / 2 + .2, 0]); P3.phone.visible = true; phoneScreen('rec', u, t);
    P3.phone.visible = false; return { hideK: true, eye: headOf(KO).add(V3(0, .24, -.02)), tgt: DOW(.4, 3.6, 1.0), lens: 26, phone2d: { k: u, tremble: u < 1.2 ? 1 : .25, mode: 'rec' } }; } };
// ---- s028: "Who do you think writes their checks?": the smile, two taps on the tie pin; the collar flickers like a laugh
SD.c02_s028 = { sets: ['dir'], cast: [DIR, BRK], light: 'dir', holo: 'earth',
  init(sh) { home(DIR, DOW(0, 4.95), -Math.PI / 2); home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25); const b = seat(0, { lean: -.12, LH: [.25, .2, .95], RH: [.28, -.2, .95] });
    const pin = [.16, -.02, 1.24];
    sh.K = { D: at0(sh, [[0, b], [.5, add(b, { RH: pin.map((v, i) => v + [.05, 0, 0][i]), cR: .8, ixR: 1 }), 'out'], [.68, add(b, { RH: pin, cR: .8, ixR: 1 }), 'snap'], [.86, add(b, { RH: pin.map((v, i) => v + [.05, 0, 0][i]), cR: .8, ixR: 1 }), 'snap'], [1.02, add(b, { RH: pin, cR: .8, ixR: 1 }), 'snap'], [1.4, add(b, { RH: [.28, -.2, .95] })]]),
      B: at0(sh, [[0, seat(0, { hz: .45, lean: .18, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })], [.9, seat(0, { hz: .45, lean: .1, hp: -.12, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })]]) }; },
  frame(u, t) { holoMode('earth', t, { flow: 1, line: 3 }); return { eye: DOW(.52, 3.8, 1.42), tgt: DOW(.02, 4.85, 1.25), lens: 34 }; } };
// ---- s029: the phone buzzes; "Tomorrow: wake up early. Seriously."; inside, "Who's there?": the Director's head snaps to the door
SD.c02_s029 = { sets: ['top', 'dir'], cast: [KO, DIR, BRK], light: 'top', holo: 'earth', phone: 'banner',
  init(sh) { home(KO, V3(19.08, .98, 0), Math.PI / 2); home(DIR, DOW(0, 4.95), -Math.PI / 2); home(BRK, DOW(.7, 2.92), Math.PI / 2 - .25);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { lean: .15, wR: [19.02, 1.3, 1.42, 1], cR: .5, LH: [.4, .45, 1.42], cL: .1, hp: .2 })], [.15, stand(0, 0, { lean: .02, wR: [19.0, 1.22, 1.38, 1], cR: .5, LH: [.35, .4, 1.3], cL: .3, hp: .1 }), 'snap']]),
      D: at0(sh, [[0, seat(0, { lean: -.12, LH: [.25, .2, .95], RH: [.25, -.2, .95] })], [.72, seat(0, { lean: -.12, LH: [.25, .2, .95], RH: [.25, -.2, .95] })], [.82, seat(0, { lean: .05, hyw: -.75, hp: .05, LH: [.3, .2, .95], RH: [.3, -.2, .95] }), 'snap'], [1.5, seat(0, { lean: .08, hyw: -.72, hp: .05, LH: [.3, .2, .95], RH: [.3, -.2, .95] })]]),
      B: at0(sh, [[0, seat(0, { hz: .45, lean: .18, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] })], [.85, seat(0, { hz: .45, lean: .12, hyw: -.6, LH: [.5, .15, .78], RH: [.5, -.15, .8], LF: [.5, .14], RF: [.5, -.14] }), 'snap']]) }; },
  frame(u, t) { holoMode('earth', t, { flow: 1, line: 3 }); const buzz = u < .7 ? .004 * Math.sin(t * 190) : 0;
    EK.ride(P3.phone, KO.o.glR, [.05, buzz, .01], [0, Math.PI / 2 + .2, 0]); P3.phone.visible = true; phoneScreen('banner', ease(u, .05, .35), t);
    if (u < .72) { P3.phone.visible = false; return { hideK: true, eye: headOf(KO).add(V3(0, .24, -.02)), tgt: DOW(.4, 3.6, 1.0), lens: 26, phone2d: { k: u, tremble: 2.5, mode: 'banner' } }; }
    const k = ease(u, .72, .9); return { hideK: true, eye: headOf(KO).add(V3(0, .26, -.02)), tgt: DOW(-.35, 4.9, 1.3).lerp(DOW(-.35, 4.9, 1.45), k), lens: 30 }; },
  post(u) { if (u > .72) vign(.8); } };
// ---- s031: the chase: he sprints; two guards burst out; duck under the grab, palm on the chest, shove; both into the glass, spiderweb
SD.c02_s031 = { contact: [['K', 'H1']], sets: ['top'], cast: [KO, ...SEC], light: 'alarm',
  init(sh) { home(KO, V3(19.6, -.15, 0), 0); home(SEC[0], V3(22.55, -1.42, 0), Math.PI / 2 + .6); home(SEC[1], V3(23.1, -1.4, 0), Math.PI / 2 + .9);
    const [R, tE, xE] = steps(0, 0, 3, .75, .11, true);
    const dip = stand(2.6, .18, { hz: .55, lean: .9, hp: -.3, LF: [2.9, .32], RF: [2.2, .04], LH: [.3, .3, .8], RH: [-.2, -.3, .8], cL: .7, cR: .7 });
    const palm = stand(3.0, -.4, { hz: .72, lean: .5, twist: -.4, LF: [3.2, -.28], RF: [2.6, -.52], wR: [22.72, -.93, 1.36, 1], cR: 0, puR: 0, wfR: .5, LH: [-.2, .3, .9] });
    const [R2] = steps(1.05, 3.1, 4, .75, .11, true);
    sh.K = { K: at0(sh, [[0, stand(0, 0, { hz: .82, lean: .42 })], ...R, [.45, dip, 'out'], [.62, add(dip, { hx: 2.8, LF: [3.0, .32], RF: [2.5, .04] })], [.78, palm, 'snap'], [.92, add(palm, { lean: .55 })], [1.05, stand(3.1, 0, { hz: .82, lean: .42 })], ...R2]),
      H0: at0(sh, [[0, stand(0, 0, { lean: .1 })], [.4, stand(.5, 0, { lean: .35, LH: [.5, .2, 1.45], RH: [.55, -.15, 1.5], cL: .6, cR: .6 }), 'out'], [.6, stand(.6, 0, { lean: .5, LH: [.62, .15, 1.4], RH: [.66, -.15, 1.45], cL: .9, cR: .9 })], [.76, stand(.6, 0, { lean: .4, LH: [.6, .15, 1.3], RH: [.62, -.15, 1.3] })],
        [1.05, stand(.0, 0, { lean: -.6, hz: .65, hp: .4, LH: [-.2, .45, 1.4], RH: [-.2, -.45, 1.4], cL: 0, cR: 0 }), 'out'], [1.55, stand(-.2, 0, { lean: -.4, hz: .4, hp: .3, LH: [-.3, .45, .7], RH: [-.3, -.45, .7] })]]),
      H1: at0(sh, [[0, stand(0, 0, { lean: .1 })], [.35, stand(0, 0, { lean: .1 })], [.6, stand(.4, 0, { lean: .3, LH: [.5, .2, 1.25], RH: [.5, -.2, 1.25], cL: .6, cR: .6 }), 'out'], [.78, stand(.4, 0, { lean: .3, LH: [.5, .2, 1.25], RH: [.5, -.2, 1.25] })],
        [.98, stand(-.45, 0, { lean: -.7, hz: .7, hp: .5, LH: [-.2, .5, 1.5], RH: [-.2, -.5, 1.5], cL: 0, cR: 0 }), 'out'], [1.55, stand(-.65, 0, { lean: -.5, hz: .45, hp: .35, LH: [-.3, .45, .7], RH: [-.3, -.45, .7] })]]) }; },
  pre(u) { TP.root.userData.sideDoor.rotation.z = -1.6 * ease(u, .15, .32); TP.root.userData.alarm.intensity = 25 * (.5 + .5 * Math.sin(T_NOW * 12)); },
  story: sh => hitStop(sh.t0 + .78, 3),   // the palm meets the alarm on the exact frame: 3-frame hit-stop
  vfx(u, t, sh) { const k = u - .78, at = V3(22.72, -.93, 1.36);
    SPK.emit(k, at, { count: 70, speed: 5, cone: .9, dir: V3(-.3, -1, .4), life: .6, streak: .04, seed: 31 });
    GLS.emit(k, at, { count: 60, speed: 2.4, scale: .9, floor: .01, seed: 32 });
    PUFF.clump(k - .02, at.clone().add(V3(-.05, -.05, 0)), { count: 6, r: .35, size: .09, life: .55, seed: 33 }); },
  frame(u, t, sh) { const hip = rig('K', story(t)).hip; return { eye: V3(Math.min(hip.x, 21.5) - 2.0, 1.35, 1.5).add(camShake(u - .78, .05)), tgt: V3(Math.min(hip.x, 21.5) + 1.5, -.9, 1.0), lens: 16, speed: .45 * (1 - ease(u, .2, .3)) }; },
  post(u, t, sh) { if (u >= .78 && u < .78 + 2 / 30) { const c = toXY(V3(22.72, -.93, 1.36)); hitFrame(c[0], c[1], false, 7); }
    if (u > .95) { const c = toXY(V3(22.6, -1.58, 1.3)); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; const r = rng(7), k = ease(u, .95, 1.15); for (let i = 0; i < 14; i++) { const a = r() * 6.283; let x = c[0], y = c[1]; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += Math.cos(a + (r() - .5) * .5) * 50 * k; y += Math.sin(a + (r() - .5) * .5) * 50 * k; g.lineTo(x, y); } g.stroke(); }
      g.restore(); }
    if (u < .5) { const pts = []; for (let i = 0; i <= 20; i++) { const x = 20.0 + i * .24; pts.push(V3(x, .1 - .4 * Math.sin(i / 20 * Math.PI) * (i > 10 ? 1 : 0), .9 - .3 * Math.sin(i / 20 * Math.PI))); } g.save(); ghost(pts, ease(u, 0, .45), false, 3); g.restore(); } } };
// ---- s033: CCTV freezes his face, IDENTIFIED; in the hall he slams the emergency exit open shoulder-first into the rain
SD.c02_s033 = { sets: ['top'], cast: [KO], light: 'alarm',
  init(sh) { home(KO, V3(23.4, -.05, 0), 0);
    const [R, tE, xE] = steps(0, 0, 4, .65, .12, true);
    const bash = stand(xE, 0, { hz: .78, lean: .3, twist: .9, hyw: -.6, LH: [.0, .35, .95], RH: [-.1, -.3, .9], cL: .9, cR: .9 });
    sh.K = { K: at0(sh, [[0, stand(0, 0, { hz: .82, lean: .42 })], [.66, stand(0, 0, { hz: .82, lean: .42 })], ...R.map(([tt, p, e]) => [tt + .66, p, e]), [.66 + tE + .1, bash, 'snap'], [1.5, add(bash, { hx: xE + .5, lean: .2 })]]) }; },
  pre(u) { TP.root.userData.alarm.intensity = 25 * (.5 + .5 * Math.sin(T_NOW * 12)); TP.root.userData.exitDoor.rotation.z = u > 1.25 ? -1.3 * outE((u - 1.25) / .15) : 0; },
  frame(u, t) { if (u < .66) { const mon = TP.root.userData.guardRoom.children.find(m => m.material && m.material.map === TP.root.userData.monTex); if (mon) mon.material.map = CRT.texture;
      return { eye: V3(22.8, -3.25, 1.32), tgt: V3(22.8, -4.2, 1.3), lens: 34, cctv: true }; }
    return { eye: V3(23.6, .95, 1.45).add(camShake(u - 1.25, .07)), tgt: V3(25.8, -.3, 1.15), lens: 22, speed: u > 1.25 && u < 1.55 ? .4 : 0 }; },
  story: sh => hitStop(sh.t0 + 1.25, 3),   // shoulder meets the exit bar on the exact frame
  vfx(u) { PUFF.clump(u - 1.25, V3(25.4, -.5, 1.2), { count: 6, r: .3, size: .055, life: .5, seed: 51 }); SPK.emit(u - 1.25, V3(25.35, -.45, 1.05), { count: 30, speed: 3, cone: .7, dir: V3(1, -.3, .3), life: .4, seed: 52 }); },
  post(u, t, sh) { if (u < .66) { stamp('IDENTIFIED', W * .5, H * .52, u - .25, 130, -.06); }
    if (u >= 1.25 && u < 1.25 + 2 / 30) { const c = toXY(V3(25.35, -.45, 1.15)); hitFrame(c[0], c[1], false, 13); }
    if (u > 1.3) { g.save(); g.globalAlpha = .55; g.strokeStyle = '#cfe0ff'; g.lineWidth = 2; const r = rng(Math.floor(t * 30)); const d = toXY(V3(26, 0, 1.1)); for (let i = 0; i < 70; i++) { const x = d[0] - 120 + r() * 420, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 40); g.stroke(); } g.restore(); } } };
// ---- s035: night; he types to the police, attaches, sends; UPLOADING... SENT; his shoulders drop for the first time all day
SD.c02_s035 = { sets: ['apt'], cast: [KO], light: 'night',
  init(sh) { home(KO, V3(.65, 1.2, 0), -Math.PI / 2);
    const typ = i => seat(0, { hz: .55, lean: .18, hp: .18, LH: [.45, .1, .97 + (i % 2) * .02], RH: [.45, -.1, .97 + ((i + 1) % 2) * .02], cL: .5, cR: .5, shrug: .35 });
    const KK = []; for (let i = 0; i < 16; i++) KK.push([i * .14, typ(i), 'snap']);
    KK.push([2.6, add(typ(0), { RH: [.47, -.08, 1.0], ixR: 1 })], [2.75, add(typ(0), { RH: [.47, -.08, .965], ixR: 1 }), 'snap'], [3.9, add(typ(0), { RH: [.4, -.1, .96] })], [4.25, add(typ(0), { shrug: -.25, slump: .3, lean: .05, hp: .05, LH: [.3, .15, .93], RH: [.3, -.15, .93] }), 'io'], [4.74, add(typ(0), { shrug: -.3, slump: .35, lean: .03, hp: .02, LH: [.3, .15, .93], RH: [.3, -.15, .93] })]);
    sh.K = { K: at0(sh, KK) }; },
  frame(u, t) { apartmentLaptop(A, u < 2.75 ? 'mail' : u < 3.85 ? 'upload' : 'sent', ease(u, 2.75, 3.85) * .63 + (u > 3.3 ? ease(u, 3.3, 3.85) * .37 : 0));
    if (u < 2.3) { const h = headOf(KO); return { eye: V3(.6, .24, 1.12), tgt: h.clone().add(V3(0, 0, -.12)), lens: 30 }; }
    const k = ease(u, 2.3, 4.74); return { hideK: u < 3.95, eye: V3(.72, 1.02, 1.08).lerp(V3(.7, .96, 1.06), k), tgt: V3(.62, .62, .9), lens: lerp(30, 36, k) }; },
  post(u) { if (u > 3.85 && u < 4.6) { const s = toXY(V3(.62, .66, .98)), k = ease(u, 3.85, 4.5); g.save(); g.translate(s[0] + k * 900, s[1] - k * 500); g.rotate(-.5); g.fillStyle = '#fff'; g.strokeStyle = '#2a6fd6'; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, -20); g.lineTo(-10, 25); g.closePath(); g.fill(); g.stroke(); g.restore(); } } };
// ---- s036: "That feeling lasts until 6 AM.": he lies back; the clock rolls through the night 1:12... 3:40... 5:59... 6:00
SD.c02_s036 = { sleep: true, sets: ['apt'], cast: [KO], light: 'night',
  init(sh) { home(KO, V3(1.49, 2.85, 0), 0); sh.K = { K: at0(sh, [[0, lieBack({ hp: .2, hr: -.3, RH: [.05, -.24, .75], LH: [.2, .2, .82] })]]) }; },
  frame(u, t) { const c = A.root.userData.clock; c.position.set(.68, 2.26, .5); c.rotation.set(0, 0, 0); P3.phone.visible = true; P3.phone.position.set(.85, 2.18, .505); P3.phone.rotation.set(0, 0, .4); phoneScreen('off', 0, t); P3.phoneScreen.material.color.setHex(0x111216);
    const seq = ['1:12', '2:07', '3:40', '4:26', '5:31', '5:59', '6:00']; apartmentClock(A, seq[Math.min(6, Math.floor(ease(u, .2, 2.0) * 6.99))]);
    return { eye: V3(1.12, 1.72, 1.1), tgt: V3(.85, 2.55, .58), lens: 27 }; } };
// ---- s037: 6:00; he opens the door half asleep; the squad floods in; flashlights make a white cage; "Hands behind your head! Now!"
const SQUAD = [OFF, ...SWAT];
function squadKeys(sh, phase) {   // the squad's entry through the door (x 2.7..3.6, y 0), one by one, each to its own spot with a real gap (>= 0.8 m)
  const spots = [[3.15, .35], [2.3, .5], [3.9, .5], [1.75, 1.05], [3.95, 1.12], [2.85, -.35]];
  SQUAD.forEach((c, i) => { const [x, y] = spots[i], from = V3(3.15, -1.2 - i * .9, 0), to = V3(x, y, 0), d = to.clone().sub(from), yaw = Math.atan2(d.y, d.x);
    home(c, from, yaw); const n = Math.max(2, Math.round(d.length() / .55)), L = d.length() / n, aim = { LH: [.55, -.02, 1.22], RH: [.25, -.12, 1.15], cL: .8, cR: .9, lean: .12, hp: .05, noLife: true };
    const tIn = phase === 'enter' ? .6 + i * .28 : -9; const [Wk, tE, xE] = steps(tIn, 0, n, L, .2, false, aim);
    sh.K[c.who] = at0(sh, phase === 'enter' ? [[0, stand(0, 0, aim)], ...Wk] : [[0, stand(xE, 0, aim)]]); sh['end' + c.who] = xE; sh['yaw' + c.who] = yaw; sh['spot' + c.who] = to; });
}
SD.c02_s037 = { sets: ['apt'], cast: [KS, ...SQUAD], light: 'raid',
  init(sh) { home(KS, V3(3.15, .62, 0), -Math.PI / 2);
    const [Bk] = steps(.8, -.25, 3, -.25, .4, false, { hp: -.12, lean: -.1, RH: [.25, -.22, 1.38], LH: [.2, .25, 1.38], cR: .15, cL: .15 });
    sh.K = { KS: at0(sh, [[0, stand(0, 0, { hp: .2, slump: .3, RH: [.35, -.05, 1.0], cR: .8 })], [.6, stand(0, 0, { hp: .15, slump: .2, RH: [.35, .15, 1.0], cR: .8 })], [.8, stand(-.25, 0, { hp: -.15, lean: -.1, LF: [-.25, .11], RF: [-.4, -.11], RH: [.25, -.2, 1.35], LH: [.2, .25, 1.35], cR: .2, cL: .2 }), 'out'], ...Bk, [2.4, stand(-1.0, 0, { hp: -.1, lean: -.08, LF: [-.95, .11], RF: [-1.05, -.11], RH: [.25, -.22, 1.4], LH: [.2, .25, 1.4], cR: .1, cL: .1 })]]) };
    squadKeys(sh, 'enter'); },
  pre(u) { A.root.userData.door.rotation.z = 1.45 * ease(u, .25, .75); },
  frame(u, t) { const sh2 = .03 * Math.sin(t * 13) + .02 * Math.sin(t * 29); return { eye: V3(1.25 + sh2, 2.55, 1.62 + sh2), tgt: V3(3.05, .3, 1.35), lens: 22, roll: sh2 * .5 }; } };
// ---- s038: "Wait, wait! I'm the one who sent you the video!": hands up, palms out, back to the wall; they keep coming
SD.c02_s038 = { sets: ['apt'], cast: [KS, ...SQUAD], light: 'raid',
  init(sh) { home(KS, V3(3.15, 1.62, 0), -Math.PI / 2);
    const up = stand(0, 0, { hp: .05, LH: [.18, .3, 1.55], RH: [.18, -.3, 1.55], cL: 0, cR: 0, puL: 0, puR: 0, wfL: -.4, wfR: -.4 });
    const [Bk] = steps(.3, 0, 4, -.25, .55, false, { LH: [.18, .3, 1.55], RH: [.18, -.3, 1.55], cL: 0, cR: 0, hp: .05, lean: -.08 });
    sh.K = { KS: at0(sh, [[0, up], ...Bk, [3.44, stand(-1.0, 0, { hp: .08, lean: -.12, LH: [.14, .32, 1.6], RH: [.14, -.32, 1.6], cL: 0, cR: 0, LF: [-.95, .11], RF: [-1.05, -.11] })]]) };
    squadKeys(sh, 'hold'); SQUAD.forEach((c, i) => { const e = sh['end' + c.who]; const aim = { LH: [.55, -.02, 1.22], RH: [.25, -.12, 1.15], cL: .8, cR: .9, lean: .12, hp: .05, noLife: true }; const adv = [2, 2, 0, 2, 0, 0][i]; const [Wk] = steps(.3 + i * .1, e, adv, .25, .5, false, aim); sh.K[c.who] = at0(sh, [[0, stand(e, 0, aim)], ...Wk]); }); },
  frame(u, t) { const h = headOf(KS); return { eye: V3(1.8, 1.7, 1.62), tgt: h.clone().add(V3(.1, -.35, -.3)), lens: 29.4, noDolly: true }; } };
// ---- s039: "They know.": slammed to the floor; the clock bounces off the nightstand by his face; the silver patch on the officer's sleeve
SD.c02_s039 = { noDots: true, contact: [['KS', 'O']], sets: ['apt'], cast: [KS, OFF], light: 'raid',
  init(sh) { home(KS, V3(1.55, 2.02, 0), Math.PI); home(OFF, V3(1.92, 1.72, 0), Math.PI - .5);
    sh.K = { KS: at0(sh, [[0, stand(0, 0, { hz: .7, lean: .9, hp: -.3, LH: [.3, .3, .9], RH: [.3, -.3, .9] })], [.12, prone({ LH: [-.05, .32, .22], RH: [-.05, -.32, .22] }), 'in'], [1.5, prone({ LH: [-.05, .32, .2], RH: [-.05, -.32, .2] })]]),
      O: at0(sh, [[0, stand(0, 0, { lean: .7, hz: .75, LH: [.55, .1, 1.0], RH: [.5, -.15, 1.0], cL: .1, cR: .1 })], [.14, stand(0, 0, { hz: .48, lean: .55, LF: [.25, .2], RF: [-.35, -.15], wL: wT(OFF, V3(1.75, 2.0, .3), 1), cL: 0, wR: wT(OFF, V3(2.0, 2.15, .3), 1), cR: 0 }), 'in'], [1.5, stand(0, 0, { hz: .46, lean: .58, LF: [.25, .2], RF: [-.35, -.15], wL: wT(OFF, V3(1.75, 2.0, .28), 1), cL: 0, wR: wT(OFF, V3(2.0, 2.15, .28), 1), cR: 0 })]]) };
    OFF.rifleOn = false; },
  frame(u, t, sh) { const c = A.root.userData.clock; const k = u - .14; let p = V3(.68, 2.26, .5), rz = 0;
    if (k > 0) { if (k < .3) { const v = k / .3; p = V3(.68, 2.26, .5).lerp(V3(.6, 1.9, 0), v); p.z = lerp(.5, 0, v * v) + .15 * Math.sin(Math.PI * v); rz = v * 3; } else if (k < .5) { const v = (k - .3) / .2; p = V3(.6, 1.9, 0).lerp(V3(.55, 1.78, 0), v); p.z = .08 * Math.sin(Math.PI * v); rz = 3 + v; } else { p = V3(.55, 1.78, 0); rz = 4; } }
    c.position.copy(p); c.rotation.set(0, 0, rz); apartmentClock(A, '6:01');
    { const h = headOf(KS); return { eye: h.clone().add(V3(-.12, -.82, .2)).add(camShake(u - .12, .06)).add(camShake(u - .44, .015)), tgt: h.clone().add(V3(.32, .04, -.04)), lens: 29.4, noDolly: true }; } },
  story: sh => hitStop(sh.t0 + .12, 3),   // chest meets the floor on the exact frame: 3-frame hit-stop
  vfx(u, t, sh) { PUFF.burst(u - .12, V3(1.45, 2.25, 0), { count: 12, r0: .25, r1: .75, size: .045, life: .7, up: .05, flat: .8, arc: [0, Math.PI], seed: 41 });   // floor dust from the body slam
    PUFF.burst(u - .44, V3(.6, 1.9, 0), { count: 6, r0: .03, r1: .25, size: .05, life: .5, up: .04, seed: 42 });   // the clock's bounce
    GLS.emit(u - .44, V3(.6, 1.9, .04), { count: 18, speed: 1.2, scale: .45, floor: .01, seed: 43 }); },   // its cover cracks off
  post(u, t, sh) { if (u >= .12 && u < .12 + 2 / 30) { const c = toXY(V3(1.2, 2.05, .15)); hitFrame(c[0], c[1], true, 9); } } };
// ---- s040: "That's why they're here.": the cuffs close, one wrist, then the other; the chain pulls tight (anchor 1's origin)
SD.c02_s040 = { noDots: true, contact: [['KS', 'O']], sets: ['apt'], cast: [KS, OFF], light: 'raid',
  init(sh) { home(KS, V3(1.55, 2.02, 0), Math.PI); home(OFF, V3(1.78, 1.88, 0), Math.PI - .5);
    const back = prone({ LH: [.25, .08, .3], RH: [.25, -.08, .3], cL: .6, cR: .6, prL: .5, prR: .5, poleL: [0, 1, 1], poleR: [0, -1, 1] });
    sh.K = { KS: at0(sh, [[0, back], [.7, add(back, { LH: [.25, .05, .32], RH: [.25, -.05, .32] })], [1.0, add(back, { LH: [.24, .04, .32], RH: [.24, -.04, .32] }), 'snap']]),
      O: at0(sh, [[0, stand(0, 0, { hz: .4, lean: .72, LF: [.25, .2], RF: [-.35, -.15], LH: [.48, .2, .6], RH: [.48, -.1, .6], cL: .7, cR: .7 })]]) };
    OFF.rifleOn = false; },
  frame(u, t) { const J = rig('KS', story(t)); P3.cuffs.visible = true;
    const wl = wpos(KS.o.glL), wr = wpos(KS.o.glR), dL = J.wrL.clone().sub(J.elL).normalize(), dR = J.wrR.clone().sub(J.elR).normalize();
    const cl = (m, p, d, k) => { m.position.copy(p).addScaledVector(d, -.045); m.quaternion.setFromUnitVectors(ZUP, d); m.scale.setScalar(lerp(1.6, 1, outE(k))); m.visible = k > 0; };
    cl(P3.cuffL, wl, dL, ease(u, .25, .38)); cl(P3.cuffR, wr, dR, ease(u, .7, .83));
    P3.chain.forEach((l, i) => { l.position.copy(P3.cuffL.position.clone().lerp(P3.cuffR.position, (i + .5) / 4)).add(V3(0, 0, -.02 * Math.sin(Math.PI * (i + .5) / 4) * (1 - ease(u, .95, 1.05)))); l.rotation.set(i % 2 ? Math.PI / 2 : 0, 0, 0); l.visible = u > .7; });
    const mid = wl.clone().lerp(wr, .5); KS.o.slvL.visible = KS.o.slvR.visible = false; return { eye: mid.clone().add(V3(.05, .62, .5)), tgt: mid, lens: 32 }; },
  post(u) { if (u > 1.2 && u < 1.27) { const p = toXY(wpos(KS.o.glL)); const k = 1 - Math.abs((u - 1.235) / .035); g.save(); g.fillStyle = '#fff'; g.shadowColor = '#cfe8ff'; g.shadowBlur = 14; for (const [a, L] of [[0, 70], [Math.PI / 2, 70], [Math.PI / 4, 30], [-Math.PI / 4, 30]]) { const l = L * k, w2 = 5 * k; g.beginPath(); g.moveTo(p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l); g.lineTo(p[0] - Math.sin(a) * w2, p[1] + Math.cos(a) * w2); g.lineTo(p[0] - Math.cos(a) * l, p[1] - Math.sin(a) * l); g.lineTo(p[0] + Math.sin(a) * w2, p[1] - Math.cos(a) * w2); g.fill(); } g.restore(); } } };   // steel glint on the cuff (no ring)

// ================================================================ life (docs/MOTION_RULES.md STILL rule): nobody stands frozen
// Every visible person gets a seeded, slow inner life on top of its keys: the head looks around in small held steps (eye line first,
// eased in 0.35 s, held 1.8-3.2 s), the weight shifts, the free hands drift. Pure function of (who, t): stills and parallel renders agree.
const lifeHash = (n, s) => { const x = Math.sin(n * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const LIFE_AMT = { K: .45, KS: .3, KH: 0, D: .5, B: .45 };
POSE_LIFE = (who, p, t) => {
  if (p.air || p.noLife) return p;
  const amt = LIFE_AMT[who] ?? 1; if (!amt) return p;
  const r = lifeHash(who.length * 3.1 + who.charCodeAt(0), 7.7), per = 1.1 + r * .9, x = (t + r * 7) / per, k = Math.floor(x), f = (x - k) * per, e = ss(clamp(f / .35, 0, 1));
  const ty = n => (lifeHash(n, r) - .5) * .38, tp = n => (lifeHash(n + .5, r) - .5) * .12;
  const q = Object.assign({}, p);
  q.hyw = (p.hyw || 0) + (lerp(ty(k - 1), ty(k), e) + .05 * Math.sin(t * 1.3 + r * 5)) * amt; q.hp = (p.hp || 0) + lerp(tp(k - 1), tp(k), e) * amt;
  q.hx = (p.hx || 0) + .012 * amt * Math.sin(t * .5 + r * 6); q.lean = (p.lean || 0) + .01 * amt * Math.sin(t * .37 + r * 3);
  const dr = (ph) => [.018 * Math.sin(t * .7 + ph), .012 * Math.sin(t * .53 + 2 * ph), .014 * Math.sin(t * .61 + 3 * ph)];
  if (!(p.wL && p.wL[3] > 0)) { const d = dr(r * 9); q.LH = p.LH.map((v, i) => v + d[i] * amt); }
  if (!(p.wR && p.wR[3] > 0)) { const d = dr(r * 13 + 1); q.RH = p.RH.map((v, i) => v + d[i] * amt); }
  return q;
};

// ================================================================ motion QA (docs/MOTION_RULES.md §2): run with scenes/qa_tartarus_c02.js
function segDist(p1, q1, p2, q2) {   // closest distance between segments p1q1 and p2q2
  const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2), a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r);
  let s2, t2; if (a < 1e-9 && e < 1e-9) return r.length(); if (a < 1e-9) { s2 = 0; t2 = clamp(f / e, 0, 1); } else { const c = d1.dot(r); if (e < 1e-9) { t2 = 0; s2 = clamp(-c / a, 0, 1); } else { const b = d1.dot(d2), den = a * e - b * b; s2 = den !== 0 ? clamp((b * f - c * e) / den, 0, 1) : 0; t2 = (b * s2 + f) / e; if (t2 < 0) { t2 = 0; s2 = clamp(-c / a, 0, 1); } else if (t2 > 1) { t2 = 1; s2 = clamp((b - c) / a, 0, 1); } } }
  return p1.clone().addScaledVector(d1, s2).distanceTo(p2.clone().addScaledVector(d2, t2));
}
function bodyParts(ch, t) {
  const J = rig(ch.who, t), s = ch.s || 1, off = ch.root.position, w = v => v.clone().multiplyScalar(s).add(off), P2 = [];
  P2.push(['torso', w(J.hip), w(J.neck), .15 * s], ['head', w(J.hc), w(J.hc), R_HEAD * .95 * s]);
  for (const sd of ['L', 'R']) P2.push(['thigh' + sd, w(J['hj' + sd]), w(J['kn' + sd]), .08 * s], ['shin' + sd, w(J['kn' + sd]), w(J['an' + sd]), .065 * s], ['uarm' + sd, w(J['sh' + sd]), w(J['el' + sd]), .055 * s], ['farm' + sd, w(J['el' + sd]), w(J['wr' + sd]), .05 * s]);
  return { J, P: P2, w, s };
}
window.QA = (t0 = 0, t1 = DURC, fps = 15) => {
  const ev = [], last = {}, still = {};
  for (let f = Math.round(t0 * fps); f < t1 * fps; f++) {
    const t = f / fps; const { sh, u } = setupFrame(t); if (u < .07) { for (const k in last) delete last[k]; }
    const cast = sh.cast.filter(c => c.root.visible && KEYS[c.who]), B = cast.map(c => [c, bodyParts(c, t)]), ok = sh.contact || [];
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const [ca, A] = B[i], [cb, Bb] = B[j]; if (ok.some(([x, y]) => (x === ca.who && y === cb.who) || (y === ca.who && x === cb.who))) continue;
      let worst = 0, wp = ''; for (const pa of A.P) for (const pb of Bb.P) { const pen = pa[3] + pb[3] - segDist(pa[1], pa[2], pb[1], pb[2]); if (pen > worst) { worst = pen; wp = pa[0] + '/' + pb[0]; } }
      if (worst > .03) ev.push([t, sh === SD[SHOT_IDS[0]] ? '' : SHOT_IDS.find(id => SD[id] === sh), worst > .03 && wp.includes('head/head') ? 'HEAD_CLASH' : 'BODY_THROUGH', ca.who + '+' + cb.who, wp, +worst.toFixed(3)]);
    }
    for (const [c, A] of B) {
      const J = A.J, id = SHOT_IDS.find(x => SD[x] === sh), fw = ap(J.Mc, 1, 0, 0), up = V3(0, 0, 1);
      for (const sd of ['L', 'R']) {
        const m = J['sh' + sd].clone().lerp(J['wr' + sd], .5), e = J['el' + sd].clone().sub(m), L = e.length();
        if (L > .03 && e.dot(fw) > .55 * L && e.dot(up) > .1 * L) ev.push([t, id, 'ELBOW_FWD', c.who + sd, '', +L.toFixed(3)]);
        { const p2 = J.p, hl = p2[sd + 'H'], g0 = V3(J.hip.x, J.hip.y, HOME[c.who][0].z); let want = g0.add(ap(J.Y, hl[0], hl[1], hl[2] + (p2.hz - .8))); const wt = p2['w' + sd]; if (wt && wt[3] > 0) want.lerp(V3(wt[0], wt[1], wt[2]), Math.min(wt[3], 1));
          const ratio = J['sh' + sd].distanceTo(want) / (DIM.ua + DIM.fa); if (ratio > 1.15) ev.push([t, id, 'OVERREACH', c.who + sd, '', +ratio.toFixed(2)]); }
        const km = J['hj' + sd].clone().lerp(J['an' + sd], .5), kv = J['kn' + sd].clone().sub(km), kl = kv.length(); if (kl > .03 && kv.dot(ap(J.Mp, 1, 0, 0)) < -.4 * kl && !J.p.air) ev.push([t, id, 'KNEE_BACK', c.who + sd, '', +kl.toFixed(3)]);
        const an = A.w(J['an' + sd]), key = c.who + sd, gz = (HOME[c.who][0].z) * A.s, hk = HOME[c.who][0].toArray().join();
        if (last[key] && last[key].hk === hk && an.z < gz + .1 && last[key].p.z < gz + .1) { const mv = Math.hypot(an.x - last[key].p.x, an.y - last[key].p.y); const st = J.p['_step' + sd]; const stepping = st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1]); if (mv > .025 && !stepping && !sh.ride) ev.push([t, id, 'FOOT_SLIDE', key, '', +mv.toFixed(3)]); }
        last[key] = { p: an, hk };
      }
      const sk = id + c.who, hd = A.w(J.hc), wr = A.w(J.wrL).add(A.w(J.wrR)), yaw = Math.atan2(ap(J.Mh, 1, 0, 0).y, ap(J.Mh, 1, 0, 0).x);
      if (!still[sk]) still[sk] = { t, wr, yaw, max: 0, ymax: 0, id, who: c.who, t1: t }; const S = still[sk]; S.max = Math.max(S.max, wr.distanceTo(S.wr) / 2); S.ymax = Math.max(S.ymax, Math.abs(yaw - S.yaw)); S.t1 = t;
    }
  }
  for (const k in still) { const S = still[k]; if (S.t1 - S.t > 1.5 && S.max < .015 && S.ymax < .06 && !SD[S.id].sleep) ev.push([S.t, S.id, 'STILL', S.who, '', +(S.t1 - S.t).toFixed(1)]); }
  return ev;
};
// ================================================================ light states (every set keeps its own rig; a state only sets levels)
const DOTS = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2020 })); m.layers.enable(2); m.visible = false; scene.add(m); return m; });   // laser sight dots, real 3D (depth-tested)
const FLASH = [0, 1, 2].map(() => { const s = new THREE.SpotLight(0xf4f8ff, 0, 9, .32, .55, 1.1); scene.add(s, s.target); return s; });
function lightFor(key, u, t) {
  const a = A.root.userData;
  for (const s of FLASH) s.intensity = 0;
  if (['dawn', 'bath', 'night', 'raid'].includes(key)) {
    const night = key === 'night', raid = key === 'raid';
    a.key.intensity = night ? 0 : raid ? .45 : 1.3; a.hemi.intensity = night ? .22 : raid ? .4 : .8; a.hemi.color.set(night ? 0x3a4a7a : 0xa8b8d4);
    a.fill.intensity = night ? .05 : .35; a.redLight.intensity = night ? 1.4 : 1.6; a.bathLight.intensity = key === 'bath' ? 2.2 : 0; a.dust.visible = key === 'dawn';
    a.laptopLight.intensity = night ? 3.2 : 0; a.bulb.material.color.set(night || raid ? 0x30302a : 0xfff4d8);
    a.headlight.intensity = night ? 40 * Math.max(0, Math.sin(t * .9)) : 0; a.headlight.target.position.set(1.5 + 2 * Math.sin(t * .9), 2.2, 2.6);
    if (raid) SQUAD.slice(0, 3).forEach((c, i) => { if (!c.root.visible) return; const L = c.o.lens.getWorldPosition(V3()); FLASH[i].position.copy(L); FLASH[i].target.position.copy(headOf(KS)).add(V3(0, 0, -.35)); FLASH[i].intensity = 9; });
  }
  if (key === 'winter' || key === 'dusk') { const s = ST.root.userData; s.hemi.intensity = key === 'dusk' ? .35 : 1.7; s.key.intensity = key === 'dusk' ? .15 : 1.5; s.snow.position.z = -((t * .6) % 12); s.snow.position.x = Math.sin(t * .3) * .5; }
  if (key === 'top' || key === 'alarm') { if (key === 'top') TP.root.userData.alarm.intensity = 0; }
  if (key === 'night_office') { OF.root.userData.deskLamp.intensity = 26; OF.root.userData.hemi.intensity = .95; }
}
// flat 2-step cel per light: [base tint, shade multiplier] (one hard slate-lavender shadow band)
const TK_BASE = { dawn: ['#fff1e2'], bath: ['#f4f6ff'], night: ['#8f98c4', [.42, .46, .66]], raid: ['#cfd4ec', [.46, .5, .7]], winter: ['#eef2fa'], dusk: ['#b4b8d8', [.46, .5, .7]],
  shop: ['#fffaf0'], pharm: ['#f2fbf4'], night_office: ['#c8c2dc', [.46, .48, .7]], top: ['#ffffff'], alarm: ['#ffd0cc', [.6, .5, .62]], dir: ['#e6def0', [.5, .52, .7]] };
const LIGHT_LOOK = { dawn: 'apt', bath: 'apt', night: 'apt', raid: 'apt', winter: 'st', dusk: 'st', shop: 'shop', pharm: 'ph', night_office: 'off', top: 'top', alarm: 'top', dir: 'dir' };

// ================================================================ the phone in his hand, drawn over the POV (live recording inside the bezel)
function drawPhone2d(o, t) {
  const pw = 330, ph2 = 600, jx = o.tremble * (6 * Math.sin(t * 37) + 3 * Math.sin(t * 71)), jy = o.tremble * (5 * Math.cos(t * 41)), x = W * .5 - pw / 2 + jx, y = H * .36 + jy;
  phoneCam.position.copy(headOf(KO).add(V3(.0, .5, -.12))); phoneCam.lookAt(DOW(.3, 3.7, 1.05)); phoneCam.aspect = pw / ph2; phoneCam.fov = 50; phoneCam.updateProjectionMatrix();
  const kv = KO.root.visible; KO.root.visible = false; const sz = new THREE.Vector2(); gl.getSize(sz); gl.setScissorTest(true); gl.setScissor(0, 0, pw, ph2); gl.setViewport(0, 0, pw, ph2); gl.render(scene, phoneCam);
  gl.setScissorTest(false); gl.setViewport(0, 0, sz.x, sz.y); KO.root.visible = kv;
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.fillStyle = '#0c0d10'; g.beginPath(); g.roundRect(x - 18, y - 18, pw + 36, ph2 + 36, 46); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(x, y, pw, ph2, 30); g.clip(); g.drawImage(gl.domElement, 0, gl.domElement.height - ph2, pw, ph2, x, y, pw, ph2);
  phoneScreen(o.mode, o.mode === 'banner' ? ease(o.k, .05, .35) : o.k, t); g.drawImage(phoneUI, x, y, pw, ph2); g.restore();
  g.save(); g.strokeStyle = '#3a3c44'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - 18, y - 18, pw + 36, ph2 + 36, 46); g.stroke();
  g.fillStyle = '#15161c'; g.strokeStyle = '#000'; g.lineWidth = 6; g.beginPath(); g.ellipse(x + pw + 10, y + ph2 * .62, 46, 120, -.2, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x - 14, y + ph2 * .7, 40, 110, .25, 0, 7); g.fill(); g.stroke(); g.restore();   // his black fingers round the phone
}
// ================================================================ frame
const PROPS = Object.values(P3).filter(m => m && m.isObject3D);
function shotAt(t) { let s = SYNC.shots[0]; for (const x of SYNC.shots) if (t >= x.t0 - 1e-6) s = x; return s; }
// a world hand target blends in by its weight only: keys with weight 0 take the xyz of the nearest key that has the target
// (otherwise the xyz itself is interpolated from 0,0,0 and the hand swoops toward the world origin during the blend)
function fixWorldTargets(K) {
  const out = K.map(([t, p, e]) => [t, p, e]);
  for (const w of ['wL', 'wR']) for (let i = 0; i < out.length; i++) { const v = out[i][1][w]; if (v && v[3] > 0) continue;
    let src = null; for (let d = 1; d < out.length && !src; d++) for (const j of [i - d, i + d]) { const q = out[j] && out[j][1][w]; if (q && q[3] > 0) { src = q; break; } }
    if (src) out[i] = [out[i][0], Object.assign({}, out[i][1], { [w]: [src[0], src[1], src[2], 0] }), out[i][2]]; }
  return out;
}
function setupFrame(t) {
  cache.clear(); T_NOW = t;
  const S0 = shotAt(t), sh = SD[S0.id]; sh.t0 = S0.t0; sh.t1 = S0.t1; const u = t - sh.t0;
  story = sh.story ? sh.story(sh) : (x => x);
  for (const k in SETS) SETS[k].root.visible = sh.sets.includes(k);
  STUDIO.root.visible = !!sh.tv; for (const c of ALL) vis(c, sh.cast.includes(c)); for (const m of PROPS) m.visible = false; P3.folder.visible = false;
  LIMO.root.visible = S0.id === 'c02_s009'; OFF.rifleOn = true; KS.o.slvL.visible = KS.o.slvR.visible = true; HOLO.visible = !!sh.holo; if (!sh.holo) holoMode(null, t);
  EK.CL.wind = sh.sets.includes('st') ? 1 : 0; sh.lightKey = sh.light; sh.K = {}; sh.rehome = null; sh.init(sh); for (const w in sh.K) KEYS[w] = fixWorldTargets(sh.K[w]).map(([tt, p, e]) => [tt, p._dz ? Object.assign({}, p, { LH: [p.LH[0], p.LH[1], p.LH[2] + p._dz], RH: [p.RH[0], p.RH[1], p.RH[2] + p._dz] }) : p, e]);
  if (sh.rehome) for (const [us, ch, v, yw] of sh.rehome) if (u >= us) home(ch, v, yw);
  if (sh.pre) sh.pre(u, t, sh);
  const lk = sh.lightKey || sh.light, L = LOOK[LIGHT_LOOK[lk]]; scene.background = hex(lk === 'dusk' ? '#2a3448' : L.bg); scene.fog = L.fog ? new THREE.FogExp2(L.fog[0], L.fog[1]) : null;
  lightFor(lk, u, t);
  const TB = TK_BASE[lk] || TK_BASE.top; tkLook(TB[0], TB[1] || [.54, .58, .72], .15);
  return { sh, u, lk };
}
function renderFrame(t) {
  const { sh, u, lk } = setupFrame(t), S0 = { id: SHOT_IDS.find(id => SD[id] === sh) };
  PUFF.begin(); SPK.begin(); GLS.begin();
  for (const c of sh.cast) if (c.root.visible) poseChar(c, t);
  const C = sh.frame(u, t, sh);
  if (sh.vfx) sh.vfx(u, t, sh); SPK.end(); GLS.end();
  if (globalThis.DBG) for (const c of sh.cast) { const J = rig(c.who, t); console.log(c.who, 'face', ap(J.Mh, 1, 0, 0).toArray().map(v => v.toFixed(2)).join(','), 'hc', J.hc.toArray().map(v => v.toFixed(2)).join(','), 'wrL', J.wrL.toArray().map(v => v.toFixed(2)).join(','), 'fwd', ap(J.Mc, 1, 0, 0).toArray().map(v => v.toFixed(2)).join(','), 'hip', J.hip.toArray().map(v => v.toFixed(2)).join(',')); }
  if (sh.tv) { ANC.root.visible = true; KEYS.AN = KEYS.AN || [[0, seat(0)]]; poseChar(ANC, t); SH.root.userData.tvScreen.material.map = TVRT.texture; SH.root.userData.tvScreen.material.needsUpdate = true; gl.setRenderTarget(TVRT); gl.render(scene, tvCam); gl.setRenderTarget(null); }
  if (sh.phone) { P3.phoneScreen.material.map = PRT.texture; P3.phoneScreen.material.needsUpdate = true; P3.phoneScreen.material.color.setHex(0xffffff);
    phoneCam.position.copy(wpos(P3.phone)).add(V3(0, .02, .02)); phoneCam.lookAt(DOW(.3, 3.9, 1.15)); const pv = P3.phone.visible; P3.phone.visible = false; gl.setRenderTarget(PRT); gl.render(scene, phoneCam); gl.setRenderTarget(null); P3.phone.visible = pv; }
  if (C.cctv) { const kv = KO.root.visible; KO.root.visible = true; HOME.K = [V3(23.4, -.05, 0), 0]; cctvCam.position.set(25.6, 1.3, 2.7); cctvCam.lookAt(V3(23.0, -.2, 1.2)); poseChar(KO, sh.t0 + .2); gl.setRenderTarget(CRT); gl.render(scene, cctvCam); gl.setRenderTarget(null); KO.root.visible = kv; }
  if (globalThis.TOPV) { C.eye = C.tgt.clone().add(V3(.01, -2.2, 2.2)); C.lens = 18; }
  { const on = lk === 'raid' && !sh.noDots && KS.root.visible; DOTS.forEach((m, i) => { m.visible = on; if (!on) return; const J = rig('KS', story(t));
    m.position.copy(J.hip).add(ap(J.Mc, .145, (i - 1.5) * .07 + .004 * Math.sin(t * 23 + i), .25 + (i % 2) * .12 + .004 * Math.cos(t * 19 + i))); }); }
  if (C.hideK) KO.root.visible = false;
  if (C.lens < 29.4 && !C.noDolly) { const d = C.eye.clone().sub(C.tgt); C.eye = C.tgt.clone().addScaledVector(d, Math.min(29.4 / C.lens, C.dollyMax || 1.45)); }   // fov <= 38 deg: longer lens, camera backs off
  look(C.eye, C.tgt, Math.max(C.lens, 29.4), C.roll || 0); if (globalThis.DBG) console.log('cam', C.eye.toArray().map(v => v.toFixed(2)).join(','), C.tgt.toArray().map(v => v.toFixed(2)).join(','), C.lens, 'vis', scene.children.filter(m => m.visible).length, cam.fov);
  PUFF.ink();
  finish(t, C.speed || 0);
  if (C.phone2d) drawPhone2d(C.phone2d, t);
  if (sh.post) sh.post(u, t, sh);
  if (lk === 'raid') { const tgtB = toXY(headOf(KS)); g.save(); g.globalCompositeOperation = 'screen';
    for (const c of SQUAD) { if (!c.root.visible || !c.o.lens) continue; const L = toXY(c.o.lens.getWorldPosition(V3())); if (L[2] > 1) continue; const dx = tgtB[0] - L[0], dy = tgtB[1] - L[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, wd = 60 + d * .18;
      const gr = g.createLinearGradient(L[0], L[1], tgtB[0], tgtB[1]); gr.addColorStop(0, 'rgba(240,248,255,.32)'); gr.addColorStop(1, 'rgba(240,248,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(tgtB[0] + nx * wd + dx * .3, tgtB[1] + ny * wd + dy * .3); g.lineTo(tgtB[0] - nx * wd + dx * .3, tgtB[1] - ny * wd + dy * .3); g.closePath(); g.fill(); }
    g.restore(); }
  paperFx(g, t, 1);   // paper grain over the whole frame (lead brief)
}
window.renderFrame = renderFrame; window.DUR = DURC; window.READY = true;
