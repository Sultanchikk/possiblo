// bx-cast: the shared verbs on the cast, in a forge stand-in (the real forge set is bx-sets' job): hammer, pump_bellows, quench, catch_wrist,
// hold_hands + count, stagger, climb. One shot per verb; the 16 s clip cuts between them.
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const { P0, PK, CURL } = CK;
scene.background = hex('#0a0606'); scene.fog = new THREE.FogExp2(hex('#140a08'), 0.045);
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}   // no head band in absorb_touch (user, 2026-12-11; core flag reaches main with the lead's push)
const DUR3 = 16.6;
const SH = [[0, 'hammer'], [3.4, 'bellows'], [5.6, 'quench'], [7.8, 'catch'], [9.9, 'hands'], [12.6, 'stagger'], [14.4, 'climb']];
const shotAt = t => { let i = 0; while (i + 1 < SH.length && SH[i + 1][0] <= t) i++; return SH[i][1]; };

// ---------------------------------------------------------------- stand-in props (anvil, stump, bellows, barrel, climbing wall)
const ANV = V3(0, 0, 0), ANV_TOP = 0.8, BEL = V3(0.2, 3.2, 0), BAR = V3(2.1, -0.4, 0), WALL = V3(6.0, -2.2, 0);
let FIRE_L, STEAM = [], SPARKS = [];
function buildSet() {
  const r = rng(11);
  const stone = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#5a4a42'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 60; c.fillStyle = `hsl(${15 + r() * 15},${10 + r() * 10}%,${22 + r() * 16}%)`; c.beginPath(); c.ellipse(x, y, rr, rr * (0.6 + r() * 0.3), r() * 3, 0, 7); c.fill(); c.strokeStyle = 'rgba(10,6,4,.7)'; c.lineWidth = 4; c.stroke(); }
    for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.2})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(5, 5);
  plane(30, 30, tmat(stone, '#2a1a12', { mid: '#4a3428' }), V3(3, 0, 0), V3(0, 0, 1));
  const wallT = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#3a2a22'; c.fillRect(0, 0, w, h); for (let row = 0; row < 10; row++) for (let k = -1; k < 12; k++) { const x = k * 96 + (row % 2) * 48, y = row * 52; c.fillStyle = `hsl(${18 + r() * 10},${14 + r() * 10}%,${20 + r() * 14}%)`; c.beginPath(); c.roundRect(x + 4, y + 4, 88, 44, 10); c.fill(); }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h * 0.6; const gg = c.createRadialGradient(x, y, 0, x, y, 60 + r() * 120); gg.addColorStop(0, 'rgba(0,0,0,.5)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
  wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(3, 1);
  plane(30, 8, tmat(wallT, '#1a100c', { mid: '#2e2018' }), V3(3, 5.5, 4), V3(0, -1, 0));
  plane(30, 8, tmat(wallT, '#1a100c', { mid: '#2e2018' }), V3(-3.2, 0, 4), V3(1, 0, 0));
  // anvil on an oak stump: waisted body, flat face with the hardy hole, a horn, chipped edges
  const STEEL = CK.toonT('#5a5e66', '#16181c', { map: CK.TX.steel, ts: 5, rim: '#ffb070', rimAmt: 0.9, mid: '#34383e', spec: 0.5, specCol: '#ffd8b0' });
  const bark = CK.toonT('#6a4a30', '#24140a', { map: CK.TX.leather, ts: 4, rim: '#ffb070', mid: '#4a3020' });
  cyl(0.3, 0.5, bark, [ANV.x, ANV.y, 0.25], 0.01, 20);
  box(0.36, 0.26, 0.1, STEEL, [ANV.x, ANV.y, 0.55], 0.008); box(0.2, 0.16, 0.12, STEEL, [ANV.x, ANV.y, 0.66], 0.008);
  box(0.5, 0.16, 0.08, STEEL, [ANV.x + 0.02, ANV.y, ANV_TOP - 0.04], 0.008);
  const horn = M(new THREE.ConeGeometry(0.065, 0.28, 16), STEEL, 0.008); horn.rotation.z = -Math.PI / 2; horn.position.set(ANV.x + 0.39, ANV.y, ANV_TOP - 0.05); horn.scale.set(1, 1, 0.75);
  box(0.025, 0.025, 0.005, flatM('#050505'), [ANV.x - 0.17, ANV.y, ANV_TOP + 0.001], 0);
  // bellows: two boards, pleated leather, a nozzle into the hearth, and a lever on a post with a chain
  const WOOD = CK.toonT('#8a6040', '#2e1a0c', { map: CK.TX.leather, ts: 7, rim: '#ffb070', mid: '#5a3c24' });
  const LEA = CK.toonT('#6a4026', '#200e04', { map: CK.TX.apron, ts: 4, rim: '#ffb070', mid: '#4a2a16' });
  BELLOWS.top = box(1.1, 0.7, 0.05, WOOD, [BEL.x, BEL.y, 0.95], 0.008); box(1.1, 0.7, 0.05, WOOD, [BEL.x, BEL.y, 0.6], 0.008);
  BELLOWS.leather = M(G2(ellipGeo(0.55, 0.36, 0.16, 24, 10, (x, y, z) => [x, y * (1 + 0.04 * Math.sin(z * 120)), z])), LEA, 0.008); BELLOWS.leather.position.set(BEL.x, BEL.y, 0.78);
  cyl(0.04, 0.6, STEEL, [BEL.x + 0.8, BEL.y, 0.78], 0.006).rotation.set(0, Math.PI / 2, 0);
  cyl(0.05, 1.3, WOOD, [BEL.x - 0.85, BEL.y, 0.65], 0.006);
  BELLOWS.lever = M(G2(capsuleGeo(1.62, 0.03, 0.025, 10, 3)), WOOD, 0.006);
  for (const [dx, dy] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]]) box(0.06, 0.06, 0.55, WOOD, [BEL.x + dx, BEL.y + dy, 0.3], 0.004);   // stand
  BELLOWS.chain = M(G2(capsuleGeo(0.3, 0.012, 0.012, 6, 2)), STEEL, 0.003); BELLOWS.chain.userData.L = 0.3;
  const pin = M(G2(capsuleGeo(0.16, 0.02, 0.02, 8, 2)), STEEL, 0.003); segPlace(pin, V3(BEL.x - 0.85, BEL.y - 0.08, 1.15), V3(BEL.x - 0.85, BEL.y + 0.08, 1.15));
  // hearth with the fire (glow + flicker light)
  box(1.0, 0.9, 0.8, CK.toonT('#6a5048', '#1e1410', { map: CK.TX.concrete, ts: 2, mid: '#3e2e28' }), [BEL.x + 1.65, BEL.y - 0.1, 0.4], 0.01);
  for (let i = 0; i < 26; i++) { const m = M(CK.lumpGeo(0.07 + r() * 0.05, 0.06 + r() * 0.05, 0.04, 100 + i, 0.3, 10, 7), CK.toonT('#2a2220', '#0a0606', { emap: CK.TX.cracks, ecol: '#ff8a30', eAmt: 0.6 + r() * 0.6, ts: 6 }), 0.004);
    m.position.set(BEL.x + 1.45 + r() * 0.45, BEL.y - 0.4 + r() * 0.6, 0.83); FIRE.push(m); }
  FIRE_L = new THREE.PointLight(hex('#ff7a2a'), 14, 9, 1.4); FIRE_L.position.set(BEL.x + 1.6, BEL.y - 0.3, 1.3); scene.add(FIRE_L);
  // water barrel: staves, two iron hoops, dark water with a mirror
  const STV = texCanvas(512, 256, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = `hsl(28,${30 + r() * 15}%,${26 + r() * 12}%)`; c.fillRect(i * 32, 0, 32, h); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 10; k++) { c.fillStyle = `rgba(0,0,0,${r() * 0.2})`; c.fillRect(i * 32 + r() * 30, r() * h, 1, 20 + r() * 40); } } });
  const bg = new THREE.CylinderGeometry(0.36, 0.33, 0.85, 32, 1, true); bg.rotateX(Math.PI / 2);
  const bm = toon('#ffffff', '#3a2414', { map: STV, rimAmt: 0.4, rim: '#ffb070' }); bm.side = THREE.DoubleSide; const brl = M(bg, bm, 0.008); brl.position.set(BAR.x, BAR.y, 0.425);
  for (const z of [0.18, 0.7]) { const hg = new THREE.TorusGeometry(0.352 - z * 0.02, 0.012, 6, 40); const h = M(hg, STEEL, 0.003); h.position.set(BAR.x, BAR.y, z); }
  const wat = new THREE.Mesh(new THREE.CircleGeometry(0.33, 32), new THREE.MeshBasicMaterial({ color: hex('#0a1216') })); wat.position.set(BAR.x, BAR.y, 0.75); scene.add(wat);
  for (const [rr, o] of [[0.31, 0.35], [0.2, 0.18]]) { const ring = new THREE.Mesh(new THREE.RingGeometry(rr - 0.012, rr, 40, 1, 0.4, 2.2), new THREE.MeshBasicMaterial({ color: hex('#ffb070'), transparent: true, opacity: o })); ring.position.set(BAR.x, BAR.y, 0.752); scene.add(ring); }
  // climbing wall: big stacked stones with holds
  for (let i = 0; i < 40; i++) { const m = M(CK.lumpGeo(0.35 + r() * 0.25, 0.3 + r() * 0.2, 0.3 + r() * 0.2, 300 + i, 0.25, 14, 10), CK.toonT('#6a6260', '#1e1a18', { map: CK.TX.concrete, ts: 2, mid: '#423c3a', rim: '#9ab8ff' }), 0.008);
    m.position.set(WALL.x + 0.25 + r() * 0.3, WALL.y - 1.4 + (i % 7) * 0.48, 0.25 + Math.floor(i / 7) * 0.52); }
}
const G2 = vf => geo(...vf);
const BELLOWS = {}, FIRE = [];
function lighting() {
  const key = new THREE.SpotLight(hex('#ffb070'), 30, 14, 0.9, 0.6, 1.3); key.position.set(1.6, 2.5, 2.6); key.target.position.set(0, 0, 0.8); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
  const win = new THREE.SpotLight(hex('#8aa8e8'), 22, 20, 0.5, 0.6, 1.2); win.position.set(-2.8, -4, 4.5); win.target.position.set(1, 0, 0.8); scene.add(win, win.target);
  const back = new THREE.SpotLight(hex('#ff8a50'), 18, 12, 0.7, 0.6, 1.2); back.position.set(-1.5, 3, 2.4); back.target.position.set(0, 0, 1); scene.add(back, back.target);
  const wl = new THREE.SpotLight(hex('#9ab8ff'), 26, 12, 0.6, 0.6, 1.2); wl.position.set(3.5, -5, 3.5); wl.target.position.set(WALL.x, WALL.y, 1.4); scene.add(wl, wl.target);
  const hl = new THREE.SpotLight(hex('#ffc890'), 24, 12, 0.6, 0.6, 1.2); hl.position.set(2.5, -2.5, 3.4); hl.target.position.set(4.0, 2.0, 1.2); scene.add(hl, hl.target);
}

// ---------------------------------------------------------------- cast and verbs
const BRAM0 = P0({ lean: 0.14, hp: -0.1, hz: 0.76, LF: [0.08, 0.13], RF: [-0.14, -0.14] });
// A: hammer at the anvil (blows), then watches Kirito, then catches his wrist with the scarred left hand
const BLOWS = [0.85, 1.55, 2.25, 2.95];
const tongsHold = PK(BRAM0, { LH: [0.24, 0.2, 0.9], LHc: CURL.grip, LHa: -0.12, poleL: [-0.5, 1, -0.3] });
const BAR_ON = V3(ANV.x - 0.02, ANV.y + 0.01, ANV_TOP + 0.018);   // where the tongs' hot bar lies on the anvil face
const freeL = { LH: [0.06, 0.22, 0.7], LHc: CURL.relax };
const bramA = CK.person('bram', { id: 'A', home: [V3(ANV.x - 0.68, ANV.y - 0.02, 0), 0.0],
  keys: CK.hammerKeys(tongsHold, BLOWS, { up: [-0.04, -0.38, 1.56] }).concat([[3.8, PK(tongsHold, { RH: [0.3, -0.2, 0.95], RHc: CURL.grip })], [7.79, PK(tongsHold, { RH: [0.3, -0.2, 0.95], RHc: CURL.grip })],
    [7.8, PK(BRAM0, Object.assign({ RH: [0.3, -0.22, 0.95], RHc: CURL.grip, RHa: 0.1 }, freeL)), 'snap'], [8.2, PK(BRAM0, Object.assign({ RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: 0.2 }, freeL))],
    [8.45, PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: -0.35, twist: -0.3, lean: 0.3, hx: 0.38, LF: [0.56, 0.14], RF: [-0.04, -0.15], LH: [0.45, 0.0, 0.9], LHc: CURL.open, LHr: 1.2 }), 'out'],
    [8.52, PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: -0.35, twist: -0.32, lean: 0.32, hx: 0.38, LF: [0.56, 0.14], RF: [-0.04, -0.15], LH: [0.45, 0.0, 0.9], LHc: CURL.grip, LHr: 1.2 }), 'snap'],
    [9.9, PK(BRAM0, { RH: [0.3, -0.22, 0.95], RHc: CURL.grip, hyw: -0.3, twist: -0.36, lean: 0.12, hx: 0.38, LF: [0.56, 0.14], RF: [-0.04, -0.15], LH: [0.45, 0.0, 0.9], LHc: CURL.grip, LHr: 1.2 })]]),
  face: [[[0, 'normal, level, grim'], [8.2, 'normal, frown, dash', 0.1]], [0.5, 2.0, 4.1, 7.9], [[8.15, 0.6, -0.3]]] });
const HAM = CK.hammerProp(), TONGS = CK.tongsProp(); bramA.held.R = HAM; bramA.held.L = TONGS; bramA.grip = { R: true, L: true }; HAM.userData.gz = 0.035; TONGS.userData.gz = 0.035;
// Kirito reaches for the hot bar with his right hand; Bram's left snaps onto his wrist
HOME.K = [V3(0.62, -0.62, 0), 2.3];
const KST = P({ twist: 0, lean: 0.04, hz: 0.8, hp: 0, LF: [0.02, 0.12], RF: [-0.04, -0.12], LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], idle: 1, poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] });
const KREACH = add(KST, { lean: 0.3, RH: [0.66, -0.1, 0.96], hp: 0.2, LF: [0.14, 0.12], poleR: [-0.3, -1, -0.3] });
KEYS = { K: [[0, KST], [7.95, KST], [8.5, KREACH, 'io'], [8.55, add(KREACH, { RH: [0.63, -0.1, 0.97] }), 'snap'], [9.2, add(KREACH, { lean: 0.12, hx: -0.05, RH: [0.6, -0.1, 0.98], hp: 0.0 }), 'out']] };
K_FACE = [[[0, 'calm'], [8.52, 'shock', 0.05]], [8.0], [[8.53, -0.7, 0.1]]];
const kArm = t => { const J = rig('K', story(t)); const d = J.wrR.clone().sub(J.elR).normalize(); return [J.wrR.clone().addScaledVector(d, -0.1), d]; };
CK.hold(bramA, 'L', (t) => { const w = clamp((t - 8.45) / 0.07, 0, 1); if (w <= 0) return [V3(), 0]; return [kArm(t)[0].add(V3(-0.04, 0, 0.05)), w]; });
bramA.gripDir = { L: (t) => t >= 8.5 ? kArm(t)[1] : null };

// B: pump the bellows lever (both hands on the lever end, the lever pivots on the post)
const LEV = { pivot: V3(BEL.x - 0.85, BEL.y, 1.15), len: 1.2 };
const levA = t => -0.3 + 0.2 * Math.sin((t - 3.4) * Math.PI * 2 / 1.0 + Math.PI / 2);   // lever angle (rad), one pump per second
const levEnd = (t, k = 1) => LEV.pivot.clone().add(V3(-Math.cos(levA(t)) * LEV.len * k, 0, Math.sin(levA(t)) * LEV.len * k));
const bramB = CK.person('bram', { id: 'B', home: [V3(BEL.x - 2.32, BEL.y - 0.2, 0), 0.0],
  keys: t => PK(BRAM0, { hz: 0.73 + 0.06 * Math.sin((t - 3.4) * Math.PI * 2), lean: 0.24 - 0.1 * Math.sin((t - 3.4) * Math.PI * 2), hp: 0.1 - 0.08 * Math.sin((t - 3.4) * Math.PI * 2), LHc: CURL.grip, RHc: CURL.grip, LF: [0.12, 0.14], RF: [-0.2, -0.12] }),
  face: [[[0, 'normal, frown, grim']], [4.2, 5.1], [[3.9, 0.4, -0.2]]] });
const levDir = t => LEV.pivot.clone().sub(levEnd(t)).normalize();
bramB.gripDir = { L: levDir, R: levDir };

// C: quench: hot bar from the anvil into the barrel, plunge, steam
const bramC = CK.person('bram', { id: 'C', home: [V3(BAR.x - 0.75, BAR.y + 0.35, 0), -0.35],
  keys: [[5.6, PK(BRAM0, { RH: [0.45, -0.1, 1.15], RHc: CURL.grip, RHa: -0.6, LH: [0.3, 0.1, 1.05], LHc: CURL.grip, LHr: 0.4, lean: 0.12 })],
    [6.3, PK(BRAM0, { RH: [0.52, -0.05, 1.25], RHc: CURL.grip, RHa: -0.6, LH: [0.38, 0.12, 1.12], LHc: CURL.grip, LHr: 0.4, lean: 0.16, hp: 0.12 }), 'io'],
    [6.55, PK(BRAM0, { RH: [0.62, -0.08, 1.05], RHc: CURL.grip, RHa: -0.6, LH: [0.46, 0.1, 0.94], LHc: CURL.grip, LHr: 0.4, lean: 0.34, hz: 0.7, hp: 0.3 }), 'in'],
    [6.62, PK(BRAM0, { RH: [0.62, -0.08, 1.04], RHc: CURL.grip, RHa: -0.75, LH: [0.48, 0.1, 0.95], LHc: CURL.grip, LHr: 0.4, lean: 0.34, hz: 0.7, hp: 0.32 }), 'snap'],
    [7.8, PK(BRAM0, { RH: [0.62, -0.08, 1.06], RHc: CURL.grip, RHa: -0.75, LH: [0.48, 0.1, 0.97], LHc: CURL.grip, LHr: 0.4, lean: 0.32, hz: 0.71, hp: 0.25 })]],
  face: [[[0, 'normal, level, dash']], [6.0, 7.3], []] });
const TONGS2 = CK.tongsProp(); bramC.held.R = TONGS2; bramC.grip = { R: true }; TONGS2.userData.gz = 0.035;
let STEAM_AT = null;

// D: hold hands + count: Lilia (right glove off) holds Kirito's left hand; her gloved left hand counts 1, 2, 3
const LIL = CK.person('lilia14', { home: [V3(4.84, 1.62, 0), -Math.PI / 2 + 0.12], bare: ['R'],
  keys: CK.countKeys(P0({ RHc: [0.5, 0.62, 0.66, 0.7, 0.74] }), 'L', [10.6, 11.25, 11.9], { down: 12.5 }),
  face: [[[0, 'normal, level, dash'], [10.55, 'normal, level, smile', 0.15], [11.95, 'happy, level, smile', 0.2]], [10.2, 11.5], [[10.3, 0.5, -0.4], [11.95, -0.6, 0]]] });
// Kirito for this shot stands at Lilia's right, his left hand down to hers
const K_HANDS = { home: [V3(4.2, 1.6, 0), -Math.PI / 2 - 0.12], keys: [[9.9, add(KST, { LH: [0.1, 0.33, 0.74], poleL: [-0.3, 0.6, -1] })], [16, add(KST, { LH: [0.1, 0.33, 0.74], poleL: [-0.3, 0.6, -1] })]] };
const kHand = t => { const J = rig('K', story(t)); const d = J.wrL.clone().sub(J.elL).normalize(); return J.wrL.clone().addScaledVector(d, 0.055); };
CK.hold(LIL, 'R', t => [kHand(t).add(V3(0.1, 0, 0.06)), 1]); LIL.gripDir = { R: () => V3(0, -1, -0.5).normalize() };

// E: stagger: a townsman is shoved (from the front) and stumbles back three steps, arms flung, catches himself
const TF = CK.townsfolk(4, { umbrella: false, female: false, col: 2, home: [V3(4.6, -2.0, 0), -0.35] });
const PUSH = CK.townsfolk(12, { umbrella: false, female: false, col: 3, home: [V3(4.6 + 0.78 * Math.cos(-0.35), -2.0 + 0.78 * Math.sin(-0.35), 0), Math.PI - 0.35] });
{ const B0 = P0({ lean: 0.08 }); PUSH.keys = [[0, B0], [12.62, PK(B0, { LH: [0.18, 0.2, 1.12], RH: [0.18, -0.2, 1.12], LHc: CURL.open, RHc: CURL.open, LHr: 1.5, RHr: 1.5, lean: -0.02, hx: -0.06 })],
  [12.95, PK(B0, { LH: [0.48, 0.17, 1.12], RH: [0.48, -0.17, 1.12], LHc: CURL.open, RHc: CURL.open, LHr: 1.5, RHr: 1.5, lean: 0.26, hx: 0.08, LF: [0.25, 0.12] }), 'snap'],
  [13.6, PK(B0, { LH: [0.3, 0.22, 0.95], RH: [0.3, -0.22, 0.95], lean: 0.16, hx: 0.1, LF: [0.3, 0.12] }), 'out']];
  PUSH.face = [[[0, 'rage, frown, zigzag']], [13.8], []]; }
const ST0 = P0(), T0s = 12.95;
TF.keys = [[0, ST0], [T0s, ST0], [T0s + 0.07, PK(ST0, { lean: -0.32, hp: -0.35, hx: -0.05, LH: [-0.12, 0.4, 1.3], RH: [-0.08, -0.42, 1.25], LHc: CURL.open, RHc: CURL.open }), 'snap'],
  [T0s + 0.32, PK(ST0, { lean: -0.26, hp: -0.25, hx: -0.2, RF: [-0.36, -0.13], LH: [-0.05, 0.48, 1.42], RH: [-0.1, -0.46, 1.2], LHc: CURL.open, RHc: CURL.open }), 'out'],
  [T0s + 0.58, PK(ST0, { lean: -0.14, hp: -0.1, hx: -0.44, RF: [-0.36, -0.13], LF: [-0.6, 0.15], LH: [-0.05, 0.5, 1.3], RH: [0.25, -0.42, 1.35], LHc: CURL.open, RHc: CURL.wave, twist: 0.2 }), 'io'],
  [T0s + 0.86, PK(ST0, { lean: 0.12, hp: 0.12, hx: -0.66, hz: 0.72, RF: [-0.78, -0.12], LF: [-0.6, 0.15], LH: [0.18, 0.24, 1.02], RH: [0.14, -0.24, 1.02], twist: -0.1 }), 'io'],
  [T0s + 1.1, PK(ST0, { lean: 0.1, hp: 0.08, hx: -0.84, hz: 0.73, RF: [-0.78, -0.12], LF: [-0.98, 0.15], LH: [0.16, 0.25, 0.95], RH: [0.12, -0.25, 0.95] }), 'io'],
  [T0s + 1.5, PK(ST0, { lean: 0.06, hx: -0.88, hz: 0.77, RF: [-0.78, -0.12], LF: [-0.98, 0.15], LH: [0.05, 0.21, 0.74], RH: [0.05, -0.21, 0.74] }), 'out']];
TF.face = [[[0, 'normal, level, dash'], [T0s + 0.03, 'wide, raised, o', 0.05], [T0s + 1.0, 'normal, raised, dash', 0.3]], [13.0], []];

// F: climb: Lilia in the raincoat climbs the stone wall; holds alternate hand, foot, hand, foot
const CL = CK.person('lilia14_rain', { id: 'C', home: [V3(WALL.x - 0.4, WALL.y - 0.08, 0), 0], face: [[[0, 'normal, frown, grim']], [15.3], []] });
const HOLDS = { L: [], R: [] }, FH = { L: [], R: [] };
for (let i = 0; i < 6; i++) { HOLDS.L.push(V3(WALL.x - 0.1, WALL.y + 0.2, 1.32 + i * 0.34)); HOLDS.R.push(V3(WALL.x - 0.14, WALL.y - 0.34, 1.33 + i * 0.34)); FH.L.push(V3(WALL.x - 0.14, WALL.y + 0.04, 0.3 + i * 0.34)); FH.R.push(V3(WALL.x - 0.14, WALL.y - 0.22, 0.45 + i * 0.34)); }
const CT0 = 14.5, CTM = 0.42;
const HOLD_M = toon('#d8d0c4', '#6a6058', { rim: '#ffffff', rimAmt: 0.6 });
for (const arr of [HOLDS.L, HOLDS.R, FH.L, FH.R]) for (const p0 of arr) { const p = (arr === FH.L || arr === FH.R) ? p0.clone().add(V3(0, 0, -0.07)) : p0; const m = M(CK.lumpGeo(0.06, 0.07, 0.04, Math.round(p.z * 100 + p.y * 10), 0.3, 10, 7), HOLD_M, 0.004); m.position.copy(p).add(V3(0.035, 0, -0.045)); }   // a move every 0.42 s: R hand, L foot, L hand, R foot
const climbIdx = (t, limb) => { const ph = { RH: 0, LF: 1, LH: 2, RF: 3 }[limb], n = Math.max(0, (t - CT0) / CTM - ph); const k = Math.floor(n / 4), u = clamp((n - 4 * k) / 0.85, 0, 1); return [k, n < 0 ? 0 : u]; };
const limbAt = (arr, t, limb, away) => { const [k, u] = climbIdx(t, limb); const a = arr[Math.min(k, arr.length - 1)], b = arr[Math.min(k + 1, arr.length - 1)]; return a.clone().lerp(b, ss(u)).add(V3(-away * Math.sin(Math.PI * u), 0, 0)); };
CL.keys = t => { const rise = clamp((t - CT0) / (CTM * 4), 0, 3) * 0.34; return P0({ hz: 0.84 + rise, hx: 0.0, lean: 0.12, hp: 0.35, LHc: CURL.grip, RHc: CURL.grip, LHr: -0.4, RHr: -0.4, LH: [0.4, 0.2, 1.6], RH: [0.4, -0.2, 1.7], poleL: [-0.2, 1, -1], poleR: [-0.2, -1, -1] }); };
CK.hold(CL, 'L', t => [limbAt(HOLDS.L, t, 'LH', 0.12), 1]); CK.hold(CL, 'R', t => [limbAt(HOLDS.R, t, 'RH', 0.12), 1]);
CK.foot(CL, 'L', t => [limbAt(FH.L, t, 'LF', 0.1), 1]); CK.foot(CL, 'R', t => [limbAt(FH.R, t, 'RF', 0.1), 1]);

const CAST = [bramA, bramB, bramC, LIL, TF, PUSH, CL];
const SHOT_CAST = { hammer: [bramA], bellows: [bramB], quench: [bramC], catch: [bramA], hands: [LIL], stagger: [TF, PUSH], climb: [CL] };
const KIN = { catch: 1, hands: 1, hammer: 0 };
function setVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held) if (ch.held[k]) ch.held[k].visible = v; }

// ---------------------------------------------------------------- fx: sparks at each blow, steam at the plunge, fire flicker
function sparks(t) {
  for (const s of SPARKS) s.visible = false;
  let i = 0; const hit = BLOWS.findLast(b => t >= b); if (hit == null || t - hit > 0.5) return;
  const r = rng(Math.round(hit * 100)), k = t - hit, P0w = HAM.userData.hitPos || V3(ANV.x - 0.1, ANV.y, ANV_TOP + 0.03);
  for (let n = 0; n < 40; n++) { const a = r() * Math.PI * 2, sp = 1.5 + r() * 3.5, vz = 1 + r() * 2.5; let m = SPARKS[i++]; if (!m) { m = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 4), flatM('#ffd070', 2.2)); scene.add(m); SPARKS.push(m); }
    const v = V3(Math.cos(a) * sp, Math.sin(a) * sp, vz), p = P0w.clone().addScaledVector(v, k).add(V3(0, 0, -4.9 * k * k)); const vel = v.clone().add(V3(0, 0, -9.8 * k));
    m.position.copy(p); m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.clone().normalize()); m.scale.set(1, clamp(vel.length() * 0.02, 0.01, 0.08) * (1 - k * 1.8), 1); m.visible = k < 0.5 * (0.4 + r() * 0.6); }
}
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.9)'); gg.addColorStop(0.5, 'rgba(255,255,255,.35)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const STM = []; function steam(t) {
  const t0 = 6.62, k = t - t0; for (const s of STM) s.visible = false; if (k < 0) return; const r = rng(77);
  for (let n = 0; n < 30; n++) { let m = STM[n]; if (!m) { const mat = new THREE.SpriteMaterial({ map: PUFF, color: hex('#f0ece8'), transparent: true, opacity: 0.5, depthWrite: false }); m = new THREE.Sprite(mat); m.visible = false; scene.add(m); STM.push(m); }
    const d = r() * 0.5, kk = k - d; if (kk < 0) continue; const rr = 0.05 + kk * (0.25 + r() * 0.2); const S0 = STEAM_AT || V3(BAR.x, BAR.y, 0.75); m.position.set(S0.x + (r() - 0.5) * 0.12 * (1 + kk * 3) + kk * 0.08, S0.y + (r() - 0.5) * 0.12 * (1 + kk * 3), 0.78 + kk * (0.7 + r() * 0.6)); m.scale.setScalar(rr * 1.6);
    m.material.opacity = clamp(0.32 - kk * 0.22, 0, 0.32) * (1 - 0.6 * clamp(kk, 0, 1)); m.visible = true; }
}

// ---------------------------------------------------------------- cameras per shot
const CAMS = {
  hammer: t => [V3(0.85, -1.05, 1.32), V3(-0.55, 0.15, 1.05), 30],
  bellows: t => [V3(BEL.x - 0.9, BEL.y - 2.6, 1.35), V3(BEL.x - 1.25, BEL.y, 0.95), 28],
  quench: t => [V3(BAR.x + 1.3, BAR.y - 1.5, 1.2), V3(BAR.x - 0.25, BAR.y + 0.25, 0.95), 30],
  catch: t => t < 8.75 ? [V3(1.1, 1.6, 1.5), V3(-0.05, -0.25, 1.05), 28 + (t - 7.8) * 1.5] : [V3(0.75, 0.55, 1.3), V3(0.2, -0.2, 0.98), 42 + (t - 8.75) * 3],
  hands: t => t < 10.45 ? [V3(4.5, 0.85, 0.82), V3(4.52, 1.62, 0.76), 45] : [V3(4.8, 0.0, 1.35), V3(5.05, 1.6, 1.25), 38],
  stagger: t => [V3(3.6, -4.6, 1.5), V3(4.6, -2.1, 1.05), 28],
  climb: t => [V3(WALL.x - 3.6, WALL.y - 2.7, 1.3), V3(WALL.x - 0.3, WALL.y - 0.1, 1.45), 24],
};
function grade(seed) {
  bg2.filter = 'brightness(0.62) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.6; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
let KC;
function renderFrame(t) {
  cache.clear(); for (const c of CAST) c._c.clear();
  const sh = shotAt(t);
  setShot(t);
  const kv = !!KIN[sh]; for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = kv; if (kv) { poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
  for (const c of CAST) { const v = SHOT_CAST[sh].includes(c); setVis(c, v); if (v) CK.pose(c, t); }
  if (sh === 'hammer') { CK.fit(bramA, 'L', t, BAR_ON, () => TONGS.userData.tip());
    const tb = BLOWS.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a), w = ss(1 - Math.abs(t - tb) / 0.14), top = BAR_ON.clone().add(V3(0, 0, 0.02));
    if (w > 0) CK.fit(bramA, 'R', t, top, () => HAM.userData.face(), w); else { bramA.hoffV.R = V3(); bramA._c.clear(); CK.pose(bramA, t); } }
  if (sh === 'catch' && t >= 8.5) CK.fit(bramA, 'L', t, kArm(t)[0], CK.fistAt(bramA, 'L')); else if (bramA.hoffV && sh === 'catch') { bramA.hoffV.L = V3(); bramA._c.clear(); CK.pose(bramA, t); }
  if (sh === 'bellows') { CK.fit(bramB, 'L', t, levEnd(t, 0.97), CK.fistAt(bramB, 'L')); CK.fit(bramB, 'R', t, levEnd(t, 0.84), CK.fistAt(bramB, 'R')); }
  if (sh === 'hands') CK.fit(LIL, 'R', t, kHand(t).add(V3(0.05, -0.01, 0.06)), CK.palmAt(LIL, 'R'));
  // bellows lever + board, fire flicker
  { const a = LEV.pivot, b = levEnd(t), far = a.clone().add(a.clone().sub(b).multiplyScalar(0.35)); segPlace(BELLOWS.lever, b, far); const bz = far.z - 0.3, open = clamp((bz - 0.87) / 0.17, 0, 1); { const bot = V3(far.x, far.y, bz + 0.05); segPlace(BELLOWS.chain, far, bot); BELLOWS.chain.scale.z = far.distanceTo(bot) / 0.3; } BELLOWS.top.position.z = bz; BELLOWS.leather.scale.z = 0.75 + open * 0.55; BELLOWS.leather.position.z = 0.78 + open * 0.06;
    const pump = sh === 'bellows' ? 1 - open : 0.3; FIRE_L.intensity = 10 + 6 * pump + 2 * Math.sin(t * 23) + 1.5 * Math.sin(t * 37); for (const [i, m] of FIRE.entries()) m.material.userData.U.uEAmt.value = 0.6 + 0.5 * pump + 0.2 * Math.sin(t * 9 + i); }
  if (t >= 7.8) { bramA.held.L = null; bramA.grip.L = false; TONGS.position.set(ANV.x - 0.38, ANV.y + 0.05, ANV_TOP + 0.02); TONGS.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, -1.45)); TONGS.scale.setScalar(1); }
  else { bramA.held.L = TONGS; bramA.grip.L = true; }
  TONGS.userData.heat(sh === 'hammer' ? 0.85 - t * 0.04 : 0.9);
  TONGS2.userData.heat(t < 6.62 ? 1 : clamp(1 - (t - 6.62) * 3, 0, 1));
  if (sh === 'quench' && !STEAM_AT) { const keep = t; bramC._c.clear(); CK.pose(bramC, 6.64); STEAM_AT = TONGS2.userData.tip(); bramC._c.clear(); CK.pose(bramC, keep); }
  HAM.userData.hitPos = BAR_ON.clone().add(V3(0, 0, 0.03));
  sparks(sh === 'hammer' ? t : -9); steam(sh === 'quench' ? t : -9);
  look(...CAMS[sh](t));
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(Math.floor(t * 30) % 97 + 1);
}
const KEYS_K_CATCH = KEYS.K;
function setShot(t) { cache.clear(); if (shotAt(t) === 'hands') { HOME.K = K_HANDS.home; KEYS.K = K_HANDS.keys; } else { HOME.K = [V3(0.62, -0.62, 0), 2.3]; KEYS.K = KEYS_K_CATCH; } }
buildSet(); lighting(); KC = makeChar('K');
CK.qa([[bramA, 0, 3.4], [bramA, 7.8, 9.9], [bramB, 3.4, 5.6], [bramC, 5.6, 7.8], [LIL, 9.9, 12.6], [TF, 12.6, 14.4], [PUSH, 12.6, 14.4], [CL, 14.4, 16.6]], 0, 0, t => setShot(t));
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR3; window.READY = true;
