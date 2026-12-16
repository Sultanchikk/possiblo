// tartarus c04 block C (included by scenes/tartarus_c04.js): night in cell 417, Kael across the corridor, his memory, s016-s023.
// Marks (corridor set, night preset): cell 417 interior x -3.74..-2.3, y 3..5.6 (bars at y 3, tally wall at y 5.6, bunk along the -X wall);
// Kael's cell straight across: bars at y -3, his bunk along the -X wall (x -3.4, y -5.5..-3.5), crate at (-2.6, -5.25).
// Kirito: s016 on the floor in the +X back corner (-2.62, 5.1) facing the wall; s017 rises facing the bars; s023 on his bunk's end facing out.
// Memory (s020-s021): the outline void, everything white lines on black (tkGhost).
const C417 = CB.x417, KAEL_BARS = V3(C417, -3.52, 0);
const floorSit = (e = {}) => tkAt(0, { hz: .3, lean: .25, hp: .25, LF: [.4, .16], RF: [.38, -.16], LH: [.3, .2, .45], RH: [.3, -.2, .45], idle: 1, calm: 1, ...e });
function kaelLean(T, e = {}) {   // Kael leaning on his bars: both hands round the bars at shoulder height, head forward over them
  const hl = loc(KA, V3(C417 - .26, -3.06, 1.62)), hr = loc(KA, V3(C417 + .26, -3.06, 1.62));
  return tkAt(0, { hz: .9, lean: .2, hp: .12, wL: [hl.x, hl.y, hl.z, 1], wR: [hr.x, hr.y, hr.z, 1], cL: .95, cR: .95, LF: [.05, .12], RF: [-.12, -.13], idle: 1, ...e });
}
// ---------------------------------------------------------------- s016 (39.41-40.91) cell 417 at night, slow push: he scratches the seventh mark with a bent spoon; bread flies in, bounces off his head into his lap
SH.c04_s016 = (T, u) => {
  CB.night(T, { kael: .8 }); const n = T < 39.78 ? 6 : 7; CB.tallyFresh(n, .55 + .25 * Math.sin(T * 3));
  const kp = V3(-2.62, 5.05, 0), sc = loc(K, V3(-2.62, 5.56, .9)), scH = [sc.x, sc.y, sc.z, 1];
  const ribs = { RH: [.12, .1, .62], cR: .8 };
  use(K, kp.x, kp.y, Math.PI / 2, [[0, floorSit({ ...ribs, wL: [scH[0], scH[1], scH[2] + .06, 1], cL: .9 })], [39.55, floorSit({ ...ribs, wL: [scH[0], scH[1], scH[2] + .07, 1], cL: .9 })], [39.7, floorSit({ ...ribs, wL: [scH[0] - .01, scH[1], scH[2] - .1, 1], cL: .9 }), 'snap'], [39.95, floorSit({ ...ribs, LH: [.3, .18, .45], cL: .7, hp: .3 })], [40.35, floorSit({ ...ribs, LH: [.3, .18, .45], cL: .7, hp: .3 })], [40.4, floorSit({ ...ribs, LH: [.3, .18, .45], cL: .7, hp: .55, lean: .35 }), 'snap'], [40.6, floorSit({ ...ribs, LH: [.36, .06, .42], RH: [.36, -.06, .42], cL: .7, cR: .7, hp: .45 }), 'out']]);
  K.face = T < 40.36 ? 'sad' : 'surprised'; K.bandOn = true;
  // the bread: from Kael's hand across the corridor, through both sets of bars, off the back of his head, into his lap
  const head = V3(-2.62, 5.0, 1.12), lap = V3(-2.55, 5.32, .38), from = V3(C417 + .1, -3.1, 1.75), tThrow = 39.92, tHit = 40.36, tLap = 40.62;
  BREAD.visible = T > tThrow; if (BREAD.visible) { if (T < tHit) { const q = (T - tThrow) / (tHit - tThrow); BREAD.position.copy(from.clone().lerp(head, q)).add(V3(0, 0, .9 * Math.sin(Math.PI * q))); }
    else { const q = clamp((T - tHit) / (tLap - tHit), 0, 1); BREAD.position.copy(head.clone().lerp(lap, q)).add(V3(0, 0, .35 * Math.sin(Math.PI * q))); } BREAD.rotation.set(T * 6, T * 4, 0); }
  const push = ss(u / 1.5);
  lookF(V3(-3.25, 3.45, 1.4).lerp(V3(-3.05, 3.9, 1.25), push), V3(-2.7, 5.3, .78), 32);
  return { set: 'corr', speed: 0, post: () => { SPOON.visible = T < 39.95; const hd = K.W.wrL; SPOON.position.copy(hd).add(V3(0, .05, .04)); SPOON.lookAt(V3(-2.62, 5.6, .9)); },
    after: () => { if (T > tHit && T < tHit + .2) { const c = proj(head); hitSpark(c[0], c[1], T - tHit, .35, 31); } } };
};
// ---------------------------------------------------------------- s017 (40.91-42.71) low through the bars, slow tilt up: Kael leans on his bars across the corridor; Kirito rises, bread in hand
SH.c04_s017 = (T, u) => {
  CB.night(T); CB.tallyFresh(7, .5);
  use(KA, KAEL_BARS.x, KAEL_BARS.y, Math.PI / 2, [[0, kaelLean(T)]]); KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 2), gaze: [.3, -.2] };
  const kp = V3(-2.78, 4.35, 0);
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, floorSit({ LH: [.3, .18, .5], RH: [.32, -.06, .55], cR: .8 })], [41.0, floorSit({ LH: [.3, .18, .5], RH: [.32, -.06, .55], cR: .8 })], [41.9, tkAt(0, { hz: .88, lean: .1, hp: -.1, RH: [.25, -.12, .95], cR: .8, LH: [.06, .22, .72] }), 'io'], [42.71, tkAt(0, { hz: .9, hp: -.15, RH: [.27, -.12, 1.0], cR: .8, LH: [.06, .22, .72] })]]);
  K.face = KF.sample(T); K.bandOn = true;
  const tilt = ss(u / 1.8);
  lookF(V3(-3.25, 5.35, .38), V3(C417 - .05, -3.4, lerp(.8, 2.1, tilt)), 30);
  return { set: 'corr', speed: 0, post: () => { BREAD.visible = true; BREAD.position.copy(K.W.wrR).add(V3(0, -.04, .04)); BREAD.rotation.set(0, 0, .4); } };
};
// ---------------------------------------------------------------- s018 (42.71-49.27) close on Kael: he never looks at him; the chin-point at "my cell"; chalk arrows link the doors; he turns his back and sits down
SH.c04_s018 = (T, u) => {
  CB.night(T, { arrows: T > wt('cell', 44.6) + .1 }); CB.tallyFresh(7, .5);
  const tChin = wt('cell', 44.6) - .1, tTurn = 47.75, tSit = 48.55;
  const lean = kaelLean(T), chin = { ...lean, hp: -.25, hyw: .25 }, chin2 = { ...lean, hp: .1, hyw: -.05 };
  const sitPos = V3(C417 - .3, -4.3, 0), sp = loc(KA, sitPos);
  const turnP = tkAtYaw(.0, Math.PI * .5, { hz: .9, lean: .05, LF: [-.1, .05], RF: [.05, -.15], LH: [.04, .25, .66], RH: [.04, -.25, .66], idle: 1 });
  const sitK = tkAtYaw(0, Math.PI * .5, sitP(.6, KA.scale, { hx: 0, lean: .3, hp: .3, LH: [.32, .2, .55], RH: [.32, -.2, .55], LF: [.35, .14], RF: [.35, -.14] }), 0);
  sitK.hx = sp.x; sitK.hy = sp.y; sitK.LF = [sp.x + .3, sp.y + .14]; sitK.RF = [sp.x + .3, sp.y - .14];   // hips over the bunk edge, feet toward +X
  use(KA, KAEL_BARS.x, KAEL_BARS.y, Math.PI / 2, [[0, lean], [tChin - .12, lean], [tChin, chin, 'snap'], [tChin + .45, chin2, 'out'], [tTurn, chin2], [tTurn + .4, turnP, 'out'], [tSit, sitK, 'io'], [49.4, { ...sitK, hp: .4 }]]);
  KA.face = T < tChin ? 'normal, frown, grim' : T < tTurn ? 'closed, frown, grim' : 'normal, frown, grim';
  KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 5), gaze: [-.6, -.1] };
  const wide = ss((T - tChin - .3) / .9);
  const cp = lv(V3(-2.45, -1.55, 2.15), V3(-1.2, .6, 2.6), wide), tg2 = lv(V3(C417 - .05, -3.3, 2.15), V3(C417 - .1, -1.6, .6), wide);
  lookF(cp, tg2, lerp(40, 30, wide));
  return { set: 'corr', speed: 0 };
};
// ---------------------------------------------------------------- s019 (49.27-50.77) macro: the cracked badge held by one pin
SH.c04_s019 = (T, u) => {
  CB.night(T); const sitPos = V3(C417 - .3, -4.3, 0), sp = loc(KA, sitPos);
  const sitK = tkAtYaw(0, Math.PI * .5, sitP(.6, KA.scale, { lean: .3, hp: .3, LH: [.32, .2, .55], RH: [.32, -.2, .55] }), 0); sitK.hx = sp.x; sitK.hy = sp.y; sitK.LF = [sp.x + .3, sp.y + .14]; sitK.RF = [sp.x + .3, sp.y - .14];
  use(KA, KAEL_BARS.x, KAEL_BARS.y, Math.PI / 2, [[0, sitK], [50.2, { ...sitK, hp: .35, lean: .32 }]]); KA.face = 'normal, frown, grim';
  return { set: 'corr', speed: 0, post: () => {
    const b = KA.o.badge.getWorldPosition(V3()), n = V3(1, 0, 0).applyQuaternion(KA.o.badge.getWorldQuaternion(new THREE.Quaternion())), push = ss(u / 1.5);
    lookF(b.clone().addScaledVector(n, lerp(.42, .3, push)).add(V3(0, 0, .03)), b, 50); },
    after: () => { const b = proj(KA.o.badge.getWorldPosition(V3())); const gr = g.createRadialGradient(b[0], b[1], 0, b[0], b[1], 160 * PX); gr.addColorStop(0, 'rgba(255,214,120,.28)'); gr.addColorStop(1, 'rgba(255,214,120,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } };
};
// ---------------------------------------------------------------- s020 (50.77-52.27) memory, white lines on black: Kael in uniform swings his arm forward, the column charges behind him; whip-pan with the charge
SH.c04_s020 = (T, u) => {
  const t0 = 50.77, tSw = 51.15;
  use(KM, -1, 0, 0, [[0, tkAt(0, { hz: .88, lean: .1, RH: [-.2, -.3, 1.2], cR: 1, LH: [.05, .24, .8] })], [tSw - .2, tkAt(0, { hz: .86, lean: .05, twist: .4, RH: [-.35, -.35, 1.5], cR: 1 })], [tSw, tkAt(.3, { hz: .84, lean: .3, twist: -.3, RH: [.65, -.2, 1.55], cR: 1, LF: [.6, .14], RF: [0, -.14] }), 'snap'], ...tkRun(tSw + .2, .3, 6, 1.6, .17)]);
  KM.face = 'rage, frown, shout'; KM.live = { open: .8 };
  SOL.forEach((s, i) => { const row = i % 3, col = Math.floor(i / 3); use(s, -2.2 - col * 1.5 - row * .4, (row - 1) * 1.1, 0, [[0, tkAt(0, { hz: .86, lean: .2, RH: [.3, -.15, 1.05], LH: [.45, .1, 1.3], cL: 1, cR: 1 })], ...tkRun(t0 + .1 + i * .05, 0, 10, 1.5, .17, { RH: [.3, -.15, 1.05], LH: [.45, .1, 1.3], cL: 1, cR: 1 })]); s.rifle = true; });
  const whip = ss((T - 51.9) / .37), cx = lerp(-2, 1.5, ss(u / 1.5)) + whip * 4;
  lookF(V3(cx + .5, -6.2, 1.3), V3(cx + whip * 3, 0, 1.2), 30);
  return { set: 'void', ghost: [KM, ...SOL], speed: whip * (1 - whip) * 3, after: () => { tkGlow(g, cv, w, h, .7, 5 * PX); if (whip > 0) smear(-80 * PX * whip * (1 - whip) * 4, 0, 8); } };
};
// ---------------------------------------------------------------- s021 (52.27-55.54) memory: he tears the blast door off the facility, throws it aside, kicks down three guards one after another; the memory shatters
SH.c04_s021 = (T, u) => {
  const tGrip = 52.55, tTear = 52.95, tLand = 53.4, kicks = [53.85, 54.4, 54.95], tShat = 55.22;
  const hs = hitClock(T, [tTear, ...kicks], .07);
  const kp = V3(0, 1.75, 0), door = V3(0, 3.0, 0);
  const dl = loc(KM, V3(.62, 2.86, 1.15)), dr = loc(KM, V3(.62, 2.86, .75));
  const stand = { hz: .86, lean: .15, LH: [.2, .25, .9], RH: [.2, -.25, .9], cL: .8, cR: .8, LF: [.12, .16], RF: [-.12, -.16] };
  const ks = [[0, tkAt(0, stand)], [tGrip, tkAt(0, { ...stand, lean: .3, wL: [dl.x, dl.y, dl.z, 1], wR: [dr.x, dr.y, dr.z, 1], cL: 1, cR: 1 })], [tTear - .08, tkAt(0, { ...stand, lean: -.1, twist: .3, wL: [dl.x - .15, dl.y, dl.z, 1], wR: [dr.x - .15, dr.y, dr.z, 1], cL: 1, cR: 1 })], [tTear, tkAt(0, { ...stand, lean: .2, twist: -.9, LH: [.3, .6, 1.5], RH: [.5, .3, 1.3], cL: .3, cR: .3 }), 'snap'], [tLand, tkAt(0, { ...stand, twist: -.3 }), 'out']];
  kicks.forEach((tk, i) => { const leg = i % 2 ? 'L' : 'R', kick = { ...stand, lean: -.25, twist: i % 2 ? .3 : -.3, LH: [-.1, .35, 1.1], RH: [-.1, -.35, 1.1], [leg + 'F']: [.75, i % 2 ? .1 : -.1], [leg + 'Fz']: .95 + i * .1 };
    ks.push([tk - .22, tkAt(0, { ...stand, lean: .05, twist: i % 2 ? -.2 : .2 })], [tk, tkAt(0, kick), 'snap'], [tk + .25, tkAt(0, stand), 'out']); });
  use(KM, kp.x, kp.y, Math.PI / 2, ks); KM.face = 'rage, frown, grim'; KM.freezeAt = hs;
  // the door slab: hinged in the opening, torn off at tTear, thrown aside, crashes down at x -4
  SLAB.visible = true; SLAB.rotation.set(0, 0, 0);
  if (T < tTear) { SLAB.position.set(-.7, 3.05, 0); SLAB.rotation.set(0, 0, -Math.PI / 2 + (T > tGrip ? .08 * Math.sin((T - tGrip) * 40) : 0)); }
  else { const q = clamp((hs - tTear) / (tLand - tTear), 0, 1), from = V3(-.7, 3.05, 0), to = V3(-4.6, 1.5, 0); SLAB.position.copy(from.clone().lerp(to, eo(q))).add(V3(0, 0, 2.4 * Math.sin(Math.PI * q))); SLAB.rotation.set(-q * 1.3, q * 2.4, -Math.PI / 2 + q * 2.2); if (q >= 1) SLAB.rotation.set(-Math.PI / 2, 0, -.6); }
  // three guards out of the doorway, one after another; each kick throws the guard back through the door, rigid
  GDS.forEach((q, i) => { const tk = kicks[i], st = door.clone().add(V3((i - 1) * .3, .6, 0));
    use(q, st.x, st.y, -Math.PI / 2, [[0, tkAt(0, { hz: .88, lean: .1, idle: 0 })], [tk - .5, tkAt(0, { hz: .88, lean: .1 })], [tk - .15, tkAt(.55, { hz: .86, lean: .25, RH: [.3, -.2, 1.25], cR: 1, LF: [.7, .14] })], [tk + .04, tkAt(.55, { hz: .86, lean: -.5, RH: [-.1, -.4, 1.4], LH: [-.1, .4, 1.4], cL: .2, cR: .2, LF: [.7, .14] }), 'snap']]);
    q.root.visible = T > tk - .6; q.freezeAt = hs;
    if (hs > tk + .04) { const qq = hs - tk - .04, back = eo(qq / .5) * 3.2; q.root.position.set(st.x, st.y + back, .3 * Math.sin(Math.min(qq / .5, 1) * Math.PI)); q.root.rotation.set(-Math.min(qq * 4, 1.3), 0, 0); } });
  FAC.visible = true;
  const cp = V3(5.6, -2.6, 1.7), tgt = V3(-.6, 2.4, 1.2);
  lookF(cp.add(shake(T, decay(T - hs, .05, 9) * (T > tTear ? 1 : 0))), tgt, 28);
  return { set: 'void', ghost: [KM, ...GDS], speed: 0, after: () => {
    tkGlow(g, cv, w, h, .7, 5 * PX);
    for (const tk of [tTear, ...kicks]) { if (T >= tk && T < tk + .07) { const c = proj(tk === tTear ? V3(.4, 2.86, 1.0) : V3(.35, 2.4, 1.3)); impactFrame(c[0], c[1], false, 21); } }
    for (const tk of kicks) if (T > tk && T < tk + .3) { const c = proj(V3(.3, 2.45, 1.35)); hitSpark(c[0], c[1], T < tk + .07 ? .02 : T - tk - .05, .8, 22); }
    if (T > tShat) { const q = clamp((T - tShat) / .32, 0, 1); tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const R = rng(9), N = 18, cw2 = w / N, ch2 = h / 10;
      for (let i = 0; i < N; i++) for (let j = 0; j < 10; j++) { const dx = (i - N / 2) * cw2 * q * (1.2 + R()), dy = (j - 5) * ch2 * q * (1.2 + R()) - q * q * 120 * PX; g.globalAlpha = 1 - q; g.drawImage(tmp, i * cw2, j * ch2, cw2, ch2, i * cw2 + dx, j * ch2 + dy, cw2 * (1 - q * .6), ch2 * (1 - q * .6)); }
      g.globalAlpha = 1; } } };
};
// ---------------------------------------------------------------- s022 (55.54-58.45) Kael on his bunk, seen through 417's bars: he glances across, scowls, spits through the bars
SH.c04_s022 = (T, u) => {
  CB.night(T); CB.tallyFresh(7, .5);
  const sitPos = V3(C417 - .3, -4.3, 0), sp = loc(KA, sitPos), tLook = 56.05, tSpit = 57.35;
  const sitK = tkAtYaw(0, Math.PI * .5, sitP(.6, KA.scale, { lean: .3, hp: .3, LH: [.32, .2, .55], RH: [.32, -.2, .55] }), 0); sitK.hx = sp.x; sitK.hy = sp.y; sitK.LF = [sp.x + .3, sp.y + .14]; sitK.RF = [sp.x + .3, sp.y - .14];
  const look = { ...sitK, hyw: 1.15, hp: .05, lean: .2 }, spit = { ...look, hp: -.2, lean: .3 };
  use(KA, KAEL_BARS.x, KAEL_BARS.y, Math.PI / 2, [[0, sitK], [tLook - .2, sitK], [tLook + .15, look, 'out'], [tSpit - .2, { ...look, hp: .15 }], [tSpit, spit, 'snap'], [tSpit + .5, look, 'out'], [58.5, look]]);
  KA.face = T < tLook ? 'normal, frown, grim' : T < tSpit - .2 ? 'rage, frown, grim' : T < tSpit + .1 ? 'normal, frown, o' : 'rage, frown, grim';
  KA.live = { blink: blinkAt(T, 7), gaze: T > tLook ? [.8, 0] : [0, -.3] };
  const push = ss(u / 2.9);
  lookF(V3(-2.85, 3.25, 1.45).lerp(V3(-2.95, 1.2, 1.5), push), V3(C417 - .25, -4.2, 1.35), 32 + 6 * push);
  return { set: 'corr', speed: 0, post: () => {
    if (T > tSpit) { const q = (T - tSpit) / .45, mouth = KA.W.hc.clone().add(V3(.15, .12, -.1)), land = V3(C417 - .05, -2.7, .01); SPOON.visible = false;
      if (!SH._spit) { SH._spit = M(new THREE.SphereGeometry(.025, 8, 6), new THREE.MeshBasicMaterial({ color: '#eef4f6' }), .003); }
      const s = SH._spit; s.visible = q < 1.6; const p = mouth.clone().lerp(land, Math.min(q, 1)).add(V3(0, 0, .35 * Math.sin(Math.PI * Math.min(q, 1)))); s.position.copy(p); s.scale.set(1, 1, q >= 1 ? .2 : 1); }
    else if (SH._spit) SH._spit.visible = false; } };
};
// ---------------------------------------------------------------- s023 (58.45-60.22) close: he tears the bread in half and eats, watching Kael; behind him the tally multiplies, 7 -> 15 -> 25
SH.c04_s023 = (T, u) => {
  CB.night(T); const n = T < 59.0 ? 7 : T < 59.5 ? 15 : 25; CB.tallyFresh(n, .45);
  const kp = V3(-3.38, 5.05, 0), tTear = 58.7, tEat = 59.25;
  const sitB = sitP(.6, 1, { lean: .15, hp: .05, LF: [.38, .14], RF: [.38, -.14], LH: [.3, .1, .78], RH: [.3, -.1, .78], cL: .9, cR: .9 });
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, sitB], [tTear, { ...sitB, LH: [.3, .16, .8], RH: [.3, -.16, .8] }, 'snap'], [tEat, { ...sitB, LH: [.3, .16, .8], RH: [.14, -.05, 1.08], hp: -.05 }, 'out'], [tEat + .35, { ...sitB, LH: [.3, .16, .8], RH: [.24, -.12, .86] }, 'out']]);
  K.face = T < tEat ? 'serious' : 'determined'; K.bandOn = true;
  lookF(V3(-2.75, 3.62, 1.05), V3(-3.05, 5.25, .95), 34);
  return { set: 'corr', speed: 0, post: () => {
    if (T < tTear) { BREAD.visible = true; BREAD.position.copy(K.W.wrL.clone().lerp(K.W.wrR, .5)).add(V3(0, -.05, .03)); }
    else { BREAD.visible = true; BREAD2.visible = T < tEat + .2; BREAD.position.copy(K.W.wrL).add(V3(0, -.05, .03)); BREAD.scale.set(.6, 1, 1); BREAD2.position.copy(K.W.wrR).add(V3(0, -.05, .03)); } },
    after: () => { if (T > tTear && T < tTear + .15) { const c = proj(K.W.wrL.clone().lerp(K.W.wrR, .5)); PUFF && 0; hitSpark(c[0], c[1], (T - tTear) * .6, .25, 33); } } };
};
