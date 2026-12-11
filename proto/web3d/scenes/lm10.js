// lm10 "The watch" (loyalty_meter chunk 10): outside the gym, snow; the PAID letter; the truth about the Thursdays; Dax; "I never once asked."
const CHUNK = 10;
//#include scenes/data/lm_tl.js
//#include scenes/data/lm_lips.js
DUR = LM_TL['10'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('dusk');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
// the gym's side door: a brick front with a lamp over the door (the pawn-front kit without its neon)
LM.pawn(V3(5.55, 30, zr(30)), 0); GRP.town = GRP.town.concat(GRP.pawn); delete GRP.pawn; LM.sets.pawn.neon.visible = false; GRP.town = GRP.town.filter(o => o !== LM.sets.pawn.neon);
grab('town', () => { const L = new THREE.PointLight(hex('#ffe6c0'), 16, 7, 1.4); L.position.set(4.4, 31.5, zr(31.5) + 2.6); scene.add(L);
  const sg = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#2a0f44'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c84a'; c.font = '900 70px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('GYM · WINTER FEST', w / 2, 88); });
  plane(2.4, 0.6, new THREE.MeshBasicMaterial({ map: sg }), V3(5.3, 31.5, zr(31.5) + 2.9), V3(-1, 0, 0)); });
const SCH = await loadSet('school', async () => {
//#include sets/school.js
  schoolBuild();
  return { live: schoolLive, grade: schoolGrade };
});
scene.background = hex('#d8e8f4'); scene.fog = null;
await loadSet('cafe', async () => { LM.cafe(); }); LOOKS.cafe = { bg: hex('#d8e8f4'), fog: null };
const CAF = LM.sets.cafe;
// the letter, the watch, the price tags
const letterC = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8a040'; c.beginPath(); c.arc(w / 2, 52, 30, 0, 7); c.fill(); c.fillStyle = '#5a3a10'; c.font = '900 40px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('HALDEN', w / 2, 128);
  c.fillStyle = '#2a2a2a'; c.font = '800 44px "PB Big", sans-serif'; c.fillText('ART ACADEMY', w / 2, 190); c.font = '600 34px "PB Mono", monospace'; c.fillText('FEE: $4,800', w / 2, 280); c.fillStyle = '#888'; for (let i = 0; i < 5; i++) c.fillRect(70, 330 + i * 30, w - 140 - (i % 3) * 40, 8);
  c.save(); c.translate(w / 2, 560); c.rotate(-0.16); c.strokeStyle = '#1a8a3a'; c.lineWidth = 12; c.strokeRect(-170, -60, 340, 120); c.fillStyle = '#1a8a3a'; c.font = '900 84px "PB Big", sans-serif'; c.fillText('PAID', 0, 30); c.restore(); });
const LETTER = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), toon('#ffffff', '#a8a090', { map: letterC, rimAmt: 0 })); LETTER.material.side = THREE.DoubleSide; scene.add(LETTER); GRP.letter = [LETTER];
const WATCH = new THREE.Group(); scene.add(WATCH); GRP.watch = [WATCH];
{ const gold = toon('#e8c060', '#7a5a10', { rim: '#fff4c0', rimAmt: 0.8 }); const face = M(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 24), gold, 0.002); face.rotation.x = Math.PI / 2; WATCH.add(face);
  const dialC = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a2a2a'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, r0 = i % 3 ? 100 : 88; c.lineWidth = i % 3 ? 5 : 10; c.beginPath(); c.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0); c.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); c.stroke(); }
    c.lineWidth = 12; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + 50, 128 - 40); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 - 20, 128 - 92); c.stroke(); c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(128, 128, 9, 0, 7); c.fill(); });
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.025, 24), new THREE.MeshBasicMaterial({ map: dialC }));
  const crown = M(new THREE.CylinderGeometry(0.005, 0.005, 0.01, 8), gold, 0.001); crown.position.set(0, 0.034, 0); WATCH.add(crown); dial.position.z = 0.0055; WATCH.add(dial);
  const strap = M(new THREE.TorusGeometry(0.05, 0.008, 6, 20, Math.PI * 1.4), toon('#5a2a1a', '#1a0804'), 0.002); strap.position.set(0, -0.045, -0.005); WATCH.add(strap); }
const TAGS = []; for (let i = 0; i < 18; i++) { const tg = M(new THREE.BoxGeometry(0.05, 0.03, 0.002), toon('#f4efe2', '#a8a090'), 0.001); scene.add(tg); TAGS.push(tg); GRP.watch.push(tg); }

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(3.6, 29.0, zr(29)), Math.PI / 2 + 0.6], keys: [[0, P0()]], face: [[[0, 'normal, sad, dash']], [], []] }); CASTL.push(MIRA);
const DAX = person('dax', 'townsfolk', { seed: 91, female: false, s: 1.06, home: [V3(4.85, 31.6, zr(31.6)), Math.PI + 0.5], keys: t => P0({ lean: -0.04, hx: -0.14, twist: 0.25, hyw: -0.15, RH: [0.32, -0.2, 1.1], RHc: CURL.point, LH: [-0.06, 0.24, 0.78], LF: [0.02, 0.11], RF: [0.12, -0.2] }) });
const KEYR = new THREE.Group(); scene.add(KEYR); GRP.dax.push(KEYR); { const mt = toon('#c8c8d4', '#4a4a56', { rim: '#ffffff', rimAmt: 0.8 }); const ring = M(new THREE.TorusGeometry(0.025, 0.004, 6, 16), mt, 0.001); KEYR.add(ring); for (const a of [-0.3, 0.25]) { const kk = M(new THREE.BoxGeometry(0.012, 0.004, 0.06), mt, 0.001); kk.position.set(Math.sin(a) * 0.03, 0, -0.05); kk.rotation.y = a; KEYR.add(kk); } } CASTL.push(DAX);
const UNCLE = person('uncle', 'townsfolk', { seed: 93, female: false, s: 1.04, home: [V3(CAF.O.x + 1.35, CAF.O.y + 2.3, 0), Math.PI - 0.3], keys: [[0, P0({ lean: 0.08, hp: 0.38, RH: [0.36, -0.04, 1.18], RHc: CURL.pinch, LH: [0.05, 0.22, 0.95] })]] }); CASTL.push(UNCLE);
const N = [makeNum(), makeNum()];
const K_SNOW = [V3(2.25, 30.0, zr(30.0)), 0];
K_FACE = [[[0, 'stare'], [3.0, 'lost', 1.0], [28.3, 'sadK'], [45.5, 'talk'], [47.0, 'sadK'], [61.0, 'talk'], [65.3, 'sadK', 0.5]], [6.3, 13.4, 21.2, 33.0, 41.0, 49.6, 57.4, 66.8, 73.4], [[0, 0, -0.6], [28.3, 0.3, 0.1], [45.5, 0.2, 0.1], [65.6, 0, -0.25]]];
const K_BASE = K_FACE;
const KLET = [[0, add(KST, { hp: 0.1, LH: [0.2, 0.12, 0.92], RH: [0.2, -0.12, 0.92] })], [0.5, add(KST, { hp: 0.12, LH: [0.2, 0.12, 0.92], RH: [0.2, -0.12, 0.92] })], [1.2, add(KST, { hp: 0.2, LH: [0.48, 0.06, 1.05], RH: [0.48, -0.06, 1.05], cL: 0.5, cR: 0.5 }), 'io'], [1.6, add(KST, { hp: 0.2, LH: [0.48, 0.06, 1.05], RH: [0.48, -0.06, 1.05] })], [2.4, add(KST, { hp: 0.35, LH: [0.3, 0.1, 1.05], RH: [0.3, -0.1, 1.05] }), 'io'], [27.5, add(KST, { hp: 0.35, LH: [0.3, 0.1, 1.05], RH: [0.3, -0.1, 1.05] })], [28.3, add(KST, { hp: 0.0, LH: [0.22, 0.1, 0.95], RH: [0.22, -0.1, 0.95] }), 'io'],
  [64.8, add(KST, { hp: 0.0, LH: [0.22, 0.1, 0.95], RH: [0.22, -0.1, 0.95] })], [65.6, add(KST, { hp: 0.4, LH: [0.3, 0.1, 1.05], RH: [0.3, -0.1, 1.05] }), 'io'], [99, add(KST, { hp: 0.4, LH: [0.3, 0.1, 1.05], RH: [0.3, -0.1, 1.05] })]];
// snow: 2D flakes over every outdoor shot, slow, some big and soft in front
function snow(t, n = 160) { const r = rng(7); g.save(); for (let i = 0; i < n; i++) { const big = r() < 0.12, sp = (big ? 60 : 30) + r() * 30, x = (r() * W + Math.sin(t * 0.7 + i) * 30 + t * 12) % W, y = (r() * H + t * sp) % H, s = big ? 5 + r() * 5 : 1.5 + r() * 2;
  g.globalAlpha = big ? 0.5 : 0.85; g.fillStyle = '#ffffff'; if (big) g.filter = 'blur(2px)'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.filter = 'none'; } g.restore(); }
function outside(t, names = ['town', 'K', 'mira', 'letter']) { const act = t >= ACT.t0 && t < ACT.t1; K_BASE[0][3] = [45.5, flap('kirito', t, 'talk', 'sadK')]; K_BASE[0][5] = [61.0, flap('kirito', t, 'talk', 'sadK')]; K_FACE = act ? actFaceK(t) : K_BASE;
  setLook('town'); show(...names); TOWN.live(t); const KJ = poseK(t, K_SNOW, act ? ACT.K : KLET);
  MIRA.home = [V3(3.5, 30.0, zr(30.0)), Math.PI]; MIRA.keys = [[0, P0({ hp: 0.0, RH: [0.25, -0.1, 1.0], RHc: CURL.pinch, LH: [0.1, 0.2, 0.9] })], [0.9, P0({ hp: 0.05, RH: [0.5, 0.0, 1.05], RHc: CURL.pinch, LH: [0.1, 0.2, 0.9] }), 'io'], [1.7, P0({ hp: 0.05, RH: [0.5, 0.0, 1.05], RHc: CURL.pinch, LH: [0.1, 0.2, 0.9] })], [2.4, P0({ hp: 0.1, LH: [0.1, 0.2, 0.9], RH: [0.1, -0.2, 0.9] }), 'io'], [28.0, P0({ hp: 0.1 })], [28.6, P0({ hp: -0.05, LH: [0.18, 0.12, 1.25], RH: [0.12, -0.18, 0.9], LHc: CURL.relax }), 'io'], [40, P0({ hp: 0.05 })]];
  const mf = speaking('mira', t) ? flap('mira', t, 'o', 'dash') : 'dash'; MIRA.face = [[[0, 'normal, raised, smile'], [3.0, 'normal, sad, smile', 0.6], [28.3, 'normal, sad, ' + mf], [40.0, 'closed, sad, dash', 0.5], [47.3, 'normal, sad, ' + mf]], [9.0, 20.0, 34.1, 52.0, 62.5, 70.1], [[0, 0.1, 0]]];
  if (act) { MIRA.keys = ACT.M; MIRA.face = ACT.MF; MIRA.lips = ACT.lips; } else MIRA.lips = null;
  const MJ = poseP(MIRA, t);
  const lp = t < 2.4 ? MIRA.hands.R.palm.position.clone() : KC.o.glL && KC.o.glR ? KC.o.glL.position.clone().lerp(KC.o.glR.position, 0.5) : KJ.hc.clone().add(V3(0.3, 0, -0.45));
  LETTER.position.copy(lp).add(V3(0, 0, 0.12)); LETTER.up.set(0, 0, 1); LETTER.lookAt(t < 2.4 ? KJ.hc : KJ.hc.clone().add(V3(0, 0, 0.2))); return { KJ, MJ }; }
const oGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.45, tint: 'rgba(140,160,230,0.3)', vig: 0.55 }); snow(curT); };
const flashGrade = s => { baseGrade(s, { bloom: 0.3, vig: 0.65 }); drainColour(0.8, false); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(230,190,140,0.6)'; g.fillRect(0, 0, W, H); g.restore(); FX.vignette(0.6); };
function letterInsert(t, k, flakes) { const s = snapC(); g.save(); g.filter = 'blur(12px) brightness(0.55)'; g.drawImage(s, 0, 0); g.restore();
  const sc = flakes ? 1.75 + k * 0.03 : 1.15 + k * 0.025, tr = flakes ? 3 * Math.sin(curT * 31) : 0; g.save(); g.translate(W / 2 + (flakes ? 120 : 0) + tr, H / 2 + (flakes ? 260 : 60)); g.rotate(flakes ? 0.12 : -0.06); g.scale(sc, sc); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 40; g.drawImage(letterC.image || letterC, -300, -397, 600, 794); g.shadowBlur = 0;
  if (flakes) { const r = rng(3); for (let i = 0; i < 9; i++) { const at = 0.2 + i * 0.33, x = -240 + r() * 480, y = -330 + r() * 560, s = 7 + r() * 5; if (k < at) continue; const m = ss((k - at - 0.5) / 0.8);
    g.fillStyle = `rgba(150,170,200,${0.35 * m})`; g.beginPath(); g.arc(x, y, s * 1.4, 0, 7); g.fill(); g.globalAlpha = 1 - m; g.fillStyle = '#ffffff'; g.strokeStyle = '#7a8aa8'; g.lineWidth = 2; g.beginPath(); for (let a = 0; a < 6; a++) { g.moveTo(x, y); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } g.stroke(); g.beginPath(); g.arc(x, y, s * 0.45, 0, 7); g.fill(); g.globalAlpha = 1; } }
  g.fillStyle = '#f4f0ea'; g.strokeStyle = '#141018'; g.lineWidth = 8; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 300, 250, 70, 120, sx * 0.35, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(sx * 250, 160, 34, 70, sx * -0.4, 0, 7); g.fill(); g.stroke(); }
  g.restore(); snow(curT, 60); }
// 0-1.8 outside the gym, snow starting: she pulls an envelope from her coat and puts it in his hands
shot(0, 1.8, 'a', (k, t) => { const { KJ, MJ } = outside(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.35, -2.7, 0.1)), c.clone().add(V3(0, 0, -0.3)), 26); LETTER.lookAt(cam.position); out3d(); oGrade(1); });
// 1.8-5.2 insert: HALDEN ART ACADEMY, FEE 4,800, PAID. "Four thousand eight hundred. Paid."
shot(1.8, 5.2, 'b', (k, t) => { const { KJ } = outside(t); look(rel(KJ, 1.2, 0.3, 0.0), KJ.hc.clone().add(V3(0, 0, -0.4)), 30); out3d(); oGrade(2); letterInsert(t, k, 0); });
// 5.2-12.4 flashback: Thursdays in the back of the pawn shop, sorting price tags; nine dollars an hour
const BR = {};
function backroom(t) { setLook('cafe'); show('cafe', 'mira', 'watch', 'uncle'); MIRA.home = CAF.bench(-1); MIRA.keys = t2 => { const ph = Math.floor(t2 / 0.6) % 2; return SITP({ hp: 0.4, lean: 0.25, RH: ph ? [0.5, 0.04, 0.86] : [0.44, -0.12, 0.88], RHc: CURL.pinch, LH: [0.42, 0.16, 0.84] }); };
  MIRA.face = [[[0, 'sleepy, sad, down']], [8.0], []]; const MJ = poseP(MIRA, t); const UJ = poseP(UNCLE, t);
  const pR = MIRA.hands.R.palm.position, pL = MIRA.hands.L.palm.position, T0 = pR.clone().lerp(pL, 0.5).add(V3(0, 0, -0.035)); BR.T0 = T0; TAGS.forEach((tg, i) => { tg.position.copy(T0).add(i < 9 ? V3(-0.12 + (i % 3) * 0.08, -0.1 + Math.floor(i / 3) * 0.07, 0) : V3(-0.2 + Math.sin(i * 2.1) * 0.03, 0.02 + Math.cos(i * 1.7) * 0.03, (i - 9) * 0.003)); tg.rotation.set(0, 0, i * 0.5); });
  if (t < 14.6) { WATCH.position.copy(T0).add(V3(0.16, 0.1, 0.004)); WATCH.rotation.set(0, 0, 0.5); } else { WATCH.position.copy(UNCLE.hands.R.palm.position).add(V3(0, 0, 0.05)); WATCH.lookAt(cam.position); }
  return { MJ, UJ }; }
shot(5.2, 8.0, 'c1', (k, t) => { const { MJ } = backroom(t); look(rel(MJ, 1.1, 0.5, -0.05), MJ.hc.clone().lerp(BR.T0, 0.4), 30 + k * 0.5); out3d(); flashGrade(3); caption('THURSDAYS · 6 – 9 PM', t, 5.4, 7.95, { size: 48, y: H - 120 }); });
shot(8.0, 12.4, 'c2', (k, t) => { const { MJ } = backroom(t); const p = BR.T0.clone(); look(MJ.hc.clone().lerp(p, 0.4).add(V3(0.08, 0, 0.1)), p.clone(), 40); out3d(); flashGrade(4); caption('THURSDAYS · 6 – 9 PM · $9 / HOUR', t, 8.05, 12.3, { size: 60, y: 130 }); });
// 12.4-18.8 "This morning, Dax's uncle sold her grandmother's watch. By noon, she had paid your fee." the watch on the table; then in the uncle's fingers, SOLD
shot(12.4, 14.6, 'd1', (k, t) => { const { MJ } = backroom(t); const p = WATCH.position.clone(); look(p.clone().add(V3(0.24, 0.04, 0.2 - k * 0.01)), p.clone(), 40); out3d(); flashGrade(5); });
shot(14.6, 18.8, 'd2', (k, t) => { const { UJ } = backroom(t); const tg = UJ.hc.clone().lerp(UNCLE.hands.R.palm.position, 0.55); look(rel(UJ, 1.3 - k * 0.04, 0.35, -0.2), tg, 30); WATCH.lookAt(cam.position); out3d(); flashGrade(5); FX.titleStamp(t, { t0: 16.6, text: 'SOLD', at: [W * 0.3, H * 0.78], w: 520 }); });
// 18.9-28.3 "Every Thursday she said aunt, and every Thursday the meter caught the lie. Eighty-two. It never said what the lie was for." flashback at the gate
function gateFB(t) { setLook('school'); show('school', 'mira'); SCH.live(t); MIRA.home = [V3(0.15, 7.5, 0), -Math.PI / 2]; MIRA.keys = [[0, P0({ hp: 0.08, hyw: -0.3, RH: [0.05, -0.22, 0.8], LH: [0.25, 0.18, 1.0], LHc: CURL.hold })]];
  MIRA.face = [[[0, 'normal, raised, ' + (t > 19.6 && t < 21.0 ? flap('mira', t + 7, 'o', 'smile') : 'smile')], [23.0, 'normal, level, dash', 0.4]], [22.4, 26.0], [[0, -0.5, 0]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82, 1, popAt(t, [19.0, 24.2])); return MJ; }
shot(18.8, 21.8, 'e1', (k, t) => { const MJ = gateFB(t); look(rel(MJ, 2.6, 0.9, 0.1), MJ.hc.clone().add(V3(0, 0, -0.3)), 28); out3d(); flashGrade(6); caption('"MY AUNT NEEDS ME."', t, 19.0, 21.7, { size: 48, y: H - 120 }); });
shot(21.8, 24.6, 'e2', (k, t) => { const MJ = gateFB(t); look(rel(MJ, 0.75, 0.35, 0.5), MJ.hc.clone().add(V3(0, 0, 0.42)), 42); out3d(); flashGrade(6); });
shot(24.6, 28.0, 'e3', (k, t) => { const MJ = gateFB(t); look(rel(MJ, 1.2 - k * 0.03, -0.3, -0.12), MJ.hc.clone().add(V3(0, 0, -0.08)), 30); out3d(); flashGrade(6); });
// ================================================================ 28.0-48.6: the confession, ACTED (user 2026-12-11: "чтобы я чувствовал живость")
// Every phrase gets its own action, timed to the words; the listener reacts on the word that hits him; real lip-sync from the audio.
//  "You'd never have let me." arms folded, slow head shake; on "let" the hand opens to him, palm up.   (pause) she looks away.
//  "So I lied." head drops, hands find each other, fingers fidget.            Kirito: flinch on "lied" (head back, eyes wide), then down to the letter.
//  "And every time you looked up," chin up, eyes up to where his number would be, a finger points up.   Kirito's eyes flick up: he knows.
//  "I felt like a suspect." she hugs herself, turns a little away, hurt brows.  Kirito: head sinks, guilt.
//  "So yes." eyes closed, breath, chin up, one nod, arms open to her sides.    "Some days I chose myself." palm to her chest, tears come.
//  flashback 40-45.5: tired Mira under 93 rubs her eyes, straightens, then the whole body sighs on "tired of you".
//  "How many Thursdays?" Kirito swallows, eyes on the letter, lifts them to her on "Thursdays".   "Fourteen." she glances down, then holds his eyes; a tear.
const ACT = { t0: 27.6, t1: 49.0 };
const MP = kw => P0(Object.assign({ life: 0 }, kw));
const FOLD = { LH: [0.17, -0.1, 1.17], RH: [0.17, 0.1, 1.13], LHc: CURL.relax, RHc: CURL.relax }, HUG = { LH: [0.07, 0.19, 0.92], RH: [0.0, 0.14, 1.04], LHc: CURL.relax, RHc: CURL.grip }, DOWN = { LH: [0.08, 0.2, 0.88], RH: [0.08, -0.2, 0.88], LHc: CURL.relax, RHc: CURL.relax };
ACT.M = [[0, MP({ hp: 0.12, ...DOWN })], [27.6, MP({ hp: 0.12, ...DOWN })], [28.05, MP({ hp: 0.02, lean: -0.04, ...FOLD }), 'io'],
  [28.5, MP({ hp: 0.0, hyw: -0.14, lean: -0.03, ...FOLD }), 'io'], [28.8, MP({ hp: 0.0, hyw: 0.12, lean: -0.03, ...FOLD }), 'io'], [29.1, MP({ hp: -0.02, hyw: -0.06, ...FOLD }), 'io'],
  [29.35, MP({ hp: -0.06, hyw: 0.0, lean: 0.05, LH: [0.17, -0.08, 1.15], RH: [0.38, -0.14, 1.08], LHc: CURL.relax, RHc: CURL.open }), 'out'], [29.95, MP({ hp: -0.05, lean: 0.05, LH: [0.17, -0.08, 1.15], RH: [0.36, -0.15, 1.06], RHc: CURL.open }), 'io'],
  [30.25, MP({ hp: 0.1, hyw: -0.45, lean: 0.0, ...DOWN }), 'io'], [30.75, MP({ hp: 0.32, hyw: -0.15, lean: 0.12, LH: [0.2, 0.03, 0.95], RH: [0.2, -0.03, 0.96], LHc: CURL.relax, RHc: CURL.relax }), 'io'],
  [31.2, MP({ hp: 0.34, hyw: -0.12, lean: 0.12, LH: [0.21, 0.04, 0.97], RH: [0.2, -0.05, 0.95], LHc: CURL.relax, RHc: CURL.grip }), 'io'], [31.7, MP({ hp: 0.33, hyw: -0.1, lean: 0.12, LH: [0.2, 0.02, 0.95], RH: [0.21, -0.03, 0.97], LHc: CURL.grip, RHc: CURL.relax }), 'io'],
  [32.6, MP({ hp: 0.05, hyw: 0.0, lean: 0.04, LH: [0.2, 0.03, 0.97], RH: [0.2, -0.04, 0.98] }), 'io'], [33.05, MP({ hp: -0.16, lean: 0.0, LH: [0.18, 0.06, 0.97], RH: [0.12, -0.3, 1.55], RHc: CURL.point }), 'out'], [33.55, MP({ hp: -0.12, LH: [0.18, 0.06, 0.97], RH: [0.12, -0.29, 1.52], RHc: CURL.point }), 'io'],
  [34.1, MP({ hp: 0.14, hyw: 0.22, lean: 0.06, ...HUG }), 'io'], [35.0, MP({ hp: 0.18, hyw: 0.26, lean: 0.08, LH: [0.07, 0.19, 0.91], RH: [-0.01, 0.15, 1.03], LHc: CURL.relax, RHc: CURL.grip }), 'io'], [35.75, MP({ hp: 0.2, hyw: 0.2, lean: 0.08, ...HUG }), 'io'],
  [36.2, MP({ hp: -0.12, hyw: 0.0, lean: -0.02, ...HUG }), 'io'], [36.55, MP({ hp: 0.1, lean: 0.0, ...DOWN }), 'io'], [36.8, MP({ hp: -0.03, ...DOWN }), 'io'],
  [37.9, MP({ hp: 0.02, hr: 0.1, lean: 0.03, LH: [0.08, 0.2, 0.88], RH: [0.15, -0.02, 1.1], RHc: CURL.open }), 'io'], [39.1, MP({ hp: 0.06, hr: 0.12, lean: 0.04, LH: [0.08, 0.2, 0.88], RH: [0.15, -0.01, 1.09], RHc: CURL.open }), 'io'], [39.9, MP({ hp: 0.08, hr: 0.1, LH: [0.08, 0.2, 0.88], RH: [0.15, -0.01, 1.09], RHc: CURL.open }), 'io'],
  [45.3, MP({ hp: 0.05, ...DOWN })], [46.7, MP({ hp: 0.12, lean: 0.02, ...DOWN }), 'io'], [47.4, MP({ hp: 0.26, lean: 0.04, ...DOWN }), 'io'], [47.75, MP({ hp: 0.0, lean: -0.03, ...DOWN }), 'io'], [48.6, MP({ hp: 0.04, ...DOWN }), 'io']];
ACT.MF = [[[0, 'normal, sad, dash'], [28.0, 'normal, sad, dash'], [29.2, 'normal, raised, dash', 0.2], [30.2, 'normal, sad, dash', 0.25], [30.55, 'sleepy, sad, dash', 0.2], [32.4, 'normal, sad, dash', 0.25],
  [33.0, 'wide, sad, dash', 0.15], [34.0, 'normal, frown, dash', 0.2], [35.7, 'closed, sad, dash', 0.3], [36.15, 'normal, level, dash', 0.2], [37.6, 'normal, sad, tears', 0.4], [45.3, 'normal, sad, tears']],
  [30.15, 31.95, 33.95, 37.4, 39.8, 45.6, 47.2, 48.4], [[28.0, 0, -0.5], [28.3, 0, 0.05], [30.2, -0.7, 0], [30.55, 0, -0.6], [32.45, 0, 0], [33.05, 0, 0.75], [33.6, 0, 0.05], [34.2, -0.45, -0.2], [35.2, 0, 0.05], [36.2, 0, 0.05], [38.2, 0, -0.25], [38.8, 0, 0.05], [45.6, 0, 0.05], [46.8, 0, -0.5], [47.6, 0, 0.05]]];
// lip-sync from the audio: one track per spoken segment (the clip's slice that plays at that time)
const lipsFor = who => TLC.segs.filter(sg => sg[5] === who && LM_LIPS[sg[1].replace('.mp3', '')]).map(sg => ({ t0: sg[0], fps: 30, mouth: LM_LIPS[sg[1].replace('.mp3', '')].slice(Math.round(sg[2] * 30), Math.round(sg[3] * 30)) }));
ACT.lips = lipsFor('mira'); ACT.klips = lipsFor('kirito');
// Kirito: holds the letter; listens; flinch, guilt, the question
const KP = kw => add(KST, Object.assign({ life: 0, LH: [0.3, 0.1, 1.04], RH: [0.3, -0.1, 1.04], cL: 0.5, cR: 0.5 }, kw)), KLOW = { LH: [0.24, 0.1, 0.95], RH: [0.24, -0.1, 0.95] };
ACT.K = [[0, KP({ hp: 0.35 })], [27.6, KP({ hp: 0.35 })], [28.3, KP({ hp: 0.02, ...KLOW }), 'io'], [29.4, KP({ hp: 0.0, hr: 0.06, ...KLOW }), 'io'], [31.0, KP({ hp: 0.02, hr: 0.04, ...KLOW })],
  [31.15, KP({ hp: -0.12, lean: -0.07, hr: 0.0, LH: [0.22, 0.1, 0.99], RH: [0.22, -0.1, 0.99] }), 'out'], [31.9, KP({ hp: 0.08, lean: -0.02, ...KLOW }), 'io'], [33.1, KP({ hp: 0.0, ...KLOW }), 'io'],
  [33.7, KP({ hp: 0.34, lean: 0.03, LH: [0.2, 0.1, 0.9], RH: [0.2, -0.1, 0.9] }), 'io'], [35.4, KP({ hp: 0.42, lean: 0.05, LH: [0.19, 0.1, 0.88], RH: [0.19, -0.1, 0.88] }), 'io'], [36.35, KP({ hp: 0.04, lean: 0.0, ...KLOW }), 'io'],
  [38.5, KP({ hp: 0.05, ...KLOW })], [38.7, KP({ hp: 0.14, ...KLOW }), 'io'], [39.0, KP({ hp: 0.05, ...KLOW }), 'io'],
  [45.1, KP({ hp: 0.3, LH: [0.26, 0.1, 0.98], RH: [0.26, -0.1, 0.98] })], [45.4, KP({ hp: 0.36, LH: [0.26, 0.1, 0.98], RH: [0.26, -0.1, 0.98] }), 'io'], [46.35, KP({ hp: 0.06, lean: 0.03, ...KLOW }), 'io'],
  [47.4, KP({ hp: 0.06, ...KLOW })], [47.8, KP({ hp: 0.2, lean: 0.04, LH: [0.22, 0.1, 0.92], RH: [0.22, -0.1, 0.92] }), 'io'], [99, KP({ hp: 0.2, LH: [0.22, 0.1, 0.92], RH: [0.22, -0.1, 0.92] })]];
Object.assign(EMO, { kHurt: { lid: 0.3, tilt: -0.55, lidB: 0.06, open: 1.0, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.03, bout: -0.014, arch: 0.004, mouth: 'flat' },
  kFlinch: { lid: 0.02, tilt: -0.2, lidB: 0.02, open: 1.16, pup: 0.68, lx: 0, ly: 0, by: 0.126, bin: 0.02, bout: -0.004, arch: 0.014, mouth: 'line' },
  kGuilt: { lid: 0.52, tilt: -0.6, lidB: 0.08, open: 0.95, pup: 1, lx: 0, ly: -0.5, by: 0.1, bin: 0.032, bout: -0.016, arch: 0.002, mouth: 'down' },
  kAsk: { lid: 0.24, tilt: -0.45, lidB: 0.05, open: 1.0, pup: 1, lx: 0, ly: 0, by: 0.112, bin: 0.028, bout: -0.01, arch: 0.006, mouth: 'flat' } });
for (const [m, km] of [['mm', 'line'], ['eh', 'teeth'], ['ah', 'o'], ['o', 'o'], ['oo', 'o']]) EMO['kAsk_' + m] = Object.assign({}, EMO.kAsk, { mouth: km });
const KF_KEYS = [[0, 'kHurt'], [27.6, 'kHurt'], [28.3, 'kHurt', 0.3], [31.05, 'kFlinch', 0.06], [31.9, 'kHurt', 0.4], [33.6, 'kGuilt', 0.35], [36.3, 'kHurt', 0.3], [45.1, 'kGuilt', 0.3], [45.45, 'kAsk', 0.15], [47.0, 'kAsk', 0.2], [47.5, 'kHurt', 0.4]];
function actFaceK(t) { const keys = KF_KEYS.slice(); const L = ACT.klips.find(l => t >= l.t0 && t < l.t0 + l.mouth.length / 30);
  if (L) keys.push([L.t0, 'kAsk_' + L.mouth[Math.floor((t - L.t0) * 30)], 0]); keys.sort((a, b) => a[0] - b[0]);
  return [keys, [28.25, 31.1, 33.75, 36.25, 38.7, 45.3, 46.45, 47.55], [[27.6, 0, -0.5], [28.3, 0, 0.08], [31.05, 0, 0.15], [33.15, 0, 0.6], [33.55, 0, -0.5], [36.3, 0, 0.08], [45.1, 0, -0.5], [46.3, 0, 0.12], [47.4, 0, 0.05]]]; }
// a hand-held camera: small breathing drift (no shake)
const hh = (t, a = 1) => V3(0.006 * Math.sin(t * 1.3), 0.006 * Math.sin(t * 1.7 + 1), 0.005 * Math.sin(t * 2.1 + 2)).multiplyScalar(a);
const actCam = (pos, tgt, lens, t) => look(pos.add(hh(t)), tgt.add(hh(t + 7, 0.6)), lens);
shot(28.0, 30.37, 'f1', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 0.9, -0.36, -0.06), MJ.hc.clone().add(V3(0, 0, -0.1)), 33 + k * 0.9, t); out3d(); oGrade(7); });
shot(30.37, 30.95, 'f1b', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 0.72, -0.3, -0.04), MJ.hc.clone().add(V3(0, 0, -0.02)), 42, t); out3d(); oGrade(7); });
shot(30.95, 32.32, 'f1c', (k, t) => { const { KJ } = outside(t); actCam(rel(KJ, 0.95, 0.14, -0.04), KJ.hc.clone().add(V3(0, 0, -0.03)), 36, t); out3d(); oGrade(8); });
shot(32.32, 33.95, 'f2a', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 1.05, -0.4, -0.12), MJ.hc.clone().add(V3(0, 0, -0.02)), 32, t); out3d(); oGrade(8); });
shot(33.95, 35.5, 'f2b', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 1.25 - k * 0.06, -0.45, -0.2), MJ.hc.clone().add(V3(0, 0, -0.22)), 32, t); out3d(); oGrade(8); });
shot(35.5, 36.1, 'f2c', (k, t) => { const { KJ } = outside(t); actCam(rel(KJ, 0.95, 0.14, -0.06), KJ.hc.clone().add(V3(0, 0, -0.06)), 36, t); out3d(); oGrade(9); });
shot(36.1, 37.44, 'f3a', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 0.75, -0.32, -0.02), MJ.hc.clone(), 40, t); out3d(); oGrade(9); });
shot(37.44, 40.0, 'f3b', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 1.0 - k * 0.06, -0.38, -0.12), MJ.hc.clone().add(V3(0, 0, -0.12)), 34, t); out3d(); oGrade(9); });
// 40.0-45.5 flashback: tired Mira under her 93 rubs her eyes; the whole body sighs on "tired of you"
function tiredFB(t) { setLook('school'); show('school', 'mira'); SCH.live(t); MIRA.lips = null; MIRA.home = [V3(0.15, 7.5, 0), -Math.PI / 2];
  const RUB = (y, z) => MP({ hp: 0.22, lean: 0.06, LH: [0.06, 0.2, 0.85], RH: [0.27, -0.07 + y, 1.53 + z], RHc: CURL.relax });
  MIRA.keys = [[40.0, MP({ hp: 0.36, lean: 0.1, LH: [0.05, 0.2, 0.85], RH: [0.05, -0.2, 0.85] })], [40.9, MP({ hp: 0.34, lean: 0.1, LH: [0.05, 0.2, 0.85], RH: [0.05, -0.2, 0.85] })], [41.3, RUB(0, 0), 'io'], [41.55, RUB(0.03, 0.015), 'io'], [41.8, RUB(-0.02, -0.01), 'io'], [42.05, RUB(0.03, 0.01), 'io'], [42.3, RUB(0, 0), 'io'],
    [42.75, MP({ hp: 0.06, lean: 0.02, LH: [0.06, 0.2, 0.86], RH: [0.06, -0.2, 0.86] }), 'io'], [43.9, MP({ hp: 0.04, lean: 0.0, LH: [0.06, 0.2, 0.87], RH: [0.06, -0.2, 0.87] })], [44.4, MP({ hp: 0.32, lean: 0.16, LH: [0.04, 0.21, 0.82], RH: [0.04, -0.21, 0.82] }), 'io'], [45.5, MP({ hp: 0.34, lean: 0.17, LH: [0.04, 0.21, 0.82], RH: [0.04, -0.21, 0.82] })]];
  MIRA.face = [[[40.0, 'closed, sad, dash'], [41.0, 'sleepy, sad, dash', 0.3], [42.7, 'sleepy, sad, down', 0.3], [44.3, 'closed, sad, down', 0.25]], [42.6, 43.5], [[42.8, 0.4, -0.1], [43.4, 0, -0.3]]];
  const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 93); return MJ; }
shot(40.0, 42.5, 'g1', (k, t) => { const MJ = tiredFB(t); actCam(rel(MJ, 1.45, 0.4, -0.18), MJ.hc.clone().add(V3(0, 0, 0.05)), 30, t); out3d(); flashGrade(10); });
shot(42.5, 45.5, 'g2', (k, t) => { const MJ = tiredFB(t); actCam(rel(MJ, 1.0 - k * 0.05, 0.32, -0.04), MJ.hc.clone().add(V3(0, 0, 0.14)), 32, t); out3d(); flashGrade(10); });
// 45.5-48.6 "How many Thursdays?" / "Fourteen."
shot(45.5, 47.3, 'h1', (k, t) => { const { KJ } = outside(t); actCam(rel(KJ, 0.95, 0.16, -0.03), KJ.hc.clone().add(V3(0, 0, -0.02)), 36, t); out3d(); oGrade(11); });
shot(47.3, 48.6, 'h2', (k, t) => { const { MJ } = outside(t); actCam(rel(MJ, 0.8, -0.34, -0.02), MJ.hc.clone(), 40, t); out3d(); oGrade(12); });
// 48.6-56.0 "Fourteen Thursdays. Forty-two hours. Three hundred and seventy-eight dollars, and one watch." the numbers roll over the two of them
shot(48.6, 56.0, 'i', (k, t) => { const { KJ, MJ } = outside(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.3, -2.9 + k * 0.1, 0.2)), c.clone().add(V3(0, 0, -0.15)), 26); out3d(); oGrade(13);
  FX.odometer(t, { t0: 48.7, value: 14, suffix: ' Thursdays', at: [W * 0.7, H * 0.18], size: 80, dur: 0.8, hold: 6.5 }); FX.odometer(t, { t0: 50.6, value: 42, suffix: ' hours', at: [W * 0.7, H * 0.33], size: 80, dur: 0.8, hold: 4.6 });
  FX.odometer(t, { t0: 52.4, value: 378, suffix: ' $ + 1 watch', at: [W * 0.7, H * 0.48], size: 80, dur: 1.2, hold: 2.4 }); });
// 56.0-61.0 Dax leans in the gym doorway, spins his keys, shrugs: "She did the math herself. I just knew a buyer."
shot(56.0, 61.0, 'j', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); DAX.face = [[[0, 'normal, level, ' + (speaking('dax', t) ? flap('dax', t, 'o', 'smirk') : 'smirk')]], [58.5], []]; const J = poseP(DAX, t); KEYR.position.copy(DAX.hands.R.palm.position).add(V3(0, 0, -0.03)); KEYR.rotation.set(0.6 * Math.sin(t * 7), 0, 0);
  look(rel(J, 1.5, 0.2, -0.05), J.hc.clone().add(V3(0, 0, -0.15)), 32); out3d(); oGrade(14); });
// 61.0-65.6 Kirito: "I counted every minute. I never once asked."
shot(61.0, 65.6, 'k', (k, t) => { const { KJ } = outside(t); look(rel(KJ, 0.85, 0.36, 0.02), KJ.hc.clone().add(V3(0, 0, 0.02)), 36 + k * 0.6); out3d(); oGrade(15); });
// 65.6-74.4 the letter in his hands, snow landing on it; a flash of the rainy window
shot(65.6, 68.8, 'l1', (k, t) => { const { KJ } = outside(t); look(rel(KJ, 1.2, 0.3, 0.0), KJ.hc.clone().add(V3(0, 0, -0.4)), 30); out3d(); oGrade(16); letterInsert(t, k, 1);
  });
shot(68.8, 74.4, 'l2', (k, t) => { const { KJ } = outside(t); look(rel(KJ, 0.85, -0.36, 0.0), KJ.hc.clone().add(V3(0, 0, -0.42)), 30 + k * 0.6); out3d(); oGrade(17); });
// 74.4-DUR HOLD: the two of them under the door light, snow falling between them
shot(74.4, DUR, 'm', (k, t) => { const { KJ, MJ } = outside(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.5, -3.9, 0.5)), c.clone().add(V3(0, 0, -0.4)), 26); out3d(); oGrade(18); });

console.log('lm10 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
