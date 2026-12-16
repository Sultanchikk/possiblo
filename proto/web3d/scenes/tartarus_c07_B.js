// tartarus c07 block B (included by scenes/tartarus_c07.js): the Warden's control room, s007, s008, s012.
// Marks (sets/warden_control.js): the Warden at (0, 2.15) facing +Y toward the monitor wall; the console front edge at (0, 2.98, .96);
// the stamp desk at (4.4, 2.0); the Warden stands at (3.55, 1.45) facing the desk (+X+Y) for the stamp.
const WDP = V3(0, 2.15, 0), WDY = Math.PI / 2;
const wSlit = (T, who = 'warden') => clamp(.55 + .9 * AS.rms(who, T), 0, 1.4);
// ---------------------------------------------------------------- s007 (14.49-17.33) slow push in from behind; the monitors show 417; the fist crumples the console on "Level Nine"
SH.c07_s007 = (T, u) => {
  const tCr = wt('nine', 16.2) - .05;
  WC.light(T); WC.feed(T); WC.crush(T < tCr ? 0 : eo((T - tCr) / .08));
  const edge = loc(WD, V3(.25, 3.0, 1.08));
  const base = { hz: .9, lean: .12, hp: .1, LH: [.22, .32, .75], RH: [.22, -.32, .75], cL: 1, cR: 1, LF: [.12, .2], RF: [-.08, -.2], idle: 1 };
  use(WD, WDP.x, WDP.y, WDY, [[0, tkAt(0, base)], [tCr - .45, tkAt(0, { ...base, wR: [edge.x + .05, edge.y - .1, edge.z + .3, 1], lean: .2 })], [tCr - .12, tkAt(0, { ...base, wR: [edge.x, edge.y - .1, edge.z + .32, 1], lean: .22, twist: .1 })], [tCr, tkAt(0, { ...base, wR: [edge.x, edge.y, edge.z - .02, 1], lean: .3, twist: -.05 }), 'snap'], [17.33, tkAt(0, { ...base, wR: [edge.x, edge.y, edge.z - .04, 1], lean: .3 })]]);
  WD.slit = wSlit(T); WD.steam = T > tCr ? .8 * Math.exp(-(T - tCr) * 2) : 0; WD.freezeAt = hitClock(T, [tCr], .08);
  const q = eio((T - 14.49) / 2.84);
  lookF(V3(-1.9 + .5 * q, -2.4 + 1.8 * q, 2.9 - .2 * q).add(shake(T, decay(T - tCr, .03, 10))), V3(.1, 3.6, 2.3 - .2 * q), 30 + 4 * q);
  return { set: 'warden', speed: 0, post: () => { if (T > tCr) { const e = V3(.25, 2.95, .98); SPK.emit(T - tCr, e, { count: 22, speed: 2.2, dir: V3(0, -1, .5), cone: 1.2, life: .4, floor: .01, seed: 211 }); PUFF.clump(T - tCr, e, { count: 5, r: .2, size: .08, life: .5, seed: 212 }); } },
    after: () => { if (T >= tCr && T < tCr + .07) { const c = proj(V3(.25, 2.95, 1.0)); impactFrame(c[0], c[1], true, 21); }
      const vg = ss((T - 16.9) / .43); if (vg > 0) vignette(.4 + .5 * vg); } };
};
// ---------------------------------------------------------------- s008 (17.33-19.77) top-down insert: the stamp slams (impact frame), lifts: "417 → LEVEL 9" + the Helix mark; the tube sucks the slip away; whip pan down the tube
const stampT = texCanvas(512, 360, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.save(); c.translate(256, 200); c.rotate(-.06); c.strokeStyle = 'rgba(180,20,30,.92)'; c.fillStyle = 'rgba(180,20,30,.92)'; c.lineWidth = 9; c.strokeRect(-215, -70, 430, 140); c.font = '900 76px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('417 → LEVEL 9', 0, 4);
  c.restore(); const r = rng(81); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 4, 1 + r() * 3); }
  c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(180,20,30,.85)'; c.lineWidth = 5; c.beginPath(); c.ellipse(440, 300, 44, 15, -.3, 0, 7); c.stroke(); c.beginPath(); c.arc(440, 300, 22, 0, 7); c.stroke(); });
const STAMPMARK = new THREE.Mesh(new THREE.PlaneGeometry(.42, .3), new THREE.MeshBasicMaterial({ map: stampT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); STAMPMARK.visible = false; scene.add(STAMPMARK);
SH.c07_s008 = (T, u) => {
  const tHit = 17.43, tUp = 17.62, tSuck = wt('made', 18.9) - .05;
  WC.light(T, { desk: 4.5, green: 3.5 }); WC.feed(T); WC.crush(1);
  const sp = V3(4.4, 1.95, 1.05), wp = V3(3.65, 1.3, 0), wy = yawTo(wp, sp);
  const above = loc(WD, sp.clone().add(V3(0, 0, .42))), on = loc(WD, sp.clone().add(V3(0, 0, .2))), lift = loc(WD, sp.clone().add(V3(-.05, -.05, .55)));
  const base = { hz: .9, lean: .35, hp: .3, LH: [.2, .32, .75], cL: 1, cR: 1, LF: [.15, .2], RF: [-.08, -.2] };
  use(WD, wp.x, wp.y, wy, [[0, tkAt(0, { ...base, wR: [above.x, above.y, above.z + .15, 1] })], [tHit - .1, tkAt(0, { ...base, wR: [above.x, above.y, above.z + .2, 1] })], [tHit, tkAt(0, { ...base, wR: [on.x, on.y, on.z, 1], lean: .4 }), 'snap'], [tUp, tkAt(0, { ...base, wR: [on.x, on.y, on.z + .01, 1], lean: .4 })], [tUp + .2, tkAt(0, { ...base, wR: [lift.x, lift.y, lift.z, 1] }), 'out'], [19.8, tkAt(0, { ...base, wR: [lift.x, lift.y, lift.z + .05, 1] })]]);
  WD.slit = wSlit(T); WD.motion = false;   // the hit lands on its frame
  WD.freezeAt = hitClock(T, [tHit], .07);
  const whip = (T - 19.5) / .27;
  const cam = sp.clone().add(V3(.62, -.42, .62)), tgt = sp.clone().add(V3(-.08, .04, .08));
  if (whip > 0) { const q = eio(whip); lookF(cam.clone().lerp(WC.tubeMouth.clone().add(V3(0, 0, .5)), q), tgt.clone().lerp(WC.tubeMouth.clone().add(V3(.001, .02, -2)), q), 34); } else lookF(cam.add(shake(T, decay(T - tHit, .02, 12))), tgt, 34);
  return { set: 'warden', speed: 0, post: () => {
    WC.stamp.visible = true; WC.stamp.position.copy(WD.W.wrR).add(V3(0, 0, -.2)); WC.stamp.position.z = Math.max(1.05, WC.stamp.position.z); WC.stamp.rotation.set(0, 0, wy);
    const q = clamp((T - tSuck) / .22, 0, 1); WC.slip.visible = q < 1; STAMPMARK.visible = T > tHit && q < 1;
    const pos = sp.clone().lerp(WC.tubeMouth.clone().add(V3(0, 0, .35)), ei(q)); WC.slip.position.copy(pos).setZ(1.052 + .5 * ei(q)); WC.slip.rotation.set(-1.2 * q, 0, .08 + 2.5 * q); WC.slip.scale.setScalar(1 - .6 * q);
    STAMPMARK.position.copy(WC.slip.position).add(V3(0, 0, .002)); STAMPMARK.rotation.copy(WC.slip.rotation); STAMPMARK.scale.copy(WC.slip.scale);
    if (T > tUp) PUFF.clump(T - tUp, sp.clone().add(V3(0, 0, .06)), { count: 4, r: .08, size: .04, life: .9, seed: 221 }); },
    after: () => { if (T >= tHit && T < tHit + .07) { const c = proj(sp); impactFrame(c[0], c[1], true, 22); }
      if (whip > 0) whipDown(Math.min(1, whip * 1.4)); } };
};
// ---------------------------------------------------------------- s012 (27.09-28.61) close on the visor: the monitors reflected in it die one by one; the fist smashes them like a drum; the last shatters into the lens
SH.c07_s012 = (T, u) => {
  const hits = [27.18, 27.55, 27.92, 28.28], nDead = 6 + hits.filter(x => T > x).length * 1.5 | 0;
  WC.light(T, { dead: nDead }); WC.feed(T, { dead: nDead, mode: 'chains' });
  const wp = V3(.9, 3.15, 0);
  const base = { hz: .9, lean: .1, hp: -.05, LH: [.22, .32, .75], cL: 1, cR: 1, LF: [.12, .2], RF: [-.08, -.2] };
  const keys = [[0, tkAt(0, { ...base, RH: [.25, -.45, 1.2] })]];
  for (const h of hits) { const tgw = loc(WD, WC.screenPos(Math.round((h - 27) * 5) % 12)); keys.push([h - .16, tkAt(0, { ...base, twist: .35, RH: [-.05, -.55, 1.25] })], [h, tkAt(0, { ...base, twist: -.25, wR: [tgw.x, tgw.y - .05, tgw.z, 1] }), 'snap'], [h + .12, tkAt(0, { ...base, twist: -.15, RH: [.35, -.5, 1.2] }), 'out']); }
  use(WD, wp.x, wp.y, WDY, keys); WD.slit = .7 + .5 * Math.sin(T * 6); WD.freezeAt = hitClock(T, hits, .05);
  let hc = wp.clone().add(V3(0, 0, 3.12)), cp = hc.clone().add(V3(-.55, .95, -.12));
  return { set: 'warden', speed: 0, post: () => { hc = WD.W.hc.clone(); cp = hc.clone().add(V3(-.45, 1.05, -.05)); lookF(cp.clone().add(shake(T, hits.reduce((s, h) => s + decay(T - h, .012, 16), 0))), hc.clone().add(V3(0, .1, -.32)), 40);
    for (const h of hits) if (T > h) GLS.emit(T - h, WC.screenPos(Math.round((h - 27) * 5) % 12).add(V3(0, -.1, 0)), { count: 14, speed: 2.4, seed: Math.round(h * 100) });
    const tL = 28.33; if (T > tL) GLS.emit(T - tL, cp.clone().add(V3(.15, -.45, 0)), { count: 40, speed: 2.6, seed: 231 }); },
    after: () => {
      // the curved visor reflection: twelve green tiles, the dead ones black, bent over the slit
      const c = proj(WD.o.slit.getWorldPosition(V3())); g.save(); g.translate(c[0], c[1]); g.globalCompositeOperation = 'screen';
      for (let i = 0; i < 12; i++) { if (i < nDead) continue; const col = i % 4, row = i / 4 | 0, x = (col - 1.5) * 52 * PX, y = (row - 1) * 18 * PX, bend = 1 - (x / (130 * PX)) ** 2 * .35; g.fillStyle = `rgba(90,255,140,${.6 * bend})`; g.beginPath(); g.ellipse(x * 2.6, y * 1.6 * bend, 52 * PX * bend, 14 * PX, 0, 0, 7); g.fill(); }
      g.restore();
      for (const h of hits) if (T >= h && T < h + .05) { const s = proj(WD.W.wrR); hitSpark(s[0], s[1], .02, .8, 23 + Math.round(h)); }
      const lw = (T - 28.33) / .25; if (lw > 0) { g.save(); g.globalAlpha = Math.min(1, lw); g.strokeStyle = 'rgba(230,255,240,.9)'; g.lineWidth = 2.5 * PX; const r = rng(41), cx = w * .55, cy = h * .5; for (let i = 0; i < 26; i++) { const a = r() * 7, r0 = r() * 40 * PX, r1 = (120 + r() * 700) * PX * Math.min(1, lw * 1.5); g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a + (r() - .5) * .2) * r1, cy + Math.sin(a) * r1); g.stroke(); } g.globalAlpha = Math.max(0, lw - .5) * 2; g.fillStyle = '#e8fff0'; g.fillRect(0, 0, w, h); g.restore(); } } };
};
