// mocap_ual1_417: the base moves of the Quaternius Universal Animation Library (part 1, CC0 public domain, usable in films; the user's
// upload 2026-12-17, _RM file with root motion) on actor417 via scenes/mocap417.js. Loops converted with --cycle (one cycle + root advance).
//   walk | sprint | roll | jab + cross | jump (start, land) | hit to the head
//#include scenes/data/mocap_ual_Walk_Loop.js
//#include scenes/data/mocap_ual_Sprint_Loop.js
//#include scenes/data/mocap_ual_Roll.js
//#include scenes/data/mocap_ual_Punch_Jab.js
//#include scenes/data/mocap_ual_Punch_Cross.js
//#include scenes/data/mocap_ual_Jump_Start.js
//#include scenes/data/mocap_ual_Jump_Land.js
//#include scenes/data/mocap_ual_Hit_Head.js
globalThis.MOCAP_SHOTS = [
  { clip: 'ual_Walk_Loop', t0: 0, t1: 2.6, at: V3(-3, 0, 0), yaw: 0, face: 'serious', cam: 'walk', loop: true },
  { clip: 'ual_Sprint_Loop', t0: 2.6, t1: 4.0, at: V3(-8, 0, 0), yaw: 0, face: 'determined', cam: 'run', loop: true, fist: .7 },
  { clip: 'ual_Roll', t0: 4.0, t1: 5.5, at: V3(-3, 0, 0), yaw: 0, face: 'determined', cam: 'track', fist: .6 },
  { seq: ['ual_Punch_Jab', 'ual_Punch_Cross'], t0: 5.5, t1: 7.4, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95 },
  { seq: ['ual_Jump_Start', 'ual_Jump_Land'], t0: 7.4, t1: 10.0, at: V3(1.6, 0, 0), yaw: 0, face: 'determined', cam: 'fight', fist: .7 },
  { clip: 'ual_Hit_Head', t0: 10.0, t1: 11.0, at: V3(1.6, 0, 0), yaw: 0, face: 'surprised', cam: 'fight', fist: .4 },
];
//#include scenes/mocap417.js
