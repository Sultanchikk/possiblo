// lm03 "Over her head" (loyalty_meter chunk 3). Shots follow script.md chunk 3; times from LM_TL['3'].
const CHUNK = 3;
//#include scenes/data/lm_tl.js
DUR = LM_TL['3'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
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
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('sunrise');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
LM.pawn(V3(5.55, 63, zr(63)), 0); GRP.town = GRP.town.concat(GRP.pawn); delete GRP.pawn;

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(1.05, 9.6, 0), 0.15], keys: [[0, P0({ hyw: -0.6 })]], face: [[[0, 'happy, raised, smile']], [], []] }); CASTL.push(MIRA);
const BRAM = person('bram', 'townsfolk', { seed: 61, female: false, s: 1.12, home: [V3(-1.05, 18.6, 0), 0], keys: [[0, SITP()]] }); CASTL.push(BRAM);
const GIRLS = [71, 72, 73].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [V3(-0.1 + i * 0.5, 24 - (i % 2) * 0.3, 0), -Math.PI / 2], keys: CK.walkKeys(37.2 + i * 0.1, 0, 20, { L: 0.6, T: 0.55, sw: 0.1 }) }); CASTL.push(ch); return ch; });
const TEACH = person('teach', 'townsfolk', { seed: 81, female: false, s: 1.42, home: [V3(0.1, 12.6, 0), -Math.PI / 2], keys: [[0, P0({ lean: 0.04, hp: 0.15, RH: [0.32, -0.12, 1.15], RHc: CURL.point })]] }); CASTL.push(TEACH);
const DAX = person('dax', 'townsfolk', { seed: 91, female: false, s: 1.06, home: [V3(3.9, 60.4, zr(60.4)), Math.PI + 0.35], keys: t => P0({ hp: -0.05, lean: -0.06, hx: -0.12, LH: [-0.05, 0.22, 0.8], RH: [0.32, -0.18, 1.15 + 0.03 * Math.sin(t * 9)], RHc: CURL.point, LF: [0.12, 0.18], RF: [-0.05, -0.12] }) }); CASTL.push(DAX);
const SAND = M(new THREE.BoxGeometry(0.12, 0.1, 0.05), toon('#f2d8a0', '#a07a40', { rim: '#fff0c8' }), 0.004); scene.add(SAND); GRP.bram.push(SAND);
const PEN = CK.pencilProp(); MIRA.held.R = PEN; GRP.mira.push(PEN);
const KEYR = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16), toon('#c8c8d0', '#4a4a54', { rim: '#ffffff' })); scene.add(KEYR); GRP.dax.push(KEYR);
const N = [makeNum(), makeNum(), makeNum(), makeNum()];
const HEAD = ch => CK.rigC(ch, curT).hc.clone();
const corridor = (t, names) => { setLook('school'); show('school', ...names); SCH.live(t); };
const cGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.4, tint: 'rgba(255,120,60,0.55)', vig: 0.55 }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,190,150,0.55)'; g.fillRect(0, 0, W, H); g.restore(); };
// Kirito: walks up to her locker, stands, the hug; on the bench (comets); with the phone
const KWALK = CK.walkKeys(0.0, 0, 6, { L: 0.55, T: 0.55, sw: 0.1, base: KST });
K_FACE = [[[0, 'soft'], [13.4, 'calm', 0.4], [20.0, 'watch', 0.5], [25.2, 'watch'], [35.3, 'stare', 0.2], [37, 'calm']], [2.4, 7.5, 11.9, 16.6, 23.4, 29.9, 33.1],
  [[0, 0.4, 0.1], [19.6, 0.1, 0.1], [20.6, 0.0, 0.75], [22.4, 0.1, 0.8], [25.2, 0.2, -0.6], [35.4, 0.3, 0.7]]];
const K_HUG = add(KST, { lean: 0.08, LH: [0.3, 0.2, 1.28], RH: [0.3, -0.22, 1.24], cL: 0.2, cR: 0.2, hp: -0.25 });

// ================================================================ shots
// 0-3.3 "Mira. Eleven months together." sunset corridor; Mira laughs at her locker; Kirito walks up
shot(0, 3.3, 'a', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(-0.2, 5.6, 0), Math.PI / 2 - 0.15], KWALK); const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100);
  look(V3(0.6, 14.4, 1.55), V3(0.2, 8.2, 1.25), 24); out3d(); cGrade(1); });
// 3.3-8.6 "She draws small comets on your hand in maths. She knows you take three sugars." on the bench: her pen on his glove, comets appear
const BENCH_K = [V3(-1.05, 18.3, 0), 0], BENCH_M = [V3(-1.05, 18.9, 0), 0];
function bench(t) { corridor(t, ['K', 'mira']); const KJ = poseK(t, BENCH_K, [[0, add(KSIT, { LH: [0.42, 0.28, 0.86], cL: 0.1, prL: -0.2, hp: 0.2, hyw: 0.35 })]]);
  const glove = KC.o.glL ? KC.o.glL.position.clone() : KJ.hip.clone().add(V3(0.4, 0, 0.3));
  MIRA.home = BENCH_M; MIRA.keys = [[0, SITP({ hp: 0.3, hyw: -0.3, lean: 0.2, RH: [0.42, -0.38, 0.92], RHc: CURL.pinch, LH: [0.3, 0.12, 0.92] })]]; MIRA.face = [[[0, 'normal, level, smile']], [5.1], [[0, -0.3, -0.6]]]; const MJ = poseP(MIRA, t);
  CK.fit(MIRA, 'R', t, glove.clone().add(V3(0.03, 0.02, 0.06)), CK.palmAt(MIRA, 'R'), 0.9); return { KJ, MJ, glove }; }
shot(3.3, 8.6, 'b', (k, t) => { const { glove } = bench(t); look(glove.clone().add(V3(0.7, -0.35, 0.42)), glove.clone().add(V3(0.05, 0.08, 0.0)), 40); out3d(); cGrade(2);
  const n = Math.floor(clamp((t - 3.8) / 0.9, 0, 5)); for (let i = 0; i < n; i++) { const p = FX.project(glove.clone().add(V3(0.0, -0.04 + i * 0.02, 0.035 + (i % 2) * 0.012))); FX.star4(g, p[0], p[1], 18, '#2a6ad0'); g.strokeStyle = '#2a6ad0'; g.lineWidth = 3; g.beginPath(); g.moveTo(p[0] - 8, p[1] + 6); g.lineTo(p[0] - 38, p[1] + 22); g.stroke(); } });
// 8.6-13.4 "In October she told a teacher off for you, and got two days of detention for it." Mira, hands on hips, up at a tall teacher who points; the stamp
shot(8.6, 13.4, 'c', (k, t) => { corridor(t, ['mira', 'teach']); MIRA.home = [V3(0.1, 11.7, 0), Math.PI / 2]; MIRA.keys = [[0, P0({ hp: -0.35, lean: -0.04, LH: [-0.02, 0.27, 0.98], RH: [-0.02, -0.27, 0.98], LHc: CURL.fist, RHc: CURL.fist })]];
  MIRA.face = [[[0, 'normal, frown, shout'], [9.8, 'normal, frown, zigzag']], [], [[0, 0, 0.6]]]; poseP(MIRA, t); poseP(TEACH, t);
  look(V3(0.75, 10.55, 0.95), V3(0.15, 12.0, 1.55), 24); out3d(); cGrade(3); drainColour(0.85, false); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(230,190,140,0.6)'; g.fillRect(0, 0, W, H); g.restore(); FX.vignette(0.7);
  FX.titleStamp(t, { t0: 11.3, text: 'DETENTION · 2 DAYS', at: [W * 0.5, H * 0.5], w: 900 }); });
// 13.4-19.3 "Over her head, for you, a hundred. Every minute. Every day." two-shot at the locker; the 100 blinks on each tick
shot(13.4, 19.3, 'd', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(0.3, 9.6, 0), 0.1], [[0, add(KST, { hyw: 0.4 })]]); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; MIRA.keys = [[0, P0({ hyw: 0.15 })]]; MIRA.face = [[[0, 'happy, raised, smile']], [16.2], []];
  const J = poseP(MIRA, t); const blink = [14.0, 17.0].some(x => t > x && t < x + 0.12) ? 0.35 : 1; numAt(N[0], J.hc.clone(), 100, blink, popAt(t, [14.0, 17.0]));
  look(V3(0.95, 11.9, 1.55), V3(0.55, 9.85, 1.6), 26); out3d(); cGrade(4); });
// 19.3-22.1 the hug: over her shoulder, his eyes drift up, over her head, to the number
function hug(t) { corridor(t, ['K', 'mira']); const KJ = poseK(t, [V3(0.45, 9.75, 0), 0.25], [[0, K_HUG]]); MIRA.home = [V3(0.88, 9.95, 0), Math.PI + 0.25]; MIRA.keys = [[0, P0({ lean: 0.12, LH: [0.32, 0.24, 1.22], RH: [0.32, -0.24, 1.22], hyw: 0.25, hp: -0.05 })]];
  MIRA.face = [[[0, 'closed, level, smile'], [22.4, 'normal, sad, dash', 0.4]], [], [[22.4, -0.6, 0.4]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 100); return { KJ, MJ }; }
shot(19.3, 22.1, 'e1', (k, t) => { const { KJ, MJ } = hug(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(-0.35, 1.55, 0.05)), c.clone().add(V3(0, 0, 0.12)), 30); out3d(); cGrade(5); });
// 22.1-25.2 "You do not notice you do it. She does." reverse on her face: her eyes open, she sees where his eyes went
shot(22.1, 25.2, 'e2', (k, t) => { const { KJ, MJ } = hug(t); look(MJ.hc.clone().add(V3(-0.05, -1.05, 0.12)), MJ.hc.clone().add(V3(0.05, 0, 0.12)), 36); out3d(); cGrade(6); });
// 25.2-31.2 "Three months ago, you downloaded a counter. You check her number two hundred and twelve times a day." the tally app: 212 -> 213
shot(25.2, 31.2, 'f1', (k, t) => { corridor(t, ['K']); const KJ = poseK(t, [V3(0.3, 9.6, 0), 0.1], [[0, add(KST, { hp: 0.35, RH: [0.35, -0.05, 1.12], cR: 0.6 })]]); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.4));
  phoneAt(pa.clone().add(V3(0.02, 0, 0.06)), KJ.hc.clone()); phoneScreen('counter', t, { n: t < 29.0 ? 212 : 213, clock: '6:40' });
  look(PHONE.position.clone().add(V3(-0.05, -0.16, 0.34)), PHONE.position.clone().add(V3(0, 0.02, 0)), 38); out3d(); cGrade(7); FX.odometer(t, { t0: 28.95, from: 212, value: 213, at: [W * 0.72, H * 0.3], size: 110, dur: 0.4, hold: 1.8 }); });
// 31.2-35.4 the fact: the average American checks a phone 144 times a day (sticker)
shot(31.2, 35.4, 'f2', (k, t) => { corridor(t, ['K', 'mira']); poseK(t, [V3(0.3, 9.6, 0), 0.1], [[0, add(KST, { hp: -0.2, hyw: 0.3 })]]); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; MIRA.keys = [[0, P0({ hyw: 0.4 })]]; MIRA.face = [[[0, 'normal, level, dash']], [33.4], []];
  const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100); look(V3(-1.0, 12.8, 1.7), V3(0.6, 9.8, 1.6), 30); out3d(); cGrade(8);
  FX.sticker(t, { t0: 31.4, t1: 35.0, big: '144 times a day', cap: 'how often an American checks a phone', src: 'Reviews.org, 2023', at: [W * 0.7, H * 0.24], ang: -0.08, w: 820 }); });
// 35.4-37.3 "You check a girl." his eyes over her head, close
shot(35.4, 37.3, 'f3', (k, t) => { corridor(t, ['K', 'mira']); const KJ = poseK(t, [V3(0.3, 9.6, 0), 0.1], [[0, add(KST, { hp: -0.25, hyw: 0.35 })]]); MIRA.home = [V3(0.95, 10.0, 0), Math.PI + 0.25]; const J = poseP(MIRA, t); numAt(N[0], J.hc.clone(), 100);
  look(KJ.hc.clone().add(V3(0.3, 0.85, -0.08)), KJ.hc.clone().add(V3(0.15, 0, 0.24)), 34); out3d(); cGrade(9); });
// 37.3-46.9 Bram on the bench with a sandwich; three girls walk past: 0, 0, 0; "Zero, zero, zero. Consistent. I respect that."
const BRAMK = t => SITP({ hp: speaking('bram', t) ? 0.0 : 0.1, hyw: t < 41.5 ? 0.6 : 0.2, RH: [0.34, -0.1, 1.2], RHc: CURL.hold, LH: [0.3, 0.16, 0.92] });
function bramShot(t) { corridor(t, ['bram', 'girl0', 'girl1', 'girl2']); BRAM.keys = BRAMK; BRAM.face = [[[0, 'happy, level, ' + flap('bram', t, 'o', 'smile')]], [39.2, 44.6], [[37.3, 0.8, 0], [41.5, 0.1, 0]]]; const J = poseP(BRAM, t); SAND.position.copy(BRAM.hands.R.palm.position).add(V3(0.03, 0, 0.05));
  for (const [i, gl2] of GIRLS.entries()) { const Jg = poseP(gl2, t); numAt(N[i], Jg.hc.clone(), 0, ss((t - 38.2 - i * 0.2) / 0.15), 1.5 * popAt(t, [38.2 + i * 0.2])); }
  return J; }
shot(37.3, 44.2, 'g1', (k, t) => { const J = bramShot(t); look(V3(1.1, 15.6 + k * 0.08, 1.4), J.hc.clone().add(V3(0.8, 2.2, -0.1)), 28); out3d(); cGrade(10); });
shot(44.2, 46.9, 'g1b', (k, t) => { const J = bramShot(t); look(J.hc.clone().add(V3(1.15, -0.35, -0.05)), J.hc.clone().add(V3(0, 0, -0.02)), 36 + k * 0.6); out3d(); cGrade(10); });
// 46.9-48.9 "He sleeps like a baby." Bram close, chewing, content
shot(46.9, 48.9, 'g2', (k, t) => { corridor(t, ['bram']); BRAM.keys = BRAMK; BRAM.face = [[[0, 'closed, level, smile']], [], []]; const J = poseP(BRAM, t);
  look(J.hc.clone().add(V3(1.0, 0.2, 0.0)), J.hc.clone().add(V3(0, 0, -0.05)), 40); out3d(); cGrade(11); });
// 48.9-59.1 "And then there is Dax..." the street at sunset: a senior in a leather jacket leans on a car, spinning keys; the PAWN neon behind
shot(48.9, 54.9, 'h1', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); const J = poseP(DAX, t); const pa = DAX.hands.R.palm.position.clone(); KEYR.position.copy(pa).add(V3(0.04 * Math.cos(t * 12), 0.04 * Math.sin(t * 12), 0.04)); KEYR.rotation.set(t * 12, 0.3, 0);
  look(V3(-0.4, 55.6 + k * 0.15, zr(55.6) + 1.5), J.hc.clone().add(V3(0.9, 2.2, 0.1)), 26); out3d(); TOWN.grade(12); baseGrade(12, { bloom: 0.45, tint: 'rgba(255,120,40,0.45)', vig: 0.5 }); keyArc(); });
shot(54.9, DUR, 'h2', (k, t) => { setLook('town'); show('town', 'dax'); TOWN.live(t); const J = poseP(DAX, t); const pa = DAX.hands.R.palm.position.clone(); KEYR.position.copy(pa).add(V3(0.04 * Math.cos(t * 12), 0.04 * Math.sin(t * 12), 0.04)); KEYR.rotation.set(t * 12, 0.3, 0);
  look(J.hc.clone().add(V3(-1.3, -0.5, -0.15)), J.hc.clone().add(V3(0.3, 0.5, 0.15)), 32 + k); out3d(); TOWN.grade(13); baseGrade(13, { bloom: 0.45, tint: 'rgba(255,120,40,0.45)', vig: 0.55 }); keyArc(); });
function keyArc() { const p = FX.project(KEYR.position); g.save(); g.strokeStyle = 'rgba(255,240,210,0.7)'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1], 34, curT * 12, curT * 12 + 2.2); g.stroke(); g.restore(); }

console.log('lm03 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
