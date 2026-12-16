// Prop study: the Warden's wreck (c09_s028-s032) with the pilot lying in the hollow, looking up scared.
// t 0 split 0 (closed shell on its back), 1 split .5, 2 split 1 (open, scattered, visor dead), 3 split 1 low close on the pilot (c09_s029 angle).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/warden_pilot.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16); gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
scene.background = hex('#1a1d24'); scene.fog = new THREE.Fog(hex('#1a1d24'), 14, 30);
const deck = tkPlate('#5b616b', 5, { chips: 90 }); deck.wrapS = deck.wrapT = THREE.RepeatWrapping; deck.repeat.set(6, 6);
const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), cel417('#8b919b', '#3c414b', '#626872', 0, deck)); fl.receiveShadow = true; scene.add(fl);
scene.add(new THREE.HemisphereLight(0xc9daff, 0x696887, .69));
const key = new THREE.DirectionalLight(0xfff3e6, 1.64); key.position.set(-4, -6, 8); key.target.position.set(0, 0, 0); key.castShadow = true;
Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .5, far: 30 }); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xb8d0ff, .9); rim.position.set(5, 6, 4); scene.add(rim);
const WW = wardenWreck417({ pos: V3(0, 0, 0), yaw: 0, seed: 3 });
const PL = wardenPilot417('WP', { home: [WW.pilot.pos, WW.pilot.yaw], keys: [[0, tkAt(0, WP_POSES.lie)]] });
PL.root.position.copy(WW.pilot.pos);
const grade = compose417(w, h);
tkWarp(PL, .05, PL.warpSkip); tkInk2(scene);
window.renderFrame = T => { cache.clear(); const i = Math.min(3, Math.floor(T + 1e-6)), split = [0, .5, 1, 1][i];
  WW.update(T, { split, t0: T - .45, seed: 3 });
  PL.face = 'wide, sad, o'; PL.live = { tremble: .8, gaze: [.1, .55], tears: .3 };
  tkPose(PL, T);
  const c = [[V3(3.4, -4.6, 3.6), V3(.5, 0, .2), 26], [V3(3.4, -4.6, 3.6), V3(.5, 0, .2), 26], [V3(3.4, -4.6, 3.6), V3(.5, 0, .2), 26], [V3(1.05, -.45, .95), V3(-.45, 0, .45), 30]][i];
  look(c[0], c[1], c[2]); grade(T, 0); };
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
