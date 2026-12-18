//#include scenes/lab417.js
//#include src/animation/FaceActing417.js
// Face proportion options (user 2026-12-16): 3 styles x 4 emotions; t = style * 4 + emotion + 0.5
const FV_FACES = ['normal, level, dash', 'happy, level, smile', 'normal, sad, frown', 'rage, frown, zigzag'];
const FV_STYLES = [{ browT: .019, browL: 1, mouthT: .016, eyeK: 1, pupK: .58 },        // A: current (bold)
  { browT: .013, browL: .9, mouthT: .011, eyeK: .9, pupK: .55 },                         // B: lighter
  { browT: .009, browL: .8, mouthT: .008, eyeK: .82, pupK: .5 }];                        // C: fine
const FV_SYNC = { fps: 30, duration: 12, shots: [{ id: 'a', t0: 0, t1: 99, cast: [{ who: 'k', face: FV_FACES[0] }] }], sentences: [], words: [], rms: {} };
const FV = new FaceActing417(FV_SYNC, 'k', {});
for (let i = 0; i < 12; i++) FV.add(i, FV_FACES[i % 4], true);
window.renderFrame = t => {
  cache.clear(); Object.assign(FACE417_STYLE, FV_STYLES[Math.min(2, Math.floor(t / 4))]);
  const J = poseChar(lead417, .32);
  poseChar(foe417, 0);
  face417(lead417.o.face, Object.assign(FV.sample(t), { gaze: .12, gazeY: .05 }));
  look(J.hc.clone().add(ap(J.Mh, 1.05, .355, 0)), J.hc.clone().add(V3(0, 0, -.033)), 37);
  finish417(0, 0);
};
window.DUR = 12;
