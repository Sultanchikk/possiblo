// mocap_bn417: TEST ONLY (user 2026-12-17: "анимешные движения из библиотеки, сделай тест"). Stylized takes from the Bandai Namco
// Research Motion Dataset (CC BY-NC 4.0: non-commercial, so never in a film; the clips are git-ignored, rebuild them with
// tools/bvh2clip.mjs from a clone of github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset, dataset-1):
//   walk_chimpira (0-3.4 s) | dash_active | punch_normal (0.6-4.3 s) | kick_normal (1.1-3.3 s), on actor417 via scenes/mocap417.js.
//#include scenes/data/mocap_bn_walk.js
//#include scenes/data/mocap_bn_dash.js
//#include scenes/data/mocap_bn_punch.js
//#include scenes/data/mocap_bn_kick.js
globalThis.MOCAP_SHOTS = [
  { clip: 'bn_walk', t0: 0, t1: 3.4, at: V3(-5, 0, 0), yaw: 0, face: 'smug', cam: 'walk' },
  { clip: 'bn_dash', t0: 3.4, t1: 6.2, at: V3(-6, 0, 0), yaw: 0, face: 'determined', cam: 'run', fist: .75 },
  { clip: 'bn_punch', t0: 6.2, t1: 9.9, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95 },
  { clip: 'bn_kick', t0: 9.9, t1: 12.1, at: V3(1.6, 0, 0), yaw: 0, face: 'determined', cam: 'fight', fist: .95 },
];
//#include scenes/mocap417.js
