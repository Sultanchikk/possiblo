// tartarus c11 block "park" (included by scenes/tartarus_c11.js): the autumn park (sets/park_autumn.js), s001-s005 and s010-s013 on the
// bench (two careful cups, the pigeon, the gate shadows, the phone at 10:02, the wallet photo with Nox), s014 the hands over his eyes.
// Marks (park_autumn header): bench seats seatL (-.45, 2.28, .45) / seatR (.45, 2.28, .45), sitters face -Y; the hopscotch on the path
// x -7.5..-3.45 (numbers read from the west); pigeons at (-1.8, -.4); the gate (8, -12); the pharmacy across the street (8, -24.5).
// Kirito: the `sweater` costume (characters/kirito_sweater_c11.js); Earth makes everything paper: two fingers, elbows locked (BIBLE §1).
const PM = PA.marks, KSEAT = PM.seatL.clone(), KYAW = PM.seatYaw;
const KID = typeof parkKid417 === 'function' ? parkKid417('KID') : null;
if (KID) { KID.id = KID.who; ALL.push(KID); KID.root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); }); tkWarp(KID, .06, []); KID.faceAt = KID.faceAt || (t => ({ open: 1, look: {} })); }
// ---------------------------------------------------------------- props: two paper cups (lid, sleeve), the receipt, the wallet with the photo, one pigeon for his knee
const cupM = cel417('#f4efe6', '#8a8276', null, .2), sleeveM = cel417('#b07a48', '#4a2e14', null, .2), lidM = cel417('#2a2a30', '#0a0a0c', null, .5);
const mkCup = () => { const c = new THREE.Group(); const body = M(new THREE.CylinderGeometry(.043, .033, .12, 16).rotateX(Math.PI / 2), cupM, .003); body.position.z = .06; c.add(body);
  const sl = M(new THREE.CylinderGeometry(.044, .038, .05, 16).rotateX(Math.PI / 2), sleeveM, .002); sl.position.z = .055; c.add(sl);
  const lid = M(new THREE.CylinderGeometry(.046, .046, .014, 16).rotateX(Math.PI / 2), lidM, .002); lid.position.z = .125; c.add(lid);
  c.userData.body = body; c.userData.noCollide = true; c.traverse(m => m.userData.noCollide = true); scene.add(c); c.visible = false; return c; };
const CUPS = [mkCup(), mkCup()];
const RECEIPT = new THREE.Mesh(new THREE.PlaneGeometry(.07, .14), new THREE.MeshBasicMaterial({ map: texCanvas(128, 256, (c, w2, h2) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#333';
  c.font = 'bold 13px "DejaVu Sans Mono"'; c.fillText('PARK CAFE', 22, 24); c.font = '12px "DejaVu Sans Mono"'; c.fillText('2 x FLAT WHITE', 8, 70); c.fillText('       6.40', 8, 90); c.fillText('THANK YOU', 26, 140);
  for (let i = 0; i < 8; i++) c.fillRect(8 + i * 14, 200, 8, 30); }) }));
RECEIPT.userData.noCollide = true; scene.add(RECEIPT); RECEIPT.visible = false;
// the faded photo: the four of them in grey jumpsuits against the junk-corner crates, Nox in the middle with goggles, bunny ears behind Kael
const PHOTO_T = texCanvas(360, 256, (c, w2, h2) => { c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#8a7a64'; c.fillRect(12, 12, w2 - 24, h2 - 40);
  const gr = c.createLinearGradient(0, 12, 0, h2 - 28); gr.addColorStop(0, '#6a6458'); gr.addColorStop(1, '#4a463e'); c.fillStyle = gr; c.fillRect(12, 12, w2 - 24, h2 - 40);
  c.fillStyle = '#5a4a36'; for (let i = 0; i < 5; i++) c.fillRect(20 + i * 66, 120, 56, 96);   // crates
  const suit = '#9aa0a8', fig = (x, hy, hr, headCol, sw) => { c.fillStyle = suit; c.fillRect(x - sw / 2, hy + hr, sw, h2 - 28 - (hy + hr)); c.fillStyle = headCol; c.beginPath(); c.ellipse(x, hy, hr * .8, hr, 0, 0, 7); c.fill(); };
  fig(92, 70, 26, '#6e747c', 44);    // Kael: tall, grey, long head
  c.fillStyle = '#6e747c'; c.beginPath(); c.moveTo(70, 66); c.lineTo(58, 56); c.lineTo(72, 72); c.fill(); c.beginPath(); c.moveTo(114, 66); c.lineTo(126, 56); c.lineTo(112, 72); c.fill();
  fig(160, 132, 22, '#d8b070', 40);  // Nox: small, round, goggles up
  c.fillStyle = '#2a2a2e'; c.fillRect(140, 118, 40, 9); c.fillStyle = '#9ad8ff'; c.beginPath(); c.arc(150, 122, 5, 0, 7); c.arc(170, 122, 5, 0, 7); c.fill();
  c.strokeStyle = '#d8b070'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(126, 160); c.lineTo(104, 40); c.moveTo(130, 160); c.lineTo(118, 36); c.stroke();   // the bunny ears behind Kael's head
  c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; c.beginPath(); c.arc(160, 140, 9, .2, 2.9); c.stroke();
  fig(232, 96, 22, '#a88ad0', 38);   // Lyra
  c.fillStyle = '#a88ad0'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(220 + i * 8, 80); c.lineTo(214 + i * 10, 58); c.lineTo(228 + i * 8, 78); c.fill(); }
  fig(296, 104, 22, '#141418', 36);  // Kirito: black, the lightning mark
  c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.moveTo(288, 92); c.lineTo(292, 100); c.lineTo(286, 102); c.lineTo(291, 110); c.stroke();
  c.fillStyle = 'rgba(255,240,200,.18)'; c.fillRect(0, 0, w2, h2);   // faded
  c.fillStyle = '#3a3428'; c.font = '14px "DejaVu Sans"'; c.fillText('the four of us', 120, h2 - 10); });
const WALLET = new THREE.Group(); scene.add(WALLET); WALLET.visible = false;
{ const lea = cel417('#5a3a24', '#1e120a', '#3e2818', .6); const half = () => { const p = M(new THREE.BoxGeometry(.095, .008, .075), lea, .002); return p; };
  WALLET.userData.L = half(); WALLET.userData.R = half(); WALLET.add(WALLET.userData.L); const hinge = new THREE.Group(); WALLET.add(hinge); hinge.add(WALLET.userData.R); WALLET.userData.R.position.x = .048; WALLET.userData.L.position.x = -.048; WALLET.userData.hinge = hinge;
  const ph = new THREE.Mesh(new THREE.PlaneGeometry(.085, .06), new THREE.MeshBasicMaterial({ map: PHOTO_T, transparent: true })); ph.rotation.set(-Math.PI / 2, 0, Math.PI); ph.position.set(.048, .0045, 0); WALLET.userData.R.add(ph); WALLET.userData.photo = ph;   // upright for his eye line
  WALLET.traverse(m => m.userData.noCollide = true); }
const KNEE_PIGEON = PA.makePigeon(7); KNEE_PIGEON.g.visible = false; KNEE_PIGEON.g.traverse(m => m.userData.noCollide = true);
globalThis.c11ResetPark = () => { for (const c of CUPS) { c.visible = false; c.scale.set(1, 1, 1); c.userData.body.scale.set(1, 1, 1); } RECEIPT.visible = false; WALLET.visible = false; KNEE_PIGEON.g.visible = false; tkGhost(NX.root, false); };
// ---------------------------------------------------------------- helpers
const sitK = (e = {}) => tkAt(0, { hz: .52, lean: .06, hp: .02, LF: [.44, .13], RF: [.44, -.13], LH: [.3, .15, .64], RH: [.3, -.15, .64], cL: .4, cR: .4, idle: 1, ...e });
// both cups held out over the knees, elbows locked, two fingers (the paper-world rule)
const cupsHeld = (e = {}) => sitK({ LH: [.42, .17, .74], RH: [.42, -.17, .74], cL: .78, cR: .78, ...e });
function parkLight(T, o = {}) { PA.light(T, { wind: .4, leaves: 1, ...o }); scene.fog = PA.fog; scene.background = PA.bg; }
// a cup held IN the hand (user 2026-12-16: the coffee went through his hand): the cup rides the hand frame (EK.ride; X along the hand, Y the
// thumb, Z the back of the hand), seated against the palm, upright in the world, with the fingers curled round it (cL/cR .75 in the keys)
const _rideTmp = new THREE.Object3D();
function cupIn(c, a, s, T = 0, tremble = 0) {
  const gl = a.o && a.o['gl' + s]; if (!gl) return; const sd = s === 'L' ? 1 : -1;
  EK.ride(_rideTmp, gl, [.05, sd * .012, -.05], [0, 0, 0]);
  const p = _rideTmp.position.clone(); if (isEK(a) && a !== K) p.multiplyScalar(a.s || 1);
  c.visible = true; c.position.copy(p).add(V3(0, 0, -.06)); c.rotation.set(tremble * .04 * Math.sin(T * 50 + sd), tremble * .04 * Math.cos(T * 43 + sd), 0);
}
function cupsOn(T, tremble = 0, dent = 0) { if (!K.W) return; ['L', 'R'].forEach((s, i) => { const c = CUPS[i]; cupIn(c, K, s, T, tremble); c.userData.body.scale.set(1, 1 - .12 * dent * (i === 0 ? 1 : 0), 1); }); }
const benchCam = (T, k = 0) => lookF(V3(.25 + .05 * Math.sin(T * .3), -1.35, 1.0), V3(-.2, 2.3, .82 - .05 * k), 32);
// ---------------------------------------------------------------- s001 (0-2.73) "You've survived twenty times Earth's gravity.": glide past the hopscotch to him on the bench, two cups
SH.c11_s001 = (T, u) => {
  parkLight(T); PA.chalk(0, 11); PA.pigeons(T, 1.4, { at: [-1.8, -.4], from: [-3.2, -1.4] }); PA.car(.1);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, cupsHeld()], [1.0, cupsHeld({ hp: .06, hyw: .12, LH: [.44, .17, .8], RH: [.44, -.17, .8] }), 'io'], [1.9, cupsHeld({ hp: .02, hyw: -.08 }), 'io'], [2.73, cupsHeld({ hp: .05 })]]);
  if (KID) { const p0 = V3(-4.2, -1.6, 0), dir = V3(1, .3, 0).normalize(); use(KID, p0.x, p0.y, Math.atan2(dir.y, dir.x), [[0, tkAt(0, {})], [.9, tkAt(0, { lean: .2 })], ...tkRun(.9, 0, 10, 1.0, .17, {})]); }
  // a commuter walks the path behind (the dog gag is cut: no dog in the cast)
  use(COM[0], 6, .9, Math.PI, [[0, tkAt(0, { hz: .9 })], ...tkWalk(0, 0, 8, .6, .38, { hz: .9 }, .14, .1)]);
  const [p0, t0, lens, p1] = PA.cams.s001, k = eio(u / 2.73);
  lookF(lv(V3(...p0), V3(...p1), k), lv(V3(...t0), V3(KSEAT.x, KSEAT.y, .8), k), lens);
  return { set: 'park', post: () => cupsOn(T) };
};
// ---------------------------------------------------------------- s002 (2.73-5.33) the pigeon on his knee; he freezes (eyes wide, the cups); a Level Nine ghost swipes; he nudges it off
const T2N = 4.75, T2G = wt('tear', 3.5);
SH.c11_s002 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const frz = cupsHeld({ hp: .12, lean: .02 }), nudge = cupsHeld({ hp: .05, lean: .02, twist: -.25, RH: [.3, -.25, .78] });
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, frz], [T2N - .12, frz], [T2N, nudge, 'snap'], [5.33, cupsHeld()]]);
  if (KID) { use(KID, -.9, -.6, Math.PI / 2 - .3, [[0, tkAt(0, { RH: [.4, -.1, 1.1], cR: .1, ixR: 1 })], [3.6, tkAt(0, { lean: -.1, RH: [.45, -.1, 1.15], cR: .1, ixR: 1 })], [4.2, tkAt(0, { lean: -.2, hp: -.15, RH: [.3, -.15, .95], cR: .5, LH: [.2, .2, .7] }), 'io'], [5.0, tkAt(0, { lean: .15, RH: [.4, -.1, 1.1], cR: .1, ixR: 1 }), 'io']]); }
  const fly = clamp((T - T2N) / .5, 0, 1);
  return { set: 'park', kface: null,
    post: () => { cupsOn(T, .6); const kn = K.W.knL.clone().lerp(K.W.knR, .5).add(V3(0, 0, .07)); const p = KNEE_PIGEON;
      p.g.visible = true; p.g.position.copy(kn).add(V3(fly * .6, -fly * .9, fly * 1.4)); p.g.rotation.set(0, 0, -Math.PI / 2 + (fly > 0 ? -.6 : .25 * Math.sin(T * 3)));
      PA.pigeonPose(p, fly > 0 ? T * 6 : -1, fly > 0 ? 0 : Math.max(0, Math.sin(T * 5)) * .6, .5);
      lookF(V3(KSEAT.x + .35, KSEAT.y - 1.6, 1.05), kn.clone().add(V3(-.05, 0, .5)), 33); },   // the pigeon and his frozen face in one frame
    after: () => { // half a second of a white Level Nine monster swiping at him over the pigeon
      const a = clamp((T - T2G) / .08, 0, 1) * (1 - clamp((T - T2G - .45) / .1, 0, 1)); if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 6 * PX; g.lineCap = 'round';
      const cx = w * .62, cy = h * .3, s = (T - T2G) / .45;
      for (let k2 = 0; k2 < 4; k2++) { g.beginPath(); g.moveTo(cx + 260 * PX - s * 260 * PX + k2 * 28 * PX, cy - 160 * PX + k2 * 10 * PX); g.quadraticCurveTo(cx + k2 * 20 * PX, cy + k2 * 30 * PX, cx - 200 * PX * s + k2 * 18 * PX, cy + 220 * PX); g.stroke(); }
      g.lineWidth = 4 * PX; g.beginPath(); g.ellipse(cx + 160 * PX, cy - 220 * PX, 140 * PX, 90 * PX, -.3, 0, 7); g.stroke(); g.restore(); } };
};
// ---------------------------------------------------------------- s003 (5.33-8.38) the pigeon flies over the open gate; the bar shadows read as cell bars on "forever"; the sun moves on
const T3F = wt('forever', 6.5);
SH.c11_s003 = (T, u) => {
  const sunEl = 14 + 10 * ss((T - T3F - .3) / 1.6);
  parkLight(T, { sunEl }); PA.chalk(0, 11); PA.gate(100);
  if (KID) { use(KID, 9.0, -6.5, -Math.PI / 2, [[0, tkAt(0, {})], ...tkRun(5.6, 0, 14, 1.0, .17, {})]); }
  const p = KNEE_PIGEON, fp = V3(lerp(2, 8.8, eio(u / 2.4)), lerp(-1, -11.5, eio(u / 2.4)), 2.2 + 1.2 * Math.sin(Math.PI * clamp(u / 2.4, 0, 1)));
  p.g.visible = true; p.g.position.copy(fp); p.g.rotation.set(0, 0, -Math.PI / 2 - .4); PA.pigeonPose(p, T * 6, 0, 0);
  const pan = eio(u / 2.8), [gp, gt] = PA.cams.gate;
  lookF(V3(...gp), lv(fp, V3(8.2, -11.2, .4), pan), 30);
  return { set: 'park', after: () => { // the cell-bar read: the bar shadows on the path briefly drawn as hard white bar outlines, then gone
      const a = clamp((T - T3F) / .1, 0, 1) * (1 - clamp((T - T3F - .7) / .25, 0, 1)); if (a <= 0) return;
      g.save(); g.globalAlpha = .8 * a; g.strokeStyle = '#ffffff'; g.lineWidth = 3 * PX;
      for (let i = 0; i < 9; i++) { const x0 = 6.6 + i * .34, A2 = S2(V3(x0, -11.6, .02)), B2 = S2(V3(x0 + 2.4, -10.6, .02)); g.beginPath(); g.moveTo(A2[0], A2[1]); g.lineTo(B2[0], B2[1]); g.stroke(); }
      g.restore(); } };
};
// ---------------------------------------------------------------- s004 (8.38-12.13) hands only: the cups tremble with his heart; "2 × FLAT WHITE"; he loosens a millimetre, the dent pops out on "race"
const T4R = wt('race', 10.5);
SH.c11_s004 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const loose = ss((T - T4R + .3) / .3);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, cupsHeld({ cL: .7, cR: .7 })], [T4R - .3, cupsHeld({ cL: .7, cR: .7 })], [T4R, cupsHeld({ cL: .5, cR: .5 }), 'out'], [12.13, cupsHeld({ cL: .5, cR: .5 })]]);
  const beat = Math.max(0, Math.sin(T * 2 * Math.PI * 1.9)) ** 6;
  return { set: 'park', post: () => { cupsOn(T, (1 - loose) * (.5 + beat), (1 - loose) * .8);
      RECEIPT.visible = true; RECEIPT.position.copy(PM.cupSpot).add(V3(-.15, 0, .004)); RECEIPT.rotation.set(0, 0, .4);
      const mid = K.W.wrL.clone().lerp(K.W.wrR, .5); lookF(mid.clone().add(V3(.05, -.62, .22)), mid.clone().add(V3(0, 0, -.03)), 44); },
    after: () => { vignette(.35 + .35 * beat); chalkS('2 × FLAT WHITE', .24, .16, 44, ss(u / .3), 'rgba(250,246,236,', -.06); } };
};
// ---------------------------------------------------------------- s005 (12.13-13.53) the phone: "10:02" next to the calendar entry "10:00"; his face; he checks again
SH.c11_s005 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ LH: [.38, .05, .92], cL: .8, RH: [.3, -.15, .64] })], [13.2, sitK({ LH: [.4, .05, .98], cL: .8, hp: .1 }), 'io']]);
  const insert = u < .7;
  if (!insert) lookF(V3(KSEAT.x + .15, KSEAT.y - 1.05, 1.32), V3(KSEAT.x, KSEAT.y, 1.25), 46); else lookF(V3(KSEAT.x, KSEAT.y - 1.2, 1.2), V3(KSEAT.x, KSEAT.y, 1.0), 40);
  return { set: 'park', post: () => { CUPS[1].visible = true; CUPS[1].position.copy(PM.cupSpot); CUPS[0].visible = true; CUPS[0].position.copy(PM.cupSpot).add(V3(-.12, .02, 0)); },
    after: () => { if (!insert) return; // the phone screen fills the frame: time, the calendar entry
      g.save(); g.fillStyle = '#0d0f14'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c2230'; g.beginPath(); g.roundRect(w * .3, h * .06, w * .4, h * .88, 40 * PX); g.fill();
      g.fillStyle = '#ffffff'; g.font = `200 ${150 * PX}px "DejaVu Sans"`; g.textAlign = 'center'; g.fillText('10:02', w / 2, h * .36);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(w * .33, h * .5, w * .34, h * .16, 22 * PX); g.fill();
      g.fillStyle = '#ff8a5a'; g.fillRect(w * .345, h * .52, 6 * PX, h * .12); g.fillStyle = '#fff'; g.font = `700 ${40 * PX}px "DejaVu Sans"`; g.textAlign = 'left'; g.fillText('10:00', w * .37, h * .58);
      g.font = `${30 * PX}px "DejaVu Sans"`; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('Coffee with Elena', w * .37, h * .63); g.restore(); } };
};
// ---------------------------------------------------------------- s010 (21.58-23.08) "And Nox?": the smile fades; he sets one cup down very gently; leaves blow past
SH.c11_s010 = (T, u) => {
  parkLight(T, { wind: 1, leaves: 1.6 }); PA.chalk(0, 11);
  const cupP = PM.cupSpot.clone().add(V3(0, 0, .0));
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, cupsHeld()], [21.9, cupsHeld()], [22.55, sitK({ lean: .18, LH: [.42, .1, .74], cL: .55, wR: wHand(K, cupP.clone().add(V3(0, 0, .14))), cR: .5, twist: -.3 }), 'io'], [23.08, sitK({ lean: .14, LH: [.42, .1, .74], cL: .55, RH: [.3, -.2, .66], twist: -.15 }), 'io']]);
  const down = T > 22.55;
  benchCam(T);
  return { set: 'park', collision: { allowCollisionPairs: [['K.handR', '*.*']] }, post: () => { cupsOn(T); if (down) { CUPS[1].position.copy(cupP); CUPS[1].rotation.set(0, 0, 0); } } };
};
// ---------------------------------------------------------------- s011 (23.08-24.58) hands only: the wallet opens on the faded photo; push in on Nox's grin
SH.c11_s011 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ LH: [.36, .07, .98], RH: [.36, -.13, .98], cL: .7, cR: .7, hp: .35 })]]);
  const open = eo((u - .1) / .4);
  return { set: 'park', post: () => { CUPS[1].visible = true; CUPS[1].position.copy(PM.cupSpot); CUPS[0].visible = true; CUPS[0].position.copy(PM.cupSpot).add(V3(-.12, .02, 0));
      const mid = K.W.wrL.clone().lerp(K.W.wrR, .5); WALLET.visible = true; WALLET.position.copy(mid).add(V3(0, -.05, .02)); WALLET.rotation.set(-.5, 0, 0); WALLET.userData.hinge.rotation.y = 0; WALLET.userData.L.rotation.y = -(1 - open) * 2.9;
      const ph = WALLET.userData.photo.getWorldPosition(V3()), push = eio(u / 1.5);
      lookF(ph.clone().add(V3(.02, .2 - .06 * push, .17 - .05 * push)), ph.clone().add(V3(.008 * push, 0, 0)), 40 + 14 * push); } };   // his eye line: from between his face and hands, looking down into the wallet (the photo faces him, +Y)
};
// ---------------------------------------------------------------- s012 (24.58-26.12) he holds the photo up toward the park; on "helped fix" a white outline of Nox sits beside him, looking round
const T12G = wt('helped', 25.0);
SH.c11_s012 = (T, u) => {
  parkLight(T); PA.chalk(0, 11); PA.car(.5);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ LH: [.45, .05, 1.12], cL: .7, hp: -.05 })]]);
  if (KID) { use(KID, -3, -1.0, 0, [[0, tkAt(0, {})], ...tkRun(24.6, 0, 8, 1.0, .17, {})]); }
  const gh = T > T12G;
  if (gh) { const nx = PM.seatR.clone(); use(NX, nx.x, nx.y, KYAW, [[0, tkAt(0, { hz: .5, lean: .05, LF: [.42, .12], RF: [.42, -.12], LH: [.28, .15, .6], RH: [.28, -.15, .6], hyw: .4 * Math.sin((T - T12G) * 2.2) })]]); NX.face = 'happy, raised, smile'; }
  return { set: 'park', post: () => { CUPS[1].visible = true; CUPS[1].position.copy(PM.cupSpot);
      if (gh) tkGhost(NX.root, true);
      const ph = K.W.wrL.clone(); WALLET.visible = true; WALLET.position.copy(ph).add(V3(0, -.03, .05)); WALLET.rotation.set(-1.25, 0, 0);
      lookF(V3(KSEAT.x + .35, KSEAT.y - 2.1, 1.05), V3(KSEAT.x + .45, KSEAT.y, .95), 32); } };   // front: the photo raised, the ghost of Nox on the seat beside him
};
// ---------------------------------------------------------------- s013 (26.12-29.24) he closes the wallet, puts it in the pocket over his heart, a soft pat on "coming along"
const T13P = wt('coming', 27.5);
SH.c11_s013 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  const heart = sitK({ LH: [.2, .02, 1.12], cL: .3, RH: [.3, -.15, .64] });
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ LH: [.38, .05, .82], RH: [.36, -.1, .82], cL: .7, cR: .7 })], [26.8, sitK({ LH: [.3, .05, .9], RH: [.32, -.05, .9], cL: .7, cR: .7 }), 'io'],
    [T13P - .25, heart, 'io'], [T13P, { ...heart, LH: [.18, .02, 1.1] }, 'out'], [T13P + .2, heart, 'io'], [29.24, sitK({ hp: .02, LH: [.3, .15, .64] }), 'io']]);
  const inPocket = T > T13P - .3;
  benchCam(T);
  return { set: 'park', post: () => { CUPS[1].visible = true; CUPS[1].position.copy(PM.cupSpot); CUPS[0].visible = true; CUPS[0].position.copy(PM.cupSpot).add(V3(-.12, .02, 0));
      if (!inPocket) { WALLET.visible = true; WALLET.position.copy(K.W.wrL.clone().lerp(K.W.wrR, .5)).add(V3(0, -.05, .02)); WALLET.rotation.set(-.5, 0, 0); WALLET.userData.L.rotation.y = -2.9 * ss((u - .2) / .4); } },
    after: () => { // the hand wipe: two hands from behind close over the frame at the end
      const k2 = ss((T - 28.75) / .45); if (k2 <= 0) return; g.save(); g.fillStyle = '#0c0a0a';
      for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(w / 2 + sd * w * (1.1 - .62 * k2), h * .5, w * .42, h * .62, sd * .2, 0, 7); g.fill(); } g.restore(); } };
};
// ---------------------------------------------------------------- s014 (29.24-30.74) "Guess who.": darkness, warm light between her fingers; the hands open
SH.c11_s014 = (T, u) => {
  parkLight(T); PA.chalk(0, 11);
  use(K, KSEAT.x, KSEAT.y, KYAW, [[0, sitK({ hp: .02 })]]);
  benchCam(T);
  return { set: 'park', after: () => {
      // her hands over his eyes: the park glows through the gaps between dark fingers; the hands open at the end (iris out)
      const open = ss((u - 1.05) / .4); if (open >= 1) return; g.save();
      g.fillStyle = `rgba(255,170,90,${.25 * (1 - open)})`; g.fillRect(0, 0, w, h);
      g.fillStyle = '#0c0a0a';
      for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {   // four fingers per hand, slightly fanned, rounded tips meeting in the middle
        const cx = w / 2 + sd * (w * .06 + i * w * .105) + sd * open * w * .7, ang = sd * (.12 + i * .05), fw = w * .085;
        g.save(); g.translate(cx, h * .55); g.rotate(ang); g.beginPath(); g.roundRect(-fw / 2, -h * .9, fw, h * 1.6, fw / 2); g.fill(); g.restore(); }
      g.globalAlpha = 1 - open; g.fillRect(0, h * .92, w, h * .08); g.restore(); } };
};
