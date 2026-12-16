// tartarus c07 block C (included by scenes/tartarus_c07.js): the core shaft s009 and the cargo elevator s013-s019.
// Marks (sets/cargo_elevator_c07.js): Kirito on the landing at (-.6, 1.0) facing -Y (the corridor) for s013, the crate falls from the hook at
// (-.6, .9, 3.9); the guard on the gantry at (2.6, .6, 5.6).
const CRATE = M(new THREE.BoxGeometry(.8, .7, .6).translate(0, 0, .3), cel417('#8a6a3e', '#2c1e0c', '#5c4626', .2, tkPlate('#86683e', 7301, { chips: 50 })), .006); CRATE.visible = false; scene.add(CRATE); CRATE.castShadow = true;
// ---------------------------------------------------------------- s009 (19.77-21.27) crash zoom down the core shaft: LEVEL 7, 8, 9; the sphere; a lightning arc across the lens
SH.c07_s009 = (T, u) => {
  CE.shaftLight(T); CE.shaft.visible = true;
  const tN = wt('nine', 20.2), q = (T - 19.77) / (tN + .2 - 19.77);   // LEVEL 9 (z -102) lands on "Nine"
  const z = -2 - 104 * (q < 1 ? q ** 1.6 : 1 + .03 * (T - tN - .2));
  const sp = CE.shaft.position, a = .4;   // look down toward the wall where one stencil copy faces in
  lookF(V3(sp.x + Math.cos(a) * 3.2, sp.y + Math.sin(a) * 3.2, z + 1).add(shake(T, .03)), V3(sp.x - Math.cos(a) * 6.7 * (1 - .8 * ss((q - .75) / .25)), sp.y - Math.sin(a) * 6.7 * (1 - .8 * ss((q - .75) / .25)), z - 4.5 - 16 * ss((q - .75) / .25)), 30);
  return { set: 'none', speed: clamp(1.4 - Math.abs(q - .5), 0, 1), after: () => {
    for (const [n, zl] of [[7, -38], [8, -70], [9, -106]]) { const d = z - zl; if (Math.abs(d) < 9) { const y = h * (.5 + d / 9 * .9); g.save(); g.globalAlpha = .95; g.translate(w * .5, y); g.scale(1, 1 + Math.abs(d) * .05); g.font = `900 ${150 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10 * PX; g.strokeStyle = 'rgba(20,10,6,.9)'; g.strokeText('LEVEL ' + n, 0, 0); g.fillStyle = '#f2ece0'; g.fillText('LEVEL ' + n, 0, 0); g.restore(); } }
    const fl = (T - 21.08) / .19; if (fl > 0) { const r = rng(3); g.save(); g.strokeStyle = '#eaf6ff'; g.lineWidth = 10 * PX; g.shadowColor = '#9fd0ff'; g.shadowBlur = 30 * PX; g.beginPath(); let x = 0, y = h * .3; g.moveTo(x, y); while (x < w) { x += 60 * PX + r() * 80 * PX; y += (r() - .45) * 120 * PX; g.lineTo(x, y); } g.stroke(); g.globalAlpha = clamp(fl * 1.6 - .3, 0, 1); g.fillStyle = '#f4fbff'; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s013 (28.61-30.11) the crate falls off the crane; he catches it one-handed overhead without looking, sets it down; the guard above swears and walks off
SH.c07_s013 = (T, u) => {
  CE.light(T); CE.doors(0); CE.button(true);
  const kp = V3(-.3, 1.0, 0), tCatch = wt('trying', 28.9) - .02, tRel = tCatch - .55, tDown = wt('rid', 29.5) - .1, tFloor = tDown + .45;
  const hold = tkAt(0, { hz: .91, lean: 0, hp: .05, RH: [.1, -.34, 2.2], cR: .4, LH: [.05, .24, .7], idle: 1 });
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, tkAt(0, { hz: .91, hp: .05, LH: [.05, .24, .7], RH: [.05, -.24, .7], idle: 1 })], [tCatch - .12, tkAt(0, { hz: .91, hp: .05, RH: [.1, -.34, 2.15], cR: .2, LH: [.05, .24, .7] }), 'snap'], [tCatch, tkAt(0, { hz: .88, hp: .05, RH: [.1, -.34, 2.15], cR: .4, LH: [.05, .24, .7] }), 'snap'], [tCatch + .12, hold, 'out'], [tDown, hold], [tFloor, tkAt(0, { hz: .62, lean: .55, hp: .15, RH: [.55, -.2, .62], cR: .4, LH: [.2, .24, .5], LF: [.12, .14], RF: [-.2, -.14] }), 'in'], [30.11, tkAt(0, { hz: .66, lean: .5, hp: .1, RH: [.55, -.2, .62], cR: .2, LH: [.2, .24, .5], LF: [.12, .14], RF: [-.2, -.14] })]]);
  K.face = 'serious'; K.freezeAt = hitClock(T, [tCatch], .06);
  const gp = V3(2.6, .6, 5.55), gw = T < 29.9 ? 0 : 1;
  use(G[1], gp.x + (T > 29.75 ? .9 * (T - 29.75) : 0), gp.y, T < 29.75 ? Math.PI : 0, T < 29.75 ? [[0, tkAt(0, { hz: .9, lean: .2, hp: .4, RH: [.3, -.25, 1.0], LH: [.3, .25, 1.0], cL: 1, cR: 1, idle: 1 })], [tCatch + .1, tkAt(0, { hz: .9, lean: .05, hp: .5, RH: [.1, -.3, .9], LH: [.25, .25, 1.15], cL: .3 }), 'snap']] : tkWalk(29.75, 0, 3, .45, .3, { hz: .9 }), gp.z);
  G[1].visor = { lock: .8, aim: [0, -.6], scan: 0, on: 1, tint: '#ff7060' }; G[1].batonVisible = false;
  // camera: tilts down with the falling crate, stops dead with it in his palm
  const cz = T < tRel ? 3.9 : T < tCatch ? 3.9 - 1.75 * ((T - tRel) / .55) ** 2 : 2.15;
  const tz = T < tFloor - .2 ? cz : 2.15 - 1.2 * ss((T - tFloor + .2) / .5);
  lookF(V3(-.1, -2.6, 1.9).add(shake(T, decay(T - tCatch, .025, 12))), V3(-.6, 1.0, Math.max(1.0, tz - .2)), 30);
  return { set: 'cargo', speed: 0, post: () => {
    CRATE.visible = true;
    if (T < tRel) { CRATE.position.set(-.6, .9, 3.92 - .6); CE.hookAt(V3(-.6, .9, 3.95)); }
    else if (T < tCatch) { CRATE.position.set(-.6, .9, 3.32 - 1.75 * ((T - tRel) / .55) ** 2 * (1.32 / 1.75) * 1.0); CE.hookAt(V3(-.6, .9, 3.95 + .1 * Math.sin((T - tRel) * 25) * Math.exp(-(T - tRel) * 4))); }
    else { const hd = K.W.wrR; CRATE.position.copy(hd).add(V3(0, 0, .02)); CRATE.position.z = Math.max(0, CRATE.position.z); CE.hookAt(V3(-.6, .9, 3.95)); }
    CRATE.rotation.z = .2;
    if (T > tFloor) PUFF.burst(T - tFloor, CRATE.position.clone().setZ(.04), { count: 16, r0: .3, r1: 1.4, size: .1, life: .8, up: .02, flat: .9, seed: 301 }); },
    after: () => {
      if (T > tRel - .05 && T < tCatch + .3) { const pts = []; for (let i = 0; i <= 8; i++) pts.push(proj(V3(-.6, .9, 3.6 - 1.35 * i / 8))); dashedPath(pts, .7 * (1 - ss((T - tCatch - .1) / .2)), clamp((T - tRel) / .55, 0, 1)); }
      if (T >= tCatch && T < tCatch + .06) { const c = proj(V3(-.6, .9, 2.25)); hitSpark(c[0], c[1], .02, .6, 31); }
      const dw = (T - 29.8) / .3; if (dw > 0) { g.save(); const r = rng(Math.floor(T * 30)); for (let i = 0; i < 40 * dw; i++) { const x = r() * w, y = h * (.3 + r() * .8), s2 = (120 + r() * 260) * PX * (.5 + dw); const gr = g.createRadialGradient(x, y, 0, x, y, s2); gr.addColorStop(0, 'rgba(150,122,100,.85)'); gr.addColorStop(1, 'rgba(150,122,100,0)'); g.fillStyle = gr; g.fillRect(x - s2, y - s2, 2 * s2, 2 * s2); } g.restore(); } } };
};
// ---------------------------------------------------------------- the three (s014-s019). Marks: Kirito at the doors (-.2, 2.55) facing -Y; the three come out of the corridor
// dust (y -3.8) and stop at Kael (-1.0, -.2), Lyra (.35, .1), Nox (1.25, -.35); Lyra leans on the -X... later on the door wall jamb (s018).
const BAG = [0, 1, 2].map(i => { const b = M(new THREE.CylinderGeometry(.16, .16, .62, 12).rotateZ(Math.PI / 2), cel417(['#4a5a3e', '#5a4a3e', '#3e4a5a'][i], '#141812', null, .2), .004); b.visible = false; scene.add(b); return b; });
const SLIPS = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.13, .09), new THREE.MeshBasicMaterial({ map: texCanvas(128, 90, (c, w2, h2) => { c.fillStyle = '#e8e2cf'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#333'; c.font = '700 13px "DejaVu Sans Mono"'; c.fillText('TRANSFER', 8, 18); c.fillText('→ LEVEL 9', 8, 36); c.strokeStyle = '#2a8a3a'; c.lineWidth = 4; c.strokeRect(10, 50, 104, 30); c.fillStyle = '#2a8a3a'; c.font = '900 16px "DejaVu Sans"'; c.fillText('APPROVED', 16, 72); }), side: THREE.DoubleSide })); m.visible = false; scene.add(m); return m; });
const KA_P = V3(-1.0, -.2, 0), LY_P = V3(.35, .1, 0), NX_P = V3(1.25, -.35, 0), K_P = V3(-.2, 2.55, 0);
const standK = (e = {}) => tkAt(0, { hz: .91, hp: .05, LH: [.05, .24, .7], RH: [.05, -.24, .7], idle: 1, ...e });
function threeStand(T, o = {}) {   // Kael, Lyra and Nox in their places facing Kirito, idle; o overrides per actor
  const yk = yawTo(KA_P, K_P), yl = yawTo(LY_P, K_P), yn = yawTo(NX_P, K_P);
  use(KA, KA_P.x, KA_P.y, yk, o.ka || [[0, tkAt(0, { hz: .9, hp: .1, LH: [.04, .25, .66], RH: [.1, -.2, 1.25], cR: 1, idle: 1 })]]); KA.face = o.kaFace || 'normal, level, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 6) };
  use(LY, LY_P.x, LY_P.y, yl, o.ly || [[0, tkAt(0, { hz: .91, lean: -.04, hp: .05, LH: [.32, .12, 1.05], cL: .8, RH: [.02, -.22, .72], idle: 1 })]]); LY.cup = 'L'; LY.face = o.lyFace || 'normal, level, smirk'; LY.live = { open: mouthOpen('lyra', T), blink: blinkAt(T, 2) };
  use(NX, NX_P.x, NX_P.y, yn, o.nx || [[0, tkAt(0, { hz: .9, LH: [.1, .26, .7], RH: [.1, -.26, .7], idle: 1 })]]); NX.face = o.nxFace || 'happy, raised, smile'; NX.live = { open: mouthOpen('nox', T), blink: blinkAt(T, 4), ears: o.ears ?? 0 };
}
function bagsPost(T, o = {}) {
  if (o.ka !== false) { BAG[0].visible = true; BAG[0].position.copy(KA.W.shL).add(V3(0, 0, .12)); BAG[0].rotation.set(0, 0, HOME.KA[1]); }
  if (o.nx !== false) { BAG[2].visible = true; if (o.nxDrop) { BAG[2].position.copy(NX_P).add(V3(.25, .1, .16)); BAG[2].rotation.set(0, 0, .4); } else { BAG[2].position.copy(NX.W.wrR).add(V3(0, 0, -.18)); BAG[2].rotation.set(0, 0, HOME.NX[1]); } }
}
// ---------------------------------------------------------------- s014 (30.11-31.61) over his shoulder: the three walk out of the corridor dust in a line, footsteps fall into one rhythm
SH.c07_s014 = (T, u) => {
  CE.light(T, { back: 12, fog: .016, mouth: .75 }); CE.doors(0);
  use(K, K_P.x, K_P.y, -Math.PI / 2, [[0, standK()], [31.38, standK()], [31.55, standK({ hyw: .9, twist: .4 }), 'snap']]); K.face = 'serious';
  const walkIn = (a, P, x0, t0, n, step, dt, base) => { const yaw = yawTo(V3(P.x, -3.0, 0), P); use(a, P.x, -3.0, yaw, tkWalk(t0, 0, n, step, dt, base)); a.root.position.x = P.x; };
  walkIn(KA, KA_P, 0, 29.95, 6, .6, .42, { hz: .9, LH: [.04, .25, .66], RH: [.1, -.2, 1.25], cR: 1 }); KA.face = 'normal, level, grim';
  walkIn(LY, LY_P, 0, 29.95, 6, .62, .42, { hz: .91, LH: [.32, .12, 1.05], cL: .8 }); LY.cup = 'L'; LY.face = 'normal, level, smirk';
  walkIn(NX, NX_P, 0, 29.95, 7, .45, .36, { hz: .88, LH: [.15, .3, .72], RH: [.05, -.26, .7] }); NX.face = 'happy, raised, smile'; NX.wrenchAt = 'L';
  const whip = (T - 31.38) / .23;
  lookF(V3(K_P.x + .8, K_P.y + 1.0, 1.9), V3(.1, -2.6, 1.25), 32);
  return { set: 'cargo', speed: 0, post: () => bagsPost(T), after: () => { const sil = 1 - ss((T - 30.9) / .4); if (sil > 0) { g.save(); g.globalAlpha = .35 * sil; g.fillStyle = '#f6efe4'; g.fillRect(0, 0, w, h); g.restore(); } whipSide(whip, 1); } };
};
// ---------------------------------------------------------------- s015 (31.61-33.17) reverse: "What are you doing?" Nox's bag drops with a clank of tools
SH.c07_s015 = (T, u) => {
  CE.light(T, { back: 18, mouth: .8 }); CE.doors(0);
  const tDrop = wt('doing', 32.4);
  use(K, K_P.x, K_P.y, -Math.PI / 2, [[0, standK({ hp: 0 })]]); K.face = KF.sample(T);
  threeStand(T, { nx: [[0, tkAt(0, { hz: .9, LH: [.1, .26, .7], RH: [.05, -.26, .72], cR: 1, idle: 1 })], [tDrop, tkAt(0, { hz: .88, LH: [.1, .26, .7], RH: [.2, -.3, .62], cR: 0, idle: 1 }), 'snap']] });
  lookF(V3(2.3, .7, 1.6), V3(-.35, 2.55, 1.55), 36);
  return { set: 'cargo', speed: 0, post: () => { bagsPost(T, { nxDrop: T > tDrop + .12 }); if (T > tDrop + .12) PUFF.burst(T - tDrop - .12, NX_P.clone().add(V3(.25, .1, .02)), { count: 7, r0: .1, r1: .6, size: .06, life: .5, up: .01, flat: .9, seed: 151 }); } };
};
// ---------------------------------------------------------------- s016 (33.17-40.53) close on Nox, camera bobbing: slips fanned like a winning hand, APPROVED ticks, the wrench juggled; he flicks one slip at Kirito
SH.c07_s016 = (T, u) => {
  CE.light(T, { back: 5, mouth: .55 }); CE.doors(0);
  const tFlick = 40.2, nxB = { hz: .9, lean: .05, hp: .25, LH: [.3, .1, 1.08], cL: .4, RH: [.22, -.22, .95], cR: .8, idle: 1 };
  threeStand(T, { nx: [[0, tkAt(0, nxB)], [36.4, tkAt(0, { ...nxB, RH: [.25, -.22, 1.2] }), 'out'], [36.7, tkAt(0, nxB), 'out'], [37.6, tkAt(0, { ...nxB, RH: [.25, -.22, 1.25] }), 'out'], [37.9, tkAt(0, nxB), 'out'], [tFlick - .15, tkAt(0, { ...nxB, LH: [.15, .2, 1.0] })], [tFlick, tkAt(0, { ...nxB, LH: [.5, .05, 1.15], cL: .1 }), 'snap']], nxFace: T < 35.1 ? 'normal, level, smirk' : 'normal, raised, dash' });
  NX.live.gaze = [0, -.6]; NX.wrenchAt = 'R';
  use(K, K_P.x, K_P.y, -Math.PI / 2, [[0, standK()]]); K.face = 'serious';
  const nh = NX_P.clone().add(V3(0, 0, 1.2)), bob = V3(.03 * Math.sin(T * 2.1), .02 * Math.sin(T * 3.3), .03 * Math.sin(T * 2.7) + .02 * AS.rms('nox', T));
  const fw = fwdOf(HOME.NX[1]);
  const whip = (T - 40.28) / .25;
  lookF(nh.clone().addScaledVector(fw, 1.25).add(V3(.35, 0, .05)).add(bob), nh.clone().add(V3(0, 0, -.12)), 40);
  return { set: 'cargo', speed: 0, post: () => {
    bagsPost(T, { nxDrop: true }); const hl = NX.W.wrL;
    SLIPS.forEach((s2, i) => { s2.visible = !(i === 0 && T > tFlick); s2.position.copy(hl).add(V3(0, 0, .09)).addScaledVector(leftOf(HOME.NX[1]), (i - 1.5) * .035); s2.lookAt(s2.position.clone().addScaledVector(fw, 1)); s2.rotateZ((i - 1.5) * .25); });
    if (T > tFlick) { const q = (T - tFlick) / .33, s2 = SLIPS[0]; s2.visible = true; s2.position.copy(hl.clone().lerp(K_P.clone().add(V3(0, -.12, 1.32)), eo(q))); s2.rotation.set(q * 9, q * 4, 0); } },
    after: () => { const ts = [33.9, 34.4, 34.9, 35.3]; ts.forEach((t2, i) => { if (T > t2 && T < 38.8) { const p = proj(SLIPS[i].position); g.save(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4 * PX; g.lineCap = 'round'; const k = ss((T - t2) / .1); g.beginPath(); g.moveTo(p[0] - 12 * PX, p[1]); g.lineTo(p[0] - 12 * PX + 8 * PX * k, p[1] + 8 * PX * k); g.lineTo(p[0] - 4 * PX + 16 * PX * k, p[1] - 12 * PX * k); g.stroke(); g.restore(); } });
      whipSide(whip, -1); } };
};
// ---------------------------------------------------------------- s017 (40.53-42.81) the slip stuck to his chest; he peels it, closes his fist; paper dust falls in a slow cone
SH.c07_s017 = (T, u) => {
  CE.light(T); CE.doors(0);
  const tPeel = 40.85, tFist = wt('terrible', 41.3);
  const b = standK({ hp: .05 }), peel = { ...b, RH: [.26, -.06, 1.12], cR: .2 }, hold = { ...b, RH: [.4, -.16, 1.12], cR: .3 }, fist = { ...b, RH: [.4, -.16, 1.14], cR: 1 }, open = { ...b, RH: [.4, -.16, 1.08], cR: .1, prR: 1 };
  use(K, K_P.x, K_P.y, -Math.PI / 2, [[0, b], [tPeel - .2, b], [tPeel, tkAt(0, peel), 'snap'], [tPeel + .25, tkAt(0, hold), 'out'], [tFist, tkAt(0, fist), 'snap'], [tFist + .7, tkAt(0, fist)], [tFist + .9, tkAt(0, open), 'out']]);
  K.face = KF.sample(T); if (T > tFist) K.face = Object.assign(K.face || {}, {});
  lookF(V3(K_P.x + .15, K_P.y - 1.9, 1.45), V3(K_P.x, K_P.y, 1.38), 36);
  return { set: 'cargo', speed: 0, post: () => {
    const s2 = SLIPS[0]; if (T < tFist + .02) { s2.visible = true; if (T < tPeel) { s2.position.copy(K_P).add(V3(.05, -.16, 1.32)); s2.rotation.set(Math.PI / 2, 0, .2); } else { s2.position.copy(K.W.wrR).add(V3(0, -.05, .04)); s2.rotation.set(Math.PI / 2, 0, .4); } }
    if (T > tFist + .9) PUFF.burst(T - tFist - .9, K.W.wrR.clone(), { count: 26, r0: .02, r1: .22, size: .006, life: 1.4, up: -.4, flat: 0, seed: 171 }); } };
};
// ---------------------------------------------------------------- s018 (42.81-46.09) two-shot: Lyra leans on the wall, blows the dust off her fingers into his face; his one slow blink; Kael hammers the call button behind
SH.c07_s018 = (T, u) => {
  CE.light(T, { blink: true }); CE.doors(clamp((T - 45.8) / .3, 0, .35));
  const tPuff = wt('ideas', 43.6), tBlink = wt('used', 45.2);
  use(K, K_P.x, K_P.y, -Math.PI / 2 + .6, [[0, standK()]]); K.face = T > tBlink && T < tBlink + .5 ? 'blink' : 'serious'; if (T > tBlink && T < tBlink + .5) K.face = Object.assign(KF.sample(T) || {}, { blink: 1 });
  const lp = V3(-1.25, 2.7, 0);
  use(LY, lp.x, lp.y, yawTo(lp, K_P) + .15, [[0, tkAt(0, { hz: .9, lean: -.12, hp: .05, LH: [.3, .14, 1.05], cL: .8, RH: [.25, -.12, 1.2], cR: .1, LF: [.1, .14], RF: [.2, -.06], idle: 1 })], [tPuff - .15, tkAt(0, { hz: .9, lean: -.1, LH: [.3, .14, 1.05], cL: .8, RH: [.25, -.06, 1.45], cR: .1, LF: [.1, .14], RF: [.2, -.06] })], [tPuff + .3, tkAt(0, { hz: .9, lean: -.12, LH: [.3, .14, 1.05], cL: .8, RH: [.2, -.12, 1.2], cR: .2, LF: [.1, .14], RF: [.2, -.06] }), 'out']]);
  LY.cup = 'L'; LY.face = 'normal, level, smirk'; LY.live = { open: mouthOpen('lyra', T), blink: blinkAt(T, 2) };
  const kb = V3(1.85, 3.45, 0); use(KA, kb.x, kb.y, Math.PI / 2 - .25, [[0, tkAt(0, { hz: .9, lean: .1, RH: [.42, -.12, 1.4], cR: 1, LH: [.04, .25, .66] })], ...[0, 1, 2, 3, 4, 5, 6].flatMap(k => [[43.0 + k * .45, tkAt(0, { hz: .9, lean: .12, RH: [.5, -.12, 1.38], cR: 1, LH: [.04, .25, .66] }), 'snap'], [43.2 + k * .45, tkAt(0, { hz: .9, lean: .1, RH: [.4, -.12, 1.4], cR: 1, LH: [.04, .25, .66] }), 'out']])]); KA.face = 'normal, level, grim';
  lookF(V3(-.1, .3, 1.6), V3(-.75, 2.8, 1.55), 30);
  return { set: 'cargo', speed: 0, post: () => { if (T > tPuff) PUFF.burst(T - tPuff, LY.W.wrR.clone(), { count: 18, r0: .02, r1: .35, size: .008, life: 1.0, up: .02, flat: 0, dir: K_P.clone().sub(lp).normalize(), seed: 181 }); } };
};
// ---------------------------------------------------------------- s019 (46.09-47.81) Kael in the doorway: "Get in the elevator." collar, throw (callback c04_s028); this time Kirito lands on his feet; the doors slam
SH.c07_s019 = (T, u) => {
  CE.light(T, { red: 12 }); CE.doors(T < 47.4 ? 1 : 1 - eo((T - 47.4) / .18));
  const tGrab = wt('in', 46.5), tThrow = tGrab + .22, tLand = tThrow + .38;
  const kp = V3(.05, 2.95, 0), land = V3(.15, 5.6, 0), kap = V3(-.85, 3.55, 0);
  const col = kp.clone().add(V3(0, .17, 1.5)), c = loc(KA, col);
  use(KA, kap.x, kap.y, yawTo(kap, kp), [[0, tkAt(0, { hz: .9, hp: .1, LH: [.04, .25, .66], RH: [.15, -.2, .9], idle: 1 })], [tGrab - .1, tkAt(0, { hz: .88, lean: .15, LH: [.04, .25, .66], RH: [.3, -.2, 1.2], cR: .5 })], [tGrab, tkAt(0, { hz: .88, lean: .2, wR: [c.x, c.y, c.z, 1], cR: 1, LH: [.04, .25, .66] }), 'snap'], [tThrow, tkAt(0, { hz: .88, lean: -.1, twist: -.6, RH: [-.2, -.35, 1.4], cR: .4, LH: [.04, .25, .66] }), 'snap'], [47.81, tkAt(0, { hz: .9, twist: -.3, RH: [0, -.3, 1.0], LH: [.04, .25, .66] }), 'out']]);
  KA.face = 'normal, level, grim'; KA.live = { open: mouthOpen('kael', T), blink: 0 }; KA.motion = false;
  const crouch = tkAt(0, { hz: .66, lean: .45, hp: -.2, LH: [.25, .25, .12], RH: [.05, -.3, .8], LF: [.22, .16], RF: [-.25, -.16] });
  use(K, kp.x, kp.y, Math.PI / 2, [[0, standK()], [tGrab + .05, standK({ hp: -.2 }), 'snap'], [tThrow, tkAt(0, { hz: .9, lean: -.3, LH: [.2, .3, 1.2], RH: [.2, -.3, 1.2] }), 'snap'], [tLand - .05, tkAt(0, { hz: .85, lean: .1, LH: [.2, .3, .9], RH: [.2, -.3, .9], LF: [.2, .16], RF: [-.15, -.16] })], [tLand, crouch, 'snap'], [47.81, crouch]]);
  K.motion = false; K.face = T < tLand ? 'surprised' : 'serious';
  if (T > tThrow) { const q = clamp((T - tThrow) / (tLand - tThrow), 0, 1), P = kp.clone().lerp(land, q); K.root.position.set(P.x, P.y, .9 * Math.sin(Math.PI * q)); }
  lookF(V3(.6, -.4, 1.55).add(shake(T, decay(T - 47.58, .05, 10))), V3(0, 4.0, 1.45), 30);
  return { set: 'cargo', speed: 0, post: () => { if (T > tLand) PUFF.burst(T - tLand, land.clone().setZ(.04), { count: 10, r0: .1, r1: .8, size: .07, life: .6, up: .01, flat: .9, seed: 191 }); },
    after: () => {
      const ga = .7 * ss((T - tGrab) / .06) * (1 - ss((T - tGrab - .3) / .08)); if (ga > 0) { const p = proj(kp.clone().add(V3(0, 0, 1.7))); ghostHuman(p[0] - 30 * PX, p[1] + 150 * PX, 200 * PX, ga); }
      if (T > tThrow - .03 && T < tLand + .1) { const pts = []; for (let i = 0; i <= 10; i++) { const q = i / 10 * clamp((T - tThrow) / (tLand - tThrow), 0, 1); pts.push(proj(kp.clone().lerp(land, q).add(V3(0, 0, 1.1 + .9 * Math.sin(Math.PI * q))))); } strikeArc(pts, .7); }
      if (T >= 47.58 && T < 47.65) impactFrame(w / 2, h / 2, true, 19); } };
};
