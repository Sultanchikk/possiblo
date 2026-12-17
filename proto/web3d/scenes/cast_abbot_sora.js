// Cast study: Abbot Sora (characters/abbot_sora.js) next to Kirito in his novice robe (kiritoRobe417, the main model), STUDIO417 paired study.
// Same stage and light as cast_monks / cast_yuna (lib/castStudyMonk417.js monkStage417); intentional height difference kept (.74 x).
//   0-4 turnaround (front, 3/4, profile, back); 4-7 abbot close-ups: 4 neutral (writing, eyes calm), 5 intent (peeks over the glasses, one brow
//   up), 6 recoil (wide, o); 7-9.4 walk (his shuffle vs Kirito's stride), stop, turn; 9.4-11 the glint and the smile that lifts the beard.
// Stills: node render3d.mjs cast_abbot_sora --stills <dir> .5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.6 9.2 10.0 10.6
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/abbot_sora.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
anime.ink2 = true;
const grade = monkStage417(w, h);
const AB = abbotSora417('AB', { home: [V3(.5, 0, 0), -Math.PI / 2] });
const AW = { hz: .9, lean: .14, slump: .45, hp: .22, LH: [.24, .1, 1.0], RH: [.26, -.05, 1.02], cL: .75, cR: .7, puL: .6, poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], calm: 1 };
const Ak = [[0, ABBOT_STAND()], [5.0, ABBOT_STAND()], [5.25, ABBOT_STAND({ hp: .05, lean: .08 }), 'back'], [6.0, ABBOT_STAND({ hp: .05 })], [6.06, ABBOT_STAND({ hp: -.05, lean: -.02, shrug: .3 }), 'snap'], [6.9, ABBOT_STAND({ hp: .1 })], [7.0, tkAt(0, AW)]];
for (const [tt, p, e] of tkWalk(7.1, 0, 8, .17, .26, AW, .05, .08)) Ak.push([tt, p, e]);
Ak.push([9.3, tkAt(1.36, { ...AW }), 'back'], [9.6, tkAtYaw(1.36, 1.57, { ...AW, LF: [1.3, 0], RF: [1.42, 0] }), 'back'], [11, tkAtYaw(1.36, 1.57, { ...AW, LF: [1.3, 0], RF: [1.42, 0] })]);
KEYS.AB = Ak;
const KW0 = { hz: .915, LH: [.06, .23, .704], RH: [.06, -.23, .704], calm: 1 }, Kk = [[0, tkAt(0, KW0)], [7.1, tkAt(0, KW0)]];
for (const [tt, p, e] of tkWalk(7.1, 0, 4, .34, .3, KW0)) Kk.push([tt, p, e]);
Kk.push([9.0, tkAt(1.36, KW0), 'back'], [9.3, tkAtYaw(1.36, 1.57, { ...KW0, LF: [1.26, 0], RF: [1.46, 0] }), 'back'], [11, tkAtYaw(1.36, 1.57, { ...KW0, LF: [1.26, 0], RF: [1.46, 0] })]);
KEYS.K = Kk;
const KR = kiritoRobe417(t => ({ state: 'serious', open: 1, ...kiritoSaccade417(t) }), { legs: () => 'stand' });
tkInk2(scene);
const yawFor = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
window.renderFrame = t => {
  cache.clear();
  const walk = t >= 7, y = walk ? 0 : yawFor(t);
  HOME.K = walk ? [V3(-1.2, -.6, 0), 0] : [V3(-.5, 0, 0), y]; HOME.AB = walk ? [V3(-1.2, .5, 0), 0] : [V3(.5, 0, 0), t < 4 ? y : -Math.PI / 2];
  AB.root.position.set(0, 0, 0);
  AB.eyes = t >= 5 && t < 6 ? 'peek' : t >= 6 && t < 7 ? 'wide' : 'calm'; AB.mouth = t >= 6 && t < 7 ? 'o' : t >= 10.2 ? 'smile' : null; AB.browL = t >= 5 && t < 6 ? 1 : 0; AB.glint = t >= 9.6 && t < 10.1 ? 1 : 0;
  AB.writing = (t >= 4 && t < 5) || t < 4 ? 1 : 0; AB.ink = .2 + .6 * clamp((t - 4) / 1, 0, 1); AB.gaze = [0, .4];
  SceneCollision.beat = { disableSeparation: true };
  tkPose(AB, t); KR.draw(t);
  if (t < 4) look(V3(0, -4.2, 1.2), V3(0, .3, .8), 32);
  else if (t < 7) { const hd = abbotHead(AB); look(hd.clone().add(V3(0, -1.1, .05)), hd.clone().add(V3(0, 0, -.12)), 55); }
  else if (t < 9.4) look(V3(.2, -4.6, 1.2), V3(.2, 0, .8), 30);
  else { const hd = abbotHead(AB); look(hd.clone().add(V3(.2, 1.1, 0)), hd.clone().add(V3(0, 0, -.12)), 50); }
  tkInk2Tick(t); grade(t, 0);
};
window.DUR = 11; window.READY = true;
}
