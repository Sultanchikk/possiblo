// =================== c11 stage: the title fight with open eyes (rounds 1-2), the corner, "Son, open your eyes" ===================
// World as c01 (stage.js there): ring canvas floor y FL = 900, Kirito's blue corner on the left (post x 180), Dex's on the right.
GLOVES.dexRosin = { base: '#f0d6d0', sh: '#c4868a', rim: '#ffffff', cuff: '#1d1a26', lace: '#d8283a' };   // red leather caked in white rosin: pink-white, red at the creases   // red gloves pushed into the rosin box: caked white
// Kirito, eyes OPEN (rounds 1-2): guard KQ0 from c01; eyes dart from flash to flash
function kirOpen(q, o = {}) { return toPose(q, Object.assign({ faceFn: faceRubber, yaw: 0.5, emo: 'look', plaster: 'cheekStars', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true }, o)); }
const dartAt = (t, seed = 0) => { const k = Math.floor(t * 7 + seed); return [[-0.6, -0.5], [0.7, -0.6], [0.2, -0.8], [-0.8, -0.3], [0.5, -0.2], [0.9, -0.7], [-0.3, -0.9]][((k % 7) + 7) % 7]; };
// a cut over the near eyebrow after round one: a red gash, a thin run of blood down past the eye, a butterfly strip
function browCut(amt = 1, extra) { return (ctx, R, t, o) => { if (extra) extra(ctx, R, t, o); if (amt <= 0) return;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.0, 0, 7); ctx.clip();
  ctx.beginPath(); ctx.moveTo(EX[1] - 0.026, EY - 0.05); ctx.quadraticCurveTo(EX[1], EY - 0.058, EX[1] + 0.03, EY - 0.046); wl(ctx, 0.007, '#c4122a'); ctx.stroke(); wl(ctx, 0.0025, '#ff6a7a'); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(EX[1] + 0.022, EY - 0.046); ctx.quadraticCurveTo(EX[1] + 0.034, EY - 0.01, EX[1] + 0.03, EY + 0.03 * amt); wl(ctx, 0.006, 'rgba(196,18,42,.9)'); ctx.stroke();
  ctx.beginPath(); ctx.arc(EX[1] + 0.03, EY + 0.032 * amt, 0.005, 0, 7); ctx.fillStyle = '#c4122a'; ctx.fill(); ctx.restore(); }; }
// Dex in his guard (far arm = the right hand, shoulder in front of the neck); o merges into the pose
const DG = { hx: 0.08, hy: -0.4, lean: 0.14, fFx: -0.08, fBx: 0.22, hFx: 0.24, hFy: -0.72, hBx: 0.3, hBy: -0.7, tilt: -0.03, dy: 0 };
function dexG(q, o = {}) { return toPose(Object.assign({}, DG, q), Object.assign({ faceFn: faceRubber, yaw: 0.55, pitch: 0.08, emo: 'angry', acc: 'band', gloves: 'dex', noContact: true, armFOver: true, armBOver: true, headFx: dexNose(0), shBOff: [-0.035, 0.03] }, o)); }
// referee pieces from c01 (refHead, bowTie, refBody); counting hand: fingers up
function refQ(q, o = {}) { return toPose(Object.assign({ hx: 0.02, hy: -0.42, lean: 0.12, fFx: -0.12, fBx: 0.14, hFx: 0.2, hFy: -0.52, hBx: 0.26, hBy: -0.5, tilt: 0.05 }, q), Object.assign({ faceFn: faceRubber, yaw: 0.3, emo: 'look', noContact: true, noHood: true, noPocket: true, headFx: refHead, neckFx: bowTie, bodyFx: refBody, armFOver: false, armBOver: false }, o)); }
// fingers held up (count): a hand drawn as a fist with n white-rimmed fingers (handFx)
function countHand(n, which = 'B') { return (ctx, fc, fu, o, back) => { if ((which === 'B') !== back) return; ctx.save(); ctx.translate(fc.x, fc.y);
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.28; ctx.save(); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.roundRect(-0.006, -0.06, 0.012, 0.05, 0.006); ctx.fillStyle = '#25222c'; ctx.fill(); wl(ctx, 0.004, C.line); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }; }
// the corner stool (black, four splayed legs) and the spit bucket (blue plastic, towel over the rim)
function stool(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 70, 12, 0, 0, 7); ctx.fill();
  wl(ctx, 8, '#16141c'); for (const [a, b] of [[-36, -60], [36, 60], [-14, -24], [14, 24]]) line2(ctx, a, -104, b, 0);
  ctx.beginPath(); ctx.roundRect(-56, -124, 112, 24, 8); ctx.fillStyle = grad(ctx, 0, -124, 0, -100, [[0, '#3a3648'], [1, '#16141c']]); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-48, -122, 96, 3); ctx.restore(); }
function spitBucket(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-44, -100); ctx.lineTo(44, -100); ctx.lineTo(36, 0); ctx.lineTo(-36, 0); ctx.closePath(); ctx.fillStyle = grad(ctx, -44, 0, 44, 0, [[0, '#1e3a8a'], [0.4, '#3a6ad8'], [1, '#14286a']]); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -100, 44, 10, 0, 0, 7); ctx.fillStyle = '#0c1430'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f0ece4'; ctx.beginPath(); ctx.moveTo(-46, -104); ctx.quadraticCurveTo(-20, -110, 10, -102); ctx.lineTo(4, -50); ctx.quadraticCurveTo(-20, -40, -40, -60); ctx.closePath(); ctx.fill(); wl(ctx, 2, 'rgba(0,0,0,.5)'); ctx.stroke(); ctx.restore(); }
// the rosin box: a shallow wooden tray of white powder
function rosinBox(ctx, x, y, s, dust = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-80, -40, 160, 40); wl(ctx, 3, C.line); ctx.strokeRect(-80, -40, 160, 40); ctx.fillStyle = '#a87e54'; ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(80, -40); ctx.lineTo(70, -56); ctx.lineTo(-70, -56); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f2eee6'; ctx.beginPath(); ctx.ellipse(0, -46, 66, 8, 0, 0, 7); ctx.fill();
  if (dust > 0) { const r = rng(9); for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * 160, -50 - r() * 90 * dust, 3 + r() * 6, 0, 7); ctx.fillStyle = `rgba(255,252,246,${0.6 * (1 - dust * 0.5)})`; ctx.fill(); } }
  ctx.restore(); }
// the timekeeper's bell on its stand (ringside), the hammer hand
function bellStand(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-90, -20, 180, 20); wl(ctx, 3, C.line); ctx.strokeRect(-90, -20, 180, 20);
  ctx.beginPath(); ctx.arc(0, -70, 60, Math.PI, 0); ctx.lineTo(60, -60); ctx.lineTo(-60, -60); ctx.closePath(); ctx.fillStyle = grad(ctx, -60, 0, 60, 0, [[0, '#8a6a1a'], [0.35, '#ffe08a'], [0.6, '#c9a03a'], [1, '#6a4a10']]); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  ctx.fillStyle = '#5a3a10'; ctx.fillRect(-8, -60, 16, 40); ctx.restore(); }
Object.assign(EMO_G, {
  wide:  { lid: [-0.85, -0.85], open: 1.14, pupil: 0.6, look: [0, 0], brow: { y: -0.07, inner: -0.01, outer: 0.004, arch: 0.012 }, mouth: 'line' },
  doubt: { lid: [-0.45, -0.3], open: 1, pupil: 0.9, look: [0.3, 0.3], brow: { y: -0.06, inner: -0.014, outer: 0.006, arch: 0.004, raiseR: 0.012 }, mouth: 'line' },
});
