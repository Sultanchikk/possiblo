// bx-cast: the film's cast in one lineup with Kirito for scale (sizes from shots/BIBLE.md), plus face and hand close-ups.
// Stills: t=0 lineup wide, t=1 left half, t=2 right half, t=3.. close-ups (see SHOTS).
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#120c0a'); scene.fog = new THREE.FogExp2(hex('#1a120e'), 0.03);
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}   // no head band in absorb_touch (user, 2026-12-11; core flag reaches main with the lead's push)
K_FACE = [[[0, 'calm']], [1.2, 3.4], []];


// ---------------------------------------------------------------- a plain stage: worn plank floor, brick back wall, warm key + cool rim
function buildStage() {
  const planks = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3); for (let i = 0; i < 16; i++) { const y = i * h / 16; c.fillStyle = `hsl(25,${30 + r() * 12}%,${30 + r() * 12}%)`; c.fillRect(0, y, w, h / 16);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(30,15,5,${0.1 + r() * 0.2})`; c.lineWidth = 1; c.beginPath(); const yy = y + r() * h / 16; c.moveTo(0, yy); c.bezierCurveTo(w * 0.3, yy + (r() - 0.5) * 8, w * 0.6, yy + (r() - 0.5) * 8, w, yy + (r() - 0.5) * 6); c.stroke(); }
      c.fillStyle = 'rgba(10,5,0,.7)'; c.fillRect(0, y, w, 3); const bx = r() * w; c.fillRect(bx, y, 3, h / 16); c.fillStyle = 'rgba(20,20,20,.9)'; for (const nx of [bx - 12, bx + 12]) { c.beginPath(); c.arc(nx, y + 10, 3, 0, 7); c.fill(); c.beginPath(); c.arc(nx, y + h / 16 - 10, 3, 0, 7); c.fill(); } }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 70; const gg = c.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, 'rgba(10,5,0,.3)'); gg.addColorStop(1, 'rgba(10,5,0,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping; planks.repeat.set(4, 4);
  const fl = plane(24, 24, tmat(planks, '#3a2418', { mid: '#6a4a34' }), V3(0, 0, 0), V3(0, 0, 1));
  const brick = texCanvas(1024, 512, (c, w, h) => { const r = rng(5); c.fillStyle = '#3a2a24'; c.fillRect(0, 0, w, h); for (let row = 0; row < 16; row++) for (let k = -1; k < 17; k++) { const x = k * 64 + (row % 2) * 32, y = row * 32;
      c.fillStyle = `hsl(${12 + r() * 14},${28 + r() * 18}%,${36 + r() * 14}%)`; c.fillRect(x + 2, y + 2, 60, 28); c.fillStyle = `rgba(0,0,0,${r() * 0.25})`; c.fillRect(x + 2, y + 2 + r() * 20, 60, 6); }
    for (let i = 0; i < 20; i++) { const x = r() * w, y = r() * h; const gg = c.createRadialGradient(x, y, 0, x, y, 40 + r() * 90); gg.addColorStop(0, 'rgba(10,6,4,.45)'); gg.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(4, 2);
  plane(30, 10, tmat(brick, '#2a1a14', { mid: '#4a3428' }), V3(0, 3.2, 5), V3(0, -1, 0));
}
function lighting() {
  const key = new THREE.SpotLight(hex('#ffd2a0'), 60, 40, 0.55, 0.5, 1.2); key.position.set(-4, -7, 7); key.target.position.set(0, 0, 1); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
  const rim = new THREE.SpotLight(hex('#9ab8ff'), 40, 30, 0.6, 0.5, 1.2); rim.position.set(5, 3, 5); rim.target.position.set(0, 0, 1); scene.add(rim, rim.target);
  const fill = new THREE.DirectionalLight(hex('#6a5070'), 0.35); fill.position.set(3, -6, 2); scene.add(fill);
}
function grade(seed) {
  bg2.filter = 'brightness(0.6) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.45; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}

// ---------------------------------------------------------------- the lineup, left to right (y = 0 row, facing the camera at -y)
const FACE_CAM = -Math.PI / 2 + 0.25;
const LINE = [['lilia3', -5.2], ['lilia14', -4.3], ['lilia14_rain', -3.4], ['K', -2.4], ['bram', -1.4], ['vey', 0.05], ['vey_human', 1.55], ['mother', 2.45], ['father', 3.35], ['child', 4.15], ['priest', 4.95], ['plumber', 5.85], ['doctor', 6.75], ['vey_mother', 7.6]];
HOME.K = [V3(-2.4, 0, 0), FACE_CAM];
KEYS = { K: [[0, P({ twist: 0, lean: 0.02, hz: 0.8, hp: 0, LF: [0.02, 0.12], RF: [-0.02, -0.12], LH: [0.02, 0.26, 0.42], RH: [0.02, -0.26, 0.42], idle: 1, poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] })]] };
const CAST = [];
const KFACE = { lilia3: 'happy, level, smile', lilia14: 'normal, raised, smile', lilia14_rain: 'normal, frown, dash', bram: 'normal, level, grim', vey: 'normal, sad, dash', vey_human: 'normal, sad, dash', mother: 'normal, level, smile',
  father: 'normal, level, smile', child: 'happy, raised, o', priest: 'normal, level, dash', plumber: 'normal, raised, dash', doctor: 'normal, level, dash', vey_mother: 'closed, sad, frown' };
for (const [kind, x] of LINE) if (kind !== 'K') {
  const base = kind === 'bram' ? CK.P0({ lean: 0.12, hp: -0.12, hz: 0.77, LH: [0.06, 0.26, 0.44], RH: [0.06, -0.26, 0.44] }) : CK.P0();
  CAST.push(CK.person(kind, { home: [V3(x, 0, 0), FACE_CAM], keys: [[0, base]], face: [[[0, KFACE[kind]]], [1.5 + x * 0.1, 4 + x * 0.2], []] }));
}
// lip-sync test: Lilia (14) says her first line in the face close-up (shot 3 starts at t=3)
{ const L = CAST.find(c => c.kind === 'lilia14'); const js = await (await fetch('/scenes/data/lips_lilia_test.json')).json(); L.lips = [{ t0: 3.0, fps: js.fps, mouth: js.mouth }]; }
let KC;
const SHOTS = [
  [V3(0.9, -13.5, 2.2), V3(0.9, 0, 1.35), 30],      // 0 lineup wide
  [V3(-3.0, -6.2, 1.5), V3(-3.0, 0, 1.1), 32],      // 1 left half
  [V3(4.6, -6.6, 1.6), V3(4.6, 0, 1.2), 30],        // 2 right half
  [V3(-4.05, -1.6, 1.45), V3(-4.15, 0, 1.38), 40],  // 3 Lilia 14 face
  [V3(-1.1, -1.7, 1.45), V3(-1.35, 0, 1.32), 40],   // 4 Bram face
  [V3(0.45, -3.2, 2.9), V3(0.1, 0, 2.75), 42],      // 5 Vey face
  [V3(-5.0, -1.4, 0.95), V3(-5.15, 0, 0.88), 40],   // 6 Lilia 3 face
  [V3(-0.55, -0.95, 1.3), V3(-1.4, 0, 1.25), 40],    // 7 Bram head, three-quarter from his left
  [V3(-3.85, 1.4, 1.45), V3(-4.3, 0, 1.25), 36],     // 8 Lilia 14 ponytail, three-quarter back
];
function renderFrame(t) {
  cache.clear(); const shot = clamp(Math.floor(t), 0, SHOTS.length - 1);
  poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false;
  for (const c of CAST) CK.pose(c, t);
  look(...SHOTS[shot]);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(shot + 1);
}
buildStage(); lighting(); KC = makeChar('K');
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = 12; window.READY = true;
