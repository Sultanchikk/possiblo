// Set study for monk_crush temple_gate + temple_courtyard (sets/temple_gate.js): t = view index + fraction (live time = 5 + fraction).
// Views: 0 from the stair up at the gate (doors closed, crow on the ridge), 1 at the doors (left leaf half open, rings swinging), 2 inside
// looking back out through the open gate (abbot's courtyard), 3 Kirito tiny before the closed gate, 4 the courtyard (bell, maple, halls),
// 5 the carved 1000 on the top tread. A grey 1.75 m proxy stands on step 1000 for scale.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/temple_gate.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417(wS, hS);
const TG = buildTempleGate(); TG.env();
{ const pm = cel417('#6a6e78', '#2a2c34', '#4a4e58'), g0 = new THREE.Group(); g0.position.set(-.9, 0, -.02); const b = M(new THREE.CylinderGeometry(.17, .2, 1.45, 12).rotateX(Math.PI / 2), pm, .006); b.position.z = .72; g0.add(b); const h0 = M(new THREE.SphereGeometry(.13, 14, 10), pm, .006); h0.position.z = 1.62; g0.add(h0); scene.add(g0); }
tkInk2(scene);
const VIEWS = ['stairUp', 'doorFace', 'inside', 'tiny', 'yard', 'step'], DOORS = [[0, 0], [.5, 0], [1, 1], [0, 0], [1, 1], [0, 0]];
window.renderFrame = t => { const i = Math.min(Math.floor(t), VIEWS.length - 1), cm = TG.cams[VIEWS[i]], lt = 5 + (t % 1);
  TG.door(...DOORS[i]); TG.crow(i === 3 ? 'tilt' : 'roof', lt); TG.live(lt); tkInk2Tick(lt); TG.env(); cam.far = 1500;
  look(cm[0], cm[1], cm[2]); fin(lt, 0); };
window.DUR = VIEWS.length; window.READY = true;
