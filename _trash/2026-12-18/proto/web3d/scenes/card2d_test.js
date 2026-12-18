// card2d_test (2026-12-18): Kirito drawn in 2D (the approved hoodie rig, engine3/scenes/lib/kirito2d_hoodie.js) standing in the 3D corridor
// through src/character/Card2D.js. Stills: t = 0 high three-quarter wide, 1 profile, 2 back, 3 low angle, 4 close-up on the neck,
// 5 walk at 3/4, 6 behind a pipe (occlusion).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/warden.js
//#include sets/tartarus_corridor.js
//#include lib/tartarusVFX417.js
//#include src/character/Card2D.js
{
const w = 1280, h = 720;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens) => look(p, t, Math.max(lens, 29.4));
const CB = tartarusCorridor(), grade = compose417(w, h);
const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
const R2 = await import('/scenes/lib/kirito2d_hoodie.js');
const sM = .235, GG = 6.3325;
const KC = card2d((g, I, o) => {
  const [x, y] = I.toPx(0, GG * sM);
  R2.drawKiritoHoodie(g, x, y, sM * I.ppm, { pose: o.pose || 'relaxed', phase: o.phase || 0, turn: I.turn, back: I.back, face: o.face || 'level', bottom: 'pants', lookX: o.lookX || 0, sM });
}, { light: { dir: V3(-.3, -.5, .8).normalize(), rim: 'rgba(170,200,255,.85)', shade: 'rgba(30,34,70,.42)' } });
const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 4.2, 32).rotateX(Math.PI / 2), cel417('#9aa1ab', '#2a2e36', '#626873', .9)); scene.add(pipe); pipe.position.set(.9, -.55, 2.1);
tkInk2(scene);
const X0 = -1.0;
window.renderFrame = T => {
  CB.root.visible = true; CB.night(T, { kael: 0, cell: 0 });
  const k = Math.round(T);
  KC.root.position.set(X0, 0, 0); KC.yaw = 0; KC.tilt = .6; let o = {};
  if (k === 0) lookF(V3(X0 + 3.2, -2.6, 2.9), V3(X0, 0, 1.0), 30);
  if (k === 1) lookF(V3(X0, -3.4, 1.3), V3(X0, 0, 1.0), 32);
  if (k === 2) lookF(V3(X0 - 3.0, -1.2, 1.6), V3(X0, 0, 1.0), 32);
  if (k === 3) lookF(V3(X0 + 1.9, -1.0, .35), V3(X0, 0, 1.25), 30);
  if (k === 4) { KC.tilt = 0; o.face = 'shock'; lookF(V3(X0 + .55, -.35, 1.3), V3(X0, 0, 1.24), 34); }
  if (k === 5) { o.pose = 'walk'; o.phase = .3; lookF(V3(X0 + 3.0, -2.2, 1.7), V3(X0, 0, 1.0), 32); }
  if (k === 6) { KC.root.position.set(.9, .3, 0); o.pose = 'walk'; o.phase = .6; lookF(V3(.9 + 1.2, -3.4, 1.4), V3(.9, .3, 1.0), 32); }
  KC.update(T, o);
  tkInk2Tick(T); grade(T, 0);
  const g = cv.getContext('2d'); finishFx(g, T); paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = 7; window.READY = true;
}
