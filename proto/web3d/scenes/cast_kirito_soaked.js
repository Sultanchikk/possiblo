// Cast study: Kirito soaked (characters/kirito_soaked417.js, BIBLE §5.1 robe_soaked) beside the dry novice robe (characters/kirito_outfits417.js) on
// the monk study stage (same floor, same camera distance, identical light). t = view index + fraction (fraction = live time for drips and cloth).
// 0 front (dry left, soaked right), 1 three-quarter, 2 profile, 3 back, 4 soaked seated cross-legged (drips off the cuffs, the hem, the chin),
// 5 close-up face and shoulders standing (chin drips, the wet sheen), 6 the shorts front wide (PG: wide, knee length), 7 the shorts three-quarter,
// 8 the shorts seated, 9 the tear: .25 s after the rip (the sheet flies off), 10 the tear 1.2 s later, streaming away along a floor path like a flag.
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/kirito_soaked417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = monkStage417(w, h);
const sit = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35,
  LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const st = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LF: [.085, .114], RF: [-.085, -.114], LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1, calm: 1, ...e });
const seated = t => (t >= 4 && t < 5) || (t >= 8 && t < 9);
const keys = () => [[0, st()], [3.98, st()], [4.0, sit()], [4.98, sit()], [5.0, st()], [7.98, st()], [8.0, sit()], [8.98, sit()], [9.0, st({ RH: [.05, -.24, .72], lean: -.04 })], [12, st()]];
KEYS.KD = keys(); KEYS.KW = keys();
const face = t => seated(t) ? { state: 'serious', open: 0, look: { brow: [.08, 0, .004] } } : t >= 5 && t < 6 ? { state: 'serious', open: 1, look: { brow: [.08, 0, .004] }, ...kiritoSaccade417(t) } : { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .011, mh: .014 } };
const KD = kiritoOutfit417('KD', face, { outfit: 'robe', home: [V3(-.75, 0, 0), -Math.PI / 2] });
const KW = kiritoSoaked417('KW', face, { home: [V3(.75, 0, 0), -Math.PI / 2], legs: t => seated(t) ? 'cross' : 'stand' });
// the tear path: from his side across the floor to the back left, a little wave in z like ripples
const path = Array.from({ length: 12 }, (_, i) => V3(.75 + .3 - i * .55, -.3 + 1.6 * Math.sin(i * .35), .01));
const TR = KW.robeTear(9.0, path, { from: V3(.75, 0, 1.1), speed: 2.0, autoShorts: false });
const yawFor = vi => vi === 1 || vi === 7 ? -Math.PI / 2 + .8 : vi === 2 ? 0 : vi === 3 ? Math.PI / 2 : -Math.PI / 2;
window.renderFrame = t => {
  cache.clear();
  const vi = Math.floor(t), f = t % 1;
  HOME.KD[1] = HOME.KW[1] = yawFor(vi);
  KD.show(vi <= 3); KW.shorts(vi >= 6 && vi <= 10 ? true : false);
  TR.show(vi >= 9);
  const lt = vi >= 9 ? (vi === 9 ? 9.25 : 10.2) + f * .1 : vi + .3 + f * .6;
  KD.draw(lt); KW.draw(lt);
  const kh = KW.head();
  if (vi <= 3) look(V3(0, -4.4, 1.15), V3(0, 0, .9), 32);
  else if (vi === 4 || vi === 8) look(V3(.75, -2.6, .85), V3(.75, 0, .55), 36);
  else if (vi === 5) look(kh.clone().add(V3(.1, -1.3, -.15)), kh.clone().add(V3(0, 0, -.25)), 45);
  else if (vi === 6 || vi === 7) look(V3(.75, -4.2, 1.1), V3(.75, 0, .9), 30);
  else look(V3(.2, -4.6, 2.2), V3(-.9, .6, .3), 28);
  grade(lt, 0);
};
window.renderFrame(0); window.DUR = 11; window.READY = true;
}
