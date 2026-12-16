//#include scenes/lab417.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
// Kirito's face sheet (user 2026-12-16: straight "sausage" brows joined to the eyes): every shot-table emotion, one per second;
// render stills at t = i + 0.5 (i = 0 .. FS_FACES.length - 1).
const FS_FACES = ['normal, level, dash', 'happy, level, smile', 'happy, level, smirk', 'normal, level, smile', 'normal, sad, dash', 'normal, sad, frown',
  'normal, raised, dash', 'normal, raised, o', 'normal, raised, shout', 'normal, frown, grim', 'normal, frown, smirk', 'rage, frown, zigzag', 'rage, frown, shout', 'closed, level, dash',
  'normal, level, dash', 'normal, level, dash', 'normal, level, dash', 'normal, level, dash'];   // the last four: speaking (lip-sync closed, half, wide, accent)
const FS_TALK = [LIP_417.CLOSED, LIP_417.HALF_OPEN, LIP_417.OPEN_WIDE, LIP_417.alt.default];
const FS_SYNC = { fps: 30, duration: FS_FACES.length, shots: [{ id: 'a', t0: 0, t1: 99, cast: [{ who: 'k', face: FS_FACES[0] }] }], sentences: [], words: [], rms: {} };
const FS = new FaceActing417(FS_SYNC, 'k', {});
FS_FACES.forEach((f, i) => FS.add(i, f, true));
window.renderFrame = t => {
  cache.clear();
  const J = poseChar(lead417, .32);
  poseChar(foe417, 0);
  const GZ = [[0, 0], [.25, .1], [-.3, 0], [0, .2], [.3, -.15], [-.2, -.2], [.15, .25], [0, .15], [-.25, .1], [.3, 0], [-.3, -.1], [.2, -.1], [0, 0], [0, 0]][Math.floor(t)] || [0, 0];   // pupils look around
  const k = Math.floor(t) - 14, smp = Object.assign(FS.sample(t), { gaze: GZ[0], gazeY: GZ[1] }); if (k >= 0) smp.mouth = FS_TALK[k];
  face417(lead417.o.face, smp);
  look(J.hc.clone().add(ap(J.Mh, 1.05, .355, 0)), J.hc.clone().add(V3(0, 0, -.033)), 37);
  finish417(0, 0);
};
window.DUR = FS_FACES.length;
