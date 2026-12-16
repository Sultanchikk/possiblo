// tartarus c10 block D (included by scenes/tartarus_c10.js): the end, s054-s065. The offer, the answer, the cuffs, the walk out, the morning.
// Marks: Kirito climbs onto the stage at (0, 8.4, 1.0) and walks to the podium; the Director backs from the podium (0, 10.15) to (0, 12.9);
// the police come up the aisle; the briefcase on the stage at (-1.2, 9.2, 1.0); the street in the morning (c02 street set, winter light).
const CASE = new THREE.Group(); scene.add(CASE); { const b = M(new THREE.BoxGeometry(.5, .35, .1).translate(0, 0, .05), cel417('#2a1a14', '#0a0402', null, .8), .004); CASE.add(b); const lid = M(new THREE.BoxGeometry(.5, .02, .35).translate(0, 0, .175), cel417('#2a1a14', '#0a0402', null, .8), .004); lid.position.y = .17; CASE.add(lid);
  for (let i = 0; i < 9; i++) { const bill = M(new THREE.BoxGeometry(.16, .07, .02), cel417('#8ab070', '#2a4a1a'), .002); bill.position.set(-.15 + (i % 3) * .15, -.1 + ((i / 3) | 0) * .1, .11); CASE.add(bill); } } CASE.visible = false;
const BILLS = Array.from({ length: 30 }, (_, i) => { const m = M(new THREE.PlaneGeometry(.16, .07), cel417('#8ab070', '#2a4a1a'), .002); m.material.side = THREE.DoubleSide; m.visible = false; scene.add(m); return m; });
const BAND = M(new THREE.CylinderGeometry(.05, .047, .062, 20, 1, true).rotateX(Math.PI / 2), cel417('#16171b', '#050507', '#0d0e11', 1), .004); BAND.visible = false; scene.add(BAND);
RESETS.push(() => { CASE.visible = BAND.visible = false; for (const b of BILLS) b.visible = false; SKY.bm && SKY.bm.position.copy(SKY.BOARD) && SKY.bm.rotation.set(Math.PI / 2, 0, 0); });
SKY.root.traverse(m => { if (m.isMesh && m.material && m.material.map === SKY.btex) SKY.bm = m; });
const STAGEZ = 1.0;
// ---------------------------------------------------------------- s054 (139.75-148.23) the hall goes quiet; he walks up; the Director backs away: "Wait. I can give you anything. Money. Technology. A new name. A new life."
SH.c10_s054 = (T, u) => {
  sumLight(T, { house: .35, exposed: .9 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) }); AUD.pose(T, { look: () => V3(0, 10, 2), stand: () => 1 });
  const tUp = 140.3, kq = clamp((T - 141.0) / 6.6, 0, 1);
  if (T < tUp + .45) use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, tkAt(0, { ...kGuard, hz: .9, LH: [.05, .24, .72], RH: [.05, -.24, .72] })], [tUp, tkAt(0, { hz: .72, lean: .4, LH: [.2, .25, .6], RH: [.2, -.25, .6] }), 'in']], KZ + STAGEZ * ss((T - tUp - .1) / .3) + .4 * Math.sin(Math.PI * clamp((T - tUp) / .45, 0, 1)));
  else use(K, 0, 6.1 + 2.2 * 0, Math.PI / 2, walk(141.0, 2.3, 9, .4, .72, { LH: [.05, .24, .72], RH: [.05, -.24, .72] }), STAGEZ);
  K.face = 'serious'; K.motion = T < tUp + .45 ? false : undefined;
  const dy = 10.15 + 2.6 * eio(clamp((T - 140.2) / 7.5, 0, 1));
  use(DIR, 0, dy, -Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: -.1, hp: .05, LH: [.35, .2, 1.1], RH: [.35, -.2, 1.1], cL: .2, cR: .2 })], ...[142.8, 143.94, 145.31, 146.73].map((t2, i) => [t2, tkAt(0, { hz: .9, lean: -.12, hp: .05, LH: [.4, .2, 1.15 + (i % 2) * .1], RH: [.45 - (i % 2) * .1, -.2, 1.2], cL: .2, cR: .2 }), 'io'])], STAGEZ);
  lookF(V3(2.8, 6.2 + 2.4 * kq, 2.6), V3(0, 9.4 + 2.4 * kq, 2.2), 30);
  return { ...SUM, after: () => { const kh = proj(V3(0, 8.4 + 2.4 * kq, 2.3)); g.save(); g.globalAlpha = .35 * ss((T - 141) / .5); g.fillStyle = '#000'; g.beginPath(); g.ellipse(kh[0] + 40 * PX, kh[1] - 120 * PX * (1 + kq), 60 * PX * (1 + kq), 180 * PX * (1 + kq), 0, 0, 7); g.fill(); g.restore();
    const cz = (T - 147.95) / .28; if (cz > 0) { smear(0, 0, 1); g.save(); g.globalAlpha = .5 * cz; g.strokeStyle = '#fff'; g.lineWidth = 2 * PX; const r2 = rng(54); for (let i = 0; i < 40; i++) { const a = r2() * 7; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * .2, h / 2 + Math.sin(a) * w * .2); g.lineTo(w / 2 + Math.cos(a) * w * .7, h / 2 + Math.sin(a) * w * .7); g.stroke(); } g.restore(); } } };
};
const KPOD = V3(0, 11.0, STAGEZ), DIRB = V3(0, 12.75, STAGEZ);
// ---------------------------------------------------------------- s055 (148.23-152.83) close on him: "I had a name. I had a life. You took both." behind him on the screen: his deleted file and 417
SH.c10_s055 = (T, u) => {
  sumLight(T, { house: .3, exposed: .9 });
  SU.screen('feed', T, { draw: (c, W2, H2) => { c.fillStyle = '#0a1020'; c.fillRect(0, 0, W2, H2); const k1 = ss((T - 148.3) / .3), k2 = ss((T - wt('both', 151.8) + .3) / .3); c.globalAlpha = k1; c.fillStyle = '#c8ccd4'; c.fillRect(150, 120, 560, 460); c.fillStyle = '#16244a'; c.fillRect(150, 120, 560, 50); c.fillStyle = '#dfe6f2'; c.font = 'bold 30px sans-serif'; c.fillText('EMPLOYEE 4417 · DELETED', 170, 155); c.fillStyle = '#111'; c.beginPath(); c.arc(300, 330, 80, 0, 7); c.fill();
    c.globalAlpha = k2; c.fillStyle = '#e8ecf2'; c.font = '900 300px sans-serif'; c.fillText('417', 860, 480); c.globalAlpha = 1; } });
  use(K, KPOD.x, KPOD.y, Math.PI / 2, [[0, stand({ hp: -.05 })]], KPOD.z); K.face = KFL(T);
  const kh = KPOD.clone().add(V3(0, 0, 1.62));
  lookF(kh.clone().add(V3(.35, 1.4, -.05)), kh.clone().add(V3(0, 0, -.05)), 36);
  return SUM;
};
// ---------------------------------------------------------------- s056 (152.83-154.63) close on the Director: "Then what do you want?" the tie pin (the logo's planet)
SH.c10_s056 = (T, u) => {
  sumLight(T, { house: .3, exposed: .9 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) });
  use(DIR, DIRB.x, DIRB.y, -Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: -.08, hp: .1, LH: [.2, .2, .9], RH: [.2, -.2, .9] })]], DIRB.z);
  const dh = DIRB.clone().add(V3(0, 0, 1.78));
  lookF(dh.clone().add(V3(.3, -1.3, -.1)), dh.clone().add(V3(0, 0, -.18)), 36);
  return { ...SUM, after: () => { const p = proj(DIR.o.pin.getWorldPosition(V3())); const gl2 = Math.max(0, 1 - Math.abs(T - 153.6) / .25); if (gl2 > 0) { g.save(); g.strokeStyle = `rgba(255,255,255,${gl2})`; g.lineWidth = 3 * PX; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + Math.cos(a) * 40 * PX * gl2, p[1] + Math.sin(a) * 40 * PX * gl2); g.stroke(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s057 (154.63-157.07) push in: he looks into the nearest summit camera: "I want everyone to know what you did." eyes fill the frame on "everyone"
SH.c10_s057 = (T, u) => {
  sumLight(T, { house: .3, exposed: .9 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) });
  use(K, KPOD.x, KPOD.y, -Math.PI / 2, [[0, stand({ hp: .05 })]], KPOD.z); K.face = KFL(T);
  const kh = KPOD.clone().add(V3(0, 0, 1.62)), q = eio((T - 154.63) / 2.2);
  lookF(kh.clone().add(V3(0, -2.4 + 1.9 * q, -.02)), kh.clone().add(V3(0, 0, -.02)), 32 + 10 * q);
  return { ...SUM, after: () => { g.save(); g.fillStyle = '#c81e1e'; g.beginPath(); g.arc(w * .08, h * .1, 10 * PX, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${24 * PX}px "DejaVu Sans", sans-serif`; g.fillText('LIVE', w * .08 + 18 * PX, h * .1 + 9 * PX); g.restore(); brackets(w / 2, h / 2, 200 * PX, .6, '255,255,255', 3 * PX); } };
};
// ---------------------------------------------------------------- s058 (157.07-158.47) wordless: macro, the cuffs close on the Director's wrists (a one-frame ghost of his own cuffs); his hand unclips the bracelet and lays it on the cracked glass
SH.c10_s058 = (T, u) => {
  sumLight(T, { house: .9, exposed: .7 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) });
  const t2 = 157.77;
  if (T < t2) {
    use(DIR, DIRB.x, DIRB.y, -Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .1, hp: .3, LH: [-.1, .08, .85], RH: [-.1, -.08, .85], cL: 1, cR: 1 })]], DIRB.z);
    use(OFF, DIRB.x - .1, DIRB.y + .6, -Math.PI / 2, [[0, stand({ RH: [.45, -.05, .95], LH: [.45, .05, .95], cR: 1, cL: 1, lean: .15 })]], DIRB.z);
    lookF(DIRB.clone().add(V3(.55, 1.0, 1.15)), DIRB.clone().add(V3(-.05, .12, .9)), 38);
  } else {
    use(K, KPOD.x, KPOD.y - .45, Math.PI / 2, [[0, stand({ LH: [.4, .05, .98], RH: [.42, -.08, 1.0], cL: .3, cR: .6 })], [158.2, stand({ LH: [.45, .05, 1.05], RH: [.48, -.02, 1.08], cL: .2, cR: .2, lean: .1 }), 'io']], KPOD.z); K.face = 'serious';
    lookF(SU.podium.position.clone().add(V3(.6, -.55, 1.5)), SU.podium.position.clone().add(V3(0, -.2, 1.12)), 40);
  }
  return { ...SUM, post: () => { if (T > t2) { BAND.visible = true; const q = ss((T - 158.0) / .3); BAND.position.copy(K.W.wrL.clone().lerp(SU.podium.position.clone().add(V3(0, -.05, 1.17)), q)); BAND.rotation.set(0, q * 1.57, 0); } },
    after: () => { if (T < t2) { const c = proj(DIRB.clone().add(V3(-.05, .1, .9))); if (T > 157.3 && T < 157.34) { g.save(); g.strokeStyle = '#fff'; g.lineWidth = 6 * PX; for (const dx of [-40, 40]) { g.beginPath(); g.ellipse(c[0] + dx * PX, c[1], 34 * PX, 20 * PX, 0, 0, 7); g.stroke(); } g.restore(); }
      if (T > 157.3) { g.save(); g.strokeStyle = '#c8ccd4'; g.lineWidth = 9 * PX; for (const dx of [-40, 40]) { g.beginPath(); g.ellipse(c[0] + dx * PX, c[1], 32 * PX, 18 * PX, 0, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(c[0] - 8 * PX, c[1]); g.lineTo(c[0] + 8 * PX, c[1]); g.stroke(); g.restore(); } } } };
};
// ---------------------------------------------------------------- s059 (158.47-159.97) close on his bare left wrist; "You could have killed him." the Director led away behind
SH.c10_s059 = (T, u) => {
  sumLight(T, { house: .9, exposed: .7 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) });
  use(K, KPOD.x, KPOD.y, Math.PI / 2, [[0, stand({ LH: [.3, .1, 1.0], cL: .3 })]], KPOD.z); K.face = 'serious';
  const dx = -1.8 + 3.6 * (u / 1.5); use(DIR, dx, KPOD.y + 1.8, 0, walk(158.3, 0, 4, .5, .45, { LH: [-.1, .08, .85], RH: [-.1, -.08, .85], cL: 1, cR: 1 }), STAGEZ); use(OFF, dx - .7, KPOD.y + 1.9, 0, walk(158.3, 0, 4, .5, .45), STAGEZ);
  const wr = KPOD.clone().add(V3(.3, .1, 1.0));
  lookF(wr.clone().add(V3(.35, -.7, .15)), wr, 40);
  return { ...SUM, after: () => { softFocus(V3(dx, KPOD.y + 1.8, 2.0), 220 * PX, 330 * PX, 6); whipSide((T - 159.73) / .24, -1); } };
};
// ---------------------------------------------------------------- s060 (159.97-161.47) the open briefcase of money on the floor; the bills scatter in his wake
SH.c10_s060 = (T, u) => {
  sumLight(T, { house: .4, exposed: .7 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 130) });
  const cp = V3(-1.2, 9.2, STAGEZ); use(K, -2.6 + 2.4 * (u / 1.5), 9.6, 0, walk(159.9, 0, 4, .55, .4), STAGEZ); K.face = 'serious';
  lookF(cp.clone().add(V3(.4, -1.1, .55)), cp.clone().add(V3(-.1, .2, .1)), 34);
  return { ...SUM, post: () => { CASE.visible = true; CASE.position.copy(cp); CASE.rotation.z = .3; BILLS.forEach((b, i) => { const q = clamp((T - 160.6 - i * .02) / .9, 0, 1); if (q <= 0) return; b.visible = true; const r2 = rng(i + 3); b.position.copy(cp).add(V3((r2() - .2) * 1.6 * q, (r2() - .5) * 1.2 * q, .12 + .8 * Math.sin(Math.PI * q) * r2())); b.rotation.set(q * 6 * r2(), q * 4, r2() * 6); }); } };
};
// ---------------------------------------------------------------- s061 (161.47-163.00) wide: the empty stage; the spotlights swing to him as if offering the podium; his white ghost at the podium in the Director's pose fades
SH.c10_s061 = (T, u) => {
  sumLight(T, { house: .3, exposed: .5, key: 260 }); SU.screen('logo', T); SU.key.target.position.set(0, 9.6 - 1.2 * ss(u / 1.2), 1.8);
  use(K, 1.6, 9.0, Math.PI, [[0, stand()]], STAGEZ); K.face = 'serious';
  lookF(V3(0, -3, 5.2), V3(0, 10, 2.6), 30);
  return { ...SUM, after: () => { const a = ss((T - wt('powerful', 162.2)) / .2) * (1 - ss((T - 162.6) / .3)); if (a > 0) { const p = proj(V3(0, 10.15, 1.0)); ghostHuman(p[0], p[1], 120 * PX, a); } const op = (T - 162.75) / .25; if (op > 0) flashW(op, '255,248,232'); } };
};
// ---------------------------------------------------------------- s062 (163.00-166.60) sun flare as he walks out of the doors into the morning
SH.c10_s062 = (T, u) => {
  const r = ST.root.userData; if (r.hemi) r.hemi.intensity = 1.7; if (r.key) r.key.intensity = 1.5;
  use(K, -9, 5.0, 0, walk(162.9, 0, 7, .62, .48, { LH: [.05, .2, .72], RH: [.05, -.2, .72] }), .15); K.face = KFL(T);
  const kx = -9 + clamp((T - 162.9) / .48, 0, 7) * .62;
  lookF(V3(kx + 4.5, 1.5, 1.4), V3(kx, 5, 1.5), 30);
  return { set: 'st', bg: '#c8d4e8', fog: new THREE.FogExp2('#c8d4e8', .012), base: '#fff4e4', shade: [.56, .56, .7], after: () => { const op = 1 - ss(u / .35); if (op > 0) flashW(op, '255,248,232'); g.save(); g.globalCompositeOperation = 'screen'; const c = [w * .2, h * .2], gr = g.createRadialGradient(...c, 0, ...c, w * .5); gr.addColorStop(0, 'rgba(255,230,180,.75)'); gr.addColorStop(1, 'rgba(255,230,180,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore();
    const rr = (T - 166.35) / .25; if (rr > 0) { g.save(); g.fillStyle = '#5a5e66'; g.fillRect(0, 0, w, h * Math.min(1, rr)); g.strokeStyle = '#3a3e46'; g.lineWidth = 6 * PX; for (let y = 0; y < h * Math.min(1, rr); y += 30 * PX) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s063 (166.60-168.48) montage: the warehouse doors open on medicine handed out; the pharmacy price tag flips 6.49 -> 0.99
SH.c10_s063 = (T, u) => {
  lookF(V3(0, -10, 2), V3(0, 0, 2), 30);
  return { set: 'none', bg: '#e8e4dc', fog: null, after: () => { g.save(); if (u < .9) { g.fillStyle = '#d8d0c0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const x = w * (.1 + i * .14); g.fillStyle = '#b89a6a'; g.fillRect(x, h * .55, w * .11, h * .2); g.fillStyle = '#c81e1e'; g.fillRect(x + w * .045, h * .6, w * .02, h * .08); g.fillRect(x + w * .03, h * .625, w * .05, h * .03); }
      for (let i = 0; i < 5; i++) { const x = w * (.15 + i * .17); g.fillStyle = '#211d24'; g.beginPath(); g.arc(x, h * .32, 30 * PX, 0, 7); g.fill(); g.fillRect(x - 32 * PX, h * .36, 64 * PX, 120 * PX); } }
    else { g.fillStyle = '#eef6f2'; g.fillRect(0, 0, w, h); const k = ss((u - 1.1) / .3); g.translate(w / 2, h / 2); g.scale(1, Math.abs(Math.cos(Math.PI * k))); g.fillStyle = '#f4f0e0'; g.fillRect(-220 * PX, -110 * PX, 440 * PX, 220 * PX); g.fillStyle = '#16161a'; g.font = `900 ${120 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k < .5 ? '6.49' : '0.99', 0, 0); }
    g.restore(); } };
};
// ---------------------------------------------------------------- s064 (168.48-173.03) two cuts: a family with a photo "for the first time in decades"; executives "answer questions" on a news screen
SH.c10_s064 = (T, u) => {
  const cut = 170.7;
  lookF(V3(0, -10, 2), V3(0, 0, 2), 30);
  return { set: 'none', bg: '#e8e4dc', fog: null, after: () => { g.save(); if (T < cut) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4dcb0'); gr.addColorStop(1, '#d8b080'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (const [x, s] of [[.35, 1], [.5, .7], [.62, 1.05]]) { g.fillStyle = '#211d24'; g.beginPath(); g.arc(w * x, h * (.42 + (1 - s) * .2), 46 * PX * s, 0, 7); g.fill(); g.fillRect(w * x - 50 * PX * s, h * (.5 + (1 - s) * .2), 100 * PX * s, 260 * PX * s); }
      g.fillStyle = '#f0ece0'; g.fillRect(w * .43, h * .6, 110 * PX, 130 * PX); g.fillStyle = '#5a6a7a'; g.fillRect(w * .43 + 8 * PX, h * .6 + 8 * PX, 94 * PX, 90 * PX); g.fillStyle = '#222'; g.beginPath(); g.arc(w * .43 + 55 * PX, h * .6 + 40 * PX, 16 * PX, 0, 7); g.fill(); }
    else { g.fillStyle = '#0b1730'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b2c58'; g.fillRect(w * .1, h * .15, w * .8, h * .55); for (let i = 0; i < 4; i++) { const x = w * (.22 + i * .19); g.fillStyle = '#211d24'; g.beginPath(); g.arc(x, h * .36, 34 * PX, 0, 7); g.fill(); g.fillStyle = '#3a3d47'; g.fillRect(x - 46 * PX, h * .42, 92 * PX, 160 * PX); g.fillStyle = '#7a7a82'; g.fillRect(x - 60 * PX, h * .58, 120 * PX, 24 * PX); }
      for (let i = 0; i < 8; i++) { g.fillStyle = '#e8ecf2'; g.fillRect(w * (.08 + i * .11), h * .74, 26 * PX, 60 * PX); } lowerThird('HELIX EXECUTIVES FACE INQUIRY', 1); }
    g.restore(); if (T > 172.8) whipDown((T - 172.8) / .23, -1); } };
};
// ---------------------------------------------------------------- s065 (173.03-175.91) the billboard comes down panel by panel; the logo last, swinging on its cables, then falling (slow motion); autumn leaves through the empty frame
SH.c10_s065 = (T, u) => {
  SKY.light(T); SKY.rain.visible = false; directorBoard();
  const q = clamp((u - .6) / 1.8, 0, 1); if (SKY.bm) { SKY.bm.position.copy(SKY.BOARD).add(V3(0, -1.2 * q, -14 * q * q)); SKY.bm.rotation.set(Math.PI / 2 - .5 * q, .2 * Math.sin(u * 3) * (1 - q), 0); }
  lookF(V3(-3, -4, 16), V3(4, 14, 19), 30);
  return { set: 'sky', bg: '#7a90b4', fog: null, base: '#fff4e4', shade: [.56, .56, .7], after: () => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,214,170,.35)'; g.fillRect(0, 0, w, h); g.restore(); const r2 = rng(65); for (let i = 0; i < 26; i++) { const x = (r2() * w + T * 120 * PX * (1 + r2())) % w, y = (r2() * h + T * 70 * PX) % h; g.save(); g.translate(x, y); g.rotate(T * 2 + i); g.fillStyle = ['#c8642a', '#e0a040', '#a84a20'][i % 3]; g.beginPath(); g.ellipse(0, 0, 12 * PX, 6 * PX, 0, 0, 7); g.fill(); g.restore(); }
    tkChalk(g, 'HELIX DYNAMICS', w * .5, h * .86, 70 * PX, 1 - ss((u - 1.6) / .5), -.03, 1); } };
};
