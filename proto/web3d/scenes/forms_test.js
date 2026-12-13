// forms_test (2026-12-12): new stickman BODY FORMS, side by side with Kirito as he is now (left, for scale).
// Every variant wears the same palette (black body, purple hoodie, dark joggers, white gloves and sneakers) so only the form differs.
// Nothing here changes Kirito or any film: it is a test lineup for the user to pick from.
// Stills: t=0 lineup front 3/4, t=1 left half, t=2 right half, t=3 action pose wide, t=4 side view, t=5 action left half, t=6 action right half
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#1a1426'); scene.fog = new THREE.FogExp2(hex('#1e1830'), 0.025);
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}
K_FACE = [[[0, 'calm']], [1.2, 3.4, 5.1], []];

// ---------------------------------------------------------------- stage: a painted studio floor, a soft backdrop, warm key + cool rim
function buildStage() {
  const fl = texCanvas(1024, 1024, (c, w, h) => { const r = rng(7); c.fillStyle = '#4a4058'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,14,30' : '120,108,140'},${0.04 + r() * 0.06})`; c.fillRect(r() * w, r() * h, 2 + r() * 30, 1 + r() * 3); }
    c.strokeStyle = 'rgba(20,14,30,.35)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); }
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90; const gg = c.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, 'rgba(10,6,16,.25)'); gg.addColorStop(1, 'rgba(10,6,16,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
    });
  fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 3);
  plane(30, 30, tmat(fl, '#2a2236', { mid: '#3e344c' }), V3(0, 0, 0), V3(0, 0, 1));
  const bd = texCanvas(1024, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#2a2040'); gg.addColorStop(1, '#5a4a74'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    const r = rng(9); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,240,220,${0.02 + r() * 0.04})`; c.fillRect(r() * w, 0, 4 + r() * 20, h); } });
  plane(34, 12, tmat(bd, '#2a2040', { mid: '#40345a' }), V3(0, 3.5, 6), V3(0, -1, 0));
}
function lighting() {
  const key = new THREE.SpotLight(hex('#ffdcb0'), 160, 60, 0.9, 0.6, 1.2); key.position.set(-5, -12, 10); key.target.position.set(0, 0, 1); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -0.0004;
  const rim = new THREE.SpotLight(hex('#9ab8ff'), 45, 30, 0.7, 0.5, 1.2); rim.position.set(5, 4, 5); rim.target.position.set(0, 0, 1); scene.add(rim, rim.target);
  const fill = new THREE.DirectionalLight(hex('#8a78a8'), 0.8); fill.position.set(3, -6, 2); scene.add(fill);
}
function grade(seed) {
  bg2.filter = 'brightness(0.6) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.3; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, H * 1.15); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.04; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}

// ---------------------------------------------------------------- shared palette (Kirito's colours on every variant)
const G2 = a => Array.isArray(a) ? geo(a[0], a[1]) : a;
const HOOD = () => CK.MATS.fHood || (CK.MATS.fHood = toon('#7c52dc', '#341a78', { rim: '#e2d0ff', rimAmt: 0.7, mid: '#5634aa' }));
const JOG = () => CK.MATS.fJog || (CK.MATS.fJog = toon('#2e3048', '#121322', { rim: '#a8b0e0', rimAmt: 0.5, mid: '#20223a' }));
const SNK = () => CK.MATS.fSnk || (CK.MATS.fSnk = toon('#f6f3fa', '#a49cc0', { rim: '#ffffff', rimAmt: 0.3 }));
const GLV = () => CK.MATS.fGlv || (CK.MATS.fGlv = toon('#f4f0f8', '#9a92b8', { rim: '#fff4e0', rimAmt: 0.3 }));
// swap a body part's geometry (its ink hull shares it)
function reshape(m, gg) { m.geometry = gg; for (const c of m.children) if (c.material && c.material.uniforms && c.material.uniforms.ink) c.geometry = gg; }
const base = { s: 1, skin: CK.SKIN, top: HOOD, pant: JOG, shoe: SNK, handMat: GLV, face0: 'normal, level, smile' };
const hoodString = (ch, k, z = 0.36, y = 0.05) => { for (const sd of [-1, 1]) CK.attach(ch, 'chest', k.E3(0.006, 0.009, 0.07, CK.MATS.fGlv || GLV(), 0.002), [0.118 * k.wk, sd * y * k.wk, z]); };

const FORMS = {
  // 1. pure stick: hair-thin limbs and a narrow pencil torso, a big round head; reads like a drawn stick figure
  stick: Object.assign({}, base, { D: { headR: 0.25, torso: 0.46, rA: 0.022, rL: 0.026, wk: 0.5, shW: 0.12, hipW: 0.06 }, handK: 0.8,
    build(ch, k) { hoodString(ch, k, 0.34, 0.035); } }),
  // 2. bean: one soft capsule from chest to hips (no waist), short limbs, medium head; cute and readable
  bean: Object.assign({}, base, { D: { headR: 0.24, torso: 0.44, ua: 0.24, fa: 0.23, th: 0.33, sh: 0.33, rA: 0.045, rL: 0.05, wk: 1.0, shW: 0.15, hipW: 0.08 },
    build(ch, k) { const T = k.D.torso; reshape(ch.o.chest, G2(ellipGeo(0.15, 0.19, T * 0.66, 28, 18, (x, y, z) => { const u = (z + T * 0.66) / (T * 1.32); const f = 1.0 + 0.08 * Math.sin(u * Math.PI) - 0.1 * u * u; return [x * f, y * f, z]; }, [0, 0, T * 0.4])));
      ch.o.pelvis.visible = false; ch.o.pelvis.userData.keepHidden = true; hoodString(ch, k, 0.38); } }),
  // 3. chibi: a huge head on a small body with stubby limbs (expressive faces, comedy)
  chibi: Object.assign({}, base, { s: 0.82, D: { headR: 0.36, torso: 0.36, neck: 0.03, ua: 0.2, fa: 0.19, th: 0.28, sh: 0.27, rA: 0.05, rL: 0.058, wk: 1.0, shW: 0.13, hipW: 0.075, ank: 0.07 }, handK: 1.15,
    build(ch, k) { hoodString(ch, k, 0.28, 0.04); } }),
  // 4. rubber hose: long even noodle limbs with no taper, big gloves and big shoes (classic cartoon bounce)
  hose: Object.assign({}, base, { D: { headR: 0.23, torso: 0.46, ua: 0.33, fa: 0.33, th: 0.42, sh: 0.42, rA: 0.042, rL: 0.046, wk: 0.85, shW: 0.13, hipW: 0.07 }, handK: 1.5,
    build(ch, k) { for (const sd of ['L', 'R']) { ch.o['ft' + sd].scale.set(1.35, 1.35, 1.25); ch.o['so' + sd].scale.set(1.35, 1.35, 1); }
      hoodString(ch, k, 0.34, 0.04); } }),
  // 5. hero V: broad shoulders tapering to a narrow waist, a smaller head; action-saga silhouette, still no muscles drawn
  hero: Object.assign({}, base, { s: 1.06, D: { headR: 0.19, torso: 0.52, rA: 0.05, rL: 0.058, wk: 1.12, shW: 0.2, hipW: 0.08 }, handK: 1.05,
    build(ch, k) { const T = k.D.torso; reshape(ch.o.chest, G2(ellipGeo(0.13 * k.wk, 0.2 * k.wk, T * 0.54, 28, 18, (x, y, z) => { const u = (z + T * 0.54) / (T * 1.08); return [x * (0.78 + 0.3 * u), y * (0.5 + 0.62 * Math.pow(u, 1.3)), z]; }, [0, 0, T * 0.5])));
      ch.o.pelvis.scale.set(0.85, 0.72, 1); hoodString(ch, k, 0.4, 0.05); } }),
  // 6. lanky: tall, long legs and arms, a small head, thin but not stick-thin (awkward, comic timing)
  lanky: Object.assign({}, base, { s: 1.12, D: { headR: 0.17, torso: 0.54, neck: 0.1, ua: 0.33, fa: 0.32, th: 0.5, sh: 0.5, rA: 0.034, rL: 0.04, wk: 0.78, shW: 0.14, hipW: 0.07 },
    build(ch, k) { hoodString(ch, k, 0.42, 0.04); } }),
  // 7. geometric: a triangle torso (wide shoulders to a point), straight even limbs; graphic, poster-like
  geo: Object.assign({}, base, { D: { headR: 0.22, torso: 0.5, rA: 0.036, rL: 0.042, wk: 1.0, shW: 0.19, hipW: 0.07 },
    build(ch, k) { const T = k.D.torso; reshape(ch.o.chest, G2(ellipGeo(0.09, 0.22, T * 0.54, 4, 12, (x, y, z) => { const u = (z + T * 0.54) / (T * 1.08); return [x, y * (0.18 + 0.95 * u), z]; }, [0, 0, T * 0.5])));
      ch.o.chest.material = ch.o.chest.material; ch.o.pelvis.scale.set(0.7, 0.6, 0.9); hoodString(ch, k, 0.38, 0.06); } }),
};
// Kirito's details on every variant: the hood lying on the back, the yellow star pin on the chest
const STAR = () => CK.MATS.fStar || (CK.MATS.fStar = toon('#ffd23f', '#c08a10', { rim: '#ffffff', rimAmt: 0.5 }));
function starGeo(r) { const vs = [V3(0, 0, 0)], fs = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r * 0.45 : r; vs.push(V3(0, Math.cos(a) * rr, Math.sin(a) * rr)); }
  for (let i = 0; i < 10; i++) fs.push([0, 1 + i, 1 + (i + 1) % 10]); for (let i = 0; i < 10; i++) fs.push([0, 1 + (i + 1) % 10, 1 + i]); return geo(vs, fs); }
for (const k in FORMS) { const b = FORMS[k].build;
  FORMS[k].build = (ch, kk) => { b(ch, kk); const w = kk.wk, T = kk.D.torso;
    CK.attach(ch, 'neck', kk.E3(0.075 * Math.max(w, 0.7), 0.14 * Math.max(w, 0.6), 0.07, HOOD(), kk.ol * 0.8), [-0.07 * Math.max(w, 0.7), 0, -0.03], Ry(-0.5));   // hood down on the back
    CK.attach(ch, 'chest', M(starGeo(0.028), STAR(), 0.003), [0.13 * Math.max(w, 0.55) + 0.004, -0.07 * Math.max(w, 0.5), T * 0.72]); };
  CK.CAST['form_' + k] = FORMS[k]; }

// ---------------------------------------------------------------- lineup (y = 0, facing the camera at -y), Kirito first
const FACE_CAM = -Math.PI / 2 + 0.25;
const NAMES = [['K', 'Кирито сейчас'], ['stick', '1 палочка'], ['bean', '2 боб'], ['chibi', '3 чиби'], ['hose', '4 шланг'], ['hero', '5 герой V'], ['lanky', '6 длинный'], ['geo', '7 геометрия']];
const XS = NAMES.map((_, i) => -5.6 + i * 1.6);
const IDLE = { twist: 0, lean: 0.02, hz: 0.8, hp: 0, LF: [0.02, 0.12], RF: [-0.02, -0.12], LH: [0.02, 0.26, 0.42], RH: [0.02, -0.26, 0.42], idle: 1, poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] };
const ACT = { twist: -0.25, lean: 0.12, hz: 0.74, hp: 0.05, LF: [0.28, 0.16], RF: [-0.24, -0.14], LH: [0.12, 0.34, 1.78], RH: [0.42, -0.16, 1.12], idle: 1, poleL: [-0.3, 1, -0.2], poleR: [-0.6, -0.4, -1] };
HOME.K = [V3(XS[0], 0, 0), FACE_CAM];
KEYS = { K: [[0, P(IDLE)], [2.95, P(IDLE)], [3.0, P(ACT)], [3.95, P(ACT)], [4.0, P(IDLE)], [4.95, P(IDLE)], [5.0, P(ACT)]] };
const PEOPLE = [];
NAMES.forEach(([k], i) => { if (k === 'K') return;
  // pose from the form's own proportions: straight knees, arms hanging their full length, the action pose reaching up and forward
  const D = Object.assign({ torso: 0.5, ua: 0.29, fa: 0.28, th: 0.4, sh: 0.4, ank: 0.075, shW: 0.15 }, FORMS[k].D), arm = D.ua + D.fa, hz = (D.th + D.sh) * 0.96 + 0.125, shZ = hz + D.torso - 0.06;
  const hl = (zAbs, h) => zAbs - h + 0.8;
  const idle = CK.P0({ hz, LH: [0.04, D.shW + 0.05, hl(shZ - arm * 0.93, hz)], RH: [0.04, -D.shW - 0.05, hl(shZ - arm * 0.93, hz)] }),
        hzA = hz - 0.06, shA = shZ - 0.06,
        act = CK.P0(Object.assign({}, ACT, { hz: hzA, LH: [0.1, D.shW + 0.12, hl(shA + arm * 0.9, hzA)], RH: [arm * 0.85, -D.shW + 0.05, hl(shA - 0.04, hzA)] }));
  PEOPLE.push(CK.person('form_' + k, { home: [V3(XS[i], 0, 0), FACE_CAM], keys: [[0, idle], [2.95, idle], [3.0, act], [3.95, act], [4.0, idle], [4.95, idle], [5.0, act]],
    face: [[[0, 'normal, level, smile'], [2.95, 'normal, level, smile'], [3.0, 'normal, frown, dash']], [1.5 + i * 0.13, 4 + i * 0.2], []] })); });
let KC;
const SHOTS = [
  [V3(0, -12.5, 1.9), V3(0, 0, 1.0), 33],         // 0 lineup front 3/4
  [V3(-3.2, -6.4, 1.3), V3(-3.2, 0, 0.95), 34],     // 1 left half: K, 1, 2, 3
  [V3(3.2, -6.4, 1.3), V3(3.2, 0, 0.95), 34],       // 2 right half: 4, 5, 6, 7
  [V3(0, -12.5, 1.9), V3(0, 0, 1.1), 33],         // 3 action pose wide
  [V3(-15, 6, 1.6), V3(0, 0, 1.0), 30],            // 4 side view down the line
  [V3(-3.2, -6.4, 1.3), V3(-3.2, 0, 1.05), 34],     // 5 action left half
  [V3(3.2, -6.4, 1.3), V3(3.2, 0, 1.05), 34],       // 6 action right half
];
function labels(shot) {
  if (shot === 4) return; g.save(); g.font = '700 26px sans-serif'; g.textAlign = 'center';
  NAMES.forEach(([, n], i) => { const p = V3(XS[i], -0.6, -0.05).project(cam); const x = (p.x * 0.5 + 0.5) * W, y = (-p.y * 0.5 + 0.5) * H + 40; if (x < -100 || x > W + 100) return;
    const tw = g.measureText(n).width; g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(x - tw / 2 - 10, y - 30, tw + 20, 42); g.fillStyle = '#fff'; g.fillText(n, x, y); });
  g.restore();
}
function renderFrame(t) {
  cache.clear(); const shot = clamp(Math.floor(t), 0, SHOTS.length - 1);
  poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false;
  for (const c of PEOPLE) { CK.pose(c, t); if (c.o.pelvis.userData.keepHidden) c.o.pelvis.visible = false; }
  look(...SHOTS[shot]);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(shot + 1); labels(shot);
}
buildStage(); lighting(); KC = makeChar('K');
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = 7; window.READY = true;
