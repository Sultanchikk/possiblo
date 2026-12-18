// c11 "Round three, round four" (film/absorb_touch/shots/c11.yml, 73.42 s): tungsten under the giant's foot, the town he cannot protect, the sky-iron hammer,
// the punch into the riverbank, the giant tips into the river, steam; hot iron + cold water: the crack in the right forearm; Bram's "Angry metal cracks".
// Shots (chunk time): s001 0 touch count tungsten | s002-003 1.40 ROUND 3, TUNGSTEN | s004a-e 2.90 the foot comes down, he walks out | s005-007 7.70 1,200 / 3,422 °C |
// s008-009 14.34 rust flakes | s010 21.18 1,300 kg, 30 m tilt | s011 25.56 the foot over him onto a roof | s012-014 26.96 pit, he can't keep up, wood glass people |
// s015 35.53 the hammer | s016-017 37.63 ROUND 4, the bridge crowd, the planet core | s018 39.13 meteor iron, sprint, punch the bank | s019-020 41.23 hold, the giant tips, steam |
// s021 42.93 flash: steel leaned on him | s022 45.76 replay: in and out | s023 49.57 water on hot iron | s024-026 50.97 glass skin | s027-028 56.28 cold water, your arm |
// s029a-c 58.77 the crack | s030 61.77 Bram | s031 64.03 the fist | s032 65.83 the bin | s033-034 67.33 the fist over a beaten giant.
//#include sets/town.js
//#include sets/river.js
//#include sets/forge.js
//#include sets/school.js
//#include scenes/kit_e.js
DUR = 73.42;
useKmarks({ freckle: true, rubber: true, bark: true, tungsten: true, steelShoulder: true, glassFingers: true });
registerSet('town', grabNew(() => { buildTown(); buildVolcano(); townLights(); }), { def: 'lava', variant: townSetVariant, live: townLive, rain: townRain2d, grade: townGrade });
registerSet('river', grabNew(() => { buildRiver(); riverLights(); }), { def: 'lava', variant: riverSetVariant, live: riverLive, rain: riverRain2d, grade: riverGrade });
registerSet('forge', grabNew(() => { buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); }), { def: 'fire', variant: forgeSetVariant, live: forgeLive, grade: forgeGrade });
registerSet('school', [...new Set([...grabNew(() => { schoolBuild(); }), SCHOOL_ROOT])], { def: 'day', variant: () => SCHOOL_SET.env(), live: schoolLive, grade: schoolGrade });

// ================================================================ shots
const SH = [
  [0.00, 1.40, 's001'], [1.40, 2.20, 's002'], [2.20, 2.90, 's003'], [2.90, 3.80, 's004a'], [3.80, 4.40, 's004b'], [4.40, 5.60, 's004c'], [5.60, 6.50, 's004d'], [6.50, 7.70, 's004e'],
  [7.70, 10.00, 's005'], [10.00, 12.60, 's006'], [12.60, 14.34, 's007'], [14.34, 18.60, 's008'], [18.60, 21.18, 's009'], [21.18, 25.56, 's010'], [25.56, 26.96, 's011'],
  [26.96, 28.30, 's012'], [28.30, 31.60, 's013'], [31.60, 33.10, 's014a'], [33.10, 34.00, 's014b'], [34.00, 35.53, 's014c'],
  [35.53, 37.63, 's015'], [37.63, 38.40, 's016'], [38.40, 39.13, 's017'], [39.13, 39.65, 's018a'], [39.65, 40.15, 's018b'], [40.15, 41.23, 's018c'],
  [41.23, 41.90, 's019'], [41.90, 42.93, 's020'], [42.93, 44.10, 's021a'], [44.10, 45.76, 's021b'], [45.76, 49.57, 's022'], [49.57, 50.97, 's023'],
  [50.97, 53.60, 's024'], [53.60, 55.00, 's025'], [55.00, 56.28, 's026'], [56.28, 57.50, 's027'], [57.50, 58.77, 's028'],
  [58.77, 59.67, 's029a'], [59.67, 60.57, 's029b'], [60.57, 61.77, 's029c'], [61.77, 64.03, 's030'], [64.03, 65.83, 's031'], [65.83, 67.33, 's032'],
  [67.33, 68.70, 's033'], [68.70, 70.40, 's034a'], [70.40, 71.80, 's034b'], [71.80, 73.42, 's034c'],
];
const shotAt = t => { for (const s of SH) if (t < s[1]) return s; return SH[SH.length - 1]; };
const SETOF = sh => /^s0(0\d|1[0-4])/.test(sh) || sh === 's021a' ? 'town' : sh === 's030' ? 'forge' : sh === 's032' ? 'school' : 'river';

// ================================================================ places (metres)
const KT = V3(-0.9, 28.9, townZ(28.9));           // town: under the giant's right foot (the foot lump centre lands here)
const KO = V3(-1.0, 25.4, townZ(25.4));           // town: out of the foot, beside the parked hatchback (-2.5, 24)
const GHT = V3(1.41, 28.9 + 1.3 + 0.3 * GS, townZ(33.85) - 0.4);   // the giant's home in town (facing downhill): RF at xf 0.3 lands with its lump on KT
const RGZ = (x, y) => RIVER_LIVE.laneZ ? RIVER_LIVE.laneZ(x, y) : Math.max(riverGroundH(x, y), y > 18.9 && y < 23.8 ? 4.34 : -99);   // the embankment lane (bx-sets) behind the north wall
const GHR = V3(-22.95, 24.9, 3.45);                // river: the giant walks east along the north bank toward the bridge; RF (river side) lands at (-18, 15.5)
const RFOOT = V3(-18.0, 22.6, 3.6);
const KB0 = V3(-12.6, 22.4, 0), KP = V3(-13.6, 21.0, 0);   // north bank, punch spot
for (const p of [KB0, KP]) p.z = RGZ(p.x, p.y);
const KS = V3(-3.05, 4.4, RIVER_DECK);   // after the blast he lands on the bridge deck by the west parapet (c12 opens there)
// the cooled giant's final pose shared with c12/c13 (ch-F scenes/c12.js): slumped west of the bridge, sunk to the hips
const GPOS = V3(-17.6, 3.2, -10.9), GYAW = 0.14, T_SETTLE = 42.5;
const T_PUNCH = 40.95, T_TIP = 41.95;

// ================================================================ props: the tungsten rod, the lava pool, the porch, a crack in the right forearm, the crowd on the bridge
const ROD = M(geo(...capsuleGeo(0.42, 0.018, 0.018, 12, 3)), toon('#7c7e86', '#26272d', { rim: '#d8dbe4', rimAmt: 0.7, mid: '#55575f' }), 0.003); ROD.visible = false;
const LAVAPOOL = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: hex('#ff6a1a'), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); LAVAPOOL.visible = false; scene.add(LAVAPOOL);
KNUCKLE_ONLY = true; HAMMER_BY_HEAD = true;   // lead: one glove look s018-s034 (white, orange glow at the knuckles)
const PORCH = new THREE.Group(); scene.add(PORCH); { const wood = toon('#9a6a3e', '#3a220e', { rim: '#ffc890', rimAmt: 0.8, mid: '#6a4626' });
  const add = (g2, p) => { const m = M(g2, wood, 0.006); PORCH.add(m); m.position.set(...p); return m; };
  add(new THREE.BoxGeometry(1.6, 3.2, 0.12), [0, 0, 0.2]); for (const y of [-1.5, 1.5]) for (const x of [-0.75, 0.75]) add(new THREE.BoxGeometry(0.1, 0.1, 0.3), [x, y, 0.08]);   // deck on short legs on the pavement for (const y of [-1.5, 0, 1.5]) add(new THREE.BoxGeometry(0.1, 0.1, 2.6), [-0.75, y, 1.8]);
  add(new THREE.BoxGeometry(0.08, 3.2, 0.08), [-0.75, 0, 1.4]); for (let i = 0; i < 11; i++) add(new THREE.BoxGeometry(0.04, 0.04, 0.9), [-0.75, -1.5 + i * 0.3, 0.95]);
  add(new THREE.BoxGeometry(1.8, 3.6, 0.08), [0, 0, 3.1]); }
PORCH.position.set(-(TOWN_BX - 0.75), 9.0, townZ(9.0)); PORCH.visible = false; SETS.town.objs.push(PORCH);
const CRACKR = M(new THREE.BufferGeometry(), flatM('#e8eef8', 1.1), 0.004, false); CRACKR.visible = false;
const crackRPts = (() => { const r = rng(77), out = []; for (let i = 0; i <= 14; i++) out.push([i / 14, (r() - 0.5) * 0.5]); return out; })();
function crackR(J, grow, camP) { if (grow <= 0) { CRACKR.visible = false; return; } const a = J.wrR.clone(), b = J.elR.clone(), d = b.clone().sub(a), dn = d.clone().normalize();
  /* the crack runs wrist to elbow on the bare forearm, on the side that faces the camera (a crack on the far side never read) */
  const toC = (camP ? camP.clone() : a.clone().add(V3(0, -1, 0))).sub(a.clone().lerp(b, 0.5)); const up = toC.addScaledVector(dn, -toC.dot(dn)).normalize(), side = dn.clone().cross(up).normalize(), pts = [];
  for (const [u, w] of crackRPts) { if (u > grow) break; pts.push(a.clone().addScaledVector(d, 0.04 + 0.86 * u).addScaledVector(up, 0.058).addScaledVector(side, w * 0.03)); }
  if (pts.length < 2) { CRACKR.visible = false; return; } const [vs, fs] = tubeGeo(pts, 0.0055, 5); setGeo(CRACKR, vs, fs); CRACKR.visible = true; }
// the hammer head in meteorite iron: Widmanstätten crosshatch painted in code
const WIDM = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#8a929c'; c.fillRect(0, 0, w, h); const r = rng(9);
  for (const a of [0.3, 1.35, 2.4]) { c.save(); c.translate(w / 2, h / 2); c.rotate(a); for (let i = -40; i < 40; i++) { c.fillStyle = r() < 0.5 ? 'rgba(220,230,240,.55)' : 'rgba(40,46,54,.45)'; c.fillRect(-w, i * 14 + r() * 6, 2 * w, 3 + r() * 4); } c.restore(); }
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.15})`; c.fillRect(r() * w, r() * h, 2, 2); } });
WIDM.wrapS = WIDM.wrapT = THREE.RepeatWrapping;
{ const hm = toon('#ffffff', '#3a3e46', { map: WIDM, rim: '#ffffff', rimAmt: 0.9, mid: '#9aa2ac' }); for (const c of HAMMER.children) if (c.geometry && c.geometry.type === 'BoxGeometry' && c.geometry.parameters.width > 0.1) c.material = hm; }
// bridge crowd: townsfolk on the deck watching west, umbrellas and phones; Lilia front and centre with gloves on
const BCROWD = Array.from({ length: 9 }, (_, i) => { const r = rng(300 + i); const ch = CK.townsfolk(80 + i * 5, { umbrella: i % 3 === 1, id: 'b' + i });
  const ph = i % 3 === 0; const base = P0({ hp: -0.12 - r() * 0.1, hyw: (r() - 0.5) * 0.3, RH: ph ? [0.28, -0.1, 1.42] : ch.held.R ? [0.18, -0.16, 1.15] : [0.04, -0.21, 0.72], RHc: CURL.grip, RHa: ch.held.R ? 1.35 : 0 });
  const up = PK(base, { LH: [0.15, 0.25, 1.75], RH: ph ? [0.3, -0.12, 1.6] : base.RH, LHc: CURL.open, hp: -0.3 });
  ch.keys = [[0, base], [42.75 + r() * 0.2, base], [43.05 + r() * 0.2, up, 'out'], [99, up]]; if (ch.held.R) ch.grip = { R: true };
  if (ph) { const phone = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.07, 0.14), flatM('#cfe4ff', 1.6)); scene.add(phone); ch.phone = phone; }
  ch.home = [V3(-2.6 + (i % 3) * 0.75 + r() * 0.2, 9.5 + Math.floor(i / 3) * 1.6 + (i % 3) * 0.5 + (i > 2 ? 2.2 : 0), RIVER_DECK), Math.PI + (r() - 0.5) * 0.4];
  ch.face = [[[0, 'normal, raised, o'], [42.6, 'wide, raised, shout', 0.06]], [1 + i, 38.3 + i * 0.2], []]; return ch; });
const LILB = V3(-3.05, 14.2, RIVER_DECK);
const LILPOSE = P0({ hp: -0.15, lean: 0.05, LH: [0.3, 0.2, 1.0], RH: [0.3, -0.18, 1.0], LHc: CURL.grip, RHc: CURL.grip });
CASTS = [...BCROWD];
// ================================================================ material timeline and marks (all of c11: steel shoulder + two glass fingers)
const TC1 = { t0: 0.18, ticks: [0.12, 0.27, 0.42], pace: 'snap', color: 'purple', tint: '#c8ccd4', r: 230 };
const TC2 = { t0: 36.0, ticks: [0.45, 1.25, 3.15], color: 'purple', tint: '#e8f0ff', r: 150 };
function kMaterial(t) {
  if (t < 0.6) KM = { name: null };
  else if (t < 39.15) KM = { name: 'tungsten', prev: null, r: t < 1.4 ? 2.1 * EASE.out(clamp((t - 0.6) / 0.5, 0, 1)) : 9, seam: t < 1.2 ? 1 : 0, org: 'palmL' };
  else KM = { name: 'meteor', prev: 'tungsten', r: t < 39.9 ? 2.1 * EASE.io(clamp((t - 39.15) / 0.5, 0, 1)) : 9, seam: t < 39.7 ? 1 : 0, org: 'palmL' };
}
FRAME.set = (sh, t) => [SETOF(sh), SETOF(sh) === 'river' && t > 56.3 ? 'cooling' : undefined];
// the riverbank under the planted foot (script: he hits the bank, not the giant): a wet mud patch with stones round the punch point, punch shots only
const MUD = new THREE.Group(); scene.add(MUD); { const mm = toon('#5a3e28', '#24170c', { rim: '#c89868', rimAmt: 0.5, mid: '#3e2a1a' }), sm = toon('#8a8478', '#34302a', { rimAmt: 0.4 });
  const d = new THREE.Mesh(new THREE.CircleGeometry(1, 28), mm); d.scale.set(1.5, 1.0, 1); MUD.add(d); const r = rng(808);
  for (let i = 0; i < 9; i++) { const a = r() * 6.283, q = 0.8 + 0.6 * r(), st = M(geo(...ellipGeo(0.12 + 0.08 * r(), 0.09 + 0.05 * r(), 0.06, 10, 6)), sm, 0.004); st.position.set(Math.cos(a) * q * 1.4, Math.sin(a) * q, 0.03); MUD.add(st); } }
MUD.visible = false;
// tungsten rusting in hot air (lead: cheap orange-brown blotches, no flake FX): flat patches that spread over the steel shoulder cap and the knuckles
const RUST = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 9), toon(['#a8622a', '#c98a3a', '#7a4422'][i % 3], '#3a1e0c', { rimAmt: 0 })); m.visible = false; m.renderOrder = 4; scene.add(m); return m; });
function rustAt(c, n0, k, rad, seed) { const r = rng(seed), up = Math.abs(n0.z) > 0.9 ? V3(1, 0, 0) : V3(0, 0, 1), a1 = n0.clone().cross(up).normalize(), a2 = n0.clone().cross(a1).normalize();
  RUST.forEach((m, i) => { const ang = r() * 6.283, d = rad * Math.sqrt(r()), sz = (0.006 + 0.012 * r()) * clamp(k * 1.6 - i / RUST.length, 0, 1); m.visible = sz > 0.001;
    if (!m.visible) return; m.position.copy(c).addScaledVector(a1, Math.cos(ang) * d).addScaledVector(a2, Math.sin(ang) * d).addScaledVector(n0, 0.003 + 0.0005 * i); m.quaternion.setFromUnitVectors(V3(0, 0, 1), n0); m.scale.set(sz * (1 + 0.6 * r()), sz, 1); }); }
FRAME.pre = (t, sh) => { FAGLOW.visible = false; if (typeof FPRINT !== 'undefined') FPRINT.visible = false; for (const m of RUST) m.visible = false; MUD.visible = false; GT = t; kMaterial(t); marksAfter = true; ROD.visible = false; LAVAPOOL.visible = false; PORCH.visible = curSet === 'town'; CRACKR.visible = false; setVis(BRAM, false); BIN.visible = false; if (BIN_SET) for (const o of BIN_SET) o.visible = true;
  for (const c of BCROWD) { setVis(c, false); if (c.phone) c.phone.visible = false; } HAMMER_IN_HAND = t > 36.1 && t < 40.15; setSleevesUp(KC, t >= 49.57);   /* pushed up from s023 on (critic: the sleeve length jumped at s026) */ /* sleeves rolled up from the crack on: the forearm crack sits on bare skin */ };
let BCROWD_ON = false, RES = {};
FRAME.crowd = t => { for (const c of BCROWD) { setVis(c, BCROWD_ON); if (BCROWD_ON) { CK.pose(c, t); if (c.phone) { c.phone.visible = true; const f = c.hands.R.frame; c.phone.position.copy(f.Wr).addScaledVector(f.d, 0.08); c.phone.quaternion.setFromRotationMatrix(CK.rigC(c, t).Mc); } } } };
FRAME.live = t => { if (curSet === 'river') for (const m of RIVER_LIVE.hill) m.visible = false; };   // the live giant replaces the set's basalt hill (ch-F c12/c13 continue with the same rig)
FRAME.post3d = (t, res) => { const J = rig('K', story(t));
  if (res.rod) { ROD.visible = true; const o = KC.o.glL, Y = V3(0, 1, 0).applyQuaternion(o.quaternion); ROD.position.copy(o.position).addScaledVector(Y, -0.21); ROD.quaternion.setFromUnitVectors(ZUP, Y); }
  crackR(J, res.crackR || 0, res.cam && res.cam[0]);
  if (KC.marks && KC.marks.sleevesUp) { const MK = KC.marks, P = MK.parts; KC.o.faL.material = MK.faMat.L; if (MK.roll) MK.roll.L.visible = false; KC.o.cuffL.visible = KC.o.faL.visible;   /* only the right sleeve is pushed up (c12 continues so) */
    for (const k of ['bark', 'barkRip', 'barkFray']) if (P[k]) P[k].visible = false; if (MK.mossP) for (const m of MK.mossP) m.visible = false; }
  if (res.bram) { setVis(BRAM, true); CK.pose(BRAM, t); } };

// ================================================================ giant
const gBase = PK(gStand0(), {});
function gStand0() { return P0({ hz: 0.66, lean: 0.16, hp: 0.14, LH: [0.1, 0.33, 0.68], RH: [-0.04, -0.33, 0.68], LHc: CURL.fist, RHc: CURL.fist, LF: [0, 0.14], RF: [-0.3, -0.14], stepH: 0 }); }
const gTownKeys = [[0, gBase], [1.7, gBase], [3.3, PK(gBase, { RF: [0.25, -0.14], RFz: 0.34, hx: 0.08, lean: 0.2 }), 'io'], [4.1, PK(gBase, { RF: [0.298, -0.14], RFz: 0.05, hx: 0.15, lean: 0.2 }), 'in'],
  [4.3, PK(gBase, { RF: [0.3, -0.14], RFz: 0, hx: 0.15, lean: 0.2 }), 'in'], [25.6, PK(gBase, { RF: [0.3, -0.14], hx: 0.15, lean: 0.18 })],
  [26.3, PK(gBase, { RF: [0.3, -0.14], LF: [0.75, 0.3], LFz: 0.55, hx: 0.45, lean: 0.24 }), 'io'], [26.75, PK(gBase, { RF: [0.3, -0.14], LF: [1.2, 0.315], LFz: 0.43, hx: 0.62, lean: 0.24 }), 'in'], [99, PK(gBase, { RF: [0.3, -0.14], LF: [1.2, 0.315], LFz: 0.43, hx: 0.62, lean: 0.2 })]];
const ROOF = V3(GHT.x + 0.315 * GS, GHT.y - 1.2 * GS, 0); ROOF.z = townZ(ROOF.y) + 7.6;
// the giant walking away downhill (s012-s014): walk keys from 1.2 m further down
const GHT2 = GHT.clone().add(V3(0, -0.8 * GS, -0.6));
const gAway = CK.walkKeys(26.9, 0, 6, { L: 0.55, T: 1.35, sw: 0.14, base: PK(gBase, { LF: [0, 0.14], RF: [0, -0.14] }), lift: 0.05 });
// river: steps east along the bank; RF lands at RFOOT at 38.2; the tip-over after the punch
const gRiverKeys = [[35.0, PK(gBase, { LF: [0, 0.14], RF: [-0.3, -0.14], LFz: 0.02, RFz: 0 })], [36.6, PK(gBase, { LF: [0, 0.14], RF: [-0.3, -0.14], LFz: 0.02, RFz: 0 })],
  [38.2, PK(gBase, { LF: [0, 0.14], RF: [0.3, -0.14], LFz: 0.02, RFz: 0, hx: 0.12, stepH: 0.1 }), 'in'], [T_TIP, PK(gBase, { LF: [0, 0.14], RF: [0.3, -0.14], LFz: 0.02, RFz: 0, hx: 0.14 })],
  [T_TIP + 0.5, PK(gBase, { LF: [0, 0.14], RF: [0.3, -0.14], LFz: 0.02, RFz: 0, hx: 0.1, LH: [0.3, 0.6, 1.2], RH: [0.2, -0.6, 1.1], LHc: CURL.open, RHc: CURL.open, hp: -0.3 }), 'out'],
  [99, PK(gBase, { LF: [0.05, 0.2], RF: [0.3, -0.14], hx: 0.12, LH: [0.2, 0.5, 0.9], RH: [0.2, -0.5, 0.9], hp: -0.5, lean: 0.05 })]];
const TIP = t => EASE.in(clamp((t - T_TIP) / 0.85, 0, 1));
const RPIV = GHR.clone().add(V3(0.3 * GS, -0.14 * GS, -0.3));
function giantLie(t) { // rotate the whole giant about the river-side foot: he falls on his right side into the river and sinks half under
  if (t >= T_SETTLE) return; const k = TIP(t); if (k <= 0) return; const q = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), 1.5 * k), off = V3(0, -10 * k, -3.6 - 3.2 * ss((t - T_TIP - 0.6) / 1.0)).multiplyScalar(1).setZ(-(3.6 * k + 3.2 * ss((t - T_TIP - 0.6) / 1.0)));
  const mv = o => { o.position.sub(RPIV).applyQuaternion(q).add(RPIV).add(off); if (o.quaternion) o.quaternion.premultiply(q); };
  for (const m of GIANT.all) mv(m); mv(GIANT.light); mv(GIANT.light2); }
const GCOOL = t => t < T_TIP + 0.7 ? 0 : clamp((t - T_TIP - 0.7) / 26, 0, 0.78);
GIANT.cool = GCOOL;
const GSLUMP = P0({ idle: 0, hz: 0.78, lean: 0.62, hp: -0.12, twist: 0.1, roll: -0.08, LF: [0.1, 0.16], RF: [-0.05, -0.16], RH: [0.6, -0.3, 0.71], LH: [0.25, 0.62, 0.7], RHc: CURL.open, LHc: CURL.relax, poleR: [-0.4, -0.6, -1], poleL: [-0.4, 0.8, -1] });
let GT = 0;
// the walking-away giant follows the sloping street: shift its home by the road height under its hips (a fixed home left both soles in the air downhill)
function fixAway(t) { GIANT.home = [GHT2.clone(), -Math.PI / 2]; GIANT._c.clear(); const J = CK.rigC(GIANT, t), ft = Math.min(J.anL ? J.anL.z : J.hip.z, J.anR ? J.anR.z : J.hip.z);
  const g = Math.min(GZ(J.anL.x, J.anL.y), GZ(J.anR.x, J.anR.y)); GIANT.home[0].z += g - ft + 0.05 * GS; GIANT._c.clear(); }
function useGiant(where) { GIANT_ON = true; if (where === 'town') { GIANT.home = [GHT, -Math.PI / 2]; GIANT.keys = gTownKeys; } else if (where === 'away') { GIANT.home = [GHT2, -Math.PI / 2]; GIANT.keys = gAway; }
  else if (GT >= T_SETTLE) { GIANT.home = [GPOS, GYAW]; GIANT.keys = [[0, GSLUMP]]; } else { GIANT.home = [GHR, 0]; GIANT.keys = gRiverKeys; } }
// head of the fallen giant (for cameras and eyes)
const gHead = t => { if (t >= T_SETTLE) { useGiant('river'); GIANT._c.clear(); return CK.rigC(GIANT, t).hc.clone(); } GIANT._c.clear(); const J = CK.rigC(GIANT, t), k = TIP(t), q = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), 1.5 * k);
  return J.hc.clone().sub(RPIV).applyQuaternion(q).add(RPIV).add(V3(0, -10 * k, -(3.6 * k + 3.2 * ss((t - T_TIP - 0.6) / 1.0)))); };

const gFwd = t => { useGiant('river'); GIANT._c.clear(); const J = CK.rigC(GIANT, Math.max(t, T_SETTLE)), f = ap(J.Mh, 1, 0, 0); return f.normalize(); };   // the settled giant's face direction (level)
// ================================================================ Kirito
const KDEF = {};
const GRIP = KA({ hz: 0.82, lean: 0.06, hp: 0.05, LF: [0.1, 0.14], RF: [-0.1, -0.14], LH: [0.3, 0.22, 1.08], cL: 1, RH: [0.05, -0.26, 0.8], cR: 0.6, poleL: [-0.3, 0.8, -0.6] });
const STANDK = KA({ hz: 0.82, lean: 0.04, hp: 0.0, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.08, 0.27, 0.82], cL: 1, RH: [0.06, -0.27, 0.8], cR: 0.7 });
const LOOKUP = add(STANDK, { hp: -0.6, lean: -0.05 });
KDEF.s001 = { home: [KT, Math.PI / 2], ground: true, pose: tl => add(GRIP, { LH: [0.32, 0.2, 1.1 + 0.02 * tl] }) };
KDEF.s002 = { home: [KT, Math.PI / 2], ground: true, pose: tl => add(STANDK, { LH: [0.12, 0.27, 0.86] }) };
KDEF.s003 = KDEF.s002; KDEF.s004a = { home: [KT, Math.PI / 2], ground: true, pose: tl => add(LOOKUP, { LH: [0.12, 0.27, 0.86] }) }; KDEF.s004b = KDEF.s004a; KDEF.s004c = KDEF.s004a;
// out of the foot: hand first (5.6), then the shoulder, then he walks out (south)
KDEF.s004d = { home: [V3(KT.x, KT.y - 2.75, KT.z), -Math.PI / 2], ground: true, abs: true, pose: t => { if (t < 6.05) return KA({ hz: 0.55 + 0.25 * ss((t - 5.62) / 0.43), lean: 0.25, hp: -0.2, LF: [0.15, 0.15], RF: [-0.15, -0.15], LH: [0.35, 0.22, 1.75], cL: 0.0, RH: [0.25, -0.25, 1.3], cR: 0.5, idle: 0 });   /* first: a grey hand breaks out from under the glowing sole, then the shoulder */
    const w = kWalk(Math.max(0, t - 6.0), { v: 0.95, Tc: 1.15 }); return add(w, { LH: [0.55, 0.42, 1.05], cL: 0.0, lean: 0.22, hp: 0.05, twist: 0.25 }); } };
KDEF.s004e = { home: KDEF.s004d.home, ground: true, abs: true, pose: t => { const w = kWalk(Math.max(0, t - 5.75), { v: 0.95, Tc: 1.15 }); return add(w, { lean: 0.12, hp: 0.06 }); } };
const KOD = [KO, -Math.PI / 2 + 0.35];
KDEF.s005 = { home: KOD, ground: true, pose: tl => add(STANDK, { LH: [0.3, 0.3, 1.0], cL: 0.3, prL: -0.6, hp: 0.3, hyw: 0.15 }) };
KDEF.s006 = { home: KOD, ground: true, pose: tl => add(STANDK, { hp: -0.05 }) };
KDEF.s007 = { home: KOD, ground: true, pose: tl => add(STANDK, { hp: -0.3 }) };
KDEF.s008 = { home: KOD, ground: true, pose: tl => add(STANDK, { hp: 0.05 + 0.08 * ss(tl / 1.5), hyw: 0.3 + 0.2 * ss(tl / 1.2), lean: 0.04 + 0.03 * Math.sin(tl * 1.3) }) };
KDEF.s009 = { home: KOD, ground: true, pose: tl => add(STANDK, { LH: [0.3, 0.2, 1.1 + 0.03 * ss(tl / 1.4)], cL: 0.35 + 0.5 * ss((tl - 0.9) / 0.5), prL: 0.4 * ss(tl / 1.6), hp: 0.35, hyw: 0.25, RH: [0.25, -0.1, 1.0], cR: 0.6 + 0.3 * ss((tl - 1.6) / 0.4) }) };   // he flexes the left hand: the flake lifts as the fingers close
// one step and he sinks ankle-deep (21.4 lift, 21.9 plant, sink 0.14)
KDEF.s010 = { home: KOD, ground: true, abs: true, pose: t => keyed0([[21.18, STANDK], [21.4, add(STANDK, { LF: [0.3, 0.15], hx: 0.12, _lzL: 0.08 })], [21.9, add(STANDK, { LF: [0.42, 0.15], hx: 0.2, hz: 0.76 }), 'in'], [22.4, add(STANDK, { LF: [0.42, 0.15], hx: 0.2, hz: 0.74, hp: 0.35 }), 'out'], [23.6, add(STANDK, { LF: [0.42, 0.15], hx: 0.2, hz: 0.74, hp: -0.4 }), 'io'], [99, add(STANDK, { LF: [0.42, 0.15], hx: 0.2, hz: 0.74, hp: -0.55 })]], t) };
const SINKF = t => t < 21.9 ? 0 : -0.14 * ss((t - 21.9) / 0.15);
KDEF.s011 = { home: [KO, Math.PI / 2], ground: true, abs: true, pose: t => keyed0([[25.56, add(LOOKUP, { hp: -0.7 })], [26.3, add(LOOKUP, { hp: -0.5, yaw: 0.0 })], [26.96, add(STANDK, { yaw: -2.2, hp: -0.1 }), 'io']], t) };
KDEF.s012 = { home: [KT, Math.PI / 2], ground: true, pose: tl => add(STANDK, { hp: -0.2 }) };
KDEF.s013 = { home: [V3(KT.x, KT.y - 1.0, KT.z), -Math.PI / 2], ground: true, pose: tl => { const r = kRun(tl, { v: 1.6, Tc: 0.65 }), ph = Math.sin(tl * 2 * Math.PI / 0.65); return add(r, { lean: 0.45 + 0.1 * Math.abs(ph), hp: 0.15, LH: [0.25 + 0.3 * ph, 0.26, 0.95 + 0.15 * Math.max(0, ph)], RH: [0.25 - 0.3 * ph, -0.26, 0.95 + 0.15 * Math.max(0, -ph)], cL: 0.8, cR: 0.8 }); } };   /* arms pump opposite the legs, hands in front */   /* he runs after it, sinking a little at every step (heavy metal), falling behind */
KDEF.s014a = KDEF.s013; KDEF.s014b = KDEF.s013; KDEF.s014c = KDEF.s013;
// river: looks down at the hammer, pulls it, holds it
KDEF.s015 = { home: [KB0, -2.3], ground: true, abs: true, pose: t => keyed0([[35.53, add(STANDK, { hp: 0.5 })], [35.85, add(STANDK, { hp: 0.55, LH: [0.0, 0.18, 0.78], cL: 0.6 }), 'out'], [36.1, add(STANDK, { hp: 0.5, LH: [0.0, 0.18, 0.8], cL: 1 })], [36.45, add(STANDK, { hp: 0.35, LH: [0.3, 0.22, 1.1], cL: 1 }), 'out'], [99, add(STANDK, { hp: 0.3, LH: [0.32, 0.2, 1.12], cL: 1 })]], t) };
KDEF.s016 = { home: [KB0, -2.3], ground: true, pose: tl => add(STANDK, { hp: 0.1, LH: [0.2, 0.25, 0.95], cL: 1 }) };
KDEF.s017 = KDEF.s016; KDEF.s018a = { home: [KB0, -2.3], ground: true, pose: tl => add(STANDK, { hp: 0.1, LH: [0.25, 0.22, 1.05], cL: 1 }) };
// the sprint and the punch: run from KB0 toward KP, skid, right fist into the bank at T_PUNCH
const PDIR = Math.atan2(KP.y - KB0.y, KP.x - KB0.x), PLEN = KB0.distanceTo(KP);
const PUNCH0 = KA({ hx: PLEN, hz: 0.62, lean: 0.35, twist: 0.5, hp: 0.2, LF: [PLEN + 0.35, 0.2], RF: [PLEN - 0.45, -0.16], RH: [0.15, -0.35, 1.3], cR: 1, LH: [0.2, 0.3, 0.9], cL: 1, poleR: [-0.6, -1, 0.2], idle: 0 });
const PUNCH1 = KA({ hx: PLEN + 0.1, hz: 0.4, lean: 1.0, twist: -0.4, hp: 0.35, LF: [PLEN + 0.35, 0.2], RF: [PLEN - 0.45, -0.16], RH: [0.58, -0.12, 0.1], cR: 1, LH: [-0.1, 0.35, 0.8], cL: 1, poleR: [-0.4, -0.8, -0.4], idle: 0,
  wR: (() => { const q = KP.clone().add(V3(Math.cos(PDIR) * 0.8, Math.sin(PDIR) * 0.8, 0)); return [q.x, q.y, RGZ(q.x, q.y) - 0.45, 1]; })() });   // the fist goes into the bank to the wrist (world target; it read as hovering)
const punchPose = t => { if (t < 40.15) return add(STANDK, { hp: 0.1, LH: [0.25, 0.22, 1.05], cL: 1, RH: [-0.05, -0.28, 1.1], cR: 1 });
  if (t < 40.72) { const r = kRun(t - 40.15, { v: (PLEN - 0.2) / 0.57, Tc: 0.42 }); return add(r, { hx: Math.min(r.hx, PLEN - 0.2), RH: [-0.15, -0.28, 1.15], cR: 1 }); }
  return keyed0([[40.72, add(PUNCH0, { hx: PLEN - 0.2 })], [T_PUNCH - 0.066, PUNCH0, 'out'], [T_PUNCH, PUNCH1, 'snap'], [99, PUNCH1]], t); };
for (const s of ['s018b', 's018c', 's019']) KDEF[s] = { home: [KB0, PDIR], ground: true, abs: true, pose: punchPose };
// the blast throws him across the river (plank flight), he lands on the south bank and rolls
KDEF.s020 = { home: [KB0, PDIR], ground: false, abs: true, pose: t => t < 42.2 ? PUNCH1 : add(KA({ hz: 0.8, lean: 0, air: 1, LFa: [0.02, 0.1, -0.8], RFa: [-0.02, -0.1, -0.8], LH: [0.05, 0.3, 0.8], RH: [0.05, -0.3, 0.8], cL: 1, cR: 1, idle: 0 }), {}) };
const FLIGHT = t => { const k = clamp((t - 42.2) / 0.7, 0, 1); if (t < 42.2) return null; const J0 = rig0('K', 42.19); const from = J0.hip.clone(), to = KS.clone().add(V3(0, 0, 0.3));
  const p = from.clone().lerp(to, k); p.z += 18 * Math.sin(Math.PI * k); const q = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), Math.PI / 2 + 6 * k); return { pivot: from, q, off: p.sub(from) }; };
const KSF = [KS, Math.PI + 0.12];
const STANDS = add(STANDK, { RH: [0.1, -0.3, 0.85], cR: 1, LH: [0.1, 0.28, 0.82] });
KDEF.s021b = { home: KSF, ground: true, pose: tl => keyed0([[0, KA({ hz: 0.5, lean: 0.4, hp: 0.3, LF: [0.25, 0.16], RF: [-0.3, -0.12], LH: [0.3, 0.35, 0.5], RH: [0.3, -0.35, 0.5] })], [0.7, STANDS, 'io'], [1.66, add(STANDS, { hp: -0.25 })]], tl) };
let SHIN_PT = null;   // s021a (found once, the flash is a still pose): the left palm's world target on the giant's shin (raycast in SHOT.s021a)
KDEF.s021a = { home: [V3(-2.27, 37.32, townZ(37.32)), Math.PI / 2], ground: true, pose: tl => add(KA({ hz: 0.72, lean: 0.5, twist: -0.8, hp: -0.1, hyw: 0.5, LF: [0.3, 0.16], RF: [-0.5, -0.12], LH: [0.5, 0.2, 1.1], cL: 0.2, wfL: 0.8, RH: [0.1, -0.1, 1.15], idle: 0 }), SHIN_PT ? { wL: [SHIN_PT.x, SHIN_PT.y, SHIN_PT.z, 1], cL: 0.05 } : {}) };   /* palm flat on the shin */
KDEF.s022 = { home: [KB0, PDIR], ground: true, abs: true, pose: t => { const tt = 40.7 + (t - 45.76) * 0.09; const p = punchPose(Math.min(tt, T_PUNCH + 0.02)); if (t > 47.6) return keyed0([[47.6, PUNCH1], [47.9, PUNCH1], [48.08, add(PUNCH1, { RH: [0.45, -0.2, 0.75], wR: [0, 0, 0, 0] }), 'out'],   /* in and straight out again: the heat has no time to get in */ [99, add(PUNCH1, { RH: [0.4, -0.22, 0.75], wR: [0, 0, 0, 0] })]], t); return p; } };
const FISTUP = add(STANDS, { RH: [0.3, -0.42, 1.8], cR: 1, poleR: [-0.3, -1, -0.4], hp: -0.1 });
KDEF.s023 = { home: KSF, ground: true, pose: tl => keyed0([[0, add(STANDS, { RH: [0.38, -0.3, 1.32], cR: 1 })], [0.18, add(STANDS, { RH: [0.22, -0.4, 1.38], cR: 1, twist: 0.3, lean: -0.15, hp: 0.3, hyw: -0.5, LH: [0.1, 0.28, 1.05] }), 'snap'], [1.4, add(STANDS, { RH: [0.3, -0.36, 1.32], cR: 1, twist: 0.2, hp: 0.2, hyw: -0.3 })]], tl) };
for (const s of ['s024', 's025', 's026', 's027', 's028']) KDEF[s] = { home: KSF, ground: true, pose: tl => add(STANDS, { RH: [0.36, -0.12, 1.32], cR: 1, hp: s === 's028' ? 0.1 + 0.3 * ss(tl / 1.2) : 0.05, hyw: s === 's028' ? -0.25 * ss(tl / 1.2) : 0 }) };
KDEF.s029a = { home: KSF, ground: true, pose: tl => add(STANDS, { RH: [0.36, -0.12, 1.32], cR: 1, hp: 0.4, hyw: -0.25 }) };
KDEF.s029b = { home: KSF, ground: true, pose: tl => add(STANDS, { RH: [0.42, -0.3, 1.18], cR: 1, hp: 0.32, hyw: -0.35 }) };   // he looks down at the fist held away from his face
for (const s of ['s029c', 's031', 's033', 's034a', 's034b', 's034c']) KDEF[s] = { home: KSF, ground: true, pose: tl => add(FISTUP, { RH: [0.3, -0.42, 1.8 + 0.008 * Math.sin(tl * 40) * (s === 's031' ? 1 : 0.3)] }) };
KDEF.s034c = { home: KSF, ground: true, pose: tl => keyed0([[0, FISTUP], [0.9, add(FISTUP, { RH: [0.32, -0.44, 1.84], hp: -0.05 }), 'io'], [1.62, add(FISTUP, { RH: [0.31, -0.43, 1.82] })]], tl) };
story = t => t;
KEYS = { K: t => { const s = shotAt(t), d = KDEF[s[2]] || KDEF.s002; return d.pose(t - (d.abs ? 0 : s[0])); } };
function kUse(name) { const d = KDEF[name] || KDEF.s002; HOME.K = [d.home[0].clone(), d.home[1]]; const town = SETOF(name) === 'town';
  const deck = d.home[0] === KS; KGROUND = d.ground ? (town ? (x, y) => GZ(x, y) : deck ? () => RIVER_DECK : (x, y) => RGZ(x, y)) : null; if (d.ground) HOME.K[0].z = town ? GZ(HOME.K[0].x, HOME.K[0].y) : deck ? RIVER_DECK : RGZ(HOME.K[0].x, HOME.K[0].y); }
K_FACE = [[[0, 'grim'], [0.5, 'strain', 0.05], [0.9, 'grim', 0.2], [2.9, 'focus', 0.2], [4.1, 'grim', 0.05], [5.6, 'strain', 0.1], [6.6, 'grim', 0.2], [12.7, 'alarm', 0.1], [13.3, 'deadpan', 0.3],
  [16.0, 'focus', 0.2], [19.5, 'deadpan', 0.3], [21.95, 'alarm', 0.06], [22.6, 'deadpan', 0.3], [25.8, 'alarm', 0.1], [27.2, 'grim', 0.2], [28.4, 'strain', 0.2], [31.0, 'dazed', 0.3],
  [35.6, 'focus', 0.2], [39.2, 'strain', 0.05], [40.2, 'strain'], [T_PUNCH, 'strain'], [42.2, 'hurt', 0.05], [44.2, 'dazed', 0.3], [45.0, 'alarm', 0.2], [49.62, 'hurt', 0.05], [50.4, 'grim', 0.3],
  [57.6, 'focus', 0.2], [58.8, 'alarm', 0.04], [59.7, 'dazed', 0.25], [60.6, 'grim', 0.3], [64.1, 'strain', 0.2], [66.5, 'grim', 0.3], [69.0, 'strain', 0.3], [71.9, 'dazed', 0.5], [72.8, 'grim', 0.4]],
  [1.9, 6.0, 9.2, 13.1, 13.4, 17.0, 20.1, 23.0, 30.2, 37.0, 44.6, 47.0, 52.0, 55.6, 60.1, 63.0, 66.2, 70.2], [[2.95, 0, 0.9], [6.6, 0.1, -0.2], [7.8, -0.4, -0.7], [10.1, 0.3, 0.2], [13.0, 0.2, 0.6],
  [14.4, -0.7, -0.3], [18.7, -0.3, -0.7], [22.0, 0, -0.8], [23.6, 0.1, 0.9], [25.9, 0.2, 0.9], [26.6, -0.7, 0.2], [35.6, 0, -0.9], [36.5, 0.2, -0.3], [39.2, 0.3, 0], [44.2, 0.1, 0.5], [57.6, -0.2, 0.3],
  [58.8, -0.5, -0.6], [60.6, 0.1, 0.4], [64.1, 0.3, 0.2], [67.4, 0.1, -0.5], [71.9, 0.2, -0.6]]];

// ================================================================ shot setups
const sheaf = (J) => J.hip.clone();
const above = (p, h = 0.6) => { p.z = Math.max(p.z, RGZ(p.x, p.y) + h); return p; };
const flashLook = (t, t0, k = 1) => { const a = t - t0; g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${0.75 * k})`; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(255,220,180,${0.12 * k})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  if (a < 0.1) { g.globalAlpha = 1 - a / 0.1; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); } g.globalAlpha = 1; const gr = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, `rgba(255,250,240,${0.55 * k})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); };
const steamUp = (at, t0, t1, o = {}) => EMIT.push(Object.assign({ at: typeof at === 'function' ? at : () => at, t0, t1, n: 14, life: 1.2, rise: 1.2, spread: 0.3, size: 0.3, grow: 2.5, op: 0.35, col: '#f0e4e0', seed: Math.floor(t0 * 13) }, o));

const palm = () => { const o = KC.o.glL; return o.position.clone().addScaledVector(V3(0, 0, -1).applyQuaternion(o.quaternion), 0.03); };
// ---- s001 touch count: the left fist on the rod
SHOT.s001 = (t, tl) => { kUse('s001'); const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0), p = KC.o.glL.position.clone();
  return { cam: [p.clone().addScaledVector(f, 0.42).addScaledVector(left, 0.28).add(V3(0, 0, 0.05)), p.clone().add(V3(0, 0, -0.03)), 34 + 18 * ss((tl - 0.05) / 0.12)], rod: 1, post: [t2 => FX.touchCount(t2, Object.assign({ at: KC.o.glL.position.clone() }, TC1))] }; };
// ---- s002 wide worm-eye: tiny grey figure, the giant's glowing leg on top; s003 close face, rod in the fist
SHOT.s002 = (t, tl) => { kUse('s002'); useGiant('town'); return { cam: [V3(-0.3, 20.5, townZ(20.5) + 0.18), V3(-0.4, 31, townZ(31) + 7.2), 16], rod: 1 }; };
SHOT.s003 = (t, tl) => { kUse('s003'); useGiant('town'); const J = kJ(t), f = facing(J), tg = J.hc.clone().add(V3(0, 0, -0.25));
  return { cam: [tg.clone().addScaledVector(f, 1.1 - 0.15 * tl).add(V3(0, 0, -0.12)), tg.clone().add(V3(0, 0, 0.22)), 38], rod: 1 }; };
POPS = [{ t0: 1.37, t1: 2.7, text: 'ROUND 3', x: 110, y: H - 230, size: 130 }, { t0: 2.25, t1: 2.9, text: 'TUNGSTEN', x: 128, y: H - 95, size: 92, col: '#c8ccd4', shadow: '#3a3c44' },
  { t0: 37.63, t1: 38.38, text: 'ROUND 4', x: 110, y: 150, size: 130 }, { t0: 39.2, t1: 40.15, text: 'METEORITE IRON', x: 128, y: H - 110, size: 84, col: '#dfe6f0', shadow: '#24282e' }];
// ---- s004a-c: the sole comes down; impact; the planted foot pouring fire
SHOT.s004a = (t, tl) => { kUse('s004a'); useGiant('town'); return { cam: [V3(KT.x + 0.9, KT.y - 2.2, townZ(KT.y - 2.2) + 0.15), V3(KT.x, KT.y + 1, townZ(KT.y) + 6), 15] }; };
SHOT.s004b = (t, tl) => { kUse('s004b'); useGiant('town'); const J = kJ(t), f = facing(J), tg = J.hc.clone();
  if (t > 4.16) GIANT_ON = false;   /* the descending sole swallowed the lens and blacked him out: last frames show him alone under its glow (2D, below) */
  return { cam: [tg.clone().addScaledVector(f, 0.95).add(V3(0, 0, -0.32)), tg.clone().add(V3(0, 0, 0.12)), 28 + 16 * ss(tl / 0.1)], k: t < 4.3, over: [t2 => { if (t2 <= 4.16) return; const k = ss((t2 - 4.16) / 0.12), gr = g.createLinearGradient(0, 0, 0, H * 0.7); gr.addColorStop(0, `rgba(255,120,30,${0.95 * k})`); gr.addColorStop(0.5, `rgba(120,30,10,${0.6 * k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }],
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS)], () => FX.bokehBG(t2, { blur: 16, dark: 0.85 })), post: [t2 => FX.impactFrame(t2, { t0: 4.3, at: [W / 2, H * 0.3], color: '#ffd8a0', sparkColor: '#ffb060' })], shake: t > 4.3 ? 0.06 : 0 }; };
SHOT.s004c = (t, tl) => { useGiant('town'); KGROUND = null; HOME.K = [KT.clone().add(V3(0, 0, -5)), 0];
  const fp = KT.clone(); steamUp(fp.clone().add(V3(0, 0, 0.5)), 4.4, 5.6, { n: 26, size: 1.1, spread: 2.2, rise: 3, op: 0.4 });
  LAVAPOOL.visible = true; LAVAPOOL.position.set(fp.x, fp.y - 0.5, GZ(fp.x, fp.y) + 0.02); LAVAPOOL.rotation.x = Math.atan(TOWN_SLOPE); LAVAPOOL.scale.setScalar(2.6 + 0.3 * tl); LAVAPOOL.material.opacity = 0.75;
  const pts = []; for (let i = 0; i < 26; i++) { const r = rng(i), a = r() * 6.28, d = 1.6 + r() * 0.9; pts.push([fp.clone().add(V3(Math.cos(a) * d, Math.sin(a) * d - 0.5, GZ(fp.x, fp.y) - fp.z + 0.2 + r() * 1.2)), 0.9 + r() * 0.7, i, '#ff8a2a']); }
  return { k: false, cam: [V3(fp.x + 3.2, fp.y - 6.5, GZ(fp.x, fp.y - 6.5) + 0.9), fp.clone().add(V3(0, 0, 1.8)), 24], flames: pts }; };
// ---- s004d-e: a grey hand pushes out of the rock, then he walks out dripping fire
SHOT.s004d = (t, tl) => { kUse('s004d'); useGiant('town'); const sink = t < 6.05 ? 1.25 * (1 - ss((t - 5.62) / 0.43)) : 0; if (sink > 0) { KGROUND = (x, y) => GZ(x, y) - sink; HOME.K[0].z -= sink; }   /* he climbs up out of the glowing rock: hand first, then the shoulder, then the head */
  const J = kJ(t), p = KC.o.glL.position.clone();
  if (t < 6.05) { const gp = V3(p.x, p.y, GZ(p.x, p.y) + 0.012); FOOTPRINT.visible = true; FOOTPRINT.position.copy(gp); FOOTPRINT.rotation.set(Math.atan(TOWN_SLOPE), 0, 0); FOOTPRINT.scale.set(0.9, 0.9, 1); FOOTPRINT.material.opacity = 0.85; }
  const drips = []; for (let i = 0; i < 10; i++) { const r = rng(i + 50); drips.push([p.clone().lerp(J.shL, r()).add(V3(0, 0, 0.05)), 0.12 + 0.08 * r(), i, '#ff7a1a']); }
  if (t < 6.05) { const gp = V3(p.x, p.y, GZ(p.x, p.y)); const up = ss((t - 5.62) / 0.43); return { noClear: true, cam: [gp.clone().add(V3(0.6, -1.6 - 0.8 * up, 0.45 + 0.5 * up)), gp.clone().add(V3(0, 0, 0.35 + 0.8 * up)), 30], flames: drips }; }   /* low and tight on the glowing rock: the grey hand breaks out of it */
  return { noClear: true, cam: [p.clone().add(V3(0.9, -2.7, 0.15)), p.clone().add(V3(0, 0.4, 0.2)), 30], flames: drips }; };   /* in front of him: the overhanging sole stays behind his head */
SHOT.s004e = (t, tl) => { kUse('s004e'); useGiant('town'); const J = kJ(t), y = J.hip.y; const drips = []; for (let i = 0; i < 14; i++) { const r = rng(i + 70); drips.push([J.shL.clone().lerp(J.anR, r()).add(V3((r() - 0.5) * 0.2, 0, 0)), 0.1 + 0.08 * r(), i, '#ff7a1a']); }
  steamUp(() => KC.o.glR.position.clone(), 6.5, 7.7, { n: 8, size: 0.06, spread: 0.03, rise: 0.4, col: '#8a8a90' });
  const f = facing(J), rt = V3(f.y, -f.x, 0), c = J.hip.clone().addScaledVector(rt, -2.6).addScaledVector(f, 0.9); c.z = townZ(c.y) + 0.45; return { cam: [c, J.hip.clone().add(V3(0, 0, 0.45)), 26], flames: drips }; };
// ---- s005-s007: lava slides off; 1,200 / 3,422 °C; raindrops pop to steam on his head
SHOT.s005 = (t, tl) => { kUse('s005'); const J = kJ(t), a = J.elL.clone(), b = KC.o.f1bL.position.clone(); const gobs = []; for (let i = 0; i < 4; i++) { const u = ((tl * 0.35 + i * 0.27) % 1); gobs.push([a.clone().lerp(b, u).add(V3(0, 0, 0.03 - 0.3 * Math.max(0, u - 0.95) * 10)), 0.06, i, '#ffa040']); }
  steamUp(b, 7.7, 10, { n: 10, size: 0.05, spread: 0.03, rise: 0.3 });
  const f = facing(J), lft = V3(-f.y, f.x, 0); return { cam: [a.clone().lerp(b, 0.5).addScaledVector(f, 0.42).addScaledVector(lft, 0.38).add(V3(0, 0, 0.12)), a.clone().lerp(b, 0.6), 34], flames: gobs,
    over: [t2 => FX.odometer(t2, { t0: 8.32, dur: 1.0, value: 1200, suffix: '°C', sep: ',', at: (() => { const [x, y] = FX.project(b); return [Math.min(x + 260, W - 560), Math.max(120, y - 260)]; })(), size: 100, hold: 0.55 })] }; };
SHOT.s006 = (t, tl) => { kUse('s006'); const J = kJ(t), c = J.hip.clone(); LAVAPOOL.visible = true; LAVAPOOL.position.set(c.x, c.y, GZ(c.x, c.y) + 0.03); LAVAPOOL.rotation.x = Math.atan(TOWN_SLOPE); LAVAPOOL.scale.setScalar(1.5); LAVAPOOL.material.opacity = 0.55 - 0.15 * tl / 2.6;
  steamUp(c.clone().setZ(GZ(c.x, c.y) + 0.1), 10, 12.6, { n: 16, size: 0.4, spread: 1.2, rise: 1.0, op: 0.3 });
  const a = -0.5 + Math.PI * 0.55 * EASE.io(tl / 2.6); return { cam: [c.clone().add(V3(Math.cos(a) * 3.0, Math.sin(a) * 3.0, 0.4)), c.clone().add(V3(0, 0, 0.45)), 28],
    over: [t2 => { const k = clamp((t2 - 10.0) / 0.5, 0, 1); g.save(); g.globalAlpha = 1 - 0.3 * k; FX.odometer(t2, { t0: 7.0, dur: 0.01, value: 1200, suffix: '°C', sep: ',', at: [lerp(W * 0.5, 120, k), lerp(H * 0.5, 120, k)], size: lerp(100, 60, k), hold: 99 }); g.restore();
      FX.odometer(t2, { t0: 11.32, dur: 1.0, value: 3422, from: 1200, suffix: '°C', sep: ',', at: (() => { const [x, y] = FX.project(kJ(t2).hc); return [x + 160, y - 160]; })(), size: 108, hold: 99 }); }] }; };
SHOT.s007 = (t, tl) => { kUse('s007'); const J = kJ(t), f = facing(J), tg = J.hc.clone();
  return { cam: [tg.clone().addScaledVector(f, 0.8).add(V3(0, 0, 0.05)), tg, 42], over: [t2 => { const [x, y] = FX.project(kJ(t2).hc.clone().add(V3(0, 0, 0.2))), r = rng(Math.floor(t2 * 8));
    g.save(); for (let i = 0; i < 4; i++) { const px = x + (r() - 0.5) * 300, py = y + (r() - 0.5) * 80, k = (t2 * 8) % 1; g.globalAlpha = 0.8 * (1 - k); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px, py - 30 * k, 8 + 30 * k, 0, 7); g.fill(); } g.restore();
    FX.odometer(t2, { t0: 7.0, dur: 0.01, value: 3422, suffix: '°C', sep: ',', at: [120, 120], size: 60, hold: 7.3 }); }] }; };
// ---- s008-s009: hot tungsten oxidises: pale yellow crust flakes off the shoulder; the knuckle flakes like ash; the glove smokes
SHOT.s008 = (t, tl) => { kUse('s008'); const J = kJ(t), sh = J.shL.clone().add(ap(J.Mc, -0.05, 0.03, 0.02)), u = ss((tl - 2.2) / 1.6);
  EMIT.push({ at: () => sh.clone(), t0: 14.34, t1: 18.6, n: 44, life: 1.3, rise: 0.3, spread: 0.14, size: 0.022 + 0.02 * u, grow: 0.3, op: 0.9, col: '#f0e0a0', drift: V3(1.2, -0.4, 0.1), seed: 91 });
  if (u > 0) EMIT.push({ at: () => J.elL.clone(), t0: 16.4, t1: 18.6, n: 14, life: 1.2, rise: 0.6, spread: 0.25, size: 0.1, grow: 3, op: 0.25, col: '#a0a0a8', seed: 93 });
  const tg = sh.clone().lerp(J.hip.clone().add(V3(0, 0, 0.3)), u * 0.5), out = ap(J.Mc, -1, 0.75, 0.45).normalize();
  rustAt(sh.clone().addScaledVector(out, 0.045), out, clamp((t - 14.34) / 3.6, 0, 1), 0.05, 501);
  const pin = EASE.io(clamp(tl / 2.2, 0, 1)); return { cam: [tg.clone().addScaledVector(out, 0.95 - 0.22 * pin + 1.2 * u).add(V3(0, 0, 0.1 + 0.05 * pin)), tg, 34] }; };
SHOT.s009 = (t, tl) => { kUse('s009'); const J = kJ(t), k = KC.o.f1aL.position.clone(), gR = KC.o.glR.position.clone();
  EMIT.push({ at: () => k.clone(), t0: 18.8, t1: 19.0, n: 3, life: 1.4, rise: 0.2, spread: 0.02, size: 0.025, grow: 0.2, op: 1, col: '#f0e0a0', drift: V3(0.4, -0.2, 0.15), seed: 95 });
  steamUp(gR, 18.6, 21.18, { n: 14, size: 0.07, spread: 0.04, rise: 0.5, col: '#7a7a80', op: 0.45 });
  { const cn = k.clone().lerp(gR, 0.5).add(V3(0.35, -0.5, 0.2)).sub(k).normalize(); rustAt(k.clone().addScaledVector(cn, 0.012), cn, 0.6 + 0.4 * clamp((t - 18.6) / 2.4, 0, 1), 0.035, 502); }
  const dr = EASE.io(clamp(tl / 2.58, 0, 1)); return { cam: [k.clone().lerp(gR, 0.5).add(V3(0.35 - 0.2 * dr, -0.5 + 0.08 * dr, 0.2 + 0.06 * dr)), k.clone().lerp(gR, 0.5), 32] }; };
// ---- s010: one step sinks him ankle-deep; 1,300 kg; tilt up 30 m of giant
SHOT.s010 = (t, tl) => { kUse('s010'); const s0 = SINKF(t); const kg = KGROUND; KGROUND = (x, y) => kg(x, y) + s0; HOME.K[0].z += s0; useGiant('town');
  const J = kJ(t), GJ = CK.rigC(GIANT, t), u = EASE.io(clamp((tl - 2.1) / 2.1, 0, 1)), tg = J.hip.clone().add(V3(0, 0, 0.4)).lerp(GJ.hc, u);
  const step = V3(J.anL.x, J.anL.y, GZ(J.anL.x, J.anL.y)); if (t > 21.9) { CRATER.visible = true; CRATER.position.copy(step).add(V3(0, 0, 0.02)); CRATER.rotation.x = Math.atan(TOWN_SLOPE); CRATER.scale.setScalar(0.35); }
  return { noClear: true, cam: [V3(1.9 + 2.0 * u, 19.0 - 9.0 * u, townZ(19 - 9 * u) + 0.9 + 2.0 * u), tg, 28 - 8 * u],   /* backs off as it tilts so the 30 m giant is seen whole, not from inside its shin */
    over: [t2 => FX.odometer(t2, { t0: 21.6, dur: 1.0, value: 1300, suffix: ' kg', sep: ',', at: (() => { const [x, y] = FX.project(V3(-2.5, 24.0, townZ(24.0) + 0.7)); return [Math.max(60, x - 320), y + 30]; })(), size: 96, hold: 0.7 }),
      t2 => FX.odometer(t2, { t0: 23.9, dur: 1.2, value: 30, suffix: ' m', at: [W - 520, H * 0.42], size: 120, hold: 0.5 })] }; };
// ---- s011: crane from behind his heels: the foot passes over and lands on a roof down the road
SHOT.s011 = (t, tl) => { kUse('s011'); useGiant('town'); const J = kJ(t), u = EASE.io(tl / 1.4);
  if (t > 26.75) { steamUp(ROOF.clone(), 26.75, 26.95, { n: 30, size: 1.2, spread: 3, rise: 3, op: 0.5, col: '#c8a890', life: 1.5 }); }
  const k2 = ss((tl - 0.7) / 0.6);   /* crane from behind his heels (he stays in the foreground), the foot passes over him, then the tilt follows it onto the roof */
  return { cam: [J.hip.clone().add(V3(0.45, -1.3 - 0.6 * k2, -0.45 + 0.5 * u)), J.hip.clone().add(V3(-0.3, 4, 5.0)).lerp(ROOF, 0.85 * k2), 18], noClear: true, shake: t > 26.75 ? 0.08 : 0,
    post: [t2 => chips(t2, ROOF, 26.76)] }; };
// ---- s012-s014: the pit; he can't keep up; wood, glass, people
// s012: a real footprint pit: sole + heel + 5 toe pits, a dark cracked rim, the glow fading from the walls to the floor
const FPRINT = (() => { const g2 = new THREE.Group(), sole = new THREE.Shape(); for (let j = 0; j <= 40; j++) { const a = j / 40 * 6.283, rx = 1.0 + 0.12 * Math.cos(a), ry = 1.55; const x = rx * Math.cos(a) * (Math.sin(a) > 0 ? 1.0 : 0.82), y = ry * Math.sin(a); j ? sole.lineTo(x, y) : sole.moveTo(x, y); }
  const glow = new THREE.MeshBasicMaterial({ color: hex('#ff6a1e'), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }), core = new THREE.MeshBasicMaterial({ color: hex('#ffc070'), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }), rim = new THREE.MeshBasicMaterial({ color: hex('#1a0d08') });
  const add = (geo, m, x, y, sx, sy, z) => { const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.scale.set(sx, sy, 1); g2.add(me); };
  add(new THREE.ShapeGeometry(sole), rim, 0, 0, 1.12, 1.08, 0.0); add(new THREE.ShapeGeometry(sole), glow, 0, 0, 1, 1, 0.005); add(new THREE.ShapeGeometry(sole), core, 0, -0.1, 0.55, 0.6, 0.01);
  const C = new THREE.CircleGeometry(1, 24); [[-0.62, 1.75, 0.3], [-0.22, 1.92, 0.27], [0.18, 1.9, 0.25], [0.52, 1.75, 0.22], [0.8, 1.5, 0.19]].forEach(([x, y, r]) => { add(C, rim, x, y, r * 1.25, r * 1.35, 0.0); add(C, glow, x, y, r, r * 1.1, 0.005); });
  g2.visible = false; scene.add(g2); return g2; })();
SHOT.s012 = (t, tl) => { kUse('s012'); useGiant('away'); fixAway(t); const c = KT.clone(); FPRINT.visible = true; FPRINT.position.set(c.x, c.y, GZ(c.x, c.y) + 0.02); FPRINT.rotation.set(Math.atan(TOWN_SLOPE), 0, Math.PI); FPRINT.scale.setScalar(1.7);
  steamUp(c.clone().setZ(GZ(c.x, c.y)), 26.96, 28.3, { n: 14, size: 0.6, spread: 1.6, rise: 1.2, op: 0.3 });
  return { cam: [c.clone().add(V3(0.4, -1.2, 9 + 2 * tl)), c.clone(), 30] }; };
SHOT.s013 = (t, tl) => { kUse('s013'); useGiant('away'); fixAway(t); const J = kJ(t), f = facing(J);
  const s0 = -0.06 * Math.abs(Math.sin(tl * Math.PI / 0.65)); HOME.K[0].z += s0;
  const u = EASE.io(tl / 3.3); return { noClear: true, cam: [J.hip.clone().addScaledVector(f, -3.4 - 0.8 * u).add(V3(0.7, 0, 0.35)), J.hip.clone().addScaledVector(f, 10).add(V3(0, 0, 2.6)), 22] }; };
SHOT.s014a = (t, tl) => { useGiant('away'); fixAway(t); const p = PORCH.position.clone(), u = ss(tl / 1.2); const pts = []; for (let i = 0; i < 26; i++) { const r = rng(i + 3); if (r() > 0.25 + u) continue; const on = r(), y = -1.5 + r() * 3.0; pts.push([p.clone().add(on < 0.45 ? V3(-0.6 + r() * 1.2, y, 0.42 + r() * 0.15) : on < 0.75 ? V3(-0.75, y, 1.55 + r() * 0.1) : V3(-0.75, y, 0.6 + r() * 0.7)), 0.8 + 0.5 * r(), i, '#ff9a3a']);   /* rooted on the deck boards, the rail and the balusters, licking up */ }
  steamUp(p.clone().add(V3(0, 0, 3)), 31.8, 33.1, { n: 12, size: 0.8, spread: 1.0, rise: 3, col: '#5a4a48', op: 0.35 });
  return { k: false, cam: [p.clone().add(V3(4.0, -3.4, 0.8)), p.clone().add(V3(0, 0.4, 1.4)), 26], flames: pts }; };
SHOT.s014b = (t, tl) => { useGiant('away'); fixAway(t); const wall = V3(TOWN_BX, 15, townZ(15) + 4); return { k: false, cam: [wall.clone().add(V3(-5.0, -3.2, -2.2)), wall, 28],
  post: [t2 => { const k = (t2 - 33.25) * 0.45; if (k < 0) return; const r = rng(5); g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 90; i++) { const [x0, y0] = FX.project(wall.clone().add(V3(0, -3 + (i % 5) * 1.6, -1.5 + Math.floor(i / 35) * 2.9))); const a = Math.PI + (r() - 0.5) * 1.6, sp = 200 + r() * 700, x = x0 + Math.cos(a) * sp * k, y = y0 + Math.sin(a) * sp * k + 900 * k * k;
      g.fillStyle = r() < 0.5 ? '#ffffff' : '#ffd8a0'; g.globalAlpha = 0.9; g.save(); g.translate(x, y); g.rotate(r() * 6 + t2 * 6); g.beginPath(); g.moveTo(-10, -20); g.lineTo(12, -6); g.lineTo(-2, 22); g.closePath(); g.fill(); g.restore(); }
    if (t2 - 33.25 < 0.12) { g.globalAlpha = 0.6 * (1 - (t2 - 33.25) / 0.12); g.fillStyle = '#ffe8c0'; g.fillRect(0, 0, W, H); } g.restore(); }] }; };
const R14 = [[-1.6, 0, 4.6], [1.4, 1.2, 4.2], [0.2, 2.6, 4.9], [-2.6, 3.6, 4.3], [2.5, 4.8, 4.5], [-0.8, 6.0, 4.1]].map(([x, dy, v], i) => { const ch = CK.townsfolk(140 + i * 7, { umbrella: false, id: 'p' + i, face: [[[0, ['wide, raised, o', 'wide, frown, shout', 'normal, raised, o'][i % 3]]], [], [[0, (i % 2 ? 0.4 : -0.4), 0.2]]] });
  const go = { Tc: 0.58 + 0.02 * (i % 3), v: 0.72 * v / ch.s * (i === 2 ? 0.9 : 1), duty: 0.47, lift: 0.1 + 0.02 * (i % 3), bob: 0.03, sw: 0.1 + 0.02 * (i % 3), lean: 0.14 + 0.06 * (i % 3),   /* varied arms: pumping, one hand up shielding, both up in panic (a chorus line read as a dance) */
    armSw: [0.34, 0.22, 0.4, 0.3, 0.18, 0.36][i], armZ: [1.08, 1.5, 1.12, 1.62, 1.2, 1.0][i], armZR: [1.08, 1.05, 1.12, 1.62, 1.55, 1.0][i] }; ch.keys = runKeysC(34.0 - [0, 0.37, 0.11, 0.52, 0.29, 0.81][i], go); ch.home = [V3(x, 21 + dy, GZ(x, 21 + dy)), -Math.PI / 2]; return ch; });
CASTS.push(...R14);
const KID = CK.person('child', { id: 'k14', home: [V3(), 0], keys: [[0, P0({ hz: 0.5, air: 1, LFa: [0.25, 0.14, -0.22], RFa: [0.25, -0.14, -0.22], LH: [0.15, 0.2, 0.95], RH: [0.15, -0.2, 0.95], LHc: CURL.grip, RHc: CURL.grip })]], face: [[[0, 'wide, raised, o']], [], []] });
CASTS.push(KID); R14[2].keys = (k0 => t => PK(k0(t), { LH: [0.02, 0.17, 1.62], RH: [0.02, -0.17, 1.62], LHc: CURL.grip, RHc: CURL.grip, poleL: [-0.3, 1, 0.2], poleR: [-0.3, -1, 0.2], lean: 0.12, twist: 0 }))(R14[2].keys);
SHOT.s014c = (t, tl) => { useGiant('away'); for (const c of R14) { setVis(c, true); CK.pose(c, t); } setVis(KID, true); { const J = CK.rigC(R14[2], t), f = ap(J.Mc, 1, 0, 0); KID.home = [J.neck.clone().add(V3(0, 0, -0.12)).addScaledVector(f, -0.05), Math.atan2(f.y, f.x)]; KID._c.clear(); CK.pose(KID, t); }
  return { k: false, cam: [V3(0.3, 12.5, townZ(12.5) + 0.3), V3(0, 22, townZ(22) + 2.2), 22] }; };
// ---- s015: the riverbank; he pulls the hammer free; the touch count begins on the grip
SHOT.s015 = (t, tl) => { kUse('s015'); useGiant('river'); const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0);
  if (t < 36.55) return { cam: [J.hip.clone().addScaledVector(f, 1.6).addScaledVector(left, 0.5).add(V3(0, 0, -0.55)), J.hip.clone().add(V3(0, 0, 0.35)), 26] };
  const p = palm(); return { cam: [p.clone().addScaledVector(f, 0.45).addScaledVector(left, 0.25).add(V3(0, 0, 0.06)), p, 34], post: [t2 => FX.touchCount(t2, Object.assign({ at: palm() }, TC2))] }; };
// ---- s016: from behind the bridge railing, the crowd watching; s017 macro on the hammer head + the planet core ghost
SHOT.s016 = (t, tl) => { kUse('s016'); useGiant('river'); BCROWD_ON = true; LIL_ON = true; LIL.home = [LILB, Math.PI]; LIL.keys = [[0, LILPOSE]]; LIL.face = [[[0, 'normal, raised, dash'], [38.2, 'normal, raised, o', 0.1]], [37.9], []];
  return { cam: [V3(0.4, 14.6, RIVER_DECK + 1.75), V3(-16, 23.5, 4.2), 26 + 3 * tl] }; };
SHOT.s017 = (t, tl) => { kUse('s017'); const hd = HAMMER.children.find(c => c.geometry && c.geometry.type === 'BoxGeometry' && c.geometry.parameters.width > 0.1); const p = hd.getWorldPosition(V3()); const J = kJ(t), f = facing(J);
  return { cam: [p.clone().addScaledVector(f, 0.24).add(V3(0, 0, 0.05)), p, 40 + 10 * tl], render: t2 => FX.split([...KPARTS, HAMMER], () => FX.bokehBG(t2, { blur: 20, dark: 0.5 })), over: [t2 => widman(t2), t2 => planetGhost(t2, 38.45)] }; };
function widman(t) { const k = t - 38.4, r = rng(11); g.save();   /* macro of the hammer face: polished meteorite iron, the Widmanstätten crosshatch, a slow light sweep */
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#5a606a'); gr.addColorStop(0.5, '#b8c0cc'); gr.addColorStop(1, '#4a505a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (const [ang, col] of [[0.0, 'rgba(40,44,52,0.55)'], [1.047, 'rgba(230,236,245,0.45)'], [2.094, 'rgba(40,44,52,0.45)']]) { g.save(); g.translate(W / 2, H / 2); g.rotate(ang); g.strokeStyle = col;
    for (let i = -40; i < 40; i++) { const x = i * 46 + (r() - 0.5) * 18; g.lineWidth = 3 + r() * 9; g.beginPath(); g.moveTo(x, -H); g.lineTo(x + (r() - 0.5) * 30, H); g.stroke(); } g.restore(); }
  const sx = W * (-0.3 + 1.6 * clamp(k / 0.73, 0, 1)), sw = g.createLinearGradient(sx - 260, 0, sx + 260, 0); sw.addColorStop(0, 'rgba(255,255,255,0)'); sw.addColorStop(0.5, 'rgba(255,255,255,0.35)'); sw.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sw; g.fillRect(0, 0, W, H);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore(); }
function planetGhost(t, t0) { const k = clamp((t - t0) / 0.7, 0, 1); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.55 * Math.sin(Math.PI * clamp((t - t0) / 0.75, 0, 1)); const cx = W * 0.5, cy = H * 0.48, R = 190, r = rng(4);
  for (let i = 0; i < 12; i++) { const a0 = i / 12 * 6.283, a1 = a0 + 6.283 / 12, d = 40 + 260 * k * (0.5 + r()); const ox = Math.cos(a0 + 0.26) * d, oy = Math.sin(a0 + 0.26) * d; g.fillStyle = i % 2 ? '#c89070' : '#a87058'; g.beginPath(); g.moveTo(cx + ox, cy + oy);
    g.arc(cx + ox, cy + oy, R, a0, a1); g.closePath(); g.fill(); }
  const gr = g.createRadialGradient(cx, cy, 10, cx, cy, 90); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#b8c4d4'); gr.addColorStop(1, 'rgba(120,130,150,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx + 30 * k, cy - 20 * k, 90, 0, 7); g.fill(); g.restore(); }
// ---- s018: meteor iron floods; the speed insert of the black fist; sprint, skid, the punch into the bank
SHOT.s018a = (t, tl) => { kUse('s018a'); useGiant('river'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(V3(0, 0, 0.4));
  return { cam: [above(tg.clone().addScaledVector(f, 1.3).addScaledVector(right, -1.2).add(V3(0, 0, 0.25)), 0.5), tg.clone().add(V3(0, 0, 0.2)), 30], post: [t2 => FX.touchCount(t2, Object.assign({ at: palm() }, TC2))] }; };
SHOT.s018b = (t, tl) => { kUse('s018b'); useGiant('river'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.wrR.clone();
  return { cam: [tg.clone().addScaledVector(right, 0.85).addScaledVector(f, 0.35).add(V3(0, 0, 0.05)), tg, 34], render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS)], () => FX.speedBG(t2, { dir: 0.1, dark: 0.45 })) }; };
const PIMP = () => { const J = rig('K', T_PUNCH); return KC.o.glR.position.clone(); };
let PHIT = null;
SHOT.s018c = (t, tl) => { MUD.visible = true; { const Jm = rig("K", story(t)); MUD.position.set(KP.x, KP.y, Math.min(Jm.anL.z, Jm.anR.z) - 0.07); MUD.rotation.x = 0; } kUse('s018c'); useGiant('river'); const J = kJ(t); if (!PHIT) { const s0 = rig('K', T_PUNCH + 0.01); PHIT = s0.wrR.clone(); }
  if (t > T_PUNCH) { steamUp(PHIT.clone(), T_PUNCH, T_PUNCH + 0.2, { n: 22, size: 0.4, spread: 0.6, rise: 0.8, col: '#6a5040', op: 0.6, life: 0.9 }); }
  const cp = above(KP.clone().add(V3(1.2, -2.6, 0.6)), 0.5);   /* clear of the lamp post that sat on the contact */ return { strike: 1, cam: [cp, J.hip.clone().lerp(RFOOT, 0.15).add(V3(0, 0, 0.7)), 24], shake: t > T_PUNCH && t < T_PUNCH + 0.3 ? 0.12 : 0,
    post: [t2 => FX.swoosh(t2, { t0: T_PUNCH - 0.066, t1: T_PUNCH, life: 0.4, w: 70, path: s => rig('K', T_PUNCH - 0.066 + 0.066 * s).wrR.clone() }), t2 => FX.impactFrame(t2, { t0: T_PUNCH, at: PHIT || J.wrR, sparkColor: '#d8c8a8' }), t2 => chips(t2, PHIT || J.wrR, T_PUNCH)] }; };
// ---- s019: low side hold after impact: the foot above, the fist buried, a crack runs out; s020 the giant tips, steam, the crowd, he is thrown across
SHOT.s019 = (t, tl) => { MUD.visible = true; { const Jm = rig("K", story(t)); MUD.position.set(KP.x, KP.y, Math.min(Jm.anL.z, Jm.anR.z) - 0.07); MUD.rotation.x = 0; } kUse('s019'); useGiant('river'); const p = PHIT || KP; steamUp(p.clone(), 41.23, 41.9, { n: 8, size: 0.25, spread: 0.3, rise: 0.5, col: '#6a5040' });
  const fr = KC.o.glR.position.clone(), rt = V3(Math.sin(PDIR), -Math.cos(PDIR), 0), fw = V3(Math.cos(PDIR), Math.sin(PDIR), 0);   /* low on his right side at fist height: the glove buried to the wrist under the sole */
  return { noClear: true, cam: [fr.clone().addScaledVector(rt, 2.2).addScaledVector(fw, 0.3).add(V3(0, 0, 0.2)), fr.clone().addScaledVector(fw, 0.4).add(V3(0, 0, 0.8)), 20], over: [t2 => chips(t2 + 0.25, fr, 41.23), t2 => {   /* mud and stones in the air from the strike */ const [x, y] = FX.project(p), k = clamp((t2 - 41.4) / 0.4, 0, 1); g.save(); g.strokeStyle = '#1a0e08'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); let px = x, py = y, r = rng(3);
    for (let i = 0; i < 12 * k; i++) { px -= 40 + r() * 30; py += (r() - 0.4) * 30; g.lineTo(px, py); } g.stroke(); g.restore(); }] }; };
SHOT.s020 = (t, tl) => { MUD.visible = true; { const Jm = rig("K", story(t)); MUD.position.set(KP.x, KP.y, Math.min(Jm.anL.z, Jm.anR.z) - 0.07); MUD.rotation.x = 0; } kUse('s020'); useGiant('river'); KXF = FLIGHT; BCROWD_ON = true; LIL_ON = true; LIL.home = [LILB, Math.PI]; LIL.keys = [[0, LILPOSE], [42.7, LILPOSE], [43.0, PK(LILPOSE, { LH: [0.1, 0.25, 1.55], RH: [0.1, -0.25, 1.55] }), 'out']];
  if (t > 42.35) { steamUp(V3(-14, 2, 0), 42.35, 42.9, { n: 60, size: 6, spread: 14, rise: 12, grow: 2.5, op: 0.6, life: 2.0, col: '#f4ecea' }); }
  const u = EASE.io(tl / 1.03); return { noClear: true, cam: [V3(8 + 4 * u, -22 - 6 * u, 10 + 4 * u), V3(-12, 4, 5), 26], giantXF: giantLie,
    over: [t2 => { const k = t2 - 42.45; if (k > 0 && k < 0.5) { g.save(); g.globalAlpha = 0.7 * (1 - k / 0.5); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.restore(); } }] }; };
// ---- s021: flash: steel leaned on him (chunk 10); then back: he stares from the far bank
SHOT.s021a = (t, tl) => { kUse('s021a'); GIANT_ON = true; GIANT.home = [V3(0, 37, townZ(37) - 0.4), -Math.PI / 2]; GIANT.keys = [[0, PK(gBase, { LF: [0.303, 0.14], RF: [-0.303, -0.14] })]];
  if (!SHIN_PT) { cache.clear(); GIANT._c.clear(); CK.poseGiant(GIANT, 43.0); const J0 = kJ(42.95), sh = J0.shL.clone(), GJ = CK.rigC(GIANT, t); let best = null; for (const sd of ['L', 'R']) { const c = GJ['kn' + sd].clone().lerp(GJ['an' + sd], 0.45); if (!best || c.distanceTo(sh) < best.distanceTo(sh)) best = c; }
    const ms = GIANT.lumps.filter(L => L.m.visible).map(L => L.m); ms.forEach(m => m.updateMatrixWorld()); const dir = V3(best.x - sh.x, best.y - sh.y, -0.25).normalize(), h = new THREE.Raycaster(sh, dir).intersectObjects(ms, false)[0]; SHIN_PT = h && h.distance < 1.0 ? h.point.clone().addScaledVector(dir, -0.03) : sh.clone().addScaledVector(dir, 0.6); cache.clear(); }   /* the left palm lands flat on the shin */ TOFF = () => ss((t - 43.1) / 0.6);
  const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.8; KM = { name: 'steel', prev: null, r: 9, seam: 0, org: 'palmL' };
  return { cam: [J.hip.clone().add(V3(-2.3, -0.9, 0.75)), KC.o.glL.position.clone().lerp(J.shL, 0.5), 28], noClear: true, heat: 1, over: [t2 => flashLook(t2, 42.93)] }; };   /* his left side: the steel arm bends in profile against the shin */
SHOT.s021b = (t, tl) => { kUse('s021b'); useGiant('river'); const J = kJ(t), f = facing(J); return { cam: [J.hip.clone().addScaledVector(f, 2.4).add(V3(0.6, 0, 0.6)), J.hip.clone().add(V3(0, 0, 0.5)), 30], giantXF: giantLie }; };
// ---- s022: slow-motion replay of the punch: in and out; a thin heat line only on the knuckles
SHOT.s022 = (t, tl) => { MUD.visible = true; { const Jm = rig("K", story(t)); MUD.position.set(KP.x, KP.y, Math.min(Jm.anL.z, Jm.anR.z) - 0.07); MUD.rotation.x = 0; } kUse('s022'); GT = T_PUNCH; useGiant('river'); GIANT.keys = [[0, gRiverKeys[3][1]]]; const J = kJ(t), w = KC.o.glR.position.clone(); HEATUR.uO.value.copy(w); HEATUR.uR.value = 0.07; HEATUR.uK.value = 0.9;
  const u = EASE.io(tl / 3.81), rt = V3(Math.sin(PDIR), -Math.cos(PDIR), 0), fw = V3(Math.cos(PDIR), Math.sin(PDIR), 0), fp = KP.clone().addScaledVector(fw, 0.8); fp.z = RGZ(fp.x, fp.y);   /* side-on at knuckle height, nothing in front: the fist goes in and comes out */
  return { noClear: true, cam: [fp.clone().addScaledVector(rt, 1.7 - 0.2 * u).addScaledVector(fw, 0.2).add(V3(0, 0, 0.35)), fp.clone().addScaledVector(fw, -0.2).add(V3(0, 0, 0.5)), 26], heatR: 1, over: [t2 => { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.35)'; g.fillRect(0, 0, W, H); g.restore();
    g.save(); g.font = `700 40px ${FX.FONT.mono}`; g.fillStyle = '#ffffff'; g.globalAlpha = 0.8; g.fillText('REPLAY  ×0.1', 90, H - 80); g.restore(); }] }; };
// ---- s023: water slams the red-hot right arm; steam shrieks out; he flinches
SHOT.s023 = (t, tl) => { kUse('s023'); useGiant('river'); const J = kJ(t), _ag = armGlow(0.9 - 0.3 * ss((tl - 0.2) / 0.9)), f = facing(J), right = V3(f.y, -f.x, 0); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.85 - 0.35 * ss((tl - 0.2) / 0.9);
  const ARM = () => KC.o.glR.position.clone(), T_HIT = 49.57 + 0.22;
  /* a slap of river water hits the red-hot forearm at T_HIT: steam shrieks out sideways and up (white, lit warm) */
  steamUp(ARM, T_HIT, T_HIT + 0.35, { n: 60, size: 0.22, spread: 0.12, rise: 1.4, drift: right.clone().multiplyScalar(1.6), op: 0.85, life: 1.0, grow: 4, col: '#fff4ea', seed: 31 });
  steamUp(ARM, T_HIT + 0.3, 50.97, { n: 30, size: 0.3, spread: 0.15, rise: 0.8, drift: right.clone().multiplyScalar(0.8), op: 0.5, life: 1.2, col: '#f4e8e0', seed: 32 });
  return { cam: [(() => { const c = ARM().addScaledVector(f, 0.85).addScaledVector(right, 0.5); c.z = J.hc.z - 0.05; return c; })(), ARM().lerp(J.hc, 0.4), 30], noClear: true, heatR: 1, shake: Math.abs(t - T_HIT) < 0.25 ? 0.05 : 0,
    over: [t2 => { const k = t2 - T_HIT, [ax, ay] = FX.project(KC.o.glR.position.clone()), r = rng(7); g.save();
      { const hk = k < 0 ? 1 : Math.max(0, 1 - k / 0.7), gr = g.createRadialGradient(ax, ay, 10, ax, ay, 260);   /* the red-hot fist's glow, killed by the water */
        gr.addColorStop(0, 'rgba(255,150,60,' + 0.75 * hk + ')'); gr.addColorStop(1, 'rgba(255,80,20,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(ax - 260, ay - 260, 520, 520); g.globalCompositeOperation = 'source-over'; }
      if (k < 0) { const q = 1 + k / 0.22, x0 = -80 + (ax + 80) * q;   /* the water sheet flies in from the river side (screen left) */
        g.fillStyle = 'rgba(150,190,225,0.55)'; g.beginPath(); g.moveTo(-200, ay - 380); g.quadraticCurveTo(x0 - 120, ay - 260, x0, ay); g.quadraticCurveTo(x0 - 140, ay + 260, -200, ay + 420); g.fill();
        g.strokeStyle = 'rgba(235,245,255,0.85)'; g.lineWidth = 6; for (let i = 0; i < 26; i++) { const yy = ay + (r() - 0.5) * 640, xx = x0 - Math.abs(yy - ay) * 0.35 - r() * 80; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 90 - r() * 120, yy + (r() - 0.5) * 20); g.stroke(); } }
      else if (k < 0.5) { const e = k / 0.5;   /* the sheet bursts into droplets off the hot arm */
        g.fillStyle = 'rgba(215,235,255,' + (0.9 * (1 - e)) + ')'; for (let i = 0; i < 90; i++) { const a = r() * 6.283, sp = 300 + r() * 900, d = sp * e, x = ax + Math.cos(a) * d, y = ay + Math.sin(a) * d * 0.7 + 400 * e * e; g.beginPath(); g.ellipse(x, y, 5 + r() * 9, 4 + r() * 6, a, 0, 7); g.fill(); }
        g.globalAlpha = 0.7 * (1 - e); g.strokeStyle = '#ffffff'; g.lineWidth = 10 * (1 - e); g.beginPath(); g.arc(ax, ay, 60 + 520 * e, 0, 7); g.stroke(); }
      g.restore(); }] }; };
// ---- s024-s026: the giant crusts over in the river; his face; the hot iron arm
SHOT.s024 = (t, tl) => { kUse('s024'); useGiant('river'); const hd = gHead(t), flank = V3(-14.5, 3.5, 0.3);
  steamUp(flank.clone(), 50.97, 53.6, { n: 40, size: 2.2, spread: 9, rise: 5, op: 0.4, life: 2.0 });
  const u = EASE.io(tl / 2.63); return { k: false, cam: [V3(-3.5, -30 + 3 * u, 5), hd.clone().lerp(flank, 0.5), 28 + 6 * u], giantXF: giantLie }; };
STICKERS = [{ t0: 51.55, t1: 53.4, big: 'GLASS SKIN', cap: 'lava + cold water', src: 'USGS Volcano Hazards Program', w: 820 }];
SHOT.s025 = (t, tl) => { kUse('s025'); useGiant('river'); GIANT.face = [[[0, 'normal, sad, dash']], [54.2, 54.9], [[53.7, 0.2, 0.5]]]; const hd = gHead(t);
  const fw = gFwd(t); return { k: false, cam: [hd.clone().addScaledVector(fw, 12.5).add(V3(0, 0, 0.6 - 0.4 * tl)), hd.clone(), 30], giantXF: giantLie }; };
// s026-s028: the bared right iron forearm glows red-hot (its own shell; the glove keeps the knuckle-only rule)
const FAU = { uO: { value: V3() }, uR: { value: 0 }, uK: { value: 0 }, uA: { value: 0 } }, FAM = HEATM.clone(); FAM.uniforms = FAU;
const FAGLOW = new THREE.Mesh(KC.o.faR.geometry, FAM); FAGLOW.visible = false; FAGLOW.renderOrder = 5; scene.add(FAGLOW);
function armGlow(k) { const o = KC.o.faR; FAGLOW.visible = k > 0;   /* not o.visible: after a k:false shot Kirito is still hidden at SHOT time in a sequential render */ if (!FAGLOW.visible) return; FAGLOW.position.copy(o.position); FAGLOW.quaternion.copy(o.quaternion); FAGLOW.scale.copy(o.scale).multiplyScalar(1.06); FAU.uO.value.copy(o.position); FAU.uR.value = 0.45; FAU.uK.value = k; FAU.uA.value = 1; }
SHOT.s026 = (t, tl) => { kUse('s026'); const J = kJ(t), _ag = armGlow(0.85), w = KC.o.glR.position.clone().lerp(J.wrR, 0.35); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.75;
  steamUp(() => w.clone(), 55, 56.28, { n: 12, size: 0.06, spread: 0.06, rise: 0.4, op: 0.5 });
  const f = facing(J), rt = V3(f.y, -f.x, 0); return { cam: [w.clone().addScaledVector(rt, 0.35).addScaledVector(f, -0.55).add(V3(0, 0, 0.4)), w, 30], heatR: 1, over: [t2 => FX.odometer(t2, { t0: 55.25, dur: 0.7, value: 1100, suffix: '°C', sep: ',', at: [W - 560, 180], size: 84, hold: 0.4 })] }; };
// ---- s027-s028: cold raindrops skitter off the hot arm; tilt from his face down to the arm
SHOT.s027 = (t, tl) => { kUse('s027'); const J = kJ(t), _ag = armGlow(0.75), w = KC.o.glR.position.clone().lerp(J.wrR, 0.35); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.65;
  for (let i = 0; i < 6; i++) EMIT.push({ at: () => w.clone().add(V3(0, 0, 0.06)), t0: 56.28 + i * 0.18, t1: 56.36 + i * 0.18, n: 3, life: 0.5, rise: 0.15, spread: 0.08, size: 0.035, grow: 2, op: 0.8, col: '#ffffff', seed: 200 + i, drift: V3(0.2 * (i % 2 ? 1 : -1), 0.1, 0) });
  const f = facing(J), rt = V3(f.y, -f.x, 0); return { cam: [w.clone().addScaledVector(rt, 0.45).addScaledVector(f, -0.5).add(V3(0, 0, 0.42)), w.clone().lerp(KC.o.glR.position, 0.4), 36], heatR: 1 }; };
SHOT.s028 = (t, tl) => { kUse('s028'); const J = kJ(t), _ag = armGlow(0.65), f = facing(J), u = EASE.io(tl / 1.27), tg = J.hc.clone().lerp(J.wrR.clone().lerp(J.elR, 0.4), u); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.6;
  const rt = V3(f.y, -f.x, 0); return { cam: [J.hc.clone().addScaledVector(rt, 1.0).addScaledVector(f, -0.15).add(V3(0, 0, 0.12 - 0.25 * u)), tg, 30], heatR: 1 }; };
// ---- s029a-c: the crack runs up the right forearm; he looks at it; the giant cools to stone
SHOT.s029a = (t, tl) => { kUse('s029a'); const J = kJ(t), w = KC.o.glR.position.clone().lerp(J.wrR, 0.35); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.55;
  const f = facing(J), rt = V3(f.y, -f.x, 0); return { cam: [w.clone().addScaledVector(rt, 0.4).addScaledVector(f, -0.45).add(V3(0, 0, 0.3)), w.clone().lerp(KC.o.glR.position, 0.3), 34], heatR: 1, crackR: EASE.out(clamp((t - 58.82) / 0.12, 0, 1)), post: [t2 => FX.impactFrame(t2, { t0: 58.84, at: FX.project(KC.o.glR.position), shake: 6 })] }; };
SHOT.s029b = (t, tl) => { kUse('s029b'); const J = kJ(t), f = facing(J), tg = J.hc.clone().add(V3(0, 0, -0.05)); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.5;
  steamUp(() => kJ(t).hc.clone().add(V3(0, 0, 0.2)), 59.67, 60.57, { n: 8, size: 0.08, spread: 0.12, rise: 0.4, op: 0.35 });
  return { cam: [tg.clone().addScaledVector(f, 0.95).add(V3(0, 0, -0.15)), tg, 42], heatR: 1, crackR: 1, render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), CRACKR, ...HEATSR.map(h => h[1])], () => FX.bokehBG(t2, { blur: 20, dark: 0.7 })) }; };
const OTS = (t, back = 1.2, lens = 30, side = 1) => { const J = kJ(t), f = gHead(t).clone().sub(J.hc).setZ(0).normalize(), right = V3(f.y, -f.x, 0); return [J.hc.clone().addScaledVector(f, -back).addScaledVector(right, 0.45 * side).add(V3(0, 0, -0.55)), gHead(t).clone().lerp(J.hc, 0.62), lens]; };
SHOT.s029c = (t, tl) => { kUse('s029c'); standOnGiant(); GIANT._c.clear(); useGiant('river'); HEATUR.uO.value.copy(kJ(t).shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.4; steamUp(gHead(t).clone().setZ(0.5), 60.57, 61.77, { n: 20, size: 2.5, spread: 9, rise: 6, op: 0.3, life: 2.2 });
  return { cam: OTS(t, 2.0, 20), heatR: 1, crackR: 1, giantXF: giantLie }; };
// ---- s030: memory flash: Bram at the anvil, level and close, unimpressed
SHOT.s030 = (t, tl) => { BRAM.home = [V3(-0.3, 4.3, 0), 0]; BRAM.keys = [[0, P0({ lean: 0.08, hp: 0.02, RHc: CURL.grip, RHa: 0.1, RH: [0.3, -0.2, 0.95], LH: [0.15, 0.25, 0.8] })]]; BRAM.face = [[[0, 'normal, frown, dash']], [62.6, 63.6], [[61.8, 0.2, 0]]];
  return { k: false, bram: 1, cam: [V3(-0.3 + 1.15, 4.3 - 0.15, 1.38 - 0.02 * tl), V3(-0.3, 4.3, 1.36), 44], over: [t2 => flashLook(t2, 61.77, 0.6)] }; };
// ---- s031: the cracked fist trembling in the foreground, his face behind it
SHOT.s031 = (t, tl) => { kUse('s031'); standOnGiant(); GIANT._c.clear(); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), fist = KC.o.glR.position.clone(); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.35;
  return { cam: [fist.clone().addScaledVector(f, 0.95 - 0.08 * tl).addScaledVector(right, -0.3).add(V3(0, 0, -0.1)), J.hc.clone().lerp(fist, 0.55), 38], heatR: 1, crackR: 1 }; };
// the school bin, dented over the years (each dent a temper he swallowed); the set's plain bin hides while this one is on
const BIN_P = V3(1.0, 16.5, 0), BIN_DENTS = [[0.45, 0.32, 0.06, 0.045], [-0.5, 0.4, 0.055, 0.04], [0.9, 0.14, 0.06, 0.04], [-1.0, 0.2, 0.055, 0.035], [2.4, 0.36, 0.06, 0.04], [2.85, 0.15, 0.06, 0.0]];
const BIN = M(new THREE.CylinderGeometry(0.2, 0.17, 0.56, 40, 16, true), toon('#b8bec6', '#40454d', { rim: '#ffffff', rimAmt: 0.8, mid: '#7a8088' }), 0.006); BIN.visible = false; BIN.rotation.order = 'ZXY'; BIN.material.side = THREE.DoubleSide;
BIN.add(M(new THREE.TorusGeometry(0.2, 0.013, 8, 40), toon('#d0d4da', '#50555c', { rim: '#ffffff', rimAmt: 0.8 }), 0.004)); BIN.children[BIN.children.length - 1].position.y = 0.28; BIN.children[BIN.children.length - 1].rotation.x = Math.PI / 2;
BIN.geometry.userData.p0 = BIN.geometry.attributes.position.array.slice();
let BIN_SET = null;
function binDent(k) { const g = BIN.geometry, p0 = g.userData.p0, P = g.attributes.position.array; BIN_DENTS[5][3] = 0.07 * k;
  for (let i = 0; i < P.length; i += 3) { const x = p0[i], y = p0[i + 1], z = p0[i + 2], a = Math.atan2(x, z), h = y + 0.28, r = Math.hypot(x, z); let d = 0;
    for (const [da, dh, rad, dep] of BIN_DENTS) { let aa = a - da; aa = Math.atan2(Math.sin(aa), Math.cos(aa)); const dd = (aa * 0.19) ** 2 + (h - dh) ** 2; d += dep * Math.exp(-dd / (rad * rad)); }
    const s = Math.max(0.3, (r - d) / r); P[i] = x * s; P[i + 2] = z * s; } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }
// ---- s032: memory flash: the dented school bin, one more dent pops in
SHOT.s032 = (t, tl) => { const b = V3(1.0, 16.5, 0.35); const kick = t > 66.3 ? Math.exp(-(t - 66.3) * 14) : 0;
  if (BIN_SET === null) { BIN_SET = []; scene.traverse(o => { if (o.isMesh && o !== BIN && o.parent !== BIN && o.geometry) { const w = new THREE.Vector3(); o.getWorldPosition(w); if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius < 0.6 && Math.hypot(w.x - BIN_P.x, w.y - BIN_P.y) < 0.52 && w.z < 1.0) BIN_SET.push(o); } }); }
  for (const o of BIN_SET) o.visible = false; BIN.visible = true; BIN.position.set(BIN_P.x, BIN_P.y, 0.28); BIN.rotation.set(Math.PI / 2, 0, Math.PI - 0.35); binDent(t > 66.3 ? EASE.out(clamp((t - 66.3) / 0.06, 0, 1)) : 0);
  return { k: false, cam: [b.clone().add(V3(-1.3 + 0.02 * Math.sin(t * 90) * kick, -0.9, 0.3)), b.clone().add(V3(0, 0, -0.05)), 34], shake: kick * 0.02,
    over: [t2 => { flashLook(t2, 65.83, 0.55); const k = t2 - 66.3; if (k > 0 && k < 0.4) { BIN.updateMatrixWorld(true); const [x, y] = FX.project(BIN.localToWorld(V3(Math.sin(2.85) * 0.19, 0.15 - 0.28, Math.cos(2.85) * 0.19)));   /* the pop sits on the new dent */ g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.globalAlpha = 1 - k / 0.4;
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; g.beginPath(); g.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); g.lineTo(x + Math.cos(a) * (40 + 120 * k), y + Math.sin(a) * (40 + 120 * k)); g.stroke(); } g.restore(); } }] }; };
// ---- s033-s034: the fist over a beaten giant; top-down with the bridge and tiny Lilia; his eyes; the fist hesitates
const LILPOSE2 = PK(LILPOSE, { hp: 0.2, LH: [0.3, 0.2, 1.05] });
// s033/s034: Kirito stands on the beaten giant's body near the jaw, looking down at its face (lead restage)
let ONG = null;
function onGiant() { if (ONG) return ONG; useGiant('river'); GIANT._c.clear(); CK.poseGiant(GIANT, 67.4); const hd = gHead(67.4); GIANT._c.clear(); CK.poseGiant(GIANT, 67.4);
  const ms = GIANT.lumps.map(L => L.m); ms.forEach(m => m.updateMatrixWorld()); const rc = new THREE.Raycaster(); let best = null;
  const fa = (() => { const f = gFwd(67.4); return Math.atan2(f.y, f.x); })(); for (let r = 2.5; r <= 10.0 && !best; r += 0.5) for (let i = 0; i < 24; i++) { const a = fa + (i / 23 - 0.5) * 2.0, o = V3(hd.x + Math.cos(a) * r, hd.y + Math.sin(a) * r, hd.z + 12); rc.set(o, V3(0, 0, -1)); const h = rc.intersectObjects(ms, false)[0];
    if (!h || !h.face) continue; const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.z < 0.45 || h.point.z > hd.z - 0.3 || h.point.z < hd.z - 9) continue; if (!best || h.point.distanceTo(hd) < best.distanceTo(hd)) best = h.point.clone(); }
  { let nh = 0, zs = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; rc.set(V3(hd.x + Math.cos(a) * 4, hd.y + Math.sin(a) * 4, hd.z + 12), V3(0, 0, -1)); const h = rc.intersectObjects(ms, false)[0]; if (h) { nh++; zs.push(h.point.z.toFixed(1)); } } console.log('ong dbg', ms.length, nh, zs.join(' ')); }
  if (!best) best = hd.clone().add(V3(0, 0, -2)); ONG = { p: best, yaw: Math.atan2(hd.y - best.y, hd.x - best.x), hd }; console.log('onGiant', best.toArray().map(v => v.toFixed(2)).join(','), 'head', hd.toArray().map(v => v.toFixed(2)).join(',')); return ONG; }
const standOnGiant = () => { const o = onGiant(); HOME.K = [o.p.clone(), o.yaw]; KGROUND = () => o.p.z; };
SHOT.s033 = (t, tl) => { kUse('s033'); useGiant('river'); standOnGiant(); GIANT._c.clear(); GIANT.face = [[[0, 'normal, sad, dash']], [68.2], [[67.4, 0.1, 0.8]]]; HEATUR.uO.value.copy(kJ(t).shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.3;
  const J3 = kJ(t), hd3 = gHead(t), f3 = hd3.clone().sub(J3.hc).setZ(0).normalize(), r3 = V3(f3.y, -f3.x, 0); const oc = [J3.hc.clone().addScaledVector(f3, -4.5).addScaledVector(r3, 2.2).add(V3(0, 0, 2.6)), hd3.clone().lerp(J3.hc, 0.55), 30];   /* high over his shoulder, down past the raised fist onto the beaten face */   /* the raised cracked fist in the top third, the giant's face beyond it */
  return { cam: oc, noClear: true, heatR: 1, crackR: 1, giantXF: giantLie }; };
SHOT.s034a = (t, tl) => { kUse('s034a'); useGiant('river'); standOnGiant(); GIANT._c.clear(); LIL_ON = true; LIL.home = [LILB, Math.PI]; LIL.keys = [[0, LILPOSE2]]; LIL.face = [[[0, 'normal, sad, dash']], [], []]; BCROWD_ON = true;
  const J = kJ(t), c = J.hip.clone().lerp(gHead(t), 0.5), u = EASE.io(tl / 1.7); return { cam: [J.hip.clone().add(V3(16 + 3 * u, -20 - 3 * u, 6 + 2 * u)), J.hip.clone().lerp(gHead(t), 0.3).add(V3(0, 0, -1.5)), 28], noClear: true, crackR: 1, giantXF: giantLie }; };   /* low wide: Kirito tiny on top of the beaten body */
SHOT.s034b = (t, tl) => { kUse('s034b'); useGiant('river'); standOnGiant(); GIANT._c.clear(); GIANT.face = [[[0, 'normal, sad, dash']], [71.0], [[70.4, 0.0, 0.7]]]; const hd = gHead(t), J = kJ(t), d = J.hc.clone().sub(hd).normalize();
  const fw = gFwd(t); return { cam: [hd.clone().addScaledVector(fw, 14).add(V3(0, 0, 3.5)), hd.clone().lerp(J.hc, 0.45), 26], noClear: true, giantXF: giantLie }; };   /* the face, Kirito small above it on the body */
SHOT.s034c = (t, tl) => { kUse('s034c'); useGiant('river'); standOnGiant(); GIANT._c.clear(); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), fist = KC.o.glR.position.clone(); HEATUR.uO.value.copy(J.shR); HEATUR.uR.value = 1; HEATUR.uK.value = 0.25;
  steamUp(() => KC.o.glR.position.clone().lerp(rig('K', t).elR, 0.5), 71.8, 73.42, { n: 10, size: 0.07, spread: 0.05, rise: 0.4, op: 0.4 });
  return { cam: [fist.clone().addScaledVector(f, 0.95).addScaledVector(right, -0.3).add(V3(0, 0, -0.1)), J.hc.clone().lerp(fist, 0.4), 32], heatR: 1, crackR: 1, giantXF: giantLie }; };
useGiant("town"); CK.qa([[GIANT, 0, 7.7]]); CK.qa(R14.map(c => [c, 34.0, 35.53])); GT = 0; useGiant("river"); CK.qa([[GIANT, 35.53, 41.9]]); GIANT_ON = false;
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
