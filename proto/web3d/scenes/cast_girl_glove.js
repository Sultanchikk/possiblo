// Paired cast study: the winter girl (monk_crush c03_s016, c03_s019, characters/girl_glove.js) next to Kirito's main model actor417('K').
//   0-9 the standard study: 0-3 front, 3/4, profile, back; 4 neutral, 5 intent (holding the mitten up, head tilt), 6 recoil (startled);
//   7-9 walk, stop, turn (the pom, the wavy hair and the front locks answer every step).
//   10.0-11.6 c03_s016: two small steps, the left mitten slips off at 10.45 and tumbles to the ground; she reaches after it (bare hand).
//   11.6-12.8 c03_s019: the mitten back in her hands at her chest, a happy little bow ("thank you") to his back, then she looks after him.
//   12.8-13.8 face close-ups (0.2 s each); 13.8-14.4 profile, 3/4, back close; 14.4-15.6 a hop of joy (anticipation, air, landing).
// Stills: node render3d.mjs cast_girl_glove --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6 10.3 10.55 10.75 11.2 11.9 12.2 12.6 12.9 13.1 13.3 13.5 13.7 13.9 14.1 14.3 14.75 14.95 15.2
//#include lib/castStudyMonk417.js
//#include characters/yuna.js
//#include characters/girl417_kit.js
//#include characters/girl_glove.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const GG_FACES = [['happy, level, smile', {}], ['normal, up, o', {}], ['closed, level, laugh', { blush: .4 }], ['wide, up, o', { blush: .6 }], ['normal, sad, pout', {}]];
const study = castStudyMonk417({
  height: 1.75 * .93, dur: 15.6,
  make: home => girlGlove417('GG', { home }),
  head: a => girlGloveHead(a),
  poses: { neutral: GG_POSE.stand, cadence: .86, stride: .85, walkBase: { hz: .9 }, intent: P({ ...GG_POSE.hold, hyw: .45 }),
    recoil: P({ ...GG0, lean: -.12, hp: -.12, shrug: .6, hz: .89, LH: [.17, .09, 1.18], RH: [.18, -.09, 1.2], cL: .8, cR: .8, poleL: [-.4, .7, -.6], poleR: [-.4, -.7, -.6], LF: [.02, .1], RF: [-.15, -.11] }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'happy, level, smile' : st === 'recoil' ? 'wide, up, o' : 'normal, level, smile';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [-.4, .1] : [0, 0], blush: st === 'recoil' ? .5 : 0 };
    a.glove = st === 'intent' ? 'held' : null;
  },
  extra: (t, K, C, grade) => {
    const seg = t < 11.6 ? 'drop' : t < 12.8 ? 'thanks' : t < 13.8 ? 'faces' : t < 14.4 ? 'close' : 'hop';
    K.root.visible = false; C.root.position.set(-.3, 0, 0); HOME.GG[1] = -Math.PI / 2 + .45;
    const S = GG_POSE.stand, k = [[10, S]];
    for (const [tt, p, e] of tkWalk(10.05, 0, 2, .22, .2, { hz: .9, LH: GG0.LH, RH: GG0.RH })) k.push([tt, Object.assign({}, p, { cL: .5, cR: .5, prL: .5, prR: .5, poleL: GG0.poleL, poleR: GG0.poleR }), e === 'lin' ? 'out' : e]);
    const x2 = .44, at = p => P({ ...p, hx: x2 + (p.hx || 0), LF: [p.LF[0] + x2, p.LF[1]], RF: [p.RF[0] + x2, p.RF[1]] });
    k.push([10.5, at({ ...GG_POSE.drop }), 'snap'], [10.75, at({ ...GG_POSE.drop, hp: .25 }), 'out'], [10.95, at({ ...GG_POSE.reach }), 'back'], [11.4, at({ ...GG_POSE.reach })], [11.6, at({ ...GG_POSE.hold }), 'out'],
      [11.85, at({ ...GG_POSE.hold }), 'out'], [12.0, at({ ...GG_POSE.bow }), 'back'], [12.25, at({ ...GG_POSE.bow })], [12.4, at({ ...GG_POSE.hold }), 'back'], [12.55, at({ ...GG_POSE.hold, hyw: -.6, twist: -.12 }), 'back'], [12.8, at({ ...GG_POSE.hold, hyw: -.6, twist: -.12 })],
      [12.85, at(S)], [14.4, at(S)], [14.6, at({ ...GG_POSE.crouch }), 'out'], [14.75, at({ ...GG_POSE.air }), 'snap'], [14.92, at({ ...GG_POSE.air, hz: 1.14 }), 'out'], [15.08, at({ ...GG_POSE.crouch, hz: .83 }), 'in'], [15.3, at(S), 'back'], [15.6, at(S)]);
    KEYS.GG = k;
    C.glove = seg === 'drop' ? (t < 10.45 ? null : 'dropped') : seg === 'thanks' ? 'held' : null;
    C.gloveDrop = { t0: 10.45, dur: .45 };
    if (!C.gloveAt) { C.root.updateMatrixWorld(true); C.gloveAt = C.root.localToWorld(ap(Rz(HOME.GG[1]), .44 + .52, .17, 0)); C.gloveAt.z = 0; }
    const fi = Math.min(4, Math.floor((t - 12.8) / .2 + 1e-6));
    C.face = seg === 'drop' ? (t < 10.5 ? 'normal, level, smile' : 'wide, up, o') : seg === 'thanks' ? (t < 12.45 ? 'happy, level, smile' : 'normal, up, smile') : seg === 'faces' ? GG_FACES[fi][0] : seg === 'hop' ? 'happy, up, laugh' : 'normal, level, smile';
    C.live = Object.assign({ blink: Math.abs(t - 11.62) < .04 ? 1 : 0, gaze: seg === 'drop' && t > 10.5 ? [.3, -.8] : seg === 'thanks' && t > 12.45 ? [-.7, 0] : [0, 0], blush: seg === 'thanks' ? .35 : 0 }, seg === 'faces' ? GG_FACES[fi][1] : {});
    SceneCollision.beat = seg === 'thanks' ? { allowCollisionPairs: [['GG.handL', 'GG.head'], ['GG.handR', 'GG.head']] } : {};
    const CW = tkPose(C, t), hc = girlGloveHead(C);
    if (seg === 'drop') look(V3(.05, -3.4, 1.0), V3(.1, 0, .8), 30);
    else if (seg === 'thanks') look(V3(-.05, -2.7, 1.3), V3(.05, 0, 1.1), 30);
    else if (seg === 'faces') look(hc.clone().add(ap(CW.Mh, .75 * C.scale, 0, .02)), hc.clone().add(V3(0, 0, -.03)), 40);
    else if (seg === 'close') { const k2 = Math.floor((t - 13.8) / .2 + 1e-6); look(hc.clone().add(k2 === 0 ? ap(CW.Mh, .03, .95, .04) : k2 === 1 ? ap(CW.Mh, .62, .58, .05) : ap(CW.Mh, -1.4, -.35, -.25)), hc.clone().add(V3(0, 0, k2 === 2 ? -.35 : -.05)), k2 === 2 ? 30 : 36); }
    else look(V3(.1, -3.3, 1.05), V3(.1, 0, .85), 32);
    grade(t, 0);
    return true;
  },
});
