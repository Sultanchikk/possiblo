// Paired cast study: picnic_friend (seed 0, the laugher) next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_picnic_friend
// 0-3 standing turnaround; 4 neutral (sits hugging her knees), 5 intent (the laugh: head back, hand on chest), 6 recoil (the wave);
// 7-9 walk, stop, turn; 10.0-10.9 extra: all four seeds on the blanket (laugh, wave, clap, knee slap) as in c11_s021.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/picnic_friend.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const PF_X = [];
globalThis.STUDY = { id: 'picnic_friend', make: () => picnicFriend417('PF', 0),
  neutral: 'normal, level, smile', intent: 'happy, raised, teeth', recoil: 'happy, level, smile',
  pose: (CS, t) => { if (t < 10) return; for (const c of PF_X) poseChar(c, t); } };
//#include scenes/castStudyEarth.js
{ // seated close-ups (4-6) on the spot where she stood; she stands up again for the walk
  const K = KEYS.PF, keep = K.filter(k => k[0] < 3.9 || k[0] > 6.9), sit = (o = {}) => P(Object.assign({}, PICNIC_POSES.sit, o));
  KEYS.PF = keep.filter(k => k[0] < 3.9).concat([[3.96, keep[1][1]], [3.98, sit()], [4.4, P(PICNIC_POSES.laugh), 'out'], [5.4, P(Object.assign({}, PICNIC_POSES.laugh, { hp: -.2, lean: -.26 }))], [5.55, P(PICNIC_POSES.wave), 'snap']]);
  picnicWaveKeys(KEYS.PF, 5.75, 4); KEYS.PF.push([6.9, sit()]);
  KEYS.PF = KEYS.PF.concat(keep.filter(k => k[0] > 6.9));
  KEYS.PF.push([9.97, KEYS.PF[KEYS.PF.length - 1][1]], [9.99, sit({ yaw: 0 })], [10.15, P(PICNIC_POSES.laugh), 'out'], [10.9, P(Object.assign({}, PICNIC_POSES.laugh, { hp: -.2 }))]);
  const blanket = picnicBlanket417(1.7, 1.4); blanket.position.set(.95, .55, 0); scene.add(blanket); blanket.visible = false;
  const seats = [[.65, .95], [.15, .55], [1.2, .95], [1.7, .55]], ctr = V3(.95, -.4, 0);
  const acts = [null, 'wave', 'clap', 'slap'];
  for (let i = 1; i < 4; i++) {
    const c = picnicFriend417('PF' + i, i), yaw = Math.atan2(ctr.y - seats[i][1], ctr.x - seats[i][0]);
    EK.home(c, V3(seats[i][0], seats[i][1], 0), yaw); c.root.visible = false; PF_X.push(c);
    const K2 = KEYS['PF' + i] = [[0, P(PICNIC_POSES.sit)], [10.0, P(PICNIC_POSES.sit)]];
    if (acts[i] === 'wave') picnicWaveKeys(K2, 10.15, 4, { lean: -.15 });
    else if (acts[i] === 'clap') for (let j = 0; j < 4; j++) K2.push([10.15 + j * .18, P(Object.assign({}, PICNIC_POSES.clap, j % 2 ? { LH: [.36, .09, 1.2], RH: [.36, -.09, 1.2] } : {}))]);
    else K2.push([10.2, P(PICNIC_POSES.slap), 'out'], [10.4, P(Object.assign({}, PICNIC_POSES.slap, { RH: [.38, -.16, 1.1] }))], [10.55, P(PICNIC_POSES.slap), 'snap']);
    const FX = new FaceActing417({ fps: 30, shots: [] }, c.who, { keys: [{ t: 0, face: 'happy, level, smile' }, { t: 10.15, face: i === 2 ? 'happy, raised, smile' : 'happy, raised, teeth' }] });
    c.faceAt = t => FX.sample(t);
  }
  const rf0 = window.renderFrame;
  window.renderFrame = t => {
    const grp = t >= 10; blanket.visible = grp; for (const c of PF_X) c.root.visible = grp;
    if (!grp) return rf0(t);
    cache.clear();
    HOME.K[1] = 0; HOME.K[0].set(-3.3, .9, 0); EK.home(CS, V3(seats[0][0], seats[0][1], 0), Math.atan2(ctr.y - seats[0][1], ctr.x - seats[0][0]));
    poseChar(KS, t); poseChar(CS, t); for (const c of PF_X) poseChar(c, t);
    look(V3(-.6, -3.4, 1.55), V3(.85, .55, .45), 34);
    finishS(t, 0);
  };
}
window.DUR = 11;
