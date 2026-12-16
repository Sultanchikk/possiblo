// tartarus c07 block E (included by scenes/tartarus_c07.js): the junk corner after Nox, s039-s042.
// Marks (sets/junk_corner.js): the bench along the back wall (y 3.75, x -3..-1), the forklift MEAN at (3.7, 1.0), the vacuum robot at (-3.3, 2.7);
// seats: Kael (-1.3, 1.85), Kirito (-.45, 1.2), Lyra (.95, 1.2), Nox's empty crate (1.3, 2.48). The drone parked on the bench at (-1.6, 3.55, .95).
const ND = noxDrone417('ND'); ND.root.visible = false;
const sitAt = (a, seat, yaw, e = {}) => { const k = a.scale || 1; use(a, seat.x, seat.y, yaw, [[0, tkAt(0, { hz: (seat.z + .06) / k, lean: .15, hp: .15, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .62], RH: [.3, -.2, .62], idle: 1, ...e })]]); };
const BOWL = M(new THREE.CylinderGeometry(.09, .06, .06, 14).rotateX(Math.PI / 2).translate(0, 0, .03), cel417('#9aa2aa', '#363b42', '#666c74', .6), .003); BOWL.visible = false; scene.add(BOWL);
const DRIVER = M(new THREE.CylinderGeometry(.012, .012, .22, 8).rotateZ(Math.PI / 2), cel417('#d9a31c', '#5a3e08', null, .3), .002); DRIVER.visible = false; scene.add(DRIVER);
// ---------------------------------------------------------------- s039 (96.03-97.69) slow track along the bench: each robot's light goes dark as we pass; Nox's chalk on the bench edge
SH.c07_s039 = (T, u) => {
  JC.light(T, { lamp: 0, holo: 0 });
  const q = (T - 96.03) / 1.66, cx = -3.4 + 6.6 * q;
  ND.root.visible = true; ND.update(T, { pos: V3(-1.6, 3.5, 1.05), aim: V3(-1.6, 2, 1.0), mood: 'sad', lid: T > 96.55 ? 1 : 0, hover: 0, visible: true });
  JC.mean.visible = T < 97.35;
  lookF(V3(cx, .4, 1.35), V3(cx + .6, 3.6, .95), 32);
  return { set: 'junk', speed: 0, after: () => {
    const vp = proj(V3(-3.3, 2.7, .75)); if (T < 96.2) { g.save(); g.fillStyle = '#40ff80'; g.shadowColor = '#40ff80'; g.shadowBlur = 12 * PX; g.beginPath(); g.arc(vp[0], vp[1], 7 * PX, 0, 7); g.fill(); g.restore(); }
    const cp = proj(V3(-2.0, 3.32, .93)); tkChalk(g, '60 YRS OF JUNK – STILL WORKS', cp[0] + 120 * PX, cp[1] + 60 * PX, 64 * PX, ss((T - 96.6) / .15), -.03, ss((T - 96.6) / .4)); } };
};
// ---------------------------------------------------------------- s040 (97.69-101.36) dark; the cube in Lyra's palm blinks on; a tiny outline ship, one engine missing, turns; a line ends in EXIT; her fingers close (iris to black)
SH.c07_s040 = (T, u) => {
  JC.light(T, { lamp: 0, holo: .2 });
  const tExit = wt('out', 99.6), tClose = wt('everyone', 100.0), close = ss((T - tClose) / .8);
  const lp = V3(.95, 1.2, .5);
  sitAt(LY, lp, Math.PI / 2 + .2, { LH: [.3, .1, .85], cL: .1 + .9 * close, puL: 1, RH: [.25, -.2, .6] }); LY.face = 'normal, sad, dash'; LY.cup = null;
  const pal = () => LY.W.wrL.clone().add(V3(0, 0, .06));
  return { set: 'junk', speed: 0, post: () => { const cb = NX.o.cube; if (cb.parent !== scene) scene.attach(cb); cb.position.copy(pal()); cb.rotation.set(0, 0, T * .3); cb.scale.setScalar(1.4); cb.visible = true; NX.cubeGlow = 1;
      const p = pal(); lookF(p.clone().add(V3(.5, .1, .45)).lerp(p, .3 * eio((T - 97.69) / 3.67)), p.clone().add(V3(0, 0, .06)), 34); },
    after: () => { const p = proj(pal().add(V3(0, 0, .18))), a = ss((T - 97.9) / .3) * (1 - close);
      if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = '#e8fbff'; g.shadowColor = '#6ff0ff'; g.shadowBlur = 14 * PX; g.lineWidth = 2.5 * PX; const s2 = 90 * PX, rot = T * .8; g.translate(p[0], p[1] - 40 * PX); g.scale(Math.cos(rot), 1);
        g.beginPath(); g.moveTo(-s2, 0); g.lineTo(-s2 * .3, -s2 * .35); g.lineTo(s2 * .6, -s2 * .25); g.lineTo(s2, 0); g.lineTo(s2 * .6, s2 * .25); g.lineTo(-s2 * .3, s2 * .35); g.closePath(); g.stroke(); g.strokeRect(-s2 * 1.15, -s2 * .2, s2 * .18, s2 * .14); g.setLineDash([4 * PX, 4 * PX]); g.strokeRect(-s2 * 1.15, s2 * .06, s2 * .18, s2 * .14); g.setLineDash([]); g.restore();
        if (T > tExit - .3) { const k = ss((T - tExit + .3) / .4); g.save(); g.globalAlpha = a; g.strokeStyle = '#e8fbff'; g.lineWidth = 2 * PX; g.beginPath(); g.moveTo(p[0] + 100 * PX, p[1] - 40 * PX); g.lineTo(p[0] + (100 + 220 * k) * PX, p[1] - (40 + 80 * k) * PX); g.stroke(); if (k > .9) { g.fillStyle = '#e8fbff'; g.font = `700 ${34 * PX}px "DejaVu Sans Mono", monospace`; g.fillText('EXIT', p[0] + 330 * PX, p[1] - 110 * PX); } g.restore(); } }
      irisClose(ss((T - tClose - .6) / .9), p[0], p[1]); } };
};
// ---------------------------------------------------------------- s041 (101.36-102.76) days later: three at the table, the fourth crate empty; Kael pushes a bowl to it out of habit, freezes; the tally tape in soft focus
SH.c07_s041 = (T, u) => {
  JC.light(T, { lamp: .6, holo: 0 });
  const S2s = JC.seats, tPush = 101.6, tFreeze = 101.95;
  sitAt(K, S2s.kirito, Math.PI / 2, { LH: [.35, .15, .75], RH: [.35, -.15, .75], cL: 1, cR: .6, hp: .3 }); K.face = 'normal, sad, dash';
  const bw = loc(KA, V3(.55, 2.05, .78));
  use(KA, S2s.kael.x, S2s.kael.y, -.1, [[0, tkAt(0, { hz: (S2s.kael.z + .06) / KA.scale, lean: .2, hp: .2, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .62], RH: [.4, -.2, .75], idle: 1 })], [tPush, tkAt(0, { hz: (S2s.kael.z + .06) / KA.scale, lean: .35, hp: .25, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .62], wR: [bw.x, bw.y, bw.z, 1] }), 'out'], [tFreeze, tkAt(0, { hz: (S2s.kael.z + .06) / KA.scale, lean: .35, hp: .3, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .62], wR: [bw.x, bw.y, bw.z, 1] })]]); KA.face = 'normal, sad, grim'; KA.live = { blink: 0 };
  sitAt(LY, S2s.lyra, Math.PI / 2 + .9, { hp: .2 }); LY.face = 'normal, sad, dash'; LY.cup = 'R';
  const q = (T - 101.36) / 1.4;
  lookF(V3(-1.2 + 1.0 * q, -.6, 1.1), V3(.4, 2.2, .8), 30);
  return { set: 'junk', speed: 0, post: () => { BOWL.visible = true; BOWL.position.copy(T < tPush ? V3(-.25, 2.0, .74) : V3(-.25, 2.0, .74).lerp(V3(.55, 2.05, .74), ss((T - tPush) / (tFreeze - tPush)))); },
    after: () => { softFocus(V3(.2, 1.65, .72), 260 * PX, 70 * PX, 6); } };
};
// ---------------------------------------------------------------- s042 (102.76-104.26) the tools under dust; Lyra's hand stops a centimetre short of his screwdriver; the outline of his hand hovers and fades; the drone turns to the door, beeping
SH.c07_s042 = (T, u) => {
  JC.light(T, { lamp: .5, holo: 0 });
  const tStop = wt('touches', 102.9) + .1, sd = V3(-1.75, 3.45, .945);
  const lp = V3(-1.75, 2.75, 0), hand = loc(LY, sd.clone().add(V3(.02, -.11, .04)));
  use(LY, lp.x, lp.y, Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .2, LH: [.05, .25, .7], RH: [.25, -.15, .9] })], [tStop, tkAt(0, { hz: .9, lean: .3, LH: [.05, .25, .7], wR: [hand.x, hand.y, hand.z, 1], cR: .3 }), 'out'], [104.26, tkAt(0, { hz: .9, lean: .3, LH: [.05, .25, .7], wR: [hand.x, hand.y, hand.z + .005, 1], cR: .35 })]]); LY.face = 'normal, sad, dash';
  ND.root.visible = true; ND.update(T, { pos: V3(-1.15, 3.5, 1.05), aim: T < 103.6 ? V3(-1.6, 2.0, 1.0) : V3(4, 1.0, 1.0), mood: 'sad', lid: 0, hover: 0, beep: T > 103.7, visible: true });
  const q = eio((T - 102.76) / 1.5);
  lookF(sd.clone().add(V3(.8 + .5 * q, -.7 - .7 * q, .4 + .25 * q)), sd.clone().add(V3(.25, 0, 0)), 36);
  return { set: 'junk', speed: 0, post: () => { DRIVER.visible = true; DRIVER.position.copy(sd); DRIVER.rotation.z = .5; PUFF.clump(T - 102.7, sd.clone().add(V3(0, -.2, .4)), { count: 6, r: .4, size: .012, life: 2.0, seed: 421 }); },
    after: () => { const a = ss((T - wt('tools', 103.5)) / .2) * (1 - ss((T - 103.95) / .3)); if (a > 0) { const p = proj(sd.clone().add(V3(0, 0, .06))); g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 3 * PX; g.shadowColor = '#fff'; g.shadowBlur = 10 * PX; g.beginPath(); const s2 = 60 * PX; g.ellipse(p[0], p[1], s2, s2 * .7, 0, 0, 7); for (let i = 0; i < 4; i++) { g.moveTo(p[0] - s2 * .6 + i * s2 * .4, p[1] - s2 * .6); g.lineTo(p[0] - s2 * .7 + i * s2 * .45, p[1] - s2 * 1.5); } g.stroke(); g.restore(); } } };
};
