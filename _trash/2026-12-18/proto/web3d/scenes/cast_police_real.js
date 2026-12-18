// Paired cast study: police_real (seed 0, the driver) next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_police_real
// 4 neutral (thumbs in the belt), 5 intent (two fingers to the shoulder radio), 6 recoil (flat palm "move along"); 7-9 walk, stop, turn;
// extra: 10.0 / 10.5 seed 1 (the partner) front and three-quarter; 11.0 seed 0 in the drive pose on a stand-in seat.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/police_real.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
globalThis.STUDY = { id: 'police_real', make: () => policeReal417('PO', 0),
  neutral: 'normal, level, dash', intent: 'normal, frown, grim', recoil: 'normal, level, dash',
  rest: Object.assign({ hp: -.02 }, POLICE_POSES.belt),
  sign: { intent: POLICE_POSES.radio, recoil: POLICE_POSES.palm } };
//#include scenes/castStudyEarth.js
{ const P1 = policeReal417('PO1', 1); P1.root.visible = false; EK.home(P1, V3(.75, 0, 0), -Math.PI / 2);
  KEYS.PO1 = [[0, at(0, POLICE_POSES.belt)]];
  const F1 = new FaceActing417({ fps: 30, shots: [] }, 'PO1', { keys: [{ t: 0, face: 'normal, level, dash' }, { t: 10.4, face: 'normal, raised, dash' }] }); P1.faceAt = t => F1.sample(t);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .5 * 1.05 - .02), cel417('#5a606c', '#2a2e36')); seat.visible = false; scene.add(seat);
  KEYS.PO.push([10.95, KEYS.PO[KEYS.PO.length - 1][1]], [10.97, P(Object.assign({}, POLICE_POSES.drive, { hx: 0 }))]);
  const rf0 = window.renderFrame;
  window.renderFrame = t => {
    const s1 = t >= 10 && t < 10.9, drv = t >= 10.9; P1.root.visible = s1; CS.root.visible = !s1; seat.visible = drv;
    if (t < 10) return rf0(t);
    cache.clear();
    HOME.K[0].set(-.75, 0, 0); HOME.K[1] = -Math.PI / 2;
    if (s1) { HOME.PO1[1] = -Math.PI / 2 + (t >= 10.4 ? -Math.PI / 4 : 0); poseChar(KS, 0); poseChar(P1, t); look(V3(0, -6.2, 1.15), V3(0, 0, .95), 30); }
    else { EK.home(CS, V3(.75, 0, 0), -Math.PI / 2 - .5); seat.position.set(.75 - .12, .05, (.5 * 1.05 - .02) / 2); poseChar(KS, 0); poseChar(CS, t); look(V3(.4, -4.5, 1.3), V3(.5, 0, .8), 30); }
    finishS(t, 0);
  };
}
window.DUR = 11.5;
