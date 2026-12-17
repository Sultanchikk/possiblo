// Study: rope_bridge + storm (sets/rope_bridge.js). Views (1 s each): 0 gorge wide from the near cliff (lightning at .1), 1 near anchors,
// 2 side of the sagging bridge over the mist, 3 the far shelter, 4 the steps mountain lit by a flash, 5 the plank snap (falls from 5.2).
// Stills: node render3d.mjs set_rope_bridge --stills <dir> .05 .5 1.5 2.5 3.5 4.1 5.6
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/rope_bridge.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = 1280, h = 720; gl.setSize(w, h, false); cv.width = w; cv.height = h; anime.ink2 = true;
const grade = compose417(w, h), RB = buildRopeBridge(); tkInk2 && tkInk2(scene);
const V = [RB.cams.gorge, RB.cams.near, RB.cams.side, RB.cams.shelter, [V3(-6, -3, 3), RB.anchors.stepsMtn, 40], [V3(10, -4, .8), V3(10.3, 0, -.6), 34]];
window.renderFrame = t => { const i = Math.min(5, Math.floor(t)), lt = i === 0 ? 78.95 + (t % 1) * .5 : i === 4 ? 116.0 + (t % 1) * .1 : i === 5 ? 97.0 + (t % 1) * 1.2 : 90 + t;
  RB.env(); if (i === 5) RB.snap(31, 97.2); RB.live(lt); const [p, q, l] = V[i]; RB.rainAt(p.clone().lerp(q, .2)); cam.far = 2000; look(p, q, l); tkInk2Tick && tkInk2Tick(lt); grade(lt, 0); };
window.DUR = 6; window.READY = true;
}
