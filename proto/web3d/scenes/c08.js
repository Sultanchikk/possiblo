// c08 "Sky iron" (absorb_touch, ch-D): 3 a.m., Vey breaks into the forge; Bram's one ring of the hammer, Vey takes the anvil and turns iron, Bram's fist dents it,
// the window goes out. Morning whispers, the dent, Vey walks to the mountain afraid of skin. Dawn: Kirito finds the snapped hammer; Lilia's hand keeps him human.
// Shots and timing: film/absorb_touch/shots/c08.yml (scenes/chd/shots.js). Stills: node render3d.mjs c08 --stills dir t...; video: bash render_par.sh c08 out.mp4
DUR = 50.25;
//#include sets/forge.js
//#include sets/town.js
//#include lib/kmat.js
//#include scenes/chd/lips.js
//#include scenes/chd/shots.js
//#include scenes/chd/kit.js
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
chdInit(CK, FX);
//#include lib/kmarks.js
//#include scenes/chd/kirito.js
const { P0, PK, CURL } = CK;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;   // no strikes by Kirito here: the smear would read as a blade
const S8 = CHD_SHOTS.c08;
const at = (id, k = 0) => S8[id].t0 + k;

// ================================================================ places
const ANV = FORGE_ANVIL, ANV_TOP = 0.86, NAIL = FORGE_NAIL;
const B_HOME = [V3(0.3, 5.3, 0), Math.atan2(3.85 - 5.3, 1.1 - 0.3)];          // Bram in front of the hammer wall, facing Vey
const STOOL = V3(-0.7, 3.3, 0);
const V_POS = V3(1.15, 3.8, 0), V_YAW = Math.atan2(5.0 - 3.8, 0.35 - 1.15);     // Vey hunched in the room, facing the wall (the nail) and Bram
const HAM_FLOOR = V3(0.84, 4.97, 0.03);   /* under his reaching fist at T.grab, so the hand closes on it where it lies */                                            // where the hammer lies at dawn (handle snapped), near the wall
// town: Vey on the road at night; Kirito's walk at dawn
const ROAD_Y = 30;

// ================================================================ sets: forge and town share the origin, so each shot shows one of them
const SETS = { forge: [], town: [] };   // kept for extra lights the chunk adds per set
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); buildTown(); buildVolcano(); townLights();
const SETV = { cur: null, v: null };
function useSet(name, v) {   // one set per shot (sets/*.js root groups); the variant is set last (its fog/background win)
  if (SETV.cur !== name) { forgeShow(name === 'forge'); townShow(name === 'town'); for (const k in SETS) for (const o of SETS[k]) o.visible = k === name; SETV.cur = name; SETV.v = null; cam.far = name === 'town' ? 1400 : 200; cam.updateProjectionMatrix(); }
  if (SETV.v !== v) { if (name === 'forge') { forgeSetVariant(v); VAR.cur = v; } else townSetVariant(v); SETV.v = v; }
}
// forgeSetVariant hides/shows parts (ext, cellar); keep the town hidden while in the forge and vice versa (they are separate lists)

// the anvil: meshes of the set near the anvil (body, horn, tools on the heel) -> it can sink (Vey takes it) and be gone at dawn
const ANVIL_M = FORGE_ROOT.children.filter(o => o.isMesh && Math.hypot(o.position.x - ANV.x, o.position.y - ANV.y) < 0.5 && o.position.z > 0.45 && o.position.z < 1.0);
const ANVIL_Z = ANVIL_M.map(o => [o.position.z, o.scale.clone()]);
function anvil(k, gone) { ANVIL_M.forEach((o, i) => { o.visible = !gone && k < 0.98; o.scale.copy(ANVIL_Z[i][1]).multiplyScalar(1 - 0.55 * k); o.position.z = lerp(ANVIL_Z[i][0], 0.52, k); }); }

// ================================================================ props: the sky-iron hammer (held / on the floor, snapped), concrete slab, door planks, rope, crows
function skyHammer(snap) {
  const G = new THREE.Group(), inner = FORGE_LIVE.hammer.clone(true); inner.rotation.set(-Math.PI / 2, 0, 0); inner.position.set(0, 0.3, 0); G.add(inner); scene.add(G);
  if (snap) inner.position.y = 0.16;
  if (snap) { inner.children.forEach((c, i) => { if (i === 2) { c.scale.z = 0.3; } if (i === 3) c.visible = false; if (i > 3) c.visible = false; });
    const spl = M(new THREE.ConeGeometry(0.012, 0.06, 5), toon('#b08a5a', '#4a3018', { rim: '#ffe0b0' }), 0.003); scene.remove(spl); spl.position.set(0, -0.06, -0.2); spl.rotation.x = -Math.PI / 2; inner.add(spl); for (const [sx, sy, sl] of [[0.008, 0.004, 0.035], [-0.007, -0.005, 0.045]]) { const s2 = spl.clone(); s2.scale.y = sl / 0.06; s2.position.set(sx, -0.06 + sy, -0.19 - sl * 0.4); s2.rotation.set(-Math.PI / 2 + sx * 20, sy * 20, 0); inner.add(s2); } }
  G.userData.inner = inner; return G;
}
const SKY = skyHammer(false), SNAP = skyHammer(true);
const PIECE = new THREE.Group(); { const hm = M(geo(...capsuleGeo(0.19, 0.017, 0.017, 12, 3)), toon('#8a6a44', '#2e1e10', { mid: '#5a4228' }), 0.004); scene.remove(hm); PIECE.add(hm); scene.add(PIECE); }
const SLAB = M(new THREE.BoxGeometry(0.55, 0.32, 0.09), CK.CONC(), 0.008);
const PLANKS = Array.from({ length: 6 }, (_, i) => M(new THREE.BoxGeometry(0.06, 0.16, 0.9 + (i % 3) * 0.25), toon('#7a4a2a', '#2a1408', { rim: '#ffb070', mid: '#5a3420' }), 0.006));
const IRON = toon('#565c68', '#0e1014', { rim: '#d8e2ff', rimAmt: 1.0, mid: '#2c3038' });
// a dent in the iron forearm: a dark dished ellipse with 4 knuckle pits, glued to the forearm
const DENT = new THREE.Group(); {   // a shallow fist-shaped dent: soft concave shading (shadow under the upper lip, lit lower rim), four knuckle troughs, a film of rain water
  const tx = texCanvas(256, 320, (c, w, h) => { c.clearRect(0, 0, w, h);   /* a fist print: four overlapping knuckle pits in a row and the flat band of the fingers below them, no outline ring */
    const cx = w / 2, cy = h / 2, r = rng(17);
    for (let i = 0; i < 4; i++) { const kx = cx - w * 0.27 + i * w * 0.18 + (r() - 0.5) * 6, ky = cy - h * 0.12 + (i === 0 || i === 3 ? h * 0.025 : 0), kr = w * (0.12 + r() * 0.02);
      const kg = c.createRadialGradient(kx, ky - kr * 0.25, 2, kx, ky, kr); kg.addColorStop(0, 'rgba(4,4,8,.85)'); kg.addColorStop(0.7, 'rgba(10,10,16,.55)'); kg.addColorStop(1, 'rgba(10,10,16,0)'); c.fillStyle = kg; c.beginPath(); c.arc(kx, ky, kr, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(190,200,220,.2)'; c.lineWidth = 2; c.beginPath(); c.arc(kx, ky, kr * 0.8, 0.7, 2.4); c.stroke(); }   /* lit lower lip of each pit */
    const bg = c.createLinearGradient(0, cy, 0, cy + h * 0.2); bg.addColorStop(0, 'rgba(8,8,12,.5)'); bg.addColorStop(1, 'rgba(8,8,12,0)'); c.fillStyle = bg;
    c.beginPath(); c.moveTo(cx - w * 0.36, cy); c.quadraticCurveTo(cx, cy + h * 0.03, cx + w * 0.36, cy); c.lineTo(cx + w * 0.3, cy + h * 0.17); c.quadraticCurveTo(cx, cy + h * 0.22, cx - w * 0.3, cy + h * 0.17); c.closePath(); c.fill();
    for (let i = 0; i < 9; i++) { c.strokeStyle = 'rgba(20,20,26,.5)'; c.lineWidth = 2; const a = r() * 6.28, x0 = cx + (r() - 0.5) * w * 0.7, y0 = cy + (r() - 0.5) * h * 0.4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + Math.cos(a) * 18, y0 + Math.sin(a) * 18); c.stroke(); } });   /* hairline cracks */
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.18), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  pl.rotation.z = Math.PI / 2; DENT.add(pl); scene.add(DENT); }

const DAWNFILL = new THREE.DirectionalLight(hex('#9aa8c8'), 0.9); DAWNFILL.position.set(6, -2, 4); scene.add(DAWNFILL); SETS.forge.push(DAWNFILL);
const GHOSTMARK = (() => { const tx = texCanvas(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(235,215,190,.16)'; c.filter = 'blur(12px)'; c.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.16); c.fillRect(w * 0.43, h * 0.18, w * 0.14, h * 0.74); });
  const m = plane(0.26, 0.52, new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, color: hex('#c8b8a0') }), V3(FORGE_NAIL.x, FORGE_Y1 - 0.008, FORGE_NAIL.z - 0.24), V3(0, -1, 0)); FORGE_ROOT.add(m); return m; })();
// ================================================================ characters
setupKirito();
const LI = CK.person('lilia14', { home: [V3(0, 0, 0), 0], keys: [[0, P0()]], bare: [] }); castFaceSetup(LI);
const VY = CK.person('vey', { home: [V_POS, V_YAW], keys: [[0, P0()]] }); castFaceSetup(VY);
setupBram(); BR.held.R = SKY; BR.held.L = null; BR.grip = { R: true, L: false }; SKY.userData.gz = 0.03;
const FOLK = Array.from({ length: 7 }, (_, i) => { const f = CK.townsfolk(11 + i * 3, { umbrella: i % 3 === 0, home: [V3(0, 0, 0), 0] }); castFaceSetup(f); return f; });
const VEY_CONC = VY.all.filter(m => m.material === CK.MATS.conc);
const OLD_SKIN = toon('#2c2226', '#0c080a', { rim: '#ffb070', rimAmt: 0.35, mid: '#1a1214' });   /* Bram's old hands: warm ember rim, not Kirito's purple */
const OLD_BRAM_HANDS = { L: CK.makeHand([], OLD_SKIN, null, 0.006), R: CK.makeHand([], OLD_SKIN, null, 0.006) };
const OLD_ARMS = { L: M(geo(...capsuleGeo(0.34, 0.034, 0.03, 12, 3)), OLD_SKIN, 0.005), R: M(geo(...capsuleGeo(0.34, 0.034, 0.03, 12, 3)), OLD_SKIN, 0.005) }, OLD_CUFFS = { L: M(geo(...capsuleGeo(0.1, 0.042, 0.042, 12, 3)), toon('#c9b79a', '#6e5a40', { rim: '#ffcf9a' }), 0.005), R: M(geo(...capsuleGeo(0.1, 0.042, 0.042, 12, 3)), toon('#c9b79a', '#6e5a40', { rim: '#ffcf9a' }), 0.005) };; /* forearms and rolled plaid sleeves so the hands on the floor are not severed */ for (const H2 of Object.values(OLD_BRAM_HANDS)) for (const m of [H2.palm, ...H2.f.flat(), ...H2.th]) m.scale.setScalar(1.12);

// ================================================================ timing
const T = {
  burst: 0.75, crouch: 1.1, bramUp: 1.35,
  reach: at('s002a', 0.1), strike: at('s002b', 0.26), slab: at('s002b', 0.3),
  slap: at('s002c', 0.12), take: at('s002c', 0.5), punch: at('s002d', 0.3), swing: at('s002e', 0.1),
  kIn: at('s014', 0.5), kneel: at('s018a', 0.5), glOff: at('s018b', 0.05), grab: at('s018c', 0.2), lilia: at('s018d', 0.25),
};
// ---------------------------------------------------------------- Vey: enters crouched, straightens hunched under the ceiling, reaches for the nail, flinches, takes the anvil, is punched
const VB = P0({ lean: 0.5, hz: 0.62, hp: -0.35, LF: [0.18, 0.16], RF: [-0.2, -0.16], LH: [0.2, 0.25, 0.68], RH: [0.2, -0.25, 0.68] });
const vReach = PK(VB, { RH: [0.62, -0.05, 1.22], RHc: CURL.open, RHr: 1.2, hp: -0.55, twist: -0.2 });
const vKeys = [[0, PK(VB, { lean: 0.75, hz: 0.48, hp: -0.1 })], [T.crouch + 0.1, PK(VB, { lean: 0.75, hz: 0.48, hp: -0.1 })], [at('s002a') - 0.05, VB, 'io'], [T.reach + 0.35, vReach, 'out'],
  [T.strike, vReach], [T.strike + 0.07, PK(vReach, { RH: [0.48, -0.25, 1.05], hp: -0.3, twist: -0.05, RHc: CURL.fist }), 'snap'], [T.strike + 0.5, PK(vReach, { RH: [0.45, -0.28, 0.98], RHc: CURL.fist })],
  [T.slap - 0.12, PK(VB, { RH: [0.55, -0.35, 0.72], RHc: CURL.open, lean: 0.62, hz: 0.56 }), 'io'], [T.slap, PK(VB, { RH: [0.52, -0.3, 0.66], RHc: CURL.open, RHr: 1.4, lean: 0.66, hz: 0.55 }), 'snap'],
  [T.take + 0.5, PK(VB, { RH: [0.52, -0.3, 0.66], RHc: CURL.grip, RHr: 1.4, lean: 0.6, hz: 0.58, hp: -0.1 })],
  [T.punch - 0.25, PK(VB, { RH: [0.55, -0.12, 0.78], RHc: CURL.fist, lean: 0.55, hp: -0.4 }), 'io'], [T.punch, PK(VB, { RH: [0.57, -0.1, 0.8], RHc: CURL.fist, lean: 0.55, hp: -0.4 })],   /* the iron arm passes a head-width above Bram's head */
  [T.punch + 0.07, PK(VB, { RH: [0.36, -0.24, 0.95], RHc: CURL.fist, lean: 0.42, hp: -0.62, twist: 0.12 }), 'snap'], [T.punch + 0.5, PK(VB, { RH: [0.38, -0.26, 0.92], RHc: CURL.fist, lean: 0.44, hp: -0.5 })],
  [T.swing + 0.25, PK(VB, { RH: [0.6, 0.15, 0.85], RHc: CURL.fist, lean: 0.55, twist: 0.4 }), 'in'], [at('s003'), PK(VB, { RH: [0.1, -0.32, 0.62], RHc: CURL.fist, lean: 0.45 }), 'io'], [99, PK(VB, { RH: [0.1, -0.32, 0.62], RHc: CURL.fist, lean: 0.45 })]];
VY.keys = vKeys;
VY.home = t => t < at('s002a') ? [V3(3.6, 1.95, 0), Math.PI - 0.2] : [V_POS, V_YAW];
VY.s = t => t < T.take ? 1.95 : lerp(1.95, 2.12, ss((t - T.take) / 0.45));   // ~3.4 m, ~3.7 m once iron: he has to stoop under the beams
const V_FACE = [[[0, 'normal, level, dash'], [T.strike + 0.03, 'wide, raised, o', 0.04], [T.strike + 0.5, 'rage, frown, zigzag', 0.2], [T.take, 'normal, frown, dash', 0.3], [T.punch + 0.03, { open: 1.5, lid: 0, lidB: 0, tilt: 0, pup: 0.45, by: 0.135, bin: 0.012, bout: 0.004, arch: 0.02, mouth: 'o' }, 0.04],
  [T.punch + 0.45, 'normal, sad, dash', 0.3], [at('s009'), 'normal, sad, sad'], [at('s013', 1.2), 'normal, sad, sad'], [at('s013', 2.2), 'normal, sad, dash', 0.4]],
  [1.9, at('s003', 1.0), at('s010', 1.0), at('s013', 0.8), at('s013', 3.0)], [[0, 0.3, -0.2], [T.reach - 0.1, -0.2, 0.6], [T.strike, 0.4, -0.3], [T.slap - 0.15, 0.3, -0.7], [T.punch, 0.2, -0.4], [at('s013', 0.9), -0.7, 0], [at('s013', 2.0), 0.3, 0.3]]];
// ---------------------------------------------------------------- Bram: dozing on the stool, up, the hammer off the nail (time-compressed), guard, the strike, the punch, down
const BSIT = P0({ hz: 0.52, lean: 0.32, hp: 0.35, LF: [0.42, 0.14], RF: [0.4, -0.14], LH: [0.4, 0.17, 0.84], RH: [0.4, -0.17, 0.84], LHc: CURL.relax, RHc: CURL.relax });
const BGRD = P0({ lean: 0.08, hp: -0.1, LF: [0.12, 0.16], RF: [-0.18, -0.15], RH: [0.3, -0.18, 1.1], RHc: CURL.grip, RHa: 1.2, LH: [0.28, 0.14, 1.0], LHc: CURL.relax, LHr: 0.6 });
const BUP = PK(BGRD, { RH: [0.05, -0.32, 1.6], RHa: 2.5, twist: -0.25, lean: 0.0, hp: -0.25 });
const BHIT = PK(BGRD, { RH: [0.5, -0.05, 1.3], RHa: 0.4, twist: 0.2, lean: 0.3, hp: -0.15, hx: 0.38, LF: [0.56, 0.16], RF: [-0.02, -0.15] });
const BPUN0 = PK(BGRD, { LH: [0.15, 0.25, 0.95], LHc: CURL.grip, RH: [0.0, -0.25, 1.05], RHc: CURL.fist, RHa: 0, twist: -0.3, lean: 0.05, hp: -0.2 });
const BPUN = PK(BPUN0, { RH: [0.6, -0.02, 1.2], twist: 0.35, lean: 0.3, hx: 0.3, LF: [0.48, 0.16], RF: [-0.02, -0.15], hp: -0.2 });
BR.keys = [[0, BSIT], [T.burst, BSIT], [T.burst + 0.1, PK(BSIT, { hp: -0.25, lean: 0.15 }), 'snap'], [T.bramUp + 0.6, PK(BSIT, { hz: 0.72, lean: 0.12, hp: -0.2, LF: [0.25, 0.14], RF: [0.05, -0.14] }), 'io'],
  [at('s002a') - 0.01, BGRD], [T.strike - 0.25, BUP, 'out'], [T.strike - 0.07, PK(BUP, { RH: [0.0, -0.32, 1.66], RHa: 2.7 }), 'io'], [T.strike, BHIT, 'snap'], [T.strike + 0.45, PK(BHIT, { RH: [0.48, -0.06, 1.25], RHa: 0.35 })],
  [T.punch - 0.32, BPUN0, 'io'], [T.punch - 0.06, PK(BPUN0, { RH: [-0.05, -0.28, 1.08], twist: -0.4 }), 'io'], [T.punch, BPUN, 'snap'], [T.punch + 0.5, PK(BPUN, { RH: [0.56, -0.04, 1.28] })],
  [T.swing, PK(BPUN, { RH: [0.4, -0.12, 1.2], twist: 0.1, lean: 0.12, hx: 0.0 }), 'io'], [99, PK(BPUN, { RH: [0.4, -0.12, 1.2], twist: 0.1, lean: 0.12, hx: 0.0 })]];
BR.home = t => t < at('s002a') ? [STOOL, -0.35] : B_HOME;
BR.held.R = SKY; BR.held.L = null;
const B_FACE = [[[0, 'closed, level, dash'], [T.burst + 0.05, 'normal, raised, dash', 0.05], [T.bramUp, 'normal, level, dash', 0.3], [at('s002a'), 'normal, level, dash'], [T.strike - 0.2, 'rage, frown, zigzag', 0.05],
  [T.strike + 0.3, 'normal, frown, dash', 0.2], [T.punch - 0.2, 'rage, frown, zigzag', 0.05], [T.punch + 0.4, 'normal, frown, dash', 0.3], [at('s007'), 'normal, frown, dash']],
  [at('s002a', 0.5), at('s007', 1.4)], [[0, 0, -0.5], [T.burst + 0.06, 0.6, 0.1], [at('s002a'), 0.5, 0.4], [T.strike, 0.5, 0.2], [at('s007'), 0.2, -0.6]]];
// ---------------------------------------------------------------- Kirito at dawn: through the door, looks round, kneels, gloves off, the hammer; Lilia beside him
const KST = P({ twist: 0, lean: 0.05, hz: 0.8, hp: 0, LF: [0.04, 0.13], RF: [-0.05, -0.13], LH: [0.04, 0.22, 0.73], RH: [0.04, -0.22, 0.73], cL: 0.55, cR: 0.55, idle: 1, poleL: [-0.3, 0.4, -1], poleR: [-0.3, -0.4, -1] });
const K_DOOR = V3(3.55, 1.85, 0), K_KNEEL = V3(HAM_FLOOR.x + 0.62, HAM_FLOOR.y - 0.18, 0), K_KNEEL_YAW = Math.atan2(HAM_FLOOR.y - K_KNEEL.y, HAM_FLOOR.x - K_KNEEL.x);
const KNEEL = add(KST, { hz: 0.42, lean: 0.25, hp: 0.35, LF: [0.32, 0.13], RF: [-0.42, -0.13], RFz: 0.0, LH: [0.3, 0.22, 0.5], RH: [0.3, -0.22, 0.5], cL: 0.4, cR: 0.4, poleL: [-0.3, 0.4, -1], poleR: [-0.3, -0.4, -1] });
const kDawn = [[0, add(KST, { hx: -0.7, LF: [-0.7, 0.13], RF: [-0.75, -0.13], lean: 0.22, hz: 0.78, LH: [0.5, 0.3, 1.2], cL: 0.2 })], [at('s014', 0.5), add(KST, { hx: -0.35, LF: [-0.2, 0.13], RF: [-0.75, -0.13], lean: 0.2, hz: 0.8, LH: [0.45, 0.3, 1.15], cL: 0.2 }), 'io'], [at('s014', 1.0), add(KST, { lean: 0.12, hz: 0.79, hp: 0.1 }), 'io'],
  [at('s015', 0.2), add(KST, { hyw: 0.6, hp: 0.05 }), 'io'], [at('s015', 0.8), add(KST, { hyw: -0.55, hp: -0.05 }), 'io'], [at('s015', 1.3), add(KST, { hyw: 0.0, hp: 0.05 }), 'io'], [at('s018a') - 0.01, add(KST, {})]];
const KH = { glOff: add(KNEEL, { LH: [0.38, 0.06, 0.62], RH: [0.4, -0.05, 0.64], cL: 0.3, cR: 0.3, prL: 0.3, prR: 0.3, hp: 0.5 }), grab: add(KNEEL, { RH: [0.48, -0.06, 0.12], cR: 0.85, prR: 1.0, LH: [0.4, 0.24, 0.66], cL: 0.35, prL: 0.6, lean: 0.45, hz: 0.38, hp: 0.6 }) };
const kKneel = [[at('s018a'), add(KST, { hx: -0.6, LF: [-0.5, 0.13], RF: [-0.7, -0.13], lean: 0.12 })],   /* feet under the hips as he walks in (no backward lean) */ [T.kneel, add(KST, { hx: -0.05, lean: 0.12 }), 'io'], [T.kneel + 0.4, KNEEL, 'io'], [T.glOff - 0.05, KNEEL], [T.glOff + 0.1, KH.glOff, 'io'], [T.glOff + 0.6, KH.glOff],
  [T.grab - 0.25, KH.grab, 'io'], [T.lilia + 0.6, KH.grab], [at('s018e', 0.5), add(KNEEL, { RH: [0.22, 0.0, 0.92], cR: 0.9, prR: 0.3, LH: [0.3, 0.2, 0.62], cL: 0.5, lean: 0.1, hp: 0.45, hz: 0.42, poleR: [-0.4, -1, -0.6] }), 'io'],
  [99, add(KNEEL, { RH: [0.22, 0.0, 0.92], cR: 0.9, prR: 0.3, LH: [0.3, 0.2, 0.62], cL: 0.5, lean: 0.1, hp: 0.45, hz: 0.42, poleR: [-0.4, -1, -0.6] })]];
CHD.kTalk = [];
CHD.kFace = [[[0, 'normal, raised, o'], [at('s014', 1.2), 'normal, raised, dash', 0.3], [at('s015', 1.3), 'normal, sad, dash', 0.2], [at('s015', 1.45), 'normal, sad, o', 0.1], [at('s017'), 'normal, level, dash'],
  [at('s018a'), 'normal, sad, dash'], [at('s018c'), 'normal, sad, frown', 0.2], [T.lilia + 0.05, 'wide, sad, o', 0.05], [at('s018e'), 'closed, sad, frown', 0.3]],
  [at('s014', 1.6), at('s015', 0.7), at('s017', 1.2), at('s018b', 0.6)], [[0, 0, 0.1], [at('s014', 0.9), -0.5, -0.3], [at('s015', 0.2), 0.6, 0], [at('s015', 0.8), -0.6, 0.1], [at('s015', 1.3), 0, 0], [at('s018a'), 0.2, -0.7], [T.lilia, -0.6, -0.4]]];
// Lilia kneels at his left, her bare right hand on his left wrist (glove gripped in her other hand)
const L_POS = V3(K_KNEEL.x - 0.42, K_KNEEL.y - 0.28, 0),   /* kneeling close enough that her right hand reaches his wrist on the floor (was 0.77 m shoulder-to-wrist) */
  L_POS_OLD = 0, L_YAW = Math.atan2(K_KNEEL.y - L_POS.y, K_KNEEL.x - L_POS.x) + 0.2;
const LKN = P0({ hz: 0.4, lean: 0.25, hp: 0.25, LF: [0.3, 0.12], RF: [-0.4, -0.12], LH: [0.3, 0.2, 0.55], RH: [0.4, -0.1, 0.62], LHc: CURL.grip, RHc: CURL.grip });   /* her right hand closes round his wrist: thumb under, four fingers over */
LI.keys = [[0, LKN], [99, LKN]]; LI.home = [L_POS, L_YAW]; LI.gl.R = { on: 0 }; LI.gl.L = { on: 1 };
LI.face = [[[0, 'normal, sad, frown']], [at('s018e', 0.6), at('s019', 2.0)], [[0, 0.5, -0.4]]];
const kWrist = t => { const J = rig('K', story(t)); const d = J.wrL.clone().sub(J.elL).normalize(); return J.wrL.clone().addScaledVector(d, 0.05); };   /* on the bare back of his hand past the cuff: skin, not the sleeve */   /* on the bare wrist just past the cuff, not on the sleeve */

// ================================================================ per-frame helpers
function setVey(t, on) { chdVis(VY, on); if (!on) return; castFace(VY, V_FACE, [], t); VY._c.clear();
  // dark iron floods from his right palm after the take
  CK.pose(VY, t);
  const iron = t >= T.take; if (iron) { const palm = CK.rigC(VY, t).wrR.clone(), r = (t - T.take) / 0.32 * 4.5, wp = V3();   /* world distances (mesh positions are bone-local) */
    for (const m of VEY_CONC) { m.getWorldPosition(wp); m.material = wp.distanceTo(palm) < r ? IRON : CK.MATS.conc; } } else for (const m of VEY_CONC) m.material = CK.MATS.conc;
  if (t >= T.slap - 0.02 && t < T.take + 0.55) { CK.fit(VY, 'R', t, ANV.clone().add(V3(0.0, 0, ANV_TOP + 0.03)), CK.palmAt(VY, 'R')); }
  // the dent and the missing slab
  const J = VY._c.get(t.toFixed(5)) || CK.rigC(VY, t); const el = J.elR, wr = J.wrR, d = wr.clone().sub(el);
  DENT.visible = t >= T.punch; if (DENT.visible) { const p = el.clone().addScaledVector(d, 0.35), nrm = ap(J.Mc, 1, 0, 0).addScaledVector(ap(J.Mc, 0, -1, 0), 0.6); nrm.addScaledVector(d.clone().normalize(), -nrm.dot(d.clone().normalize())); nrm.normalize();
    DENT.position.copy(p).addScaledVector(nrm, 0.07 * 1.3 * 0.93 * J.s); DENT.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d.clone().normalize(), nrm.clone().cross(d).normalize(), nrm)); DENT.scale.setScalar(J.s / 1.1); }
}
function setBram(t, on) { chdVis(BR, on); if (!on) return; castFace(BR, B_FACE, [], t); BR._c.clear();
  const pun = t >= T.punch - 0.35; BR.held.R = pun || t < at('s002a') ? null : SKY; SKY.visible = t >= at('s002a'); BR.held.L = pun ? SKY : null; BR.grip = { R: !pun, L: pun };
  CK.pose(BR, t);
  if (t >= T.strike - 0.01 && t < T.strike + 0.45) { const J = CK.rigC(VY, T.strike); CK.fit(BR, 'R', t, J.elR.clone().lerp(J.wrR, 0.3).add(V3(0, 0, 0.12)), () => SKY.userData.inner.children[0].getWorldPosition(V3())); }
  if (t >= T.punch - 0.01 && t < T.punch + 0.5) { const J = CK.rigC(VY, T.punch); CK.fit(BR, 'R', t, J.elR.clone().lerp(J.wrR, 0.35).add(V3(0, 0, 0.1)), CK.fistAt(BR, 'R')); }
}
function kitiro(t, on, home, keys) { chdVisK(KC, on); if (!on) { showMarks(KC, false); return; } setK(home, keys);
  const bare = t >= T.glOff + 0.02; /* the loose glove props take over the moment they start to slide */ if (KC.o.bareL !== bare) setBare(KC, 'L', bare); if (KC.o.bareR !== bare) setBare(KC, 'R', bare); kArmOnly(true); SPREAD.uRadius.value = 0;
  poseChar(KC, t); kMarks(t); }
function hideAll() { for (const c of [VY, BR, LI, ...FOLK]) c.hoffV = {};   /* CK.fit leaves its IK offsets in ch.hoffV: without this reset a fit in one shot bends the arm in every later frame of a sequential render */ chdVis(VY, false); chdVis(BR, false); chdVis(LI, false); for (const f of FOLK) chdVis(f, false); chdVisK(KC, false); showMarks(KC, false);
  DENT.children[0].material.depthTest = true;   // the close inserts switch it off (the curved forearm pokes through the flat decal)
  SKY.visible = SNAP.visible = PIECE.visible = SLAB.visible = DENT.visible = false; for (const p of PLANKS) p.visible = false; for (const h of Object.values(OLD_BRAM_HANDS)) CK.handVisible(h, false); for (const sn of ['L', 'R']) OLD_ARMS[sn].visible = OLD_CUFFS[sn].visible = false; gloveHide(GLV.L); gloveHide(GLV.R); }
const COB_U = () => FORGE_LIVE.cobM && FORGE_LIVE.cobM.userData.U, COB0 = {};
function cobDawn(on) { const U = COB_U(); if (!U) return; if (!COB0.s) { COB0.s = U.uShade.value.clone(); COB0.m = U.uMid.value.clone(); }   /* the lane outside the door: pale wet stone at dawn, not the night-black shadow tone */
  U.uShade.value.copy(on ? hex('#7a7c86') : COB0.s); U.uMid.value.copy(on ? hex('#9c9ea8') : COB0.m); }
function forgeOut(t, seed, o = {}) { FORGE.fireK = FORGE_VAR === FORGE_VARIANTS.embers ? 2.6 : 1; DAWNFILL.visible = FORGE_VAR === FORGE_VARIANTS.dawn; cobDawn(DAWNFILL.visible); forgeLive(t); FORGE_LIVE.front.visible = cam.position.y > FORGE_Y0 + 0.05 || !!o.front; FORGE_LIVE.bar.visible = false; FORGE_LIVE.hammer.visible = !o.nailEmpty;
  chdOut(); if (o.rain) chdRain(t, o.rain, seed, 0.22); forgeGrade(seed); }
function townOut(t, seed) { townLive(t); chdOut(); townRain2d(seed); townGrade(seed); }
function stamp(text) { g.save(); g.font = `700 40px ${FX.FONT.mono}`; g.fillStyle = 'rgba(255,255,255,.85)'; g.textAlign = 'right'; g.fillText(text, W - 60, H - 60); g.restore(); }
// the planks of the burst door: fly in from the doorway at T.burst
function planks(t) { const k = t - T.burst; PLANKS.forEach((p, i) => { p.visible = k >= 0; if (k < 0) return; const r = rng(30 + i), v = V3(-2.2 - r() * 2.5, (r() - 0.5) * 2.2, 1.2 + r() * 1.8), kk = Math.min(k, 0.75);
  const pos = V3(FORGE_X1 - 0.1, 1.5 + i * 0.16, 0.5 + r() * 1.2).addScaledVector(v, kk).add(V3(0, 0, -4.9 * kk * kk)); pos.z = Math.max(pos.z, 0.05); p.position.copy(pos); p.rotation.set(r() * 3 + kk * 8 * r(), r() * 2 + kk * 6, r() * 3); }); }
function slab(t) { const k = t - T.slab; SLAB.visible = k >= 0; if (k < 0) return; const J = CK.rigC(VY, T.slab), p0 = J.elR.clone().lerp(J.wrR, 0.4); const kk = Math.min(k, Math.sqrt(p0.z / 4.9));
  SLAB.position.copy(p0).add(V3(-0.3 * kk, 0.1 * kk, -4.9 * kk * kk)); SLAB.position.z = Math.max(SLAB.position.z, 0.045); SLAB.rotation.set(1.2 * Math.min(k * 3, 1.4), 0.3, 0.6); }

// ================================================================ shots
const SH = []; const shot = (id, k0, fn) => SH.push([at(id, k0), id + (k0 ? '+' + k0 : ''), fn]);
// s001: LOW from the floor by the anvil: Bram dozing by the embers; the door bursts in (impact frame), Vey folds under the frame
shot('s001', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); setBram(t, true); setVey(t, t > T.burst); planks(t); FORGE_LIVE.hammer.visible = true;
  const brk = k >= T.burst; FORGE_LIVE.doorG.rotation.z = !brk ? 0.02 : 1.15 + 0.25 * Math.exp(-(k - T.burst) * 6) * Math.sin((k - T.burst) * 30); FORGE_LIVE.doorG.rotation.x = brk ? -0.32 : 0; FORGE_LIVE.doorG.position.z = brk ? -0.12 : 0; for (const m of FORGE_LIVE.debris) m.visible = brk; FORGE_LIVE.doorG.visible = true;
  const imp = FX.impactFrame ? null : null;
  const sh = k > T.burst && k < T.burst + 0.3 ? (1 - (k - T.burst) / 0.3) : 0;
  look(V3(-2.3 + 0.02 * sh * Math.sin(k * 80), 2.0, 0.45 + 0.015 * sh * Math.cos(k * 60)), V3(3.6, 1.8, 1.3), 18);
  chdSteam(t, [{ p: V3(FORGE_X1 - 0.3, 1.8, 1.0), n: 16, life: 1.2, rise: 0.6, spread: 0.2, size: 0.5, op: k > T.burst ? 0.25 : 0, wind: -1.5, seed: 9, col: '#c8d0e0' }]);
  forgeOut(t, 1, { rain: k > T.burst ? 120 : 0 });
  if (k >= T.burst - 0.01) FX.impactFrame(k, { t0: T.burst, at: V3(FORGE_X1, 1.8, 1.2), sparkColor: '#d8e0ff' });
  stamp('3:00 A.M.');
});
// s002a: over Vey's shoulder: Bram, tiny, the sky-iron hammer down from the nail; Vey's hand reaches past him for the empty nail
shot('s002a', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); setBram(t, true); setVey(t, true);
  const J = CK.rigC(VY, t); const sh = J.neck.clone().add(ap(J.Mc, -0.1, -0.35, 0.15));
  look(sh.clone().add(ap(J.Y, -0.9, -0.95, 0.2)), B_HOME[0].clone().add(V3(0, 0, 1.1)), 28);
  forgeOut(t, 2, { nailEmpty: true });
});
// s002b: close: the one clean ring: 2-frame strike + swoosh + impact frame on the forearm; a slab shears off and slams down
shot('s002b', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); setBram(t, true); setVey(t, true); slab(t);
  const J = CK.rigC(VY, T.strike), hit = J.elR.clone().lerp(J.wrR, 0.3);
  const imp = FX.impactFrame(k, { t0: T.strike - at('s002b'), at: hit, sparkColor: '#ffffff' }) || { shake: [0, 0] };
  { const sh = V3((imp.shake || [0, 0])[0] * 0.002, 0, (imp.shake || [0, 0])[1] * 0.002);   // along the wall from the window end: Bram's back and swing in front, the hammer meets the iron forearm, Vey's face beyond
    look(V3(-1.0, hit.y - 0.85, 1.5).add(sh), hit.clone().add(V3(0.2, 0.15, -0.25)), 24); }   /* diagonal: Bram's face clear of his own swing */
  forgeOut(t, 3, { nailEmpty: true });
  FX.swoosh(k, { t0: T.strike - 0.09 - at('s002b'), t1: T.strike - at('s002b'), path: s => { BR._c.clear(); CK.pose(BR, lerp(T.strike - 0.09, T.strike, s)); const p = SKY.userData.inner.children[0].getWorldPosition(V3()); BR._c.clear(); return p; }, w: 70 });
  BR._c.clear(); CK.pose(BR, t);
  FX.impactFrame(k, { t0: T.strike - at('s002b'), at: hit, sparkColor: '#ffffff' });
});
// s002c: insert: Vey's palm slaps the anvil; his grey ring spins past 3; dark iron floods his arm, the anvil sinks under his hand; cut wide at the end
shot('s002c', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); setBram(t, true); setVey(t, true); SLAB.visible = true; slab(t);
  anvil(clamp((t - T.take) / 0.55, 0, 1), false);   /* the anvil sinks and thins under his palm until it is gone (it stays gone) */
  const J = CK.rigC(VY, t);
  if (k < 0.72) { const pa = ANV.clone().add(V3(0, 0, ANV_TOP)); look(pa.clone().add(V3(-0.55, -0.85, 0.65)), pa.clone().add(V3(0.05, 0.05, 0.1)), 28);
    forgeOut(t, 4, { nailEmpty: true }); FX.touchCount(k, { t0: 0.12, at: pa, r: 150, color: 'grey', mode: 'spin', pace: 'snap', fadeAt: 0.7, labels: false }); }
  else { look(J.hip.clone().add(V3(-2.3, -1.6, 0.5)), J.hip.clone().add(V3(0, 0, 0.75)), 22); chdSteam(t, [{ p: () => J.neck.clone(), n: 14, life: 1.2, rise: 0.8, spread: 0.2, size: 0.35, op: 0.3, jit: 0.8, seed: 4 }]); forgeOut(t, 5, { nailEmpty: true }); }
});
// s002d: Bram shifts the hammer to his left hand, a short right into the iron forearm: impact frame, the dent; 4-frame cut on Vey's eyes going wide
shot('s002d', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true); setBram(t, true); setVey(t, true); SLAB.visible = true; slab(t);
  const J = CK.rigC(VY, T.punch), hit = J.elR.clone().lerp(J.wrR, 0.35);
  if (k > 0.5 && k < 0.64) { const V = CK.rigC(VY, t); look(V.hc.clone().add(ap(V.Mh, 1.0, 0.15, 0.0)), V.hc.clone(), 45); forgeOut(t, 6, { nailEmpty: true }); return; }
  if (k >= 0.64) {   // insert: the fresh dent in the iron forearm, lit by the forge (it has to read before the next cut)
    const p = DENT.position.clone(), nz = V3(0, 0, 1).applyQuaternion(DENT.quaternion), dx = V3(1, 0, 0).applyQuaternion(DENT.quaternion), u = (k - 0.64) / 0.36;
    DENT.children[0].material.depthTest = false; look(p.clone().addScaledVector(nz, 0.95 - 0.12 * u).addScaledVector(dx, 0.3).add(V3(0, 0, 0.12)), p.clone(), 40); forgeOut(t, 6, { nailEmpty: true });
    const [x, y] = chdXY(p); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, H * 0.45); gr.addColorStop(0, 'rgba(255,170,90,.32)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); return; }
  { const fa = J.wrR.clone().sub(J.elR); fa.z = 0; fa.normalize(); let pp = V3(-fa.y, fa.x, 0); const B = CK.rigC(BR, T.punch); if (pp.dot(B.hip.clone().sub(hit)) < 0) pp.negate();   /* sides fixed from the contact frame: no line cross inside the shot */   // side-on to Vey's forearm, from the side away from Bram's body
    const Vh = CK.rigC(VY, T.punch).hip, bv = Vh.clone().sub(B.hip); bv.z = 0; bv.normalize(); const sd = V3(-bv.y, bv.x, 0); if (sd.dot(pp) < 0) sd.negate(); setBram(t, true); setVey(t, true);   /* true profile across the Bram-Vey line: both bodies side-on, contact mid-frame */
    look(hit.clone().addScaledVector(sd, 2.5).addScaledVector(bv, -0.25).add(V3(0, 0, 0.25)), hit.clone().addScaledVector(bv, -0.2).add(V3(0, 0, -0.1)), 24); }
  forgeOut(t, 6, { nailEmpty: true });
  FX.impactFrame(k, { t0: T.punch - at('s002d'), at: hit, sparkColor: '#ffd8a0' });
});
// s002e: Bram's boots planted by the wall; the giant shadow of the iron arm sweeps over them. Cut before contact.
shot('s002e', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true); setBram(t, true); setVey(t, true);
  const B = CK.rigC(BR, t); const f = B.anL.clone().lerp(B.anR, 0.5);
  look(f.clone().add(V3(-0.62, -0.42, 0.13)), f.clone().add(V3(0.05, 0.02, 0.16)), 26);   /* low at the boots: both planted, large, lit */
  forgeOut(t, 7, { nailEmpty: true });
  { const u = EASE.in(clamp(k / 0.55, 0, 1)), cx = lerp(W * 1.35, -W * 0.45, u), cy = H * 0.42, a = -0.42; g.save(); g.translate(cx, cy); g.rotate(a); g.fillStyle = 'rgba(2,2,6,.9)';   /* the iron arm's hard shadow: forearm and fist sweep over the boots and up the wall */
    g.beginPath(); g.roundRect(-W * 0.9, -H * 0.13, W * 0.9, H * 0.26, H * 0.12); g.fill(); g.beginPath(); g.roundRect(-W * 0.02, -H * 0.2, W * 0.22, H * 0.4, H * 0.1); g.fill(); g.restore(); }
});
// s002f: only his two bare scarred hands, locked around the hammer handle, drop into frame onto the floor; embers skitter
shot('s002f', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true);
  const fall = EASE.in(clamp(k / 0.28, 0, 1)), z = lerp(0.36, 0.09, fall), c = V3(0.6, 5.1, z), d = V3(1, 0.25, 0).normalize();   /* drop from just above frame centre */
  SKY.visible = true; SKY.position.copy(c).add(V3(0, 0, -0.02)); SKY.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1).cross(d).normalize(), d, V3(0, 0, 1)));
  SKY.updateMatrixWorld(true); const hp = SKY.userData.inner.children[0].getWorldPosition(V3()), hdir = c.clone().sub(hp).setZ(0).normalize();   /* along the real handle: head -> grip end */
  for (const [s, off, sd] of [['L', 0.3, 1], ['R', 0.18, -1]]) { const H2 = OLD_BRAM_HANDS[s]; const wr = hp.clone().addScaledVector(hdir, off).add(V3(0, 0, 0.012)); { const ad = V3(0.25 * sd, -0.96, 0.08).normalize(); OLD_ARMS[s].visible = OLD_CUFFS[s].visible = true; segPlace(OLD_ARMS[s], wr.clone().addScaledVector(ad, 0.36), wr.clone().addScaledVector(ad, 0.02)); segPlace(OLD_CUFFS[s], wr.clone().addScaledVector(ad, 0.44), wr.clone().addScaledVector(ad, 0.3)); } CK.poseHand(H2, wr, V3(-0.1 * sd, 1, 0.15).normalize(), V3(0, 0.2, -1).normalize(), sd, { [s + 'Hc']: CURL.fist, [s + 'Hr']: 0 }, s, 1.12);   /* fists locked round the handle */ CK.handVisible(H2, true); }
  look(V3(0.6, 5.1, 0.09).add(V3(0.75, -0.42, 0.42)), V3(0.58, 5.02, 0.14), 34);   /* fixed: the hands drop into frame; clear of the anvil stump at -y */
  forgeOut(t, 8, { nailEmpty: true });
  if (k > 0.28) { const r = rng(5); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const kk = k - 0.28, x = W * 0.5 + (r() - 0.5) * 300 + (r() - 0.5) * 900 * kk, y = H * 0.75 - 200 * kk + 500 * kk * kk * r(); g.fillStyle = r() > 0.5 ? '#ffb050' : '#ff6a20'; g.globalAlpha = 1 - kk * 2; g.fillRect(x, y, 4, 4); } g.restore(); }

});
// s002g: outside: the forge window, the only warm square in the street, flares once and goes out. Then only rain.
let DOOR_SPILL = null; scene.traverse(o => { if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.width === 4.2 && o.geometry.parameters.height === 3.6 && o.material.blending === THREE.AdditiveBlending) DOOR_SPILL = o; });   /* the painted warm door spill on the cobbles (sets/forge.js keeps no handle) */
const doorCards = f => { for (const m of [DOOR_SPILL, FORGE_LIVE.glowCard]) if (m) { m.material.opacity = f; m.visible = f > 0.01; } };
shot('s002g', 0, (t, k) => {
  useSet('forge', 'ext_night'); hideAll();
  const fl = k < 0.25 ? 1 + 2.5 * Math.sin(Math.PI * k / 0.25) : k < 0.4 ? 1 - (k - 0.25) / 0.15 : 0;
  FORGE_LIVE.extWin.material.color = hex('#ffb060').multiplyScalar(Math.max(0.03, fl)); FORGE_LIVE.lights.doorGlow.intensity = 110 * Math.max(0, Math.min(fl, 1));
  const LI0 = {}, fk = Math.max(0, Math.min(fl, 1)); doorCards(fk); for (const n of ['fire', 'lamp', 'lantern', 'bar', 'sparks']) { LI0[n] = FORGE_VAR[n]; FORGE_VAR[n] = (FORGE_VAR[n] || 0) * fk; }   /* everything warm inside dies with the window: the door spill goes black too */
  look(V3(FORGE_X1 + 4.6, -6.5, 2.2), V3(FORGE_X1 + 0.8, 0.2, 1.4), 24);
  forgeOut(t, 9, { rain: 170 }); for (const n in LI0) FORGE_VAR[n] = LI0[n]; doorCards(1);
  FORGE_LIVE.extWin.material.color = hex('#ffb060');
});
// s003: Vey's iron fist at his side, steaming, rain dripping off the knuckles | freeze: Bram's calm face as he took the hammer | freeze: the boots and the stopped shadow
shot('s003', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true); setVey(t, true);
  const J = CK.rigC(VY, t), fist = J.wrR.clone().addScaledVector(J.wrR.clone().sub(J.elR).normalize(), 0.12 * J.s);
  const fa = fist.clone().sub(J.elR); fa.z = 0; fa.normalize(); const out = V3(-fa.y, fa.x, 0); if (out.dot(fist.clone().sub(J.hip)) > 0) out.negate(); look(fist.clone().add(ap(J.Mc, 0.62 * J.s, -0.28 * J.s, 0.08 * J.s)), fist.clone().lerp(J.elR, 0.25), 30);   /* the planned insert: the hanging iron fist, steaming, the floor out of frame */   /* side-on to the forearm, away from his body */   /* back far enough for the whole fist and the forearm: knuckles, not a slab */
  chdSteam(t, [{ p: fist, n: 18, life: 1.6, rise: 0.8, spread: 0.18, size: 0.38, op: 0.42, jit: 0.25, seed: 6 }]);
  forgeOut(t, 10, { nailEmpty: true });
  const r = rng(3); g.save(); g.fillStyle = 'rgba(200,220,255,.85)'; for (let i = 0; i < 3; i++) { const ph = (k * 0.8 + i / 3) % 1, [x, y] = chdXY(fist.clone().add(V3((r() - 0.5) * 0.08, 0, -0.08))); g.beginPath(); g.ellipse(x, y + ph * 300, 5, 8, 0, 0, 7); g.fill(); } g.restore();
});
function freeze(fn, tf) { fn(tf); g.save(); g.filter = 'saturate(0.35) contrast(1.05) brightness(1.9)'; satC.getContext('2d').drawImage(cv, 0, 0); g.drawImage(satC, 0, 0); g.restore(); g.save(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 10; g.strokeRect(30, 30, W - 60, H - 60); g.restore(); }
shot('s003', 1.8, (t, k) => freeze(tf => { const fn = SH.find(s => s[1] === 's002a')[2]; fn(tf, 0.45); }, at('s002a', 0.45)));
shot('s003', 2.35, (t, k) => freeze(tf => { const fn = SH.find(s => s[1] === 's002e')[2]; fn(tf, 0.2); }, at('s002e', 0.2)));
// s006: the morning after, outside: townsfolk behind a rope at the broken door, whispering, a shrug, a slow swing mimed; crows on the gutter. Push in.
const FOLK_AT = [[5.6, -0.4, 2.2], [6.1, 0.4, 2.5], [6.4, 1.4, 2.9], [5.8, 2.6, 3.0], [6.6, 3.3, 3.2], [7.2, 0.0, 2.6], [7.0, 2.2, 3.0]];
FOLK.forEach((f, i) => { const [x, y, yaw] = FOLK_AT[i]; f.home = [V3(x, y, 0), yaw]; const b = P0({ lean: 0.06 });
  f.keys = i === 1 ? [[0, b], [at('s006', 1.0), PK(b, { RH: [0.15, -0.35, 1.0], LH: [0.15, 0.35, 1.0], LHr: 1.4, RHr: 1.4, LHc: CURL.open, RHc: CURL.open, hp: -0.1 }), 'io'], [at('s006', 1.8), b, 'io']]
    : i === 3 ? [[0, b], [at('s006', 0.8), PK(b, { RH: [0.15, -0.3, 1.45], RHc: CURL.fist, twist: -0.3 }), 'io'], [at('s006', 1.9), PK(b, { RH: [0.45, 0.05, 1.0], RHc: CURL.fist, twist: 0.3 }), 'io'], [at('s006', 2.8), b, 'io']]
    : [[0, PK(b, { hyw: (i % 2 ? 0.4 : -0.4), hp: 0.05 })], [99, PK(b, { hyw: (i % 2 ? 0.4 : -0.4) })]];
  f.face = [[[0, i === 1 ? 'normal, raised, dash' : 'normal, sad, dash']], [at('s006', 0.5 + i * 0.3)], []]; });
const ROPE = M(geo(...tubeGeo([V3(5.0, -1.2, 0.95), V3(5.05, 1.0, 0.82), V3(5.1, 3.4, 0.95)], 0.025, 6)), toon('#e8d050', '#8a7a20'), 0.004); for (const y of [-1.2, 3.4]) ROPE.add(cyl(0.04, 1.0, toon('#6a4a30', '#20140a'), [0, 0, 0], 0.004)), ROPE.children[ROPE.children.length - 1].position.set(5.0 + (y > 0 ? 0.1 : 0), y, 0.5);
shot('s006', 0, (t, k) => {
  useSet('forge', 'ext_dusk'); hideAll(); ROPE.visible = true; for (const f of FOLK) { chdVis(f, true); f._c.clear(); CK.pose(f, t); }
  FORGE_LIVE.doorG.rotation.z = 2.1; scene.background = hex('#8a929e'); FORGE_LIVE.lights.sky.color = hex('#c8d0dc'); FORGE_LIVE.lights.sky.intensity = 2.2; FORGE_LIVE.lights.doorGlow.intensity = 0; FORGE_LIVE.extWin.material.color = hex('#2a2a2e'); const LI6 = {}; for (const n of ['fire', 'lamp', 'lantern', 'bar', 'sparks']) { LI6[n] = FORGE_VAR[n]; FORGE_VAR[n] = 0; } doorCards(0);   /* the morning doorway is a dark hole */
  const u = EASE.io(k / 3.59); look(V3(FORGE_X1 + 7.5 - 2.2 * u, -5.2 + 2.0 * u, 1.7), V3(FORGE_X1 + 0.2, 1.8, 1.2), 24 + 4 * u);
  forgeLive(t); FORGE_LIVE.front.visible = false; chdOut(); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(190,200,215,.55)'; g.fillRect(0, 0, W, H); g.restore(); forgeGrade(12);
  g.save(); g.filter = 'saturate(0.55)'; satC.getContext('2d').drawImage(cv, 0, 0); g.drawImage(satC, 0, 0); g.restore();
  for (const n in LI6) FORGE_VAR[n] = LI6[n]; doorCards(1);
  FORGE_LIVE.lights.sky.color = hex('#5a6ac8');
});
// s007: memory: Bram at the anvil, hammering without looking up; odometer 74 by his head | s008: slow-motion reprise of the punch, fist and forearm only, the dent caves in
shot('s007', 0, (t, k) => {
  useSet('forge', 'fire'); hideAll(); anvil(0, false); FORGE_LIVE.hammer.visible = true;
  chdVis(BR, true); const keep = [BR.keys, BR.home, BR.held.R, BR.held.L]; BR.keys = CK.hammerKeys(P0({ lean: 0.14, hp: -0.1, hz: 0.76, LH: [0.24, 0.2, 0.9], LHc: CURL.grip, LHa: -0.12 }), [0.4, 1.1, 1.8, 2.5].map(x => x + at('s007')), { up: [-0.04, -0.38, 1.56] });
  BR.home = [V3(ANV.x - 0.66, ANV.y + 0.02, 0), 0]; BR.held.R = HAM; BR.held.L = TONGS; BR.grip = { R: true, L: true }; HAM.visible = TONGS.visible = true; castFace(BR, [[[0, 'normal, frown, dash']], [at('s007', 1.2)], [[0, 0.3, -0.7]]], [], t); BR._c.clear(); CK.pose(BR, t);
  CK.fit(BR, 'L', t, ANV.clone().add(V3(-0.03, -0.02, ANV_TOP + 0.018)), () => TONGS.userData.tip()); TONGS.userData.heat(0.85);
  const B = CK.rigC(BR, t); look(B.hc.clone().add(V3(1.2, -0.75, -0.15)), B.hc.clone().add(V3(0.1, 0.0, -0.15)), 36);
  forgeOut(t, 13); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,200,120,.4)'; g.fillRect(0, 0, W, H); g.restore();
  FX.odometer(k, { t0: 0.35, value: 74, suffix: '', at: B.hc.clone().add(V3(0, 0.45, 0.25)), size: 130, dur: 1.0, hold: 3 });
  [BR.keys, BR.home, BR.held.R, BR.held.L] = keep; HAM.visible = false; TONGS.visible = false;   /* the memory tongs must not leak into the reprise */
});
shot('s007', 2.1, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true); const tf = T.punch - 0.015 + k * 0.015;   /* the contact itself, held in slow motion (earlier frames have the iron arm passing over his head) */ setBram(tf, true); setVey(tf, true);
  const J = CK.rigC(VY, T.punch), hit = J.elR.clone().lerp(J.wrR, 0.35);
  { const fa = J.wrR.clone().sub(J.elR); fa.z = 0; fa.normalize(); let pp = V3(-fa.y, fa.x, 0); const B = CK.rigC(BR, T.punch); if (pp.dot(B.hip.clone().sub(hit)) < 0) pp.negate();   /* side-on to the forearm from beyond it: fist and forearm only, Bram's head behind the arm */
    const Vh = CK.rigC(VY, T.punch).hip, bv = Vh.clone().sub(B.hip); bv.z = 0; bv.normalize(); const sd = V3(-bv.y, bv.x, 0); if (sd.dot(pp) < 0) sd.negate(); setBram(tf, true); setVey(tf, true);   /* same true profile as s002d, closer */
    look(hit.clone().addScaledVector(sd, 2.3).addScaledVector(bv, -0.1).add(V3(0, 0, -0.35)), hit.clone().addScaledVector(bv, -0.15).add(V3(0, 0, -0.05)), 26); }   /* the s002d side, from below the contact: the iron forearm reads above Bram's head, with air between */
  forgeOut(tf, 14, { nailEmpty: true }); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,200,120,.35)'; g.fillRect(0, 0, W, H); g.restore();
  if (k > 1.0) FX.impactFrame(k, { t0: 1.0, at: hit, sparkColor: '#ffd8a0' });
});
// s009: the town at night: LOW in a puddle behind him, the iron giant walks up the road toward the mountain, empty hands, steaming
function veyRoad(t, y0, speed) { VY.home = [V3(0.3, y0 + speed * (t - y0 * 0), townZ(y0)), Math.PI / 2]; }
const VWALK = (t0, y0) => t => { const ph = (t - t0) * 1.6 * Math.PI, y = y0 + (t - t0) * 1.1; return { home: [V3(0.4, y, townZ(y)), Math.PI / 2], pose: PK(VB, { lean: 0.22, hz: 0.74 + 0.02 * Math.cos(2 * ph), hp: -0.15, LF: [0.25 * Math.sin(ph), 0.16], RF: [-0.25 * Math.sin(ph), -0.16], LFz: 0.08 * Math.max(0, Math.sin(ph)), RFz: 0.08 * Math.max(0, -Math.sin(ph)), LH: [0.1 - 0.15 * Math.sin(ph), 0.3, 0.7], RH: [0.1 + 0.15 * Math.sin(ph), -0.3, 0.7], LHc: CURL.relax, RHc: CURL.open }) }; };
function veyOut(t, w) { const s = w(t); VY.home = s.home; VY.keys = [[0, s.pose]]; VY.s = 2.12; chdVis(VY, true); for (const m of VEY_CONC) m.material = IRON; castFace(VY, V_FACE, [], t); VY._c.clear(); CK.pose(VY, t);
  const J = CK.rigC(VY, t), el = J.elR, wr = J.wrR, d = wr.clone().sub(el), nrm = ap(J.Mc, 1, 0, 0).addScaledVector(ap(J.Mc, 0, -1, 0), 0.6); nrm.addScaledVector(d.clone().normalize(), -nrm.dot(d.clone().normalize())); nrm.normalize();
  DENT.visible = true; DENT.position.copy(el.clone().addScaledVector(d, 0.35)).addScaledVector(nrm, 0.07 * 1.3 * 0.93 * J.s); DENT.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d.clone().normalize(), nrm.clone().cross(d).normalize(), nrm)); DENT.scale.setScalar(J.s / 1.1);
  chdSteam(t, [{ p: () => J.neck.clone(), n: 16, life: 1.6, rise: 1.0, spread: 0.25, size: 0.45, op: 0.3, jit: 0.9, seed: 8 }, { p: () => J.hip.clone(), n: 10, life: 1.4, rise: 0.9, spread: 0.2, size: 0.4, op: 0.25, jit: 0.7, seed: 12 }]);
  return J; }
shot('s009', 0, (t, k) => {
  useSet('town', 'rain_red'); hideAll(); const J = veyOut(t, VWALK(at('s009'), ROAD_Y));
  look(V3(-1.2, ROAD_Y - 4.8, townZ(ROAD_Y - 4.8) + 0.35), V3(0.3, ROAD_Y + 8, townZ(ROAD_Y + 8) + 2.6), 22);
  townOut(t, 15);
});
// s010: track with the forearm: the dent with four knuckle marks, rain pooling; a ghost of the old truck door with the same dent | s011: his empty iron hand closes on nothing
shot('s010', 0, (t, k) => {
  useSet('town', 'rain_red'); hideAll(); const J = veyOut(t, VWALK(at('s009'), ROAD_Y));
  DENT.children[0].material.depthTest = false;
  const p = DENT.position.clone(), nz = V3(0, 0, 1).applyQuaternion(DENT.quaternion), dx = V3(1, 0, 0).applyQuaternion(DENT.quaternion); look(p.clone().addScaledVector(nz, 1.1).addScaledVector(dx, 0.3 + 0.1 * k).add(V3(0, 0, 0.12)), p.clone(), 36);   /* the whole forearm, wrist to elbow, with the dent in it */
  townOut(t, 16);

});
shot('s010', 2.42, (t, k) => {
  useSet('town', 'rain_red'); hideAll(); const J = veyOut(t, VWALK(at('s009'), ROAD_Y));
  VY.keys = [[0, PK(VY.keys[0][1], { RHc: [0.2, 0.15, 0.15, 0.2, 0.25].map(c => lerp(c, 1, ss((k - 0.4) / 0.6))), RHr: 1.0, RH: [0.45, -0.25, 1.0] })]]; VY._c.clear(); CK.pose(VY, t);
  const J2 = CK.rigC(VY, t); look(J2.wrR.clone().add(ap(J2.Y, 0.55, -0.75, 0.1)), J2.wrR.clone().add(ap(J2.Y, 0.15, 0, 0)), 38);
  townOut(t, 17);
});
// s012: flashback, hands only: Bram's still fingers locked on the handle on the floor; Vey's iron fingertips come down, stop an inch above; the grey ring ticks once, cracks; they pull back
const VEY_HAND = CK.makeHand([], IRON, null, 0.008); for (const m of [VEY_HAND.palm, ...VEY_HAND.f.flat(), ...VEY_HAND.th]) m.scale.setScalar(1.9); const VEY_ARM = M(geo(...capsuleGeo(1.0, 0.13, 0.11, 18, 4)), IRON, 0.008);
shot('s012', 0, (t, k) => {
  useSet('forge', 'embers'); hideAll(); anvil(1, true);
  const c = V3(0.6, 5.1, 0.09), d = V3(1, 0.25, 0).normalize();
  SKY.visible = true; SKY.position.copy(c).add(V3(0, 0, -0.02)); SKY.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1).cross(d).normalize(), d, V3(0, 0, 1)));
  SKY.updateMatrixWorld(true); const hp = SKY.userData.inner.children[0].getWorldPosition(V3()), hdir = c.clone().sub(hp).setZ(0).normalize();   /* along the real handle: head -> grip end */
  for (const [s, off, sd] of [['L', 0.42, 1], ['R', 0.27, -1]]) { const H2 = OLD_BRAM_HANDS[s]; const wr = hp.clone().addScaledVector(hdir, off).add(V3(0, 0, 0.012)); { const ad = V3(0.25 * sd, -0.96, 0.08).normalize(); OLD_ARMS[s].visible = OLD_CUFFS[s].visible = true; segPlace(OLD_ARMS[s], wr.clone().addScaledVector(ad, 0.36), wr.clone().addScaledVector(ad, 0.02)); segPlace(OLD_CUFFS[s], wr.clone().addScaledVector(ad, 0.44), wr.clone().addScaledVector(ad, 0.3)); } CK.poseHand(H2, wr, V3(-0.1 * sd, 1, 0.15).normalize(), V3(0, 0.2, -1).normalize(), sd, { [s + 'Hc']: CURL.fist, [s + 'Hr']: 0 }, s, 1.12);   /* fists locked round the handle */ CK.handVisible(H2, true); }
  const down = k < 1.4 ? EASE.io(k / 1.4) : k < 2.3 ? 1 : 1 - EASE.io((k - 2.3) / 0.8);
  const kn = hp.clone().addScaledVector(hdir, 0.33), tip = kn.clone().add(V3(0.0, -0.02, lerp(0.75, 0.13, down))), hd = V3(-0.2, 0.15, -1).normalize();   /* stops an inch above Bram's knuckles, not on the hammer */
  CK.poseHand(VEY_HAND, tip.clone().addScaledVector(hd, -0.2 * 1.9), hd, V3(0, -1, 0), -1, { RHc: [0.3, 0.2, 0.25, 0.3, 0.35], RHr: 0 }, 'R', 1.9); CK.handVisible(VEY_HAND, true); VEY_ARM.visible = true; segPlace(VEY_ARM, tip.clone().addScaledVector(hd, -0.2 * 1.9 - 1.05), tip.clone().addScaledVector(hd, -0.2 * 1.9 + 0.02));
  look(kn.clone().add(V3(0.15, -0.95, 0.3)), kn.clone().add(V3(0, 0, 0.12)), 32);   /* side-on, level with the gap: the dark inch between his fingertips and Bram's knuckles must show */
  forgeOut(t, 18, { nailEmpty: true });
  FX.touchCount(k, { t0: 1.4, at: tip, r: 120, color: 'grey', mode: 'empty', pace: 'slow', fadeAt: 1.3 });
  if (k > 2.1 && k < 2.6) { const [x, y] = chdXY(tip); g.save(); g.strokeStyle = '#eef2f6'; g.lineWidth = 4; g.globalAlpha = 1 - (k - 2.1) / 0.5; g.beginPath(); g.moveTo(x + 120, y - 20); g.lineTo(x + 95, y + 5); g.lineTo(x + 112, y + 22); g.lineTo(x + 90, y + 50); g.stroke(); g.restore(); }
});
// s013: LOW, level with his human eyes: he stops on the road, looks back once at the dark forge, turns to the glowing mountain. Slow push to the eyes.
shot('s013', 0, (t, k) => {
  useSet('town', 'rain_red'); hideAll(); const st = Math.min(t, at('s013', 0.5)); const J = veyOut(st, VWALK(at('s009'), ROAD_Y));
  const look1 = ss(clamp((k - 0.7) / 0.5, 0, 1)) * (1 - ss(clamp((k - 2.0) / 0.6, 0, 1)));
  VY.keys = [[0, PK(VY.keys[0][1], { hyw: -0.75 * look1, twist: -0.3 * look1, LF: [0, 0.16], RF: [0, -0.16], LFz: 0, RFz: 0 })]]; VY._c.clear(); CK.pose(VY, t);
  const J2 = CK.rigC(VY, t), u = EASE.io(k / 3.59);
  look(J2.hc.clone().add(ap(J2.Y, 2.6 - 1.3 * u, 0.45, -0.25)), J2.hc.clone(), 32 + 14 * u);
  townOut(t, 19);
});
// s014: dawn, from deep inside, LOW on the floor: the snapped hammer in the foreground; the broken door swings in; Kirito in the shaft of light, gloves on, out of breath
shot('s014', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); anvil(1, true); SLAB.visible = true; SLAB.position.set(-0.3, 5.55, 0.045); SLAB.rotation.set(0, 0, 0.3);
  SNAP.visible = true; SNAP.position.copy(HAM_FLOOR); SNAP.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1).cross(V3(1, 0.25, 0).normalize()), V3(1, 0.25, 0).normalize(), V3(0, 0, 1)));
  PIECE.visible = true; PIECE.position.set(1.0, 4.6, 0.03); PIECE.rotation.set(0, Math.PI / 2, 0.7);
  
  kitiro(t, true, [K_DOOR, Math.PI - 0.25], kDawn);
  look(HAM_FLOOR.clone().add(V3(-1.05, 1.1, 0.42)), V3(3.0, 2.4, 0.45), 22);   /* the snapped hammer whole in the lower frame, the stump out of the line, the door beyond */
  forgeOut(t, 20, { nailEmpty: true });
  chdDOF(W * 0.62, H * 0.45, W * 0.3, H * 0.45, 3);
});
// s015: level medium in the doorway, his breath fogs, he looks round for Bram | s016: close, his mouth opens on the first word and nothing comes out
shot('s015', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); anvil(1, true); SLAB.visible = true; SNAP.visible = true; PIECE.visible = true;
  kitiro(t, true, [K_DOOR, Math.PI - 0.25], kDawn); const J = rig('K', story(t));
  if (k < 1.3) look(J.hc.clone().add(V3(-2.3, 0.75, -0.25)), J.hc.clone().add(V3(0, 0, -0.35)), 30 + 4 * k);
  else look(J.hc.clone().add(ap(J.Mh, 1.2, -0.2, 0.0)), J.hc.clone().add(V3(0, 0, -0.05)), 42);
  chdSteam(t, [{ p: () => J.hc.clone().add(ap(J.Mh, 0.25, 0, -0.1)), n: 6, life: 1.0, rise: 0.12, spread: 0.08, size: 0.08, op: 0.25, seed: 14, col: '#ffffff' }]);
  forgeOut(t, 21, { nailEmpty: true });
});
// s017: memory of the walk over, side track: ghost Kiritos along the road, each mouthing the sentence with a different gesture; odometer 1..11
const GH_GEST = [{ RH: [0.3, -0.15, 1.15], cR: 0.2 }, { LH: [0.3, 0.2, 1.1], cL: 0.1, prL: 1.2 }, { RH: [0.25, -0.05, 1.3], cR: 0.8, ixR: 1 }, { RH: [0.35, -0.3, 1.0], LH: [0.35, 0.3, 1.0], cL: 0.1, cR: 0.1 }];
shot('s017', 0, (t, k) => {
  useSet('town', 'dawn'); hideAll(); const y0 = 12, sp = 1.35;
  look(V3(-3.0, y0 + 4 + k * sp, townZ(y0 + 4) + 1.35), V3(0.3, y0 + 4.6 + k * sp, townZ(y0 + 5) + 1.2), 24);
  townLive(t);
  CHD.kFace = [[[0, 'normal, level, dash']], [], [[0, 0.4, 0]]];
  CHD.kTalk = [talk('kirito_04', 0, 0, 2.7)].map(w => Object.assign({}, w));
  chdGhosts(GH_GEST.length, i => { const ph = (k + i * 0.37) * 2.6 * Math.PI, y = y0 + 1.6 + i * 1.0 + k * sp;
    setK([V3(0.0, y, townZ(y)), Math.PI / 2], [[0, add(KST, Object.assign({ lean: 0.05, hz: 0.86 + 0.015 * Math.cos(2 * ph), LF: [0.2 * Math.sin(ph), 0.12], RF: [-0.2 * Math.sin(ph), -0.12], LFz: 0.06 * Math.max(0, Math.sin(ph)), RFz: 0.06 * Math.max(0, -Math.sin(ph)) }, GH_GEST[i]))]]);
    CHD.kTalk = [talk('kirito_04', t - (k + i * 0.45) % 2.6, 0, 2.7)]; chdVisK(KC, true); setBare(KC, 'L', false); setBare(KC, 'R', false); kArmOnly(true); poseChar(KC, t + i); }, GH_GEST.map((_, i) => i === GH_GEST.length - 1 ? 1.4 : 1));
  CHD.kTalk = []; CHD.kFace = KF8;
  townRain2d(22); townGrade(22);
  const n = Math.min(11, 1 + Math.floor(k / 2.6 * 11)); FX.odometer(k, { t0: 0.2, value: 11, suffix: '', at: [W * 0.78, H * 0.22], size: 150, dur: 2.4, hold: 3 });
});
const KF8 = CHD.kFace;
// s018a: locked-off, high in the corner: he walks into the light shaft and kneels by the hammer; rain drips through the roof into a puddle
const DRIP = V3(HAM_FLOOR.x - 0.75, HAM_FLOOR.y - 1.15, 0.006);
const PUDDLE = new THREE.Mesh(new THREE.CircleGeometry(0.22, 28), new THREE.MeshBasicMaterial({ color: hex('#9aa4b4'), transparent: true, opacity: 0.35 })); PUDDLE.position.copy(DRIP); scene.add(PUDDLE);
const RINGS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.04, 24), new THREE.MeshBasicMaterial({ color: hex('#ffffff'), transparent: true, opacity: 0.6 })); m.position.copy(DRIP).add(V3(0, 0, 0.002)); scene.add(m); return m; });
FORGE_ROOT.add(PUDDLE, ...RINGS);
// dawn: a grey shaft through the hole in the roof (the same hole the rain drips through) lands exactly on the kneel spot
const ROOF_SRC = K_KNEEL.clone().add(V3(-0.55, -0.35, 3.3)), ROOF_SPOT = new THREE.SpotLight(hex('#d0d4dc'), 16, 7, 0.36, 0.55, 1.2); ROOF_SPOT.position.copy(ROOF_SRC); ROOF_SPOT.target.position.copy(K_KNEEL); ROOF_SPOT.castShadow = true; scene.add(ROOF_SPOT, ROOF_SPOT.target);
const ROOF_BEAM = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.62, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: hex('#c8ccd8'), transparent: true, opacity: 0.075, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
{ const d = K_KNEEL.clone().sub(ROOF_SRC), L = d.length(); ROOF_BEAM.scale.set(1, L, 1); ROOF_BEAM.position.copy(ROOF_SRC).addScaledVector(d, 0.5); ROOF_BEAM.quaternion.setFromUnitVectors(V3(0, -1, 0), d.normalize()); scene.add(ROOF_BEAM); }
ROOF_SPOT.visible = ROOF_BEAM.visible = false;
function dawnRoom(t) { anvil(1, true); ROOF_SPOT.visible = ROOF_BEAM.visible = true;   /* the anvil is gone (taken): only the stump is left */ SLAB.visible = true; SLAB.position.set(-0.3, 5.55, 0.045); SLAB.rotation.set(0, 0, 0.3); PIECE.visible = true; PUDDLE.visible = true;
  RINGS.forEach((m, i) => { const u = (t * 0.9 + i / 3) % 1; m.scale.setScalar(0.5 + u * 4); m.material.opacity = 0.6 * (1 - u); m.visible = true; }); }
function snapInHand(t) { const J = rig('K', story(t)); const held = t >= T.grab - 0.1; SNAP.visible = true;
  if (!held) { SNAP.position.copy(HAM_FLOOR); SNAP.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1).cross(V3(1, 0.25, 0).normalize()), V3(1, 0.25, 0).normalize(), V3(0, 0, 1))); return; }
  const d = J.wrR.clone().sub(J.elR).normalize(), up = ap(J.Mc, 0, 0, 1); const y = t > at('s018e', 0.3) ? up.clone().lerp(ap(J.Mc, -0.3, 0.4, 1), 0.3).normalize() : V3(1, 0.25, 0).normalize().lerp(up, ss((t - T.grab - 0.15) / 0.6)).normalize();
  const z = d.clone().addScaledVector(y, -d.dot(y)).normalize(), x = y.clone().cross(z); const qH = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)), pH = J.wrR.clone().addScaledVector(d, 0.08), u = ss((t - T.grab - 0.02) / 0.6);   /* the hammer stays put until the hand has closed on it, then rises smoothly into the grip */   // lifted off the floor into the closing hand, never teleported
  const qF = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1).cross(V3(1, 0.25, 0).normalize()), V3(1, 0.25, 0).normalize(), V3(0, 0, 1)));
  SNAP.quaternion.copy(qF).slerp(qH, u); SNAP.position.copy(HAM_FLOOR).lerp(pH, u); }
shot('s018a', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  look(V3(-2.2, 1.6, 3.1), V3(0.9, 4.6, 0.3), 22);   /* the high corner: his whole figure walks into the light shaft */
  forgeOut(t, 23, { nailEmpty: true });
});
// s018b: insert on his hands: both gloves come off and drop; marks: brass freckle, glass nail, rubber knuckle; the right palm plain, turned up
shot('s018b', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  const J = rig('K', story(t)); const c = J.wrL.clone().lerp(J.wrR, 0.5);
  for (const s of ['L', 'R']) { const H2 = GLV[s], u = clamp((t - T.glOff) / 0.25, 0, 1); if (u <= 0) continue; const d = J['wr' + s].clone().sub(J['el' + s]).normalize();
    const p = J['wr' + s].clone().addScaledVector(d, 0.08 + 0.1 * u).add(V3(0, 0, -0.5 * u * u)); p.z = Math.max(p.z, 0.03); poseGlove(H2, p, d.clone().lerp(V3(0, 0, -1), u).normalize(), V3(0, 0, -1), 0.25); }
  look(c.clone().add(ap(J.Y, 0.85, -0.5, 0.5)), c.clone().add(V3(0, 0, -0.1)), 34);
  forgeOut(t, 24, { nailEmpty: true }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(186,182,196)'; g.fillRect(0, 0, W, H); g.restore();   // the close white gloves bloom flat: bring them down
});
// s018c: extreme close: bare right fingers close on the snapped handle; the purple ring ticks 1, 2..., the crosshatch begins to shimmer
shot('s018c', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  const J = rig('K', story(t)); const p = J.wrR.clone().addScaledVector(J.wrR.clone().sub(J.elR).normalize(), 0.08);
  look(p.clone().add(ap(J.Y, 0.5, -0.62, 0.38)), p.clone().add(V3(0, 0, 0.04)), 32);
  forgeOut(t, 25, { nailEmpty: true });
  FX.touchCount(k, { t0: 0.2, at: p, r: 170, color: 'purple', pace: 'slow', fadeAt: 99, tint: '#e8eef8' });
  const sh = clamp((k - 0.6) / 0.4, 0, 1); if (sh > 0) { const [x, y] = chdXY(SNAP.localToWorld(V3(0, 0.3, 0))); const r = rng(Math.floor(k * 12)); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { g.globalAlpha = sh * r(); g.fillStyle = '#e8f0ff'; FX.star4(g, x + (r() - 0.5) * 200, y + (r() - 0.5) * 140, 6 + r() * 10, '#e8f0ff'); } g.restore(); }
});
const LIW = V3();
// s018d: on "3" a small bare hand (Lilia's) closes on his LEFT wrist over the brass freckle; the ring snaps to her yellow; the shimmer dies
shot('s018d', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  chdVis(LI, true); LI._c.clear(); const w = kWrist(t); CK.hold(LI, 'R', tt => [kWrist(tt).add(V3(0, 0, 0.05)), ss((tt - T.lilia + 0.15) / 0.15)]); castFace(LI, LI.face0 || [[[0, 'normal, sad, frown']], [], []], [], t); CK.pose(LI, t);
  if (t > T.lilia - 0.05) CK.fit(LI, 'R', t, w.clone().add(V3(0, 0, 0.035)), CK.palmAt(LI, 'R'));
  { const tf = Math.max(t, T.lilia + 0.15), L = CK.rigC(LI, tf), K = rig('K', story(tf)), d = L.hip.clone().sub(kWrist(tf)); d.z = 0; d.normalize(); const pp = V3(-d.y, d.x, 0);
    const cand = [1, -1].map(sd => w.clone().addScaledVector(pp, 0.32 * sd).addScaledVector(d, -0.05).add(V3(0, 0, 0.42))); const sc = c => Math.min(c.distanceTo(K.hip), c.distanceTo(L.hip), c.distanceTo(K.hc), c.distanceTo(L.hc));
    LIW.copy(w); const mid = K.hip.clone().lerp(L.hip, 0.5).setZ(0), ln = L.hip.clone().sub(K.hip).setZ(0).normalize(); let pr = V3(-ln.y, ln.x, 0); if (pr.dot(V3(-2.2, 1.6, 0).sub(mid)) > 0) pr.negate();   /* a medium two-shot across the line between them: her arm reaching from her body to his bare wrist, both faces in view */
    look(w.clone().addScaledVector(pr, 0.55).addScaledVector(ln, -0.15).add(V3(0, 0, 0.5)), w.clone().add(V3(0, 0, 0.02)), 32); }   /* the hand insert: his bare left wrist, her small hand closing on it */
  forgeOut(t, 26, { nailEmpty: true });
  const tc = k < 0.25 ? 'purple' : 'yellow'; FX.touchCount(k + 1.1, { t0: 0.2 + (k < 0.25 ? 0 : 0.0), at: LIW, r: 150, color: tc, pace: 'slow', fadeAt: 99, labels: k < 0.25 });
});
LI.face0 = [[[0, 'normal, sad, frown']], [at('s018e', 0.6)], [[0, 0.5, -0.3]]];
// s018e: back to the high corner: two small figures kneeling in the light, the hammer at his chest, her hand on his wrist; the drip keeps time
shot('s018e', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  chdVis(LI, true); LI._c.clear(); castFace(LI, LI.face0, [], t); CK.pose(LI, t); CK.fit(LI, 'R', t, kWrist(t).add(V3(0, 0, 0.035)), CK.palmAt(LI, 'R'));
  { const K = rig('K', story(t)), L = CK.rigC(LI, t), mid = K.hip.clone().lerp(L.hip, 0.5).setZ(0), ln = L.hip.clone().sub(K.hip).setZ(0).normalize(); let pr = V3(-ln.y, ln.x, 0); if (pr.dot(V3(-2.2, 1.6, 0).sub(mid)) > 0) pr.negate();
    const pv = pr.clone().addScaledVector(ln, 0.22).normalize(); look(mid.clone().addScaledVector(pv, 2.4).add(V3(0, 0, 1.5)), mid.clone().add(V3(0, 0, 0.45)), 24); }   /* high, but square to the line between them: side by side, never one behind the other */
  forgeOut(t, 27, { nailEmpty: true });
});
let LSIDE = -0.42;
// s019: insert: the snapped handle against the purple hoodie, the leather wrap worn in Bram's grip, his fingers in the grooves | tilt up the wall to the empty nail | pull out through the door
shot('s019', 0, (t, k) => {
  useSet('forge', 'dawn'); hideAll(); dawnRoom(t); kitiro(t, true, [K_KNEEL, K_KNEEL_YAW], kKneel); snapInHand(t);
  chdVis(LI, true); LI._c.clear(); const LH0 = LI.home; { const d = K_KNEEL.clone().sub(L_POS).setZ(0).normalize(), pp = V3(-d.y, d.x, 0); LI.home = [L_POS.clone().addScaledVector(pp, LSIDE).addScaledVector(d, -0.06), L_YAW - 0.15 * Math.sign(LSIDE)]; }   /* ch-c: half a head to her side in the end pull-out so the two heads don't merge and her arm reaches straight */
  castFace(LI, LI.face0, [], t); CK.pose(LI, t); CK.fit(LI, 'R', t, kWrist(t).add(V3(0, 0, 0.035)), CK.palmAt(LI, 'R')); LI.home = LH0;
  const J = rig('K', story(t)), p = J.wrR.clone();
  if (k < 2.6) { const u = EASE.io(k / 2.6); look(p.clone().add(ap(J.Y, 0.62 - 0.1 * u, -0.34, -0.02)), p.clone().add(V3(0, 0, 0.03)), 40 + 6 * u); forgeOut(t, 28, { nailEmpty: true }); }
  else if (k < 4.4) { const u = EASE.io((k - 2.6) / 1.8); look(V3(1.7, 2.9, 1.25 + 0.25 * u), V3(NAIL.x, NAIL.y, lerp(0.7, NAIL.z - 0.05, u)), 26 + 12 * u); forgeOut(t, 29, { nailEmpty: true }); }
  else { const u = EASE.io((k - 4.4) / 1.75); look(V3(2.2 + 1.2 * u, 3.4 - 1.6 * u, 1.3 + 1.2 * u), K_KNEEL.clone().add(V3(-0.1, 0, 0.5)), 30 - 8 * u); forgeOut(t, 30, { nailEmpty: true, front: true });
    if (k > 5.0) { const b = clamp((k - 5.0) / 1.1, 0, 1), [x, y] = [W * 0.86 - 900 * b * b, H * 0.25 - 300 * b + 40 * Math.sin(b * 40)]; g.save(); g.fillStyle = '#141018'; g.beginPath(); g.ellipse(x, y, 16, 10, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x - 30, y - 22 * Math.sin(k * 30)); g.lineTo(x + 6, y - 4); g.fill(); g.beginPath(); g.moveTo(x + 4, y); g.lineTo(x + 28, y - 22 * Math.sin(k * 30 + 1)); g.lineTo(x - 2, y - 4); g.fill(); g.restore(); } }
});

// ================================================================ frame
SH.sort((a, b) => a[0] - b[0]);
function renderFrame(t) {
  cache.clear(); for (const c of [BR, VY, LI, ...FOLK]) c._c.clear();
  const [i, k] = chdShot(SH, t); const [, , fn] = SH[i];
  ROPE.visible = false; PUDDLE.visible = false; ROOF_SPOT.visible = ROOF_BEAM.visible = false; RINGS.forEach(m => m.visible = false); CK.handVisible(VEY_HAND, false); VEY_ARM.visible = false; anvil(0, false); FORGE_LIVE.hammer.visible = true;
  fn(t, k);
}
GLV.L = makeGlove(); GLV.R = makeGlove(); gloveHide(GLV.L); gloveHide(GLV.R); CK.handVisible(VEY_HAND, false);
CK.qa([[BR, 0, at('s003')], [VY, 0, at('s003')]], 0, 0);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
