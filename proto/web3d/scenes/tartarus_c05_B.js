// tartarus c05 block B (included by scenes/tartarus_c05.js): the first lessons in Kael's gravity chamber, s008-s017.
// Marks (GC, centre at the origin, radius 5, doorway at -Y, the dial panel on the +X wall at (4.55, .9, 1.45), Kael's crate by (2.9, -2.9)):
// Kael at the panel KAP (3.72, .85) facing +X; Kirito's mark KM (2.0, -.9) facing Kael (yaw KMY); after "three G" Kirito lies face down along his yaw
// (head toward the panel side). Kael's crate is dragged to KC (3.35, -2.0) in s015 and stays there; the wrapper pile grows at its foot.
const KAP = V3(3.95, .8, 0), KM = V3(2.0, -.9, 0), KMY = Math.atan2(KAP.y - KM.y, KAP.x - KM.x), KC = V3(3.35, -2.0, 0);
const kaelBase = (e = {}) => tkAt(0, { hz: .9, lean: .04, LH: [.04, .26, .68], RH: [.04, -.26, .68], idle: 1, ...e });
const kaelCross = (e = {}) => tkAt(0, { hz: .9, lean: -.03, hp: .35, LH: [.2, -.1, .98], RH: [.22, .1, .94], cL: .8, cR: .8, LF: [.12, .17], RF: [-.08, -.15], idle: 1, ...e });   // arms crossed, looking down
const kaelSit = (e = {}) => sitP(.56, 1.4, { lean: .2, hp: .2, LF: [.36, .16], RF: [.4, -.12], LH: [.3, .2, .78], RH: [.3, -.18, .8], cL: .6, cR: .6, ...e });
// Kirito face down after the drop: P_LIE tipped forward on his yaw, cheek on the plate (head turned toward the camera side)
function kFlat(a, pos, yaw, T, e = {}, hyw = 1.25) { use(a, pos.x, pos.y, yaw, [[0, P_LIE({ hyw: hyw + .09 * Math.sin(T * 1.3), hp: (e.hp ?? -.1) + .04 * Math.sin(T * 2.1), LH: [.28, .34, 1.2 + .03 * Math.sin(T * 1.7)], RH: [.3, -.32, 1.25], cL: .7, cR: .7, ...e, ...(e.hp !== undefined ? { hp: e.hp + .04 * Math.sin(T * 2.1) } : {}) })]]); a.motion = false; tip(a, yaw, Math.PI / 2 * .985, .13); }
function chamberBase(T, preset = 'beam', o = {}) { GC.light(T, { preset, ...(o.base ? { base: o.base, shade: o.shade } : {}), ...(preset === 'beam' ? { fog: .018 } : {}) }); if (preset === 'beam') { DARKL.intensity = 2.4; DARKL.position.set(1.6, -1.6, 3.0); } GC.dial(o.dial ?? 1); GC.screen(o.screen ?? '', o.col ?? '#9fe8a0', o.blink ?? 0); GC.lever(o.lever ?? 0); GC.dust(o.dust ?? 0); GC.wrappers(o.wrap ?? 0); GC.crackHide(); GC.upgrade(!!o.up); if (GC.lampsOn) GC.lampsOn(o.lamps ?? 0); GC.crate.position.set(KC.x, KC.y, 0); GC.crate.rotation.set(0, 0, .25); }
// ---------------------------------------------------------------- s008 (18.68-22.09) the dead chamber: Kael wipes the panel with his forearm; the dial appears; over his shoulder: "You want to stop getting thrown across the cafeteria?"
SH.c05_s008 = (T, u) => {
  const tW0 = 19.0, tW1 = 19.9, wipe = clamp((T - tW0) / (tW1 - tW0), 0, 1);
  chamberBase(T, 'beam', { dust: 1 - ss(wipe * 1.15), dial: 1 });
  GC.crate.position.set(2.9, -2.9, 0); GC.crate.rotation.set(0, 0, .1);
  KA.root.position.set(KAP.x, KAP.y, 0);
  const pc = GC.panelPos, swp = (q) => { const p = pc.clone().add(V3(-.1, -.35 + .7 * q, .05 * Math.sin(q * 9))); return loc(KA, p); };
  const a = swp(0), b = swp(.5), c = swp(1);
  use(KA, KAP.x, KAP.y, 0, [[0, kaelBase()], [tW0 - .2, kaelBase({ lean: .1, LH: [.35, .1, 1.1], cL: .3 })], [tW0, kaelBase({ lean: .14, wL: [a.x, a.y, a.z, 1], cL: .2 })], [tW0 + .3, kaelBase({ lean: .14, wL: [b.x, b.y, b.z, 1], cL: .2 })], [tW0 + .55, kaelBase({ lean: .14, wL: [a.x, a.y - .1, a.z - .05, 1], cL: .2 })], [tW1, kaelBase({ lean: .14, wL: [c.x, c.y, c.z, 1], cL: .2 })],
    [20.25, kaelBase({ lean: .06, hyw: -1.05, twist: -.2, LH: [.15, .3, .8], cL: .4 }), 'out'], [22.09, kaelBase({ lean: .06, hyw: -1.1, twist: -.22, LH: [.15, .3, .8], cL: .4 })]]);
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 3), gaze: [T > 20.2 ? -.6 : 0, 0] };
  use(K, KM.x - .6, KM.y - .5, KMY, [[0, P_STAND()], [20.4, P_STAND({ hp: -.05, hyw: .15 })]]); K.face = KF.sample(T);
  if (wipe > 0 && wipe < 1) PUFF.clump(T - tW0, pc.clone().add(V3(-.2, 0, .1)), { count: 8, r: .35, size: .12, life: 1.2, seed: 41 });
  lookF(V3(2.2, -2.7, 1.6), V3(4.0, .7, 1.5), 30);
  return { set: 'gc', after: () => { const dp = proj(pc.clone().add(V3(-.1, 0, .32))); tkChalk(g, '1G… 20G', dp[0], dp[1] - 40 * PX, 46 * PX, ss((T - 19.95) / .2), -.04, ss((T - 19.95) / .4)); } };
};
// ---------------------------------------------------------------- s009 (22.09-24.21) close: Kirito rubs a fresh bruise on his jaw: "That would be nice, yeah." Chalk tally "|||" by the cheek
SH.c05_s009 = (T, u) => {
  chamberBase(T, 'beam', { dial: 1 }); GC.crate.position.set(2.9, -2.9, 0);
  const rub = .03 * Math.sin(T * 11);
  use(K, KM.x, KM.y, KMY, [[0, P_STAND({ hp: .05, RH: [.2, -.12, 1.33], cR: .5, prR: .6 })], [22.5, P_STAND({ hp: .1, hyw: .2, RH: [.21, -.11 + rub, 1.34], cR: .5, prR: .6 })], [23.4, P_STAND({ hp: -.05, hyw: -.1, RH: [.21, -.11, 1.33], cR: .5, prR: .6 }), 'out'], [24.21, P_STAND({ hp: 0, RH: [.12, -.2, 1.0], cR: .6 })]]);
  K.face = KF.sample(T);
  use(KA, KAP.x, KAP.y, 0, [[0, kaelBase({ hyw: -1.1, twist: -.22 })]]); KA.face = 'normal, frown, grim';
  return { set: 'gc', post: () => { const hc = K.W.hc, fw = fwdOf(KMY), lf = leftOf(KMY); lookF(hc.clone().addScaledVector(fw, 1.05).addScaledVector(lf, -.38).add(V3(0, 0, -.06)), hc.clone().add(V3(0, 0, -.06)), 40); },
    after: () => { const c = proj(K.W.hc.clone().addScaledVector(leftOf(KMY), -.15).addScaledVector(fwdOf(KMY), .12).add(V3(0, 0, -.06))); tkChalk(g, '|||', c[0], c[1], 44 * PX, ss((T - 22.7) / .15), -.15, ss((T - 22.7) / .35)); } };
};
// ---------------------------------------------------------------- s010 (24.21-27.05) medium: Kael's hand on the lever, looking at him: "Then stop living where it's comfortable." The needle trembles at 1G
SH.c05_s010 = (T, u) => {
  chamberBase(T, 'beam', { dial: 1 + .08 * Math.sin(T * 31) }); GC.crate.position.set(2.9, -2.9, 0);
  KA.root.position.set(KAP.x + .1, KAP.y - .2, 0); const gp = loc(KA, GC.leverGrip(0));
  use(KA, KAP.x + .1, KAP.y - .2, 0, [[0, kaelBase({ hyw: -.9, twist: -.15, RH: [.3, -.3, .9], cR: .4 })], [24.55, kaelBase({ hyw: -1.0, twist: -.2, wR: [gp.x, gp.y, gp.z, 1], cR: 1 }), 'out'], [27.05, kaelBase({ hyw: -1.05, twist: -.2, hp: .1, wR: [gp.x, gp.y, gp.z, 1], cR: 1 })]]);
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), gaze: [-.7, -.1] };
  const lp = GC.leverGrip(0), pc = GC.panelPos;
  lookF(V3(2.0, -1.75, 1.75), V3(3.95, .55, 1.75), 30);
  return { set: 'gc', after: () => { const c = proj(pc); tkChalk(g, '1G', c[0] - 60 * PX, c[1] - 70 * PX, 60 * PX, ss((T - 25.0) / .15), -.08, ss((T - 25.0) / .3)); } };
};
// ---------------------------------------------------------------- s011 (27.05-29.93) close: he opens his arms at the dead chamber: "Comfortable? Nothing here is-"
SH.c05_s011 = (T, u) => {
  chamberBase(T, 'beam', { dial: 1 }); GC.crate.position.set(2.9, -2.9, 0);
  const tO = 28.35;
  use(K, KM.x, KM.y, KMY, [[0, P_STAND({ hp: -.05 })], [27.4, P_STAND({ hp: -.1, hyw: .1, shrug: .5, LH: [.25, .3, .95], RH: [.25, -.3, .95], cL: .3, cR: .3 }), 'out'], [tO - .1, P_STAND({ hp: 0, LH: [.15, .24, .8], RH: [.15, -.24, .8] })], [tO + .15, P_STAND({ hp: -.12, hyw: -.25, lean: -.05, LH: [.12, .55, 1.12], RH: [.12, -.55, 1.12], cL: .35, cR: .35, puL: .7, puR: .7 }), 'out'], [29.93, P_STAND({ hp: -.15, hyw: -.3, lean: -.06, LH: [.12, .54, 1.14], RH: [.12, -.54, 1.14], cL: .35, cR: .35, puL: .7, puR: .7 })]]);
  K.face = KF.sample(T);
  PUFF.clump((T - 27.05) % 2.8, V3(KM.x - .4, KM.y + 1.0, 1.6), { count: 4, r: .5, size: .16, life: 2.8, seed: 43 });   // dust drifting in the beam
  return { set: 'gc', post: () => { const hc = K.W.hc, fw = fwdOf(KMY), lf = leftOf(KMY); lookF(hc.clone().addScaledVector(fw, 2.05).addScaledVector(lf, -.5).add(V3(0, 0, -.35)), hc.clone().add(V3(0, 0, -.42)), 31); } };
};
// ---------------------------------------------------------------- s012 (29.93-32.21) top-down: "Gravity: three G." He slams flat on his face; dust jumps off the floor in a ring; the panel in frame reads 3G
SH.c05_s012 = (T, u) => {
  const tG = 30.05, tHit = 30.17, gv = T < tG ? 1 : 1 + 2 * eo((T - tG) / .25);
  chamberBase(T, 'beam', { dial: gv + .1 * Math.sin(T * 40) * (T > tG ? 1 : 0), screen: T > 31.05 ? '3G' : T > tG ? '...' : '', lever: T > tG ? 1 : 0 }); GC.crate.position.set(2.9, -2.9, 0);
  const hs = hitClock(T, [tHit], .1), fall = clamp((hs - tG) / (tHit - tG), 0, 1);
  if (T < tHit) { use(K, KM.x, KM.y, KMY, [[0, P_STAND({ hp: -.15, hyw: -.3, LH: [.1, .6, 1.2], RH: [.1, -.6, 1.2], cL: .1, cR: .1 })], [tG, P_STAND({ hp: -.15, LH: [.2, .5, 1.3], RH: [.2, -.5, 1.3], cL: .1, cR: .1 })], [tG + .06, P_LIE({ hyw: .6 }), 'snap']]);
    K.motion = false; tip(K, KMY, Math.PI / 2 * .985 * ei(fall), .13 * fall); }
  else kFlat(K, KM, KMY, T, {}, .9);
  K.face = T < tG ? KF.sample(T) : 'surprised'; K.freezeAt = hs;
  use(KA, KAP.x, KAP.y + .15, 0, [[0, kaelBase({ hyw: -1.0, twist: -.2, RH: [.45, -.35, .85], cR: 1 })]]); KA.face = 'normal, level, dash';
  const sq = T - tHit; if (sq > 0) PUFF.burst(sq, KM.clone().addScaledVector(fwdOf(KMY), .8), { count: 18, r0: .5, r1: 2.2, size: .055, life: .7, up: .03, flat: 1, seed: 45 });
  const cp = KM.clone().addScaledVector(fwdOf(KMY), .85);
  lookF(V3(cp.x + .35, cp.y - .25, 4.0).add(shake(T, decay(sq, .06, 9))), V3(cp.x + .55, cp.y + .05, 0), 22, 0);
  return { set: 'gc', after: () => { const c = proj(cp); if (sq > 0 && sq < .45) ring2(c[0], c[1], 30 * PX + sq * 1500 * PX, .9 * (1 - sq / .45), 7); if (sq >= 0 && sq < .07) impactFrame(c[0], c[1], true, 46);
      const sp = proj(GC.panelPos.clone().add(V3(-.05, 0, .3))); tkChalk(g, '3G', Math.min(sp[0], w * .9), clamp(sp[1], h * .15, h * .85), 90 * PX, ss((T - 31.1) / .15), .1, ss((T - 31.1) / .25)); } };
};
// ---------------------------------------------------------------- s013 (32.21-33.71) low angle from the floor: Kael stands easy, arms crossed, looking down: "Stand up." Chalk 3G on the floor between them
SH.c05_s013 = (T, u) => {
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1 }); GC.crate.position.set(2.9, -2.9, 0);
  kFlat(K, KM, KMY, T); K.face = 'angry';
  const kp = KM.clone().addScaledVector(fwdOf(KMY), 2.55).addScaledVector(leftOf(KMY), .15);
  use(KA, kp.x, kp.y, KMY + Math.PI, [[0, kaelCross()], [32.6, kaelCross({ hp: .42 })]]); KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 6), gaze: [0, -.7] };
  const mid = KM.clone().addScaledVector(fwdOf(KMY), 1.95); chalkAt(CH3G, mid.x, mid.y, KMY + Math.PI / 2);
  const ch3 = T;
  return { set: 'gc', post: () => { const hc = K.W.hc; lookF(hc.clone().addScaledVector(fwdOf(KMY), -.55).addScaledVector(leftOf(KMY), -.35).add(V3(0, 0, .3)), KA.W.hc.clone().add(V3(0, 0, -.3)), 28); }, after: () => tkChalk(g, '3G', w * .5, h * .88, 90 * PX, 1, 0, 1) };
};
const ROLL14 = +(globalThis.ROLL14 ?? Math.PI / 2);   /* the camera lies on the floor with him: his face reads upright */
// ---------------------------------------------------------------- s014 (33.71-35.99) floor level: his face squashed on the plate; fingers claw; one arm lifts a centimetre and drops: "I'm... trying."
SH.c05_s014 = (T, u) => {
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1 }); GC.crate.position.set(2.9, -2.9, 0);
  const lift = ss((T - 34.6) / .35) * (1 - ss((T - 35.15) / .08)), claw = .5 + .45 * Math.sin(T * 7) ** 2;
  kFlat(K, KM, KMY, T, { RH: [.3 - .07 * lift, -.32, 1.25], cR: claw, cL: .5 + .4 * Math.sin(T * 6 + 1) ** 2, hp: -.05 - .06 * lift });
  K.face = KF.sample(T); K.freezeAt = undefined;
  const sq = T - 35.23; if (sq > 0) PUFF.burst(sq, K.root.position.clone().addScaledVector(fwdOf(KMY), 1.1).addScaledVector(leftOf(KMY), -.3), { count: 6, r0: .02, r1: .25, size: .04, life: .4, up: 0, flat: 1, seed: 47 });
  return { set: 'gc', post: () => {
      const hc = K.W.hc, fd = faceDir(K); fd.z = Math.max(fd.z, .05); lookF(hc.clone().addScaledVector(fd.normalize(), 1.3).add(V3(0, 0, .05)), hc.clone(), 32, ROLL14); },
    after: () => vignette(.45 + .2 * ss(u / 2.2)) };
};
// ---------------------------------------------------------------- s015 (35.99-39.27) medium: Kael drags a crate over, sits, pulls out a piece of bread: "Try faster. I'm getting old." The first wrapper lands
SH.c05_s015 = (T, u) => {
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1, wrap: T > 38.85 ? 1 : 0 });
  const c0 = V3(2.9, -2.9, 0), tD0 = 36.05, tD1 = 37.15, tSit = 37.6, tBread = 38.15;
  const cp = lv(c0, KC, ss((T - tD0) / (tD1 - tD0))); GC.crate.position.copy(cp); GC.crate.rotation.set(0, 0, lerp(.1, .25, ss((T - tD0) / (tD1 - tD0))));
  kFlat(K, KM, KMY, T, { cR: .6, cL: .6 }); K.face = 'angry';
  // Kael: hands on the crate's top edge, walks backward pulling it (+Y side of the crate toward KC), turns, sits, bread from the hip pocket
  const pull = V3(-.05, .5, .56), hand = c => loc(KA, c);
  const kStart = c0.clone().add(V3(.15, .95, 0)), kEnd = KC.clone().add(V3(.15, .95, 0)), drag = ss((T - tD0) / (tD1 - tD0));
  const kp = lv(kStart, kEnd, drag);
  if (T < tD1 + .2) {
    KA.root.position.copy(kp); const hL = hand(cp.clone().add(V3(.2, .3, .56))), hR = hand(cp.clone().add(V3(-.2, .3, .56)));
    use(KA, kp.x, kp.y, -Math.PI / 2, [[0, tkAt(0, { hz: .5, lean: .85, hp: .1, wL: [hL.x, hL.y, hL.z, 1], wR: [hR.x, hR.y, hR.z, 1], cL: 1, cR: 1, LF: [.2, .15], RF: [-.25, -.15] })],
      ...[0, 1, 2].map(i => [tD0 + (i + .5) * (tD1 - tD0) / 3, tkAt(0, { hz: .48, lean: .88, hp: .1, wL: [hL.x, hL.y, hL.z, 1], wR: [hR.x, hR.y, hR.z, 1], cL: 1, cR: 1, LF: [i % 2 ? .2 : .05, .15], RF: [i % 2 ? -.1 : -.25, -.15] }), 'out'])]);
  } else {
    const sitPos = KC.clone().add(V3(-.02, 0, 0));
    use(KA, sitPos.x + .55, sitPos.y + .25, Math.PI - .35, [[0, tkAt(0, { hz: .82, lean: .25, LH: [.1, .26, .7], RH: [.1, -.26, .7] })], [tSit, kaelSit(), 'in'],
      [tBread - .15, kaelSit({ RH: [.05, -.24, .7], cR: .9 })], [tBread + .15, kaelSit({ RH: [.32, -.12, .88], cR: .9, hp: .05 }), 'out'], [38.6, kaelSit({ RH: [.18, -.06, 1.12], cR: .9, hp: -.05 }), 'out'], [39.27, kaelSit({ RH: [.25, -.1, .98], cR: .9 })]]);
    KA.root.position.lerp(sitPos.clone().add(V3(.0, 0, 0)), ss((T - tD1 - .2) / (tSit - tD1 - .2)));
  }
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 8), gaze: [.5, -.6] };
  lookF(V3(.0, -3.6, 1.55), V3(2.8, -1.4, .75), 30);
  return { set: 'gc', post: () => { if (T > tBread - .05) { BREAD.visible = true; BREAD.position.copy(KA.W.wrR).add(V3(0, 0, .05)); BREAD.scale.set(1, 1, 1); } } };
};
// time-lapse loops (s016-s017): Kirito's push-up attempts, one cycle per loop, a white flash frame at each jump; Kael on the crate eating and pointing
function attemptKeys(t0, d, ok = 0) {   // ok: 0 collapse from the push-up, .5 reaches one knee and holds
  const a = t0, b = t0 + d * .35, c = t0 + d * .7, e = t0 + d * .82;
  const down = P_PUSH({ hz: .2, lean: 1.5, hp: -.5, LH: [.62, .3, .03], RH: [.62, -.3, .03], cL: .5, cR: .5 });
  return [[a, down], [b, P_PUSH({ hz: .46 + .03 * Math.sin(a * 50), lean: 1.22 }), 'out'], ...(ok ? [[c, P_KNEE({ LH: [.34, .2, .38 + .04 * Math.sin(a * 60)] }), 'out'], [t0 + d * 1.6, P_KNEE({ LH: [.34, .2, .39], hp: .35 })]] : [[c, P_PUSH({ hz: .5, lean: 1.2, hp: -.2 })], [e, down, 'snap']])];
}
function kaelEat(T, t0, wrap) { use(KA, KC.x, KC.y, Math.PI - .35, [[0, kaelSit({ RH: [.25, -.1, .98], cR: .9 })], [t0 + .2, kaelSit({ RH: [.18, -.06, 1.12], cR: .9, hp: -.05 })], [t0 + .5, kaelSit({ RH: [.55, -.15, 1.0], cR: .85, ixR: 1, hp: .15 }), 'snap'], [t0 + .7, kaelSit({ RH: [.25, -.1, .98], cR: .9 }), 'out']]);
  KA.face = 'normal, frown, grim'; KA.live = { open: (T - t0) % .7 < .2 ? .4 : 0, blink: blinkAt(T, 8), gaze: [.4, -.5] }; }
function lapseLoop(T, starts) { let i = 0; while (i + 1 < starts.length && T >= starts[i + 1]) i++; return [i, starts[i]]; }
// ---------------------------------------------------------------- s016 (39.27-41.54) wide, locked off, time-lapse: push up, shake, collapse; again; Kael eats and points; the wrapper pile climbs 3 -> 30
SH.c05_s016 = (T, u) => {
  const starts = [39.27, 40.02, 40.77], [i, t0] = lapseLoop(T, starts), wraps = [3, 14, 30][i];
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1, wrap: wraps }); GC.crate.position.set(KC.x + [0, .12, -.08][i], KC.y + [0, -.06, .1][i], 0); GC.crate.rotation.set(0, 0, [.25, -.1, .5][i]);
  use(K, KM.x - .1, KM.y, KMY, attemptKeys(t0, .75)); K.motion = false; K.face = (T - t0) < .5 ? 'angry' : 'surprised';
  kaelEat(T, t0, wraps);
  lookF(V3(3.55, .95, 1.3), V3(2.5, -1.4, .5), 26);
  return { set: 'gc', post: () => { BREAD.visible = true; BREAD.position.copy(KA.W.wrR).add(V3(0, 0, .05)); BREAD.scale.setScalar(1 - .25 * ((T - t0) / .75)); },
    after: () => { const q = T - t0; if (i > 0 && q < .07) { g.save(); g.globalAlpha = .55 * (1 - q / .07); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s017 (41.54-44.10) same wide: for the first time he gets to one knee and stays there, shaking; then collapses and laughs into the floor. Chalk "STANDING = 1 REP"
SH.c05_s017 = (T, u) => {
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1, wrap: 30 }); GC.crate.position.set(KC.x - .08, KC.y + .1, 0); GC.crate.rotation.set(0, 0, .5);
  const tDrop = 43.35, shk = .025 * Math.sin(T * 47);
  use(K, KM.x - .1, KM.y, KMY, [...attemptKeys(41.54, .9, .5), [tDrop - .05, P_KNEE({ LH: [.34, .2, .38 + shk], hp: .3 + shk })], [tDrop + .12, P_PUSH({ hz: .2, lean: 1.5, hp: -.5, LH: [.62, .3, .03], RH: [.62, -.3, .03] }), 'snap'], [44.1, P_PUSH({ hz: .2, lean: 1.5, LH: [.62, .3, .03], RH: [.62, -.3, .03], hp: -.45 + .06 * Math.sin(T * 18) })]]);
  K.motion = false; K.face = T < 42.3 ? 'angry' : T < tDrop ? 'determined' : 'smug';
  kaelEat(T, 41.6, 30); if (T > 42.7) KA.face = 'normal, raised, grim';
  chalkAt(CHREP, KM.x + .55, KM.y + .45, Math.atan2(-2.35, -1.05) - Math.PI / 2);
  lookF(V3(3.55, .95, 1.3), V3(2.5, -1.4, .5), 26);
  return { set: 'gc', post: () => { BREAD.visible = true; BREAD.position.copy(KA.W.wrR).add(V3(0, 0, .05)); BREAD.scale.setScalar(.75); },
    after: () => { if (T > tDrop + .1) { const c = proj(K.W.hc.clone().add(V3(0, 0, .25))); g.save(); g.globalAlpha = ss((T - tDrop - .1) / .2); g.font = `700 ${Math.round(34 * PX)}px "DejaVu Sans", sans-serif`; g.fillStyle = '#f4f2ea'; g.strokeStyle = '#0E1015'; g.lineWidth = 6 * PX;
      for (const [dx, dy, s2] of [[-30, -10, 'ha'], [20, -40, 'ha'], [55, -12, 'ha']]) { const j = Math.sin(T * 30 + dx) * 3 * PX; g.strokeText(s2, c[0] + dx * PX, c[1] + dy * PX + j); g.fillText(s2, c[0] + dx * PX, c[1] + dy * PX + j); } g.restore(); } } };
};
