// c02 "The door handle" (absorb_touch, chunk 2, 74.4 s, session ch-A). One scene for the whole chunk: every shot of
// film/absorb_touch/shots/c02.yml in order at its dur, merged shots split into their sub-shots. Narration n02.mp3, Lilia lilia_02.mp3 at 38.32.
// Kirito is six (lib/kmarks.js kidScale), the brass flood and the way back to skin are lib/kmat.js (hoodie stays purple: uCloth 0).
DUR = 74.38; SMEAR_MIN = 9;
K_BLIND = false; K_BAND = false; CALM = 1;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
//#include lib/kmat.js
//#include lib/kmarks.js

// ================================================================ sets
const GRP = {}, LOOKS = {};
async function loadSet(name, fn) { const before = new Set(scene.children); const api = await fn(); GRP[name] = scene.children.filter(c => !before.has(c));
  LOOKS[name] = { bg: scene.background && scene.background.clone ? scene.background.clone() : scene.background, fog: scene.fog ? scene.fog.clone() : null }; return api; }
const HOMES = await loadSet('home', async () => {
//#include sets/home.js
  homeBuild();
  return { live: homeLive, grade: homeGrade, overlay: homeOverlay };
});
const GAR = await loadSet('garage', async () => {
//#include sets/garage.js
  garageBuild();
  return { live: garageLive, grade: garageGrade, overlay: garageOverlay };
});
function grab(name, f) { const before = new Set(scene.children); const r = f(); GRP[name] = (GRP[name] || []).concat(scene.children.filter(c => !before.has(c))); return r; }

// the front door leaf (with its lever) swings on a hinge at x = -0.45; the lever turns about its rose (x 0.34, z 1.04)
const LEVER_TIP = V3(0.205, 0.068, 1.04);
const DOOR = (() => { const leaf = [], lever = [];
  const ALLH = []; for (const g0 of GRP.home) g0.traverse(o => ALLH.push(o));   // sets now live under a root group
  for (const m of ALLH) { if (!m.isMesh || !m.geometry || m.parent && m.parent.isMesh) continue; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, sx = b.max.x - b.min.x, sy = b.max.y - b.min.y, sz = b.max.z - b.min.z, p = m.position;
    const inLeaf = Math.abs(p.x) < 0.46 && p.y > -0.04 && p.y < 0.09 && p.z > 0.02 && p.z < 2.06 && sx < 0.95 && sz < 2.1 && sy < 0.1;
    if (!inLeaf) continue; leaf.push(m); if (p.x > 0.15 && p.z > 0.95 && p.z < 1.1 && p.y > 0.03) lever.push(m); }
  const hinge = new THREE.Group(); hinge.position.set(-0.45, 0, 0); scene.add(hinge); GRP.home.push(hinge);
  for (const m of leaf) { if (lever.includes(m)) continue; hinge.attach(m); }
  const rose = new THREE.Group(); rose.position.set(0.34, 0.045, 1.04); hinge.attach(rose); for (const m of lever) rose.attach(m);
  return { hinge, rose, n: leaf.length, nl: lever.length }; })();
console.log('door parts', DOOR.n, 'lever parts', DOOR.nl);
// outside the door: a sunny landing and street (painted), only seen when the door opens
grab('home', () => { const T = texCanvas(1024, 768, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bfe0ff'); gr.addColorStop(0.55, '#fff4dc'); gr.addColorStop(1, '#e8d2a8'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(8); for (let i = 0; i < 9; i++) { const x = r() * w, y = h * 0.35 + r() * h * 0.1; c.fillStyle = '#8ab070'; c.beginPath(); c.arc(x, y, 40 + r() * 60, 0, 7); c.fill(); c.fillStyle = '#6a4a30'; c.fillRect(x - 6, y, 12, 120); }
    c.fillStyle = '#d8c4a0'; c.fillRect(0, h * 0.62, w, h * 0.38); c.fillStyle = 'rgba(120,90,60,.25)'; for (let i = 0; i < 6; i++) c.fillRect(0, h * 0.62 + i * 46, w, 4);
    c.fillStyle = '#c8a070'; c.fillRect(w * 0.1, h * 0.2, w * 0.2, h * 0.42); c.fillStyle = '#e8c890'; c.fillRect(w * 0.7, h * 0.15, w * 0.25, h * 0.47); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: T, fog: false })); m.position.set(0, -2.2, 1.6); m.up.set(0, 0, 1); m.lookAt(V3(0, 1, 1.6)); scene.add(m);
  const sunIn = new THREE.SpotLight(hex('#fff0d0'), 0, 6, 0.5, 0.6, 1.2); sunIn.position.set(0, -1.6, 1.6); sunIn.target.position.set(0, 1.5, 0); scene.add(sunIn, sunIn.target); window.SUNIN = sunIn; });

// ================================================================ characters
const KC = makeChar('K'); kmatChar(KC);
Object.assign(EMO.calm, { mouth: 'flat' });   // neutral, not smug (README: Neutral mouths)
kmarks(KC, CK, { freckle: true });
setBare(KC, 'L', true); setBare(KC, 'R', true);
GRP.K = Object.values(KC.o).filter(m => m && m.isObject3D);
SPREAD.uCloth.value = 0;                                       // the hoodie, trousers and sneakers stay cloth: only skin turns (shot note: "hoodie stays purple")
EMO.kidsmile = { lid: 0.1, tilt: 0, lidB: 0.1, open: 1.05, pup: 1, lx: 0, ly: 0.6, by: 0.125, bin: 0.01, bout: 0.004, arch: 0.014, mouth: 'grin', happy: 0 };
EMO.strain = { lid: 0.05, tilt: -0.1, lidB: 0, open: 1.12, pup: 0.9, lx: 0, ly: 0.9, by: 0.13, bin: 0.012, bout: 0.004, arch: 0.016, mouth: 'o' };
EMO.sneeze = { lid: 0.95, tilt: -0.3, lidB: 0.2, open: 1, pup: 1, lx: 0, ly: 0, by: 0.12, bin: 0.02, bout: -0.01, arch: 0.01, mouth: 'ouch' };
EMO.wonder = { lid: 0.0, tilt: 0, lidB: 0, open: 1.15, pup: 1.1, lx: 0, ly: 0, by: 0.128, bin: 0.01, bout: 0.004, arch: 0.016, mouth: 'o' };
// casual Lilia, 14 (match cut s031), built first so the white cloth gloves exist for little Lilia's spec
const LIM = CK.person('lilia14', { home: [V3(0.5, 3.0, 0), Math.PI], keys: [[0, P0()]], bare: ['L'], face: [[[0, 'happy, level, smile']], [], []] });
CK.pose(LIM, 0); GRP.lim = LIM.all.concat([LIM.o.face], LIM.skirts.map(s => s.mesh));
const LIL = CK.person('lilia3', { home: [V3(0.1, 4.6, 0), -Math.PI / 2], keys: [[0, P0()]], spec: { gloves: () => CK.MATS.clothW, gloveCuff: () => CK.MATS.cuffY, top: () => CK.MATS.pjPink || (CK.MATS.pjPink = CK.toonT('#ffc4d8', '#c8789a', { map: CK.TX.knit, ts: 8, rim: '#fff0f4', mid: '#f09ab8' })), pant: () => CK.MATS.pjPink },
  face: [[[0, 'normal, level, dash']], [], []] });
LIL.gl.L.on = 0; LIL.gl.R.on = 0; CK.pose(LIL, 0); GRP.lil = LIL.all.concat([LIL.o.face], LIL.skirts.map(s => s.mesh));
const lilLips = [{ t0: 38.32, fps: 30, mouth: /*lilia_02*/ ["o","o","o","o","o","o","o","o","o","o","eh","eh","eh","eh","eh","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","eh","eh","eh","eh","oo","oo","oo","oo","oo","oo","oo","oo","oo","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","mm","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","eh","mm","mm"] }];
LIL.lips = lilLips;
const MOM = CK.person('mother', { home: [V3(2.9, 2.2, 0), Math.PI], keys: [[0, P0()]], face: [[[0, 'normal, level, smile']], [], []] });
const DAD = CK.person('father', { home: [V3(-0.3, 1.4, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, frown, grim']], [], []] });
const DOC = CK.person('doctor', { home: [V3(0.0, 1.25, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] });
const PLU = CK.person('plumber', { home: [V3(0.05, 2.0, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, raised, dash']], [], []] });
const PRI = CK.person('priest', { home: [V3(-0.05, 2.75, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] });
const ADULTS = { mom: MOM, dad: DAD, doc: DOC, plu: PLU, pri: PRI };
for (const [n, c] of Object.entries(ADULTS)) { CK.pose(c, 0); GRP[n] = c.all.concat([c.o.face], c.skirts.map(s => s.mesh), c.skirts.filter(s => s.hemMesh).map(s => s.hemMesh)); }
// props in hands: the doctor's pen, the plumber's plunger, the priest's bottle, the cup the mother drops
const prop = (ch, side, build, gx = 0.07, gz = 0.03) => { const G2 = new THREE.Group(); scene.add(G2); build(G2); G2.userData.gx = gx; G2.userData.gz = gz; ch.held[side] = G2; ch.all.push(G2); return G2; };
const addTo = (G2, m) => { scene.remove(m); G2.add(m); return m; };
prop(DOC, 'R', G2 => { const b = addTo(G2, M(geo(...capsuleGeo(0.13, 0.006, 0.006, 10, 3)), toon('#2a4ad8', '#101a5a', { rim: '#ffffff' }), 0.002)); b.quaternion.setFromUnitVectors(ZUP, V3(1, 0, 0)); b.position.set(-0.02, 0, 0); });
DOC.grip = { R: true }; DOC.gripDir = { R: (t, J) => (t > 26.6 && t < 28.6 && window.DOC_AIM) ? window.DOC_AIM.clone() : ap(J.Mc, 0.6, 0, -0.8).normalize() };   /* in s014 the pen points at the brass forehead */
prop(PLU, 'R', G2 => { const h = addTo(G2, M(geo(...capsuleGeo(0.55, 0.012, 0.012, 10, 3)), toon('#c8a070', '#5a3a1a', { rim: '#ffd8a0' }), 0.003)); h.position.set(0, -0.45, 0); h.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0));
  const cup = addTo(G2, M(geo(...ellipGeo(0.07, 0.07, 0.05, 18, 10, (x, y, z) => [x, y, Math.min(z, 0.01)])), toon('#d83a2a', '#6a1010', { rim: '#ffc0a0' }), 0.004)); cup.position.set(0, -0.47, 0); cup.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0)); });
PLU.grip = { R: true }; PLU.gripDir = { R: (t, J) => ap(J.Mc, 0.15, 0, 1).normalize() };
prop(PRI, 'R', G2 => { const b = addTo(G2, M(geo(...ellipGeo(0.035, 0.035, 0.07, 16, 10)), toon('#bfe6f2', '#4a7a8a', { rim: '#ffffff' }), 0.003)); b.position.set(0, 0, 0.03);
  const n = addTo(G2, M(geo(...capsuleGeo(0.03, 0.012, 0.012, 8, 3)), toon('#f4f0e8', '#8a8478'), 0.002)); n.position.set(0, 0, 0.1); });
for (const c of [DOC, PLU, PRI]) GRP[c === DOC ? 'doc' : c === PLU ? 'plu' : 'pri'].push(...Object.values(c.held));
// the cup (falls in s012), the green verdigris spot on the brass cheek, brass dust of the sneeze, little props for the glove montage
const CUP = grab('cup', () => { const G2 = new THREE.Group(); scene.add(G2); const wm = toon('#f4f0e8', '#9a9080', { rim: '#ffffff', rimAmt: 0.6 });
  const body = M(geo(...ellipGeo(0.045, 0.045, 0.05, 18, 10, (x, y, z) => [x * (1 - 0.15 * (z < 0 ? -z / 0.05 : 0)), y * (1 - 0.15 * (z < 0 ? -z / 0.05 : 0)), z])), wm, 0.003); scene.remove(body); G2.add(body);
  const shards = Array.from({ length: 14 }, (_, i) => { const r = rng(40 + i), s = M(new THREE.TetrahedronGeometry(0.012 + r() * 0.014, 0), wm, 0.0015); scene.remove(s); G2.add(s); return s; });
  return { G: G2, body, shards }; });
const SPOT = M(geo(...ellipGeo(0.022, 0.026, 0.004, 16, 8)), toon('#4ab88a', '#1a5a3a', { rim: '#c8ffe0', rimAmt: 0.6 }), 0.0015); GRP.spot = [SPOT];
const PROPS = grab('props', () => { const spoon = new THREE.Group(); scene.add(spoon); const st = toon('#dfe4ea', '#5a6068', { rim: '#ffffff', rimAmt: 1, mid: '#9aa2aa' });
  const h = M(geo(...capsuleGeo(0.12, 0.005, 0.005, 8, 3)), st, 0.0015); scene.remove(h); spoon.add(h); h.quaternion.setFromUnitVectors(ZUP, V3(1, 0, 0)); const bw = M(geo(...ellipGeo(0.022, 0.016, 0.006, 14, 8)), st, 0.0015); scene.remove(bw); spoon.add(bw); bw.position.set(0.135, 0, 0);
  spoon.position.set(1.9, 0.62, 0.93); spoon.rotation.z = 0.4;
  const bowl = M(geo(...ellipGeo(0.08, 0.08, 0.04, 20, 10, (x, y, z) => [x, y, Math.min(z, 0.0)])), toon('#7ac0e8', '#2a5a7a', { rim: '#ffffff' }), 0.002); bowl.position.set(1.85, 0.55, 0.95);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.21), new THREE.MeshLambertMaterial({ map: texCanvas(256, 180, (c, w, h2) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h2); c.lineWidth = 7; c.strokeStyle = '#ffb020'; c.beginPath(); c.arc(70, 60, 30, 0, 7); c.stroke(); c.strokeStyle = '#3a8a3a'; c.beginPath(); c.moveTo(10, 150); c.lineTo(240, 150); c.stroke(); c.strokeStyle = '#7b52dc'; c.beginPath(); c.moveTo(150, 140); c.lineTo(160, 90); c.lineTo(170, 140); c.stroke(); }) }));
  paper.position.set(-0.3, 3.3, 0.003); scene.add(paper);
  const crayon = M(geo(...capsuleGeo(0.08, 0.0065, 0.0065, 10, 3)), toon('#7b52dc', '#3a1a8a', { rim: '#ffffff' }), 0.0015);
  return { spoon, crayon }; });
const DUST = Array.from({ length: 40 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texCanvas(64, 64, (c) => { const g3 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g3.addColorStop(0, 'rgba(255,215,120,.9)'); g3.addColorStop(1, 'rgba(255,215,120,0)'); c.fillStyle = g3; c.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false })); scene.add(s); return s; });
GRP.dust = DUST;
for (const k of ['cup', 'spot', 'dust', 'props']) for (const o of GRP[k]) o.visible = false;
for (const n in GRP) GRP[n] = GRP[n].filter(Boolean);

// ================================================================ helpers
function show(...names) { const on = new Set(names); for (const n of Object.keys(GRP)) for (const o of GRP[n]) o.visible = on.has(n); showMarks(KC, on.has('K')); }
function setLook(name) { const L = LOOKS[name]; scene.background = L.bg; scene.fog = L.fog ? L.fog.clone() : null; }
const out3d = () => { if (QA_RUN) return; gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); };
const tipOf = s => { const f = KC.o['f0b' + s], d = V3(0, 0, 1).applyQuaternion(f.quaternion); return f.position.clone().addScaledVector(d, 0.04 * 0.6); };
function puff(x, y, rad, a, col = '255,236,226') { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
function flash(k, at = 0, a = 0.85) { const u = k - at; if (u < 0 || u > 0.2) return; g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = a * (1 - u / 0.2); g.fillStyle = '#fff6dc'; g.fillRect(0, 0, W, H); g.restore(); }
function popText(t, t0, text, x, y, col = '#ffc93a') { const k = t - t0; if (k < 0 || k > 2.2) return; const s = k < 0.12 ? lerp(1.8, 1, k / 0.12) : 1 + 0.06 * Math.exp(-(k - 0.12) * 20) * Math.cos((k - 0.12) * 50), a = 1 - ss((k - 1.8) / 0.4);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-0.08); g.scale(s, s); g.font = `900 150px ${FX.FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#0c0712'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore(); }
function bellRing(t, t0, P3) { const k = t - t0; if (k < 0 || k > 1.4) return; const [x, y] = FX.project(P3); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ph = (k * 1.6 + i * 0.25) % 1, r = 60 + ph * 420; g.globalAlpha = (1 - ph) * 0.8 * (1 - ss((k - 1.1) / 0.3)); g.strokeStyle = '#fff2c0'; g.lineWidth = 9 * (1 - ph) + 2;
    for (const a0 of [-0.6, Math.PI - 0.6]) { g.beginPath(); g.arc(x, y, r, a0, a0 + 1.2); g.stroke(); } } g.restore(); }
function memoryTint(a = 1) { g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.35 * a; g.fillStyle = '#ffc890'; g.fillRect(0, 0, W, H); g.restore(); }
function sunDrops(t, n, x0, y0, w, h, seed) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const ph = (t * (0.8 + r()) + r()) % 1, x = x0 + r() * w + ph * 40, y = y0 + r() * h + ph * ph * 160;
    puff(x, y, 8 + r() * 6, 0.9 * (1 - ph), '255,250,230'); g.fillStyle = `rgba(255,255,255,${0.9 * (1 - ph)})`; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.moveTo(x, y - 9); g.lineTo(x, y + 9); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); } g.restore(); }

// ================================================================ Kirito, six: one timeline. Pose time freezes while he is brass (a statue does not breathe).
const KS6 = 0.6, KHOME = [V3(0.46, 0.36, 0), Math.PI + 0.3];   // beside the lever, facing down the door's width (-x), so his face reads from the hall
const T_FROZE = 6.6, T_BACK = 42.38;
const kT = t => t < T_FROZE ? t : t < T_BACK ? T_FROZE : T_FROZE + (t - T_BACK);   // pose/face time
const KB = P0({ hz: 0.8, lean: 0.03, LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], cL: 0.4, cR: 0.4 });
const KWALK = CK.walkKeys(0.0, -1.6, 4, { L: 0.42, T: 0.32, sw: 0.1, base: PK(KB, { hp: 0.15 }) });
const REACH = PK(KB, { hz: 0.87, lean: 0.2, hp: 0.6, hyw: 0.15, LH: [0.3, 0.12, 1.5], aL: 1, cL: 0.7, ixL: 1, prL: 0.2, wfL: 0.3, poleL: [-0.3, 0.9, -0.5], RH: [0.02, -0.24, 0.78], cR: 0.3, LF: [0.04, 0.12], RF: [-0.04, -0.12] });
// after the revert (pose time 6.6 + ...): he drops back on his heels (6.6..6.9), the left hand comes down; Lilia already holds his right hand
const AFTER = PK(KB, { hz: 0.8, lean: 0.02, hp: 0.05, LH: [0.06, 0.2, 0.74], cL: 0.4, RH: [0.12, -0.24, 0.78], cR: 0.6, LF: [0.04, 0.12], RF: [-0.04, -0.12] });
const KKEYS = KWALK.concat([[1.45, PK(KB, { hx: 0, LF: [0.04, 0.12], RF: [-0.04, -0.12], hp: 0.3, LH: [0.15, 0.18, 1.0], cL: 0.4 }), 'io'], [2.0, REACH, 'out'], [T_FROZE, REACH],
  [T_FROZE + 0.25, PK(REACH, { hz: 0.82, aL: 0.6 }), 'io'], [T_FROZE + 0.7, AFTER, 'io'], [40, AFTER]]);
// face (pose time): fixed up on the handle, tongue of effort, then the frozen strain; after the revert: blink, sneeze, wonder, smile
K_FACE = [[[0, 'kidsmile'], [1.5, 'strain', 0.3], [3.2, 'strain'], [6.0, 'wonder', 0.15], [T_FROZE + 0.05, 'wonder'], [T_FROZE + 0.3, 'sneeze', 0.06], [T_FROZE + 0.62, 'shock', 0.08], [T_FROZE + 1.0, 'wonder', 0.2], [T_FROZE + 2.2, 'kidsmile', 0.3], [T_FROZE + 9, 'calm', 0.4], [T_FROZE + 20, 'kidsmile', 0.4]],
  [0.9, T_FROZE + 0.12, T_FROZE + 1.6, T_FROZE + 4.8, T_FROZE + 9.1, T_FROZE + 13.4, T_FROZE + 18.5, T_FROZE + 24.7, T_FROZE + 29.0],
  [[0, 0, 0.2], [1.3, 0.1, 0.9], [T_FROZE + 0.7, 0.6, 0.1], [T_FROZE + 1.4, 0.7, -0.3], [T_FROZE + 4.0, -0.2, 0.3], [T_FROZE + 21.7, -0.2, 0.3], [T_FROZE + 21.95, 0.6, -0.6], [T_FROZE + 24.1, 0.6, -0.6], [T_FROZE + 24.35, -0.2, 0.3]]];   /* s032: eyes on the sleeve, not the lens */
let TGT = LEVER_TIP.clone();
const TOUCH = V3(0.236, 0.068, 1.064);                         // fingertip on top of the lever
function poseKid(t, o = {}) {
  const pt = kT(t); HOME.K = o.home || KHOME; KEYS.K = o.keys || KKEYS;
  const fit = o.fit ?? (pt > 1.6 && pt < T_FROZE + 0.3);
  if (fit) { bagSurface = () => TGT; for (let it = 0; it < (o.iters ?? 3); it++) { cache.clear(); poseChar(KC, pt); poseMarks(KC, pt); kidScale(KC, HOME.K[0], KS6, 1.3);
      const err = TOUCH.clone().sub(tipOf('L')).divideScalar(KS6); TGT.add(err.multiplyScalar(0.9)); } }
  cache.clear(); poseChar(KC, pt); poseMarks(KC, pt); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false;
  kidScale(KC, HOME.K[0], KS6, 1.3);
  bagSurface = (t2, h) => h.clone();
  brassAt(t);
}
// the brass state over the chunk
function brassAt(t) {
  if (t < 6.05) { SPREAD.uRadius.value = 0; faceMaterial(KC, 0, null); return; }
  if (t < T_BACK - 1.0) { setMat('brass'); SPREAD.uOrigin.value.copy(TOUCH); SPREAD.uSeam.value = t < 9 ? 1 : 0;
    const r = t < 6.59 ? lerp(0, 0.03, (t - 6.05) / 0.54) : t < 7.49 ? lerp(0.03, 0.16, ss((t - 6.59) / 0.9)) : lerp(0.16, 1.4, ss((t - 7.49) / 1.1));
    SPREAD.uRadius.value = r; faceMaterial(KC, ss((t - 8.45) / 0.35), 'brass'); return; }
  // back to skin from Lilia's grip on the right hand
  setMat('skin', 'brass'); SPREAD.uOrigin.value.copy(HOLD_AT || TOUCH); SPREAD.uSeam.value = 1;
  const r = t < 40.62 ? 0 : t < 41.9 ? lerp(0, 0.2, ss((t - 40.62) / 1.28)) : lerp(0.2, 1.4, ss((t - 41.9) / 0.45));   /* human again by the start of s022b (42.38) */ SPREAD.uRadius.value = r;
  if (r >= 1.39) { SPREAD.uRadius.value = 0; SPREAD.uPPat.value = -1; }
  faceMaterial(KC, 1 - ss((t - 42.05) / 0.25), 'brass');
}
let HOLD_AT = null;
const freckleOn = t => t >= 43.0;
// Lilia, three: toddles in from the living room (35), sucking her thumb, grabs his right hand (35.9); counts with her free hand; laughs; holds on
const LB = P0({ hz: 0.79, LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72] });
const THUMB = PK(LB, { RH: [0.33, 0.0, 1.3], RHc: [0.1, 1, 1, 1, 1], RHr: 1.2, poleR: [0.25, -0.35, -0.9], hp: -0.2 });
const LWALK = CK.walkKeys(34.43, -2.0, 8, { L: 0.26, T: 0.18, sw: 0.1, base: PK(THUMB, { hz: 0.75 }), arm: 0.4 }).map(([t, p, e]) => [t, PK(p, { RH: THUMB.RH, RHc: THUMB.RHc, RHr: THUMB.RHr, poleR: THUMB.poleR, LH: [0.12, 0.2, 0.74] }), e]);   // thumb stays at her mouth while she toddles (walk keys swung the arm back: read as a back view with a 180° head)   // toddler steps short enough for her legs (QA LEG_STRETCH)
const LHOLD = PK(LB, { hz: 0.77, hp: -0.45, hyw: -0.3, LH: [0.2, 0.1, 0.8], LHc: CURL.grip });   // hz a touch lower: her straight legs stay within length (QA)
const LCOUNT = CK.countKeys(LHOLD, 'R', [38.45, 39.55, 40.6], { down: 41.6 });
const LKEYS = LWALK.concat([[36.3, PK(LHOLD, { hp: -0.5 }), 'io'], [37.8, LHOLD]], LCOUNT.filter(k => k[0] > 37.9), [[43.3, PK(LHOLD, { hp: 0.1, lean: -0.1, hz: 0.77 }), 'out'], [44.2, LHOLD, 'io'], [60, LHOLD]]);
LIL.keys = LKEYS; LIL.home = [V3(0.36, 0.6, 0), -Math.PI / 2];
LIL.face = [[[0, 'normal, level, dash'], [36.5, 'normal, raised, dash', 0.3], [38.3, 'normal, level, smile', 0.2], [41.8, 'happy, raised, smile', 0.1], [43.25, 'happy, raised, shout', 0.06], [43.9, 'happy, level, smile', 0.2], [60, 'happy, level, smile']],
  [35.2, 37.1, 41.2, 45.8, 49.9, 54.0, 57.8], [[34.5, 0.3, 0.5], [36.5, 0.6, 0.7], [38.3, 0.4, 0.3], [41.6, 0.6, 0.6]]];
CK.hold(LIL, 'L', (t, J) => { if (t < 35.75) return [V3(), 0]; const d = kidRightPalm.clone().sub(J.neck).normalize(); return [kidRightPalm.clone().addScaledVector(d, 0.01).add(V3(0, 0, 0.012)), ss((t - 35.75) / 0.25)]; });   // her wrist just short of his palm: her fingers wrap it
let kidRightPalm = V3();
function poseLil(t) { LIL._c.clear(); const J = CK.pose(LIL, t); }

// ================================================================ shots
const SHOTS = []; const shot = (t0, t1, id, fn) => SHOTS.push({ t0, t1, id, fn });
const home3 = () => { setLook('home'); };
function homeFrame(t, names, camP, camT, lens, post, hands = false) {
  home3(); show('home', ...names); if (hands) handsOnly(); HOMES.live(t); look(camP, camT, lens); out3d(); if (post) post(); HOMES.overlay(t); }
// ---- s001 (0-2.1) low, a six-year-old's height, down the hall: he trots to the front door and stretches on tiptoe for the handle
shot(0, 2.1, 's001', (k, t) => { poseKid(t); homeFrame(t, ['K'], V3(0.42 - k * 0.05, 3.9, 0.62), V3(0.05, 0.2, 0.82), 24); HOMES.grade(1); });
// ---- s002 (2.1-2.95) his face from slightly above: eyes fixed up on the handle, tongue out with effort
shot(2.1, 2.95, 's002', (k, t) => { poseKid(t); const J = rig('K', kT(t)), hc = KC.o.head.position.clone(), f = ap(J.Y, 1, 0, 0);
  homeFrame(t, ['K'], hc.clone().addScaledVector(f, 0.62).add(V3(0.12, 0, 0.3)), hc.clone().add(V3(0, 0, 0.02)), 40); HOMES.grade(2); });
// ---- s003 (2.95-3.6) his POV, low: the door huge, the handle at the top of frame, sunlight under the door
shot(2.95, 3.6, 's003', (k, t) => { poseKid(t); homeFrame(t, [], V3(0.3, 0.95, 0.6), V3(0.27, 0.05, 1.12 + k * 0.05), 22); HOMES.grade(3); });
// ---- s004-s006 (3.6-6.59) the first touch count ever, slow and clumsy: XCU of small bare fingertips on the brass handle; 1 . 2 . 3, the flood
const TC1 = { t0: 3.5, at: TOUCH, r: 150, pace: 'slow', ticks: [0.25, 1.05, 2.55], tint: '#ffd77a' };
shot(3.6, 6.59, 's004', (k, t) => { poseKid(t); for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = true;
  home3(); show('home', 'K'); for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; HOMES.live(t);
  look(TOUCH.clone().add(V3(-0.2, 0.33, -0.02)), TOUCH.clone().add(V3(0.04, 0.03, -0.03)), 70, 0.03); const tc = FX.touchCount(t, TC1);
  cam.position.x += tc.shake[0] * 0.0002; out3d(); FX.touchCount(t, TC1); flash(t, 6.03, 0.6); HOMES.grade(4); });
// ---- s007a (6.59-7.49) the gold crawls from the fingertips over the knuckles; the camera rides with the front
shot(6.59, 7.49, 's007a', (k, t) => { poseKid(t); home3(); show('home', 'K'); for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; HOMES.live(t);
  const gp = KC.o.glL.position.clone(); look(TOUCH.clone().lerp(gp, ss(k / 0.9)).add(V3(-0.16, 0.24, 0.05)), TOUCH.clone().lerp(gp, ss(k / 0.9)), 60); out3d(); HOMES.grade(5); });
// ---- s007b (7.49-8.39) tilt up: gold climbs the wrist, the arm, the neck, across the cheek; the hoodie stays purple
shot(7.49, 8.39, 's007b', (k, t) => { poseKid(t); const J = rig('K', kT(t)), sh = KC.o.uaL.position.clone(), hc = KC.o.head.position.clone(), u = ss(k / 0.9);
  homeFrame(t, ['K'], sh.clone().lerp(hc, u).add(V3(0.45, 0.35, 0.1)), KC.o.glL.position.clone().lerp(hc, u), 40); HOMES.grade(6); });
// ---- s007c (8.39-9.11) XCU: the eyes go bright metal
shot(8.39, 9.11, 's007c', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(), f = V3(0.25, 1, 0.18).normalize();
  homeFrame(t, ['K'], hc.clone().addScaledVector(f, 0.42 - k * 0.08), hc.clone().add(V3(0, 0, 0.0)), 50); flash(t, 8.45, 0.7); HOMES.grade(7); });
// ---- s007d (9.11-10.19) a small brass statue holding the handle; the kettle keeps whistling in the background
shot(9.11, 10.19, 's007d', (k, t) => { poseKid(t); homeFrame(t, ['K'], V3(-0.42 + k * 0.04, 0.62, 1.02), V3(0.34, 0.2, 0.82), 26); HOMES.grade(8); });   // from in front, past the lever: the frozen arm up on the handle reads (from the hall it read as a slouch)
// ---- s008 (10.19-12.6) wide hall, the statue at the door; odometer 180 kg
shot(10.19, 12.6, 's008a', (k, t) => { poseKid(t); homeFrame(t, ['K'], V3(-0.46 + k * 0.03, 0.66, 1.0), V3(0.36, 0.22, 0.7), 19);   /* the arm up on the lever, from in front (inside the coats) */
  FX.odometer(t, { t0: 10.55, value: 180, suffix: 'kg', at: [W * 0.66, H * 0.38], anchor: KC.o.chest.position.clone(), size: 100, dur: 1.0, hold: 1.0 }); HOMES.grade(9); });
// ---- s008b (12.6-14.6) tilt from the floor under his sneakers (the boards bow) up to the frozen face
shot(12.6, 14.6, 's008b', (k, t) => { poseKid(t); const ft = KC.o.ftL.position.clone(), hc = KC.o.head.position.clone(), u = ss(k / 2.0);
  homeFrame(t, ['K'], V3(0.55, 1.05, 0.3 + u * 0.55), ft.clone().lerp(hc, u), 30); HOMES.grade(10); });
// ---- s009 (14.6-16.77) push into the brass ear and the metal eye: the eye shines but cannot move
shot(14.6, 16.77, 's009', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(), u = ss(k / 2.17);
  homeFrame(t, ['K'], hc.clone().add(V3(-0.5 + u * 0.22, 0.32 - u * 0.1, 0.05)), hc.clone().add(V3(0.02, -0.04, 0.02)), lerp(40, 60, u)); HOMES.grade(11); });
// ---- s010 (16.77-20.5) quick pan of the three sounds from behind the statue: kettle → mother crossing the kitchen doorway calling → TV dog; ends on the brass back of his head
MOM.keys = CK.walkKeys(17.6, 0, 6, { L: 0.55, T: 0.5, sw: 0.1, base: P0({ hyw: 0.3 }) }).concat([[22.6, P0()]]);
MOM.face = [[[0, 'normal, level, smile'], [18.3, 'normal, raised, shout', 0.1], [18.7, 'normal, raised, o', 0.1], [19.1, 'normal, raised, shout', 0.1], [19.5, 'normal, level, smile', 0.1],
  [23.2, 'wide, raised, shout', 0.05], [24.6, 'wide, sad, o', 0.3], [44.6, 'wide, raised, o', 0.2], [51.4, 'normal, sad, frown', 0.3], [60, 'normal, sad, frown']], [21.5, 25.6, 47.7, 53.1], [[23.15, -0.6, 0], [44.5, -0.4, -0.2]]];
shot(16.77, 20.5, 's010a', (k, t) => { poseKid(t); MOM.home = [V3(1.35, 2.45, 0), -Math.PI / 2 - 0.6];   /* standing (a sliding home read as FOOT_SLIDE) */ /* turned to the hall, calling him */ MOM.keys = [[0, P0({ RH: [0.25, -0.18, 0.98], RHc: CURL.hold,   /* calls with the head turned; a cupped hand kept ending inside her head */ LH: [0.15, 0.2, 0.95], LHc: CURL.hold, hyw: 0.6, hp: -0.05 })]]; MOM._c.clear(); CK.pose(MOM, t);
  const u = clamp(k / 3.73, 0, 1), mh = CK.rigC(MOM, t).hc.clone().add(V3(0, 0, -0.25)), tg = u < 0.62 ? mh : mh.lerp(KC.o.head.position.clone(), ss((u - 0.62) / 0.12));   // hold on her calling, whip to the boy at the door
  homeFrame(t, ['K', 'mom'], V3(-0.35, 1.5, 1.0), tg, u < 0.62 ? 30 : 34); HOMES.grade(12); });
// ---- s011 (20.5-23.28) insert: brass fingers locked on the handle; one finger tries to twitch, a hairline shimmer, nothing moves
shot(20.5, 23.28, 's011', (k, t) => { poseKid(t); home3(); show('home', 'K'); for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; HOMES.live(t);
  look(TOUCH.clone().add(V3(0.05, 0.3, 0.08)), TOUCH.clone().add(V3(0.03, 0.03, -0.02)), 70); out3d();
  const tw = Math.max(0, Math.sin((k - 1.0) * 9)) * (k > 1.0 && k < 1.7 ? 1 : 0), [x, y] = FX.project(tipOf('L')); g.save(); g.globalCompositeOperation = 'screen'; g.strokeStyle = `rgba(255,240,200,${0.8 * tw})`; g.lineWidth = 3;
  g.beginPath(); g.moveTo(x - 50, y - 60); g.lineTo(x + 60, y + 50); g.stroke(); g.restore(); HOMES.grade(13); });
// ---- s012 (23.28-23.78) the cup shatters on the kitchen tiles, slow motion
shot(23.28, 23.78, 's012a', (k, t) => { home3(); show('home', 'cup', 'mom'); HOMES.live(t); MOM.home = [V3(1.86, 2.62, 0), -Math.PI / 2 - 0.55]; MOM.keys = [[0, P0({ LH: [0.27, 0.07, 1.4], RH: [0.27, -0.07, 1.4], LHc: CURL.open, RHc: CURL.open, hp: 0.1, lean: -0.05 })]]; MOM.face = [[[0, 'normal, raised, o']], [], []]; MOM._c.clear(); CK.pose(MOM, t);   /* the mother screams, hands to her mouth: the cup slips */ const C = CUP, u = k / 0.5, fall = clamp(u / 0.35, 0, 1), P0c = V3(1.66, 2.4, 0.05);   // on open floor beside her feet (1.45, 2.3 was under the table)
  C.body.visible = u < 0.36; C.body.position.set(0, 0, 0); C.G.position.set(P0c.x, P0c.y, lerp(0.75, 0.05, fall * fall)); C.G.rotation.set(fall * 2.2, fall * 0.8, 0);
  C.shards.forEach((s2, i) => { const r = rng(60 + i), a = r() * 6.28, sp = 0.2 + r() * 0.5, kk = Math.max(0, u - 0.35) * 0.5; s2.visible = u >= 0.35; s2.position.set(Math.cos(a) * sp * kk, Math.sin(a) * sp * kk, 0.01 + Math.max(0, (0.9 * r() * kk - 4.9 * kk * kk))); s2.rotation.set(kk * 9 * r(), kk * 7, 0); });
  if (u >= 0.35) C.G.rotation.set(0, 0, 0), C.G.position.z = 0.0;
  C.G.scale.setScalar(1.6); C.G.updateMatrixWorld(true); const CW = C.G.getWorldPosition(V3()), base = CW.clone().setZ(0.12); CW.z = Math.max(0.12, CW.z); if (u < 0.3) look(P0c.clone().add(V3(-1.25, -0.55, 1.0)), P0c.clone().add(V3(0.12, 0.12, 0.85)), 22); else look(base.clone().add(V3(-0.45, -0.35, 0.28)), CW.clone().lerp(base, 0.3), 30);   /* first her scream and the cup leaving her hands, then down to the tiles */   /* the camera tilts with the falling cup */   /* aimed at the cup's real world position */ out3d(); C.G.scale.setScalar(1); HOMES.overlay(t); HOMES.grade(14);   /* low and close at tile level: the cup falls into frame and bursts into big shards */
  { if (u >= 0.35 && u < 0.5) { const [x, y] = FX.project(P0c); g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; for (let i = 0; i < 9; i++) { const a2 = -Math.PI * (0.05 + 0.9 * i / 8), r0 = 50 + 300 * (u - 0.35), r1 = r0 + 50; g.beginPath(); g.moveTo(x + Math.cos(a2) * r0, y + Math.sin(a2) * r0 * 0.6); g.lineTo(x + Math.cos(a2) * r1, y + Math.sin(a2) * r1 * 0.6); g.stroke(); } g.restore(); } } });
// ---- s012b (23.78-24.68) handheld: mother in the kitchen doorway, hands to her mouth; father heaves at the statue, it does not budge; his slippers slide
const HEAVE = P0({ hz: 0.6, lean: 0.3, hp: -0.1, LH: [0.2, 0.14, 0.95], RH: [0.2, -0.14, 0.95], LHc: CURL.grip, RHc: CURL.grip, LF: [-0.15, 0.16], RF: [-0.32, -0.14] });
DAD.keys = [[0, P0()], [23.7, HEAVE], [24.0, PK(HEAVE, { lean: 0.2, hz: 0.66, hx: -0.06, LF: [-0.2, 0.16], RF: [-0.38, -0.14] }), 'io'], [24.3, HEAVE, 'io'], [24.6, PK(HEAVE, { lean: 0.15, hz: 0.68, hx: -0.08, LF: [-0.24, 0.16], RF: [-0.42, -0.14] }), 'io'],
  [25.0, P0()], [44.4, P0({ hz: 0.55, lean: 0.35, LH: [0.3, 0.25, 0.7], RH: [0.3, -0.25, 0.7] })], [51.2, P0({ hz: 0.55, lean: 0.35, LH: [0.3, 0.25, 0.7], RH: [0.3, -0.25, 0.7] })],
  [52.0, P0({ hz: 0.6, lean: 0.4, LH: [0.45, 0.12, 0.75], RH: [0.45, -0.2, 0.8], LHc: CURL.open, RHc: CURL.open }), 'io'], [52.5, P0({ hz: 0.6, lean: 0.25, LH: [0.25, 0.2, 0.9], RH: [0.25, -0.2, 0.92], LHc: CURL.relax, RHc: CURL.relax }), 'snap'], [60, P0()]];
DAD.face = [[[0, 'normal, frown, grim'], [23.8, 'rage, frown, zigzag', 0.1], [25, 'normal, sad, o', 0.3], [44.5, 'wide, raised, o', 0.2], [51.9, 'normal, raised, o', 0.1], [52.5, 'normal, sad, frown', 0.15], [68.5, 'normal, level, smile', 0.3]], [26, 47.1, 53.4, 69.6], [[23.8, 0, 0.6]]];
shot(23.78, 24.68, 's012b', (k, t) => { poseKid(t); DAD.home = [V3(0.32, 0.82, 0), -Math.PI / 2 - 0.15]; DAD._c.clear();
  { const hc = KC.o.head.position.clone(); CK.hold(DAD, 'L', () => [hc.clone().add(V3(0.13, 0.05, -0.2)), 1]); CK.hold(DAD, 'R', () => [hc.clone().add(V3(-0.13, 0.05, -0.2)), 1]); }   /* both hands on the statue's shoulders, heaving */
  CK.pose(DAD, t);
  MOM.home = [V3(0.95, 2.15, 0), Math.PI]; MOM.keys = [[0, P0({ LH: [0.27, 0.07, 1.4], RH: [0.27, -0.07, 1.4], hp: 0.1 })]]; MOM._c.clear(); CK.pose(MOM, t);
  const sh = V3(Math.sin(t * 23) * 0.015, 0, Math.cos(t * 19) * 0.012); homeFrame(t, ['K', 'dad', 'mom'], V3(-0.25, 1.7, 1.3).add(sh), V3(0.45, 0.55, 0.75), 22, () => {});   /* from up the hall: the father heaving at the statue's shoulders, the mother in the doorway behind */ HOMES.grade(15); });
// ---- s013 (24.68-26.6) comedy line-up: pan along the hall, three visitors queue at the door, each with a tool
DOC.face = [[[0, 'normal, level, dash'], [26.7, 'normal, raised, o', 0.2], [28.6, 'wide, raised, o', 0.05]], [25.5, 29.6], [[26.6, 0, -0.6]]];
PLU.face = [[[0, 'normal, raised, dash'], [31.2, 'wide, raised, o', 0.2]], [26.3, 32.4], [[30.2, 0.4, -0.1]]];
PRI.face = [[[0, 'normal, level, dash'], [30.4, 'closed, level, dash', 0.1], [31.6, 'normal, raised, dash', 0.2], [32.5, 'wide, raised, o', 0.1]], [25.1, 33.8], [[32.3, 0.3, -0.2]]];
const DOCTAP = P0({ hz: 0.72, lean: 0.55, hp: 0.25, RH: [0.38, -0.05, 1.0], RHc: CURL.grip, LH: [-0.05, 0.22, 1.25], LHc: CURL.relax, LF: [0.05, 0.12], RF: [-0.15, -0.12] });
DOC.keys = [[0, P0({ RH: [0.08, -0.2, 0.9], RHc: CURL.grip })], [26.6, P0({ RH: [0.08, -0.2, 0.9], RHc: CURL.grip })], [27.4, DOCTAP, 'io'], [28.45, PK(DOCTAP, { RH: [0.4, -0.05, 1.05] }), 'io'], [28.6, DOCTAP, 'snap'], [29.0, PK(DOCTAP, { RH: [0.36, -0.05, 1.08] }), 'out'], [30, DOCTAP]];
PLU.keys = [[0, P0({ RH: [0.12, -0.22, 0.95], RHc: CURL.grip })], [40, P0({ RH: [0.12, -0.22, 0.95], RHc: CURL.grip })]];
const FLICK0 = P0({ RH: [0.25, -0.18, 1.25], RHc: CURL.grip, hp: 0.1 }), FLICK1 = P0({ RH: [0.45, -0.05, 1.35], RHc: CURL.grip, hp: 0.1 });
PRI.keys = [[0, P0({ RH: [0.12, -0.2, 1.0], RHc: CURL.grip })], [30.3, FLICK0, 'io'], [30.75, FLICK1, 'snap'], [31.0, FLICK0, 'io'], [31.25, FLICK1, 'snap'], [31.6, P0({ RH: [0.12, -0.2, 1.0], RHc: CURL.grip }), 'io']];
PRI.grip = { R: true }; PRI.gripDir = { R: (t, J) => ap(J.Mc, 1, 0, 0.6).normalize() };
function poseVisitors(t, at) { for (const [c, p] of [[DOC, at[0]], [PLU, at[1]], [PRI, at[2]]]) { c.home = p; c._c.clear(); CK.pose(c, t); } }
const QUEUE = [[V3(0.05, 0.95, 0), -Math.PI / 2], [V3(-0.1, 1.75, 0), -Math.PI / 2 + 0.1], [V3(0.1, 2.55, 0), -Math.PI / 2 - 0.1]];
shot(24.68, 26.6, 's013a', (k, t) => { poseKid(t); poseVisitors(t, QUEUE); const u = ss(k / 1.92);
  homeFrame(t, ['K', 'doc', 'plu', 'pri'], V3(0.68, 3.3 - u * 2.1, 1.45), V3(-0.2, 2.6 - u * 2.0, 1.1), 24); HOMES.grade(16); });
// ---- s014 (26.6-28.6) the doctor bends and taps the brass forehead with a pen, ear cocked like a mechanic
const DOC_AT = [V3(0.12, 0.92, 0), -Math.PI / 2 + 0.25];
shot(26.6, 28.6, 's014', (k, t) => { poseKid(t); poseVisitors(t, [DOC_AT, QUEUE[1], QUEUE[2]]);
  homeFrame(t, ['K', 'doc'], V3(0.95, 0.85, 1.05), V3(0.18, 0.55, 0.95), 30); HOMES.grade(17); });
// ---- s015 (28.6-30.24) XCU: the brass head rings like a bell; vibration lines ripple out; the doctor's glasses and the picture frames tremble
shot(28.6, 30.24, 's015', (k, t) => { poseKid(t); poseVisitors(t, [DOC_AT, QUEUE[1], QUEUE[2]]); const hc = KC.o.head.position.clone(), sh = Math.exp(-k * 3) * 0.006;
  homeFrame(t, ['K', 'doc'], hc.clone().add(V3(0.55 + Math.sin(t * 90) * sh, 0.55, 0.12)), hc.clone().add(V3(0, 0.1, 0.05)), 34); bellRing(t, 28.62, hc); HOMES.grade(18); });
// ---- s016 (30.24-32.2) the priest flicks holy water; the drops sparkle in the sun beam; the plumber watches with his wrench
const PRI_AT = [V3(-0.05, 1.1, 0), -Math.PI / 2 - 0.15], PLU_AT = [V3(0.5, 1.45, 0), -Math.PI / 2 - 0.6];
shot(30.24, 32.2, 's016', (k, t) => { poseKid(t); poseVisitors(t, [[V3(2.0, 2.4, 0), Math.PI], PLU_AT, PRI_AT]);
  homeFrame(t, ['K', 'pri', 'plu'], V3(-0.6, 2.4, 1.25), V3(0.1, 0.6, 0.9), 24, () => { if (t > 30.75 && t < 31.9) { const [x, y] = FX.project(PRI.held.R.position); sunDrops(t, 12, x - 40, y - 40, 260, 120, 7); } }); HOMES.grade(19); });
// ---- s017 (32.2-34.43) insert: where the drop hit the brass cheek, a small green verdigris spot blooms
shot(32.2, 34.43, 's017', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(), J = rig('K', kT(t));
  homeFrame(t, ['K', 'spot'], hc.clone().add(V3(-0.18, 0.4, 0.04)).lerp(hc.clone().add(V3(-0.08, 0.22, 0.0)), ss(k / 2.2)), hc.clone().add(V3(-0.04, 0.06, -0.04)), 50); HOMES.grade(20); });
// ---- s018 (34.43-36.53) floor-level track between the adults' legs: Lilia toddles in, thumb in mouth, and grabs the brass RIGHT hand
shot(34.43, 36.53, 's018', (k, t) => { poseKid(t); poseLil(t); poseVisitors(t, [[V3(0.55, 1.3, 0), -Math.PI / 2 - 0.4], [V3(-0.4, 1.6, 0), -Math.PI / 2 + 0.3], [V3(0.6, 2.2, 0), Math.PI]]);
  const J = CK.rigC(LIL, t); homeFrame(t, ['K', 'lil', 'doc', 'plu', 'pri'], V3(0.05 + k * 0.05, J.hip.y + 1.3, 0.28), V3(-0.1, J.hip.y - 0.6, 0.4), 22); HOMES.grade(21); });
// ---- s019 (36.53-37.4) low close at her height: the brass brother gleams in her eyes
shot(36.53, 37.4, 's019', (k, t) => { poseKid(t); poseLil(t); const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0);
  homeFrame(t, ['K', 'lil'], J.hc.clone().add(V3(-0.42, -0.5, -0.04)), J.hc.clone().add(V3(0, 0, 0.0)), 28, () => { const [x, y] = FX.project(J.hc.clone().addScaledVector(f, 0.15)); g.save(); g.globalCompositeOperation = 'screen'; puff(x - 30, y, 26, 0.5, '255,210,110'); puff(x + 30, y, 26, 0.5, '255,210,110'); g.restore(); }); HOMES.grade(22); });
// ---- s020 (37.4-38.32) insert: tiny bare fingers wrapping around the brass right hand
shot(37.4, 38.32, 's020', (k, t) => { poseKid(t); poseLil(t); const p = kidRightPalm.clone();
  homeFrame(t, ['K', 'lil'], p.clone().add(V3(-0.22, 0.12, 0.12)), p.clone(), 50, null, true); HOMES.grade(23); });
// ---- s021 (38.32-41.48) her colour: the ring fills warm yellow around the joined hands, one third per word; her counting fingers behind
const TC2 = { t0: 38.2, at: null, r: 190, color: 'yellow', pace: 'slow', ticks: [0.3, 1.35, 2.4], tint: '#fff2b8' };
shot(38.32, 41.48, 's021', (k, t) => { poseKid(t); poseLil(t); const p = kidRightPalm.clone(); TC2.at = p;
  homeFrame(t, ['K', 'lil'], p.clone().add(V3(-0.32 + k * 0.03, 0.3, 0.1)), p.clone(), 44, null, true); FX.touchCount(t, TC2); HOMES.grade(24); });
// ---- s022a (41.48-42.38) skin flows back out from her fingers along the brass hand and arm
shot(41.48, 42.38, 's022a', (k, t) => { poseKid(t); poseLil(t); const p = kidRightPalm.clone();
  homeFrame(t, ['K', 'lil'], p.clone().add(V3(-0.15, 0.3, 0.2)), p.clone().add(V3(0.08, -0.02, 0.12)), 42, () => { const [x, y] = FX.project(p); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 160, 0.3, '255,220,140'); g.restore(); }, true); HOMES.grade(25); });
// ---- s022b (42.38-43.28) he blinks, human again, and sneezes: a puff of brass dust
shot(42.38, 43.28, 's022b', (k, t) => { poseKid(t); poseLil(t); const hc = KC.o.head.position.clone();
  DUST.forEach((s2, i) => { const r = rng(i + 3), ph = clamp((t - 42.85) / 0.7, 0, 1); s2.visible = ph > 0 && ph < 1; s2.position.copy(hc).add(V3(-r() * 0.1 - ph * 0.3 * r(), (r() - 0.5) * 0.3 * ph + 0.12, (r() - 0.6) * 0.2 * ph)); s2.scale.setScalar(0.03 + ph * 0.08); s2.material.opacity = 0.8 * (1 - ph); });
  homeFrame(t, ['K', 'lil', 'dust'], hc.clone().add(V3(0.12, 0.62, 0.05)), hc.clone().add(V3(0, 0, -0.02)), 40); HOMES.grade(26); });
// ---- s022c (43.28-43.88) reaction: Lilia laughs
shot(43.28, 43.88, 's022c', (k, t) => { poseKid(t); poseLil(t); const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0);
  homeFrame(t, ['K', 'lil'], J.hc.clone().add(V3(-0.62, -0.48, 0.04)), J.hc.clone().lerp(KC.o.head.position, 0.45).add(V3(0, 0, -0.04)), 22); HOMES.grade(27); });   // both faces
// ---- s022d (43.88-44.48) his left wrist: one small freckle stays brass
shot(43.88, 44.48, 's022d', (k, t) => { poseKid(t); poseLil(t); const fp = KC.marks.parts.freckle.position.clone();
  homeFrame(t, ['K', 'lil'], fp.clone().add(V3(0.1 - k * 0.03, 0.16, 0.1)), fp, 60, () => { const [x, y] = FX.project(fp); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 60 + 20 * Math.sin(t * 8), 0.45, '255,210,110'); g.restore(); }); HOMES.grade(28); });
// ---- s023 (44.48-46.4) the two kids hand in hand at the door, the parents frozen mid-rush behind them
const MOMRUSH = P0({ LH: [0.27, 0.08, 1.4], RH: [0.27, -0.08, 1.4], lean: 0.12, hp: 0.15 });
shot(44.48, 46.4, 's023', (k, t) => { poseKid(t); poseLil(t); MOM.home = [V3(0.35, 1.6, 0), -Math.PI / 2 - 0.2]; MOM.keys = [[0, MOMRUSH]]; MOM._c.clear(); CK.pose(MOM, t); DAD.home = [V3(-0.25, 1.15, 0), -Math.PI / 2 + 0.2]; DAD._c.clear(); CK.pose(DAD, t);
  homeFrame(t, ['K', 'lil', 'mom', 'dad'], V3(0.6, 0.15, 1.8), V3(-0.1, 1.45, 0.55), 20); HOMES.grade(29); });
// ---- s024 (46.4-47.7) Lilia beaming, pleased with herself
shot(46.4, 47.7, 's024', (k, t) => { poseKid(t); poseLil(t); const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0);
  homeFrame(t, ['K', 'lil'], J.hc.clone().add(V3(-0.62, -0.48, 0.04)), J.hc.clone().lerp(KC.o.head.position, 0.35).add(V3(0, 0, -0.04)), 24); HOMES.grade(30); });
// ---- s025 (47.7-51.25) insert: joined hands; a ghost of the ring fills again as a rule reminder; "3 s"
const TC3 = { t0: 48.0, at: null, r: 200, color: 'yellow', pace: 'slow', ticks: [0.35, 1.15, 1.95], tint: '#fff2b8' };
shot(47.7, 51.25, 's025', (k, t) => { poseKid(t); poseLil(t); const p = kidRightPalm.clone(); TC3.at = p;
  homeFrame(t, ['K', 'lil'], p.clone().add(V3(-0.3, 0.34, 0.2)), p.clone().add(V3(0, 0.02, 0.04)), 44, null, true); g.save(); g.globalAlpha = 0.6; FX.touchCount(t, TC3); g.restore(); popText(t, 50.05, '3 s', W * 0.72, H * 0.3); HOMES.grade(31); });
// ---- s026 (51.25-54.3) the parents' hands hover over the boy and pull back, afraid; Lilia already holds him
shot(51.25, 54.3, 's026', (k, t) => { poseKid(t); poseLil(t); MOM.home = [V3(0.45, 0.95, 0), -Math.PI / 2 - 0.35]; MOM.keys = [[0, P0()], [51.8, P0({ RH: [0.4, -0.12, 0.95], RHc: CURL.open, lean: 0.25, hp: 0.3 }), 'io'], [52.45, P0({ RH: [0.06, -0.2, 0.82], RHc: CURL.relax, lean: 0.05, hp: 0.1 }), 'snap'], [60, P0({ RH: [0.06, -0.2, 0.82], hp: 0.1 })]];
  MOM._c.clear(); CK.pose(MOM, t); DAD.home = [V3(-0.35, 0.9, 0), -Math.PI / 2 + 0.3]; DAD._c.clear(); CK.pose(DAD, t);
  homeFrame(t, ['K', 'lil', 'mom', 'dad'], V3(-0.6, 0.18, 1.75), V3(0.1, 1.2, 0.55), 20); HOMES.grade(32); });
// ---- s027 (54.3-56.2) insert, push in: the brass freckle on his left wrist shining on skin
shot(54.3, 56.2, 's027', (k, t) => { poseKid(t); poseLil(t); const fp = KC.marks.parts.freckle.position.clone(), u = ss(k / 1.9);
  homeFrame(t, ['K', 'lil'], fp.clone().add(V3(0.2 - 0.1 * u, 0.26 - 0.12 * u, 0.12 - 0.04 * u)), fp, 55, () => { const [x, y] = FX.project(fp); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 70, 0.4, '255,210,110'); g.restore(); }); HOMES.grade(33); });
// ---- s028 (56.2-58.62) pan from the freckle on his left wrist across his chest to his right hand in Lilia's
shot(56.2, 58.62, 's028', (k, t) => { poseKid(t); poseLil(t); const fp = KC.marks.parts.freckle.position.clone(), p = kidRightPalm.clone(), u = ss(k / 2.4), tg = fp.clone().lerp(p, u);
  homeFrame(t, ['K', 'lil'], tg.clone().add(V3(0.0, 0.42, 0.14)), tg, 45); HOMES.grade(34); });
// ---- s029 (58.62-60.5) Lilia lets go for a beat: his right palm, plain clean skin, warm
shot(58.62, 60.5, 's029', (k, t) => { poseKid(t); poseLil(t); const p = kidRightPalm.clone();
  homeFrame(t, ['K', 'lil'], p.clone().add(V3(-0.12, 0.25, 0.3)), p.clone(), 50, () => { const [x, y] = FX.project(p); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 120, 0.25, '255,220,160'); g.restore(); }, true); HOMES.grade(35); });
// ---- s030 (60.5-62.71) from behind: the two of them walking down the hall, her hand always in his right; ghost frames of other days
const KWALKB = CK.walkKeys(60.3, 0, 8, { L: 0.42, T: 0.32, sw: 0.1, base: AFTER }).map(([tt, p, e]) => [kT(tt), p, e]);
const LWALKB = CK.walkKeys(60.3, 0, 10, { L: 0.42, T: 0.26, sw: 0.1, base: LHOLD });
const LWALKB_R = CK.walkKeys(60.3, 0, 8, { L: 0.42, T: 0.32, sw: 0.1, base: PK(LHOLD, { LH: [0.12, 0.2, 0.78] }) }).map(([tt, p, e]) => [tt, Object.assign(p, { LH: [p.LH ? 0.12 : 0.12, 0.2, 0.78], LHc: CURL.grip }), e]);
shot(60.5, 62.71, 's030', (k, t) => {
  const draw = (tt, a) => { poseKid(tt, { home: [V3(-0.08, 0.7, 0), Math.PI / 2], keys: KWALKB, fit: false }); LIL.home = [V3(0.22, 0.7, 0), Math.PI / 2]; LIL.keys = LWALKB_R; { const hp = KC.o.glR.position.clone(); CK.hold(LIL, 'L', (t2, J2) => { const d = J2 && J2.hip ? hp.distanceTo(J2.hip) : 9; return [hp.clone().add(V3(0.03, 0.0, 0.01)), d > 0.5 ? 0 : clamp((tt - 60.9) / 0.35, 0, 1)]; }); }   /* only when his hand is within her reach (guards a stale hand in the QA pass) */ poseLil(tt);   /* she walks on his RIGHT, her left hand in his right */ LIL.keys = LKEYS; LIL.home = [V3(0.36, 0.6, 0), -Math.PI / 2]; };
  draw(t); homeFrame(t, ['K', 'lil'], V3(0.1, 0.05 + k * 0.35, 0.8), V3(0.1, 4.0 + k * 0.5, 0.55), 22);   /* lower: the joined hands between them */ memoryTint(0.6); HOMES.grade(36); });
// ---- s031 (62.71-64.21) match cut: the same grip, the hands now 17 and 14 (the garage, the bulb)
shot(62.71, 64.21, 's031', (k, t) => { setLook('garage'); show('garage', 'K', 'lim'); setBare(KC, 'R', true); KC.marks.parts.freckle.visible = true;   /* match cut on s030: the same view from behind, the same grip, now 17 and 14 */
  HOME.K = [V3(-0.1, 2.7, 0), Math.PI / 2]; KEYS.K = [[0, PK(P0(), { RH: [0.08, -0.26, 0.8], cR: 0.55, hp: -0.1, hyw: -0.15 })]]; cache.clear(); poseChar(KC, t); poseMarks(KC, t); adultScale(KC); SPREAD.uRadius.value = 0; faceMaterial(KC, 0, null);
  for (const n of ['band', 'tail1', 'tail2']) KC.o[n].visible = false;
  const palm = KC.o.glR.position.clone(); LIM.home = [V3(0.36, 2.7, 0), Math.PI / 2]; LIM.keys = [[0, P0({ LH: [0.08, 0.22, 0.8], LHc: CURL.grip, hp: -0.1, hyw: 0.15 })]]; LIM.ht = {};
  CK.hold(LIM, 'L', () => [palm.clone().add(V3(0.03, 0.0, 0.01)), 1]); LIM._c.clear(); CK.pose(LIM, t);
  GAR.live(t); look(V3(0.12, 0.85 - k * 0.1, 1.1), V3(0.12, 3.8, 0.95), 24); RIMH.position.copy(palm.clone().add(V3(0.0, -0.3, 0.25))); RIMH.intensity = 3.5; RIMH.visible = true; out3d(); RIMH.visible = false; RIMH.intensity = 2.5; GAR.overlay(t); GAR.grade(37); });
// ---- s032 (64.21-66.6) he pushes the brass handle through his hoodie sleeve: nothing happens, the door opens
const SLEEVE = PK(AFTER, { LH: [0.44, 0.28, 1.78], cL: 0.9, aL: 1, lean: 0.18, hz: 0.86, poleL: [-0.3, 0.9, -0.5] });
const KSLV = [[0, AFTER], [kT(64.6), PK(SLEEVE, { aL: 0.6 }), 'io'], [kT(65.1), SLEEVE, 'out'], [kT(65.5), PK(SLEEVE, { LH: [0.46, 0.3, 1.66] }), 'io'], [kT(66.6), PK(SLEEVE, { LH: [0.48, 0.3, 1.64] })]];
const KH32 = [V3(0.4, 0.28, 0), Math.PI + 0.3];
shot(64.21, 66.6, 's032', (k, t) => { const W = LEVER_TIP.clone().add(V3(0.035, 0.03, 0.035)), T2 = W.clone();   // the sleeve end rests on top of the lever (fit in pre-scale space)
  for (let it = 0; it < 4; it++) { bagSurface = () => T2; cache.clear(); poseKid(t, { home: KH32, keys: KSLV, fit: false }); T2.add(W.clone().sub(KC.o.cuffL.position).divideScalar(KS6).multiplyScalar(0.9)); }
  bagSurface = () => T2; cache.clear(); poseKid(t, { home: KH32, keys: KSLV, fit: false }); bagSurface = (t2, h) => h.clone();
  for (const k2 of ['glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL', 'nl0L', 'nl1L', 'nl2L', 'nl3L']) KC.o[k2].visible = false;   // the hand is pulled into the sleeve
  KC.o.cuffL.scale.multiplyScalar(1.35);
  const press = ss((k - 1.0) / 0.35), open = ss((k - 1.5) / 0.8); DOOR.rose.rotation.y = -0.6 * press * (1 - ss((k - 2.0) / 0.3)); DOOR.hinge.rotation.z = 1.0 * open; window.SUNIN.intensity = 50 * open;
  home3(); show('home', 'K'); for (const k2 of ['glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL', 'nl0L', 'nl1L', 'nl2L', 'nl3L']) if (KC.o[k2]) KC.o[k2].visible = false;
  HOMES.live(t); if (k < 1.55) look(V3(-0.48, 0.48, 1.18), V3(0.28, 0.1, 0.98), 26); else look(V3(0.15, 2.0, 1.3), V3(0.05, 0.0, 0.95), 26);   /* the door swings open: from the hall */ out3d(); HOMES.overlay(t); HOMES.grade(38); DOOR.rose.rotation.y = 0; DOOR.hinge.rotation.z = 0; window.SUNIN.intensity = 0; });
// ---- s033 (66.6-68.58) a gloved fingertip on the handle: the purple ring tries to fill, hits the glove and stops like a wall
shot(66.6, 68.58, 's033', (k, t) => { setBare(KC, 'L', false); poseKid(t, { fit: true, keys: [[0, PK(REACH, { hz: 0.86 })]], iters: 3 }); setBare(KC, 'L', false); SPREAD.uRadius.value = 0; faceMaterial(KC, 0, null);
  home3(); show('home', 'K'); setBare(KC, 'L', false); setBare(KC, 'R', true); for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; HOMES.live(t);
  look(TOUCH.clone().add(V3(-0.2, 0.33, -0.02)), TOUCH.clone().add(V3(0.04, 0.03, -0.03)), 70, 0.03); out3d(); FX.touchCount(t, { t0: 66.75, at: TOUCH, r: 150, mode: 'stall' }); HOMES.grade(39); setBare(KC, 'L', true); TGT = LEVER_TIP.clone(); });
// ---- s034 (68.58-69.98) father kneels at the door and works small white gloves onto the boy's hands, finger by finger
const KNEEL = P0({ hz: 0.42, lean: 0.25, LF: [0.25, 0.14], RF: [-0.35, -0.12], LH: [0.36, 0.1, 0.88], RH: [0.36, -0.1, 0.9], LHc: CURL.grip, RHc: CURL.relax, hp: -0.25 });
shot(68.58, 69.98, 's034', (k, t) => { const on = k > 0.8; setBare(KC, 'L', !on); setBare(KC, 'R', true);
  poseKid(t, { keys: [[0, PK(AFTER, { LH: [0.3, 0.12, 0.85], cL: 0.2, RH: [0.06, -0.22, 0.74] })]], fit: false }); SPREAD.uRadius.value = 0;
  DAD.home = [V3(0.15, 1.0, 0), -Math.PI / 2]; DAD.keys = [[0, KNEEL], [69.0, PK(KNEEL, { LH: [0.45, 0.06, 0.62], RH: [0.44, -0.04, 0.63] }), 'io'], [69.5, KNEEL, 'io'], [70, KNEEL]]; DAD._c.clear(); CK.pose(DAD, t);
  homeFrame(t, ['K', 'dad'], V3(0.95, 0.75, 0.75), V3(0.15, 0.7, 0.62), 28); HOMES.grade(40); setBare(KC, 'L', true); });
// ---- s035 (69.98-71.48) montage of gloved little hands: a spoon, a crayon, the door handle
shot(69.98, 71.48, 's035', (k, t) => { const i = Math.min(2, Math.floor(k / 0.5)), kk = k - i * 0.5; setBare(KC, 'L', false); setBare(KC, 'R', false);
  home3(); show('home', 'K', 'props'); HOMES.live(t);
  if (i === 0) { const sp = PROPS.spoon.position; poseKid(t, { home: [V3(1.75, 0.95, 0), -Math.PI / 2 + 0.2], keys: [[0, PK(KB, { hz: 0.86, lean: 0.15, LH: [0.3, 0.1, 1.45], cL: 0.85, RH: [0.3, -0.1, 1.45], cR: 0.85, hp: 0.4 })]], fit: false });
    const hp2 = KC.o.glL.position; PROPS.spoon.position.copy(hp2).add(V3(0.03, 0, 0.02)); look(hp2.clone().add(V3(0.15, 0.3, 0.15)), hp2.clone(), 50); }
  else if (i === 1) { poseKid(t, { home: [V3(-0.3, 3.55, 0), -Math.PI / 2], keys: [[0, PK(KB, { hz: 0.45, lean: 0.5, LH: [0.42, 0.1, 0.25], cL: 0.85, ixL: 0.4, RH: [0.3, -0.2, 0.3], LF: [0.1, 0.15], RF: [-0.2, -0.15] })]], fit: false });
    look(V3(-0.05, 3.1, 0.35), V3(-0.3, 3.3, 0.05), 45); }
  else { poseKid(t, { keys: [[0, PK(REACH, { hz: 0.86, cL: 0.85, ixL: 0 })]], fit: true }); look(TOUCH.clone().add(V3(-0.2, 0.33, 0.0)), TOUCH.clone().add(V3(0.04, 0.03, -0.03)), 60); }
  for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; SPREAD.uRadius.value = 0;
  out3d(); flash(kk, 0, 0.35); memoryTint(0.8); HOMES.grade(41); setBare(KC, 'L', true); setBare(KC, 'R', true); });
// ---- s036 (71.48-72.88) Lilia yanks open the drawer, grabs a second pair and wriggles into them, grinning
shot(71.48, 72.88, 's036', (k, t) => { poseKid(t, { fit: false }); LIL.home = [V3(-0.4, 2.35, 0), Math.PI]; LIL.keys = [[0, PK(LB, { LH: [0.25, 0.1, 0.95], RH: [0.25, -0.1, 0.95], LHc: CURL.grip, RHc: CURL.relax, hp: -0.2 })], [72.4, PK(LB, { LH: [0.25, 0.08, 1.05], RH: [0.25, -0.08, 1.1], hp: -0.1 }), 'io'], [72.88, PK(LB, { LH: [0.2, 0.18, 1.2], RH: [0.2, -0.18, 1.25], hp: 0.1 }), 'io']];
  LIL.gl.L = { on: 1, slide: t => 1 - ss((t - 71.8) / 0.5) }; LIL.gl.R = { on: t => t > 72.1 ? 1 : 0, slide: t => 1 - ss((t - 72.2) / 0.5) };
  LIL.face = [[[0, 'happy, level, smile']], [72.3], [[71.5, -0.2, -0.6]]]; CK.hold(LIL, 'L', () => [V3(), 0]); poseLil(t);
  homeFrame(t, ['lil'], V3(0.25, 2.0, 0.85), V3(-0.4, 2.4, 0.75), 34); HOMES.grade(42); });
// ---- s037 (72.88-73.6) close: she holds up her floppy gloved hands like a prize
shot(72.88, 73.6, 's037', (k, t) => { LIL.home = [V3(-0.4, 2.35, 0), Math.PI]; LIL.keys = [[0, PK(LB, { LH: [0.25, 0.22, 1.5], RH: [0.25, -0.22, 1.52], LHc: CURL.open, RHc: CURL.open, hp: 0.15 })]];
  LIL.gl.L = { on: 1 }; LIL.gl.R = { on: 1 }; LIL.face = [[[0, 'happy, raised, smile']], [], []]; CK.hold(LIL, 'L', () => [V3(), 0]); poseLil(t);
  const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0); homeFrame(t, ['lil'], J.hc.clone().addScaledVector(f, 1.0).add(V3(0, 0, -0.05)), J.hc.clone().add(V3(0, 0, -0.05)), 34); HOMES.grade(43); });
// ---- s038 (73.6-74.38) low, from inside: two small gloved kids step out into the sun holding hands; pull out
shot(73.6, 74.38, 's038', (k, t) => { setBare(KC, 'L', false); setBare(KC, 'R', false); LIL.gl.L = { on: 1 }; LIL.gl.R = { on: 1 };
  poseKid(t, { home: [V3(0.2, 0.75, 0), -Math.PI / 2], keys: CK.walkKeys(73.3, 0, 4, { L: 0.42, T: 0.32, sw: 0.1, base: AFTER }).map(([tt, p, e]) => [kT(tt), p, e]), fit: false }); SPREAD.uRadius.value = 0;
  LIL.home = [V3(-0.1, 0.8, 0), -Math.PI / 2]; LIL.keys = CK.walkKeys(73.3, 0, 5, { L: 0.38, T: 0.26, sw: 0.1, base: PK(LHOLD, { hz: 0.75 }) }); const gR = KC.o.glR.position.clone(); CK.hold(LIL, 'L', () => [gR, 1]); LIL.face = [[[0, 'happy, level, smile']], [], []]; poseLil(t); bigGloves(true);
  DOOR.hinge.rotation.z = 1.3; window.SUNIN.intensity = 60;
  homeFrame(t, ['K', 'lil'], V3(0.0, 2.2 + k * 0.6, 0.35 + k * 0.2), V3(0.0, -1.0, 0.8), 24); HOMES.grade(44);
  g.save(); g.globalCompositeOperation = 'screen'; const [x, y] = FX.project(V3(0, -0.2, 1.0)); puff(x, y, 700, 0.55, '255,245,220'); g.restore();
  DOOR.hinge.rotation.z = 0; window.SUNIN.intensity = 0; setBare(KC, 'L', true); setBare(KC, 'R', true); });


// ================================================================ camera pass 2 (kid faces -x beside the lever; cameras built from the faces they frame)
const redo = (id, fn) => { const S = SHOTS.find(s => s.id === id); S.fn = fn; };
const kidF = () => { const y = KHOME[1]; return [V3(Math.cos(y), Math.sin(y), 0), V3(-Math.sin(y), Math.cos(y), 0)]; };   // facing, his left
function kidFace(dist, side, up, lens, tz = 0) { const hc = KC.o.head.position.clone(), [f, l] = kidF(); look(hc.clone().addScaledVector(f, dist).addScaledVector(l, side).add(V3(0, 0, up)), hc.clone().add(V3(0, 0, tz)), lens); }
function homeK(t, names, camFn, post, hideHead = false) { RIMH.visible = false; home3(); show('home', ...names); if (hideHead) for (const n of ['head', 'face', 'neck', 'hood']) KC.o[n].visible = false; HOMES.live(t); camFn(); spotPose(t); out3d(); if (post) post();
  const kt = FX.project(window.KETTLE_TIP); if (cam.position.distanceTo(window.KETTLE_TIP) > 1.2 && names.indexOf('lil') < 0) HOMES.overlay(t); void kt; }   // kettle steam only where no close face sits in front of it
const XCU = () => look(TOUCH.clone().add(V3(-0.2, 0.17, 0.07)), TOUCH.clone().add(V3(0.02, 0.0, -0.01)), 60, 0.03);
redo('s003', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(); homeK(t, ['K'], () => look(hc.clone().add(V3(-0.12, 0.1, -0.08)), LEVER_TIP.clone().add(V3(-0.05, 0.0, 0.3 + k * 0.05)), 20), null, true); HOMES.grade(3); });
redo('s002', (k, t) => { poseKid(t); homeK(t, ['K'], () => kidFace(0.55, -0.12, 0.28, 40, 0.02)); HOMES.grade(2); });
redo('s003', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(); homeK(t, ['K'], () => look(hc.clone().add(V3(0.16, 0.32, 0.14)), LEVER_TIP.clone().add(V3(0.0, 0.0, 0.2 + k * 0.05)), 22)); HOMES.grade(3); });
redo('s004', (k, t) => { poseKid(t); homeK(t, ['K'], () => { XCU(); }, () => { FX.touchCount(t, TC1); flash(t, 6.03, 0.6); }, true); HOMES.grade(4); });
redo('s007a', (k, t) => { poseKid(t); const gp = KC.o.glL.position.clone(), c = TOUCH.clone().lerp(gp, ss(k / 0.9)); homeK(t, ['K'], () => look(c.clone().add(V3(-0.18, 0.2, 0.1)), c, 55), null, true); HOMES.grade(5); });
redo('s007b', (k, t) => { poseKid(t); const hc = KC.o.head.position.clone(), gp = KC.o.glL.position.clone(), u = ss(k / 0.9), [f, l] = kidF(), c = gp.clone().lerp(hc, u);
  homeK(t, ['K'], () => look(c.clone().addScaledVector(f, 0.6).addScaledVector(l, -0.3).add(V3(0, 0, 0.05)), c, 36)); HOMES.grade(6); });
redo('s007c', (k, t) => { poseKid(t); homeK(t, ['K'], () => kidFace(0.6 - k * 0.08, -0.08, -0.02, 42, -0.045), () => flash(t, 8.45, 0.7)); HOMES.grade(7); });
redo('s008b', (k, t) => { poseKid(t); const ft = KC.o.ftL.position.clone(), hc = KC.o.head.position.clone(), u = ss(k / 2.0), [f, l] = kidF();
  homeK(t, ['K'], () => look(ft.clone().lerp(hc, u).addScaledVector(f, 0.75).addScaledVector(l, -0.35).add(V3(0, 0, 0.05)), ft.clone().lerp(hc, u), 32)); HOMES.grade(10); });
redo('s009', (k, t) => { poseKid(t); const u = ss(k / 2.17); homeK(t, ['K'], () => kidFace(lerp(0.5, 0.4, u), lerp(-0.15, -0.05, u), -0.12, lerp(34, 40, u), -0.1)); HOMES.grade(11); });
redo('s011', (k, t) => { poseKid(t); homeK(t, ['K'], XCU, () => { const tw = Math.max(0, Math.sin((k - 1.0) * 9)) * (k > 1.0 && k < 1.7 ? 1 : 0), [x, y] = FX.project(tipOf('L')); g.save(); g.globalCompositeOperation = 'screen'; g.strokeStyle = `rgba(255,240,200,${0.8 * tw})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 50, y - 60); g.lineTo(x + 60, y + 50); g.stroke(); g.restore(); }, true); HOMES.grade(13); });
const QUEUE2 = [[V3(0.3, 1.1, 0), -Math.PI / 2 - 0.15], [V3(-0.2, 1.75, 0), -Math.PI / 2 + 0.15], [V3(0.08, 2.5, 0), -Math.PI / 2 - 0.05]];
redo('s013a', (k, t) => { poseKid(t); poseVisitors(t, QUEUE2); const u = ss(k / 1.92); homeK(t, ['K', 'doc', 'plu', 'pri'], () => look(V3(-0.12, 0.2, 0.72), V3(0.05, lerp(2.4, 1.4, u), 1.4), 22)); HOMES.grade(16); });
const DOC_AT2 = [V3(-0.22, 0.42, 0), 0.05];
const DOC_AT3 = [V3(0.52, 1.0, 0), -Math.PI / 2 - 0.12];   /* the doctor bends in from behind his right shoulder, so the brass arm on the lever stays in view */
redo('s014', (k, t) => { poseKid(t); poseVisitors(t, [DOC_AT3, QUEUE2[1], QUEUE2[2]]); homeK(t, ['K', 'doc'], () => { { const hd = KC.o.head.position.clone(), R = R_HEAD * KC.o.head.scale.x, fist = CK.fistAt(DOC, 'R')(), out = fist.clone().sub(hd).setZ(0).normalize().add(V3(0, 0, 0.35)).normalize(), tap = Math.max(0, Math.sin(k * 7)) * 0.035;
    window.DOC_AIM = out.clone().negate(); const tgt = hd.clone().addScaledVector(out, R + 0.08 + tap); CK.fit(DOC, 'R', t, tgt, CK.fistAt(DOC, 'R'), 1, 4); { const P = DOC.held.R; P.updateMatrixWorld(true); const d = hd.clone().sub(P.position).normalize(); P.quaternion.setFromUnitVectors(V3(1, 0, 0), d); } }   /* the pen tip taps the brass forehead, a small recoil between taps */ look(V3(-0.5, 0.5, 1.2), V3(0.4, 0.62, 1.05), 20); }); HOMES.grade(17); });   /* from the hall side in front of him: his brass arm still up on the lever while the doctor taps */
redo('s015', (k, t) => { poseKid(t); poseVisitors(t, [DOC_AT2, QUEUE2[1], QUEUE2[2]]); const hc = KC.o.head.position.clone(), sh = Math.exp(-k * 3) * 0.006;
  homeK(t, ['K'], () => { kidFace(0.42, -0.32, 0.08, 34, 0.02); cam.position.x += Math.sin(t * 90) * sh; }, () => bellRing(t, 28.62, hc)); HOMES.grade(18); });
const PRI_AT2 = [V3(-0.3, 0.95, 0), -0.75], PLU_AT2 = [V3(0.0, 1.95, 0), -Math.PI / 2 - 0.3];
redo('s016', (k, t) => { poseKid(t); poseVisitors(t, [[V3(2.0, 2.4, 0), Math.PI], PLU_AT2, PRI_AT2]);
  homeK(t, ['K', 'pri', 'plu'], () => look(V3(-0.62, 0.5, 1.25), V3(0.2, 0.4, 0.95), 18), () => {   /* the arm on the lever stays in view */   /* side-on: the priest's flick and the brass head both in frame */
    for (const t0 of [30.75, 31.25]) { const u = (t - t0) / 0.5; if (u < 0 || u > 1) continue; const A = PRI.held.R.position.clone(), B = KC.o.head.position.clone().add(V3(0.06, -0.04, 0.02)); const r = rng(Math.round(t0 * 10));
      g.save(); for (let i = 0; i < 9; i++) { const uu = clamp(u * 1.3 - i * 0.04, 0, 1); if (uu <= 0 || uu >= 1) continue; const P = A.clone().lerp(B, uu).add(V3(0, 0, Math.sin(Math.PI * uu) * 0.25 + (r() - 0.5) * 0.04)); const [x, y] = FX.project(P);
        g.fillStyle = 'rgba(220,240,255,0.95)'; g.beginPath(); g.ellipse(x, y, 7, 10, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(x - 2, y - 3, 2.5, 0, 7); g.fill(); } g.restore(); } }); HOMES.grade(19); });   /* droplets arc from the bottle to the brass cheek */
redo('s017', (k, t) => { poseKid(t); const u = ss(k / 2.2); homeK(t, ['K', 'spot'], () => kidFace(lerp(0.55, 0.36, u), lerp(-0.25, -0.15, u), -0.12, 42, -0.1)); HOMES.grade(20); });
redo('s018', (k, t) => { poseKid(t); poseLil(t); poseVisitors(t, [[V3(-0.35, 1.2, 0), -0.3], [V3(0.45, 1.75, 0), -Math.PI / 2 - 0.4], [V3(-0.2, 2.3, 0), -Math.PI / 2 + 0.3]]);
  const J = CK.rigC(LIL, t); homeK(t, ['K', 'lil', 'doc', 'plu', 'pri'], () => look(V3(0.0, 0.25, 0.3), V3(0.15, J.hip.y + 0.3, 0.45), 24)); HOMES.grade(21); });

// hand inserts: the camera sits so close that only the two hands and forearms belong in the frame; the rest of both bodies is out of shot
function handsOnly() { const keepK = /^(fa|cuff|gl|th|th2|f\d[ab]|nl\d|gcf)R$/; for (const [k, m] of Object.entries(KC.o)) if (m && m.isObject3D && !keepK.test(k)) m.visible = false;
  for (const m of KC.marks.all) m.visible = false; if (KC.marks.roll) KC.marks.roll.R.visible = KC.marks.sleevesUp;
  const keepL = new Set([LIL.o.faL, ...(LIL.o.cfL ? [LIL.o.cfL] : [])]); const H = LIL.hands.L; for (const m of [H.palm, ...H.f.flat(), ...H.th, H.cuff, H.snap, ...(H.nails || [])]) if (m) keepL.add(m);
  for (const m of LIL.all) m.visible = keepL.has(m) && m.visible !== false; if (LIL.o.face) LIL.o.face.visible = false; for (const sk of LIL.skirts) sk.mesh.visible = false; }
const RIMH = new THREE.PointLight(hex('#fff0d8'), 2.5, 1.0, 2); RIMH.visible = false; scene.add(RIMH);
const handIns = p => { look(p.clone().add(V3(-0.3, -0.12, 0.16)), p.clone().add(V3(0, 0.02, 0.0)), 44); RIMH.position.copy(p.clone().add(V3(0.18, 0.15, 0.22))); RIMH.visible = true; };
const handCam = (p, lens = 50) => look(p.clone().add(V3(-0.24, 0.2, 0.38)), p.clone().add(V3(0, 0.03, 0.03)), 40);
redo('s020', (k, t) => { setSleevesUp(KC, false); poseKid(t); poseLil(t); const p = kidRightPalm.clone(); homeK(t, ['K', 'lil'], () => { handsOnly(); handIns(p); }); HOMES.grade(23); });
redo('s021', (k, t) => { setSleevesUp(KC, false); poseKid(t); poseLil(t); const p = kidRightPalm.clone(); TC2.at = p; homeK(t, ['K', 'lil'], () => { handsOnly(); look(p.clone().add(V3(-0.32 + k * 0.03, -0.12, 0.16)), p.clone().add(V3(0, 0.03, 0.02)), 42); RIMH.position.copy(p.clone().add(V3(0.18, 0.15, 0.22))); RIMH.visible = true; }, () => FX.touchCount(t, TC2)); HOMES.grade(24); });
redo('s022a', (k, t) => { setSleevesUp(KC, false); poseKid(t); poseLil(t); const p = kidRightPalm.clone(); homeK(t, ['K', 'lil'], () => { handsOnly(); handIns(p); }, () => { const [x, y] = FX.project(p); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 160, 0.3, '255,220,140'); g.restore(); }); HOMES.grade(25); });
redo('s022b', (k, t) => { poseKid(t); poseLil(t); const hc = KC.o.head.position.clone();
  DUST.forEach((s2, i) => { const r = rng(i + 3), ph = clamp((t - 42.85) / 0.7, 0, 1), [f] = kidF(); s2.visible = ph > 0 && ph < 1; s2.position.copy(hc).addScaledVector(f, 0.1 + ph * 0.4 * r()).add(V3((r() - 0.5) * 0.3 * ph, (r() - 0.5) * 0.3 * ph, (r() - 0.6) * 0.2 * ph)); s2.scale.setScalar(0.03 + ph * 0.08); s2.material.opacity = 0.8 * (1 - ph); });
  homeK(t, ['K', 'lil', 'dust'], () => kidFace(0.6, -0.15, 0.04, 38, -0.02)); HOMES.grade(26); });
redo('s022d', (k, t) => { poseKid(t); poseLil(t); const fp = KC.marks.parts.freckle.position.clone(); homeK(t, ['K', 'lil'], () => look(fp.clone().add(V3(-0.16, -0.02 - k * 0.03, 0.14)), fp, 55), () => { const [x, y] = FX.project(fp); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 60 + 20 * Math.sin(t * 8), 0.45, '255,210,110'); g.restore(); }); HOMES.grade(28); });
redo('s023', (k, t) => { poseKid(t); poseLil(t); MOM.home = [V3(0.35, 1.7, 0), -Math.PI / 2 - 0.2]; MOM.keys = [[0, MOMRUSH]]; MOM._c.clear(); CK.pose(MOM, t); DAD.home = [V3(-0.25, 1.35, 0), -Math.PI / 2 + 0.2]; DAD._c.clear(); CK.pose(DAD, t);
  homeK(t, ['K', 'lil', 'mom', 'dad'], () => look(V3(0.05, 0.05, 0.85), V3(0.32, 1.5, 0.85), 16)); HOMES.grade(29); });   // low at the door, looking back: the kids hand in hand in front, the parents frozen behind
redo('s025', (k, t) => { setSleevesUp(KC, false); poseKid(t); poseLil(t); const p = kidRightPalm.clone(); TC3.at = p; homeK(t, ['K', 'lil'], () => { handsOnly(); handIns(p); look(p.clone().add(V3(-0.12, -0.3, -0.12)), p.clone().add(V3(0, 0.01, 0.0)), 40); },   /* from above and in front: her small hand over the back of his, both sleeves */ () => { g.save(); g.globalAlpha = 0.6; FX.touchCount(t, TC3); g.restore(); popText(t, 50.05, '3 s', W * 0.72, H * 0.3); }); HOMES.grade(31); });
redo('s026', (k, t) => { poseKid(t); poseLil(t); MOM.home = [V3(0.15, 1.05, 0), -Math.PI / 2 + 0.35]; MOM.keys = [[0, P0()], [51.8, P0({ RH: [0.4, -0.12, 0.95], RHc: CURL.open, lean: 0.25, hp: 0.3 }), 'io'], [52.45, P0({ RH: [0.06, -0.2, 0.82], RHc: CURL.relax, lean: 0.05, hp: 0.1 }), 'snap'], [60, P0({ RH: [0.06, -0.2, 0.82], hp: 0.1 })]];
  MOM._c.clear(); CK.pose(MOM, t); DAD.home = [V3(-0.38, 0.85, 0), -0.75]; DAD._c.clear(); CK.pose(DAD, t);
  homeK(t, ['K', 'lil', 'mom', 'dad'], () => { const hd = KC.o.head.position.clone(), R = R_HEAD * KC.o.head.scale.x;   /* both parents reach to just above him, freeze, and snap their hands back */
    const wM = ss((t - 51.45) / 0.3) * (1 - ss((t - 52.35) / 0.1)), wD = ss((t - 51.6) / 0.3) * (1 - ss((t - 52.45) / 0.1));
    CK.hold(MOM, 'R', () => [hd.clone().add(V3(0.02, 0.06, R + 0.14)), wM]); MOM._c.clear(); CK.pose(MOM, t);
    CK.hold(DAD, 'R', () => [hd.clone().add(V3(-0.1, -0.02, R + 0.08)), wD]); DAD._c.clear(); CK.pose(DAD, t);
    const cs = window.S26C || [0.5, -0.45, 0.75]; look(hd.clone().add(V3(cs[0], cs[1], cs[2])), hd.clone().add(V3(-0.1, 0.2, 0.2)), 20); }); MOM.ht = {}; DAD.ht = {}; HOMES.grade(32); });   /* from up the hall, chest height at chest height: the parents' hands hover over the kids and pull back (the worm's-eye angle read as a hand on the mother's skirt) */   // low medium at the kids' height: the adults' hands come in from above
// adult reaction close-ups (critic: the adults' faces never read): the last beat of s016 (plumber) and s023 (mother)
function adultCU(C, t, dist = 0.95, lens = 34, side = 0.12) { const J = CK.rigC(C, t), f = ap(J.Y, 1, 0, 0), l = ap(J.Y, 0, 1, 0); look(J.hc.clone().addScaledVector(f, dist).addScaledVector(l, side).add(V3(0, 0, -0.04)), J.hc.clone().add(V3(0, 0, -0.03)), lens); }
{ const S16 = SHOTS.find(s => s.id === 's016'), f16 = S16.fn; S16.fn = (k, t) => { if (t < 31.62) return f16(k, t);
    const f0 = PLU.face; PLU.face = [[[0, 'wide, raised, o']], [31.9], [[31.62, 0.25, 0.1]]]; poseKid(t); poseVisitors(t, [[V3(2.0, 2.4, 0), Math.PI], PLU_AT2, PRI_AT2]); PLU.face = f0;
    homeK(t, ['K', 'plu'], () => adultCU(PLU, t, 0.95, 32, -0.15)); HOMES.grade(19); }; }
{ const S23 = SHOTS.find(s => s.id === 's023'), f23 = S23.fn; S23.fn = (k, t) => { if (t < 45.75) return f23(k, t);
    poseKid(t); poseLil(t); const f0 = MOM.face; MOM.face = [[[0, 'wide, raised, o']], [46.1], [[45.75, 0.0, -0.3]]]; MOM.home = [V3(0.35, 1.7, 0), -Math.PI / 2 - 0.2]; MOM.keys = [[0, MOMRUSH]]; MOM._c.clear(); CK.pose(MOM, t); MOM.face = f0;
    homeK(t, ['K', 'lil', 'mom', 'dad'], () => adultCU(MOM, t, 1.0, 32, 0.15)); HOMES.grade(29); }; }
const FRK = M(geo(...ellipGeo(0.011, 0.011, 0.006, 16, 10)), toon('#ffd36a', '#a8701c', { rim: '#fff6c0' }), 0.0015); FRK.visible = false;   /* s027: a clear brass dot on the wrist skin */
redo('s027', (k, t) => { setSleevesUp(KC, true); poseKid(t, { keys: [[0, PK(AFTER, { LH: [0.26, 0.04, 1.12], cL: 0.15 })]], fit: false }); poseLil(t); const FR = KC.marks.parts.freckle, s0 = FR.scale.clone(); FR.scale.multiplyScalar(2.6);   /* critic r11: he lifts the wrist and looks at it; a bigger freckle, his face behind it */
  const u = ss(k / 1.9); let fp = FR.position.clone();
  homeK(t, ['K'], () => { fp = FR.getWorldPosition(V3(0, 0, 0)); const hd = KC.o.head.position.clone(), f = fp.clone().sub(hd).setZ(0).normalize(); const cs = window.S27C || [0.3, 0.06, 0.14];
    look(fp.clone().addScaledVector(f, lerp(cs[0], cs[0] * 0.75, u)).add(V3(-f.y * cs[1], f.x * cs[1], cs[2])), fp.clone().lerp(hd, 0.06), 42); const cp = cam.position.clone(); FRK.position.copy(fp).addScaledVector(cp.clone().sub(fp).normalize(), 0.012); FRK.lookAt(cp); FRK.visible = true; }, () => { const [x, y] = FX.project(fp); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 110 + 25 * Math.sin(t * 6), 0.75, '255,210,110'); g.restore(); }); FR.scale.copy(s0); FRK.visible = false;   /* the s022d framing: his wrist alone, the freckle at centre, a slow push-in */ HOMES.grade(33); });
redo('s028', (k, t) => { poseKid(t); poseLil(t); const fp = KC.marks.parts.freckle.position.clone(), p = kidRightPalm.clone(), u = ss(k / 2.4), tg = fp.clone().lerp(p, u); homeK(t, ['K', 'lil'], () => look(tg.clone().add(V3(-0.5, 0.35, 0.35)), tg, 34)); HOMES.grade(34); });
redo('s029', (k, t) => { setSleevesUp(KC, false); poseKid(t, t > 59.0 ? { keys: KKEYS.map(([tt, p, e]) => [tt, PK(p, { cR: 0 }), e]) } : {});   /* r12: the clean palm is open, not a fist */ { const h0 = LIL.ht.L; LIL.ht.L = (t2, J) => { const r = h0(t2, J); return [r[0], r[1] * (1 - ss((t2 - 58.75) / 0.35))]; }; poseLil(t); LIL.ht.L = h0; }   /* she lets go: his clean palm */ const p = kidRightPalm.clone(); homeK(t, t < 59.05 ? ['K', 'lil'] : ['K'], () => { handsOnly(); handIns(p); look(p.clone().add(V3(-0.12, -0.3, -0.12)), p.clone().add(V3(0, 0.01, 0.0)), 40); }, () => { const [x, y] = FX.project(p); g.save(); g.globalCompositeOperation = 'screen'; puff(x, y, 120, 0.25, '255,220,160'); g.restore(); }); HOMES.grade(35); });   /* after she lets go her arm leaves the frame: his hand alone, plain skin */
redo('s034', (k, t) => { setBare(KC, 'R', true);
  // 0-0.5: the father kneels in front of him; 0.5-1.4: insert, he works the small white glove on finger by finger (palm, thumb, then each finger)
  const n = clamp(Math.floor((k - 0.5) / 0.15), -1, 5); setBare(KC, 'L', true);
  poseKid(t, { keys: [[0, PK(AFTER, { LH: [0.38, 0.1, 1.15], cL: 0.1, RH: [0.06, -0.22, 0.74] })]], fit: false });   /* he holds the hand out to his father */ SPREAD.uRadius.value = 0;
  const gloveOn = () => { if (n < 0) return; const parts = [['glL'], ['thL', 'th2L'], ['f0aL', 'f0bL'], ['f1aL', 'f1bL'], ['f2aL', 'f2bL'], ['f3aL', 'f3bL']];
    for (let i = 0; i <= n; i++) for (const p of parts[i]) KC.o[p].material = KC.o[p].userData.mats.glove;
    KC.o.gcfL.visible = true; for (let i = 0; i < 4; i++) KC.o['nl' + i + 'L'].visible = n < i + 2; };
  DAD.home = [V3(0.02, 0.48, 0), -0.25]; const hp = KC.o.glL.position.clone();   /* close enough to reach the boy's hand */
  DAD.keys = [[0, KNEEL], [70, KNEEL]]; DAD._c.clear();
  CK.hold(DAD, 'L', () => [hp.clone().add(V3(-0.06, -0.04, -0.03)), ss(k / 0.4)]); CK.hold(DAD, 'R', () => [hp.clone().add(V3(-0.02, 0.06, 0.05 + 0.02 * Math.sin(k * 20))), ss(k / 0.4)]); CK.pose(DAD, t);
  homeK(t, ['K', 'dad'], () => { gloveOn(); const kh = KC.o.head.position.clone(), dh = CK.rigC(DAD, t).hc.clone(), mid = kh.clone().add(dh).multiplyScalar(0.5).lerp(hp, 0.35);   /* side-on medium (critic r11: the insert read as a bottle): both faces and the glove between them */
    if (window.DBG34) console.log('S34', kh.toArray().map(v=>v.toFixed(2)), dh.toArray().map(v=>v.toFixed(2)), hp.toArray().map(v=>v.toFixed(2))); const pr = kh.clone().sub(dh).setZ(0).normalize(), side = V3(-pr.y, pr.x, 0).multiplyScalar(window.S34S || 1);
    look(V3(dh.x - 0.45, (window.S34Y || 0.08), 1.3), kh.clone().lerp(hp, 0.6), 24); }   /* the hall runs along x: over the kneeling father's shoulder onto the boy's face and the glove */);   /* over the boy's shoulder onto the father's face and the glove */
  HOMES.grade(40); setBare(KC, 'L', true); });   /* holds are reset by castReset() at the next frame; keep them for QA */
function ch_clear() { CK.hold(DAD, 'L', () => [V3(), 0]); CK.hold(DAD, 'R', () => [V3(), 0]); }
// her borrowed gloves are far too big: scale her hand parts (from a stored base, never cumulative)
function bigGloves(on) { if (!LIL.gloveH) return; for (const sd of ['L', 'R']) { const H = LIL.gloveH[sd]; if (!H) continue; const ms = new Set(); const walk = v => { if (!v || typeof v !== 'object') return; if (v.isMesh) { ms.add(v); return; } if (v.isObject3D) return; (Array.isArray(v) ? v : Object.values(v)).forEach(walk); }; walk(H);
    for (const m of ms) { if (!m.userData.s0) m.userData.s0 = m.scale.clone(); m.scale.copy(m.userData.s0).multiplyScalar(on ? (m === H.cuff ? 1.35 : 1.75) : 1); } } }
const DRAWER = new THREE.Group(); scene.add(DRAWER); DRAWER.visible = false;
{ const wd = toon('#9a6a3e', '#40220e', { rim: '#ffd8a0', rimAmt: 0.5 }), inn = toon('#6a4426', '#2a1408'); const f = box(0.022, 0.82, 0.2, wd, [0, 0, 0], 0.002); scene.remove(f); DRAWER.add(f);
  for (const [w, h, d, x, y, z] of [[0.38, 0.02, 0.17, -0.2, -0.4, 0], [0.38, 0.02, 0.17, -0.2, 0.4, 0], [0.38, 0.8, 0.015, -0.2, 0, -0.08]]) { const b = box(w, h, d, inn, [x, y, z], 0.001); scene.remove(b); DRAWER.add(b); }
  const kn = box(0.03, 0.05, 0.03, toon('#e0a63c', '#55320c', { rim: '#fff3c4' }), [0.025, 0, 0], 0.001); scene.remove(kn); DRAWER.add(kn);
  for (const yy of [-0.12, 0.05]) { const gv = M(geo(...ellipGeo(0.07, 0.045, 0.025, 12, 8)), toon('#f6f2ea', '#a8a094', { rim: '#ffffff' }), 0.002); gv.position.set(-0.12, yy, -0.04); DRAWER.add(gv); } }   // the second pair of white gloves inside
redo('s036', (k, t) => { if (k < 0.5) {   /* first: she yanks the drawer open and grabs the gloves (bare hands); the drawer follows her hand */
    poseKid(t, { fit: false }); const pull = EASE.out(clamp((k - 0.08) / 0.15, 0, 1)), dip = clamp((k - 0.28) / 0.12, 0, 1);
    LIL.home = [V3(0.22, 2.4, 0), Math.PI]; LIL.ht = {};
    LIL.keys = [[0, PK(LB, { lean: 0.3 - 0.15 * pull, hp: 0.25, LH: [0.15, 0.15, 0.8], LHc: CURL.relax, RH: [0.5 - 0.28 * pull + 0.02 * dip, -0.06, 0.78 - 0.06 * dip], RHc: dip > 0.5 ? CURL.pinch : CURL.grip })]]; LIL.gl.L = { on: 0 }; LIL.gl.R = { on: 0 };
    LIL.face = [[[0, 'normal, raised, o'], [0.3, 'happy, level, smile']], [], []]; poseLil(t);
    homeK(t, ['lil'], () => { LIL._c.clear(); CK.pose(LIL, t); const pm = LIL.hands.R.palm.position; DRAWER.visible = true; DRAWER.position.set(Math.min(-0.3 + 0.3, Math.max(-0.3, pm.x - 0.05 - 0.12 * dip)), 2.4, pm.z - 0.02 * (1 - dip));
      look(V3(0.75, 3.1, 1.05), V3(-0.05, 2.42, 0.68), 24); });   /* from beyond the dresser: her face, her hand on the drawer */
    DRAWER.visible = false; HOMES.grade(42); return; }
  poseKid(t, { fit: false }); LIL.home = [V3(0.0, 2.3, 0), -Math.PI / 2 + 0.3];   /* faces down the hall so the camera can see her face */ LIL.keys = [[0, PK(LB, { LH: [0.28, 0.1, 0.8], RH: [0.28, -0.1, 0.82], LHc: CURL.fist, RHc: CURL.relax, hp: -0.2 })], [72.4, PK(LB, { LH: [0.25, 0.08, 1.05], RH: [0.25, -0.08, 1.1], hp: -0.1 }), 'io'], [72.88, PK(LB, { LH: [0.2, 0.18, 1.2], RH: [0.2, -0.18, 1.25], hp: 0.1 }), 'io']];
  LIL.gl.L = { on: 1 }; LIL.gl.R = { on: 1 };   /* gloves already on: a half-pulled empty glove tip read as a raised finger */
  LIL.face = [[[0, 'happy, level, smile']], [72.3], [[71.5, -0.2, -0.6]]]; CK.hold(LIL, 'L', () => [V3(), 0]); poseLil(t); bigGloves(true);
  const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0), sd = ap(J.Y, 0, 1, 0); homeK(t, ['lil'], () => look(J.hc.clone().addScaledVector(f, 1.0).addScaledVector(sd, 0.25).add(V3(0, 0, -0.15)), J.hc.clone().addScaledVector(f, 0.15).add(V3(0, 0, -0.12)), 30)); HOMES.grade(42); });   /* 3/4 front, low: her face and the floppy gloves */
redo('s037', (k, t) => { LIL.home = [V3(0.0, 2.2, 0), -Math.PI / 2 + 0.3]; LIL.keys = [[0, PK(LB, { LH: [0.3, 0.3, 1.28], RH: [0.3, -0.3, 1.3], LHc: CURL.fist, RHc: CURL.fist, hp: 0.15 })], [73.1, PK(LB, { LH: [0.32, 0.32, 1.34], RH: [0.32, -0.32, 1.36], LHc: CURL.fist, RHc: CURL.fist, hp: 0.2 }), 'io'], [73.6, PK(LB, { LH: [0.3, 0.3, 1.28], RH: [0.3, -0.3, 1.3], LHc: CURL.fist, RHc: CURL.fist, hp: 0.15 }), 'io']];
  LIL.gl.L = { on: 1 }; LIL.gl.R = { on: 1 }; LIL.face = [[[0, 'happy, raised, smile']], [], []]; CK.hold(LIL, 'L', () => [V3(), 0]); poseLil(t); bigGloves(true);
  const J = CK.rigC(LIL, t), f = ap(J.Y, 1, 0, 0); homeK(t, ['lil'], () => look(J.hc.clone().addScaledVector(f, 1.1).add(V3(0, 0, -0.08)), J.hc.clone().add(V3(0, 0, -0.06)), 34)); HOMES.grade(43); });   /* fists in the floppy gloves: an open glove rendered a lone raised middle finger (obscene) */

// ================================================================ frame
// motion QA (lead rule): node render3d.mjs c02 --stills /tmp/qa -77 prints CK.qa for every cast character in every shot it is visible in
let QA_RUN = false;
function runQA(fps = 10) { const CAST = [LIM, LIL, MOM, DAD, DOC, PLU, PRI].filter(Boolean), list = [];
  const CUTS = [45.75];   // cuts inside a shot entry (s023 splits into a second set-up): a QA range never spans a cut
  QA_RUN = true; for (const S of SHOTS) { const b = [S.t0, ...CUTS.filter(c => c > S.t0 && c < S.t1), S.t1];
    for (let i = 0; i + 1 < b.length; i++) { renderFrame(b[i] + 0.02); for (const ch of CAST) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, b[i] + 1.01 / fps, b[i + 1] - 0.02]); } }   // start one frame in: frame 0 can round into the previous shot (a cut, not a slide)
  const r = CK.qa(list, 0, 0, t => renderFrame(t), fps); QA_RUN = false; return r; }
// later shots overwrite home/keys/face/gloves of the cast: snapshot them once (first frame) and restore them at the start of every frame,
// so a frame renders the same in any order (stills, QA, parallel render)
let CAST0 = null;
function castReset() { const L = [LIL, LIM, MOM, DAD, DOC, PLU, PRI].filter(Boolean);
  if (!CAST0) CAST0 = L.map(c => ({ c, home: c.home && [c.home[0].clone(), c.home[1]], keys: c.keys, face: c.face, gl: c.gl && { L: c.gl.L, R: c.gl.R }, ht: c.ht ? { ...c.ht } : null, fo: c.fo ? { ...c.fo } : null }));
  for (const s0 of CAST0) { const c = s0.c; if (s0.home) c.home = [s0.home[0].clone(), s0.home[1]]; c.keys = s0.keys; c.face = s0.face; if (s0.gl) { c.gl.L = s0.gl.L; c.gl.R = s0.gl.R; } c.ht = s0.ht ? { ...s0.ht } : c.ht && {}; c.fo = s0.fo ? { ...s0.fo } : c.fo && {}; } }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  castReset();
  t = clamp(t, 0, DUR - 1e-4); bigGloves(false);
  cache.clear(); for (const c of [LIL, LIM, MOM, DAD, DOC, PLU, PRI]) c._c.clear();
  story = tt => tt; bagSurface = (t2, h) => h.clone(); SPREAD.uRadius.value = 0; adultScale(KC); setSleevesUp(KC, false);
  // the kid's right palm (Lilia holds it) from an un-held pose at this moment; the green spot follows his cheek
  { HOME.K = KHOME; KEYS.K = KKEYS; const pt = kT(t); cache.clear(); poseChar(KC, pt); kidScale(KC, KHOME[0], KS6, 1.3); kidRightPalm = KC.o.glR.position.clone(); HOLD_AT = kidRightPalm.clone(); cache.clear(); adultScale(KC); }
  const S = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  S.fn(t - S.t0, t, S);
}
function spotPose(t) { const on = t > 32.6 && t < 42.4; if (!SPOT.visible) return; SPOT.visible = on; if (!on) return;
  const h = KC.o.head, R = R_HEAD * h.scale.x, d = V3(0.58, -0.8, 0.12).normalize()   /* up on the temple, clear of the plaster */, q = h.quaternion; SPOT.position.copy(h.position).addScaledVector(d.clone().applyQuaternion(q), R * 1.0);
  SPOT.quaternion.setFromUnitVectors(V3(0, 0, 1), d.clone().applyQuaternion(q)); SPOT.scale.setScalar(h.scale.x * ss((t - 32.6) / 0.8)); }
console.log('c02 shots', SHOTS.length, JSON.stringify(SHOTS.map(s => s.id + ' ' + s.t0)));
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
