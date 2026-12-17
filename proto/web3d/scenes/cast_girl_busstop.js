// Paired cast study: the bus-stop commuter (monk_crush c03_s016-s017, characters/girl_busstop.js) next to Kirito's main model actor417('K').
//   0-9 the standard study: 0-3 front, 3/4, profile, back; 4 neutral, 5 intent (the shoulder tap reach, head turn: braid and curtain bangs
//   swing), 6 recoil (the shrug); 7-9 walk, stop, turn (the coat skirt flares, the braid and the bag swing and settle).
//   10.0-11.2 c03_s016: Kirito stands with his back to her; she taps his shoulder twice (declared contact), he spins and sprints off.
//   11.2-13.9 c03_s017: she turns to the lens, taps her bare wrist (asking the time) to the empty air, shrugs, then checks her phone.
//   13.9-14.9 face close-ups (0.2 s each), 14.9-15.5 profile and 3/4 close; 15.5-16.6 a full-body head-and-body turn (hair + coat).
// Stills: node render3d.mjs cast_girl_busstop --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6 10.25 10.55 10.9 11.6 12.2 12.9 13.5 14.0 14.2 14.4 14.6 14.8 15.0 15.3 15.8 16.1 16.4
//#include lib/castStudyMonk417.js
//#include characters/yuna.js
//#include characters/girl417_kit.js
//#include characters/girl_busstop.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
let GBX = null;
const GB_FACES = [['half, level, smile', {}], ['normal, raised, o', {}], ['normal, level, talk', { open: .7 }], ['closed, level, smile', {}], ['wide, up, o', { blush: .4 }]];
const study = castStudyMonk417({
  height: 1.75 * .96, dur: 16.6,
  make: home => girlBusstop417('GB', { home }),
  head: a => girlBusstopHead(a),
  poses: { neutral: GB_POSE.stand, cadence: 1.08, stride: 1.12, walkBase: { hz: .9 }, intent: P({ ...GB_POSE.tap(.5), hyw: .45 }), recoil: GB_POSE.shrug },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'normal, level, smile' : st === 'recoil' ? 'half, raised, smirk' : 'half, level, smile';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [-.4, .1] : [0, 0] }; a.phone = false;
  },
  extra: (t, K, C, grade) => {
    const seg = t < 11.2 ? 'tap' : t < 13.9 ? 'ask' : t < 14.9 ? 'faces' : t < 15.5 ? 'prof' : 'turn';
    C.root.position.set(.35, 0, 0); HOME.GB[1] = seg === 'tap' ? 0 : -Math.PI / 2 + .25;
    if (!GBX) {   // place Kirito 0.62 m in front of her, his back to her; find the shoulder point once, aim the tap at it
      K.seat = false; HOME.K[1] = 0; K.root.position.set(.35 + .62 * .96, .06, 0); KEYS.K = [[0, tkAt(0)]]; cache.clear();
      const KW = tkPose(K, 10), shW = KW.shL.clone().add(V3(0, 0, .03)); C.root.updateMatrixWorld(true);
      const l = C.root.worldToLocal(shW.clone()).applyMatrix4(Rz(-0)); GBX = { reach: l.x - .03, up: l.z - (.9 - .8), side: l.y - .025 };
    }
    // keys (her home frame)
    if (seg === 'tap') {
      const T0 = GB_POSE.stand, TP = P({ ...GB_POSE.tap(GBX.reach, GBX.up), RH: [GBX.reach, GBX.side, GBX.up] }), TB = P({ ...TP, RH: [GBX.reach - .05, GBX.side, GBX.up + .02] });
      KEYS.GB = [[10, T0], [10.15, TB, 'out'], [10.22, TP, 'snap'], [10.3, TB, 'out'], [10.37, TP, 'snap'], [10.6, TP], [10.85, P({ ...TP, hp: -.08, shrug: .3 }), 'back'], [11.2, P({ ...GB_POSE.stand, hp: -.06 }), 'out']];
      const kx = .35 + .62 * .96; K.root.position.set(kx, .06, 0); HOME.K[1] = 0;
      KEYS.K = [[10, tkAt(0)], [10.45, tkAt(0)], [10.55, tkAtYaw(0, Math.PI * .5, { hyw: .5, shrug: .4 }), 'snap'], [10.62, tkAtYaw(0, Math.PI, { lean: .2, hyw: 0 }), 'snap'], ...tkRun(10.66, 0, 6, .9, .07, {}, 0).map(([tt, p, e]) => [tt, Object.assign({}, p, { yaw: Math.PI, LF: [-p.LF[0], -p.LF[1]], RF: [-p.RF[0], -p.RF[1]] }), e])];
      K.face = t < 10.55 ? 'idle' : 'surprised';
      K.root.visible = true;
      SceneCollision.beat = { allowCollisionPairs: [['GB.handR', 'K.torso'], ['GB.forearmR', 'K.torso'], ['GB.handR', 'K.head']] };
    } else {
      K.root.visible = false; SceneCollision.beat = {};
      const S = GB_POSE.stand, ph = GB_POSE.phone, W = GB_POSE.wrist, WT = GB_POSE.wristTap, SH = GB_POSE.shrug;
      KEYS.GB = [[11.2, S], [11.45, W, 'back'], [11.6, WT, 'snap'], [11.72, W, 'out'], [11.84, WT, 'snap'], [11.96, W, 'out'], [12.35, W], [12.5, SH, 'back'], [12.85, SH], [13.0, S, 'out'], [13.15, ph, 'out'], [13.9, ph],
        [14.9, S], [15.5, S], [15.7, P({ ...S, yaw: .9, hyw: .5, twist: .25 }), 'back'], [16.1, P({ ...S, yaw: .9, hyw: .5, twist: .25 })], [16.3, P({ ...S, yaw: -.3, hyw: -.4 }), 'back'], [16.6, S]];
    }
    // faces
    const fi = Math.min(4, Math.floor((t - 13.9) / .2 + 1e-6));
    C.phone = seg === 'ask' && t >= 13.05;
    C.face = seg === 'tap' ? 'normal, level, smile' : seg === 'faces' ? GB_FACES[fi][0] : t < 12.4 ? 'normal, raised, o' : t < 13.0 ? 'half, raised, smirk' : seg === 'ask' ? 'half, level, dash' : 'half, level, smile';
    C.live = Object.assign({ blink: Math.abs(t - 12.95) < .04 ? 1 : 0, gaze: seg === 'ask' && t > 13.05 ? [0, -.9] : seg === 'tap' ? [0, -.1] : [0, 0] }, seg === 'faces' ? GB_FACES[fi][1] : {});
    const KW = K.root.visible ? tkPose(K, t) : null; void KW;
    const CW = tkPose(C, t), hc = girlBusstopHead(C);
    // cameras
    if (seg === 'tap') look(V3(.95, -2.9, 1.15), V3(.75, .05, 1.0), 32);
    else if (seg === 'ask') look(V3(.05, -2.6, 1.3), V3(.33, 0, 1.12), 30);
    else if (seg === 'faces') look(hc.clone().add(ap(CW.Mh, .78 * C.scale, 0, .02)), hc.clone().add(V3(0, 0, -.03)), 40);
    else if (seg === 'prof') look(hc.clone().add(t < 15.2 ? ap(CW.Mh, .05, .95, .03) : ap(CW.Mh, .6, .6, .05)), hc.clone().add(V3(0, 0, -.06)), 36);
    else look(V3(.1, -3.4, 1.1), V3(.35, 0, .85), 32);
    grade(t, 0);
    return true;
  },
});
