// c13 "Soft" (absorb_touch, ch-F): weeks later at sunrise. The rebuilt town, the stone hill children climb, the forge working again with bare hands,
// No. 148: A HAND, the blade cooled slowly, the glove on Bram's nail, the turn to camera, the plastic subscribe gag, the end card.
// One scene for the whole chunk: every shot of film/absorb_touch/shots/c13.yml in order at its dur; the end card runs on after the last line (6 s).
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
//#include sets/forge.js
//#include sets/town.js
//#include sets/river.js
K_BLIND = false; K_BAND = false; CALM = 1;
FORGE_VARIANTS.day = Object.assign({}, FORGE_VARIANTS.day, { bar: 0 });   // one hot bar only: the blade Kirito works (the set's hearth bar doubled it)
DUR = 51.1;   // 45.08 of the chunk + the end card
let curT = 0;
const env = (t, a, b, r = 0.15) => ss((t - a) / r) * (1 - ss((t - b) / r));
const tr = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const lerpV = (a, b, u) => a.clone().lerp(b, u);
function setVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o && ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts || []) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held || {}) if (ch.held[k]) ch.held[k].visible = v; if (ch.gloveH) for (const s of ['L', 'R']) CK.handVisible(ch.gloveH[s], false); }
// ================================================================ the three sets live in one page: each set's objects are switched on only in its shots
const SETS = {}; let before = new Set(scene.children);
const grab = name => { SETS[name] = scene.children.filter(o => !before.has(o)); before = new Set(scene.children); };
FORGE.tally = 214; FORGE.word = ''; FORGE.season = 'autumn';
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); grab('forge');
buildTown(); buildVolcano(); townLights(); grab('town');
buildRiver(); riverLights(); grab('river');
let curSet = null, curVar = null;
function useSet(name, variant) {
  if (curSet !== name) { for (const k in SETS) for (const o of SETS[k]) o.visible = k === name; forgeShow(false); townShow(false); riverShow(false);   // the set roots (sets/*.js xShow) also switch fog and sky
    if (name === 'forge') forgeShow(true); else if (name === 'town') townShow(true); else riverShow(true); curSet = name; curVar = null; }
  if (curVar !== variant) { curVar = variant;
    if (name === 'forge') { forgeSetVariant(variant); FORGE_LIVE.hammer.visible = false; if (variant === 'ext_dusk') sunriseLane(); }
    else if (name === 'town') townSetVariant(variant);
    else { riverSetVariant(variant); RIVER_ROOT.traverse(m => { if (m.isMesh && /Dodecahedron|Cone/.test(m.geometry.type) && m.getWorldPosition(V3()).y < -20) m.visible = false; });   // rubble past the bridge end floats in the low river shot (s004)
      for (const m of RIVER_LIVE.hill) m.visible = false; RIVER_LIVE.lights.hillGlow.visible = false; RIVER_LIVE.seamM.visible = false; } }
}
// the lane at sunrise: the dusk variant re-lit warm and low from the right, a gold sky
const SUN_SKY = texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); [[0, '#5a7aaa'], [0.38, '#b8c4d8'], [0.5, '#ffd8a8'], [0.56, '#f0b080'], [1, '#5a4a48']].forEach(([u, col]) => g2.addColorStop(u, col)); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
function sunriseLane() { FORGE_ROOT.traverse(m => { if (m.isMesh && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop >= 140) m.visible = false; });   // the painted night mountain band: off at sunrise
  FORGE_LIVE.skyM.map = SUN_SKY; FORGE_LIVE.skyM.needsUpdate = true; scene.background = hex('#e8c8a0'); scene.fog.color = hex('#d8b898'); scene.fog.density = 0.02;
  const L = FORGE_LIVE.lights; L.sky.color = hex('#ffd09a'); L.sky.intensity = 2.6; if (L.laneLamp) L.laneLamp.intensity = 0; if (L.doorGlow) L.doorGlow.intensity = 40; FORGE_LIVE.oppWins.forEach(m => m.visible = false); }
// ================================================================ Kirito (no gloves; right sleeve pushed up: the silver-black crack line from knuckle to elbow)
const KC = makeChar('K'); setBare(KC, 'L', true); setBare(KC, 'R', true);
const GLASS = toon('#a8e2ee', '#2c6278', { rim: '#ffffff', rimAmt: 1, mid: '#6cb2c6' });
for (const k of ['f2aL', 'f2bL', 'f3aL', 'f3bL']) KC.o[k].userData.mats.bare = GLASS; setBare(KC, 'L', true);
KC.o.nl0L.material = toon('#d8f4ff', '#5a9ab8', { rim: '#ffffff', rimAmt: 1 });
KC.o.faR.material = KC.o.head.material;
const MARK = {};
MARK.freckle = M(geo(...ellipGeo(0.012, 0.012, 0.004, 12, 6)), toon('#f0b440', '#8a5a10', { rim: '#fff3c4', rimAmt: 1 }), 0.002);
MARK.knuckle = M(geo(...ellipGeo(0.013, 0.013, 0.008, 12, 6)), toon('#e0503e', '#5e1410', { rim: '#ffd0c4', rimAmt: 0.8 }), 0.002);
MARK.roll = M(geo(...capsuleGeo(0.05, 0.066, 0.066)), KC.o.uaR.material, 0.008);
MARK.crack = M(new THREE.BufferGeometry(), flatM('#d4deee', 1.2), 0.004, false);
MARK.crackD = M(new THREE.BufferGeometry(), flatM('#14161c'), 0, false);
const KX = { ht: {} }, rig0 = rig;
rig = function (who, t) {
  const J = rig0(who, t); if (who !== 'K' || J._x) return J; J._x = 1; const p = J.p;
  for (const s of ['L', 'R']) {
    const h = KX.ht[s] && KX.ht[s](t, J);
    if (h && h[1] > 0) { const [el, wr] = ik(J['sh' + s], J['wr' + s].clone().lerp(h[0], h[1]), DIM.ua, DIM.fa, ap(J.Mc, ...p['pole' + s])); J['el' + s] = el; J['wr' + s] = wr; }
  }
  return J;
};
function kPose(t) {
  poseChar(KC, t); for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = true;
  for (const n of ['band', 'tail1', 'tail2', 'smear', 'cuffR']) if (KC.o[n]) KC.o[n].visible = false; setBare(KC, 'L', true); setBare(KC, 'R', true);
  const J = rig('K', t), o = KC.o;
  const gl0 = o.glL, X = V3(1, 0, 0).applyQuaternion(gl0.quaternion), Z = V3(0, 0, 1).applyQuaternion(gl0.quaternion);
  MARK.freckle.position.copy(J.wrL).addScaledVector(Z, 0.032).addScaledVector(X, -0.012); MARK.freckle.quaternion.copy(gl0.quaternion);
  MARK.knuckle.position.copy(gl0.position).addScaledVector(X, 0.046).addScaledVector(Z, 0.02); MARK.knuckle.quaternion.copy(gl0.quaternion);
  segPlace(MARK.roll, J.elR.clone().lerp(J.shR, 0.12), J.elR.clone().lerp(J.wrR, 0.1));
  const glR = o.glR, ZR = V3(0, 0, 1).applyQuaternion(glR.quaternion), d = J.wrR.clone().sub(J.elR).normalize(), side = ZR.clone().addScaledVector(d, -ZR.dot(d)).normalize(), w = d.clone().cross(side);
  const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, base = u < 0.2 ? glR.position.clone().lerp(J.wrR, u / 0.2) : J.wrR.clone().lerp(J.elR, (u - 0.2) / 0.8);
    const jag = Math.sin(i * 2.3) * 0.006 + (i % 3 === 1 ? 0.006 : -0.002); pts.push(base.addScaledVector(side, u < 0.2 ? 0.03 : 0.047).addScaledVector(w, jag)); }
  setGeo(MARK.crackD, ...tubeGeo(pts, 0.011, 6)); setGeo(MARK.crack, ...tubeGeo(pts.map(p => p.clone().addScaledVector(side, 0.005)), 0.0055, 6));
  for (const m of Object.values(MARK)) m.visible = true;
  return J;
}
function kHide() { for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = false; for (const m of Object.values(MARK)) m.visible = false; }
// hand-held props in Kirito's core hands (local: x along the fingers, y to the thumb, z out of the palm)
function inHand(prop, side, dz = -0.022) { const gl0 = KC.o['gl' + side], X = V3(1, 0, 0).applyQuaternion(gl0.quaternion), Y = V3(0, 1, 0).applyQuaternion(gl0.quaternion), Z = X.clone().cross(Y);
  prop.position.copy(gl0.position).addScaledVector(Z, dz).addScaledVector(X, 0.012); prop.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); prop.visible = true; }
// ================================================================ places
const KF = V3(-0.18, 3.62, 0), KQ = V3(-0.82, 3.72, 0), KN = V3(0.42, 5.3, 0), KB = V3(2.82, 3.62, 0);     // at the anvil / under the nail / at the bench
const VP = V3(-2.92, 4.02, 0), LB = V3(2.92, 4.42, 0), BTN = V3(3.42, 3.72, 0.92), BOOK = V3(3.38, 4.42, 0.915);
// ================================================================ props
const PR = {};
PR.tongs = CK.tongsProp(); { const bar = PR.tongs.children.find(m => m.geometry && m.geometry.parameters && m.geometry.parameters.height === 0.26); if (bar) bar.material = toon('#5e626c', '#15171c', { rim: '#ffffff', rimAmt: 0.9, spec: 0.6, specCol: '#ffffff', mid: '#3a3e46' }); }   // a steel bar (the brown stock read as a wooden stick)
PR.ham = CK.hammerProp({ len: 0.34 });
PR.blade = (() => { const g2 = new THREE.Group(); scene.add(g2); const st = toon('#c4ccd6', '#3a4048', { rim: '#ffffff', rimAmt: 1, spec: 0.7, specCol: '#ffffff', mid: '#848c98' });   // clean forged steel (the steel texture's rust dots read as dirt)
  const bg = new THREE.BoxGeometry(0.36, 0.045, 0.008, 8, 1, 1); { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) * (1 - 0.75 * clamp((x - 0.05) / 0.13, 0, 1))); } bg.computeVertexNormals(); }
  const b = M(bg, st, 0.003); g2.add(b); b.position.x = 0.18; const tang = M(new THREE.BoxGeometry(0.1, 0.016, 0.01), CK.toonT('#4a4440', '#141210', { map: CK.TX.steel, ts: 10, rim: '#ffc080' }), 0.002); g2.add(tang); tang.position.x = -0.05;
  const hot = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.047, 0.01), new THREE.MeshBasicMaterial({ color: hex('#ff6a1a'), transparent: true, opacity: 0 })); hot.position.x = 0.18; g2.add(hot); g2.userData.hot = hot; return g2; })();
PR.horse = (() => { const g2 = new THREE.Group(); scene.add(g2); const wd = CK.toonT('#c89a62', '#5a3818', { map: CK.TX.leather, ts: 14, rim: '#ffe0b0', mid: '#a07040' });
  const add = (geo2, x, y, z, rx = 0, ry = 0) => { const m = M(geo2, wd, 0.003); g2.add(m); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); return m; };
  add(new THREE.BoxGeometry(0.16, 0.06, 0.06), 0, 0, 0.09); add(new THREE.BoxGeometry(0.05, 0.05, 0.1), 0.09, 0, 0.15, 0, -0.5); add(new THREE.BoxGeometry(0.08, 0.04, 0.035), 0.13, 0, 0.2);
  for (const [x, y, br] of [[-0.06, 0.022, 0], [-0.06, -0.022, 0], [0.06, 0.022, 0], [0.06, -0.022, 1]]) add(new THREE.BoxGeometry(0.02, 0.02, br ? 0.035 : 0.07), x, y, br ? 0.06 : 0.035);
  add(new THREE.BoxGeometry(0.02, 0.02, 0.035), -0.02, 0.0, 0.13, 1.4, 0.3);   // the broken leg, laid on the horse's back (round 7, ch-c: beside the toy it hung in the air)
  return g2; })();
// the notebook "MATERIALS TRIED": the page is drawn per frame (the new line writes itself on)
const PAGE = document.createElement('canvas'); PAGE.width = 768; PAGE.height = 1024; const PAGE_T = new THREE.CanvasTexture(PAGE); PAGE_T.colorSpace = THREE.SRGBColorSpace; PAGE_T.anisotropy = 8;
function drawPage(write, under, empty) { const c = PAGE.getContext('2d'), w = 768, h = 1024; c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); const r = rng(4);
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(120,100,70,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 2, 2); }
  c.strokeStyle = 'rgba(80,120,170,.35)'; c.lineWidth = 2; for (let y = 120; y < h; y += 58) { c.beginPath(); c.moveTo(30, y); c.lineTo(w - 30, y); c.stroke(); } c.strokeStyle = 'rgba(200,60,60,.45)'; c.beginPath(); c.moveTo(96, 0); c.lineTo(96, h); c.stroke();
  c.fillStyle = '#2a2a3a'; c.font = 'bold 44px "Comic Sans MS", "Chalkboard", cursive'; c.fillText('MATERIALS TRIED', 140, 80);
  const lines = ['No. 143: ICE (cold!!)', 'No. 144: CORK', 'No. 145: TEFLON pan', 'No. 146: OLD COIN', 'No. 147: SKY IRON'];
  c.font = '38px "Comic Sans MS", "Chalkboard", cursive'; c.fillStyle = 'rgba(40,40,60,.85)'; lines.forEach((s, i) => c.fillText(s, 112, 166 + i * 58));
  const L = 'No. 148: A HAND.', n = Math.ceil(clamp(write, 0, 1) * L.length); c.font = 'bold 46px "Comic Sans MS", "Chalkboard", cursive'; c.fillStyle = '#1a1a2e'; c.fillText(L.slice(0, n), 112, 166 + 5 * 58 + 4);
  if (under > 0) { c.strokeStyle = '#1a1a2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(112, 166 + 5 * 58 + 16); c.lineTo(112 + 420 * clamp(under, 0, 1), 166 + 5 * 58 + 14); c.stroke(); }
  if (empty) { c.font = '38px "Comic Sans MS", "Chalkboard", cursive'; c.fillStyle = 'rgba(40,40,60,.85)'; c.fillText('No. 149: ', 112, 166 + 6 * 58); c.fillStyle = '#7a5cc8'; c.fillText('?', 300, 166 + 6 * 58); }
  PAGE_T.needsUpdate = true; }
PR.water = (() => { let w = null; scene.traverse(m => { if (!w && m.isMesh && m.geometry.type === 'CircleGeometry' && Math.hypot(m.position.x - FORGE_BARREL.x, m.position.y - FORGE_BARREL.y) < 0.05 && Math.abs(m.position.z - 0.66) < 0.03) w = m; }); return w; })();   // round 5 (ch-c): the barrel's water surface joins the sharp foreground pass, so the dipped bar disappears under it
PR.benchTop = (() => { const tm = CK.toonT('#7a5434', '#24140a', { map: CK.TX.leather, ts: 3, rim: '#ffb070', mid: '#5a3c26' }); const m = M(new THREE.BoxGeometry(0.62, 0.95, 0.05), tm, 0.006); m.position.copy(BOOK).add(V3(0.08, 0.05, -0.04)); return m; })();   // round 4 (ch-c): the bench top under Lilia's notebook (it read as floating: nothing under it in frame)
PR.book = (() => { const g2 = new THREE.Group(); scene.add(g2); const cov = toon('#2a5a8a', '#10243a', { rim: '#c8e0ff', rimAmt: 0.6 });
  const back = M(new THREE.BoxGeometry(0.22, 0.3, 0.012), cov, 0.003); g2.add(back); const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.28), new THREE.MeshBasicMaterial({ map: PAGE_T })); pg.position.z = 0.0065; g2.add(pg); return g2; })();
PR.pencil = M(geo(...capsuleGeo(0.13, 0.0042, 0.003)), toon('#e8b020', '#8a5a08', { rim: '#fff' }), 0.002);
PR.button = (() => { const g2 = new THREE.Group(); scene.add(g2); const base = M(new THREE.CylinderGeometry(0.16, 0.17, 0.05, 32).rotateX(Math.PI / 2), toon('#2a2a30', '#0a0a0c', { rim: '#ffd0b0' }), 0.004); g2.add(base); base.position.z = 0.025;
  const capM = toon('#e8242e', '#7a0a12', { rim: '#ffffff', rimAmt: 1, mid: '#b81420' }); const cap = M(geo(...ellipGeo(0.13, 0.13, 0.05, 32, 12, (x, y, z) => [x, y, Math.max(z, -0.01)])), capM, 0.004); g2.add(cap); cap.position.z = 0.06; g2.userData.cap = cap;
  const lbl = texCanvas(256, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = 'bold 40px "PB Inter", Arial'; c.textAlign = 'center'; c.fillText('SUBSCRIBE', w / 2, 78); });
  const lp = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), new THREE.MeshBasicMaterial({ map: lbl, transparent: true, depthWrite: false })); lp.position.z = 0.112; cap.add(lp); lp.position.set(0, 0, 0.052); lp.rotation.z = Math.PI / 2;   /* reads upright from the bench-side cameras */ g2.position.copy(BTN); return g2; })();
PR.stool = (() => { const st = toon('#5a3a22', '#1c0e06', { rim: '#ffb070', mid: '#40281a' }); const s0 = M(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18).rotateX(Math.PI / 2), st, 0.006); s0.position.set(LB.x - 0.08, LB.y, 0.48);
  for (let k = 0; k < 3; k++) { const a = k * 2.09; M(geo(...capsuleGeo(0.48, 0.018, 0.018)), st, 0.004).position.set(LB.x - 0.08 + Math.cos(a) * 0.12, LB.y + Math.sin(a) * 0.12, 0); } return s0; })();
// the left glove on Bram's nail, dusty; later the cooled blade hangs beside it
const GLOVE = new THREE.Group(); scene.add(GLOVE); { const gm = toon('#d8d2cc', '#8a8478', { rim: '#fff4e0', rimAmt: 0.4 });
  const pm = M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009); GLOVE.add(pm);
  [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, L, a2]) => { const f = M(geo(...capsuleGeo(L, 0.017, 0.015)), gm, 0.007); GLOVE.add(f);
    f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
  const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); GLOVE.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize());
  const cf = M(geo(...capsuleGeo(0.035, 0.06, 0.066)), gm, 0.008); GLOVE.add(cf); cf.position.set(-0.05, 0, 0); cf.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0.05).normalize()); cf.scale.set(1, 0.55, 1);
  const loop = M(geo(...tubeGeo(Array.from({ length: 13 }, (_, i) => V3(-0.08 - 0.03 * Math.sin(i / 12 * Math.PI), 0.0, 0.03 * Math.cos(i / 12 * Math.PI) - 0.0)), 0.003, 5)), toon('#6a5a4a', '#2a2018'), 0.001); GLOVE.add(loop); }
GLOVE.position.copy(FORGE_NAIL).add(V3(-0.05, -0.05, -0.12)); GLOVE.rotation.set(Math.PI / 2, 0, -Math.PI / 2 + 0.15);
{ GLOVE.updateMatrixWorld(true); const c = GLOVE.localToWorld(V3(-0.1, 0, 0.0)); const n = M(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 6).rotateX(Math.PI / 2), toon('#3a3a40', '#0a0a0c', { rim: '#ffffff' }), 0.002); n.rotation.set(0, 0, 0); n.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(0, 1, 0)); n.position.set(c.x, FORGE_Y1 - 0.06, c.z + 0.01); SETS.forge.push(n); }   // the nail through the glove's cuff loop
const SOFT = plane(0.5, 0.22, new THREE.MeshBasicMaterial({ map: texCanvas(512, 224, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = 'bold 120px "Comic Sans MS", "Chalkboard", cursive'; c.textAlign = 'center'; c.fillStyle = 'rgba(240,236,226,.9)'; c.fillText('SOFT.', w / 2, 160);
  c.globalCompositeOperation = 'destination-out'; const r = rng(3); for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); } }), transparent: true, depthWrite: false }), V3(FORGE_NAIL.x + 0.02, FORGE_Y1 - 0.013, 1.72), V3(0, -1, 0));
SETS.forge.push(SOFT, GLOVE, PR.button, PR.stool);
const BLADE_ON_NAIL = FORGE_NAIL.clone().add(V3(0.34, -0.03, -0.16));   // on its own nail, clear of the glove
const BLADE_NAIL_TIP = BLADE_ON_NAIL.clone().add(V3(0, -0.012, 0.12));   // the blade's own nail (drawn below), its tang hangs on it
{ const nm = CK.toonT('#4a4440', '#141210', { map: CK.TX.steel, ts: 10, rim: '#ffc080' }); const nl = M(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 8), nm, 0.002); nl.position.copy(BLADE_NAIL_TIP).add(V3(0, 0.02, 0)); const hd = M(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 10), nm, 0.002); hd.position.copy(BLADE_NAIL_TIP).add(V3(0, -0.014, 0)); }
SETS.forge.push(M(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6).rotateX(Math.PI / 2), toon('#3a3a40', '#0a0a0c', { rim: '#ffffff' }), 0.002));
SETS.forge[SETS.forge.length - 1].position.copy(FORGE_NAIL).add(V3(0.34, -0.03, 0));
// town: a bent steel lamp post from round one with a flower basket; a ladder, a roofer, a kid with nails; fresh timber
before = new Set(scene.children);
const TW = {};
{ const st = CK.toonT('#8a929c', '#2a2e36', { map: CK.TX.steel, ts: 3, rim: '#fff0d8', rimAmt: 0.9, spec: 0.5 }), y0 = 21.5, x0 = -4.35, z0 = townZ(y0);
  const pts = Array.from({ length: 14 }, (_, i) => { const u = i / 13, z = u * 4.6, bend = Math.max(0, z - 2.2); return V3(x0 + bend * bend * 0.32, y0, z0 + z - bend * bend * 0.12); });
  TW.post = M(geo(...tubeGeo(pts, 0.09, 12, u => 1.25 - 0.35 * u)), st, 0.012); TW.postTop = pts[pts.length - 1];
  const bk = M(geo(...ellipGeo(0.26, 0.26, 0.18, 18, 8, (x, y, z) => [x, y, Math.min(z, 0.02)])), toon('#8a6a3a', '#3a2a10', { rim: '#ffe0b0', mid: '#6a4a24' }), 0.006); bk.position.copy(pts[9]).add(V3(0.05, 0, -0.55)); TW.basket = bk;
  forgeRod(pts[9], bk.position.clone().add(V3(0, 0, 0.02)), 0.006, toon('#3a3a40', '#0a0a0c'), 0.002);
  const fl = [['#ff5a7a', '#a8183a'], ['#ffd23f', '#b07a00'], ['#ffffff', '#a0a0b0'], ['#c86aff', '#5a1a9a']], r = rng(31);
  for (let i = 0; i < 22; i++) { const [a, b] = fl[i % 4], m = M(geo(...ellipGeo(0.045, 0.045, 0.03, 10, 6)), toon(a, b, { rim: '#ffffff', rimAmt: 0.6 }), 0.003); const an = r() * 6.28, rr = r() * 0.22; m.position.copy(bk.position).add(V3(Math.cos(an) * rr, Math.sin(an) * rr, 0.04 + r() * 0.06)); }
  for (let i = 0; i < 14; i++) { const m = M(geo(...ellipGeo(0.06, 0.02, 0.012, 8, 5)), toon('#4a8a3a', '#1a3a12', { rim: '#d0ffb0' }), 0.002); const an = i / 14 * 6.28; m.position.copy(bk.position).add(V3(Math.cos(an) * 0.24, Math.sin(an) * 0.24, -0.02 - (i % 3) * 0.06)); m.rotation.z = an; }
  const wd = toon('#e8cc98', '#8a6a3a', { rim: '#fff4d8', rimAmt: 0.7, mid: '#c8a870' }), ly = 12.5;
  for (const sd of [-1, 1]) forgeRod(V3(-4.6, ly + sd * 0.22, townZ(ly)), V3(-5.42, ly + sd * 0.22, townZ(ly) + 4.4), 0.03, wd, 0.004);
  for (let k = 1; k < 12; k++) { const u = k / 12; forgeRod(V3(-4.6 - 0.82 * u, ly - 0.22, townZ(ly) + 4.4 * u), V3(-4.6 - 0.82 * u, ly + 0.22, townZ(ly) + 4.4 * u), 0.018, wd, 0.003); }
  for (let k = 0; k < 6; k++) box(1.8, 0.16, 0.05, wd, [-3.9, 9.3 + k * 0.05, townZ(9.3) + 0.03 + k * 0.05], 0.004);
  TW.ladderY = ly; }
TW.roofer = CK.townsfolk(81, { umbrella: false, female: false, home: [V3(-4.95, TW.ladderY + 0.05, townZ(TW.ladderY) + 2.6), Math.PI], keys: CK.hammerKeys(P0({ lean: 0.1, LH: [0.3, 0.2, 1.3], LHc: CURL.grip }), [2.3, 2.62, 2.94], { hit: [0.42, -0.08, 1.5], up: [0.15, -0.3, 1.78] }),
  face: [[[0, 'normal, level, smile']], [2.5], []] });
TW.roofer.held.R = CK.hammerProp(); TW.roofer.grip = { R: true };
TW.kid = CK.person('child', { id: 'T', home: [V3(-3.9, TW.ladderY - 0.6, townZ(TW.ladderY - 0.6)), Math.PI - 0.4], keys: [[0, P0({ hz: 0.76, RH: [0.22, -0.16, 1.22], RHc: CURL.pinch, LH: [0.05, 0.22, 0.7], hp: -0.5 })]], face: [[[0, 'happy, raised, smile']], [2.8], [[0, 0, 0.8]]] });
SETS.town.push(...scene.children.filter(o => !before.has(o) && o.isMesh));
// ================================================================ the stone hill in the river (same cooled giant as c12), moss now growing in its cracks
const GI = CK.lavaGiant({ home: [V3(-17.6, 3.2, -10.9), 0.14], keys: [[0, P0({ idle: 0, hz: 0.78, lean: 0.62, hp: 0.5, twist: 0.1, roll: -0.08, LF: [0.1, 0.16], RF: [-0.05, -0.16],
  RH: [0.6, -0.3, 0.71], LH: [0.25, 0.62, 0.7], RHc: CURL.open, LHc: CURL.relax, poleR: [-0.4, -0.6, -1], poleL: [-0.4, 0.8, -1] })]], cool: () => 1, face: [[[0, 'closed, sad, dash']], [], []] });
for (const L of GI.lumps) if (/^(head|brow|jaw|crown)/.test(L.bn)) L.m.visible = false;
CK.poseGiant(GI, 0); GI.faceM.visible = false; for (const [j, m] of GI.joints) m.visible = false; GI.light.visible = GI.light2.visible = false;
for (const L of GI.lumps) if (/^pad/.test(L.bn)) L.m.scale.multiplyScalar(0.7);
{ const U = GI.mats.CR.userData.U; U.uEAmt.value = 0; U.uRim.value.set('#ffe0b0'); U.uRimAmt.value = 0.6; U.uSpec.value = 0.15; U.uSpecCol.value.set('#fff0d0'); }
const GJ = CK.rigC(GI, 0), ROCKS = GI.lumps.filter(L => L.m.visible).map(L => L.m); for (const m of ROCKS) m.updateMatrixWorld();
const RC = new THREE.Raycaster(); const topAt = (x, y) => { RC.set(V3(x, y, 60), V3(0, 0, -1)); const h = RC.intersectObjects(ROCKS, false)[0]; return h ? h.point.z : 0; };
const SUM = V3(GJ.neck.x - Math.cos(0.14), GJ.neck.y - 3.5, 0); SUM.z = topAt(SUM.x, SUM.y);
const MOSSM = [toon('#5a8a3a', '#1e3a12', { rim: '#e0ffb0', rimAmt: 0.5 }), toon('#7aa04a', '#2a4a18', { rim: '#f0ffc0', rimAmt: 0.5 })];
{ const r = rng(77), pos = V3(), n = V3(); for (const L of GI.lumps) { if (!L.m.visible) continue; const P2 = L.m.geometry.attributes.position, N2 = L.m.geometry.attributes.normal, nm = new THREE.Matrix3().getNormalMatrix(L.m.matrixWorld);
  for (let k = 0; k < 7; k++) { const i = Math.floor(r() * P2.count); pos.fromBufferAttribute(P2, i).applyMatrix4(L.m.matrixWorld); n.fromBufferAttribute(N2, i).applyMatrix3(nm).normalize(); if (n.z < 0.3 || pos.z < 0.1) continue;
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.15 + r() * 0.35, 7), MOSSM[k % 2]); m.position.copy(pos).addScaledVector(n, 0.03); m.lookAt(pos.clone().add(n)); scene.add(m); SETS.river.push(m); } } }
for (const m of [...GI.all, ...GI.lumps.map(L => L.m)]) if (!SETS.river.includes(m)) SETS.river.push(m);
// three children on the hill: two scrambling up, one sitting on the top where the eyes were
const KIDS = [];
{ const spots = [[SUM.x + 1.2, SUM.y + 2.6, 'climb', 0], [SUM.x - 0.6, SUM.y + 3.6, 'climb', 0.5], [SUM.x, SUM.y, 'sit', 0]];
  spots.forEach(([x, y, kind, ph], i) => { const z = topAt(x, y), yaw = kind === 'sit' ? 0.14 + 1.9 : Math.atan2(SUM.y - y, SUM.x - x);
    const keys = kind === 'sit' ? [[0, P0({ hz: 0.34, lean: 0.1, LF: [0.32, 0.12], RF: [0.3, -0.12], LH: [0.28, 0.17, 0.8], RH: [0.28, -0.17, 0.8], LHc: CURL.relax, RHc: CURL.relax, hp: -0.15 })]]
      : (t => { const c = Math.sin((t + ph) * Math.PI * 2 * 0.9); return P0({ hz: 0.62, lean: 0.7, hp: -0.4, LH: [0.42, 0.18, 0.9 + 0.12 * c], RH: [0.42, -0.18, 0.9 - 0.12 * c], LHc: CURL.grip, RHc: CURL.grip, LF: [-0.1 + 0.08 * clamp((c - 0.3) / 0.7, 0, 1), 0.1], RF: [-0.1 + 0.08 * clamp((-c - 0.3) / 0.7, 0, 1), -0.1], ...(c > 0.0 ? { _stepL: [[0, 0], [1, 0], 0] } : {}), ...(c < 0.0 ? { _stepR: [[0, 0], [1, 0], 0] } : {}),   /* a planted foot does not slide */ LFz: 0.08 * Math.max(0, c), RFz: 0.08 * Math.max(0, -c), poleL: [-0.2, 1, -1], poleR: [-0.2, -1, -1] }); });
    KIDS.push(CK.person('child', { id: 'K' + i, s: 0.62 + i * 0.03, home: [V3(x, y, z), yaw], keys, face: [[[0, kind === 'sit' ? 'happy, raised, smile' : 'normal, raised, smile']], [7.6 + i * 0.4], [[0, 0, 0.6]]] })); }); }
// ================================================================ the forge cast
// Vey at the bellows (human, bare hands, the concrete patch on his collarbone): pumps too hard, ash in his face, a child brings him a broken toy horse
const BEL = FORGE_LIVE.bellows, BTOP = BEL.children[0], BBAG = BEL.children[2];
const pump = t => { const k = t < 14.25 ? (t - 13.77) * 2.4 : t < 15.9 ? 1.15 + (t - 14.25) * 0.6 : 2.15 + (t - 15.9) * 0.9; return 0.5 - 0.5 * Math.cos(k * Math.PI * 2); };   // 0 up .. 1 pressed
const BEL_END = (tt = curT) => { BEL.updateMatrixWorld(); return BEL.localToWorld(V3(1.0, 0, 0.16 - 0.1 * pump(tt) + 0.09)); };   /* from pump(t), not BTOP.position (set after the pose: one frame stale) */   /* round 1 (ch-c): the grip rides the moving top board (it was fixed in space, so his hands hovered over the board) */
{ const hm = BTOP.material; const hb = M(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 10), hm, 0.004); scene.remove(hb); hb.position.set(1.0, 0.025, 0.09); BTOP.add(hb); }   // a cross handle at the end of the top board
let PALMR = -1.4;   // his palm turns up under the toy
const VH = CK.person('vey_human', { id: 'F', home: [VP, Math.PI + 0.12] });
VH.keys = t => { const p = pump(t), puff = env(t, 14.3, 14.95, 0.1), turn = ss((t - 15.25) / 0.4);
  return P0({ yaw: 2.25 * turn, hz: 0.78 - 0.09 * p - 0.1 * turn, lean: 0.36 + 0.14 * p - 0.06 * puff + 0.08 * turn, hp: 0.34 - 0.08 * puff + 0.25 * turn, hyw: 0.2 * turn - 0.25 * puff,   /* round 2 (ch-c): the ash puff turns his head away instead of pulling the body back, so both hands stay on the bellows handle */ twist: 0.1 * turn,   /* he turns his whole body to the child */ LHc: CURL.grip, RHc: t > 16.5 ? CURL.cup : CURL.grip, RHr: PALMR * ss((t - 16.2) / 0.4),
    LH: [lerp(0.42, 0.12, turn), lerp(0.14, 0.24, turn), lerp(0.95, 0.72, turn)], RH: [0.42, -0.14, 0.95], poleL: [-0.3, 0.8, -1], poleR: [-0.3, -0.8, -1], LF: [0.08, 0.12], RF: [-0.1, -0.12] }); };
VH.face = [[[0, 'normal, level, dash'], [14.32, 'closed, frown, grim', 0.06], [14.95, 'normal, raised, dash', 0.2], [15.3, 'normal, raised, smile', 0.3], [16.8, 'normal, sad, smile', 0.3]], [13.9, 15.05, 15.2, 18.5, 22.4], [[13.8, 0.2, -0.5], [15.0, 0.6, -0.3], [15.4, 0.5, -0.6]]];
CK.hold(VH, 'L', t => [BEL_END(t).add(V3(0.02, 0.06, 0.03)), 1 - ss((t - 15.25) / 0.4)]);   // lets go of the bellows as he turns
CK.hold(VH, 'R', t => { const tk = ss((t - 15.45) / 0.45); return [lerpV(BEL_END(t).add(V3(0.02, -0.08, 0.03)), CF_TOY(Math.min(t, 16.95)).add(V3(0.02, 0, -0.03)).add(V3(0, 0, 0.12 * ss((t - 16.95) / 0.4))), tk), 1]; });   // after the hand-over he keeps the toy (lifts it a little)
// the forge child: walks in from the middle of the room with the horse held up in both hands
const CF = CK.person('child', { id: 'F' });
const CF_HOME = V3(-1.55, 3.05, 0), CF_TO = V3(-2.62, 3.72, 0), CF_YAW = Math.atan2(CF_TO.y - CF_HOME.y, CF_TO.x - CF_HOME.x), CF_D = CF_TO.distanceTo(CF_HOME) / 0.6;
CF.home = [CF_HOME, CF_YAW];
CF.keys = CK.walkKeys(14.3, 0, 4, { L: CF_D * 0.32, T: 0.25, base: P0({ hz: 0.73, hp: -0.25, LH: [0.18, 0.06, 1.0], RH: [0.18, -0.06, 1.0], LHc: CURL.hold, RHc: CURL.hold }) })
  .map(k => [k[0], PK(k[1], { LH: [0.2, 0.06, 1.02], RH: [0.2, -0.06, 1.02], LHc: CURL.hold, RHc: CURL.hold }), k[2]]);
{ const last = CF.keys[CF.keys.length - 1][1]; CF.keys.push([15.5, PK(last, { LH: [0.36, 0.05, 1.28], RH: [0.36, -0.05, 1.28], hp: -0.5, lean: 0.08 })], [16.9, PK(last, { LH: [0.38, 0.05, 1.3], RH: [0.38, -0.05, 1.3], hp: -0.5, lean: 0.08 })],   /* the toy held up high to the tall man */
  [17.3, PK(last, { LH: [0.12, 0.2, 0.8], RH: [0.12, -0.2, 0.8], LHc: CURL.relax, RHc: CURL.relax, hp: -0.4 }), 'io']); }
CF.face = [[[0, 'normal, raised, smile'], [16.9, 'happy, raised, smile', 0.2]], [14.6, 16.2], [[14.3, 0, 0.5], [15.4, 0.2, 0.9]]];
const CF_TOY = (tt = curT) => { const J = CK.rigC(CF, tt); return J.wrL.clone().lerp(J.wrR, 0.5).add(ap(J.Mc, 0.07, 0, 0.03)); };
// Lilia at the bench (no gloves now): writes No. 148, underlines it, glances across the forge; later shows the empty line; laughs at the end
const LIL = CK.person('lilia14', { home: [LB, 0], bare: ['L', 'R'] });
const LS = P0({ hz: 0.53, lean: 0.25, hp: 0.45, LF: [0.38, 0.12], RF: [0.4, -0.12], LH: [0.42, 0.14, 0.95], RH: [0.44, -0.08, 0.96], RHc: CURL.pinch, LHc: CURL.relax, poleR: [-0.3, -1, -0.6], poleL: [-0.3, 1, -0.6] });
const wr = (t, a, b) => { const u = tr(t, a, b); return [0.44 + 0.0 * u, -0.14 + 0.09 * u + 0.008 * Math.sin(t * 40), 0.955 + 0.006 * Math.abs(Math.sin(t * 22))]; };
LIL.keys = t => {
  if (t < 26) { const look = env(t, 20.45, 21.75, 0.25); let RH = t < 18.9 ? wr(t, 17.6, 18.85) : t < 19.6 ? [0.44 + 0.0, -0.14 + 0.09 * tr(t, 19.0, 19.45), 0.952] : [0.4, -0.06, 0.96];
    const wr2 = env(t, 17.4, 19.55, 0.3); return PK(LS, { RH, hp: 0.45 - 0.55 * look, hyw: 1.0 * look, twist: 0.2 * look, lean: 0.25 - 0.12 * look }); }
  if (t < 41) { const up = ss((t - 38.6) / 0.35); return PK(LS, { hz: lerp(0.53, 0.82, up), lean: lerp(0.25, 0.05, up), hp: lerp(0.3, -0.05, up), yaw: -1.5 * up, LF: [lerp(0.38, 0.04, up), 0.12], RF: [lerp(0.4, -0.04, up), -0.12], LFz: 0.06 * Math.sin(Math.PI * up), RFz: 0.06 * Math.sin(Math.PI * up), ...(up > 0.001 && up < 0.999 ? { _stepL: [[0, 0], [1, 0], 0], _stepR: [[0, 0], [1, 0], 0] } : {}),   /* QA: a step, not a slide */   /* the feet step off the rung (no slide) */
    LH: [lerp(0.42, 0.34, up), lerp(0.14, 0.15, up), lerp(0.95, 1.32, up)], RH: [lerp(0.44, 0.34, up), lerp(-0.08, -0.15, up), lerp(0.96, 1.32, up)], RHc: up > 0.5 ? CURL.hold : CURL.pinch, LHc: up > 0.5 ? CURL.hold : CURL.relax }); }
  const lau = Math.max(0, Math.sin((t - 44.1) * 18)) * env(t, 44.0, 45.0, 0.1); return PK(LS, { hp: 0.1 - 0.15 * lau, hyw: -0.8, twist: -0.3, lean: 0.12 - 0.05 * lau, RH: [0.3, -0.2, 0.85], RHc: CURL.relax, LH: [0.1, 0.32, 1.12], LHc: CURL.relax }); };
CK.hold(LIL, 'L', t => [BOOK.clone().add(V3(-0.06, 0.04, 0.03)), env(t, 19.9, 22.0, 0.3)]);   // her free hand rests on the notebook while she glances across
LIL.face = [[[0, 'normal, level, smile'], [17.6, 'normal, level, dash', 0.2], [19.0, 'normal, level, smile', 0.2], [20.45, 'normal, raised, smile', 0.25], [38.6, 'happy, raised, smile', 0.2], [43.9, 'happy, raised, o', 0.1], [44.5, 'happy, raised, smile', 0.15]],
  [19.8, 22.6, 39.5, 42.2], [[17.5, 0.2, -0.8], [20.5, -0.5, 0.2], [38.7, 0, 0], [43.9, -0.5, -0.2]]];
// Bram in memory (s023): level and close, looking down at a blade, unimpressed
const BR = CK.person('bram', { id: 'M', home: [V3(-0.35, 4.3, 0), 0], keys: [[0, P0({ lean: 0.18, hp: 0.32, hz: 0.77, LH: [0.4, 0.15, 0.95], RH: [0.42, -0.12, 0.92], LHc: CURL.relax, RHc: CURL.relax })]],
  face: [[[0, 'normal, level, dash'], [33.6, 'normal, sad, dash', 0.4]], [33.3, 34.4], [[32.8, 0.1, -0.7], [33.9, 0.3, -0.6]]] });
// ================================================================ Kirito's keys (core rig; homes change between shots on the cuts)
const KP = kw => P(Object.assign({ idle: 1, hz: 0.8, lean: 0.06, twist: 0, hp: 0.08, LF: [0.05, 0.13], RF: [-0.04, -0.13], LH: [0.04, 0.25, 0.76], RH: [0.05, -0.25, 0.75], cL: 0.4, cR: 0.4,
  poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1] }, kw));
const ARM = KP({ RH: [0.3, -0.02, 1.25], cR: 0.35, prR: 1.25, wfR: 0.1, hp: 0.32, hyw: -0.12, poleR: [-0.4, -1, -0.3], lean: 0.08 });
const WORK = KP({ lean: 0.22, hp: 0.35, hz: 0.78, LH: [0.42, 0.05, 0.98], cL: 0.9, prL: 0.5, RH: [0.38, -0.32, 1.05], cR: 0.95, poleR: [-0.4, -1, -0.4], poleL: [-0.4, 1, -0.4], LF: [0.08, 0.14], RF: [-0.1, -0.13] });
const UPH = add(WORK, { RH: [0.28, -0.34, 1.62], wfR: -0.4, hp: 0.25, lean: 0.12, twist: -0.12 }), HIT = add(WORK, { RH: [0.58, -0.3, 0.98], wfR: 0.5, hp: 0.4, lean: 0.28, twist: 0.06, hz: 0.76 });
const BLOWS = [23.55, 23.98, 24.42];
const KEYS_F = [[0, KP({ hp: 0.2 })], [9.0, ARM], [12.85, ARM], [13.4, KP({ hp: 0.15, hyw: -0.1 }), 'io'], [21.6, add(WORK, { RH: [0.26, -0.46, 0.86] })], [22.85, add(WORK, { RH: [0.26, -0.46, 0.86] })]];   // round 3 (ch-c): in the s015 wide the hammer hangs at his side (raised it crossed his head), it comes up for the blows
for (const b of BLOWS) KEYS_F.push([b - 0.3, UPH, 'out'], [b - 0.02, add(UPH, { RH: [0.3, -0.34, 1.68] }), 'io'], [b, HIT, 'in'], [b + 0.12, add(HIT, { RH: [0.55, -0.3, 1.04] }), 'out']);
KEYS_F.push([24.85, add(WORK, { LH: [0.32, 0.18, 1.12], hp: 0.15, yaw: 0.25, twist: 0.25 }), 'io'], [27.9, add(WORK, { LH: [0.32, 0.18, 1.12], hp: 0.15, yaw: 0.25, twist: 0.25 })],
  [28.25, add(WORK, { RH: [0.6, -0.1, 0.92], LH: [0.58, 0.12, 0.92], cR: 0.85, cL: 0.3, prL: 1.4, lean: 0.3, hp: 0.45 })], [31.0, add(WORK, { RH: [0.6, -0.1, 0.92], LH: [0.58, 0.12, 0.92], cR: 0.85, cL: 0.3, prL: 1.4, lean: 0.3, hp: 0.45 })],
  [31.62, add(WORK, { RH: [0.62, -0.05, 0.9], cR: 0.15, prR: 1.5, LH: [0.05, 0.25, 0.78], cL: 0.4, lean: 0.3, hp: 0.5 })], [33, add(WORK, { RH: [0.62, -0.05, 0.9], cR: 0.15, prR: 1.5, LH: [0.05, 0.25, 0.78], cL: 0.4, lean: 0.3, hp: 0.5 })]);
// filing motion on the blade (s020)
const fileOff = t => t > 28.25 && t < 31.0 ? Math.sin((t - 28.25) * Math.PI * 2 * 1.1) * 0.07 : 0;
const QKEYS = [[25.0, KP({ lean: 0.2, hp: 0.5, LH: [0.42, 0.06, 0.92], cL: 0.9, prL: 0.5 })], [25.8, KP({ lean: 0.24, hp: 0.55, LH: [0.44, 0.06, 0.86], cL: 0.9, prL: 0.5 }), 'io'],
  [26.15, KP({ lean: 0.2, hp: 0.5, LH: [0.44, 0.06, 0.83], cL: 0.9, prL: 0.5 })], [26.6, KP({ lean: 0.1, hp: 0.3, LH: [0.38, 0.1, 1.2], cL: 0.9, prL: 0.9, hyw: 0.1 }), 'io'], [28, KP({ lean: 0.1, hp: 0.3, LH: [0.38, 0.1, 1.2], cL: 0.9, prL: 1.6 })]];
const NKEYS = [[34.8, KP({ RH: [0.1, -0.24, 0.95], cR: 0.85, hp: -0.1 })], [35.35, KP({ RH: [0.38, -0.05, 1.86], cR: 0.85, hp: -0.45, lean: -0.02, poleR: [-0.2, -1, 0.2] }), 'io'],
  [35.75, KP({ RH: [0.4, -0.04, 1.84], cR: 0.25, hp: -0.45, lean: -0.02, poleR: [-0.2, -1, 0.2] }), 'out'], [36.3, KP({ RH: [0.05, -0.25, 0.78], cR: 0.4, hp: -0.25 }), 'io']];
const TKEYS = [[36.8, KP({ yaw: 0.9, hp: 0.1, hyw: 0.4, RF: [-0.04, -0.13] })], [37.35, KP({ yaw: 0.25, hp: 0.05, hyw: 0.0, RF: [0.1, -0.16], LF: [0.02, 0.13] }), 'io'],
  [37.9, KP({ yaw: 0, hp: 0.0, RH: [0.45, -0.12, 1.3], cR: 0.1, prR: 0.0, wfR: -1.15, RF: [0.1, -0.16], poleR: [-0.4, -1, -0.5] }), 'io'], [40.4, KP({ yaw: 0, hp: 0.0, RH: [0.47, -0.12, 1.3], cR: 0.1, wfR: -1.15, RF: [0.1, -0.16], poleR: [-0.4, -1, -0.5] })]];
const BKEYS = [[40.4, KP({ lean: 0.25, hp: 0.5, cR: 0.85, ixR: 1, prR: 1.5, wfR: 0.95, RH: [0.45, -0.05, 1.05], poleR: [-0.3, -1, -0.5] })], [43.5, KP({ lean: 0.25, hp: 0.5, cR: 0.85, ixR: 1, prR: 1.5, wfR: 0.95, RH: [0.45, -0.05, 1.05], poleR: [-0.3, -1, -0.5] })], [43.8, KP({ lean: 0.15, hp: 0.15, hyw: -0.5, cR: 0.5, RH: [0.3, -0.2, 0.95] }), 'io']];
const KH = { F: [KF, Math.PI / 2], Q: [KQ, Math.PI - 0.15], N: [KN, Math.PI / 2], T: [KN.clone().add(V3(0.15, -0.35, 0)), -Math.PI / 2], B: [KB, 0.05] };
const kPhase = t => t < 25.0 ? 'F' : t < 28.25 ? 'Q' : t < 34.8 ? 'F' : t < 36.8 ? 'N' : t < 40.4 ? 'T' : 'B';
const BTN_TIP = (t) => { const down = env(t, 42.25, 43.45, 0.08); return BTN.clone().add(V3(0, 0, 0.12 + 0.07 * (1 - down) + 0.03 * (t < 42.0 ? Math.sin(t * 6) * 0.3 : 0))); };
function setK(t) { const ph = kPhase(t); HOME.K = KH[ph]; KEYS.K = { F: KEYS_F, Q: QKEYS, N: NKEYS, T: TKEYS, B: BKEYS }[ph]; KX.ht = {}; cache.clear();
  if (ph === 'F' && t > 28.2 && t < 31.1) { const o = fileOff(t); KX.ht.R = (tt, J) => [FORGE_ANVIL.clone().add(V3(-0.02 + o, 0.0, 0.93)), 1]; }
  if (ph === 'N') KX.ht.R = (tt, J) => [BLADE_ON_NAIL.clone().add(V3(-0.02, -0.12, 0.08)), env(tt, 35.2, 36.0, 0.25)];
  if (ph === 'B') KX.ht.R = (tt, J) => [BTN_TIP(tt).add(TIPFIX.v), 1 - ss((tt - 43.5) / 0.3)]; }
const TIPFIX = { v: V3(-0.03, 0, 0.12) };
const kTip = () => { const f = KC.o.f0bR; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.045)); };
K_FACE = [[[0, 'calm'], [9.2, 'calm'], [12.9, 'soft', 0.4], [21.6, 'irrit', 0.3], [24.7, 'calm', 0.3], [26.4, 'soft', 0.3], [31.6, 'calm', 0.3], [34.9, 'calm'], [36.9, 'calm', 0.2], [37.9, 'soft', 0.3],
  [41.0, 'calm', 0.2], [42.25, 'joy', 0.15], [45, 'joy']], [10.2, 14.0, 22.4, 27.3, 29.5, 33.6, 37.0, 39.4, 41.6], [[9.1, 0.4, -0.6], [12.9, 0.3, 0], [21.7, 0.4, -0.6], [26.3, 0.2, -0.3], [36.85, 0.6, 0], [37.9, 0, 0], [40.5, 0.4, -0.7], [43.5, 0, 0]]];
// ================================================================ live bits: sparks at the blows, steam at the quench, ash puff at the bellows, the falling-star ghost
const SPK = [];
function sparks(t) { for (const m of SPK) m.visible = false; const hit = BLOWS.filter(b => t >= b).pop(); if (hit == null || t - hit > 0.32) return; const r = rng(Math.round(hit * 100)), k = t - hit, at = FORGE_ANVIL.clone().add(V3(0.0, 0, 0.9));
  for (let n = 0; n < 46; n++) { let m = SPK[n]; if (!m) { m = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 4), flatM('#ffd070', 2.2)); scene.add(m); SPK.push(m); }
    const a = r() * 6.28, sp = 0.8 + r() * 1.6, vz = 0.6 + r() * 1.6,   /* short, tight fan from the contact point */ v = V3(Math.cos(a) * sp, Math.sin(a) * sp, vz), pp = at.clone().addScaledVector(v, k).add(V3(0, 0, -4.9 * k * k)), vel = v.clone().add(V3(0, 0, -9.8 * k));
    m.position.copy(pp); m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.clone().normalize()); m.scale.set(1, clamp(vel.length() * 0.02, 0.01, 0.08) * (1 - k * 1.5), 1); m.visible = k < 0.3 * (0.4 + r() * 0.6); } }
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.85)'); gg.addColorStop(0.5, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const SPR = Array.from({ length: 30 }, () => { const s2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, transparent: true, depthWrite: false })); s2.visible = false; scene.add(s2); return s2; });
function puffs(t) { SPR.forEach(s2 => s2.visible = false); const r = rng(9);
  if (t > 25.6 && t < 28) SPR.slice(0, 18).forEach((s2, i) => { const k = t - 25.62 - i * 0.07; if (k < 0) return; const life = k % 1.4; s2.visible = true; s2.material.color.set('#f4eee8');
    const g0 = KC.o.glL.position, sp = V3(lerp(g0.x, FORGE_BARREL.x, 0.45), lerp(g0.y, FORGE_BARREL.y, 0.45), 0.67); s2.position.copy(sp).add(V3((r() - 0.5) * 0.08 + life * 0.04, (r() - 0.5) * 0.08, life * 0.55)); s2.scale.setScalar(0.05 + life * 0.3); s2.material.opacity = 0.7 * (1 - life / 1.4); });   /* round 5 (ch-c): thin wisps rising from where the bar enters the water (a big ball floated over the barrel centre) */   /* a real hiss of steam */
  if (t > 14.25 && t < 15.6) SPR.slice(18).forEach((s2, i) => { const k = t - 14.28 - i * 0.03; if (k < 0) return; s2.visible = true; s2.material.color.set('#6a6460');
    const h0 = FORGE_HEARTH.clone().add(V3(0.35, 0.55, 1.0)), to = CK.rigC(VH, 14.4).hc; s2.position.copy(h0.clone().lerp(to, clamp(k * 3, 0, 1))).add(V3((r() - 0.5) * 0.3 * k, (r() - 0.5) * 0.3 * k, k * 0.2)); s2.scale.setScalar(0.12 + k * 0.4); s2.material.opacity = 0.55 * (1 - k / 1.3); }); }
// ================================================================ shots (c13.yml; merged notes split into their sub-shots)
const KHEAD = t => rig('K', t).hc.clone();
const SHOTS = [
  { id: 's001', a: 0, b: 2.1, set: 'forge', v: 'ext_dusk', who: [], cam: u => { const k = EASE.io(u); return [lerpV(V3(8.8, -5.5, 6.4), V3(7.9, -3.0, 2.0), k), lerpV(V3(4.2, 1.8, 2.6), V3(4.3, 1.8, 1.7), k), 24]; } },
  { id: 's002', a: 2.1, b: 3.2, set: 'town', v: 'sunrise', who: ['TW'], cam: u => [V3(1.6, 6.2 + u * 0.8, townZ(6) + 1.9), lerpV(V3(-5.2, 9.5, townZ(9.5) + 3.4), V3(-5.0, 14.5, townZ(14.5) + 2.6), EASE.io(u)), 26] },
  { id: 's003', a: 3.2, b: 4.33, set: 'town', v: 'sunrise', who: [], cam: u => [TW.basket.position.clone().add(V3(2.0 - 0.2 * u, -1.5, 0.35)), TW.basket.position.clone().add(V3(-0.35, 0, 0.5)), 32] },
  { id: 's004', a: 4.33, b: 7.0, set: 'river', v: 'sunrise', who: ['KIDS'], cam: u => [V3(-6.5 + 0.5 * u, -27, 3.6), V3(-15, 4, 6.5), 22] },
  { id: 's005', a: 7.0, b: 9.09, set: 'river', v: 'sunrise', who: ['KIDS'], cam: u => [SUM.clone().add(V3(1.6 - 0.2 * u, -4.6, 1.1)), SUM.clone().add(V3(0.1, 1.2, 0.35)), 30] },
  { id: 's006', a: 9.09, b: 10.49, set: 'forge', v: 'day', who: ['K'], dof: 1, cam: u => { const J = rig('K', 9.6), m = J.wrR.clone().lerp(J.elR, 0.45); return [m.clone().add(V3(0.42, 0.62, 0.12)), m, 36]; } },
  { id: 's007', a: 10.49, b: 12.6, set: 'forge', v: 'day', who: ['K'], dof: 1, cam: u => { const J = rig('K', 11), m = J.wrR.clone().lerp(J.elR, 0.1 + 0.8 * EASE.io(u)); return [m.clone().add(V3(0.46, 0.6, 0.2)), m, 36]; } },
  { id: 's008', a: 12.6, b: 13.77, set: 'forge', v: 'day', who: ['K', 'VH', 'LIL'], cam: u => [KF.clone().add(V3(0.95, 1.85, 1.35)), KF.clone().add(V3(0, 0, 1.2)), 30] },
  { id: 's009', a: 13.77, b: 15.87, set: 'forge', v: 'day', who: ['VH', 'CF', 'K'], cam: u => [VP.clone().add(V3(-0.95, 1.75, 1.55)), VP.clone().add(V3(0.0, -0.35, 1.12)), 34] },
  { id: 's010', a: 15.87, b: 16.7, set: 'forge', v: 'day', who: ['VH', 'CF'], dof: 1, cam: u => { const e = CF_TOY(curT); return [e.clone().add(V3(0.45, 0.62, 0.22)), e.clone().add(V3(-0.1, 0.0, 0.1)), 38]; } },
  { id: 's011', a: 16.7, b: 17.52, set: 'forge', v: 'day', who: ['VH', 'CF'], dof: 1, cam: u => { const p = PR.horse.position.clone(); return [p.clone().add(V3(0.8, 0.85, 0.05)), p.clone().add(V3(0, 0, -0.05)), 30]; } },   /* round 1 (ch-c): wider, side-on: the child's hands, the toy and his open palm under it in one frame */
  { id: 's012', a: 17.52, b: 18.92, set: 'forge', v: 'day', who: ['LIL'], dof: 1, cam: u => [BOOK.clone().add(V3(0.36, -0.34, 0.32)), BOOK.clone().add(V3(-0.01, 0.06, 0.03)), 28] },   /* round 6 (ch-c): low three-quarter on the page so the pinch, the pencil and its tip on the line read (from above the hand was a blob) */
  { id: 's013', a: 18.92, b: 20.4, set: 'forge', v: 'day', who: ['LIL'], cam: u => [LB.clone().add(V3(-0.25, -1.55, 1.2)), LB.clone().add(V3(0.3, 0.05, 0.92)), 28] },
  { id: 's014', a: 20.4, b: 21.8, set: 'forge', v: 'day', who: ['LIL'], dof: 1, cam: u => { const h = CK.rigC(LIL, 21.1).hc; return [BOOK.clone().add(V3(0.28, 0.7, 0.34)), h.clone().lerp(BOOK, 0.35).add(V3(0, 0, 0.02)), 30]; } },   /* round 4 (ch-c): from across the bench: the bench top and her hand on the notebook in the foreground, her glance behind it */   /* round 1 (ch-c): a little higher and tilted down so the bench top under the notebook is in frame */
  { id: 's015', a: 21.8, b: 23.25, set: 'forge', v: 'day', who: ['K', 'VH', 'LILH'], cam: u => [V3(2.55, 5.15, 1.4), V3(-1.75, 3.85, 1.05), 24] },   /* round 3 (ch-c): from the far end of the bench: Vey at the bellows and Kirito at the anvil separate (they lined up), the raised hammer clears his head */
  { id: 's016', a: 23.25, b: 25.35, set: 'forge', v: 'day', who: ['K', 'VH'], shake: 1, cam: u => [KF.clone().add(V3(1.45, 1.35, 1.25)), FORGE_ANVIL.clone().add(V3(-0.15, 0, 1.0)), 28] },
  { id: 's017', a: 25.35, b: 26.1, set: 'forge', v: 'day', who: ['K'], dof: 1, cam: u => [FORGE_BARREL.clone().add(V3(-0.25, -0.8, 1.05)), FORGE_BARREL.clone().add(V3(0, 0, 0.7)), 40] },
  { id: 's018', a: 26.1, b: 26.85, set: 'forge', v: 'day', who: ['K'], dof: 1, cam: u => { const p = PR.tongs.userData.tip(); return [p.clone().add(V3(0.42, -0.42, 0.12)), p, 40 + 8 * EASE.io(u)]; } },
  { id: 's019', a: 26.85, b: 28.25, set: 'forge', v: 'day', who: [], cam: u => [V3(0.22, 4.95, lerp(2.2, 1.95, EASE.io(u))), lerpV(FORGE_NAIL.clone().add(V3(0, 0, -0.15)), V3(0.22, 6, 1.72), EASE.io(tr(u, 0.1, 0.85))), 38] },
  { id: 's020', a: 28.25, b: 29.9, set: 'forge', v: 'day', who: ['K'], cam: u => [V3(0.95, 3.15, 1.25), FORGE_ANVIL.clone().add(V3(0, 0.15, 1.1)), 32] },
  { id: 's021', a: 29.9, b: 31.62, set: 'forge', v: 'day', who: [], cam: u => [V3(0.6, 2.1, 1.25), lerpV(V3(-0.7, 3.3, 0.6), V3(1.85, 6, 1.75), EASE.io(u)), 30] },
  { id: 's022', a: 31.62, b: 32.82, set: 'forge', v: 'day', who: ['K'], dof: 1, cam: u => [FORGE_ANVIL.clone().add(V3(0.45, -0.5, 1.2)), FORGE_ANVIL.clone().add(V3(0.05, 0, 0.9)), 38] },
  { id: 's023', a: 32.82, b: 34.8, set: 'forge', v: 'fire', who: ['BR'], dof: 1, mem: 1, cam: u => { const h = CK.rigC(BR, 33).hc; return [h.clone().add(V3(0.95, -0.25, -0.05)), h.clone().add(V3(0, 0, -0.04)), 36]; } },
  { id: 's024', a: 34.8, b: 36.8, set: 'forge', v: 'day', who: ['K'], cam: u => [KN.clone().add(V3(1.25, -1.55, 1.45)), V3(0.3, 5.75, 1.75), 28] },
  { id: 's025', a: 36.8, b: 39.0, set: 'forge', v: 'day', who: ['K'], cam: u => { const h = KH.T[0].clone().add(V3(0, 0, 1.45)); return [h.clone().add(V3(0, -lerp(2.3, 1.45, EASE.io(u)), -0.02)), h.clone().add(V3(0, 0, -0.08)), 30]; } },
  { id: 's026', a: 39.0, b: 40.4, set: 'forge', v: 'day', who: ['LIL'], dof: 1, cam: u => { const b = PR.book.position.clone(); return [b.clone().add(V3(0, -0.52, 0.04)), b, 36]; } },
  { id: 's027', a: 40.4, b: 42.0, set: 'forge', v: 'day', who: ['K', 'LIL'], dof: 1, cam: u => [BTN.clone().add(V3(0.1, 0.62, 0.5)), BTN.clone().add(V3(-0.06, 0, 0.16)), 30] },
  { id: 's028', a: 42.0, b: 43.4, set: 'forge', v: 'day', who: ['K', 'LIL'], dof: 1, cam: u => { const tip = BTN_TIP(42.6); return [tip.clone().add(V3(0.4, 0.3, 0.26)), tip.clone().add(V3(-0.02, -0.03, -0.06)), lerp(30, 36, EASE.out(tr(u, 0, 0.1)))]; } },   /* round 6 (ch-c): low side view, button sharp in the same pass as the hand: the index fingertip on the dome reads (from above it was a fist over a blurred red blob) */
  { id: 's029', a: 43.4, b: 45.08, set: 'forge', v: 'day', who: ['K', 'LIL'], cam: u => [V3(4.35, 3.05, 1.35), V3(2.88, 4.0, 1.1), 30] },
  { id: 'end', a: 45.08, b: 51.1, end: 1 },
];
const shotAt = t => SHOTS.find(s2 => t >= s2.a && t < s2.b) || SHOTS[SHOTS.length - 1];
// ================================================================ render
const ALLC = { VH: [VH], CF: [CF], LIL: [LIL], BR: [BR], KIDS: KIDS, TW: [TW.roofer, TW.kid] };
const FGC = () => [...Object.values(KC.o).filter(o => o && o.isObject3D), ...Object.values(MARK), ...Object.values(ALLC).flat().flatMap(c => [...c.all, c.o.face, ...c.skirts.map(k => k.mesh), ...c.skirts.filter(k => k.hemMesh).map(k => k.hemMesh)]),
  PR.tongs, PR.ham, PR.blade, PR.horse, PR.book, PR.pencil, PR.benchTop, PR.water, ...(PR.button ? (() => { const a = []; PR.button.traverse(m => { if (m.isMesh) a.push(m); }); return a; })() : []), ...(typeof SPR !== 'undefined' ? SPR.slice(0, 18) : [])].filter(Boolean);
function props(t, S) {
  const ph = kPhase(t), inF = S.who.includes('K');
  // tongs + bar: in the left hand 21.6 .. 28.2; the bar glows until the quench, then cools
  const tg = inF && t > 21.6 && t < 28.25; PR.tongs.visible = tg; if (tg) { inHand(PR.tongs, 'L', -0.02); if (t > 25.0 && t < 26.2) { const to = V3(FORGE_BARREL.x + 0.04, FORGE_BARREL.y + 0.02, 0.42).sub(PR.tongs.position).normalize(); PR.tongs.quaternion.setFromUnitVectors(V3(0, 1, 0), to); } }   /* round 5 (ch-c): at the quench the tongs point the bar down into the barrel (the wrist pose aimed it up and out) */ PR.tongs.userData.heat(t < 25.75 ? 0.95 : clamp(1 - (t - 25.75) / 0.9, 0, 1) * 0.85);   // round 5 (ch-c): still orange as it goes in, dies over ~1 s under the water   // the water kills the glow at once
  const hm = inF && ph === 'F' && t > 21.6 && t < 24.85; PR.ham.visible = hm; if (hm) inHand(PR.ham, 'R');
  // the blade: on the anvil from 28.25 (filed, then the hand rests by it), in his hand at the nail, then hanging beside the glove
  PR.blade.userData.hot.material.opacity = 0;
  if (t >= 28.25 && t < 34.8) { PR.blade.visible = true; PR.blade.position.copy(FORGE_ANVIL).add(V3(-0.12, -0.02, 0.848));   /* resting on the anvil face (z 0.84) */ PR.blade.rotation.set(0, 0, 0.25); }
  else if (t >= 34.8 && t < 35.75) { PR.blade.visible = inF; inHand(PR.blade, 'R'); }
  else if (t >= 35.75) { PR.blade.visible = true; const sw = 0.25 * Math.exp(-(t - 35.75) * 3.2) * Math.sin((t - 35.75) * 11);   /* round 1 (ch-c): hangs tip-down from the nail through its tang, flat to the wall, settling with a small swing (it read as a horizontal bar in mid-air) */
    const ax = V3(Math.sin(sw), 0, -Math.cos(sw)), az = V3(0, -1, 0), ay = az.clone().cross(ax); PR.blade.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax, ay, az)); PR.blade.position.copy(BLADE_NAIL_TIP).addScaledVector(ax, 0.075); }
  else PR.blade.visible = false;
  // the toy horse: in the child's hands, then in Vey's right hand
  if (t < 16.95) { const J = CK.rigC(CF, t); PR.horse.position.copy(J.wrL.clone().lerp(J.wrR, 0.5)).add(ap(J.Mc, 0.03, 0, -0.04)); PR.horse.rotation.set(0, 0, CF.home[1]); }
  else { const pal = VH.hands.R.palm.position; PR.horse.position.copy(pal).add(V3(0, 0, -0.005));   /* hooves on his palm (it floated 3 cm above) */ PR.horse.rotation.set(0, 0, Math.PI); }
  PR.horse.visible = t > 14.0 && t < 23.3 && curSet === 'forge';
  // the notebook: on the bench (writing), then up in Lilia's hands for the lens
  if (t >= 38.9 && t < 41) { const J = CK.rigC(LIL, t), m = J.wrL.clone().lerp(J.wrR, 0.5); PR.book.position.copy(m).add(ap(J.Mc, 0.08, 0, 0.1)); PR.book.rotation.set(Math.PI / 2, 0, 0); PR.book.position.copy(m).add(V3(0, -0.1, 0.1)); drawPage(1, 1, true); }
  else { PR.book.position.copy(BOOK); PR.book.rotation.set(0, 0, Math.PI / 2 - 0.08); drawPage(t < 17.62 ? 0 : tr(t, 17.62, 18.3), t < 19.0 ? 0 : tr(t, 19.0, 19.45), false); }
  PR.book.visible = curSet === 'forge'; PR.benchTop.visible = curSet === 'forge';
  const pen = t > 17.0 && t < 21.0; PR.pencil.visible = pen && S.who.some(w => w.startsWith('LIL'));
  if (pen) { const H2 = LIL.hands.R.frame; if (H2) { const grip = H2.Wr.clone().addScaledVector(H2.d, 0.07).addScaledVector(H2.n, 0.015), tip = grip.clone().addScaledVector(H2.d, 0.035).setZ(BOOK.z + 0.016), dir = grip.clone().sub(tip).normalize(); PR.pencil.position.copy(tip); PR.pencil.quaternion.setFromUnitVectors(ZUP, dir); } }   /* round 6 (ch-c): the pencil runs from its tip on the page up through her pinch */
  PR.button.userData.cap.position.z = 0.06 - 0.02 * env(t, 42.25, 43.45, 0.06);
}
function renderFrame(t) {
  curT = t; const S = shotAt(t), u = clamp((t - S.a) / (S.b - S.a), 0, 1);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
  if (S.end) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); FX.endCard(t - S.a, { t0: 0, next: 'What If You Were the Strongest but Pretended to Be the Weakest?', other: 'What If You Boxed Blindfolded for 5 Years?' }); return; }
  useSet(S.set, S.v); cache.clear();
  // cast
  setK(t); if (S.who.includes('K')) { kPose(t); if (kPhase(t) === 'B' && t < 43.5) for (let it = 0; it < 3; it++) { TIPFIX.v.add(BTN_TIP(t).sub(kTip())); setK(t); kPose(t); } } else kHide();
  for (const [k, list] of Object.entries(ALLC)) for (const c of list) { c._c.clear(); const on = S.who.includes(k) || (k === 'LIL' && S.who.includes('LILH')); setVis(c, on); if (on) CK.pose(c, t); }
  if (S.who.includes('LILH')) setVis(LIL, false);
  if (S.who.includes('VH')) { BTOP.position.z = 0.16 - 0.1 * pump(t); BBAG.scale.z = 1 - 0.6 * pump(t); CK.pose(VH, t); }
  if (S.who.includes('LIL') && t > 17.5 && t < 19.5) { const w = t < 18.9 ? tr(t, 17.62, 18.3) : tr(t, 19.0, 19.45), off = t < 18.9 ? ss((t - 18.55) / 0.3) : 0, pt = BOOK.clone().add(V3(0.045 - 0.12 * off, -0.07 + 0.12 * w - 0.04 * off, 0.05 + 0.07 * off));   /* round 6 (ch-c): the hand stays on the line a beat after the last letter, then lifts a little (it left the frame) */   /* after the line the hand lifts back off the page so it reads */ CK.fit(LIL, 'R', t, pt, CK.palmAt(LIL, 'R'), 1); }
  props(t, S);
  // the bar in the tongs lies ON the anvil face while he hammers (it hung in the air over the barrel): shift the left wrist by the tip error, re-pose
  if (PR.tongs.visible && t >= 23.0 && t < 24.85 && S.who.includes('K')) { const at = FORGE_ANVIL.clone().add(V3(-0.02, 0, 0.86)), d = V3(), w = env(t, 23.0, 24.85, 0.15);
    for (let it = 0; it < 3; it++) { d.add(at.clone().sub(PR.tongs.userData.tip())); const dd = d.clone(); KX.ht.L = (tt, J) => [J.wrL.clone().add(dd), w]; cache.clear(); kPose(t); props(t, S); } KX.ht.L = null; }
  sparks(S.set === 'forge' ? t : -9); puffs(t);
  const cm = S.cam(u); let pos = cm[0].clone(); if (S.shake) pos.add(V3(Math.sin(t * 7.3) * 0.02, Math.sin(t * 5.1 + 1) * 0.02, Math.sin(t * 6.2 + 2) * 0.015));
  look(pos, cm[1], cm[2], cm[3] || 0); cam.updateMatrixWorld();
  if (S.set === 'forge') { FORGE_LIVE.front.visible = cam.position.y > FORGE_Y0 || !!FORGE_VAR.ext; forgeLive(t); FORGE_LIVE.hammer.visible = false; } else if (S.set === 'town') { townLive(t); TW.roofer._c.clear(); } else riverLive(t);
  if (KNOWN) for (const o of scene.children) if (!KNOWN.has(o)) { KNOWN.add(o); SETS[S.set].push(o); }   // set parts made lazily (by a variant or live) belong to that set
  if (S.dof) FX.split(FGC(), () => FX.bokehBG(t, { blur: 10, dark: 0.9, thr: 190 })); else { gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); }
  // devices on top: the falling-star ghost in the crack (s007), the one-tick plastic count (s028)
  if (S.id === 's007') { const k = tr(t, 11.2, 11.75); if (k > 0 && k < 1) { g.save(); g.globalCompositeOperation = 'screen'; const x = lerp(W * 0.15, W * 0.85, k), y = lerp(H * 0.25, H * 0.62, k); const gr = g.createLinearGradient(x - 420, y - 200, x, y); gr.addColorStop(0, 'rgba(200,220,255,0)'); gr.addColorStop(1, `rgba(230,240,255,${0.7 * Math.sin(Math.PI * k)})`);
    g.strokeStyle = gr; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 420, y - 200); g.lineTo(x, y); g.stroke(); FX.star4(g, x, y, 26 * Math.sin(Math.PI * k), `rgba(255,255,255,${Math.sin(Math.PI * k)})`); g.restore(); } }
  if (S.id === 's028' || S.id === 's029') { const tip = kTip(); FX.touchCount(t, { t0: 42.25, mode: 'empty', color: 'purple', at: FX.project(tip).slice(0, 2), r: S.id === 's028' ? 170 : 70, fadeAt: 1.15 });
    const k = tr(t, 42.5, 42.85); if (k > 0 && k < 1 && S.id === 's028') { const p = FX.project(tip); g.save(); g.globalCompositeOperation = 'screen'; g.translate(p[0], p[1]); g.rotate(-0.6); const gr = g.createLinearGradient(-120 + 240 * k - 40, 0, -120 + 240 * k + 40, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-140, -60, 280, 120); g.restore(); } }
  const seed = Math.floor(t * 30) % 97 + 1; if (S.set === 'forge') forgeGrade(seed); else if (S.set === 'town') townGrade(seed); else riverGrade(seed);
  if (S.mem) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.45)'; g.fillRect(0, 0, W, H); g.restore(); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,120,0.5)'; g.fillRect(0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0); vg.addColorStop(0, 'rgba(255,240,220,0)'); vg.addColorStop(1, 'rgba(255,236,210,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const fl = Math.max(1 - (t - S.a) / 0.12, 1 - (S.b - t) / 0.08, 0); if (fl > 0) { g.save(); g.fillStyle = `rgba(255,250,240,${0.85 * fl})`; g.fillRect(0, 0, W, H); g.restore(); } }
}
window.CUES = [[0.4, 'birdsong'], [1.2, 'hammer_far'], ...BLOWS.map(b => [b, 'hammer_anvil']), [25.8, 'quench_hiss_long'], [42.25, 'tick'], [43.45, 'click'], [45.08, 'end_card_sting']];
for (const k in SETS) for (const o of SETS[k]) o.visible = false;
// motion QA (docs/MOTION_RULES.md): every cast person over the shots they appear in
{ const win = k => { const sh = SHOTS.filter(S2 => S2.who && (S2.who.includes(k) || (k === 'LIL' && S2.who.includes('LILH')))); return sh.length ? [Math.min(...sh.map(S2 => S2.a)), Math.max(...sh.map(S2 => S2.b)) - 0.02] : null; };
  const L = []; for (const [k, list] of Object.entries(ALLC)) { const w = win(k); if (w) for (const c of list) L.push([c, w[0], w[1]]); } CK.qa(L, 0, 0); }
let KNOWN = null; KNOWN = new Set(scene.children);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
