// Paired cast study: the classmate (monk_crush c03_s016, c03_s018, characters/girl_class.js) next to Kirito's main model actor417('K').
//   0-9 the standard study: 0-3 front, 3/4, profile, back; 4 neutral, 5 intent (the small wave + head tilt), 6 recoil (startled, hands
//   up); 7-9 walk, stop, turn (layers, ahoge, skirt pleats and the backpack charm swing and settle).
//   10.0-11.8 c03_s018: medium, she waves "hi" with her left hand (the wrist rocks), turned to the vending machine off screen left.
//   11.8-12.8 thumbs under the straps, a quick look left-right (hair layers + ahoge whip). 12.8-13.8 face close-ups (0.2 s each);
//   13.8-14.4 profile, 3/4 and back close-ups; 14.4-15.6 a bouncy little step forward and stop.
// Stills: node render3d.mjs cast_girl_class --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6 10.3 10.9 11.5 12.05 12.3 12.6 12.9 13.1 13.3 13.5 13.7 13.9 14.1 14.3 14.8 15.2
//#include lib/castStudyMonk417.js
//#include characters/yuna.js
//#include characters/girl417_kit.js
//#include characters/girl_class.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const GC_FACES = [['happy, level, smile', {}], ['normal, up, grin', {}], ['wide, up, o', { blush: .5 }], ['normal, sad, pout', {}], ['closed, level, laugh', {}]];
const study = castStudyMonk417({
  height: 1.75 * .92, dur: 15.6,
  make: home => girlClass417('GC', { home }),
  head: a => girlClassHead(a),
  poses: { neutral: GC_POSE.stand, cadence: .9, stride: .92, walkBase: { hz: .9 }, intent: P({ ...GC_POSE.wave(0), hyw: .35 }),
    recoil: P({ ...GC0, lean: -.1, hp: -.12, shrug: .6, hz: .89, LH: [.17, .09, 1.2], RH: [.18, -.09, 1.22], cL: .25, cR: .25, prL: -1, prR: -1, poleL: [-.4, .7, -.6], poleR: [-.4, -.7, -.6], LF: [.02, .1], RF: [-.15, -.11] }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'happy, level, smile' : st === 'recoil' ? 'wide, up, o' : 'normal, level, smile';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [-.3, .1] : [0, 0], blush: st === 'recoil' ? .4 : 0 };
  },
  extra: (t, K, C, grade) => {
    const seg = t < 11.8 ? 'wave' : t < 12.8 ? 'look' : t < 13.8 ? 'faces' : t < 14.4 ? 'close' : 'step';
    K.root.visible = false; C.root.position.set(0, 0, 0); HOME.GC[1] = -Math.PI / 2 + (seg === 'wave' ? -.45 : .35);   // c03_s018: she faces the vending machine at screen left
    const S = GC_POSE.stand, W = GC_POSE.waveL, ST = GC_POSE.straps;
    const k = [[10, S], [10.3, W(0), 'back']];
    for (let i = 1; i <= 8; i++) k.push([10.3 + i * .16, W(i % 2), 'io']);
    k.push([11.65, S, 'out'], [11.95, ST, 'back'], [12.15, P({ ...ST, hyw: .7, twist: .1 }), 'snap'], [12.4, P({ ...ST, hyw: .7, twist: .1 })], [12.52, P({ ...ST, hyw: -.6, twist: -.1 }), 'snap'], [12.75, ST, 'back'], [13.8, S]);
    k.push([14.4, S]); for (const [tt, p, e] of tkWalk(14.45, 0, 2, .26, .22, { hz: .9 })) k.push([tt, Object.assign({}, p, { hy: -.018 }), e === 'lin' ? 'out' : e]);
    k.push([15.6, tkAt(.52, GC0)]);
    KEYS.GC = k;
    const fi = Math.min(4, Math.floor((t - 12.8) / .2 + 1e-6));
    C.face = seg === 'wave' ? (t < 10.3 ? 'normal, level, smile' : 'happy, level, smile') : seg === 'look' ? 'normal, up, smile' : seg === 'faces' ? GC_FACES[fi][0] : 'normal, level, smile';
    C.live = Object.assign({ blink: Math.abs(t - 11.9) < .04 ? 1 : 0, gaze: seg === 'look' ? [t < 12.45 ? .7 : -.7, 0] : seg === 'wave' ? [.2, 0] : [0, 0] }, seg === 'faces' ? GC_FACES[fi][1] : {});
    const CW = tkPose(C, t), hc = girlClassHead(C);
    if (seg === 'wave' || seg === 'look') look(V3(-.15, -2.7, 1.3), V3(-.02, 0, 1.08), 30);
    else if (seg === 'faces') look(hc.clone().add(ap(CW.Mh, .75 * C.scale, 0, .02)), hc.clone().add(V3(0, 0, -.03)), 40);
    else if (seg === 'close') { const k2 = Math.floor((t - 13.8) / .2 + 1e-6); look(hc.clone().add(k2 === 0 ? ap(CW.Mh, .03, .9, .04) : k2 === 1 ? ap(CW.Mh, .62, .55, .05) : ap(CW.Mh, -1.3, -.35, -.2)), hc.clone().add(V3(0, 0, k2 === 2 ? -.3 : -.05)), k2 === 2 ? 30 : 36); }
    else look(V3(.3, -3.2, 1.0), V3(.3, 0, .8), 32);
    grade(t, 0);
    return true;
  },
});
