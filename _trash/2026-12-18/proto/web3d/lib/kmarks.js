// Kirito's permanent marks and his age (absorb_touch, shots/BIBLE.md "The marks"), shared by every chunk (ch-A, 2026-12-11).
// Include after the cast kit exists:  //#include lib/kmarks.js
//   kmarks(KC, CK, { freckle, glassNail, rubber, bark, steelPatch, steelShoulder, glassFingers, diamond, tungsten, crack, wornGlove })   once, after makeChar('K')
//   showMarks(KC, on)              with the rest of Kirito's visibility
//   poseMarks(KC, t)               every frame AFTER poseChar(KC, t) (reads the cached rig at story(t))
//   kidScale(KC, home, s, headK)   every frame after poseMarks: shrinks Kirito about his home point (age 6: s 0.6, headK 1.32)
//   KC.marks.showCovered = true   show the marks under the hoodie (patch, tungsten stripe, bark) for a shot that tears it; default hidden
//   setSleevesUp(KC, bool)         sleeves pushed up: bare forearms (skin) with a hoodie roll at each elbow; the bark sits on skin (no rip)
//   KC.marks.moss = 0..1           moss sprouts on the bark patch (needs { moss: true }), grows in with the value
//   marksFlood(KC, bool)           true while a kmat flood (lib/kmat.js SPREAD) runs over him: every mark material is swapped for a kmat version,
//                                  so the flood front passes over the steel arm, glass fingers and patches too; false restores the textured marks
// Marks by age (bible): age 6 after chunk 2: freckle. Age 17 (c03+): freckle, glassNail, rubber, bark. After c05: + steelPatch, diamond, tungsten.
// Flash-forward c01 and c10+: freckle, rubber, bark, tungsten, steelShoulder, glassFingers (+ crack from c11). The right palm is always skin.
function kmarks(ch, CK, st = {}) {
  const o = ch.o, MK = ch.marks = { st, parts: {} }, P = MK.parts;
  const add = (k, m) => { P[k] = m; return m; };
  const E = (a, b, c, mat, ol = 0.004, seg = 24, rings = 14, sq = null) => M(geo(...ellipGeo(a, b, c, seg, rings, sq)), mat, ol);
  const STEEL = CK.toonT('#8f9aa8', '#20252c', { map: CK.TX.steel, ts: 26, rim: '#e8f0ff', rimAmt: 0.7, mid: '#4e5864', spec: 0.5, specCol: '#ffffff', step: 0.42 });
  const GLASS = toon('#c8f2fb', '#3d7d92', { rim: '#ffffff', rimAmt: 1, mid: '#86c8da' }); GLASS.transparent = true; GLASS.opacity = 0.68; GLASS.depthWrite = false;
  const BRASS = toon('#ffcf6a', '#8a5414', { rim: '#fff6c8', rimAmt: 1, mid: '#d0962e' });
  const ribs = texCanvas(128, 256, (c, w, h) => { c.fillStyle = '#d8d8d8'; c.fillRect(0, 0, w, h); const r = rng(77);
    for (let y = 8; y < h; y += 26) { c.fillStyle = 'rgba(40,40,44,.55)'; c.fillRect(0, y, w, 5); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, y + 6, w, 2); }
    for (let i = 0; i < 2500; i++) { const v = r() > 0.5 ? 255 : 30; c.fillStyle = `rgba(${v},${v},${v},${r() * 0.12})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  ribs.wrapS = ribs.wrapT = THREE.RepeatWrapping;
  const TUNG = CK.toonT('#83858d', '#25262c', { map: ribs, ts: 7, rim: '#b8bcc8', rimAmt: 0.45, mid: '#5a5c64', spec: 0.0 });
  const RUB = toon('#e0503e', '#6a1810', { rim: '#ffd0c4', rimAmt: 0.8, mid: '#ac2e24' });
  const BARK = CK.toonT('#8a5c34', '#2a160a', { map: CK.TX.leather, ts: 40, rim: '#e8b888', rimAmt: 0.6, mid: '#5e3a1e' });
  const RIP = toon('#160a22', '#07030c', { rimAmt: 0 });                       // the dark inside of a tear in the hoodie
  const FRAY = toon('#6a46c8', '#33197a', { rim: '#ffd2a0', rimAmt: 0.6 });    // torn purple edge
  const CRACK = toon('#c8d0e0', '#101018', { rim: '#ffffff', rimAmt: 1, mid: '#3a3e4a' });
  MK.mats = { STEEL, GLASS, BRASS, TUNG, RUB, BARK, RIP, FRAY, CRACK };
  const ring = (k, rad, tube, seed, mat = FRAY) => { const r = rng(seed), pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * Math.PI, q = rad * (0.82 + 0.3 * r()); pts.push(V3(Math.cos(a) * q, Math.sin(a) * q, (r() - 0.5) * tube)); } pts[24] = pts[0].clone();
    return add(k, M(geo(...tubeGeo(pts, tube, 6)), mat, 0.003)); };
  if (st.freckle) add('freckle', E(0.009, 0.009, 0.003, BRASS, 0.0015, 16, 8));
  if (st.rubber) add('rubber', E(0.012, 0.012, 0.009, RUB, 0.002, 16, 8));
  if (st.bark) { add('barkRip', E(0.05, 0.042, 0.012, RIP, 0.002)); add('bark', E(0.042, 0.034, 0.012, BARK, 0.002)); ring('barkFray', 0.047, 0.007, 5); }
  if (st.steelShoulder) { add('shoulder', E(0.088, 0.082, 0.045, STEEL, 0.006, 28, 16)); add('shoulderRip', E(0.1, 0.092, 0.04, RIP, 0.003)); ring('shoulderFray', 0.098, 0.012, 9);
    o.uaL.material = STEEL; MK.partMats = (MK.partMats || []).concat([[o.uaL, STEEL]]); ring('elbowFray', 0.062, 0.011, 13); }   // the sleeve is torn off above the elbow: the steel upper arm shows
  else if (st.steelPatch) { add('patch', E(0.06, 0.05, 0.014, STEEL, 0.003)); add('patchRip', E(0.068, 0.058, 0.012, RIP, 0.002)); }
  if (st.tungsten) { add('tungRip', E(0.07, 0.15, 0.012, RIP, 0.003)); add('tung', E(0.05, 0.13, 0.022, TUNG, 0.003, 24, 18)); ring('tungFray', 1, 0.0, 3); P.tungFray.visible = false; }
  if (st.diamond) add('diamond', M(new THREE.OctahedronGeometry(0.012, 0), toon('#eef8ff', '#7090c0', { rim: '#ffffff', rimAmt: 1, mid: '#b8d0f0' }), 0.0015));
  if (st.crack) add('crack', M(new THREE.BufferGeometry(), CRACK, 0.0));
  if (st.glassFingers) { for (const k of ['f0aL', 'f0bL', 'f1aL', 'f1bL']) { const m = o[k]; m.userData.mats = { glove: GLASS, bare: GLASS }; m.material = GLASS; if (m.children[0]) m.children[0].visible = true; MK.partMats = (MK.partMats || []).concat([[m, GLASS]]); } }
  if (st.glassNail && !st.glassFingers) { MK.nailGlass = true; const NG = toon('#d8f4ff', '#6ab0cc', { rim: '#ffffff', rimAmt: 1.0, mid: '#a8dcef' }); MK.mats.NAILG = NG;
    o.nl0L.material = NG; o.nl0L.scale.set(1.15, 1.15, 1.4); MK.partMats = (MK.partMats || []).concat([[o.nl0L, NG]]); }
  if (st.moss) { MK.mossM = toon('#7ac04a', '#2a5a14', { rim: '#e8ffc0', rimAmt: 0.6 }); MK.mossP = [];
    for (let i = 0; i < 9; i++) { const m = add('moss' + i, E(0.007, 0.007, 0.011, MK.mossM, 0.0015, 8, 6)); MK.mossP.push(m); } MK.moss = 0; }
  // sleeves pushed up: a rolled hoodie ring at each elbow, forearms in skin (the core's neck material = his own skin, kmat-aware when kmatChar ran)
  MK.roll = { L: add('rollL', M(new THREE.TorusGeometry(0.068, 0.03, 10, 24), o.cuffL.material, 0.006)), R: add('rollR', M(new THREE.TorusGeometry(0.068, 0.03, 10, 24), o.cuffR.material, 0.006)) };
  MK.faMat = { L: o.faL.material, R: o.faR.material }; MK.sleevesUp = false;
  if (st.wornGlove) { const WG = CK.toonT('#e4e0e8', '#8e889e', { map: CK.TX.knit, ts: 44, rim: '#ffe8c8', rimAmt: 0.5, mid: '#bdb6c8' });
    for (const k of ['glR', 'thR', 'th2R', 'f0aR', 'f0bR', 'f1aR', 'f1bR', 'f2aR', 'f2bR', 'f3aR', 'f3bR']) if (o[k] && o[k].userData.mats) o[k].userData.mats.glove = WG;
    if (o.gcfR) o.gcfR.material = WG; if (!o.glR.userData.bare) setBare(ch, 'R', false); }
  MK.all = Object.values(P);
}
function setSleevesUp(ch, up) { const MK = ch.marks; if (MK) MK.sleevesUp = !!up; }
// flood-aware marks: kmat versions of every mark material (built once), swapped in while a flood runs
function marksFlood(ch, on) {
  const MK = ch.marks; if (!MK || typeof kmatMaterial !== 'function') return;
  if (!MK.fl) { MK.fl = new Map(); const conv = m => { if (!m || !m.userData || !m.userData.U) return m; if (!MK.fl.has(m)) MK.fl.set(m, kmatMaterial(m.userData.U, false)); return MK.fl.get(m); };
    MK.flOrig = new Map(); for (const m of MK.all) MK.flOrig.set(m, m.material); for (const [pm, mat] of MK.partMats || []) MK.flOrig.set(pm, mat);
    for (const [m, mat] of MK.flOrig) conv(mat); }
  for (const [m, mat] of MK.flOrig) { const want = on ? MK.fl.get(mat) || mat : mat; if (m.userData && m.userData.mats && MK.partMats && MK.partMats.some(([pm]) => pm === m)) m.userData.mats = { glove: want, bare: want }; m.material = want; }
}
function showMarks(ch, on) {
  const MK = ch.marks; if (!MK) return;
  for (const m of MK.all) m.visible = on;
  if (MK.parts.tungFray) MK.parts.tungFray.visible = false;
  if (on) { // Kirito's own glove/bare state wins over a blanket show(): nails only on bare hands, cuffs only on gloved ones; glass fingers have no nails
    for (const s of ['L', 'R']) setBare(ch, s, !!ch.o['gl' + s].userData.bare);
    if (MK.st.glassFingers) { ch.o.nl0L.visible = false; ch.o.nl1L.visible = false; }
    if (MK.parts.freckle) MK.parts.freckle.visible = true;
  }
  if (MK.roll) { MK.roll.L.visible = on && MK.sleevesUp; MK.roll.R.visible = on && MK.sleevesUp; }
  coverMarks(MK);
}
// marks under the hoodie stay hidden (user: clothes keep their colour; critics read a patch on the cloth as a sticker or a speaker).
// The steel patch and the tungsten stripe show only with KC.marks.showCovered = true (a shot that tears the hoodie); the bark only on a bare forearm (setSleevesUp) or with showCovered.
function coverMarks(MK) {
  if (MK.showCovered) return; const P = MK.parts;
  for (const k of ['patch', 'patchRip', 'tung', 'tungRip', 'tungFray']) if (P[k]) P[k].visible = false;
  if (!MK.sleevesUp) for (const k of ['bark', 'barkRip', 'barkFray']) if (P[k]) P[k].visible = false;
  if (MK.mossP && !MK.sleevesUp) for (const m of MK.mossP) m.visible = false;
}
function poseMarks(ch, t) {
  const MK = ch.marks; if (!MK) return; const P = MK.parts, o = ch.o, J = rig(ch.who, story(t)), Mc = J.Mc;
  for (const m of MK.all) m.scale.setScalar(1);
  const qOf = (X, Z) => { const x = X.clone().normalize(), z = Z.clone().addScaledVector(x, -Z.dot(x)).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z)); };
  const handBasis = s => { const g2 = o['gl' + s], X = V3(1, 0, 0).applyQuaternion(g2.quaternion), Z = V3(0, 0, 1).applyQuaternion(g2.quaternion); return { c: g2.position.clone(), X, Z }; };
  if (P.freckle) { const b = handBasis('L'); P.freckle.position.copy(b.c).addScaledVector(b.X, -0.028).addScaledVector(b.Z, 0.026); P.freckle.quaternion.copy(qOf(b.X, b.Z)); }
  if (P.rubber) { const f = o.f2aL, b = handBasis('L'); P.rubber.position.copy(f.position).addScaledVector(b.Z, 0.012); P.rubber.quaternion.copy(qOf(b.X, b.Z)); }
  if (P.bark) { const el = J.elL, mid = J.shL.clone().add(J.wrL).multiplyScalar(0.5), out = el.clone().sub(mid).normalize(), ax = J.wrL.clone().sub(J.shL);
    for (const [k, d] of [['barkRip', 0.046], ['bark', 0.05], ['barkFray', 0.048]]) { P[k].position.copy(el).addScaledVector(out, d); P[k].quaternion.copy(qOf(ax, out)); } }
  if (P.shoulder) { const out = ap(Mc, -0.05, 1, 0.55).normalize(), c = J.shL.clone().addScaledVector(out, 0.03).add(ap(Mc, 0, 0, 0.012));
    P.shoulder.position.copy(c); P.shoulder.quaternion.copy(qOf(ap(Mc, 0, 0, 1), out));
    P.shoulderRip.position.copy(c).addScaledVector(out, -0.012); P.shoulderRip.quaternion.copy(qOf(ap(Mc, 1, 0, 0), out));
    P.shoulderFray.position.copy(c).addScaledVector(out, 0.012); P.shoulderFray.quaternion.copy(qOf(ap(Mc, 1, 0, 0), out)); }
  if (P.elbowFray) { const d = J.wrL.clone().sub(J.elL).normalize(); P.elbowFray.position.copy(J.elL).addScaledVector(d, 0.03); P.elbowFray.quaternion.setFromUnitVectors(V3(0, 0, 1), d); }
  if (P.patch) { const out = ap(Mc, -0.05, 1, 0.55).normalize(), c = J.shL.clone().addScaledVector(out, 0.06); P.patch.position.copy(c); P.patch.quaternion.copy(qOf(ap(Mc, 1, 0, 0), out)); P.patchRip.position.copy(c).addScaledVector(out, -0.004); P.patchRip.quaternion.copy(P.patch.quaternion); }
  if (P.tung) { const side = ap(Mc, 0.12, 1, 0).normalize(), c = J.hip.clone().add(ap(Mc, 0.035, 0.148, 0.3));
    P.tung.position.copy(c).addScaledVector(side, 0.006); P.tung.quaternion.copy(qOf(ap(Mc, 1, -0.12, 0), side)); P.tungRip.position.copy(c); P.tungRip.quaternion.copy(P.tung.quaternion);
    P.tung.scale.set(1, 1 + 0.04 * Math.sin(t * 2 * Math.PI * 0.6), 1); }
  if (P.diamond) { P.diamond.position.copy(J.hc).add(ap(J.Mh, R_HEAD * 0.93, 0.085, 0.105)); P.diamond.quaternion.setFromRotationMatrix(J.Mh); }
  if (P.crack) { const a = J.elR, b = J.wrR, d = b.clone().sub(a), n = ap(Mc, 0, 0, 1); const side = d.clone().cross(n).normalize(), pts = [];
    for (let i = 0; i <= 10; i++) { const u = 0.15 + 0.75 * i / 10; pts.push(a.clone().addScaledVector(d, u).addScaledVector(side, 0.012 * Math.sin(i * 2.3)).addScaledVector(n, 0.05)); }
    const [vs, fs] = tubeGeo(pts, 0.004, 5); setGeo(P.crack, vs, fs); }
  if (MK.st.glassFingers) { o.nl0L.visible = false; o.nl1L.visible = false; }
  if (MK.roll) { const up = MK.sleevesUp, SK = o.neck.material;
    for (const s of ['L', 'R']) { o['fa' + s].material = up ? SK : MK.faMat[s]; if (up) o['cuff' + s].visible = false;
      if (up) { const e = J['el' + s], dd = J['wr' + s].clone().sub(e).normalize(); MK.roll[s].position.copy(e).addScaledVector(dd, 0.03); MK.roll[s].quaternion.setFromUnitVectors(ZUP, dd); } else MK.roll[s].visible = false; }
    if (up && P.barkRip) { P.barkRip.visible = false; P.barkFray.visible = false; } }
  if (MK.mossP && P.bark) { const b = P.bark, n = V3(0, 0, 1).applyQuaternion(b.quaternion), x = V3(1, 0, 0).applyQuaternion(b.quaternion), y = V3(0, 1, 0).applyQuaternion(b.quaternion);
    MK.mossP.forEach((m, i) => { const a = i * 2.4, r = 0.012 + 0.018 * ((i * 0.37) % 1), g = clamp(MK.moss * 1.6 - i * 0.07, 0, 1);
      m.position.copy(b.position).addScaledVector(x, Math.cos(a) * r).addScaledVector(y, Math.sin(a) * r * 0.8).addScaledVector(n, 0.01 + 0.006 * g); m.quaternion.setFromUnitVectors(ZUP, n); m.scale.setScalar(Math.max(g, 0.001)); m.visible = m.visible && g > 0.02; }); }
  coverMarks(MK);
}
// age: shrink every part of Kirito about his home point; the head grows back toward a child's proportions (big head, short body)
function kidScale(ch, home, s, headK = 1.3) {
  const parts = Object.entries(ch.o).concat(ch.marks ? Object.entries(ch.marks.parts) : []);
  const hc = ch.o.head.position.clone();
  for (const [k, m] of parts) { if (!m || !m.isObject3D) continue; if (k === 'smear') { m.visible = false; continue; }
    const big = k === 'head' || k === 'face' || k === 'diamond';
    const mark = ch.marks && Object.values(ch.marks.parts).includes(m), sc = big ? s * headK : s;
    if (big) m.position.sub(hc).multiplyScalar(s * headK).add(hc.clone().sub(home).multiplyScalar(s).add(home)).add(V3(0, 0, R_HEAD * (headK - 1) * s * 0.85));
    else m.position.sub(home).multiplyScalar(s).add(home);
    if (mark) m.scale.multiplyScalar(sc); else m.scale.setScalar(sc); }
}
// undo kidScale for a shot of the grown-up Kirito (core parts keep their scale between frames)
function adultScale(ch) { for (const m of Object.values(ch.o)) if (m && m.isObject3D && m.scale) m.scale.setScalar(1);
}
