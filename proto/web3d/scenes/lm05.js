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

// ================================================================ cast
const MIRA = person('mira', 'lilia14', { home: [V3(700, 0, 0), -Math.PI / 2], keys: [[0, P0()]], face: [[[0, 'normal, level, dash']], [], []] }); CASTL.push(MIRA);
const N = [makeNum()];
const BATH = LM.sets.bath.O;
K_FACE = [[[0, 'calm'], [31.3, 'watch', 0.2], [37.7, 'stare', 0.4], [41.6, 'watch'], [62.7, 'stare', 0.15]], [33.5, 39.2, 45.0, 50.3, 58.4], [[31.3, 0.2, 0.75], [41.6, 0.0, -0.6], [62.7, 0.0, 0.0]]];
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
const mirrorKeys = [[0, P0({ hp: 0.02, lean: 0.06, LH: [0.3, 0.2, 0.95], RH: [0.3, -0.2, 0.95] })], [14.9, P0({ hp: 0.02, hr: 0.08, lean: 0.06, LH: [0.3, 0.2, 0.95], RH: [0.3, -0.2, 0.95] }), 'snap'], [16.1, P0({ hp: 0.05, hr: -0.06, lean: 0.06, LH: [0.3, 0.2, 0.95], RH: [0.3, -0.2, 0.95] }), 'snap'], [17.3, P0({ hp: -0.02, hr: 0.04, lean: 0.04, LH: [0.3, 0.2, 0.95], RH: [0.3, -0.2, 0.95] }), 'snap'], [21.1, P0({ hp: -0.02, lean: 0.04 })], [21.25, P0({ hp: -0.15, lean: 0.02 }), 'snap']];
function bath(t) { setLook('bath'); show('bath', 'mira'); MIRA.home = [BATH.clone().add(V3(0, -0.6, 0)), Math.PI / 2]; MIRA.keys = mirrorKeys;
  const f = t < 14.95 ? 'normal, level, dash' : t < 16.14 ? 'sleepy, level, dash' : t < 17.36 ? 'normal, level, dash' : t < 18.6 ? 'normal, raised, smile' : 'normal, sad, dash';
  MIRA.face = [[[0, f]], [14.4, 19.9], [[0, 0, 0.05]]]; return poseP(MIRA, t); }
function mirrorFrame(a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = '#e8eef2'; g.lineWidth = 40; g.strokeRect(20, 20, W - 40, H - 40); g.strokeStyle = 'rgba(30,40,50,0.6)'; g.lineWidth = 6; g.strokeRect(42, 42, W - 84, H - 84);
  g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.12; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(W * 0.62, 40); g.lineTo(W * 0.72, 40); g.lineTo(W * 0.4, H - 40); g.lineTo(W * 0.3, H - 40); g.fill(); g.restore(); }
shot(11.97, 18.6, 'b1', (k, t) => { const J = bath(t); look(J.hc.clone().add(V3(0, 0.9, 0.02)), J.hc.clone().add(V3(0, 0, -0.02)), 32 + k * 0.8); out3d(); baseGrade(21, { bloom: 0.3, vig: 0.35 }); mirrorFrame(); });
shot(18.6, 22.9, 'b2', (k, t) => { const J = bath(t); const v = t < 21.2 ? 96 : 95; numAt(N[0], J.hc.clone(), v, 1, popAt(t, [21.2]));
  look(J.hc.clone().add(V3(0.3, 1.35, 0.1)), J.hc.clone().add(V3(0, 0, 0.12)), 32); out3d(); baseGrade(22, { bloom: 0.3, vig: 0.45 }); mirrorFrame(); });
// ---- 22.9-31.29 her room at night: she sits on the edge of the bed staring at nothing; the phone on the nightstand lights up again and again
const B0 = BED.B.o, BEDP = BED.B.bed;
const msgs = [['you ok?', true, 23.2], ['where are you?', true, 24.0], ['?', true, 24.6], ['send a pic', true, 25.3], ['mira', true, 26.0], ['hello?', true, 26.6], ['??', true, 27.2]];
function room(t) { setLook('bed'); show('bed', 'mira'); BED.live(t); MIRA.home = [BEDP.clone().add(V3(0.5, -0.25, 0)), Math.PI + 0.1]; MIRA.keys = [[0, SITP({ hp: -0.1, lean: 0.02, LH: [0.25, 0.2, 0.86], RH: [0.25, -0.2, 0.86] })]];
  MIRA.face = [[[0, 'sleepy, sad, dash']], [25.9, 29.8], [[0, 0, 0.3]]]; const J = poseP(MIRA, t); const buzz = msgs.some(m => t > m[2] && t < m[2] + 0.35);
  phoneAt(B0.clone().add(V3(0.3, 1.12, 0.62)).add(V3(buzz ? 0.004 * Math.sin(t * 90) : 0, 0, 0)), B0.clone().add(V3(0.3, 1.12, 2)), 0.2 + Math.PI); phoneScreen('chat', t, { title: 'Kirito', msgs }); return J; }
shot(22.9, 27.27, 'c1', (k, t) => { room(t); look(PHONE.position.clone().add(V3(-0.08, -0.18, 0.34)), PHONE.position.clone(), 40); out3d(); BED.grade(23);
  const p = FX.project(PHONE.position); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 600); gr.addColorStop(0, 'rgba(140,170,255,0.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  caption('11 MESSAGES · 9 MINUTES', t, 24.4, 27.2, { size: 48, y: H - 120 });
  g.save(); const iw = 300, ih = 633, ix = W - iw - 120, iy = 90; g.fillStyle = '#05040a'; g.beginPath(); g.roundRect(ix - 14, iy - 14, iw + 28, ih + 28, 36); g.fill(); g.drawImage(phoneC, ix, iy, iw, ih); g.restore(); });
shot(27.27, 31.29, 'c2', (k, t) => { const J = room(t); look(J.hc.clone().add(V3(-1.3, -0.9, -0.05)), J.hc.clone().add(V3(0, 0.2, -0.1)), 30 + k * 0.6); out3d(); BED.grade(24); sadGrade(0.35); });
// ---- 31.29-41.62 the next morning at school: he looks over her head before he says hello: 93
function gate(t) { setLook('school'); show('school', 'K', 'mira'); SCH.live(t); const KJ = poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], [[0, add(KST, { hp: -0.2, hyw: 0.1 })]]);
  MIRA.home = [V3(0.15, 7.5, 0), -Math.PI / 2]; MIRA.keys = [[0, P0({ hp: 0.12, lean: 0.04, LH: [0.1, 0.22, 0.86], RH: [0.12, -0.2, 0.92], RHc: CURL.hold })]]; MIRA.face = [[[0, 'sleepy, sad, dash']], [34.1, 39.0], [[0, 0, -0.3]]];
  const MJ = poseP(MIRA, t); numAt(N[0], MJ.hc.clone(), 93, 1, popAt(t, [31.35])); return { KJ, MJ }; }
const sGrade = s => { SCH.grade(s); baseGrade(s, { bloom: 0.25, tint: 'rgba(120,160,230,0.35)', vig: 0.5 }); };
shot(31.29, 32.8, 'd1', (k, t) => { const { KJ, MJ } = gate(t); look(rel(KJ, -0.5, -0.5, 0.32), MJ.hc.clone().add(V3(0, 0, 0.3)), 30); out3d(); sGrade(25); });
shot(32.8, 37.75, 'd2', (k, t) => { const { KJ, MJ } = gate(t); const c = KJ.hc.clone().lerp(MJ.hc, 0.5); look(c.clone().add(ap(KJ.Y, 0.5, 1.3, -0.05)), c.clone().add(V3(0, 0, 0.12)), 28 + k * 0.6); out3d(); sGrade(26); });
shot(37.75, 41.62, 'd3', (k, t) => { const { KJ } = gate(t); look(rel(KJ, 0.8, 0.3, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 38 + k); out3d(); sGrade(27); });
// ---- 41.62-56.05 his notes app: the list writes itself
shot(41.62, 52.43, 'e', (k, t) => { const { KJ } = gate(t); const pa = KC.o.glR ? KC.o.glR.position.clone() : KJ.hc.clone().add(V3(0.35, 0, -0.35)); show('school', 'K');
  poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], [[0, add(KST, { hp: 0.35, RH: [0.32, -0.05, 1.18], cR: 0.6 })]]); const pa2 = KC.o.glR ? KC.o.glR.position.clone() : pa;
  phoneAt(pa2.clone().add(V3(0, 0, 0.06)), kHead(t)); phoneScreen('notes', t, { clock: '7:52', lines: ['1. Thursdays', '2. phone face down', '3. laughed at Dax', '   real laugh?'], at: [43.3, 45.6, 48.6, 52.4] });
  const cp = V3(0.4 + 0.01 * Math.sin(t * 1.3), 8.6, 1.5 + 0.008 * Math.sin(t * 1.7)), pp = V3(0.4, 8.25, 1.4); phoneAt(pp, cp, 0.04); show('school'); look(cp, pp, 40); out3d(); sGrade(28); });
shot(52.43, 56.05, 'e2', (k, t) => { const { KJ } = gate(t); show('school', 'K'); look(rel(KJ, 0.8, 0.3, -0.05), KJ.hc.clone().add(V3(0, 0, 0.05)), 38 + k); out3d(); sGrade(30); });
// ---- 56.05-62.7 the channel gag: "YOUR LOYALTY TO THIS CHANNEL: LOADING..." a pill over the viewer, spinning; then he looks straight up at it
shot(56.05, 62.7, 'f', (k, t) => { g.fillStyle = '#0a0614'; g.fillRect(0, 0, W, H); FX.vignette(0.6);
  g.save(); g.translate(W / 2, H * 0.46); g.scale(1.9, 1.9); const a = ss(k / 0.25); g.globalAlpha = a; g.fillStyle = 'rgba(20,12,36,0.9)'; g.beginPath(); g.roundRect(-330, -90, 660, 180, 90); g.fill(); g.strokeStyle = '#b98aff'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(-200, 0, 46, t * 6, t * 6 + 4.2); g.stroke(); g.fillStyle = '#ffffff'; g.font = '800 64px "PB Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('loading' + '.'.repeat(1 + Math.floor(t * 2) % 3), -120, 4); g.restore();
  caption('YOUR LOYALTY TO THIS CHANNEL', t, 56.1, 62.6, { size: 64, y: H * 0.16 }); if (t > 58.9) { const pz = 1 + 0.3 * Math.exp(-(t - 58.9) * 9); g.save(); g.translate(W / 2, H * 0.8); g.scale(pz, pz); g.fillStyle = '#ff2a5a'; g.beginPath(); g.roundRect(-260, -60, 520, 120, 60); g.fill(); g.fillStyle = '#fff'; g.font = '900 64px "PB Big", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUBSCRIBE', 0, 4); g.restore(); } });
shot(62.7, DUR, 'g', (k, t) => { const { KJ } = gate(t); show('school', 'K'); const KJ3 = poseK(t, [V3(0.0, 6.6, 0), Math.PI / 2], [[0, add(KST, { hp: 0.0, hyw: 0.0 })]]);
  look(rel(KJ3, 0.95 - k * 0.15, 0, 0.0), KJ3.hc.clone(), 32); out3d(); sGrade(29); });

console.log('lm05 shots', SHOTS.length, 'dur', DUR);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
