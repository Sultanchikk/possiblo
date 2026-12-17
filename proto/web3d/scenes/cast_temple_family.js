// Cast study (STUDIO417 paired study): the temple family of c08 next to Kirito in his novice robe on the shared stage: Grandma Mori,
// Brother Tofu, Brother Stone, Pip, the temple cat. 0 front lineup, 1 three-quarter, 2 profile, 3 back; 4 Mori close (plan: one brow up),
// 5 Tofu close (cracker, cheeks), 6 Stone close (brows up / one down), 7 Pip close (asking, gap tooth), 8 the cat close (looks, blinks).
// Stills: node render3d.mjs cast_temple_family --stills <dir> .5 1.5 2.5 3.5 4.5 5.5 6.2 6.7 7.5 8.5
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/earthkit417.js
//#include characters/monk_extra.js
//#include characters/temple_family.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
anime.ink2 = true;
const grade = monkStage417(w, h);
const STAND = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, calm: 1, ...e });
KEYS.K = [[0, STAND()]];
const KR = kiritoRobe417(t => ({ state: 'serious', open: 1, ...kiritoSaccade417(t) }), { legs: () => 'stand' });
const GM = grandmaMori417('GM'), TF = tofu417('TF'), ST = stone417('ST'), PP = pip417('PP'), CAT = templeCat417();
for (const a of [TF, ST, PP]) { a.seated = false; a.eyes = 'open'; KEYS[a.id] = [[0, STAND({ LH: [.2, .1, .86], RH: [.2, -.1, .86], cL: .4, cR: .4 })]]; }
KEYS.TF = [[0, STAND({ RH: [.3, -.12, 1.3], cR: .8, LH: [.18, .14, .9] })]];
KEYS.GM = [[0, STAND({ RH: [.3, -.16, 1.0], cR: .85, LH: [.2, .2, .85] })]];
GM.faceAt = t => t >= 4 && t < 5 ? { open: 1, look: { mouth: 'smirk', mw: .028, brow: [.078, .02, .006] }, brow: .4 } : { open: 1, look: { mouth: 'curve', mw: .026, mc: .016, brow: [.078, -.01, .006] } };
GM.ladle = true;
tkInk2(scene);
const X = { K: -1.3, GM: -.55, TF: .1, ST: .85, PP: 1.55 }, yawFor = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
window.renderFrame = t => {
  cache.clear();
  const y = yawFor(t);
  HOME.K = [V3(X.K, 0, 0), y]; HOME.GM = [V3(X.GM / GM.s, 0, 0), y];
  for (const a of [TF, ST, PP]) { HOME[a.id] = [V3(X[a.id] / a.root.scale.x, 0, 0), y]; a.root.position.set(0, 0, 0); }
  CAT.root.position.set(2.1, -.1, 0); CAT.root.rotation.z = y;
  ST.brows = t >= 6 && t < 6.5 ? [[.02, .2], [.02, .2]] : t >= 6.5 && t < 7 ? [[.025, .1], [-.01, -.25]] : [[0, 0], [0, 0]];
  PP.mouth = t >= 7 && t < 8 ? 'o' : null; PP.teeth = t >= 7 && t < 8; PP.eyes = t >= 7 && t < 8 ? 'wide' : 'open';
  TF.mouth = 'smile';
  SceneCollision.beat = { disableSeparation: true };
  KR.draw(t); GM.poseVisual(rig('GM', t), t);
  for (const a of [TF, ST, PP]) tkPose(a, t);
  tofuProps417(TF); stoneBrows417(ST); pipTeeth417(PP);
  CAT.update(t, { look: t >= 8 ? cam.position.clone() : null });
  const hd = a => a.o.head.getWorldPosition(V3());
  if (t < 4) look(V3(.2, -5.2, 1.2), V3(.2, 0, .8), 30);
  else if (t < 5) { const p = hd(GM); look(p.clone().add(V3(.1, -.9, 0)), p.clone().add(V3(0, 0, -.1)), 50); }
  else if (t < 6) { const p = hd(TF); look(p.clone().add(V3(.1, -.9, 0)), p.clone().add(V3(0, 0, -.12)), 50); }
  else if (t < 7) { const p = hd(ST); look(p.clone().add(V3(.1, -1.0, 0)), p.clone().add(V3(0, 0, -.08)), 50); }
  else if (t < 8) { const p = hd(PP); look(p.clone().add(V3(.1, -.75, 0)), p.clone().add(V3(0, 0, -.08)), 50); }
  else look(V3(2.4, -.8, .5), V3(2.1, -.1, .25), 50);
  grade(t);
};
window.renderFrame(0); window.DUR = 9; window.READY = true;
}
