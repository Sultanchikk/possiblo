// Paired cast study: the café girls (monk_crush c03_s010-s015, characters/cafe_girl.js) next to Kirito's main model actor417('K').
//   0-9 the standard study with seed 0 (Mio): 0-3 front, 3/4, profile, back; 4 neutral, 5 intent (a little two-finger wave + head turn: the bob
//   swings), 6 recoil (startled, hands to the chest); 7-9 walk, stop, turn.
//   10.0-11.4 the three seeds in a line-up, front, head turns at 10.6 / 11.0 (bob, pigtails, curls swing and settle); Kirito at the end for height.
//   11.4-12.8 the line-up at three-quarter, head turns the other way.
//   12.8-15.0 the café table (c03_s010-s015): seated, milkshakes; 12.8 Mio waves, Rin laughs, Nana checks her phone; 13.8 Mio sips (the straw
//   finds her lips), 14.3 all three stare at the lens with one shared sweat drop (stickers417).
//   15.0-15.9 face close-ups (0.3 s each), 15.9-16.8 profiles (0.3 s each).
// Stills: node render3d.mjs cast_cafe_girl --stills <dir> 0.5 1.5 2.5 3.5 4.5 5.5 6.5 7.6 8.8 9.6 10.3 10.75 11.2 11.9 12.4 13.3 14.0 14.7 15.1 15.4 15.7 16.0 16.3 16.6
//#include lib/castStudyMonk417.js
//#include characters/yuna.js
//#include characters/girl417_kit.js
//#include characters/cafe_girl.js
//#include lib/stickers417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
let CG = [], CG_EX = null, CG_ST = null;
const cgWin = (t, a, b) => t >= a && t < b;
const study = castStudyMonk417({
  height: 1.75 * .94, dur: 16.8,
  make: home => { CG = [0, 1, 2].map(s => cafeGirl417('CG' + s, s, { home: s === 0 ? home : [V3(0, 0, 0), -Math.PI / 2] })); return CG[0]; },
  head: a => cafeGirlHead(a),
  poses: { neutral: CAFE_POSE.stand[0], cadence: .95, stride: .9, walkBase: { hz: .9 },
    intent: P({ ...CAFE_POSE.stand[0], hyw: .5, hr: .08, RH: [.16, -.16, 1.36], cR: .55, ixR: 1, prR: -.3, poleR: [-.3, -1, -.5], LH: [.1, .1, .8] }),
    recoil: P({ ...CAFE_POSE.stand[0], lean: -.12, hp: -.1, shrug: .6, hz: .89, LH: [.16, .07, 1.17], RH: [.17, -.07, 1.19], cL: .8, cR: .8, poleL: [-.4, .7, -.6], poleR: [-.4, -.7, -.6], LF: [.02, .1], RF: [-.15, -.11] }) },
  face: (a, st, t) => {
    for (let i = 1; i < 3; i++) CG[i].root.visible = false;
    a.face = st === 'intent' ? 'happy, up, smile' : st === 'recoil' ? 'wide, up, o' : 'normal, level, smile';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [-.5, .1] : [0, 0], blush: st === 'recoil' ? .5 : 0 };
  },
  extra: (t, K, C, grade) => {
    if (!CG_EX) {   // build the café set once (table, chairs, milkshakes)
      const mk = tkMk(1), G = new THREE.Group(); scene.add(G);
      const wood = cel417('#c89f74', '#6b4a2e', '#9c7652', .3), metal = cel417('#3a3d44', '#121317', '#25272c', .8), marble = cel417('#f1ede6', '#a9a39a', '#d6d0c6', .3);
      const top = mk.tube(.42, .42, .03, marble, .8, 40); top.position.set(0, 0, .69); G.add(top);
      const edge = mk.torus(.42, .012, metal, .4); edge.position.z = .705; G.add(edge);
      const ped = mk.tube(.03, .03, .67, metal, .6); G.add(ped); const base = mk.tube(.16, .16, .02, metal, .6); G.add(base);
      const seats = [[155, 0], [90, 1], [25, 2]].map(([deg, s]) => { const th = deg * Math.PI / 180, r = .66, p = V3(r * Math.cos(th), r * Math.sin(th), 0), sc = CG[s].scale, sz = .42 * sc;
        const ch = new THREE.Group(); G.add(ch); ch.position.copy(p); ch.rotation.z = th;   // the chair faces the table (-x local = toward the centre)
        const seat = mk.tube(.2, .2, .035, wood, .7, 32); seat.position.z = sz - .035; ch.add(seat);
        for (const [x, y] of [[.13, .13], [.13, -.13], [-.13, .13], [-.13, -.13]]) { const l = mk.cap(sz - .03, .013, .011, metal, .4); l.position.set(x, y, 0); ch.add(l); }
        const bk = mk.torus(.19, .012, wood, .45, Math.PI); bk.position.set(.16, 0, sz + .3); bk.rotation.set(Math.PI / 2, Math.PI / 2, 0); ch.add(bk);
        for (const y of [-.12, .12]) { const st2 = mk.cap(.32, .012, .012, wood, .4); st2.position.set(.17, y, sz - .02); ch.add(st2); }
        const cup = cafeCup417(mk, ['#c9f0dd', '#f3b8cf', '#f8e0b8'][s]); G.add(cup); cup.position.copy(p.clone().multiplyScalar(.45)).setZ(.705);
        return { th, p, sz, cup }; });
      CG_EX = { G, seats };
      CG_ST = stickers417(cv.width, cv.height);
    }
    const seg = t < 11.4 ? 'line' : t < 12.8 ? 'line34' : t < 15 ? 'table' : 'close';
    CG_EX.G.visible = seg === 'table';
    K.root.visible = seg === 'line' || seg === 'line34';
    for (const a of CG) { a.root.visible = true; a.phone = null; a.cup = null; a.sip = 0; a.seat = null; }
    if (seg !== 'table') {   // line-up (and the close-ups use the same marks)
      const yaw = seg === 'line34' ? -Math.PI / 2 + .8 : -Math.PI / 2, dirT = seg === 'line34' ? -1 : 1, t0 = seg === 'line34' ? 11.4 : 10;
      CG.forEach((a, i) => { a.root.position.set((i - 1) * .95, 0, 0); HOME[a.id][1] = yaw;
        const S = CAFE_POSE.stand[i], T = P({ ...S, hyw: dirT * .75, twist: dirT * .12, hr: S.hr + .06 }), d = .05 * i;
        KEYS[a.id] = seg === 'close' ? [[0, S]] : [[t0, S], [t0 + .5 + d, S], [t0 + .62 + d, T, 'snap'], [t0 + .95 + d, T], [t0 + 1.07 + d, S, 'snap'], [t0 + 1.4, S]];
        a.face = ['normal, level, smile', 'happy, level, smile', 'half, level, smirk'][i]; a.live = { blink: 0, gaze: [dirT * .5, 0] }; });
      K.seat = false; K.root.position.set(-2.1, 0, 0); HOME.K[1] = yaw; KEYS.K = [[0, tkAt(0)]]; K.face = 'idle';
    } else {   // the café table
      CG.forEach((a, i) => { const S = CG_EX.seats[i]; a.root.position.copy(S.p); HOME[a.id][1] = S.th + Math.PI; a.seat = .42; });
      const [m0, m1, m2] = CG, sit = CAFE_POSE.sit;
      const wv = (y) => P({ ...CAFE_POSE.sitWave, RH: [.32, y, 1.24] });
      KEYS[m0.id] = [[12.8, sit], [13.0, wv(-.26), 'back'], [13.15, wv(-.16)], [13.3, wv(-.27)], [13.45, wv(-.16)], [13.62, wv(-.26)], [13.8, sit, 'out'], [13.95, CAFE_POSE.sitSip, 'out'], [14.3, CAFE_POSE.sitSip], [14.42, CAFE_POSE.sitStare, 'snap'], [15, CAFE_POSE.sitStare]];
      const lg = k => P({ ...CAFE_POSE.sitLaugh, shrug: .35 - .15 * k, hp: -.22 + .06 * k });
      KEYS[m1.id] = [[12.8, sit], [12.98, lg(0), 'back'], [13.1, lg(1)], [13.22, lg(0)], [13.34, lg(1)], [13.46, lg(0)], [13.6, lg(1)], [13.85, sit, 'out'], [14.3, sit], [14.42, CAFE_POSE.sitStare, 'snap'], [15, CAFE_POSE.sitStare]];
      KEYS[m2.id] = [[12.8, CAFE_POSE.sitPhone], [14.3, CAFE_POSE.sitPhone], [14.42, CAFE_POSE.sitStare, 'snap'], [15, CAFE_POSE.sitStare]];
      const stare = t >= 14.42;
      m0.face = stare ? 'normal, raised, dash' : t < 13.8 ? 'happy, level, smile' : 'closed, level, smile'; m0.live = { gaze: stare ? [0, 0] : [-.3, 0], blink: 0 };
      m0.cup = t >= 13.85 && t < 14.42 ? 'R' : null; m0.sip = clamp((t - 13.95) / .2, 0, 1) * (t < 14.36 ? 1 : 0);
      m1.face = stare ? 'normal, raised, dash' : t < 13.85 ? 'happy, up, laugh' : 'normal, level, smile'; m1.live = { gaze: [0, 0], blink: 0, blush: t < 13.85 ? .3 : 0 };
      m2.face = stare ? 'normal, raised, dash' : 'half, level, smile'; m2.live = { gaze: stare ? [0, 0] : [0, -.8], blink: 0 }; m2.phone = stare ? null : 'R';
      for (const [i, S] of CG_EX.seats.entries()) S.cup.visible = !(i === 0 && CG[0].cup);
    }
    if (seg === 'close') { for (const a of CG) a.face = 'normal, level, smile'; }
    const ci = seg === 'close' ? Math.min(2, Math.floor(((t - 15) % .9) / .3 + 1e-6)) : -1, prof = t >= 15.9;
    if (seg === 'close') { const faces = prof ? ['normal, level, smile', 'happy, level, smile', 'normal, raised, smirk'] : ['happy, level, smile', 'happy, up, laugh', 'half, raised, smirk'];
      CG.forEach((a, i) => { a.face = faces[i]; a.live = { gaze: [0, 0], blink: 0 }; a.root.visible = i === ci; }); }
    const KW = K.root.visible ? tkPose(K, t) : null; void KW;
    const W = CG.map(a => tkPose(a, t));
    // cameras
    if (seg === 'line' || seg === 'line34') look(V3(-.5, -4.6, 1.05), V3(-.5, 0, .82), 32);
    else if (seg === 'table') look(V3(.2, -2.25, 1.38), V3(0, .2, .8), 30);
    else { const a = CG[ci], hc = cafeGirlHead(a), Mh = W[ci].Mh, k = a.scale;
      look(hc.clone().add(prof ? ap(Mh, .02, .9 * k, .02 * k) : ap(Mh, .78 * k, 0, .02 * k)), hc.clone().add(V3(0, 0, -.04)), prof ? 34 : 40); }
    grade(t, 0);
    if (seg === 'table' && t >= 14.42) {   // one shared sweat drop over the three of them
      const hc = cafeGirlHead(CG[1]).add(V3(.16, 0, .14)), p = hc.project(cam), x = (p.x + 1) / 2 * cv.width, y = (1 - p.y) / 2 * cv.height;
      CG_ST.sweatDrop(x, y, 1.1, t - 14.42, 30);
    }
    return true;
  },
});
