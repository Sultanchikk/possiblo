// mocap_anime417: library moves (Quaternius UAL1 + UAL2, CC0) on actor417 with the reference's anime timing (user 2026-12-17:
// "не рвано, как в референсе"): on ones, slow wind-up, 1-2 frame strike, 3-frame hit-stop, follow-through, apex hang, chest accent,
// brush sparks, strike arcs, punch-in and shake (scenes/mocap417.js, anime: true).
//#include scenes/data/mocap_ual_Sprint_Loop.js
//#include scenes/data/mocap_ual_Roll.js
//#include scenes/data/mocap_ual_Punch_Jab.js
//#include scenes/data/mocap_ual_Punch_Cross.js
//#include scenes/data/mocap_ual_Melee_Hook.js
//#include scenes/data/mocap_ual_Melee_Hook_Rec.js
//#include scenes/data/mocap_ual_Jump_Start.js
//#include scenes/data/mocap_ual_Jump_Land.js
//#include scenes/data/mocap_ual_Hit_Knockback.js
globalThis.MOCAP_SHOTS = [
  { clip: 'ual_Sprint_Loop', t0: 0, t1: 1.6, at: V3(-8, 0, 0), yaw: 0, face: 'determined', cam: 'run', loop: true, fist: .7 },
  { clip: 'ual_Roll', t0: 1.6, t1: 3.1, at: V3(-3, 0, 0), yaw: 0, face: 'determined', cam: 'track', fist: .6 },
  { seq: ['ual_Punch_Jab', 'ual_Punch_Cross'], t0: 3.1, t1: 5.5, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95, anime: true },
  { seq: ['ual_Melee_Hook', 'ual_Melee_Hook_Rec'], t0: 5.5, t1: 7.0, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95, anime: true },
  { seq: ['ual_Jump_Start', 'ual_Jump_Land'], t0: 7.0, t1: 10.0, at: V3(1.6, 0, 0), yaw: 0, face: 'determined', cam: 'fight', fist: .7, anime: true, apex: true, hits: false },
  { clip: 'ual_Hit_Knockback', t0: 10.0, t1: 11.4, at: V3(2.2, 0, 0), yaw: 0, face: 'surprised', cam: 'track', fist: .4 },
];
//#include scenes/mocap417.js
