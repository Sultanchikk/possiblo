// Paired cast study: Haru (monk_crush, Kirito's sarcastic friend) next to Kirito's main model actor417('K') (proto/web3d/STUDIO417.md).
//   0-3 front, 3/4, profile, back; 4 neutral (pocket hand, phone at the chest, head down to it), 5 intent (the signature: phone up at
//   someone's nose, screen first, one brow up, smirk), 6 recoil (shock: leans back, free hand up, wide eyes, o); 7-9 walk, stop, turn
//   (drawstrings swing, the hood bounces, the spikes flick after the head on the stop).
// Stills: node render3d.mjs cast_haru --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6
//#include lib/castStudyMonk417.js
//#include characters/friends417_kit.js
//#include characters/haru.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const study = castStudyMonk417({
  height: 1.75, dur: 10, robeKirito: false,
  make: home => haru417('HA', { home }),
  head: a => haruHead(a),
  poses: { neutral: tkAt(0, HARU_POSE.rest), intent: tkAt(0, HARU_POSE.phoneUp), recoil: tkAt(0, HARU_POSE.recoil),
    cadence: .95, stride: 1.0, walkBase: { hz: .9, hp: .14, LH: [.13, .1, .86], cL: .55, poleL: [-.6, .8, -.2], RH: [.25, -.09, 1.1], cR: .15, prR: -.4, poleR: [-.2, -.9, -.4] } },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'normal, raised, smirk' : st === 'recoil' ? 'wide, raised, o' : t >= 7 ? 'half, level, dash' : 'normal, level, smirk';
    a.live = { blink: Math.abs(t - 4.55) < .05 ? 1 : 0, gaze: st === 'intent' ? [.15, .1] : st === 'neutral' && t < 7 ? [0, -.8] : [0, 0], open: 0 };
  },
});
// his walk: the phone stays up at the chest and the free hand stays in the pocket (tkWalk swings both arms by default); only the elbows bob
for (const k of KEYS.HA) if (k[0] > 7 && k[0] < 9.3) { const sw = .03 * Math.sin(k[0] * 10.5); k[1] = { ...k[1], LH: [.13 + sw * .3, .1, .86], RH: [.25 - sw, -.09, 1.1 + sw * .5], cL: .55, cR: .15, prR: -.4, poleL: [-.6, .8, -.2], poleR: [-.2, -.9, -.4] }; }
