// tartarus c04 block D (included by scenes/tartarus_c04.js): the work line in the industrial rings, s024-s034. The collar slam per §4b.
// Marks: the file table at (-2.6, 1.9) with guard G1 behind it at (-2.6, 2.75) facing -Y; Kael in the line at (-1.5, 1.0);
// Kirito at the dent panel's foot (2.2, 2.75) facing -Y, hauling his chain (heap at 3.4..3.9, 2.1..2.6); Kael faces him from (2.2, 1.75) (+Y).
// The slam drives Kirito back (+Y) and up into the panel at x 2.2 (y 3.95); his back hits at tSlam; he dangles at z +0.46 until s032.
const KD = V3(2.2, 2.75, 0), KDY = -Math.PI / 2, KAD = V3(2.2, 1.7, 0), KADY = Math.PI / 2, HEAP = V3(3.6, 2.35, .1);
const FILE_LINES = [{ t: 'INMATE 417' }, { t: 'CRIME: SECTOR NINE', s: 36, col: '#ffd0c0' }, { t: 'BIOLOGICAL EXPORTS', s: 36, col: '#ffd0c0' }];
const tGrab = 69.28, tSlam = 69.6, tDrop = 79.78, tPick = 80.55, tToss = 81.35, tCatchC = 81.95;
const kHaul = (e = {}) => tkAt(0, { hz: .86, lean: .3, hp: .12, RH: [.06, -.14, 1.35], LH: [.18, -.02, 1.12], cL: 1, cR: 1, twist: .2, LF: [.12, .14], RF: [-.12, -.14], idle: 1, ...e });
function chainOverShoulder(T) { const hand = K.W.wrR.clone(), sh = K.W.shR.clone().add(V3(0, 0, .12)), back = K.W.hip.clone().add(V3(0, .35, .1)), fl = V3(KD.x + .5, KD.y + .3, .05);
  setChain([hand, sh, back, fl, HEAP], 34); }
// the dangle: Kirito pinned, hands on Kael's wrist, legs hanging (root raised), small pendulum in the feet
const kDangle = (T, e = {}) => tkAt(0, { hz: .9, lean: -.08, hp: -.25, LF: [.02 + .03 * Math.sin(T * 3.1), .1], RF: [-.02 + .03 * Math.sin(T * 2.7 + 1), -.1], LH: [.3, .1, 1.45], RH: [.3, -.1, 1.45], cL: 1, cR: 1, idle: 0, ...e });
const PIN = V3(KD.x, 3.62, 0), PINZ = .46;
function kaelHold(T, e = {}) {   // Kael at arm's length, right fist in Kirito's collar (world target from the pinned collar point)
  const col = PIN.clone().add(V3(0, -.17, 1.5 + PINZ)), c = loc(KA, col);
  return tkAt(0, { hz: .88, lean: .28, hp: .05, wR: [c.x, c.y, c.z, 1], cR: 1, LH: [.05, .26, .7], cL: .7, LF: [.22, .14], RF: [-.15, -.16], idle: 0, ...e });
}
// ---------------------------------------------------------------- s024 (60.22-61.94) the work line: the guard slaps the file down, it lights; Kael, next in line, reads it; his face changes
SH.c04_s024 = (T, u) => {
  const tFile = 60.3, tLit = 60.42, tRead = 60.5;
  IRG.light(T, { file: T > tLit ? 3.2 : 0 }); IRG.screen(FILE_LINES, T > tLit ? 1 : 0); IRG.fileMesh.visible = IRG.fileBack.visible = T > tFile + .1;
  const gp = V3(-2.6, 2.75, 0), drop = V3(-2.5, 1.85, .99);
  use(G[0], gp.x, gp.y, -Math.PI / 2, [[0, tkAt(0, { ...GUARD_IDLE, RH: [.35, -.15, 1.05], cR: .3 })], [tFile - .05, tkAt(0, { ...GUARD_IDLE, RH: [.45, -.1, 1.0], cR: .3, lean: .15 })], [tFile + .06, tkAt(0, { ...GUARD_IDLE, RH: [.55, -.05, .82], cR: .2, lean: .25 }), 'snap'], [tFile + .5, tkAt(0, GUARD_IDLE), 'out']]);
  G[0].visor = { lock: .3, aim: [0, .4], scan: 0, on: 1 }; G[0].batonVisible = false;
  const ka = V3(-1.45, 1.0, 0), ky = yawTo(ka, drop);
  use(KA, ka.x, ka.y, ky, [[0, tkAt(0, { hz: .9, hp: .0, LH: [.04, .25, .66], RH: [.04, -.25, .66], idle: 1 })], [tRead, tkAt(0, { hz: .9, hp: .45, lean: .12, LH: [.04, .25, .66], RH: [.04, -.25, .66] }), 'out'], [61.3, tkAt(0, { hz: .88, hp: .25, lean: .08, LH: [.04, .25, .66], RH: [.04, -.25, .7], cR: 1 })]]);
  KA.face = T < 60.8 ? 'normal, level, dash' : 'wide, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: T > 60.75 && T < 60.85 ? 1 : 0, gaze: [0, -.6] };
  use(K, KD.x, KD.y, KDY, [[0, kHaul()], [61.0, kHaul({ lean: .34 })], [61.94, kHaul()]]); K.face = 'serious'; K.bandOn = true;
  lookF(V3(-1.15, -.75, 1.55), V3(-2.2, 1.7, 1.25), 30);
  return { set: 'rings', speed: 0, post: () => { chainOverShoulder(T); if (T < tFile + .1) { FILE.visible = true; const q = ss((T - tFile + .05) / .15); FILE.position.copy(G[0].W.wrR.clone().lerp(drop, q)); FILE.rotation.set(0, 0, .3); FILE.glow.intensity = 0; } } };
};
// ---------------------------------------------------------------- s025 (61.94-63.44) close: he shrugs, hauling the chain ("Yeah.")
SH.c04_s025 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1);
  const tSh = 62.05;
  use(K, KD.x, KD.y, KDY, [[0, kHaul()], [tSh, kHaul({ shrug: 0 })], [tSh + .15, kHaul({ shrug: .9, hp: -.05, hyw: .25 }), 'snap'], [tSh + .6, kHaul({ shrug: 0, hyw: .1 }), 'out'], [63.44, kHaul({ lean: .32 })]]);
  K.face = KF.sample(T); K.bandOn = true;
  lookF(V3(KD.x - .95, KD.y - 1.15, 1.58), V3(KD.x - .05, KD.y, 1.42), 36);
  return { set: 'rings', speed: 0, post: () => chainOverShoulder(T), after: () => tkChalk(g, '2G', w * .76, h * .8, 110 * PX, ss((T - 62.4) / .2), -.1, ss((T - 62.4) / .35)) };
};
// ---------------------------------------------------------------- s026 (63.44-68.76) low angle: Kael towers over him; the file's glow lights his face from below; the scarred eye twitches
SH.c04_s026 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1);
  use(K, KD.x, KD.y, KDY, [[0, kHaul({ lean: .15, hp: -.35 })], [68.76, kHaul({ lean: .1, hp: -.4 })]]); K.face = KF.sample(T); K.bandOn = true;
  const hold = { hz: .9, lean: .12, hp: .3, LH: [.32, .06, 1.12], cL: .9, RH: [.04, -.25, .68], idle: 1 };
  use(KA, KAD.x, KAD.y, KADY, [[0, tkAt(0, hold)], [wt('sector', 63.4), tkAt(0, { ...hold, LH: [.42, .04, 1.2] }), 'out'], [67.41, tkAt(0, { ...hold, lean: .25, hp: .4 })], [67.7, tkAt(0, { ...hold, lean: .3, hp: .45, LH: [.45, .05, 1.15] }), 'out']]);
  const tw = (T > 64.4 && T < 64.55) || (T > 66.2 && T < 66.3) || (T > 67.9 && T < 68.0);
  KA.face = 'rage, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: tw ? .55 : blinkAt(T, 6), gaze: [0, -.5] };
  lookF(V3(KD.x + .85, KD.y + .3, .8), V3(KAD.x - .1, KAD.y + .05, 2.2), 30);
  return { set: 'rings', speed: 0, post: () => { chainOverShoulder(T); FILE.visible = true; FILE.position.copy(KA.W.wrL).add(V3(0, .05, .02)); FILE.rotation.set(-1.0, 0, 0); FILE.glow.intensity = 2.2; } };
};
// ---------------------------------------------------------------- s028 (68.76-71.80) the collar: "No." Kael grabs him, lifts him off the ground one-armed and slams him into the wall; the panel dents; feet dangle
SH.c04_s028 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1);
  const hs = hitClock(T, [tSlam], .1), at = T < tSlam ? T : hs;
  // Kirito: drops the chain at "No." with his hands up; caught at tGrab; driven back and up to the pin in 0.3 s; the back hits; dangles
  const up = kHaul({ lean: 0, hp: -.3, RH: [.25, -.2, 1.3], LH: [.25, .2, 1.3], cL: .3, cR: .3, twist: 0 });
  use(K, KD.x, KD.y, KDY, [[0, kHaul({ lean: .1, hp: -.4 })], [68.95, up, 'snap'], [tGrab, up], [tGrab + .08, kDangle(T, { hp: -.1 }), 'snap'], [tSlam, kDangle(T, { hp: .15, lean: .1 })], [tSlam + .08, kDangle(T, { hp: -.35, lean: -.15 }), 'snap'], [71.8, kDangle(T)]]);
  K.face = KF.sample(T); K.bandOn = true; K.freezeAt = at; K.motion = KA.motion = false;   // slam on the exact frame, as c02
  const drive = ss((hs - tGrab) / (tSlam - tGrab)), P = KD.clone().lerp(PIN, drive); K.root.position.set(P.x, P.y, PINZ * eo(Math.min(1, (hs - tGrab) / (tSlam - tGrab + .02))) * (T > tGrab ? 1 : 0));
  // Kael: steps in, the right hand shoots to the collar (tGrab), lifts and drives him back into the wall
  const col0 = loc(KA, KD.clone().add(V3(0, -.17, 1.52)));
  const reach = tkAt(0, { hz: .88, lean: .2, wR: [col0.x, col0.y, col0.z, 1], cR: .6, LH: [.05, .26, .7], LF: [.15, .14], RF: [-.12, -.16] });
  use(KA, KAD.x, KAD.y, KADY, [[0, tkAt(0, { hz: .9, lean: .2, hp: .35, LH: [.04, .26, .68], RH: [.04, -.26, .68], idle: 1 })], [tGrab - .12, tkAt(0, { hz: .88, lean: .15, RH: [.2, -.2, 1.2], cR: .5, LH: [.04, .26, .68] })], [tGrab, reach, 'snap'], [tSlam - .02, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .35 })], [tSlam + .25, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16] }), 'out'], [71.8, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .3 })]]);
  KA.root.position.y = KAD.y + .55 * ss((hs - tGrab) / (tSlam - tGrab));   // the step in with the drive
  KA.face = 'rage, frown, grim'; KA.live = { blink: 0, gaze: [0, .3] }; KA.freezeAt = at;
  IRG.dent(T > tSlam ? eo((T - tSlam) / .06) : 0);
  const sq = T - tSlam;
  if (sq > 0) { SPK.emit(sq, IRG.panel.clone().add(V3(0, -.05, 0)), { count: 30, speed: 2.6, dir: V3(0, -1, .3), cone: 1.1, life: .45, floor: .01, seed: 91 }); PUFF.clump(sq, IRG.panel.clone().add(V3(0, -.1, -.2)), { count: 7, r: .4, size: .12, life: .6, seed: 92 }); GLS.emit(sq, IRG.panel.clone().add(V3(0, -.05, .4)), { count: 18, speed: 1.8, seed: 93 }); }
  lookF(V3(4.65, 1.25, 1.85).add(shake(T, decay(sq, .08, 8))), V3(2.25, 3.15, 1.85), 30);
  return { set: 'rings', speed: 0, post: () => {
    if (T < tGrab) { chainOverShoulder(T); }
    else { const fall = clamp((T - 68.95) / .3, 0, 1); setChain([V3(KD.x - .25, KD.y - .1, .05), V3(KD.x + .1, KD.y + .1, .05), V3(KD.x + .5, KD.y + .3, .05), V3(3.1, 2.4, .06), HEAP], 34); } },
    after: () => {
      const cc = proj(KD.clone().add(V3(0, -.17, 1.52))), cw = proj(IRG.panel.clone().add(V3(0, -.1, .2)));
      if (T > tGrab && T < tGrab + .25) hitSpark(cc[0], cc[1], T - tGrab, .55, 41);
      if (T >= tSlam && T < tSlam + .07) impactFrame(cw[0], cw[1], true, 42);
      if (T > tSlam && T < tSlam + .35) hitSpark(cw[0], cw[1], T < tSlam + .1 ? .03 : T - tSlam - .07, 1.4, 43);
      if (T > tGrab - .05 && T < tSlam + .15) { const pts = []; for (let i = 0; i <= 10; i++) { const q = i / 10 * clamp((T - tGrab) / (tSlam - tGrab), 0, 1); pts.push(proj(KD.clone().lerp(PIN, q).add(V3(0, 0, 1.6 + PINZ * q)))); } strikeArc(pts, .75); } } };
};
// ---------------------------------------------------------------- s029 (71.80-76.76) extreme close on Kael's scarred eye; the voice drops; a ghost of his little brother
SH.c04_s029 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1); IRG.dent(1);
  use(K, PIN.x, PIN.y, KDY, [[0, kDangle(T)]], PINZ); K.face = 'surprised'; K.bandOn = true;
  use(KA, KAD.x, KAD.y + .55, KADY, [[0, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .3 })]]);
  const tr = Math.sin(T * 41) * .07 * (T > 74.8 ? 1.6 : 1);
  KA.face = T > 74.8 ? 'normal, sad, grim' : 'rage, frown, grim'; KA.live = { open: mouthOpen('kael', T) * .6, blink: T > 76.2 && T < 76.32 ? .7 : 0, gaze: [tr, tr * .5] };
  const gb = ss((T - 74.9) / .5) * (1 - ss((T - 76.4) / .3));
  use(KB, 1.0, 1.35, 1.2, [[0, tkAt(0, { hz: .9, hp: .05, LH: [.04, .25, .66], RH: [.04, -.25, .66], idle: 1 })]]); KB.face = 'normal, level, smile'; KB.root.visible = gb > .05;
  return { set: 'rings', speed: 0, ghosts: gb > .05 ? [KB] : [], post: () => {
    const hc = KA.W.hc, Mh = KA.W.Mh, eye = hc.clone().add(ap(Mh, .14 * KA.scale, .045 * KA.scale, .02 * KA.scale)), fw = ap(Mh, 1, 0, 0);
    const push = ss(u / 4.9); lookF(eye.clone().addScaledVector(fw, lerp(.5, .38, push)).add(ap(Mh, 0, .08, 0)), eye, 50); } };
};
// ---------------------------------------------------------------- s030 (76.76-79.68) extreme close on Kirito's eye, then pull back: scared to angry; he does not look away, feet off the floor
SH.c04_s030 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1); IRG.dent(1);
  use(K, PIN.x, PIN.y, KDY, [[0, kDangle(T)], [77.5, kDangle(T, { hp: -.3 })], [77.8, kDangle(T, { hp: -.15, lean: .05 }), 'out']], PINZ); K.bandOn = true;
  KF.add && 0; K.face = T < 77.6 ? 'surprised' : 'angry';
  use(KA, KAD.x, KAD.y + .55, KADY, [[0, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .3 })]]); KA.face = 'normal, sad, grim';
  const pull = ss((T - 77.1) / 2.2);
  return { set: 'rings', speed: 0, post: () => {
    const hc = K.W.hc, eye = hc.clone().add(V3(.07, -.2, .03)), d = lerp(.6, 2.3, pull);
    lookF(eye.clone().add(V3(-.78 * d, -.62 * d, -.05 - .45 * pull)), eye.clone().add(V3(0, 0, -.5 * pull)), lerp(55, 30, pull)); },
    after: () => vignette(.7 * (1 - pull) + .25) };
};
// ---------------------------------------------------------------- s032 (79.68-85.60) behind Kael: he lets go; picks up the dropped chain one-handed, tosses it back to him, walks away
SH.c04_s032 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1); IRG.dent(1);
  const land = 79.98;
  const kneel = tkAt(0, { hz: .5, lean: .3, hp: .25, LF: [.25, .14], RF: [-.32, -.14], RFz: 0, LH: [.25, .2, .62], RH: [.25, -.2, .62], cL: .6, cR: .6, idle: 1 });
  const catchP = { ...kneel, LH: [.3, .14, .92], RH: [.3, -.14, .92], cL: 1, cR: 1, lean: .2 };
  use(K, PIN.x, PIN.y - .1, KDY, [[0, kDangle(T)], [tDrop, kDangle(T)], [land, kneel, 'in'], [tCatchC - .2, { ...kneel, lean: .15, hp: -.05, LH: [.35, .16, 1.0], RH: [.35, -.16, 1.0], cL: .2, cR: .2 }], [tCatchC, catchP, 'snap'], [tCatchC + .12, { ...catchP, hz: .44, lean: .45, hp: .35 }, 'snap'], [tCatchC + .5, { ...catchP, hz: .47, lean: .35 }, 'out']]);
  K.face = T < tCatchC ? 'serious' : 'hit'; K.bandOn = true;
  if (T < land) K.root.position.z = PINZ * (1 - ei((T - tDrop) / (land - tDrop)) * (T > tDrop ? 1 : 0));
  // Kael: lets go, turns, bends to the chain end, one-hand toss, walks off along -X
  const ch = V3(2.75, 2.45, .05), chL = loc(KA, ch);
  const base = { hz: .9, lean: .1, LH: [.04, .26, .68], RH: [.04, -.26, .68], idle: 1 };
  use(KA, KAD.x, KAD.y + .55, KADY, [[0, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .3 })], [tDrop, kaelHold(T, { LF: [.42, .14], RF: [.05, -.16], lean: .3, cR: .2 })], [tDrop + .3, tkAt(0, base), 'out'],
    [tPick - .2, tkAtYaw(0, -.6, { ...base, LF: [.05, .18], RF: [-.1, -.1] })], [tPick, tkAtYaw(0, -.6, { ...base, hz: .72, lean: .75, wR: [chL.x, chL.y, chL.z + .05, 1], cR: 1, LF: [.05, .18], RF: [-.1, -.1] })], [tToss - .15, tkAtYaw(0, -.2, { ...base, lean: .05, RH: [-.15, -.3, 1.0], cR: 1, LF: [.05, .18], RF: [-.1, -.1] })], [tToss, tkAtYaw(0, 0, { ...base, lean: .2, RH: [.45, -.1, 1.25], cR: .2, LF: [.05, .18], RF: [-.1, -.1] }), 'snap'],
    [tToss + .5, tkAtYaw(0, Math.PI / 2, { ...base, LF: [-.114, .085], RF: [.114, -.085] }), 'out']]);   // turns to walk off along the wall (-X), feet planted for the walk frame
  if (T > tToss + .55) use(KA, KAD.x, KAD.y + .55, Math.PI, [[0, tkAt(0, base)], ...tkWalk(tToss + .6, 0, 8, .62, .5, base)]);   // walks away along -X (screen left), never into the wall
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 8) };
  lookF(V3(3.75, -.6, 1.7), V3(2.2, 3.0, 1.2), 30);
  return { set: 'rings', speed: 0, post: () => {
    const hand = KA.W.wrR, arms = K.W.wrL.clone().lerp(K.W.wrR, .5);
    if (T < tPick) setChain([V3(KD.x - .25, KD.y - .1, .05), V3(KD.x + .1, KD.y + .1, .05), V3(KD.x + .5, KD.y + .3, .05), V3(3.1, 2.4, .06), HEAP], 34);
    else if (T < tToss) setChain([hand.clone(), hand.clone().add(V3(.1, .1, -.4)), V3(2.8, 2.5, .05), V3(3.1, 2.4, .06), HEAP], 34);
    else if (T < tCatchC) { const q = (T - tToss) / (tCatchC - tToss), c = hand.clone().lerp(arms, q).add(V3(0, 0, .9 * Math.sin(Math.PI * q))); setChain([c.clone().add(V3(-.12, 0, .05)), c, c.clone().add(V3(.15, .05, -.1)), c.clone().add(V3(.3, .1, -.3)), c.clone().add(V3(.4, .1, -.5))], 24); }
    else setChain([arms.clone().add(V3(-.2, 0, .05)), arms.clone().add(V3(0, -.05, .1)), arms.clone().add(V3(.2, 0, .02)), arms.clone().add(V3(.2, .1, -.3)), V3(KD.x + .4, PIN.y - .3, .05)], 30); },
    after: () => { if (T > tToss - .05 && T < tCatchC + .25) { const pts = []; for (let i = 0; i <= 16; i++) { const q = i / 16; pts.push(proj(V3(2.75, 2.45, 1.2).lerp(V3(2.2, 3.2, 1.0), q).add(V3(0, 0, .9 * Math.sin(Math.PI * q))))); } dashedPath(pts, .8 * (1 - ss((T - tCatchC) / .25)), clamp((T - tToss) / (tCatchC - tToss), .1, 1)); }
      if (T > tCatchC && T < tCatchC + .2) { const c = proj(K.W.wrL.clone().lerp(K.W.wrR, .5)); hitSpark(c[0], c[1], T - tCatchC, .45, 44); }
      tkChalk(g, '2G', w * .16, h * .78, 100 * PX, ss((T - 82.3) / .2), .08, ss((T - 82.3) / .35)); } };
};
// ---------------------------------------------------------------- s033 (85.60-88.52) Kael stops without turning and speaks over his shoulder; Kirito small behind him at the wall
SH.c04_s033 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1); IRG.dent(1);
  const kp = V3(-1.1, 2.15, 0);
  const st = { hz: .9, lean: .05, LH: [.04, .26, .68], RH: [.04, -.26, .68], idle: 1 };
  use(KA, kp.x, kp.y, Math.PI, [[0, tkAt(0, st)], [85.85, tkAt(0, { ...st, hyw: -.75, twist: -.12 }), 'out'], [88.52, tkAt(0, { ...st, hyw: -.8, twist: -.15 })]]);
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 1), gaze: [-.6, 0] };
  const kneel = tkAt(0, { hz: .47, lean: .35, hp: .1, LF: [.25, .14], RF: [-.32, -.14], LH: [.3, .14, .92], RH: [.3, -.14, .92], cL: 1, cR: 1, idle: 1 });
  use(K, PIN.x, PIN.y - .1, KDY, [[0, kneel], [86.4, { ...kneel, hp: -.2 }]]); K.face = 'serious'; K.bandOn = true;
  lookF(V3(-3.4, 1.35, 2.05), V3(-.5, 2.25, 1.95), 34);
  return { set: 'rings', speed: 0, post: () => { const arms = K.W.wrL.clone().lerp(K.W.wrR, .5); setChain([arms.clone().add(V3(-.2, 0, .05)), arms.clone().add(V3(0, -.05, .1)), arms.clone().add(V3(.2, 0, .02)), arms.clone().add(V3(.2, .1, -.3)), V3(KD.x + .4, PIN.y - .3, .05)], 30); } };
};
// ---------------------------------------------------------------- s034 (88.52-90.40) close: he hugs the chain, considers, drops into a push-up; the arms give; his face hits the plates. Chalk "0"
SH.c04_s034 = (T, u) => {
  IRG.light(T); IRG.screen(FILE_LINES, 1); IRG.dent(1);
  const tDown = 89.5, tPlank = 89.72, tFace = 90.0, hs = hitClock(T, [tFace], .07);
  const kp = V3(PIN.x, PIN.y - .35, 0);
  const kneel = tkAt(0, { hz: .47, lean: .3, hp: .1, LF: [.25, .14], RF: [-.32, -.14], LH: [.3, .14, .92], RH: [.3, -.14, .92], cL: 1, cR: 1, idle: 1 });
  const plank = tkAt(0, { hz: .9, lean: 0, hp: -.25, LF: [-.02, .12], RF: [-.02, -.12], LH: [.6, .17, 1.3], RH: [.6, -.17, 1.3], cL: .2, cR: .2, idle: 0 });
  const buckle = { ...plank, LH: [.32, .26, 1.25], RH: [.32, -.26, 1.25], hp: .25 };
  use(K, kp.x, kp.y, KDY, [[0, kneel], [88.9, { ...kneel, hp: -.15, hyw: .2 }], [tDown - .1, { ...kneel, hp: -.05 }], [tDown + .02, plank, 'snap'], [tPlank + .2, plank], [tFace, buckle, 'snap']]);
  K.face = T < tFace ? KF.sample(T) : 'hit'; K.bandOn = true; K.freezeAt = hs;
  const ang = T < tDown ? 0 : T < tPlank ? 1.2 * eo((T - tDown) / (tPlank - tDown)) : 1.2 + .3 * ei((hs - tPlank - .2) / (tFace - tPlank - .2));
  if (ang > 0) { const R = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), ang); K.root.quaternion.copy(R); K.root.position.set(kp.x, kp.y + .3, 0); }
  if (T > tFace) PUFF.burst(T - tFace, V3(kp.x, kp.y - 1.25, 0), { count: 8, r0: .05, r1: .45, size: .07, life: .5, up: .03, flat: .9, seed: 97 });
  lookF(V3(kp.x + 1.0, kp.y - 3.0, .6).add(shake(T, decay(T - hs, .03, 12) * (T > tFace ? 1 : 0))), V3(kp.x, kp.y - .75, .55), 30);
  return { set: 'rings', speed: 0, post: () => { if (T < tDown) { const arms = K.W.wrL.clone().lerp(K.W.wrR, .5); setChain([arms.clone().add(V3(-.2, 0, .05)), arms.clone().add(V3(0, -.05, .1)), arms.clone().add(V3(.2, 0, .02)), arms.clone().add(V3(.2, .1, -.3)), V3(KD.x + .4, PIN.y - .3, .05)], 30); }
      else setChain([V3(kp.x - .35, kp.y - .2, .05), V3(kp.x - .3, kp.y - .5, .05), V3(kp.x - .1, kp.y - .4, .05), V3(kp.x + .2, kp.y - .3, .05), V3(kp.x + .45, kp.y - .1, .05)], 26); },
    after: () => { if (T > tFace && T < tFace + .25) { const c = proj(V3(kp.x, kp.y - 1.25, .1)); hitSpark(c[0], c[1], T < tFace + .07 ? .02 : T - tFace - .05, .5, 47); }
      tkChalk(g, '0', w * .8, h * .26, 150 * PX, ss((T - 90.08) / .15), -.1, ss((T - 90.08) / .2)); } };
};
