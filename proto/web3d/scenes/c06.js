// c06 "The statue" (absorb_touch, chunk 6, 59.38 s): Vey crosses the market square, nobody touches him; his mother's hands in a flashback; a child
// snatched away; "Nobody touches me. So I touch everything." He takes the fountain and grows to 3 m; Kirito steps in front of him: "I have a sister."
// Bram says no at the forge door; Vey walks up toward the mountain; the volcano; the old plaque on the bridge.
// Shot table: film/absorb_touch/shots/c06.yml (every shot at its t0/dur; merged rows split at the narration). Session ch-C.
// Sets: sets/square.js (town_square), sets/home.js (vey_flat = the kitchen, desaturated flashback), sets/forge.js (forge interior + lane at dusk),
// sets/town.js (mountain_town_night dusk, volcano_crater), sets/river.js (river_bridge dusk). Cast kit (Vey, Vey 13, his mother, Lilia, Bram, a child, townsfolk).
DUR = 59.38;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
//#include sets/square.js
//#include sets/home.js
//#include sets/forge.js
//#include sets/town.js
//#include sets/river.js
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
//#include lib/kmat.js
//#include lib/kmarks.js
const { P0, PK, CURL } = CK;

// ================================================================ the sets: one page, shown one at a time
const grabNew = f => { const b = new Set(scene.children); f(); return scene.children.filter(c => !b.has(c)); };
squareBuild(); homeBuild(); homeKitchen(false); buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); buildTown(); buildVolcano(); townLights(); buildRiver(); riverLights();
const SETS = { square: [], home: [], forge: [], town: [], river: [] };   // this chunk's own props per set (the sets themselves switch with xShow)
let curSet = null;
function useSet(name) {
  if (name === curSet) return; curSet = name;
  for (const k in SETS) for (const o of SETS[k]) o.visible = k === name;
  squareShow(false); homeShow(false); forgeShow(false); townShow(false); riverShow(false);
  ({ square: squareShow, home: homeShow, forge: forgeShow, town: townShow, river: riverShow })[name](true);
  if (name === 'forge') forgeSetVariant('ext_dusk'); if (name === 'town') townSetVariant('dusk'); if (name === 'river') riverSetVariant('dusk');
}
// the fountain (square, at the origin): every stone part within r 2.6 of the origin, plus the spray points; Vey takes it
// the fountain (square, centre at the origin): the set's handle SQUARE_FOUNTAIN { group, spray, spraying() }; Vey takes it

// ================================================================ plan (square, metres): Vey walks in from the south-west to the fountain rim
const VS = V3(-12.4, -5.6, 0), VE = V3(-3.05, -0.95, 0), VYAW = Math.atan2(VE.y - VS.y, VE.x - VS.x), VDIR = V3(Math.cos(VYAW), Math.sin(VYAW), 0);   // VS moved from (-12.5, -4.0): the straight walk went through the fish stall (ring r 7.2); now 1.3 m clear
const VL = VS.distanceTo(VE);
const V_ARRIVE = 10.6;                    // he reaches the fountain side
const TAKE0 = 27.62, TAKE1 = 37.0;        // palm on the rim .. he lets go (3 m tall)
const RIM = V3(-2.4, -0.76, 0.7);         // the rim point under his palm (before the basin sinks)
// The take (rework after critic round 5): Vey steps into the basin and lays his palm on the middle bowl (r 1.2, lip z 1.9); he stays STANDING and grows
// in three visible steps, so the bowl that was at his face ends at his hip; the water drains, the top bowl crumbles into him; a lamp post beside him for scale.
const DIRC = VE.clone().setZ(0).normalize(), P_IN = DIRC.clone().multiplyScalar(1.6), BOWL = DIRC.clone().multiplyScalar(1.12).setZ(1.96);   // on the top of the middle bowl's lip (r 1.1-1.2, z 1.90), not its outer edge
const rimAt = st => BOWL.clone();
const SIDE = window.SIDE ?? 1;   // which side of Vey the take cameras sit on (his right hand)
const vScale = t => 1.08 + 0.2175 * (ss((t - 28.7) / 0.3) + ss((t - 31.0) / 0.3) + ss((t - 32.0) / 0.3) + ss((t - 33.0) / 0.3));   // round 19: a first step already in s014   // three visible growth steps to x1.95 (~3.3 m, the script's 3 m; lead: x1.8-2.0)
const RIMC = [0.25, 0.5, 0.55, 0.6, 0.62];   /* fingers hooked over the bowl rim */
const LROLL = 1.45, SG = -1;   /* Vey's left palm turned up for the s022 hands insert */
const KX0 = V3(-9.5, -7.4, 0), KSTOP = V3(-4.75, -2.6, 0);   // Kirito walks in (s017) and stops ~2 m in front of Vey
const KSTALL = V3(-5.15, -4.3, 0), LSTALL = V3(-5.7, -4.55, 0), HSTALL = V3(-4.37, -5.72, 0);   // the hardware stall (pans and keys) and the siblings beside it

// ================================================================ characters
const KC = makeChar('K'); kmatChar(KC); setBare(KC, 'L', false); setBare(KC, 'R', false);
const vey = CK.person('vey', { home: [VS.clone(), VYAW], keys: [[0, P0()]] });
// the coat closes over dark trousers (the open coat over bare stone hips read as a crotch in the inserts): stone stays in the hands, face and chest
{ vey.skirts[0].o.open = 0.22; const TROU = toon('#26242c', '#0c0b10', { rim: '#c8d0ff', rimAmt: 0.7, mid: '#1a181f' }); for (const k of ['pelvis', 'tgL', 'tgR', 'shL', 'shR']) if (vey.o[k]) vey.o[k].material = TROU; }
vey.s = t => vScale(t);
const vey13 = CK.person('vey13', { home: [V3(2.0, 1.55, 0.22), Math.PI / 2], keys: [[0, P0()]] });
const vmom = CK.person('vey_mother', { home: [V3(2.0, 2.25, 0), -Math.PI / 2], keys: [[0, P0()]] });
const lil = CK.person('lilia14', { home: [LSTALL.clone(), 1.9], keys: [[0, P0()]] });
const bram = CK.person('bram', { home: [V3(3.75, 1.8, 0), 0], keys: [[0, P0()]] });
const kid = CK.person('child', { home: [V3(-2.2, -2.45, 0), 1.9], keys: [[0, P0({ hz: 0.7 })]] });
const kmom = CK.townsfolk(3, { female: true, umbrella: false, home: [V3(-2.55, -3.25, 0), 1.6], keys: [[0, P0()]] });
const book = CK.notebookProp();
const balloon = (() => { const G2 = new THREE.Group(); scene.add(G2); const b = M(geo(...ellipGeo(0.16, 0.16, 0.19)), toon('#e8302a', '#6a0a08', { rim: '#ffffff', rimAmt: 1 }), 0.006); scene.remove(b); b.position.z = 0.9; G2.add(b);
  const knot = M(geo(...ellipGeo(0.02, 0.02, 0.02)), toon('#e8302a', '#6a0a08'), 0.002); scene.remove(knot); knot.position.z = 0.7; G2.add(knot);
  const str = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.7, 4).rotateX(Math.PI / 2), flatM('#f4f0e8')); str.position.z = 0.35; G2.add(str); return G2; })();
// townsfolk around Vey's path: each steps aside as he comes (V parts like water), turns, stares; some walk off
const FOLK = [];
// turn a stepped-aside pose by dl (to stare back) while the hips and feet stay where the step put them: pose yaw rotates the local frame, so re-express the offset d
const turnKeep = (pose, d, dl) => { const c = Math.cos(dl), sn = Math.sin(dl), fx = d * c, fy = -d * sn; return PK(pose, { yaw: pose.yaw + dl, hx: fx, hy: fy, LF: [fx, fy + 0.11], RF: [fx, fy - 0.11], hp: 0.05 }); };
{ const r = rng(606);
  for (let i = 0; i < 24; i++) {
    const s = -5 + r() * 15, side = i % 2 ? 1 : -1, off = 0.7 + r() * 2.6, nrm = V3(-VDIR.y, VDIR.x, 0);
    const p0 = VS.clone().addScaledVector(VDIR, s).addScaledVector(nrm, side * off);
    if (Math.hypot(p0.x, p0.y) < 3.2 || Math.hypot(p0.x - KSTALL.x, p0.y - KSTALL.y) < 1.3) continue;
    const tPass = clamp(s / VL, 0, 1) * V_ARRIVE, yaw0 = Math.atan2(nrm.y * side, nrm.x * side) + (r() - 0.5) * 1.2;
    const awayYaw = Math.atan2(nrm.y * side, nrm.x * side) - yaw0, look = Math.atan2(-nrm.y * side, -nrm.x * side) - yaw0;
    const ch = CK.townsfolk(10 + i, { umbrella: false, home: [p0, yaw0] });
    const rr = r(), tA = Math.min(tPass - 1.2 - rr * 0.4, 0.05 + Math.max(0, s - 0.7) * 0.3 + rr * 0.12), st1 = clamp(1.3 - off, 0.12, 0.55);   /* the V opens as a wave ahead of him, inside s001; everyone clears a 2.6 m lane */
    const base = P0({ hp: 0.02 }), aside = PK(base, { yaw: awayYaw, hx: st1, LF: [st1 + 0.01, 0.11], RF: [st1 - 0.01, -0.11], hp: 0.0 });
    ch.keys = [[0, base], [tA, base], [tA + 0.35, PK(aside, { RF: [-0.02, -0.11], hx: 0.12 }), 'io'], [tA + 0.7, aside, 'io'], [tA + 1.3, turnKeep(aside, aside.hx, (look - awayYaw) * 0.8), 'io'], [99, turnKeep(aside, aside.hx, (look - awayYaw) * 0.8)]];
    ch.face = [[[0, 'normal, level, dash'], [tA - 0.15, 'normal, raised, o'], [tA + 1.6, 'normal, frown, dash']], [1 + r() * 3, 5 + r() * 4], [[tA - 0.2, side > 0 ? -0.6 : 0.6, 0]]];
    ch.tA = tA; ch.p0 = p0; FOLK.push(ch);
  } }
// s001 market crowd in his way: a dense band right on the first metres of his path; the front of the V opens ahead of him inside the 2.1 s shot (two steps for those standing in the lane)
{ const r = rng(717), nrm = V3(-VDIR.y, VDIR.x, 0);
  for (let i = 0; i < 26; i++) {
    const s = 0.7 + i * 0.22 + r() * 0.2, side = i % 2 ? 1 : -1, off = 0.25 + r() * 1.5;
    const p0 = VS.clone().addScaledVector(VDIR, s).addScaledVector(nrm, side * off);
    if (FOLK.some(f => f.p0.distanceTo(p0) < 0.62)) continue;
    const yaw0 = Math.atan2(nrm.y * side, nrm.x * side) + (r() < 0.5 ? Math.PI : 0) + (r() - 0.5) * 1.6;
    const awayYaw = Math.atan2(nrm.y * side, nrm.x * side) - yaw0, look = Math.atan2(-nrm.y * side, -nrm.x * side) - yaw0;
    const ch = CK.townsfolk(40 + i, { umbrella: false, home: [p0, yaw0] });
    const tA = 0.05 + Math.max(0, s - 0.7) * 0.3 + r() * 0.12, need = Math.max(0.3, 1.25 - off), inLane = need > 0.42, d1 = inLane ? need / 2 : need;
    const base = P0({ hp: 0.02 }), aside = PK(base, { yaw: awayYaw, hx: d1, LF: [d1 + 0.01, 0.11], RF: [d1 - 0.01, -0.11], hp: 0.0 });
    const far = PK(aside, { hx: need, LF: [need + 0.01, 0.11], RF: [need - 0.01, -0.11] }), end = inLane ? far : aside;
    ch.keys = [[0, base], [tA, base], [tA + 0.3, PK(aside, { RF: [-0.02, -0.11], hx: 0.12 }), 'io'], [tA + 0.6, aside, 'io']];
    if (inLane) ch.keys.push([tA + 0.85, PK(far, { RF: [d1 - 0.01, -0.11], hx: (d1 + need) / 2 }), 'io'], [tA + 1.1, far, 'io']);
    ch.keys.push([tA + 1.6, turnKeep(end, end.hx, (look - awayYaw) * 0.8), 'io'], [99, turnKeep(end, end.hx, (look - awayYaw) * 0.8)]);
    ch.face = [[[0, 'normal, level, dash'], [tA - 0.1, 'normal, raised, o'], [tA + 1.6, 'normal, frown, dash']], [1 + r() * 3, 5 + r() * 4], [[tA - 0.2, side > 0 ? -0.6 : 0.6, 0]]];
    ch.tA = tA; ch.p0 = p0; FOLK.push(ch);
  } }
// Kirito's marks at 17 (BIBLE): brass freckle L wrist (in the gap between glove cuff and sleeve), glass nail L index (through the worn glove tip), steel patch L shoulder,
// diamond chip L eyebrow; gloves on both hands
kmarks(KC, CK, { freckle: 1, glassNail: 1, rubber: 1, bark: 1, steelPatch: 0, diamond: 1, tungsten: 0, wornGlove: 1 });   // shared marks (lib/kmarks.js): age 17 after c05; the steel patch and tungsten stripe are under the hoodie (skin only), so they are off here
const K_ALL = () => Object.values(KC.o).filter(m => m && m.isObject3D).concat(KC.marks.all);
const C_ALL = ch => ch.all.concat(ch.o.face ? [ch.o.face] : [], ch.skirts.map(s => s.mesh), Object.values(ch.held).filter(Boolean));
function showC(ch, on) { for (const m of C_ALL(ch)) m.visible = on; }
function showK(on) { for (const m of Object.values(KC.o)) if (m && m.isObject3D) m.visible = on; showMarks(KC, on); }

// ================================================================ Vey: walk in, stand, speak, take the fountain, face Kirito
const VB = P0({ lean: 0.06, hp: 0.0 });
const vWalk = CK.walkKeys(0.0, 0, 14, { L: VL / 1.08 / 13.5, T: V_ARRIVE / 14, base: VB, arm: 0.6 });
{ const last = vWalk[vWalk.length - 1][1], f = (VL / 1.08) / ((last.LF[0] + last.RF[0]) / 2); for (const [, k] of vWalk) { k.hx *= f; k.LF = [k.LF[0] * f, k.LF[1]]; k.RF = [k.RF[0] * f, k.RF[1]]; } }
for (const [, k] of vWalk) { k.LH = [k.LH[0], 0.3, k.LH[2]]; k.RH = [k.RH[0], -0.3, k.RH[2]]; }   // hands swing clear of the coat
const VSTAND = PK(VB, { hx: 0, LF: [0, 0.11], RF: [0, -0.11], LH: [0.04, 0.29, 0.72], RH: [0.04, -0.29, 0.72] });
const VK = kw => PK(VSTAND, kw);
const FLEX = 0.9;   // wrist bent back: the palm lies flat on the rim
vey.keys = vWalk.concat([
  [11.0, VSTAND], [11.5, VK({ RH: [0.34, -0.2, 1.02], RHc: CURL.open, puR: 1, RHf: 0.2 }), 'io'], [12.9, VK({ RH: [0.35, -0.2, 1.03], RHc: CURL.open, puR: 1, RHf: 0.2 })], [13.4, VSTAND, 'io'], [19.0, VSTAND], [19.55, VK({ hp: 0.25, hyw: -0.5, RH: [0.3, -0.3, 0.86], RHc: CURL.open, RHr: 0.3 }), 'io'], [19.95, VK({ hp: 0.25, hyw: -0.5, RH: [0.32, -0.3, 0.88], RHc: CURL.open })],
  [20.6, VK({ hp: 0.3, hyw: -0.4, RH: [0.28, -0.3, 0.86], RHc: CURL.fist }), 'io'], [21.4, VK({ hp: 0.1, RHc: CURL.fist })], [22.6, VK({ hp: -0.05 })],
  [23.7, VK({ hp: -0.02, hyw: 0.0 })], [27.0, VK({})],
  [27.38, VK({})], [27.62, VK({ RH: [0.36, -0.12, 1.76], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.2, hp: -0.25 }), 'io'],   // inside the basin (home P_IN): the palm up on the bowl lip
  [31.0, VK({ RH: [0.36, -0.12, 1.76], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.2, hp: -0.25 })], [31.3, VK({ RH: [0.27, -0.12, 1.31], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.1, hp: -0.05 }), 'out'],
  [32.0, VK({ RH: [0.27, -0.12, 1.31], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.1, hp: -0.05 })], [32.3, VK({ RH: [0.21, -0.12, 1.03], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.08, hp: 0.1 }), 'out'],
  [33.0, VK({ RH: [0.21, -0.12, 1.03], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.08, hp: 0.1 })], [33.3, VK({ RH: [0.17, -0.12, 0.85], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.06, hp: 0.2 }), 'out'],
  [TAKE1 - 0.2, VK({ RH: [0.17, -0.12, 0.85], RHc: RIMC, RHr: -1.45, RHf: FLEX, lean: 0.06, hp: 0.2 })],
  [TAKE1 + 0.6, VK({ hp: -0.1, LF: [0.1, 0.11], RH: [0.1, -0.24, 0.8] }), 'io'],
  [37.9, VK({ hp: 0.2, yaw: -1.4, LF: [0.12, 0.02], RF: [-0.02, -0.06] }), 'io'], [38.5, VK({ hp: 0.42, yaw: -2.68, LF: [0.05, -0.1], RF: [-0.05, 0.1] }), 'io'], [40.3, VK({ hp: 0.5, yaw: -2.68, hr: 0.18, LF: [0.05, -0.1], RF: [-0.05, 0.1] }), 'io'], [45.9, VK({ hp: 0.5, yaw: -2.68, hr: 0.18, LF: [0.05, -0.1], RF: [-0.05, 0.1] })], [46.5, VK({ hp: 0.55, yaw: -2.68, LF: [0.05, -0.1], RF: [-0.05, 0.1], LH: [0.44, 0.27, 0.96], LHc: CURL.open, LHr: LROLL }), 'io'], [48.4, VK({ hp: 0.55, yaw: -2.68, LF: [0.05, -0.1], RF: [-0.05, 0.1], LH: [0.45, 0.27, 0.97], LHc: CURL.open, LHr: LROLL })], [49.4, VK({ hp: 0.45, yaw: -2.68, LF: [0.05, -0.1], RF: [-0.05, 0.1] })],
  // forge door: crouching outside, pointing in past Bram at the hammer (home moves to the lane, see vHome)
  [49.45, P0({ hz: 0.4, lean: 0.85, hp: -0.55, LF: [0.22, 0.18], RF: [-0.28, -0.18], RH: [0.72, -0.29, 1.24], RHc: CURL.point, RHu: 1.4, poleR: [0.3, -1, -1], LH: [0.28, 0.26, 0.85] })], [52.3, P0({ hz: 0.4, lean: 0.85, hp: -0.5, LF: [0.22, 0.18], RF: [-0.28, -0.18], RH: [0.74, -0.29, 1.2], RHc: CURL.point, RHu: 1.4, poleR: [0.3, -1, -1], LH: [0.28, 0.26, 0.85] })], [53.1, P0({ hz: 0.4, lean: 0.75, hp: -0.3, LF: [0.22, 0.18], RF: [-0.28, -0.18], LH: [0.28, 0.26, 0.85], RH: [0.3, -0.25, 0.85] }), 'out'], [54.0, P0({ hz: 0.42, lean: 0.72, hp: -0.25, LF: [0.22, 0.18], RF: [-0.28, -0.18], LH: [0.28, 0.26, 0.85], RH: [0.3, -0.25, 0.85] })],
  [54.05, P0({ lean: 0.08 })]]);
// the walk up the road (s026) is its own short walk
{ const wk = CK.walkKeys(54.05, 0, 4, { L: 0.8, T: 0.42, base: P0({ lean: 0.08 }), arm: 0.5 }); vey.keys = vey.keys.concat(wk.slice(1)); }
vey.fo = { L: () => [V3(), 0], R: () => [V3(), 0] };   // feet grow with him in the take (not a slide); QA skips feet with a foot override
const FACE_IN = Math.atan2(-DIRC.y, -DIRC.x);   // facing the fountain's centre (VYAW moved with VS; at the basin he faces the fountain, not the walk direction)
vey.home = t => t < 10.95 ? [VS.clone(), VYAW] : t < 27.385 ? [VE.clone(), FACE_IN] : t < 49.43 ? [DIRC.clone().multiplyScalar(1.6 + 0.42 * clamp((vScale(t) - 1.08) / 0.87, 0, 1)), FACE_IN] :   /* he leans back as he grows so the arm stays out to the rim instead of folding at his chest */ t < 54.04 ? [V3(5.55, 1.8, 0), Math.PI] :   /* on the door axis, facing straight in: his head sits inside the opening (from the side it went behind the jamb) */ [V3(0.4, 21.5, townZ(21.5)), Math.PI / 2];
vey.face = [[[0, 'normal, level, dash'], [3.7, 'wide, sad, dash'], [5.6, 'normal, level, dash'], [10.7, 'normal, sad, dash'], [19.5, 'normal, raised, dash'], [20.2, 'normal, sad, dash'], [22.6, 'rage, frown, zigzag'],
  [27.3, 'rage, frown, zigzag'], [TAKE1, 'rage, frown, dash'], [38.9, 'normal, raised, dash'], [41.0, 'normal, level, dash'], [48.55, 'wide, sad, frown'], [49.45, 'normal, level, dash'], [53.2, 'normal, frown, dash'], [54.04, 'normal, level, dash']],
  [2.0, 5.1, 8.5, 12.0, 17.5, 21.9, 30.4, 39.6, 44.0, 51.1, 53.6], [[3.9, 0.5, 0.1], [4.6, 0.0, 0.0], [19.5, 0.3, -0.6], [22.6, 0.0, 0.0], [38.9, 0.0, -0.6], [48.6, 0.6, -0.4], [48.95, 0.0, -0.1], [49.6, 0.4, 0.2]]];
const VLINE = [[23.73, 0.025, [0.0, 0.17, 0.28, 0.42, 0.44, 0.53, 0.58, 1.0, 1.0, 1.0, 1.0, 0.81, 0.36, 0.9, 1.0, 0.6, 0.65, 0.47, 0.14, 0.17, 0.19, 0.34, 0.69, 0.43, 0.08, 0.16, 0.22, 0.26, 0.23, 0.16, 0.18, 0.22, 0.23, 0.16, 0.1, 0.05, 0.07, 0.04, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02, 0.18, 0.17, 0.22, 1.0, 0.86, 0.62, 0.55, 0.32, 0.17, 0.05, 0.01, 0.0, 0.0, 0.04, 0.01, 0.08, 0.24, 0.57, 0.78, 0.75, 0.13, 0.15, 0.33, 0.96, 0.82, 0.3, 0.18, 0.23, 0.83, 0.6, 0.83, 0.44, 0.15, 0.46, 0.74, 0.6, 0.16, 0.07, 0.28, 0.27, 0.19, 0.11, 0.09, 0.11, 0.08, 0.02, 0.0, 0.0, 0.0, 0.0]],
  [40.30, 0.025, [0.0, 0.0, 0.46, 0.74, 0.8, 1.0, 1.0, 0.84, 0.8, 0.97, 0.89, 0.96, 0.28, 0.18, 0.03, 0.75, 0.58, 0.82, 0.86, 0.62, 0.58, 0.6, 0.62, 0.49, 0.28, 0.27, 0.31, 0.19, 0.1, 0.02, 0.0, 0.0, 0.0, 0.0]]];
const KLINE = [41.80, 0.025, [0.0, 0.01, 0.9, 1.0, 1.0, 0.96, 0.85, 0.89, 0.93, 0.72, 0.19, 0.66, 0.68, 0.41, 0.28, 0.33, 0.35, 0.9, 0.8, 0.48, 0.44, 0.34, 0.07, 0.27, 0.55, 0.48, 0.18, 0.14, 0.18, 0.16, 0.05, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0]];
function envAt(L, t) { const i = Math.round((t - L[0] + L[1]) * 30); return i < 0 || i >= L[2].length ? -1 : L[2][i]; }
const lipW = (L, t) => { const v = envAt(L, t); return v < 0 ? null : v > 0.62 ? 'shout' : v > 0.22 ? 'o' : null; };   // between syllables the base mouth stays (the rage zigzag), not a neutral dash
function faceNow(track, t) { const [keys] = track; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++; return keys[i][1]; }
function withLips(ch, lines, t) { const f = ch._face0 || (ch._face0 = ch.face); let w = null; for (const L of lines) { w = lipW(L, t) || w; } const fw = faceNow(f, t); ch.face = [[[0, w ? fw.replace(/,[^,]*$/, ', ' + w) : fw]], f[1], f[2]]; }

// ================================================================ Kirito and Lilia
Object.assign(EMO, { grim: { lid: 0.1, tilt: 0.12, lidB: 0.04, open: 1, pup: 0.95, lx: 0, ly: 0, by: 0.094, bin: -0.026, bout: 0.012, arch: -0.002, mouth: 'line' } });
EMO.grimO = Object.assign({}, EMO.grim, { mouth: 'o' });
const KB = P({ cL: 0.5, cR: 0.5, hz: 0.85, lean: 0.04, hp: 0.06, LF: [0.05, 0.13], RF: [-0.04, -0.13], LH: [0.03, 0.2, 0.72], RH: [0.03, -0.2, 0.72], poleL: [-0.4, 0.3, -1], poleR: [-0.4, -0.3, -1], idle: 1 });   /* arms down by his sides: the hands at hip height with elbows out read as hands on hips (cocky), not grim */
const KYAW_IN = Math.atan2(KSTOP.y - KX0.y, KSTOP.x - KX0.x), KWL = KX0.distanceTo(KSTOP);
function kHome(t) { if (t < 30) return [KSTALL.clone(), 1.2]; return [KX0.clone(), KYAW_IN]; }
{ const steps = 8, T = 0.55, t0 = 35.4, keys = [[0, KB], [2.3, KB], [2.6, add(KB, { yaw: 0.9, hyw: 0.5, hp: 0.0 }), 'io'], [3.4, add(KB, { yaw: 1.3, hyw: 0.4, hp: -0.02 }), 'io'], [29.9, add(KB, { yaw: 1.3, hyw: 0.4 })]];
  let lf = 0, rf = 0; keys.push([30.01, KB], [t0, KB]);
  for (let i = 0; i < steps; i++) { const left = i % 2 === 0, stance = left ? rf : lf, tgt = i === steps - 1 ? stance : stance + (i === 0 ? KWL / (steps - 1) * 0.5 : KWL / (steps - 1));
    keys.push([t0 + (i + 0.5) * T, add(KB, { hx: stance + 0.03, hz: 0.87, LF: [left ? (lf + tgt) / 2 : lf, 0.13], RF: [left ? rf : (rf + tgt) / 2, -0.13], LH: [left ? -0.1 : 0.16, 0.21, 0.74], RH: [left ? 0.16 : -0.1, -0.21, 0.74] }), 'io']);
    if (left) lf = tgt; else rf = tgt; keys.push([t0 + (i + 1) * T, add(KB, { hx: (lf + rf) / 2, hz: 0.84, LF: [lf, 0.13], RF: [rf, -0.13] }), 'io']); }
  const tE = t0 + steps * T, at = (kw) => add(KB, Object.assign({ hx: lf, LF: [lf + 0.02, 0.13], RF: [lf - 0.04, -0.13] }, kw));
  keys.push([38.9, at({ hp: -0.25 })], [40.3, at({ hp: -0.42, cL: 0.75, cR: 0.75 }), 'io'], [41.8, at({ hp: -0.55, cL: 0.85, cR: 0.85 })], [43.3, at({ hp: -0.5, cL: 0.85, cR: 0.85 })], [46.4, at({ hp: -0.5, RH: [0.16, -0.24, 0.92], cR: 0.6 })], [46.75, at({ hp: -0.5, RH: [0.32, -0.16, 1.12], cR: 0.25, prR: 1.2 }), 'io'], [60, at({ hp: -0.5, RH: [0.16, -0.24, 0.92], cR: 0.6 })]);
  KEYS = { K: keys }; }
K_FACE = [[[0, 'calm'], [2.35, 'shock', 0.1], [3.4, 'irrit', 0.3], [35.4, 'grim', 0.2], [38.9, 'grim'], [48.5, 'grim']], [1.4, 4.0, 37.0, 40.9, 44.6, 47.9], [[2.3, -0.7, 0.0], [3.5, -0.4, 0.0], [38.9, 0.0, 0.8], [41.7, 0.0, 0.9]]];
{ const k = K_FACE[0]; for (let f = 0; f < KLINE[2].length; f++) { const v = KLINE[2][f]; k.push([KLINE[0] + f / 30 - KLINE[1], v > 0.3 ? 'grimO' : 'grim', 0.02]); } k.push([43.0, 'grim', 0.1]); k.sort((a, b) => a[0] - b[0]); }
lil.keys = [[0, P0({ LH: [0.22, 0.12, 0.98], RH: [0.26, -0.06, 0.98], LHc: CURL.hold, RHc: CURL.pinch, LHr: 1.2, hp: 0.35, poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] })],
  [2.35, P0({ LH: [0.22, 0.12, 0.98], RH: [0.26, -0.06, 0.98], LHc: CURL.hold, RHc: CURL.pinch, LHr: 1.2, hp: 0.35, poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] })],
  [2.8, P0({ yaw: 0.9, hyw: 0.4, LH: [0.18, 0.1, 1.05], RH: [0.2, -0.04, 1.05], LHc: CURL.hold, RHc: CURL.hold, LHr: 1.2, hp: -0.05, poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] }), 'io'],
  [99, P0({ yaw: 0.9, hyw: 0.4, LH: [0.14, 0.1, 1.08], RH: [0.16, -0.06, 1.08], LHc: CURL.hold, RHc: CURL.hold, LHr: 1.2, hp: -0.05, poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] })]];
lil.home = t => t < 30 ? [LSTALL.clone(), 1.9] : [V3(-7.6, -6.9, 0), 0.75];
lil.face = [[[0, 'normal, level, dash'], [2.3, 'normal, raised, o'], [3.3, 'normal, level, dash'], [30, 'normal, sad, dash']], [1.8, 5.5, 41.2, 45.0], [[2.3, 0.6, 0.0]]];
// the child and her mother (s010), Bram (forge door), Vey at 13 and his mother (flashback)
kid.keys = [[0, P0({ hz: 0.7 })], [19.4, P0({ hz: 0.7, RH: [0.3, -0.1, 0.95], RHc: CURL.open, lean: 0.2, hp: -0.3, LH: [0.0, 0.2, 0.9], LHc: CURL.grip })], [19.75, P0({ hz: 0.7, RH: [0.42, -0.06, 1.12], RHc: CURL.open, lean: 0.28, hp: -0.35, LH: [0.0, 0.2, 0.95], LHc: CURL.grip }), 'io'],
  [19.95, P0({ hz: 0.7, RH: [0.2, -0.1, 1.2], RHc: CURL.open, lean: -0.2, hp: 0.1, air: 0.7, LFa: [0.05, 0.1, -0.55], RFa: [0.05, -0.1, -0.55], LH: [0.0, 0.3, 1.1], LHc: CURL.open }), 'out'], [21, P0({ hz: 0.7, air: 0.7, lean: -0.2, LFa: [0.05, 0.1, -0.55], RFa: [0.05, -0.1, -0.55] })]];
kid.face = [[[0, 'happy, raised, smile'], [19.9, 'wide, raised, o']], [19.5], [[19.4, 0.3, 0.3]]];
kid.home = t => { const k = EASE.out(clamp((t - 19.9) / 0.35, 0, 1)); return [V3(-2.2 - 0.3 * k, -2.45 - 0.4 * k, 0.62 * k), 1.9]; };
kmom.keys = [[0, P0()], [19.7, P0({ hp: 0.2 })], [19.9, P0({ lean: 0.5, hp: 0.3, LH: [0.55, 0.15, 0.6], RH: [0.55, -0.15, 0.6], LHc: CURL.grip, RHc: CURL.grip }), 'snap'], [20.2, P0({ lean: -0.1, hp: -0.1, LH: [0.25, 0.15, 1.2], RH: [0.25, -0.15, 1.2] }), 'out'], [21, P0({ lean: -0.1, LH: [0.25, 0.15, 1.2], RH: [0.25, -0.15, 1.2] })]];
kmom.face = [[[0, 'normal, level, dash'], [19.7, 'wide, raised, o']], [], []];
const BB = CK.P0({ lean: 0.12, hp: -0.12, hz: 0.77, LH: [0.06, 0.26, 0.72], RH: [0.06, -0.26, 0.72] });
bram.keys = [[0, BB], [52.3, CK.PK(BB, { hp: -0.18 })], [52.75, CK.PK(BB, { hp: -0.18, RH: [0.25, -0.45, 1.0], RHc: CURL.grip, twist: -0.3 }), 'io'], [53.05, CK.PK(BB, { hp: -0.1, RH: [0.35, 0.1, 1.0], RHc: CURL.grip, twist: 0.3 }), 'snap'], [60, CK.PK(BB, { RH: [0.35, 0.1, 1.0] })]];
bram.face = [[[0, 'normal, frown, dash'], [52.85, 'normal, frown, o'], [53.0, 'normal, frown, dash']], [50.6, 53.6], [[49.5, 0.3, 0.3]]];
vey13.keys = [[0, P0({ hz: 0.52, lean: 0.1, LF: [0.38, 0.12], RF: [0.36, -0.12], RH: [0.4, -0.06, 1.09], RHc: CURL.open, RHr: 0.5, LH: [0.3, 0.2, 0.95], hp: 0.1 })],
  [15.2, P0({ hz: 0.52, lean: 0.12, LF: [0.38, 0.12], RF: [0.36, -0.12], RH: [0.4, -0.06, 1.09], RHc: CURL.open, RHr: 0.5, LH: [0.3, 0.2, 0.95], hp: 0.15 })], [15.7, P0({ hz: 0.52, lean: 0.1, LF: [0.38, 0.12], RF: [0.36, -0.12], RH: [0.3, -0.1, 1.07], RHc: CURL.relax, LH: [0.3, 0.2, 0.95], hp: 0.3 }), 'io'], [60, P0({ hz: 0.52, lean: 0.1, LF: [0.38, 0.12], RF: [0.36, -0.12], RH: [0.3, -0.1, 1.07], LH: [0.3, 0.2, 0.95], hp: 0.3 })]];
CK.hold(vey13, 'R', tt => [V3(2.1, 1.84 - 0.12 * ss((tt - 15.8) / 0.6), 0.8), 1]);   /* round 16: closer so the forearm lies on the table in view; after she lets go the hand stays out 0.5 s, then slides back */   /* after she lets go his hand slides back along the tabletop; lifting it off showed a hand floating over the table with the arm hidden behind it */   /* his open hand lies on the tabletop (the 13-year-old's scale put the keyed hand under it); it drifts back to his lap after she lets go */
vey13.face = [[[0, 'normal, sad, dash'], [15.3, 'closed, sad, dash'], [15.8, 'normal, sad, dash']], [14.0, 17.6], [[13.1, 0.0, 0.5], [15.6, -0.4, -0.4]]];
vmom.keys = [[0, P0({ lean: 0.2, hp: 0.25, RH: [0.45, -0.1, 0.95], RHc: CURL.hold, LH: [0.3, 0.2, 0.9] })], [14.9, P0({ lean: 0.2, hp: 0.25, RH: [0.45, -0.1, 0.95], RHc: CURL.hold, LH: [0.3, 0.2, 0.9] })],
  [15.3, P0({ lean: 0.1, hp: 0.1, RH: [0.2, -0.2, 0.8], RHc: CURL.relax })], [15.9, P0({ yaw: 2.6, lean: 0.05, hp: 0.3, RH: [0.1, -0.2, 0.8] }), 'io'], [60, P0({ yaw: 2.6, lean: 0.08, hp: 0.35, RH: [0.25, -0.15, 0.9], LH: [0.25, 0.15, 0.9] })]];
vmom.face = [[[0, 'closed, sad, frown']], [], []];

// ================================================================ props of this chunk
const PARTS = {};
{ const r = rng(66);
  // flashback kitchen: a table and two chairs (the set's kitchen has none)
  const wood = toon('#8a6a4a', '#2a1a0e', { rim: '#ffd0a0', rimAmt: 0.5, mid: '#5a4430' });
  const tab = grabNew(() => { box(1.0, 0.8, 0.05, wood, [2.0, 1.9, 0.74], 0.006); for (const [dx, dy] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) box(0.05, 0.05, 0.72, wood, [2.0 + dx, 1.9 + dy, 0.36], 0.004);
    for (const [y, yaw] of [[1.4, 0], [2.4, Math.PI]]) { box(0.42, 0.4, 0.04, wood, [2.0, y, 0.46], 0.004); for (const [dx, dy] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) box(0.035, 0.035, 0.45, wood, [2.0 + dx, y + dy, 0.22], 0.003); box(0.42, 0.04, 0.45, wood, [2.0, y + (yaw ? 0.19 : -0.19), 0.7], 0.004); }
    // a wall clock and a dripping tap glint (live in the overlay)
    const clk = cyl(0.16, 0.03, toon('#f4ecd8', '#8a8070', { rim: '#ffffff' }), [3.55, 1.6, 1.9], 0.004, 24); clk.rotation.y = Math.PI / 2; PARTS.clock = clk; });
  SETS.home.push(...tab);
  // square: broken pipe + water plume after the take, roller shutters over three stalls, a cat, a rolling apple, a fallen umbrella
  const sq = grabNew(() => {
    PARTS.pipe = cyl(0.09, 0.3, toon('#5a5e66', '#1a1c20', { rim: '#ffffff', rimAmt: 0.8 }), [0, 0, 0.15], 0.004, 14);
    const n = 260, pp = new Float32Array(n * 3), gP = new THREE.BufferGeometry(); gP.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    PARTS.plume = new THREE.Points(gP, new THREE.PointsMaterial({ color: hex('#e8f4ff'), size: 0.07, transparent: true, opacity: 0.85, depthWrite: false })); PARTS.plume.frustumCulled = false; scene.add(PARTS.plume); PARTS.plumeSeeds = Array.from({ length: n }, () => [r(), r(), r()]);
    PARTS.shutters = [1, 3, 5].map((i, k) => { const a = -0.4 + i * 0.75, R = 7.2, x = Math.cos(a) * (R + 0.45), y = Math.sin(a) * (R + 0.45);
      const m = box(2.0, 0.05, 1.5, toon('#8a8e96', '#2a2e34', { rim: '#ffffff', rimAmt: 0.5, mid: '#5a5e66', map: texCanvas(64, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y2 = 0; y2 < h; y2 += 12) c.fillRect(0, y2, w, 3); }) }), [x, y, 2.6], 0.004);
      m.rotation.z = a + Math.PI / 2; m.userData.a = a; m.userData.t0 = 21.0 + k * 0.35; return m; });
    PARTS.cat = (() => { const G2 = new THREE.Group(); scene.add(G2); const cm = toon('#2a2428', '#0a0808', { rim: '#ffd0a0', rimAmt: 0.8 });
      const b = M(geo(...ellipGeo(0.2, 0.08, 0.08)), cm, 0.004); scene.remove(b); b.position.z = 0.2; G2.add(b); const h = M(geo(...ellipGeo(0.07, 0.07, 0.065)), cm, 0.003); scene.remove(h); h.position.set(0.22, 0, 0.28); G2.add(h);
      for (const sd of [-1, 1]) { const e = M(new THREE.ConeGeometry(0.03, 0.06, 4).rotateX(Math.PI / 2), cm, 0.002); scene.remove(e); e.position.set(0.22, sd * 0.04, 0.35); G2.add(e); }
      const tl = M(geo(...tubeGeo([V3(-0.18, 0, 0.22), V3(-0.3, 0, 0.32), V3(-0.36, 0, 0.42)], 0.018, 6)), cm, 0.002); scene.remove(tl); G2.add(tl); return G2; })();
    PARTS.apple = M(new THREE.SphereGeometry(0.06, 12, 10), toon('#d83a2a', '#5a1008', { rim: '#ffffff', rimAmt: 0.6 }), 0.003);
    PARTS.umb = CK.umbrella(4); });
  SETS.square.push(...sq, PARTS.umb);
  // a street lamp beside the basin: the height reference while he grows (4 m to the lantern); on the side away from the child's spot (it stood inside her at sd +1.9)
  { const sd = V3(-DIRC.y, DIRC.x, 0), at = DIRC.clone().multiplyScalar(2.9).addScaledVector(sd, -1.9), iron = toon('#2a2c32', '#0a0a0c', { rim: '#d8dcff', rimAmt: 0.8 });
    const lamp = grabNew(() => { cyl(0.06, 3.9, iron, [at.x, at.y, 1.95], 0.006, 10); cyl(0.14, 0.25, iron, [at.x, at.y, 0.12], 0.006, 12); const lt = box(0.28, 0.28, 0.36, toon('#ffe6a8', '#8a6a30', { rim: '#ffffff' }), [at.x, at.y, 4.05], 0.006); box(0.36, 0.36, 0.05, iron, [at.x, at.y, 4.26], 0.004); });
    SETS.square.push(...lamp); PARTS.lampAt = at; PARTS.lampParts = lamp; }
  // the ghost hand (rule card, s015) and Lilia's warm ghost hand (s022): translucent hands posed in a hand frame
  const gm = toon('#e8eef8', '#8a96a8', { rim: '#ffffff', rimAmt: 1 }); gm.transparent = true; gm.opacity = 0.55; gm.depthWrite = false;
  PARTS.ghost = CK.makeHand([], gm, null, 0.0); PARTS.ghostM = gm;
  const lm = toon('#ffe8a0', '#c89a30', { rim: '#ffffff', rimAmt: 1 }); lm.transparent = true; lm.opacity = 0.0; lm.depthWrite = false;
  PARTS.lghost = CK.makeHand([], lm, null, 0.0); PARTS.lghostM = lm;
  // s006 near misses: five passers-by hands reach toward his stone hand and snap away a few cm short (people out of frame)
  PARTS.miss = [['#f0c8a0', '#3a6a9a'], ['#c89068', '#7a3a2a'], ['#e8b890', '#4a4a4a'], ['#a87050', '#2a6a4a'], ['#f4d0b0', '#8a6a2a']].map(([sk, cl]) => {
    const sm = toon(sk, '#6a4030', { rim: '#ffffff' }), slm = toon(cl, '#101820', { rim: '#ffffff' });
    const sl = M(geo(...capsuleGeo(3.0, 0.042, 0.05, 12, 4)), slm, 0.004); sl.visible = false;
    const H = CK.makeHand([], sm, null, 0.003); CK.handVisible(H, false); return { sl, H }; });
  // stone flowing up Vey's arm while he takes the fountain; the new crack on his jaw; grit and soot
  const cm2 = CK.CONC(); PARTS.flow = Array.from({ length: 26 }, () => { const m = M(CK.lumpGeo(0.05, 0.045, 0.04, Math.floor(r() * 999), 0.3, 10, 7), cm2, 0.003); m.visible = false; return { m, ph: r(), k: 0.6 + r() * 0.8 }; });
  PARTS.crack = M(new THREE.BufferGeometry(), flatM('#1a1816'), 0, false);
  { const dT = texCanvas(64, 64, (c) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,.8)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, 64, 64); });
    PARTS.puffs = Array.from({ length: 30 }, () => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dT, color: hex('#2a2622'), transparent: true, depthWrite: false, opacity: 0 })); sp.visible = false; scene.add(sp); return { sp, a: r() * 6.28, d: r(), h: r(), s: 0.4 + r() * 0.6 }; }); }
  // the child's ice cream on the bridge (s028)
  PARTS.ice = (() => { const G2 = new THREE.Group(); scene.add(G2); const cone = M(new THREE.ConeGeometry(0.035, 0.11, 12).rotateX(-Math.PI / 2), toon('#d8a050', '#6a4010', { rim: '#ffe0b0' }), 0.003); scene.remove(cone); cone.position.z = -0.03; G2.add(cone);
    const sc = M(new THREE.SphereGeometry(0.042, 12, 10), toon('#ffc0d0', '#a85a70', { rim: '#ffffff' }), 0.003); scene.remove(sc); sc.position.z = 0.04; G2.add(sc); return G2; })();
}
for (const ch of [kid, kmom]) ch.held = ch.held || {};
const kid2 = CK.person('child', { home: [V3(-3.4, 19.2, RIVER_DECK + 1.05 + 0.02), -Math.PI / 2], keys: [[0, P0({ hz: 0.42, lean: 0.05, LF: [0.38, 0.12], RF: [0.36, -0.12], RH: [0.3, -0.1, 1.0], RHc: CURL.grip, LH: [0.2, 0.25, 0.75] })]] });
kid2.face = [[[0, 'happy, level, smile']], [57.4, 58.6], []];
kid2.held.R = PARTS.ice; kid2.grip = { R: true };

// ================================================================ story time (the rule freeze)
function storyT(t) { if (t >= 29.49 && t < 30.7) return 29.49; return t; }
// ================================================================ the shots
const SH = [];
const S = (a, b, id, set, o) => SH.push(Object.assign({ a, b, id, set, dof: 0, fg: null, ov: null, hide: [] }, o));
const vAt = (t, k = 0.93) => { const J = CK.rigC(vey, t); return J; };
const kidPos = () => CK.rigC(kid, 19.6).hc;
// s001 high crane from the fountain side, he walks toward us; it sinks as the crowd opens in a V around the long dark coat
S(0.0, 2.1, 'c06_s001', 'square', { cam: (t, u) => { const e = EASE.io(u), p = VS.clone().addScaledVector(VDIR, VL * clamp(t / V_ARRIVE, 0, 1)), sd = V3(-VDIR.y, VDIR.x, 0); look(p.clone().addScaledVector(VDIR, 4.2).addScaledVector(sd, -1.0).add(V3(0, 0, 8.5 - 1.2 * e)), p.clone().addScaledVector(VDIR, 1.4), 24); }   /* steep crane (~60 deg): the lane opening in the crowd reads from above, his face stays hidden until s003 */ });
// s002 over the shoulder from behind the hardware stall: Kirito and Lilia turn as the coat passes behind them
S(2.1, 3.6, 'c06_s002', 'square', { cam: (t, u) => look(V3(-4.15, -2.95, 1.45), V3(-5.45, -4.5, 1.3), 30), dof: 2, fg: () => K_ALL().concat(C_ALL(lil), [book]) });
// s003 THE REVEAL: low, below his chin; the head turns with a grind; grit trickles; push to the eyes
S(3.6, 5.7, 'c06_s003', 'square', { cam: (t, u) => { const J = vAt(t), f = ap(J.Mh, 1, 0, 0), sdv = ap(J.Mh, 0, 1, 0); look(J.hc.clone().addScaledVector(sdv, 0.35).addScaledVector(f, 1.3 - 0.35 * EASE.io(u)).add(V3(0, 0, -0.42 + 0.2 * u)), J.hc.clone().add(V3(0, 0, 0.02)), 34 + 8 * EASE.io(u)); }, dof: 4, fg: () => C_ALL(vey) });
// s004 profile track at hip height alongside him; the name pops
S(5.7, 7.3, 'c06_s004', 'square', { cam: (t, u) => { const J = vAt(t), sd = V3(-VDIR.y, VDIR.x, 0); look(J.hip.clone().addScaledVector(sd, 1.2).addScaledVector(VDIR, 3.2).add(V3(0, 0, -0.2)), J.hip.clone().add(V3(0, 0, 0.6)), 30); }, dof: 1,
  ov: (t) => popText(t, 5.85, 'VEY', (() => { const J = vAt(t); return FX.project(J.hc.clone().add(V3(0, 0, 0.45))); })(), 120) });
// s005 insert: his hand swinging as he walks: concrete, a bolt through one knuckle, a glass sliver for a nail; "19"
S(7.3, 8.4, 'c06_s005', 'square', { cam: (t, u) => { const J = vAt(t), sd = V3(-VDIR.y, VDIR.x, 0); const pc = vey.hands.R.frame.Wr.clone().add(V3(0, 0, -0.07)); look(pc.clone().addScaledVector(sd, -0.95).addScaledVector(VDIR, 0.35).add(V3(0, 0, 0.02)), pc.clone().add(V3(0, 0, -0.1)), 32);   /* level, not up under the hem (the legs are hidden inside the long coat) */ }, dof: 6, fg: () => C_ALL(vey),
  ov: (t) => popText(t, 7.45, '19', [W * 0.72, H * 0.3], 150) });
// s006 track at hand height: every hand that comes near curves away; odometer "6 YEARS"
S(8.4, 10.78, 'c06_s006', 'square', { cam: (t, u) => { const J = vAt(t), sd = V3(-VDIR.y, VDIR.x, 0); look(J.wrR.clone().addScaledVector(sd, -1.6).add(V3(0, 0, 0.15)), J.wrR.clone().addScaledVector(VDIR, 0.5), 26); }, dof: 3, fg: () => C_ALL(vey).concat(PARTS.miss ? PARTS.miss.flatMap(({ sl, H }) => [sl, H.palm, ...H.f.flat(), ...H.th]) : []),
  ov: (t) => FX.odometer(t, { t0: 9.0, value: 6, suffix: ' YEARS', at: [W * 0.6, H * 0.22], anchor: vAt(t).wrR.clone(), size: 100, dur: 0.9, hold: 0.8 }) });
// s007 TOUCH COUNT, inverted: his open stone palm, a cold grey ring ticks once and waits
S(10.78, 13.07, 'c06_s007', 'square', { cam: (t, u) => { const h = vey.hands.R.frame, J = vAt(t), pc = h.Wr.clone().addScaledVector(h.d, 0.08); look(pc.clone().add(ap(J.Y, 0.45, -0.55, 0.42 - 0.05 * u)), pc, 36 + 4 * u); }, dof: 7, fg: () => C_ALL(vey),
  ov: (t) => { const h = vey.hands.R.frame; FX.touchCount(t, { t0: 11.6, at: h.Wr.clone().addScaledVector(h.d, 0.08), r: 190, color: 'grey', mode: 'empty', ticks: [0.45, 9, 9], fadeAt: 1.55 }); } });
// s008 flashback, desaturated, low from under the kitchen table: Vey at 13 holds out his hand; his mother holds it; the count fails; she lets go and turns to the sink
S(13.07, 15.95, 'c06_s008', 'home', { cam: (t, u) => look(V3(2.95 - 0.04 * u, 2.1, 1.28), V3(2.02, 1.66, 1.08), 22)   /* low, from under the table edge on the mother's side: the boy's face, his held-out hand, her hands over it */, dof: 1, ov: (t) => flashTint(t, 0) });
// s009 timelapse on the young face: warm ghost hand-prints glow one by one and the concrete crawls over each
S(15.95, 19.34, 'c06_s009', 'home', { cam: (t, u) => { const J = CK.rigC(vey13, t); look(J.hc.clone().add(ap(J.Mh, 0.95 - 0.3 * EASE.io(u), 0.1, 0.02)), J.hc.clone(), 34); }, dof: 4, fg: () => C_ALL(vey13), ov: (t) => { ghostPrints(t); flashTint(t, 1); } });
// s010 low at the child's height: she toddles to him and reaches; her mother snatches her up; the balloon floats away
S(19.34, 20.2, 'c06_s010', 'square', { cam: (t, u) => look(V3(-4.7, -2.75, 0.62), V3(-2.55, -1.75, 0.95), 24), dof: 1 });   /* side-on to the line child -> Vey: her reach and his figure in profile, clear of the lamp post */
// s010b insert: his stone fingers, half-open toward the child, close slowly on nothing; grit falls from the knuckles
S(20.2, 20.74, 'c06_s010b', 'square', { cam: (t, u) => { const h = vey.hands.R.frame; look(h.Wr.clone().addScaledVector(h.n, -0.5).add(V3(0.0, 0, 0.12)), h.Wr.clone().addScaledVector(h.d, 0.1), 36); }, dof: 6, fg: () => C_ALL(vey) });
// s011 wide pull-out: Vey small in an empty circle of cobbles; shutters rattle down; a cat runs
S(20.74, 22.55, 'c06_s011', 'square', { cam: (t, u) => { const e = EASE.io(u); look(VE.clone().add(V3(3.2 + 2.5 * e, -4.2 - 3.5 * e, 3.0 + 3.0 * e)), VE.clone().add(V3(0, 0, 0.9)), 24); } });
// s012 level close: his eyes harden; a new crack across the jaw with a tick; the mouth sets into the zigzag; the fountain soft behind
S(22.55, 23.73, 'c06_s012', 'square', { cam: (t, u) => { const J = vAt(t), f = ap(J.Mh, 1, 0, 0); look(J.hc.clone().addScaledVector(f, 1.05 - 0.2 * u).add(V3(0, 0, -0.05)), J.hc.clone(), 38); }, dof: 5, fg: () => C_ALL(vey).concat([PARTS.crack]) });
// s013 level close, slightly low: "Nobody touches me. So I touch everything."; grit falls from his lips on hard consonants
S(23.73, 27.39, 'c06_s013', 'square', { cam: (t, u) => { const J = vAt(t), f = ap(J.Mh, 1, 0, 0), sd = ap(J.Mh, 0, 1, 0); look(J.hc.clone().addScaledVector(f, 1.15).addScaledVector(sd, 0.25).add(V3(0, 0, -0.22)), J.hc.clone(), 34); }, dof: 5, fg: () => C_ALL(vey).concat([PARTS.crack]) });
// s014a TOUCH COUNT (Vey's, cold grey, 0.5 s): palm on the rim, 1-2-3, and the ring does not stop
S(27.39, 27.95, 'c06_s014a', 'square', { cam: (t, u) => { const sd = V3(-DIRC.y, DIRC.x, 0); look(BOWL.clone().addScaledVector(sd, SIDE * 0.65).addScaledVector(DIRC, 0.15).add(V3(0, 0, 0.3)), BOWL.clone().add(V3(0, 0, 0.03)), 34); }, dof: 6, fg: () => C_ALL(vey),
  ov: (t) => FX.touchCount(t, { t0: 27.4, at: BOWL.clone().add(V3(0, 0, 0.05)), r: 170, color: 'grey', pace: 'snap', mode: 'spin', tint: '#d8d4cc' }) });
// s014 very low at the basin: the carved stone flows up his arm; he grows; the camera tilts up to keep the head
S(27.95, 29.49, 'c06_s014', 'square', { cam: (t, u) => { const J = vAt(storyT(t)); const sd = V3(-DIRC.y, DIRC.x, 0); const m = J.hc.clone().lerp(BOWL, 0.5); look(m.clone().addScaledVector(sd, SIDE * 3.4).addScaledVector(DIRC, 0.2).setZ(1.75), m, 28); }   /* profile to the contact: his face, arm and the palm flat on the bowl rim in one line */, dof: 0 });
// s015 the world freezes mid-take: the ring wound back shows the rule on the real palm: 1-2-3, a pale ghost of the hand lifts away and turns to stone in the air
S(29.49, 30.7, 'c06_s015', 'square', { cam: (t, u) => { const sd = V3(-DIRC.y, DIRC.x, 0); look(BOWL.clone().addScaledVector(sd, SIDE * 0.75).addScaledVector(DIRC, -0.3).add(V3(0, 0, 0.1)), BOWL.clone().addScaledVector(DIRC, -0.05).add(V3(0, 0, 0.02)), 34); }   /* round 21: at rim height so the rim edge runs under the palm (from above the back of the hand read as a palm held up) */, dof: 5, fg: () => C_ALL(vey).concat(PARTS.ghost ? [PARTS.ghost.palm, ...PARTS.ghost.f.flat(), ...PARTS.ghost.th] : []),
  ov: (t) => { FX.touchCount(t, { t0: 29.5, at: BOWL.clone().add(V3(0, 0, 0.05)), r: 170, color: 'grey', ticks: [0.12, 0.34, 0.56], tint: '#d8d4cc', fadeAt: 1.1 }); freezeEdge(t); } });
// s016 unfreeze: the palm stays down; the ring spins past three, faster; the fountain sinks like sand in an hourglass; push in on the arm
S(30.7, 33.4, 'c06_s016', 'square', { cam: (t, u) => { const J = vAt(storyT(t)), e = EASE.io(u), r = rimAt(storyT(t)), sd = V3(-DIRC.y, DIRC.x, 0), m = J.hc.clone().lerp(r, 0.55); look(r.clone().addScaledVector(sd, SIDE * (2.5 - 0.35 * e)).addScaledVector(DIRC, -0.4).setZ(r.z + 0.06), r.clone().addScaledVector(DIRC, -0.15).add(V3(0, 0, 0.12)), 30); }   /* round 14: just above rim height, side-on: the flat palm resting on the rim with fingers hooked over the edge (from high above it read as pointing) */   /* from above the rim: the flat palm on the stone reads as contact (from below it read as a finger-gun in the air) */   /* profile (DIRC, not the walk direction): head, arm and the palm on the rim stay in frame as he grows */, dof: 2, fg: () => C_ALL(vey),
  ov: (t) => FX.touchCount(t, { t0: 30.7 - 0.42, at: rimAt(t).add(V3(0, 0, 0.04)), r: 150, color: 'grey', pace: 'snap', mode: 'spin', tint: '#d8d4cc', fadeAt: 3.0 }) });
// s017 crane up from the stump to a high wide: 3 m tall, the square empty, an apple rolls into a puddle; far on the edge a small purple figure walks in; odometer 3 m
S(33.4, 38.9, 'c06_s017', 'square', { cam: (t, u) => { const e = EASE.io(clamp(u * 1.4, 0, 1)); look(V3(lerp(0.9, 4.5, e), lerp(-3.4, -9.5, e), lerp(0.6, 9.5, e)), V3(lerp(-1.4, -2.6, e), lerp(-0.4, -1.6, e), lerp(2.6, 1.8, e)), lerp(30, 20, e));   /* from low at the basin rim (his full height) up to the high wide */ },
  ov: (t) => FX.odometer(t, { t0: 37.3, value: 3, suffix: ' m', at: [W * 0.66, H * 0.2], anchor: vAt(storyT(t)).hc.clone().add(V3(0, 0, 0.35)), size: 100, dur: 0.8, hold: 0.7 }) });
// s018 over Vey's shoulder, high, down on Kirito (tiny against the 3 m frame); the push finds the brass freckle and the glass nail
S(38.9, 40.3, 'c06_s018', 'square', { cam: (t, u) => { const J = vAt(storyT(t)), back = ap(J.Y, -1, 0, 0), sd = ap(J.Y, 0, 1, 0), KJ = rig('K', t), e = EASE.io(u); const tg = KJ.hip.clone().add(V3(0, 0, 0.4)).lerp(KJ.wrL, e * 0.8);
  look(J.hc.clone().addScaledVector(back, 1.2).addScaledVector(sd, -0.9).add(V3(0, 0, 0.45)).lerp(KJ.wrL.clone().add(V3(0.5, 0.5, 1.0)), e * 0.55), tg, 26 + 14 * e); }, dof: 2, fg: () => K_ALL() });
// s019 low from Kirito's eye line past his shoulder: Vey's head against the grey sky: "You're like me."
S(40.3, 41.8, 'c06_s019', 'square', { cam: (t, u) => { const KJ = rig('K', t), J = vAt(storyT(t)), back = ap(KJ.Y, -1, 0, 0), sd = ap(KJ.Y, 0, -1, 0); look(KJ.hip.clone().addScaledVector(back, 0.35).addScaledVector(sd, 0.55).add(V3(0, 0, 0.05)), J.hc.clone().add(V3(0, 0, -0.25)), 20); }   /* from Kirito's hip, tilted up: only his shoulder low in the corner, Vey's head high against the sky */   /* from below Kirito's shoulder, tilted steeply up: Vey's head against the sky, Kirito's head low in frame */, dof: 3, fg: () => C_ALL(vey) });
// s020 high, Vey's eye line: Kirito looks straight up into the lens: "I have a sister." Far behind, out of focus, Lilia in the shadow of a stall
S(41.8, 43.3, 'c06_s020', 'square', { cam: (t, u) => { const KJ = rig('K', t), J = vAt(storyT(t)); look(J.hc.clone().lerp(KJ.hc, 0.35).add(V3(0, 0, -0.2)), KJ.hc.clone(), 32); }, dof: 5, fg: () => K_ALL() });
// s021 profile two-shot at ground level, the puddle reflecting both; the scale gap reads at once
S(43.3, 46.4, 'c06_s021', 'square', { cam: (t, u) => { const m = P_IN.clone().lerp(KSTOP, 0.5), d = P_IN.clone().sub(KSTOP).normalize(), pr = V3(-d.y, d.x, 0); look(m.clone().addScaledVector(pr, -6.2).add(V3(0, 0, 1.05)), m.clone().add(V3(0, 0, 1.45)), 22); }   /* from outside the basin at chest height: the rim sits below his knees; Kirito and the lamp post in frame for scale */ });
// s022 the two hands in one frame: Kirito's gloved right hand foreground left, Vey's stone hand behind right; a warm ghost of Lilia's small hand fades onto Kirito's
S(46.4, 48.53, 'c06_s022', 'square', { cam: (t, u) => { const kh = KC.o.glR.position.clone(), vh = vey.hands.L.frame.Wr.clone(), e = EASE.io(u), d = vh.clone().sub(kh).setZ(0).normalize(), pr = V3(-d.y, d.x, 0); const m = kh.clone().lerp(vh, 0.5); look(m.clone().addScaledVector(pr, SG * (3.6 - 0.5 * e)).addScaledVector(d, -0.25).add(V3(0, 0, -0.25)), m.clone().add(V3(0, 0, -0.06)), 29); }   /* his hand with Lilia's ring big in the foreground, Vey's empty hand behind it in the same frame */, dof: 3, fg: () => K_ALL().concat(C_ALL(vey), PARTS.lghost ? [PARTS.lghost.palm, ...PARTS.lghost.f.flat()] : []),
  ov: (t) => lilGhostRing(t) });
// s023 the eye strip and the cracked brow: one blink; a dart to Kirito's right hand (hungry), then soft (sad)
S(48.53, 49.43, 'c06_s023', 'square', { cam: (t, u) => { const J = vAt(storyT(t)), f = ap(J.Mh, 1, 0, 0); look(J.hc.clone().addScaledVector(f, 1.55).add(ap(J.Mh, 0, 0, 0.03)), J.hc.clone().add(ap(J.Mh, 0, 0, 0.03)), 40); }, dof: 3, fg: () => C_ALL(vey).concat([PARTS.crack]) });
// s024 from inside the forge, low, past the sky-iron hammer: Bram small in the orange doorway; Vey crouching outside, his face filling the door, pointing at the hammer
S(49.43, 52.5, 'c06_s024', 'forge', { cam: (t, u) => look(V3(2.1 + 0.1 * u, 2.3, 2.05), V3(4.8, 1.75, 1.6), 26), dof: 1, fg: () => C_ALL(bram).concat(C_ALL(vey)) });   /* closer, both sharp: Vey's face in the doorway lit by the forge glow */
// s025 level close on Bram, unimpressed: one word; he shuts the orange door in the giant's face
S(52.5, 53.3, 'c06_s025', 'forge', { hide: ['vey'], cam: (t, u) => look(V3(4.75, 1.72, 1.32), V3(3.75, 1.82, 1.3), 30), dof: 3, fg: () => C_ALL(bram) });
// s025b outside: the slam knocks a puff of soot off the sign BRAM. IRON. onto Vey's nose
S(53.3, 54.04, 'c06_s025b', 'forge', { cam: (t, u) => { const J = vAt(t); const fw = ap(J.Y, 1, 0, 0), sd = ap(J.Y, 0, 1, 0); look(J.hc.clone().addScaledVector(fw, 0.7).addScaledVector(sd, -1.8).add(V3(0, 0, 0.15)), J.hc.clone().addScaledVector(fw, 0.2), 30); }, dof: 1 });
// s026 dusk, from the end of the main road behind him: 3 m tall, he walks up the road away from us; roofs; the volcano fills the top of the frame
S(54.04, 55.44, 'c06_s026', 'town', { cam: (t, u) => look(V3(0.9, 11.0, townZ(11) + 1.3), V3(0.3, 60, townZ(60) + 9), 22) });
// s027 tilt up the slope to the rim: thin smoke, stones clattering down; for one frame the smoke glows orange from below
S(55.44, 56.94, 'c06_s027', 'town', { cam: (t, u) => { const e = EASE.io(u), P0v = TOWN_VOLC.peak; look(V3(60, 470, townTerrainH(60, 470) + 6), V3(P0v.x + 10, P0v.y - 20, lerp(220, 352, e)), 24); }, ov: (t) => { { const [px, py] = FX.project(TOWN_VOLC.peak.clone().add(V3(0, 0, -10))); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(px, py, 0, px, py, W * 0.35); gr.addColorStop(0, 'rgba(255,120,50,0.42)'); gr.addColorStop(0.4, 'rgba(200,70,40,0.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
    if (Math.abs(t - 56.3) < 0.035) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,120,40,0.35)'; g.fillRect(0, 0, W, H * 0.45); g.restore(); } } });
// s028 pan along the parapet: the old carved plaque (a mountain with flames, a year, half under moss); a child on it eating ice cream, back to the mountain
S(56.94, 59.38, 'c06_s028', 'river', { cam: (t, u) => { const e = EASE.io(u); look(V3(-6.4, lerp(15.6, 17.6, e), RIVER_DECK + 0.9), V3(-3.6, lerp(17.5, 21.5, e), RIVER_DECK + lerp(0.5, 2.6, e)), 28); }, dof: 1, fg: () => C_ALL(kid2).concat([PARTS.ice]) });

// ================================================================ 2D devices
function popText(t, t0, s, at, size) { const k = t - t0; if (k < 0) return; const [x, y] = at, sc = k < 0.12 ? 0.3 + 0.9 * (k / 0.12) : 1 + 0.15 * Math.exp(-(k - 0.12) * 14) * Math.cos((k - 0.12) * 40);
  g.save(); g.translate(x, y); g.scale(sc, sc); g.font = `900 ${size}px ${FX.FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.14; g.strokeStyle = '#0c0712'; g.strokeText(s, 0, 0); g.fillStyle = '#ffffff'; g.fillText(s, 0, 0); g.restore(); }
function flashTint(t, kind) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.55)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(120,150,190,0.35)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(230,236,244,0.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore(); }
function freezeEdge(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; g.strokeRect(22, 22, W - 44, H - 44); g.restore(); }
function ghostPrints(t) {   // the mother's hand-prints glow warm one after another and fade as the concrete crawls over each
  const J = CK.rigC(vey13, t), spots = [[0.19, 0.09, -0.03], [0.18, -0.04, 0.09], [0.17, 0.11, 0.07]];
  spots.forEach(([fx, fy, fz], i) => { const t0 = 16.2 + i * 0.95, k = t - t0; if (k < 0 || k > 1.3) return; const a = Math.sin(Math.PI * clamp(k / 1.3, 0, 1)), p = FX.project(J.hc.clone().add(ap(J.Mh, fx * 1.0, fy, fz)));
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(p[0], p[1]); const R = 170; const gr = g.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, `rgba(255,214,150,${1.0 * a})`); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr;
    g.beginPath(); g.ellipse(0, 6, R * 0.5, R * 0.6, 0, 0, 7); for (let f = 0; f < 4; f++) g.ellipse(-R * 0.36 + f * R * 0.24, -R * 0.5, R * 0.1, R * 0.32, 0, 0, 7); g.ellipse(R * 0.55, 0, R * 0.1, R * 0.28, -0.8, 0, 7); g.fill(); g.restore(); }); }
function lilGhostRing(t) { const k = t - 46.9; if (k < 0) return; const a = Math.min(1, k / 0.4) * (1 - clamp((t - 48.2) / 0.3, 0, 1)); const [x, y] = FX.project(KC.o.glR.position.clone());
  g.save(); g.globalAlpha = a * 0.5; g.lineWidth = 6; g.strokeStyle = FX.COL.yellow.c; g.shadowColor = FX.COL.yellow.c; g.shadowBlur = 20; g.beginPath(); g.arc(x, y, 120, -Math.PI / 2, -Math.PI / 2 + Math.min(1, k / 1.0) * 2 * Math.PI); g.stroke(); g.restore(); }

// ================================================================ render (DOF: blurred full pass + the sharp foreground on top), same as c05
let GL2 = null;
function render3(fg, px) {
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
  if (!px || !fg) { gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); return; }
  const fgSet = new Set(); for (const o of fg) if (o) o.traverse(m => fgSet.add(m));
  const bgMats = new Set(), fgMats = new Set(), all = [];
  scene.traverse(m => { if (!(m.isMesh || m.isPoints || m.isLine || m.isSprite)) return; all.push([m, m.visible]); const ms = Array.isArray(m.material) ? m.material : [m.material]; for (const x of ms) (fgSet.has(m) ? fgMats : bgMats).add(x); });
  const tog = [...fgMats].filter(x => x && !bgMats.has(x)); for (const x of tog) { x.userData._cw = x.colorWrite; x.userData._dw = x.depthWrite; x.colorWrite = false; x.depthWrite = false; }
  gl.render(scene, cam); for (const x of tog) { x.colorWrite = x.userData._cw; x.depthWrite = x.userData._dw; }
  const sc = satC.getContext('2d'); sc.clearRect(0, 0, W, H); sc.drawImage(gl.domElement, 0, 0);
  g.drawImage(satC, 0, 0); g.filter = `blur(${px}px)`; g.drawImage(satC, 0, 0); g.filter = 'none';
  if (!GL2) { GL2 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); GL2.setSize(W, H, false); GL2.setPixelRatio(1); GL2.outputColorSpace = gl.outputColorSpace; GL2.shadowMap.enabled = true; GL2.shadowMap.type = gl.shadowMap.type; }
  // pass 2: the foreground in colour; everything else only fills the depth buffer, so walls in front still hide it
  const bgOnly = [...bgMats].filter(x => x && !fgMats.has(x)); for (const x of bgOnly) { x.userData._cw2 = x.colorWrite; x.colorWrite = false; }
  for (const [m] of all) if (!fgSet.has(m) && (m.isPoints || m.isSprite || m.isLine || (m.material && m.material.transparent) || [].concat(m.material).some(x => fgMats.has(x)))) m.visible = false;
  const bg = scene.background; scene.background = null; GL2.setClearColor(0x000000, 0); GL2.render(scene, cam); scene.background = bg;
  for (const x of bgOnly) x.colorWrite = x.userData._cw2;
  for (const [m, v] of all) m.visible = v;
  g.drawImage(GL2.domElement, 0, 0);
}
function shotAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a) i++; return i; }
const CASTS = { vey, vey13, vmom, lil, bram, kid, kmom, kid2 };
const IN_SET = { square: ['vey', 'lil', 'kid', 'kmom', 'K', 'folk'], squareLate: ['vey', 'lil', 'K'], home: ['vey13', 'vmom'], forge: ['vey', 'bram'], town: ['vey'], river: ['kid2'] };
function frameC06(tIn) {
  const t = clamp(tIn, 0, DUR - 1e-4), Sh = SH[shotAt(t)], u = (t - Sh.a) / (Sh.b - Sh.a), st = storyT(t);
  useSet(Sh.set); const here = IN_SET[Sh.set === 'square' && t > 22.6 ? 'squareLate' : Sh.set].filter(n => !Sh.hide.includes(n))
    .filter(n => !(Sh.set === 'square' && ((n === 'K' && t >= 20.74 && t < 33.4) || (n === 'lil' && t >= 20.74 && t < 40.3))));   // the square empties around Vey; Kirito walks in on the crane, Lilia waits off in the shadows
  // Kirito (square only): gloves on; he walks in late
  const kOn = here.includes('K'); HOME.K = kHome(t); cache.clear();
  if (kOn) { for (const m of K_ALL()) m.visible = true; setBare(KC, 'L', false); setBare(KC, 'R', false); setMat('skin', null); SPREAD.uRadius.value = 0; poseChar(KC, t);
    showMarks(KC, true); poseMarks(KC, t); }
  else showK(false);
  // flashback: Vey at 13, half concrete; the stone creeps over the places she used to hold
  if (here.includes('vey13') && !vey13._handC) { vey13._handC = CK.CONC(); const H = vey13.hands.R; for (const m of [H.palm, ...H.f.flat(), ...H.th]) if (m) m.material = vey13._handC; }   /* round 20: his held hand is already concrete (grey), so it separates from his mother's dark hands */
  if (here.includes('vey13')) { if (!vey13._km) { vey13._km = kmatMaterial(vey13.o.head.material.userData.U, false); vey13.o.head.material = vey13._km; }
    setMat('concrete', null); const J = CK.rigC(vey13, t); SPREAD.uOrigin.value.copy(J.hc.clone().add(ap(J.Mh, 0.0, 0.22, 0.04))); SPREAD.uSeam.value = 0;
    SPREAD.uRadius.value = 0.1 + 0.5 * EASE.io(clamp((t - 15.95) / 3.2, 0, 1)); }
  // cast: pose who is in this set, hide the rest
  for (const [n, ch] of Object.entries(CASTS)) { const on = here.includes(n) && !((n === 'kid' || n === 'kmom') && (t < 18.6 || t > 20.75)); if (!on) { showC(ch, false); continue; } }
  if (here.includes('vey')) { withLips(vey, VLINE, t); vey.ht = null;
    if (st >= TAKE0 - 0.05 && st < TAKE1) CK.hold(vey, 'R', (tt) => [rimAt(tt).addScaledVector(DIRC, 0.03).add(V3(0, 0, -0.1 + 0.035 * vScale(tt))),   /* the wrist sits just above the rim top (z 1.90) so the flat palm lies on it; it hovered 15 cm up */ ss((tt - TAKE0 + 0.05) / 0.12) * (1 - ss((tt - TAKE1 + 0.1) / 0.2))]);
    CK.pose(vey, st); vey.face = vey._face0; showC(vey, true);
    { const JK = CK.rigC(vey, st), w = new THREE.Vector3(); if (!vey._knees) { const bx = new THREE.Box3(), c = new THREE.Vector3(), z = new THREE.Vector3(); vey._knees = C_ALL(vey).filter(m => m.isMesh && m.material.side !== THREE.DoubleSide && ((m.getWorldPosition(w), Math.min(w.distanceTo(JK.knL), w.distanceTo(JK.knR)) < 0.01) || (bx.setFromObject(m), bx.getCenter(c), bx.getSize(z).length() > 0.7 && Math.min(c.distanceTo(JK.hjL.clone().lerp(JK.knL, 0.7)), c.distanceTo(JK.hjR.clone().lerp(JK.knR, 0.7))) < 0.15))); } const legsOn = false; for (const m of vey._knees) m.visible = legsOn && m.geometry.boundingSphere && m.geometry.boundingSphere.radius > 0.3;   /* s005 looks up under the hem: keep the legs there (knees still hidden) */ for (const sk of vey.skirts) Object.assign(sk.o, { open: 0.12, top: 0.3, rx: 0.12, ry: 0.15, rxB: 0.24, flare: 0.11, legR: 0.1, from: 1.85 }); } }   /* round 18: his thighs showed as black balls through the open front of the long coat: knees hidden and the coat nearly closed */
  if (here.includes('lil')) { CK.pose(lil, t); showC(lil, true); const h = lil.hands.L.frame; book.visible = true; book.position.copy(h.Wr).addScaledVector(h.d, 0.08).addScaledVector(h.n, 0.03); book.quaternion.setFromRotationMatrix(mul(CK.rigC(lil, t).Y, Ry(Math.PI / 2 - 0.4))); } else book.visible = false;
  for (const n of ['vey13', 'vmom', 'bram', 'kid', 'kmom', 'kid2']) if (here.includes(n) && !((n === 'kid' || n === 'kmom') && (t < 18.6 || t > 20.75))) { const ch = CASTS[n]; CK.pose(ch, n === 'bram' ? t : t); showC(ch, true); }
  if (here.includes('vmom')) { const w = 1 - ss((t - 15.0) / 0.65);   /* the mother's hand lies on the boy's open palm across the table, fitted palm to palm; she lets go at 15.0-15.3 */
    vmom.gripDir = w > 0.001 ? { R: (tt, JJ) => JJ.wrR.clone().sub(JJ.elR).setZ(0).normalize().cross(V3(0, 0, 1)) } : null;
    if (w > 0.001) CK.fit(vmom, 'R', t, CK.palmAt(vey13, 'R')().add(V3(0, 0, 0.03)), CK.palmAt(vmom, 'R'), w, 6); else { vmom.hoffV = null; CK.pose(vmom, t); } }
  balloon.visible = here.includes('kid') && t > 18.6 && t < 23.5; if (balloon.visible) { if (!kid.hands.L.frame || t > 20.75) { kid._c.clear(); CK.pose(kid, Math.min(t, 19.95)); showC(kid, t <= 20.75); } const h = kid.hands.L.frame, k = Math.max(0, t - 19.95); balloon.position.copy(h.Wr).add(V3(0.02 * k, 0.05 * k, 0.15 + 1.2 * k * k + 0.6 * k)); }
  for (const f of FOLK) { const on = here.includes('folk') && t < 33.4 && !(t > 20.74 && f.p0.distanceTo(VE) < 4.2); if (!on) { showC(f, false); continue; } f._J = CK.pose(f, t); showC(f, true); }
  if (Sh.set === 'square') squareState(t, st);
  if (Sh.set === 'forge') { const d = FORGE_LIVE.doorG; d.rotation.z = t < 52.95 ? 1.62 : 1.62 * (1 - EASE.in(clamp((t - 52.95) / 0.14, 0, 1))); }
  if (Sh.set === 'forge') sootAt(t); else for (const p of PARTS.puffs) p.sp.visible = false;
  // ghost hands
  ghostAt(t, st);
  // camera, live sets, render, grade, overlays
  if (!PARTS.endFill) { PARTS.endFill = new THREE.HemisphereLight(0x9fb0e0, 0x4a3020, 0); scene.add(PARTS.endFill); }
  if (!PARTS.riverVolc) { const G2 = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(42, 30, 24, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2a2f45, fog: false })); cone.position.set(53, 135, RIVER_DECK + 6); G2.add(cone);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(2.2, 20), new THREE.MeshBasicMaterial({ color: 0xff7a3a, transparent: true, opacity: 0.6, fog: false })); glow.scale.set(1.8, 0.55, 1); glow.position.set(53, 136, RIVER_DECK + 21.0); glow.rotation.x = Math.PI / 2; G2.add(glow); scene.add(G2); PARTS.riverVolc = G2; }
  PARTS.riverVolc.visible = Sh.id === 'c06_s028';   /* the closing image: the volcano far behind the child on the parapet */
  if (!PARTS.eggProp) { PARTS.eggProp = []; scene.traverse(m => { if (m.isMesh) { const w = new THREE.Vector3(); m.getWorldPosition(w); if (w.distanceTo(V3(3.95, 2.9, 1.45)) < 0.06 || w.distanceTo(V3(4.0, 2.9, 1.92)) < 0.06) PARTS.eggProp.push([m, m.visible]); } }); }
  for (const [m, v0] of PARTS.eggProp) m.visible = Sh.id === 'c06_s024' ? false : v0;   /* the hanging apron by the door read as a brown egg in the s024 foreground */
  if (!PARTS.doorGlow) { PARTS.doorGlow = new THREE.PointLight(0xffa050, 0, 4, 1.5); PARTS.doorGlow.position.set(3.7, 1.75, 1.9); scene.add(PARTS.doorGlow); }
  PARTS.doorGlow.intensity = Sh.id === 'c06_s024' ? 9 : 0;   /* the orange forge glow on Vey's face at the door */
  PARTS.endFill.intensity = Sh.id === 'c06_s027' ? 2.4 : Sh.id === 'c06_s028' ? 1.0 : 0;   /* the night slope and the river end read as black: a cool sky / warm ground fill for these two only */
  Sh.cam(t, u); cam.updateMatrixWorld();
  if (!PARTS.poles) { PARTS.poles = []; scene.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop < 0.1 && m.geometry.parameters.height > 2.4 && !(PARTS.lampParts || []).includes(m)) PARTS.poles.push([m]); }); if (PARTS.lampParts) PARTS.poles.push(PARTS.lampParts); }
  for (const g of PARTS.poles) { const p0 = g[0].position, near = Math.hypot(p0.x - cam.position.x, p0.y - cam.position.y) < 2.6; for (const m of g) { if (m.userData.vis0 === undefined) m.userData.vis0 = m.visible; if (near) m.visible = false; else if (m.userData.hidByPole) m.visible = true; m.userData.hidByPole = near; } }   /* a lamp post or pole right against the lens splits the frame in two */
  for (const f of FOLK) if (f._J && f.all[0].visible && Math.min(f._J.hip.distanceTo(cam.position), f._J.neck.distanceTo(cam.position)) < 1.4) showC(f, false);   /* a passer-by right against the lens reads as a black wipe */
  if (Sh.set === 'square') squareLive(st); else if (Sh.set === 'home') homeLive(t); else if (Sh.set === 'forge') forgeLive(t); else if (Sh.set === 'town') townLive(t); else riverLive(t);
  if (Sh.set === 'square') { const k = fountK(st); SQUARE_FOUNTAIN.spraying(k > 0.85); SQUARE_FOUNTAIN.spray.visible = k > 0.85; }
  render3(Sh.fg ? Sh.fg() : null, Sh.dof);
  if (Sh.set === 'square') { window.SQUARE_PIG_AVOID = () => [[V3(0, 0, 0), 2.9], [CK.rigC(vey, st).hip, 0.9 * vScale(st)], [rig('K', t).hip, 0.7], [CK.rigC(lil, t).hip, 0.6]];   // 2D pigeons never over the basin or a character
    window.SQUARE_PIG_OCCLUDERS = () => C_ALL(vey).concat(K_ALL(), C_ALL(lil), SQUARE_FOUNTAIN.meshes || []);
    squareOverlay(st); } else if (Sh.set === 'home') homeOverlay(t);
  const seed = Math.floor(t * 30) + 1;
  if (Sh.set === 'square') squareGrade(seed); else if (Sh.set === 'home') homeGrade(seed); else if (Sh.set === 'forge') forgeGrade(seed); else if (Sh.set === 'town') townGrade(seed); else riverGrade(seed);
  if (Sh.ov) Sh.ov(t, st);
}
function fountK(st) { return st < TAKE0 + 0.6 ? 1 : 1 - 0.92 * EASE.io(clamp((st - TAKE0 - 0.6) / (TAKE1 - TAKE0 - 1.2), 0, 1)); }
const fountK_unused = st => st < TAKE0 + 0.6 ? 1 : 1 - 0.92 * EASE.io(clamp((st - TAKE0 - 0.6) / (TAKE1 - TAKE0 - 1.2), 0, 1));
function squareState(t, st) {
  const k = fountK(st);
  { const G2 = SQUARE_FOUNTAIN.group; G2.scale.set(1, 1, 1); G2.visible = true;   // the basin and the bowls stay while his palm is on the top bowl; the water drains; the top bowl crumbles after he lets go
    for (const m of G2.children) { if (m.geometry && m.geometry.type === 'CircleGeometry') m.position.z = 0.05 + 0.45 * k; else if (m.position.z > 1.0) { const kk = m.position.z > 2.0 ? Math.min(k, 1 - 0.92 * ss((st - TAKE1) / 0.8)) : 1 - 0.92 * ss((st - TAKE1) / 0.8);   /* round 19: the TOP bowl (z 2.45) drains away during the take, his palm is on the MIDDLE bowl rim so nothing slides from under it */   /* round 14: the top bowl no longer shrinks during the take, it slid out from under his palm and left the hand in the air */   /* the top bowl shrinks with the take (his palm is on the middle one); the middle bowl and the lions sink after he lets go, on screen */   /* after he lets go both bowls and the lions are gone: one stump state in every later shot */ m.scale.setScalar(Math.max(0.01, kk)); m.visible = kk > 0.05; } } }   /* his palm is on the top bowl: it must not shrink out from under the hand while he holds it; it crumbles once he lets go */
  PARTS.pipe.visible = k < 0.6;
  { const P2 = PARTS.plume.geometry.attributes.position, on = k < 0.6; PARTS.plume.visible = on;
    if (on) PARTS.plumeSeeds.forEach(([a, b, c2], i) => { const life = (st * 0.8 + a) % 1, v = 3.2 + b * 1.2, ang = c2 * 6.283, rr = 0.25 * life * (0.5 + b); P2.setXYZ(i, Math.cos(ang) * rr, Math.sin(ang) * rr, Math.max(0.05, 0.3 + v * life - 4.9 * life * life)); }); P2.needsUpdate = true; }
  for (const m of PARTS.shutters) { const kk = EASE.in(clamp((t - m.userData.t0) / 0.35, 0, 1)); m.position.z = 2.6 - 1.65 * kk; m.scale.z = 1; m.visible = t > 20.7; }
  { const kk = clamp((t - 21.2) / 1.2, 0, 1); PARTS.cat.visible = t > 21.1 && t < 22.6; PARTS.cat.position.set(-6 + 7 * kk, -8.5 + 2 * kk, 0); PARTS.cat.rotation.z = 0.28; PARTS.cat.children.forEach((c, i) => { if (i === 0) c.position.z = 0.2 + 0.03 * Math.abs(Math.sin(t * 20)); }); }
  { const kk = clamp((t - 34.0) / 4.5, 0, 1), e = 1 - (1 - kk) ** 2; PARTS.apple.visible = t > 33.4 && t < 39; PARTS.apple.position.set(lerp(5.0, -1.2, e), lerp(-4.5, -4.8, e), 0.06); PARTS.apple.rotation.set(0, -e * 60, 0); }
  PARTS.umb.visible = t > 33.4 && t < 39; PARTS.umb.position.set(3.8, -6.5, 0.3); PARTS.umb.rotation.set(1.4, 0, t * 0.6);
  // the stone flows up his arm while he holds on
  const J = CK.rigC(vey, st), taking = st >= TAKE0 && st < TAKE1 - 0.2;
  for (const f of PARTS.flow) { f.m.visible = taking && !(t >= 29.49 && t < 30.7); if (!f.m.visible) continue; const s = ((st - TAKE0) * 0.9 * f.k + f.ph) % 1, path = [J.wrR.clone().lerp(J.elR, 0.15), J.wrR.clone().lerp(J.elR, 0.6), J.elR, J.shR];   /* round 21: start on the forearm, not at the palm (big lumps at the hand read as a floating boulder); none in the s015 insert */
    const L = s * 3, i = Math.min(2, Math.floor(L)), p = path[i].clone().lerp(path[i + 1], L - i); f.m.position.copy(p).add(V3(0, 0, 0.09 * vScale(st))); f.m.scale.setScalar(vScale(st) * (0.5 + 0.8 * Math.sin(Math.PI * s)));   /* round 19: bigger and on top of the sleeve so the stone visibly climbs the arm */ f.m.rotation.set(st * 3 + f.ph * 9, st * 2, 0); }
  // the new crack on his jaw (from s012)
  PARTS.crack.visible = st >= 22.85; if (PARTS.crack.visible) { const sc = vScale(st) * vey.D.headR / R_HEAD, g1 = clamp((st - 22.85) / 0.08, 0, 1);
    const pts = [[0.1, -0.06], [0.08, -0.09], [0.1, -0.12], [0.07, -0.15], [0.09, -0.18]].slice(0, Math.max(2, Math.round(5 * g1))).map(([u2, v]) => J.hc.clone().add(proj(u2, v, 0.004).multiplyScalar(sc).applyMatrix4(J.Mh)));
    const [vs, fs] = tubeGeo(pts, 0.005 * sc, 5); setGeo(PARTS.crack, vs, fs); }
}
function ghostAt(t, st) {
  const show = (H, on) => CK.handVisible(H, on);
  const gOn = t >= 30.1 && t < 30.7; show(PARTS.ghost, gOn);
  if (gOn) { const h = vey.hands.R.frame, k = EASE.out(clamp((t - 30.1) / 0.35, 0, 1)); CK.poseHand(PARTS.ghost, h.Wr.clone().add(V3(0, 0, 0.35 * k)), h.d, h.n.clone().negate(), -1, { RHc: CURL.open }, 'R', vScale(st) * 1.25);
    const c = clamp((t - 30.35) / 0.25, 0, 1); PARTS.ghostM.color.copy(hex('#e8eef8').lerp(hex('#a8a49a'), c)); PARTS.ghostM.opacity = 0.55 + 0.4 * c; }
  { const on6 = t >= 8.4 && t < 10.78, TI = [8.62, 9.05, 9.5, 9.92, 10.32], wr = vAt(t).wrR.clone().add(V3(0, 0, -0.11)),   /* aim at the hanging hand's middle, not the wrist */ sd = V3(-VDIR.y, VDIR.x, 0);
    const DIRS = [[0, 0.97, 0.1], [0, -0.9, 0.35], [0, -0.75, 0.6], [0, -0.97, -0.1], [0, 0.6, 0.75]];   /* mostly across the frame: arms aimed at the lens overlapped his hand on screen */   /* from the camera side: from behind him they hid behind the coat */
    PARTS.miss.forEach(({ sl, H }, i) => { const p = (t - TI[i]) / 0.5, vis = on6 && p > 0 && p < 1; sl.visible = vis; CK.handVisible(H, vis); if (!vis) return;
      const [a1, b1, c1] = DIRS[i], toC = sd.clone().negate(),   /* from the s006 camera formula (cam.position is stale on a shot's first frame) */ rt = V3(-toC.y, toC.x, 0), dir = toC.clone().multiplyScalar(-a1).addScaledVector(rt, b1).add(V3(0, 0, c1)).normalize();   /* camera-relative: toward the lens and across the frame */
      const gap = p < 0.62 ? 0.14 + 0.75 * (1 - ss(p / 0.62)) : 0.14 + 0.8 * EASE.out(clamp((p - 0.62) / 0.14, 0, 1));   // slow reach, 2-frame snap back
      const tip = wr.clone().addScaledVector(dir, gap), wrst = tip.clone().addScaledVector(dir, 0.16);
      sl.position.copy(wrst); sl.quaternion.setFromUnitVectors(V3(0, 0, 1), dir);
      const side = i % 2 ? 'L' : 'R'; CK.poseHand(H, wrst, dir.clone().negate(), V3(0, 0, -1).addScaledVector(dir, -dir.z).normalize(), 1, { [side + 'Hc']: p < 0.62 ? CURL.relax : CURL.fist }, side, 1.0); }); }
  const lOn = t >= 46.7 && t < 48.53; show(PARTS.lghost, lOn);
  if (lOn) { const k = EASE.out(clamp((t - 46.7) / 0.6, 0, 1)), J = rig('K', t), d = J.wrR.clone().sub(J.elR).normalize(); PARTS.lghostM.opacity = 0.8 * k * (1 - clamp((t - 48.2) / 0.3, 0, 1));
    const gp = J.wrR.clone().add(V3(0, 0, 0.06 + 0.06 * (1 - k))), dh = d.clone().setZ(0).normalize().add(V3(0, 0, 0.35)).normalize(), gn = cam.position.clone().sub(gp).setZ(0).normalize(); gp.addScaledVector(gn, 0.08).addScaledVector(dh, 0.05); CK.poseHand(PARTS.lghost, gp, dh, gn, 1, { LHc: CURL.relax }, 'L', 0.95); }   /* Lilia's small ghost hand settles palm-down onto his open palm */
}
function sootAt(t) { const k = t - 53.32; for (const p of PARTS.puffs) { p.sp.visible = k > 0 && k < 0.9; if (!p.sp.visible) continue; const J = CK.rigC(vey, t), nose = J.hc.clone().add(ap(J.Mh, 0.2 * vey.D.headR / 0.2 * vScale(t), 0, 0));
    p.sp.position.set(4.5 + p.d * 0.2 - k * 0.2, 1.8 + (p.a - 3) * 0.1, 2.45 - k * 0.9 * (0.6 + p.h)).lerp(nose, clamp(k * 1.3, 0, 0.85)); p.sp.scale.setScalar(0.12 + 0.25 * k * p.s); p.sp.material.opacity = 0.7 * (1 - k / 0.9); } }

// ================================================================ cues for the mix
const CUES = [];
{ const a = arr => arr.forEach(([x, y]) => CUES.push([+x.toFixed(3), y]));
  a([[0, 'market_crowd'], [0.8, 'market_crowd_to_whispers'], [1.0, 'pigeons_take_off'], [0.2, 'stone_footsteps'], [2.1, 'stall_radio_muffled'], [3.7, 'stone_grinding'], [4.0, 'grit_trickle'], [5.85, 'pop'], [7.45, 'pop'], [9.0, 'shopping_bag_rustle']]);
  a(FX.cues('odometer', { t0: 9.0, value: 6, dur: 0.9 })); a(FX.cues('touch_count', { t0: 11.6, mode: 'empty', ticks: [0.45, 9, 9] }));
  a([[13.1, 'tap_drip'], [13.2, 'tv_muffled'], [13.5, 'clock_tick'], [15.3, 'chair_scrape'], [16.2, 'stone_creak_soft'], [19.5, 'balloon_squeak'], [19.9, 'gasp_sharp'], [20.3, 'grit_trickle'], [21.0, 'shutters_rattle_down'], [21.35, 'shutters_rattle_down'], [21.7, 'shutters_rattle_down'], [21.3, 'cat_hiss'], [22.85, 'tick'], [23.0, 'low_boom']]);
  a(FX.cues('touch_count', { t0: 27.4, pace: 'snap', mode: 'spin' })); a([[27.6, 'rock_grinding'], [27.8, 'water_spray'], [29.49, 'hum_drop'], [30.0, 'tick'], [30.25, 'tick'], [30.45, 'stone_set'], [30.7, 'tick_fast'], [31.0, 'rock_grinding'], [32.5, 'pipe_burst'], [33.0, 'water_gush'], [34.0, 'fountain_gurgle'], [35.0, 'wind_empty_square'], [36.5, 'distant_dog']]);
  a(FX.cues('odometer', { t0: 37.3, value: 3, dur: 0.8 })); a([[38.9, 'footsteps_wet'], [39.0, 'fountain_gurgle'], [40.3, 'stone_grinding_soft'], [43.3, 'water_drip'], [44.5, 'heartbeat_soft'], [48.53, 'room_tone'], [49.43, 'chimney_crackle'], [49.6, 'wind'], [52.2, 'stone_creak'], [53.05, 'door_slam'], [53.3, 'sparks_burst'], [54.05, 'distant_rumble'], [54.2, 'stone_footsteps_far'], [54.8, 'dog_bark_far'], [55.44, 'wind_high'], [55.8, 'stones_clatter'], [56.94, 'river_flow'], [57.0, 'street_lamp_buzz']]);
  CUES.sort((x, y) => x[0] - y[0]); }
CK.qa([[vey, 0, 10.94], [vey, 10.96, 49.42], [lil, 0, 29.99], [lil, 30.01, 59], [kid, 0, 21], [vey13, 13, 19.3], [vmom, 13, 19.3]], 0, 0);
frameC06(0);
window.renderFrame = frameC06; window.DUR = DUR; window.CUES = CUES; window.READY = true;
