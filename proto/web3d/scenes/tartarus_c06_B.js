// tartarus c06 block B (included by scenes/tartarus_c06.js): s006-s015, the archive opens.
// Standing marks round the projection (the crew left the crates): Kirito (0, 1.45) facing the projection centre PC; Kael (-.6, 1.0),
// Lyra (.8, 1.05), Nox (.25, .8) behind his shoulders. The photo ring: centre RC (.1, 1.6), radius 2.1 (scenes/tartarus_c06_holo.js).
const PC = V3(.45, 2.35, 1.4), RC = V3(.1, 1.6, 0), TERM = V3(1.8, 3.0, 1.0);
const KST = V3(0, 1.45, 0), KAST = V3(-.6, 1.0, 0), LYST = V3(.8, 1.05, 0), NXST = V3(.28, .78, 0);
function crewStand(T, o = {}) {
  use(K, KST.x, KST.y, yawTo(KST, PC), o.K || [[0, standP({ LH: [.06, .23, .72] })]]); K.face = KF.sample(T);
  use(KA, KAST.x, KAST.y, yawTo(KAST, PC), o.KA || lifeKeys(t => standP({ hz: .9, lean: .08 + .03 * t, hp: .15 - .05 * t, LF: [.05, .13], RF: [-.1, -.1], RH: [.03, -.25, .68 + .03 * t], LH: [.04, .25, .68], hyw: -.1 * t }), 3)); KA.face = o.kaFace || 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 2), gaze: [.2, -.1] };
  use(LY, LYST.x, LYST.y, yawTo(LYST, PC), o.LY || lifeKeys(t => standP({ LH: [.12, .1, .95 + .05 * t], RH: [.12, -.1, .95], cL: .6, cR: .6, hp: -.05 * t, hyw: .12 * t }), 7)); LY.face = o.lyFace || 'normal, level, dash'; LY.live = { blink: blinkAt(T, 4) };
  use(NX, NXST.x, NXST.y, yawTo(NXST, PC), o.NX || lifeKeys(t => standP({ hp: -.1 + .06 * t, hyw: .15 * t, LH: [.06, .36, .7], RH: [.06 + .05 * t, -.36, .72] }), 5)); NX.face = o.nxFace || 'normal, level, dash'; NX.live = { blink: blinkAt(T, 6), ears: o.ears || 0 };
}
// Kirito swiping the deck: his right hand sweeps across in front of the chest, faster and faster (period from .55 s down to .22 s)
function swipeKeys(t0, t1, e = {}) { const K2 = [[0, standP({ lean: .1, RH: [.35, -.05, 1.15], cR: .3, LH: [.06, .23, .72], ...e })]]; let t = t0, i = 0;
  while (t < t1) { const per = lerp(.55, .22, clamp((t - t0) / (t1 - t0), 0, 1)), sd = i % 2 ? 1 : -1; K2.push([t, standP({ lean: .1, RH: [.42, sd * .25 - .05, 1.15 + .04 * sd], cR: .25, ixR: .6, LH: [.06, .23, .72], ...e }), 'snap']); t += per; i++; }
  return K2; }
// ---------------------------------------------------------------- s006 (19.71-22.37) wide: a storm of manifests; he swipes faster and faster; the three named cargoes fly past the lens
const FWORDS = [19.71, 20.40, 21.24];
SH.c06_s006 = (T, u) => {
  crewStand(T, { K: swipeKeys(19.9, 22.3), lyFace: 'normal, raised, dash', nxFace: 'wide, raised, dash' });
  const camP = V3(.95, 3.55, 1.6), tgt = V3(-.05, 1.15, 1.25);
  holoCards(T, { t0: 19.71, eye: camP, center: PC.clone().add(V3(-.1, .15, .45)), src: TERM.clone().add(V3(-.3, -.3, .2)), len: 2.4, depth: .5, height: .55, dir: V3(1, .1, 0), rate: 1.6 });
  FWORDS.forEach((t0, i) => { const m = FOCUS[i], q = (T - t0) / .68; m.visible = q > 0 && q < 1; if (!m.visible) return;
    const near = camP.clone().lerp(tgt, .28 + .05 * i), side = V3(-1, 0, 0); m.position.copy(near).addScaledVector(side, lerp(-.75, .75, eio(q))).add(V3(0, 0, .02 * i - .08)); faceTo(m, camP); m.rotateZ(.08 * (i - 1)); m.material.opacity = .95 * Math.sin(Math.PI * q) ** .4; });
  const whip = ss((u - 2.45) / .21);
  lookF(camP.clone().add(V3(-.6 * whip, 0, 0)), tgt.clone().add(V3(-1.8 * whip, 0, 0)), 30);
  return { set: 'junk', speed: whip * (1 - whip) * 3, after: () => { JC.light(T, { holo: 1, lamp: .55 }); holoGlow(0.1); if (whip > 0) smear(90 * PX * whip * (1 - whip) * 4, 0, 8); } };
};
// ---------------------------------------------------------------- s007 (22.37-25.66) close: the manifest unfolds into an outline mountain of machines and food over a tiny Earth
SH.c06_s007 = (T, u) => {
  const at = V3(.45, 2.75, 1.6); holoMountain(T, { at, t0: 22.4, drop: 25.35, s: .75 });
  crewStand(T, { K: lifeKeys(t => standP({ lean: .06, hp: .05 * t, hyw: .1 * t, RH: [.1, -.2, .75 + .04 * t], cR: .5, LH: [.06, .23, .72] }), 11) });
  const drift = ss(u / 3.29); lookF(V3(lerp(.5, .42, drift), lerp(1.85, 1.95, drift), 1.15), at.clone().add(V3(0, 0, .42)), 32);
  return { set: 'junk', after: () => { JC.light(T, { holo: 1, lamp: .35 }); holoGlow(0.3); chalk('ENOUGH FOR 8 BILLION', .5, .14, 56, ss((T - 23.4) / .3) * (1 - ss((T - 25.35) / .2)), 'rgba(250,248,240,', -.03); } };
};
// ---------------------------------------------------------------- s008 (25.66-27.16) insert: a giant stamp slams onto the manifest: DELIVERED
const STAMP_CARD = holoPlane(cardTex('MEDICINE', 71), .9, .64, 1); HROOT.add(STAMP_CARD); STAMP_CARD.visible = false;
const STAMP_CARD2 = holoPlane(cardTex('MEDICINE', 71, { t: 'DELIVERED ✓', col: 'rgba(130,255,170,.98)' }), .9, .64, 1); HROOT.add(STAMP_CARD2); STAMP_CARD2.visible = false;
const STAMP = new THREE.Group(); HROOT.add(STAMP); HOLO_EXTRA.push(STAMP_CARD, STAMP_CARD2, STAMP); { const b = new THREE.Mesh(new THREE.BoxGeometry(.36, .16, .14), holoM(.35, 0x9fffc0)); b.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), holoL(.95, 0xdfffe8))); STAMP.add(b);
  const hd = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .22, 10).rotateX(Math.PI / 2).translate(0, 0, .18), holoM(.35, 0x9fffc0)); hd.add(new THREE.LineSegments(new THREE.EdgesGeometry(hd.geometry, 20), holoL(.95, 0xdfffe8))); STAMP.add(hd);
  const kn = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8).translate(0, 0, .32), holoM(.35, 0x9fffc0)); STAMP.add(kn); } STAMP.visible = false;
const T_STAMP = 26.02;
SH.c06_s008 = (T, u) => {
  const c0 = V3(.4, 2.4, 1.3), camP = V3(.3, 1.35, 1.75); crewStand(T, {});
  const card = T < T_STAMP ? STAMP_CARD : STAMP_CARD2; card.visible = true; card.position.copy(c0); card.lookAt(camP); card.up.set(0, 0, 1);
  STAMP.visible = true; const n = card.getWorldDirection(V3()).normalize(), q = T < T_STAMP - .25 ? 0 : T < T_STAMP ? ei((T - T_STAMP + .25) / .25) : 1, rise = T > T_STAMP + .25 ? eo((T - T_STAMP - .25) / .35) : 0;
  STAMP.position.copy(c0).addScaledVector(n, lerp(.7, .07, q) + .45 * rise).add(V3(.1, 0, 0)); STAMP.quaternion.setFromUnitVectors(V3(0, 0, 1), n); STAMP.scale.setScalar(1 + .3 * (1 - q));
  const sk = decay(T - T_STAMP, .02, 12); lookF(camP.clone().add(V3(sk * Math.sin(T * 90), 0, sk)), c0, 34);
  return { set: 'junk', after: () => { JC.light(T, { holo: 1, lamp: .3 }); holoGlow(0.3); if (T >= T_STAMP && T < T_STAMP + .1) { const c = proj(c0); impactFrame(c[0], c[1]); } if (T > T_STAMP && T < T_STAMP + .25) { const c = proj(c0); hitSpark(c[0], c[1], T - T_STAMP, .5, 41); } } };
};
// ---------------------------------------------------------------- s009 (27.16-29.41) hologram map: the delivery lines curve away from the cities into three Helix towers; a trickle reaches a crowd
SH.c06_s009 = (T, u) => {
  scene.background = hex('#03080c'); scene.fog = null; EARTH.rotation.set(0, 0, -.1 + .03 * u); EARTH.updateMatrixWorld(true);
  const push = ss(u / 2.25), tw = TOWERS[2].getWorldPosition(V3());
  lookF(lv(HS0.clone().add(V3(1.1, -4.6, 1.2)), tw.clone().add(V3(.5, -1.3, .4)), push), lv(HS0.clone(), tw, push), lerp(32, 36, push));
  hsMap(T, { spin: -.1 + .03 * u }); tkLook('#ffffff', [.5, .5, .5]);
  return { set: 'holo', noFinish: true, after: () => { holoGlow(0.45); glitch(T, .5);
      const c = proj(EARTH.localToWorld(onSph(-.42, -1.05, 1.02))); g.save(); g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 2 * PX; g.lineCap = 'round';   // the outline crowd reaching for the trickle
      for (let i = 0; i < 9; i++) { const x = c[0] + (i - 4) * 11 * PX * (1 + push), y = c[1] + 18 * PX, s = 9 * PX * (1 + push), up = Math.sin(T * 6 + i) * .5 + .5; g.beginPath(); g.arc(x, y - s * 2.2, s * .5, 0, 7); g.moveTo(x, y - s * 1.7); g.lineTo(x, y - s * .4); g.moveTo(x, y - s * 1.4); g.lineTo(x + (i % 2 ? 1 : -1) * s * .4, y - s * (2.4 + up * .6)); g.stroke(); }
      g.restore(); } };
};
// ---------------------------------------------------------------- s010 (29.41-35.65) close on the terminal projection: delivered climbs, price climbs faster; Nox taps the price line and it shoots through the roof
const CH_AT = V3(1.52, 2.74, 1.34), CH_N = V3(-.55, -.84, 0).normalize(), T_TAP = 33.75;
SH.c06_s010 = (T, u) => {
  const ny = yawTo(SEAT.nox, V3(1.8, 3.0, 0)), tapP = CH_AT.clone().add(V3(-.06, -.04, .14)).addScaledVector(CH_N, .02);
  stage(NX, SEAT.nox.x, SEAT.nox.y, ny); const base = noxSit({ lean: .2, LH: [.3, .18, .62] });
  use(NX, SEAT.nox.x, SEAT.nox.y, ny, [[0, base], [T_TAP - .5, base], [T_TAP - .12, { ...base, wR: wHand(NX, tapP.clone().addScaledVector(CH_N, .15)), cR: .8, ixR: 1 }, 'out'], [T_TAP, { ...base, wR: wHand(NX, tapP), cR: .8, ixR: 1 }, 'snap'], [T_TAP + .5, { ...base, wR: wHand(NX, tapP.clone().addScaledVector(CH_N, .2)), cR: .8, ixR: 1 }, 'out'], [T_TAP + 1.1, base, 'io']]);
  NX.face = T < T_TAP ? 'normal, frown, dash' : 'wide, raised, o'; NX.live = { blink: blinkAt(T, 6) };
  holoChart(T, { at: CH_AT, t0: 29.6, dur: 3.9, shoot: T_TAP + .05, face: CH_AT.clone().addScaledVector(CH_N, 3) });
  const tilt = ss((u - 5.7) / .4), camP = CH_AT.clone().addScaledVector(CH_N, 1.3).add(V3(-.85, .55, .3));
  lookF(camP, CH_AT.clone().add(V3(0, 0, -.05 + 1.6 * tilt)), 32);
  return { set: 'junk', speed: tilt * (1 - tilt) * 3, after: () => { JC.light(T, { holo: .9, lamp: .5 }); holoGlow(0.25); if (T > T_TAP && T < T_TAP + .15) { const c = proj(tapP); hitSpark(c[0], c[1], T - T_TAP, .2, 5); }
      const ex = ss((T - T_TAP - .3) / .25) * (1 - tilt); if (ex > 0) { const c = proj(CH_AT.clone().add(V3(0, 0, .37))); chalk('?!', c[0] / w + .05, Math.max(.08, c[1] / h - .06), 84, ex, 'rgba(255,220,140,'); }
      if (tilt > 0) smear(0, -90 * PX * tilt * (1 - tilt) * 4, 8); } };
};
// ---------------------------------------------------------------- s011 (35.65-40.03) close: Nox's finger hesitates over a folder, then opens it: BIOLOGICAL MATERIAL: EARTH ORIGIN
const T_OPEN = 38.85;
SH.c06_s011 = (T, u) => {
  const ny = yawTo(SEAT.nox, V3(1.8, 3.0, 0)), icon = CH_AT.clone().add(V3(-.04, -.12, -.26)).addScaledVector(CH_N, .03);
  const shN = V3(SEAT.nox.x, SEAT.nox.y, .98), reachP = p => { const d = p.clone().sub(shN), L = d.length(); return shN.clone().addScaledVector(d.normalize(), Math.min(L, .36)); };
  const base = noxSit({ lean: .2, LH: [.3, .18, .62] }), hov = k => ({ ...base, wR: wHand(NX, reachP(icon.clone().addScaledVector(CH_N, .12 + k))), cR: .8, ixR: 1 });
  use(NX, SEAT.nox.x, SEAT.nox.y, ny, [[0, base], [36.3, hov(.08), 'out'], [36.9, hov(.02), 'io'], [37.4, hov(.1), 'io'], [37.9, hov(.03), 'io'], [38.4, hov(.09), 'io'], [T_OPEN - .06, hov(.06)], [T_OPEN, { ...hov(0) }, 'snap'], [T_OPEN + .6, { ...base, LH: [.3, .18, .62] }, 'out']]);
  NX.face = T < T_OPEN ? 'normal, sad, dash' : 'wide, sad, o'; NX.live = { blink: blinkAt(T, 6), ears: .2 };
  holoFolder(T, { at: CH_AT, label: 37.59, open: T_OPEN, face: CH_AT.clone().addScaledVector(CH_N, 3) });
  const push = ss(u / 4.38); lookF(CH_AT.clone().addScaledVector(CH_N, lerp(1.3, 1.1, push)).add(V3(.55, -.75, .45)), CH_AT.clone().add(V3(0, 0, -.04)), 32);
  return { set: 'junk', after: () => { JC.light(T, { holo: .9, lamp: .45 }); holoGlow(0.25); 
      if (u > 4.0) { const q = (u - 4.0) / .38; g.save(); g.fillStyle = 'rgba(150,240,255,.85)'; for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) if (tkHash01(i * 7 + j) < q * 1.2) g.fillRect(i * w / 12 + 2, j * h / 7 + 2, w / 12 - 4, h / 7 - 4); g.restore(); } } };   // grid wipe
};
// ---------------------------------------------------------------- the photo ring helpers: fade photos turned away from the lens (their text would read mirrored)
function ringFacing() { const e = cam.position; for (const m of ringPh) { if (!m.visible) continue; const p = m.getWorldPosition(V3()), n = m.getWorldDirection(V3()); const d = n.dot(e.clone().sub(p).normalize()); m.material.opacity *= clamp(d * 3, 0, 1); } }
// ---------------------------------------------------------------- s012 (40.03-41.59) wide, pull out: photos tile across the hologram, row after row, until they wall in all four
SH.c06_s012 = (T, u) => {
  crewStand(T, { K: [[0, standP({ RH: [.3, -.1, 1.0], cR: .3, LH: [.06, .23, .72] })], [40.5, standP({ RH: [.06, -.23, .72] }), 'io']], kaFace: 'normal, frown, dash', lyFace: 'normal, sad, dash', nxFace: 'normal, sad, dash' });
  holoRing(T, { at: RC, n: eo(u / 1.3) });
  const pull = ss(u / 1.56); lookF(lv(V3(.25, 3.0, 1.55), V3(.55, 4.05, 2.55), pull), V3(.05, 1.2, 1.15), lerp(30, 29.4, pull));
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .4 }); holoGlow(0.23);
      const n = Math.floor(12408 + (40117 - 12408) * eo(u / 1.4)); chalk(n.toLocaleString('en-US') + '…', .82, .1, 48, ss(u / .2), 'rgba(190,250,255,'); } };
};
// ---------------------------------------------------------------- s013 (41.59-43.09) close on Nox: the joke is gone, the ears drop; the photos in his goggles
SH.c06_s013 = (T, u) => {
  crewStand(T, { nxFace: 'normal, sad, dash', ears: ss((T - 41.8) / .5) });
  NX.live.open = mouthOpen('nox', T); NX.face = 'normal, sad, dash';
  holoRing(T, { at: RC, n: 1, dim: .7 });
  const ny = HOME.NX[1], head = V3(NXST.x, NXST.y, 1.22);
  lookF(head.clone().addScaledVector(fwdOf(ny), .85).addScaledVector(leftOf(ny), -.25).add(V3(0, 0, .02)), head.clone().add(V3(0, 0, .0)), 34);
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .35 }); holoGlow(0.2); } };
};
// ---------------------------------------------------------------- s014 (43.09-44.59) slow pan across the photo wall: the elderly, the homeless; it speeds into a whip
SH.c06_s014 = (T, u) => {
  holoRing(T, { at: RC, n: 1, flick: .3 }); crewStand(T, {});
  const a = -1.0 + .35 * ss(u / 1.2) + 1.2 * ei((u - 1.1) / .4), e = RC.clone().add(V3(Math.cos(a) * .95, Math.sin(a) * .95, 1.45)), tg2 = RC.clone().add(V3(Math.cos(a - .35) * 2.1, Math.sin(a - .35) * 2.1, 1.4));
  lookF(e, tg2, 34); const whip = ss((u - 1.15) / .35);
  return { set: 'junk', speed: whip * 2, post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .3 }); holoGlow(0.2); if (whip > 0) smear(-120 * PX * whip, 0, 8); } };
};
// ---------------------------------------------------------------- s015 (44.59-48.67) pan along the "next of kin" fields, then push in on Kirito: the jaw tightens
SH.c06_s015 = (T, u) => {
  holoRing(T, { at: RC, n: 1, flick: .2 });
  const a0 = -Math.PI / 2 - .25, kp = RC.clone().add(V3(Math.cos(a0) * 1.1, Math.sin(a0) * 1.1, 0));
  crewStand(T, {}); use(K, kp.x, kp.y, a0, [[0, standP({ LH: [.06, .23, .72], RH: [.1, -.2, .74], cR: .5 })], [47.7, standP({ LH: [.06, .23, .72], RH: [.1, -.2, .74], cR: 1, hp: .06 }), 'snap']]);
  const pan = ss(u / 2.4), push = ss((u - 2.2) / 1.6), ac = a0 + .75 - .55 * pan;
  const stripE = RC.clone().add(V3(Math.cos(ac) * 1.55, Math.sin(ac) * 1.55, 1.05)), stripT = RC.clone().add(V3(Math.cos(ac - .5) * 2.1, Math.sin(ac - .5) * 2.1, .85));
  const head = kp.clone().add(V3(0, 0, 1.78)), faceE = head.clone().addScaledVector(fwdOf(a0), 1.0).addScaledVector(leftOf(a0), -.3).add(V3(0, 0, -.04));
  lookF(lv(stripE, faceE, push), lv(stripT, head, push), lerp(34, 36, push));
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .3 }); holoGlow(0.2); } };
};
