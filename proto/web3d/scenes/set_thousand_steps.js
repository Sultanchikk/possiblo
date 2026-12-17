// Set study for monk_crush thousand_steps (sets/thousand_steps.js): t = view index + fraction (live time = 5 + fraction; crows lift at 5.2).
// Views: 0 crane start at the open hall screens, 1 over the bell, 2 over the gate, 3 crane mid (u .6), 4 crane end (u 1, the c01_s015 end frame),
// 5 low on the top steps looking up at the gate, 6 from the gate down the stair, 7 crane u .35, 8 crane u .8, 9-10 end-frame alternatives. A grey 1.7 m proxy stands on step 985 for scale.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/thousand_steps.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
cam.far = 9000; cam.near = .3; cam.updateProjectionMatrix();
const fin = compose417(wS, hS);
const TS = buildThousandSteps();
TS.env(); TS.crows(5.2); globalThis.CARV = null;
{ const sp = TS.stepPoint(985), pm = cel417('#6a6e78', '#2a2c34', '#4a4e58'), g0 = new THREE.Group(); g0.position.copy(sp.pos); g0.rotation.z = sp.heading;
  const b = M(new THREE.CylinderGeometry(.16, .2, 1.2, 12).rotateX(Math.PI / 2), pm, .006); b.position.z = .6; g0.add(b); const h0 = M(new THREE.SphereGeometry(.14, 14, 10), pm, .006); h0.position.z = 1.45; g0.add(h0); scene.add(g0); }
tkInk2(scene);
const VIEWS = [TS.cams.hallScreens, TS.cams.overBell, TS.cams.overGate, TS.crane(.6), TS.crane(1), TS.cams.stepsLow, TS.cams.stepsDown, TS.crane(.35), TS.crane(.8), [V3(-500, -210, 150), V3(-160, 0, 125), 28], [V3(-430, -280, 105), V3(-170, 10, 140), 26]];
window.renderFrame = t => {
  const cm = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)], lt = 5 + (t % 1);
  TS.live(lt); tkInk2Tick(lt); TS.env(); cam.far = 9000; cam.near = .3;
  if (t >= 10) { const c = TS.cableCar(.55, { t: lt }), sp = TS.stepPoint(600).pos; const vv = t < 11 ? [sp.clone().add(V3(-25, -60, 30)), c.pos.clone().lerp(sp, .5), 28] : t < 12 ? [c.window.clone().add(V3(0, 6, 1)), c.window, 35] : [c.seat.clone().add(V3(.25, -.55, .75)), c.sign.clone().add(V3(0, 0, -.6)), 26]; look(vv[0], vv[1], vv[2]); fin(lt, 0); return; }
  if (TS.cableCar && globalThis.CARV !== false) TS.cableCar(0, { show: false });
  look(cm[0], cm[1], cm[2]); fin(lt, 0);
};
window.DUR = 13; window.READY = true;
