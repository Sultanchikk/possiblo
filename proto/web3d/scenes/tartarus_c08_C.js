// tartarus c08 block C (included by scenes/tartarus_c08.js): the patrol ring, "we use that", the containment wave, the porthole s014-s023.
// The station hologram at the table (holoAtTable) or full-frame (holoAtSpace); the patrol ring radius 1.32 (station units); the sphere r .12.
// The porthole (sets/junk_corner.js S.port) on the side wall at (-4.48, -1.2, 1.9), r .5, faces +X: for s022/s023 its glass is repainted per frame
// with the real singularity bending the dying red star's light and a patrol ship drifting past outside.
// ---------------------------------------------------------------- the porthole view (painted per frame)
const portC = document.createElement('canvas'); portC.width = portC.height = 1024; const portT2 = new THREE.CanvasTexture(portC); portT2.colorSpace = THREE.SRGBColorSpace;
const portMat0 = JC.port.material, portMat2 = new THREE.MeshBasicMaterial({ map: portT2, toneMapped: false });
function portPaint(T, shipX = -1) { const c = portC.getContext('2d'), W2 = 1024, r = rng(77); c.fillStyle = '#05030a'; c.fillRect(0, 0, W2, W2);
  for (let i = 0; i < 420; i++) { c.fillStyle = `rgba(230,220,255,${r() * .75})`; c.fillRect(r() * W2, r() * W2, 2, 2); }
  // the dying red star behind, its light bent round the sphere into an Einstein ring and two arcs
  const cx = 512, cy = 500; const st = c.createRadialGradient(cx + 230, cy - 160, 0, cx + 230, cy - 160, 210); st.addColorStop(0, 'rgba(255,190,140,1)'); st.addColorStop(.25, 'rgba(255,90,50,.9)'); st.addColorStop(1, 'rgba(120,10,10,0)'); c.fillStyle = st; c.fillRect(0, 0, W2, W2);
  for (let k = 0; k < 6; k++) { c.strokeStyle = `rgba(255,${120 + k * 18},${80 + k * 10},${.75 - k * .1})`; c.lineWidth = 22 - k * 3; c.beginPath(); c.arc(cx, cy, 120 + k * 7, 0, 7); c.stroke(); }
  c.strokeStyle = 'rgba(255,160,110,.7)'; c.lineWidth = 10; c.beginPath(); c.ellipse(cx, cy, 250, 80, -.25, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.beginPath(); c.ellipse(cx, cy, 250, 80, -.25, Math.PI * .1, Math.PI * .9); c.stroke();
  c.fillStyle = '#000'; c.beginPath(); c.arc(cx, cy, 104, 0, 7); c.fill();
  // a patrol ship drifting past (dark wedge with two engine glows)
  if (shipX > -1) { const sx = shipX * W2, sy = 760 - shipX * 90; c.save(); c.translate(sx, sy); c.rotate(-.12); c.fillStyle = '#1a1c22'; c.beginPath(); c.moveTo(70, 0); c.lineTo(-60, -22); c.lineTo(-70, 0); c.lineTo(-60, 22); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,110,90,.8)'; c.lineWidth = 3; c.stroke(); c.fillStyle = 'rgba(255,90,60,.9)'; c.fillRect(-78, -14, 10, 8); c.fillRect(-78, 6, 10, 8); c.fillStyle = 'rgba(255,60,40,1)'; c.fillRect(20, -4, 8, 8); c.restore(); }
  c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; const r2 = rng(609); for (let i = 0; i < 60; i++) { c.beginPath(); const x = r2() * W2, y = r2() * W2; c.moveTo(x, y); c.lineTo(x + (r2() - .5) * 300, y + (r2() - .5) * 70); c.stroke(); }   // scratches
  portT2.needsUpdate = true; JC.port.material = portMat2; }
RESETS.push(() => { JC.port.material = portMat0; PTOY.root.visible = false; PTOY.update(0, { fold: 0, freeze: 0, engine: 0 }); });
// the white outline door drawn over the sphere (s022 closed, s023 open): centre c, radius R (px), open 0..1
function outlineDoor(c, R, open, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 4 * PX; g.shadowColor = 'rgba(255,255,255,.85)'; g.shadowBlur = 12 * PX; g.lineJoin = 'round';
  const dw = R * 1.3, dh = R * 2.1, x0 = c[0] - dw / 2, y0 = c[1] - dh / 2; g.strokeRect(x0, y0, dw, dh);
  const sw = Math.cos(open * Math.PI * .48), px = x0 + dw * sw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(px, y0 - dh * .12 * (1 - sw)); g.lineTo(px, y0 + dh + dh * .12 * (1 - sw)); g.lineTo(x0, y0 + dh); g.stroke();
  g.beginPath(); g.arc(x0 + (px - x0) * .85, c[1], 5 * PX, 0, 7); g.stroke(); g.restore(); }
// ---------------------------------------------------------------- s014 (31.7-37.9) the station ringed by forty patrol ships; Lyra flicks them one by one, each turns red; the counter lands on 40
SH.c08_s014 = (T, u) => {
  holoAtSpace(2.2, V3(0, 0, .4)); STN.rotation.set(.32, 0, .25 + .05 * u); STN.corr(1, .3);
  const tForty = wt('forty', 31.7) - 31.7, flick = i => .6 + (tForty - .8) * (1 - (1 - i / 39) ** 1.6);   // accelerating flicks, the last one on "forty"
  patrolSet(T, {});
  const po = eio(clamp(u / 5.6, 0, 1));
  lookF(HS0.clone().add(V3(1.2 - .6 * po, -2.4 - 4.4 * po, 1.1 + 2.0 * po)), HS0.clone().add(V3(.15 * (1 - po), .1, .4)), 31);
  return { set: 'holo', post: () => patrolSet(T, { red: i => ss((u - flick(i)) / .08) }),   // after the holo look pass (tkLook resets basic colours)
    after: () => { holoGlow(.45);
      for (let i = 0; i < 40; i++) { const q = u - flick(i); if (q > 0 && q < .14) { const c = proj(PATROL[i].getWorldPosition(V3())); hitSpark(c[0], c[1], q, .45, 30 + i); } }
      const n = PATROL.filter((_, i) => u > flick(i)).length;
      if (u > .5) FXL.odometer(T, { t0: 31.7 + .6, from: 0, value: 40, at: [w * .82, h * .16], size: 120, dur: tForty - .6, hold: 9 });
      const push = ss((u - 5.95) / .25); if (push > 0) { g.save(); g.globalAlpha = push; tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); g.drawImage(tmp, -w * .2 * push, -h * .2 * push, w * (1 + .4 * push), h * (1 + .4 * push)); g.restore(); } } };
};
// ---------------------------------------------------------------- s015 (37.9-40.9) close on Lyra: a shrug on "I'm good", a one-sided smile; she flicks one patrol ship off the table and it twangs back
SH.c08_s015 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .55, base: '#ffe8e4' });
  holoAtTable(.48, .05); STN.rotation.set(.15, 0, 1.0); STN.corr(1, .3);
  const tGood = wt('good', 37.9) - 37.9, tNot = wt('not', 37.9 + 1.2) - 37.9, fi = PATROL.reduce((b, p, i) => { const d = stnW(p.position.clone()).distanceTo(LY.root.position); return d < b[0] ? [d, i] : b; }, [1e9, 0])[1];
  patrolSet(T, { red: () => 1 });
  const lp = SEAT.lyra, ly = seatYaw('lyra');
  const flickPt = () => stnW(PATROL[fi].position.clone());
  seatAt(LY, 'lyra', null, [[0, lyraSit({ lean: .22, RH: [.32, -.15, .65], LH: [.3, .2, .58] })], [tGood - .05, lyraSit({ lean: .22, RH: [.32, -.15, .65], LH: [.3, .2, .58] })], [tGood + .12, lyraSit({ lean: .16, hp: -.05, RH: [.25, -.25, .82], LH: [.25, .25, .8], cL: .3, cR: .3, roll: .06 }), 'snap'], [tGood + .55, lyraSit({ lean: .22, RH: [.32, -.15, .65], LH: [.3, .2, .58] }), 'io'],
    [tNot - .25, lyraSit({ lean: .3, wR: wtgt(LY, flickPt().add(V3(-.05, -.03, .02))), cR: .6, LH: [.3, .2, .58] }), 'io'], [tNot, lyraSit({ lean: .3, wR: wtgt(LY, flickPt().add(V3(.04, .04, .02))), cR: .2, wfR: .6, LH: [.3, .2, .58] }), 'snap'], [tNot + .5, lyraSit({ lean: .22, RH: [.32, -.15, .65], LH: [.3, .2, .58] }), 'io']]);
  LY.face = u > tGood + .3 ? 'normal, raised, smirk' : 'normal, level, dash'; lyLive(T);
  // the flicked ship flies off the table and snaps back on a rubber band
  const q = u - tNot; if (q > 0) { const p = PATROL[fi], out = q < .25 ? eo(q / .25) : 1 - spring((q - .25) / .7), dir = stnW(p.position.clone()).sub(JC.holo0).setZ(0).normalize(); p.position.add(dir.multiplyScalar(out * .55 / STN.scale.x)).add(V3(0, 0, .3 * out / STN.scale.x)); p.rotation.z += 6 * out; }
  const f = fwdOf(ly);
  lookF(V3(lp.x, lp.y, 1.3).add(f.clone().multiplyScalar(1.7)).add(leftOf(ly).multiplyScalar(.75)), V3(lp.x, lp.y, 1.2).add(f.clone().multiplyScalar(.25)), 34);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.4); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,40,30,.08)'; g.fillRect(0, 0, w, h); g.restore();
      if (q > .25 && q < 1) { const c = proj(stnW(PATROL[fi].position.clone())), a = proj(stnW(V3(Math.cos(PATROL[fi].userData.a0) * 1.32, Math.sin(PATROL[fi].userData.a0) * 1.32, 0))); g.save(); g.strokeStyle = 'rgba(255,90,80,.9)'; g.lineWidth = 3 * PX; g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 1; i <= 8; i++) { const k = i / 8; g.lineTo(a[0] + (c[0] - a[0]) * k + Math.sin(i * 2.4) * 8 * PX * (1 - (q - .25)), a[1] + (c[1] - a[1]) * k); } g.stroke(); g.restore(); }
      // out: a hand wipe (his hand enters and pushes the red ring apart)
      const hw = ss((u - 2.72) / .28); if (hw > 0) { g.save(); g.fillStyle = '#0E1015'; g.beginPath(); g.ellipse(w * (1.25 - 1.1 * hw), h * .55, w * .55, h * .75, -.2, 0, 7); g.fill(); g.restore(); } } };
};
// ---------------------------------------------------------------- s016 (40.9-42.54) "We don't fight them.": he stands up and walks into the hologram; red ships slide off his shoulders
SH.c08_s016 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .6 });
  holoAtTable(1.05, -.25); STN.rotation.set(0, 0, .6); STN.corr(1, .3);
  const kp = SEAT.kirito, ky = seatYaw('kirito'), f = fwdOf(ky), tUp = .1, tWalk = .55;
  const sitK = kSit({ hp: .05 }), stand0 = standP({ hz: .9, LH: [.05, .23, .71], RH: [.05, -.23, .71] });
  const Kk = [[0, sitK], [tUp, sitK], [tUp + .35, stand0, 'io']];
  for (const [t, p, e] of walk(tWalk, 0, 3, .32, .3, { LH: [.05, .23, .71], RH: [.05, -.23, .71] })) Kk.push([t, p, e]);
  use(K, kp.x, kp.y, ky, Kk); K.face = KF.sample(T);
  const kH = () => K.W ? K.W.hc : V3(kp.x, kp.y, 1.6);
  patrolSet(T, { red: () => 1 });
  // ships near his head and shoulders get shoved aside (they slide over him like water)
  for (const p of PATROL) { const wp = stnW(p.position.clone()), d = wp.clone().sub(kH()); d.z *= .6; const L = d.length(); if (L < .45) { const push = d.normalize().multiplyScalar((.45 - L) * 1.4 / STN.scale.x).applyAxisAngle(V3(0, 0, 1), -STN.rotation.z); p.position.add(push); } }
  lookF(V3(kp.x, kp.y, 1.35).add(f.clone().multiplyScalar(2.6)).add(leftOf(ky).multiplyScalar(.9)), V3(kp.x, kp.y, 1.2).add(f.clone().multiplyScalar(.5)), 31);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.35); const out = ss((u - 1.42) / .2); whipSide(out, -1); } };
};
// ---------------------------------------------------------------- s017 (42.54-44.04) "We use that.": his finger enters the black sphere; the rings warp round the fingertip
SH.c08_s017 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .35 });
  holoAtTable(.62, .0); STN.rotation.set(.25, 0, .6); STN.corr(1, .35);
  const tThat = wt('that', 42.54) - 42.54, c0 = stnW(V3()), kp = V3(c0.x - .55, c0.y - .62, 0), ky = yawTo(kp, c0);
  const reach = ss((u - .15) / (tThat - .05));
  const tip = c0.clone().add(V3(-.16, -.18, .02).multiplyScalar(1 - reach));
  use(K, kp.x, kp.y, ky, [[0, standP({ hz: .9, lean: .1, hp: .15, wR: wtgt(K, tip.clone().add(V3(-.04, -.04, -.01))), cR: .55, LH: [.05, .23, .71] })]]);
  KEYS.K = [[0, standP({ hz: .9, lean: .12, hp: .2, wR: wtgt(K, tip.clone().add(V3(-.04, -.04, -.01))), cR: .55, LH: [.05, .23, .71] })]];
  K.face = KF.sample(T);
  const warp = ss((u - tThat + .15) / .25); STN.cont(0, T, 3 * warp); SPH.scale.setScalar(1 + .15 * warp * Math.sin(T * 14));
  lookF(c0.clone().add(V3(.36, -.5, .16 - .05 * u)).lerp(c0, .25 * ss(u / 1.5)), c0.clone().add(V3(-.04, -.05, 0)), 38);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.5);
      if (warp > 0) { const c = proj(K.W.wrR.clone().lerp(c0, .7)); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.6 * PX; g.shadowColor = 'rgba(200,250,255,.9)'; g.shadowBlur = 10 * PX;
        for (let k = 0; k < 4; k++) { const R = (40 + k * 34) * PX * (1 + .1 * Math.sin(T * 9 + k)); g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, pinch = 1 - .45 * warp * Math.exp(-((a - 2.4) ** 2) * 2); g.lineTo(c[0] + Math.cos(a) * R * pinch, c[1] + Math.sin(a) * R * .55 * pinch); } g.stroke(); } g.restore(); }
      const out = ss((u - 1.3) / .2); if (out > 0) { g.save(); g.fillStyle = `rgba(0,0,0,${out})`; const c = proj(c0); g.beginPath(); g.arc(c[0], c[1], w * .9 * out, 0, 7); g.fill(); g.restore(); } } };
};
// ---------------------------------------------------------------- s018 (44.04-45.92) Kael's scarred eye fills the frame; it narrows; a slow grin; the sphere in his eye
SH.c08_s018 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .45 });
  holoAtTable(.62, .0); STN.rotation.set(.25, 0, .6);
  const tSing = wt('singularity', 44.04) - 44.04;
  seatAt(KA, 'kael', null, [[0, kaelSit({ lean: .35, hp: .2, LH: [.28, .14, .62], RH: [.28, -.14, .62], cL: .8, cR: .8 })]]);
  KA.face = u > tSing ? 'normal, frown, smirk' : 'normal, frown, grim'; kaLive(T, { blink: .25 + .35 * ss((u - .2) / .6), gaze: [.15, -.1] });
  const hc = () => KA.W ? KA.W.hc : V3(SEAT.kael.x, SEAT.kael.y, 1.8);
  const ky = seatYaw('kael'), f = fwdOf(ky);
  return { set: 'junk', collision: {},
    post: () => { const e = hc().clone().add(V3(0, 0, -.1 * KA.scale)); const out = ei((u - 1.62) / .26); const fh = KA.W.hc.clone().sub(KA.W.neck).setZ(0); const fd = fh.length() > .01 ? fh.normalize() : f; const dir = fwdOf(Math.atan2(fd.y, fd.x));
      lookF(e.clone().add(dir.clone().multiplyScalar(.58 + 3.0 * out)).add(leftOf(ky).multiplyScalar(-.1)).add(V3(0, 0, .0 + 1.2 * out)), e.lerp(JC.holo0, out * .6), 42 - 12 * out); },
    after: () => { holoGlow(.3); if (u < 1.6) { const c = proj(KA.W.hc.clone().add(fwdOf(ky).multiplyScalar(R_HEAD * KA.scale * .95)).add(leftOf(ky).multiplyScalar(.07 * KA.scale)).add(V3(0, 0, -.08 * KA.scale))); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(160,240,255,.55)'; g.lineWidth = 2 * PX; g.beginPath(); g.ellipse(c[0], c[1], 7 * PX, 3 * PX, 0, 0, 7); g.stroke(); g.restore(); g.fillStyle = 'rgba(0,0,0,.9)'; g.beginPath(); g.arc(c[0], c[1], 2.5 * PX, 0, 7); g.fill(); }
      const out = ss((u - 1.62) / .26); speedLines(out, w / 2, h / 2, 18); } };
};
// ---------------------------------------------------------------- s019 (45.92-50.48) the hologram as a stage: Nox's ship in one hand, a red patrol ship in the other; "20 G" / "2 G"; he squeezes, the patrol ship crumples
SH.c08_s019 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .8 });
  holoAtTable(.3, -.55); STN.rotation.set(.2, 0, .3); STN.corr(1, .3); patrolSet(T, { red: () => 1 });
  const tWere = wt('werent', 45.92) - 45.92, kp = V3(.2, 3.15, 0), ky = -Math.PI / 2;
  const hl = V3(-.16, 2.62, 1.46), hr = V3(.56, 2.62, 1.46), sq = ss((u - tWere) / .2);
  use(K, kp.x, kp.y, ky, [[0, standP({ hz: .9, lean: .08, hp: .12, wL: wtgt(K, hl), wR: wtgt(K, hr), cL: .55, cR: .5 })], [tWere - .05, standP({ hz: .9, lean: .08, hp: .12, wL: wtgt(K, hl), wR: wtgt(K, hr), cL: .55, cR: .5 })], [tWere + .12, standP({ hz: .9, lean: .08, hp: .12, wL: wtgt(K, hl), wR: wtgt(K, hr.clone().add(V3(0, 0, -.02))), cL: .55, cR: 1 }), 'snap']]);
  K.face = KF.sample(T);
  seatAt(KA, 'kael', null, lifeKeys(t => kaelSit({ lean: .32 + .03 * t, hp: .15, LH: [.28, .14, .62], RH: [.28, -.14, .62], cL: .8, cR: .8 }), 3)); KA.face = 'normal, level, smirk'; kaLive(T);
  seatAt(LY, 'lyra', null, lifeKeys(t => lyraSit({ lean: .28 + .03 * t, RH: [.32, -.15, .65], LH: [.3, .2, .6] }), 5)); LY.face = 'normal, raised, dash'; lyLive(T);
  const snap = eo(u / .25);
  lookF(lv(V3(.25, 1.6, 1.6), V3(.2, -.25, 1.75), snap), V3(.2, 2.5, 1.25), 31);
  return { set: 'junk', collision: {},
    post: () => { HSHIP_TOY.visible = true; HSHIP_TOY.scale.setScalar(.03); HSHIP_TOY.position.copy(K.W.wrL).add(V3(0, -.06, .02)); HSHIP_TOY.rotation.set(0, 0, Math.PI);
      PTOY.root.visible = true; PTOY.root.scale.setScalar(.028 * (1 - .2 * sq)); PTOY.root.position.copy(K.W.wrR).add(V3(0, -.06, .03)); PTOY.root.rotation.set(0, 0, 0); PTOY.update(T, { fold: sq, freeze: 0, engine: .3 }); },
    after: () => { holoGlow(.4);
      const a = ss((u - .6) / .4); const cl = proj(V3(hl.x, hl.y - .1, TOP + .01)), cr = proj(V3(hr.x, hr.y - .1, TOP + .01)); chalk('20 G', cl[0] / w, cl[1] / h, 64, a, -.04, a); chalk('2 G', cr[0] / w, cr[1] / h, 64, a, .04, a);
      const q = u - tWere; if (q > 0 && q < .2) { const c = proj(PTOY.root.position); hitSpark(c[0], c[1], q, .7, 19); }
      whipVert(ss((u - 4.3) / .26), 1); } };
};
// ---------------------------------------------------------------- s020 (50.48-57.72) close on the hologram: he pulls the containment rings apart; the wave of bent light rolls out; every red ship it touches freezes; Nox's ship slides through
SH.c08_s020 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .3 });
  holoAtTable(.9, -.1); STN.rotation.set(.18, 0, .4); STN.corr(1, .3);
  const c0 = stnW(V3()), tCrack = .2, tTen = wt('ten', 50.48) - 50.48, tSpike = wt('spikes', 50.48) - 50.48 - .1, tStuck = wt('stuck', 50.48) - 50.48;
  const open = eo((u - tCrack) / 1.1) * (1 - ss((u - 6.9) / .3));
  STN.cont(open, T);
  const wr = clamp((u - tSpike) / 2.4, 0, 1), wR = .25 + 1.45 * eo(wr);
  WAVE.at(wR, wr > 0 && wr < 1 ? 1 - wr * .5 : 0);
  const fz = i => ss((wR - PATROL[i].userData.rr) / .06);
  patrolSet(T, { red: () => 1, freeze: fz, fz0: 0 });
  // Nox's ship slides through the frozen ring (station space), along a chord
  HSHIP_TOY.visible = u > tSpike + .6; { const q = clamp((u - tSpike - .6) / 3.2, 0, 1), a = -1.1 + 2.0 * q; const p = V3(Math.cos(a) * 1.35, Math.sin(a) * 1.35, .05); HSHIP_TOY.position.copy(stnW(p)); HSHIP_TOY.scale.setScalar(.02); HSHIP_TOY.rotation.set(0, 0, a + Math.PI / 2 + Math.PI); }
  // his hands on the rings: the middle ring's grips at +-x, drawn apart
  const kp = c0.clone().add(V3(0, -.95, 0)).setZ(0), ky = Math.PI / 2;
  const g1 = stnW(V3(-.24 * (1 + 1.4 * open), 0, 0)), g2 = stnW(V3(.24 * (1 + 1.4 * open), 0, 0));
  use(K, kp.x, kp.y, ky, [[0, standP({ hz: .9, lean: .1, hp: .15, wL: wtgt(K, g1.clone().add(V3(0, -.03, 0))), wR: wtgt(K, g2.clone().add(V3(0, -.03, 0))), cL: .8, cR: .8 })]]);
  K.face = KF.sample(T);
  const push = ss(u / 7.0);
  lookF(c0.clone().add(V3(1.55 - .35 * push, -1.15 + .25 * push, .42)), c0.clone().add(V3(-.25, -.15, -.05)), 31 + 5 * push);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.55);
      const ch = ss((u - tTen + .1) / .4); if (ch > 0) { const c = proj(V3(c0.x + .45, c0.y - .45, TOP + .01)); chalk('10 SEC', c[0] / w, c[1] / h, 70, ch, -.03, ch); }
      // the ghost blueprint of the wave: a dashed ring that leads the shell
      if (wr > 0 && wr < 1) { const c = proj(c0), R = Math.abs(proj(stnW(V3(wR * 1.08, 0, 0)))[0] - c[0]); g.save(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2 * PX; g.setLineDash([12 * PX, 10 * PX]); g.beginPath(); g.ellipse(c[0], c[1], R, R * .5, 0, 0, 7); g.stroke(); g.restore(); }
      // a frozen ship flashes white for a frame as the wave takes it
      PATROL.forEach((p, i) => { const k = fz(i); if (k > .02 && k < .4) { const c = proj(p.getWorldPosition(V3())); g.save(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(c[0], c[1], 10 * PX, 0, 7); g.fill(); g.restore(); } });
      // out: the wave hits the lens (particle wipe of bent light)
      const pw = ss((u - 6.85) / .38); if (pw > 0) { const r = rng(9); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, d = (r() * .3 + pw) * w * .7, s = (20 + 80 * r()) * PX * pw; g.strokeStyle = `rgba(220,250,255,${.8 * pw})`; g.lineWidth = 3 * PX; g.beginPath(); g.arc(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d * .6, s, a, a + 1.2); g.stroke(); } g.restore(); flashW(pw * pw * .7, '230,250,255'); } } };
};
// ---------------------------------------------------------------- s021 (57.72-61.8) the rings snap shut; the red ships stay frozen like flies in honey; he leans on the table: "We let the station hold them for us."
SH.c08_s021 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .6 });
  holoAtTable(.75, .0); STN.rotation.set(.12, 0, .4); STN.corr(1, .3); STN.cont(1 - eo(u / .18), T);
  patrolSet(T, { red: () => 1, freeze: () => 1, streak: () => 1 });
  const kp = V3(.2, 1.12, 0), ky = -Math.PI / 2, edge = V3(.2, 1.52, TOP + .005);
  use(K, kp.x, kp.y, ky, [[0, standP({ hz: .9, LH: [.05, .23, .71], RH: [.05, -.23, .71] })], [.45, standP({ hz: .86, lean: -.12, hp: .05, wL: wtgt(K, edge.clone().add(V3(.3, 0, .02))), wR: wtgt(K, edge.clone().add(V3(-.3, 0, .02))), cL: .3, cR: .3 }), 'io'], [3.9, standP({ hz: .86, lean: -.14, hp: .02, hyw: .1, wL: wtgt(K, edge.clone().add(V3(.3, 0, .02))), wR: wtgt(K, edge.clone().add(V3(-.3, 0, .02))), cL: .3, cR: .3 }), 'io']]);
  K.face = KF.sample(T);
  const push = ss((u - 3.75) / .33);
  lookF(V3(.55, -1.1 + 1.6 * push, 1.45 + .1 * push), V3(.2, 1.4 + 1.2 * push, 1.35 + .15 * push), 32 + 6 * push);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.4); if (u < .2) { const c = proj(stnW(V3())); hitSpark(c[0], c[1], u, .8, 21); } flashW(push * push * .5, '200,240,255'); } };
};
// ---------------------------------------------------------------- s022 (61.8-64.76) through the scratched porthole: the real sphere bends the dying red star's light; a patrol ship drifts past; an outline door over the sphere
SH.c08_s022 = (T, u) => {
  JC.light(T, { holo: 0, lamp: .4 }); portPaint(T, -.1 + .5 * u / 2.96);
  const P0 = JC.port.getWorldPosition(V3()), tKept = wt('inside', 61.8) - 61.8;
  const push = ss(u / 2.96);
  lookF(P0.clone().add(V3(2.6 - 1.2 * push, .55 - .2 * push, -.15)), P0.clone().add(V3(0, .05, -.05)), 31 + 5 * push);
  return { set: 'junk', collision: {},
    after: () => { const c = proj(P0.clone().add(V3(.01, 0, .02))), R = Math.abs(proj(P0.clone().add(V3(0, 0, .12)))[1] - c[1]); outlineDoor(c, R, 0, ss((u - tKept + .3) / .4) * .9);
      const out = ss((u - 2.6) / .3); if (out > 0) outlineDoor(c, R, out, 1); } };
};
// ---------------------------------------------------------------- s023 (64.76-66.72) close: his palm flat on the porthole; the glass creaks; the outline door wide open
SH.c08_s023 = (T, u) => {
  JC.light(T, { holo: 0, lamp: .4 }); portPaint(T, .45 + .3 * u / 1.96);
  const P0 = JC.port.getWorldPosition(V3()), kp = V3(P0.x + .6, P0.y + .3, 0), palm = P0.clone().add(V3(.06, .1, -.1));
  use(K, kp.x, kp.y, Math.PI, [[0, standP({ hz: .9, LH: [.05, .23, .71], RH: [.05, -.23, .71] })], [.35, standP({ hz: .9, lean: .05, wR: wtgt(K, palm.clone().add(V3(.05, 0, 0))), cR: .1, wfR: .8, LH: [.05, .23, .71] }), 'io'], [.55, standP({ hz: .9, lean: .08, wR: wtgt(K, palm), cR: 0, wfR: 1, LH: [.05, .23, .71] }), 'io']]);
  K.face = KF.sample(T);
  lookF(P0.clone().add(V3(.95, -.55, .05)), P0.clone().add(V3(.08, .04, -.04)), 36);
  return { set: 'junk', collision: { allowCollisionPairs: [['K.handR', 'port']] },
    after: () => { const c = proj(P0.clone().add(V3(.01, 0, .02))), R = Math.abs(proj(P0.clone().add(V3(0, 0, .12)))[1] - c[1]); outlineDoor(c, R, 1, 1);
      if (u > .6 && u < 1.2) { const cp = proj(palm); g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2 * PX; const r = rng(3); for (let i = 0; i < 6; i++) { const a = r() * 7; g.beginPath(); g.moveTo(cp[0], cp[1]); g.lineTo(cp[0] + Math.cos(a) * (40 + 30 * r()) * PX * (u - .6) * 2, cp[1] + Math.sin(a) * (40 + 30 * r()) * PX * (u - .6) * 2); g.stroke(); } g.restore(); }
      const lw = ss((u - 1.62) / .3); if (lw > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const x = w * (-.2 + 1.4 * lw), gr = g.createLinearGradient(x - w * .2, 0, x + w * .2, 0); gr.addColorStop(0, 'rgba(255,200,120,0)'); gr.addColorStop(.5, 'rgba(255,240,200,.95)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
