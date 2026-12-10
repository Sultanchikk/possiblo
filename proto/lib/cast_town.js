// =================== proto/lib/cast_town.js: the film's everyday cast (designs from film/<slug>/STATUS_cast.md) ===================
// One call per person: townFig(who, x, y, s, q, o) -> a figure {x, y, s, mir, pal, pose} for drawFigs/drawFig.
//   who: 'kirito13' | 'dex13' | 'old1'..'old4' | 'cornerman' | 'dex_father' | 'friend1' | 'friend2' | 'teacher' | 'passer:<seed>' | 'groundskeeper' | 'doctor'
//   q: pose keys (hx, hy, lean, fFx, fBx, hFx, hFy, hBx, hBy, tilt, dy, ...), merged over a relaxed standing default
//   o: { mir, emo, gaze, yaw, faceFn, gloves, phone: 'F'|'B'|false, broom, extra pose opts... }
// Ages: a 13-year-old is s * 0.82 of an adult (Kirito 13 keeps the approved hoodie, face and star plaster).
// Designs: old_boxer n1 navy cap / mustard tee, n2 bald + white beard / white tee, n3 white headband / maroon tee, n4 tweed flat cap / olive;
//   cornerman backward black cap + red towel, black with a red stripe; dex_father camel overcoat, red tie, slicked hair, phone always in hand;
//   dex_friend 1 cap + lime windbreaker, 2 curly hair + mustard tee; Dex 13: spiky swept-back quiff, red gloves in the gym.
const TPAL = (a, b, rim = '#ffcf9e', o = {}) => Object.assign({ hood: a, hoodSh: b, hoodRim: rim, hoodRib: b, hoodLine: 'rgba(0,0,0,.5)', hoodHi: 'rgba(255,255,255,.2)', hoodPocket: b, hoodIn: '#0c0b10' }, o);
const TOWN_PAL = {
  old1: TPAL('#c99a3a', '#8e6a22', '#ffe0a0', { jean: '#3a3a44', jeanSh: '#24242c' }),
  old2: TPAL('#e9e6ee', '#b5b0c0', '#ffffff', { jean: '#2c3550', jeanSh: '#1b2034' }),
  old3: TPAL('#8a2a36', '#5a1a22', '#ffb0a0', { jean: '#2a2a30', jeanSh: '#18181c' }),
  old4: TPAL('#6a7040', '#454a28', '#e8f0b0', { jean: '#4a3e32', jeanSh: '#2e261e' }),
  cornerman: TPAL('#1e1d24', '#0f0e13', '#ff6a6a', { hoodRib: '#d8283a', jean: '#1a1a20', jeanSh: '#0e0e12' }),
  dex_father: TPAL('#b08452', '#7a5732', '#ffe0b0', { jean: '#6a6470', jeanSh: '#46414c', jeanRim: '#c8c0d0', shoe: '#2a1e18', shoeSh: '#140e0a', sole: '#3a2a20' }),
  friend1: TPAL('#9ccf2a', '#64891a', '#f0ffb0', { jean: '#2d3d6c', jeanSh: '#1c2647' }),
  friend2: TPAL('#d8a22c', '#a3721d', '#ffd27a', { jean: '#3a3540', jeanSh: '#222028' }),
  teacher: TPAL('#5a6a8a', '#3a4660', '#d0e0ff', { jean: '#3a3a40', jeanSh: '#222228' }),
  groundskeeper: TPAL('#3f6a3a', '#284526', '#d8ffb0', { jean: '#4a4a3a', jeanSh: '#2e2e22' }),
  doctor: TPAL('#eef0f3', '#b9c0cb', '#ffffff', { jean: '#4a5260', jeanSh: '#2e3440', jeanRim: '#c8d0e0', shoe: '#2a2220', shoeSh: '#141010', sole: '#3a302a' }),
  dex13: TPAL('#2a2733', '#16141c', '#ff8a6a', { hoodRib: '#d8283a' }),
};
// ---- Nana's hand, Nana, fans (from c01) ----
// Nana's hand, close: knit cuff (teal), black wrap round the wrist, a small black hand with fingers; pinch = holding a coin
// (local units: 1 ≈ hand length; x points from wrist to fingertips)
function nanaHand(ctx, x, y, s, ang, o = {}) {
  const t = o.t ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (o.fingersOnly) { nanaFingers(ctx, o); ctx.restore(); return; }
  // knit sleeve: tapered tube with a soft fold, ribbed cuff band at the wrist
  const SLL = o.sleeveLen || 1.7, sleeve = c => { c.moveTo(-SLL, -0.44 - (SLL - 1.7) * 0.03); c.quadraticCurveTo(-1.1, -0.4, -0.58, -0.32); c.quadraticCurveTo(-0.52, 0, -0.58, 0.32); c.quadraticCurveTo(-1.1, 0.42, -SLL, 0.47 + (SLL - 1.7) * 0.03); c.closePath(); };   // sleeveLen: run the arm out of frame
  const SL = o.sleeve || ['#4bb3ac', '#2f8a86', '#1c5856', '#3c9f99', '#1d5a58', 'rgba(8,46,46,.35)', 'rgba(210,255,245,.12)', 'rgba(6,36,36,.6)'];
  ctx.beginPath(); sleeve(ctx); ctx.fillStyle = grad(ctx, 0, -0.6, 0, 0.6, [[0, SL[0]], [0.45, SL[1]], [1, SL[2]]]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.lineWidth = 0.022; for (let k = -6; k <= 6; k++) { ctx.strokeStyle = k % 2 ? SL[5] : SL[6]; ctx.beginPath(); ctx.moveTo(-SLL - 0.2, k * 0.1); ctx.quadraticCurveTo(-1.2, k * 0.085 - 0.02, -0.6, k * 0.07); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-1.35, -0.5); ctx.quadraticCurveTo(-1.15, -0.1, -1.3, 0.5); ctx.lineWidth = 0.06; ctx.strokeStyle = 'rgba(8,40,40,.35)'; ctx.stroke();
  const cuff = grad(ctx, 0, -0.5, 0, 0.5, [[0, SL[3]], [1, SL[4]]]); ctx.fillStyle = cuff; ctx.fillRect(-0.8, -0.6, 0.3, 1.2);
  ctx.lineWidth = 0.02; ctx.strokeStyle = SL[7]; for (let k = 0; k < 7; k++) { const yy = -0.33 + k * 0.11; ctx.beginPath(); ctx.moveTo(-0.79, yy); ctx.lineTo(-0.56, yy * 0.95); ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); sleeve(ctx); ctx.lineWidth = 0.05; ctx.strokeStyle = C.line; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.8, -0.37); ctx.quadraticCurveTo(-0.74, 0, -0.8, 0.39); ctx.lineWidth = 0.03; ctx.stroke();
  // hand as one silhouette: thick ink pass under, skin pass over (no seams between palm and fingers)
  const fingers = o.pinch ? [[0.46, -0.16, 0.34, -0.9, 0.12], [0.5, -0.04, 0.3, 0.55, 0.115], [0.47, 0.08, 0.26, 1.15, 0.11], [0.4, 0.18, 0.22, 1.6, 0.1]]
                          : [[0.46, -0.17, 0.42, 0.18, 0.12], [0.5, -0.05, 0.46, 0.3, 0.12], [0.49, 0.07, 0.42, 0.42, 0.115], [0.43, 0.18, 0.34, 0.55, 0.105]];
  const thumbA = o.pinch ? -0.55 : -0.75;
  if (o.coinAt) coin(ctx, 0.6, -0.56, 0.14, 0.92, 0.0, 0.3);
  const shapes = c => {
    c.beginPath(); c.moveTo(-0.62, -0.19); c.quadraticCurveTo(-0.2, -0.24, 0.1, -0.26); c.quadraticCurveTo(0.5, -0.26, 0.55, -0.02); c.quadraticCurveTo(0.52, 0.26, 0.15, 0.27); c.quadraticCurveTo(-0.2, 0.24, -0.62, 0.2); c.closePath(); c.fill(); c.stroke();
    for (const [fx, fy, L, a, w] of fingers) { c.save(); c.translate(fx, fy); c.rotate(a); c.beginPath(); c.roundRect(-0.06, -w / 2, L, w, w / 2); c.fill(); c.stroke(); c.restore(); }
    c.save(); c.translate(0.12, -0.2); c.rotate(thumbA); c.beginPath(); c.roundRect(-0.05, -0.065, 0.42, 0.13, 0.065); c.fill(); c.stroke(); c.restore();
  };
  ctx.fillStyle = C.line; ctx.strokeStyle = C.line; ctx.lineWidth = 0.09; shapes(ctx);
  ctx.fillStyle = grad(ctx, 0, -0.3, 0, 0.3, [[0, '#3a3644'], [1, '#1d1b24']]); ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 0.001; shapes(ctx);
  // finger separations, knuckle creases, veins, rim light from the top
  ctx.lineWidth = 0.016; ctx.strokeStyle = 'rgba(8,6,12,.9)';
  for (const [fx, fy, L, a] of fingers.slice(1)) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-0.02, -0.058); ctx.lineTo(L * 0.55, -0.058); ctx.stroke(); ctx.restore(); }
  ctx.strokeStyle = 'rgba(170,150,195,.5)'; ctx.lineWidth = 0.012;
  for (const [fx, fy, L, a] of fingers) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); for (const k of [0.38, 0.7]) { ctx.beginPath(); ctx.moveTo(L * k - 0.012, -0.035); ctx.quadraticCurveTo(L * k + 0.012, 0, L * k - 0.012, 0.035); ctx.stroke(); } ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-0.3, -0.1); ctx.quadraticCurveTo(-0.05, -0.13, 0.25, -0.08); ctx.moveTo(-0.25, 0.02); ctx.quadraticCurveTo(0, 0.0, 0.3, 0.06); ctx.lineWidth = 0.014; ctx.strokeStyle = 'rgba(150,135,175,.35)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.5, -0.2); ctx.quadraticCurveTo(0.1, -0.27, 0.46, -0.2); ctx.lineWidth = 0.03; ctx.strokeStyle = 'rgba(255,180,130,.55)'; ctx.stroke();
  ctx.restore();
  if (o.wrap !== false) wristWrap(ctx, x + Math.cos(ang) * -0.34 * s, y + Math.sin(ang) * -0.34 * s, s * 0.36, ang, t);
}
function nanaFingers(ctx, o) {   // index finger + thumb drawn again over whatever the pinch holds
  ctx.lineJoin = 'round'; const f = [0.46, -0.16, 0.34, -0.9, 0.12], tA = -0.55;
  const sh = c => { c.save(); c.translate(f[0], f[1]); c.rotate(f[3]); c.beginPath(); c.roundRect(-0.06, -f[4] / 2, f[2], f[4], f[4] / 2); c.fill(); c.stroke(); c.restore();
    c.save(); c.translate(0.12, -0.2); c.rotate(tA); c.beginPath(); c.roundRect(-0.05, -0.065, 0.42, 0.13, 0.065); c.fill(); c.stroke(); c.restore(); };
  ctx.fillStyle = C.line; ctx.strokeStyle = C.line; ctx.lineWidth = 0.09; sh(ctx);
  ctx.fillStyle = grad(ctx, 0, -0.3, 0, 0.3, [[0, '#3a3644'], [1, '#1d1b24']]); ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 0.001; sh(ctx);
}
// a full Nana (0.76 of an adult); back = seen from behind (no face)
function nanaFig(x, y, s, o = {}) {
  const pose = toPose(Object.assign({ hx: 0.0, hy: -0.4, lean: 0.12, fFx: -0.08, fBx: 0.08, hFx: 0.2, hFy: -0.52, hBx: 0.24, hBy: -0.5, tilt: 0.06 }, o.q || {}),
    { faceFn: o.back ? () => {} : faceRubber, emo: 'look', noContact: true, noHood: true, noPocket: true, headUnder: nanaUnder, headFx: nanaHead(Object.assign({ back: !!o.back }, o.head || {})), bodyFx: nanaBody, neckFx: o.back ? nanaNeckBack : nanaNeck });
  return { x, y, s: s * 0.76, mir: !!o.mir, pal: NANA_PAL, pose };
}
// fan hair: short crop, curls, a bun or a buzz, in dark browns and black, drawn on the skull behind the face
function fanHair(seed) { const r = rng(seed * 7 + 3), kind = Math.floor(r() * 4), col = ['#16121a', '#2a1c16', '#3a2a1e', '#1c1a22'][Math.floor(r() * 4)];
  return (ctx, R) => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.0, 0, 7); ctx.clip(); ctx.fillStyle = col;
    if (kind === 0) { ctx.beginPath(); ctx.moveTo(-R * 1.05, -R * 0.1); ctx.quadraticCurveTo(-R * 0.9, -R * 1.15, R * 0.3, -R * 1.05); ctx.quadraticCurveTo(R * 0.9, -R * 0.85, R * 0.95, -R * 0.45); ctx.quadraticCurveTo(R * 0.3, -R * 0.62, -R * 0.4, -R * 0.55); ctx.quadraticCurveTo(-R * 0.7, -R * 0.3, -R * 0.75, 0); ctx.closePath(); ctx.fill(); }
    else if (kind === 1) { for (let i = 0; i < 16; i++) { const a = Math.PI * (1.0 + i / 15), rr = R * 0.9; ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr * 0.95, R * 0.2, 0, 7); ctx.fill(); } }
    else if (kind === 2) { ctx.fillRect(-R, -R, R * 2, R * 0.45); }
    ctx.restore();
    if (kind === 3) { ctx.beginPath(); ctx.arc(-R * 0.7, -R * 0.78, R * 0.28, 0, 7); ctx.fillStyle = col; ctx.fill(); wl(ctx, R * 0.05, C.line); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, R, Math.PI * 1.15, Math.PI * 1.7); wl(ctx, R * 0.03, 'rgba(255,220,190,.35)'); ctx.stroke(); };
}
// a fan as a full figure (crowd close-up): palette per seed, scream face, fist or phone up
const FAN_COLS = [['#3a4a7a', '#26314f'], ['#7a2f3a', '#4f1e26'], ['#2f5a4a', '#1e3b30'], ['#8a5a2a', '#5a3a1a'], ['#4a3a6a', '#2f2545'], ['#22262e', '#121418'], ['#6a6a72', '#45454b'], ['#2a4a6a', '#1a3045']];
function fanFig(x, y, s, seed, o = {}) {
  const r = rng(seed), c = FAN_COLS[Math.floor(r() * FAN_COLS.length)], mir = r() < 0.5, up = r();
  const pal = { hood: c[0], hoodSh: c[1], hoodRib: c[1], hoodRim: '#ffcfa0', hoodPocket: c[1], hoodIn: '#0a0a10', hoodLine: 'rgba(0,0,0,.5)', hoodHi: 'rgba(255,255,255,.18)' };
  const q = { hx: 0, hy: -0.4, lean: 0.04 + r() * 0.08, fFx: -0.1, fBx: 0.1, hFx: 0.16, hFy: up < 0.5 ? -1.02 : -0.72, hBx: 0.26, hBy: up < 0.5 ? -0.72 : -1.05, tilt: (r() - 0.5) * 0.2 };
  const ph = up >= 0.5;   // phone in the raised far hand, or a fist up with the near hand
  const handFx = (ctx, fc, fu, oo, back) => { if (back !== ph) return; ctx.save(); ctx.translate(fc.x, fc.y - 0.02); ctx.rotate(-0.1);
    ctx.beginPath(); ctx.roundRect(-0.022, -0.05, 0.044, 0.08, 0.008); ctx.fillStyle = '#16151c'; ctx.fill(); wl(ctx, 0.004, '#000'); ctx.stroke();
    ctx.fillStyle = 'rgba(215,235,255,.95)'; ctx.fillRect(-0.017, -0.044, 0.034, 0.066); ctx.restore(); };
  return { x, y, s, mir, pal, pose: toPose(q, { faceFn: faceRubber, yaw: (r() - 0.5) * 0.7, gaze: [(r() - 0.5) * 1.2, 0.5 + r() * 0.3], gazeSeed: seed, emo: ['scream', 'open', 'look', 'open'][Math.floor(r() * 4)], legs: false, noContact: true, acc: null, headBack: fanHair(seed), armFOver: !ph, armBOver: ph, handFx }) };
}
// ---- head pieces (head-local, R = head radius; the face looks +x) ----
const capPart = (ctx, R, col, sh, back = false) => {   // a baseball cap: crown + brim forwards (or backwards)
  const d = back ? -1 : 1;
  const crown = c => { c.arc(0, 0, R * 1.04, Math.PI * 1.06, Math.PI * 1.94); c.quadraticCurveTo(0, -R * 0.36, Math.cos(Math.PI * 1.06) * R * 1.04, Math.sin(Math.PI * 1.06) * R * 1.04); };
  const brim = c => { c.moveTo(d * R * 0.6, -R * 0.5); c.quadraticCurveTo(d * R * 1.45, -R * 0.58, d * R * 1.5, -R * 0.38); c.quadraticCurveTo(d * R * 1.15, -R * 0.28, d * R * 0.8, -R * 0.36); c.closePath(); };
  part(ctx, brim, 0.01, sh, '#000', 'rgba(255,255,255,.4)', 0.01, 0.005);
  part(ctx, crown, 0.01, col, sh, 'rgba(255,255,255,.45)', 0.03, 0.008);
  ctx.beginPath(); ctx.arc(0, -R * 1.02, R * 0.07, 0, 7); ctx.fillStyle = sh; ctx.fill();
  wl(ctx, 0.003, 'rgba(0,0,0,.35)'); ctx.beginPath(); ctx.moveTo(0, -R * 1.0); ctx.quadraticCurveTo(d * R * 0.35, -R * 0.75, d * R * 0.5, -R * 0.45); ctx.stroke();
};
const TOWN_HEAD = {
  old1: (ctx, R) => capPart(ctx, R, '#243a6a', '#142244'),
  old2: (ctx, R) => {   // bald dome with a white fringe at the back + a full white beard along the jaw
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#e8e4ee'; ctx.beginPath(); ctx.moveTo(-R * 1.05, -R * 0.35); ctx.quadraticCurveTo(-R * 0.7, -R * 0.15, -R * 0.62, R * 0.2); ctx.lineTo(-R * 1.05, R * 0.3); ctx.fill(); ctx.restore();
    const beard = c => { c.moveTo(-R * 0.55, R * 0.25); c.quadraticCurveTo(-R * 0.3, R * 1.35, R * 0.45, R * 1.18); c.quadraticCurveTo(R * 0.95, R * 0.8, R * 0.92, R * 0.3); c.quadraticCurveTo(R * 0.6, R * 0.62, R * 0.2, R * 0.6); c.quadraticCurveTo(-R * 0.25, R * 0.55, -R * 0.55, R * 0.25); };
    part(ctx, beard, 0.008, '#efecf4', '#b9b4c6', '#ffffff', 0.02, 0.006);
    wl(ctx, 0.0025, 'rgba(120,115,135,.6)'); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-R * 0.2 + i * R * 0.22, R * 0.7); ctx.lineTo(-R * 0.15 + i * R * 0.2, R * 0.95); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(R * 0.1, -R * 0.4, R * 0.7, 3.6, 4.6); wl(ctx, 0.005, 'rgba(255,240,225,.5)'); ctx.stroke();   // shine on the dome
  },
  old3: (ctx, R) => {   // grey hair + a white towelling headband
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip(); ctx.fillStyle = '#a8a4b2'; ctx.fillRect(-R, -R * 1.05, R * 2, R * 0.55); ctx.restore();
    const band = c => { c.moveTo(-R * 1.02, -R * 0.42); c.quadraticCurveTo(0, -R * 0.62, R * 1.02, -R * 0.42); c.lineTo(R * 1.0, -R * 0.22); c.quadraticCurveTo(0, -R * 0.42, -R * 1.0, -R * 0.22); c.closePath(); };
    part(ctx, band, 0.008, '#f4f2f6', '#c4c0cc', '#ffffff', 0.02, 0.006);
    wl(ctx, 0.002, 'rgba(150,145,160,.6)'); for (let i = 0; i < 9; i++) { const x = -R * 0.85 + i * R * 0.21; ctx.beginPath(); ctx.moveTo(x, -R * 0.48 - Math.cos(x / R) * R * 0.08); ctx.lineTo(x, -R * 0.3 - Math.cos(x / R) * R * 0.08); ctx.stroke(); }
  },
  old4: (ctx, R) => {   // tweed flat cap: a flat crown sloping forward to a short peak
    const cap = c => { c.moveTo(-R * 1.05, -R * 0.3); c.quadraticCurveTo(-R * 1.05, -R * 1.08, R * 0.1, -R * 1.05); c.quadraticCurveTo(R * 1.0, -R * 0.95, R * 1.38, -R * 0.42); c.quadraticCurveTo(R * 1.1, -R * 0.3, R * 0.75, -R * 0.42); c.quadraticCurveTo(0, -R * 0.5, -R * 1.05, -R * 0.3); };
    part(ctx, cap, 0.01, '#7a6a52', '#4e4232', '#e8d8b8', 0.03, 0.008);
    ctx.save(); ctx.beginPath(); cap(ctx); ctx.clip(); const r = rng(44); ctx.fillStyle = 'rgba(40,30,20,.35)';
    for (let i = 0; i < 80; i++) ctx.fillRect(-R + r() * 2.4 * R, -R * 1.1 + r() * R * 0.8, 0.006, 0.006); ctx.restore();
    wl(ctx, 0.003, 'rgba(30,24,16,.6)'); ctx.beginPath(); ctx.moveTo(R * 0.3, -R * 1.0); ctx.quadraticCurveTo(R * 0.8, -R * 0.8, R * 0.95, -R * 0.45); ctx.stroke();
  },
  cornerman: (ctx, R) => capPart(ctx, R, '#1a1a20', '#0a0a0e', true),
  dex_father: (ctx, R) => {   // slicked-back hair, glossy, a hard parting
    const hair = c => { c.moveTo(-R * 1.06, R * 0.05); c.quadraticCurveTo(-R * 1.1, -R * 1.15, R * 0.25, -R * 1.1); c.quadraticCurveTo(R * 0.85, -R * 0.98, R * 0.95, -R * 0.55); c.quadraticCurveTo(R * 0.4, -R * 0.78, -R * 0.2, -R * 0.66); c.quadraticCurveTo(-R * 0.62, -R * 0.4, -R * 0.62, R * 0.05); c.closePath(); };
    part(ctx, hair, 0.008, '#1a1410', '#0a0806', 'rgba(255,230,190,.6)', 0.02, 0.006);
    wl(ctx, 0.004, 'rgba(255,240,215,.35)'); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(R * (0.6 - i * 0.12), -R * (0.85 - i * 0.02)); ctx.quadraticCurveTo(-R * 0.3, -R * (1.0 - i * 0.08), -R * (0.85 - i * 0.03), -R * (0.2 + i * 0.1)); ctx.stroke(); }
    wl(ctx, 0.0025, 'rgba(0,0,0,.6)'); ctx.beginPath(); ctx.moveTo(R * 0.35, -R * 0.95); ctx.lineTo(-R * 0.4, -R * 0.95); ctx.stroke();
  },
  friend1: (ctx, R) => capPart(ctx, R, '#d8283a', '#8e1420'),
  friend2: (ctx, R) => {   // curly hair: a cap of curls
    const r = rng(9); ctx.fillStyle = C.line;
    const cs = []; for (let i = 0; i < 15; i++) { const a = Math.PI * (0.92 + i / 14 * 1.06), rr = R * 0.92; cs.push([Math.cos(a) * rr, Math.sin(a) * rr, R * (0.22 + r() * 0.05)]); }
    for (const [x, y, q] of cs) { ctx.beginPath(); ctx.arc(x, y, q + 0.006, 0, 7); ctx.fill(); }
    for (const [x, y, q] of cs) { ctx.beginPath(); ctx.arc(x, y, q, 0, 7); ctx.fillStyle = '#2a1c14'; ctx.fill(); ctx.beginPath(); ctx.arc(x - q * 0.2, y - q * 0.25, q * 0.5, 3.4, 5.2); wl(ctx, 0.004, 'rgba(255,210,170,.35)'); ctx.stroke(); }
  },
  teacher: (ctx, R) => { wl(ctx, 0.005, '#1a1a20'); for (const ex of EX) { ctx.beginPath(); ctx.roundRect(ex - 0.03, EY - 0.022, 0.06, 0.044, 0.01); ctx.stroke(); } line2(ctx, EX[0] + 0.03, EY, EX[1] - 0.03, EY);
    TOWN_HEAD.dex_father(ctx, R); },
  groundskeeper: (ctx, R) => capPart(ctx, R, '#3f6a3a', '#22401e'),
  doctor: (ctx, R) => {   // short salt-and-pepper hair, thin wire glasses
    const hair = c => { c.moveTo(-R * 1.02, R * 0.05); c.quadraticCurveTo(-R * 1.08, -R * 1.0, R * 0.1, -R * 1.04); c.quadraticCurveTo(R * 0.9, -R * 0.96, R * 0.98, -R * 0.42); c.quadraticCurveTo(R * 0.4, -R * 0.7, -R * 0.35, -R * 0.62); c.quadraticCurveTo(-R * 0.66, -R * 0.4, -R * 0.68, R * 0.05); c.closePath(); };
    part(ctx, hair, 0.008, '#6a6670', '#3a3640', 'rgba(255,255,255,.45)', 0.02, 0.006);
    const r = rng(31); wl(ctx, 0.003, 'rgba(230,230,240,.5)'); for (let i = 0; i < 10; i++) { const a = Math.PI * (1.05 + r() * 0.8), rr = R * (0.75 + r() * 0.2); line2(ctx, Math.cos(a) * rr, Math.sin(a) * rr, Math.cos(a) * rr + 0.02, Math.sin(a) * rr + 0.004); }
    wl(ctx, 0.004, '#c8ccd4'); for (const ex of EX) { ctx.beginPath(); ctx.ellipse(ex, EY, 0.03, 0.022, 0, 0, 7); ctx.stroke(); } line2(ctx, EX[0] + 0.03, EY, EX[1] - 0.03, EY); },
  dex13: (ctx, R) => {   // spiky swept-back quiff
    const quiff = c => { c.moveTo(-R * 1.04, R * 0.0); c.quadraticCurveTo(-R * 1.15, -R * 0.9, -R * 0.4, -R * 1.12);
      for (let i = 0; i < 5; i++) { const a = -0.4 + i * 0.32; c.lineTo(-R * 0.4 + i * R * 0.3 + R * 0.25, -R * (1.25 + 0.12 * Math.sin(i * 1.7)) - (i === 4 ? R * 0.12 : 0)); c.lineTo(-R * 0.25 + i * R * 0.3 + R * 0.25, -R * (1.02 - a * 0.05)); }
      c.quadraticCurveTo(R * 1.0, -R * 0.82, R * 0.92, -R * 0.5); c.quadraticCurveTo(R * 0.3, -R * 0.66, -R * 0.3, -R * 0.55); c.quadraticCurveTo(-R * 0.62, -R * 0.3, -R * 0.62, R * 0.02); c.closePath(); };
    part(ctx, quiff, 0.008, '#1c1416', '#0a0607', 'rgba(255,150,130,.55)', 0.02, 0.006);
  },
};
// ---- body pieces ----
const TOWN_BODY = {
  cornerman: (ctx, n, h, o, shF, shB) => {   // red towel over the back shoulder
    const tw = c => { c.moveTo(shB.x - 0.02, shB.y - 0.03); c.quadraticCurveTo(shB.x + 0.05, shB.y - 0.02, shB.x + 0.05, shB.y + 0.08); c.lineTo(shB.x + 0.03, shB.y + 0.2); c.lineTo(shB.x - 0.02, shB.y + 0.18); c.quadraticCurveTo(shB.x - 0.0, shB.y + 0.05, shB.x - 0.04, shB.y); c.closePath(); };
    part(ctx, tw, o, '#d8283a', '#8e1420', '#ffb0a0', 0.015, 0.005);
  },
  dex_father: (ctx, n, h, o) => {   // overcoat: lapels, buttons and a long hem below the hips
    const hem = c => { c.moveTo(h.x - 0.075, h.y - 0.02); c.lineTo(h.x - 0.1, h.y + 0.27); c.lineTo(h.x - 0.004, h.y + 0.27); c.lineTo(h.x + 0.006, h.y + 0.17); c.lineTo(h.x + 0.016, h.y + 0.27); c.lineTo(h.x + 0.1, h.y + 0.27); c.lineTo(h.x + 0.075, h.y - 0.02); c.closePath(); };   // the back vent splits the hem: a coat, not a skirt
    part(ctx, hem, o, '#b08452', '#7a5732', '#ffe0b0', 0.02, 0.006);
    wl(ctx, 0.004, 'rgba(60,40,20,.7)'); line2(ctx, h.x + 0.005, h.y - 0.02, h.x + 0.006, h.y + 0.17);
    ctx.fillStyle = '#3a2a18'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(n.x + 0.03 + (h.x - n.x) * (0.3 + i * 0.25), n.y + (h.y - n.y) * (0.3 + i * 0.25), 0.008, 0, 7); ctx.fill(); }
  },
  doctor: (ctx, n, h, o) => {   // knee-length white coat with a back vent, chest pocket with two pens, an ID badge on a clip
    const hem = c => { c.moveTo(h.x - 0.075, h.y - 0.02); c.lineTo(h.x - 0.1, h.y + 0.25); c.lineTo(h.x - 0.004, h.y + 0.25); c.lineTo(h.x + 0.006, h.y + 0.16); c.lineTo(h.x + 0.016, h.y + 0.25); c.lineTo(h.x + 0.1, h.y + 0.25); c.lineTo(h.x + 0.075, h.y - 0.02); c.closePath(); };
    part(ctx, hem, o, '#eef0f3', '#b9c0cb', '#ffffff', 0.02, 0.006);
    wl(ctx, 0.004, 'rgba(90,100,120,.6)'); line2(ctx, h.x + 0.005, h.y - 0.02, h.x + 0.006, h.y + 0.16);
    const px = n.x + (h.x - n.x) * 0.3 + 0.035, py = n.y + (h.y - n.y) * 0.3;
    wl(ctx, 0.005, '#1a3a8a'); line2(ctx, px - 0.008, py - 0.012, px - 0.008, py + 0.02); wl(ctx, 0.005, '#c0141f'); line2(ctx, px + 0.004, py - 0.01, px + 0.004, py + 0.02);
    wl(ctx, 0.003, 'rgba(90,100,120,.7)'); ctx.strokeRect(px - 0.018, py + 0.004, 0.036, 0.03);
    ctx.fillStyle = '#e8f0ff'; ctx.fillRect(px - 0.06, py + 0.02, 0.026, 0.036); wl(ctx, 0.003, '#3a4a6a'); ctx.strokeRect(px - 0.06, py + 0.02, 0.026, 0.036); ctx.fillStyle = '#3a6ab0'; ctx.fillRect(px - 0.058, py + 0.022, 0.022, 0.008);
  },
  friend1: (ctx, n, h, o) => { wl(ctx, 0.004, 'rgba(40,60,10,.7)'); line2(ctx, n.x + 0.02, n.y + 0.02, h.x + 0.02, h.y); },   // windbreaker zip
};
const TOWN_NECK = {
  dex_father: (ctx, n) => {   // shirt collar + red tie
    const tie = c => { c.moveTo(n.x - 0.008, n.y + 0.01); c.lineTo(n.x + 0.018, n.y + 0.01); c.lineTo(n.x + 0.026, n.y + 0.12); c.lineTo(n.x + 0.006, n.y + 0.15); c.lineTo(n.x - 0.006, n.y + 0.12); c.closePath(); };
    part(ctx, c => { c.moveTo(n.x - 0.03, n.y - 0.004); c.lineTo(n.x + 0.005, n.y + 0.03); c.lineTo(n.x + 0.04, n.y - 0.004); c.lineTo(n.x + 0.04, n.y + 0.012); c.lineTo(n.x + 0.005, n.y + 0.05); c.lineTo(n.x - 0.03, n.y + 0.012); c.closePath(); }, 0.008, '#f2f0f4', '#c4c0cc', '#ffffff', 0.01, 0.004);
    part(ctx, tie, 0.008, '#c0141f', '#7a0a12', '#ff8a8a', 0.01, 0.004);
  },
  teacher: (ctx, n) => TOWN_NECK.dex_father(ctx, n),
  doctor: (ctx, n) => {   // collar, a blue tie, the stethoscope slung round the neck
    TOWN_NECK.dex_father(ctx, n);
    const tie = c => { c.moveTo(n.x - 0.008, n.y + 0.01); c.lineTo(n.x + 0.018, n.y + 0.01); c.lineTo(n.x + 0.026, n.y + 0.12); c.lineTo(n.x + 0.006, n.y + 0.15); c.lineTo(n.x - 0.006, n.y + 0.12); c.closePath(); };
    part(ctx, tie, 0.008, '#2a4a8a', '#16284e', '#9ab8ff', 0.01, 0.004);
    wl(ctx, 0.016, C.line); ctx.beginPath(); ctx.moveTo(n.x - 0.045, n.y + 0.13); ctx.quadraticCurveTo(n.x - 0.06, n.y - 0.02, n.x + 0.005, n.y - 0.012); ctx.quadraticCurveTo(n.x + 0.07, n.y - 0.02, n.x + 0.055, n.y + 0.12); ctx.stroke();
    wl(ctx, 0.009, '#3a3e48'); ctx.stroke();
    for (const [x, y] of [[n.x - 0.045, n.y + 0.135], [n.x + 0.055, n.y + 0.125]]) { ctx.beginPath(); ctx.arc(x, y, 0.014, 0, 7); ctx.fillStyle = '#c8ccd4'; ctx.fill(); wl(ctx, 0.005, C.line); ctx.stroke(); }
  },
};
// a phone in the hand, screen towards the holder (film: o.film turns the screen out with a red REC dot)
function phoneFx(which, film = false) {
  return (ctx, fc, fu, oo, back) => { if ((which === 'B') !== back) return; ctx.save(); ctx.translate(fc.x, fc.y - 0.02); ctx.rotate(film ? -0.05 : -0.25);
    ctx.beginPath(); ctx.roundRect(-0.024, -0.055, 0.048, 0.09, 0.009); ctx.fillStyle = '#16151c'; ctx.fill(); wl(ctx, 0.005, '#000'); ctx.stroke();
    ctx.fillStyle = film ? 'rgba(40,40,50,.95)' : 'rgba(215,235,255,.95)'; ctx.fillRect(-0.018, -0.048, 0.036, 0.074);
    if (film) { ctx.beginPath(); ctx.arc(0.008, -0.03, 0.006, 0, 7); ctx.fillStyle = '#ff3a3a'; ctx.fill(); }
    ctx.restore(); };
}
const TOWN_Q = { hx: 0, hy: -0.462, lean: 0.03, fFx: -0.07, fBx: 0.07, hFx: -0.05, hFy: -0.44, hBx: 0.05, hBy: -0.44, tilt: 0.02, dy: 0 };
function townFig(who, x, y, s, q = {}, o = {}) {
  let key = who, seed = 0; if (who.startsWith('passer')) { seed = +(who.split(':')[1] || 1); key = 'passer'; }
  const kid = who === 'kirito13' || who === 'dex13' || o.kid;
  const pal = key === 'kirito13' ? null : key === 'passer' ? (() => { const r = rng(seed * 13 + 5), c = FAN_COLS[Math.floor(r() * FAN_COLS.length)]; return TPAL(c[0], c[1]); })() : TOWN_PAL[key];
  const old = /^old/.test(key);
  const extra = {
    faceFn: faceRubber, emo: o.emo || 'look', yaw: o.yaw ?? 0.3, gaze: o.gaze, gazeSeed: seed || 1, noContact: true,
    noHood: key !== 'kirito13' && key !== 'dex13' && key !== 'friend1', noPocket: key !== 'kirito13' && key !== 'dex13',
    headFx: TOWN_HEAD[key] || (key === 'passer' ? fanHair(seed) : undefined), bodyFx: TOWN_BODY[key], neckFx: TOWN_NECK[key],
    handFx: o.phone ? phoneFx(o.phone, o.film) : undefined, armFOver: o.armFOver ?? false, armBOver: o.armBOver ?? false, sway: 0,
  };
  if (key === 'kirito13') Object.assign(extra, { plaster: 'cheekStars', noHood: false, noPocket: false, headFx: undefined });
  if (key === 'passer') extra.headBack = fanHair(seed), extra.headFx = undefined;
  const base = old ? { ...TOWN_Q, lean: 0.12, hy: -0.445, tilt: 0.06, hFx: -0.01, hBx: 0.08 } : TOWN_Q;
  const pose = toPose(Object.assign({}, base, q), Object.assign(extra, o.pose || {}));
  return { x, y, s: s * (kid ? 0.82 : 1) * (o.h ?? 1), mir: !!o.mir, pal, pose, who: key };
}
// ---- props held between the hands (drawn in world space after the figure) ----
function broomAt(ctx, a, b, len = 1.0, s = 330) {   // a, b: world points of the two hands; the head of the broom continues past the lower hand
  const d = dist(a, b) || 1, u = P((b.x - a.x) / d, (b.y - a.y) / d), top = P(a.x - u.x * 0.18 * s, a.y - u.y * 0.18 * s), bot = P(a.x + u.x * len * s, a.y + u.y * len * s);
  wl(ctx, 0.026 * s, C.line); line2(ctx, top.x, top.y, bot.x, bot.y); wl(ctx, 0.016 * s, '#b07a3a'); line2(ctx, top.x, top.y, bot.x, bot.y);
  wl(ctx, 0.005 * s, 'rgba(255,220,170,.6)'); line2(ctx, top.x - u.y * 0.004 * s, top.y + u.x * 0.004 * s, bot.x - u.y * 0.004 * s, bot.y + u.x * 0.004 * s);
  ctx.save(); ctx.translate(bot.x, bot.y); ctx.rotate(Math.atan2(u.y, u.x) - Math.PI / 2);
  const head = c => { c.moveTo(-0.05 * s, -0.01 * s); c.lineTo(0.05 * s, -0.01 * s); c.lineTo(0.1 * s, 0.13 * s); c.lineTo(-0.1 * s, 0.13 * s); c.closePath(); };
  ctx.beginPath(); head(ctx); ctx.fillStyle = '#d8b25a'; ctx.fill(); wl(ctx, 0.012 * s, C.line); ctx.stroke();
  wl(ctx, 0.004 * s, 'rgba(120,80,20,.7)'); for (let i = -4; i <= 4; i++) line2(ctx, i * 0.011 * s, 0.01 * s, i * 0.022 * s, 0.125 * s);
  ctx.fillStyle = '#c0141f'; ctx.fillRect(-0.055 * s, -0.012 * s, 0.11 * s, 0.03 * s);
  ctx.restore();
}
