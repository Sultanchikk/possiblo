// tartarus c11 block "park2" (included by scenes/tartarus_c11.js after _park): Elena arrives (s015-s017), the walk through the park
// (s019 crane, s020 the pretzel cut in half, s021 the picnic and the three ghosts, s022 her hand, s023 the crossing, s024 the hopscotch
// scuffed, s026 the walk with the coffee, s027 the crane over the trees), s029 the reminder banner and his glance into the lens.
// The minor Earth roles (jogger, picnic friends) are optional: they appear only when their character files are included.
const JOG = typeof jogger417 === 'function' ? jogger417('JG') : null, PIC = typeof picnicFriend417 === 'function' ? [0, 1, 2, 3].map(i => picnicFriend417('PF' + i, i)) : [];
for (const a of [JOG, ...PIC]) if (a) { a.id = a.who; ALL.push(a); a.root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); }); tkWarp(a, .06, []); a.faceAt = a.faceAt || (t => ({ open: 1, look: {} })); }
const PRETZEL = [0, 1].map(() => { const p = M(new THREE.TorusGeometry(.045, .018, 8, 18, Math.PI * 1.1), cel417('#b8743a', '#4a2a10', '#8a5428', .3), .003); p.userData.noCollide = true; scene.add(p); p.visible = false; return p; });
const PHONE = new THREE.Group(); scene.add(PHONE); PHONE.visible = false;
{ const body = M(new THREE.BoxGeometry(.075, .008, .15), cel417('#1a1c22', '#08090c', null, .6), .002); PHONE.add(body);
  PHONE.userData.cv = document.createElement('canvas'); PHONE.userData.cv.width = 128; PHONE.userData.cv.height = 256; PHONE.userData.tx = new THREE.CanvasTexture(PHONE.userData.cv);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.068, .14), new THREE.MeshBasicMaterial({ map: PHONE.userData.tx, toneMapped: false })); scr.rotation.x = Math.PI / 2; scr.position.y = -.0045; PHONE.add(scr); PHONE.traverse(m => m.userData.noCollide = true); }
const phoneScreen = (txt) => { const c = PHONE.userData.cv.getContext('2d'); c.fillStyle = '#16202e'; c.fillRect(0, 0, 128, 256); c.fillStyle = '#fff'; c.font = '200 40px "DejaVu Sans"'; c.textAlign = 'center'; c.fillText(txt, 64, 110); PHONE.userData.tx.needsUpdate = true; };
globalThis.c11ResetPark2 = () => { for (const p of PRETZEL) p.visible = false; PHONE.visible = false; for (const a of [KA, LY]) tkGhost(a.root, false); };
const standE = (e = {}) => tkAt(0, { hz: .9, lean: .04, LH: [.05, .22, .7], RH: [.05, -.22, .7], cL: .4, cR: .4, idle: 1, ...e });
const sitE = (e = {}) => tkAt(0, { hz: .52, lean: .05, LF: [.42, .12], RF: [.42, -.12], LH: [.3, .14, .64], RH: [.3, -.14, .64], idle: 1, ...e });
const ESEAT = PM.seatR.clone();
// ---------------------------------------------------------------- s015 (30.74-34.1) "Sorry, sorry. Have you been waiting long?": she rounds the bench, out of breath, scarf flying; he smiles without turning
SH.c11_s015 = (T, u) => {
  parkLight(T, { wind: .8, leaves: 1.4 }); PA.chalk(0, 11);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, cupsHeld({ hp: .02 })], [32.2, cupsHeld({ hp: -.02 }), 'io']]);
  const p0 = V3(3.4, 3.6, 0), p1 = V3(1.05, 1.45, 0), yaw = Math.atan2(p1.y - p0.y, p1.x - p0.x), L = p0.distanceTo(p1) / (EL.s || 1), n = 6;
  use(EL, p0.x, p0.y, yaw, [[0, standE()], ...tkWalk(30.8, 0, n, L / n, .4, { hz: .9, lean: .12 }, .2, .1), [33.6, tkAt(L, { hz: .88, lean: .3, LH: [.35, .1, .62], RH: [.35, -.1, .62], cL: .3, cR: .3 }), 'io']]);
  EL.scarf = true;
  benchCam(T);
  return { set: 'park', post: () => cupsOn(T) };
};
// ---------------------------------------------------------------- s016 (34.1-35.74) "Only five minutes.": he looks at her a beat and hands her the second coffee; the phone reads 10:05
SH.c11_s016 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const ep = V3(.85, 1.35, 0), ey = Math.atan2(KSEAT.y - ep.y, KSEAT.x - ep.x), hand = V3(.4, 1.7, .95);
  use(EL, ep.x, ep.y, ey, [[0, standE({ lean: .15 })], [34.5, standE({ lean: .1, hp: .08, hyw: .1 }), 'io'], [34.9, standE({ lean: .2, wR: wHand(EL, hand.clone().add(V3(.03, -.02, 0))), cR: .6 }), 'io']]);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ LH: [.36, .04, .78], cL: .8, RH: [.42, -.1, .74], cR: .78, hyw: -.35 })], [34.5, sitK({ LH: [.36, .04, .8], cL: .8, RH: [.42, -.1, .76], cR: .78, hyw: -.48, hp: .05 }), 'io'], [34.9, sitK({ LH: [.36, .04, .78], cL: .8, wR: wHand(K, hand), cR: .55, hyw: -.45, lean: .12 }), 'io']]);
  return { set: 'park', collision: { allowCollisionPairs: [['K.handR', 'EL.handR']] },
    post: () => { // his left hand holds the phone (10:05); the right passes the cup into her hand
      phoneScreen('10:05'); PHONE.visible = true; PHONE.position.copy(K.W.wrL).add(V3(0, -.05, .02)); PHONE.rotation.set(-1.1, 0, 0);
      cupIn(CUPS[1], K, 'R', T); CUPS[0].visible = true; CUPS[0].position.copy(PM.cupSpot);
      lookF(V3(-1.9, -.4, 1.25), V3(.2, 1.9, 1.0), 30); },
    after: () => chalkS('10:05', .2, .82, 54, ss((T - 34.6) / .15) * (1 - ss((T - 35.55) / .15))) };
};
// ---------------------------------------------------------------- s017 (35.74-37.54) "I think I'll survive.": he shrugs; she raises an eyebrow, laughs, takes the coffee and drops onto the bench beside him
const T17S = 36.8;
SH.c11_s017 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const ep = V3(.85, 1.35, 0), ey = Math.atan2(KSEAT.y - ep.y, KSEAT.x - ep.x);
  if (T < T17S) use(EL, ep.x, ep.y, ey, [[0, standE({ lean: .15, RH: [.3, -.12, .95], cR: .78 })], [36.4, standE({ lean: -.05, hp: -.1, RH: [.3, -.12, .95], cR: .78 }), 'io']]);
  else use(EL, ESEAT.x, ESEAT.y, KYAW, [[0, sitE({ RH: [.3, -.12, .82], cR: .78, lean: -.08 })], [37.2, sitE({ RH: [.32, -.12, .82], cR: .78 }), 'io']]);
  EL.mugIn = null;
  const dip = T > T17S ? .04 * Math.exp(-(T - T17S) * 8) * Math.sin((T - T17S) * 40) : 0;
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, cupsHeld({ RH: [.3, -.2, .66], cR: .4 })], [36.0, cupsHeld({ RH: [.3, -.2, .66], cR: .4, shrug: .9, hp: .05 }), 'io'], [36.35, cupsHeld({ RH: [.3, -.2, .66], cR: .4 }), 'io'], [37.54, cupsHeld({ RH: [.3, -.2, .66], cR: .4, hyw: .3 }), 'io']]);
  benchCam(T);
  return { set: 'park', post: () => { // his cup in the left hand; hers rides her right hand; the bench gives under HIM (his weight)
      cupIn(CUPS[0], K, 'L', T); cupIn(CUPS[1], EL, 'R', T);
      cam.position.z += dip; } };
};
// ---------------------------------------------------------------- s019 (37.54-41.5) crane up and back as they walk off kicking leaves; a jogger passes; a ghost of the wake-up siren light sweeps the path once
const T19M = wt('morning', 38.5);
SH.c11_s019 = (T, u) => {
  parkLight(T, { wind: .6, leaves: 1.4 }); PA.chalk(0, 11); PA.pigeons(T, 1e9, { at: [4.5, -.8] });
  const n = 10, st = .55, dt = .42;
  use(K, 1.0, .35, 0, [[0, standE()], ...tkWalk(37.7, 0, n, st, dt, { hz: .9 }, .14, .1)]);
  use(EL, 1.0, -.35, 0, [[0, standE()], ...tkWalk(37.6, 0, n, st / (EL.s || 1), dt, { hz: .9 }, .18, .1)]); EL.mugIn = 'R';
  if (JOG) use(JOG, 14, -.9, Math.PI, [[0, standE()], ...tkRun(37.6, 0, 18, 1.2, .2, {})]);
  const cr = eio(u / 3.9), cx = 1.0 + st * n * clamp((T - 37.7) / (n * dt), 0, 1);
  lookF(V3(cx - 2.5 - 2 * cr, -3.6 - 3 * cr, 1.4 + 5.5 * cr), V3(cx + .5, 0, .9), 30 + 4 * cr);
  return { set: 'park', after: () => { const a = clamp((T - T19M) / .1, 0, 1) * (1 - clamp((T - T19M - .5) / .3, 0, 1)); if (a <= 0) return;
      // the siren light ghost: one red-white fan sweeping across the path, washed out by the sun
      const sw = (T - T19M) / .8, A2 = S2(V3(cx - 1, 0, 0)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .45 * a;
      const gr = g.createRadialGradient(A2[0], A2[1], 10, A2[0], A2[1], w * .6); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,80,80,0)'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(A2[0], A2[1]); g.arc(A2[0], A2[1], w * .6, -2.6 + sw * 2.2, -2.3 + sw * 2.2); g.fill(); g.restore(); } };
};
// ---------------------------------------------------------------- s020 (41.5-44.58) she buys a pretzel and breaks it in half for him; he takes his half with two careful fingers; a ghost tray for a second on "the next fight"
const T20B = 42.6, T20G = wt('fight', 43.5);
SH.c11_s020 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const ep = V3(11.4, 1.6, 0), kp = V3(10.6, 1.25, 0), mid = V3(11.0, 1.42, 1.08);
  use(EL, ep.x, ep.y, Math.atan2(kp.y - ep.y, kp.x - ep.x), [[0, standE({ LH: [.32, .1, .98], RH: [.32, -.1, .98], cL: .8, cR: .8 })], [T20B - .05, standE({ LH: [.32, .04, .98], RH: [.32, -.04, .98], cL: .8, cR: .8 })],
    [T20B + .1, standE({ LH: [.3, .16, 1.0], RH: [.3, -.16, 1.0], cL: .8, cR: .8 }), 'snap'], [43.3, standE({ LH: [.3, .16, 1.0], cL: .8, wR: wHand(EL, mid.clone().add(V3(.06, 0, 0))), cR: .8 }), 'io'], [44.58, standE({ LH: [.3, .16, .98], cL: .8, RH: [.25, -.15, .9], cR: .7 }), 'io']]);
  use(K, kp.x, kp.y, Math.atan2(ep.y - kp.y, ep.x - kp.x), [[0, standE({ RH: [.06, -.23, .72] })], [43.1, standE({ RH: [.06, -.23, .72] })], [43.45, standE({ wR: wHand(K, mid.clone().add(V3(-.04, 0, 0))), cR: .25, ixR: .6 }), 'io'], [44.58, standE({ RH: [.25, -.15, .95], cR: .3 }), 'io']]);
  use(COM[1], 12, 3.4, -Math.PI / 2, [[0, standE({ LH: [.3, .15, .95], RH: [.3, -.15, .95] })], [42.6, standE({ LH: [.32, .1, 1.0], RH: [.25, -.25, 1.05], hyw: .3 }), 'io'], [43.8, standE({ LH: [.3, .15, .95], RH: [.3, -.15, .95], hyw: -.15 }), 'io']]);   // the vendor behind the cart
  return { set: 'park', collision: { allowCollisionPairs: [['K.handR', 'EL.handR']] },
    post: () => { const ew = k => EL.W['wr' + k].clone().multiplyScalar(EL.s || 1);
      PRETZEL.forEach((p, i) => { p.visible = true; if (T < T20B) { p.position.copy(ew('L').lerp(ew('R'), .5)).add(V3(0, 0, .05)); p.rotation.set(Math.PI / 2, 0, i * Math.PI); }
        else { const src = i === 0 ? ew('L') : (T > 43.45 ? K.W.wrR.clone() : ew('R')); p.position.copy(src).add(V3(0, 0, .05)); p.rotation.set(Math.PI / 2, .3, i * Math.PI); } });
      lookF(V3(12.15, .35, 1.55), V3(10.7, 1.3, 1.45), 32); },   // past her right shoulder onto his face
    after: () => { const a = clamp((T - T20G) / .08, 0, 1) * (1 - clamp((T - T20G - .9) / .2, 0, 1)); if (a <= 0) return;
      // the ghost of a grey prison tray with a scoop of paste over the pretzel, then gone
      const c = S2(V3(11.0, 1.42, 1.1)); g.save(); g.globalAlpha = .85 * a; g.strokeStyle = '#ffffff'; g.lineWidth = 4 * PX; g.beginPath(); g.roundRect(c[0] - 150 * PX, c[1] - 60 * PX, 300 * PX, 120 * PX, 14 * PX); g.stroke();
      g.beginPath(); g.ellipse(c[0] - 50 * PX, c[1], 50 * PX, 28 * PX, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(c[0] + 30 * PX, c[1] - 40 * PX); g.lineTo(c[0] + 30 * PX, c[1] + 40 * PX); g.stroke(); g.restore(); } };
};
// ---------------------------------------------------------------- s021 (44.58-47.38) low slow lateral track past the picnic; he glances a little longer; for a moment three white outlines sit among the friends
const T21G = wt('take', 46.2) - .3;
SH.c11_s021 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const seats = PM.picnicSeats, pc = PM.picnic, gh = T > T21G && T < T21G + .5;
  PIC.forEach((a, i) => { if (gh && i < 3) { a.root.visible = false; return; } const s = seats[i], PP = PICNIC_POSES; use(a, s.x, s.y, Math.atan2(pc.y - s.y, pc.x - s.x), [[0, P(PP.sit)], [45.2 + i * .3, P(i % 2 ? PP.laugh : PP.clap), 'io'], [46.2 + i * .2, P(i % 2 ? PP.slap : PP.laugh), 'io'], [47.2, P(PP.sit), 'io']]); a.faceAt = t => ({ open: 1, look: {}, mouth: 'smile' }); });   // when the three ghosts sit in, the friends' places 1-3 are theirs
  if (gh) [[KA, 0], [LY, 1], [NX, 2]].forEach(([a, i]) => { const s = seats[i]; use(a, s.x, s.y, Math.atan2(pc.y - s.y, pc.x - s.x), [[0, tkAt(0, { hz: .3, LF: [.35, .12], RF: [.35, -.12], LH: [.25, .15, .55], RH: [.25, -.15, .55] })]]); });
  const kx = -8 + 1.35 * (T - 44.58), yawK = 0;
  use(K, -8, -3.0, yawK, [[0, standE()], ...tkWalk(44.6, 0, 7, .55, .42, { hz: .9, hyw: -.6 }, .14, .1)]);
  use(EL, -8.2, -2.4, yawK, [[0, standE()], ...tkWalk(44.6, 0, 7, .55 / (EL.s || 1), .42, { hz: .9 }, .18, .1)]);
  lookF(V3(-1.0, -8.7, .65), V3(-5.2, -4.2, .8), 30);   // low beside the blanket: the friends left of centre, the two of them walking the path behind
  return { set: 'park', post: () => { if (gh) for (const a of [KA, LY, NX]) tkGhost(a.root, true); } };
};
// ---------------------------------------------------------------- s022 (47.38-48.78) wordless: her hand takes his; his fingers close barely; the bare wrist with the faint pale ring
SH.c11_s022 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  // facing the low sun (-X): faces and hands lit; she is on his left so his LEFT hand (the bare wrist, the pale ring) is the one she takes
  const kp = V3(2, .32, 0), ep = V3(2, -.3, 0), meet = V3(1.9, .01, 1.0);
  use(EL, ep.x, ep.y, Math.PI, [[0, standE()], [47.9, standE({ wR: wHand(EL, meet.clone().add(V3(0, -.02, 0))), cR: .4 }), 'io'], [48.3, standE({ wR: wHand(EL, meet.clone().add(V3(0, -.02, 0))), cR: .9 }), 'io']]);
  const close = ss((T - 48.15) / .4);
  use(K, kp.x, kp.y, Math.PI, [[0, standE()], [47.9, standE({ wL: wHand(K, meet.clone().add(V3(0, .025, 0))), cL: .15 }), 'io'], [48.78, standE({ wL: wHand(K, meet.clone().add(V3(0, .025, 0))), cL: .15 + .25 * close })]]);
  const push = eio(u / 1.4);
  lookF(V3(1.25 + .25 * push, .05, 1.18), meet, 38 + 12 * push);
  return { set: 'park', collision: { allowCollisionPairs: [['K.handL', 'EL.handR']], grapple: [['K', 'EL']] },
    after: () => { const a = ss((T - 48.15) / .15) * (1 - ss((T - 48.65) / .12)); if (a > 0 && K.W) { const c = S2(K.W.wrL); g.save(); g.strokeStyle = `rgba(255,255,255,${.8 * a})`; g.lineWidth = 3 * PX; g.beginPath(); g.arc(c[0], c[1], 46 * PX, -1.2, 1.6); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s023 (48.78-50.28) they jog across on the green; a police car rolls past slowly, lights off; he doesn't turn his head; a ghost of the raid flashlights washes out
const T23C = wt('chasing', 49.5);
SH.c11_s023 = (T, u) => {
  parkLight(T); PA.chalk(0, 11); PA.signal(true); PA.car(clamp(.42 + (T - 48.78) * .05, 0, 1), { y: -19.75 });
  const kp = V3(7.7, -13.9, 0), ep = V3(8.4, -13.9, 0), yaw = -Math.PI / 2;
  use(K, kp.x, kp.y, yaw, [[0, standE()], ...tkRun(48.8, 0, 8, .9, .2, { hz: .86, lean: .15 })]);
  use(EL, ep.x, ep.y, yaw, [[0, standE()], ...tkRun(48.78, 0, 8, .9 / (EL.s || 1), .2, { hz: .86, lean: .2 })]);
  const ky = kp.y - .9 * .5 / .2 * clamp(T - 48.8, 0, 1.6);
  lookF(V3(3.6, ky - .6, 1.4), V3(8, ky - 1.2, 1.0), 30);
  return { set: 'park', after: () => { const a = clamp((T - T23C) / .08, 0, 1) * (1 - clamp((T - T23C - .45) / .3, 0, 1)); if (a <= 0 || !K.W) return;
      const c = S2(K.W.hc); g.save(); g.globalCompositeOperation = 'lighter'; for (const [dx, dy] of [[-260, -120], [220, -160]]) { const gr = g.createRadialGradient(c[0] + dx * PX * (1 - a * .4), c[1] + dy * PX, 5, c[0], c[1], 260 * PX); gr.addColorStop(0, `rgba(255,255,255,${.6 * a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } g.restore(); } };
};
// ---------------------------------------------------------------- s024 (50.28-51.78) low on the feet: unhurried, out of rhythm, a square skipped on one foot; the chalk numbers scuff away under their soles
SH.c11_s024 = (T, u) => {
  parkLight(T); PA.chalk(ss((T - 50.6) / 1.0), 11);
  const n = 7, st = .5, dt = .2;
  use(K, -7.9, .15, 0, [[0, standE()], ...tkWalk(50.3, 0, n, st, dt, { hz: .9 }, .12, .1).map(([t, p, e], i) => [t, i === 3 ? { ...p, RFz: .2 } : p, e])]);
  use(EL, -8.3, -.25, 0, [[0, standE()], ...tkWalk(50.4, 0, n, st / (EL.s || 1), dt, { hz: .9 }, .18, .1).map(([t, p, e], i) => [t, i === 4 ? { ...p, LFz: .2 } : p, e])]);
  const fx = -7.9 + st * n * clamp((T - 50.3) / (n * dt), 0, 1);
  lookF(V3(fx - .5, -1.6, .35), V3(fx + .3, 0, .15), 30);
  return { set: 'park' };
};
// ---------------------------------------------------------------- s026 (53.28-56.95) tracking behind them: she talks with her hands, he sips on "tomorrow"; his shadow has no chain; golden dust
const T26S = wt('tomorrow', 55.5) - .2;
SH.c11_s026 = (T, u) => {
  parkLight(T, { leaves: 1.2 }); PA.chalk(0, 11);
  const n = 8, st = .5, dt = .45;
  const sip = T > T26S - .3 && T < T26S + .6;
  use(K, 16, .3, Math.PI, [[0, standE()], ...tkWalk(53.3, 0, n, st, dt, { hz: .9, RH: sip ? [.25, -.06, 1.35] : [.3, -.15, .95], cR: .78 }, .1, .1)]);
  use(EL, 16, -.35, Math.PI, [[0, standE()], ...tkWalk(53.3, 0, n, st / (EL.s || 1), dt, { hz: .9, LH: [.3, .2, 1.05 + .1 * Math.sin(T * 5)], RH: [.3, -.12, 1.0 + .1 * Math.cos(T * 4)], cL: .2, cR: .2, hyw: -.3 }, .14, .1)]);
  const cx = 16 - st * n * clamp((T - 53.3) / (n * dt), 0, 1);
  lookF(V3(cx + 2.6, -.05, 1.35), V3(cx - 2, 0, 1.0), 30);
  return { set: 'park', post: () => cupIn(CUPS[0], K, 'R', T) };
};
// ---------------------------------------------------------------- s027 (56.95-58.45) the camera rises over the treetops; the two shrink on the golden path; pigeons lift off round them on "have to"
const T27P = wt('have', 57.5);
SH.c11_s027 = (T, u) => {
  parkLight(T, { leaves: 1.2 }); PA.chalk(0, 11); PA.pigeons(T, T27P, { at: [-1.2, .2], from: [-1.6, -.2] });
  const n = 4, st = .5, dt = .45;
  use(K, -.5, .3, Math.PI, [[0, standE()], ...tkWalk(56.95, 0, n, st, dt, { hz: .9 }, .1, .1)]);
  use(EL, -.5, -.35, Math.PI, [[0, standE()], ...tkWalk(56.95, 0, n, st / (EL.s || 1), dt, { hz: .9 }, .14, .1)]);
  const cr = eio(u / 1.5);
  lookF(V3(2 + 2 * cr, -4 - 3 * cr, 2.5 + 11 * cr), V3(-1.2, 0, .5), 30 + 6 * cr);
  return { set: 'park' };
};
// ---------------------------------------------------------------- s029 (59.95-62.47) wordless: the reminder banner; he smiles, pockets the phone, his hand finds hers; then a calm glance into the lens
SH.c11_s029 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const kp = V3(4, .3, 0), ep = V3(3.4, .3, 0), meet = V3(3.7, .22, .82), tP = 61.0, tL = 61.75;   // she stands at his right, both facing the lens side
  use(EL, ep.x, ep.y, -Math.PI / 2, [[0, standE({ hyw: .35 })], [60.6, standE({ hyw: .4, hp: .1 }), 'io'], [tP + .3, standE({ hyw: .2, wL: wHand(EL, meet.clone().add(V3(0, -.02, 0))), cL: .9 }), 'io'], [62.47, standE({ hyw: -.1, wL: wHand(EL, meet.clone().add(V3(0, -.02, 0))), cL: .9 }), 'io']]);
  EL.root.visible = true;
  use(K, kp.x, kp.y, -Math.PI / 2 + .25, [[0, standE({ LH: [.32, .05, 1.08], cL: .8, hp: .25 })], [tP - .2, standE({ LH: [.32, .05, 1.08], cL: .8, hp: .25 })], [tP + .2, standE({ LH: [.1, .2, .75], cL: .5, hp: .05 }), 'io'],
    [tP + .45, standE({ LH: [.1, .2, .75], wR: wHand(K, meet.clone().add(V3(0, .025, 0))), cR: .3 }), 'io'], [tL, standE({ wR: wHand(K, meet.clone().add(V3(0, .025, 0))), cR: .35, hyw: .55, hp: -.05 }), 'io'], [62.47, standE({ wR: wHand(K, meet.clone().add(V3(0, .025, 0))), cR: .35, hyw: .6 })]]);
  lookF(V3(3.9, -2.6, 1.45), V3(3.8, .25, 1.4), 32);
  return { set: 'park', collision: { allowCollisionPairs: [['K.handR', 'EL.handL']], grapple: [['K', 'EL']] },
    post: () => { if (T < tP + .15) { phoneScreen('10:00'); PHONE.visible = true; PHONE.position.copy(K.W.wrL).add(V3(0, -.04, .03)); PHONE.rotation.set(-1.0, 0, .2); } },
    after: () => { // the same reminder banner as c02_s029: a dark band slides down over the screen, white text; its glow is the last light
      const k = ss((T - 60.05) / .25) * (1 - ss((T - tP) / .2)); if (k <= 0) return;
      g.save(); g.fillStyle = `rgba(12,14,20,${.92 * k})`; g.beginPath(); g.roundRect(w * .2, h * (.04 + .06 * k), w * .6, h * .16, 22 * PX); g.fill();
      g.fillStyle = `rgba(255,255,255,${k})`; g.font = `700 ${34 * PX}px "DejaVu Sans"`; g.textAlign = 'center'; g.fillText('Tomorrow: coffee with Elena.', w / 2, h * (.105 + .06 * k)); g.font = `${30 * PX}px "DejaVu Sans"`; g.fillText("Don't be late.", w / 2, h * (.16 + .06 * k)); g.restore(); } };
};
// ---------------------------------------------------------------- the café window and the report crowd (cast from characters/barista.js, kael_official.js)
const BA = barista417('BA'); BA.id = BA.who; ALL.push(BA);
const KOF = [0, 1, 2, 3, 4].map(i => kaelOfficial417('KO' + i, i)); for (const a of KOF) { a.id = a.who; ALL.push(a); }
for (const a of [BA, ...KOF]) { a.root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); }); tkWarp(a, .06, []); a.faceAt = a.faceAt || (t => ({ open: 1, look: {} })); }
// s006: the dignitary and four mourners round the memorial on the TV report (filmed inside paintTV with Kael)
const s006Base = SH.c11_s006;
SH.c11_s006 = (T, u) => { const r = s006Base(T, u);
  KOF.forEach((a, i) => { const ang = -.9 + i * .45, p = V3(4 + Math.cos(ang) * 1.9 - .4, 15 - 1.4 + Math.sin(ang) * .6, 0); use(a, p.x, p.y, Math.atan2(15 - p.y, 4 - p.x), [[0, P({ ...tkNeutral, ...OFFICIAL_POSES[i ? 'bow' : 'fold'] })]]); });
  const post0 = r.post; r.post = T2 => { post0(T2); for (const a of KOF) a.root.visible = false; };
  // the officials are filmed inside paintTV before they are hidden for the café pass: their visibility is restored for that render
  const paint0 = r.post; r.post = T2 => { for (const a of KOF) a.root.visible = true; paint0(T2); };
  return r; };
// ---------------------------------------------------------------- s025 (51.78-53.28) "Nobody is calling you by a number.": through the café window, the barista holds up the cup with his name; he lifts his free hand carefully
const T25N = wt('number', 52.4);
SH.c11_s025 = (T, u) => {
  cafeDay(T);
  BA.cup = 'R'; BA.cupName = 'KIRITO'; BA.writeU = 1; BA.cupTurn = .25; BA.marker = null;
  const hold = { RH: [.34, -.1, 1.22], cR: .75, LH: [.2, .3, 1.5], cL: .1 }, holdW = { RH: [.34, -.1, 1.22], cR: .75, LH: [.14, .4, 1.58], cL: 0 };   // the cup out at chest height, name to the glass; the free hand waves
  use(BA, -.35, .75, -Math.PI / 2, [[0, P({ ...tkNeutral, ...hold })], [52.3, P({ ...tkNeutral, ...holdW }), 'io'], [52.7, P({ ...tkNeutral, ...hold }), 'io'], [53.1, P({ ...tkNeutral, ...holdW }), 'io']]);
  BA.faceAt = t => ({ open: 1, look: { mouth: 'curve', mc: .014, brow: [.072, .01, .004] } });
  use(K, 1.05, -.5, Math.PI / 2 + .55, [[0, standE({ RH: [.3, -.15, .95], cR: .78 })], [52.3, standE({ RH: [.3, -.15, .95], cR: .78, LH: [.25, .25, 1.2], cL: .2 })], [52.8, standE({ RH: [.3, -.15, .95], cR: .78, LH: [.28, .22, 1.32], cL: .1 }), 'io']]);
  lookF(V3(.15, -1.12, 1.5), V3(-.4, .72, 1.45), 32);   // the cup and the name centred; his raised hand at the right edge
  return { set: 'cafe', post: () => cupIn(CUPS[0], K, 'R', T),
    after: () => { const a = T > T25N && T < T25N + .07 ? 1 : 0; if (a && BA.W) { const c = S2(BA.W.wrR.clone().multiplyScalar(BA.s || 1).add(V3(0, .1, .25))); chalkS('417', c[0] / w, c[1] / h, 120, .9, 'rgba(255,255,255,'); }
      const fl = ss((T - 53.0) / .25); if (fl > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,220,160,0)'); gr.addColorStop(.5, `rgba(255,230,180,${.5 * fl})`); gr.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
