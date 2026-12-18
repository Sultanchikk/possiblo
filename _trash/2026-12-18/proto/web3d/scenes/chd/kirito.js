// ch-d: Kirito (marks of 17, arm-only or whole-body material, gloves as props), Bram, sparks, steam, camera helpers; shared by c07-c09.
// Include after CK / FX exist and after chdInit(CK, FX). Needs the chunk's ANV/B_HOME places only inside setupBram (B_HOME).
let KC;
const ARM_L = /^(uaL|faL|cuffL|glL|thL|th2L|f\daL|f\dbL|nl\dL|gcfL)$/;
const KM = { orig: {}, km: {} };
function setupKirito() {
  KC = makeChar('K');
  for (const k in KC.o) { const ob = KC.o[k]; if (ob && ob.isMesh) KM.orig[k] = [ob.material, ob.userData.mats ? Object.assign({}, ob.userData.mats) : null]; }
  kmatChar(KC);
  for (const k in KC.o) { const ob = KC.o[k]; if (ob && ob.isMesh) KM.km[k] = [ob.material, ob.userData.mats ? Object.assign({}, ob.userData.mats) : null]; }
  // marks of a 17-year-old after chunk 5 (shared lib/kmarks.js, shots/BIBLE.md): freckle, glass nail, rubber knuckle, bark elbow, steel patch, diamond chip, tungsten stripe
  kmarks(KC, CK, { freckle: 1, glassNail: 1, rubber: 1, bark: 1, steelPatch: 1, diamond: 1, tungsten: 1 });
  for (const k in KM.orig) { const ob = KC.o[k]; if (ob && !ob.userData.mats && ob.material !== KM.km[k][0]) { KM.orig[k][0] = ob.material; KM.km[k][0] = ob.material; } }
  KC.mk = { knuck: {}, freck: {} };
}
// only the left arm takes the material (the flood stops at the shoulder), or the whole body
function kArmOnly(on) { for (const k in KM.orig) { const use = (on && !ARM_L.test(k)) ? KM.orig[k] : KM.km[k], ob = KC.o[k]; if (!ob) continue; if (use[1]) { ob.userData.mats = use[1]; ob.material = use[1][KC.o['bare' + k.slice(-1)] ? 'bare' : 'glove']; } else ob.material = use[0]; } }
function kMarks(t) { showMarks(KC, true); poseMarks(KC, t); }
// (the diamond chip in the left eyebrow comes from lib/kmarks.js)
KMAT.iron = { b: '#7a808a', m: '#4a4e58', s: '#1c1e24', sp: '#e8ecf4', k: 0.08, pat: 1, e: 0.55 };

let BR;
const HAM = CK.hammerProp(), TONGS = CK.tongsProp();
function setupBram() {
  BR = CK.person('bram', { home: B_HOME, keys: [[0, P0()]] }); castFaceSetup(BR); BR.talkK = 0.62;
  BR.held.R = HAM; BR.grip = { R: true, L: true }; HAM.userData.gz = 0.035; TONGS.userData.gz = 0.035; BR.held.L = TONGS;
}
// ---------------------------------------------------------------- props: the gloves (Kirito's white cloth), trophies on the bench, checkers, bedroom
const GLOVE_M = toon('#dcd8e6', '#8e88a8', { rim: '#ffe8c8', rimAmt: 0.3 });
const GLV = { L: null, R: null };
function makeGlove() { const list = []; const H = CK.makeHand(list, null, GLOVE_M, 0.006, { cuff: toon('#e8e2f0', '#9a92b4', { rimAmt: 0.3 }) }); H.list = list; return H; }
// a limp glove at a world point: palm centre p, finger direction d, palm normal n (down when lying)
function poseGlove(H, p, d, n, curl = 0.25, k = 1.05) { const wr = p.clone().addScaledVector(d, -0.045 * k); CK.poseHand(H, wr, d.clone().normalize(), n.clone().negate(), 1, { LHc: [0.2, curl, curl * 1.1, curl * 1.2, curl * 1.3], LHr: 0, LHf: 0 }, 'L', k); for (const m of H.list) m.visible = true; }
function gloveHide(H) { for (const m of H.list) m.visible = false; }
const VAR = { cur: null }; function variant(v) { if (VAR.cur !== v) { forgeSetVariant(v); VAR.cur = v; } }
function setK(home, keys) { HOME.K = home; KEYS.K = keys; cache.clear(); }
const SPK = []; function sparks(t, events) {
  let i = 0;
  for (const [t0, P0w, n, sp0, col] of events) { const k = t - t0; if (k < 0 || k > 0.7) continue; const r = rng(Math.round(t0 * 100));
    for (let q = 0; q < n; q++) { const a = r() * Math.PI * 2, sp = sp0 * (0.4 + r()), vz = sp0 * (0.4 + r() * 0.8); let m = SPK[i++]; if (!m) { m = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 4), flatM(col || '#ffd070', 2.2)); scene.add(m); SPK.push(m); }
      const v = V3(Math.cos(a) * sp, Math.sin(a) * sp, vz), p = P0w.clone().addScaledVector(v, k).add(V3(0, 0, -4.9 * k * k)), vel = v.clone().add(V3(0, 0, -9.8 * k));
      m.position.copy(p); m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.clone().normalize()); m.scale.set(1, clamp(vel.length() * 0.02, 0.01, 0.09) * (1 - k * 1.4), 1); m.visible = k < 0.7 * (0.4 + r() * 0.6) && p.z > 0.02; } }
  for (; i < SPK.length; i++) SPK[i].visible = false;
}
const HEAD_STEAM = (t) => { const J = rig('K', story(t)); return J.hc.clone().add(V3(0, 0, 0.12)); };
const SHOULDER_STEAM = (t) => { const J = rig('K', story(t)); return J.neck.clone().add(V3(0, 0, -0.02)); };
function kSteam(t, k = 1) { chdSteam(t, [{ p: HEAD_STEAM, n: 10, life: 1.4, rise: 0.45, spread: 0.05, size: 0.14, op: 0.22 * k, seed: 3 }, { p: SHOULDER_STEAM, n: 8, life: 1.3, rise: 0.35, spread: 0.08, size: 0.12, op: 0.18 * k, seed: 5, jit: 0.3 }]); }
const ots = (fg, tg, back, side) => { const d = fg.clone().sub(tg); d.z = 0; d.normalize(); const sd = V3(-d.y, d.x, 0); return fg.clone().addScaledVector(d, back).addScaledVector(sd, side).add(V3(0, 0, 0.06)); };
