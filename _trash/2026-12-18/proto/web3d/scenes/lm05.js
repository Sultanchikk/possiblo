// lm05 "Ninety-three" (loyalty_meter chunk 5): the explanation (blueprint), the mirror, eleven messages, 93, the list, the subscribe gag.
const CHUNK = 5;
//#include scenes/data/lm_tl.js
DUR = LM_TL['5'].dur; SMEAR_MIN = 9; K_BLIND = false; K_BAND = false; CALM = 1;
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
const BED = await loadSet('bed', async () => {
//#include sets/bedroom.js
  bedroomBuild(V3(30, 0, 0)); bedroomShow(true);
  return { live: bedroomLive, grade: bedroomGrade, B: BEDROOM };
});
// a small bathroom at (700, 0, 0): tiled wall behind her, a light bar, the sink; the camera stands where the mirror is
await loadSet('bath', async () => { const O = V3(700, 0, 0);
  const tiles = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#cfe0dc'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9ab4ae'; c.lineWidth = 4; for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(4, 3);
  plane(4, 3, toon('#ffffff', '#6a8a84', { map: tiles, rimAmt: 0 }), V3(O.x, O.y - 1.2, 1.5), V3(0, 1, 0)); plane(3, 3, toon('#ffffff', '#6a8a84', { map: tiles, rimAmt: 0 }), V3(O.x - 1.2, O.y, 1.5), V3(1, 0, 0));
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), toon('#d8d0c8', '#7a726a', { rimAmt: 0 })); fl.position.copy(O); scene.add(fl);
  const towel = box(0.5, 0.06, 0.7, toon('#e88aa8', '#7a2a48', { rim: '#ffe0ea' }), [O.x - 0.6, O.y - 1.15, 1.3], 0.005); scene.add(towel);
  const L = new THREE.PointLight(hex('#fff4e0'), 10, 5, 1.5); L.position.set(O.x, O.y + 0.6, 2.2); scene.add(L); const L2 = new THREE.PointLight(hex('#c8e0ff'), 4, 4, 1.5); L2.position.set(O.x - 0.8, O.y - 0.6, 1.8); scene.add(L2);
  scene.background = hex('#cfe0dc'); scene.fog = null; LM.sets.bath = { O }; });
LOOKS.bath = { bg: hex('#cfe0dc'), fog: null };

// ================================================================ acting kit (acting pass 2026-12-11, the bar: lm10 ACT): hand-acted keys, life off, timed to the words
const KS = kw => add(KST, Object.assign({ life: 0 }, kw)), MS = kw => SITP(Object.assign({ life: 0 }, kw));
Object.assign(EMO, { kCheck: { lid: 0.08, tilt: -0.15, lidB: 0.02, open: 1.06, pup: 0.8, lx: 0, ly: 0.8, by: 0.116, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'flat' },
  kFake: { lid: 0.18, tilt: -0.1, lidB: 0.14, open: 1, pup: 0.85, lx: 0, ly: 0, by: 0.11, bin: 0.006, bout: 0, arch: 0.01, mouth: 'smile' },
  kSusp: { lid: 0.42, tilt: 0.3, lidB: 0.14, open: 1, pup: 0.7, lx: 0, ly: 0.6, by: 0.098, bin: -0.016, bout: 0.006, arch: 0, mouth: 'flat' },
  kDoubt: { lid: 0.3, tilt: -0.35, lidB: 0.08, open: 1, pup: 0.85, lx: -0.5, ly: 0.1, by: 0.104, bin: 0.024, bout: -0.01, arch: 0.004, mouth: 'down' } });

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(700, 0, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const N = [makeNum()];
const BATH = LM.sets.bath.O;
K_FACE = [[[0, 'calm'], [31.3, 'kCheck', 0.12], [32.1, 'kFake', 0.2], [33.2, 'calm', 0.3], [35.45, 'kCheck', 0.12], [36.4, 'kFake', 0.25], [37.7, 'stare', 0.3], [38.9, 'kSusp', 0.4], [40.05, 'kSusp', 0.1], [41.6, 'watch'],
  [52.45, 'kDoubt', 0.2], [53.9, 'kDoubt', 0.1], [54.9, 'kCheck', 0.2], [56.0, 'watch', 0.3], [62.7, 'stare', 0.1], [63.5, 'kDoubt', 0.2]],
  [33.5, 37.7, 40.0, 45.0, 50.3, 53.85, 58.4, 63.45], [[31.3, 0, 0.8], [32.1, 0.1, 0.05], [35.45, 0, 0.8], [36.4, 0.1, 0.05], [37.7, 0, 0.75], [40.05, 0.3, 0.6], [40.6, -0.3, 0.6], [41.6, 0.0, -0.6], [52.45, -0.6, 0.0], [53.2, -0.6, -0.3], [54.9, 0, 0.8], [56.0, 0, 0.1], [62.7, 0.0, 0.0], [63.5, -0.6, -0.3]]];
// ---- 0.3-11.97 the explanation on a blueprint: her head, a gauge with a "?" inside; YOU vs HERSELF on a scale that tips toward HERSELF
shot(0, 11.97, 'a', (k, t) => { show(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const bp = FX.blueprint(t, { t0: 0, title: 'LOYALTY INDEX', sub: 'HOW IT READS' });
  const cx = 560, cy = 520; bp.circle(cx, cy - 40, 200, ss((t - 0.4) / 0.8), { w: 6 }); bp.line([[cx - 90, cy + 150], [cx - 70, cy + 280], [cx + 70, cy + 280], [cx + 90, cy + 150]], ss((t - 0.8) / 0.6));
  bp.label('WHY?', cx, cy - 40, ss((t - 3.2) / 0.3), { size: 72 }); if (t > 4.6) bp.line([[cx - 120, cy - 120], [cx + 120, cy + 40]], ss((t - 4.6) / 0.3), { w: 10, color: '#ff6a7a' });
  bp.label('THE METER DOES NOT KNOW WHY', cx, 200, ss((t - 3.3) / 0.4), { size: 34 }); bp.label('IT ONLY KNOWS THE ANSWER', cx, 880, ss((t - 5.7) / 0.4), { size: 34 });
  const bx = 1380, by = 560, tilt = 0.32 * ss((t - 10.4) / 0.8) + 0.05 * Math.sin(clamp(t - 11.2, 0, 1) * 9) * Math.exp(-clamp(t - 11.2, 0, 9) * 3); bp.line([[bx, by + 260], [bx, by]], ss((t - 7.8) / 0.4), { w: 6 }); bp.line([[bx - 80, by + 260], [bx + 80, by + 260]], ss((t - 7.8) / 0.4), { w: 6 });
  const ax = Math.cos(tilt) * 260, ay = Math.sin(tilt) * 260; bp.line([[bx - ax, by - ay], [bx + ax, by + ay]], ss((t - 8.0) / 0.4), { w: 6 });
  bp.label('YOU', bx - ax, by - ay - 50, ss((t - 8.6) / 0.3), { size: 40 }); bp.label('HERSELF', bx + ax, by + ay - 50, ss((t - 10.5) / 0.3), { size: 40, color: '#ffb060', glow: '#ff7a20' });
  bp.label('THIS SECOND', bx, by + 330, ss((t - 9.0) / 0.3), { size: 30 }); });
// ---- 11.97-22.9 the mirror: she practises a face; calm, neutral, pleasant; the number goes down anyway
// the mirror: she leans in, presses her cheeks, breathes; "Calm." the breath out; "Neutral." the chin levels; "Pleasant." a forced smile, a tilt; the smile holds too long and slips;
// the tick (95): a flinch, the eyes up to the number, the hands grip the sink, the head drops
const SINK = { LH: [0.3, 0.2, 0.95], RH: [0.3, -0.2, 0.95], LHc: CURL.relax, RHc: CURL.relax }, CHEEK = { LH: [0.25, 0.13, 1.37], RH: [0.25, -0.13, 1.37], LHc: CURL.open, RHc: CURL.open };
const mirrorKeys = [[0, MP({ hp: 0.04, lean: 0.06, ...SINK })], [12.0, MP({ hp: 0.04, lean: 0.06, ...SINK })], [12.6, MP({ hp: 0.0, lean: 0.14, ...SINK }), 'io'], [13.2, MP({ hp: 0.02, lean: 0.12, ...CHEEK }), 'io'], [13.8, MP({ hp: 0.0, lean: 0.13, hr: 0.05, ...CHEEK }), 'io'],
  [14.4, MP({ hp: 0.02, lean: 0.1, shrug: 0.3, ...SINK }), 'io'], [15.0, MP({ hp: 0.06, lean: 0.08, hr: 0.04, shrug: -0.3, ...SINK }), 'io'], [15.8, MP({ hp: 0.05, lean: 0.08, hr: 0.02, shrug: -0.25, ...SINK }), 'io'],
  [16.2, MP({ hp: 0.0, lean: 0.07, hr: 0.0, shrug: 0.0, ...SINK }), 'snap'], [17.0, MP({ hp: -0.02, lean: 0.07, hr: 0.0, ...SINK }), 'io'], [17.45, MP({ hp: -0.04, lean: 0.06, hr: 0.12, shrug: 0.2, ...SINK }), 'snap'], [18.4, MP({ hp: -0.04, lean: 0.06, hr: 0.13, shrug: 0.22, ...SINK }), 'io'],
  [19.3, MP({ hp: -0.03, lean: 0.06, hr: 0.12, shrug: 0.18, ...SINK }), 'io'], [20.2, MP({ hp: 0.02, lean: 0.05, hr: 0.05, shrug: 0.05, ...SINK }), 'io'], [21.1, MP({ hp: 0.02, lean: 0.05, ...SINK }), 'io'],
  [21.25, MP({ hp: -0.15, lean: 0.0, shrug: 0.35, ...SINK }), 'snap'], [21.8, MP({ hp: -0.25, lean: 0.02, shrug: 0.2, ...SINK }), 'io'], [22.4, MP({ hp: 0.3, lean: 0.12, slump: 0.6, shrug: -0.2, LH: [0.33, 0.21, 0.93], RH: [0.33, -0.21, 0.93], LHc: CURL.grip, RHc: CURL.grip }), 'io'], [23.0, MP({ hp: 0.33, lean: 0.13, slump: 0.65, shrug: -0.25, LH: [0.33, 0.21, 0.93], RH: [0.33, -0.21, 0.93], LHc: CURL.grip, RHc: CURL.grip }), 'io']];
function bath(t) { setLook('bath'); show('bath', 'mira'); MIRA.home = [BATH.clone().add(V3(0, -0.6, 0)), Math.PI / 2]; MIRA.keys = mirrorKeys;
  MIRA.face = [[[0, 'normal, sad, dash'], [13.2, 'normal, sad, grim', 0.2], [14.4, 'closed, level, dash', 0.2], [15.0, 'sleepy, level, dash', 0.3], [16.2, 'normal, level, dash', 0.06], [17.45, 'normal, raised, smile', 0.06],
    [19.6, 'normal, sad, smile', 0.4], [20.3, 'normal, sad, dash', 0.3], [21.25, 'wide, sad, dash', 0.05], [22.3, 'closed, sad, dash', 0.3]], [12.4, 16.1, 17.3, 19.9], [[0, 0, 0.05], [21.3, 0, 0.8], [22.2, 0, -0.5]]]; return poseP(MIRA, t); }
function mirrorFrame(a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = '#e8eef2'; g.lineWidth = 40; g.strokeRect(20, 20, W - 40, H - 40); g.strokeStyle = 'rgba(30,40,50,0.6)'; g.lineWidth = 6; g.strokeRect(42, 42, W - 84, H - 84);
  g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.12; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(W * 0.62, 40); g.lineTo(W * 0.72, 40); g.lineTo(W * 0.4, H - 40); g.lineTo(W * 0.3, H - 40); g.fill(); g.restore(); }
shot(11.97, 18.6, 'b1', (k, t) => { const J = bath(t); look(J.hc.clone().add(V3(0, 0.9, 0.02)), J.hc.clone().add(V3(0, 0, -0.02)), 32 + k * 0.8); out3d(); baseGrade(21, { bloom: 0.3, vig: 0.35 }); mirrorFrame(); });
shot(18.6, 22.9, 'b2', (k, t) => { const J = bath(t); const v = t < 21.2 ? 96 : 95; numAt(N[0], J.hc.clone(), v, 1, popAt(t, [21.2]));
  look(J.hc.clone().add(V3(0.3, 1.35, 0.1)), J.hc.clone().add(V3(0, 0, 0.12)), 32); out3d(); baseGrade(22, { bloom: 0.3, vig: 0.45 }); mirrorFrame(); });
// ---- 22.9-31.29 her room at night: she sits on the edge of the bed staring at nothing; the phone on the nightstand lights up again and again
const B0 = BED.B.o, BEDP = BED.B.bed;
const msgs = [['you ok?', true, 23.2], ['where are you?', true, 24.0], ['?', true, 24.6], ['send a pic', true, 25.3], ['mira', true, 26.0], ['hello?', true, 26.6], ['??', true, 27.2]];
// her room: the phone buzzes again - a flinch, a look at it; she does not pick it up; arms around herself; "always in her room": the head goes down
const LAPH = { LH: [0.25, 0.2, 0.86], RH: [0.25, -0.2, 0.86], LHc: CURL.relax, RHc: CURL.relax };
const M_ROOM = [[0, MS({ hp: -0.1, lean: 0.02, ...LAPH })], [22.9, MS({ hp: -0.1, lean: 0.02, ...LAPH })], [24.0, MS({ hp: -0.04, hyw: 0.05, lean: 0.03, ...LAPH }), 'io'], [25.2, MS({ hp: -0.12, hyw: -0.04, lean: 0.02, ...LAPH }), 'io'], [26.4, MS({ hp: -0.05, lean: 0.03, ...LAPH }), 'io'],
  [27.2, MS({ hp: -0.08, lean: 0.03, ...LAPH }), 'io'], [27.4, MS({ hp: 0.1, hyw: 0.55, lean: 0.0, shrug: 0.3, ...LAPH }), 'out'], [28.3, MS({ hp: 0.12, hyw: 0.5, shrug: 0.2, ...LAPH }), 'io'],
  [29.1, MS({ hp: 0.15, hyw: 0.05, lean: 0.12, shrug: 0.35, LH: [0.18, -0.06, 1.0], RH: [0.17, 0.1, 1.05], LHc: CURL.grip, RHc: CURL.grip }), 'io'], [30.3, MS({ hp: 0.38, hyw: 0.0, lean: 0.16, shrug: 0.3, slump: 0.4, LH: [0.18, -0.06, 0.99], RH: [0.17, 0.1, 1.04], LHc: CURL.grip, RHc: CURL.grip }), 'io'],
  [31.3, MS({ hp: 0.4, lean: 0.17, shrug: 0.25, slump: 0.5, LH: [0.18, -0.06, 0.99], RH: [0.17, 0.1, 1.04], LHc: CURL.grip, RHc: CURL.grip }), 'io']];
function room(t) { setLook('bed'); show('bed', 'mira'); BED.live(t); MIRA.home = [BEDP.clone().add(V3(0.5, -0.25, 0)), Math.PI + 0.1]; MIRA.keys = M_ROOM;
  MIRA.face = [[[0, 'sleepy, sad, dash'], [27.35, 'normal, sad, dash', 0.08], [28.4, 'sleepy, sad, dash', 0.3], [29.6, 'closed, sad, dash', 0.4], [30.6, 'sleepy, sad, dash', 0.3]], [25.9, 28.3], [[0, 0, 0.3], [27.35, 0.7, -0.3], [28.4, 0, -0.4]]]; const J = poseP(MIRA, t); const buzz = msgs.some(m => t > m[2] && t < m[2] + 0.35);
  phoneAt(B0.clone().add(V3(0.3, 1.12, 0.62)).add(V3(buzz ? 0.004 * Math.sin(t * 90) : 0, 0, 0)), B0.clone().add(V3(0.3, 1.12, 2)), 0.2 + Math.PI); phoneScreen('chat', t, { title: 'Kirito', msgs }); return J; }
shot(22.9, 27.27, 'c1', (k, t) => { room(t); look(PHONE.position.clone().add(V3(-0.08, -0.18, 0.34)), PHONE.position.clone(), 40); out3d(); BED.grade(23);
  const p = FX.project(PHONE.position); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 600); gr.addColorStop(0, 'rgba(140,170,255,0.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  caption('11 MESSAGES · 9 MINUTES', t, 24.4, 27.2, { size: 48, y: H - 120 });
  g.save(); const iw = 300, ih = 633, ix = W - iw - 120, iy = 90; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
shot(27.27, 31.29, 'c2', (k, t) => { const J = room(t); look(J.hc.clone().add(V3(-1.3, -0.9, -0.05)), J.hc.clone().add(V3(0, 0.2, -0.1)), 30 + k * 0.6); out3d(); BED.grade(24); sadGrade(0.35); });
// ---- 31.29-41.62 the next morning at school: he looks over her head before he says hello: 93
// the gate: he looks over her head before hello; a fake bright hello with a little lift of the hand; "tired of being watched": her breath out, the eyes close, she looks away, the strap;
// "writes it down": his eyes go up again; "a name": they narrow; "somebody else": they search left and right; "real laugh?": doubt, a small shake of the head; "you checked anyway": up at us
const K_GATE = [[31.29, KS({ hp: -0.05, hyw: 0.1 })], [31.45, KS({ hp: -0.24, hyw: 0.08 }), 'io'], [32.1, KS({ hp: -0.02, hyw: 0.1, hr: 0.08, RH: [0.2, -0.24, 1.25], cR: 0.1 }), 'io'], [32.7, KS({ hp: 0.0, hyw: 0.1, hr: 0.06, RH: [0.22, -0.25, 1.28], cR: 0.1 }), 'io'],
  [33.4, KS({ hp: 0.02, hyw: 0.08, hr: 0.0 }), 'io'], [34.5, KS({ hp: 0.05, hyw: 0.12 }), 'io'], [35.45, KS({ hp: -0.22, hyw: 0.08 }), 'io'], [36.4, KS({ hp: 0.0, hyw: 0.1, hr: 0.05 }), 'io'], [37.75, KS({ hp: -0.2, hyw: 0.08 }), 'io'],
  [38.9, KS({ hp: -0.24, hyw: 0.06, lean: 0.06, shrug: 0.15 }), 'io'], [40.05, KS({ hp: -0.22, hyw: 0.18, lean: 0.06, shrug: 0.15 }), 'io'], [40.6, KS({ hp: -0.22, hyw: -0.06, lean: 0.06, shrug: 0.15 }), 'io'], [41.3, KS({ hp: -0.15, hyw: 0.08, lean: 0.04 }), 'io'],
  [41.62, KS({ hp: 0.35, RH: [0.32, -0.05, 1.18], cR: 0.6 }), 'io'], [52.4, KS({ hp: 0.3, hyw: 0.0 }), 'io'], [53.2, KS({ hp: 0.12, hyw: -0.15, hr: -0.05 }), 'io'], [53.9, KS({ hp: 0.12, hyw: 0.06 }), 'io'], [54.2, KS({ hp: 0.12, hyw: -0.08 }), 'io'], [54.5, KS({ hp: 0.1, hyw: 0.03 }), 'io'],
  [55.0, KS({ hp: -0.2, hyw: 0.06 }), 'io'], [56.05, KS({ hp: -0.18, hyw: 0.02 }), 'io'], [57.3, KS({ hp: -0.05, hyw: 0.1 }), 'io'], [58.6, KS({ hp: 0.1, hyw: -0.05 }), 'io'], [59.9, KS({ hp: -0.02, hyw: 0.08 }), 'io'], [61.2, KS({ hp: 0.1, hyw: -0.04 }), 'io'], [62.6, KS({ hp: 0.05, hyw: 0.0 }), 'io'], [62.8, KS({ hp: -0.12, hyw: 0.0, shrug: 0.2 }), 'out'], [63.5, KS({ hp: 0.15, hyw: -0.3, shrug: 0.0 }), 'io'], [64.9, KS({ hp: 0.2, hyw: -0.35 }), 'io']];
const MG = (kw) => MP(Object.assign({ lean: 0.03, LH: [0.1, 0.22, 0.86], RH: [0.12, -0.2, 0.92], RHc: CURL.hold }, kw));
const M_GATE = [[31.29, MG({ hp: 0.12 })], [31.6, MG({ hp: 0.02 }), 'io'], [32.3, MG({ hp: -0.08, hr: 0.04 }), 'io'], [33.0, MG({ hp: -0.05, hr: 0.03 }), 'io'],
  [33.5, MG({ hp: 0.12, lean: 0.06, shrug: -0.35, slump: 0.4 }), 'io'], [34.3, MG({ hp: 0.16, hyw: -0.45, lean: 0.06, shrug: -0.3, slump: 0.4 }), 'io'],
  [35.3, MG({ hp: 0.14, hyw: -0.4, slump: 0.3, RH: [0.12, -0.12, 1.16], RHc: CURL.grip }), 'io'], [35.9, MG({ hp: 0.12, hyw: -0.3, slump: 0.3, RH: [0.12, -0.13, 1.12], RHc: CURL.grip }), 'io'],
  [36.4, MG({ hp: 0.0, hyw: 0.0, slump: 0.2 }), 'io'], [37.4, MG({ hp: 0.04, hyw: 0.04, hr: 0.05, slump: 0.2 }), 'io'], [38.6, MG({ hp: 0.1, hyw: -0.1, slump: 0.25 }), 'io'], [39.9, MG({ hp: 0.05, hyw: 0.05, hr: 0.04, slump: 0.2 }), 'io'], [41.2, MG({ hp: 0.12, hyw: -0.12, slump: 0.25 }), 'io'],
  [42.5, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [43.8, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [45.1, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [46.4, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [47.7, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'],
  [49.0, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [50.3, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [51.6, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [52.9, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [54.2, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'],
  [55.5, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [56.8, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [58.1, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [59.4, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [60.7, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'],
  [62.0, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io'], [63.3, MG({ hp: 0.04, hyw: 0.06, slump: 0.2 }), 'io'], [64.9, MG({ hp: 0.12, hyw: -0.08, slump: 0.25 }), 'io']];
function gate(t) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], K_GATE);
  MIRA.home = [V3(0.15, 7.5, 0), -Math.PI / 2]; MIRA.keys = M_GATE; MIRA.face = [[[0, 'sleepy, sad, dash'], [31.6, 'normal, sad, dash', 0.15], [32.3, 'normal, level, smile', 0.25], [33.5, 'closed, sad, dash', 0.25], [34.3, 'sleepy, sad, dash', 0.3], [36.4, 'normal, sad, smile', 0.3], [37.6, 'sleepy, sad, dash', 0.4]], [34.1, 39.0], [[0, 0, -0.3], [31.6, 0, 0.05], [34.3, -0.6, -0.2], [36.4, 0, 0.05]]];
  const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 93, 1, popAt(t, [31.35])); return { KJ, MJ }; }
const sGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(120,160,230,0.35)', vig: 0.5 }); };
shot(31.29, 32.8, 'd1', (k, t) => { const { KJ, MJ } = gate(t); look(rel(KJ, -0.5, -0.5, 0.25), MJ.hc.clone().add(V3(0, 0, 0.12)), 28); out3d(); sGrade(25); });
shot(32.8, 37.75, 'd2', (k, t) => { const { KJ, MJ } = gate(t); actCam(rel(MJ, 1.65, 0.4, 0.05), MJ.hc.clone().add(V3(0, 0, 0.12)), 30, t); out3d(); sGrade(26); });
shot(37.75, 41.62, 'd3', (k, t) => { const { KJ } = gate(t); look(rel(KJ, 0.8, 0.3, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 38 + k); out3d(); sGrade(27); });
// ---- 41.62-56.05 his notes app: the list writes itself
shot(41.62, 52.43, 'e', (k, t) => { const { KJ } = gate(t); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.35)); show('school', 'K');
  poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], K_GATE); const pa2 = KC.o.glR ? KC.o.glR.position.clone() : pa;
  phoneAt(pa2.clone().add(V3(0, 0, 0.06)), kHead(t)); phoneScreen('notes', t, { clock: '7:52', lines: ['1. Thursdays', '2. phone face down', '3. laughed at Dax', '   real laugh?'], at: [43.3, 45.6, 48.6, 52.4] });
  const cp = V3(0.4 + 0.01 * Math.sin(t * 1.3), 8.6, 1.5 + 0.008 * Math.sin(t * 1.7)), pp = V3(0.4, 8.25, 1.4); phoneAt(pp, cp, 0.04); show('school'); look(cp, pp, 40); out3d(); sGrade(28); });
shot(52.43, 56.05, 'e2', (k, t) => { const { KJ } = gate(t); show('school', 'K'); look(rel(KJ, 0.8, 0.3, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 38 + k); out3d(); sGrade(30); });
// ---- 56.05-62.7 the channel gag: "YOUR LOYALTY TO THIS CHANNEL: LOADING..." a pill over the viewer, spinning; then he looks straight up at it
shot(56.05, 62.7, 'f', (k, t) => { g.fillStyle = '#0a0614'; g.fillRect(0, 0, W, H); FX.vignette(0.6);
  g.save(); g.translate(W / 2, H * 0.46); g.scale(1.9, 1.9); const a = ss(k / 0.25); g.globalAlpha = a; g.fillStyle = 'rgba(20,12,36,0.9)'; g.beginPath(); g.roundRect(-330, -90, 660, 180, 90); g.fill(); g.strokeStyle = '#b98aff'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(-200, 0, 46, t * 6, t * 6 + 4.2); g.stroke(); g.fillStyle = '#ffffff'; g.font = '800 64px "PB Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('loading' + '.'.repeat(1 + Math.floor(t * 2) % 3), -120, 4); g.restore();
  caption('YOUR LOYALTY TO THIS CHANNEL', t, 56.1, 62.6, { size: 64, y: H * 0.16 }); if (t > 58.9) { const pz = 1 + 0.3 * Math.exp(-(t - 58.9) * 9); g.save(); g.translate(W / 2, H * 0.8); g.scale(pz, pz); g.fillStyle = '#ff2a5a'; g.beginPath(); g.roundRect(-260, -60, 520, 120, 60); g.fill(); g.fillStyle = '#fff'; g.font = '900 64px "PB Big", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUBSCRIBE', 0, 4); g.restore(); } });
shot(62.7, DUR, 'g', (k, t) => { const { KJ } = gate(t); show('school', 'K'); const KJ3 = poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], K_GATE);
  look(rel(KJ3, 0.95 - k * 0.15, 0, 0.0), KJ3.hc.clone(), 32); out3d(); sGrade(29); });

console.log('lm05 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
