// tartarus c06 block D (included by scenes/tartarus_c06.js): s028-s038, Kael's brother, the cube, "now we have to".
// Kael's brother's photo: the ring photo straight -X of the ring centre, row 1 (z 1.17), so Kael can touch it from his crate.
const BRO = ringPh[1 * RING_C + 22]; BRO.geometry = photoGeo(49);
const BRO_P = () => BRO.getWorldPosition(V3());
const touchGlow = (p, k) => { if (k <= 0) return; const c = proj(p), gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], 90 * PX); gr.addColorStop(0, `rgba(220,255,255,${.9 * k})`); gr.addColorStop(1, 'rgba(120,240,255,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(c[0] - 100 * PX, c[1] - 100 * PX, 200 * PX, 200 * PX); g.restore(); };
// ---------------------------------------------------------------- s028 (79.36-80.86) over the shoulder: Kael leans in behind him, one hand gripping his shoulder; "Keep scrolling"
SH.c06_s028 = (T, u) => {
  holoRing(T, { at: RC, n: 1, her: 1, dim: .7 }); holoHerFile(T, { t0: 60, stamp: 60 });
  const base = standP({ LH: [.06, .23, .72] }), Kk = [[0, { ...base, RH: [.08, -.22, .74], cR: .6 }], [80.0, { ...base, RH: [.42, -.05, 1.2], cR: .25, ixR: .6 }, 'out']];
  for (let t = 80.25, i = 0; t < 80.86; t += .2, i++) Kk.push([t, { ...base, RH: [.42, (i % 2 ? .2 : -.25), 1.2], cR: .25, ixR: .6 }, 'snap']);
  use(K, KHER.x, KHER.y, HER_A, Kk); K.face = KF.sample(T);
  const kap = KHER.clone().addScaledVector(HER_DIR, -.6).addScaledVector(leftOf(HER_A), -.28), sh = KHER.clone().add(V3(0, 0, 1.12)).addScaledVector(leftOf(HER_A), -.22).addScaledVector(HER_DIR, -.1);
  stage(KA, kap.x, kap.y, HER_A); const kb = standP({ hz: .88, lean: .3, hp: .2, LH: [.04, .25, .68], LF: [.08, .13], RF: [-.08, -.1] });
  use(KA, kap.x, kap.y, HER_A, [[0, kb], [79.5, { ...kb, wL: wHand(KA, sh.clone().add(V3(0, 0, .06))), cL: .9 }, 'out'], [79.62, { ...kb, wL: wHand(KA, sh), cL: 1 }, 'snap'], [80.86, { ...kb, wL: wHand(KA, sh.clone().add(V3(0, 0, -.01))), cL: 1 }]]);
  KA.face = 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), gaze: [.2, -.3] };
  const push = ss(u / 1.5), head = kap.clone().add(V3(0, 0, 1.15 * KA.scale + .1));
  lookF(lv(head.clone().addScaledVector(HER_DIR, 2.0).addScaledVector(leftOf(HER_A), -1.3), head.clone().addScaledVector(HER_DIR, 1.75).addScaledVector(leftOf(HER_A), -1.1), push).add(V3(0, 0, -.35)), head.clone().addScaledVector(HER_DIR, .3).add(V3(0, 0, -.25)), lerp(29.4, 30, push));
  return { set: 'junk', collision: { allowCollisionPairs: [['KA.handL', 'K.torso']] }, post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .25 }); holoGlow(0.2); } };
};
// ---------------------------------------------------------------- s030 (80.86-84.54) hologram map: the photos spread over many planets, all lines to one Helix logo; the map dims to near black
SH.c06_s030 = (T, u) => {
  scene.background = hex('#03080c'); scene.fog = null;
  const pull = ss(u / 3.68); lookF(HS0.clone().add(V3(.3, lerp(-3.2, -6.2, pull), lerp(.6, 1.2, pull))), HS0.clone().add(V3(0, 0, .3)), 32);
  hsSpec(T, { k: ss(u / 2.2) }); tkLook('#ffffff', [.5, .5, .5]);
  return { set: 'holo', noFinish: true, after: () => { holoGlow(0.45); glitch(T, .4); const d = ss((u - 3.2) / .45); if (d > 0) { g.save(); g.fillStyle = `rgba(0,0,0,${.92 * d})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s032 (84.54-93.54) close on Kael: he sits slowly, one finger on his brother's photo; the memory of the blast door; the fist; the crate splinters
const SLAB = M(new THREE.BoxGeometry(.25, 1.3, 2.0).translate(0, .65, 1.0), PM('#7d838d', '#16181c', '#454a52', .5), .01); SLAB.visible = false;
const T_FIST = wt('whole', 92) - .05, T_TEAR = wt('building', 88);
SH.c06_s032 = (T, u) => {
  holoRing(T, { at: RC, n: 1, dim: lerp(1, .25, ss((T - 85.0) / .8)), her: 1 });
  const ks = SEAT.kael, kyaw = yawTo(ks, BRO_P()), bp = BRO_P();
  const fingerT = bp.clone().add(V3(.06, 0, -.04)).addScaledVector(V3(Math.cos(kyaw), Math.sin(kyaw), 0), -.03);
  stage(KA, ks.x, ks.y, kyaw); const sitK = kaelSitC({ lean: .25, hp: .15 }), touch = { ...sitK, wR: wHand(KA, fingerT), cR: .6, ixR: 1 };
  const fist = { ...sitK, lean: .35, hp: .3, wR: wHand(KA, fingerT.clone().add(V3(.05, 0, -.12))), cR: 1 };
  HOME.KA = HOME.KA || [V3(), 0];
  use(KA, ks.x, ks.y, kyaw, [[0, standP({ hz: .9, lean: .1 })], [84.6, standP({ hz: .9, lean: .1 })], [85.6, sitK, 'io'], [86.3, { ...sitK, wR: wHand(KA, fingerT.clone().add(V3(.05, -.04, .02))), cR: .6, ixR: 1 }, 'out'], [86.6, touch, 'io'], [T_FIST - .2, touch], [T_FIST, fist, 'snap'], [93.54, { ...fist, hp: .38 }]]);
  KA.face = T < T_FIST ? 'normal, sad, grim' : T < 93.1 ? 'rage, frown, grim' : 'closed, frown, grim';
  KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), gaze: [.1, -.05] };
  // Lyra behind him, one hand on his shoulder; Nox at the terminal turns the brightness down without being asked
  const lp = V3(ks.x + .5, ks.y + .85, 0), shK = V3(ks.x + .2, ks.y + .4, 1.55); stage(LY, lp.x, lp.y, yawTo(lp, ks));
  use(LY, lp.x, lp.y, yawTo(lp, ks), [[0, standP({ LH: [.06, .23, .72] })], [85.4, standP({ lean: .12, wL: wHand(LY, shK), cL: .5, LH: [.06, .23, .72] }), 'io'], [88.2, standP({ lean: .15, hp: .12, wL: wHand(LY, shK.clone().add(V3(0, .02, -.02))), cL: .6, RH: [.1, -.2, .8], cR: .4 }), 'io'], [91.0, standP({ lean: .12, hp: .2, hyw: .15, wL: wHand(LY, shK), cL: .5, LH: [.06, .23, .72] }), 'io']]); LY.face = 'normal, sad, dash'; LY.live = { blink: blinkAt(T, 4) };
  // the crate under him splinters on the fist
  const sq = T > T_FIST ? Math.min(1, (T - T_FIST) / .06) : 0; JC.crates.kael.scale.set(1 + .08 * sq, 1 + .08 * sq, 1 - .22 * sq);
  if (T > T_FIST) SPLN.forEach((s2, i) => { const a = tkHash01(i) * 6.28, q = T - T_FIST, v = 1.2 + tkHash01(i + 5) * 1.6; s2.visible = q < 1.4; s2.position.set(ks.x + Math.cos(a) * (.2 + v * q * .6), ks.y + Math.sin(a) * (.2 + v * q * .6), Math.max(.02, .35 + 2.2 * q - 4.9 * q * q)); s2.rotation.set(q * 9 * (i % 3), q * 7, a); });
  // the memory: the blast door torn off, white lines in the dark behind him
  const mp = V3(ks.x - 1.5, ks.y + 1.2, 0), mOn = T > 86.8 && T < 90.4;
  if (mOn) { const tear = ss((T - T_TEAR) / .3); use(KM, mp.x, mp.y, Math.PI * .25, [[0, standP({ hz: .86, lean: .25, wL: [.45, .3, 1.5, 1], wR: [.45, -.3, 1.5, 1], cL: 1, cR: 1 })], [T_TEAR, standP({ hz: .84, lean: -.15, twist: -.5, wL: [.2, .5, 1.7, 1], wR: [.2, .0, 1.8, 1], cL: 1, cR: 1 }), 'snap']]); KM.face = 'rage, frown, shout';
    SLAB.visible = true; SLAB.position.copy(mp).addScaledVector(fwdOf(Math.PI * .25), .65); SLAB.rotation.set(0, 0, Math.PI * .25 + tear * 1.4); SLAB.position.z = .02 + .5 * tear; }
  const push = ss(u / 9), head = V3(ks.x, ks.y, .6 + 1.0 * KA.scale), side = leftOf(kyaw);
  const shk = decay(T - T_FIST, .03, 10);
  lookF(V3(ks.x - lerp(1.5, 1.35, push), ks.y - lerp(.95, .8, push), 1.75 + shk * Math.sin(T * 80)), V3(ks.x - .4, ks.y + .08, 1.45 + shk), lerp(30, 33, push));
  return { set: 'junk', ghosts: mOn ? [KM.root, SLAB] : [], post: () => ringFacing(), after: () => { JC.light(T, { holo: lerp(1, .35, ss((T - 85) / .8)), lamp: .3 }); holoGlow(0.17);
      if (T > 86.4) touchGlow(KA.W.wrR.clone().lerp(bp, .7), (T < T_FIST ? 1 : Math.max(0, 1 - (T - T_FIST) * 2)) * (.75 + .25 * Math.sin(T * 6)));
      if (T > T_FIST && T < T_FIST + .2) { const c = proj(V3(ks.x, ks.y, .5)); hitSpark(c[0], c[1], T - T_FIST, .45, 33); } } };
};
// ---------------------------------------------------------------- s034 (93.54-95.98) his eyes close, open angry; he rises in one motion, the crate springs back up; he turns his back on the wall and walks to Nox
const T_RISE = 94.05;
SH.c06_s034 = (T, u) => {
  holoRing(T, { at: RC, n: 1, dim: .3 });
  const kp = SEAT.kirito, to = V3(.45, 1.85, 0), y0 = seatYaw('kirito'), y1 = yawTo(kp, to);
  const Kk = [[0, kSit({ lean: .2, hp: .2 })], [T_RISE - .12, kSit({ lean: .32, hp: .1 })], [T_RISE + .18, tkAt(.38, { hz: .9, lean: .08, LH: [.06, .23, .72], RH: [.06, -.23, .72], LF: [.42, .13], RF: [.42, -.13] }), 'out'],
    [T_RISE + .5, tkAt(.38, { hz: .9, LF: [.42, .13], RF: [.42, -.13], twist: .3, hyw: .3 }), 'io']];
  const d = to.clone().sub(kp), dl = d.length(), stepT = T_RISE + .6;
  const loc2 = (k) => { const c = Math.cos(-y0), s = Math.sin(-y0), v = d.clone().multiplyScalar(k); return [v.x * c - v.y * s, v.x * s + v.y * c]; };
  for (let i = 1; i <= 3; i++) { const [x, y] = loc2(i / 3 * .9), side = i % 2 ? 1 : -1; Kk.push([stepT + i * .32, tkAtYaw(0, y1 - y0, { hz: .91, lean: .08, hx: x, hy: y, LF: [x + (side > 0 ? .12 : -.05), y + .1], RF: [x + (side < 0 ? .12 : -.05), y - .1], LH: [.06 - side * .1, .23, .72], RH: [.06 + side * .1, -.23, .72] }), 'io']); }
  use(K, kp.x, kp.y, y0, Kk); K.face = KF.sample(T);
  const spr = T > T_RISE ? spring((T - T_RISE) / .5) : 0; JC.crates.kirito.scale.set(1, 1, T > T_RISE ? .9 + .1 * spr : .9);   // the crate springs back up when his weight leaves it
  use(NX, SEAT.nox.x, SEAT.nox.y, yawTo(SEAT.nox, kp), [[0, noxSit()], [94.3, noxSit({ hp: -.1, hyw: .15 }), 'io'], [95.4, noxSit({ hp: .05, RH: [.32, -.28, .66] }), 'io']]); NX.face = 'normal, sad, dash'; NX.live = { ears: .7, blink: blinkAt(T, 6) };
  lookF(V3(.75, 3.35, 1.65), V3(-.15, 1.35, 1.1), 30);
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: .45, lamp: .3 }); holoGlow(0.15);
      if (T > T_RISE && T < T_RISE + .2) { const c = proj(V3(kp.x, kp.y, .5)); hitSpark(c[0], c[1], T - T_RISE, .2, 3); } } };
};
// ---------------------------------------------------------------- s035 (95.98-98.7) close on the cube in Nox's hand, already glowing, filling with light: COPYING 34%
SH.c06_s035 = (T, u) => {
  const np = V3(SEAT.nox.x, SEAT.nox.y, 0), ny = yawTo(np, V3(.45, 1.85, 0));
  const hold = noxSit({ RH: [.5, -.12, 1.05], cR: .55, puR: 1, LH: [.3, .26, .62] });
  use(NX, np.x, np.y, ny, [[0, hold], [96.9, { ...hold, hp: .06, hyw: .15, RH: [.52, -.16, 1.12] }, 'io'], [97.86, { ...hold, hp: -.1 }, 'out'], [98.7, { ...hold, hp: -.12 }]]); NX.face = T < 97.86 ? 'normal, raised, dash' : 'normal, raised, o'; NX.live = { open: mouthOpen('nox', T), blink: blinkAt(T, 6), ears: .4 };
  const pct = .34 + .2 * ss(u / 2.7);
  return { set: 'junk', post: () => { NX.o.cube.visible = false; CUBE.visible = true; CUBE.position.copy(NX.W.wrR).add(V3(0, 0, .07)); CUBE.rotation.set(0, 0, T * .3); cubePaint(.9 + .1 * Math.sin(T * 8), pct);
      const c = CUBE.position.clone(); lookF(c.clone().addScaledVector(fwdOf(ny), .95).add(V3(0, 0, .2)).addScaledVector(leftOf(ny), .2), c.clone().add(V3(0, 0, .16)), 32); },
    after: () => { JC.light(T, { holo: .35, lamp: .7 }); holoGlow(0.2); const c = proj(CUBE.position.clone().add(V3(0, 0, .14))); chalk('COPYING ' + Math.round(pct * 100) + '%', c[0] / w, c[1] / h - .05, 40, 1, 'rgba(200,255,245,'); } };
};
// ---------------------------------------------------------------- s036 (98.7-100.98) close: he pulls the cube out and holds it up in his fist; the light spills through his fingers
SH.c06_s036 = (T, u) => {
  const kp = V3(.45, 1.85, 0), np = V3(SEAT.nox.x, SEAT.nox.y, 0), ky = yawTo(kp, np), tGrab = 99.05, tUp = 99.55;
  const cubeAt = np.clone().addScaledVector(fwdOf(yawTo(np, kp)), .5 * NX.scale).addScaledVector(leftOf(yawTo(np, kp)), -.12 * NX.scale).add(V3(0, 0, 1.05 * NX.scale + .07));
  use(NX, np.x, np.y, yawTo(np, kp), [[0, noxSit({ RH: [.5, -.12, 1.05], cR: .55, puR: 1 })], [tGrab + .1, noxSit({ RH: [.5, -.12, 1.05], cR: .55, puR: 1 })], [tGrab + .4, noxSit({ RH: [.28, -.12, .78], cR: .4 }), 'out']]); NX.face = 'normal, raised, o'; NX.live = { ears: .4 };
  stage(K, kp.x, kp.y, ky); const base = standP({ LH: [.06, .23, .72] });
  use(K, kp.x, kp.y, ky, [[0, { ...base, RH: [.06, -.23, .72] }], [tGrab - .15, { ...base, wR: wHand(K, cubeAt.clone().add(V3(0, 0, .08))), cR: .3 }, 'out'], [tGrab, { ...base, wR: wHand(K, cubeAt), cR: .95 }, 'snap'], [tUp, { ...base, RH: [.32, -.1, 1.38], cR: 1, lean: .02 }, 'out'], [100.98, { ...base, RH: [.33, -.1, 1.4], cR: 1, lean: .02 }]]);
  K.face = KF.sample(T);
  return { set: 'junk', post: () => { NX.o.cube.visible = false; CUBE.visible = true; if (T < tGrab) CUBE.position.copy(cubeAt); else CUBE.position.copy(K.W.wrR).addScaledVector(fwdOf(ky), .03).add(V3(0, 0, .02)); CUBE.rotation.set(0, 0, ky); cubePaint(1, .54 + .1 * ss(u / 2));
      const head = V3(kp.x, kp.y, 1.5); lookF(head.clone().addScaledVector(fwdOf(ky), 1.2).addScaledVector(leftOf(ky), -.45).add(V3(0, 0, -.1)), head.clone().add(V3(0, 0, -.12)).addScaledVector(leftOf(ky), -.05), 32); },
    after: () => { JC.light(T, { holo: .35, lamp: .7 }); holoGlow(0.2); if (T > tGrab) { const c = proj(CUBE.position), k = .7 + .3 * Math.sin(T * 7); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = -1.9 + i * .22; g.strokeStyle = `rgba(160,255,235,${.35 * k})`; g.lineWidth = 10 * PX; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.cos(a) * 110 * PX, c[1] + Math.sin(a) * 110 * PX); g.stroke(); } g.restore(); touchGlow(CUBE.position, .7 * k); } } };
};
// ---------------------------------------------------------------- s037 (100.98-103.18) Kael laughs once, bitterly, and points at the ceiling: the weight of the station above, nine ghost floors
SH.c06_s037 = (T, u) => {
  const ks = SEAT.kael, ky = yawTo(ks, V3(.45, 1.85, 0)), tLaugh = 101.0, tPoint = 101.75;
  const s0 = kaelSitC({ lean: .1 });
  use(KA, ks.x, ks.y, ky, [[0, s0], [tLaugh, { ...s0, hp: -.3, lean: -.05 }, 'snap'], [tLaugh + .35, s0, 'out'], [tPoint - .1, s0], [tPoint + .15, { ...s0, RH: [.22, -.34, 1.7], cR: 1, ixR: 1, hp: -.15 }, 'snap'], [103.18, { ...s0, RH: [.22, -.34, 1.73], cR: 1, ixR: 1, hp: -.18 }]]);
  KA.face = T < tLaugh + .4 ? 'happy, frown, grim' : 'normal, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), gaze: [.4, -.1] };
  use(K, .45, 1.85, yawTo(V3(.45, 1.85, 0), ks), [[0, standP({ RH: [.25, -.1, 1.0], cR: 1, LH: [.06, .23, .72] })], [101.6, standP({ RH: [.25, -.1, 1.06], cR: 1, LH: [.06, .23, .72], hp: .08, hyw: -.12 }), 'io'], [102.8, standP({ RH: [.25, -.1, 1.02], cR: 1, LH: [.06, .23, .72], hp: -.04 }), 'io']]); K.face = KF.sample(T);
  lookF(V3(ks.x + 1.35, ks.y - 1.25, 1.25), V3(ks.x + .1, ks.y + .1, 1.55), 30);
  return { set: 'junk', post: () => { NX.o.cube.visible = false; CUBE.visible = true; CUBE.position.copy(K.W.wrR).add(V3(0, 0, .02)); cubePaint(1, .7); },
    after: () => { JC.light(T, { holo: .3, lamp: .75 }); const a = ss((T - tPoint - .1) / .5); if (a > 0) { g.save(); g.strokeStyle = `rgba(255,255,255,${.7 * a})`; g.lineWidth = 2.5 * PX; for (let i = 0; i < 9; i++) { const y = h * (.4 - i * .045) , k = 1 - i * .06; g.beginPath(); g.ellipse(w * .5, y, w * .48 * k, h * .028 * k, 0, 0, 7); g.stroke(); } g.font = `800 ${22 * PX}px "DejaVu Sans", sans-serif`; g.fillStyle = `rgba(255,255,255,${.8 * a})`; g.fillText('× 9', w * .9, h * .07); g.restore(); } } };
};
// ---------------------------------------------------------------- s038 (103.18-107.1) close on him: he grips the cube, the plate bends under his foot as he shifts toward the core; Kael salutes, Lyra smiles, Nox swallows
SH.c06_s038 = (T, u) => {
  const kp = V3(.45, 1.85, 0), core = V3(8, 1.2, 0), ky0 = yawTo(kp, V3(SEAT.kael.x, SEAT.kael.y, 0)), ky1 = yawTo(kp, core), tShift = 103.9, tWide = 105.25;
  const st = standP({ RH: [.25, -.1, 1.0], cR: 1, LH: [.06, .23, .72] });
  use(K, kp.x, kp.y, ky1, [[0, st], [tShift - .15, { ...st, lean: -.04 }], [tShift + .25, { ...st, hz: .87, lean: .14, twist: .1 }, 'snap'], [107.1, { ...st, hz: .87, lean: .16, twist: .1 }]]);
  K.face = KF.sample(T);
  const ks = SEAT.kael; use(KA, ks.x, ks.y, yawTo(ks, kp), [[0, kaelSitC()], [105.6, kaelSitC({ RH: [.25, -.15, 1.5], cR: .2, ixR: 1 }), 'out'], [105.9, kaelSitC({ RH: [.3, -.05, 1.55], cR: .2, ixR: 1 }), 'snap'], [107.1, kaelSitC({ RH: [.3, -.05, 1.55], cR: .2, ixR: 1 })]]); KA.face = T < 105.6 ? 'normal, level, dash' : 'normal, raised, dash'; KA.live = { blink: blinkAt(T, 2) };
  use(LY, SEAT.lyra.x, SEAT.lyra.y, yawTo(SEAT.lyra, kp), [[0, lyraSit()]]); LY.face = T < 105.7 ? 'normal, level, dash' : 'happy, level, smile'; LY.live = { blink: blinkAt(T, 4) };
  use(NX, SEAT.nox.x, SEAT.nox.y, yawTo(SEAT.nox, kp), [[0, noxSit()], [104.4, noxSit({ hp: -.08, hyw: .2, RH: [.3, -.3, .62] }), 'io'], [106.2, noxSit({ hp: .12 }), 'snap'], [106.5, noxSit()]]); NX.face = 'normal, raised, o'; NX.live = { blink: blinkAt(T, 6), gulp: T > 106.2 && T < 106.5 ? 1 : 0 };
  const foot = kp.clone().addScaledVector(fwdOf(ky1), .25).add(V3(0, 0, .006)); PLATE.visible = true; PLATE.position.copy(foot); PLATE.rotation.z = ky1; bendPlate(T > tShift + .2 ? spring((T - tShift - .2) / .4) : 0);
  const wide = T >= tWide, head = kp.clone().add(V3(0, 0, 1.64));
  if (!wide) lookF(head.clone().addScaledVector(fwdOf(ky1), 1.15).addScaledVector(leftOf(ky1), .35).add(V3(0, 0, -.12)), head.clone().add(V3(0, 0, -.2)), 32);
  else lookF(V3(1.5, -.75, 2.1), V3(-.4, 1.8, 1.05), 29.4);
  return { set: 'junk', post: () => { NX.o.cube.visible = false; CUBE.visible = true; CUBE.position.copy(K.W.wrR).add(V3(0, 0, .02)); cubePaint(1, .78); },
    after: () => { JC.light(T, { holo: .25, lamp: .8 });
      if (T > tShift + .2 && T < tShift + .4) { const c = proj(foot); hitSpark(c[0], c[1], T - tShift - .2, .3, 13); }
      const r = ss((T - 104.3) / 1.0) * (1 - ss((T - 106.3) / .6)); if (r > 0) { const pts = [kp.clone().add(V3(0, 0, .3)), V3(3, 1.6, .5), V3(5.5, 1, 2.5), V3(9, 2, 6), V3(14, 1.4, 12)].map(p => proj(p)); g.save(); g.strokeStyle = `rgba(255,255,255,${.85 * r})`; g.lineWidth = 3 * PX; g.setLineDash([12 * PX, 8 * PX]); g.beginPath(); const n2 = Math.max(2, Math.ceil(pts.length * r)); pts.slice(0, n2).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); } } };
};
