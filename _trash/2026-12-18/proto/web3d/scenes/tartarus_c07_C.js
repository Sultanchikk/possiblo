// tartarus c07 block C (included by scenes/tartarus_c07.js): the core shaft s009 and the cargo elevator s013-s019.
// Marks (sets/cargo_elevator.js): Kirito on the landing at (-.6, 1.0) facing -Y (the corridor) for s013, the crate falls from the hook at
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
