// characters/police_real.js: Earth police (tartarus c11 s023: a police car rolls past slowly, lights off; c10 s058 investigators).
// Original build on the 417 rig (earthkit417). BIBLE §5 'police_real': plain uniforms, NO patch, no badge, no real insignia, no lettering.
// Design sheet (one role, two seeded builds, each a whole person)
// - Role: the ordinary law of an ordinary morning: not a threat any more; he does not even turn his head to them.
// - Centre of gravity: low and settled in the heels, chest out over the duty belt; moves deliberately, weight first, then the head.
// - Seed 0 (the driver): 1.05 x Kirito; a WIDE SQUARE head (flat cheeks, heavy jaw line), a broad push-broom moustache, small level
//   eyes under thick straight brows; a thick neck; a barrel chest with a small belly over the belt.
// - Seed 1 (his partner): 0.97 x Kirito; an oval head, a low bun at the nape under the cap, lashes, a straight mouth.
// - Silhouette at thumbnail size: the peaked cap (flat crown, black visor) on a dark column with a wide belt line and the radio bump on
//   the LEFT shoulder; nothing else on Earth wears a peaked cap.
// - Expression range: neutral and unreadable (level lids, dash mouth), a short nod, a tired squint (frown), a raised brow; a smile is rare.
// - Garment construction: a plain dark-navy long-sleeve uniform shirt with two buttoned breast-pocket flaps, plain shoulder straps
//   (no rank, no badge, no patch), a dark tie on seed 0, an open collar on seed 1; navy trousers with a thin side seam; black lace-up
//   boots; a black duty belt with plain pouches, a cuff case and a closed holster shape on the right; the peaked cap has a navy crown,
//   a plain PALE-SILVER band (the one accent; nothing printed on it) and a black visor.
// - Asymmetric detail: the shoulder radio with a coiled cord on the LEFT; a notebook edge in the right breast pocket; seed 0 a wedding band.
// - Material response: the twill shirt with a faint weave, the belt and the visor glossy (high rim), boots matte.
// - Signature gesture: thumbs hooked in the duty belt; two fingers to the shoulder radio, head tilted to it (POLICE_POSES.radio);
//   the flat palm "move along" (POLICE_POSES.palm).
// - Walk rhythm: slow, heavy heel strikes, arms held a little away from the belt.
// Contract: policeReal417(who = 'PO', seed = 0) -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample;
//   ch.cap (bool, default true). Poses (rig units): POLICE_POSES.belt (rest: thumbs in the belt), .radio, .palm, .drive (seated, hands on a
//   wheel ahead at chest height; hip height hz .5, the scene sets the seat and the car).
const POLICE_POSES = {
  belt: { LH: [.1, .17, .84], RH: [.1, -.17, .84], cL: .55, cR: .55, prL: .5, prR: .5 },
  radio: { LH: [.08, .17, .84], RH: [.26, .14, 1.38], cR: .55, ixR: .6, hyw: .32, hr: .16, hp: .08, poleR: [-.3, -1, -.6] },
  palm: { RH: [.46, -.12, 1.34], cR: 0, prR: -1.5, wfR: -.6, lean: .04, hp: -.04, LH: [.1, .17, .84], cL: .55 },
  drive: { hz: .5, lean: -.06, twist: 0, LF: [.5, .12], RF: [.5, -.12], LH: [.42, .17, .97], RH: [.42, -.17, .97], cL: .7, cR: .7, poleL: [-.4, 1, -.6], poleR: [-.4, -1, -.6], idle: 1, stepH: 0 },
};
function policeReal417(who = 'PO', seed = 0) {
  const C = EK.C, cloth = EK.cloth, v = ((seed % 2) + 2) % 2; let CH = null;
  const navy = C('#232c42', '#0a0e18', '#182032', .5, cloth('poshirt', '#ffffff', { weave: 1, rep: [4, 4], speck: 600, seed: 2301 }));
  const navyT = C('#1e2638', '#080c14', '#151c2a', .45, cloth('potrou', '#ffffff', { weave: 1, rep: [3, 3], seed: 2302 }));
  const gloss = C('#141418', '#040405', '#0c0c0e', 1.2), silver = C('#c8ccd4', '#6a6e78', '#9aa0aa', .8);
  const D = {
    s: [1.05, .97][v], skin: ['#1d191d', '#09080a'], head: { sc: [[1.1, 1.04, .98], [.95, .94, 1.06]][v] }, neck: [[.08, .062], [.11, .045]][v],
    chest: [[.3, .46, .58, .1, .14, .14], [.25, .39, .54, .08, .26]][v], top: navy, sleeveR: [.1, .088][v], pants: navyT, pantR: [.098, .082, .074, .066],
    shoeMat: C('#121214', '#040405', '#0a0a0c', .9), shoe: [.122, .054, .062], lace: C('#2a2a30', '#0a0a0c'), cuffMat: C('#1a2236', '#06080e'),
    face: {
      mats: EK.faceMats('#efeae0', '#efeae0', '#14101a', '#ffffff', '#a07070'),
      eyeR: [.019, .024][v], eyeH: [.72, .88][v], eyeX: [.07, .062][v], eyeY: [-.004, .0][v], pupil: .62, lid: [.25, .12][v], lidLine: 1,
      noBrow: 1, browW: [.05, .034][v], browT: [.022, .012][v], browY: .004, mouthY: [-.118, -.1][v], mouthW: [1.0, 1.0][v], line: .015,
      nose: v ? quad([.004, -.03], [.012, -.05], [0, -.055], 8) : null,
      extra(F, S, LW) {
        // the role's own straight brows (thick on seed 0, thin on seed 1); the inner ends follow the acting tilt
        const tilt = (S.look && S.look.brow ? S.look.brow[1] : 0) || 0, ex = [.07, .062][v], by = [-.004, 0][v] + [.019 * .72, .024 * .88][v] + .018 + (S.brow || 0) * .25;
        for (const sd of [-1, 1]) F.stroke(quad([sd * (ex - .036), by - tilt * .5], [sd * ex, by + .003 - tilt * .2], [sd * (ex + .04), by - .002], 10), [.017, .011][v], [.012, .007][v], 0, .0044);
        if (v === 0) {   // the push-broom moustache: a solid bar with a ragged lower edge, over the mouth
          for (const sd of [-1, 1]) F.stroke(quad([sd * .006, -.062], [sd * .034, -.06], [sd * .058, -.08], 10), .02, .011, 0, .0044);   // a drooping moustache, two strokes, clear of the mouth
        } else for (const sd of [-1, 1]) F.stroke([[sd * (.062 + .02), .03], [sd * (.062 + .032), .038]], LW * .5, LW * .3, 0, .0045);   // seed 1: lashes
      },
    },
    build(o, k) {
      const sc = D.head.sc;
      // hair under the cap: seed 0 a short back-and-sides, seed 1 a low bun at the nape
      o.hair = k.shell(R_HEAD * 1.015, C('#1a1618', '#060506', null, .4), Math.PI * .45, Math.PI * 1.1, .6, 1.35); o.hair.scale.set(...sc); o.head.add(o.hair);
      if (v === 1) { o.bun = k.oval(.06, .07, .05, C('#1a1214', '#060405', null, .6), .6); o.bun.position.set(-.2, 0, -.06); o.head.add(o.bun); }
      for (const sd of [-1, 1]) { const ear = k.oval(.024, .014, .036, k.skin, .6); ear.position.set(-.012, sd * .214 * sc[1], -.025); o.head.add(ear); }
      // the peaked cap (no badge, nothing printed): crown, top, plain silver band, glossy visor
      o.cap = new THREE.Group(); o.head.add(o.cap); o.cap.position.set(-.012, 0, .112 * sc[2]);
      const crown = k.tube(.215 * Math.max(sc[0], sc[1]), .205 * Math.max(sc[0], sc[1]), .08, navy, .7); o.cap.add(crown);
      const topD = k.oval(.25 * Math.max(sc[0], sc[1]), .25 * Math.max(sc[0], sc[1]), .03, navy, .8); topD.position.set(.012, 0, .1); topD.scale.x = 1.04; o.cap.add(topD);
      const bandR = k.M2(new THREE.TorusGeometry(.214 * Math.max(sc[0], sc[1]), .016, 8, 44), silver, .3); bandR.scale.set(1, 1, 1.3); bandR.position.z = .022; o.cap.add(bandR);
      const visor = k.oval(.12, .17, .012, gloss, .6, (x, y, z) => [x, y, z - 1.2 * x * x]); visor.position.set(.2 * sc[0], 0, -.004); visor.rotation.y = .14; o.cap.add(visor);
      o.cap.scale.set(sc[0] / Math.max(sc[0], sc[1]), sc[1] / Math.max(sc[0], sc[1]), 1);
      // shirt: pocket flaps with buttons, plain shoulder straps, tie (seed 0) or open collar (seed 1), placket
      const dy = D.chest[1] / 2, dx = D.chest[0] / 2;
      for (const sd of [-1, 1]) {
        const pk = k.plate([[-.05, 0], [.05, 0], [.05, -.1], [-.05, -.1]], .006, navy, .4); pk.position.set(dx - .004, sd * dy * .5, .16); o.chest.add(pk);
        const fl = k.plate([[-.054, 0], [.054, 0], [.054, -.03], [0, -.04], [-.054, -.03]], .008, C('#1c2438', '#080a12'), .4); fl.position.set(dx + .002, sd * dy * .5, .165); o.chest.add(fl);
        const bt = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), flatM('#0c0e14')); bt.position.set(dx + .012, sd * dy * .5, .135); o.chest.add(bt);
        const ep = k.boxR(.15, .045, .012, .006, C('#1c2438', '#080a12'), .4); ep.position.set(-.01, sd * (dy - .03), .29); o.chest.add(ep);
        const cl = k.M2(new THREE.BoxGeometry(.014, .06, .05), navy, .5); cl.position.set(dx - .03, sd * .045, .29); cl.rotation.set(sd * .5, 0, sd * .45); o.chest.add(cl);
      }
      const nb = k.boxR(.008, .045, .016, .003, C('#7a8090', '#2a2e38'), .2); nb.position.set(dx - .002, -dy * .5 + .015, .166); o.chest.add(nb);   // the notebook edge (right pocket)
      const plk = k.M2(new THREE.BoxGeometry(.006, .02, .5), C('#1c2438', '#080a12'), .2); plk.position.set(dx + .002, 0, .02); o.chest.add(plk);
      if (v === 0) { const tieM = C('#0e1018', '#030406', null, .8); const knot = k.boxR(.03, .036, .03, .006, tieM, .5); knot.position.set(dx + .005, 0, .28); o.chest.add(knot);
        const tb = k.plate([[-.016, 0], [.016, 0], [.026, -.28], [0, -.31], [-.026, -.28]], .008, tieM, .5); tb.position.set(dx + .004, 0, .265); o.chest.add(tb); }
      else { const v2 = k.plate([[-.04, 0], [.04, 0], [0, -.08]], .004, k.skin, .3); v2.position.set(dx + .002, 0, .3); o.chest.add(v2); }
      // the shoulder radio (LEFT) with its coiled cord down to the belt
      o.radio = new THREE.Group(); o.chest.add(o.radio); o.radio.position.set(dx - .02, dy * .62, .25);
      const rb = k.boxR(.03, .05, .08, .008, gloss, .5); o.radio.add(rb);
      const ant = k.cap(.05, .005, .005, gloss, .3); ant.position.set(-.005, .012, .06); o.radio.add(ant);
      const grill = k.M2(new THREE.BoxGeometry(.004, .032, .04), C('#2a2a30', '#0a0a0c'), 0); grill.position.set(.016, 0, .0); o.radio.add(grill);
      const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push(V3(dx - .02 + .012 * Math.cos(u * 60), dy * .62 + .012 * Math.sin(u * 60) - u * .05, .21 - u * .36)); }
      o.chest.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, .003, 5), flatM('#0a0a0c')));
      // the duty belt: plain pouches, a cuff case, a closed holster shape (right), the buckle
      o.belt = new THREE.Group(); scene.add(o.belt);
      const bw = (D.chest[1] / 2) * 1.02 + .01, bel = k.M2(new THREE.TorusGeometry(.2, .028, 8, 44), gloss, .5); bel.scale.set(dx * 1.12 / .2 + .02, bw / .2, 1.1); o.belt.add(bel);
      const buckle = k.boxR(.012, .05, .036, .004, silver, .3); buckle.position.set(dx * 1.12 + .022, 0, 0); o.belt.add(buckle);
      for (const [a, w, h] of [[.55, .05, .07], [1.0, .045, .06], [-.6, .05, .07], [2.4, .04, .05]]) { const pu = k.boxR(.04, w, h, .01, gloss, .5); pu.position.set(Math.cos(a) * dx * 1.15, Math.sin(a) * bw, -.01); pu.rotation.z = a; o.belt.add(pu); }
      const hol = k.boxR(.06, .045, .16, .014, gloss, .5); hol.position.set(-.01, -bw - .02, -.05); o.belt.add(hol);
      if (v === 0) { o.ring = k.M2(new THREE.TorusGeometry(.012, .003, 6, 14), flatM('#d8c070'), 0); scene.add(o.ring); }
    },
    pose(o, J, t, k, ch) {
      place(o.belt, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp);
      o.cap.visible = ch.cap !== false;
      if (o.ring) EK.ride(o.ring, o.glL, [.07, -.005, .0], [0, Math.PI / 2, 0]);
    },
  };
  const ch = EK.person(who, D); CH = ch; ch.cap = true; ch.seed = v;
  return ch;
}
