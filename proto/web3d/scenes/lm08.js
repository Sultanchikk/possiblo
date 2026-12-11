// lm08 "Seventy-one" (loyalty_meter chunk 8): he stops answering; dinner with mum; his 71 from her side; the post; notice, leaflet, look; the poster; "Friday. Please come."
const CHUNK = 8;
//#include scenes/data/lm_tl.js
DUR = LM_TL['8'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

const SCH = await loadSet('school', async () => {
//#include sets/school.js
  schoolBuild();
  return { live: schoolLive, grade: schoolGrade };
});
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
// the festival poster on a classroom door (corridor, left wall door at y 14)
grab('school', () => { const pc = texCanvas(512, 720, (c, w, h) => { c.fillStyle = '#2a0f44'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c84a'; c.font = '900 70px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('WINTER', w / 2, 130); c.fillText('FESTIVAL', w / 2, 210);
  c.fillStyle = '#ffffff'; c.font = '800 56px "PB Mono", monospace'; c.fillText('FRIDAY', w / 2, 320); c.fillStyle = '#ff5aa8'; c.beginPath(); c.roundRect(60, 400, w - 120, 130, 65); c.fill(); c.fillStyle = '#fff'; c.font = '900 80px "PB Big", sans-serif'; c.fillText('KISS CAM', w / 2, 495);
  c.fillStyle = '#e8e4f0'; c.font = '600 30px "PB Mono", monospace'; c.fillText('numbers on the big screen', w / 2, 610); });
  plane(0.7, 0.98, new THREE.MeshBasicMaterial({ map: pc }), V3(-1.56, 14.0, 1.5), V3(1, 0, 0)); });
// Mira's kitchen table props: the notice, the leaflet, a newspaper
const NOTICE = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2a2a'; c.font = '800 38px "PB Big", sans-serif'; c.fillText('COUNSELLING NOTICE', 30, 80); c.font = '600 28px "PB Mono", monospace'; c.fillText('Partner: Kirito', 30, 160);
  c.fillStyle = '#d0202a'; c.font = '900 44px "PB Mono", monospace'; c.fillText('INDEX WARNING: 71', 30, 240); c.fillStyle = '#999'; for (let i = 0; i < 8; i++) c.fillRect(30, 300 + i * 34, w - 80 - (i % 3) * 50, 10); });
const LEAF = texCanvas(512, 680, (c, w, h) => { c.fillStyle = '#ffe8a0'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a3a6a'; c.font = '900 52px "PB Big", sans-serif'; c.fillText('NORTHFIELD', 30, 90); c.fillText('BANK', 30, 150); c.fillStyle = '#d0202a'; c.font = '800 40px "PB Mono", monospace'; c.fillText('Below 70?', 30, 260); c.fillStyle = '#2a2a2a'; c.font = '600 30px "PB Mono", monospace'; c.fillText('Talk to us before', 30, 330); c.fillText('your next loan.', 30, 370); });
grab('mprops', () => { plane(0.21, 0.28, toon('#ffffff', '#b0a898', { map: NOTICE, rimAmt: 0 }), V3(1.8, 1.6, 0.83), V3(0, 0, 1), V3(0, 1, 0)); const lf = plane(0.21, 0.28, toon('#ffffff', '#b0a898', { map: LEAF, rimAmt: 0 }), V3(2.12, 1.66, 0.831), V3(0, 0, 1), V3(0.2, 1, 0).normalize()); void lf;
  plane(1.5, 1.1, toon('#3a5a8a', '#14243a', { rimAmt: 0 }), V3(1.95, 1.75, 0.825), V3(0, 0, 1), V3(0, 1, 0)); });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(-1.05, 18.6, 0), 0], keys: [[0, SITP()]], face: [[[0, 'sleepy, sad, dash']], [], []] }); CASTL.push(MIRA);
const MOM = person('mom', 'mother', { home: [V3(1.95, 2.3, 0), -Math.PI / 2], keys: [[0, SITP()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MOM);
const MMOM = person('mmom', 'townsfolk', { seed: 58, female: true, home: [V3(1.95, 2.3, 0), -Math.PI / 2], keys: [[0, SITP({ LH: [0.35, 0.16, 1.12], RH: [0.35, -0.16, 1.12], LHc: CURL.grip, RHc: CURL.grip, hp: 0.1 })]], face: [[[0, 'normal, frown, dash']], [33.0], [[33.7, 0.6, 0.0]]] }); CASTL.push(MMOM);
const PAPER = M(new THREE.BoxGeometry(0.5, 0.01, 0.34), toon('#e8e4d8', '#8a8478', { rim: '#ffffff' }), 0.004); scene.add(PAPER); GRP.mmom.push(PAPER);
const GIRLS = [71, 72].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [V3(0.55 + i * 0.5, 16.8 + i * 0.35, 0), Math.PI / 2 + 1.9], keys: [[0, P0({ lean: 0.1, hyw: i ? -0.4 : 0.4, RH: i ? [0.3, -0.05, 1.42] : [0.3, -0.12, 1.1], RHc: i ? CURL.cup : CURL.relax, RHr: i ? 1.2 : 0 })]], face: [[[0, i ? 'normal, raised, o' : 'normal, level, smirk']], [], [[0, -0.3, -0.2], [6.8, -0.2, 0.9]]] }); CASTL.push(ch); return ch; });
const KIDS = [81, 82].map((sd, i) => { const ch = person('kid' + i, 'townsfolk', { seed: sd, female: !!i, home: [V3(-0.6 + i * 0.5, 15.2 + i * 0.4, 0), Math.PI + 0.3], keys: [[0, P0({ RH: i ? [0.5, -0.1, 1.4] : [0.3, -0.15, 1.0], RHc: i ? CURL.point : CURL.relax, lean: 0.05 })]], face: [[[0, 'happy, raised, smile']], [], []] }); CASTL.push(ch); return ch; });
const N = [makeNum(), makeNum()];
K_FACE = [[[0, 'watch'], [9.8, 'calm'], [12.8, 'talk'], [15.0, 'watch'], [17.6, 'watch'], [40.5, 'stare', 0.2], [45.9, 'watch', 0.4]], [2.7, 8.1, 11.6, 16.2, 22.5, 29.4, 36.4, 43.1, 48.0], [[0, 0, -0.5], [12.8, 0.3, -0.6], [40.5, 0, 0.2]]];
const sGrade = (s, sad = 0) => { SCH.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(120,150,220,0.3)', vig: 0.5 }); sadGrade(sad); };
const kGrade = s => { HOMES.overlay(curT); HOMES.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(255,170,90,0.2)', vig: 0.5 }); };
function inset(x = W - 470, y = 100, w2 = 420) { g.save(); const h2 = w2 * 760 / 360; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(x - 14, y - 14, w2 + 28, h2 + 28, 36); g.fill(); g.drawImage(phoneC, x, y, w2, h2); g.restore(); }
function corridorK(t, kw = {}) { setLook('school'); return poseK(t, [V3(0.2, 9.0, 0), Math.PI / 2], [[0, add(KST, kw)]]); }
// 0-4.25 "You stop answering. You call it giving her space." his phone: her messages, left on Read
shot(0, 4.25, 'a', (k, t) => { const KJ = corridorK(t, { hp: 0.35, RH: [0.32, -0.05, 1.18], cR: 0.6 }); show('school', 'K'); SCH.live(t); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone(), t > 3.0 ? Math.PI : 0); if (t > 3.0) { PHONE.rotateX(Math.PI * ss((t - 3.0) / 0.3)); }
  phoneScreen('chat', t, { title: 'Mira', msgs: [['hey', false], ['are you mad?', false], ['call me?', false], ['kirito', false]], read: true });
  look(rel(KJ, 1.0, 0.45, -0.1), KJ.hc.clone().add(V3(0, 0, -0.25)), 26); out3d(); sGrade(1, 0.2); inset(); });
// 4.25-9.8 "Really, it is one more test." Mira alone on the bench; two girls whisper and glance at the air over her head
shot(4.25, 9.8, 'b', (k, t) => { setLook('school'); show('school', 'mira', 'girl0', 'girl1'); SCH.live(t); MIRA.home = [V3(-1.05, 18.6, 0), 0]; MIRA.keys = [[0, SITP({ hp: 0.3 })]]; const MJ = poseP(MIRA, t); for (const gl2 of GIRLS) poseP(gl2, t);
  numAt(N[0], MJ.hc.clone(), 79); if (t < 6.8) look(V3(0.9, 15.0 + k * 0.1, 1.45), MJ.hc.clone().add(V3(0.6, 0, -0.1)), 26); else { look(V3(0.15, 18.5, 1.55), V3(0.8, 16.95, 1.45), 30); } out3d(); sGrade(2, 0.35); });
// 9.8-17.7 dinner: mum passes the bread; his eyes drop to the counter app
function dinner(t) { setLook('home'); show('home', 'K', 'mom'); HOMES.live(t); const KJ = poseK(t, [V3(1.95, 1.22, 0), Math.PI / 2], [[0, add(KSIT, { hp: 0.35, RH: [0.36, -0.08, 0.86], cR: 0.6, LH: [0.34, 0.16, 0.82] })]]);
  MOM.face = [[[0, 'normal, sad, ' + flap('mom', t, 'o', 'dash')]], [13.6], [[0, 0, -0.2]]]; MOM.keys = [[0, SITP({ hp: 0.05, RH: [0.45, -0.1, 0.86], RHc: CURL.grip })]]; const MJ = poseP(MOM, t);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.04)), KJ.hc.clone()); phoneScreen('counter', t, { n: 389, clock: '7:12' }); return { KJ, MJ }; }
shot(9.8, 12.7, 'c1', (k, t) => { const { KJ, MJ } = dinner(t); look(rel(KJ, -0.45, -0.4, 0.22), MJ.hc.clone().add(V3(0, 0, -0.05)), 30); out3d(); kGrade(3); });
shot(12.7, 15.2, 'c2', (k, t) => { const { KJ } = dinner(t); K_FACE[0][2] = [12.8, flap('kirito', t, 'talk', 'watch')]; look(rel(KJ, 0.95, 0.25, 0.05), KJ.hc.clone().add(V3(0, 0, -0.05)), 34); out3d(); kGrade(4); });
shot(15.2, 17.7, 'c3', (k, t) => { const { MJ } = dinner(t); look(V3(2.45, 1.35, 1.25), MJ.hc.clone().add(V3(0, 0, 0.02)), 34); out3d(); kGrade(5); });
// 17.7-26.1 from her side: over Mira's shoulder, over his head: 71, orange; one point from the red zone
function gate(t, mk = [[0, P0({ hp: -0.05 })]], kk = { hp: 0.0 }) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 9.4, 0), Math.PI / 2], [[0, add(KST, kk)]]);
  MIRA.home = [V3(0.1, 10.4, 0), -Math.PI / 2]; MIRA.keys = mk; const MJ = poseP(MIRA, t); return { KJ, MJ }; }
shot(17.7, 26.1, 'd', (k, t) => { const { KJ, MJ } = gate(t); MIRA.face = [[[0, 'normal, sad, dash']], [21.0], []]; const pul = t > 23.9 ? [24.0, 24.5, 25.0, 25.5] : [18.1];
  numAt(N[0], KJ.hc.clone(), t > 23.9 && Math.floor(t * 4) % 2 ? 70 : 71, 1, popAt(t, pul));
  if (t < 21.1) look(rel(MJ, -0.5, 0.42, 0.18), KJ.hc.clone().add(V3(0, 0, 0.25)), 32); else if (t < 23.9) look(rel(KJ, 1.1, 0.2, 0.25), KJ.hc.clone().add(V3(0, 0, 0.42)), 34 + (t - 21.1) * 4); else look(rel(KJ, 0.7, 0.0, 0.42), KJ.hc.clone().add(V3(0, 0, 0.42)), 46);
  out3d(); sGrade(6); });
// 26.1-31.2 a classmate's phone: the photo of her, "79 lol", the likes climb
shot(26.1, 31.2, 'e', (k, t) => { setLook('school'); show('school', 'girl0'); SCH.live(t); const J = poseP(GIRLS[0], t); phoneScreen('post', t, { likes: Math.floor(lerp(212, 404, ss((t - 26.5) / 4))) });
  look(rel(J, 1.2, 0.4, -0.1), J.hc.clone().add(V3(0, 0, -0.1)), 30); out3d(); sGrade(7); inset(W - 520, 80, 440); });
// 31.2-34.95 "A notice. A leaflet. A look." Mira's kitchen: the notice, the leaflet, her mother's eyes over the newspaper
function mkitchen(t) { setLook('home'); show('home', 'mmom', 'mprops'); HOMES.live(t); const J = poseP(MMOM, t); PAPER.position.copy(MMOM.hands.L.palm.position.clone().lerp(MMOM.hands.R.palm.position, 0.5)).add(V3(0, -0.03, 0.04)); PAPER.rotation.set(1.35, 0, 0); return J; }
const mGrade = s => { HOMES.grade(s); baseGrade(s, { bloom: 0.2, tint: 'rgba(70,110,200,0.5)', vig: 0.55 }); };
shot(31.2, 32.45, 'f1', (k, t) => { mkitchen(t); look(V3(1.8, 1.42, 1.2), V3(1.8, 1.6, 0.83), 40); out3d(); mGrade(8); });
shot(32.45, 33.7, 'f2', (k, t) => { mkitchen(t); look(V3(2.1, 1.42, 1.28), V3(2.12, 1.67, 0.83), 38); out3d(); mGrade(9); });
shot(33.7, 34.95, 'f3', (k, t) => { const J = mkitchen(t); look(rel(J, 1.4, 0.1, -0.05), J.hc.clone().add(V3(0, 0, -0.1)), 30); out3d(); mGrade(10); });
// 34.95-40.5 the poster on the door: WINTER FESTIVAL, FRIDAY, KISS CAM; two kids point and laugh
shot(34.95, 40.5, 'g', (k, t) => { setLook('school'); show('school'); SCH.live(t); const u = ss(k / 5.5); look(V3(0.9 - u * 0.9, 12.6 + u * 0.8, 1.5), V3(-1.56, 14.0, lerp(1.5, 1.35, u)), lerp(28, 44, u)); out3d(); sGrade(11); });
// 40.5-45.9 she catches him at the gate, out of breath; her 79: "Friday. Please come. I have something for you."
shot(40.5, 45.9, 'h', (k, t) => { const pant = 0.04 * Math.sin(t * 9); const { KJ, MJ } = gate(t, t < 41.3 ? CK.walkKeys(39.6, -1.6, 4, { L: 0.8, T: 0.3, sw: 0.06, base: P0({ lean: 0.2 }) }) : [[0, P0({ lean: 0.22 + pant, hp: 0.05, LH: [0.15, 0.2, 0.75], RH: [0.15, -0.2, 0.75] })], [42.2, P0({ lean: 0.1 + pant, hp: -0.05, RH: [0.3, -0.12, 1.1], RHc: CURL.relax })]], { hp: 0.05 });
  MIRA.face = [[[0, 'normal, raised, ' + flap('mira', t, 'o', 'smile')]], [44.8], [[0, 0, 0.1]]]; poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 79);
  look(rel(KJ, -0.45, -0.5, 0.15), MJ.hc.clone().add(V3(0, 0, 0.12)), 30); out3d(); sGrade(12); });
// 45.9-50.1 "Something for you. You hear it as goodbye." his face, cold
shot(45.9, DUR, 'i', (k, t) => { const { KJ } = gate(t); numAt(N[1], KJ.hc.clone(), 71); look(rel(KJ, 1.15, 0.3, 0.05), KJ.hc.clone().add(V3(0, 0, 0.18)), 34 + k); out3d(); sGrade(13, 0.7); });

console.log('lm08 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
