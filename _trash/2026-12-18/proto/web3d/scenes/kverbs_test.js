// bx-cast: Kirito's verb kit (scenes/lib/kverbs.js) in one run: every verb in a row on a plain stage, the verb's name in the corner.
scene.background = hex('#14101a'); scene.fog = new THREE.FogExp2(hex('#1e1826'), 0.03);
K_BLIND = false; K_BAND = false; CALM = 1;
HOME.K = [V3(0, 0, 0), -Math.PI / 2 + 0.35];
//#include lib/kmat.js
let CH;
const KV = (await import('./scenes/lib/kverbs.js')).kverbs({ P, add, V3, clamp, lerp, ss, setBare, setMat, SPREAD, faceMaterial });
const LIST = [['stand', { dur: 0.6 }], ['pull_glove_off', {}], ['touch', { hold: 0.8 }], ['transform', { mat: 'steel', origin: () => handTip(CH), dur: 1.0 }], ['revert', { mat: 'steel', origin: () => handTip(CH), dur: 1.0 }],
  ['pull_glove_on', {}], ['walk', { steps: 4 }], ['pick_up', {}], ['drop', {}], ['look_up', { dur: 0.8 }], ['write_notebook', { dur: 1.5 }], ['write_chalk', { strokes: 4 }], ['open_door', {}],
  ['slam_door', {}], ['step_aside', { dir: 1 }], ['let_go', {}], ['hold_to_chest', { dur: 0.8 }], ['heat_in_forge', { dur: 0.8 }], ['grind_knife', { dur: 1.6 }], ['punch_ground', {}],
  ['swing_fist', {}], ['charge', { steps: 5, dist: 3 }], ['shoulder_ram', {}], ['roll_clear', { dir: 1 }], ['kick_bin', {}], ['unroll_cloth', {}], ['sprinkle_water', {}],
  ['float', { h: 0.7, dur: 1.6 }], ['stand', { dur: 0.4 }], ['sink_into_floor', { depth: 0.5, dur: 1.2 }]];
// the run: each verb starts where the last ended; positions drift, so the camera follows the hips
const MARKS = []; let tt = 0.2;
const A = KV.seq(0.2, KV.STAND, LIST.map(([n, o]) => { const f = (t0, oo) => { MARKS.push([t0, n]); return KV[n](t0, oo); }; return [f, o]; }));
KEYS = { K: A.keys }; K_FACE = [A.face, A.blinks, A.darts];
DUR = A.end + 0.6;
// stage: a dark floor with tiles, a back wall, a key and a rim
function buildStage() {
  const r = rng(4), tiles = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = `rgba(30,20,40,${0.06 + r() * 0.12})`; c.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(10, 10);
  plane(40, 40, tmat(tiles, '#1e1824', { mid: '#2e2636' }), V3(0, 0, 0), V3(0, 0, 1)).material.color = hex('#8a7a90');
  plane(40, 10, toon('#3a3044', '#18121e', { rimAmt: 0 }), V3(0, 6, 5), V3(0, -1, 0));
  const key = new THREE.DirectionalLight(hex('#ffe2c0'), 2.4); key.position.set(-4, -6, 7); scene.add(key); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 });
  const rim = new THREE.DirectionalLight(hex('#9ab8ff'), 1.6); rim.position.set(5, 5, 5); scene.add(rim);
  scene.add(new THREE.HemisphereLight(hex('#6a5a80'), hex('#140e18'), 0.5));
}
const GLOVE = KV.looseGlove(THREE, M, toon, geo, ellipGeo, capsuleGeo); scene.add(GLOVE);
function renderFrame(t) {
  cache.clear(); const st = KV.apply(A, CH, t, HOME.K);
  poseChar(CH, t); KV.after(A, CH, t);
  GLOVE.visible = !!st.carried; if (st.carried) { const J = rig('K', t), w = J['wr' + st.carried]; GLOVE.position.copy(w).add(ap(J.Y, 0.06, 0, -0.04)); GLOVE.quaternion.setFromAxisAngle(V3(0, 0, 1), HOME.K[1]); }
  const J = rig('K', t), c = J.hip.clone(); c.z = 0.82;   // the camera does not ride the hips up and down (float, sink read)
  let name = ''; for (const [m, n] of MARKS) if (t >= m) name = n;
  if (name === 'touch' || name === 'transform') { const w = J.wrR; look(w.clone().add(ap(J.Y, 0.25, -0.9, 0.1)), w.clone().add(ap(J.Y, 0.1, 0, 0)), 40); }   // insert on the fingertip
  else look(c.clone().add(ap(J.Y, 2.5, -3.0, 0.55)), c.clone().add(V3(0, 0, 0.12)), 28);   // three-quarter from his right front, so forward reaches read
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(40, 40, 520, 80); g.fillStyle = '#ffffff'; g.font = 'bold 48px sans-serif'; g.fillText(name, 60, 98);
}
buildStage(); CH = makeChar('K'); kmatChar(CH);
KV.qaK(rig, DIM, R_HEAD, 0, DUR);
console.log('MARKS ' + MARKS.map(([t, n]) => n + '@' + t.toFixed(2)).join(' ') + ' DUR ' + DUR.toFixed(2));
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
