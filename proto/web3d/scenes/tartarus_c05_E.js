// tartarus c05 block E (included by scenes/tartarus_c05.js): the training panels, year 10-20, 10G, the throw, the team, the subscribe gag, s050-s070.
// Fights per docs/MOTION_RULES.md §4b: readable contact, hit-stop, brush spark, real knockback, decaying shake; body slams with a.motion = false.
// Marks: junk corner (JC) open floor x -1.5..3, y -3..1.5; the chamber (GC) centre at the origin, doorway at -Y.
// The sparring axis in the chamber: Kirito (toned, KT) at KS (-.6, .2) facing +X, Kael at (.95, .2) facing -X; the throw lands Kael on his back
// along X with the head near Kirito's feet (x -.95) and the feet at about x -3.4; the crater star at KCR (-2.1, .2).
const KS = V3(-.6, .2, 0);   /* KCR (the crater) is set after throwState */
// ---------------------------------------------------------------- panel 1 (s050): Lyra throws bolts from every angle; he dodges more and more of them; chalk scoreboard DODGED 3... 11... 27
function panelLyra(T) {
  JC.light(T); JC.sketch(false); JC.ceilHole(true);
  const lp = V3(-1.4, -1.0, 0), kp = V3(1.5, -.6, 0), P = .55, i = Math.floor(T / P), ph = (T % P) / P, side = (i % 3) - 1;
  const arm = [[.1, .35, 1.5], [.45, .1, 1.25], [.2, .3, .9]][i % 3];
  use(LY, lp.x, lp.y, yawTo(lp, kp), [[0, tkAt(0, { hz: .88, lean: .1, LH: arm, cL: ph < .3 ? .2 : .6, RH: [.06, -.23, .74], idle: 1 })]]);
  lyraBase(T, { cup: null, bolt: ph > .5 ? 'L' : null, face: 'normal, level, smirk' });
  const dodge = Math.sin(Math.PI * clamp((ph - .1) / .6, 0, 1));
  use(KT, kp.x, kp.y, yawTo(kp, lp), [[0, P_STAND({ hz: .84, lean: .1 * dodge, roll: side * .35 * dodge, twist: -side * .4 * dodge, hyw: side * .3 * dodge, hp: .05, LH: [.2, .24, 1.0], RH: [.2, -.24, 1.0], cL: .8, cR: .8 })]]); KT.motion = false; KT.face = 'determined';
  return { set: 'junk', post: () => { const from = LY.W.wrL, to = KT.W.hc.clone().add(V3(.2, side * .25, .05)), q = clamp(ph / .5, 0, 1); BOLTS[0].visible = ph < .5; BOLTS[0].position.copy(lv(from, to.clone().add(to.clone().sub(from).multiplyScalar(.6)), q)); BOLTS[0].rotation.set(T * 30, T * 20, 0);
      lookF(V3(.1, -4.1, 1.5), V3(.05, -.6, 1.2), 28); },
    after: () => { const n = T < 131.9 ? 3 : T < 132.45 ? 11 : 27; tkChalk(g, 'DODGED ' + n, w * .78, h * .14, 54 * PX, 1, -.06, 1); } };
}
// ---------------------------------------------------------------- panel 2 (s051): a vacuum with fists and a forklift "MEAN" charge him; he ducks the fists, vaults the forks, slaps the vacuum's power switch
function panelBots(T, t0 = 133.0) {
  JC.light(T); JC.sketch(false); JC.ceilHole(true); JC.vacuum.visible = JC.forklift.visible = false;
  const q = ((T - t0) % 2.25 + 2.25) % 2.25, tD = .45, tV = 1.05, tS = 1.8;
  const kp = V3(.6, -.8, 0);
  const vx = kp.x + 2.4 - 1.65 * eo(q / .5), vSw = q < tS ? 1 : 0;
  bot(VAC, { x: vx, y: kp.y + .05, yaw: Math.PI, armL: q < tD ? ss(q / tD) * .9 : q < tS ? .3 + .2 * Math.sin(q * 12) : .1 * (1 - ss((q - tS) / .3)), armR: q > .2 && q < tD + .1 ? 1 : .2, tilt: q > tS ? -.12 * ss((q - tS) / .3) : 0, sw: vSw, smoke: q > tS ? .6 : .2 }, T);
  const fx = kp.x - 3.4 + 4.8 * clamp((q - .55) / .9, 0, 1);
  bot(FORK, { x: fx, y: kp.y - .05, yaw: 0, fork: .25, tilt: 0, wheel: fx }, T);
  // Kirito: duck under the punch (tD), turn and vault the forks (tV: in the air over them), land, slap the switch (tS)
  const air = q > tV - .2 && q < tV + .25 ? Math.sin(Math.PI * (q - tV + .2) / .45) : 0;
  const duck = tkAt(-.15, { hz: .78, lean: -.35, hp: -.15, hy: .25, LF: [.05, .32], RF: [-.35, -.05], LH: [.2, .3, 1.15], RH: [.25, -.2, 1.15], cL: .9, cR: .9 });
  const vault = tkAt(0, { hz: .75, lean: .3, LF: [.15, .15], RF: [-.1, -.15], LFz: .35, RFz: .35, LH: [.2, .35, 1.0], RH: [.2, -.35, 1.0], cL: .5, cR: .5 });
  KT.root.position.copy(kp); const sw = VAC.switchPos(), sl = loc(KT, sw.clone().add(V3(0, 0, .03)));
  use(KT, kp.x, kp.y, 0, [[0, P_STAND({ hz: .84, LH: [.2, .24, 1.05], RH: [.2, -.24, 1.05], cL: .8, cR: .8 })], [tD - .1, P_STAND({ hz: .8, LH: [.2, .24, 1.05], RH: [.2, -.24, 1.05] })], [tD, duck, 'snap'], [tD + .3, duck],
    [tV - .2, { ...duck, hz: .55 }], [tV, vault, 'out'], [tV + .25, duck, 'in'], [tS - .15, P_STAND({ hz: .8, lean: .3, RH: [.3, -.2, 1.25], cR: .2 })], [tS, tkAt(.25, { hz: .6, lean: .75, LF: [.45, .15], RF: [.05, -.15], wR: [sl.x, sl.y, sl.z, 1], cR: .1 }), 'snap'], [2.25, P_STAND({ hz: .82, lean: .1 }), 'out']].map(([t, p, e]) => [t0 + Math.floor((T - t0) / 2.25) * 2.25 + t, p, e]));
  KT.motion = false; KT.root.position.z = .55 * air; KT.face = q < tS ? 'determined' : 'smug';
  return { set: 'junk', speed: .25, post: () => lookF(V3(kp.x + .2, kp.y - 3.8, 1.25), V3(kp.x + .1, kp.y, .9), 28),
    after: () => { if (q > tS && q < tS + .2) { const c = proj(sw); hitSpark(c[0], c[1], q - tS, .55, 81); } if (q > tD - .05 && q < tD + .2) { const c = proj(VAC.fistPos('R')); hitSpark(c[0], c[1], q - tD + .05, .3, 82); } } };
}
// ---------------------------------------------------------------- panel 3 (s052): Kael charges; he drops low, uses Kael's own weight and sweeps the knees; Kael flies, lands, rolls straight back up. Ghost arrow, chalk "×2 SIZE"
function panelSweep(T, t0 = 135.25) {
  chamberBase(T, 'lamps', { dial: 5, screen: '5G', lever: 1, wrap: 40, lamps: 2 }); GC.crack(0, CH5.x, CH5.y, .95, 1);
  const q = ((T - t0) % 2.77 + 2.77) % 2.77, tLow = .75, tSw = .92, tLand = 1.3, tUp = 2.05, hq = hitClock(q, [tSw], .08), base = t0 + Math.floor((T - t0) / 2.77) * 2.77;
  const kp = V3(-.2, 0, 0);
  const low = tkAt(0, { hz: .42, lean: .45, hp: .1, LF: [.25, .2], RF: [-.4, -.2], LH: [.4, .25, .75], RH: [.35, -.25, .75], cL: .7, cR: .7 });
  const sweep = tkAt(0, { hz: .38, lean: .4, hp: .1, LF: [.5, .5], RF: [-.15, -.2], LH: [.25, .35, .7], RH: [.25, -.3, .7], cL: .7, cR: .7 });
  use(K, kp.x, kp.y, 0, [[base, P_STAND({ hz: .84, LH: [.2, .24, 1.05], RH: [.2, -.24, 1.05], cL: .8, cR: .8 })], [base + tLow - .15, P_STAND({ hz: .82, LH: [.2, .24, 1.05], RH: [.2, -.24, 1.05] })], [base + tLow, low, 'snap'], [base + tSw, sweep, 'snap'], [base + tSw + .5, sweep], [base + tUp, P_STAND({ hz: .84, hyw: -.6 }), 'out']]);
  K.motion = false; K.freezeAt = base + hq; K.face = 'determined';
  // Kael: runs in along -X; at the sweep his legs go, the body flies forward over Kirito (tip), lands face down past him, tucks and rolls back up
  const kx0 = 3.4;
  if (q < tSw) { use(KA, kx0, .45, Math.PI, tkRun(base, 0, 6, .727, .16, { hz: .82, lean: .35 })); }
  else {
    const f = clamp((hq - tSw) / (tLand - tSw), 0, 1), r = clamp((q - tLand - .05) / (tUp - tLand - .1), 0, 1);
    const xs = kx0 - 2.7 * .9 * .5 * (tSw / .16 / 6) * 1.0, land = kp.x - 2.0;
    const xr = lerp(kx0 - 3.05, land + .3, eo(f)) - 1.1 * r;
    const ang = (Math.PI / 2 * eo(f)) + (r > 0 ? Math.PI * 1.5 * eio(r) : 0);
    use(KA, xr, .45, Math.PI, [[0, r > 0 && r < 1 ? tkAt(0, { hz: .4, lean: 1.2, hp: .6, LF: [.35, .12], RF: [.35, -.12], LH: [.4, .2, .6], RH: [.4, -.2, .6], cL: .9, cR: .9 }) : r >= 1 ? kaelBase({ hz: .86, lean: .2 }) : tkAt(0, { hz: .9, lean: .2, hp: -.3, LF: [.05, .12], RF: [-.05, -.12], LH: [.6, .3, 1.5], RH: [.6, -.3, 1.5], cL: .3, cR: .3 })]]);
    KA.motion = false; KA.freezeAt = base + hq;
    const hgt = Math.sin(Math.PI * f) * .5 * (1 - r);
    if (r < 1) { KA.root.quaternion.setFromAxisAngle(leftOf(Math.PI), ang % (Math.PI * 2)); KA.root.position.z = hgt + .18 * Math.sin(Math.min(ang, Math.PI)) ; }
  }
  KA.face = q < tSw ? 'rage, frown, zigzag' : q < tUp ? 'wide, raised, o' : 'normal, raised, smirk'; KA.live = { blink: 0 };
  const sq = q - tSw - .08; if (sq > 0) PUFF.burst(sq - (tLand - tSw), V3(kp.x - 2.0, 0, .02), { count: 14, r0: .2, r1: 1.2, size: .1, life: .6, up: .03, flat: 1, seed: 83 });
  chalkAt(CHX2, -.9, -1.6, 0);
  return { set: 'gc', post: () => lookF(V3(-.6, -4.4, 1.35).add(shake(T, decay(sq, .05, 10))), V3(-.6, .2, .85), 26),
    after: () => { if (q > tSw - .02 && q < tSw + .25) { const c = proj(V3(kp.x + .5, .45, .3)); hitSpark(c[0], c[1], q < tSw + .08 ? .02 : q - tSw - .06, .8, 84); }
      const a = ss((q - .3) / .2) * (1 - ss((q - 1.6) / .3)); if (a > 0) { const pts = [V3(2.6, 0, 1.4), V3(1.2, 0, 1.3), V3(kp.x + .3, 0, 1.2), V3(kp.x - .6, 0, 1.6), V3(kp.x - 1.6, 0, .8), V3(kp.x - 2.2, 0, .3)].map(proj); dashedPath(pts, .85 * a, clamp(q / 1.3, .2, 1));
        const e = pts[pts.length - 1]; g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 3 * PX; g.beginPath(); g.moveTo(e[0] + 14 * PX, e[1] - 18 * PX); g.lineTo(e[0], e[1]); g.lineTo(e[0] + 22 * PX, e[1] - 2 * PX); g.stroke(); g.restore(); } } };
}
// ---------------------------------------------------------------- panel 4 (s053): the dial creeps 5G, 6G, 7G
function panelDial(T) {
  const st = T < 138.78 ? 5 : T < 139.5 ? 6 : 7, prev = st === 5 ? 5 : st - 1, t0 = st === 6 ? 138.78 : st === 7 ? 139.5 : 0;
  const v = st === 5 ? 5 : lerp(prev, st, spring(clamp((T - t0) / .4, 0, 1)));
  chamberBase(T, 'lamps', { dial: v + .06 * Math.sin(T * 37), screen: st + 'G', lever: 1, wrap: 40, lamps: 2 });
  const pc = GC.panelPos, n = GC.panelN; lookF(pc.clone().addScaledVector(n, .85).add(V3(0, -.1, .05)), pc, 40);
  return { set: 'gc', after: () => tkChalk(g, st + 'G', w * .8, h * .78, 120 * PX, 1, -.08, 1) };
}
SH.c05_s050 = T => panelLyra(T);
SH.c05_s051 = T => panelBots(T);
SH.c05_s052 = T => panelSweep(T);
SH.c05_s053 = T => panelDial(T);
SH.c05_s053.panels = [T => panelLyra(T), T => panelBots(T, 135.77), T => panelSweep(T, 137.89), T => panelDial(T)];
// ---------------------------------------------------------------- s054 (140.66-142.16) "Year ten.": the tally wall (two walls, onto the ceiling), whip-pan into the chamber: three fist bots at once; duck, palm one into the second (impact frame), flip over the third, tear out its cable; a spring flies at the lens
SH.c05_s054 = (T, u) => {
  if (T < 141.12) { TALLY(1, 1, .1, .08, 4); cellLight(T); lookF(V3(-2.55, 3.55, .95), V3(-3.1, 5.5, 1.9), 26, 0);
    return { set: 'corr', after: () => { tkChalk(g, 'YEAR 10', w * .2, h * .2, 80 * PX, 1, -.08, 1); whip(ss((T - 140.95) / .17), -1); } };
  }
  chamberBase(T, 'lamps', { dial: 7, screen: '7G', lever: 1, wrap: 40, lamps: 3, up: false });
  const kp = V3(.2, -.4, 0), tDk = 141.25, tPalm = 141.45, tFlip = 141.62, tTear = 141.98, hs = hitClock(T, [tPalm], .1);
  const fb0 = V3(kp.x + 1.1, kp.y + .4, 0), fb1 = V3(kp.x + .9, kp.y - .55, 0), fb2 = V3(kp.x - 1.05, kp.y - .1, 0);
  const fly = clamp((hs - tPalm) / .35, 0, 1);
  bot(FB[0], { x: fb0.x, y: fb0.y, yaw: Math.PI + .3, armL: .3, armR: T < tDk + .05 ? ss((T - 141.12) / .13) : .3, lean: .2, fall: 0, smoke: 0 }, T);
  bot(FB[1], { x: fb1.x + 1.4 * eo(fly), y: fb1.y + .2 * eo(fly), yaw: Math.PI - .3, armL: .5, armR: .2, lean: -.4 * fly, fall: fly > .6 ? ss((fly - .6) / .4) : 0, smoke: fly }, T);
  bot(FB[2], { x: fb2.x, y: fb2.y, yaw: 0, armL: .6, armR: .4, lean: .1, fall: T > tTear ? ss((T - tTear) / .15) : 0, smoke: T > tTear ? 1 : 0, broken: T > tTear }, T);
  KT.root.position.copy(kp); const pl = loc(KT, FB[1].corePos ? FB[1].corePos() : fb1.clone().add(V3(0, 0, 1.0))), cr = loc(KT, FB[2].corePos ? FB[2].corePos() : fb2.clone().add(V3(0, 0, 1.0)));
  use(KT, kp.x, kp.y, 0, [[0, P_STAND({ hz: .82, LH: [.2, .24, 1.05], RH: [.2, -.24, 1.05], cL: .8, cR: .8 })], [tDk, tkAt(0, { hz: .5, lean: .5, LF: [.25, .2], RF: [-.25, -.2], LH: [.3, .25, 1.0], RH: [.3, -.25, 1.0], cL: .9, cR: .9 }), 'snap'],
    [tPalm - .05, tkAtYaw(0, -.5, { hz: .7, lean: .2, LF: [.3, .2], RF: [-.25, -.2], RH: [-.05, -.3, 1.05], cR: .1, LH: [.3, .25, 1.0] })], [tPalm, tkAtYaw(0, -.55, { hz: .72, lean: .3, LF: [.35, .2], RF: [-.3, -.2], RH: [.62, -.15, 1.05], cR: 0, LH: [-.1, .3, .95] }), 'snap'],
    [tFlip + .25, tkAtYaw(-.6, Math.PI, { hz: .8, lean: .2, LF: [-.75, .15], RF: [-.85, -.15], RH: [.3, -.2, 1.1], LH: [.3, .2, 1.1] }), 'out'], [tTear - .05, tkAtYaw(-.75, Math.PI, { hz: .82, lean: .2, LF: [-.75, .15], RF: [-.85, -.15], wR: [cr.x, cr.y, cr.z, .8], cR: 1, LH: [.3, .2, 1.1] })], [tTear + .05, tkAtYaw(-.6, Math.PI, { hz: .84, lean: -.1, LF: [-.75, .15], RF: [-.85, -.15], RH: [-.1, -.35, 1.25], cR: 1, LH: [.3, .2, 1.1] }), 'snap']]);
  KT.motion = false; KT.freezeAt = hs; KT.face = 'angry';
  const air = T > tFlip && T < tFlip + .25 ? Math.sin(Math.PI * (T - tFlip) / .25) : 0; KT.root.position.z = .6 * air;
  const sq = T - tPalm; if (sq > 0) SPK.emit(sq, fb1.clone().add(V3(0, 0, 1.0)), { count: 26, speed: 2.4, dir: V3(1, 0, .3), cone: 1.1, life: .4, floor: .01, seed: 85 });
  if (T > tTear) SPK.emit(T - tTear, FB[2].corePos ? FB[2].corePos() : fb2.clone().add(V3(0, 0, 1)), { count: 30, speed: 2, dir: V3(0, 0, 1), cone: 1.6, life: .5, floor: .01, seed: 86 });
  lookF(V3(kp.x - .2, kp.y - 4.2, 1.6).add(shake(T, decay(sq, .08, 8))), V3(kp.x, kp.y + .1, .95), 26);
  return { set: 'gc', post: () => { if (T > tTear) setChain([KT.W.wrR.clone(), KT.W.wrR.clone().add(V3(.15, -.1, -.2)), (FB[2].corePos ? FB[2].corePos() : fb2.clone().add(V3(0, 0, 1)))], 10, .5); },
    after: () => { whip(1 - ss((T - 141.12) / .15), -1); const c = proj(fb1.clone().add(V3(-.1, 0, 1.05)));
      if (sq >= 0 && sq < .07) impactFrame(c[0], c[1], true, 87); if (sq > .05 && sq < .3) hitSpark(c[0], c[1], sq - .05, 1.1, 88);
      if (T > tDk - .1 && T < tDk + .2) { const p = proj(FB[0].fistPos('R')); strikeArc([proj(fb0.clone().add(V3(0, 0, 1.2))), p], .6); }
      tkChalk(g, 'YEAR 10', w * .2, h * .2, 80 * PX, 1, -.08, 1);
      const sp = ss((T - 142.0) / .16); if (sp > 0) { g.save(); g.translate(w * .5, h * .5); g.rotate(T * 9); const s2 = lerp(.1, 3.2, sp) * h; g.strokeStyle = '#c8ccd2'; g.lineWidth = s2 * .06; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 8, r = s2 * .08 + i / 60 * s2 * .35; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * .5 + (i / 60 - .5) * s2 * .3); } g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s056 (142.16-143.66) "Year fifteen.": tilt up the tally wall onto the ceiling, half full
SH.c05_s056 = (T, u) => {
  const q = ss(u / 1.4); TALLY(1, 1, .6, lerp(.25, .5, q), 4); cellLight(T);
  lookF(V3(-2.9, 4.2, 1.0), lv(V3(-3.02, 5.5, 1.6), V3(-3.02, 4.6, 2.4), q), 24);
  return { set: 'corr', after: () => tkChalk(g, 'YEAR 15', w * .2, h * .82, 80 * PX, ss((T - 142.2) / .12), -.08, 1) };
};
// ---------------------------------------------------------------- s057 (143.66-145.18) Nox's upgraded chamber flips gravity: he lands on the floor, the wall, the ceiling, kicking a fist bot off each surface; a white arrow DOWN spins; out: the camera rolls onto the panel
SH.c05_s057 = (T, u) => {
  chamberBase(T, 'lamps', { dial: 7, screen: '7G', lever: 1, wrap: 40, lamps: 3, up: true });
  const seg = T < 144.16 ? 0 : T < 144.66 ? 1 : 2, s0 = [143.66, 144.16, 144.66][seg], q = (T - s0) / .5;
  // surface frames: 0 floor (up +Z), 1 the +Y wall (up -Y), 2 the ceiling (up -Z); Kirito's feet on the surface, kicking the bot off it
  const R = GC.R - .05, up = [V3(0, 0, 1), V3(0, -1, 0), V3(0, 0, -1)][seg], base = [V3(0, 0, 0), V3(0, R, 1.8), V3(0, 0, GC.ceilZ)][seg];
  const qa = [new THREE.Quaternion(), new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), Math.PI / 2), new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), Math.PI)][seg];
  const land = q < .25 ? 1 - ss(q / .25) : 0, tK = .45;
  use(KT, 0, 0, 0, [[s0, tkAt(0, { hz: .62, lean: .3, LF: [.2, .2], RF: [-.2, -.2], LH: [.3, .3, .9], RH: [.3, -.3, .9], cL: .8, cR: .8 })], [s0 + .2, tkAt(0, { hz: .75, lean: .1, LF: [.15, .2], RF: [-.2, -.2], LH: [.2, .3, 1.1], RH: [.2, -.3, 1.1] }), 'out'], [s0 + tK, tkAt(0, { hz: .82, lean: -.35, LF: [-.05, .15], RF: [.7, -.1], RFz: .75, LH: [-.1, .35, 1.2], RH: [.0, -.35, 1.25], cL: .9, cR: .9 }), 'snap']]);
  KT.motion = false; KT.face = 'angry';
  KT.root.quaternion.copy(qa); KT.root.position.copy(base).addScaledVector(up, .35 * land);
  const bp = base.clone().add(new THREE.Vector3(1.0, 0, 0).applyQuaternion(qa)), fly = clamp((T - s0 - tK) / .3, 0, 1);
  bot(FB[seg], { x: 0, y: 0, yaw: Math.PI, armL: .5, armR: q < tK ? ss(q / tK) : .2, lean: -.3 * fly, fall: fly, smoke: fly }, T);
  FB[seg].root.quaternion.copy(qa).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), Math.PI)); FB[seg].root.position.copy(bp).add(new THREE.Vector3(1.4 * eo(fly), 0, .5 * Math.sin(Math.PI * fly)).applyQuaternion(qa));
  const roll = [0, Math.PI / 2, Math.PI][seg] * ss(q * 1.2) + [0, 0, Math.PI][seg] * 0 + (seg ? [0, 0, Math.PI / 2][seg] : 0);
  const camRoll = lerp([0, Math.PI / 2, Math.PI][seg] - (seg ? Math.PI / 2 : 0), [0, Math.PI / 2, Math.PI][seg], ss(q * 1.5)) + (T > 144.95 ? Math.PI * ss((T - 144.95) / .23) : 0);
  const cp = base.clone().addScaledVector(up, 1.1).add(new THREE.Vector3(.5, -3.0, 0).applyQuaternion(qa));
  lookF(cp, base.clone().addScaledVector(up, .9).add(new THREE.Vector3(.5, 0, 0).applyQuaternion(qa)), 22, camRoll);
  return { set: 'gc', speed: .3, after: () => { const c = [w * .82, h * .22], a = T * 4 + seg * 1.6; g.save(); g.translate(c[0], c[1]); g.rotate(a); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 4 * PX; g.shadowColor = '#fff'; g.shadowBlur = 10 * PX;
      g.beginPath(); g.moveTo(0, -40 * PX); g.lineTo(0, 40 * PX); g.moveTo(-18 * PX, 20 * PX); g.lineTo(0, 40 * PX); g.lineTo(18 * PX, 20 * PX); g.stroke(); g.font = `700 ${Math.round(22 * PX)}px "DejaVu Sans", sans-serif`; g.fillStyle = '#fff'; g.fillText('DOWN', 10 * PX, -8 * PX); g.restore();
      if (q > tK / .5 * .5 && q < tK / .5 * .5 + .4) { const p = proj(bp.clone().addScaledVector(up, .9)); hitSpark(p[0], p[1], (T - s0 - tK), .8, 89 + seg); } } };
};
// ---------------------------------------------------------------- s058 (145.18-146.68) "Year twenty.": close on the control panel flashing red: TEN G
SH.c05_s058 = (T, u) => {
  const bl = Math.sin(T * 12) > -.4 ? 0 : 1; chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10 + .1 * Math.sin(T * 40), screen: 'TEN G', col: '#ff4a3a', blink: bl, lever: 1, wrap: 40, lamps: 3, up: true });
  const pc = GC.panelPos, n = GC.panelN; lookF(pc.clone().addScaledVector(n, 1.35 - .15 * ss(u / 1.5)).add(V3(0, .1, .25)), pc.clone().add(V3(0, 0, .25)), 36);
  return { set: 'gc', after: () => tkChalk(g, 'YEAR 20', w * .2, h * .2, 80 * PX, ss((T - 145.25) / .12), -.08, 1) };
};
// 10G air: a slow heat-haze warp of the finished frame (horizontal slices shifted by a travelling sine)
function haze(k, T) { if (k <= 0) return; tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); const n = 48, sh2 = h / n; for (let i = 0; i < n; i++) { const dx = Math.sin(i * .7 + T * 6) * 3.5 * PX * k; g.drawImage(tmp, 0, i * sh2, w, sh2, dx, i * sh2, w, sh2); } }
// ---------------------------------------------------------------- s059 (146.68-148.18) medium: he steps inside; the air shimmers; the plates sag under his foot; dust pinned flat. Chalk "10G = 10 × EARTH"
SH.c05_s059 = (T, u) => {
  chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true });
  const kp = V3(.2, -3.3, 0), tStep = 147.25;
  use(K, kp.x, kp.y, Math.PI / 2, [[0, P_STAND({ hz: .88 })], [146.95, tkAt(0, { hz: .86, lean: .12, LF: [.5, .12], RF: [-.08, -.12], LFz: .08 })], [tStep, tkAt(.3, { hz: .78, lean: .2, LF: [.55, .12], RF: [-.08, -.12] }), 'snap'], [148.18, tkAt(.32, { hz: .8, lean: .15, LF: [.55, .12], RF: [-.08, -.12] })]]);
  K.face = 'determined';
  const fp = kp.clone().add(V3(.12, .55, 0)); GC.crack(1, fp.x, fp.y, .3, T > tStep ? 1 + .6 * ss((T - tStep) / .25) : 0);
  if (T > tStep) PUFF.burst(T - tStep, fp, { count: 14, r0: .05, r1: .8, size: .06, life: .9, up: -.02, flat: 1, seed: 91 });
  lookF(V3(kp.x + 2.1, kp.y + 2.3, 1.15), V3(kp.x, kp.y + .3, .75), 28);
  return { set: 'gc', after: () => { haze(.8, T); tkChalk(g, '10G = 10 × EARTH', w * .3, h * .86, 54 * PX, ss((T - 146.9) / .15), -.04, ss((T - 146.9) / .5)); } };
};
// ---------------------------------------------------------------- s060 (148.18-150.52) close: a white outline of an ordinary human skeleton appears beside him and crumples like paper under the pressure
SH.c05_s060 = (T, u) => {
  chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true });
  const kp = V3(.5, -2.7, 0);
  use(K, kp.x, kp.y, Math.PI / 2, [[0, P_STAND({ hz: .84, lean: .1, hp: .05 })], [149.6, P_STAND({ hz: .84, lean: .1, hp: .1, hyw: -.4 }), 'out']]); K.face = T < 149.5 ? 'serious' : 'determined';
  return { set: 'gc', post: () => { const hc = K.W.hc; lookF(hc.clone().add(V3(-1.3, 2.3, -.45)), hc.clone().add(V3(-.5, 0, -.55)), 28); },
    after: () => { const f = proj(kp.clone().add(V3(-.75, .15, 0))), hh = proj(kp.clone().add(V3(-.75, .15, 1.75))); ghostSkeleton(f[0], f[1], f[1] - hh[1], .9 * ss((T - 148.3) / .3), ss((T - 148.95) / .6)); haze(.6, T); } };
};
// ---------------------------------------------------------------- s061 (150.52-154.49) toned now: he rolls his shoulders, three easy steps in 10G (ghost of his skinny Part 4 self beside him); then Kael steps in: jab, hook, right hand; three blocks in flowing arcs, impact frame on the third
const B1 = 152.92, B2 = 153.34, B3 = 153.8;
SH.c05_s061 = (T, u) => {
  chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true });
  const tRoll = 150.7, tW = 151.35, tAtk = 152.45, hs = hitClock(T, [B1, B2, B3], .08), at = T < tAtk ? T : hs;
  const guard = (e = {}) => tkAt(.95, { hz: .78, lean: .12, LF: [1.15, .2], RF: [.75, -.2], LH: [.3, .18, 1.42], RH: [.24, -.16, 1.34], cL: 1, cR: 1, idle: 1, ...e });
  // Kirito: shoulder roll at the start, three firm steps (+X), guard up as Kael comes; three blocks: outside forearm (jab), high cover (hook), cross parry (right)
  use(KT, KS.x - .95, KS.y, 0, [[0, P_STAND({ hz: .86 })], [tRoll, P_STAND({ hz: .86, shrug: .9, hp: -.15 }), 'out'], [tRoll + .3, P_STAND({ hz: .86, shrug: 0, hp: .1 }), 'out'], [tRoll + .55, P_STAND({ hz: .86, shrug: .6, hp: -.1 }), 'out'], [tW - .05, P_STAND({ hz: .86 }), 'out'],
    ...tkWalk(tW, 0, 3, .32, .32, { hz: .84, lean: .06 }), [tAtk, guard()], [B1 - .07, guard()], [B1, guard({ LH: [.42, .05, 1.55], twist: .25, hyw: .2 }), 'snap'], [B2 - .07, guard({ twist: .1 })], [B2, guard({ LH: [.2, .27, 1.62], RH: [.24, -.16, 1.34], twist: .2, hyw: -.15, lean: .05 }), 'snap'],
    [B3 - .07, guard({ twist: -.1 })], [B3, guard({ LH: [.36, -.08, 1.45], RH: [.2, -.18, 1.3], twist: .45, hyw: .3, hz: .74 }), 'snap'], [154.49, guard({ LH: [.36, -.08, 1.45], twist: .45, hz: .72 }), 'out']]);
  KT.freezeAt = at; KT.face = T < tAtk ? 'serious' : 'determined';
  // Kael: steps in from +X, jab (left), hook (right, round at head height), right hand (straight); each strike lands on the block in 2 frames
  const kx = 1.5, kpp = V3(KS.x + kx, KS.y, 0), ko = loc(KA, V3(KS.x + .5, KS.y + .05, 1.55));
  const kg = (e = {}) => tkAt(0, { hz: .8, lean: .2, LF: [.25, .22], RF: [-.25, -.2], LH: [.3, .2, 1.1], RH: [.25, -.18, 1.05], cL: 1, cR: 1, ...e });
  use(KA, kpp.x + 1.3, kpp.y, Math.PI, [[0, kg()], [tAtk - .4, kg()], ...tkWalk(tAtk - .4, 0, 2, .45, .2, { hz: .8, lean: .2, LH: [.3, .2, 1.1], RH: [.25, -.18, 1.05], cL: 1, cR: 1 }).map(([t, p, e]) => [t, p, e]),
    [B1 - .08, kg({ hx: 1.05, LF: [1.25, .2], RF: [.87, -.18], LH: [.1, .25, 1.15], twist: -.2 })], [B1, kg({ hx: 1.11, LF: [1.31, .2], RF: [.9, -.18], LH: [.62, .1, 1.1], twist: .35, cL: 1 }), 'snap'], [B1 + .15, kg({ hx: 1.08, LF: [1.31, .2], RF: [.9, -.18] }), 'out'],
    [B2 - .1, kg({ hx: 1.12, LF: [1.4, .2], RF: [.98, -.18], RH: [.0, -.5, 1.15], twist: .4 })], [B2, kg({ hx: 1.25, LF: [1.45, .2], RF: [1.02, -.18], RH: [.5, -.15, 1.2], twist: -.5 }), 'snap'], [B2 + .15, kg({ hx: 1.2, LF: [1.45, .2], RF: [1.02, -.18] }), 'out'],
    [B3 - .1, kg({ hx: 1.12, LF: [1.45, .2], RF: [1.02, -.18], RH: [-.05, -.25, 1.1], twist: .45 })], [B3, kg({ hx: 1.11, LF: [1.45, .2], RF: [1.02, -.18], RH: [.62, -.02, 1.12], twist: -.55, lean: .35 }), 'snap'], [154.49, kg({ hx: 1.12, LF: [1.45, .2], RF: [1.02, -.18], RH: [.62, -.02, 1.12], twist: -.55, lean: .38 }), 'out']]);
  KA.freezeAt = at; KA.face = 'rage, frown, zigzag'; KA.live = { blink: 0 };
  const sq = T - B3;
  const wide = T > tAtk - .3, ghostOn = T > 151.3 && T < 152.3;
  if (ghostOn) use(KG, KS.x - .95 + .05, KS.y + .7, 0, [[0, P_STAND({ hz: .9 })], ...tkWalk(tW, 0, 3, .32, .32, { hz: .9 })]);
  return { set: 'gc', ghosts: ghostOn ? [KG] : [], post: () => {
      if (!wide) { const hp = KT.W.hip; lookF(hp.clone().add(V3(.9, -2.6, .55)), hp.clone().add(V3(.2, .2, .35)), 28); }
      else { const pan = ss((T - tAtk + .3) / .3); lookF(V3(KS.x + .6, KS.y - 3.4, 1.35).add(shake(T, decay(sq, .06, 9) + decay(T - B1, .02, 12) + decay(T - B2, .025, 12))), lv(V3(KS.x - .1, KS.y, 1.1), V3(KS.x + .75, KS.y, 1.25), pan), 28); } },
    after: () => { if (wide) for (const [tb, sd] of [[B1, 1], [B2, -1], [B3, 1]]) { const d = T - tb; if (d > -.02 && d < .3) { const c = proj(KT.W[sd > 0 ? 'wrL' : 'wrR'].clone().add(V3(.06, 0, .03))); hitSpark(c[0], c[1], d < .08 ? .02 : d - .06, tb === B3 ? 1.0 : .6, 92 + Math.round(tb)); } }
      if (sq >= 0 && sq < .07) { const c = proj(KT.W.wrL); impactFrame(c[0], c[1], true, 95); }
      if (wide && T > B3 - .12 && T < B3 + .25) strikeArc([proj(V3(KS.x + 1.5, KS.y, 1.55)), proj(V3(KS.x + 1.0, KS.y, 1.6)), proj(KT.W.wrL)], .7); haze(.45, T); } };
};
// ---------------------------------------------------------------- s064 (154.49-155.89) wordless. Slow motion: he catches the arm and throws Kael over his shoulder; impact frame, dust ring, plates star. Then a reaction insert: Lyra and Nox in the doorway, frozen mid-bite, a crumb in the air
function throwState(Tq) {   // Tq: action clock (slow motion); Kael's right hand stays in the grip, his body flips about it
  const t0 = 154.49, tL = .45, tF = 1.05, q = Tq - t0;
  const f = clamp((q - tL) / (tF - tL), 0, 1), th = -1.5 * Math.PI * eio(f);
  const grip = lv(V3(KS.x + .38, KS.y - .05, 1.35), V3(KS.x + .02, KS.y - .18, 1.45), ss(q / tL)).lerp(V3(KS.x - .9, KS.y - .2, .82), ss(f));
  const R = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), th), hand = V3(-.45, .2, .95).multiplyScalar(1.4).applyQuaternion(R);
  const root = grip.clone().sub(hand); root.z = Math.max(root.z, f >= 1 ? .18 : -9);
  return { q, f, th, R, root, grip, landed: f >= 1 };
}
const KDOWN = throwState(154.49 + 1.05), KCR = KDOWN.root.clone().add(V3(1.26, 0, 0)).setZ(0);   // where Kael lies after the throw; the crater centre under his body
SH.c05_s064 = (T, u) => {
  const tIns = 155.33;
  if (T < tIns) {
    chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true });
    const slow = 154.49 + (T - 154.49) * 1.45, ts = throwState(Math.min(slow, 154.49 + 1.05)), tImp = 154.49 + 1.05 / 1.45;
    KT.root.position.copy(KS); const gl = loc(KT, ts.grip), gl2 = loc(KT, ts.grip.clone().add(V3(.12, .05, -.06)));
    const load = tkAtYaw(.15, Math.PI, { hz: .6, lean: .9, hp: -.1, LF: [.05, .2], RF: [.3, -.2], wR: [gl.x, gl.y, gl.z, 1], cR: 1, wL: [gl2.x, gl2.y, gl2.z, 1], cL: 1 });
    use(KT, KS.x, KS.y, 0, [[154.49, tkAt(0, { hz: .74, lean: .15, LF: [.25, .2], RF: [-.2, -.2], LH: [.45, -.05, 1.45], RH: [.3, -.2, 1.35], cL: 1, cR: 1 })], [154.49 + .12 / 1.45, tkAt(0, { hz: .74, lean: .2, LF: [.25, .2], RF: [-.2, -.2], wR: [gl.x, gl.y, gl.z, 1], cR: 1, wL: [gl2.x, gl2.y, gl2.z, 1], cL: 1 }), 'snap'],
      [154.49 + .45 / 1.45, load, 'out'], [tImp, tkAtYaw(.15, Math.PI, { hz: .55, lean: 1.2, hp: -.2, LF: [.05, .2], RF: [.3, -.2], wR: [gl.x, gl.y, gl.z, 1], cR: 1, wL: [gl2.x, gl2.y, gl2.z, 1], cL: 1 }), 'out']]);
    KT.motion = false; KT.face = 'angry';
    const kg = tkAt(0, { hz: .8, lean: .3, LF: [.25, .22], RF: [-.25, -.2], LH: [.3, .2, 1.1], cL: 1, cR: .6 }), kr = (KA.root.position.copy(ts.root), KA.root.quaternion.copy(ts.R), loc(KA, ts.grip)), kw = 1;
    use(KA, 0, 0, Math.PI, [[0, ts.f > 0 ? tkAt(0, { hz: .9, lean: .1, hp: -.4, LF: [.08, .14], RF: [-.08, -.14], LH: [.2, .35, 1.4], cL: .2, wR: [kr.x, kr.y, kr.z, kw], RH: [.5, -.15, 1.5], cR: .6 }) : { ...kg, wR: [kr.x, kr.y, kr.z, kw] }]]);
    KA.motion = false; KA.root.position.copy(ts.root); KA.root.quaternion.copy(ts.R); KT.face = 'angry'; KA.face = ts.f > 0 ? 'wide, raised, o' : 'rage, frown, zigzag'; KA.live = { blink: 0 };
    const sq = T - tImp; GC.crack(0, KCR.x, KCR.y, 1.5, sq > 0 ? 1 + eo(sq / .1) : 0);
    if (sq > 0) { PUFF.burst(sq, KCR, { count: 34, r0: .4, r1: 2.6, size: .14, life: 1, up: .05, flat: 1, seed: 97 }); SPK.emit(sq, KCR.clone().add(V3(0, 0, .1)), { count: 30, speed: 2.6, dir: V3(0, 0, 1), cone: 1.5, life: .4, floor: .01, seed: 98 }); }
    lookF(V3(KS.x - .5, KS.y - 4.4, 1.35).add(shake(T, decay(sq, .14, 7))), V3(KS.x - .6, KS.y, 1.25), 26);
    return { set: 'gc', speed: 0, after: () => { const c = proj(KCR.clone().add(V3(0, 0, .2))); if (sq >= 0 && sq < .1) impactFrame(c[0], c[1], true, 99); if (sq > .08 && sq < .45) { ring2(c[0], c[1], 40 * PX + (sq - .08) * 1400 * PX, .9 * (1 - (sq - .08) / .37), 8); hitSpark(c[0], c[1], sq - .08, 1.5, 100); }
        if (ts.f > 0 && ts.f < 1) { const pts = []; for (let i = 0; i <= 12; i++) { const s2 = throwState(154.49 + .45 + (1.05 - .45) * i / 12 * ts.f); pts.push(proj(s2.root.clone().add(V3(0, 0, 1.25).applyQuaternion(s2.R)))); } strikeArc(pts, .65); } } };
  }
  // reaction insert: the doorway, Lyra and Nox frozen mid-bite; a crumb hangs in the air
  chamberBase(T, 'door', { dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  const d = GC.doorway;
  use(LY, d.x - .35, d.y + .35, Math.PI / 2 + .1, [[0, tkAt(0, { hz: .9, lean: -.05, RH: [.2, -.08, 1.42], cR: .9, LH: [.06, .23, .74], idle: 0 })]]); lyraBase(T, { cup: null, bolt: null, face: 'wide, raised, o' }); LY.freezeAt = 155.3;
  use(NX, d.x + .4, d.y + .3, Math.PI / 2 - .2, [[0, tkAt(0, { hz: .9, RH: [.2, -.05, 1.25], cR: .9, LH: [.1, .26, .7], idle: 0 })]]); noxBase(T, { face: 'wide, raised, o', ears: -.4, tool: { R: 'none', L: 'bread' } }); NX.freezeAt = 155.3;
  return { set: 'gc', post: () => { BREAD.visible = true; BREAD.position.copy(LY.W.wrR).add(V3(0, 0, .04)); BREAD.scale.setScalar(.8); CRUST.visible = true; CRUST.scale.setScalar(.5); CRUST.position.copy(lyraHead(LY).clone().add(V3(.1, .12, -.12)).lerp(NX.W.hc, .25)); CRUST.position.z += .02 * Math.sin(T * 2);
      const m = lyraHead(LY).clone().lerp(NX.W.hc, .5); lookF(m.clone().add(V3(.1, 2.3, -.1)), m.clone().add(V3(0, 0, .02)), 32); },
    after: () => { desat(.25); } };
};
// Kael on his back in the crater: head toward +X (near Kirito's feet), feet toward -X; arms out
function kaelDown(T, e = {}) { const R = KDOWN.R, root = KDOWN.root.clone();
  use(KA, 0, 0, Math.PI, [[0, tkAt(0, { hz: .93, lean: 0, hp: -.3 + .05 * Math.sin(T * 1.6), hyw: .16 * Math.sin(T * 1.1), LF: [.06, .14], RF: [-.06, -.14], LH: [.05, .55, 1.1], RH: [.05, -.55, 1.1], cL: .5, cR: .5, idle: 0, ...e })]]); KA.motion = false; KA.root.position.copy(root); KA.root.quaternion.copy(R); }
// ---------------------------------------------------------------- s065 (155.89-157.39) top-down: Kael on his back in the crater, cracks radiating from his body like a star: "...Again."
SH.c05_s065 = (T, u) => {
  chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  kaelDown(T); KA.face = 'normal, raised, dash'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), gaze: [0, .3] };
  PUFF.clump((T - 155.9) % 1.5, KCR.clone().add(V3(-.6, .9, .05)), { count: 3, r: .4, size: .07, life: 1.5, seed: 101 });
  lookF(V3(KCR.x + .2, KCR.y - .15, 3.95), V3(KCR.x + .25, KCR.y, 0), 22, Math.PI / 2);
  return { set: 'gc', after: () => { const hw2 = ss((T - 157.1) / .29); if (hw2 > 0) { g.save(); g.fillStyle = '#0d0e12'; g.beginPath(); g.ellipse(w * .5, -h * .2 + hw2 * h * .45, w * .09, h * .35, 0, 0, 7); g.fill(); g.restore(); } } };
};
// ---------------------------------------------------------------- s066 (157.39-160.59) close: the offered hand from above; 10G haze bends the light around it: "Tomorrow. You're getting old, remember?"
SH.c05_s066 = (T, u) => {
  chamberBase(T, 'red10', { base: '#f6e2dc', shade: [.58, .5, .56], dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  kaelDown(T); KA.face = 'normal, level, dash';
  const kp = V3(KCR.x + 1.55, KCR.y - .7, 0);
  use(KT, kp.x, kp.y, Math.PI * .85, [[0, P_STAND({ hz: .84, lean: .45, hp: .5, RH: [.48, -.08, .75], cR: .25 })], [158.6, P_STAND({ hz: .84, lean: .5, hp: .55, RH: [.52, -.05, .7], cR: .2, hyw: .1 }), 'out']]); KT.face = KF.sample(T);
  return { set: 'gc', post: () => { const hd = KA.W.hc, hand = KT.W.wrR, sh = KT.W.hc; lookF(sh.clone().add(V3(.85, -1.1, .55)), hd.clone().lerp(hand, .5), 28); }, after: () => haze(.9, T) };
};
// ---------------------------------------------------------------- s068 (160.59-162.70) memory flash in white outline: Kael lifting him by the collar against the wall (Part 4); white flash; now Kirito pulls Kael up by the hand and Kael smiles
SH.c05_s068 = (T, u) => {
  const tNow = 161.45;
  if (T < tNow) {
    const pin = V3(0, 3.3, 0);
    use(KG, pin.x, pin.y, -Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: -.08, hp: -.25, LF: [.02, .1], RF: [-.02, -.1], LH: [.3, .1, 1.45], RH: [.3, -.1, 1.45], cL: 1, cR: 1, idle: 0 })]], .46);
    KAG.root.position.set(pin.x, pin.y - 1.05, 0); const col = loc(KAG, pin.clone().add(V3(0, -.17, 1.96)));
    use(KAG, pin.x, pin.y - 1.05, Math.PI / 2, [[0, tkAt(0, { hz: .88, lean: .28, wR: [col.x, col.y, col.z, 1], cR: 1, LH: [.05, .26, .7], LF: [.42, .14], RF: [.05, -.16] })]]); KAG.face = 'rage, frown, grim';
    lookF(V3(1.9, .6, 1.7), V3(0, 2.7, 1.6), 30);
    return { set: 'void', ghost: [KG, KAG], after: () => { const f = ss((T - 160.6) / .2) * (1 - ss((T - 161.2) / .25)); if (f < 1) { g.save(); g.globalAlpha = 1 - f; g.fillStyle = '#06070a'; g.fillRect(0, 0, w, h); g.restore(); } } };
  }
  chamberBase(T, 'door', { dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  const tPull = 161.7, up = ss((T - tPull) / .6), kp = V3(KCR.x + 1.55, KCR.y - .7, 0);
  use(KT, kp.x, kp.y, Math.PI, [[0, P_STAND({ hz: .84, lean: .5, hp: .5, RH: [.5, -.06, .72], cR: 1 })], [tPull, P_STAND({ hz: .8, lean: .4, hp: .4, RH: [.5, -.06, .72], cR: 1 })], [tPull + .5, P_STAND({ hz: .86, lean: -.05, hp: .1, RH: [.35, -.1, 1.05], cR: 1, LF: [.05, .15], RF: [-.2, -.15] }), 'out']]); KT.face = 'smug';
  if (up < 1) { kaelDown(T, { RH: [.0, -.55, 1.1] }); const R = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), -1.5 * Math.PI * (1 - up)); KA.root.quaternion.copy(R); KA.root.position.lerp(V3(kp.x - .65, kp.y + .1, 0), up); }
  else { use(KA, kp.x - .65, kp.y + .1, 0, [[0, kaelBase({ RH: [.4, -.15, .85], cR: 1, hp: .1 })]]); }
  KA.face = up > .3 ? 'happy, level, smile' : 'normal, level, dash'; KA.live = { blink: blinkAt(T, 4) };
  return { set: 'gc', post: () => lookF(V3(kp.x - .3, kp.y - 3.0, 1.2), V3(kp.x - .45, kp.y, 1.0), 28), after: () => { if (T < tNow + .08) { g.save(); g.globalAlpha = .55 * (1 - (T - tNow) / .08); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s069 (162.70-165.55) wide: Kael slaps his shoulder; Lyra and Nox walk in laughing; the four sit on the cracked floor in the doorway light; the drone flashes a photo, Nox doing bunny ears behind Kael
const floorSitP = (k = 1, e = {}) => tkAt(0, { hz: .2 / k, lean: .2, hp: .1, LF: [.42, .2], RF: [.4, -.2], LH: [.2, .3, .85], RH: [.2, -.3, .85], cL: .6, cR: .6, idle: 1, ...e });
SH.c05_s069 = (T, u) => {
  chamberBase(T, 'door', { dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  const c = V3(-.5, -1.8, 0), tSlap = 162.95, tSit = 163.75, tPhoto = 165.0;
  // marks around the circle (facing the centre c): Kirito, Kael, Lyra, Nox
  const mk = (ang, r = .75) => V3(c.x + Math.cos(ang) * r, c.y + Math.sin(ang) * r, 0), aK = Math.PI * .45, aA = Math.PI * .8, aL = Math.PI * .1, aN = -Math.PI * .35;
  const pK = mk(aK), pA = mk(aA, .9), pL = mk(aL), pN = mk(aA, 1.5);   // Nox stops behind Kael (outside the circle) for the bunny ears
  KA.root.position.copy(pA); const sl = loc(KA, pK.clone().lerp(pA, .35).add(V3(0, 0, 1.35)));
  use(KT, pK.x, pK.y, aK + Math.PI, [[0, P_STAND()], [tSlap, P_STAND()], [tSlap + .06, P_STAND({ hz: .84, lean: .1, roll: .12 }), 'snap'], [tSit - .2, P_STAND()], [tSit + .3, floorSitP(), 'in']]); KT.face = T < tSlap ? 'serious' : 'smug';
  use(KA, pA.x, pA.y, aA + Math.PI, [[0, kaelBase()], [tSlap - .15, kaelBase({ RH: [.2, -.35, 1.3], cR: .2 })], [tSlap, kaelBase({ wR: [sl.x, sl.y, sl.z, 1], cR: .1 }), 'snap'], [tSlap + .35, kaelBase(), 'out'], [tSit, kaelBase()], [tSit + .35, floorSitP(1.4, { LH: [.2, .3, .9] }), 'in']]);
  KA.face = 'happy, level, smile'; KA.live = { blink: blinkAt(T, 3), open: T > 163.4 && T < 164.6 && Math.sin(T * 18) > 0 ? .5 : 0 };
  // walk in from the doorway to a mark, turn to face the centre, then (sit) floor-sit there: feet rotated into the home frame
  const walkIn = (p, ang, t0, sit, e = {}, k = 1) => { const from = V3(GC.doorway.x + (p.x - c.x) * .4, GC.doorway.y + .4, 0), yaw = yawTo(from, p), dist = from.distanceTo(p) / k, n = Math.max(2, Math.round(dist / .55)), rel = ang + Math.PI - yaw;
    const ft = (f, l) => [dist + f * Math.cos(rel) - l * Math.sin(rel), f * Math.sin(rel) + l * Math.cos(rel)];
    const stand = tkAtYaw(dist, rel, { hz: .9, LF: ft(.0, .12), RF: ft(.0, -.12) }), sitp = tkAtYaw(dist, rel, { hz: .2, lean: .2, hp: .1, LF: ft(.42, .2), RF: ft(.4, -.2), LH: [.2, .3, .85], RH: [.2, -.3, .85], cL: .6, cR: .6 });
    const ks = [...tkWalk(t0, 0, n, dist / n, .26, { hz: .9 }), [t0 + n * .26 + .2, stand, 'out']]; if (sit) ks.push([tSit + .5, stand], [tSit + .85, sitp, 'in']); else ks.push([164.45, stand], [164.65, tkAtYaw(dist, rel, { hz: .9, LF: ft(.0, .12), RF: ft(.0, -.12), ...e }), 'snap']);
    return { from, yaw, keys: ks }; };
  const wl = walkIn(pL, aL, 162.7, true, {}, LY.scale), wn = walkIn(pN, Math.atan2(c.y - 2.1 - pN.y, c.x - 1.5 - pN.x) - Math.PI, 162.85, false, { LH: [.12, .1, 1.78], RH: [.12, -.1, 1.78], ixL: 1, ixR: 1, cL: .9, cR: .9, lean: .1 }, NX.scale);
  use(LY, wl.from.x, wl.from.y, wl.yaw, wl.keys); lyraBase(T, { cup: 'R', bolt: null, face: 'happy, level, smile' }); LY.live.open = Math.sin(T * 16) > .3 ? .5 : 0;
  use(NX, wn.from.x, wn.from.y, wn.yaw, wn.keys);
  noxBase(T, { face: 'happy, level, smile', tool: { R: 'none', L: 'none' } }); NX.live.open = Math.sin(T * 15 + 1) > .2 ? .6 : 0;
  ND.root.visible = true; ND.set(V3(c.x - 1.7, c.y + 1.3, 1.9 + .05 * Math.sin(T * 3)), Math.atan2(-1.3, 1.7), T); ND.flash(T > tPhoto && T < tPhoto + .15 ? 1 - (T - tPhoto) / .15 : 0); ND.screen(null);
  lookF(V3(c.x - 1.5, c.y - 2.1, 1.5), V3(c.x, c.y + .2, .8), 26);
  return { set: 'gc', after: () => { if (T > tPhoto && T < tPhoto + .1) { g.save(); g.fillStyle = `rgba(255,255,255,${.9 * (1 - (T - tPhoto) / .1)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s070 (165.55-167.58) the subscribe gag, wordless: the drone bumps into the lens; its screen shows a bell and SUBSCRIBE; Kirito looks into the lens and taps it; the bell rings; 10G slams the drone to the floor (clunk)
SH.c05_s070 = (T, u) => {
  chamberBase(T, 'door', { dial: 10, screen: 'TEN G', col: '#ff4a3a', lever: 1, wrap: 40, lamps: 3, up: true }); GC.crack(0, KCR.x, KCR.y, 1.5, 2);
  const kp = V3(-.5, -1.0, 0), cam = V3(-.5, -2.95, 1.32), tBump = 165.62, tTap = 166.55, tDrop = 166.95, hs = hitClock(T, [tDrop + .12], .08);
  use(KT, kp.x, kp.y, -Math.PI / 2, [[0, floorSitP(1, { hp: .05 })], [165.9, floorSitP(1, { hp: -.05, lean: .25 }), 'out'], [tTap - .2, floorSitP(1, { lean: .35, RH: [.5, -.05, 1.25], cR: .7, ixR: 1 })], [tTap, floorSitP(1, { lean: .4, RH: [.62, .0, 1.32], cR: .7, ixR: 1 }), 'snap'], [tTap + .3, floorSitP(1, { lean: .25, hp: .0 }), 'out']]);
  KT.face = T < 166.0 ? 'surprised' : 'smug';
  const dp0 = V3(-.12, -1.6, 1.22), fall = T > tDrop ? Math.min(1, 9.8 * 10 * ((hs - tDrop) ** 2) / 2 / 1.2) : 0;
  const bump = T > tBump && T < tBump + .2 ? Math.sin((T - tBump) / .2 * Math.PI) : 0;
  ND.root.visible = true; ND.set(dp0.clone().add(V3(0, -.25 * bump, -1.06 * fall)), -Math.PI / 2, T); ND.screen(T > 165.75 ? 'bell' : 'happy'); ND.beep(T > tTap && T < tTap + .3 ? 1 : 0);
  const sq = T - tDrop - .12; if (sq > 0) PUFF.burst(sq, V3(dp0.x, dp0.y, .02), { count: 10, r0: .05, r1: .5, size: .05, life: .5, up: 0, flat: 1, seed: 103 });
  lookF(cam.clone().add(shake(T, decay(T - tBump, .05, 12) + decay(sq, .04, 10))), V3(-.5, -1.0, 1.0), 30);
  return { set: 'gc', after: () => {
      if (T > tBump && T < tBump + .25) { g.save(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3 * PX; g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; g.moveTo(w * .5 + Math.cos(a) * 60 * PX, h * .45 + Math.sin(a) * 60 * PX); g.lineTo(w * .5 + Math.cos(a) * 140 * PX, h * .45 + Math.sin(a) * 140 * PX); } g.stroke(); g.restore(); }
      if (T > tTap && T < tTap + .45) { const k = (T - tTap) / .45, c = proj(ND.lensPos ? ND.lensPos() : dp0); g.save(); g.strokeStyle = `rgba(255,230,120,${1 - k})`; g.lineWidth = 4 * PX; for (const r of [40, 70]) { g.beginPath(); g.arc(c[0], c[1] - 60 * PX, (r + k * 60) * PX, -2.4, -.7); g.stroke(); } g.restore(); }
      if (sq > 0 && sq < .25) { const c = proj(V3(dp0.x, dp0.y, .1)); hitSpark(c[0], c[1], sq, .6, 104); }
      if (sq > 0 && sq < .6) { g.save(); g.globalAlpha = 1 - sq / .6; g.font = `800 ${Math.round(46 * PX)}px "DejaVu Sans", sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = '#0E1015'; g.lineWidth = 7 * PX; const c = proj(V3(dp0.x + .3, dp0.y, .25)); g.strokeText('CLUNK', c[0], c[1]); g.fillText('CLUNK', c[0], c[1]); g.restore(); } } };
};
