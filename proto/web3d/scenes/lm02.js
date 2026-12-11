// lm02 "The rule" (loyalty_meter chunk 2). Shots follow script.md chunk 2; times from post/timeline.json (LM_TL['2']).
const CHUNK = 2;
//#include scenes/data/lm_tl.js
DUR = LM_TL['2'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

// ================================================================ sets: the kitchen (morning, cold), the town street (dawn, no volcano)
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
grab('town', () => { const L = new THREE.PointLight(hex('#ffd8b0'), 14, 8, 1.5); L.position.set(-3.0, 21.5, zr(21.5) + 2.6); scene.add(L); const L2 = new THREE.PointLight(hex('#c8d8ff'), 10, 6, 1.5); L2.position.set(3.2, 19.2, zr(19.2) + 2.4); scene.add(L2); });
// the billboard on a house front, and the letter on the fridge
grab('town', () => { const bb = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#1a1030'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb347'; c.font = '900 120px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('STAY ABOVE 70', w / 2, 230);
  c.fillStyle = '#e8e4f0'; c.font = '600 46px "PB Mono", monospace'; c.fillText('Couples counselling · first session free', w / 2, 340); c.strokeStyle = '#ffb347'; c.lineWidth = 12; c.strokeRect(20, 20, w - 40, h - 40); });
  plane(5, 2.5, new THREE.MeshBasicMaterial({ map: bb }), V3(-4.7, 33, zr(33) + 4.0), V3(1, -0.7, 0).normalize()); for (const dx of [-1.6, 1.6]) { const p = cyl(0.06, 2.8, toon('#4a4a52', '#141418', { rim: '#ffffff' }), [-4.7 + dx * 0.57, 33 + dx * 0.82, zr(33) + 1.4], 0.003); scene.add(p); } });
const letterC = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8a040'; c.beginPath(); c.arc(w / 2, 90, 46, 0, 7); c.fill(); c.fillStyle = '#5a3a10'; c.font = '900 40px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('HALDEN', w / 2, 102);
  c.fillStyle = '#2a2a2a'; c.font = '800 44px "PB Big", sans-serif'; c.fillText('ART ACADEMY', w / 2, 190); c.font = '600 30px "PB Mono", monospace'; c.fillText('Dear Kirito,', w / 2, 270); c.fillText('you are ACCEPTED', w / 2, 320);
  c.fillStyle = '#888'; for (let i = 0; i < 6; i++) c.fillRect(70, 370 + i * 30, w - 140 - (i % 3) * 40, 8);
  c.save(); c.translate(w / 2, 560); c.rotate(-0.18); c.strokeStyle = '#d0202a'; c.lineWidth = 10; c.strokeRect(-200, -55, 400, 110); c.fillStyle = '#d0202a'; c.font = '900 44px "PB Big", sans-serif'; c.fillText('FEE UNPAID', 0, -6); c.font = '900 48px "PB Mono", monospace'; c.fillText('4,800', 0, 42); c.restore(); });
grab('home', () => { const L = plane(0.3, 0.4, toon('#ffffff', '#b0a898', { map: letterC, rimAmt: 0 }), V3(3.3, 1.325, 1.32), V3(0, 1, 0)); L.rotation.z += 0.04;
  const mag = cyl(0.025, 0.012, toon('#d0202a', '#5a0808'), [3.3, 1.33, 1.5], 0.002); mag.rotation.x = Math.PI / 2; scene.add(mag); });
// the textbook page (insert on the kitchen table)
const bookC = texCanvas(1024, 720, (c, w, h) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8e0cc'; c.fillRect(w / 2 - 6, 0, 12, h);
  c.fillStyle = '#2a2a2a'; c.font = '800 40px "PB Big", sans-serif'; c.fillText('4.2  The Loyalty Index', 50, 80); c.font = '500 22px "PB Mono", monospace'; for (let i = 0; i < 12; i++) c.fillText('— — — — — — — — — — — —'.slice(0, 18 + (i % 4) * 4), 50, 140 + i * 34);
  c.strokeStyle = '#2a2a2a'; c.lineWidth = 4; c.beginPath(); c.arc(760, 360, 90, 0, 7); c.stroke(); c.beginPath(); c.moveTo(760, 450); c.lineTo(760, 600); c.stroke();
  c.fillStyle = '#ffb347'; c.beginPath(); c.roundRect(700, 170, 120, 56, 28); c.fill(); c.fillStyle = '#1a1030'; c.font = '800 36px "PB Mono", monospace'; c.textAlign = 'center'; c.fillText('71', 760, 210);
  c.fillStyle = '#2a2a2a'; c.font = '600 24px "PB Mono", monospace'; c.fillText('p(chooses you)', 760, 650); });
grab('home', () => { const B = plane(0.5, 0.35, toon('#ffffff', '#b8b0a0', { map: bookC, rimAmt: 0 }), V3(1.95, 1.5, 0.81), V3(0, 0, 1), V3(0, 1, 0)); void B; });

// ================================================================ cast
const CAT = makeCat(); GRP.cat = [CAT]; CAT.position.set(3.45, 2.1, 0.96); CAT.rotation.z = Math.PI;
const MOM = person('mom', 'mother', { home: [V3(2.25, 2.62, 0), Math.PI / 2], keys: [[0, P0({ lean: 0.1, hp: 0.18, RH: [0.34, -0.12, 1.12], LH: [0.32, 0.12, 1.05], RHc: CURL.grip, LHc: CURL.relax })]], face: [[[0, 'normal, level, smile']], [3, 11, 19, 27, 36], []] }); CASTL.push(MOM);
// townsfolk: walkers (private), a couple holding hands (public numbers), the crossing couple, the moving-out couple, two gossips
const TF = [];
const tf = (seed, o) => { const ch = person('tf' + seed, 'townsfolk', Object.assign({ seed }, o)); CASTL.push(ch); TF.push(ch); return ch; };
const walkers = [11, 12, 13, 14, 15].map((s, i) => tf(s, { home: [V3(i % 2 ? 4.4 : -4.4, 6 + i * 3.2, zr(6 + i * 3.2)), i % 2 ? Math.PI / 2 : -Math.PI / 2], keys: CK.walkKeys(3.5 + i * 0.4, 0, 40, { L: 0.62, T: 0.55, sw: 0.1 }) }));
const cplA = tf(21, { female: true, home: [V3(-4.0, 34, zr(34)), -Math.PI / 2], keys: CK.walkKeys(7.4, 0, 40, { L: 0.6, T: 0.6, sw: 0.1, base: P0({ RH: [0.06, -0.3, 0.8] }) }) });
const cplB = tf(22, { female: false, home: [V3(-4.6, 34, zr(34)), -Math.PI / 2], keys: CK.walkKeys(7.4, 0, 40, { L: 0.6, T: 0.6, sw: 0.1, base: P0({ LH: [0.06, 0.3, 0.8] }) }) });
const crossA = tf(31, { female: true, home: [V3(3.8, 26, zr(26)), Math.PI], keys: [[0, P0({ hyw: -0.3 })]] });
const crossB = tf(32, { female: false, home: [V3(3.9, 26.8, zr(26.8)), Math.PI], keys: [[0, P0({ hyw: 0.3, RH: [0.25, -0.1, 1.1], RHc: CURL.hold })]] });
const box1 = new THREE.Group(); scene.add(box1); GRP.boxes = [box1]; { const bx = M(new THREE.BoxGeometry(0.5, 0.4, 0.38), toon('#c8a070', '#6a4a24', { rim: '#ffe0b0' }), 0.006); box1.add(bx); }
const box2 = box1.clone(); scene.add(box2); GRP.boxes.push(box2);
const moveA = tf(41, { female: true, home: [V3(-4.2, 21.6, zr(21.6)), 0], keys: [[0, P0({ lean: 0.12, LH: [0.32, 0.22, 1.02], RH: [0.32, -0.22, 1.02], LHc: CURL.grip, RHc: CURL.grip })]] });
const moveB = tf(42, { female: false, home: [V3(-4.0, 25.8, zr(25.8)), Math.PI + 0.2], keys: [[0, P0({ lean: 0.12, LH: [0.32, 0.22, 1.02], RH: [0.32, -0.22, 1.02], LHc: CURL.grip, RHc: CURL.grip })]] });
const gossA = tf(51, { female: true, home: [V3(4.6, 19, zr(19)), Math.PI + 0.6], keys: [[0, P0({ lean: 0.1, hyw: 0.5, RH: [0.3, -0.05, 1.42], RHc: CURL.cup, RHr: 1.2 })]] });
const gossB = tf(52, { female: true, home: [V3(4.7, 18.4, zr(18.4)), Math.PI / 2 + 0.3], keys: [[0, P0({ lean: 0.12, hyw: 0.2, hp: 0.05 })], [52.4, P0({ lean: 0.12, hyw: 0.2 })], [52.9, P0({ lean: 0.1, hyw: -0.9 }), 'io']] });
const N = [makeNum(), makeNum(), makeNum()];
const HEAD = ch => CK.rigC(ch, curT).hc.clone();
const KITCH = () => { setLook('home'); };
const STREET = () => { setLook('town'); };
const kitchenGrade = (s, steam = true) => { if (steam) HOMES.overlay(curT); HOMES.grade(s); baseGrade(s, { bloom: 0.15, tint: 'rgba(90,130,200,0.35)', vig: 0.45 }); };
const streetGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.2, vig: 0.4 }); };
// the kitchen: Kirito at the table, mum at the stove pouring tea
const K_TABLE = [V3(1.95, 1.22, 0), Math.PI / 2];
K_FACE = [[[0, 'calm']], [3.1, 9.8, 17.2, 26.4, 38.2, 61.5], [[0, 0.3, 0.1], [33, 0.6, 0.35], [40.5, 0.7, 0.1]]];
const KK = [[0, add(KSIT, { hp: 0.1, RH: [0.38, -0.12, 0.85], LH: [0.34, 0.16, 0.82] })], [80, add(KSIT, { hp: 0.1, RH: [0.38, -0.12, 0.85], LH: [0.34, 0.16, 0.82] })]];
function kitchen(t, withK = true) { KITCH(); show('home', 'mom', 'cat', ...(withK ? ['K'] : [])); HOMES.live(t); CAT.userData.pose(t, t > 40.0 && t < 44 ? -0.5 : null);
  poseP(MOM, t); if (withK) poseK(t, K_TABLE, KK); }
function street(t, names) { STREET(); show('town', ...names); TOWN.live(t); for (const ch of TF) if (names.includes(tfName(ch))) poseP(ch, t); }
const tfName = ch => Object.keys(GRP).find(k => GRP[k].includes(ch.all[0]));

// ================================================================ shots (cuts on the narrator's phrases)
// 0.3-4.6 "The numbers came seven years ago." cold kitchen, mum pours tea, a white 100 over her head
shot(0, 4.6, 'a', (k, t) => { kitchen(t, false); numAt(N[0], HEAD(MOM), 100, ss((t - 0.8) / 0.2), popAt(t, [0.8]));
  look(V3(1.25 + k * 0.03, 1.25, 1.62), V3(2.45, 2.9, 1.35), 24); out3d(); kitchenGrade(1); });
// 4.6-8.4 "Everyone has one. Strangers' numbers are private." the street at dawn: people walk past, no numbers
shot(4.6, 8.4, 'b1', (k, t) => { street(t, walkers.map(tfName));
  look(V3(1.2, 2 + k * 0.4, zr(2) + 1.7), V3(-0.8, 22, zr(22) + 1.3), 22); out3d(); streetGrade(2); });
// 8.4-12.4 "Register as a couple, and your two numbers are public." a couple walks toward us hand in hand: two numbers over them
shot(8.4, 12.4, 'b2', (k, t) => { street(t, [tfName(cplA), tfName(cplB), ...walkers.slice(0, 2).map(tfName)]);
  numAt(N[0], HEAD(cplA), 92, ss((t - 9.6) / 0.2), popAt(t, [9.6])); numAt(N[1], HEAD(cplB), 88, ss((t - 9.7) / 0.2), popAt(t, [9.7]));
  const c = HEAD(cplA).lerp(HEAD(cplB), 0.5); look(c.clone().add(V3(1.6, -4.2, -0.1)), c.clone().add(V3(0, 0, 0.1)), 32); out3d(); streetGrade(3); });
// 12.4-14.3 "It does not measure love." the couple close: she laughs at him; over them 92, 88
shot(12.4, 14.3, 'c', (k, t) => { street(t, [tfName(cplA), tfName(cplB)]); numAt(N[0], HEAD(cplA), 92); numAt(N[1], HEAD(cplB), 88);
  const c = HEAD(cplA).lerp(HEAD(cplB), 0.5); look(c.clone().add(V3(1.6, -1.9, -0.05)), c.clone().add(V3(0, 0, 0.12)), 30); out3d(); streetGrade(4); });
// 14.3-20.3 "It measures one thing. The chance that, this second, this person would choose you." kitchen, mum turns to Kirito with the tea
const MOM_TEA = [[0, P0({ lean: 0.1, hp: 0.18, RH: [0.34, -0.12, 1.12], LH: [0.32, 0.12, 1.05], RHc: CURL.grip })], [15.0, P0({ lean: 0.1, hp: 0.18, RH: [0.34, -0.12, 1.12], LH: [0.32, 0.12, 1.05], RHc: CURL.grip })],
  [16.0, P0({ lean: 0.14, hp: 0.08, RH: [0.5, -0.05, 0.95], LH: [0.2, 0.18, 0.9], RHc: CURL.grip, hyw: 0 }), 'io'], [80, P0({ lean: 0.14, hp: 0.08, RH: [0.5, -0.05, 0.95], LH: [0.2, 0.18, 0.9], RHc: CURL.grip })]];
shot(14.3, 20.3, 'd1', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; poseP(MOM, t); numAt(N[0], HEAD(MOM), 100); numAt(N[1], kHead(t), null);
  look(V3(1.0, 0.55, 1.55), V3(1.95, 2.0, 1.45), 21 + k * 0.6); out3d(); kitchenGrade(5, false); });
// 20.3-23.9 "Over anyone else. Over themselves." close on mum's 100, her eyes on him
shot(20.3, 23.9, 'd2', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); numAt(N[0], J.hc.clone(), 100);
  look(J.hc.clone().add(V3(0.5, -1.2, -0.1)), J.hc.clone().add(V3(0, 0, 0.26)), 34); out3d(); kitchenGrade(6, false); });
// 23.9-28.5 the textbook insert + caption "LOYALTY INDEX ..." ; "It updates once a minute. And you hear it."
shot(23.9, 28.5, 'e', (k, t) => { kitchen(t, false); look(V3(1.95, 1.18, 1.35), V3(1.95, 1.5, 0.81), 34 - k * 0.8); out3d(); kitchenGrade(7);
  caption('LOYALTY INDEX: PROBABILITY OF CHOOSING YOU', t, 24.0, 28.4, { size: 40, y: H - 210 }); caption('UPDATES EVERY 60 SECONDS', t, 25.2, 28.4, { size: 40, y: H - 110 }); });
// 28.5-30.3 "Unless something big happens." over his shoulder: his phone lights up with a text from "Jess"
function crossing(t) { street(t, [tfName(crossA), tfName(crossB)]); crossA.face = [[[0, 'normal, level, dash'], [29.9, 'normal, frown, dash', 0.15], [30.4, 'wide, sad, o', 0.08]], [], [[29.6, 0.7, -0.4]]];
  crossA.keys = [[0, P0({ hyw: -0.3 })], [29.6, P0({ hyw: -0.75, hp: 0.25 }), 'io']]; const JA = poseP(crossA, t), JB = poseP(crossB, t); const pa = crossB.hands.R.palm.position.clone();
  phoneAt(pa.clone().add(V3(0, 0, 0.07)), JB.hc.clone()); phoneScreen('chat', t, { title: 'Jess', msgs: [['miss you already ♥', false, 29.2]] }); return { JA, JB }; }
shot(28.5, 30.3, 'f1', (k, t) => { const { JA, JB } = crossing(t); numAt(N[0], JA.hc.clone(), 92); numAt(N[1], JB.hc.clone(), 88);
  look(JB.hc.clone().add(V3(0.15, 0.35, 0.12)), PHONE.position.clone(), 40); out3d(); streetGrade(8); });
// 30.3-32.5 "Then it does not wait." her face: she saw it; 92 -> 52 at once, a jolt
shot(30.3, 32.5, 'f2', (k, t) => { const { JA } = crossing(t); numAt(N[0], JA.hc.clone(), t > 30.45 ? 52 : 92, 1, popAt(t, [30.45]) * 1.0);
  look(JA.hc.clone().add(V3(-1.3, -0.25, -0.05)), JA.hc.clone().add(V3(0, 0, 0.2)), 34); out3d(); streetGrade(9); shakeAt(t, 30.45, 14); });
// 32.5-36.3 "Tick. Your mother is a hundred." the 100 dims for two frames on the tick and comes back
shot(32.5, 36.3, 'g1', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); const blink = t > 32.6 && t < 32.8 ? 0.15 : 1;
  numAt(N[0], J.hc.clone(), 100, blink, popAt(t, [32.8])); look(J.hc.clone().add(V3(0.45, -1.2, 0.02)), J.hc.clone().add(V3(0, 0, 0.26)), 34 + k * 1.2); out3d(); kitchenGrade(9, false); });
// 36.3-40.1 "She has been a hundred for seven years. Since the first day." mother and son at the table, her 100 steady
shot(36.3, 40.1, 'g2', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); numAt(N[0], J.hc.clone(), 100);
  look(V3(3.0 - k * 0.05, 1.3, 1.6), V3(1.95, 1.85, 1.35), 24); out3d(); kitchenGrade(10, false); });
// 40.1-45.0 "The cat is three." the grey cat on the sill turns its head; a 3 over it; it looks away
shot(40.1, 45.0, 'h', (k, t) => { kitchen(t, false); const h = CAT.localToWorld(V3(0.1, 0, 0.35)); numAt(N[0], h, 3, ss((t - 40.4) / 0.15), popAt(t, [40.4]), 0.22);
  look(h.clone().add(V3(-0.9 + k * 0.08, -0.55 + k * 0.04, 0.05)), h.clone().add(V3(0, 0, 0.1)), 32 + k * 1.5); out3d(); kitchenGrade(10); });
// 45.0-50.0 "Above seventy, you are fine. Below seventy, you are the red zone." a couple waits under the STAY ABOVE 70 billboard: 88 / 71
const bbA = tf(33, { female: true, home: [V3(-3.7, 31.2, zr(31.2)), 0.2], keys: [[0, P0({ hyw: 0.3 })]] }), bbB = tf(34, { female: false, home: [V3(-3.9, 30.4, zr(30.4)), 0.2], keys: [[0, P0({ hyw: -0.2 })]] });
shot(45.0, 50.0, 'i1', (k, t) => { street(t, [tfName(bbA), tfName(bbB)]); numAt(N[0], HEAD(bbA), 88); numAt(N[1], HEAD(bbB), 71);
  look(V3(1.2 - k * 0.1, 25.4, zr(25.4) + 2.1), V3(-4.9, 32.6, zr(32.6) + 2.9), 24); out3d(); streetGrade(11); });
// 50.0-54.5 "Red zone couples pay for everything alone. And people talk." two neighbours whisper and look
shot(50.0, 54.5, 'i2', (k, t) => { street(t, [tfName(gossA), tfName(gossB)]); const c = HEAD(gossA).lerp(HEAD(gossB), 0.5);
  look(c.clone().add(V3(-1.7 + k * 0.12, -0.5, -0.15)), c.clone().add(V3(0, 0, 0.0)), 32 + k * 1.2); out3d(); streetGrade(12); });
// 54.5-58.6 "Last spring, the couple across the street fell to sixty-six." carrying boxes to the hatchback, both 66, red
function moving(t, k, cam2) { street(t, [tfName(moveA), tfName(moveB), 'boxes']); const JA = poseP(moveA, t), JB = poseP(moveB, t);
  box1.position.copy(moveA.hands.L.palm.position.clone().lerp(moveA.hands.R.palm.position, 0.5)).add(V3(0.08, 0, 0.08)); box2.position.copy(moveB.hands.L.palm.position.clone().lerp(moveB.hands.R.palm.position, 0.5)).add(V3(-0.08, 0, 0.08));
  numAt(N[0], JA.hc.clone(), 66); numAt(N[1], JB.hc.clone(), 66); cam2(JA, JB); }
shot(54.5, 58.6, 'j1', (k, t) => { moving(t, k, (JA, JB) => look(V3(-3.0, 18.2 + k * 0.15, zr(18.2) + 1.5), JA.hc.clone().lerp(JB.hc, 0.5).add(V3(0.3, 0, -0.35)), 26)); out3d(); streetGrade(13); sadGrade(0.35); });
// 58.6-64.2 "By summer, one of them had moved away. Nobody asked which one left first." close: they don't look at each other
shot(58.6, 64.2, 'j2', (k, t) => { moving(t, k, (JA, JB) => look(JA.hc.clone().lerp(JB.hc, 0.5).add(V3(0.7, -2.6, 0.1)), JA.hc.clone().lerp(JB.hc, 0.5).add(V3(0, 0, 0.0)), 32 + k * 0.6)); out3d(); streetGrade(14); sadGrade(0.5); });
// 64.2-77.7 the letter on the fridge: HALDEN ART ACADEMY, ACCEPTED, FEE UNPAID 4,800; push in; hold
shot(64.2, 70.2, 'k1', (k, t) => { kitchen(t, false); look(V3(3.3, 2.15, 1.42), V3(3.3, 1.33, lerp(1.45, 1.36, k / 6)), 34 + k * 1.0); out3d(); kitchenGrade(15); });
shot(70.2, DUR, 'k2', (k, t) => { kitchen(t, false); look(V3(3.3, 1.9, 1.3), V3(3.3, 1.33, lerp(1.38, 1.24, ss(k / 5))), 40 + k * 2.2); out3d(); kitchenGrade(16); });

console.log('lm02 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
