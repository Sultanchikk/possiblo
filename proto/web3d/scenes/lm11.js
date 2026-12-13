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
const XA = kw => MP(Object.assign({ hyw: -0.5, lean: 0.05, RH: [0.3, -0.12, 1.15], RHc: CURL.hold }, kw)), XB = kw => MP(Object.assign({ hyw: 0.4, RH: [0.3, -0.25, 1.2], RHc: CURL.open, LH: [0.3, 0.25, 1.15], LHc: CURL.open }, kw));
// the couple at the crossing: she shoves her phone at him on "no"; he throws his hands up, then drops them
const crossA = tf(31, { female: true, home: [V3(3.8, 26, zr(26)), Math.PI], keys: [[0, XA({})], [6.15, XA({})], [7.3, XA({ hp: -0.04, RH: [0.31, -0.12, 1.19] }), 'io'], [8.5, XA({ hp: 0.02, hyw: -0.45 }), 'io'], [9.0, XA({ hyw: -0.55, lean: 0.09, RH: [0.4, -0.1, 1.26] }), 'out'], [9.8, XA({ hyw: -0.45, lean: 0.06, RH: [0.34, -0.11, 1.2] }), 'io'], [10.6, XA({ hp: 0.06, hyw: -0.5 }), 'io'], [99, XA({ hp: 0.06, hyw: -0.5 })]], face: [[[0, 'normal, frown, shout']], [9.6], []] });
const crossB = tf(32, { female: false, home: [V3(3.9, 26.8, zr(26.8)), Math.PI], keys: [[0, XB({})], [6.15, XB({})], [7.5, XB({ hp: 0.04, RH: [0.3, -0.24, 1.16] }), 'io'], [8.7, XB({ hp: -0.02 }), 'io'], [9.6, XB({ hyw: 0.35, hp: -0.1, shrug: 0.3, RH: [0.25, -0.3, 1.4], LH: [0.25, 0.3, 1.38] }), 'out'], [10.3, XB({ hyw: 0.42, hp: 0.1, shrug: -0.2, RH: [0.15, -0.22, 0.95], LH: [0.15, 0.22, 0.93], RHc: CURL.relax, LHc: CURL.relax }), 'io'], [99, XB({ hyw: 0.42, hp: 0.1, shrug: -0.2, RH: [0.15, -0.22, 0.95], LH: [0.15, 0.22, 0.93], RHc: CURL.relax, LHc: CURL.relax })]], face: [[[0, 'normal, frown, o']], [10.2], []] });
const TM = kw => MP(Object.assign({ hp: -0.25, hyw: 0.2, RH: [0.25, -0.1, 1.05], RHc: CURL.point, LH: [0.05, 0.22, 0.8] }, kw));
// the man under the window: watches it, marks the glass on the tick, keeps waiting
const tickMan = tf(61, { female: false, home: [V3(4.3, 21.5, zr(21.5)), Math.PI + 0.3], keys: [[0, TM({})], [21.6, TM({})], [22.4, TM({ hp: -0.29, hr: 0.04, RH: [0.27, -0.08, 1.09] }), 'io'], [23.0, TM({ hp: -0.3, hyw: 0.25, RH: [0.42, -0.02, 1.45] }), 'out'], [23.6, TM({ hp: -0.22, RH: [0.3, -0.08, 1.12] }), 'io'], [24.6, TM({ hp: -0.27, hr: 0.05, RH: [0.26, -0.1, 1.06] }), 'io'], [25.6, TM({ hp: -0.2, hr: -0.03, LH: [0.1, 0.2, 0.84] }), 'io'], [99, TM({ hp: -0.2, hr: -0.03, LH: [0.1, 0.2, 0.84] })]], face: [[[0, 'normal, sad, dash']], [23.5], [[0, 0, 0.6]]] });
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
// ================================================================ ACTING (helper pass; pattern lm10 ACT)
// Kirito: the tick goes off over him: the eyes twitch up, the shoulders tense, he keeps his eyes down. "You look into her eyes": the head comes up to her eyes and stays;
// "What are you looking at?" a smile, no answer; "You do not look": the eyes start up and he keeps them on her; "She takes your hand": his hand opens and closes on hers;
// the tick: a flick of the eyes, a smile; the end: he turns to the camera, a brow on "how long until you looked?".
// Mira: turns to him; startled that he looks at her eyes; shy; hand to her chest on her line, a small laugh; takes his hand, squeezes.
const KGP = kw => KP(Object.assign({ hp: -0.05 }, kw)), KHD = { LH: [0.42, 0.08, 0.98], cL: 0.55 };
const KGK = [[0, KGP({})], [17.4, KGP({ hp: 0.02, hyw: 0.05 }), 'io'], [18.75, KGP({ hp: -0.04, hyw: 0.05, shrug: 0.22 }), 'out'], [19.3, KGP({ hp: 0.07, hyw: 0.02, shrug: 0.1 }), 'io'], [20.4, KGP({ hp: 0.04, hr: 0.05 }), 'io'], [21.6, KGP({ hp: 0.06 }), 'io'],
  [26.1, KGP({ hp: 0.06, hr: 0.02 })], [26.6, KGP({ hp: -0.04 }), 'io'], [27.6, KGP({ hp: -0.05, hr: 0.05 }), 'io'], [28.8, KGP({ hp: -0.03, hr: 0.07, lean: 0.05 }), 'io'], [29.9, KGP({ hp: -0.07, hr: 0.04, lean: 0.05 }), 'io'],
  [30.9, KGP({ hp: -0.04, hr: 0.09, lean: 0.05 }), 'io'], [31.9, KGP({ hp: -0.02, hr: 0.1, lean: 0.04, shrug: 0.12 }), 'io'], [32.9, KGP({ hp: -0.05, hr: 0.05, lean: 0.04 }), 'io'], [34.0, KGP({ hp: -0.06, hr: 0.09 }), 'io'],
  [35.1, KGP({ hp: -0.03, hr: 0.04 }), 'io'], [36.1, KGP({ hp: -0.08, hr: 0.04, shrug: 0.14 }), 'io'], [36.6, KGP({ hp: -0.04, hr: 0.07 }), 'io'], [37.7, KGP({ hp: -0.05, hr: 0.05 }), 'io'],
  [38.4, KGP({ hp: 0.0, hr: 0.05, LH: [0.42, 0.08, 0.98], cL: 0.15 }), 'io'], [38.8, KGP({ hp: 0.03, hr: 0.05, ...KHD }), 'io'], [39.9, KGP({ hp: -0.02, hr: 0.08, ...KHD }), 'io'], [40.05, KGP({ hp: -0.07, hr: 0.06, ...KHD }), 'out'],
  [40.6, KGP({ hp: -0.02, hr: 0.09, ...KHD }), 'io'], [41.9, KGP({ hp: -0.04, hr: 0.11, ...KHD }), 'io'], [43.1, KGP({ hp: 0.0, hr: 0.07, ...KHD }), 'io'], [44.3, KGP({ hp: -0.04, hr: 0.1, ...KHD }), 'io'], [46.8, KGP({ hp: -0.02, hr: 0.08, ...KHD }), 'io'],
  [48.0, KGP({ hp: 0.0, hyw: -1.25, twist: -0.35, ...KHD }), 'io'], [48.9, KGP({ hp: -0.03, hyw: -1.22, twist: -0.35, hr: 0.05, ...KHD }), 'io'], [49.6, KGP({ hp: -0.07, hyw: -1.25, twist: -0.35, hr: 0.08, shrug: 0.12, ...KHD }), 'io'],
  [50.4, KGP({ hp: -0.03, hyw: -1.26, twist: -0.35, hr: 0.11, ...KHD }), 'io'], [51.3, KGP({ hp: -0.05, hyw: -1.24, twist: -0.35, hr: 0.07, ...KHD }), 'io'], [99, KGP({ hp: -0.05, hyw: -1.24, twist: -0.35, hr: 0.07, ...KHD })]];
Object.assign(EMO, { kTick: { lid: 0.1, tilt: -0.1, lidB: 0.02, open: 1.08, pup: 0.8, lx: 0, ly: 0, by: 0.118, bin: 0.012, bout: -0.004, arch: 0.012, mouth: 'flat' },
  kOpen: { lid: 0.12, tilt: -0.25, lidB: 0.06, open: 1.06, pup: 1.1, lx: 0, ly: 0, by: 0.114, bin: 0.014, bout: -0.004, arch: 0.012, mouth: 'flat' },
  kWarm: { lid: 0.28, tilt: -0.3, lidB: 0.16, open: 1, pup: 1.06, lx: 0, ly: 0, by: 0.11, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'smile' },
  kKnow: { lid: 0.3, tilt: -0.05, lidB: 0.14, open: 1, pup: 1, lx: 0, ly: 0, by: 0.106, bin: 0.0, bout: 0.0, arch: 0.008, mouth: 'smile' },
  kBrow: { lid: 0.16, tilt: 0.1, lidB: 0.06, open: 1.04, pup: 1, lx: 0, ly: 0, by: 0.12, bin: -0.004, bout: 0.004, arch: 0.016, mouth: 'flat' } });
// weight shifts: every acted key of his alternates the hips by 2 cm (hold, shift, hold)
KGK.forEach((k, i) => { if (k[0] >= 17 && k[0] < 90) k[1].hy = (i % 2 ? 0.02 : -0.02); });
const MGK = [[0, MP({ hp: 0.1, hyw: -0.6 })], [17.4, MP({ hp: 0.1, hyw: -0.6 })], [18.6, MP({ hp: 0.19, hyw: -0.46, hr: 0.05 }), 'io'], [19.8, MP({ hp: 0.07, hyw: -0.63 }), 'io'], [21.0, MP({ hp: 0.12, hyw: -0.57 }), 'io'],
  [26.2, MP({ hp: 0.1, hyw: -0.6 })], [26.9, MP({ hp: -0.05, hyw: 0.0 }), 'io'], [27.6, MP({ hp: -0.08, shrug: 0.15 }), 'io'], [28.6, MP({ hp: -0.04, hr: -0.05, shrug: 0.05 }), 'io'], [29.8, MP({ hp: -0.07, hr: -0.08 }), 'io'],
  [30.9, MP({ hp: -0.03, hr: -0.1, shrug: 0.1 }), 'io'], [31.65, MP({ hp: 0.02, hr: -0.12, shrug: 0.2, LH: [0.2, 0.12, 1.08], LHc: CURL.relax }), 'io'], [32.3, MP({ hp: -0.02, hr: -0.08, shrug: 0.15, LH: [0.2, 0.12, 1.1] }), 'io'],
  [32.9, MP({ hp: 0.05, hr: -0.1, LH: [0.06, 0.2, 0.85] }), 'io'], [34.0, MP({ hp: -0.03, hr: -0.07 }), 'io'], [35.2, MP({ hp: -0.06, hr: -0.04 }), 'io'], [36.4, MP({ hp: -0.02, hr: -0.09 }), 'io'], [37.7, MP({ hp: -0.05, hr: -0.06 }), 'io'],
  [38.4, MP({ hp: 0.0, hr: -0.06, RH: [0.5, -0.06, 1.02], RHc: CURL.relax }), 'io'], [38.8, MP({ hp: 0.04, hr: -0.07, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [40.0, MP({ hp: -0.03, hr: -0.04, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'],
  [41.2, MP({ hp: 0.01, hr: -0.1, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [42.4, MP({ hp: -0.04, hr: -0.06, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [43.6, MP({ hp: 0.0, hr: -0.09, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'],
  [46.8, MP({ hp: -0.03, hr: -0.06, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [48.2, MP({ hp: 0.02, hyw: 0.25, hr: -0.04, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [49.4, MP({ hp: -0.02, hyw: 0.2, hr: -0.08, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'],
  [50.6, MP({ hp: 0.02, hyw: 0.24, hr: -0.05, RH: [0.5, -0.06, 1.02], RHc: CURL.grip }), 'io'], [99, MP({ hp: 0.02, hyw: 0.24, hr: -0.05, RH: [0.5, -0.06, 1.02], RHc: CURL.grip })]];
MGK.forEach((k, i) => { if (k[0] >= 17 && k[0] < 90) k[1].hy = (i % 2 ? -0.02 : 0.02); });
const MGF = [[[0, 'normal, level, dash'], [26.9, 'normal, raised, dash', 0.3], [27.6, 'wide, raised, dash', 0.15], [28.6, 'normal, raised, smile, blush', 0.5], [32.9, 'happy, raised, smile, blush', 0.2], [33.6, 'normal, level, smile, blush', 0.4],
  [38.8, 'normal, sad, smile, blush', 0.4], [41.9, 'happy, level, smile, blush', 0.5], [43.5, 'normal, level, smile, blush', 0.5]], [29.0, 32.7, 35.4, 38.9, 41.0, 45.2, 49.5], [[0, -0.5, 0], [26.9, 0, 0.05], [48.2, 0.4, 0]]];
K_FACE = [[[0, 'calm'], [18.75, 'kTick', 0.08], [19.4, 'calm', 0.4], [26.1, 'kOpen', 0.4], [28.6, 'soft', 0.6], [36.1, 'kOpen', 0.2], [36.7, 'soft', 0.4], [38.8, 'kWarm', 0.5], [40.05, 'kOpen', 0.1], [40.6, 'kWarm', 0.3],
  [46.8, 'calm', 0.6], [48.3, 'kKnow', 0.4], [49.6, 'kBrow', 0.2], [50.6, 'kKnow', 0.4]], [3.0, 13.4, 19.25, 25.2, 30.8, 36.45, 40.4, 44.1, 49.9],
  [[0, 0.2, 0.0], [18.75, 0, 0.5], [19.2, 0, -0.1], [26.1, 0, 0.05], [36.1, 0, 0.35], [36.45, 0, 0.0], [40.05, 0, 0.3], [40.4, 0, 0.0], [46.8, 0, 0], [48.0, 0, 0]]];
function gate(t, names = ['school', 'K', 'mira']) { setLook('school'); show(...names); SCH.live(t); const KJ = poseK(t, KG, KGK);
  MIRA.keys = MGK; MIRA.face = MGF;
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
// Bram finishes the joke (punchline gesture), grins while she laughs, glances up at her 0 on "Zero", turns to us with a shrug and an open palm: "Real laugh, though."
const BRB = kw => MP(Object.assign({ RH: [0.3, -0.18, 1.12], RHc: CURL.open, LH: [0.05, 0.22, 0.8] }, kw));
const BRK = [[0, BRB({ hp: 0.0, RH: [0.32, -0.16, 1.2] })], [11.1, BRB({ hp: 0.0, RH: [0.32, -0.16, 1.2] })], [11.4, BRB({ hp: 0.05, RH: [0.38, -0.12, 1.08] }), 'out'], [11.8, BRB({ hp: -0.02, hyw: 0.05, shrug: 0.15, RH: [0.3, -0.18, 1.05] }), 'io'],
  [12.15, BRB({ hp: -0.2, hyw: -0.15, RH: [0.25, -0.2, 0.95] }), 'io'], [12.8, BRB({ hp: -0.1, hyw: 0.35, RH: [0.25, -0.2, 0.95] }), 'io'], [13.35, BRB({ hp: 0.0, hyw: 0.9, shrug: 0.3, RH: [0.36, -0.26, 1.12] }), 'out'],
  [14.0, BRB({ hp: 0.03, hyw: 0.88, hr: 0.08, shrug: 0.1, RH: [0.36, -0.24, 1.12] }), 'io'], [14.9, BRB({ hp: 0.0, hyw: 0.85, hr: 0.06, RH: [0.3, -0.2, 1.05] }), 'io'], [99, BRB({ hp: 0.0, hyw: 0.85, hr: 0.06, RH: [0.3, -0.2, 1.05] })]];
const GLB = kw => MP(Object.assign({ LH: [0.2, 0.1, 1.08], LHc: CURL.relax }, kw));
const GLK = [[0, GLB({ hp: 0.05, LH: [0.05, 0.22, 0.8] })], [11.1, GLB({ hp: 0.05, LH: [0.05, 0.22, 0.8] })], [11.4, GLB({ hp: -0.18, lean: -0.08, shrug: 0.3 }), 'out'], [11.6, GLB({ hp: -0.12, lean: -0.06, shrug: 0.05 }), 'io'],
  [11.8, GLB({ hp: -0.2, lean: -0.08, shrug: 0.3 }), 'io'], [12.0, GLB({ hp: -0.13, lean: -0.06, shrug: 0.05 }), 'io'], [12.25, GLB({ hp: -0.16, lean: -0.07, shrug: 0.25 }), 'io'],
  [12.6, GLB({ hp: -0.04, lean: -0.02, hr: 0.08, LH: [0.18, 0.12, 1.0] }), 'io'], [13.3, GLB({ hp: 0.02, hr: 0.06, LH: [0.1, 0.2, 0.86] }), 'io'], [14.2, GLB({ hp: -0.02, hr: 0.1, LH: [0.08, 0.21, 0.84] }), 'io'], [99, GLB({ hp: -0.02, hr: 0.1, LH: [0.08, 0.21, 0.84] })]];
function bramScene(t) { setLook('school'); show('school', 'bram', 'girl'); SCH.live(t);
  BRAM.keys = BRK; BRAM.face = [[[0, 'happy, level, smile'], [12.15, 'normal, raised, smile', 0.2], [13.35, 'happy, raised, smile', 0.2]], [13.0], [[0, -0.6, 0], [12.1, -0.4, 0.5], [12.8, 0.5, 0.1], [13.3, 0.8, 0]]];
  GIRL.keys = GLK;
  GIRL.face = [[[0, 'normal, raised, smile'], [11.4, 'closed, raised, o', 0.1]], [], []];
  const BJ = poseP(BRAM, t), GJ = poseP(GIRL, t); numAt(N[0], GJ.hc.clone(), 0, 1, popAt(t, [11.5])); return { BJ, GJ }; }
shot(11.1, 13.3, 'e1', (k, t) => { const { BJ, GJ } = bramScene(t); const c = BJ.hc.clone().lerp(GJ.hc, 0.5); void c; actCam(BJ.hc.clone().add(V3(-0.1, -0.6, -0.02)), GJ.hc.clone().add(V3(0, 0, 0.1)), 28, t); out3d(); sGrade(5); tickRing(t, TICKS[3], W * 0.36, H * 0.16); });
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
shot(26.1, 29.8, 'i1', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); actCam(c.clone().add(ap(KJ.Y, 0.0, 1.15, -0.06)), c.clone().add(V3(0, 0, -0.06)), 32 + k * 0.8, t); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(10); });
shot(29.8, 31.6, 'i2', (k, t) => { const { KJ, MJ } = gate(t); actCam(rel(KJ, -0.55, -0.45, 0.06), MJ.hc.clone().add(V3(0, 0, -0.04)), 40, t); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(11); });
// 31.6-33.27 Mira: "What are you looking at?"
shot(31.6, 33.27, 'j', (k, t) => { const { MJ } = gate(t); actCam(rel(MJ, 0.85, 0.22, -0.04), MJ.hc.clone().add(V3(0, 0, -0.02)), 40, t); numAt(N[0], MJ.hc.clone(), 93, 0.9, 1, 0.48); out3d(); sGrade(12); });
// 33.27-37.7 "You do not know what her number says right now. You do not look." his eyes on hers; he does not answer
shot(33.27, 37.7, 'k', (k, t) => { const { KJ, MJ } = gate(t); void MJ; actCam(rel(KJ, 0.75, -0.42, -0.05), KJ.hc.clone().add(V3(0, 0, -0.1)), 32 + k * 0.6, t); out3d(); sGrade(13); });
// 37.7-41.9 "She takes your hand. Somewhere above you, a tick. You do not count it." the hands; the tick above the frame
shot(37.7, 40.0, 'l1', (k, t) => { const { KJ, MJ } = gate(t); const hp = MIRA.hands.R.palm.position.clone().lerp(KC.o.glL ? KC.o.glL.position : KJ.hc, 0.5); look(hp.clone().add(ap(KJ.Y, 0.05, 0.55, 0.3)), hp.clone(), 36); out3d(); sGrade(14); tickRing(t, TICKS[7], W * 0.5, -40, 0.7); });
shot(40.0, 44.8, 'l2', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.0, 1.05 + k * 0.03, -0.04)), c.clone().add(V3(0, 0, -0.08)), 32); out3d(); sGrade(15); });
// 44.8-46.8 CARD: "YOUR LOYALTY TO THIS CHANNEL: STILL LOADING"
shot(44.8, 46.8, 'card', (k, t) => { show(); g.fillStyle = '#0a0614'; g.fillRect(0, 0, W, H); FX.vignette(0.6);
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
