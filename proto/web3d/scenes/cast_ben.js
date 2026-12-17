// Paired cast study: Ben (monk_crush, Kirito's huge gentle friend) next to Kirito's main model actor417('K') (proto/web3d/STUDIO417.md).
//   0-3 front, 3/4, profile, back; 4 neutral (phone low in the big hand, the stoop, sleepy kind face), 5 intent (the signature: a small slow
//   wave with the huge hand, twice, from the wrist), 6 recoil (startle: shoulders up to the ears, both hands up, wide eyes, worried brows);
//   7-9 walk, stop, turn (slow heavy steps; the pom bobs late, the hem sways).
// Stills: node render3d.mjs cast_ben --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6
//#include lib/castStudyMonk417.js
//#include characters/friends417_kit.js
//#include characters/ben.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const study = castStudyMonk417({
  height: 1.75 * 1.22, dur: 10, robeKirito: false,
  make: home => ben417('BE', { home }),
  head: a => benHead(a),
  poses: { neutral: tkAt(0, BEN_POSE.rest), intent: tkAt(0, BEN_POSE.waveA), recoil: tkAt(0, BEN_POSE.recoil),
    cadence: 1.2, stride: .95, walkBase: { hz: .9, slump: .3, lean: .05, hp: .1, LH: [.04, .29, .72], RH: [.2, -.22, .93], cR: .15, prR: -.3, cL: .3 } },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'happy, raised, smile' : st === 'recoil' ? 'wide, sad, o' : 'normal, level, smile';
    a.live = { blink: Math.abs(t - 4.6) < .06 ? 1 : 0, gaze: st === 'neutral' && t >= 4 && t < 5 ? [-.2, -.5] : [0, 0], open: 0 };
  },
});
// the slow wave: the hand goes up (5.12, snap from the study), then sways twice from the wrist, late and soft
{ const K = KEYS.BE, i = K.findIndex(k => k[0] >= 5.12 && k[0] < 5.2), A = tkAt(0, BEN_POSE.waveA), B = tkAt(0, BEN_POSE.waveB);
  K.splice(i, 2, [5.3, A, 'back'], [5.48, B, 'io'], [5.66, A, 'io'], [5.84, B, 'io'], [5.95, A, 'out']); }
// his walk: the phone hand stays low and still, only the free arm swings a little (big men swing less)
for (const k of KEYS.BE) if (k[0] > 7 && k[0] < 9.3) { const s = Math.sin(k[0] * 8.7); k[1] = { ...k[1], RH: [.2, -.22, .93], cR: .15, prR: -.3, LH: [.04 + .1 * s, .29, .74], cL: .3 }; }
