// =================== proto/lib/cast.js: the film's people on the approved rig ===================
// Gloves, blindfold, palettes and head/neck/body pieces for every character of the film (shots/BIBLE.md).
// A character = hero() + a palette (withPalette) + hooks: headUnder (behind the head), headBack/headFx (on the head), neckFx, bodyFx.
const GLOVES = {
  kirito: { base: '#f3f0f7', sh: '#b9b0c9', rim: '#ffd9c2', cuff: '#6b40c9', lace: '#2c1760' },
  dex:    { base: '#d8283a', sh: '#8e1022', rim: '#ffb0a0', cuff: '#1d1a26', lace: '#f3f0f7' },
};
function glove(ctx, fc, fu, o, back, kind) {
  const G = GLOVES[kind]; const ang = Math.atan2(fu.y, fu.x);
  ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(ang);
  const cuff = c => c.roundRect(-0.062, -0.03, 0.036, 0.06, 0.01);
  part(ctx, cuff, o, G.cuff, C.line, G.rim, 0.012, 0.004);
  wl(ctx, 0.003, G.lace); line2(ctx, -0.05, -0.02, -0.04, 0.02); line2(ctx, -0.04, -0.02, -0.05, 0.02);
  const body = c => { c.moveTo(-0.03, -0.036); c.bezierCurveTo(0.0, -0.058, 0.05, -0.05, 0.056, -0.008); c.bezierCurveTo(0.06, 0.036, 0.02, 0.05, -0.008, 0.046); c.bezierCurveTo(-0.03, 0.044, -0.036, 0.02, -0.03, -0.036); c.closePath(); };
  part(ctx, body, o, back ? G.sh : G.base, G.sh, G.rim, 0.026, 0.008);
  const thumb = c => c.ellipse(0.0, 0.034, 0.022, 0.013, 0.25, 0, 7);
  part(ctx, thumb, o * 0.8, back ? G.sh : G.base, G.sh, G.rim, 0.01, 0.004);
  ctx.beginPath(); ctx.ellipse(0.022, -0.03, 0.018, 0.007, 0.2, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  wl(ctx, 0.004, 'rgba(0,0,0,.35)'); ctx.beginPath(); ctx.arc(0.012, 0.0, 0.03, -1.0, 0.9); ctx.stroke();
  if (kind === 'dex' && CAST.tally && back) {   // 21 tally marks in black marker on the white wrist tape wrapped above the cuff
    const tape = cc => { cc.moveTo(-0.2, -0.03); cc.lineTo(-0.062, -0.032); cc.lineTo(-0.06, 0.03); cc.lineTo(-0.198, 0.031); cc.lineTo(-0.195, 0.012); cc.lineTo(-0.201, 0.0); cc.closePath(); };
    ctx.beginPath(); tape(ctx); ctx.fillStyle = '#efe9df'; ctx.fill(); wl(ctx, 0.003, C.line); ctx.stroke();
    ctx.save(); ctx.beginPath(); tape(ctx); ctx.clip(); wl(ctx, 0.0012, 'rgba(120,110,100,.35)'); for (const yy of [-0.012, 0.01]) line2(ctx, -0.155, yy, -0.06, yy + 0.002);
    ctx.lineCap = 'round'; wl(ctx, 0.0028, '#16121c');
    for (let i = 0; i < 21; i++) { const gI = Math.floor(i / 5), k = i % 5, x0 = -0.188 + gI * 0.027, x = x0 + k * 0.0045, j = Math.sin(i * 7.3) * 0.0012;
      if (k === 4) line2(ctx, x0 - 0.003, 0.016, x0 + 0.017, -0.018); else line2(ctx, x + j, -0.019, x - j, 0.017); }
    ctx.restore();
  }
  ctx.restore();
}
function blindfold(ctx, R, t, o, flap = 1) {
  const y0 = EY - 0.036, y1 = EY + 0.034;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
  const band = c => { c.moveTo(-R * 1.1, y0 + 0.012); c.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); c.lineTo(R * 1.1, y1 + 0.006); c.quadraticCurveTo(0, y1 + 0.02, -R * 1.1, y1 + 0.006); c.closePath(); };
  ctx.beginPath(); band(ctx); ctx.fillStyle = '#17141d'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx); ctx.clip();
  ctx.fillStyle = 'rgba(255,158,99,.55)'; ctx.fillRect(R * 0.86, y0 - 0.02, 0.03, 0.1);
  wl(ctx, 0.0035, 'rgba(120,100,150,.5)'); for (const k of [0.3, 0.62]) { ctx.beginPath(); ctx.moveTo(-R, lerp(y0, y1, k) + 0.01); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.006, R, lerp(y0, y1, k) + 0.01); ctx.stroke(); }
  ctx.restore(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0 + 0.012); ctx.quadraticCurveTo(0, y0 - 0.012, R * 1.1, y0 + 0.012); wl(ctx, o * 0.8, C.line); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y1 + 0.006); ctx.quadraticCurveTo(0, y1 + 0.02, R * 1.1, y1 + 0.006); ctx.stroke(); ctx.restore();
  const kx = -R * 0.97, ky = (y0 + y1) / 2;
  for (const [len, ph, dy] of [[0.26, 0, -0.01], [0.21, 1.7, 0.03]]) {
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(P(kx - u * len, ky + dy * u * 3 + u * 0.03 + Math.sin(t * 9 * flap + ph - u * 5) * 0.022 * u * flap)); }
    const tail = c => { const L = [], Rr = []; pts.forEach((q, i) => { const w = lerp(0.022, 0.012, i / 10); L.push(P(q.x, q.y - w / 2)); Rr.push(P(q.x, q.y + w / 2)); }); c.moveTo(L[0].x, L[0].y); L.forEach(q => c.lineTo(q.x, q.y)); c.lineTo(pts[10].x - 0.008, pts[10].y + 0.004); for (let i = Rr.length - 1; i >= 0; i--) c.lineTo(Rr[i].x, Rr[i].y); c.closePath(); };
    part(ctx, tail, o * 0.9, '#1d1a24', '#0b0a0e', '#ff9e63', 0.008, 0.004);
  }
  const knot = c => c.ellipse(kx + 0.004, ky, 0.02, 0.026, 0.3, 0, 7); part(ctx, knot, o * 0.9, '#1d1a24', '#0b0a0e', '#ff9e63', 0.01, 0.004);
}
function withPalette(over, fn) { const keep = {}; for (const k in over) { keep[k] = C[k]; C[k] = over[k]; } try { return fn(); } finally { Object.assign(C, keep); } }
const CAST = { tally: false };
const DEX_PAL = { hood: '#2a2733', hoodSh: '#16141c', hoodRim: '#ff8a6a', hoodRib: '#d8283a', hoodLine: 'rgba(0,0,0,.6)', hoodHi: 'rgba(255,140,140,.35)', hoodPocket: '#24212c', hoodIn: '#0c0b10', jean: '#8e1022', jeanSh: '#5a0a16', jeanRim: '#ff9a8a', shoe: '#2a2733', shoeSh: '#16141c', sole: '#d8283a' };
// Nana: teal cardigan, charcoal wool skirt-trousers, soft slippers
const NANA_PAL = { hood: '#2f8a86', hoodSh: '#1d5c5a', hoodRim: '#ffcf9e', hoodRib: '#277572', hoodLine: 'rgba(8,40,40,.7)', hoodHi: 'rgba(190,255,240,.35)', hoodPocket: '#2a7c78', hoodIn: '#123a38', jean: '#4a4550', jeanSh: '#2e2a33', jeanRim: '#c9a89a', shoe: '#6a4a5a', shoeSh: '#45303b', sole: '#d8c8c0' };
// referee: pale blue shirt, black trousers
const REF_PAL = { hood: '#a9c6e6', hoodSh: '#7a98bd', hoodRim: '#ffffff', hoodRib: '#a9c6e6', hoodLine: 'rgba(40,60,100,.55)', hoodHi: 'rgba(255,255,255,.5)', hoodPocket: '#9dbadc', hoodIn: '#5a7090', jean: '#1c1b22', jeanSh: '#0f0e13', jeanRim: '#7a7f9a', shoe: '#121116', shoeSh: '#08080b', sole: '#2a2a30' };
const DOC_PAL = { hood: '#f1f2f4', hoodSh: '#c4c9d3', hoodRim: '#ffffff', hoodRib: '#e6e8ec', hoodLine: 'rgba(90,100,120,.55)', hoodHi: 'rgba(255,255,255,.8)', hoodPocket: '#e9ebef', hoodIn: '#9aa3b3', jean: '#3a4660', jeanSh: '#262f42', jeanRim: '#aab4cc' };

// ---- Kirito pieces ----
// 3-4 single hairs lifting off the ear in the wind of the glove (head-local; ear sits on the back half of the head, -x)
function kiritoHairs(amt, t, fall = 0) {
  return (ctx, R) => {
    if (amt <= 0 && fall <= 0) return;
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const a = Math.PI * (1.02 + i * 0.05), x0 = Math.cos(a) * R * 0.99, y0 = Math.sin(a) * R * 0.99 - R * 0.25, L = R * (0.32 + 0.06 * i) * Math.max(amt, 0.3);
      const wv = Math.sin(t * 6 + i * 1.7) * 0.15 * amt;
      const path = () => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - L * 0.55, y0 - L * (0.5 + 0.1 * i) * amt, x0 - L * (0.95 + wv), y0 - L * (0.25 + 0.2 * i) * amt + L * 0.2 * (1 - amt)); };
      wl(ctx, R * 0.03, '#0a0810'); path(); ctx.stroke(); wl(ctx, R * 0.011, 'rgba(255,236,210,.85)'); path(); ctx.stroke();
    }
    ctx.restore();
  };
}
// mouthguard (purple, his colour) seen when the mouth opens
function mouthguardFace(open) {
  return (ctx, R, emo, t) => {
    const G = EMO_G.closedGrim;
    EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, G, RUBBER); });
    const mx = 0.004, my = MY, W2 = RUBBER.mw, h = 0.004 + open * 0.03;
    ctx.beginPath(); ctx.moveTo(mx - W2 * 0.8, my); ctx.quadraticCurveTo(mx, my - 0.006 - h * 0.15, mx + W2 * 0.8, my); ctx.quadraticCurveTo(mx + W2 * 0.55, my + h, mx, my + h * 1.05); ctx.quadraticCurveTo(mx - W2 * 0.55, my + h, mx - W2 * 0.8, my); ctx.closePath();
    ctx.fillStyle = '#2a0c18'; ctx.fill(); ctx.save(); ctx.clip();
    ctx.beginPath(); ctx.roundRect(mx - W2 * 0.75, my - 0.01, W2 * 1.5, 0.012 + h * 0.35, 0.006); ctx.fillStyle = '#7b4ae0'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(mx - W2 * 0.6, my - 0.008, W2 * 1.1, 0.003);
    ctx.beginPath(); ctx.roundRect(mx - W2 * 0.7, my + h * 0.75, W2 * 1.4, 0.01 + h * 0.3, 0.006); ctx.fillStyle = '#6a3cc8'; ctx.fill(); ctx.restore();
    wl(ctx, 0.0055); ctx.stroke();
  };
}
// ---- Nana pieces: grey perm with a bun, round gold glasses on a cord, a hearing aid in each ear ----
function nanaUnder(ctx, R) {   // the bun at the back of the head + curls framing it
  const bun = c => c.ellipse(-R * 0.98, -R * 0.42, R * 0.36, R * 0.32, 0.3, 0, 7);
  part(ctx, bun, 0.009, '#b9b4bf', '#7f7a88', '#fff4e6', 0.03, 0.01);
  wl(ctx, 0.003, 'rgba(90,85,100,.8)'); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-R * 0.98, -R * 0.42, R * (0.1 + k * 0.08), 0.5 + k, 3 + k); ctx.stroke(); }
}
function nanaHead(o = {}) {
  return (ctx, R, t, oo) => {
    if (o.back) {   // seen from behind: a soft grey perm, a bumpy curl silhouette spilling past the skull and over the nape
      const r = rng(23), bumps = []; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2 + 0.1; bumps.push([Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9 + (Math.sin(a) > 0.3 ? R * 0.08 : 0), R * (0.2 + r() * 0.05)]); }
      const inner = []; for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, rr = R * Math.sqrt(r()) * 0.72; inner.push([Math.cos(a) * rr, Math.sin(a) * rr, R * (0.17 + r() * 0.06)]); }
      ctx.fillStyle = C.line; for (const [x, y, q] of bumps) { ctx.beginPath(); ctx.arc(x, y, q + R * 0.05, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, R * 0.95, 0, 7); ctx.fill();
      const base = grad(ctx, -R * 0.5, -R, R * 0.4, R * 1.1, [[0, '#c9c4d0'], [0.6, '#9a95a4'], [1, '#625d6c']]);
      ctx.fillStyle = base; for (const [x, y, q] of bumps) { ctx.beginPath(); ctx.arc(x, y, q, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, R * 0.95, 0, 7); ctx.fill();
      // each curl: soft shadow under, light cap on top (light from above-left)
      for (const [x, y, q] of [...bumps, ...inner]) { const lit = 1 - (y / R + 1) / 2.4;
        ctx.beginPath(); ctx.arc(x + q * 0.12, y + q * 0.18, q * 0.95, 0.2, Math.PI - 0.2); wl(ctx, R * 0.035, `rgba(60,54,72,${0.22 + 0.2 * (1 - lit)})`); ctx.stroke();
        ctx.beginPath(); ctx.arc(x - q * 0.1, y - q * 0.12, q * 0.6, 3.5, 5.3); wl(ctx, R * 0.03, `rgba(250,246,252,${0.15 + 0.35 * lit})`); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, R * 1.05, Math.PI * 1.1, Math.PI * 1.7); wl(ctx, R * 0.03, 'rgba(255,244,225,.45)'); ctx.stroke();
    } else if (o.only !== 'aid') {
    // perm: a cap of grey curls over the top and back of the head
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.0, 0, 7); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-R * 1.1, R * 0.15); ctx.quadraticCurveTo(-R * 1.05, -R * 1.2, R * 0.2, -R * 1.08); ctx.quadraticCurveTo(R * 0.75, -R * 0.95, R * 0.9, -R * 0.52);
    ctx.quadraticCurveTo(R * 0.4, -R * 0.62, R * 0.05, -R * 0.56); ctx.quadraticCurveTo(-R * 0.45, -R * 0.5, -R * 0.55, R * 0.1); ctx.closePath();
    ctx.fillStyle = '#aaa5b2'; ctx.fill();
    const r = rng(17); for (let i = 0; i < 26; i++) { const a = Math.PI * (1.05 + r() * 0.75), rr = R * (0.62 + r() * 0.36); ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, R * (0.07 + r() * 0.05), 0, 7); ctx.fillStyle = r() < 0.5 ? '#c9c4d0' : '#8f8999'; ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, R * 1.0, Math.PI * 1.05, Math.PI * 1.85); wl(ctx, 0.004, 'rgba(255,244,225,.7)'); ctx.stroke();
    // glasses: round gold rims, a cord from the arm down to the neck
    if (o.glasses !== false) {
      wl(ctx, 0.0052, '#d9b25a'); for (const ex of EX) { ctx.beginPath(); ctx.arc(ex + 0.004, EY + 0.002, 0.03, 0, 7); ctx.stroke(); }
      line2(ctx, EX[0] + 0.004 + 0.03, EY, EX[1] + 0.004 - 0.03, EY); line2(ctx, EX[0] - 0.026, EY - 0.004, -R * 0.62, EY - 0.012);
      wl(ctx, 0.0022, '#c9a24a'); ctx.beginPath(); ctx.moveTo(-R * 0.62, EY - 0.008); ctx.quadraticCurveTo(-R * 0.85, R * 0.9, -R * 0.2, R * 1.45); ctx.stroke();
      ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#dfefff'; for (const ex of EX) { ctx.beginPath(); ctx.arc(ex + 0.004, EY + 0.002, 0.028, -2.4, -1.2); ctx.lineTo(ex + 0.004, EY + 0.002); ctx.fill(); } ctx.restore();
    }
    }
    // hearing aid: beige behind-the-ear shell, clear tube curling into the ear
    if (o.aid !== false) {
      const ax = o.back ? R * 0.9 : -R * 0.5, ay = -R * 0.12, k = o.aidK ?? 1;
      ctx.save(); ctx.translate(ax, ay); ctx.scale(k, k);
      const shell = c => { c.moveTo(-0.012, -0.03); c.quadraticCurveTo(-0.03, -0.006, -0.02, 0.03); c.quadraticCurveTo(-0.012, 0.04, -0.004, 0.03); c.quadraticCurveTo(-0.012, 0.0, 0.002, -0.026); c.closePath(); };
      part(ctx, shell, 0.003, '#e8cdb0', '#b8946e', '#fff4e4', 0.006, 0.003);
      ctx.beginPath(); ctx.moveTo(-0.004, -0.028); ctx.quadraticCurveTo(0.02, -0.036, 0.022, -0.012); ctx.quadraticCurveTo(0.022, 0.004, 0.012, 0.006); wl(ctx, 0.004, 'rgba(230,240,255,.85)'); ctx.stroke();
      wl(ctx, 0.0015, 'rgba(255,255,255,.9)'); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.012, 0.006, 0.005, 0, 7); ctx.fillStyle = '#d6b896'; ctx.fill();
      if (o.aidLed) { ctx.beginPath(); ctx.arc(-0.017, 0.022, 0.0028, 0, 7); ctx.fillStyle = `rgba(120,255,160,${o.aidLed})`; ctx.fill(); }
      ctx.restore();
    }
  };
}
function nanaBody(ctx, n, h, o, shF, shB) {   // cardigan: button band, two pockets, collar points
  wl(ctx, 0.004, 'rgba(8,40,40,.75)'); ctx.beginPath(); ctx.moveTo(n.x - 0.006, n.y + 0.03); ctx.quadraticCurveTo(n.x - 0.004, (n.y + h.y) / 2, h.x - 0.004, h.y + 0.01); ctx.stroke();
  for (let k = 0; k < 4; k++) { const y = lerp(n.y + 0.06, h.y - 0.02, k / 3), x = lerp(n.x - 0.002, h.x, k / 3); ctx.beginPath(); ctx.arc(x + 0.008, y, 0.0062, 0, 7); ctx.fillStyle = '#e9dcc4'; ctx.fill(); wl(ctx, 0.002, 'rgba(0,0,0,.6)'); ctx.stroke(); }
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(h.x + s * 0.04 - 0.022, h.y - 0.075, 0.044, 0.036, 0.006); ctx.fillStyle = 'rgba(20,80,78,.55)'; ctx.fill(); wl(ctx, 0.0025, 'rgba(8,40,40,.7)'); ctx.stroke(); }
  // knit texture: fine vertical ribs
  wl(ctx, 0.0015, 'rgba(255,255,255,.08)'); for (let k = -5; k <= 5; k++) line2(ctx, n.x + k * 0.012, n.y + 0.05, h.x + k * 0.012, h.y - 0.01);
}
function nanaNeckBack(ctx, n) {   // seen from behind: the cardigan's knit collar stands up round the neck
  const col = cc => { cc.moveTo(n.x - 0.052, n.y + 0.03); cc.quadraticCurveTo(n.x - 0.056, n.y - 0.03, n.x - 0.032, n.y - 0.062); cc.quadraticCurveTo(n.x, n.y - 0.072, n.x + 0.034, n.y - 0.06); cc.quadraticCurveTo(n.x + 0.058, n.y - 0.028, n.x + 0.054, n.y + 0.03); cc.closePath(); };
  ctx.beginPath(); col(ctx); ctx.fillStyle = '#2b827e'; ctx.fill(); wl(ctx, 0.008, C.line); ctx.stroke();
  ctx.save(); ctx.beginPath(); col(ctx); ctx.clip(); wl(ctx, 0.0035, 'rgba(8,46,46,.55)'); for (let k = -5; k <= 5; k++) line2(ctx, n.x + k * 0.01, n.y - 0.07, n.x + k * 0.011, n.y + 0.03);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(n.x - 0.06, n.y - 0.08, 0.12, 0.03); ctx.restore();
}
function nanaNeck(ctx, n) {   // blouse collar points over the cardigan
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(n.x, n.y + 0.012); ctx.lineTo(n.x + s * 0.04, n.y + 0.004); ctx.lineTo(n.x + s * 0.026, n.y + 0.042); ctx.closePath(); ctx.fillStyle = '#efe8f2'; ctx.fill(); wl(ctx, 0.0035, C.line); ctx.stroke(); }
}
// wrist wrap: a frayed black strip tied round the wrist (the old blindfold)
function wristWrap(ctx, x, y, s, ang, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.roundRect(-0.5, -0.55, 1.0, 1.1, 0.25); ctx.fillStyle = '#16131b'; ctx.fill(); wl(ctx, 0.06, '#050407'); ctx.stroke();
  wl(ctx, 0.035, 'rgba(120,105,140,.45)'); for (const k of [-0.25, 0.05, 0.32]) { ctx.beginPath(); ctx.moveTo(-0.46, k); ctx.quadraticCurveTo(0, k - 0.08, 0.46, k + 0.04); ctx.stroke(); }
  // knot + two frayed tails
  ctx.beginPath(); ctx.ellipse(0.1, 0.56, 0.2, 0.15, 0.3, 0, 7); ctx.fillStyle = '#1b1820'; ctx.fill(); wl(ctx, 0.05, '#050407'); ctx.stroke();
  for (const [dx, len, ph] of [[0.0, 1.1, 0], [0.22, 0.9, 1.4]]) {
    const sw = Math.sin(t * 2 + ph) * 0.06;
    ctx.beginPath(); ctx.moveTo(dx, 0.6); ctx.quadraticCurveTo(dx + 0.2 + sw, 0.6 + len * 0.5, dx + 0.05 + sw * 2, 0.6 + len); ctx.lineTo(dx + 0.2 + sw * 2, 0.6 + len - 0.05); ctx.quadraticCurveTo(dx + 0.34 + sw, 0.6 + len * 0.5, dx + 0.18, 0.6); ctx.closePath();
    ctx.fillStyle = '#1b1820'; ctx.fill(); wl(ctx, 0.04, '#050407'); ctx.stroke();
    wl(ctx, 0.02, 'rgba(60,55,70,.9)'); for (let k = 0; k < 4; k++) line2(ctx, dx + 0.06 + k * 0.04 + sw * 2, 0.6 + len - 0.02, dx + 0.05 + k * 0.05 + sw * 2.4, 0.6 + len + 0.12 + (k % 2) * 0.06);
  }
  ctx.restore();
}
// ---- referee: bald dome, grey horseshoe, big grey moustache, black bow tie ----
function refHead(ctx, R) {
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, -R * 0.35); ctx.quadraticCurveTo(-R * 0.7, -R * 0.25, -R * 0.5, R * 0.25); ctx.lineTo(-R * 1.1, R * 0.4); ctx.closePath(); ctx.fillStyle = '#9b97a4'; ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(R * 0.3, -R * 0.62, R * 0.22, R * 0.08, -0.5, 0, 7); ctx.fillStyle = 'rgba(255,240,230,.3)'; ctx.fill();
  const mo = c => { c.moveTo(-0.03, MY - 0.024); c.quadraticCurveTo(0.004, MY - 0.036, 0.04, MY - 0.024); c.quadraticCurveTo(0.052, MY - 0.004, 0.034, MY + 0.002); c.quadraticCurveTo(0.004, MY - 0.012, -0.026, MY + 0.002); c.quadraticCurveTo(-0.044, MY - 0.006, -0.03, MY - 0.024); c.closePath(); };
  part(ctx, mo, 0.004, '#bdb8c6', '#8a8494', '#ffffff', 0.006, 0.003);
}
function bowTie(ctx, n) {
  ctx.save(); ctx.translate(n.x + 0.002, n.y + 0.03);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.03, -0.014); ctx.lineTo(s * 0.03, 0.014); ctx.closePath(); ctx.fillStyle = '#111016'; ctx.fill(); wl(ctx, 0.003, '#000'); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 0.007, 0, 7); ctx.fillStyle = '#26232c'; ctx.fill();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -0.012); ctx.lineTo(s * 0.03, -0.02); ctx.lineTo(s * 0.012, 0.004); ctx.closePath(); ctx.fillStyle = '#eef3fa'; ctx.fill(); }
  ctx.restore();
}
function refBody(ctx, n, h) {   // shirt placket + buttons, black belt
  wl(ctx, 0.003, 'rgba(40,60,100,.6)'); line2(ctx, n.x, n.y + 0.04, h.x, h.y - 0.01);
  for (let k = 0; k < 4; k++) { const y = lerp(n.y + 0.07, h.y - 0.03, k / 3); ctx.beginPath(); ctx.arc(lerp(n.x, h.x, k / 3) + 0.004, y, 0.004, 0, 7); ctx.fillStyle = '#f6f8fb'; ctx.fill(); }
  ctx.fillStyle = '#121116'; ctx.fillRect(h.x - 0.072, h.y - 0.012, 0.142, 0.018); ctx.fillStyle = '#c9c4b0'; ctx.fillRect(h.x - 0.008, h.y - 0.01, 0.014, 0.014);
}

// ---- new faces for the film ----
Object.assign(EMO_G, {
  closed:     { shut: 1, brow: { y: -0.05, inner: 0.002, outer: 0, arch: 0.004 }, mouth: 'line' },
  closedGrim: { shut: 1, brow: { y: -0.044, inner: 0.012, outer: -0.006, arch: 0.0 }, mouth: 'grim' },
  closedSmirk:{ shut: 1, brow: { y: -0.05, inner: 0.004, outer: 0.0, arch: 0.004, raiseR: 0.016 }, mouth: 'smirkBig' },   // eyes still shut, one corner up
  shocked:    { lid: [-0.7, -0.7], open: 1.22, pupil: 0.42, look: [0, 0], brow: { y: -0.078, inner: -0.014, outer: 0.004, arch: 0.016 }, mouth: 'o' },
  closedGlow: { shut: 1, lidGlow: 1, brow: { y: -0.05, inner: 0.004, outer: 0, arch: 0.004 }, mouth: 'line' },
  open:       { lid: [-0.35, -0.35], open: 1.05, pupil: 0.8, look: [0, 0], brow: { y: -0.06, inner: -0.006, outer: 0.0, arch: 0.008 }, mouth: 'o' },
  dazzled:    { lid: [-0.1, -0.1], open: 1.0, pupil: 0.45, look: [0, 0], brow: { y: -0.064, inner: -0.01, outer: 0.0, arch: 0.01 }, mouth: 'o' },
  scream:     { lid: [-0.6, -0.4], open: 1.1, pupil: 0.8, look: [-0.4, 0], brow: { y: -0.04, inner: 0.016, outer: -0.01, arch: 0 }, mouth: 'scream' },
  look:       { lid: [-0.5, -0.5], open: 1, pupil: 0.95, look: [0, 0], brow: { y: -0.054, inner: 0.0, outer: 0, arch: 0.006 }, mouth: 'line' },
});
// a face whose eyes dart (pupil offset per frame): used for the open-eyed rounds
function faceDart(lookX, lookY, emo = 'look') { return (ctx, R, e, t) => { const G = Object.assign({}, EMO_G[emo], { look: [lookX, lookY] }); EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, G, RUBBER); }); mouthV2(ctx, G, RUBBER); }; }
// pain (hit) face from the approved prototype: squeezed eyes with creases, mouth dragged down
function faceHit(ctx, R, emo, t) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  EX.forEach((ex, i) => { const s = i ? 1 : -1;
    wl(ctx, 0.012, WH); ctx.beginPath(); ctx.moveTo(ex - 0.022, EY - 0.002 + s * 0.004); ctx.quadraticCurveTo(ex, EY + 0.006, ex + 0.022, EY - 0.002 - s * 0.004); ctx.stroke();
    wl(ctx, 0.005, WH); for (let k = 0; k < 2; k++) line2(ctx, ex + s * (0.028 + k * 0.004), EY - 0.012 + k * 0.014, ex + s * (0.04 + k * 0.004), EY - 0.016 + k * 0.02);
    wl(ctx, 0.009, WH); line2(ctx, ex - s * 0.024, EY - 0.03, ex + s * 0.02, EY - 0.044); });
  ctx.beginPath(); ctx.moveTo(-0.03, MY + 0.03); ctx.quadraticCurveTo(-0.004, MY - 0.022, 0.03, MY + 0.024); ctx.quadraticCurveTo(0.0, MY + 0.018, -0.03, MY + 0.03); ctx.closePath();
  ctx.fillStyle = '#2a0f14'; ctx.fill(); wl(ctx, 0.007, WH); ctx.stroke();
  ctx.restore();
}
// Dex's 13-year-old face for the dissolve (bigger eyes, no zigzag yet: a sneer)
const KID = { faceFn: faceRubber, emo: 'smug' };

// ---- pose keys (pose-to-pose) ----
const EASE = { io: eio, out: t => 1 - (1 - t) ** 3, in: t => t * t * t, lin: t => t, back: backOut, snap: t => clamp(t, 0, 1), hold: t => (t >= 1 ? 1 : 0) };
function keyed(t, K) {
  if (t <= K[0][0]) return { ...K[0][1] };
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) {
    const [a, A] = K[i - 1], [b, B, e] = K[i]; const u = EASE[e || 'io'](clamp((t - a) / (b - a), 0, 1));
    const o = { ...A }; for (const k in B) o[k] = (k in A && typeof B[k] === 'number') ? lerp(A[k], B[k], u) : (u < 1 && k in A ? A[k] : B[k]); return o;
  }
  return { ...K.at(-1)[1] };
}
const mixQ = (A, B, u) => { const o = { ...A }; for (const k in B) o[k] = (k in A && typeof B[k] === 'number') ? lerp(A[k], B[k], u) : B[k]; return o; };
const toPose = (q, extra) => Object.assign({
  hip: P(q.hx, q.hy), lean: q.lean, footF: P(q.fFx, q.fFy ?? 0), footB: P(q.fBx, q.fBy ?? 0),
  handF: P(q.hFx, q.hFy), handB: P(q.hBx, q.hBy), headTilt: q.tilt ?? 0, headDy: q.dy ?? 0, angF: q.angF ?? 0, angB: q.angB ?? 0 }, extra);
// rig geometry in figure units (matches hero())
const rigNeck = p => P(p.hip.x + p.lean * 0.29, p.hip.y - 0.29);
const rigShoulder = (p, w) => { const n = rigNeck(p); return w === 'handF' ? P(n.x - 0.07, n.y + 0.028) : P(n.x + 0.064 + (p.shBOff ? p.shBOff[0] : 0), n.y + 0.032 + (p.shBOff ? p.shBOff[1] : 0)); };
function rigHead(p) { const n = rigNeck(p), R = 0.135, hc0 = P(n.x + 0.008, n.y - R - 0.072 + (p.headDy || 0)), a = p.headTilt || 0, pv = P(n.x, n.y - 0.03);
  return P(pv.x + (hc0.x - pv.x) * Math.cos(a) - (hc0.y - pv.y) * Math.sin(a), pv.y + (hc0.x - pv.x) * Math.sin(a) + (hc0.y - pv.y) * Math.cos(a)); }
function realHand(p, which) {
  const sh = rigShoulder(p, which), h = p[which], d = dist(sh, h), L = (UA + FA) * 0.98;
  const q = d > L ? P(sh.x + (h.x - sh.x) / d * L, sh.y + (h.y - sh.y) / d * L) : h; const u = d > 0 ? P((h.x - sh.x) / d, (h.y - sh.y) / d) : P(1, 0);
  return P(q.x + u.x * 0.03, q.y + u.y * 0.03);
}
// a figure placed in the world: x, y (feet), s (px per unit), mir (faces -x), rot about a pivot
function figWorld(F, q) { const x = F.mir ? -q.x : q.x; return P(F.x + x * F.s, F.y + q.y * F.s); }
function figLocal(F, w) { return P((w.x - F.x) / F.s * (F.mir ? -1 : 1), (w.y - F.y) / F.s); }
function drawFig(ctx, F, t) {
  ctx.save(); ctx.translate(F.x, F.y); if (F.sx) ctx.scale(F.sx, 1); if (F.mir) ctx.scale(-1, 1);   // sx: orbit squash
  if (F.rot) { ctx.translate(F.px * F.s, F.py * F.s); ctx.rotate(F.rot); ctx.translate(-F.px * F.s, -F.py * F.s); }
  const go = () => hero(ctx, 0, 0, F.s, F.pose, t);
  F.out = F.pal ? withPalette(F.pal, go) : go();
  ctx.restore();
}
