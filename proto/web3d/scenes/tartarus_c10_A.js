// tartarus c10 block A (included by scenes/tartarus_c10.js): the city, the café, Elena's flat. s001-s025.
// Marks: skyline billboard SKY.BOARD (4, 14.4, 22.5) facing -Y; c02 apartment (bed by the window); street sidewalk y 5, z .15 (walk along +X);
// café: the door handle CS.handleHome (-1.25, -.06, 1.05), outside is y < 0; the counter y 3.3; Elena's flat: the door on the -X wall (hinge y .55),
// the photo wall y 4.44, the desk x 2.55 y 2.2 (top .79), the monitors x 2.72 facing -X.
const CUBE = M(new THREE.BoxGeometry(.07, .07, .07), cel417('#9aa0a8', '#2c3036', '#62666e', .8), .003); CUBE.visible = false; scene.add(CUBE);
const JACKET = M(new THREE.BoxGeometry(.4, .3, .08), cel417('#2c3140', '#10131a', null, .5), .004); JACKET.visible = false; scene.add(JACKET);   // the folded jacket (later)
const CUP = M(new THREE.CylinderGeometry(.045, .035, .12, 14).rotateX(Math.PI / 2).translate(0, 0, .06), cel417('#f4f0e8', '#8a847a', null, .3), .003); CUP.visible = false; scene.add(CUP);
RESETS.push(() => { CUBE.visible = JACKET.visible = CUP.visible = false; CS.handle.visible = true; CS.handle.position.copy(CS.handleHome); CS.handle.rotation.set(0, 0, 0); EA.door.rotation.set(0, 0, 0); EL.mugIn = null; SKY.board('helix'); });
function directorBoard(glint = 0) {   // the billboard: the Director's giant smile beside the Helix logo
  const c = SKY.bcv.getContext('2d'), W2 = 1024, H2 = 576; const gr = c.createLinearGradient(0, 0, W2, H2); gr.addColorStop(0, '#0b1730'); gr.addColorStop(1, '#22305a'); c.fillStyle = gr; c.fillRect(0, 0, W2, H2);
  c.fillStyle = '#211d24'; c.beginPath(); c.ellipse(300, 300, 150, 175, 0, 0, 7); c.fill(); c.fillStyle = '#aeb3bf'; c.beginPath(); c.ellipse(285, 170, 150, 70, -.1, Math.PI, 0); c.fill();
  c.fillStyle = '#f4efe6'; for (const x of [245, 355]) { c.beginPath(); c.ellipse(x, 280, 26, 16, 0, 0, 7); c.fill(); } c.fillStyle = '#16121c'; for (const x of [250, 360]) { c.beginPath(); c.arc(x, 282, 9, 0, 7); c.fill(); }
  c.strokeStyle = '#f4efe6'; c.lineWidth = 8; c.beginPath(); c.arc(300, 330, 70, .2, Math.PI - .2); c.stroke(); c.fillStyle = '#4a4e5a'; c.fillRect(150, 460, 300, 116);
  c.fillStyle = '#e4e8f0'; c.beginPath(); c.arc(300, 505, 12 + 18 * glint, 0, 7); c.fill(); if (glint > 0) { c.strokeStyle = `rgba(255,255,255,${glint})`; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .3; c.beginPath(); c.moveTo(300, 505); c.lineTo(300 + Math.cos(a) * 70 * glint, 505 + Math.sin(a) * 70 * glint); c.stroke(); } }
  helixLogo417(c, 640, 230, 90, '#dfe6f2'); c.fillStyle = '#dfe6f2'; c.font = 'bold 54px sans-serif'; c.fillText('HELIX DYNAMICS', 540, 400); c.font = '32px sans-serif'; c.fillText('CARING FOR TOMORROW', 560, 450); SKY.btex.needsUpdate = true; }
function lowerThird(txt, k, col = '#d8261c') { if (k <= 0) return; g.save(); g.globalAlpha = Math.min(1, k * 3); const y = h * .84; g.fillStyle = col; g.fillRect(0, y, w * .18, 56 * PX); g.fillStyle = '#f2f2f2'; g.fillRect(w * .18, y, w * .64 * Math.min(1, k * 2), 56 * PX); g.fillStyle = '#fff'; g.font = `800 ${30 * PX}px "DejaVu Sans", sans-serif`; g.fillText('NEWS', 30 * PX, y + 39 * PX); g.fillStyle = '#16161a'; g.font = `700 ${28 * PX}px "DejaVu Sans", sans-serif`; g.fillText(txt, w * .2, y + 38 * PX); g.restore(); }
// ---------------------------------------------------------------- s001 (0-2.40) crane down through the rain past the billboard; "five years have passed"
SH.c10_s001 = (T, u) => {
  SKY.light(T); directorBoard();
  const q = eio(u / 2.4);
  lookF(V3(-4, -6, 31 - 13 * q), V3(3.5, 14, 24 - 5 * q), 30);
  return { set: 'sky', bg: '#05070e', fog: null, after: () => { rainFx(T, .45); lowerThird('Global Economic Summit begins tomorrow', ss((u - .6) / .4)); } };
};
// ---------------------------------------------------------------- s002 (2.40-4.33) through the lit window: a stranger in his flat; the mailbox name scratched out
SH.c10_s002 = (T, u) => {
  const ud = A.root.userData; ud.key.intensity = .3; ud.hemi.intensity = .5; ud.fill.intensity = .2; ud.laptopLight.intensity = 3; ud.redLight.intensity = 1;
  use(COM[0], 1.6, 2.4, -2.4, [[0, tkAt(0, { _dz: .1, hz: .53, lean: .12, LF: [.42, .12], RF: [.42, -.12], LH: [.32, .2, .75], RH: [.32, -.2, .75], idle: 1 })]]);
  lookF(V3(3.6, .4, 1.6), V3(1.4, 2.6, .9), 30);
  return { set: 'apt', bg: '#10141c', fog: null, base: '#c8c8e0', shade: [.46, .5, .7], after: () => { vignette(.5); paperUI(w * .8, h * .7, 260 * PX, 110 * PX, (c, pw, ph) => { c.fillStyle = '#2a2a2a'; c.font = `700 ${34 * PX}px "DejaVu Sans Mono", monospace`; c.textAlign = 'center'; c.fillText('KIRITO', 0, -10 * PX); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6 * PX; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-90 * PX, -26 * PX + i * 7 * PX); c.lineTo(90 * PX, -14 * PX + i * 5 * PX); c.stroke(); } c.fillStyle = '#1a3a8a'; c.font = `700 ${30 * PX}px "DejaVu Sans", sans-serif`; c.fillText('D. REYES', 0, 38 * PX); }, -.04); } };
};
// ---------------------------------------------------------------- s003 (4.33-6.38) the Helix office screen: his file dragged to the trash; FILE DELETED
SH.c10_s003 = (T, u) => {
  const tDel = wt('deleted', 5.4);
  lookF(V3(-4.5, -4.5, 1.7), V3(-1.9, .1, .9), 30);
  return { set: 'off', bg: '#0a0e18', fog: null, base: '#c8c2dc', shade: [.46, .48, .7], after: () => {
    g.save(); g.fillStyle = 'rgba(4,8,16,.82)'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8ecf4'; g.fillRect(w * .1, h * .1, w * .8, h * .78); g.fillStyle = '#16244a'; g.fillRect(w * .1, h * .1, w * .8, 60 * PX); helixLogo417(g, w * .1 + 40 * PX, h * .1 + 30 * PX, 20 * PX, '#dfe6f2'); g.fillStyle = '#dfe6f2'; g.font = `700 ${28 * PX}px "DejaVu Sans", sans-serif`; g.fillText('HELIX DYNAMICS · EMPLOYEE RECORDS', w * .1 + 80 * PX, h * .1 + 40 * PX);
    const q = eio((T - (tDel - .7)) / .7), fx = w * .3 + (w * .38) * q, fy = h * .42 + (h * .25) * q, sc = 1 - .6 * q;
    if (T < tDel + .05) { g.save(); g.translate(fx, fy); g.scale(sc, sc); g.fillStyle = '#fff'; g.strokeStyle = '#8a90a0'; g.lineWidth = 3 * PX; g.fillRect(-150 * PX, -100 * PX, 300 * PX, 200 * PX); g.strokeRect(-150 * PX, -100 * PX, 300 * PX, 200 * PX); g.fillStyle = '#111'; g.beginPath(); g.arc(-90 * PX, -20 * PX, 40 * PX, 0, 7); g.fill(); g.fillRect(-125 * PX, 25 * PX, 70 * PX, 60 * PX); g.fillStyle = '#333'; g.font = `700 ${22 * PX}px "DejaVu Sans", sans-serif`; g.fillText('EMPLOYEE 4417', -30 * PX, -30 * PX); g.fillText('ANALYST', -30 * PX, 0); g.restore(); }
    const tx = w * .72, ty = h * .72, cr = T > tDel ? 1 + .25 * Math.exp(-(T - tDel) * 18) : 1; g.save(); g.translate(tx, ty); g.scale(cr, 1 / cr); g.strokeStyle = '#3a4050'; g.lineWidth = 5 * PX; g.strokeRect(-40 * PX, -40 * PX, 80 * PX, 90 * PX); g.beginPath(); g.moveTo(-50 * PX, -48 * PX); g.lineTo(50 * PX, -48 * PX); g.stroke(); g.restore();
    if (T > tDel) stampText('FILE DELETED', w * .5, h * .5, T - tDel, 70, -.06, '#c81e1e');
    if (u > 1.8) { const r2 = rng(Math.floor(T * 30)); for (let i = 0; i < 500 * (u - 1.8) / .25; i++) { g.fillStyle = r2() > .5 ? '#16244a' : '#e8ecf4'; g.fillRect(r2() * w, r2() * h, 8 * PX, 8 * PX); } }
    g.restore(); } };
};
// ---------------------------------------------------------------- s004 (6.38-8.12) a faded MISSING poster; a passing umbrella tears it off; the wind carries it into the gutter
SH.c10_s004 = (T, u) => {
  const tTear = wt('forgotten', 7.0); EK.CL.wind = 1;
  const r = ST.root.userData; if (r.hemi) r.hemi.intensity = .35; if (r.key) r.key.intensity = .15;
  use(COM[1], -1 + 1.4 * u, 5.4, 0, walk(6.2, 0, 4, .55, .45)); use(COM[2], -3 + 1.2 * u, 6.2, 0, walk(6.3, 0, 4, .5, .48));
  lookF(V3(-2, -5.5, 1.7), V3(-2.6, 5, 2.0), 32);
  return { set: 'st', bg: '#2a3448', fog: new THREE.FogExp2('#2a3448', .02), base: '#b4b8d8', shade: [.46, .5, .7], after: () => {
    rainFx(T, .35); const q = clamp((T - tTear) / .6, 0, 1), px = w * .52 + q * w * .3, py = h * .45 + q * q * h * .45;
    g.save(); g.translate(px, py); g.rotate(q * 2.5); g.scale(1 - .3 * q, 1 - .5 * q); g.fillStyle = '#d8d2bc'; g.fillRect(-90 * PX, -120 * PX, 180 * PX, 240 * PX); g.fillStyle = '#1a1a1a'; g.font = `900 ${36 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('MISSING', 0, -80 * PX); g.beginPath(); g.arc(0, -10 * PX, 45 * PX, 0, 7); g.fill(); g.fillStyle = '#d8d2bc'; g.beginPath(); g.moveTo(-14 * PX, -40 * PX); g.lineTo(0, -28 * PX); g.lineTo(-6 * PX, -24 * PX); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(-50 * PX, 40 * PX, 100 * PX, 8 * PX); g.fillRect(-40 * PX, 60 * PX, 80 * PX, 6 * PX); g.restore();
    if (T > tTear - .2 && T < tTear + .3) { g.save(); g.fillStyle = '#1a1c24'; const ux = w * (.2 + .6 * (T - tTear + .2) / .5); g.beginPath(); g.ellipse(ux, h * .33, 170 * PX, 60 * PX, 0, Math.PI, 0); g.fill(); g.restore(); }
    whipDown((T - 7.88) / .24, -1); } };
};
// ---------------------------------------------------------------- s005 (8.12-9.62) low angle on the billboard: the Director's smile, the tie pin glints on "hasn't", lightning
SH.c10_s005 = (T, u) => {
  const tG = wt('hasn\'t', 8.6), fl = Math.max(0, 1 - Math.abs(T - 9.25) / .12);
  SKY.light(T, { flash: fl }); directorBoard(ss((T - tG) / .1) * (1 - ss((T - tG - .4) / .3)));
  lookF(V3(1.5, 6, 8), V3(4, 14.4, 23), 32);
  return { set: 'sky', bg: '#05070e', fog: null, after: () => { rainFx(T, .4); if (fl > 0) { g.save(); g.strokeStyle = `rgba(240,248,255,${fl})`; g.lineWidth = 6 * PX; g.beginPath(); let x = w * .8, y = 0; g.moveTo(x, y); while (y < h * .6) { x += (Math.sin(y * 9) - .3) * 40 * PX; y += 40 * PX; g.lineTo(x, y); } g.stroke(); g.restore(); flashW(fl * .5); } } };
};
// ---------------------------------------------------------------- s006 (9.62-11.12) his Tartarus file on the Director's desk: DECEASED (PROJECTED) stamped on "dead"
SH.c10_s006 = (T, u) => {
  const tS = wt('dead', 10.0);
  if (DO.root.userData.lamp) DO.root.userData.lamp.intensity = 6;
  lookF(V3(0, 3.2, 1.9), V3(0, 4.05, .76), 34);
  return { set: 'dir', bg: '#0a0e18', fog: null, base: '#e6def0', shade: [.5, .52, .7], after: () => {
    paperUI(w * .5, h * .52, 520 * PX, 380 * PX, (c, pw, ph) => { c.fillStyle = '#16244a'; c.fillRect(-pw / 2, -ph / 2, pw, 46 * PX); c.fillStyle = '#e8ecf4'; c.font = `700 ${22 * PX}px "DejaVu Sans", sans-serif`; c.fillText('TARTARUS · INMATE 417', -pw / 2 + 20 * PX, -ph / 2 + 30 * PX);
      c.fillStyle = '#c8ccd4'; c.fillRect(-pw / 2 + 24 * PX, -ph / 2 + 70 * PX, 140 * PX, 170 * PX); c.fillStyle = '#111'; c.beginPath(); c.arc(-pw / 2 + 94 * PX, -ph / 2 + 140 * PX, 46 * PX, 0, 7); c.fill(); c.fillStyle = '#fff'; for (const dx of [-16, 16]) { c.beginPath(); c.arc(-pw / 2 + 94 * PX + dx * PX, -ph / 2 + 136 * PX, 11 * PX, 0, 7); c.fill(); }
      c.fillStyle = '#333'; c.font = `${20 * PX}px "DejaVu Sans Mono", monospace`; ['SENTENCE: 100 Y', 'TRANSFER: LEVEL 9', 'SURVIVAL: < 3 WEEKS'].forEach((l, i) => c.fillText(l, -pw / 2 + 190 * PX, -ph / 2 + 100 * PX + i * 34 * PX)); }, -.03);
    if (T > tS) { stampText('DECEASED (PROJECTED)', w * .52, h * .62, T - tS, 46, -.1); }
    const sp = (T - 10.85) / .27; if (sp > 0) { g.save(); const r2 = rng(5); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(120,140,170,.75)'; g.beginPath(); g.arc(w * (.5 + (r2() - .5) * 1.6 * sp), h * (1 - r2() * sp), (20 + r2() * 60) * PX * sp, 0, 7); g.fill(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s007 (11.12-14.09) tracking beside him on the wet night street: the sound muffles, the neon blurs; he slows at the café door
SH.c10_s007 = (T, u) => {
  EK.CL.wind = .6; const r = ST.root.userData; if (r.hemi) r.hemi.intensity = .35; if (r.key) r.key.intensity = .15;
  use(K, -10.5, 5.0, 0, walk(11.0, 0, 7, .62, .44, { LH: [.05, .2, .72], RH: [.05, -.2, .72] }), .15); K.face = 'serious';
  const kx = -10.5 + clamp((T - 11.0) / .44, 0, 7) * .62;
  for (let i = 3; i < 8; i++) use(COM[i], -7 + (i - 3) * 2.2 - 1.2 * u * (i % 2 ? 1 : -1), 6.4 + (i % 3) * .5, i % 2 ? Math.PI : 0, walk(11.0, 0, 6, .5, .5), .15);
  lookF(V3(kx + .6, 2.6, 1.6), V3(kx + .2, 5, 1.45), 32);
  return { set: 'st', bg: '#1a2034', fog: new THREE.FogExp2('#1a2034', .03), base: '#b4b8d8', shade: [.46, .5, .7], after: () => {
    rainFx(T, .35); const bl = ss((u - .9) / .8) * (1 - ss((u - 2.3) / .5)); if (bl > 0) { softG.clearRect(0, 0, w, h); softG.save(); softG.filter = `blur(${8 * bl * PX}px) saturate(1.6)`; softG.drawImage(cv, 0, 0); softG.restore(); g.save(); g.globalAlpha = .6 * bl; g.drawImage(softCv, 0, 0); g.restore(); } } };
};
// ---------------------------------------------------------------- s008 (14.09-16.34) the café door handle snaps off in his hand; its white outline stays; he pockets it
SH.c10_s008 = (T, u) => {
  CS.light(T);
  const tSnap = wt('careful', 14.8), tPocket = wt('doors', 15.5);
  const kp = V3(-1.15, -.55, 0), hw = wtgt(K, CS.handleHome.clone().add(V3(.0, -.05, 0)));
  use(K, kp.x, kp.y, Math.PI / 2, [[0, stand({ RH: [.4, -.12, 1.05], cR: .2 })], [tSnap - .2, stand({ wR: [hw.x, hw.y, hw.z, 1], cR: 1 })], [tSnap, stand({ wR: [hw.x, hw.y - .08, hw.z, 1], cR: 1, lean: -.04 }), 'snap'], [tPocket - .1, stand({ RH: [.3, -.15, 1.0], cR: 1 })], [tPocket + .25, stand({ RH: [.08, -.24, .62], cR: .8 }), 'out']]);
  K.face = 'serious'; K.motion = false;
  lookF(V3(-.55, -.25, 1.3), V3(-1.25, -.06, 1.05), 40);
  return { set: 'cs', bg: '#1a1216', fog: null, base: '#fff0e0', shade: [.52, .46, .56], post: () => { if (T > tSnap) { CS.handle.position.copy(K.W.wrR).add(V3(0, .04, 0)); CS.handle.rotation.set(.4, 0, .2); if (T > tPocket + .25) CS.handle.visible = false; } },
    after: () => { if (T > tSnap) { const a = proj(CS.handleHome.clone().add(V3(0, 0, .22))), b = proj(CS.handleHome.clone().add(V3(0, 0, -.22))); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3 * PX; g.setLineDash([8 * PX, 6 * PX]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.restore(); }
      if (T >= tSnap && T < tSnap + .07) { const c = proj(CS.handleHome); hitSpark(c[0], c[1], .02, .5, 81); } } };
};
// ---------------------------------------------------------------- s009 (16.34-18.37) "And hands.": the barista's hand, his two-finger take of the cup; "And people.": the ghost of a crushed cup
SH.c10_s009 = (T, u) => {
  CS.light(T);
  const tTake = wt('hands', 16.4) + .15, tPeople = wt('people', 17.2);
  const bp = V3(.25, 3.85, 0), kp = V3(.25, 2.55, 0), cupA = V3(.25, 3.3, 1.12), cupB = V3(.25, 2.95, 1.16);
  const bh = wtgt(COM[8], cupA.clone().add(V3(0, .08, 0))), kh = wtgt(K, cupB.clone().add(V3(0, -.06, .02)));
  use(COM[8], bp.x, bp.y, -Math.PI / 2, [[0, stand({ wR: [bh.x, bh.y, bh.z, 1], cR: .8 })], [tTake + .1, stand({ wR: [bh.x, bh.y, bh.z, 1], cR: .8 })], [tTake + .4, stand({ RH: [.2, -.2, .8] }), 'out']]);
  use(K, kp.x, kp.y, Math.PI / 2, [[0, stand()], [tTake - .25, stand({ wR: [kh.x, kh.y, kh.z, 1], cR: .35, ixR: 1 })], [tTake + .6, stand({ RH: [.35, -.12, 1.0], cR: .35, ixR: 1 }), 'out']]); K.face = 'serious';
  lookF(V3(1.0, 2.6, 1.35), V3(.25, 3.15, 1.12), 40);
  return { set: 'cs', bg: '#1a1216', fog: null, base: '#fff0e0', shade: [.52, .46, .56], post: () => { CUP.visible = true; CUP.position.copy(T < tTake ? cupA : K.W.wrR.clone().add(V3(0, .05, -.02))); },
    after: () => { const a = ss((T - tPeople) / .08) * (1 - ss((T - tPeople - .45) / .1)); if (a > 0 && Math.sin(T * 40) > 0) { const c = proj(CUP.position.clone().add(V3(0, 0, .06))); g.save(); g.globalAlpha = a; g.strokeStyle = '#fff'; g.lineWidth = 3 * PX; g.beginPath(); g.moveTo(c[0] - 30 * PX, c[1] - 40 * PX); g.lineTo(c[0] - 12 * PX, c[1]); g.lineTo(c[0] - 34 * PX, c[1] + 30 * PX); g.lineTo(c[0] + 30 * PX, c[1] + 34 * PX); g.lineTo(c[0] + 10 * PX, c[1] - 4 * PX); g.lineTo(c[0] + 32 * PX, c[1] - 40 * PX); g.stroke(); g.restore(); }
      whipSide((T - 18.13) / .24, 1); } };
};
// ---------------------------------------------------------------- Elena's flat: helpers
const EL_DOOR = V3(-2.55, 1.0, 0), K_DOOR = V3(-3.45, 1.0, 0);
const elLook = (T, extra = {}) => { EA.light(T, extra); };
const elFace = T => { EL.faceAt = t => FACES.elena.sample(t); };
// ---------------------------------------------------------------- s010 (18.37-20.73) his knock stops in mid-air as the door opens; Elena, the red-string wall behind her
SH.c10_s010 = (T, u) => {
  elLook(T); EA.door.rotation.z = -1.6 * eo((T - 18.45) / .45);
  use(K, K_DOOR.x, K_DOOR.y - .32, .25, [[0, stand({ RH: [.35, -.08, 1.45], cR: 1 })], [18.5, stand({ RH: [.42, -.08, 1.45], cR: 1 })], [18.6, stand({ RH: [.38, -.08, 1.42], cR: 1 }), 'snap']]); K.face = 'serious';
  use(EL, EL_DOOR.x, EL_DOOR.y, Math.PI, [[0, stand({ LH: [.2, .2, .95], RH: [.05, -.23, .71] })], [19.6, stand({ hp: -.15, LH: [.2, .2, .95] }), 'out'], [20.1, stand({ hp: .1, LH: [.2, .2, .95] }), 'out']]); EL.mugIn = 'L';
  lookF(V3(-4.3, .25, 1.7), V3(-2.3, 1.45, 1.45), 30);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => whipSide((T - 20.5) / .23, 1) };
};
// ---------------------------------------------------------------- s011 (20.73-22.37) reverse: "I get that a lot." the shrug
SH.c10_s011 = (T, u) => {
  elLook(T); EA.door.rotation.z = -1.6;
  const tSh = wt('lot', 21.6);
  use(K, K_DOOR.x + .3, K_DOOR.y, 0, [[0, stand()], [tSh - .1, stand({ shrug: 0 })], [tSh + .1, stand({ shrug: .9, hp: -.05 }), 'snap'], [tSh + .6, stand({ shrug: 0 }), 'out']]); K.face = KFL(T);
  use(EL, EL_DOOR.x + .1, EL_DOOR.y + .32, Math.PI, [[0, stand({ LH: [.2, .2, .95] })]]); EL.mugIn = 'L';
  lookF(V3(-1.5, .45, 1.6), V3(-3.15, 1.0, 1.6), 34);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => whipSide((T - 22.13) / .24, -1) };
};
// ---------------------------------------------------------------- s012 (22.37-26.01) inside: "I've spent five years trying to prove this story." the calendar with five years crossed off
SH.c10_s012 = (T, u) => {
  elLook(T);
  use(EL, -.2, 3.4, -.5 + .3 * Math.sin(u * .9), walk(22.3, 0, 4, .35, .7, { LH: [.25, .2, 1.1], RH: [.05, -.23, .71] })); EL.mugIn = null;
  use(K, -1.8, 1.6, .7, [[0, stand()]]); K.face = 'serious';
  lookF(V3(-1.2, .3, 1.55), V3(.8, 4.1, 1.45), 30);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { const tF = wt('five', 22.8); if (T > tF) { const c = proj(V3(1.95, 4.4, .95)); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 4 * PX; g.beginPath(); g.ellipse(c[0], c[1], 90 * PX, 70 * PX, 0, 0, Math.PI * 2 * ss((T - tF) / .4)); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s013 (26.01-27.81) "I've spent a hundred." the cube with the smiling robot doodle lands beside her mug (the thud on "hundred")
SH.c10_s013 = (T, u) => {
  elLook(T);
  const tH = wt('hundred', 26.4), cp = V3(2.5, 1.95, .825);
  use(K, 1.9, 1.75, 0, [[0, stand({ RH: [.4, -.15, 1.0], cR: 1 })], [tH - .12, stand({ RH: [.55, -.1, .95], cR: 1, lean: .15 })], [tH, stand({ RH: [.6, -.1, .88], cR: .2, lean: .2 }), 'snap'], [27.81, stand({ RH: [.4, -.15, .85], cR: .2, lean: .12 }), 'out']]); K.face = KFL(T); K.motion = false;
  lookF(V3(2.15, 1.55, 1.05), cp.clone().add(V3(0, .05, .02)), 40);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], post: () => { CUBE.visible = true; if (T < tH) CUBE.position.copy(K.W.wrR).add(V3(0, 0, -.06)); else CUBE.position.copy(cp); CUBE.rotation.set(0, 0, .3); },
    after: () => { if (T > tH) { const c = proj(cp.clone().add(V3(-.036, 0, 0))); g.save(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 2 * PX; g.strokeRect(c[0] - 12 * PX, c[1] - 12 * PX, 24 * PX, 18 * PX); g.beginPath(); g.arc(c[0], c[1] - 2 * PX, 5 * PX, .2, Math.PI - .2); g.stroke(); g.restore(); }
      if (T >= tH && T < tH + .07) { const c = proj(cp); hitSpark(c[0], c[1], .02, .4, 82); } } };
};
// ---------------------------------------------------------------- s014 (27.81-31.13) "…Okay. A hundred. Sure." the laugh; on "Sure." Kael ducks in: the white "8 FT" mark; her cup freezes; the lamp swings
SH.c10_s014 = (T, u) => {
  const tSure = wt('sure', 29.9);
  elLook(T, { swing: T > tSure + .5 ? .45 : .18 }); EA.door.rotation.z = -1.6;
  use(EL, 1.4, 2.2, Math.PI - .3, [[0, stand({ LH: [.3, .12, 1.1], cL: .8, RH: [.05, -.23, .71] })], [29.0, stand({ LH: [.3, .12, 1.1], cL: .8, lean: -.04, hp: -.08 }), 'out'], [tSure, stand({ LH: [.3, .12, 1.15], cL: .8 })], [tSure + .3, stand({ LH: [.3, .12, 1.15], cL: .8, hyw: -.9 }), 'snap']]); EL.mugIn = 'L';
  const ka = V3(-2.6, .98, 0), duck = ss((T - tSure) / .5);
  use(KA, ka.x - .3 + .6 * duck, ka.y, 0, [[0, tkAt(0, { hz: .9 - .12 * (1 - duck), lean: .5 * (1 - duck) + .1, hp: .3, LH: [.04, .25, .66], RH: [.04, -.25, .66] })]]); KA.root.visible = T > tSure - .2; KA.face = 'normal, level, grim';
  lookF(V3(2.4, 1.2, 1.5), V3(-1.2, 1.4, 1.7), 30);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { if (T > tSure + .2) { const c = proj(V3(-2.9, 1.5, 2.44)); tkChalk(g, '8 FT', c[0] + 60 * PX, c[1], 80 * PX, ss((T - tSure - .2) / .12), -.05, ss((T - tSure - .2) / .3)); }
    if (T > 30.85) { const q = (T - 30.85) / .28; g.save(); g.fillStyle = `rgba(200,160,60,${.6 * q})`; g.beginPath(); g.ellipse(w * (1.2 - 1.4 * q), h * .25, w * .3, h * .5, 0, 0, 7); g.fill(); g.restore(); } } };
};
// ---------------------------------------------------------------- s015 (31.13-34.67) pacing: "Tomorrow the Director speaks…" the laptop: SUMMIT — TOMORROW 10:00
SH.c10_s015 = (T, u) => {
  elLook(T, { swing: .3 });
  EA.monitors((c, W2, H2) => { for (let i = 0; i < 3; i++) { const x = i * W2 / 3; c.fillStyle = '#0a1424'; c.fillRect(x, 0, W2 / 3, H2); c.fillStyle = '#e8ecf4'; c.font = 'bold 34px sans-serif'; c.fillText(i === 1 ? 'SUMMIT — TOMORROW 10:00' : 'HELIX · KEYNOTE', x + 20, 150); } });
  use(EL, .4 + .9 * Math.sin(u * 1.2), 2.9, Math.cos(u * 1.2) > 0 ? 0 : Math.PI, walk(31.0, 0, 6, .32, .55, { LH: [.3, .2, 1.15], cL: .2 }));
  use(K, -1.6, 1.4, .5, [[0, stand()]]); K.face = 'serious';
  lookF(V3(-.6, .4, 1.5), V3(1.6, 2.6, 1.2), 30);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { const tT = wt('tomorrow', 31.2); const k = ss((T - tT) / .2); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(10,20,36,.9)'; g.fillRect(w * .58, h * .12, w * .36, h * .14); g.fillStyle = '#e8ecf4'; g.font = `800 ${34 * PX}px "DejaVu Sans", sans-serif`; g.fillText('SUMMIT — TOMORROW 10:00', w * .6, h * .21); g.restore(); } whipSide((T - 34.43) / .24, 1); } };
};
// ---------------------------------------------------------------- s016 (34.67-36.88) the wall of news feeds: the same summit stage, LIVE stickers
function feeds(c, W2, H2, T) { const nets = ['GNN', 'WORLD 24', 'NOVA', 'CITY ONE', 'ORBIT', 'PULSE']; for (let i = 0; i < 6; i++) { const x = (i % 3) * W2 / 3, y = ((i / 3) | 0) * H2 / 2, ww = W2 / 3 - 6, hh = H2 / 2 - 6; c.fillStyle = '#0b1730'; c.fillRect(x, y, ww, hh); c.fillStyle = '#1b2c58'; c.fillRect(x + ww * .2, y + hh * .3, ww * .6, hh * .5); c.fillStyle = '#8ad8ff'; c.fillRect(x + ww * .1, y + hh * .82, ww * .8, 4); c.fillStyle = '#dfe6f2'; c.fillRect(x + ww * .47, y + hh * .5, ww * .06, hh * .3);
  c.fillStyle = '#c81e1e'; c.fillRect(x + 8, y + 8, 60, 24); c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.fillText('LIVE', x + 14, y + 27); c.fillText(nets[i], x + 80, y + 27); } }
SH.c10_s016 = (T, u) => {
  elLook(T, { swing: .3 }); EA.monitors((c, W2, H2) => feeds(c, W2, H2, T));
  lookF(V3(1.4, 2.2, 1.5), V3(2.72, 2.2, 1.6), 30 + 10 * eio(u / 2.2));
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { g.save(); g.globalAlpha = .9; const cw = w * .9, ch = h * .7; g.translate(w * .05, h * .12); const c2 = document.createElement('canvas'); c2.width = 900; c2.height = 450; feeds(c2.getContext('2d'), 900, 450, T); g.drawImage(c2, 0, 0, cw, ch); g.restore(); } };
};
// ---------------------------------------------------------------- s017 (36.88-38.96) push in: EXPECTED VIEWERS rolls 1,000,000 … 40,000,000 (the purple odometer)
SH.c10_s017 = (T, u) => {
  elLook(T, { swing: .25 }); EA.monitors((c, W2, H2) => feeds(c, W2, H2, T));
  lookF(V3(1.6, 2.2, 1.5), V3(2.72, 2.2, 1.55), 34 + 14 * eio(u / 2.08));
  const tW = wt('watching', 37.6), q = eio((T - 36.95) / (tW + .5 - 36.95)), n = Math.round(1e6 + 39e6 * q);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { g.save(); g.fillStyle = 'rgba(8,6,18,.75)'; g.fillRect(w * .18, h * .36, w * .64, h * .3); g.fillStyle = '#c8b8ff'; g.font = `700 ${34 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('EXPECTED VIEWERS', w / 2, h * .44);
    g.fillStyle = '#a070ff'; g.shadowColor = '#a070ff'; g.shadowBlur = 24 * PX; g.font = `900 ${96 * PX}px "DejaVu Sans Mono", monospace`; g.fillText(n.toLocaleString('en-US'), w / 2, h * .6); g.restore(); } };
};
// ---------------------------------------------------------------- s018 (38.96-42.77) the red-string wall: ANONYMOUS LEAK pinned; covered by HELIX: FAKE NEWS; a red X
SH.c10_s018 = (T, u) => {
  elLook(T, { swing: .2 });
  const tL = wt('leak', 39.6), tF = wt('fake', 41.6);
  lookF(V3(.9, 3.0, 1.55), V3(.9, 4.44, 1.5), 34);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => {
    if (T > tL) paperUI(w * .42, h * .45, 340 * PX, 150 * PX, (c, pw, ph) => { c.fillStyle = '#1a1a1a'; c.font = `800 ${34 * PX}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; c.fillText('ANONYMOUS', 0, -10 * PX); c.fillText('LEAK', 0, 34 * PX); c.fillStyle = '#e02020'; c.beginPath(); c.arc(0, -ph / 2 + 10 * PX, 9 * PX, 0, 7); c.fill(); }, -.05 + .02 * Math.exp(-(T - tL) * 10));
    if (T > tF) { paperUI(w * .48, h * .5, 420 * PX, 190 * PX, (c, pw, ph) => { c.fillStyle = '#16244a'; c.fillRect(-pw / 2, -ph / 2, pw, 50 * PX); c.fillStyle = '#fff'; c.font = `800 ${28 * PX}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; c.fillText('THE DAILY ORBIT', 0, -ph / 2 + 34 * PX); c.fillStyle = '#111'; c.font = `900 ${40 * PX}px "DejaVu Sans", sans-serif`; c.fillText('HELIX: FAKE NEWS', 0, 40 * PX); }, .04);
      const k = ss((T - tF - .35) / .2); g.save(); g.strokeStyle = '#e02020'; g.lineWidth = 14 * PX; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * .32, h * .3); g.lineTo(w * .32 + w * .32 * k, h * .3 + h * .4 * k); g.stroke(); if (k > .5) { const k2 = (k - .5) * 2; g.beginPath(); g.moveTo(w * .64, h * .3); g.lineTo(w * .64 - w * .32 * k2, h * .3 + h * .4 * k2); g.stroke(); } g.restore(); }
    whipSide((T - 42.53) / .24, 1); } };
};
// ---------------------------------------------------------------- s019 (42.77-44.32) a police badge photo on the wall; its patch circled in white chalk on "police"
SH.c10_s019 = (T, u) => {
  elLook(T, { swing: .2 });
  const tP = wt('police', 43.5);
  lookF(V3(-.6, 3.1, 1.6), V3(-.6, 4.44, 1.6), 36);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { paperUI(w * .5, h * .48, 360 * PX, 260 * PX, (c, pw, ph) => { c.fillStyle = '#2a3a5a'; c.fillRect(-pw / 2 + 14 * PX, -ph / 2 + 14 * PX, pw - 28 * PX, ph - 28 * PX); c.fillStyle = '#c8a040'; c.beginPath(); c.moveTo(0, -60 * PX); c.lineTo(50 * PX, -30 * PX); c.lineTo(40 * PX, 40 * PX); c.lineTo(0, 70 * PX); c.lineTo(-40 * PX, 40 * PX); c.lineTo(-50 * PX, -30 * PX); c.closePath(); c.fill(); c.fillStyle = '#16244a'; c.font = `800 ${20 * PX}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; c.fillText('CITY PD', 0, 10 * PX); helixLogo417(c, 0, -20 * PX, 16 * PX, '#16244a'); }, .02);
    if (T > tP) { g.save(); g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 6 * PX; g.beginPath(); g.ellipse(w * .5, h * .48, 120 * PX, 110 * PX, .2, 0, Math.PI * 2 * ss((T - tP) / .35)); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s020 (44.32-45.82) memory flash (desaturated, grainy): the raid in his old flat, the cuff click
SH.c10_s020 = (T, u) => {
  const ud = A.root.userData; ud.key.intensity = .45; ud.hemi.intensity = .4; ud.fill.intensity = .35;
  const tC = wt('ends', 45.2);
  use(OFF, 2.9, 1.0, Math.PI, [[0, stand({ RH: [.4, -.12, 1.25], LH: [.35, .15, 1.2], cR: 1, cL: 1, lean: .1 })]]);
  lookF(V3(1.2, 1.2, 1.2), V3(2.9, 1.0, 1.4), 32);
  return { set: 'apt', bg: '#10141c', fog: null, base: '#cfd4ec', shade: [.46, .5, .7], after: () => { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.restore(); const r2 = rng(Math.floor(T * 30)); g.save(); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${r2() > .5 ? '255,255,255' : '0,0,0'},.18)`; g.fillRect(r2() * w, r2() * h, 3 * PX, 3 * PX); } g.restore(); vignette(.6);
    if (T >= tC && T < tC + .1) impactFrame(w / 2, h / 2, true, 83); } };
};
// ---------------------------------------------------------------- s022 (45.82-49.51) "So you decide to let the Director present the evidence himself." the laptop diagram; Kael's grin; the numbers montage
SH.c10_s022 = (T, u) => {
  elLook(T, { swing: .15 });
  const c1 = 48.2, tE = wt('evidence', 47.6);
  if (T < c1) {
    EA.monitors((c, W2, H2) => { c.fillStyle = '#0a1424'; c.fillRect(0, 0, W2, H2); });
    use(K, 2.0, 2.0, 0, [[0, stand({ RH: [.5, -.1, .9], LH: [.5, .1, .9], cR: .4, cL: .4, lean: .12 })]]); K.face = 'serious';
    use(EL, 1.6, 2.9, -.6, [[0, stand({ LH: [.3, .12, 1.1], cL: .8 })]]); EL.mugIn = 'L';
    use(KA, .8, 1.4, .3, [[0, tkAt(0, { hz: .9, lean: .2, hp: .4, LH: [.04, .25, .66], RH: [.04, -.25, .66] })]]); KA.face = T > tE ? 'happy, level, smile' : 'normal, level, grim'; KA.live = { open: 0, blink: blinkAt(T, 6) };
    lookF(V3(1.2, 1.1, 1.6), V3(2.4, 2.4, 1.0), 30);
  } else lookF(V3(1.0, .8, 1.6), V3(2.72, 2.2, 1.4), 34);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => {
    if (T < c1) { const k = ss((u - .3) / .3); g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(10,20,36,.92)'; g.fillRect(w * .55, h * .1, w * .4, h * .42); g.strokeStyle = '#8ad8ff'; g.lineWidth = 3 * PX; g.strokeRect(w * .6, h * .15, w * .3, h * .12); g.strokeRect(w * .72, h * .32, w * .06, h * .1); g.fillStyle = '#dfe6f2'; g.font = `700 ${20 * PX}px "DejaVu Sans", sans-serif`; g.fillText('SCREEN', w * .7, h * .22); g.fillText('PODIUM', w * .715, h * .46); const rr = ss((u - .8) / .4); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5 * PX; g.beginPath(); g.ellipse(w * .75, h * .21, w * .18, h * .1, 0, 0, Math.PI * 2 * rr); g.stroke(); g.restore(); }
    else { const nums = ['12', '48', '140'], i = Math.min(2, Math.floor((T - c1) / .43)), k = ((T - c1) % .43) / .43; g.save(); g.fillStyle = 'rgba(8,6,18,.6)'; g.fillRect(0, 0, w, h); g.fillStyle = '#a070ff'; g.shadowColor = '#a070ff'; g.shadowBlur = 24 * PX; g.font = `900 ${160 * PX * (1 + .2 * (1 - k))}px "DejaVu Sans Mono", monospace`; g.textAlign = 'center'; g.fillText(nums[i] + '…', w / 2, h * .58); g.restore(); } } };
};
// ---------------------------------------------------------------- s023 (49.51-51.47) "What if they recognize you?" he shrugs into the jacket; the shoulder seam rips; the dead bracelet glows once through the sleeve
SH.c10_s023 = (T, u) => {
  elLook(T, { swing: .12 });
  const tRip = wt('what', 49.5) + .05, tGlow = 50.6;
  use(K, -.4, 2.2, -.4, [[0, stand({ RH: [-.1, -.3, 1.3], LH: [.1, .25, .8], shrug: .4 })], [tRip - .1, stand({ RH: [-.05, -.32, 1.45], LH: [.1, .25, .8], shrug: .6 })], [tRip + .15, stand({ RH: [.05, -.24, .72], LH: [.05, .24, .72], shrug: .2, twist: .2 }), 'snap'], [51.4, stand({ twist: .1 }), 'out']]); K.face = 'serious'; K.seam = T > tRip;
  use(EL, 1.3, 1.6, Math.PI - .2, [[0, stand({ LH: [.3, .12, 1.1], cL: .8 })]]); EL.mugIn = 'L';
  lookF(V3(.4, .3, 1.55), V3(-.3, 2.2, 1.35), 32);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6], after: () => { if (T > tRip && T < tRip + .1) { const c = proj(headOf(K).add(V3(.1, -.18, -.3))); hitSpark(c[0], c[1], .02, .35, 84); }
    const ga = Math.max(0, 1 - Math.abs(T - tGlow) / .3); if (ga > 0) { const c = proj(K.W.wrL.clone().multiplyScalar(1)); g.save(); g.strokeStyle = `rgba(255,255,255,${ga})`; g.lineWidth = 3 * PX; g.shadowColor = '#fff'; g.shadowBlur = 16 * PX; g.beginPath(); g.ellipse(c[0], c[1], 22 * PX, 12 * PX, .4, 0, 7); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s025 (51.47-53.11) two-shot, close, slow push: "That's the whole idea."
SH.c10_s025 = (T, u) => {
  elLook(T, { swing: .1 });
  use(K, -.1, 2.0, -.1, [[0, stand({ hyw: .6 })]]); K.face = KFL(T);
  use(EL, .8, 2.05, Math.PI + .1, [[0, stand({ LH: [.3, .12, 1.1], cL: .8, hyw: -.2 })]]); EL.mugIn = 'L';
  const q = eio(u / 1.64);
  lookF(V3(.35, .6 + .3 * q, 1.6), V3(.35, 2.05, 1.55), 32 + 6 * q);
  return { set: 'ea', bg: '#0a0c14', fog: null, base: '#ffe8d4', shade: [.48, .46, .6] };
};
