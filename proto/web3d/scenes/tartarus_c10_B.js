// tartarus c10 block B (included by scenes/tartarus_c10.js): the summit, s026-s048.
// Marks (sets/tartarus/summit.js): the Director behind the podium at (0, 10.15, 1.0) facing -Y; Kirito comes down the central aisle (x 0)
// from y -11 toward the stage foot (y 6.9); the guards come from the wings (x ±8, y 9); the side door for the soldiers at (14.8, -2) on +X;
// the giant screen at y 14.5 (SU.screen). The audience: an instanced crowd in the seats (heads that turn), commuters in the aisle seats.
const DIRP = V3(0, 10.15, 1.0), DIRY = -Math.PI / 2;
const zAt = y => Math.max(0, Math.round((6 - y) / 1.1)) * .12;   // the tier floor height under the aisle at y
const SEC2 = [helixSecurity417('H2', 2), helixSecurity417('H3', 3)];
for (const a of SEC2) { a.id = a.who; a.root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); }); tkWarp(a, .06, []); a.faceAt = t => ({ open: 1, look: { brow: [.072, -.012, .004], mouth: 'line', mw: .024 } }); ALL.push(a); }
const GUARDS = [...SEC, ...SEC2];
// ---------------------------------------------------------------- the audience: instanced seated bodies + heads (they turn toward a look target)
const AUD = (() => { const seats = []; SU.seatPos.forEach((row, r) => row.forEach((p, i) => { if (Math.abs(p.x) > 1.6 && ((r * 7 + i * 3) % 5) !== 0) seats.push(p.clone()); }));
  const n = seats.length, bodyG = new THREE.CapsuleGeometry(.2, .35, 4, 10).rotateX(Math.PI / 2), headG = new THREE.SphereGeometry(.13, 14, 10);
  const pal = ['#2a2c36', '#3a3040', '#4a3a2a', '#26303a', '#3a3a3e', '#5a2a2a', '#2a3a2a'];
  const body = new THREE.InstancedMesh(bodyG, cel417('#ffffff', '#5a5a66', null, .3), n), head = new THREE.InstancedMesh(headG, cel417('#211d24', '#0b0a0f', null, .8), n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  seats.forEach((p, i) => { m4.compose(p.clone().add(V3(0, 0, .82)), q.identity(), V3(1, 1, 1)); body.setMatrixAt(i, m4); body.setColorAt(i, c.set(pal[i % pal.length])); });
  scene.add(body, head); for (const m of [body, head]) { m.layers.enable(1); m.visible = false; }
  const AU = { seats, body, head, n,
    pose(T, o = {}) { body.visible = head.visible = true; for (let i = 0; i < n; i++) { const p = seats[i], up = o.stand ? clamp((o.stand(i, T)), 0, 1) : 0;
      m4.compose(p.clone().add(V3(0, 0, .82 + .5 * up)), q.identity(), V3(1, 1, 1 + .4 * up)); body.setMatrixAt(i, m4);
      const tgt = o.look ? o.look(i, T) : V3(0, 12, 2), d = tgt.clone().sub(p), jit = .05 * Math.sin(T * 1.3 + i);
      m4.compose(p.clone().add(V3(Math.cos(Math.atan2(d.y, d.x) + jit) * .03, Math.sin(Math.atan2(d.y, d.x) + jit) * .03, 1.37 + .5 * up)), q.identity(), V3(1, 1, 1.08)); head.setMatrixAt(i, m4); }
      body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true; },
    hide() { body.visible = head.visible = false; } };
  return AU; })();
RESETS.push(() => AUD.hide());
// the commuters in the aisle seats (real 3D people close to camera): row, side
const AISLE = [[2, 1], [3, -1], [5, 1], [6, -1], [8, 1], [9, -1], [11, 1], [12, -1], [14, 1], [15, -1]];
function audienceNear(T, look = V3(0, 10, 2), stand = 0) { AISLE.forEach(([row, sd], i) => { const p = SU.seatPos[row][sd > 0 ? SU.seatPos[row].length / 2 | 0 : (SU.seatPos[row].length / 2 | 0) - 1].clone(); p.x = sd * 1.55; const c = COM[i];
  const yaw = yawTo(p, look); use(c, p.x, p.y, Math.PI / 2 + clamp(yaw - Math.PI / 2, -1.2, 1.2) * .5, [[0, stand > 0 ? stand2(stand) : tkAt(0, { _dz: 0, hz: .53, lean: .12, LF: [.42, .12], RF: [.42, -.12], LH: [.32, .2, .75], RH: [.32, -.2, .75], hyw: clamp(yaw - Math.PI / 2, -1.2, 1.2) * .5, idle: 1 })]], p.z); }); }
const stand2 = k => tkAt(0, { hz: .53 + .38 * k, lean: .12 - .1 * k, LF: [.42 - .36 * k, .12], RF: [.42 - .36 * k, -.12], LH: [.32, .2, .75 + .3 * k], RH: [.32, -.2, .75 + .3 * k], idle: 1 });
function director(T, keys, face = null) { use(DIR, DIRP.x, DIRP.y, DIRY, keys, DIRP.z); }
const podiumBase = { hz: .92, lean: .06, hp: .02, LH: [.32, .2, .98], RH: [.32, -.2, .98], cL: .4, cR: .4, idle: 1 };
const sumLight = (T, o = {}) => SU.light(T, o);
const SUM = { set: 'su', bg: '#06060a', fog: null, base: '#fff6ec', shade: [.46, .46, .62] };
// documents / records painters for the giant screen
function docsDraw(c, W2, H2, T, t0) { c.fillStyle = '#9aa2b0'; c.fillRect(0, 0, W2, H2); const r2 = rng(Math.floor((T - t0) * 12)); for (let i = 0; i < 9; i++) { const x = (i % 3) * W2 / 3 + 20, y = ((i / 3) | 0) * H2 / 3 + 14, ww = W2 / 3 - 40, hh = H2 / 3 - 28; c.fillStyle = '#c8ccd4'; c.fillRect(x, y, ww, hh); c.fillStyle = '#16244a'; c.fillRect(x, y, ww, 26); c.fillStyle = '#dfe6f2'; c.font = 'bold 18px sans-serif'; c.fillText(['WAREHOUSE 12', 'PAYMENT 0091', 'CONTRACT T-417', 'SIGNATURE', 'SHIPMENT 44', 'INVOICE 3G'][(i + Math.floor((T - t0) * 12)) % 6], x + 8, y + 19);
  c.fillStyle = '#555'; for (let k = 0; k < 6; k++) c.fillRect(x + 10, y + 40 + k * 18, ww * (.4 + r2() * .5), 6); helixLogo417(c, x + ww - 30, y + hh - 30, 18, '#16244a'); c.strokeStyle = '#1a1a1a'; c.lineWidth = 2; c.strokeRect(x + ww - 70, y + 34, 50, 30); c.beginPath(); c.arc(x + ww - 45, y + 52, 6, .2, Math.PI - .2); c.stroke(); } }
function photosDraw(c, W2, H2, T, t0) { c.fillStyle = '#101418'; c.fillRect(0, 0, W2, H2); const r2 = rng(17), n = Math.min(160, Math.floor((T - t0) * 160)); for (let i = 0; i < n; i++) { const x = (i % 20) * 80 + 4, y = ((i / 20) | 0) * 88 + 4; c.fillStyle = '#f0ece0'; c.fillRect(x, y, 72, 80); c.fillStyle = ['#5a6a7a', '#7a5a4a', '#4a5a4a', '#6a5a7a'][i % 4]; c.fillRect(x + 4, y + 4, 64, 52); c.fillStyle = '#222'; c.beginPath(); c.arc(x + 36, y + 26, 11, 0, 7); c.fill(); c.fillRect(x + 22, y + 38, 28, 18);
  if (i === 47) { c.strokeStyle = '#c84a3a'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + 14, y + 40 + k * 4); c.lineTo(x + 58, y + 40 + k * 4); c.stroke(); } } }
  c.fillStyle = '#c81e1e'; c.fillRect(W2 - 360, H2 - 90, 340, 70); c.fillStyle = '#fff'; c.font = 'bold 44px sans-serif'; c.fillText('MISSING: ' + Math.round(1000 * n / 160 * 7).toLocaleString('en-US'), W2 - 345, H2 - 40); }
function recordsDraw(c, W2, H2, T, o) { c.fillStyle = '#0a1020'; c.fillRect(0, 0, W2, H2); c.fillStyle = '#dfe6f2'; c.font = 'bold 34px sans-serif'; c.fillText('SOURCE 1 · EARTH', 40, 50); c.fillText('SOURCE 2 · TARTARUS', W2 / 2 + 40, 50); c.fillStyle = '#3a4a6a'; c.fillRect(W2 / 2 - 2, 0, 4, H2);
  for (let i = 0; i < 9; i++) { const y = 90 + i * 64, hi = o.row === i; c.fillStyle = hi ? '#2a4a8a' : '#141c30'; c.fillRect(30, y, W2 / 2 - 60, 50); c.fillRect(W2 / 2 + 30, y, W2 / 2 - 60, 50); c.fillStyle = '#dfe6f2'; c.font = '26px monospace'; const num = 'TX-' + (40017 + i * 311); c.fillText(num + '   ' + (3.2 + i * .7).toFixed(1) + 'B', 50, y + 34); c.font = '24px serif'; c.fillText('ᚠᚢᚦ ' + num + ' ᚨᚱᚲ', W2 / 2 + 50, y + 34);
    if ((o.lines || 0) * 9 > i) { c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.moveTo(W2 / 2 - 30, y + 25); c.lineTo(W2 / 2 + 30, y + 25); c.stroke(); } }
  if (o.sig) { const k = o.sig; c.strokeStyle = '#fff'; c.lineWidth = 5; for (const sx of [W2 * .25 + (W2 * .25) * k, W2 * .75 - (W2 * .25) * k]) { c.beginPath(); c.moveTo(sx - 120, H2 - 60); c.bezierCurveTo(sx - 60, H2 - 140, sx, H2 - 20, sx + 40, H2 - 90); c.lineTo(sx + 120, H2 - 70); c.stroke(); } } }
// ---------------------------------------------------------------- s026 (53.11-61.91) slow crane down from the giant screen to the podium: "We understand how hard these times are…"
SH.c10_s026 = (T, u) => {
  sumLight(T, { house: .2 }); SU.screen('logo', T); AUD.pose(T); audienceNear(T);
  director(T, [[0, tkAt(0, podiumBase)], [56.0, tkAt(0, { ...podiumBase, RH: [.35, -.15, 1.12], cR: .6 }), 'io'], [58.4, tkAt(0, { ...podiumBase, LH: [.35, .18, 1.1], cL: .6 }), 'io'], [61.0, tkAt(0, podiumBase), 'io']]);
  const q = eio(u / 8.5);
  lookF(V3(-2.5 + 1.5 * q, 2 + 4.2 * q, 9 - 6.6 * q), V3(0, 12 - 1.8 * q, 5.5 - 3.6 * q), 30 + 8 * q);
  return { ...SUM, after: () => { const r2 = rng(3); for (let i = 0; i < 14; i++) { const p = proj(V3(-12 + (r2() - .5) * 4.4, 13.4, 5.5 + (r2() - .5) * 2.6)); if (Math.sin(T * 3 + i) > 0) { g.save(); g.fillStyle = '#ff3a3a'; g.beginPath(); g.arc(p[0], p[1], 4 * PX, 0, 7); g.fill(); g.restore(); } } whipDown((T - 61.65) / .26, 1); } };
};
// ---------------------------------------------------------------- s027 (61.91-63.41) from the stage looking back: the sound desk in front; "What shortage?" from the back of the aisle; heads turn in a wave
SH.c10_s027 = (T, u) => {
  sumLight(T, { house: .25 }); SU.screen('logo', T);
  const kp = V3(0, -10.5, zAt(-10.5));
  use(K, kp.x, kp.y, Math.PI / 2, [[0, stand()]], kp.z); K.face = KFL(T);
  AUD.pose(T, { look: (i, t) => { const p = AUD.seats[i], wave = clamp((t - 62.1 - (6 - p.y) * .02) / .25, 0, 1); return V3(0, 12, 2).lerp(kp, wave); } }); audienceNear(T, T > 62.3 ? kp : V3(0, 10, 2));
  director(T, [[0, tkAt(0, podiumBase)], [62.3, tkAt(0, { ...podiumBase, hp: -.05, lean: .02 }), 'snap']]);
  lookF(V3(5.6, 7.8, 3.2), V3(0, -8, 1.6), 30);
  return { ...SUM, after: () => { const c = proj(V3(7, -6, 2.4)); const lv = AS.rms('kirito', T); g.save(); for (let i = 0; i < 8; i++) { const hh = (20 + 120 * lv * (1 - i * .08) * (1 + Math.sin(T * 30 + i) * .2)) * PX; g.fillStyle = i < 5 ? '#40ff70' : i < 7 ? '#ffb030' : '#ff3030'; g.fillRect(c[0] - 80 * PX + i * 20 * PX, c[1] - hh, 14 * PX, hh); } g.restore(); } };
};
// ---------------------------------------------------------------- s028 (63.41-66.97) tracking with him down the aisle; the red LIVE lights follow him like eyes; he steps into a spotlight
SH.c10_s028 = (T, u) => {
  sumLight(T, { house: .2, aisle: ss((u - 2.8) / .4) }); SU.screen('logo', T);
  const ky = -9.6 + clamp((T - 63.3) / .48, 0, 7) * .72; use(K, 0, -9.6, Math.PI / 2, walk(63.3, 0, 7, .72, .48), zAt(ky)); K.face = 'serious';
  AUD.pose(T, { look: () => V3(0, ky, 1.5) }); audienceNear(T, V3(0, ky, 1.5));
  director(T, [[0, tkAt(0, { ...podiumBase, RH: [.4, -.1, 1.15], cR: .3 })]]);
  lookF(V3(.9, ky + 2.6, zAt(ky + 2.6) + 1.7), V3(0, ky, zAt(ky) + 1.45), 30);
  return { ...SUM, after: () => { for (let i = 0; i < 4; i++) { const p = proj(SU.cams[i].localToWorld(V3(0, .05, 1.74))); g.save(); g.fillStyle = '#ff2a2a'; g.shadowColor = '#ff2a2a'; g.shadowBlur = 14 * PX; g.beginPath(); g.arc(p[0], p[1], 6 * PX, 0, 7); g.fill(); g.restore(); }
    const fl = ss((u - 3.1) / .3); if (fl > 0) { const c = proj(V3(0, ky, 2.2)); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], w * .5); gr.addColorStop(0, `rgba(255,240,210,${.9 * fl})`); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
const KSPOT = V3(0, 5.4, .1);   // where he stops: in the aisle spotlight below the stage
// ---------------------------------------------------------------- s029 (66.97-71.61) slow push on the Director: "That's… not possible. You haven't aged a day." the ghost of the intake photo over Kirito's face
SH.c10_s029 = (T, u) => {
  sumLight(T, { house: .2, aisle: 1 }); SU.screen('logo', T);
  director(T, [[0, tkAt(0, { ...podiumBase, lean: -.04, hp: -.1 })], [69.5, tkAt(0, { ...podiumBase, lean: .1, hp: .05, LH: [.3, .2, .98], RH: [.3, -.2, .98], cL: 1, cR: 1 }), 'io']]);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, stand({ hp: -.2 })]], KSPOT.z); K.face = 'serious';
  const q = eio(u / 4.64), dh = DIRP.clone().add(V3(0, 0, 1.75 * 1.06));
  lookF(dh.clone().add(V3(-.9 + .3 * q, -1.6 + .5 * q, -.1)), dh.clone().add(V3(0, 0, -.05)), 34 + 10 * q);
  return { ...SUM, after: () => { const kh = proj(V3(KSPOT.x, KSPOT.y, KSPOT.z + 1.72)); softFocus(V3(KSPOT.x, KSPOT.y, KSPOT.z + 1.2), 120 * PX, 260 * PX, 6);
    const ga = ss((T - wt('aged', 69.9)) / .3); if (ga > 0) { g.save(); g.globalAlpha = .8 * ga; g.strokeStyle = '#fff'; g.lineWidth = 3 * PX; g.strokeRect(kh[0] - 60 * PX, kh[1] - 70 * PX, 120 * PX, 150 * PX); g.beginPath(); g.arc(kh[0], kh[1], 40 * PX, 0, 7); g.stroke(); for (const dx of [-14, 14]) { g.beginPath(); g.arc(kh[0] + dx * PX, kh[1] - 4 * PX, 8 * PX, 0, 7); g.stroke(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s030 (71.61-75.29) low angle on him: "Funny. I feel about a hundred and twenty-two." chalk "22 + 100" on the aisle carpet
SH.c10_s030 = (T, u) => {
  sumLight(T, { house: .2, aisle: 1 }); SU.screen('logo', T);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, stand({ hp: -.15 })], [72.0, stand({ hp: -.18, hyw: .1 }), 'out']], KSPOT.z); K.face = KFL(T);
  lookF(V3(.9, 7.3, .7), V3(0, 5.4, 1.75), 32);
  return { ...SUM, after: () => { const tN = wt('twenty-two', 74.0) || 74.0, k = ss((T - tN + .6) / .5); const c = proj(V3(.2, 4.6, .1)); tkChalk(g, '22 + 100', c[0], c[1] - 40 * PX, 90 * PX, ss((T - tN + .6) / .15), -.04, k); } };
};
// ---------------------------------------------------------------- s031 (75.29-76.79) side profile: "Remove him." (the podium mic picks it up)
SH.c10_s031 = (T, u) => {
  sumLight(T, { house: .2, aisle: 1 }); SU.screen('logo', T);
  director(T, [[0, tkAt(0, { ...podiumBase, hyw: 0 })], [75.6, tkAt(0, { ...podiumBase, hyw: -.9, lean: .04 }), 'snap']]);
  const dh = DIRP.clone().add(V3(0, 0, 1.85));
  lookF(dh.clone().add(V3(-1.3, -.2, -.05)), dh.clone().add(V3(0, -.1, -.05)), 40);
  return { ...SUM, after: () => { if (T > 75.4) { const c = proj(DIRP.clone().add(V3(0, -.3, 1.4))); g.save(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2 * PX; for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(c[0], c[1], i * 22 * PX * (1 + (T * 3 % 1)), -.6, .6); g.stroke(); } g.restore(); } whipSide((T - 76.55) / .24, 1); } };
};
// ---------------------------------------------------------------- s032 (76.79-79.66) the four guards grab him; a grainy flash of the old chase (c02_s031)
SH.c10_s032 = (T, u) => {
  sumLight(T, { house: .25, aisle: 1 }); SU.screen('logo', T); AUD.pose(T, { look: () => KSPOT.clone() });
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, stand()]], KSPOT.z); K.face = 'serious';
  const tG = wt('five', 76.6) + .2;
  GUARDS.forEach((gd, i) => { const ang = i / 4 * Math.PI * 2 + .4, end = KSPOT.clone().add(V3(Math.cos(ang) * .6, Math.sin(ang) * .6, 0)), st = KSPOT.clone().add(V3(Math.cos(ang) * 4, Math.sin(ang) * 2.5, 0)), q = eo((T - 76.79) / 1.0);
    const p = st.clone().lerp(end, q), hand = wtgt(gd, KSPOT.clone().add(V3(Math.cos(ang) * .22, Math.sin(ang) * .22, 1.2)));
    use(gd, p.x, p.y, yawTo(p, KSPOT), [[0, run(76.6, 0, 1, .01, .3)[0][1]], [tG, stand({ wR: [hand.x, hand.y, hand.z, 1], cR: 1, lean: .25 })]], KSPOT.z); });
  lookF(V3(3.4, 2.0, 1.9), V3(0, 5.4, 1.2), 30);
  return { ...SUM, after: () => { const fl = Math.max(0, 1 - Math.abs(T - wt('guards', 78.3) - .25) / .25); if (fl > 0) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.globalAlpha = fl; g.fillRect(0, 0, w, h); g.restore(); g.save(); g.globalAlpha = fl * .8; g.fillStyle = '#e8ecf0'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; for (let i = 0; i < 3; i++) { const x = w * (.2 + i * .25 + ((T * 3) % .1)); g.beginPath(); g.arc(x, h * .4, 40 * PX, 0, 7); g.fill(); g.fillRect(x - 30 * PX, h * .45, 60 * PX, 160 * PX); } g.restore(); } } };
};
// ---------------------------------------------------------------- s033 (79.66-81.75) low tracking along the aisle: he walks on; the guards end up in seats one by one; GUARDS: 4… 0
SH.c10_s033 = (T, u) => {
  sumLight(T, { house: .25, aisle: 1 }); SU.screen('logo', T); AUD.pose(T, { look: () => KSPOT.clone() });
  const sitT = [79.85, 80.25, 80.65, 81.05];
  use(K, 0, 3.6, Math.PI / 2, walk(79.6, 0, 4, .6, .5), 0); K.face = 'serious';
  GUARDS.forEach((gd, i) => { const sd = i % 2 ? 1 : -1, seat = V3(sd * 1.55, 4.1 - i * .9, (6 - (4.1 - i * .9)) / 1.1 * .12); const st = V3(sd * .4, 3.8 + .5 * (i % 2), 0);
    if (T < sitT[i]) use(gd, st.x, st.y, Math.PI / 2, [[0, stand({ lean: .2, LH: [.3, .2, 1.1], RH: [.3, -.2, 1.1] })]]); else { const q = eo((T - sitT[i]) / .2); const p = st.clone().lerp(seat, q); use(gd, p.x, p.y, -Math.PI / 2, [[0, tkAt(0, { hz: .53, lean: .3, hp: .4, LF: [.42, .12], RF: [.42, -.12], LH: [.32, .2, .6], RH: [.32, -.2, .6], idle: 1 })]], seat.z * q); gd.motion = false; } });
  const kx = 3.6 + clamp((T - 79.6) / .5, 0, 4) * .6;
  lookF(V3(.9, kx - 2.2, .45), V3(0, kx + .4, 1.0), 30);
  return { ...SUM, after: () => { const n = 4 - sitT.filter(x => T > x + .1).length; const c = proj(V3(-.5, kx - .3, .02)); tkChalk(g, 'GUARDS: ' + n, c[0], c[1] - 20 * PX, 80 * PX, 1, -.03, 1); whipSide((T - 81.5) / .25, 1); } };
};
// ---------------------------------------------------------------- s034 (81.75-84.71) the Director shouts to the booth: "Cut the broadcast! Cut it now!" his slap cracks the podium glass
SH.c10_s034 = (T, u) => {
  sumLight(T, { house: .25, aisle: 1 }); SU.screen(T < 84.55 ? 'logo' : 'black', T);
  const tS = wt('cut', 81.7) + .1;
  director(T, [[0, tkAt(0, { ...podiumBase, hp: -.2, hyw: 0 })], [tS - .15, tkAt(0, { ...podiumBase, RH: [.25, -.25, 1.35], cR: .1, hp: -.25 })], [tS, tkAt(0, { ...podiumBase, RH: [.42, -.12, 1.2], cR: .1, lean: .15, hp: -.3 }), 'snap'], [83.2, tkAt(0, { ...podiumBase, hp: -.35, hyw: .2, RH: [.42, -.12, 1.2] }), 'out']]);
  DIR.motion = false;
  const dh = DIRP.clone().add(V3(0, 0, 1.75));
  lookF(dh.clone().add(V3(.9, -2.4, -.2)), dh.clone().add(V3(0, 0, -.4)), 32);
  return { ...SUM, after: () => { if (T > tS) { const c = proj(DIRP.clone().add(V3(.15, -.28, 1.15))); g.save(); g.strokeStyle = 'rgba(230,245,255,.9)'; g.lineWidth = 2.5 * PX; const r2 = rng(34); for (let i = 0; i < 9; i++) { const a = r2() * 7; g.beginPath(); g.moveTo(c[0], c[1]); let x = c[0], y = c[1]; for (let k = 0; k < 4; k++) { x += Math.cos(a + (r2() - .5) * .6) * 26 * PX; y += Math.sin(a + (r2() - .5) * .6) * 26 * PX; g.lineTo(x, y); } g.stroke(); } g.restore(); if (T < tS + .07) impactFrame(c[0], c[1], true, 91); } } };
};
// ---------------------------------------------------------------- s035 (84.71-88.15) the dark screen: "Thank you. Now, as I was saying—" the screen switches back on; one frame of the cube's outline
SH.c10_s035 = (T, u) => {
  const tOn = 87.4; sumLight(T, { house: .15, aisle: .6, exposed: T > tOn ? .5 : 0 });
  SU.screen(T < tOn ? 'black' : 'feed', T, { draw: (c, W2, H2) => { if (T < tOn + .05) { c.fillStyle = '#020204'; c.fillRect(0, 0, W2, H2); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(W2 / 2 - 90, H2 / 2 - 90, 180, 180); c.beginPath(); c.arc(W2 / 2, H2 / 2 + 10, 40, .2, Math.PI - .2); c.stroke(); } else docsDraw(c, W2, H2, T, tOn); } });
  director(T, [[0, tkAt(0, { ...podiumBase, hp: .05 })], [85.0, tkAt(0, { ...podiumBase, hp: .1, lean: -.02, shrug: .3 }), 'out'], [86.0, tkAt(0, { ...podiumBase, hp: 0 }), 'io']]);
  lookF(V3(-3.5, 1.0, 3.0), V3(0, 12.5, 4.0), 30);
  return SUM;
};
// ---------------------------------------------------------------- s036 (88.15-89.55) documents flood the screen, flipping like a shuffled deck: warehouses, payments, contracts, the signature
SH.c10_s036 = (T, u) => {
  sumLight(T, { house: .15, exposed: 1 }); SU.screen('feed', T, { draw: (c, W2, H2) => docsDraw(c, W2, H2, T, 88.15) }); AUD.pose(T, { look: () => V3(0, 14, 5) });
  director(T, [[0, tkAt(0, { ...podiumBase, hyw: 2.6, hp: -.15 })]]);
  lookF(V3(0, 4.5, 2.2), V3(0, 14.5, 5.2), 32);
  return SUM;
};
// ---------------------------------------------------------------- s037 (89.55-91.10) missing-person photos by the thousand on the giant screen; the counter rolls
SH.c10_s037 = (T, u) => {
  sumLight(T, { house: .15, exposed: 1 }); SU.screen('feed', T, { draw: (c, W2, H2) => photosDraw(c, W2, H2, T, 89.55) });
  lookF(V3(0, 9.5 + .8 * eio(u / 1.55), 4.8), V3(0, 14.5, 5.0), 34);
  return { ...SUM, after: () => { const fl = (T - 90.85) / .25; if (fl > 0) { g.save(); const r2 = rng(9); for (let i = 0; i < 24; i++) { const s = (80 + r2() * 160) * PX * (1 + fl * 2); g.fillStyle = '#f0ece0'; g.fillRect(w * r2() - s / 2, h * r2() - s / 2, s, s * 1.1); } g.restore(); } } };
};
// ---------------------------------------------------------------- s038 (91.10-96.54) a fast mosaic of screens across Earth; the world map lights; "40 COUNTRIES"; Elena's laptop slam
SH.c10_s038 = (T, u) => {
  SKY.light(T); SKY.board('dark');
  lookF(V3(-4, -6, 22), V3(3.5, 14, 24), 30);
  return { set: 'sky', bg: '#05070e', fog: null, after: () => {
    g.save(); g.fillStyle = '#05070e'; g.fillRect(0, 0, w, h); const n = Math.min(12, Math.floor(u / .25) + 1);
    for (let i = 0; i < n; i++) { const x = (i % 4) * w / 4, y = ((i / 4) | 0) * h / 3, ww = w / 4 - 8 * PX, hh = h / 3 - 8 * PX; g.fillStyle = ['#0b1730', '#16202a', '#1a1414', '#101a10'][i % 4]; g.fillRect(x + 4 * PX, y + 4 * PX, ww, hh); g.fillStyle = '#e8ecf2'; g.fillRect(x + ww * .2, y + hh * .2, ww * .6, hh * .5); g.fillStyle = '#16244a'; g.fillRect(x + ww * .2, y + hh * .2, ww * .6, hh * .08); g.fillStyle = '#c81e1e'; g.font = `800 ${16 * PX}px "DejaVu Sans", sans-serif`; g.fillText(['NEWSROOM', 'HOSPITAL', 'INVESTIGATOR', 'NEWSROOM'][i % 4], x + 14 * PX, y + 26 * PX); }
    const mk = ss((u - 3.0) / .3); if (mk > 0) { g.globalAlpha = mk; g.fillStyle = 'rgba(6,16,30,.92)'; g.fillRect(w * .15, h * .2, w * .7, h * .6); const r2 = rng(40); g.fillStyle = '#1e4a7a'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(w * (.25 + r2() * .5), h * (.35 + r2() * .3), w * .07, h * .06, 0, 0, 7); g.fill(); } for (let k = 0; k < Math.floor(40 * ss((u - 3.1) / .9)); k++) { g.fillStyle = '#ff3a3a'; g.beginPath(); g.arc(w * (.2 + r2() * .6), h * (.28 + r2() * .44), 6 * PX, 0, 7); g.fill(); } }
    g.restore(); const tC = wt('countries', 95.6); if (T > tC - .3) tkChalk(g, '40 COUNTRIES', w * .5, h * .14, 90 * PX, 1, -.03, ss((T - tC + .3) / .4));
    if (T > 96.2) impactFrame(w / 2, h * .6, true, 92); } };
};
// ---------------------------------------------------------------- s039 (96.54-99.47) in orbit: the alien satellite fires a beam down; alien records unspool in a white stream
SH.c10_s039 = (T, u) => {
  lookF(V3(0, -10, 2), V3(0, 0, 2), 30);
  return { set: 'none', bg: '#020308', fog: null, after: () => { g.save(); g.fillStyle = '#020308'; g.fillRect(0, 0, w, h); const r2 = rng(2); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${r2()})`; g.fillRect(r2() * w, r2() * h, 2 * PX, 2 * PX); }
    const eg = g.createRadialGradient(w * .5, h * 2.1, h * .8, w * .5, h * 2.1, h * 1.6); eg.addColorStop(0, '#1e4a8a'); eg.addColorStop(.9, '#2a6ab0'); eg.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = eg; g.beginPath(); g.arc(w * .5, h * 2.1, h * 1.6, 0, 7); g.fill();
    const sx = w * (.35 + .1 * u / 2.93), sy = h * .28; g.translate(sx, sy); g.rotate(.3); g.fillStyle = '#8a8070'; g.fillRect(-50 * PX, -18 * PX, 100 * PX, 36 * PX); g.fillStyle = '#3a5aa0'; g.fillRect(-160 * PX, -12 * PX, 100 * PX, 24 * PX); g.fillRect(60 * PX, -12 * PX, 100 * PX, 24 * PX); g.setTransform(1, 0, 0, 1, 0, 0);
    const b = ss((u - .6) / .3); if (b > 0) { g.strokeStyle = `rgba(160,240,255,${b})`; g.lineWidth = 10 * PX; g.shadowColor = '#8af0ff'; g.shadowBlur = 30 * PX; g.beginPath(); g.moveTo(sx, sy + 20 * PX); g.lineTo(w * .55, h * .95); g.stroke(); g.shadowBlur = 0;
      g.fillStyle = '#fff'; g.font = `${22 * PX}px serif`; for (let k = 0; k < 14; k++) { const q = ((u * .8 + k * .07) % 1); g.globalAlpha = b * (1 - q); g.fillText('ᚠᚢᚦᚨᚱᚲ TX-' + (40017 + k * 311), sx + (w * .55 - sx) * q + 20 * PX, sy + (h * .95 - sy) * q); } }
    g.restore(); } };
};
// ---------------------------------------------------------------- s040 (99.47-102.06) the giant screen split: Earth records left, alien right; white lines draw between matching rows
SH.c10_s040 = (T, u) => {
  sumLight(T, { house: .15, exposed: 1 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: ss((T - wt('worlds', 100.6)) / 1.0) }) });
  lookF(V3(0, 7.2, 4.6), V3(0, 14.5, 5.0), 30);
  return SUM;
};
// ---------------------------------------------------------------- s041 (102.06-104.97) push in on one row: the same transactions; the two signatures slide over each other and lock
SH.c10_s041 = (T, u) => {
  sumLight(T, { house: .15, exposed: 1 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: ss((T - wt('signatures', 103.6)) / .5) }) });
  const q = eio(u / 2.91);
  lookF(V3(0, 8.5 + 3.5 * q, 4.4), V3(0, 14.5, 4.4 - .6 * q), 32 + 10 * q);
  return { ...SUM, after: () => { if (T > 104.3) { g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6 * PX; g.strokeRect(w * .3, h * .65, w * .4, h * .18); g.restore(); } whipSide((T - 104.72) / .25, -1); } };
};
// ---------------------------------------------------------------- s042 (104.97-109.21) the Director, sweating: "These are fabricated! This is an attack on our company!"
SH.c10_s042 = (T, u) => {
  sumLight(T, { house: .2, exposed: .8 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  const tF = wt('fabricated', 105.4);
  director(T, [[0, tkAt(0, { ...podiumBase, hp: -.1 })], [tF - .15, tkAt(0, { ...podiumBase, hyw: .6, twist: .3, RH: [.5, -.35, 1.45], cR: 1, ixR: 1 }), 'snap'], [107.5, tkAt(0, { ...podiumBase, lean: .2, hp: -.2, LH: [.3, .2, .98], RH: [.3, -.2, .98], cL: 1, cR: 1 }), 'io']]);
  const dh = DIRP.clone().add(V3(0, 0, 1.6));
  lookF(dh.clone().add(V3(-1.2, -2.2, .1)), dh.clone().add(V3(0, .5, .1)), 32);
  return { ...SUM, after: () => { const c = proj(DIRP.clone().add(V3(.1, -.15, 1.95))); for (let i = 0; i < 2; i++) { const q = ((T * .7 + i * .5) % 1); tkSweat(g, c[0] + (i ? 22 : -18) * PX, c[1] + q * 40 * PX, 1.4 * PX, 1 - q); } } };
};
// ---------------------------------------------------------------- s043 (109.21-114.02) seen on the giant screen (its edge in frame): Kael on his home world, the record crystal: "Then explain why our records match yours. To the signature."
SH.c10_s043 = (T, u) => {
  KH.light(T); const tM = wt('match', 110.6);
  use(KA, 0, 6.6, -Math.PI / 2, [[0, tkAt(0, { hz: .9, hp: .05, LH: [.04, .25, .66], RH: [.04, -.25, .66], idle: 1 })], [tM, tkAt(0, { hz: .9, hp: 0, LH: [.04, .25, .66], RH: [.35, -.05, 1.55], cR: .6 }), 'io']]); KA.face = 'normal, level, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 6) };
  KH.crystal.position.set(0, 8, 1.75 + .9 * ss((T - tM) / .4));
  lookF(V3(1.6, 3.4, 2.4), V3(0, 7.2, 2.3), 30);
  return { set: 'kh', bg: '#2a1408', fog: null, base: '#fff0d8', shade: [.56, .46, .44], after: () => { g.save(); g.strokeStyle = '#08080a'; g.lineWidth = 60 * PX; g.strokeRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < h; y += 4 * PX) g.fillRect(0, y, w, 1.5 * PX); g.fillStyle = '#c81e1e'; g.fillRect(w * .05, h * .08, 90 * PX, 34 * PX); g.fillStyle = '#fff'; g.font = `800 ${22 * PX}px "DejaVu Sans", sans-serif`; g.fillText('LIVE', w * .05 + 18 * PX, h * .08 + 25 * PX); g.restore(); } };
};
// ---------------------------------------------------------------- s044 (114.02-117.32) crowd payoff: the hall in chaos; every phone screen shows the Director's face; slow push
SH.c10_s044 = (T, u) => {
  sumLight(T, { house: .5, exposed: .8 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  AUD.pose(T, { look: () => V3(0, 10, 2), stand: (i, t) => ss((t - 114.1 - (i % 23) * .03) / .3) }); audienceNear(T, V3(0, 10, 2), 1);
  director(T, [[0, tkAt(0, { ...podiumBase, lean: -.1, hp: .1 })]]);
  const q = eio(u / 3.3);
  lookF(V3(0, -9.5 + 3 * q, 4.2), V3(0, 8, 2.4), 30 + 4 * q);
  return { ...SUM, after: () => { const r2 = rng(44); for (let i = 0; i < 30; i++) { const s = AUD.seats[(i * 37) % AUD.n], p = proj(s.clone().add(V3(0, 0, 1.75))); if (p[2] > 1) continue; g.save(); g.translate(p[0] + 14 * PX, p[1]); g.rotate((r2() - .5) * .3); g.fillStyle = '#0a0a0c'; g.fillRect(-10 * PX, -16 * PX, 20 * PX, 32 * PX); g.fillStyle = '#c8d8ff'; g.fillRect(-8 * PX, -14 * PX, 16 * PX, 28 * PX); g.fillStyle = '#211d24'; g.beginPath(); g.arc(0, -4 * PX, 5 * PX, 0, 7); g.fill(); g.restore(); } whipSide((T - 117.08) / .24, 1); } };
};
// ---------------------------------------------------------------- s045 (117.32-119.86) POV of the Director: a vignette of lenses closing in
SH.c10_s045 = (T, u) => {
  sumLight(T, { house: .5, exposed: .6 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  AUD.pose(T, { look: () => DIRP.clone().add(V3(0, 0, 1.8)), stand: () => 1 }); audienceNear(T, DIRP.clone(), 1);
  const hd = shake(T, .02, 1.3);
  lookF(DIRP.clone().add(V3(0, -.1, 1.85)).add(hd), V3(0, -6, 1.4).add(hd), 30);
  return { ...SUM, after: () => { const k = ss((T - wt('cameras', 118.0)) / 1.0); const n = 14; g.save(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r0 = Math.hypot(w, h) * (.78 - .3 * k), x = w / 2 + Math.cos(a) * r0, y = h / 2 + Math.sin(a) * r0 * .7, rr = (70 + 30 * (i % 3)) * PX; g.fillStyle = '#0a0a0c'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.fillStyle = '#1e2a44'; g.beginPath(); g.arc(x, y, rr * .6, 0, 7); g.fill(); g.fillStyle = 'rgba(200,220,255,.5)'; g.beginPath(); g.arc(x - rr * .2, y - rr * .2, rr * .15, 0, 7); g.fill(); } g.restore(); } };
};
// ---------------------------------------------------------------- s046 (119.86-123.04) overhead pull-out: the white outline of the far-away Tartarus behind the stage, too small to hold them all
SH.c10_s046 = (T, u) => {
  sumLight(T, { house: .5, exposed: .6 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  AUD.pose(T, { stand: () => 1 }); audienceNear(T, V3(0, 10, 2), 1);
  const q = eio(u / 3.18);
  lookF(V3(0, -3 - 4 * q, 10.2 + 1.3 * q), V3(0, 5, 0), 30);
  return { ...SUM, after: () => { const c = proj(V3(0, 15.5, 9)), k = ss((T - wt('prison', 120.6)) / .5); if (k > 0) { g.save(); g.globalAlpha = .85 * k; g.strokeStyle = '#fff'; g.lineWidth = 3 * PX; const R = 26 * PX; g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(c[0], c[1], R * Math.abs(Math.cos(i / 6 * Math.PI)), R, 0, 0, 7); g.stroke(); } g.restore(); }
    if (T > 122.85) impactFrame(w * .9, h * .5, true, 93); } };
};
// ---------------------------------------------------------------- s047 (123.04-126.28) the side door bursts; the squad of five marches in: "Do you have any idea who you're dealing with?"
const DOORP = V3(14.6, -2, 0);
function squad(T, t0, toward = KSPOT, stop = 2.6) { SOL.forEach((s, i) => { const p0 = DOORP.clone().add(V3(-.2 - (i % 2) * .5, (i - 2) * .55, 0)), dir = toward.clone().sub(p0).setZ(0).normalize(), dist = Math.max(0, toward.clone().sub(p0).setZ(0).length() - stop - (i % 3) * .5), yaw = Math.atan2(dir.y, dir.x);
  const n = Math.max(1, Math.floor(dist / .62)); use(s, p0.x, p0.y, yaw, [[0, stand({ RH: [.3, -.15, 1.15], cR: 1, LH: [.4, .05, 1.2], cL: 1 })], ...walk(t0 + i * .08, 0, n, dist / n, .48, { RH: [.3, -.15, 1.15], cR: 1, LH: [.4, .05, 1.2], cL: 1 })]); s.aim = .4; }); }
SH.c10_s047 = (T, u) => {
  sumLight(T, { house: 1.2, exposed: .6 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  AUD.pose(T, { look: () => DOORP.clone(), stand: () => 1 });
  squad(T, 123.3);
  use(K, KSPOT.x, KSPOT.y, 0, [[0, stand()]], KSPOT.z); K.face = 'serious';
  director(T, [[0, tkAt(0, { ...podiumBase, hp: -.1, lean: .1 })]]);
  lookF(V3(3.8, -9.5, 3.8), V3(11, -1.8, 1.3), 30);
  return { ...SUM, after: () => { const a = proj(DOORP.clone().add(V3(.15, -.9, 2.6))), b = proj(DOORP.clone().add(V3(.15, .9, 0))); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,250,235,.95)'; g.fillRect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); g.restore(); if (T < 123.2) impactFrame(w * .7, h * .5, true, 94); } };
};
// ---------------------------------------------------------------- s048 (126.28-128.72) push in on him: "Do you have any idea where I've been?" the jacket folded, unhurried; the bracelet shows
SH.c10_s048 = (T, u) => {
  sumLight(T, { house: .5, exposed: .6 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) });
  squad(T, 123.3); for (const s of SOL) s.aim = 1;
  use(K, KSPOT.x, KSPOT.y, 0, [[0, stand({ LH: [.35, .1, .95], RH: [.35, -.1, .95], cL: .6, cR: .6 })], [127.6, stand({ LH: [.4, .05, .9], RH: [.4, -.05, .9], cL: .6, cR: .6, lean: .1 }), 'io'], [128.4, stand({ LH: [.1, .26, .8], RH: [.05, -.24, .72] }), 'io']]); K.face = KFL(T);
  const q = eio(u / 2.44), kh = KSPOT.clone().add(V3(0, 0, 1.6));
  lookF(kh.clone().add(V3(2.4 - 1.0 * q, -.7, -.1)), kh.clone().add(V3(0, 0, -.3)), 30 + 10 * q);
  return { ...SUM, post: () => { JACKET.visible = T < 128.4; if (JACKET.visible) { JACKET.position.copy(K.W.wrL.clone().lerp(K.W.wrR, .5)).add(V3(.05, 0, .02)); JACKET.rotation.set(0, 0, 0); } },
    after: () => { const ga = ss((T - wt('been', 127.8)) / .2) * (1 - ss((T - 128.5) / .2)); if (ga > 0) { const c = proj(K.W.wrL); g.save(); g.strokeStyle = `rgba(255,255,255,${ga})`; g.lineWidth = 3 * PX; g.shadowColor = '#fff'; g.shadowBlur = 14 * PX; g.beginPath(); g.ellipse(c[0], c[1], 20 * PX, 11 * PX, .4, 0, 7); g.stroke(); g.restore(); } } };
};
