// lib/lmkit.js: shared kit for the loyalty_meter chunk scenes (lm02..lm11). Include AFTER CK and FX are loaded:
//   //#include scenes/data/lm_tl.js      (LM_TL: audio timeline per chunk, from film/loyalty_meter/post/timeline.py)
//   //#include lib/lmkit.js
// Gives: set registry (loadSet/setLook/show/out3d), the floating loyalty numbers (world sprites + 2D), a phone prop with a live screen,
// a cat, the cast (Kirito KC, Mira, Bram, Dax, Mom) with seated/standing presets, small sets of this film (cinema, cafe, roof, pawn shop front),
// timeline helpers (SEG/BEAT), grade helpers (sad purple, drain colour, shake), and the shot runner (shot/renderFrame).
const LM = {};
// ---------------------------------------------------------------- sets registry
const GRP = {}, LOOKS = {};
async function loadSet(name, fn) { const before = new Set(scene.children); const api = await fn(); GRP[name] = scene.children.filter(c => !before.has(c));
  LOOKS[name] = { bg: scene.background && scene.background.clone ? scene.background.clone() : scene.background, fog: scene.fog ? scene.fog.clone() : null, far: cam.far }; return api; }
function grab(name, f) { const before = new Set(scene.children); const r = f(); GRP[name] = (GRP[name] || []).concat(scene.children.filter(c => !before.has(c))); return r; }
function setLook(name) { const L = LOOKS[name]; scene.background = L.bg; scene.fog = L.fog ? L.fog.clone() : null; cam.far = Math.max(200, L.far || 200); cam.updateProjectionMatrix(); }
const ALWAYS = new Set();
function show(...names) { const on = new Set(names.concat([...ALWAYS])); for (const n of Object.keys(GRP)) for (const o of GRP[n]) o.visible = on.has(n); for (const n of ['band', 'tail1', 'tail2']) if (KC && KC.o[n]) KC.o[n].visible = false; if (LM.onShow) LM.onShow(on); }
let QA_RUN = false;
const out3d = () => { if (QA_RUN) return; gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); };
// ---------------------------------------------------------------- timeline
const TLC = LM_TL[String(CHUNK)];
//#include lib/life.js
LIFE.segs = TLC.segs; POSE_LIFE = lifeK;
// ---------------------------------------------------------------- acting kit (user 2026-12-11: "чтобы я чувствовал живость"; example: lm10 ACT)
//#include scenes/data/lm_lips.js
// real lip-sync from the audio: one track per spoken segment of `who` (the slice of the clip that plays then)
const lipsFor = who => TLC.segs.filter(sg => sg[5] === who && LM_LIPS[sg[1].replace('.mp3', '')]).map(sg => ({ t0: sg[0], fps: 30, mouth: LM_LIPS[sg[1].replace('.mp3', '')].slice(Math.round(sg[2] * 30), Math.round(sg[3] * 30)) }));
const KLIPS = lipsFor('kirito'), K_LIPMAP = { mm: 'line', eh: 'teeth', ah: 'o', o: 'o', oo: 'o' };
K_LIPS = t => { const L = KLIPS.find(l => t >= l.t0 && t < l.t0 + l.mouth.length / 30); return L ? K_LIPMAP[L.mouth[Math.floor((t - L.t0) * 30)]] : null; };
// pose shorthands with the life layer off (hand-acted beats): MP = person pose, KP = Kirito pose
const MP = kw => P0(Object.assign({ life: 0 }, kw));
const KP = kw => add(KST, Object.assign({ life: 0 }, kw));
// a hand-held camera: small breathing drift (no shake)
const hh = (t, a = 1) => V3(0.006 * Math.sin(t * 1.3), 0.006 * Math.sin(t * 1.7 + 1), 0.005 * Math.sin(t * 2.1 + 2)).multiplyScalar(a);
const actCam = (pos, tgt, lens, t) => look(pos.add(hh(t)), tgt.add(hh(t + 7, 0.6)), lens);
const SEG = i => TLC.segs[i];                     // [t0, file, s0, s1, line, speaker, text]
const SEGT = i => [TLC.segs[i][0], TLC.segs[i][0] + TLC.segs[i][3] - TLC.segs[i][2]];
const BEAT = line => TLC.beats.find(b => b[2] === line);
const speaking = (who, t) => TLC.segs.some(s => s[5] === who && t >= s[0] && t <= s[0] + s[3] - s[2]);
// mouth flap while a character's line plays (8 Hz open/closed; varies by seed)
const flap = (who, t, open = 'o', closed = 'dash') => speaking(who, t) ? (Math.sin(t * 23 + who.length) > -0.2 ? open : closed) : closed;
// ---------------------------------------------------------------- numbers
const numCol = v => v >= 85 ? '#eafff2' : v >= 70 ? '#ffb347' : '#ff3b4a';
function drawNum(c, x, y, v, s = 1, a = 1) {
  const col = numCol(v), txt = String(v); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  c.font = '800 64px "PB Mono", monospace'; const tw = c.measureText(txt).width + 40;
  c.fillStyle = 'rgba(10,6,20,0.72)'; c.beginPath(); c.roundRect(-tw / 2, -40, tw, 80, 40); c.fill();
  c.strokeStyle = col; c.lineWidth = 5; c.stroke();
  c.shadowColor = col; c.shadowBlur = 22; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore();
}
const numCache = new Map();
function numTexOf(v) { if (numCache.has(v)) return numCache.get(v); const tx = texCanvas(256, 128, (c, w, h) => drawNum(c, w / 2, h / 2, v, 1.25)); numCache.set(v, tx); return tx; }
const NUMS = [];
function makeNum() { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: numTexOf(100), transparent: true, depthWrite: false, toneMapped: false, fog: false })); s.scale.set(0.5, 0.25, 1); scene.add(s); s.visible = false; NUMS.push(s); return s; }
// place a number over a head: v = value, a = opacity (0..1), pop = scale kick
function numAt(spr, head, v, a = 1, pop = 1, lift = 0.42) { if (a <= 0.01 || v == null) { spr.visible = false; return; } spr.material.map = numTexOf(v); spr.position.copy(head).add(V3(0, 0, lift)); spr.scale.set(0.5 * pop, 0.25 * pop, 1); spr.material.opacity = a; spr.visible = true; }
const popAt = (t, times) => 1 + times.reduce((acc, td) => acc + (t > td ? 0.3 * Math.exp(-(t - td) * 10) : 0), 0);
function hideNums() { for (const s of NUMS) s.visible = false; }
// ---------------------------------------------------------------- phone prop (live screen canvas)
const PHONE = new THREE.Group(); scene.add(PHONE); PHONE.visible = false;
const phoneC = document.createElement('canvas'); phoneC.width = 360; phoneC.height = 760; const phoneTex = new THREE.CanvasTexture(phoneC); phoneTex.colorSpace = THREE.SRGBColorSpace;
{ const body = M(new THREE.BoxGeometry(0.078, 0.162, 0.009), toon('#1a1a22', '#050508', { rim: '#9a9ab8', rimAmt: 0.7 }), 0.003); PHONE.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.148), new THREE.MeshBasicMaterial({ map: phoneTex, toneMapped: false })); scr.position.z = 0.0052; PHONE.add(scr); }
// screen painters: chat (bubbles), counter (CHECKS TODAY), notes (a list), lock (clock)
function phoneScreen(kind, t, o = {}) {
  const c = phoneC.getContext('2d'), w = 360, h = 760; c.fillStyle = '#0d0b14'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#e8e4f0'; c.font = '600 22px "PB Mono", monospace'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(o.clock || '9:41', 22, 36); c.textAlign = 'right'; c.fillText('▮▮▮ 64%', w - 22, 36);
  c.textAlign = 'left';
  if (kind === 'counter') { c.fillStyle = '#8affc8'; c.font = '800 30px "PB Big", sans-serif'; c.fillText('TALLY', 30, 100); c.fillStyle = '#b8b0c8'; c.font = '500 24px "PB Mono", monospace'; c.fillText('CHECKS TODAY', 30, 200);
    c.fillStyle = '#ffffff'; c.font = '800 150px "PB Mono", monospace'; c.fillText(String(o.n ?? 212), 24, 360); c.fillStyle = '#2a2a3a'; c.beginPath(); c.arc(w / 2, 560, 90, 0, 7); c.fill(); c.fillStyle = '#ff5aa8'; c.font = '900 60px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('+1', w / 2, 582); }
  else if (kind === 'chat') { const msgs = o.msgs || []; let y = 110; c.fillStyle = '#b8b0c8'; c.font = '700 26px "PB Big", sans-serif'; c.fillText(o.title || 'Kirito', 30, 80);
    for (const [txt, mine, at] of msgs) { if (at != null && t < at) continue; c.font = '500 26px "PB Mono", monospace'; const tw = Math.min(260, c.measureText(txt).width + 34); const x = mine ? w - 20 - tw : 20;
      c.fillStyle = mine ? '#6a3aa8' : '#2a2a3a'; c.beginPath(); c.roundRect(x, y, tw, 52, 22); c.fill(); c.fillStyle = '#ffffff'; c.fillText(txt, x + 17, y + 35); y += 66; }
    if (o.read) { c.fillStyle = '#8a8aa0'; c.font = '500 20px "PB Mono", monospace'; c.textAlign = 'right'; c.fillText('Read', w - 24, y + 4); } }
  else if (kind === 'notes') { c.fillStyle = '#f2c84a'; c.font = '800 30px "PB Big", sans-serif'; c.fillText('Notes', 30, 90); c.fillStyle = '#e8e4f0'; c.font = '500 26px "PB Mono", monospace';
    (o.lines || []).forEach((ln, i) => { if (o.at && t < o.at[i]) return; c.fillText(ln, 30, 160 + i * 56); }); if (Math.floor(t * 2) % 2) { c.fillStyle = '#f2c84a'; c.fillRect(30, 140 + (o.lines || []).length * 56, 3, 30); } }
  else if (kind === 'text') { c.fillStyle = '#b8b0c8'; c.font = '700 30px "PB Big", sans-serif'; c.fillText(o.title || 'Mira', 30, 80); const typed = (o.typed || ''); c.fillStyle = '#2a2a3a'; c.beginPath(); c.roundRect(14, h - 200, w - 28, 120, 30); c.fill(); c.fillStyle = '#ffffff'; c.font = '700 44px "PB Mono", monospace'; c.fillText(typed + (Math.floor(t * 3) % 2 ? '|' : ''), 30, h - 125);
    (o.msgs || []).forEach(([txt, mine], i) => { c.font = '500 26px "PB Mono", monospace'; const tw = Math.min(280, c.measureText(txt).width + 34); const x = mine ? w - 20 - tw : 20; c.fillStyle = mine ? '#6a3aa8' : '#2a2a3a'; c.beginPath(); c.roundRect(x, 120 + i * 66, tw, 52, 22); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, x + 17, 155 + i * 66); }); }
  else if (kind === 'post') { c.fillStyle = '#ff9ad0'; c.font = '800 28px "PB Big", sans-serif'; c.fillText('westbridge.lol', 30, 84); c.fillStyle = '#2a2236'; c.fillRect(20, 110, w - 40, 340); c.fillStyle = '#c8a24a'; c.fillRect(20, 110, w - 40, 340); c.fillStyle = '#6a4a8a'; c.fillRect(20, 380, w - 40, 70); c.fillStyle = '#f2b632'; c.beginPath(); c.ellipse(w / 2, 380, 70, 80, 0, Math.PI, 0); c.fill(); c.fillStyle = '#7a4a24'; c.beginPath(); c.arc(w / 2, 265, 56, 0, 7); c.fill(); c.fillStyle = '#16121c'; c.beginPath(); c.arc(w / 2, 275, 46, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2 - 16, 270, 7, 0, 7); c.arc(w / 2 + 16, 270, 7, 0, 7); c.fill();
    drawNum(c, w / 2, 165, 79, 0.85); c.strokeStyle = '#ff3b4a'; c.lineWidth = 7; c.beginPath(); c.ellipse(w / 2, 165, 95, 52, 0, 0, 7); c.stroke(); c.fillStyle = '#ffffff'; c.font = '700 30px "PB Mono", monospace'; c.fillText('79 lol', 30, 500); c.fillStyle = '#ff5aa8'; c.font = '700 28px "PB Mono", monospace'; c.fillText('♥ ' + (o.likes ?? 404), 30, 560); }
  phoneTex.needsUpdate = true;
}
// hold the phone at a hand (palm point) facing a world point
function phoneAt(pos, faceTo, roll = 0) { PHONE.position.copy(pos); PHONE.up.set(0, 0, 1); const n = faceTo.clone().sub(pos).normalize(); PHONE.lookAt(pos.clone().add(n)); PHONE.rotateZ(roll); PHONE.visible = true; }
// ---------------------------------------------------------------- the cat (grey, low poly, ink): sit, the tail curls; number over it
function makeCat() {
  const G = new THREE.Group(); scene.add(G); const fur = toon('#8a8a96', '#3a3a46', { rim: '#e8e8ff', rimAmt: 0.7, mid: '#66667a' }), dark = toon('#2a2a34', '#0c0c10', { rimAmt: 0.2 });
  const body = M(new THREE.SphereGeometry(0.13, 18, 14), fur, 0.006); body.scale.set(1.0, 0.85, 1.15); body.position.set(0, 0, 0.13); G.add(body);
  const chest = M(new THREE.SphereGeometry(0.09, 16, 12), fur, 0.005); chest.position.set(0.07, 0, 0.2); G.add(chest);
  const head = new THREE.Group(); head.position.set(0.1, 0, 0.33); G.add(head);
  const sk = M(new THREE.SphereGeometry(0.085, 18, 14), fur, 0.006); sk.scale.set(0.95, 1.05, 0.9); head.add(sk);
  for (const s of [-1, 1]) { const ear = M(new THREE.ConeGeometry(0.035, 0.07, 8), fur, 0.004); ear.position.set(-0.01, s * 0.05, 0.075); ear.rotation.x = -s * 0.3; ear.rotation.y = Math.PI / 2 - 1.57; head.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#e8f070') })); eye.position.set(0.07, s * 0.034, 0.015); head.add(eye);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#0a0a0a') })); pup.scale.set(0.5, 1, 1.4); pup.position.set(0.084, s * 0.034, 0.015); head.add(pup); }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#e8a0b0') })); nose.position.set(0.085, 0, -0.01); head.add(nose);
  for (const [x, y] of [[0.08, 0.05], [0.08, -0.05], [-0.06, 0.07], [-0.06, -0.07]]) { const leg = M(new THREE.CapsuleGeometry(0.025, 0.1, 3, 8), fur, 0.004); leg.rotation.x = Math.PI / 2; leg.position.set(x, y, 0.05); G.add(leg); }
  const tailPts = k => Array.from({ length: 8 }, (_, i) => { const u = i / 7, a = u * 2.2 + k; return V3(-0.12 - u * 0.12 + Math.cos(a) * 0.02 * u, Math.sin(a) * 0.15 * u, 0.04 + u * 0.03); });
  const tail = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts(0)), 16, 0.018, 6), fur, 0.004); G.add(tail);
  G.userData = { head, tail, tailPts, fur, body };
  G.userData.pose = (t, look = null) => { head.rotation.z = look ?? Math.sin(t * 0.4) * 0.25; head.rotation.y = Math.sin(t * 0.7) * 0.05; const k = Math.sin(t * 1.3) * 0.5;
    tail.rotation.z = k * 0.35; body.scale.z = 1.15 + Math.sin(t * 2.2) * 0.01; };
  return G;
}
// ---------------------------------------------------------------- cast
const KC = makeChar('K'); GRP.K = Object.values(KC.o).filter(m => m && m.isObject3D);
EMO.calm.mouth = 'flat';
Object.assign(EMO, {
  shy: { lid: 0.15, tilt: -0.15, lidB: 0.12, open: 1, pup: 1, lx: 0.3, ly: 0, by: 0.112, bin: 0.008, bout: 0.0, arch: 0.01, mouth: 'smile' },
  stare: { lid: 0.12, tilt: -0.2, lidB: 0.02, open: 1.08, pup: 0.75, lx: 0, ly: 0, by: 0.118, bin: 0.018, bout: -0.006, arch: 0.01, mouth: 'flat' },
  lost: { lid: 0.3, tilt: -0.5, lidB: 0.06, open: 1.0, pup: 0.85, lx: 0, ly: 0, by: 0.108, bin: 0.026, bout: -0.012, arch: 0.004, mouth: 'down' },
  watch: { lid: 0.36, tilt: 0.2, lidB: 0.12, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.098, bin: -0.012, bout: 0.006, arch: 0, mouth: 'flat' },
  talk: { lid: 0.2, tilt: 0, lidB: 0.04, open: 1, pup: 1, lx: 0, ly: 0, by: 0.105, bin: 0, bout: 0, arch: 0.008, mouth: 'o' },
  sadK: { lid: 0.34, tilt: -0.5, lidB: 0.06, open: 0.96, pup: 1, lx: 0, ly: 0, by: 0.106, bin: 0.024, bout: -0.012, arch: 0.004, mouth: 'down' },
  soft: { lid: 0.18, tilt: -0.2, lidB: 0.04, open: 1.02, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.012, bout: -0.004, arch: 0.01, mouth: 'smile' },
});
// Kirito's poses (core P schema); hips at hz; seated on a chair/bench of seat height ~0.47
const KST = P({ cL: 0.4, cR: 0.4, hz: 0.8, lean: 0.03, twist: 0, hp: 0.02, LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72] });
const KSIT = P({ cL: 0.4, cR: 0.4, hz: 0.55, hx: -0.04, lean: 0.06, twist: 0, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
const KFLOOR = P({ cL: 0.4, cR: 0.4, hz: 0.2, hx: -0.1, lean: 0.12, twist: 0, hp: 0.15, LF: [0.45, 0.16], RF: [0.42, -0.16], LFz: 0, RFz: 0, LH: [0.45, 0.14, 0.42], RH: [0.42, -0.14, 0.42], poleL: [0.3, 0.8, 0.9], poleR: [0.3, -0.8, 0.9] });
function poseK(t, home, keys) { HOME.K = home; KEYS.K = keys; poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; return rig('K', t); }
const kHead = t => rig('K', t).hc.clone();
// camera point relative to a character's facing: f forward, s to its left, u up (from the head centre)
const rel = (J, f, s2, u) => J.hc.clone().add(ap(J.Y, f, s2, u));
// people (cast kit). P0 = stand; SITP = seated (feet on the floor at home z, hips on a 0.47 m seat)
const SITP = (kw = {}) => P0(Object.assign({ hz: 0.55, hx: -0.04, lean: 0.06, hp: 0.02, LF: [0.36, 0.14], RF: [0.33, -0.14], LH: [0.3, 0.18, 0.95], RH: [0.3, -0.18, 0.95], LHc: CURL.relax, RHc: CURL.relax }, kw));
function person(name, kind, o) { const ch = kind === 'townsfolk' ? CK.townsfolk(o.seed || 1, Object.assign({ umbrella: false }, o)) : CK.person(kind, o); ch.who = name; ch.life = (p, t) => lifeApply(name, p, t, (o.seed || 0) + name.length * 3); ch.lips = lipsFor(name); CK.pose(ch, 0);
  if (kind && String(kind).startsWith('lilia')) for (const m of ch.all) m.traverse && m.traverse(o => { const U = o.material && o.material.userData && o.material.userData.U; if (U && U.uBase.value.r > 0.75 && U.uBase.value.g > 0.72 && U.uBase.value.b > 0.65 && !(o.parent && o.parent.isGroup && o.parent.userData && o.parent.userData.shoe)) { U.uBase.value = hex('#cdbb98'); U.uRimAmt.value = 0.0; } });   // the white tee under her cardigan bloomed into a glowing hole (critic lm06)
  GRP[name] = ch.all.concat([ch.o.face], ch.skirts.map(s => s.mesh), ch.skirts.filter(s => s.hemMesh).map(s => s.hemMesh), Object.values(ch.held)).filter(Boolean); return ch; }
const CASTL = [];
function poseP(ch, t, home, keys, face) { if (home) ch.home = home; if (keys) ch.keys = keys; if (face) ch.face = face; ch._c.clear(); CK.pose(ch, t); return CK.rigC(ch, t); }
// ---------------------------------------------------------------- small sets of this film (each far from the origin, own group)
LM.sets = {};
function litSpot(col, I, pos, tgt, ang = 0.5, shadow = false) { const s = new THREE.SpotLight(hex(col), I, 30, ang, 0.6, 1.3); s.position.copy(pos); s.target.position.copy(tgt); if (shadow) { s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0015; } scene.add(s); scene.add(s.target); return s; }
// cinema at (400, 0, 0): stepped rows of red seats facing +y, a big screen at y = +9 that flickers, exit signs, a projector beam from behind
LM.cinema = () => grab('cinema', () => {
  const O = V3(400, 0, 0); const red = toon('#a8243a', '#3a0812', { rim: '#ff9ab0', rimAmt: 0.6 }), dark = toon('#1a1420', '#06040a', { rimAmt: 0.2 }), wall = toon('#2a1a26', '#0a060c', { rimAmt: 0 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 22), toon('#2a1a22', '#0a0608', { rimAmt: 0 })); fl.position.copy(O); fl.receiveShadow = true; scene.add(fl);
  for (let r = 0; r < 8; r++) { const y = O.y - r * 1.0, z = r * 0.3; scene.add(box(14, 1.0, z + 0.001, dark, [O.x, y - 0.5, z / 2], 0.002));
    for (let x = -6; x <= 6; x += 0.62) { const seat = M(new THREE.BoxGeometry(0.52, 0.48, 0.12), red, 0.006); seat.position.set(O.x + x, y - 0.5, z + 0.45); scene.add(seat); const back = M(new THREE.BoxGeometry(0.52, 0.1, 0.55), red, 0.006); back.position.set(O.x + x, y - 0.78, z + 0.72); scene.add(back); } }
  for (const s of [-1, 1]) { const w = plane(24, 8, wall, V3(O.x + s * 7.5, O.y, 4), V3(-s, 0, 0)); void w; }
  plane(16, 8, wall, V3(O.x, O.y - 9, 4), V3(0, 1, 0));
  const scrC = document.createElement('canvas'); scrC.width = 512; scrC.height = 256; const scrT = new THREE.CanvasTexture(scrC); scrT.colorSpace = THREE.SRGBColorSpace;
  const scr = plane(10, 4.4, new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false }), V3(O.x, O.y + 9, 3.2), V3(0, -1, 0));
  const scrL = new THREE.PointLight(hex('#9ac0ff'), 30, 20, 1.4); scrL.position.set(O.x, O.y + 6, 3); scene.add(scrL);
  LM.sets.cinema = { O, scrC, scrT, scrL, seat: (r, x) => [V3(O.x + x, O.y - r * 1.0 - 0.5 - 0.04, r * 0.3), Math.PI / 2],
    live: t => { const c = scrC.getContext('2d'); const k = 0.5 + 0.5 * Math.sin(t * 0.9) * Math.sin(t * 2.3); const sky = `rgb(${40 + 60 * k},${70 + 70 * k},${120 + 80 * k})`; c.fillStyle = sky; c.fillRect(0, 0, 512, 256);
      c.fillStyle = '#1a2030'; c.beginPath(); c.moveTo(0, 256); for (let x = 0; x <= 512; x += 32) c.lineTo(x, 170 + Math.sin(x * 0.03 + t * 0.2) * 30); c.lineTo(512, 256); c.fill(); c.fillStyle = '#f2e8c8'; c.beginPath(); c.arc(380 + Math.sin(t * 0.1) * 40, 80, 26, 0, 7); c.fill();
      scrT.needsUpdate = true; scrL.color.setRGB(0.5 + 0.3 * k, 0.6 + 0.3 * k, 0.9); scrL.intensity = 22 + 14 * k + (Math.sin(t * 17) > 0.6 ? 18 : 0); } };
  for (const s of [-1, 1]) { const ex = plane(0.8, 0.3, new THREE.MeshBasicMaterial({ color: hex('#5aff8a') }), V3(O.x + s * 7.4, O.y - 5, 2.6), V3(-s, 0, 0)); void ex; }
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 18, 24, 1, true), new THREE.MeshBasicMaterial({ color: hex('#b8d0ff'), transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.x = -Math.PI / 2; beam.position.set(O.x, O.y, 3.6); scene.add(beam);
  { const pl = new THREE.PointLight(hex('#ffb070'), 3, 6, 1.5); pl.position.set(O.x - 7, O.y - 5, 2.6); scene.add(pl); }
});
// cafe at (500, 0, 0): a booth table by a big window (warm), a counter with a coffee machine, a restroom door with a gap; rain outside optional
LM.cafe = () => grab('cafe', () => {
  const O = V3(500, 0, 0); const wood = toon('#b07a4a', '#4a2a14', { rim: '#ffd8a8', rimAmt: 0.5 }), red = toon('#b8343a', '#4a0c10', { rim: '#ffb0a0', rimAmt: 0.6 }), wall = toon('#e8d8c0', '#8a7058', { rimAmt: 0 }), tile = toon('#2a2a30', '#0a0a0c', { rimAmt: 0 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), toon('#c8b090', '#6a5038', { rimAmt: 0 })); fl.position.copy(O); fl.receiveShadow = true; scene.add(fl);
  plane(10, 3.2, wall, V3(O.x, O.y + 3, 1.6), V3(0, -1, 0)); plane(10, 3.2, wall, V3(O.x - 3.5, O.y, 1.6), V3(1, 0, 0));
  const win = plane(4, 2, new THREE.MeshBasicMaterial({ color: hex('#b8d0e8') }), V3(O.x + 0.5, O.y + 2.98, 1.5), V3(0, -1, 0)); void win;
  for (let x = -1.4; x <= 2.4; x += 1.0) scene.add(box(0.06, 0.06, 2.1, wood, [O.x + x, O.y + 2.95, 1.5], 0.003));
  scene.add(box(1.2, 0.7, 0.05, wood, [O.x + 0.5, O.y + 1.9, 0.76], 0.006)); scene.add(cyl(0.05, 0.74, wood, [O.x + 0.5, O.y + 1.9, 0.38], 0.004));
  for (const s of [-1, 1]) { scene.add(box(1.3, 0.5, 0.45, red, [O.x + 0.5, O.y + 1.9 + s * 0.75, 0.23], 0.006)); scene.add(box(1.3, 0.12, 0.6, red, [O.x + 0.5, O.y + 1.9 + s * 1.05, 0.75], 0.006)); }
  scene.add(box(3, 0.6, 1.05, wood, [O.x - 1.5, O.y - 1.6, 0.52], 0.006)); scene.add(box(0.4, 0.35, 0.5, tile, [O.x - 2.4, O.y - 1.6, 1.3], 0.004));
  const door = box(0.85, 0.05, 2.05, toon('#5a6a7a', '#1a2028', { rim: '#ffffff', rimAmt: 0.3 }), [O.x + 2.8, O.y - 2.2, 1.03], 0.006); door.rotation.z = 0.25; scene.add(door);
  plane(1.2, 3.2, wall, V3(O.x + 3.6, O.y - 1.2, 1.6), V3(-1, 0, 0));
  // a real restroom door: frame, handle, WC sign; menu board, napkin holders, bottles, the street outside
  const frm = toon('#e8e0d4', '#8a7a68', { rim: '#ffffff', rimAmt: 0.3 });
  for (const dx of [-0.48, 0.48]) scene.add(box(0.08, 0.12, 2.2, frm, [O.x + 2.8 + dx * Math.cos(0.25), O.y - 2.25 + dx * Math.sin(0.25), 1.1], 0.004)); scene.add(box(1.04, 0.12, 0.1, frm, [O.x + 2.8, O.y - 2.25, 2.22], 0.004));
  const wc = texCanvas(128, 64, (c, w, h) => { c.fillStyle = '#2a3a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 40px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('WC', w / 2, 46); });
  plane(0.3, 0.15, new THREE.MeshBasicMaterial({ map: wc }), V3(O.x + 2.8, O.y - 2.15, 1.9), V3(0, 1, 0));
  scene.add(cyl(0.03, 0.12, toon('#d0c8a0', '#6a6040', { rim: '#fff' }), [O.x + 2.5, O.y - 2.1, 1.0], 0.002));
  const menu = texCanvas(512, 320, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2e8d0'; c.font = '700 40px "PB Big", sans-serif'; c.fillText('MENU', 30, 60); c.font = '500 26px "PB Mono", monospace'; ['latte ......... 3.2', 'cocoa ......... 2.8', 'toast ......... 2.5', 'pie ........... 3.0'].forEach((l, i) => c.fillText(l, 30, 120 + i * 46)); });
  plane(1.6, 1.0, new THREE.MeshBasicMaterial({ map: menu }), V3(O.x - 1.5, O.y - 1.88, 2.1), V3(0, 1, 0));
  for (const [x, col] of [[0.25, '#d02020'], [0.4, '#e8c020']]) scene.add(cyl(0.025, 0.14, toon(col, '#3a0a0a', { rim: '#fff' }), [O.x + x, O.y + 2.15, 0.86], 0.002));
  scene.add(box(0.12, 0.06, 0.1, toon('#c8c8d0', '#4a4a54', { rim: '#fff' }), [O.x + 0.75, O.y + 2.2, 0.84], 0.002));
  const street = texCanvas(1024, 512, (c, w, h) => { const r = rng(2); c.fillStyle = '#a8c0d8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const x = i * 80 + r() * 30, bh = 160 + r() * 200; c.fillStyle = ['#c8b0a0', '#b8a090', '#d8c8b0', '#a89080'][i % 4]; c.fillRect(x, h - bh, 74, bh); c.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 8; k++) c.fillRect(x + 8 + (k % 3) * 22, h - bh + 20 + Math.floor(k / 3) * 50, 14, 26); } c.fillStyle = '#5a5a60'; c.fillRect(0, h - 60, w, 60); });
  plane(6, 3, new THREE.MeshBasicMaterial({ map: street }), V3(O.x + 0.5, O.y + 4.5, 1.5), V3(0, -1, 0));
  const lamp = new THREE.PointLight(hex('#ffc890'), 9, 5, 1.6); lamp.position.set(O.x + 0.5, O.y + 1.9, 1.9); scene.add(lamp);
  scene.add(cyl(0.2, 0.18, toon('#2a2a2a', '#080808'), [O.x + 0.5, O.y + 1.9, 2.2], 0.004));
  const day = new THREE.DirectionalLight(hex('#d8e8ff'), 1.6); day.position.set(O.x + 0.5, O.y + 8, 3); day.target.position.copy(O); scene.add(day); scene.add(day.target);
  const cup = (x, y) => { scene.add(cyl(0.04, 0.09, toon('#f4f0ea', '#a09888'), [O.x + x, O.y + y, 0.83], 0.003)); }; cup(0.3, 1.75); cup(0.75, 2.05);
  LM.sets.cafe = { O, bench: s => [V3(O.x + 0.5, O.y + 1.9 + s * 0.78, 0), s > 0 ? -Math.PI / 2 : Math.PI / 2], door: V3(O.x + 2.8, O.y - 2.2, 1.0) };
});
// school roof at (600, 0, 0): gravel roof, parapet, vents, a water tank, the town below (cards), wind
LM.roof = () => grab('roof', () => {
  const O = V3(600, 0, 0); const grav = toon('#9a968e', '#4a4640', { rimAmt: 0 }), con = toon('#b8b4aa', '#5a564e', { rimAmt: 0.2 }), met = toon('#7a8088', '#2a2e34', { rim: '#ffffff', rimAmt: 0.5 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), grav); fl.position.copy(O); fl.receiveShadow = true; scene.add(fl);
  for (const [x, y, w, d] of [[0, 8, 16, 0.3], [0, -8, 16, 0.3], [8, 0, 0.3, 16], [-8, 0, 0.3, 16]]) scene.add(box(w, d, 1.05, con, [O.x + x, O.y + y, 0.52], 0.006));
  for (const [x, y] of [[-3, 3], [2.5, 4.5], [4, -3]]) { scene.add(box(0.9, 0.9, 0.8, met, [O.x + x, O.y + y, 0.4], 0.006)); scene.add(cyl(0.22, 0.4, met, [O.x + x, O.y + y, 1.0], 0.004)); }
  scene.add(cyl(1.1, 2.2, toon('#5a7a8a', '#1a2a34', { rim: '#ffffff' }), [O.x - 5, O.y - 4, 2.4], 0.008, 20)); for (const [x, y] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) scene.add(cyl(0.05, 1.3, met, [O.x - 5 + x, O.y - 4 + y, 0.65], 0.003));
  const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 12), new THREE.MeshBasicMaterial({ color: hex('#9ac0dc'), side: THREE.BackSide, fog: false })); sky.position.copy(O); scene.add(sky);
  const townC = texCanvas(2048, 256, (c, w, h) => { const r = rng(4); for (let i = 0; i < 90; i++) { const x = r() * w, bw = 20 + r() * 60, bh = 30 + r() * 140; c.fillStyle = `rgb(${110 + r() * 40},${120 + r() * 40},${140 + r() * 30})`; c.fillRect(x, h - bh, bw, bh);
    c.fillStyle = 'rgba(255,240,200,0.5)'; for (let k = 0; k < 6; k++) c.fillRect(x + 4 + r() * (bw - 10), h - bh + 6 + r() * (bh - 12), 4, 6); } });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 8, 48, 1, true), new THREE.MeshBasicMaterial({ map: townC, transparent: true, side: THREE.BackSide, fog: false })); band.rotation.x = Math.PI / 2; band.position.set(O.x, O.y, -3.5); scene.add(band);
  const sun = new THREE.DirectionalLight(hex('#fff0d8'), 3); sun.position.set(O.x + 6, O.y - 8, 12); sun.target.position.copy(O); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = sun.shadow.camera.bottom = -10; sun.shadow.camera.right = sun.shadow.camera.top = 10; scene.add(sun); scene.add(sun.target);
  const fill = new THREE.HemisphereLight(hex('#c8dcff'), hex('#6a5a4a'), 0.0); scene.add(fill);
  LM.sets.roof = { O };
});
// pawn shop front for the town street (placed by the scene at a world point/yaw): brick front, a barred window with a warm lamp, a neon PAWN sign, a back door
LM.pawn = (pos, yaw) => grab('pawn', () => {
  const G = new THREE.Group(); G.position.copy(pos); G.rotation.z = yaw; scene.add(G);
  const brick = toon('#7a3a2a', '#2a0e08', { rim: '#ffb08a', rimAmt: 0.4 }), dark = toon('#1a1418', '#050405', { rimAmt: 0.2 });
  const fr = M(new THREE.BoxGeometry(0.4, 6, 4.2), brick, 0.008); fr.position.set(0, 0, 2.1); G.add(fr);
  const winM = new THREE.MeshBasicMaterial({ color: hex('#ffb060') }); const wnd = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), winM); wnd.position.set(-0.21, -1.2, 1.5); wnd.rotation.y = -Math.PI / 2; G.add(wnd);
  for (let k = -1; k <= 1; k += 0.25) { const bar = M(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), dark, 0.002); bar.rotation.x = Math.PI / 2; bar.position.set(-0.24, -1.2 + k * 1.1, 1.5); G.add(bar); }
  const neonC = texCanvas(512, 160, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '900 120px "PB Big", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff3a9a'; c.shadowBlur = 30; c.fillStyle = '#ff7ac0'; c.fillText('PAWN', w / 2, h / 2 + 6); });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.7), new THREE.MeshBasicMaterial({ map: neonC, transparent: true, toneMapped: false, depthWrite: false })); neon.position.set(-0.25, -1.2, 2.9); neon.rotation.y = -Math.PI / 2; G.add(neon);
  const door = M(new THREE.BoxGeometry(0.06, 0.95, 2.05), toon('#3a3040', '#0c0810', { rim: '#ff9ad0', rimAmt: 0.5 }), 0.005); door.position.set(-0.22, 1.5, 1.03); G.add(door);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#ffe0a0') })); lamp.position.set(-0.35, 1.5, 2.3); G.add(lamp);
  const nL = new THREE.PointLight(hex('#ff5aa8'), 12, 7, 1.5); nL.position.set(-1.2, -1.2, 2.8); G.add(nL); const dL = new THREE.PointLight(hex('#ffc880'), 6, 4, 1.6); dL.position.set(-0.8, 1.5, 2.2); G.add(dL);
  LM.sets.pawn = { G, door: () => G.localToWorld(V3(-0.6, 1.5, 0)), window: () => G.localToWorld(V3(-0.3, -1.2, 1.5)), doorMesh: door, neon };
});
// ---------------------------------------------------------------- 2D helpers
const snapCv = document.createElement('canvas'); snapCv.width = W; snapCv.height = H; function snapC() { snapCv.getContext('2d').drawImage(cv, 0, 0); return snapCv; }
function shakeAt(t, t0, amp) { const k = t - t0; if (k < 0 || k > 0.35) return; const a = amp * Math.exp(-k * 12), s = snapC(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(s, Math.sin(k * 120) * a, Math.cos(k * 97) * a * 0.7); }
function drainColour(u, keepRed = true) { if (u <= 0) return; const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0; let h = 0;
    if (mx !== mn) { if (mx === r) h = ((gg - b) / (mx - mn) + 6) % 6; else if (mx === gg) h = (b - r) / (mx - mn) + 2; else h = (r - gg) / (mx - mn) + 4; } h *= 60;
    const keep = keepRed && sat > 0.45 && mx > 90 && ((h < 15 || h > 340) && mx > 150 || (h > 255 && h < 295)) ? 1 : 0, l = 0.3 * r + 0.59 * gg + 0.11 * b, k = u * (1 - keep);
    d[i] = lerp(r, l * 0.92, k); d[i + 1] = lerp(gg, l * 0.92, k); d[i + 2] = lerp(b, l * 1.0, k); }
  g.putImageData(id, 0, 0); }
// the sad purple grade of the genre (cold, desaturated, purple shadows)
function sadGrade(a = 1) { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'saturation'; g.globalAlpha = 0.55 * a; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.6 * a; g.fillStyle = '#4a2a7a'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.25 * a; g.fillStyle = '#5a4a8a'; g.fillRect(0, 0, W, H); g.restore(); }
function baseGrade(seed, o = {}) {
  bg2.filter = 'brightness(0.75) contrast(2.2) blur(10px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = o.bloom ?? 0.35; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  if (o.tint) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = o.tint; g.fillRect(0, 0, W, H); g.restore(); }
  g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(8,4,16,${o.vig ?? 0.5})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
// a caption bar card at the top (counters, captions)
function caption(text, t, t0, t1, o = {}) { if (t < t0 || t > t1) return; const a = Math.min(1, (t - t0) / 0.15, (t1 - t) / 0.2); g.save(); g.globalAlpha = a; g.font = `800 ${o.size || 54}px "PB Mono", monospace`; const tw = g.measureText(text).width + 60, x = o.x ?? W / 2, y = o.y ?? 110;
  g.fillStyle = 'rgba(10,6,20,0.78)'; g.beginPath(); g.roundRect(x - tw / 2, y - 46, tw, 92, 20); g.fill(); g.strokeStyle = o.col || '#b98aff'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y + 3); g.restore(); }
// ---------------------------------------------------------------- shots
const SHOTS = [];
const shot = (t0, t1, id, fn) => SHOTS.push({ t0, t1, id, fn });
let curT = 0;
LM.resetFrame = () => { };
function runQA(fps = 5) { const list = []; QA_RUN = true; for (const S of SHOTS) { renderFrame(S.t0 + 0.02); for (const ch of CASTL) if (ch.all && ch.all.some(m => m.visible)) list.push([ch, S.t0 + 0.02, S.t1 - 0.02]); }
  const r = CK.qa(list, 0, 0, t => renderFrame(t), fps);
  // Kirito (engine rig): STILL check per shot where he is visible
  const kOut = []; for (const S of SHOTS) { renderFrame(S.t0 + 0.02); if (!(KC.o.body ? KC.o.body.visible : Object.values(KC.o).some(m => m && m.isObject3D && m.visible))) continue;
    let anc = null, at = 0, flagged = false; for (let f = Math.ceil(S.t0 * fps); f < Math.floor(S.t1 * fps) && !flagged; f++) { const t = f / fps; renderFrame(t); const J = rig('K', t), P = [J.hc.clone().add(ap(J.Mh, 0.25, 0, 0)), J.wrL || J.hc, J.wrR || J.hc].map(v => v.clone());
      if (!anc || P.some((v, i) => v.distanceTo(anc[i]) > 0.015)) { anc = P; at = t; } else if (t - at > 1.5) { kOut.push(`STILL K t=${at.toFixed(2)}..${t.toFixed(2)}`); flagged = true; } } }
  if (kOut.length) console.log('QA K:\n' + kOut.join('\n')); QA_RUN = false; return r.concat(kOut); }
function renderFrame(t) {
  if (t === -77) { runQA(); return; }
  t = clamp(t, 0, DUR - 1e-4); curT = t; cache.clear(); for (const c of CASTL) c._c.clear(); PHONE.visible = false; hideNums(); LM.resetFrame(t);
  const S = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1]; S.fn(t - S.t0, t, S);
}
