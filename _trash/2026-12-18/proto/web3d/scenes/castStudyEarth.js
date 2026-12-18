// scenes/castStudyEarth.js: the paired cast study (proto/web3d/STUDIO417.md) for the Earth cast of tartarus.
// Include from scenes/cast_<id>.js after defining globalThis.STUDY = { id, make(): person, intent, recoil, sign(t): pose overrides, outfit }.
// Kirito (office outfit) and the candidate stand on one ground plane, equal camera distance, identical light.
// 0/1/2/3 s: front, three-quarter, profile, back (both turn); 4/5/6: neutral, intent, recoil close-ups (FaceActing417 parameters);
// 7-9: walk, stop, turn. globalThis.PROD_LIGHT = true repeats it in a night-office production light.
const ST = globalThis.STUDY;
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1;
const finishS = compose417(wS, hS);
scene.background = hex(globalThis.PROD_LIGHT ? '#1a2030' : '#8d97a8'); scene.fog = new THREE.FogExp2(globalThis.PROD_LIGHT ? '#1a2030' : '#9aa4b6', .025);
const floorT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,50,70,.25)'; c.lineWidth = 3; for (let i = 0; i <= w; i += 64) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } });
floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(10, 10);
const floorS = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), cel417('#c3cad6', '#7d879e', null, 0, floorT)); floorS.receiveShadow = true; floorS.layers.enable(1); scene.add(floorS);
const wallS = new THREE.Mesh(new THREE.PlaneGeometry(40, 12), cel417('#b4bccb', '#6e7891')); wallS.position.set(0, 6, 6); wallS.rotation.x = Math.PI / 2; wallS.layers.enable(1); scene.add(wallS);
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x5a5a6e, globalThis.PROD_LIGHT ? .25 : .75));
const keyS = new THREE.DirectionalLight(globalThis.PROD_LIGHT ? 0xffe2b8 : 0xf3f6ff, globalThis.PROD_LIGHT ? 1.2 : 1.55); keyS.position.set(3, -5, 6); keyS.castShadow = true;
keyS.shadow.mapSize.set(2048, 2048); keyS.shadow.camera.left = -4; keyS.shadow.camera.right = 4; keyS.shadow.camera.top = 4; keyS.shadow.camera.bottom = -4; scene.add(keyS);
const rimS = new THREE.DirectionalLight(globalThis.PROD_LIGHT ? 0x6aa8ff : 0xcfe0ff, .9); rimS.position.set(-4, 5, 3); scene.add(rimS);
if (globalThis.PROD_LIGHT) { const lamp = new THREE.PointLight(0xffc27a, 8, 6, 1.6); lamp.position.set(.6, -1.2, 1.7); scene.add(lamp); }

const KS = kirito417('K', 'office', () => 'idle'), CS = ST.make();
const who = CS.who, S = CS.s;
const at = (x, extra = {}) => P(Object.assign({ hz: .9, lean: .02, twist: 0, hp: 0, hx: x, LF: [x + .06, .11], RF: [x - .06, -.11], LH: [.05, .24, .70], RH: [.05, -.24, .70], idle: 1, stepH: .08, cL: .3, cR: .3 }, ST.rest || {}, extra));
function walkKeys(K, t0, x0, n, L, T, base = {}) {
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, x = x0 + (i + .5) * L;
    K.push([t0 + (i + 1) * T, at(x, Object.assign({ LF: [x0 + (i + (s > 0 ? 1 : 0)) * L + (s > 0 ? 0 : 0), .1], RF: [x0 + (i + (s < 0 ? 1 : 0)) * L, -.1], hz: .925, lean: .05, twist: -s * .12, roll: s * .02,
      LH: [.05 - s * .16, .23, .71], RH: [.05 + s * .16, -.23, .71] }, base)), 'io']); }
  return t0 + n * T;
}
const turn = yaw => [[0, 0], [.85, 0], [1, yaw]];
// both stand facing the camera (camera at -Y looking +Y): yaw -PI/2 faces -Y
function studyKeys(rest, sign) {
  const K = [[0, rest], [3.95, rest], [4.4, add(rest, sign.intent || {}), 'out'], [5.4, add(rest, sign.intent || {})], [5.55, add(rest, sign.recoil || {}), 'snap'], [6.6, add(rest, sign.recoil || {})], [6.95, rest]];
  const end = walkKeys(K, 7.0, 0, 4, .46, .34, ST.walkBase || {});
  K.push([end + .3, at(4 * .46, { hz: .9 })], [9.3, at(4 * .46, { hyw: .6, hp: -.05 })], [9.6, at(4 * .46, { hyw: .5, twist: .25 })]);
  return K;
}
HOME.K = [V3(-.75, 0, 0), -Math.PI / 2]; EK.home(CS, V3(.75, 0, 0), -Math.PI / 2);
KEYS.K = studyKeys(at(0), { intent: { hp: -.08, LH: [.2, .2, 1.0] }, recoil: { lean: -.1, hp: .12 } });
KEYS[who] = studyKeys(at(0), ST.sign || {});
const FA = new FaceActing417({ fps: 30, shots: [] }, who, { keys: [{ t: 0, face: ST.neutral || 'normal, level, dash' }, { t: 4.4, face: ST.intent || 'happy, level, smirk' }, { t: 5.55, face: ST.recoil || 'wide, raised, o' }, { t: 6.95, face: ST.neutral || 'normal, level, dash' }] });
CS.faceAt = t => FA.sample(t);
function yawAt(t) { return t < 4 ? [0, -Math.PI / 4, -Math.PI / 2, -Math.PI][Math.floor(t)] : 0; }
window.renderFrame = t => {
  cache.clear();
  const yw = yawAt(t), walking = t >= 7;
  HOME.K[1] = -Math.PI / 2 + yw + (walking ? Math.PI / 2 : 0); HOME[who][1] = -Math.PI / 2 + yw + (walking ? Math.PI / 2 : 0);
  HOME.K[0].set(walking ? -3.0 : -.75, 0, 0); HOME[who][0].set((walking ? -.4 : .75) / S, 0, 0);
  const JK = poseChar(KS, t), JC = poseChar(CS, t);
  if (ST.pose) ST.pose(CS, t, JC);
  if (t < 4) look(V3(0, -6.2, 1.15), V3(0, 0, .95), 30);
  else if (t < 7) { const hc = JC.hc.clone().multiplyScalar(S); look(hc.clone().add(V3(.55, -1.2, .02)), hc.clone().add(V3(0, 0, -.1)), 42); }
  else look(V3(-.5, -7.5, 1.2), V3(-.5, 0, .9), 26);
  finishS(t, 0);
};
window.DUR = 10; window.READY = true;
