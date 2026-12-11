// lm04 "The tick" (loyalty_meter chunk 4): the cinema, the cafe tests, the eleven-o'clock test. Times from LM_TL['4'].
const CHUNK = 4;
//#include scenes/data/lm_tl.js
DUR = LM_TL['4'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
gl.shadowMap.type = THREE.PCFShadowMap;
//#include lib/lmkit.js

scene.background = hex('#06040a'); scene.fog = null;
await loadSet('cinema', async () => { LM.cinema(); }); LOOKS.cinema = { bg: hex('#06040a'), fog: null };
await loadSet('cafe', async () => { LM.cafe(); }); LOOKS.cafe = { bg: hex('#d8e8f4'), fog: null };
const TOWN = await loadSet('town', async () => {
//#include sets/town.js
  buildTown(); buildVolcano(); townLights(); townSetVariant('dusk');
  { const kill = []; scene.traverse(o => { if (o.material && (o.material === TOWN_LIVE.volcM || o === TOWN_LIVE.lava || o === TOWN_LIVE.craterGlow || (TOWN_LIVE.lavaExtra || []).includes(o))) kill.push(o); }); for (const o of kill) o.parent && o.parent.remove(o); }
  return { live: townLive, grade: townGrade, zr: townZ };
});
const zr = TOWN.zr;
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade };
});
const CIN = LM.sets.cinema, CAF = LM.sets.cafe;

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: CIN.seat(3, 0.35), keys: [[0, SITP()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const POP = new THREE.Group(); scene.add(POP); GRP.mira.push(POP);
{ const tub = M(new THREE.CylinderGeometry(0.07, 0.05, 0.16, 14, 1, true), toon('#e8303a', '#6a0a10', { rim: '#ffd0d0' }), 0.004); tub.rotation.x = Math.PI / 2; tub.material.side = THREE.DoubleSide; POP.add(tub);
  for (let i = 0; i < 14; i++) { const k = M(new THREE.SphereGeometry(0.018, 6, 5), toon('#fff4d0', '#c8a060'), 0.002); k.position.set((Math.random() - 0.5) * 0.09, (Math.random() - 0.5) * 0.09, 0.08 + Math.random() * 0.03); POP.add(k); } }
const N = [makeNum(), makeNum()];
const K_SEAT = CIN.seat(3, -0.35);
K_FACE = [[[0, 'watch'], [8.95, 'stare', 0.1], [9.9, 'watch', 0.3], [18.4, 'calm'], [27.6, 'calm'], [33.5, 'watch', 0.3], [42.5, 'calm'], [51.0, 'watch', 0.4]],
  [4.1, 10.6, 14.4, 22.0, 31.8, 37.0, 45.3, 49.6, 53.2], [[0, 0.2, -0.7], [8.95, 0.6, 0.75], [9.9, 0.2, -0.7], [18.4, 0.3, 0.1], [27.8, 0.4, 0.6], [42.5, 0.0, -0.4], [51.0, -0.3, 0.1]]];
// ---- the cinema
function cinema(t) { setLook('cinema'); show('cinema', 'K', 'mira'); CIN.live(t);
  const KJ = poseK(t, K_SEAT, [[0, add(KSIT, { hp: 0.35, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82], cL: 0.5, cR: 0.5, hyw: 0.05 })], [8.95, add(KSIT, { hp: 0.35, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82], hyw: 0.05 })],
    [9.05, add(KSIT, { hp: -0.12, hyw: 0.55, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82] }), 'snap'], [9.9, add(KSIT, { hp: -0.12, hyw: 0.55, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82] })], [10.4, add(KSIT, { hp: 0.35, hyw: 0.05, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82] }), 'io'], [99, add(KSIT, { hp: 0.35, LH: [0.3, 0.06, 0.82], RH: [0.32, -0.04, 0.82] })]]);
  const eat = (Math.sin(t * 2.4) + 1) / 2 > 0.82;
  MIRA.home = CIN.seat(3, 0.35); MIRA.keys = [[0, SITP({ hp: -0.1, LH: [0.3, 0.1, 0.95], LHc: CURL.hold, RH: eat ? [0.22, -0.06, 1.38] : [0.32, -0.02, 1.0], RHc: CURL.pinch })]]; MIRA.face = [[[0, eat ? 'normal, level, o' : 'normal, level, smile']], [3.6, 7.2], []];
  const MJ = poseP(MIRA, t); POP.position.copy(MIRA.hands.L.palm.position).add(V3(0, 0, 0.06));
  const ph = KC.o.glR ? KC.o.glR.position.clone().lerp(KC.o.glL.position, 0.5) : KJ.hip.clone().add(V3(0.3, 0, 0.3)); phoneAt(ph.clone().add(V3(0, 0.06, 0.13)), KJ.hc.clone());
  timerScreen(t); return { KJ, MJ };
}
// the phone shows the minutes of the film; the seconds run to the next tick
function timerScreen(t) { const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0d0b14'; c.fillRect(0, 0, w, h); const sec = Math.floor(57 + (t - 5.5)); const s2 = clamp(sec, 50, 60);
  c.fillStyle = '#e8e4f0'; c.font = '800 120px "PB Mono", monospace'; c.textAlign = 'center'; c.fillText(s2 >= 60 ? '1:00' : '0:' + String(s2).padStart(2, '0'), w / 2, 380);
  c.fillStyle = '#8a8aa0'; c.font = '500 26px "PB Mono", monospace'; c.fillText('next tick', w / 2, 440); c.fillStyle = s2 >= 60 ? '#8affc8' : '#ff5aa8'; c.fillRect(40, 500, (w - 80) * clamp((s2 - 50) / 10, 0, 1), 10); phoneTex.needsUpdate = true; }
const cinGrade = s => { baseGrade(s, { bloom: 0.45, tint: 'rgba(90,120,220,0.3)', vig: 0.7 }); };
// 0-2.6 "You start waiting for the tick." his phone glows in his lap in the dark
shot(0, 2.6, 'a', (k, t) => { const { KJ } = cinema(t); const cp = KJ.hc.clone().add(V3(0.04, 0.27, 0.06)); phoneAt(PHONE.position.clone(), cp); look(cp, PHONE.position.clone(), 40); out3d(); cinGrade(1); });
// 2.6-5.5 SILENT: the two of them in the screen light: she eats popcorn and watches; he looks down at his lap
shot(2.6, 5.5, 'b1', (k, t) => { const { KJ, MJ } = cinema(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.2, 2.1, 0.1)), c.clone().add(V3(0, 0, -0.15)), 30); out3d(); cinGrade(2); });
// 5.5-8.95 insert: 0:57, 0:58, 0:59 ...
shot(5.5, 8.95, 'b2', (k, t) => { const { KJ } = cinema(t); const cp = KJ.hc.clone().add(V3(0.03, 0.27, 0.02)); phoneAt(PHONE.position.clone(), cp); look(cp, PHONE.position.clone(), 75); out3d(); cinGrade(3); });
// 8.95-9.9 at 1:00 his eyes jump over her head: 100. He breathes out
shot(8.95, 9.9, 'b3', (k, t) => { const { KJ, MJ } = cinema(t); numAt(N[0], MJ.hc.clone(), 100, 1, popAt(t, [9.0])); look(KJ.hc.clone().add(V3(-0.45, -0.55, 0.18)), MJ.hc.clone().add(V3(0, 0, 0.28)), 30); out3d(); cinGrade(4); });
// 9.9-11.8 the film light flickers on her face; she does not see him
shot(9.9, 11.8, 'b4', (k, t) => { const { MJ } = cinema(t); look(MJ.hc.clone().add(V3(-0.05, 0.75, -0.02)), MJ.hc.clone(), 40); out3d(); cinGrade(5); });
// 11.8-18.4 "A ninety-four minute film. Ninety-four ticks. You did not see one scene." from behind them: the film runs; a counter of ticks runs to 94
shot(11.8, 18.4, 'c', (k, t) => { const { KJ, MJ } = cinema(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(V3(0.0, -1.8 + k * 0.12, 0.4)), CIN.O.clone().add(V3(0, 9, 3.0)), 24 + k * 1.2); out3d(); cinGrade(6);
  FX.odometer(t, { t0: 13.2, value: 94, suffix: ' ticks', at: [W * 0.5, H * 0.2], size: 96, dur: 3.0, hold: 1.8 }); });
// ---- the cafe
const K_CAF = CAF.bench(-1), M_CAF = CAF.bench(1);
function cafe(t, kIn = true) { setLook('cafe'); show('cafe', 'mira', ...(kIn ? ['K'] : [])); let KJ = null;
  if (kIn) KJ = poseK(t, K_CAF, [[0, add(KSIT, { hp: 0.0, LH: [0.38, 0.12, 0.84], RH: [0.4, -0.1, 0.86], hyw: 0 })], [27.8, add(KSIT, { hp: -0.12, hyw: 0.0 })], [33.6, add(KSIT, { hp: -0.3, hyw: 0.0 }), 'io'], [99, add(KSIT, { hp: -0.3 })]]);
  MIRA.home = M_CAF; MIRA.keys = t < 33.6 ? [[0, SITP({ hp: 0.25, LH: [0.34, 0.06, 1.02], RH: [0.34, -0.06, 1.02], LHc: CURL.hold, RHc: CURL.hold })], [27.0, SITP({ hp: 0.0, LH: [0.34, 0.1, 0.86], RH: [0.34, -0.1, 0.86] }), 'io']]
    : [[0, SITP({ hp: 0.0 })], [34.0, SITP({ hp: 0.0 })], [35.0, SITP({ hp: -0.5, lean: -0.02 }), 'io'], [38.6, SITP({ hp: -0.5 })], [39.3, SITP({ hp: 0.05 }), 'io']];
  MIRA.face = [[[0, 'normal, level, smile'], [30.6, 'normal, raised, ' + flap('mira', t, 'o', 'smile'), 0.05], [33.8, 'normal, level, smile', 0.3], [39.0, 'normal, sad, dash', 1.0]], [24.4, 36.6, 41.8], [[34.2, 0, 0.9], [39.1, 0.3, 0.1]]];
  const MJ = poseP(MIRA, t); return { KJ, MJ }; }
const cafGrade = s => baseGrade(s, { bloom: 0.3, tint: 'rgba(255,190,120,0.18)', vig: 0.4 });
// 18.4-20.4 "Then come the tests." the cafe: the booth by the window
shot(18.4, 20.4, 'd', (k, t) => { cafe(t); look(CAF.O.clone().add(V3(2.6, 0.4, 1.6)), CAF.O.clone().add(V3(0.5, 1.9, 0.9)), 26); out3d(); cafGrade(7); });
// 20.4-23.3 "You leave your phone unlocked, to see if she looks." his phone face up on the table, unlocked; she scrolls her own
shot(20.4, 23.3, 'e1', (k, t) => { const { MJ } = cafe(t, false); phoneAt(CAF.O.clone().add(V3(0.25, 1.82, 0.79)), CAF.O.clone().add(V3(0.25, 1.82, 2.0)), 0.3); phoneScreen('chat', t, { title: 'Bram', msgs: [['u coming tmrw?', false], ['yeah', true]] });
  look(CAF.O.clone().add(V3(0.05, 1.3, 1.15)), CAF.O.clone().add(V3(0.3, 2.0, 0.92)), 30); out3d(); cafGrade(8); });
// 23.3-26.7 "She does not. You check her anyway." the restroom door, a gap, his eye in it
shot(23.3, 26.7, 'e2', (k, t) => { cafe(t, false); setLook('cafe'); show('cafe', 'mira', 'K'); poseK(t, [CAF.door.clone().add(V3(-0.62, 0.2, -1.0)), Math.PI / 2 - 0.2], [[0, add(KST, { lean: 0.18, hyw: 0.35, twist: 0.2, RH: [0.3, -0.25, 1.22], cR: 0.3 })]]);
  look(CAF.O.clone().add(V3(1.2, 2.2, 1.45)), CAF.door.clone().add(V3(0.0, 0.0, 0.45)), 34); out3d(); cafGrade(9); });
// 26.7-33.6 back at the table: "A girl from art class asked me out today." / "Okay. And what did you say?"
shot(26.7, 30.4, 'f1', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100); K_FACE[0].length; look(MJ.hc.clone().add(V3(-0.3, -0.3, 0.0)), KJ.hc.clone().add(V3(0, 0, 0.0)), 34); out3d(); cafGrade(10); });
shot(30.4, 33.6, 'f2', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100); look(KJ.hc.clone().add(V3(0.25, 0.35, 0.05)), MJ.hc.clone().add(V3(0, 0, 0.22)), 34); out3d(); cafGrade(11); });
// 33.6-38.7 "There is no girl from art class..." his eyes stay up; she follows his gaze up to the empty air over her own head
shot(33.6, 38.7, 'g', (k, t) => { const { KJ, MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), 100, ss((t - 34.6) / 0.3)); look(MJ.hc.clone().add(V3(0.35, -0.9, -0.15)), MJ.hc.clone().add(V3(0, 0, 0.28)), 32); out3d(); cafGrade(12); });
// 38.7-42.5 "Ninety-seven. She saw where your eyes went." close on her: the smile goes; 100 -> 97
shot(38.7, 42.5, 'h', (k, t) => { const { MJ } = cafe(t); numAt(N[0], MJ.hc.clone(), t < 40.0 ? 100 : 97, 1, popAt(t, [40.0])); look(MJ.hc.clone().add(V3(0.3, -0.95, 0.0)), MJ.hc.clone().add(V3(0, 0, 0.26)), 36); out3d(); cafGrade(13); });
// ---- eleven at night: she runs up the street in slippers (seen from his dark window), then his face in the phone light
const RUN = CK.walkKeys(42.2, 0, 30, { L: 0.95, T: 0.3, sw: 0.06, lift: 0.08, base: P0({ lean: 0.22, LH: [0.15, 0.25, 1.0], RH: [0.15, -0.25, 1.0], LHc: CURL.fist, RHc: CURL.fist }) });
shot(42.5, 48.1, 'i', (k, t) => { setLook('town'); show('town', 'mira'); TOWN.live(t); MIRA.home = [V3(1.5, 12, zr(12)), Math.PI / 2]; MIRA.keys = RUN; MIRA.face = [[[0, 'wide, sad, o']], [], [[0, 0, 0.3]]]; const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 100);
  look(V3(-2.2, 28, zr(28) + 4.2), MJ.hc.clone().add(V3(0, 0.4, -0.3)), 44); out3d(); TOWN.grade(14); baseGrade(14, { bloom: 0.4, vig: 0.6 });
  g.save(); g.fillStyle = '#05040a'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 90, W, 90); g.fillRect(0, 0, 80, H); g.fillRect(W - 80, 0, 80, H); g.fillRect(W * 0.18 - 18, 0, 36, H); g.restore();
  caption('11:04 PM', t, 42.45, 46.5, { size: 64, y: 150, x: W * 0.62 }); });
// 48.1-55.9 "A hundred. You were not sick." / "You do not feel relief. You feel the next test coming." his face in the phone light, in the dark room
const BEDO = V3(30, 0, 0);
function room(t) { setLook('bed'); show('bed', 'K'); BED.live(t); const KJ = poseK(t, [BEDO.clone().add(V3(-0.2, 0.3, 0)), Math.PI], [[0, add(KST, { hp: 0.3, RH: [0.32, -0.05, 1.2], cR: 0.6, LH: [0.05, 0.2, 0.74] })]]);
  const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.35)); phoneAt(pa.clone().add(V3(0, 0, 0.06)), KJ.hc.clone()); phoneScreen('chat', t, { title: 'Mira', msgs: [['head hurts. can you come?', true], ['on my way', false]] }); return KJ; }
shot(48.1, 51.0, 'j', (k, t) => { const KJ = room(t); look(KJ.hc.clone().add(V3(-0.7, 0.25, -0.02)), KJ.hc.clone().add(V3(0, 0, -0.06)), 34); out3d(); BED.grade(15);
  const p = FX.project(PHONE.position); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 520); gr.addColorStop(0, 'rgba(140,170,255,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); });
shot(51.0, DUR, 'k', (k, t) => { const KJ = room(t); look(KJ.hc.clone().add(V3(-0.75, -0.2 + k * 0.02, -0.02)), KJ.hc.clone().add(V3(0, 0, 0.0)), 32 + k * 1.2); out3d(); BED.grade(16); sadGrade(0.4); });

console.log('lm04 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
