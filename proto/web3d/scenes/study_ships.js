// Prop study: Nox's ship + a Tartarus patrol ship over the space_tartarus exterior (c09_s034-s042).
// t 0 both ships (patrol fold .6), 1 the folding patrol ship medium (fold .6, freeze on, pilot room), 2 Nox's ship 3/4 rear, engines blue, 3 Nox's ship side (hatch open, gear down), 4 the patrol ship intact (fold 0) 3/4 front.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/nox_ship.js
//#include characters/patrol_ship.js
//#include sets/tartarus_space.js
//#include lib/tartarusVFX417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16); gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const TS = tartarusSpace(), grade = compose417(w, h);
const NS = noxShip417(), PS = patrolShip417();
NS.root.position.set(7, -34, 3); NS.root.rotation.z = .5;
PS.root.position.set(-4, -30, 1); PS.root.rotation.z = 2.4;
tkInk2(scene); const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
window.renderFrame = T => { cache.clear(); const k = Math.floor(T) % 5;
  TS.update(T, {});
  NS.update(T, { engine: k === 3 ? .3 : 1, hatch: k === 3 ? 1 : 0, gear: k === 3 ? 1 : 0, shake: k === 0 ? .02 : 0 });
  PS.update(T, { fold: k === 4 ? 0 : .6, freeze: k === 1 ? 1 : k === 4 ? 0 : .6, engine: 1 });
  const c = [[V3(0, -50, 5), V3(2, -31, 1.5), 32], [V3(-4 + .675 * 9 - .74 * 1.0, -30 + .737 * 9 - .675 * 1.0, 2.4), V3(-4.3, -30.2, .2), 30], [V3(7 - 8, -34 - 9, 5), V3(7, -34, 3), 30], [V3(7 + 6, -34 - 11, 3.2), V3(7.3, -34, 2.6), 30], [V3(-4 + .675 * 8 + .74 * 2, -30 + .737 * 8 + .675 * 2, 3.5), V3(-4, -30, 0), 30]][k];
  tkInk2Tick(T); look(c[0], c[1], c[2]); grade(T, 0); finishFx(g, T); paperFx(g, T, 1); };
window.renderFrame(0); window.DUR = 5; window.READY = true;
}
