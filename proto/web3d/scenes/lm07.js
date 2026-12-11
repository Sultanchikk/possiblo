// lm07 "The calculator" (loyalty_meter chunk 7): the roof talk with Bram; the 1989 gaze fact; the cat goes from 3 to 4.
const CHUNK = 7;
//#include scenes/data/lm_tl.js
DUR = LM_TL['7'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

scene.background = hex('#9ac0dc'); scene.fog = new THREE.FogExp2(hex('#b8d0e0'), 0.004);
await loadSet('roof', async () => { LM.roof(); }); LOOKS.roof = { bg: hex('#9ac0dc'), fog: new THREE.FogExp2(hex('#b8d0e0'), 0.004) };
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade, B: BEDROOM };
});
const RO = LM.sets.roof.O, BO = BED.B.o;
grab('bed', () => { const L = new THREE.PointLight(hex('#9ab8ff'), 6, 4, 1.4); L.position.copy(BO).add(V3(-1.0, 0.9, 1.5)); scene.add(L); const L2 = new THREE.PointLight(hex('#ffc890'), 3, 3, 1.5); L2.position.copy(BO).add(V3(0.8, -1.2, 1.2)); scene.add(L2); });

// ================================================================ cast
const BRAM = person('bram', 'townsfolk', { seed: 61, female: false, s: 1.12, home: [RO.clone().add(V3(0.9, 0.2, 0)), Math.PI + 0.2], keys: [[0, P0()]] }); CASTL.push(BRAM);
const GIRLS = [71, 72, 73].map((sd, i) => { const ch = person('girl' + i, 'townsfolk', { seed: sd, female: true, home: [RO.clone().add(V3(-3.2 - (i % 2) * 0.4, -3.6 - i * 0.75, 0)), Math.PI / 2], keys: CK.walkKeys(8.6 + i * 0.1, 0, 16, { L: 0.6, T: 0.55, sw: 0.1 }) }); CASTL.push(ch); return ch; });
const SAND = M(new THREE.BoxGeometry(0.12, 0.1, 0.05), toon('#f2d8a0', '#a07a40', { rim: '#fff0c8' }), 0.004); scene.add(SAND); GRP.bram.push(SAND);
const CAT = makeCat(); GRP.cat = [CAT];
const N = [makeNum(), makeNum(), makeNum()];
const K_ROOF = [RO.clone().add(V3(-0.2, 0, 0)), 0.1];
K_FACE = [[[0, 'watch'], [1.8, 'talk'], [8.4, 'watch', 0.3], [24.4, 'irrit', 0.2], [28.5, 'lost', 0.4], [33.6, 'lost'], [46.8, 'sadK', 0.6], [50.7, 'sadK'], [57.5, 'soft', 1.2]], [9.8, 14.6, 20.3, 26.5, 35.1, 41.2, 48.4, 53.2, 59.4, 64.0], [[0, 0.3, 0], [33.8, 0, 0.6], [36.2, 0, -0.2], [50.7, 0, -0.4], [56, -0.5, -0.3]]];
// Kirito holds the phone out (0-8.4), then lowers it (31.3-33.6)
const KK = [[0, add(KST, { RH: [0.45, -0.1, 1.28], cR: 0.6, hyw: 0.3 })], [8.4, add(KST, { RH: [0.45, -0.1, 1.28], cR: 0.6, hyw: 0.3 })], [9.0, add(KST, { RH: [0.2, -0.18, 0.9], cR: 0.6, hyw: 0.4 }), 'io'],
  [31.4, add(KST, { RH: [0.35, -0.12, 1.1], cR: 0.6, hyw: 0.2, hp: 0.25 })], [33.4, add(KST, { RH: [0.05, -0.2, 0.75], cR: 0.6, hyw: 0.1, hp: 0.35 }), 'io'], [99, add(KST, { RH: [0.05, -0.2, 0.75], cR: 0.6, hp: 0.35 })]];
function talking(who) { return t => flap(who, t, who === 'kirito' ? 'o' : 'o', 'dash'); }
function roof(t, names = ['roof', 'K', 'bram']) { setLook('roof'); show(...names); const KJ = poseK(t, K_ROOF, KK);
  BRAM.keys = t2 => P0({ hp: speaking('bram', t2) ? 0.0 : 0.08, hyw: t2 > 8.6 && t2 < 13.0 ? -0.6 + 0.12 * (t2 - 8.6) : 0.0, RH: [0.3, -0.1, 1.15], RHc: CURL.hold, LH: [0.05, 0.22, 0.8] });
  BRAM.face = [[[0, 'normal, level, ' + (speaking('bram', t) ? flap('bram', t, 'o', 'dash') : 'dash')], [28.5, 'normal, level, ' + flap('bram', t, 'o', 'smirk')]], [12.4, 19.6, 27.0], []];
  const BJ = poseP(BRAM, t); SAND.position.copy(BRAM.hands.R.palm.position).add(V3(0.03, 0, 0.05));
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.06)), t < 9 ? BJ.hc.clone() : KJ.hc.clone()); photoScreen(); return { KJ, BJ }; }
function photoScreen() { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0a0a12'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2244'; c.fillRect(20, 150, 320, 400); const gr = c.createRadialGradient(180, 330, 10, 180, 330, 150); gr.addColorStop(0, '#ffb060'); gr.addColorStop(1, 'rgba(255,150,60,0.1)'); c.fillStyle = gr; c.fillRect(40, 190, 280, 300); const rr = rng(5); for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(190,210,255,0.45)'; c.fillRect(20 + rr() * 320, 150 + rr() * 400, 2, 14 + rr() * 22); } c.strokeStyle = '#3a3a4a'; c.lineWidth = 10; c.strokeRect(40, 190, 280, 300); c.beginPath(); c.moveTo(180, 190); c.lineTo(180, 490); c.stroke(); drawNum(c, 180, 110, 82, 0.9);
  c.fillStyle = 'rgba(30,14,20,0.9)'; c.beginPath(); c.arc(130, 300, 30, 0, 7); c.fill(); c.fillRect(110, 325, 40, 120); c.beginPath(); c.arc(230, 290, 32, 0, 7); c.fill(); c.fillRect(210, 318, 44, 130); c.fillStyle = '#fff'; c.font = '600 22px "PB Mono", monospace'; c.fillText('Thu 7:41 PM', 30, 520); phoneTex.needsUpdate = true; }
const rGrade = s => baseGrade(s, { bloom: 0.3, tint: 'rgba(160,190,230,0.2)', vig: 0.4 });
const rel2 = (J, f, s2, u) => J.hc.clone().add(ap(J.Y, f, s2, u));
// 0-1.8 the roof at lunch, wind: he holds out the phone to Bram
shot(0, 1.8, 'a', (k, t) => { const { KJ, BJ } = roof(t); const c = KJ.hc.clone().lerp(BJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.6, 2.4, 0.4)), c.clone().add(V3(0, 0, -0.2)), 24); out3d(); rGrade(1); });
// 1.8-5.0 the photo: a wet window, two shapes behind it
shot(1.8, 5.0, 'b1', (k, t) => { const { BJ } = roof(t); look(BJ.hc.clone().lerp(PHONE.position, 0.55).add(V3(0, 0, 0.05)), PHONE.position.clone(), 44); out3d(); rGrade(2);
  g.save(); const iw = 330, ih = 696, ix = W - iw - 160, iy = 190; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
// 5.0-8.4 Kirito: "Dax's back room. What else is it?"
shot(5.0, 8.4, 'b2', (k, t) => { const { KJ } = roof(t); K_FACE[0][1] = [1.8, flap('kirito', t, 'talk', 'watch')]; look(rel2(KJ, 1.0, -0.35, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 34); out3d(); rGrade(3); });
// 8.4-13.0 Bram chews, looks at the photo, at the girls passing: 0, 0, 0. "You know my number with every girl here? Zero."
shot(8.4, 13.0, 'c', (k, t) => { const { BJ } = roof(t, ['roof', 'K', 'bram', 'girl0', 'girl1', 'girl2']); for (const [i, gl2] of GIRLS.entries()) { const Jg = poseP(gl2, t); numAt(N[i], Jg.hc.clone(), 0, ss((t - 9.6 - i * 0.2) / 0.15), 1.4); }
  look(rel2(BJ, -1.1, 0.35, 0.25), RO.clone().add(V3(-3.2, -0.6, 1.3)), 26); out3d(); rGrade(4); });
// 13.0-18.6 "I'm happy with my zeros. When a girl laughs at my joke, I know it's real."
shot(13.0, 18.6, 'd1', (k, t) => { const { BJ } = roof(t); look(rel2(BJ, 1.05, 0.3, -0.05), BJ.hc.clone().add(V3(0, 0, 0.02)), 36 + k * 0.6); out3d(); rGrade(5); });
// 18.6-24.2 "You've lived with a calculator for three months. When did you last look at her face?" over Bram's shoulder on Kirito
shot(18.6, 22.0, 'd2', (k, t) => { const { KJ, BJ } = roof(t); look(rel2(BJ, -0.5, 0.45, 0.15), KJ.hc.clone().add(V3(0, 0, 0.05)), 32); out3d(); rGrade(6); });
shot(22.0, 24.2, 'd3', (k, t) => { const { BJ } = roof(t); look(rel2(BJ, 0.95, 0.35, -0.02), BJ.hc.clone().add(V3(0, 0, 0.02)), 38); out3d(); rGrade(6); });
// 24.2-28.4 Kirito: "Easy for you. Nobody's ever been a hundred for you."
shot(24.2, 28.4, 'e', (k, t) => { const { KJ } = roof(t); K_FACE[0][3] = [24.4, flap('kirito', t, 'talk', 'irrit')]; look(rel2(KJ, 1.0, 0.3, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 36); out3d(); rGrade(7); });
// 28.4-31.4 Bram: "Nobody's ever been sixty-four for me either."
shot(28.4, 31.4, 'f', (k, t) => { const { BJ } = roof(t); look(rel2(BJ, 0.95, 0.4, -0.05), BJ.hc.clone().add(V3(0, 0, 0.02)), 38); out3d(); rGrade(8); });
// 31.4-33.7 HOLD: Kirito, silent, the phone slowly lowering
shot(31.4, 33.7, 'g', (k, t) => { const { KJ } = roof(t); look(rel2(KJ, 1.25, -0.45, -0.45), KJ.hip.clone().add(V3(0, 0, 0.3)), 28); out3d(); rGrade(9); sadGrade(0.3); });
// 33.7-37.9 "You try to remember her face. You remember a number." eyes closed; a ghost of the 100 instead of a face
shot(33.7, 37.9, 'h', (k, t) => { const { KJ } = roof(t, ['roof', 'K']); look(rel2(KJ, 1.05, 0.0, 0.05), KJ.hc.clone().add(V3(0, 0, 0.12)), 32 + k); out3d(); rGrade(10);
  const a = ss((t - 36.1) / 0.4); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = (0.3 + 0.55 * a) * (0.85 + 0.15 * Math.sin(t * 13)); g.filter = `blur(${(1 - a) * 18}px)`; drawNum(g, W * 0.5, H * 0.13, 100, 1.5); g.restore(); });
// 37.9-46.8 the fact (1989): two strangers, two minutes of eye contact; a sticker over the two friends on the roof
shot(37.9, 46.8, 'i', (k, t) => { const { KJ, BJ } = roof(t); const c = KJ.hc.clone().lerp(BJ.hc, 0.5); if (t < 40.9) look(c.clone().add(ap(KJ.Y, -1.2, 2.6, 0.6)), c.clone().add(V3(0, 0, -0.1)), 24 + k * 1.2); else look(c.clone().add(ap(KJ.Y, 0.4 + (t - 40.9) * 0.06, 1.5, 0.05)), c.clone().add(V3(0, 0, 0.0)), 30); out3d(); rGrade(11);
  FX.sticker(t, { t0: 38.4, t1: 46.3, big: '2 minutes', cap: 'of eye contact: strangers felt more love', src: 'Kellerman, Lewis & Laird, 1989', at: [W * 0.64, H * 0.26], ang: -0.08, w: 820 }); });
// 46.8-50.7 "In three months, you have not given her two minutes."
shot(46.8, 50.7, 'j', (k, t) => { const { KJ } = roof(t, ['roof', 'K']); look(rel2(KJ, 0.9, -0.2, 0.05), KJ.hc.clone().add(V3(0, 0, 0.02)), 40 + k); out3d(); rGrade(12); sadGrade(0.4); });
// ---- 50.7-68.6 his room, night: he sits on the floor by the window; phone face down; the cat comes down and sits against his leg: 3 -> 4
const SILL = BO.clone().add(V3(0.45, 1.25, 0.62)), FLOOR = BO.clone().add(V3(0.05, -0.55, 0));
function catAt(t) { const u = ss((t - 54.6) / 1.1); const p = SILL.clone().lerp(BO.clone().add(V3(-0.2, -0.6, 0)), u); p.z += Math.sin(Math.PI * u) * 0.25; const walk = ss((t - 55.8) / 1.2); p.add(V3(0.1 * walk, -0.12 * walk, 0)); CAT.position.copy(p);
  CAT.rotation.z = t < 55.8 ? -2.0 : lerp(-2.0, -1.0, walk); CAT.userData.pose(t, t > 56.5 ? 0.6 : null); return CAT.localToWorld(V3(0.1, 0, 0.35)); }
function room(t) { setLook('bed'); show('bed', 'K', 'cat'); BED.live(t); const KJ = poseK(t, [FLOOR, Math.PI / 2 + 0.2], [[0, add(KFLOOR, { hp: 0.2 })], [52.0, add(KFLOOR, { hp: 0.2, RH: [0.5, -0.1, 0.32], cR: 0.6 })], [53.2, add(KFLOOR, { hp: 0.15, RH: [0.42, -0.14, 0.42] }), 'io'], [99, add(KFLOOR, { hp: 0.15 })]]);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hip.clone(); if (t < 52.6) phoneAt(pa.clone().add(V3(0, 0, 0.05)), KJ.hc.clone()); else { PHONE.position.copy(FLOOR.clone().add(V3(-0.45, -0.05, 0.006))); PHONE.rotation.set(Math.PI, 0, 0.4); PHONE.visible = true; }
  const ch = catAt(t); numAt(N[0], ch, t < 58.6 ? 3 : 4, ss((t - 51.5) / 0.2), popAt(t, [58.6]), 0.22); return { KJ, ch }; }
const bGrade = s => { BED.grade(s); };
shot(50.7, 54.6, 'k1', (k, t) => { const { KJ } = room(t); look(BO.clone().add(V3(-1.2, -1.45, 1.3)), BO.clone().add(V3(0.3, 0.3, 0.4)), 24); out3d(); bGrade(13); });
shot(54.6, 57.6, 'k2', (k, t) => { const { ch } = room(t); look(BO.clone().add(V3(-0.9, -1.5, 0.8)), ch.clone().add(V3(0, 0, -0.1)), 30); out3d(); bGrade(14); });
shot(57.6, 60.9, 'k3', (k, t) => { const { KJ, ch } = room(t); const c = ch.clone().lerp(KJ.hc, 0.4); look(ch.clone().add(V3(1.0, -1.1, 0.45)), c.clone(), 30 + k); out3d(); bGrade(15); });
// 60.9-64.9 "Four. For the first time in two years." the cat close, the 4
shot(60.9, 64.9, 'l1', (k, t) => { const { ch } = room(t); look(ch.clone().add(V3(0.5, -0.7, 0.12)), ch.clone().add(V3(0, 0, 0.06)), 34); out3d(); bGrade(16); });
// 64.9-68.6 "You did not call it. You did not check." his face, soft, in the dark
shot(64.9, DUR, 'l2', (k, t) => { const { KJ } = room(t); look(rel2(KJ, 0.75, -0.35, 0.05), KJ.hc.clone(), 34 + k); out3d(); bGrade(17); });

console.log('lm07 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
