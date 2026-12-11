// lm11 "How long" (loyalty_meter chunk 11, the ending): Monday; nothing has changed; Bram's zero; the cat at four; the ticks;
// he looks into her eyes, not over her head; she takes his hand; the loading card; he turns to the camera; the final question.
const CHUNK = 11;
//#include scenes/data/lm_tl.js
DUR = LM_TL['11'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

// ================================================================ sets: the town at dawn (billboard, crossing), the kitchen (the cat), the school gate
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('dawn');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
grab('town', () => { const bb = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#1a1030'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb347'; c.font = '900 120px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('STAY ABOVE 70', w / 2, 230);
  c.fillStyle = '#e8e4f0'; c.font = '600 46px "PB Mono", monospace'; c.fillText('Couples counselling · first session free', w / 2, 340); c.strokeStyle = '#ffb347'; c.lineWidth = 12; c.strokeRect(20, 20, w - 40, h - 40); });
  plane(5, 2.5, new THREE.MeshBasicMaterial({ map: bb }), V3(-3.4, 33, zr(33) + 4.0), V3(1, -0.7, 0).normalize()); for (const dx of [-1.6, 1.6]) { const p = cyl(0.06, 2.8, toon('#4a4a52', '#141418', { rim: '#ffffff' }), [-3.4 + dx * 0.57, 33 + dx * 0.82, zr(33) + 1.4], 0.003); scene.add(p); }
  const L = new THREE.PointLight(hex('#ffd8b0'), 14, 8, 1.5); L.position.set(-3.0, 21.5, zr(21.5) + 2.6); scene.add(L); });
const SCH = await loadSet('school', async () => {
//#include sets/school.js
  schoolBuild();
  return { live: schoolLive, grade: schoolGrade };
});

// ================================================================ cast
const CAT = makeCat(); GRP.cat = [CAT]; CAT.position.set(3.45, 2.1, 0.96); CAT.rotation.z = Math.PI;
const TF = []; const tf = (seed, o) => { const ch = person('tf' + seed, 'townsfolk', Object.assign({ seed }, o)); ch.nm = 'tf' + seed; CASTL.push(ch); TF.push(ch); return ch; };
const walkers = [11, 12, 13, 14].map((s, i) => tf(s, { female: i % 2 === 0, home: [V3(i % 2 ? 4.4 : -4.4, 12 + i * 3.4, zr(12 + i * 3.4)), i % 2 ? Math.PI / 2 : -Math.PI / 2], keys: CK.walkKeys(0.2 + i * 0.3, 0, 30, { L: 0.62, T: 0.55, sw: 0.1 }) }));
const crossA = tf(31, { female: true, home: [V3(3.8, 26, zr(26)), Math.PI], keys: t => P0({ hyw: -0.5, lean: 0.05, RH: [0.3, -0.12, 1.15 + 0.06 * Math.sin(t * 5)], RHc: CURL.hold }), face: [[[0, 'normal, frown, shout']], [9.6], []] });
const crossB = tf(32, { female: false, home: [V3(3.9, 26.8, zr(26.8)), Math.PI], keys: t => P0({ hyw: 0.4, RH: [0.3, -0.25, 1.2 + 0.1 * Math.sin(t * 3)], RHc: CURL.open, LH: [0.3, 0.25, 1.15], LHc: CURL.open }), face: [[[0, 'normal, frown, o']], [10.2], []] });
const tickMan = tf(61, { female: false, home: [V3(4.3, 21.5, zr(21.5)), Math.PI + 0.3], keys: t => P0({ hp: -0.25, hyw: 0.2, RH: [0.25, -0.1, 1.05], RHc: CURL.point, LH: [0.05, 0.22, 0.8] }), face: [[[0, 'normal, sad, dash']], [23.5], [[0, 0, 0.6]]] });
const BRAM = person('bram', 'townsfolk', { seed: 61 + 0, female: false, s: 1.12, home: [V3(1.3, 11.0, 0), Math.PI], keys: [[0, P0()]] }); CASTL.push(BRAM);
const GIRL = person('girl', 'townsfolk', { seed: 72, female: true, home: [V3(0.45, 11.1, 0), 0], keys: [[0, P0()]] }); CASTL.push(GIRL);
const MIRA = person('mira', 'lilia14', { home: [V3(0.15, 7.5, 0), -Math.PI / 2], keys: [[0, P0()]] }); CASTL.push(MIRA);
const N = [makeNum(), makeNum(), makeNum(), makeNum()];
const HEAD = ch => CK.rigC(ch, curT).hc.clone();
const tfName = ch => 'tf' + TF.indexOf(ch) >= 0 ? Object.keys(GRP).find(k => GRP[k][0] === ch.all[0]) : null;
function street(t, names) { setLook('town'); show('town', ...names); TOWN.live(t); for (const ch of TF) if (names.includes(ch.nm)) poseP(ch, t); }
const streetGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.2, tint: 'rgba(120,150,210,0.3)', vig: 0.45 }); };
const sGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(130,160,220,0.35)', vig: 0.5 }); };
// snow (as in lm10), soft and slow
function snow(t, n = 120) { const r = rng(7); g.save(); for (let i = 0; i < n; i++) { const big = r() < 0.12, sp = (big ? 50 : 26) + r() * 26, x = (r() * W + Math.sin(t * 0.7 + i) * 30 + t * 10) % W, y = (r() * H + t * sp) % H, s = big ? 5 + r() * 5 : 1.5 + r() * 2;
  g.globalAlpha = big ? 0.45 : 0.8; g.fillStyle = '#ffffff'; if (big) g.filter = 'blur(2px)'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.filter = 'none'; } g.restore(); }
// the tick: a thin ring that pulses out from a point once
function tickRing(t, t0, x = W / 2, y = H * 0.18, a0 = 0.6) { const k = t - t0; if (k < 0 || k > 0.7) return; g.save(); g.globalAlpha = a0 * (1 - k / 0.7); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.beginPath(); g.arc(x, y, 60 + k * 420, 0, 7); g.stroke(); g.restore(); }
const TICKS = [0.9, 4.6, 8.2, 11.9, 15.4, 18.7, 23.0, 40.0, 47.0];

// the gate: Kirito and Mira face each other (as in lm05); he looks into her eyes; she takes his hand
const KG = [V3(0.0, 6.6, 0), Math.PI / 2];
const KGK = [[0, add(KST, { hp: -0.05, hyw: 0.0 })], [37.7, add(KST, { hp: -0.05 })], [38.4, add(KST, { hp: -0.02, LH: [0.42, 0.08, 0.98], LHc: CURL.open }), 'io'], [46.8, add(KST, { hp: -0.02, LH: [0.42, 0.08, 0.98], LHc: CURL.open })],
  [48.0, add(KST, { hp: 0.0, hyw: -1.25, twist: -0.35, LH: [0.3, 0.12, 0.95], LHc: CURL.relax }), 'io'], [99, add(KST, { hp: 0.0, hyw: -1.25, twist: -0.35, LH: [0.3, 0.12, 0.95], LHc: CURL.relax })]];
K_FACE = [[[0, 'calm'], [26.1, 'soft', 0.5], [33.3, 'soft'], [46.8, 'calm', 0.6]], [3.0, 13.4, 20.1, 25.2, 30.8, 36.5, 44.1, 49.9], [[0, 0.2, 0.0], [26.1, 0.0, 0.05], [46.8, 0.0, 0.0]]];
function gate(t, names = ['school', 'K', 'mira']) { setLook('school'); show(...names); SCH.live(t); const KJ = poseK(t, KG, KGK);
  MIRA.keys = [[0, P0({ hp: 0.1, hyw: -0.6 })], [26.2, P0({ hp: 0.1, hyw: -0.6 })], [26.9, P0({ hp: -0.05, hyw: 0.0 }), 'io'], [37.7, P0({ hp: -0.05 })], [38.4, P0({ hp: -0.05, RH: [0.5, -0.06, 1.02], RHc: CURL.relax }), 'io'], [99, P0({ hp: -0.05, RH: [0.5, -0.06, 1.02], RHc: CURL.relax })]];
  const mf = speaking('mira', t) ? flap('mira', t, 'o', 'smile') : 'smile';
  MIRA.face = [[[0, 'normal, level, dash'], [26.9, 'normal, raised, dash', 0.3], [31.6, 'normal, raised, ' + mf], [33.2, 'normal, level, smile', 0.6]], [29.0, 35.4, 41.0, 45.2], [[0, -0.5, 0], [26.9, 0, 0.05]]];
  const MJ = poseP(MIRA, t); return { KJ, MJ }; }

// ================================================================ shots (times from LM_TL['11'])
// 0-3.25 "Monday. Nothing has changed." the street at dawn, people walking under their numbers
shot(0, 3.25, 'a', (k, t) => { street(t, ['tf11', 'tf12', 'tf13', 'tf14']); [88, 73, 91, 64].forEach((v, i) => numAt(N[i], HEAD(walkers[i]), v));
  look(V3(-1.6, 8.0 + k * 0.4, zr(8) + 1.7), V3(0.6, 20, zr(20) + 1.2), 32); out3d(); streetGrade(1); tickRing(t, TICKS[0], W * 0.55, H * 0.2); });
// 3.25-6.15 "The numbers still hang over every head." close pan along heads and numbers
shot(3.25, 6.15, 'b', (k, t) => { street(t, ['tf11', 'tf12', 'tf13', 'tf14']); [88, 73, 91, 64].forEach((v, i) => numAt(N[i], HEAD(walkers[i]), v)); const h = HEAD(walkers[1]);
  look(h.clone().add(V3(-1.7, 2.6 - k * 0.3, 0.15)), h.clone().add(V3(0, 0, 0.2)), 32); out3d(); streetGrade(2); tickRing(t, TICKS[1], W * 0.4, H * 0.2); });
// 6.15-8.8 "The billboard still says seventy." the billboard over a crossing
shot(6.15, 8.8, 'c', (k, t) => { street(t, ['tf31', 'tf32']); numAt(N[0], HEAD(crossA), 69); numAt(N[1], null, null); look(V3(1.6 - k * 0.1, 24.0, zr(24) + 2.0), V3(-3.6, 33.2, zr(33.2) + 3.6), 26); out3d(); streetGrade(3); tickRing(t, TICKS[2], W * 0.7, H * 0.2); });
// 8.8-11.1 "A bank still says no." the couple at the crossing argue over her 69; his phone: DENIED
shot(8.8, 11.1, 'd', (k, t) => { street(t, ['tf31', 'tf32']); const a = HEAD(crossA), b = HEAD(crossB); numAt(N[0], a, 69, 1, popAt(t, [9.0])); const c = a.clone().lerp(b, 0.5);
  look(c.clone().add(V3(-1.9, -0.6, -0.1)), c.clone().add(V3(0, 0, 0.1)), 30); out3d(); streetGrade(4);
  const pa = crossB.hands.R.palm.position.clone().project(cam), px = (pa.x + 1) / 2 * W, py = (1 - pa.y) / 2 * H; if (t > 9.6) { const pz = 1 + 0.3 * Math.exp(-(t - 9.6) * 9); g.save(); void px; void py; g.translate(W / 2, H * 0.68); g.rotate(-0.08); g.scale(1.7 * pz, 1.7 * pz);
    g.strokeStyle = '#ff3b4a'; g.lineWidth = 8; g.strokeRect(-160, -46, 320, 92); g.fillStyle = '#ff3b4a'; g.font = '900 58px "PB Big", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DENIED', 0, 4); g.restore(); } });
// 11.1-14.9 Bram tells a joke to a girl at the school gate; she laughs out loud; over her: 0. "Zero. Real laugh, though."
function bramScene(t) { setLook('school'); show('school', 'bram', 'girl'); SCH.live(t);
  BRAM.keys = t2 => P0({ hp: speaking('bram', t2) ? 0.0 : 0.06, hyw: speaking('bram', t2) ? 0.9 : 0.0, RH: [0.3, -0.18, 1.12 + (t2 < 12 ? 0.1 * Math.sin(t2 * 9) : 0)], RHc: CURL.open, LH: [0.05, 0.22, 0.8] });
  BRAM.face = [[[0, 'happy, level, ' + (speaking('bram', t) ? flap('bram', t, 'o', 'smile') : 'smile')]], [13.0], [[0, -0.6, 0], [12.1, 0.8, 0]]];
  GIRL.keys = t2 => P0({ hp: t2 > 11.4 ? -0.18 + 0.06 * Math.sin(t2 * 16) : 0.05, lean: t2 > 11.4 ? -0.08 : 0, LH: t2 > 11.4 ? [0.2, 0.1, 1.08] : [0.05, 0.22, 0.8], LHc: CURL.relax });
  GIRL.face = [[[0, 'normal, raised, smile'], [11.4, 'closed, raised, o', 0.1]], [], []];
  const BJ = poseP(BRAM, t), GJ = poseP(GIRL, t); numAt(N[0], GJ.hc.clone(), 0, 1, popAt(t, [11.5])); return { BJ, GJ }; }
shot(11.1, 13.3, 'e1', (k, t) => { const { BJ, GJ } = bramScene(t); const c = BJ.hc.clone().lerp(GJ.hc, 0.5); void c; look(BJ.hc.clone().add(V3(-0.1, -0.6, -0.02)), GJ.hc.clone().add(V3(0, 0, 0.18)), 32); out3d(); sGrade(5); tickRing(t, TICKS[3], W * 0.36, H * 0.16); });
shot(13.3, 14.9, 'e2', (k, t) => { const { BJ } = bramScene(t); look(rel(BJ, 1.0, 0.55, -0.02), BJ.hc.clone().add(V3(0, 0, 0.02)), 36); out3d(); sGrade(6); });
// 14.9-17.37 "The cat is still four." the kitchen window, the cat on the sill, 4
shot(14.9, 17.37, 'f', (k, t) => { setLook('home'); show('home', 'cat'); HOMES.live(t); CAT.userData.pose(t); numAt(N[0], CAT.localToWorld(V3(0.1, 0, 0.35)), 4, 1, 1, 0.22);
  const ch = CAT.localToWorld(V3(0.1, 0, 0.35)); look(ch.clone().add(V3(-0.9 + k * 0.08, -0.55 + k * 0.04, 0.05)), ch.clone().add(V3(0, 0, 0.1)), 32 + k * 1.5); out3d(); HOMES.grade(7); baseGrade(7, { bloom: 0.2, tint: 'rgba(120,150,210,0.3)', vig: 0.45 }); tickRing(t, TICKS[4], W * 0.6, H * 0.15); });
// 17.37-21.6 "You still hear the tick. Every sixty seconds." Kirito at the gate; the tick goes off over his head; he does not look up
shot(17.37, 21.6, 'g', (k, t) => { const { KJ } = gate(t); look(rel(KJ, 0.75, -0.5, -0.03), KJ.hc.clone().add(V3(0, 0, 0.12)), 30 + k * 0.6); out3d(); sGrade(8); const q = KJ.hc.clone().project(cam); g.save(); g.lineWidth = 3; tickRing(t, TICKS[5], (q.x + 1) / 2 * W, (1 - q.y) / 2 * H, 0.9); tickRing(t, TICKS[5] + 0.12, (q.x + 1) / 2 * W, (1 - q.y) / 2 * H, 0.5); g.restore(); });
// 21.6-26.1 "Somewhere in this town, someone is counting ticks outside a window." a man under a lit window, counting on his fingers; tally marks on the frosted glass
shot(21.6, 26.1, 'h', (k, t) => { street(t, ['tf61']); const J = CK.rigC(tickMan, t); look(J.hc.clone().add(V3(-1.0, -0.8, -0.15)), J.hc.clone().add(V3(0.25, 0.15, 0.05)), 30 + k * 0.4); out3d(); streetGrade(9);
  const w = J.hc.clone().add(V3(0.35, 0.4, 0.3)).project(cam), x = (w.x + 1) / 2 * W, y = (1 - w.y) / 2 * H; g.save(); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.lineCap = 'round'; const n = 7 + Math.floor((t - 21.6) / 1.5);
  for (let i = 0; i < n; i++) { const gx = x - 120 + (i % 5) * 26 + Math.floor(i / 5) * 160, gy = y; if (i % 5 === 4) { g.beginPath(); g.moveTo(gx - 112, gy + 40); g.lineTo(gx + 8, gy - 30); g.stroke(); } else { g.beginPath(); g.moveTo(gx, gy - 40); g.lineTo(gx, gy + 40); g.stroke(); } }
  g.restore(); tickRing(t, TICKS[6], x, y - 120); });
// 26.1-31.6 "For the first time in three months, you look into her eyes. Not over her head." two faces, close; her number cut off by the top of the frame
shot(26.1, 29.8, 'i1', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.0, 1.15, -0.06)), c.clone().add(V3(0, 0, -0.06)), 32 + k * 0.8); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(10); });
shot(29.8, 31.6, 'i2', (k, t) => { const { KJ, MJ } = gate(t); look(rel(KJ, -0.55, -0.45, 0.06), MJ.hc.clone().add(V3(0, 0, -0.04)), 40); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(11); });
// 31.6-33.27 Mira: "What are you looking at?"
shot(31.6, 33.27, 'j', (k, t) => { const { MJ } = gate(t); look(rel(MJ, 0.85, 0.22, -0.04), MJ.hc.clone().add(V3(0, 0, -0.02)), 40); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(12); });
// 33.27-37.7 "You do not know what her number says right now. You do not look." his eyes on hers; he does not answer
shot(33.27, 37.7, 'k', (k, t) => { const { KJ, MJ } = gate(t); void MJ; look(rel(KJ, 0.6, -0.42, -0.02), KJ.hc.clone().add(V3(0, 0, -0.02)), 36 + k * 0.6); out3d(); sGrade(13); });
// 37.7-41.9 "She takes your hand. Somewhere above you, a tick. You do not count it." the hands; the tick above the frame
shot(37.7, 40.0, 'l1', (k, t) => { const { KJ, MJ } = gate(t); const hp = MIRA.hands.R.palm.position.clone().lerp(KC.o.glL ? KC.o.glL.position : KJ.hc, 0.5); look(hp.clone().add(ap(KJ.Y, 0.05, 0.55, 0.3)), hp.clone(), 36); out3d(); sGrade(14); tickRing(t, TICKS[7], W * 0.5, -40, 0.7); });
shot(40.0, 44.8, 'l2', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.0, 1.05 + k * 0.03, -0.04)), c.clone().add(V3(0, 0, -0.08)), 32); out3d(); sGrade(15); });
// 44.8-46.8 CARD: "YOUR LOYALTY TO THIS CHANNEL: STILL LOADING"
shot(44.8, 46.8, 'card', (k, t) => { g.fillStyle = '#0a0614'; g.fillRect(0, 0, W, H); FX.vignette(0.6);
  g.save(); g.translate(W / 2, H * 0.5); g.scale(1.7, 1.7); g.globalAlpha = ss(k / 0.2); g.fillStyle = 'rgba(20,12,36,0.9)'; g.beginPath(); g.roundRect(-380, -90, 760, 180, 90); g.fill(); g.strokeStyle = '#b98aff'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(-260, 0, 46, t * 6, t * 6 + 4.2); g.stroke(); g.fillStyle = '#ffffff'; g.font = '800 60px "PB Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('still loading' + '.'.repeat(1 + Math.floor(t * 2) % 3), -180, 4); g.restore();
  caption('YOUR LOYALTY TO THIS CHANNEL', t, 44.85, 46.75, { size: 64, y: H * 0.2 }); });
// 46.8-DUR he turns from Mira and looks straight into the camera; a faint white glow of a number above the frame. "If this meter existed tomorrow... how long until you looked?"
shot(46.8, DUR, 'n', (k, t) => { const { KJ } = gate(t); const cp = KJ.hc.clone().add(ap(KJ.Y, 0.12, -1.0, -0.02)); look(cp.clone().lerp(KJ.hc, ss(k / 4.5) * 0.25), KJ.hc.clone().add(V3(0, 0, 0.07)), 36); out3d(); sGrade(16);
  const gl0 = g.createRadialGradient(W / 2, -60, 10, W / 2, -60, 420); gl0.addColorStop(0, `rgba(255,255,255,${0.6 + 0.1 * Math.sin(t * 3)})`); gl0.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl0; g.fillRect(0, 0, W, 420);
  tickRing(t, TICKS[8], W / 2, -60, 0.6); if (t > DUR - 0.9) { g.save(); g.globalAlpha = ss((t - (DUR - 0.9)) / 0.8); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); } });

console.log('lm11 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
