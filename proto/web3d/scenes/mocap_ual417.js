// mocap_ual417: ready-made anime-style moves from the Quaternius Universal Animation Library 2 (CC0, public domain: usable in films;
// the user's upload 2026-12-17, the _RM file with root motion), converted by tools/bvh2clip.mjs and retargeted onto actor417 by scenes/mocap417.js.
//   shot 1 arms folded | shot 2 slide (start, loop, exit) | shot 3 ninja jump (start, hang, land) | shot 4 hook punch + recovery | shot 5 knocked back
//#include scenes/data/mocap_ual_Idle_FoldArms_Loop.js
//#include scenes/data/mocap_ual_Slide_Start.js
//#include scenes/data/mocap_ual_Slide_Loop.js
//#include scenes/data/mocap_ual_Slide_Exit.js
//#include scenes/data/mocap_ual_NinjaJump_Start.js
//#include scenes/data/mocap_ual_NinjaJump_Idle_Loop.js
//#include scenes/data/mocap_ual_NinjaJump_Land.js
//#include scenes/data/mocap_ual_Melee_Hook.js
//#include scenes/data/mocap_ual_Melee_Hook_Rec.js
//#include scenes/data/mocap_ual_Hit_Knockback.js
globalThis.MOCAP_SHOTS = [
  { clip: 'ual_Idle_FoldArms_Loop', t0: 0, t1: 2.0, at: V3(1.6, 0, 0), yaw: 0, face: 'smug', cam: 'fight' },
  { seq: ['ual_Slide_Start', 'ual_Slide_Loop', 'ual_Slide_Exit'], t0: 2.0, t1: 5.3, at: V3(-7.5, 0, 0), yaw: 0, face: 'determined', cam: 'run', fist: .5 },
  { seq: ['ual_NinjaJump_Start', 'ual_NinjaJump_Idle_Loop', 'ual_NinjaJump_Land'], t0: 5.3, t1: 9.5, at: V3(1.6, 0, 0), yaw: 0, face: 'determined', cam: 'fight', fist: .6 },
  { seq: ['ual_Melee_Hook', 'ual_Melee_Hook_Rec'], t0: 9.5, t1: 10.7, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95 },
  { clip: 'ual_Hit_Knockback', t0: 10.7, t1: 12.2, at: V3(2.2, 0, 0), yaw: 0, face: 'surprised', cam: 'track', fist: .4 },
];
//#include scenes/mocap417.js
