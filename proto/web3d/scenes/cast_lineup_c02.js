// Line-up of the whole c02 Earth cast next to Kirito (silhouette, height and colour check). t = 0 front, 1 three-quarter, 2 profile, 3 back, 4 grey.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/director.js
//#include characters/broker.js
//#include characters/supervisor.js
//#include characters/pharmacist.js
//#include characters/old_woman.js
//#include characters/officer.js
//#include characters/swat.js
//#include characters/helix_security.js
//#include characters/commuter.js
//#include characters/father_kid.js
//#include characters/anchor.js
//#include characters/scientist.js
const wS = 1920, hS = 1080; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1;
const fin = compose417(wS, hS);
scene.background = hex('#8d97a8'); scene.fog = new THREE.FogExp2('#9aa4b6', .02);
const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), cel417('#c3cad6', '#7d879e')); fl.receiveShadow = true; fl.layers.enable(1); scene.add(fl);
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x5a5a6e, .75));
const key = new THREE.DirectionalLight(0xf3f6ff, 1.55); key.position.set(3, -5, 6); key.castShadow = true; key.shadow.mapSize.set(4096, 2048); Object.assign(key.shadow.camera, { left: -10, right: 10, top: 5, bottom: -5 }); scene.add(key);
const rim = new THREE.DirectionalLight(0xcfe0ff, .9); rim.position.set(-4, 5, 3); scene.add(rim);
const CAST = [kirito417('K', 'office', () => 'idle'), kirito417('K2', 'hoodie', () => 'idle'), kirito417('K3', 'office_slept', () => 'idle'), director417('D'), broker417('B'), supervisor417('S'), pharmacist417('F'), oldWoman417('W'),
  officer417('O'), swat417('SW0', 0), swat417('SW1', 1), helixSecurity417('H0', 0), helixSecurity417('H1', 1), commuter417('C0', 0), commuter417('C1', 1), commuter417('C2', 2), commuter417('C3', 3), commuter417('C5', 5),
  father417('FA'), kid417('KD'), anchor417('AN'), scientist417('SC')];
const N = CAST.length, rest = P({ hz: .9, lean: .02, twist: 0, hp: 0, LF: [.06, .11], RF: [-.06, -.11], LH: [.05, .24, .70], RH: [.05, -.24, .70], cL: .3, cR: .3 });
CAST.forEach((c, i) => { const x = (i - (N - 1) / 2) * .78; KEYS[c.who] = [[0, rest]]; const s = c.s || 1; HOME[c.who] = [V3(x / s, 0, 0), -Math.PI / 2]; c.faceAt = () => ({ open: 1, look: {} }); });
window.renderFrame = t => {
  cache.clear();
  const yw = [0, -Math.PI / 4, -Math.PI / 2, -Math.PI, 0][Math.floor(t)] || 0;
  for (const c of CAST) { HOME[c.who][1] = -Math.PI / 2 + yw; poseChar(c, t); }
  look(V3(0, -15.5, 1.3), V3(0, 0, .85), 34);
  fin(t, 0);
  if (t >= 4) { const d = g.getImageData(0, 0, wS, hS); for (let i = 0; i < d.data.length; i += 4) { const y = .3 * d.data[i] + .59 * d.data[i + 1] + .11 * d.data[i + 2]; d.data[i] = d.data[i + 1] = d.data[i + 2] = y; } g.putImageData(d, 0, 0); }
};
window.DUR = 5; window.READY = true;
