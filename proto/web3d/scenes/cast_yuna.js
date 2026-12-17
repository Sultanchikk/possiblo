// Paired cast study: Yuna (monk_crush heroine) next to Kirito's main model actor417('K') (proto/web3d/STUDIO417.md).
//   0-3 front, 3/4, profile, back; 4 neutral (hands clasped, warm smile), 5 intent (teasing: one brow up, finger to her chin, weight on a hip),
//   6 recoil (thunder: shoulders up, fists to her chest, wide eyes, blush); 7-9 walk, stop, turn (the ponytail swings and settles).
//   10-14 her c01 poses with Kirito seated cross-legged at the origin facing +X and Yuna kneeling 1.15 m behind him at (-1.15, .3):
//   10.0 seiza smile (10.4-10.7 the 5° head tilt), 10.9 chin on fists, 11.6-12.2 knee-walk in, 12.2 the whisper lean (lip-sync),
//   12.6 hug from behind (declared contact), 13.45-13.85 the chalk hand drawing a stroke; 14.0-15.0 face close-ups, one per 0.1 s:
//   smile, one-brow smirk, wide o, dash, talk, content, happy grin, blank receptionist, anger zigzag, blush pout.
// Stills: node render3d.mjs cast_yuna --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.5 9.4 10.2 10.55 11.4 11.9 12.45 13.25 13.8 14.05 14.15 ... 14.95
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/yuna.js
//#include characters/yuna_poses.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const YU0 = { hz: .9, hy: .022, roll: -.045, hr: .04, LF: [.1, .095], RF: [-.02, -.085], LH: [.15, .045, .755], RH: [.155, -.035, .775], cL: .45, cR: .5, poleL: [-.5, .9, -.2], poleR: [-.5, -.9, -.2], prL: .4, prR: .4 };   // weight on one hip, one knee soft
const YU_FACES = [['normal, level, smile', {}], ['normal, raised, smirk', {}], ['wide, up, o', { blush: .35 }], ['normal, level, dash', {}], ['normal, level, talk', { open: .8 }],
  ['closed, level, smile', {}], ['happy, up, grin', {}], ['blank, level, dash', {}], ['rage, frown, zigzag', {}], ['half, sad, pout', { blush: 1 }]];
let YU_EXTRA = null;
const YU_KSIT = P({ hz: .25, lean: .02, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6] });   // his seated meditation (as scenes/robe417.js)
const study = castStudyMonk417({
  height: 1.75 * .95, dur: 15, robeKirito: true,
  make: home => yuna417('YU', { home }),
  head: a => yunaHead(a),
  poses: { neutral: tkAt(0, YU0), cadence: .9, stride: .95, walkBase: { hz: .9 },
    intent: tkAt(0, { ...YU0, hy: .03, roll: -.05, hr: .1, hyw: .55, LH: [-.04, .2, .93], cL: .55, poleL: [-.8, 1, .2], RH: [.17, -.02, 1.27], cR: .75, ixR: .9, poleR: [-.3, -.9, -.6] }),
    recoil: tkAt(0, { ...YU0, lean: -.13, hp: -.12, shrug: .7, hz: .89, LH: [.15, .07, 1.16], RH: [.16, -.07, 1.18], cL: 1, cR: 1, poleL: [-.4, .7, -.6], poleR: [-.4, -.7, -.6], LF: [.02, .1], RF: [-.16, -.12] }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'half, raised, smirk' : st === 'recoil' ? 'wide, up, o' : 'normal, level, smile';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [-.6, .1] : [0, 0], blush: st === 'recoil' ? .7 : 0 };
  },
  extra: (t, K, C, grade) => {
    // ---- the c01 setup: Kirito seated at the origin facing +X, Yuna kneeling 1.15 m behind him
    K.seat = true; K.root.position.set(0, 0, 0); HOME.K[1] = 0; KEYS.K = [[0, YU_KSIT]];
    C.root.position.set(-1.15, .3, 0); HOME.YU[1] = 0;
    if (!YU_EXTRA) {
      cache.clear(); C.kneel = [[0, yunaSeiza()]]; const KW = K.pose(10), left = KW.shL.clone().sub(KW.shR); left.z = 0; left.normalize();
      const ear = KW.hc.clone().addScaledVector(left, R_HEAD * .98).add(V3(-.01, 0, -.01));
      const S = yunaSeiza(), S2 = yunaTilt(S, 5), CF = yunaChinFists(), WH = yunaWhisper(C, ear, KW.hc), HG = yunaHug(C, KW);
      const chalkP = V3(-.62, .66, 0), CH0 = yunaChalk(C, chalkP, V3(1, .25, 0), 0), CH1 = yunaChalk(C, chalkP, V3(1, .25, 0), 1);
      const preW = Object.assign(yuDeep(WH), { lean: .3, hp: -.05, wR: [0, 0, 0, 0], wL: [0, 0, 0, 0], LH: S.LH, RH: S.RH });
      const k = [[10.0, S], [10.4, S], [10.55, S2, 'back'], [10.75, S2], [10.88, S, 'out'], [10.95, S], [11.2, CF, 'back'], [11.55, CF]];
      k.push(...yunaKneeWalk(11.6, Object.assign(yuDeep(S), { yaw: 0 }), preW, 2, .3));
      k.push([12.35, WH, 'back'], [12.6, WH], [12.95, HG, 'snap'], [13.35, HG], [13.45, CH0, 'out'], [13.85, CH1, 'io'], [14.0, S, 'out'], [15, S]);
      YU_EXTRA = { k, chalkP, ear, CH0 };
      yunaChalkStub(C);
      YU_EXTRA.line = new THREE.Mesh(new THREE.PlaneGeometry(1, .012), new THREE.MeshBasicMaterial({ color: 0xf2eee6, transparent: true, opacity: .92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      scene.add(YU_EXTRA.line);
    }
    C.kneel = YU_EXTRA.k; cache.clear();
    const seg = t < 10.9 ? 'seiza' : t < 11.6 ? 'chin' : t < 12.6 ? 'whisper' : t < 13.4 ? 'hug' : t < 14 ? 'chalk' : 'faces';
    SceneCollision.beat = seg === 'hug' ? { allowCollisionPairs: [['YU.handL', 'K.torso'], ['YU.handR', 'K.torso'], ['YU.forearmL', 'K.torso'], ['YU.forearmR', 'K.torso'], ['YU.forearmL', 'K.head'], ['YU.forearmR', 'K.head'], ['YU.handL', 'K.head'], ['YU.handR', 'K.head']], grapple: [['YU', 'K']] }
      : seg === 'whisper' ? { grapple: [['YU', 'K']], allowCollisionPairs: [['YU.handR', 'YU.head'], ['YU.forearmR', 'YU.head']] } : {};   // the cupped hand touches her own cheek (declared)
    // faces
    K.face = seg === 'hug' ? 'surprised' : { state: 'serious', open: 0 };
    const fi = Math.min(9, Math.max(0, Math.floor((t - 14) / .1 + 1e-6)));
    const talk = seg === 'whisper' && t > 12.3 ? clamp(.5 + .5 * Math.sin((t - 12.3) * 21), 0, 1) * (Math.sin((t - 12.3) * 7.3) > -.3 ? 1 : 0) : 0;
    C.face = seg === 'seiza' ? 'happy, raised, smile' : seg === 'chin' ? 'normal, raised, smirk' : seg === 'whisper' ? 'normal, level, smirk' : seg === 'hug' ? 'closed, level, smile' : seg === 'chalk' ? 'normal, level, smirk' : YU_FACES[fi][0];
    C.live = Object.assign({ blink: Math.abs(t - 11.3) < .05 ? 1 : 0, gaze: seg === 'chalk' ? [-.3, -.8] : seg === 'whisper' ? [-.6, -.2] : [0, 0], open: talk, blush: seg === 'hug' ? .55 : 0 }, seg === 'faces' ? YU_FACES[fi][1] : {});
    if (seg === 'faces') C.live.gaze = [0, 0];
    const KW = K.pose(t), CW = tkPose(C, t);
    // the chalk stub and the line it leaves
    C.o.chalk.visible = seg === 'chalk'; YU_EXTRA.line.visible = seg === 'chalk' && t > 13.45;
    if (seg === 'chalk') { yunaChalkPose(C); const tip = yunaChalkTip(C), s0 = YU_EXTRA.l0 || (YU_EXTRA.l0 = null);
      void s0; const start = YU_EXTRA.chalkP.clone().addScaledVector(V3(1, .25, 0).normalize(), -.06), d = tip.clone().sub(start); d.z = 0; const L = Math.max(.002, d.length());
      YU_EXTRA.line.position.copy(start.clone().addScaledVector(d, .5)).setZ(.003); YU_EXTRA.line.scale.set(L, 1, 1); YU_EXTRA.line.rotation.set(0, 0, Math.atan2(d.y, d.x)); }
    // cameras
    const hc = yunaHead(C);
    if (seg === 'seiza') look(V3(1.0, -2.6, 1.05), V3(-.55, .15, .5), 30);
    else if (seg === 'chin') look(V3(.1, -1.3, .7), V3(-.95, .3, .48), 34);
    else if (seg === 'whisper' || seg === 'hug') look(V3(1.75, -.18, 1.0), V3(-.1, .12, .88), 42);
    else if (seg === 'chalk') look(V3(-.05, 1.95, .5), V3(-.72, .62, .16), 30);
    else look(hc.clone().add(ap(CW.Mh, .78, 0, .02)), hc.clone().add(V3(0, 0, -.02)), 40);
    grade(t, 0);
    return true;
  },
});
