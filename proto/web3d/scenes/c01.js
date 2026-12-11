// c01 "A thousand tonnes" (absorb_touch, chunk 1, 0:00-0:53, session ch-A). One scene for the whole chunk: every shot of
// film/absorb_touch/shots/c01.yml in order at its dur (cuts on the frame), merged shots split into their sub-shots (the "| then" parts).
// Narration timing: lines/timing.json (n01.mp3 from t = 0.1, lilia_01.mp3 at 43.96). Sets are included inside closures, so their names never clash.
DUR = 53.04; SMEAR_MIN = 9;
K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
//#include lib/kmat.js
//#include lib/kmarks.js

// ================================================================ sets (each in its own closure; GRP[name] = the objects it added)
const GRP = {}, LOOKS = {};
async function loadSet(name, fn) { const before = new Set(scene.children); const api = await fn(); GRP[name] = scene.children.filter(c => !before.has(c));
  LOOKS[name] = { bg: scene.background && scene.background.clone ? scene.background.clone() : scene.background, fog: scene.fog ? scene.fog.clone() : null }; return api; }
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('lava');
  return { live: townLive, grade: townGrade, rain2d: townRain2d, zr: townZ, VOLC: TOWN_VOLC, LIVE: TOWN_LIVE, terrainH: townTerrainH };
});
const SQ = await loadSet('square', async () => {
//#include sets/square.js
  squareBuild();
  return { live: squareLive, grade: squareGrade, overlay: squareOverlay };
});
const GAR = await loadSet('garage', async () => {
//#include sets/garage.js
  garageBuild();
  return { live: garageLive, grade: garageGrade, overlay: garageOverlay };
});
const FORGE_S = await loadSet('forge', async () => {
//#include sets/forge.js
  buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); forgeSetVariant('fire');
  return { live: forgeLive, grade: forgeGrade, ANV: FORGE_ANVIL };
});
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
const zr = TOWN.zr;

// ================================================================ characters
const KC = makeChar('K'); kmatChar(KC);
Object.assign(EMO.calm, { mouth: 'flat' });   // neutral, not smug (README: Neutral mouths)
kmarks(KC, CK, { freckle: true, rubber: true, bark: true, tungsten: true, steelShoulder: true, glassFingers: true, wornGlove: true });
// critic: a whole steel upper arm read as a plank he carries; keep the steel to the deltoid cap (the patch + ragged rip), the sleeve stays on the arm
KC.o.uaL.material = KC.o.uaR.material; if (KC.marks.partMats) KC.marks.partMats = KC.marks.partMats.filter(([o]) => o !== KC.o.uaL);
const noElbowFray = () => { if (KC.marks.parts.elbowFray) KC.marks.parts.elbowFray.visible = false; };
setBare(KC, 'L', true);
GRP.K = Object.values(KC.o).filter(m => m && m.isObject3D);
EMO.grim = { lid: 0.3, tilt: 0.32, lidB: 0.1, open: 1, pup: 0.85, lx: 0, ly: 0, by: 0.095, bin: -0.022, bout: 0.008, arch: 0, mouth: 'flat' };
EMO.sadK = { lid: 0.34, tilt: -0.5, lidB: 0.06, open: 0.96, pup: 1, lx: 0, ly: 0, by: 0.106, bin: 0.024, bout: -0.012, arch: 0.004, mouth: 'down' };
EMO.soft = { lid: 0.18, tilt: -0.2, lidB: 0.04, open: 1.02, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.012, bout: -0.004, arch: 0.01, mouth: 'down' };
EMO.breath = { lid: 0.32, tilt: 0.25, lidB: 0.1, open: 1, pup: 0.85, lx: 0, ly: 0, by: 0.097, bin: -0.016, bout: 0.006, arch: 0, mouth: 'flat' };

// the lava giant: 30 m, walks down the road (-y); slow heavy steps (one every 1.5 s)
const gBase = P0({ hz: 0.7, lean: 0.14, hp: 0.12, stepH: 0.2, LH: [0.1, 0.36, 0.66], RH: [0.1, -0.36, 0.66], LHc: CURL.fist, RHc: CURL.fist });
const GKEYS = CK.walkKeys(0.3, 0, 24, { L: 0.6, T: 1.5, sw: 0.14, base: gBase, lift: 0.05 });
const GSAD = { lid: 0.3, tilt: -0.7, lidB: 0.12, open: 1, pup: 1, lx: 0, ly: -0.1, by: 0.115, bin: 0.03, bout: -0.016, arch: 0.004, mouth: 'down', tears: 0 };   // lonely: inner brows up, lids heavy, mouth down
const G1 = CK.lavaGiant({ lonely: true, home: [V3(0, 70, zr(70)), -Math.PI / 2], keys: GKEYS, cool: () => 0,
  face: [[[0, GSAD], [40, GSAD]], [5.75, 9.4, 37.9, 39.6, 41.2], [[0, 0, -0.35], [38.6, 0.1, -0.5]]] });
GRP.giant = G1.all.concat([G1.light, G1.light2]);
// the giant is the brightest thing in every night shot: fog never greys him out (his crust, joints and ink), a 2D glow sits around him instead
for (const m of G1.all) m.traverse(o => { if (o.material) { o.material.fog = false; o.material.needsUpdate = true; } });
const gLand = i => 0.3 + (i + 1) * 1.5;                 // giant-time of the i-th footfall
const GS = 16.5, ghx = gt => keyed(GKEYS, gt).hx * GS;   // metres the body has walked from its home (toward -y)
const gHome = (gtRef, y, x = -0.8, z = null) => [V3(x, y + ghx(gtRef), z ?? zr(y)), -Math.PI / 2];        // home so that the hips are at y at giant-time gtRef
const gHomeFoot = (gtLand, side, y, x = -0.8) => [V3(x, y + keyed(GKEYS, gtLand)[side + 'F'][0] * GS, zr(y)), -Math.PI / 2];   // home so that this footfall lands at y
// Vey, a 3 m statue of concrete (flashback, town square)
const VEY = CK.person('vey', { home: [V3(-1.4, -3.1, 0), Math.PI / 2 + 0.35], s: 1.62, keys: [[0, P0({ hp: -0.06 })], [20, P0({ hp: -0.06 })]],
  face: [[[0, { lid: 0.04, tilt: -0.35, lidB: 0, open: 1.0, pup: 1, by: 0.11, bin: 0.03, bout: -0.014, arch: 0.006, mouth: 'sad' }]], [7.3, 9.9], [[6.4, 0.1, -0.3], [8.2, -0.6, -0.4], [9.6, 0.3, -0.5]]] });
// townsfolk giving him a wide berth: they walk straight lines past, heads turned to him
const FOLK = [];
const folkPaths = [[V3(-9, -9, 0), 0.62, 0], [V3(6.5, -10.5, 0), 2.2, 1], [V3(-10, 3.5, 0), -0.35, 2], [V3(8, 2, 0), Math.PI + 0.45, 3], [V3(-3, -12.5, 0), 0.95, 4], [V3(10, -6, 0), 2.7, 5], [V3(-5.9, -7.6, 0), 0.4, 6]];   // the last one passes close behind him (scale: Vey is 3 m) and stares
folkPaths.forEach(([p, yaw, i]) => FOLK.push(CK.townsfolk(40 + i, { home: [p, yaw], keys: CK.walkKeys(-1 - i * 0.37, 0, 14, { L: 0.6, T: 0.55, sw: 0.1, base: P0({ hyw: (i % 2 ? 1 : -1) * 0.5 }) }).map(([t, p2, e]) => [t + 6.0, p2, e]),
  face: [[[0, i % 2 ? 'normal, frown, dash' : 'normal, raised, dash']], [6.9 + i * 0.4, 9.3 + i * 0.3], [[6.4, (i % 2 ? 1 : -1) * 0.6, 0]]] })));
for (const c of [VEY, ...FOLK]) CK.pose(c, 0);
GRP.vey = VEY.all.concat([VEY.o.face]); GRP.folk = FOLK.flatMap(f => f.all.concat([f.o.face], f.skirts.map(s => s.mesh), Object.values(f.held).filter(Boolean)));
// Lilia, 14, yellow raincoat, far up the road behind him (and close for "Remember")
const LIL = CK.person('lilia14_rain', { home: [V3(-0.6, -16, zr(-16)), Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, sad, dash']], [], []] });
CK.pose(LIL, 0); GRP.lilia = LIL.all.concat([LIL.o.face], LIL.skirts.map(s => s.mesh), LIL.skirts.filter(s => s.hemMesh).map(s => s.hemMesh));
// Lilia (memory flash, casual, bare left hand)
const LIM = CK.person('lilia14', { home: [V3(0.5, 3.0, 0), Math.PI], keys: [[0, P0()]], bare: ['L'], face: [[[0, 'happy, level, smile']], [], []] });
CK.pose(LIM, 0); GRP.lim = LIM.all.concat([LIM.o.face], LIM.skirts.map(s => s.mesh));

// ================================================================ extra props built for this chunk
function grab(name, f) { const before = new Set(scene.children); const r = f(); GRP[name] = (GRP[name] || []).concat(scene.children.filter(c => !before.has(c))); return r; }
// a sleeping child seen through a lit window (c01_s006): a tiny bedroom stage far off the map
const BED0 = V3(-300, 0, 0);
grab('bed', () => {
  const B = BED0, wallT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#8a6a58'; c.fillRect(0, 0, w, h); const r = rng(61); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(160,110,80,.25)'; c.beginPath(); c.arc(x + 32, y + 32, 9, 0, 7); c.fill(); }
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(80,50,30,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 3, 3); } });
  plane(4, 2.6, tmat(wallT, '#6a4a38', { mid: '#a88a6a' }), B.clone().add(V3(0, 1.6, 1.3)), V3(0, -1, 0));
  plane(4, 3, toon('#8a5a3a', '#3a2214', { rimAmt: 0, mid: '#6a4228' }), B.clone().add(V3(0, 0.2, 0)), V3(0, 0, 1), V3(0, 1, 0));
  const frameM = toon('#3a2a24', '#100806', { rim: '#ff9a6a', rimAmt: 0.6 });
  // the window frame we look through (wall y = -0.6 with a hole), glass with rain drops on it, sill
  const wallO = toon('#9a8a76', '#3a2e28', { rim: '#ff9a6a', rimAmt: 0.5, mid: '#6a5a4c' });
  box(4, 0.25, 0.9, wallO, [B.x, B.y - 0.6, 0.45], 0.01); box(4, 0.25, 1.0, wallO, [B.x, B.y - 0.6, 2.3], 0.01); box(1.4, 0.25, 1.0, wallO, [B.x - 1.3, B.y - 0.6, 1.4], 0.01); box(1.4, 0.25, 1.0, wallO, [B.x + 1.3, B.y - 0.6, 1.4], 0.01);
  for (const [w2, h2, x, z] of [[1.25, 0.06, 0, 0.92], [1.25, 0.06, 0, 1.88], [0.06, 1.0, -0.6, 1.4], [0.06, 1.0, 0.6, 1.4], [0.04, 1.0, 0, 1.4]]) box(w2, 0.08, h2, frameM, [B.x + x, B.y - 0.62, z], 0.004);
  box(1.5, 0.3, 0.05, wallO, [B.x, B.y - 0.72, 0.88], 0.004);
  // bed: frame, mattress, blanket over a small body, pillow, the child's head (black, eyes closed), a plush toy
  box(1.8, 0.95, 0.35, toon('#7a5236', '#2e1a10', { rim: '#ffb080', rimAmt: 0.5 }), [B.x + 0.1, B.y + 0.7, 0.18], 0.006);
  box(1.7, 0.88, 0.16, toon('#e8e0d4', '#8a8070', { rimAmt: 0.3 }), [B.x + 0.1, B.y + 0.7, 0.42], 0.004);
  const blanket = M(geo(...ellipGeo(0.62, 0.42, 0.12, 24, 12, (x, y, z) => [x, y, Math.max(z, -0.02)])), CK.toonT('#6a8ad8', '#22305a', { map: CK.TX.plaid, ts: 4, rim: '#ffb890', rimAmt: 0.6, mid: '#4a64a8' }), 0.006);
  blanket.position.set(B.x + 0.25, B.y + 0.7, 0.5); blanket.scale.set(1, 1.05, 1.3);
  const pillow = M(geo(...ellipGeo(0.22, 0.32, 0.07, 20, 10)), toon('#f4eee4', '#9a9080', { rimAmt: 0.4 }), 0.004); pillow.position.set(B.x - 0.55, B.y + 0.7, 0.55);
  const head = M(geo(...ellipGeo(0.13, 0.13, 0.13, 24, 14)), toon('#1d1628', '#0b0810', { rim: '#ffb890', rimAmt: 0.9 }), 0.006); head.position.set(B.x - 0.5, B.y + 0.64, 0.66);
  const lidM = flatM('#f6f1ea'); for (const s of [-1, 1]) { const l = M(geo(...tubeGeo([V3(-0.028, 0, 0), V3(0, 0, -0.008), V3(0.028, 0, 0)], 0.005, 6)), lidM, 0); l.position.set(B.x - 0.5 + 0.07, B.y + 0.64 + s * 0.045, 0.68); l.rotation.set(Math.PI / 2, 0, Math.PI / 2 - 0.2); }
  const toy = M(geo(...ellipGeo(0.09, 0.08, 0.11, 16, 10)), toon('#c89a6a', '#5a3a20', { rimAmt: 0.5 }), 0.004); toy.position.set(B.x - 0.2, B.y + 0.35, 0.62);
  for (const s of [-1, 1]) { const e = M(geo(...ellipGeo(0.035, 0.03, 0.04, 12, 8)), toy.material, 0.003); e.position.set(B.x - 0.2, B.y + 0.35 + s * 0.06, 0.74); }
  // a night lamp, a shelf, a drawing on the wall
  cyl(0.06, 0.18, toon('#f0d890', '#8a6a30', { rimAmt: 0.5 }), [B.x + 1.25, B.y + 0.9, 0.62], 0.004);
  box(0.5, 0.4, 0.5, toon('#8a6040', '#30200e', { rimAmt: 0.4 }), [B.x + 1.25, B.y + 0.9, 0.25], 0.006);
  const drw = texCanvas(256, 192, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.lineWidth = 6; c.strokeStyle = '#3a6ad8'; c.beginPath(); c.moveTo(20, 150); c.lineTo(110, 40); c.lineTo(200, 150); c.stroke(); c.fillStyle = '#ff6a2a'; c.beginPath(); c.arc(110, 40, 18, 0, 7); c.fill();
    c.strokeStyle = '#2a2a2a'; c.lineWidth = 4; c.beginPath(); c.arc(60, 120, 10, 0, 7); c.moveTo(60, 130); c.lineTo(60, 165); c.stroke(); });
  plane(0.42, 0.32, new THREE.MeshLambertMaterial({ map: drw }), B.clone().add(V3(0.5, 1.58, 1.45)), V3(0, -1, 0));
  const lampL = new THREE.PointLight(hex('#ffb060'), 0.9, 3.2, 1.6); lampL.position.set(B.x + 1.2, B.y + 0.7, 0.9); scene.add(lampL);
  const glowL = new THREE.SpotLight(hex('#ff5a1a'), 0, 10, 0.5, 0.7, 1.2); glowL.position.set(B.x - 3, B.y - 4, 3.5); glowL.target.position.set(B.x, B.y + 1.5, 0.8); scene.add(glowL, glowL.target); window.BEDGLOW = glowL;
  const out = new THREE.PointLight(hex('#ff6a2a'), 1.2, 6, 1.4); out.position.set(B.x, B.y - 2.5, 1.6); scene.add(out);
});
// rooftops seen from above for the crane over the town (c01_s006): the town set has the roofs; a cat on a gutter is ours
const CAT = grab('cat', () => { const m = toon('#141016', '#050406', { rim: '#ff9a6a', rimAmt: 1 }), G = new THREE.Group(); scene.add(G);
  const body = M(geo(...ellipGeo(0.22, 0.08, 0.08, 16, 10)), m, 0.01); scene.remove(body); G.add(body);
  const hd = M(geo(...ellipGeo(0.07, 0.07, 0.065, 14, 10)), m, 0.01); scene.remove(hd); G.add(hd); hd.position.set(0.24, 0, 0.06);
  for (const s of [-1, 1]) { const ear = M(new THREE.ConeGeometry(0.025, 0.05, 6).rotateX(Math.PI / 2), m, 0.006); scene.remove(ear); G.add(ear); ear.position.set(0.25, s * 0.035, 0.12); }
  const tail = M(geo(...tubeGeo([V3(-0.2, 0, 0.02), V3(-0.34, 0, 0.1), V3(-0.42, 0, 0.2)], 0.015, 6)), m, 0.006); scene.remove(tail); G.add(tail);
  const legs = []; for (const [x, s] of [[0.14, 1], [0.14, -1], [-0.14, 1], [-0.14, -1]]) { const l = M(geo(...capsuleGeo(0.12, 0.018, 0.016, 8, 3)), m, 0.006); scene.remove(l); G.add(l); l.position.set(x, s * 0.04, -0.14); legs.push(l); }
  return { G, legs }; });
// roof height under a point (for the cat on the gutter): one downward ray into the town set, cached
const _rc = new THREE.Raycaster(), _rz = new Map();
function roofZ(x, y) { const key = x.toFixed(1) + ',' + y.toFixed(1); if (_rz.has(key)) return _rz.get(key); _rc.set(V3(x, y, 80), V3(0, 0, -1));
  const hit = _rc.intersectObjects(GRP.town.filter(o => o.isMesh && !o.isReflector && o.geometry && o.geometry.type !== 'SphereGeometry'), false).find(h => h.object.material && !h.object.material.transparent);
  const z = hit ? hit.point.z : zr(y); _rz.set(key, z); return z; }
// foot-landing effects (c01_s002): blistering asphalt bubbles, glowing cracks, steam sprites; lava drips from the fists
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.85)'); gg.addColorStop(0.5, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const FXG = grab('fx3d', () => {
  const bub = Array.from({ length: 46 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, 6.3, 0, Math.PI / 2), toon('#2a2024', '#0a0608', { rim: '#ff8a3a', rimAmt: 1 })); m.rotation.x = Math.PI / 2; scene.add(m); m.rotation.set(0, 0, 0); return m; });
  const crT = CK.TX.cracks; const crM = new THREE.MeshBasicMaterial({ map: crT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: hex('#ff8a3a') });
  const crack = new THREE.Mesh(new THREE.CircleGeometry(4.5, 40), crM); scene.add(crack);
  const steam = Array.from({ length: 60 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, color: hex('#f0d8cc'), transparent: true, depthWrite: false })); scene.add(s); return s; });
  const drips = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), flatM('#ffb040', 2)); scene.add(m); return m; });
  return { bub, crack, crM, steam, drips };
});
for (const k of ['bed', 'cat', 'fx3d']) for (const o of GRP[k]) o.visible = false;

// ================================================================ helpers
const ALL = () => Object.keys(GRP);
for (const n in GRP) GRP[n] = GRP[n].filter(Boolean);
function show(...names) { const on = new Set(names); for (const n of ALL()) for (const o of GRP[n]) o.visible = on.has(n); showMarks(KC, on.has('K')); noElbowFray(); if (!on.has('fx3d')) for (const o of GRP.fx3d) o.visible = false; }
function setLook(name, fogMul = 1) { const L = LOOKS[name]; scene.background = L.bg; scene.fog = L.fog ? L.fog.clone() : null; if (scene.fog && scene.fog.density) scene.fog.density *= fogMul; }
const out3d = () => { if (QA_RUN) return; gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); };
const tipR = () => { const f = KC.o.f0bR, d = V3(0, 0, 1).applyQuaternion(f.quaternion); return f.position.clone().addScaledVector(d, 0.04); };
const tipL = () => { const f = KC.o.f0bL, d = V3(0, 0, 1).applyQuaternion(f.quaternion); return f.position.clone().addScaledVector(d, 0.04); };
// Kirito: one global face track over chunk time (reacts to every line and event), keys per shot set HOME.K / KEYS.K
const KS = P0({ hz: 0.8, lean: 0.02, LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], cL: 0.45, cR: 0.4, ixL: 0.1 });
K_FACE = [[[0, 'grim'], [17.3, 'grim'], [18.4, 'breath', 0.3], [19.2, 'grim', 0.3], [20.1, 'grim'], [22.2, 'sadK', 0.4], [24.3, 'grim', 0.3], [26.3, 'grim'],
  [27.6, 'sadK', 0.3], [29.1, 'soft', 0.2], [30.8, 'grim', 0.3], [34.3, 'grim'], [36.6, 'irrit', 0.3], [40.3, 'grim', 0.3], [43.96, 'grim'], [44.6, 'soft', 0.25], [45.6, 'sadK', 0.3], [47.2, 'grim', 0.15], [47.9, 'irrit', 0.1]],
  [17.9, 19.0, 21.4, 23.6, 25.5, 27.2, 28.9, 33.0, 35.6, 39.0, 42.4, 45.2, 47.0],
  [[17.3, 0.1, 0.3], [19.36, -0.25, 0.35], [20.0, 0.75, -0.5], [22.0, 0.55, -0.55], [24.1, 0.8, -0.6], [26.2, -0.2, -0.7], [27.5, -0.35, -0.75], [29.3, 0.1, 0.0], [30.9, 0.15, 0.35],
   [34.3, 0.1, 0.35], [36.6, 0.0, 0.45], [40.2, -0.1, 0.4], [43.96, 0, 0.1], [44.3, -0.6, 0.05], [45.4, -0.2, 0.0], [47.3, 0.05, 0.35]]];
function poseK(t, home, keys, o = {}) { HOME.K = home; KEYS.K = keys; poseChar(KC, t); poseMarks(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
function poseG(gt, home) { G1.home = home; G1._c.clear(); const J = CK.poseGiant(G1, gt); G1.faceM.scale.multiplyScalar(1.17); return J; }   // the face sits proud of the rock lumps so both eyes read
const giantFoot = (gt, home) => { G1.home = home; G1._c.clear(); const J = CK.rigC(G1, gt); return J; };
// 2D layers: rain streaks, drops on the lens, steam puffs, a vignette, memory glow
function rainFG(t, n = 70, a = 0.3, col = '255,200,180', slant = -0.06) { const r = rng(Math.floor(t * 30) + 17); g.save(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, L2 = 60 + r() * 200; g.strokeStyle = `rgba(${col},${(0.06 + r() * 0.3) * a / 0.3})`; g.lineWidth = 1 + r() * 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L2 * slant, y + L2); g.stroke(); } g.restore(); }
function puff(x, y, rad, a, col = '255,236,226') { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
function steamAt(t, P3, n, spread, rise, a = 0.25, seed = 3) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const ph = (t * (0.35 + r() * 0.3) + r()) % 1, p = P3.clone().add(V3((r() - 0.5) * spread, (r() - 0.5) * spread, ph * rise)); const [x, y, z] = FX.project(p); if (z > 1) continue;
    const d = cam.position.distanceTo(p), rad = (0.4 + ph * 1.6) * spread / d * 900 * 0.35; puff(x + Math.sin(t * 1.3 + i) * 10, y, rad, a * Math.sin(Math.PI * ph)); } g.restore(); }
function lensDrops(t, n = 14, seed = 5) { const r = rng(seed); g.save(); for (let i = 0; i < n; i++) { const x = r() * W, y0 = r() * H, sp = 10 + r() * 50, y = (y0 + t * sp) % (H + 40) - 20, rr = 6 + r() * 16;
    g.globalAlpha = 0.35; g.fillStyle = 'rgba(255,220,200,.12)'; g.beginPath(); g.ellipse(x, y, rr * 0.8, rr, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,240,230,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x - rr * 0.2, y - rr * 0.25, rr * 0.5, 3.6, 5.2); g.stroke(); } g.restore(); }
function shakeCam(k) { if (k <= 0) return; cam.position.x += Math.sin(k * 90) * k * 0.02; cam.position.z += Math.cos(k * 77) * k * 0.02; }
// colour drain for the freeze: keep lava (orange/red) and Kirito's purple, everything else to grey
function drainColour(u) { if (u <= 0) return; const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0; let h = 0;
    if (mx !== mn) { if (mx === r) h = ((gg - b) / (mx - mn) + 6) % 6; else if (mx === gg) h = (b - r) / (mx - mn) + 2; else h = (r - gg) / (mx - mn) + 4; } h *= 60;
    const keep = sat > 0.35 && mx > 70 && ((h < 42 || h > 345) && mx > 150 || (h > 250 && h < 300)) ? 1 : 0, l = 0.3 * r + 0.59 * gg + 0.11 * b, k = u * (1 - keep);
    d[i] = lerp(r, l * 0.92, k); d[i + 1] = lerp(gg, l * 0.92, k); d[i + 2] = lerp(b, l * 1.0, k); }
  g.putImageData(id, 0, 0); }
function memoryLook(k, dur) { const a = Math.min(ss(k / 0.12), 1 - ss((k - dur + 0.18) / 0.18)); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5 * (1 - ss(k / 0.25)); g.fillStyle = '#fff4d8'; g.fillRect(0, 0, W, H);
  g.globalAlpha = 1; const gr = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(255,220,150,0)'); gr.addColorStop(1, 'rgba(255,200,120,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); void a; }

// ================================================================ the shots
// Positions on the road: Kirito stands at y = 12 (s007-s015), walks 14 -> 22 later; the giant comes down the road from y ~ 300 (end of the lava) to ~ 40.
const KY = 12, YAWK = Math.PI / 2;                                    // Kirito faces up the road (+y), toward the giant and the volcano
const kHome = (y, x = 0.3, yaw = YAWK) => [V3(x, y, zr(y)), yaw];
const SHOTS = [];
const shot = (t0, t1, id, fn) => SHOTS.push({ t0, t1, id, fn });

// ---- c01_s001 (0-2.1) extreme wide: low on the wet asphalt behind Kirito; crane up as the 30 m giant steps down the road toward the town
shot(0, 2.1, 's001', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, kHome(8), [[0, KS]]);
  const gh = gHome(1.95, 50, -0.6); const J = poseG(1.95 + k * 1.0, gh); giantDrips(t, J);
  const u = ss(k / 2.1), cp = V3(0.9, 1.2 - u * 0.6, zr(1.2) + 0.35 + u * 2.0);
  look(cp, V3(-0.3, 40, zr(40) + 11 + u * 5), 18, 0.01 * Math.sin(t * 0.7));
  TOWN.live(t); out3d(); giantGlow(J); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(1); rainFG(t, 40, 0.25);
});
// ---- c01_s002 (2.1-4.5) curb height: the giant's foot lands on the asphalt; road blisters, rain flashes to steam; odometer 1,200 °C, sticker fact (freeze 0.6 s)
const S2 = { gh: gHomeFoot(gLand(1), 'R', 46, -1.2), fl: gLand(1) };
shot(2.1, 4.5, 's002a', (k, t) => {
  setLook('town'); show('town', 'giant', 'fx3d');
  const tSt = 2.7 - 2.1, st = k < tSt ? k : k < tSt + 0.6 ? tSt : k - 0.6;   // story freezes while the sticker slaps on
  const fland = S2.fl, gt = fland + (st - 0.2) * 0.55, J = poseG(gt, S2.gh), foot = J.anR.clone();
  footFx(gt - fland, foot, t);
  const cp = foot.clone().add(V3(6.8, -10.5, 0)); cp.z = zr(cp.y) + 0.3;
  look(cp, V3(foot.x - 0.4, foot.y, zr(foot.y) + 2.2 + st * 0.35), 26, -0.02);
  const shk = Math.max(0, 0.35 - (gt - fland) * 1.4); cam.position.z += Math.sin(t * 70) * shk * 0.15; cam.updateMatrixWorld();
  TOWN.live(2.1 + st); out3d(); steamAt(st, foot.clone().add(V3(0, 0, 0.3)), 26, 4.5, 4, 0.22, 4); TOWN.rain2d(Math.floor((2.1 + st) * 30)); TOWN.grade(2); rainFG(2.1 + st, 30, 0.2);
  FX.odometer(t, { t0: 2.32, value: 1200, suffix: '°C', at: [W * 0.71, H * 0.34], anchor: foot.clone().add(V3(1.6, -0.5, 1.6)), size: 96, dur: 0.95, hold: 1.7 });
  FX.sticker(t, { t0: 2.7, t1: 4.25, big: '1,100–1,250 °C', cap: 'basalt lava as it erupts', src: 'USGS', at: [W * 0.33, H * 0.3], ang: -0.11, w: 740 });
});
// ---- c01_s003 (4.5-6.41) tilt up the leg to the cracking crust, push in up the molten head to two small human eyes, wet, blinking against the rain
shot(4.5, 6.41, 's003', (k, t) => {
  setLook('town'); show('town', 'giant');
  const gt = S2.fl + 0.9 + k * 0.4, J = poseG(gt, S2.gh); giantDrips(t, J);
  const u = EASE.io(clamp(k / 1.05, 0, 1)), f = ap(J.Mh, 1, 0, 0), hc = J.hc;
  const p0 = J.knR.clone().add(V3(7.5, -16, -3.5)), p1 = hc.clone().addScaledVector(f, 13).add(ap(J.Mh, 0, 1.0, -0.4));
  const t0 = J.knR.clone().add(V3(0, 0, 1.5)), t1 = hc.clone().add(ap(J.Mh, 0, 0, 1.25));
  look(p0.clone().lerp(p1, u), t0.clone().lerp(t1, EASE.io(clamp(k / 0.9, 0, 1))), lerp(26, 52, u));
  TOWN.live(t); out3d(); steamAt(t, hc.clone().add(ap(J.Mh, 2.5, 0, 2.2)), 18, 3.5, 5, 0.22 * u, 6); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(3); rainFG(t, 50, 0.3);
});
// ---- c01_s004 (6.41-10.95) town square, flashback: match cut on the eyes, pull back to Vey (3 m concrete) by the fountain, people keep their distance, pigeons lift; push back in
shot(6.41, 10.95, 's004', (k, t) => {
  setLook('square'); show('square', 'vey', 'folk');
  CK.pose(VEY, t); for (const f of FOLK) CK.pose(f, t);
  const J = CK.rigC(VEY, t), f = ap(J.Mh, 1, 0, 0), eyeP = J.hc.clone().add(ap(J.Mh, 0, 0, 0.03 * 1.62));
  const out = EASE.io(clamp(k / 1.7, 0, 1)), back = EASE.io(clamp((k - 3.2) / 1.34, 0, 1));
  const close = eyeP.clone().addScaledVector(f, 0.95).add(V3(0, 0, 0.02)), wide = J.hip.clone().addScaledVector(f, 5.2).add(ap(J.Y, 0, 1.6, 0)).add(V3(0, 0, 1.4));
  const cp = close.clone().lerp(wide, out).lerp(close.clone().addScaledVector(f, 0.4), back), tg = eyeP.clone().lerp(J.hip.clone().add(V3(0, 0, 1.1)), out).lerp(eyeP, back);
  look(cp, tg, lerp(lerp(55, 22, out), 50, back));
  SQ.live(t); out3d(); SQ.overlay(t); SQ.grade(4);
  g.save(); g.globalCompositeOperation = 'saturation'; g.globalAlpha = 0.35; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.restore();
});
// ---- c01_s005 (10.95-13.94) tilt down from the glowing crater, along the fresh lava river down the slope, to the giant at its end: he IS the mountain's inside walking
shot(10.95, 13.94, 's005', (k, t) => {
  setLook('town', 0.55); show('town', 'giant');
  const gh = gHome(6, 52, -1);   /* the tilt ends on him, standing in the street below the lava */
  const J = poseG(6 + k * 0.7, gh); giantDrips(t, J);
  const u = EASE.io(clamp(k / 2.6, 0, 1)), cp = V3(-1.2, -6, zr(-6) + 3.6);
  look(cp, TOWN.VOLC.peak.clone().add(V3(0, 0, 20)).lerp(J.hc.clone().add(V3(0, 0, -4)), u), lerp(38, 30, u));
  TOWN.live(t); out3d(); giantGlow(J); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(5); rainFG(t, 36, 0.22);
});
// ---- c01_s006 (13.94-15.62) top-down crane over the roofs: the glow creeps across the tiles toward one lit window; a cat runs along a gutter; chimneys steam
shot(13.94, 15.62, 's006a', (k, t) => {
  setLook('town'); show('town', 'cat', 'giant');
  const J = poseG(14 + k * 0.6, gHome(14, 150, -2)); giantDrips(t, J);
  const cy = 28 + k * 1.5, cat = CAT.G, catY = 24 + k * 3.2; cat.position.set(-5.62, catY, roofZ(-5.62, catY) + 0.16); cat.rotation.set(0, 0, Math.PI / 2);
  CAT.legs.forEach((l, i) => { const ph = Math.sin(k * 22 + i * 1.6); l.position.x = (i < 2 ? 0.14 : -0.14) + ph * 0.05; });
  look(V3(-1.0 + k * 0.3, cy - 12, zr(cy) + 34 - k * 4), V3(-6.5, cy + 4, zr(cy) + 6), 32, 0.0);
  TOWN.live(t); out3d(); steamAt(t, V3(-9, 34, zr(34) + 12), 10, 1.5, 4, 0.18, 9); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(6);
  // the giant's glow creeps across the roofs from the top of frame
  const gp = clamp(k / 1.68, 0, 1); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(0, -H * 0.4 + gp * H * 0.5, 0, H * 0.4 + gp * H * 0.5); gr.addColorStop(0, 'rgba(255,90,30,.42)'); gr.addColorStop(1, 'rgba(255,90,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  rainFG(t, 30, 0.2, '255,200,180', 0.0);
});
// ---- c01_s006b (15.62-17.26) through the rainy window: a child asleep, the red glow crawling up the bedroom wall
shot(15.62, 17.26, 's006b', (k, t) => {
  setLook('town', 2.0); show('bed');
  window.BEDGLOW.intensity = 30 + 160 * ss(k / 1.6); window.BEDGLOW.position.set(BED0.x - 3 + k * 0.8, BED0.y - 4, 3.5 + k * 0.6);
  look(BED0.clone().add(V3(0.12 - k * 0.06, -2.0, 1.72 - k * 0.04)), BED0.clone().add(V3(-0.3, 0.75, 0.62)), 34);
  out3d(); TOWN.grade(7); lensDrops(t, 22, 31);
  g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(W, 0, 0, H); gr.addColorStop(0, `rgba(255,80,30,${0.12 + 0.3 * ss(k / 1.6)})`); gr.addColorStop(0.6, 'rgba(255,80,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
});
// Kirito's standing keys for the reveal (s007-s015): weight on both feet, a slow breath in on s007
const KREV = [[0, KS], [17.6, KS], [18.5, PK(KS, { hz: 0.81, hp: -0.06, lean: -0.01 }), 'io'], [19.4, KS, 'io'],
  [21.9, PK(KS, { LH: [0.3, 0.16, 1.2], cL: 0.15, ixL: 0, wfL: -0.3, poleL: [-0.3, 0.8, -0.6], hyw: 0.15, hp: -0.05 })], [22.2, PK(KS, { LH: [0.4, 0.1, 1.46], cL: 0.1, ixL: 0, wfL: -0.45, prL: 0.2, poleL: [-0.3, 0.9, -0.5], hyw: 0.1, hp: 0.0 }), 'out'],
  [24.0, PK(KS, { LH: [0.4, 0.1, 1.46], cL: 0.1, ixL: 0, wfL: -0.45, prL: 0.2, poleL: [-0.3, 0.9, -0.5], hyw: 0.1, hp: 0.0 })], [24.6, PK(KS, { hp: 0.0, LH: [-0.06, 0.42, 1.22], cL: 0.3, poleL: [-0.6, 0.5, -0.2] }), 'io'], [26.0, PK(KS, { hp: 0.0, LH: [-0.06, 0.42, 1.22], cL: 0.3, poleL: [-0.6, 0.5, -0.2] })],   /* the arm lifted out of the way: the rip reads */
  [26.3, PK(KS, { hp: 0.0, LH: [0.16, 0.3, 0.8], poleL: [-0.5, 0.6, -0.6] }), 'io'],
  [26.4, PK(KS, { RH: [0.28, -0.12, 0.98], cR: 0.05, prR: 1.5, wfR: -0.1, poleR: [-0.3, -0.8, -0.6], hp: -0.35 })], [26.75, PK(KS, { RH: [0.28, -0.12, 0.98], cR: 0.08, prR: 1.5, wfR: -0.1, poleR: [-0.3, -0.8, -0.6], hp: -0.35 })],
  [27.2, PK(KS, { RH: [0.28, -0.12, 1.0], cR: 0.95, prR: 1.5, wfR: 0.05, poleR: [-0.3, -0.8, -0.6], hp: -0.35 }), 'snap'], [27.8, PK(KS, { RH: [0.3, -0.1, 0.96], cR: 0.4, prR: 1.2, poleR: [-0.3, -0.8, -0.6], hp: -0.42, LH: [0.18, 0.16, 0.9], cL: 0.3 })],
  [29.2, PK(KS, { RH: [0.3, -0.1, 0.96], cR: 0.3, prR: 1.2, poleR: [-0.3, -0.8, -0.6], hp: -0.42, LH: [0.18, 0.16, 0.9], cL: 0.3 })], [30.8, PK(KS, { RH: [0.26, -0.14, 1.02], cR: 1, prR: 0.2, poleR: [-0.3, -0.8, -0.6], hp: -0.1 }), 'io'], [34, PK(KS, { RH: [0.26, -0.14, 1.02], cR: 1, prR: 0.2, poleR: [-0.3, -0.8, -0.6] })]];
const KH = kHome(KY);
// ---- c01_s007 (17.26-19.36) low angle, slow tilt from wet sneakers up the torn hoodie: freckle, tungsten stripe, glass fingers, steel shoulder steaming
shot(17.26, 19.36, 's007', (k, t) => {
  KC.marks.showCovered = true;   /* this shot shows the torn hoodie */
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); poseG(9.5 + k * 0.3, gHome(9.5, 120, -4));
  const u = EASE.io(clamp(k / 2.0, 0, 1)), base = KH[0];
  look(base.clone().add(V3(-0.85, 1.25, 0.14 + u * 0.5)), base.clone().add(V3(-0.05, 0, lerp(0.2, 1.42, u))), lerp(26, 30, u), -0.03);
  TOWN.live(t); out3d(); steamAt(t, KC.marks.parts.shoulder.position, 7, 0.12, 0.35, 0.28 * u, 12); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(8); rainFG(t, 40, 0.25);
});
// ---- c01_s008 (19.36-20.15) three-quarter close: lava light on one side of the face, cold rain light on the other; rain drips off the hood
shot(19.36, 20.15, 's008a', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); poseG(10 + k * 0.3, gHome(10, 120, -4));
  const J = rig('K', t), f = ap(J.Mh, 1, 0, 0);
  look(J.hc.clone().addScaledVector(f, 1.05).add(ap(J.Y, 0, -0.42, -0.05)).add(V3(0, 0, -0.02 + k * 0.02)), J.hc.clone().add(V3(0, 0, -0.04)), 50);
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(9); rainFG(t, 50, 0.32);
});
// ---- c01_s009 (20.15-22.15) insert: the left shoulder through the torn hoodie: brushed steel, rain beads bouncing, a ring of steam where the drops land
shot(20.15, 22.15, 's009', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); poseG(10.5 + k * 0.3, gHome(10.5, 120, -4));
  const sp = KC.marks.parts.shoulder.position, J = rig('K', t), out = ap(J.Mc, -0.1, 1, 0.5).normalize();
  look(sp.clone().add(ap(J.Mc, 0.75 + 0.25 * k, 0.45 + 0.25 * k, 0.02)).add(V3(0, 0, k * 0.015)), sp.clone().add(ap(J.Mc, 0.0, -0.05, -0.12)), 36, 0.0);   // eases back so the rising arm never crosses the lens
  TOWN.live(t); out3d();
  // drops land on the steel and flash to steam; a few bounce off as beads
  const r = rng(Math.floor(t * 12)); g.save(); g.globalCompositeOperation = 'screen'; const [sx, sy] = FX.project(sp);
  for (let i = 0; i < 9; i++) { const ph = ((t * 2.2 + i * 0.37) % 1), x = sx + (Math.sin(i * 7.1) * 0.5) * 300, y = sy - 80 + Math.cos(i * 3.3) * 120; puff(x, y - ph * 90, 30 + ph * 90, 0.3 * (1 - ph)); g.fillStyle = `rgba(255,240,230,${0.8 * (1 - ph)})`; g.beginPath(); g.arc(x + ph * 40 * (i % 2 ? 1 : -1), y - 30 * Math.sin(Math.PI * ph), 4, 0, 7); g.fill(); }
  g.restore(); void r; TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(10); rainFG(t, 40, 0.3);
});
// ---- c01_s010 (22.15-24.24) insert: the left hand raised in front of the lens; index and middle finger clear glass, the giant orange through them
shot(22.15, 24.24, 's010', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); const J = poseG(11 + k * 0.3, gHome(11, 64, -2)); giantDrips(t, J);
  const hp = KC.o.glL.position.clone(), Jk = rig('K', t), f = ap(Jk.Y, 1, 0, 0);
  look(Jk.hc.clone().addScaledVector(f, 0.24).add(ap(Jk.Y, 0, 0.02, -0.04)), hp.clone().addScaledVector(f, 3).add(V3(0, 0, 0.9)), 32);
  TOWN.live(t); out3d();
  // glass glints: the lava refracted in the two fingers
  g.save(); g.globalCompositeOperation = 'screen'; for (const fk of ['f0bL', 'f1bL', 'f0aL', 'f1aL']) { const [x, y] = FX.project(KC.o[fk].position); puff(x, y, 46, 0.4, '255,140,60'); } g.restore();
  TOWN.grade(11); rainFG(t, 40, 0.28);
});
// ---- c01_s011 (24.24-26.4) pan along the rip in the hoodie side: the dull grey tungsten stripe down the ribs; it moves heavily as he breathes
shot(24.24, 26.4, 's011', (k, t) => {
  KC.marks.showCovered = true;   /* this shot shows the torn hoodie */
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); poseG(11.5 + k * 0.3, gHome(11.5, 64, -2));
  const tp = KC.marks.parts.tung.position, J = rig('K', t), side = ap(J.Mc, 0.3, 1, 0).normalize(), u = EASE.io(clamp(k / 2.16, 0, 1));
  look(tp.clone().addScaledVector(side, 1.05).add(ap(J.Mc, 0.25, 0, lerp(0.15, -0.05, u))), tp.clone().add(ap(J.Mc, 0, 0, lerp(0.05, -0.05, u))), 40, 0);   /* side profile, armpit to hip: the rip reads on a torso */
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(12); rainFG(t, 30, 0.22);
});
// ---- c01_s012 (26.4-27.8) insert: right hand in the worn white glove, palm up, flexing into a fist; frayed seams, grey with rain
shot(26.4, 27.8, 's012', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); poseG(12 + k * 0.3, gHome(12, 64, -2));
  const hp = KC.o.glR.position.clone(), J = rig('K', t);
  for (const n of ['glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL', 'nl0L', 'nl1L', 'nl2L', 'nl3L']) if (KC.o[n]) KC.o[n].visible = false;   // only the gloved hand in this insert
  look(hp.clone().add(ap(J.Y, 0.22, -0.34, 0.3)), hp.clone().add(V3(0, 0, 0.0)), 44, -0.04);
  FX.split(GRP.K.concat(KC.marks.all), () => FX.bokehBG(t, { thr: 130, blur: 20, dark: 0.8 }));
  TOWN.grade(13); lensDrops(t, 8, 3); rainFG(t, 30, 0.22);
});
// ---- c01_s013 (27.8-29.3) over the shoulder, looking down at the gloved right hand; the patchwork left hand out of focus beside it
shot(27.8, 29.3, 's013', (k, t) => {
  setLook('town'); show('town', 'K');
  poseK(t, KH, KREV); const J = rig('K', t);
  look(J.neck.clone().add(ap(J.Y, -0.2, -0.46, 0.26)), KC.o.glR.position.clone().add(ap(J.Y, 0.05, 0.12, 0)), 36);
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(14); rainFG(t, 40, 0.26);
});
// ---- c01_s014 (29.3-30.8) memory flash in the garage: his bare right palm held in Lilia's bare hand, warm yellow
shot(29.3, 30.8, 's014', (k, t) => {
  // memory FLASH (~0.6 s, white in/out): his bare palm up, Lilia's smaller hand laid in it, top-down, warm bokeh; then back to the rain and his glove
  if (k > 0.8) { setLook('town'); show('town', 'K', 'giant'); poseK(t, KH, KREV); poseG(12.3, gHome(12.3, 64, -2));
    const hp = KC.o.glR.position.clone(), J = rig('K', t); look(hp.clone().add(ap(J.Y, 0.3, -0.3, 0.32)), hp.clone(), 44, -0.04);
    FX.split(GRP.K.concat(KC.marks.all), () => FX.bokehBG(t, { thr: 130, blur: 20, dark: 0.8 })); TOWN.grade(13);
    if (k < 0.92) { g.save(); g.fillStyle = `rgba(255,250,235,${1 - (k - 0.8) / 0.12})`; g.fillRect(0, 0, W, H); g.restore(); } return; }
  setLook('garage'); show('garage', 'K', 'lim');
  setBare(KC, 'R', true);
  const kp = [V3(-0.15, 2.7, 0), 0.25], kk = PK(KS, { RH: [0.42, -0.02, 0.95], cR: 0.25, prR: 1.6, poleR: [-0.3, -0.8, -0.6], hp: -0.3, hyw: -0.2 });   /* palm up */
  poseK(t, kp, [[0, kk]]); showMarks(KC, false); noElbowFray(); setBare(KC, 'R', true);
  const palm = KC.o.glR.position.clone();
  LIM.home = [V3(0.62, 2.96, 0), Math.PI + 0.25]; LIM.keys = [[0, P0({ LH: [0.3, 0.05, 0.92], LHc: CURL.relax, LHr: -1.4, hp: -0.3, hyw: 0.2 })]];   /* her palm down into his */
  CK.hold(LIM, 'L', () => [palm.clone().add(V3(-0.035, -0.02, 0.035)), 1]); LIM._c.clear(); CK.pose(LIM, t);
  GAR.live(t); look(palm.clone().add(V3(-0.08, -0.18, 0.6)), palm.clone().add(V3(0.0, 0, 0)), 40);   /* top-down on the two hands */
  FX.split(GRP.K.concat(GRP.lim), () => FX.bokehBG(t, { thr: 120, blur: 18, dark: 0.9 })); GAR.overlay(t); GAR.grade(15); memoryLook(k, 0.8);
  const fl = k < 0.12 ? 1 - k / 0.12 : k > 0.7 ? (k - 0.7) / 0.1 : 0; if (fl > 0) { g.save(); g.fillStyle = `rgba(255,250,235,${fl})`; g.fillRect(0, 0, W, H); g.restore(); }
  setBare(KC, 'R', false);
});
// ---- c01_s015 (30.8-31.7) hold: the gloved fist in the foreground, rain streams off the knuckles; the giant's orange glow out of focus behind
shot(30.8, 31.7, 's015', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  poseK(t, KH, KREV); const J = poseG(12.5 + k * 0.2, gHome(12.5, 64, -2)); giantDrips(t, J);
  const hp = KC.o.glR.position.clone(), Jk = rig('K', t);
  look(hp.clone().add(ap(Jk.Y, 0.36, -0.42, 0.08)), hp.clone().add(ap(Jk.Y, 0.0, 0.04, 0.0)), 42);   // 3/4 on the knuckles, the street (bokeh) behind
  FX.split(GRP.K.concat(KC.marks.all), () => FX.bokehBG(t, { thr: 120, blur: 26, dark: 0.9 }));
  // rain streams off the knuckles
  const [x, y] = FX.project(hp.clone().add(V3(0, 0, -0.04))); g.save(); g.strokeStyle = 'rgba(230,230,255,.55)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const ph = (t * 3 + i * 0.21) % 1; g.beginPath(); g.moveTo(x - 60 + i * 30, y + 20 + ph * 200); g.lineTo(x - 60 + i * 30, y + 40 + ph * 200); g.stroke(); } g.restore();
  TOWN.grade(16); rainFG(t, 30, 0.25);
});
// ---- c01_s016 (31.7-34.32) machine-gun montage, three fingertip contacts, touch_count as one snap each: brass handle (age 6), steel bar, diamond
const MONT = [{ t0: 31.7, t1: 32.58, mat: 'brass', tint: '#ffd77a' }, { t0: 32.58, t1: 33.46, mat: 'steel', tint: '#e8f4ff' }, { t0: 33.46, t1: 34.32, mat: 'diamond', tint: '#eaf6ff' }];
const DIAM = grab('forge', () => { const A = FORGE_S.ANV, m = M(new THREE.OctahedronGeometry(0.03, 0), toon('#f4fbff', '#6a8ab8', { rim: '#ffffff', rimAmt: 1, mid: '#b8d4f0' }), 0.002); m.scale.set(1, 1, 0.75); m.position.set(A.x - 0.22, A.y, 0.862);
  const cloth = M(geo(...ellipGeo(0.07, 0.06, 0.006, 20, 8)), toon('#3a1a4a', '#12061a', { rim: '#c8a0ff', rimAmt: 0.6 }), 0.002); cloth.position.set(A.x - 0.22, A.y, 0.84);
  const bar = M(new RoundedBoxGeometry(0.34, 0.034, 0.03, 2, 0.006), CK.toonT('#c8d0da', '#2e343c', { map: CK.TX.steel, ts: 14, rim: '#ffffff', rimAmt: 1, mid: '#7a848e', spec: 0.8 }), 0.003); bar.position.set(A.x + 0.06, A.y + 0.02, 0.853); bar.rotation.z = 0.12;
  return m; });
for (const [i, M2] of MONT.entries()) shot(M2.t0, M2.t1, 's016' + 'abc'[i], (k, t) => {
  setBare(KC, 'R', true); showMarks(KC, false);
  const A = FORGE_S.ANV, at = i === 0 ? V3(0.205, 0.07, 1.052) : i === 1 ? V3(A.x + 0.08, A.y + 0.022, 0.869) : V3(A.x - 0.22, A.y, 0.884);
  if (i === 0) { setLook('home'); show('home', 'K'); } else { setLook('forge'); show('forge', 'K'); }
  for (const m of KC.marks.all) m.visible = false;
  const home = i === 0 ? [V3(0.36, 0.3, 0), -Math.PI / 2 - 0.45] : [at.clone().add(V3(0.45, -0.32, -at.z)), 2.45];
  const kk = PK(KS, i === 0 ? { RH: [0.4, -0.05, 1.35], hz: 0.86, lean: 0.14, hp: 0.35, aR: 1, cR: 0.3, ixR: 1, prR: 0.3, wfR: 0.2, poleR: [-0.3, -0.8, -0.6] } : { RH: [0.4, -0.05, 0.95], aR: 1, cR: 0.3, ixR: 1, prR: 0.3, wfR: 0.25, poleR: [-0.3, -0.8, -0.6], hp: -0.35, lean: 0.08 });
  // the fingertip sits on the contact point: iterate the reach target (the rig aims the wrist; the tip is found after posing)
  let tgt = at.clone(); const s = i === 0 ? 0.6 : 1;
  for (let it = 0; it < 8; it++) { bagSurface = () => tgt; cache.clear(); poseK(t, home, [[0, kk]]); if (i === 0) kidScale(KC, home[0], s, 1.3);
    const err = at.clone().sub(tipR()); if (i === 0) err.divideScalar(s); tgt = tgt.add(err); }
  if (Math.abs(k - 0.3) < 0.01) console.log('MDBG', i, JSON.stringify([at, tipR(), home[0]]));
  bagSurface = (t2, h) => h.clone();
  const TC = { t0: M2.t0 + 0.04, at: at.clone(), r: 120, pace: 'snap', ticks: [0.08, 0.36, 0.64], tint: M2.tint };   /* round 1 (ch-c): 1, 2, 3 spread over the shot so they read in order (snap pace stacked them) */ const tc = FX.touchCount(t, TC);
  setMat(M2.mat); SPREAD.uOrigin.value.copy(at); SPREAD.uRadius.value = tc.flood * (i === 0 ? 0.16 : 0.42); SPREAD.uSeam.value = 1;
  const dir = i === 0 ? V3(-0.45, 0.85, -0.05) : V3(0.32, 0.45, 0.18);
  look(at.clone().addScaledVector(dir.normalize(), i === 0 ? 0.75 : 0.55).add(V3(0, 0, 0.04)), at.clone().add(i === 0 ? V3(0.05, 0.04, -0.04) : V3(0.03, -0.02, 0.04)), i === 0 ? 95 : 50, 0.04 * (i - 1));
  if (i === 0) for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false;   // XCU of the hand: the small head beside the handle stays out of the insert
  if (i === 0) HOMES.live(t); else FORGE_S.live(t);
  out3d(); FX.touchCount(t, TC);
  if (i === 0) HOMES.grade(17); else FORGE_S.grade(18 + i);
  SPREAD.uRadius.value = 0; setBare(KC, 'R', false); adultScale(KC);
});
// ---- c01_s017 (34.32-36.79) low track behind his heels walking up the middle of the road toward the giant; steam off the asphalt; he steps around the fallen bicycle
const WALK = CK.walkKeys(34.0, 0, 18, { L: 0.62, T: 0.6, sw: 0.1, base: PK(KS, { hp: 0.06 }) });
shot(34.32, 36.79, 's017a', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  const home = [V3(1.0, 14.5, zr(14.5)), YAWK + 0.05]; poseK(t, home, WALK); const J = poseG(15 + k * 0.6, gHome(15, 68, -1)); giantDrips(t, J);
  const Jk = rig('K', t), hip = Jk.hip;   // long lens from far behind: the giant towers over him (lens compression)
  look(V3(hip.x + 0.5, hip.y - 9 + k * 0.6, zr(hip.y - 9) + 0.9), V3(hip.x - 0.1, hip.y + 30, zr(hip.y + 30) + 9.5), 40, 0.0);
  TOWN.live(t); out3d(); steamAt(t, V3(0.5, hip.y + 4, zr(hip.y + 4)), 22, 6, 2.2, 0.18, 14); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(20); rainFG(t, 40, 0.26);
});
// ---- c01_s018 (36.79-40.35) the giant's small human eyes, lonely; rain evaporating off the brow; low angle from the road
shot(36.79, 40.35, 's018', (k, t) => {
  setLook('town'); show('town', 'giant');
  const J = poseG(16.5 + k * 0.35, gHome(16.5, 58, -1)); giantDrips(t, J);
  const f = ap(J.Mh, 1, 0, 0), u = EASE.io(clamp(k / 3.56, 0, 1));
  look(J.hc.clone().addScaledVector(f, lerp(30, 24, u)).add(V3(0, 0, -5)), J.hc.clone().add(ap(J.Mh, 0, 0, 0.75)), lerp(85, 100, u));   /* nearer his eye line: the eyes read, not the chin */
  TOWN.live(t); out3d(); steamAt(t, J.hc.clone().add(ap(J.Mh, 2.2, 0, 2.4)), 22, 3.2, 4.5, 0.26, 18); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(21); rainFG(t, 40, 0.25);
});
// ---- c01_s019 (40.35-43.96) over the shoulder from behind his right side: the gloved right hand opens and closes at his hip; the giant fills the frame ahead
const WALK2 = CK.walkKeys(40.0, 0, 8, { L: 0.5, T: 0.7, sw: 0.1, base: PK(KS, { hp: 0.1 }) }).map(([tt, p, e]) => {
  const open = Math.sin((tt - 40.3) * 2.6) > 0; return [tt, PK(p, { cR: open ? 0.1 : 0.95, prR: 0.1 }), e]; });
shot(40.35, 43.96, 's019', (k, t) => {
  setLook('town'); show('town', 'K', 'giant');
  const home = [V3(0.6, 19, zr(19)), YAWK]; poseK(t, home, WALK2); const J = poseG(18 + k * 0.5, gHome(18, 46, -1)); giantDrips(t, J);
  const Jk = rig('K', t);
  look(Jk.hip.clone().add(ap(Jk.Y, -0.5, -0.62, -0.12)), Jk.hip.clone().add(ap(Jk.Y, 6, 0.6, 2.5)), 20, 0.0);   /* behind his right hip: the glove big in the lower right, the giant ahead */
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(22); rainFG(t, 44, 0.28);
});
// ---- c01_s020 (43.96-45.5) reverse: Kirito walks toward us, lit by the lava ahead of him; Lilia small and far behind on the road, the only warm colour
const WALK3 = CK.walkKeys(43.5, 0, 8, { L: 0.5, T: 0.7, sw: 0.1, base: PK(KS, { hp: 0.04 }) });
const LIL_FAR = [V3(-0.4, 10.0, zr(10)), YAWK];
const lilMouth = [[0, 0.32], [0.48, 0.72], [1.01, 1.12], [1.68, 1.92], [2.55, 2.62], [2.69, 2.76], [2.97, 3.04]].map(([a, b]) => [43.96 + a, 43.96 + b]);
function lilFace(t) { const open = lilMouth.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03); return open ? 'normal, sad, shout' : 'normal, sad, o'; }
shot(43.96, 45.5, 's020a', (k, t) => {
  setLook('town'); show('town', 'K', 'lilia');
  const home = [V3(0.5, 20, zr(20)), YAWK]; poseK(t, home, WALK3);
  LIL.home = LIL_FAR; LIL.keys = [[0, P0({ LH: [0.18, 0.14, 1.38], RH: [0.18, -0.14, 1.38], LHc: CURL.relax, RHc: CURL.relax, hp: 0.05 })]]; LIL.face = [[[0, lilFace(t)]], [], []]; LIL._c.clear(); CK.pose(LIL, t);
  const Jk = rig('K', t);
  look(V3(Jk.hip.x - 0.5, Jk.hip.y + 3.2, zr(Jk.hip.y + 3.2) + 1.25), V3(Jk.hip.x - 0.2, Jk.hip.y - 6, zr(Jk.hip.y - 6) + 1.0), 30);
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(23); rainFG(t, 40, 0.26);
});
// ---- c01_s020b (45.5-47.71) Lilia, hands cupped, shouting after him: "Remember."
shot(45.5, 47.71, 's020b', (k, t) => {
  setLook('town'); show('town', 'lilia');
  const cup = t < 46.35; LIL.home = LIL_FAR;
  LIL.keys = [[0, P0({ LH: [0.4, 0.15, 1.32], RH: [0.4, -0.15, 1.32], LHc: CURL.cup, RHc: CURL.cup, LHr: -1.0, RHr: 1.0, hp: -0.06, lean: 0.16, LF: [0.12, 0.11] })], [47.0, P0({ LH: [0.4, 0.15, 1.32], RH: [0.4, -0.15, 1.32], LHc: CURL.cup, RHc: CURL.cup, LHr: -1.0, RHr: 1.0, hp: -0.06, lean: 0.16, LF: [0.12, 0.11] })], [47.35, P0({ LH: [0.12, 0.2, 0.8], RH: [0.12, -0.2, 0.8], LHc: CURL.fist, RHc: CURL.fist, hp: 0.12, lean: 0.12, hx: 0.06 }), 'out']];
  LIL.face = [[[0, lilFace(t)]], [46.1], [[45.5, 0.1, 0.25]]]; LIL._c.clear(); CK.pose(LIL, t); void cup;
  const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0);
  look(J.hc.clone().addScaledVector(f, 2.4).add(ap(J.Y, 0, 1.7, 0.05)), J.hc.clone().add(ap(J.Y, 0, 0.35, -0.22)), 42);   // from the side, so the houses (not the end of the road) fill the background
  TOWN.live(t); out3d(); TOWN.rain2d(Math.floor(t * 30)); TOWN.grade(24); rainFG(t, 50, 0.3, '220,225,255');
});
// ---- c01_s021 (47.71-49.11) camera on the asphalt: Kirito steps forward as the giant's burning foot comes down over him; impact frame, then FREEZE
let GLEAD = 0.3, FOOT_Y = 23.4, FOOT_X = -0.9;
const T_FREEZE = 48.62, FOOT_LEAD = GLEAD;   // round 1 (ch-c): the freeze comes FOOT_LEAD giant-seconds before the footfall, with the sole right over Kirito
const S21 = { home: [V3(0.4, 22.5, zr(22.5)), YAWK], gh: gHomeFoot(gLand(10), 'L', FOOT_Y, FOOT_X) };
const STEP21 = [[47.71, PK(KS, { hp: 0.05, LF: [0.02, 0.1], RF: [-0.02, -0.1] })], [48.0, PK(KS, { hp: 0.1, lean: 0.12, hx: 0.12, hz: 0.79, LF: [0.34, 0.1], RF: [-0.02, -0.1], cR: 1, RH: [0.0, -0.22, 0.74], LH: [0.12, 0.22, 0.76] }), 'io'],
  [48.4, PK(KS, { hp: 0.16, lean: 0.16, hx: 0.26, hz: 0.78, LF: [0.38, 0.1], RF: [-0.02, -0.1], cR: 1, RH: [-0.06, -0.22, 0.74], LH: [0.2, 0.22, 0.78] }), 'out']];
function s021Frame(t, freeze = false) {
  const tt = freeze ? Math.min(t, T_FREEZE) : t;
  setLook('town'); show('town', 'K', 'giant', 'fx3d');
  poseK(tt, S21.home, STEP21); const gt = gLand(10) - 0.91 - FOOT_LEAD + (tt - 47.71), J = poseG(gt, S21.gh); giantDrips(tt, J);
  const foot = J.anL.clone(); footFx(gt - gLand(10), foot, tt);
  const Jk = rig('K', tt);
  look(V3(Jk.hip.x + 1.0, Jk.hip.y - 5.5, zr(Jk.hip.y - 5.5) + 0.15), V3(Jk.hip.x - 0.4, Jk.hip.y + 8, zr(Jk.hip.y) + 11), 16, -0.04);
  
  TOWN.live(tt); out3d(); steamAt(tt, foot.clone(), 14, 4, 3, 0.1, 21); TOWN.rain2d(Math.floor(tt * 30)); TOWN.grade(25); rainFG(tt, 40, 0.26);
}
shot(47.71, 49.11, 's021', (k, t) => s021Frame(t, t >= T_FREEZE));
// ---- c01_s022 (49.11-51.01) the freeze holds; colour drains to grey except the lava and the purple hoodie; the "WHAT IF…" title slams in
shot(49.11, 51.01, 's022', (k, t) => {
  s021Frame(t, true); drainColour(ss((t - T_FREEZE) / 0.5) * 0.9);
  const sh = FX.titleStamp(t, { t0: 49.15, text: 'WHAT IF…', sub: 'you could absorb any material you touch?', at: [W * 0.31, H * 0.34] });   /* round 1 (ch-c): off the giant's eyes, clear of the sole over Kirito */ void sh;
});
// ---- c01_s023 (51.01-53.04) VHS rewind: the chunk runs backwards; then "ELEVEN YEARS EARLIER" over a brass door handle shining in the morning sun
shot(51.01, 53.04, 's023', (k, t) => {
  if (k < 1.0) { const back = 49.0 - Math.pow(k / 1.0, 1.15) * 48.6; const S = SHOTS.find(s => back >= s.t0 && back < s.t1 && s.id !== 's023' && s.id !== 's022') || SHOTS[0]; S.fn(back - S.t0, back, S); FX.rewind(t, { t0: 51.01, dur: 1.0, from: 49, speed: 48.6 });   /* round 1 (ch-c): the counter runs back 0:00:49 -> 0:00:00 with the picture */ return; }
  setLook('home'); show('home'); HOMES.live(t);
  look(V3(0.36 + (k - 1) * 0.02, 0.42 - (k - 1) * 0.05, 1.08), V3(0.29, 0.05, 1.04), 42);
  out3d(); HOMES.overlay(t); HOMES.grade(26);
  FX.timeCard(t, { t0: 52.01, text: 'ELEVEN YEARS EARLIER', dur: 0.85 });
});

// ================================================================ giant details: lava drips from the fists, the landing foot (bubbles, cracks, steam)
function giantGlow(J, k = 1) { const c = J.neck.clone().lerp(J.hip, 0.4), [x, y, z] = FX.project(c); if (z > 1) return; const d = cam.position.distanceTo(c), rad = Math.min(2600, 16 * 900 / d * 1.4);
  g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, rad, 0.32 * k, '255,96,34'); puff(x, y + rad * 0.2, rad * 0.45, 0.22 * k, '255,150,60'); g.restore(); }
function giantDrips(t, J) { const r = rng(3); FXG.drips.forEach((m, i) => { const sd = i % 2 ? 'L' : 'R', ph = (t * 0.7 + i * 0.137) % 1, base = J['wr' + sd]; m.position.copy(base).add(V3((r() - 0.5) * 1.5, (r() - 0.5) * 1.5, -ph * ph * (base.z - zr(base.y)))); m.scale.setScalar(0.16 * (1 - ph * 0.5)); m.visible = true; }); }
function footFx(kl, foot, t) {   // kl = time since the foot landed
  const on = kl > -0.02, r = rng(77), road = V3(foot.x, foot.y, zr(foot.y));
  FXG.crack.visible = on; FXG.crack.position.copy(road).add(V3(0, 0, 0.03)); FXG.crack.rotation.set(Math.atan(0.07), 0, 0); FXG.crM.opacity = on ? clamp(kl / 0.25, 0, 1) * (0.75 + 0.2 * Math.sin(t * 9)) : 0; FXG.crack.scale.setScalar(0.5 + clamp(kl / 0.4, 0, 1) * 0.6);
  FXG.bub.forEach((b, i) => { const a = r() * 6.283, d = 2.2 + r() * 2.8, ph = ((kl * (0.6 + r() * 0.9) + r()) % 1), grow = on ? clamp(kl / 0.3, 0, 1) : 0; const s = (0.06 + r() * 0.16) * Math.sin(Math.PI * ph) * grow;
    b.position.copy(road).add(V3(Math.cos(a) * d, Math.sin(a) * d, 0.02 + Math.sin(a) * d * 0.07)); b.scale.setScalar(Math.max(s, 0.001)); b.visible = on && s > 0.01; });
  FXG.steam.forEach((sp, i) => { const a = r() * 6.283, d = 1.5 + r() * 3.5, ph = ((kl * (0.25 + r() * 0.3) + r()) % 1); sp.position.copy(road).add(V3(Math.cos(a) * d, Math.sin(a) * d, 0.3 + ph * 5)); sp.scale.setScalar(1 + ph * 3.5);
    sp.material.opacity = on ? 0.2 * Math.sin(Math.PI * ph) * clamp(kl / 0.2, 0, 1) : 0; sp.visible = on; });
}

// ================================================================ frame
let lastId = '';
// motion QA (lead rule): node render3d.mjs c01 --stills /tmp/qa -77 prints CK.qa for every cast character in every shot it is visible in
let QA_RUN = false;
function runQA(fps = 10) { const CAST = [VEY, LIL, LIM, ...FOLK].filter(Boolean), list = [];
  QA_RUN = true; for (const S of SHOTS) { renderFrame(S.t0 + 0.02); for (const ch of CAST) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, S.t0 + 0.02, S.t1 - 0.02]); }
  const r = CK.qa(list, 0, 0, t => renderFrame(t), fps); QA_RUN = false; return r; }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  KC.marks.showCovered = false;
  t = clamp(t, 0, DUR - 1e-4);
  cache.clear(); for (const c of [G1, VEY, LIL, LIM, ...FOLK]) c._c.clear();
  story = tt => tt; bagSurface = (t2, h) => h.clone(); SPREAD.uRadius.value = 0; adultScale(KC);
  const S = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  S.fn(t - S.t0, t, S); lastId = S.id;
}
const _ids = SHOTS.map(s => `${s.id} ${s.t0}-${s.t1}`); console.log('c01 shots', SHOTS.length, JSON.stringify(_ids));
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
