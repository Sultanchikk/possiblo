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

// ================================================================ acting kit (acting pass 2026-12-11, the bar: lm10 ACT): hand-acted keys, life off, timed to the words
const KSP = kw => add(KSIT, Object.assign({ life: 0 }, kw));
// head/body acting over a base (walk keys or a function): only the fields of A() are replaced
const A = kw => Object.assign({ life: 0, hp: 0, hyw: 0, hr: 0, shrug: 0, slump: 0 }, kw);
const over = (base, acts) => t => { const p = typeof base === 'function' ? base(t) : keyed(base, t); const a = keyed(acts, t); for (const k in a) if (k[0] !== '_') p[k] = a[k]; return p; };
Object.assign(EMO, { kSmall: { lid: 0.2, tilt: -0.1, lidB: 0.1, open: 1, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.008, bout: 0, arch: 0.01, mouth: 'smile' },
  kRead: { lid: 0.42, tilt: 0, lidB: 0.04, open: 1, pup: 1, lx: 0, ly: -0.6, by: 0.1, bin: 0, bout: 0, arch: 0.006, mouth: 'flat' },
  kCheck: { lid: 0.08, tilt: -0.15, lidB: 0.02, open: 1.06, pup: 0.8, lx: 0, ly: 0.8, by: 0.116, bin: 0.014, bout: -0.004, arch: 0.01, mouth: 'flat' } });

// ================================================================ cast
const CAT = makeCat(); GRP.cat = [CAT]; CAT.position.set(3.45, 2.1, 0.96); CAT.rotation.z = Math.PI;
const MOM = person('mom', 'mother', { home: [V3(2.25, 2.62, 0), Math.PI / 2], keys: [[0, P0({ lean: 0.1, hp: 0.18, RH: [0.34, -0.12, 1.12], LH: [0.32, 0.12, 1.05], RHc: CURL.grip, LHc: CURL.relax })]], face: [[[0, 'normal, level, smile']], [3, 11, 19, 27, 36], []] }); CASTL.push(MOM);
// townsfolk: walkers (private), a couple holding hands (public numbers), the crossing couple, the moving-out couple, two gossips
const TF = [];
const tf = (seed, o) => { const ch = person('tf' + seed, 'townsfolk', Object.assign({ seed }, o)); CASTL.push(ch); TF.push(ch); return ch; };
const walkers = [11, 12, 13, 14, 15].map((s, i) => tf(s, { home: [V3(i % 2 ? 4.4 : -4.4, 6 + i * 3.2, zr(6 + i * 3.2)), i % 2 ? Math.PI / 2 : -Math.PI / 2], keys: CK.walkKeys(3.5 + i * 0.4, 0, 40, { L: 0.62, T: 0.55, sw: 0.1 }) }));
const CPL_WA = CK.walkKeys(7.4, 0, 40, { L: 0.6, T: 0.6, sw: 0.1, base: P0({ RH: [0.06, -0.3, 0.8] }) }), CPL_WB = CK.walkKeys(7.4, 0, 40, { L: 0.6, T: 0.6, sw: 0.1, base: P0({ LH: [0.06, 0.3, 0.8] }) });
// the hand-in-hand hands stay joined over the walk's arm swing
const cplHands = (wk, side) => t => { const p = keyed(wk, t); if (side === 'R') p.RH = [0.06, -0.3, 0.8]; else p.LH = [0.06, 0.3, 0.8]; return p; };
const cplA = tf(21, { female: true, home: [V3(-4.0, 34, zr(34)), -Math.PI / 2], keys: over(cplHands(CPL_WA, 'R'), [[0, A({ hp: 0.04, hyw: 0.05 })], [9.6, A({ hp: 0.05 })], [9.85, A({ hp: -0.32, shrug: 0.2 }), 'out'], [10.35, A({ hp: -0.05, hyw: -0.5, hr: -0.06 }), 'io'],
  [11.4, A({ hp: 0.0, hyw: -0.55, hr: -0.1 }), 'io'], [12.4, A({ hp: 0.02, hyw: -0.45, hr: -0.06 }), 'io'], [12.75, A({ hp: -0.18, hyw: -0.35, hr: 0.08, shrug: 0.25 }), 'out'], [13.2, A({ hp: 0.05, hyw: -0.5, hr: -0.2, shrug: 0.1 }), 'io'], [14.3, A({ hp: 0.06, hyw: -0.45, hr: -0.22 }), 'io'], [40, A({ hp: 0.06, hyw: -0.3, hr: -0.1 })]]),
  face: [[[0, 'normal, level, smile'], [9.85, 'normal, raised, o', 0.1], [10.35, 'happy, raised, smile', 0.2], [12.75, 'happy, raised, o', 0.1], [13.2, 'happy, level, smile', 0.25]], [9.0, 11.8, 14.0], [[9.8, 0, 0.8], [10.3, -0.6, 0], [12.4, -0.5, 0.1]]] });
const cplB = tf(22, { female: false, home: [V3(-4.6, 34, zr(34)), -Math.PI / 2], keys: over(cplHands(CPL_WB, 'L'), [[0, A({ hp: 0.05, hyw: -0.05 })], [9.7, A({ hp: 0.05 })], [9.95, A({ hp: -0.3, shrug: 0.15 }), 'out'], [10.6, A({ hp: 0.02, hyw: 0.45, hr: 0.04 }), 'io'],
  [11.6, A({ hp: 0.05, hyw: 0.5, hr: 0.08 }), 'io'], [12.6, A({ hp: 0.08, hyw: 0.42, hr: 0.05 }), 'io'], [13.3, A({ hp: 0.14, hyw: 0.5, hr: 0.12 }), 'io'], [14.3, A({ hp: 0.12, hyw: 0.45, hr: 0.1 }), 'io'], [40, A({ hp: 0.06, hyw: 0.2 })]]),
  face: [[[0, 'normal, level, dash'], [9.95, 'normal, raised, dash', 0.1], [10.6, 'normal, level, smile', 0.25], [12.8, 'happy, level, smile', 0.25]], [9.3, 12.2], [[9.9, 0, 0.8], [10.55, 0.6, 0], [12.7, 0.5, -0.1]]] });
const FOLD = { LH: [0.17, -0.1, 1.17], RH: [0.17, 0.1, 1.13], LHc: CURL.relax, RHc: CURL.relax }, DOWNH = { LH: [0.06, 0.2, 0.86], RH: [0.06, -0.2, 0.86], LHc: CURL.relax, RHc: CURL.relax };
const crossA = tf(31, { female: true, home: [V3(3.8, 26, zr(26)), Math.PI], keys: [[0, MP({ hyw: -0.3, hp: 0.05, ...DOWNH })], [28.5, MP({ hyw: -0.3, hp: 0.05, ...DOWNH })], [29.2, MP({ hyw: -0.45, hp: 0.12, ...DOWNH }), 'io'], [29.65, MP({ hyw: -0.75, hp: 0.25, lean: 0.04, ...DOWNH }), 'io'],
  [30.45, MP({ hyw: -0.6, hp: 0.05, lean: -0.08, shrug: 0.5, LH: [0.06, 0.2, 0.86], RH: [0.14, -0.03, 1.2], RHc: CURL.open }), 'out'], [31.1, MP({ hyw: -0.5, hp: 0.0, lean: -0.06, shrug: 0.4, LH: [0.06, 0.2, 0.86], RH: [0.15, -0.02, 1.19], RHc: CURL.grip }), 'io'],
  [31.7, MP({ hyw: 0.25, hp: 0.06, lean: -0.02, shrug: 0.3, ...FOLD }), 'io'], [32.5, MP({ hyw: 0.32, hp: 0.1, lean: -0.02, shrug: 0.2, ...FOLD }), 'io']] });
const crossB = tf(32, { female: false, home: [V3(3.9, 26.8, zr(26.8)), Math.PI], keys: [[0, MP({ hyw: 0.3, hp: 0.3, RH: [0.25, -0.1, 1.1], RHc: CURL.hold })], [28.5, MP({ hyw: 0.28, hp: 0.32, RH: [0.25, -0.1, 1.1], RHc: CURL.hold })], [29.15, MP({ hyw: 0.26, hp: 0.36, RH: [0.26, -0.1, 1.09], RHc: CURL.hold }), 'io'],
  [29.35, MP({ hyw: 0.2, hp: 0.3, shrug: 0.5, RH: [0.25, -0.12, 1.12], RHc: CURL.hold }), 'out'], [29.95, MP({ hyw: -0.1, hp: 0.25, shrug: 0.45, twist: -0.1, RH: [0.16, -0.26, 1.0], RHc: CURL.hold }), 'io'], [30.7, MP({ hyw: -0.15, hp: 0.15, shrug: 0.3, twist: -0.1, RH: [0.12, -0.26, 0.95], RHc: CURL.hold }), 'io'], [32.5, MP({ hyw: 0.2, hp: 0.05, shrug: 0.2, RH: [0.1, -0.24, 0.92], RHc: CURL.hold }), 'io']],
  face: [[[0, 'normal, level, dash'], [29.35, 'wide, raised, dash, sweat', 0.08], [30.7, 'normal, sad, grim, sweat', 0.2]], [28.9], [[29.3, 0, -0.4], [29.9, 0.7, 0]]] });
const box1 = new THREE.Group(); scene.add(box1); GRP.boxes = [box1]; { const bx = M(new THREE.BoxGeometry(0.5, 0.4, 0.38), toon('#c8a070', '#6a4a24', { rim: '#ffe0b0' }), 0.006); box1.add(bx); }
const box2 = box1.clone(); scene.add(box2); GRP.boxes.push(box2);
const BX = (z = 1.02, f = 0.32) => ({ LH: [f, 0.22, z], RH: [f, -0.22, z], LHc: CURL.grip, RHc: CURL.grip });
const moveA = tf(41, { female: true, home: [V3(-4.2, 21.6, zr(21.6)), 0], keys: [[0, MP({ lean: -0.04, hp: 0.15, ...BX() })], [54.5, MP({ lean: -0.04, hp: 0.15, ...BX() })], [54.85, MP({ lean: -0.07, hp: 0.1, hz: 0.77, ...BX(1.08, 0.3) }), 'out'], [55.4, MP({ lean: -0.05, hp: 0.2, ...BX(1.04) }), 'io'],
  [56.5, MP({ lean: -0.05, hp: 0.12, hyw: 0.45, ...BX(1.03) }), 'io'], [57.3, MP({ lean: -0.05, hp: 0.16, hyw: 0.5, ...BX(1.03) }), 'io'], [58.1, MP({ lean: -0.05, hp: 0.26, hyw: 0.1, slump: 0.4, ...BX(1.01) }), 'io'],
  [59.0, MP({ lean: -0.04, hp: 0.05, hyw: 0.55, slump: 0.2, ...BX(1.02) }), 'io'], [59.4, MP({ lean: -0.03, hp: 0.0, hyw: 0.6, slump: 0.1, ...BX(1.03) }), 'io'], [60.0, MP({ lean: -0.05, hp: 0.35, hyw: 0.15, slump: 0.6, shrug: -0.2, ...BX(1.0) }), 'io'],
  [61.2, MP({ lean: -0.05, hp: 0.38, hyw: 0.1, slump: 0.65, shrug: -0.25, ...BX(1.0) }), 'io'], [62.4, MP({ lean: -0.05, hp: 0.36, hyw: 0.12, slump: 0.62, shrug: -0.25, ...BX(1.0) }), 'io'], [63.0, MP({ lean: -0.04, hp: 0.1, hyw: 0.5, slump: 0.4, ...BX(1.01) }), 'io'], [63.7, MP({ lean: -0.04, hp: 0.12, hyw: 0.55, slump: 0.4, ...BX(1.01) }), 'io'], [64.2, MP({ lean: -0.05, hp: 0.3, hyw: 0.1, slump: 0.6, ...BX(1.0) }), 'io']],
  face: [[[0, 'normal, sad, dash'], [59.3, 'normal, sad, o', 0.15], [59.95, 'sleepy, sad, dash', 0.25], [62.9, 'normal, sad, dash', 0.2], [63.75, 'sleepy, sad, dash', 0.3]], [56.0, 58.0, 59.9, 62.85], [[56.4, 0.6, 0], [58.1, 0, -0.5], [59.0, 0.7, 0.05], [60.0, 0, -0.6], [62.85, 0.7, 0.05], [63.9, 0, -0.5]]] });
const moveB = tf(42, { female: false, home: [V3(-4.0, 25.8, zr(25.8)), Math.PI + 0.2], keys: [[0, MP({ lean: -0.04, hp: 0.12, ...BX() })], [54.5, MP({ lean: -0.04, hp: 0.12, ...BX() })], [55.6, MP({ lean: -0.06, hp: 0.18, ...BX(1.04) }), 'io'], [56.8, MP({ lean: -0.05, hp: 0.12, hyw: -0.2, ...BX(1.03) }), 'io'],
  [57.7, MP({ lean: -0.05, hp: -0.28, ...BX(1.03) }), 'io'], [58.3, MP({ lean: -0.03, hp: 0.22, slump: 0.6, shrug: -0.35, ...BX(0.99) }), 'io'], [59.3, MP({ lean: -0.03, hp: 0.25, slump: 0.6, shrug: -0.3, ...BX(0.99) }), 'io'],
  [60.4, MP({ lean: -0.03, hp: 0.18, hyw: 0.55, slump: 0.5, shrug: -0.25, ...BX(1.0) }), 'io'], [61.8, MP({ lean: -0.04, hp: 0.08, hyw: -0.5, slump: 0.4, ...BX(1.01) }), 'io'], [62.4, MP({ lean: -0.04, hp: 0.15, hyw: 0.5, slump: 0.5, ...BX(1.0) }), 'io'], [63.4, MP({ lean: -0.04, hp: 0.25, hyw: 0.55, slump: 0.6, ...BX(0.99) }), 'io'], [64.2, MP({ lean: -0.04, hp: 0.28, hyw: 0.5, slump: 0.6, ...BX(0.99) }), 'io']],
  face: [[[0, 'normal, level, dash'], [57.7, 'normal, sad, dash', 0.2], [58.3, 'closed, sad, dash', 0.2], [58.9, 'sleepy, sad, dash', 0.3], [61.8, 'normal, sad, dash', 0.15], [62.4, 'sleepy, sad, grim', 0.25]], [55.2, 57.6, 60.3, 61.7], [[57.6, 0, 0.8], [58.3, 0, -0.5], [61.75, -0.7, 0.05], [62.35, 0.4, -0.4]]] });
// two neighbours: A whispers behind her hand in beats; B's eyes go wide, a hand to her chest ("alone"); on "and people talk" both turn and look across the street
const WH = { RH: [0.3, -0.05, 1.42], RHc: CURL.cup, RHr: 1.2, LH: [0.08, 0.2, 0.86], LHc: CURL.relax };
const gossA = tf(51, { female: true, home: [V3(4.6, 19, zr(19)), Math.PI + 0.6], keys: [[0, MP({ lean: 0.1, hyw: 0.5, hp: 0.05, ...WH })], [50.1, MP({ lean: 0.12, hyw: 0.5, hp: 0.06, ...WH })], [50.55, MP({ lean: 0.15, hyw: 0.55, hp: 0.12, ...WH }), 'io'], [51.0, MP({ lean: 0.13, hyw: 0.5, hp: 0.02, ...WH }), 'io'],
  [51.5, MP({ lean: 0.16, hyw: 0.56, hp: 0.12, ...WH }), 'io'], [52.0, MP({ lean: 0.14, hyw: 0.52, hp: 0.04, ...WH }), 'io'], [52.6, MP({ lean: 0.06, hyw: 0.3, hp: -0.02, RH: [0.12, -0.18, 0.92], RHc: CURL.relax, LH: [0.08, 0.2, 0.86], LHc: CURL.relax }), 'io'],
  [53.2, MP({ lean: 0.04, hyw: -0.45, hp: -0.04, twist: -0.1, RH: [0.1, -0.2, 0.9], LH: [0.08, 0.2, 0.86] }), 'io'], [53.95, MP({ lean: 0.04, hyw: -0.5, hp: 0.12, twist: -0.1, RH: [0.1, -0.2, 0.9], LH: [0.08, 0.2, 0.86] }), 'io'], [54.5, MP({ lean: 0.04, hyw: -0.48, hp: 0.0, twist: -0.1, RH: [0.1, -0.2, 0.9], LH: [0.08, 0.2, 0.86] }), 'io']],
  face: [[[0, 'normal, raised, smirk'], [52.6, 'normal, raised, smirk', 0.2], [53.2, 'sleepy, level, smirk', 0.2]], [52.5], [[50.1, 0.6, 0], [53.1, -0.7, 0]]] });
const gossB = tf(52, { female: true, home: [V3(4.7, 18.4, zr(18.4)), Math.PI / 2 + 0.3], keys: [[0, MP({ lean: 0.12, hyw: 0.2, hp: 0.05, ...DOWNH })], [50.1, MP({ lean: 0.13, hyw: 0.25, hp: 0.08, hr: 0.1, ...DOWNH })], [50.9, MP({ lean: 0.15, hyw: 0.28, hp: 0.1, hr: 0.14, ...DOWNH }), 'io'],
  [51.35, MP({ lean: 0.02, hyw: 0.22, hp: -0.06, shrug: 0.4, LH: [0.06, 0.2, 0.86], RH: [0.13, -0.02, 1.2], RHc: CURL.open, LHc: CURL.relax }), 'out'], [52.2, MP({ lean: 0.04, hyw: 0.2, hp: -0.02, shrug: 0.3, LH: [0.06, 0.2, 0.86], RH: [0.14, -0.02, 1.19], RHc: CURL.open, LHc: CURL.relax }), 'io'],
  [52.9, MP({ lean: 0.08, hyw: 0.85, hp: 0.0, shrug: 0.1, ...DOWNH }), 'io'], [53.9, MP({ lean: 0.09, hyw: 0.9, hp: 0.06, hr: -0.08, ...DOWNH }), 'io'], [54.5, MP({ lean: 0.08, hyw: 0.88, hp: 0.0, ...DOWNH }), 'io']],
  face: [[[0, 'normal, level, dash'], [51.3, 'wide, raised, o', 0.08], [52.3, 'normal, raised, smirk', 0.2], [52.9, 'normal, frown, smirk', 0.2]], [50.5, 52.8], [[50.1, -0.5, 0], [52.8, 0, 0]]] });
const N = [makeNum(), makeNum(), makeNum()];
const HEAD = ch => CK.rigC(ch, curT).hc.clone();
const KITCH = () => { setLook('home'); };
const STREET = () => { setLook('town'); };
const kitchenGrade = (s, steam = true) => { if (steam) HOMES.overlay(curT); HOMES.grade(s); baseGrade(s, { bloom: 0.15, tint: 'rgba(90,130,200,0.35)', vig: 0.45 }); };
const streetGrade = s => { TOWN.grade(s); baseGrade(s, { bloom: 0.2, vig: 0.4 }); };
// the kitchen: Kirito at the table, mum at the stove pouring tea
const K_TABLE = [V3(1.95, 1.22, 0), Math.PI / 2];
// Kirito at the table, reading (seen from behind or in profile): the page turns, the cup she sets down, and on "choose you" / "Tick" his eyes jump over her head to the number
const KRD = { RH: [0.38, -0.12, 0.85], LH: [0.34, 0.16, 0.82] };
K_FACE = [[[0, 'kRead'], [16.35, 'calm', 0.2], [16.9, 'kRead', 0.3], [18.35, 'calm', 0.2], [19.3, 'kCheck', 0.1], [19.85, 'kSmall', 0.3], [22.55, 'kRead', 0.4],
  [32.62, 'kCheck', 0.08], [33.55, 'kSmall', 0.35], [35.0, 'kRead', 0.4], [38.55, 'calm', 0.2], [38.95, 'kSmall', 0.3], [39.9, 'kRead', 0.4]],
  [15.1, 16.3, 18.3, 19.8, 22.5, 32.58, 33.5, 36.9, 38.5], [[0, 0, -0.6], [16.35, -0.3, -0.3], [16.9, 0, -0.6], [18.35, 0, 0.1], [19.3, 0, 0.85], [19.85, 0, 0.1], [22.55, 0, -0.6], [32.62, 0, 0.85], [33.5, 0, 0.1], [35.0, 0, -0.6], [38.55, 0, 0.1], [39.9, 0, -0.6]]];
const KK = [[0, KSP({ hp: 0.3, ...KRD })], [14.3, KSP({ hp: 0.3, ...KRD })],
  [14.9, KSP({ hp: 0.32, RH: [0.42, 0.0, 0.88], LH: [0.34, 0.16, 0.82], cR: 0.2 }), 'io'], [15.4, KSP({ hp: 0.3, hyw: 0.04, RH: [0.4, 0.12, 0.87], LH: [0.34, 0.16, 0.82], cR: 0.2 }), 'io'], [15.9, KSP({ hp: 0.3, ...KRD }), 'io'],   // turns a page
  [16.4, KSP({ hp: 0.18, hyw: -0.12, ...KRD }), 'io'], [16.9, KSP({ hp: 0.3, hyw: 0.0, ...KRD }), 'io'], [17.8, KSP({ hp: 0.32, hr: 0.04, ...KRD }), 'io'],   // a glance at the cup she sets down: a small nod
  [18.4, KSP({ hp: -0.02, ...KRD }), 'io'], [19.3, KSP({ hp: -0.16, lean: 0.02, ...KRD }), 'out'], [19.9, KSP({ hp: -0.04, ...KRD }), 'io'],   // "this person": he looks up at her; "choose you": the eyes jump over her head
  [21.2, KSP({ hp: -0.02, hr: 0.05, ...KRD }), 'io'], [22.6, KSP({ hp: 0.3, hr: 0.0, ...KRD }), 'io'], [24.0, KSP({ hp: 0.33, ...KRD }), 'io'], [25.4, KSP({ hp: 0.3, hyw: 0.05, ...KRD }), 'io'], [26.8, KSP({ hp: 0.33, ...KRD }), 'io'],
  [28.2, KSP({ hp: 0.3, hyw: -0.04, ...KRD }), 'io'], [29.6, KSP({ hp: 0.33, ...KRD }), 'io'], [31.0, KSP({ hp: 0.3, ...KRD }), 'io'], [32.55, KSP({ hp: 0.31, ...KRD })],
  [32.7, KSP({ hp: -0.14, lean: 0.0, shrug: 0.25, ...KRD }), 'out'], [33.5, KSP({ hp: -0.02, shrug: 0, ...KRD }), 'io'], [35.0, KSP({ hp: 0.3, ...KRD }), 'io'],   // "Tick": the head comes up by itself
  [36.0, KSP({ hp: 0.32, RH: [0.42, 0.0, 0.88], LH: [0.34, 0.16, 0.82], cR: 0.2 }), 'io'], [36.6, KSP({ hp: 0.3, RH: [0.4, 0.12, 0.87], LH: [0.34, 0.16, 0.82], cR: 0.2 }), 'io'], [37.3, KSP({ hp: 0.3, ...KRD }), 'io'],
  [38.55, KSP({ hp: -0.04, hr: 0.06, ...KRD }), 'io'], [39.1, KSP({ hp: 0.04, hr: 0.06, ...KRD }), 'io'], [39.9, KSP({ hp: 0.3, ...KRD }), 'io'], [80, KSP({ hp: 0.3, ...KRD })]];   // "since the first day": he looks up at her and smiles back
// Mom: at the stove (0-14.3, pours, looks out of the window on "nobody knows from where"), then at the table across from him
const TEA = { RH: [0.34, -0.12, 1.12], LH: [0.32, 0.12, 1.05], RHc: CURL.grip, LHc: CURL.relax };
const MOM_STOVE = [[0, MP({ lean: 0.1, hp: 0.18, ...TEA })], [0.9, MP({ lean: 0.13, hp: 0.24, RH: [0.4, -0.1, 1.05], LH: [0.32, 0.12, 1.04], RHc: CURL.grip }), 'io'], [1.9, MP({ lean: 0.13, hp: 0.26, RH: [0.41, -0.09, 1.03], LH: [0.33, 0.11, 1.03], RHc: CURL.grip }), 'io'],
  [2.5, MP({ lean: 0.08, hp: 0.14, RH: [0.3, -0.14, 0.99], LH: [0.3, 0.13, 1.02], RHc: CURL.grip }), 'io'], [3.0, MP({ lean: 0.03, hp: -0.06, hyw: -0.5, hr: 0.05, RH: [0.28, -0.15, 0.98], LH: [0.3, 0.13, 1.02], RHc: CURL.grip }), 'io'],
  [3.9, MP({ lean: 0.03, hp: -0.12, hyw: -0.62, hr: 0.09, RH: [0.28, -0.15, 0.98], LH: [0.3, 0.13, 1.02], RHc: CURL.grip }), 'io'], [4.6, MP({ lean: 0.08, hp: 0.12, hyw: -0.2, RH: [0.32, -0.13, 1.06], LH: [0.32, 0.12, 1.04], RHc: CURL.grip }), 'io'],
  [5.8, MP({ lean: 0.1, hp: 0.18, ...TEA }), 'io'], [7.0, MP({ lean: 0.12, hp: 0.22, hyw: 0.1, ...TEA }), 'io'], [8.4, MP({ lean: 0.1, hp: 0.16, ...TEA }), 'io'], [9.8, MP({ lean: 0.12, hp: 0.22, hyw: -0.1, ...TEA }), 'io'], [11.2, MP({ lean: 0.1, hp: 0.18, ...TEA }), 'io'],
  [12.6, MP({ lean: 0.12, hp: 0.22, hyw: 0.08, ...TEA }), 'io'], [14.3, MP({ lean: 0.1, hp: 0.18, ...TEA }), 'io']];
const HOLD = { LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94], LHc: CURL.relax, RHc: CURL.relax }, FOLDM = { LH: [0.17, -0.1, 1.15], RH: [0.17, 0.1, 1.11], LHc: CURL.relax, RHc: CURL.relax };
const TBL = { LH: [0.42, 0.2, 0.86], RH: [0.42, -0.2, 0.86], LHc: CURL.open, RHc: CURL.open };
const MOM_TEA = [[0, MP({ lean: 0.1, hp: 0.18, ...TEA })], [15.0, MP({ lean: 0.1, hp: 0.2, ...TEA })], [15.6, MP({ lean: 0.12, hp: 0.12, hr: 0.05, ...TEA }), 'io'],
  [16.2, MP({ lean: 0.2, hp: 0.3, RH: [0.5, -0.05, 0.9], LH: [0.25, 0.15, 0.95], RHc: CURL.grip }), 'io'], [16.8, MP({ lean: 0.19, hp: 0.28, RH: [0.5, -0.05, 0.88], LH: [0.26, 0.15, 0.95], RHc: CURL.grip }), 'io'],   // sets the cup down in front of him
  [17.4, MP({ lean: 0.16, hp: 0.14, RH: [0.49, -0.06, 0.88], LH: [0.3, 0.16, 0.92], RHc: CURL.relax }), 'io'], [18.3, MP({ lean: 0.22, hp: 0.16, hr: 0.1, ...TBL }), 'io'],   // "this person": leans on the table, head tilts
  [19.3, MP({ lean: 0.23, hp: 0.24, hr: 0.1, ...TBL }), 'io'], [19.8, MP({ lean: 0.22, hp: 0.13, hr: 0.08, ...TBL }), 'io'],   // "choose you": a small nod
  [20.6, MP({ lean: 0.2, hp: 0.12, hr: 0.04, LH: [0.42, 0.2, 0.86], RH: [0.55, -0.04, 0.87], LHc: CURL.open, RHc: CURL.relax }), 'io'], [21.4, MP({ lean: 0.2, hp: 0.15, hr: -0.02, LH: [0.42, 0.2, 0.86], RH: [0.56, -0.02, 0.87], LHc: CURL.open, RHc: CURL.relax }), 'io'],   // "over anyone else": pushes the cup closer to him
  [22.35, MP({ lean: 0.08, hp: 0.1, hr: -0.1, LH: [0.3, 0.18, 0.92], RH: [0.14, -0.02, 1.2], LHc: CURL.relax, RHc: CURL.open }), 'io'], [23.4, MP({ lean: 0.07, hp: 0.12, hr: -0.12, LH: [0.3, 0.18, 0.92], RH: [0.14, -0.01, 1.19], LHc: CURL.relax, RHc: CURL.open }), 'io'],   // "over themselves": her palm to her own chest
  [24.4, MP({ lean: 0.1, hp: 0.16, ...HOLD }), 'io'], [25.6, MP({ lean: 0.1, hp: 0.12, hyw: 0.1, ...HOLD }), 'io'], [26.8, MP({ lean: 0.12, hp: 0.18, ...HOLD }), 'io'], [28.0, MP({ lean: 0.1, hp: 0.13, hyw: -0.08, ...HOLD }), 'io'], [29.3, MP({ lean: 0.11, hp: 0.17, ...HOLD }), 'io'], [30.6, MP({ lean: 0.1, hp: 0.14, hyw: 0.06, ...HOLD }), 'io'], [32.5, MP({ lean: 0.1, hp: 0.16, ...HOLD }), 'io'],
  [33.85, MP({ lean: 0.1, hp: 0.13, ...HOLD }), 'io'], [34.4, MP({ lean: 0.03, hp: 0.08, hr: 0.04, ...FOLDM }), 'io'], [35.3, MP({ lean: 0.02, hp: 0.1, hr: 0.1, ...FOLDM }), 'io'],   // "your mother is a hundred": arms fold, easy, the head tilts
  [36.4, MP({ lean: 0.03, hp: 0.14, hr: 0.07, ...FOLDM }), 'io'],
  [37.2, MP({ lean: 0.26, hp: 0.2, hr: 0.1, LH: [0.4, 0.1, 0.88], RH: [0.4, -0.1, 0.88], LHc: CURL.relax, RHc: CURL.relax }), 'io'], [38.4, MP({ lean: 0.27, hp: 0.22, hr: 0.12, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88], LHc: CURL.relax, RHc: CURL.relax }), 'io'],   // "seven years": forearms on the table, she watches him
  [39.0, MP({ lean: 0.27, hp: 0.3, hr: 0.12, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88] }), 'io'], [39.5, MP({ lean: 0.26, hp: 0.18, hr: 0.1, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88] }), 'io'], [40.1, MP({ lean: 0.26, hp: 0.2, hr: 0.1, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88] }), 'io'], [40.15, P0({ lean: 0.26, hp: 0.2, hr: 0.1, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88] })], [80, P0({ lean: 0.26, hp: 0.2, hr: 0.1, LH: [0.4, 0.1, 0.88], RH: [0.41, -0.1, 0.88] })]];   // off camera from here: the life layer takes over
// her face: a warm, private smile; on "choose you" the eyes close happily; on "themselves" a smaller, tender one
const MOM_F = [[[0, 'normal, level, smile'], [3.0, 'normal, raised, dash', 0.3], [4.6, 'normal, level, smile', 0.4], [17.3, 'normal, raised, smile', 0.3], [19.3, 'happy, raised, smile', 0.15], [20.0, 'normal, level, smile', 0.3],
  [22.35, 'closed, sad, smile', 0.25], [23.2, 'normal, sad, smile', 0.3], [32.6, 'normal, level, smile'], [34.4, 'normal, raised, smile', 0.2], [35.3, 'happy, raised, smile', 0.25], [36.3, 'normal, level, smile', 0.3], [38.5, 'happy, level, smile', 0.3], [39.6, 'normal, raised, smile', 0.3]],
  [3, 11, 15.5, 18.2, 21.9, 27, 32.62, 36.2, 39.4], [[0, 0, -0.4], [3.0, -0.6, 0.2], [4.6, 0, -0.4], [15.6, 0, -0.3], [17.4, 0, -0.1], [20.6, 0.1, -0.35], [21.5, 0, -0.1]]];
// the mug: in her hand, then set down in front of him (17.3), pushed a little closer on "over anyone else"
const MUG = M(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 16), toon('#f0e6d6', '#8a7a64', { rim: '#ffffff' }), 0.003); MUG.rotation.x = Math.PI / 2; scene.add(MUG); GRP.mom = GRP.mom.concat([MUG]);
function mugAt(t) { if (t < 14.3) { MUG.visible = false; return; } const palm = () => MOM.hands.R.palm.position.clone().add(V3(0, 0, 0.03));
  if (t < 17.3) { MUG.position.copy(palm()); return; } poseP(MOM, 17.3); const p0 = palm(); p0.z = 0.86; poseP(MOM, t); MUG.position.copy(p0).add(V3(0, -0.08 * ss((t - 20.7) / 0.6), 0)); }
function kitchen(t, withK = true) { KITCH(); show('home', 'mom', 'cat', ...(withK ? ['K'] : [])); HOMES.live(t); CAT.userData.pose(t, t > 40.0 && t < 44 ? -0.5 : null);
  if (t < 14.3) { MOM.home = [V3(2.25, 2.62, 0), Math.PI / 2]; MOM.keys = MOM_STOVE; } else { MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; } MOM.face = MOM_F;
  poseP(MOM, t); mugAt(t); if (withK) poseK(t, K_TABLE, KK); }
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
  const c = HEAD(cplA).lerp(HEAD(cplB), 0.5); look(c.clone().add(V3(-0.45, -2.3, -0.05)), c.clone().add(V3(0, 0, 0.16)), 30); out3d(); streetGrade(4); });
// 14.3-20.3 "It measures one thing. The chance that, this second, this person would choose you." kitchen, mum turns to Kirito with the tea
shot(14.3, 20.3, 'd1', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; poseP(MOM, t); numAt(N[0], HEAD(MOM), 100); numAt(N[1], kHead(t), null);
  look(V3(1.0, 0.55, 1.55), V3(1.95, 2.0, 1.45), 21 + k * 0.6); out3d(); kitchenGrade(5, false); });
// 20.3-23.9 "Over anyone else. Over themselves." close on mum's 100, her eyes on him
shot(20.3, 23.9, 'd2', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); numAt(N[0], J.hc.clone(), 100);
  actCam(J.hc.clone().add(V3(0.55, -1.5, -0.06)), J.hc.clone().add(V3(0, 0, 0.14)), 32, t); out3d(); kitchenGrade(6, false); });
// 23.9-28.5 the textbook insert + caption "LOYALTY INDEX ..." ; "It updates once a minute. And you hear it."
shot(23.9, 28.5, 'e', (k, t) => { kitchen(t, false); look(V3(1.95, 1.18, 1.35), V3(1.95, 1.5, 0.81), 34 - k * 0.8); out3d(); kitchenGrade(7);
  caption('LOYALTY INDEX: PROBABILITY OF CHOOSING YOU', t, 24.0, 28.4, { size: 40, y: H - 210 }); caption('UPDATES EVERY 60 SECONDS', t, 25.2, 28.4, { size: 40, y: H - 110 }); });
// 28.5-30.3 "Unless something big happens." over his shoulder: his phone lights up with a text from "Jess"
function crossing(t) { street(t, [tfName(crossA), tfName(crossB)]); crossA.face = [[[0, 'normal, level, smile'], [29.55, 'normal, level, dash', 0.12], [29.9, 'normal, frown, dash', 0.15], [30.42, 'wide, sad, o', 0.06], [31.15, 'normal, sad, grim', 0.2], [31.7, 'normal, frown, grim', 0.2]], [29.5, 31.6], [[29.4, 0.7, -0.4], [31.65, -0.5, -0.2]]];
  const JA = poseP(crossA, t), JB = poseP(crossB, t); const pa = crossB.hands.R.palm.position.clone();
  phoneAt(pa.clone().add(V3(0, 0, 0.07)), JB.hc.clone()); phoneScreen('chat', t, { title: 'Jess', msgs: [['miss you already ♥', false, 29.2]] }); return { JA, JB }; }
shot(28.5, 30.3, 'f1', (k, t) => { const { JA, JB } = crossing(t); numAt(N[0], JA.hc.clone(), 92); numAt(N[1], JB.hc.clone(), 88);
  look(JB.hc.clone().add(V3(0.15, 0.35, 0.12)), PHONE.position.clone(), 40); out3d(); streetGrade(8); });
// 30.3-32.5 "Then it does not wait." her face: she saw it; 92 -> 52 at once, a jolt
shot(30.3, 32.5, 'f2', (k, t) => { const { JA } = crossing(t); numAt(N[0], JA.hc.clone(), t > 30.45 ? 52 : 92, 1, popAt(t, [30.45]) * 1.0);
  look(JA.hc.clone().add(V3(-1.3, -0.25, -0.05)), JA.hc.clone().add(V3(0, 0, 0.2)), 34); out3d(); streetGrade(9); shakeAt(t, 30.45, 14); });
// 32.5-36.3 "Tick. Your mother is a hundred." the 100 dims for two frames on the tick and comes back
shot(32.5, 36.3, 'g1', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); const blink = t > 32.6 && t < 32.8 ? 0.15 : 1;
  numAt(N[0], J.hc.clone(), 100, blink, popAt(t, [32.8])); actCam(J.hc.clone().add(V3(0.5, -1.5, 0.0)), J.hc.clone().add(V3(0, 0, 0.14)), 32 + k * 1.2, t); out3d(); kitchenGrade(9, false); });
// 36.3-40.1 "She has been a hundred for seven years. Since the first day." mother and son at the table, her 100 steady
shot(36.3, 40.1, 'g2', (k, t) => { kitchen(t); MOM.home = [V3(1.95, 2.3, 0), -Math.PI / 2]; MOM.keys = MOM_TEA; const J = poseP(MOM, t); numAt(N[0], J.hc.clone(), 100);
  look(V3(2.72 - k * 0.04, 1.12, 1.58), V3(1.95, 1.9, 1.5), 22); out3d(); kitchenGrade(10, false); });
// 40.1-45.0 "The cat is three." the grey cat on the sill turns its head; a 3 over it; it looks away
shot(40.1, 45.0, 'h', (k, t) => { kitchen(t, false); const h = CAT.localToWorld(V3(0.1, 0, 0.35)); numAt(N[0], h, 3, ss((t - 40.4) / 0.15), popAt(t, [40.4]), 0.22);
  look(h.clone().add(V3(-0.9 + k * 0.08, -0.55 + k * 0.04, 0.05)), h.clone().add(V3(0, 0, 0.1)), 32 + k * 1.5); out3d(); kitchenGrade(10); });
// 45.0-50.0 "Above seventy, you are fine. Below seventy, you are the red zone." a couple waits under the STAY ABOVE 70 billboard: 88 / 71
// under the billboard: "fine" - they smile at each other; "below seventy" - his eyes go up to his own 71, the smile drops, he tugs his collar; she sees it
const bbA = tf(33, { female: true, home: [V3(-3.7, 31.2, zr(31.2)), 0.2], keys: [[0, MP({ hyw: -0.35, hp: 0.04, ...DOWNH })], [45.0, MP({ hyw: -0.35, hp: 0.04, ...DOWNH })], [46.0, MP({ hyw: -0.5, hp: 0.06, hr: -0.08, LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94], LHc: CURL.relax, RHc: CURL.relax }), 'io'],
  [47.2, MP({ hyw: -0.45, hp: 0.08, hr: -0.08, LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94] }), 'io'], [48.9, MP({ hyw: -0.55, hp: -0.25, hr: 0.0, LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94] }), 'io'], [49.5, MP({ hyw: -0.55, hp: 0.02, LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94] }), 'io'], [50.0, MP({ hyw: -0.5, hp: 0.05, LH: [0.2, 0.05, 0.92], RH: [0.21, -0.02, 0.94] }), 'io']],
  face: [[[0, 'normal, level, smile'], [46.0, 'happy, level, smile', 0.2], [47.5, 'normal, level, smile', 0.2], [48.9, 'normal, level, dash', 0.2], [49.5, 'normal, sad, dash', 0.25]], [45.6, 48.7], [[0, -0.5, 0], [48.85, -0.4, 0.8], [49.45, -0.6, 0]]] }),
  bbB = tf(34, { female: false, home: [V3(-3.9, 30.4, zr(30.4)), 0.2], keys: [[0, MP({ hyw: 0.3, hp: 0.05, ...DOWNH })], [45.0, MP({ hyw: 0.3, hp: 0.05, ...DOWNH })], [46.1, MP({ hyw: 0.45, hp: 0.04, hr: 0.06, ...DOWNH }), 'io'], [47.0, MP({ hyw: 0.4, hp: 0.05, hr: 0.06, ...DOWNH }), 'io'],
  [47.75, MP({ hyw: 0.05, hp: -0.38, ...DOWNH }), 'io'], [48.2, MP({ hyw: 0.0, hp: -0.3, shrug: 0.4, ...DOWNH }), 'io'], [48.75, MP({ hyw: -0.1, hp: 0.1, shrug: 0.35, LH: [0.06, 0.2, 0.86], RH: [0.16, -0.03, 1.27], RHc: CURL.pinch, LHc: CURL.relax }), 'io'],
  [49.3, MP({ hyw: -0.05, hp: 0.12, shrug: 0.3, LH: [0.06, 0.2, 0.86], RH: [0.17, -0.05, 1.25], RHc: CURL.pinch, LHc: CURL.relax }), 'io'], [50.0, MP({ hyw: 0.35, hp: 0.05, shrug: 0.15, ...DOWNH }), 'io']],
  face: [[[0, 'normal, level, smile'], [46.1, 'happy, level, smile', 0.2], [47.75, 'normal, raised, dash', 0.15], [48.2, 'normal, sad, grim, sweat', 0.2], [49.7, 'normal, sad, smile, sweat', 0.25]], [45.5, 48.6], [[0, 0.5, 0], [47.65, 0, 0.85], [48.3, -0.3, -0.3], [49.65, 0.6, 0]]] });
shot(45.0, 47.45, 'i1', (k, t) => { street(t, [tfName(bbA), tfName(bbB)]); numAt(N[0], HEAD(bbA), 88); numAt(N[1], HEAD(bbB), 71);
  look(V3(1.2 - k * 0.1, 25.4, zr(25.4) + 2.1), V3(-4.9, 32.6, zr(32.6) + 2.9), 24); out3d(); streetGrade(11); });
// 47.45-50.0 reaction two-shot: his eyes go up to the 71
shot(47.45, 50.0, 'i1b', (k, t) => { street(t, [tfName(bbA), tfName(bbB)]); const JA = poseP(bbA, t), JB = poseP(bbB, t); numAt(N[0], JA.hc.clone(), 88); numAt(N[1], JB.hc.clone(), 71, 1, popAt(t, [47.7]));
  const c = JA.hc.clone().lerp(JB.hc, 0.5); actCam(c.clone().add(ap(JB.Y, 1.9 - k * 0.06, -0.25, -0.05)), c.clone().add(V3(0, 0, 0.12)), 30, t); out3d(); streetGrade(11); });
// 50.0-54.5 "Red zone couples pay for everything alone. And people talk." two neighbours whisper and look
shot(50.0, 54.5, 'i2', (k, t) => { street(t, [tfName(gossA), tfName(gossB)]); const c = HEAD(gossA).lerp(HEAD(gossB), 0.5);
  look(c.clone().add(V3(-1.8 + k * 0.1, 0.15, -0.12)), c.clone().add(V3(0, 0, 0.04)), 30 + k * 1.0); out3d(); streetGrade(12); });
// 54.5-58.6 "Last spring, the couple across the street fell to sixty-six." carrying boxes to the hatchback, both 66, red
function moving(t, k, cam2) { street(t, [tfName(moveA), tfName(moveB), 'boxes']); const JA = poseP(moveA, t), JB = poseP(moveB, t);
  box1.position.copy(moveA.hands.L.palm.position.clone().lerp(moveA.hands.R.palm.position, 0.5)).add(V3(0.08, 0, 0.08)); box2.position.copy(moveB.hands.L.palm.position.clone().lerp(moveB.hands.R.palm.position, 0.5)).add(V3(-0.08, 0, 0.08));
  numAt(N[0], JA.hc.clone(), 66); numAt(N[1], JB.hc.clone(), 66); cam2(JA, JB); }
shot(54.5, 58.6, 'j1', (k, t) => { moving(t, k, (JA, JB) => look(V3(-3.0, 18.2 + k * 0.15, zr(18.2) + 1.5), JA.hc.clone().lerp(JB.hc, 0.5).add(V3(0.3, 0, -0.35)), 26)); out3d(); streetGrade(13); sadGrade(0.35); });
// 58.6-64.2 "By summer, one of them had moved away. Nobody asked which one left first." close: they don't look at each other
// 58.6-64.2 close-ups: she turns to say something and does not; he turns away; he glances back, she is looking down; she looks up, he has turned away
shot(58.6, 61.3, 'j2a', (k, t) => { moving(t, k, (JA, JB) => actCam(rel(JA, 1.75, -0.45, -0.02), JA.hc.clone().add(V3(0, 0, 0.12)), 30, t)); out3d(); streetGrade(14); sadGrade(0.5); });
shot(61.3, 62.9, 'j2b', (k, t) => { moving(t, k, (JA, JB) => actCam(rel(JB, 1.75, 0.45, -0.02), JB.hc.clone().add(V3(0, 0, 0.12)), 30, t)); out3d(); streetGrade(14); sadGrade(0.5); });
shot(62.9, 64.2, 'j2c', (k, t) => { moving(t, k, (JA, JB) => actCam(rel(JA, 1.6, -0.4, -0.02), JA.hc.clone().add(V3(0, 0, 0.12)), 32, t)); out3d(); streetGrade(14); sadGrade(0.5); });
// 64.2-77.7 the letter on the fridge: HALDEN ART ACADEMY, ACCEPTED, FEE UNPAID 4,800; push in; hold
shot(64.2, 70.2, 'k1', (k, t) => { kitchen(t, false); look(V3(3.3, 2.15, 1.42), V3(3.3, 1.33, lerp(1.45, 1.36, k / 6)), 34 + k * 1.0); out3d(); kitchenGrade(15); });
shot(70.2, DUR, 'k2', (k, t) => { kitchen(t, false); look(V3(3.3, 1.9, 1.3), V3(3.3, 1.33, lerp(1.38, 1.24, ss(k / 5))), 40 + k * 2.2); out3d(); kitchenGrade(16); });

console.log('lm02 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
