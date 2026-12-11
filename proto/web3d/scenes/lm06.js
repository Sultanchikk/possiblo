// lm06 "Eighty-two" (loyalty_meter chunk 6): "I'm at my aunt's", 93 -> 82; following her in the rain to the pawn shop; goodnight.
const CHUNK = 6;
//#include scenes/data/lm_tl.js
DUR = LM_TL['6'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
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
  buildTown(); buildVolcano(); townLights(); townSetVariant('rain_red');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  if (TOWN_LIVE.lights && TOWN_LIVE.lights.crater) TOWN_LIVE.lights.crater.intensity = 0; if (TOWN_LIVE.lights && TOWN_LIVE.lights.glow) TOWN_LIVE.lights.glow.intensity = 0;
  return { live: townLive, grade: townGrade, rain: townRain2d, zr: townZ };
});
const zr = TOWN.zr;
LM.pawn(V3(5.55, 63, zr(63)), 0); GRP.town = GRP.town.concat(GRP.pawn); delete GRP.pawn;
const PAWN = LM.sets.pawn;
// a street sign BIRCH ST at the corner
grab('town', () => { const sg = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#1f6a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.font = '900 72px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('BIRCH ST →', w / 2, 92); });
  const post = cyl(0.04, 3.0, toon('#5a5a62', '#16161a', { rim: '#fff' }), [-4.6, 40.12, zr(40) + 1.5], 0.003); scene.add(post);
  plane(1.2, 0.3, new THREE.MeshBasicMaterial({ map: sg }), V3(-4.6, 39.95, zr(40) + 2.7), V3(0, -1, 0)); });
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade, B: BEDROOM };
});

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(0.15, 20.6, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const DAX = person('dax', 'townsfolk', { seed: 91, female: false, s: 1.06, home: [V3(4.85, 64.9, zr(64.9)), Math.PI + 0.4], keys: [[0, P0({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip })]] }); CASTL.push(DAX);
const N = [makeNum(), makeNum()];
const HOOD = { hp: 0.15, lean: 0.06 };
K_FACE = [[[0, 'watch'], [6.4, 'stare', 0.2], [23.9, 'watch'], [41.2, 'lost', 0.8], [47.6, 'stare', 0.3], [53.8, 'lost'], [55.9, 'watch'], [64.5, 'lost', 0.6]], [3.1, 9.2, 15.6, 29.4, 38.0, 44.2, 50.1, 59.0, 66.4], [[0, 0, 0.4], [41.2, 0, 0.1], [55.9, 0, -0.5]]];
const miraVal = t => t < 2.95 ? 93 : 82;
// ---- the gate (end of the school corridor, grey light)
function gate(t) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 19.4, 0), Math.PI / 2], [[0, add(KST, { hp: -0.15 })]]);
  MIRA.home = [V3(0.1, 20.4, 0), -Math.PI / 2]; MIRA.keys = [[0, P0({ hp: 0.15, LH: [0.18, 0.08, 1.38], RH: [0.18, -0.08, 1.36], LHc: CURL.grip, RHc: CURL.grip })], [1.4, P0({ hp: 0.15, LH: [0.1, 0.2, 0.95], RH: [0.1, -0.2, 0.95] }), 'io']];
  MIRA.face = [[[0, 'normal, raised, ' + flap('mira', t, 'o', 'dash')]], [4.6], [[0, 0.35, -0.45]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), miraVal(t), 1, popAt(t, [2.95])); return { KJ, MJ }; }
const gGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.2, tint: 'rgba(110,130,160,0.45)', vig: 0.55 }); drainColour(0.45); };
shot(0, 1.8, 'a', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.55, 1.15, 0.0)), c.clone(), 24); out3d(); gGrade(1); });
shot(1.8, 6.37, 'b', (k, t) => { const { KJ, MJ } = gate(t); look(rel(KJ, -0.4, 0.8, 0.15), MJ.hc.clone().add(V3(0, 0, 0.2)), 30); out3d(); gGrade(2); shakeAt(t, 2.95, 10); });
shot(6.37, 10.0, 'c', (k, t) => { const { MJ } = gate(t); look(rel(MJ, 1.1 - k * 0.04, 0.45, -0.02), MJ.hc.clone().add(V3(0, 0, 0.16)), 30); out3d(); gGrade(3); });
// 10.0-17.6 every Thursday, six to nine: she walks away down the corridor; the caption; 82 over her
shot(10.0, 17.6, 'd', (k, t) => { setLook('school'); show('school', 'mira'); SCH.live(t); MIRA.home = [V3(0.1, 20.4, 0), -Math.PI / 2]; MIRA.keys = CK.walkKeys(10.2, 0, 14, { L: 0.6, T: 0.6, sw: 0.1 });
  MIRA.face = [[[0, 'normal, sad, dash']], [], []]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(0.4, 22.6, 1.6), MJ.hc.clone().add(V3(0, 0, -0.2)), 26); out3d(); gGrade(4); caption('THURSDAY · 6 – 9 PM', t, 10.2, 17.5, { size: 54, y: 120 }); });
// 17.6-23.9 his phone: the map, Birch Street, 12 min
function mapScreen(t) { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#e8e4dc'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 22; for (const y of [180, 380, 580]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 40); c.stroke(); } for (const x of [90, 250]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x - 30, h); c.stroke(); }
  c.fillStyle = '#2a2a2a'; c.font = '800 34px "PB Mono", monospace'; c.fillText('BIRCH ST', 110, 360); const u = clamp((t - 18.2) / 3, 0, 1); c.strokeStyle = '#6a3aa8'; c.lineWidth = 8; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(80, 690); c.lineTo(80, 600 - 200 * u); c.lineTo(80 + 150 * u, 400 - 10 * u); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#6a3aa8'; c.beginPath(); c.arc(80, 690, 14, 0, 7); c.fill(); c.fillStyle = '#ff3b4a'; c.beginPath(); c.arc(230, 390, 16, 0, 7); c.fill(); c.fillStyle = '#1a1a22'; c.beginPath(); c.roundRect(20, 30, w - 40, 70, 20); c.fill(); c.fillStyle = '#fff'; c.font = '800 34px "PB Mono", monospace'; c.fillText('Birch St · 12 min', 34, 78); phoneTex.needsUpdate = true; }
shot(17.6, 23.9, 'e', (k, t) => { setLook('school'); show('school'); const cp = V3(0.4, 15.2, 1.5), pp = V3(0.4, 14.85, 1.42); phoneAt(pp, cp, 0.05); mapScreen(t); look(cp, pp, 40); out3d(); gGrade(5); });
// ---- 23.9-35.9 SILENT: night and rain; he follows; she passes Birch Street; Dax holds the back door; two shapes behind the wet window
const KFOLLOW = CK.walkKeys(23.6, 0, 30, { L: 0.55, T: 0.62, sw: 0.1, base: add(KST, HOOD) });
const MWALK = CK.walkKeys(23.6, 0, 40, { L: 0.62, T: 0.58, sw: 0.1, base: P0({ hp: 0.1 }) });
function street(t, names = ['town', 'K', 'mira', 'dax']) { setLook('town'); show(...names); TOWN.live(t); }
const rain = (t, a = 0.6) => { TOWN.rain(Math.floor(t * 30)); FX.vignette(0.55); };
const sGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.45, tint: 'rgba(80,90,170,0.35)', vig: 0.6 }); };
shot(23.9, 27.0, 'f1', (k, t) => { street(t); const KJ = poseK(t, [V3(-3.9, 30, zr(30)), Math.PI / 2], KFOLLOW); MIRA.home = [V3(-4.1, 36, zr(36)), Math.PI / 2]; MIRA.keys = MWALK; MIRA.face = [[[0, 'normal, sad, dash']], [], []]; const MJ = poseP(MIRA, t); poseP(DAX, t);
  numAt(N[0], MJ.hc.clone(), 82, 0.85); look(rel(KJ, -1.4, 0.3, 0.25), KJ.hc.clone().add(ap(KJ.Y, 3, 0, -0.3)), 26); out3d(); sGrade(6); rain(t); });
shot(27.0, 30.0, 'f2', (k, t) => { street(t); MIRA.home = [V3(-4.1, 36, zr(36)), Math.PI / 2]; MIRA.keys = MWALK; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(-2.6, 37.2, zr(37.2) + 1.6), V3(-4.3, 40.0, zr(40) + 1.8), 30); out3d(); sGrade(7); rain(t); });
shot(30.0, 33.0, 'f3', (k, t) => { street(t, ['town', 'mira', 'dax']); MIRA.home = [V3(3.9, 60.5, zr(60.5)), Math.PI / 2 - 0.2]; MIRA.keys = CK.walkKeys(30.0, 0, 6, { L: 0.6, T: 0.6, sw: 0.1 }); const MJ = poseP(MIRA, t);
  DAX.keys = [[0, P0({ lean: -0.02, LH: [0.5, 0.22, 1.25], LHc: CURL.grip, hyw: 0.3 })]]; poseP(DAX, t); numAt(N[0], MJ.hc.clone(), 82);
  look(V3(3.6, 59.0, zr(59) + 1.3), V3(4.75, 64.6, zr(64.6) + 1.2), 30); out3d(); sGrade(8); rain(t); });
shot(33.0, 35.9, 'f4', (k, t) => { street(t, ['town']); const wpos = PAWN.window(); look(wpos.clone().add(V3(-3.2, -0.8, 0.1)), wpos.clone(), 52 + k);
  out3d(); sGrade(9); const p = FX.project(wpos); g.save(); g.fillStyle = 'rgba(30,14,20,0.92)'; const lean = Math.sin(t * 0.6) * 6;
  g.beginPath(); g.ellipse(p[0] - 60, p[1] - 60 + lean, 34, 38, 0, 0, 7); g.fill(); g.fillRect(p[0] - 80, p[1] - 30 + lean, 44, 120); g.beginPath(); g.ellipse(p[0] + 60, p[1] - 70 - lean, 38, 42, 0, 0, 7); g.fill(); g.fillRect(p[0] + 40, p[1] - 36 - lean, 48, 130);
  g.fillStyle = 'rgba(255,220,150,0.6)'; g.beginPath(); g.arc(p[0], p[1] - 150, 26, 0, 7); g.fill(); g.restore(); drawNum(g, p[0] - 60, p[1] - 150, 82, 0.9); rain(t); });
// 35.9-41.2 "Not her aunt's. Dax's back room. Three hours." he stands across the road under a streetlamp, hood up, watching the window
const K_WATCH = [V3(-3.9, 62.5, zr(62.5)), -0.05];
shot(35.9, 41.2, 'g', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, [[0, add(KST, HOOD)]]); look(rel(KJ, -1.3, 0.45, 0.25), PAWN.window().clone().add(V3(0, 0, -0.3)), 26 + k * 0.6); out3d(); sGrade(10); rain(t); });
// 41.2-47.6 "You do not knock. You stand in the rain and count the ticks. A hundred and eighty of them."
shot(41.2, 47.6, 'h', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, [[0, add(KST, HOOD)]]); look(rel(KJ, -1.8, 1.1, 0.5), PAWN.window().clone(), 24); out3d(); sGrade(11); rain(t);
  FX.odometer(t, { t0: 41.4, value: 180, suffix: ' ticks', at: [W * 0.3, H * 0.22], size: 104, dur: 4.6, hold: 1.4 }); });
// 47.6-53.8 at nine she walks out alone and wipes her eyes with her sleeve
shot(47.6, 53.8, 'i', (k, t) => { street(t, ['town', 'mira']); MIRA.home = [V3(4.7, 64.6, zr(64.6)), Math.PI + 0.6]; MIRA.keys = [[0, P0({ hp: 0.25 })], [48.6, P0({ hp: 0.3, RH: [0.26, -0.04, 1.4], RHc: CURL.relax, RHr: 1.2 }), 'io'], [50.6, P0({ hp: 0.3, RH: [0.26, -0.04, 1.4], RHr: 1.2 })], [51.4, P0({ hp: 0.25 }), 'io']];
  MIRA.face = [[[0, 'closed, sad, dash'], [51.5, 'normal, sad, dash', 0.3]], [], []]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 82);
  look(rel(MJ, 1.6, -0.4, -0.1), MJ.hc.clone().add(V3(0, 0, -0.1)), 32); out3d(); sGrade(12); rain(t); });
// 53.8-55.9 HOLD: him alone under the streetlamp; cold, purple
shot(53.8, 55.9, 'j', (k, t) => { street(t, ['town', 'K']); const KJ = poseK(t, K_WATCH, [[0, add(KST, HOOD)]]); look(KJ.hc.clone().add(V3(1.6, -2.2, 0.9)), KJ.hc.clone().add(V3(0, 0, -0.4)), 28); out3d(); sGrade(13); rain(t); sadGrade(1.0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,100,200,0.5)'; g.fillRect(0, 0, W, H); g.restore(); });
// ---- 55.9-70.7 later, his bed: he types "who is he", deletes; "I saw you", deletes; sends "goodnight". His number for her drops two points.
const BEDO = BED.B.o;
function typed(t) { const steps = [[56.1, 'who is he'], [58.1, ''], [59.4, 'I saw you'], [61.4, ''], [62.7, 'goodnight']]; let s = ''; for (const [a, txt] of steps) if (t >= a) { const n = Math.floor((t - a) / 0.09); s = txt === '' ? '' : txt.slice(0, n); } return t > 63.6 ? '' : s; }
function room(t) { setLook('bed'); show('bed', 'K'); BED.live(t); const KJ = poseK(t, [BEDO.clone().add(V3(-0.2, 0.3, 0)), Math.PI], [[0, add(KST, { hp: 0.3, RH: [0.32, -0.05, 1.2], cR: 0.6, LH: [0.05, 0.2, 0.74] })]]);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone(); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone()); phoneScreen('text', t, { title: 'Mira', typed: typed(t), msgs: t > 63.6 ? [['goodnight', true]] : [] }); return KJ; }
shot(55.9, 64.5, 'k1', (k, t) => { const KJ = room(t); look(rel(KJ, -0.55, -0.4, 0.25), KJ.hc.clone().add(V3(0, 0, -0.2)), 28); out3d(); BED.grade(14);
  g.save(); const iw = 420, ih = 887, ix = W - iw - 200, iy = 100; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
shot(64.5, DUR, 'k2', (k, t) => { const KJ = room(t); numAt(N[1], KJ.hc.clone(), t < 66.0 ? 91 : 89, t > 66.0 && t < 66.15 ? 0.4 : 1, popAt(t, [66.0])); look(rel(KJ, 1.4 - k * 0.05, 0.2, 0.05), KJ.hc.clone().add(V3(0, 0, 0.18)), 30); out3d(); BED.grade(15); sadGrade(0.5); });

console.log('lm06 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
