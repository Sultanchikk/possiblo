// =================== proto/lib/arena.js (from proto/boxing/arena2.js): a real boxing arena, drawn at the reference's level ===================
// Real-venue clutter list (from how fight-night arenas are built):
//  ceiling: box trusses with par cans and moving heads, a 4-sided centre-hung video cube with a live round clock;
//  upper tier: steep rows, tiny silhouettes, phone screens, camera flashes, green exit signs, step lights, LED fascia ribbon;
//  lower bowl: tiered rows of varied fans (caps, hoods, ponytails, big and small builds, shirts of many colours),
//    aisles with stairs and handrails, rim-lit by the ring spill;
//  floor: LED ad boards, press table with laptops, judges with score sheets, timekeeper's bell, TV camera on a tripod with
//    its operator, kneeling photographers;
//  ring: steel posts with padded turnbuckle covers (blue corner, neutral white), ropes in sleeves with vertical rope ties,
//    a canvas with weave, rosin powder, scuffs, sweat spots, a painted logo in perspective; corner stool and bucket.
// Static layers are painted once into caches (with baked depth-of-field blur); people, lights and screens animate live.
const A2 = { built: false, L: {} };
// live controls: hypeT = when the crowd erupts; stand 0..1 = everyone on their feet; phones 0..1; clock = seconds left; round
const ARENA = { hypeT: 1e9, stand: 0, phones: 0.3, flashRate: 0.4, clock: 167, round: 1, dof: null, ropeBow: () => 0 };
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tg = tmpC.getContext('2d');
const FLASHES = (() => { const r = rng(77); return Array.from({ length: 60 }, () => ({ x: -100 + r() * 2100, y: 330 + r() * 330, t: r() * 12, s: 0.6 + r() * 0.8 })); })();
const DARK = '#0b0912';
function cacheLayer(w, h, ox, oy, k, blur, paint) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d');
  x.scale(k, k); x.translate(-ox, -oy); paint(x);
  if (blur) { const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; const y = d.getContext('2d'); y.filter = `blur(${blur * k}px)`; y.drawImage(c, 0, 0); return { c: d, ox, oy, k }; }
  return { c, ox, oy, k };
}
const putLayer = (ctx, L) => ctx.drawImage(L.c, L.ox, L.oy, L.c.width / L.k, L.c.height / L.k);
function grad(ctx, x0, y0, x1, y1, stops) { const g2 = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g2.addColorStop(o, c)); return g2; }

// ---- a fan: shoulders + black stickman head + one accessory; lit from the ring (warm top-front) ----
const SHIRTS = ['#3a4a7a', '#7a2f3a', '#2f5a4a', '#5a4a2a', '#4a3a6a', '#22262e', '#6a6a72', '#8a5a2a', '#2a4a6a', '#5a2a4a', '#3a3a3a', '#7a6a4a'];
function fan(ctx, x, y, s, r, lit, dim) {
  const shirt = SHIRTS[Math.floor(r() * SHIRTS.length)], wide = 0.85 + r() * 0.4, tall = 0.9 + r() * 0.2, acc = r();
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // shoulders / torso
  ctx.beginPath(); ctx.moveTo(-30 * wide, 40); ctx.quadraticCurveTo(-30 * wide, -6, -12, -10); ctx.lineTo(12, -10); ctx.quadraticCurveTo(30 * wide, -6, 30 * wide, 40); ctx.closePath();
  ctx.fillStyle = shirt; ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-30 * wide, 14, 60 * wide, 30);                       // lower body falls into shade
  if (acc < 0.25) { ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(0, 4); ctx.lineTo(6, -10); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.stroke(); } // collar
  // neck + head
  ctx.fillStyle = '#121016'; ctx.fillRect(-4, -16, 8, 8);
  const hr = 13 * tall; ctx.beginPath(); ctx.arc(0, -16 - hr, hr, 0, 7); ctx.fillStyle = '#121016'; ctx.fill();
  // accessory: cap, beanie, hood, headband, ponytail, glasses glint
  if (acc < 0.18) { ctx.beginPath(); ctx.arc(0, -16 - hr, hr + 1, Math.PI, 0); ctx.lineTo(hr + 10, -16 - hr + 2); ctx.lineTo(-hr, -16 - hr + 2); ctx.fillStyle = SHIRTS[(Math.floor(acc * 100)) % SHIRTS.length]; ctx.fill(); }
  else if (acc < 0.3) { ctx.beginPath(); ctx.arc(0, -16 - hr, hr + 2, Math.PI * 1.05, -0.05); ctx.lineTo(hr + 2, -16 - hr + 4); ctx.lineTo(-hr - 2, -16 - hr + 4); ctx.fillStyle = '#6a2030'; ctx.fill(); }
  else if (acc < 0.42) { ctx.beginPath(); ctx.arc(0, -15 - hr, hr + 5, Math.PI * 0.85, Math.PI * 0.15, false); ctx.lineWidth = 6; ctx.strokeStyle = shirt; ctx.stroke(); }
  else if (acc < 0.5) { ctx.beginPath(); ctx.ellipse(hr * 0.9, -12 - hr, 5, 11, 0.5, 0, 7); ctx.fillStyle = '#121016'; ctx.fill(); }
  // ring light: warm rim on top and front, cool kick on the back edge
  ctx.globalCompositeOperation = 'source-atop';
  ctx.beginPath(); ctx.arc(-2, -16 - hr - 3, hr, Math.PI * 1.05, Math.PI * 1.9); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,190,140,${0.55 * lit})`; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-28 * wide, 2); ctx.quadraticCurveTo(-26 * wide, -6, -12, -9); ctx.lineTo(12, -9); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(3, -16 - hr, hr, -0.6, 0.9); ctx.lineWidth = 2; ctx.strokeStyle = `rgba(120,160,255,${0.35 * lit})`; ctx.stroke();
  ctx.fillStyle = `rgba(10,6,20,${dim})`; ctx.fillRect(-40, -60, 80, 110);
  ctx.restore();
}

// ---- trusses and fixtures ----
function truss(ctx, x0, x1, y, h) {
  wl(ctx, 5, '#3a3d48'); line2(ctx, x0, y, x1, y); line2(ctx, x0, y + h, x1, y + h);
  wl(ctx, 2.5, '#2c2e38'); for (let x = x0, i = 0; x < x1; x += h, i++) line2(ctx, x, i % 2 ? y : y + h, x + h, i % 2 ? y + h : y);
  wl(ctx, 1.5, 'rgba(200,210,230,.35)'); line2(ctx, x0, y - 1.5, x1, y - 1.5);
}
function parCan(ctx, x, y, on) {
  ctx.fillStyle = '#18181f'; ctx.fillRect(x - 3, y - 10, 6, 12);
  ctx.beginPath(); ctx.roundRect(x - 13, y, 26, 30, 4); ctx.fillStyle = '#22232c'; ctx.fill(); wl(ctx, 1.5, '#4a4d5a'); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 31, 12, 5, 0, 0, 7); ctx.fillStyle = on; ctx.fill();
}
function movingHead(ctx, x, y, a, on) {
  ctx.fillStyle = '#1c1d25'; ctx.fillRect(x - 16, y, 32, 8);
  wl(ctx, 5, '#2a2b35'); line2(ctx, x - 14, y + 8, x - 14, y + 30); line2(ctx, x + 14, y + 8, x + 14, y + 30);
  ctx.save(); ctx.translate(x, y + 30); ctx.rotate(a); ctx.beginPath(); ctx.roundRect(-12, -12, 24, 30, 5); ctx.fillStyle = '#26272f'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 18, 10, 4, 0, 0, 7); ctx.fillStyle = on; ctx.fill(); ctx.restore();
}

// ---- static caches ----
function buildArena() {
  if (A2.built) return; A2.built = true;
  // far: ceiling, upper tiers, fascia (parallax 0.3)
  A2.L.far = cacheLayer(3000, 520, -500, 60, 1, 2.2, x => {
    x.fillStyle = grad(x, 0, 60, 0, 580, [[0, '#050409'], [0.5, '#0d0a16'], [1, '#191226']]); x.fillRect(-500, 60, 3000, 520);
    // roof girders
    wl(x, 6, '#0e0d15'); for (let i = 0; i < 14; i++) line2(x, -500 + i * 230, 60, -380 + i * 230, 200);
    // upper tier: stepped rows with tiny people
    const r = rng(404);
    for (let row = 0; row < 9; row++) { const y = 250 + row * 19, d = 1 - row / 12;
      x.fillStyle = `rgba(40,30,60,${0.5 * d})`; x.fillRect(-500, y + 8, 3000, 3);
      for (let i = 0; i < 230; i++) { const px = -500 + i * 13 + r() * 6; if (((px + 500) % 260) < 22) continue; // aisles
        x.beginPath(); x.arc(px, y, 3.6 + r(), 0, 7); x.fillStyle = `hsl(${250 + r() * 40},12%,${7 + r() * 8 * d}%)`; x.fill();
        x.fillStyle = `hsl(${r() * 360},18%,${8 + r() * 10 * d}%)`; x.fillRect(px - 5, y + 3, 10, 6); } }
    // aisle stairs + step lights + railings
    for (let ax = -489; ax < 2500; ax += 260) { for (let row = 0; row < 9; row++) { const y = 254 + row * 19; x.fillStyle = 'rgba(255,190,120,.7)'; x.fillRect(ax - 4, y + 7, 8, 2); }
      wl(x, 1.5, 'rgba(160,160,190,.45)'); line2(x, ax + 9, 238, ax + 9, 420); }
    // exit signs
    for (const ex of [120, 1380, 2280]) { x.fillStyle = '#0a2a14'; x.fillRect(ex, 226, 34, 13); x.fillStyle = '#39ff88'; x.font = 'bold 10px Helvetica'; x.fillText('EXIT', ex + 4, 236); }
    // balcony fascia
    x.fillStyle = '#0a0910'; x.fillRect(-500, 422, 3000, 30);
  });
  // mid: lower bowl structure (seats, aisles, rails) (parallax 0.5), people drawn live on top
  A2.L.bowl = cacheLayer(3200, 360, -600, 440, 1, 1.4, x => {
    x.fillStyle = grad(x, 0, 440, 0, 800, [[0, '#120d1c'], [1, '#231a30']]); x.fillRect(-600, 440, 3200, 360);
    for (let row = 0; row < 7; row++) { const y = 470 + row * 44; x.fillStyle = `rgba(60,40,80,${0.35 + row * 0.05})`; x.fillRect(-600, y + 30, 3200, 6);
      x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-600, y + 36, 3200, 8); }
    for (let ax = -540; ax < 2600; ax += 520) { x.fillStyle = '#17121f'; x.fillRect(ax - 22, 450, 44, 350);
      for (let row = 0; row < 7; row++) { const y = 470 + row * 44; x.fillStyle = 'rgba(255,190,120,.75)'; x.fillRect(ax - 18, y + 34, 36, 2.5); x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(ax - 22, y + 30, 44, 4); }
      wl(x, 3, '#8a8aa0'); line2(x, ax + 26, 450, ax + 26, 800); wl(x, 1.2, 'rgba(255,255,255,.4)'); line2(x, ax + 25, 450, ax + 25, 800); }
  });
}
// bowl fans: fixed seats, animated bob/stand/arms
const FANS = (() => { const r = rng(2024), o = []; for (let row = 6; row >= 0; row--) for (let i = 0; i < 64; i++) { const x = -590 + i * 50 + r() * 14 + (row % 2) * 25; if (((x + 540 + 520 * 10) % 520) < 40 || ((x + 540 + 520 * 10) % 520) > 500) continue; o.push({ x, row, seed: Math.floor(r() * 1e6), ph: r() * 7, hype: r(), phone: r() < 0.12, s: 0.9 + r() * 0.2 }); } return o; })();

function videoCube(ctx, t) {   // centre-hung screen with a live round clock
  const x = 1000, y = 70, w = 420, h = 150;
  ctx.fillStyle = '#141420'; ctx.fillRect(x - w / 2 - 10, y - 10, w + 20, h + 20); wl(ctx, 3, '#3a3c4a'); ctx.strokeRect(x - w / 2 - 10, y - 10, w + 20, h + 20);
  wl(ctx, 4, '#2a2b35'); line2(ctx, x - 120, y - 10, x - 140, -200); line2(ctx, x + 120, y - 10, x + 140, -200);
  ctx.fillStyle = grad(ctx, 0, y, 0, y + h, [[0, '#2a1450'], [1, '#120826']]); ctx.fillRect(x - w / 2, y, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y, w, h); ctx.clip();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(143,91,255,${0.12 + 0.08 * Math.sin(t * 2 + i)})`; ctx.fillRect(x - w / 2 + ((i * 90 + t * 60) % (w + 90)) - 90, y, 40, h); }
  const left = Math.max(0, ARENA.clock), mm = Math.floor(left / 60), ss2 = Math.floor(left % 60);
  ctx.font = 'bold 24px Helvetica'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd66b'; ctx.fillText('ROUND ' + ARENA.round, x, y + 44);
  ctx.font = 'bold 64px Helvetica'; ctx.fillStyle = '#ffffff'; ctx.fillText(`${mm}:${String(ss2).padStart(2, '0')}`, x, y + 112);
  ctx.globalAlpha = 0.12; for (let yy = y; yy < y + h; yy += 3) { ctx.fillStyle = '#000'; ctx.fillRect(x - w / 2, yy, w, 1); } ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(143,91,255,.10)'; ctx.fillRect(x - w / 2 - 40, y + h + 10, w + 80, 50); ctx.restore();
}
function ledRibbon(ctx, y, h, t, x0 = -700, x1 = 2800) {   // LED fascia / ad boards: scrolling stripes and a fictional wordmark
  ctx.fillStyle = '#07060b'; ctx.fillRect(x0, y, x1 - x0, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y + 2, x1 - x0, h - 4); ctx.clip();
  for (let x = x0 - 200 + ((t * 120) % 200); x < x1; x += 200) { ctx.fillStyle = 'rgba(216,40,58,.85)'; ctx.fillRect(x, y + 2, 90, h - 4); ctx.fillStyle = 'rgba(143,91,255,.85)'; ctx.fillRect(x + 100, y + 2, 90, h - 4); }
  ctx.font = `bold ${Math.floor(h * 0.62)}px Helvetica`; ctx.fillStyle = '#fff'; for (let x = x0 + ((t * 120) % 600) - 600; x < x1; x += 600) ctx.fillText('POSSIBLO  FIGHT NIGHT', x, y + h * 0.75);
  ctx.globalAlpha = 0.25; for (let x = x0; x < x1; x += 4) { ctx.fillStyle = '#000'; ctx.fillRect(x, y, 1.5, h); } ctx.restore();
}
function ringside(ctx, t) {   // press table, judges, bell, TV camera + operator, photographers (parallax 0.7)
  const r = rng(77);
  // press table: black skirt, laptops, monitors, a bell
  const xs = Array.from({ length: 9 }, (_, i) => 330 + i * 160 + r() * 30);
  xs.forEach((x, i) => fan(ctx, x, 752, 0.92, rng(500 + i), 0.9, 0.05));            // seated behind the table
  ctx.fillStyle = '#0d0b12'; ctx.fillRect(260, 742, 1500, 70); ctx.fillStyle = '#1e1a28'; ctx.fillRect(260, 736, 1500, 8);
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(260, 736, 1500, 2);
  for (let i = 0; i < 9; i++) { const x = xs[i];
    ctx.fillStyle = '#2a2c36'; ctx.beginPath(); ctx.moveTo(x - 30, 736); ctx.lineTo(x - 26, 712); ctx.lineTo(x + 18, 712); ctx.lineTo(x + 22, 736); ctx.fill();   // laptop lid back
    ctx.fillStyle = 'rgba(150,190,255,.18)'; ctx.fillRect(x - 24, 714, 40, 20);
    if (i % 3 === 1) { ctx.fillStyle = '#f1f1f6'; ctx.fillRect(x + 26, 728, 22, 8); } }   // score sheets
  ctx.beginPath(); ctx.arc(1120, 730, 12, Math.PI, 0); ctx.fillStyle = '#d9a33a'; ctx.fill(); wl(ctx, 2, '#6a4a10'); ctx.stroke(); ctx.fillStyle = '#4a3010'; ctx.fillRect(1104, 730, 32, 6);
  // TV camera on a tripod with operator (left)
  const cx = 80; wl(ctx, 4, '#2a2b33'); line2(ctx, cx, 700, cx - 40, 812); line2(ctx, cx, 700, cx + 36, 812); line2(ctx, cx, 700, cx, 812);
  ctx.beginPath(); ctx.roundRect(cx - 40, 660, 80, 42, 6); ctx.fillStyle = '#1a1b22'; ctx.fill(); wl(ctx, 2, '#3a3c48'); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(cx + 38, 668, 34, 26, 4); ctx.fillStyle = '#121218'; ctx.fill(); ctx.beginPath(); ctx.ellipse(cx + 74, 681, 6, 13, 0, 0, 7); ctx.fillStyle = '#3a4a7a'; ctx.fill();
  ctx.fillStyle = '#d8283a'; ctx.beginPath(); ctx.arc(cx - 30, 667, 3.5, 0, 7); ctx.fill();
  fan(ctx, cx - 70, 740, 1.05, rng(31), 0.8, 0.0);
  // kneeling photographers along the apron (right)
  for (const [px, sd] of [[1820, 61], [1960, 62]]) { fan(ctx, px, 760, 1.0, rng(sd), 0.85, 0.0); ctx.fillStyle = '#121218'; ctx.fillRect(px - 26, 708, 30, 20); ctx.beginPath(); ctx.ellipse(px - 30, 718, 8, 9, 0, 0, 7); ctx.fillStyle = '#2a3050'; ctx.fill(); }
}

// ---- ring hardware ----
function sleeveRope(ctx, x0, y0, cx, cy, x1, y1, col, w = 9) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
  wl(ctx, w + 6, C.line); ctx.stroke(); wl(ctx, w, col); ctx.stroke();
  ctx.save(); ctx.translate(0, -w * 0.28); wl(ctx, w * 0.28, 'rgba(255,255,255,.55)'); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(0, w * 0.3); wl(ctx, w * 0.25, 'rgba(0,0,0,.35)'); ctx.stroke(); ctx.restore();
}
function ringPost(ctx, x, yb, h, pad) {
  ctx.fillStyle = grad(ctx, x - 14, 0, x + 14, 0, [[0, '#5a5e6a'], [0.35, '#e8eaf0'], [0.6, '#a9adb8'], [1, '#4a4d58']]);
  ctx.beginPath(); ctx.roundRect(x - 14, yb - h, 28, h, 5); ctx.fill(); wl(ctx, 4, C.line); ctx.stroke();
  ctx.fillStyle = 'rgba(120,70,40,.35)'; ctx.fillRect(x - 12, yb - 26, 24, 8);               // rust at the base clamp
  // tall padded turnbuckle cover with stitching and a velcro band
  const top = yb - h + 10, ph = h * 0.72;
  ctx.beginPath(); ctx.roundRect(x - 26, top, 52, ph, 16); ctx.fillStyle = pad; ctx.fill(); wl(ctx, 4.5, C.line); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(x - 18, top + 10, 8, ph - 20);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + 10, top + 10, 12, ph - 20);
  ctx.setLineDash([5, 5]); wl(ctx, 1.5, 'rgba(255,255,255,.55)'); ctx.beginPath(); ctx.roundRect(x - 21, top + 5, 42, ph - 10, 12); ctx.stroke(); ctx.setLineDash([]);
  for (const k of [0.33, 0.66]) { ctx.fillStyle = 'rgba(10,10,20,.8)'; ctx.fillRect(x - 27, top + ph * k - 6, 54, 12); }
}
function ropeTies(ctx, x, ys) { wl(ctx, 7, C.line); line2(ctx, x, ys[0] - 4, x, ys.at(-1) + 4); wl(ctx, 4, '#e9e6f2'); line2(ctx, x, ys[0] - 4, x, ys.at(-1) + 4); }

function canvasFloor(ctx, t) {   // the ring canvas: weave, rosin, scuffs, sweat, a painted logo, the light pool
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-700, 790); ctx.lineTo(2700, 790); ctx.lineTo(2700, 1500); ctx.lineTo(-700, 1500); ctx.closePath(); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, 790, 0, 1150, [[0, '#5d5a74'], [0.25, '#8f8aa6'], [1, '#bdb6d0']]); ctx.fillRect(-700, 790, 3400, 710);
  if (!A2.weave) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const r = rng(8);
    for (let i = 0; i < 64; i += 4) { x.fillStyle = `rgba(255,255,255,${0.05 + r() * 0.05})`; x.fillRect(0, i, 64, 1.5); x.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.04})`; x.fillRect(i, 0, 1.5, 64); }
    A2.weave = ctx.createPattern(c, 'repeat'); }
  ctx.save(); ctx.translate(0, 790); ctx.scale(1, 0.35); ctx.fillStyle = A2.weave; ctx.fillRect(-700, 0, 3400, 2100); ctx.restore();
  // logo painted on the canvas, in perspective
  ctx.save(); ctx.translate(1000, 945); ctx.scale(1, 0.2);
  ctx.beginPath(); ctx.arc(0, 0, 320, 0, 7); ctx.fillStyle = 'rgba(70,40,140,.35)'; ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(235,230,255,.45)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 270, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(235,230,255,.35)'; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; star(ctx, Math.cos(a) * 295, Math.sin(a) * 295, 10, 'rgba(255,214,107,.5)'); }
  ctx.font = 'bold 120px Helvetica'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(245,240,255,.55)'; ctx.fillText('POSSIBLO', 0, 42); ctx.restore();
  // rosin powder, scuffs, sweat spots, tape marks
  const r = rng(31);
  for (let i = 0; i < 46; i++) { const x = -200 + r() * 2500, y = 805 + r() * 320, sc = 0.4 + (y - 790) / 400;
    ctx.beginPath(); ctx.ellipse(x, y, (14 + r() * 50) * sc, (2 + r() * 5) * sc, (r() - 0.5) * 0.1, 0, 7);
    ctx.fillStyle = r() < 0.45 ? 'rgba(255,255,255,.16)' : r() < 0.7 ? 'rgba(40,30,60,.18)' : 'rgba(70,60,100,.22)'; ctx.fill(); }
  for (let i = 0; i < 14; i++) { const x = 400 + r() * 1300, y = 860 + r() * 220; ctx.save(); ctx.translate(x, y); ctx.rotate((r() - 0.5) * 0.6); ctx.scale(1, 0.4);
    wl(ctx, 3, 'rgba(30,20,50,.2)'); ctx.beginPath(); ctx.ellipse(0, 0, 22, 9, 0, 0, 7); ctx.stroke(); ctx.restore(); }   // shoe prints
  ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.fillRect(1520, 860, 40, 6); ctx.fillRect(1537, 846, 6, 34);              // tape cross mark
  // light pool from the overhead rig
  ctx.globalCompositeOperation = 'lighter'; const sp = ctx.createRadialGradient(1000, 930, 30, 1000, 930, 760);
  sp.addColorStop(0, 'rgba(255,230,200,.30)'); sp.addColorStop(0.6, 'rgba(255,220,190,.08)'); sp.addColorStop(1, 'rgba(255,220,190,0)');
  ctx.save(); ctx.translate(1000, 930); ctx.scale(1, 0.32); ctx.translate(-1000, -930); ctx.fillStyle = sp; ctx.fillRect(-200, 200, 2400, 1500); ctx.restore();
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, 790, 0, 830, [[0, 'rgba(20,10,40,.6)'], [1, 'rgba(255,255,255,1)']]); ctx.fillRect(-700, 790, 3400, 40);   // far-edge occlusion
  ctx.restore();
  // far edge of the ring platform
  wl(ctx, 5, C.line); line2(ctx, -700, 790, 2700, 790); wl(ctx, 3, 'rgba(255,255,255,.25)'); line2(ctx, -700, 793, 2700, 793);
}
function star(ctx, x, y, r, c) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }

// ---- the full set, back to front (replaces arenaBG + ring) ----
function arenaBG(ctx, t) {
  buildArena();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#050409'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.3); putLayer(ctx, A2.L.far);
  // phone screens and camera flashes in the upper tier
  const r = rng(55); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) { const x = -480 + r() * 2950, y = 250 + Math.floor(r() * 9) * 19 - 6, on = Math.sin(t * 0.8 + i) > 0.2 - ARENA.phones * 1.4 || t > ARENA.hypeT; if (on) { ctx.fillStyle = 'rgba(200,225,255,.85)'; ctx.fillRect(x, y, 3, 5); } }
  for (const f of FLASHES) { const k = ((t - f.t) % 12 + 12) % 12, rate = t > ARENA.hypeT ? 1 : ARENA.flashRate; if (k > 0 && k < 0.1 && f.s < 0.6 + rate) { const a = 1 - k / 0.1, x = f.x, y = 250 + (f.y - 330) * 0.6; const rg = ctx.createRadialGradient(x, y, 0, x, y, 40 * f.s); rg.addColorStop(0, `rgba(255,255,255,${a})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(x - 50, y - 50, 100, 100); } }
  ctx.restore();
  ledRibbon(ctx, 424, 26, t);
  // ceiling rig + video cube (parallax 0.35)
  camSet(ctx, 0.35); truss(ctx, -500, 2500, 168, 22);
  for (let i = 0; i < 16; i++) { const x = -420 + i * 190; i % 3 === 1 ? movingHead(ctx, x, 190, Math.sin(t * 0.6 + i) * 0.4, '#fff1d8') : parCan(ctx, x, 190, '#ffe3b0'); }
  videoCube(ctx, t);
  // lower bowl: structure + live fans
  camSet(ctx, 0.5); putLayer(ctx, A2.L.bowl);
  for (const f of FANS) { const y = 760 - f.row * 44, d = f.row / 7;
    const hyped = t > ARENA.hypeT + 0.15 && f.hype > 0.45, stand = Math.max(hyped ? 16 * ss(seg(t, ARENA.hypeT + 0.15, ARENA.hypeT + 0.5)) : 0, f.hype > 0.25 ? 16 * ARENA.stand : 0);
    const bob = Math.sin(t * (hyped ? 9 : 2.4) + f.ph) * (hyped ? 4 : 1.2);
    fan(ctx, f.x, y - stand + bob, (0.62 - f.row * 0.03) * f.s, rng(f.seed), 1 - d * 0.6, 0.15 + d * 0.45);
    if (hyped && f.hype > 0.6) { const a = ss(seg(t, ARENA.hypeT + 0.2, ARENA.hypeT + 0.5)), sc = (0.62 - f.row * 0.03) * f.s; wl(ctx, 7 * sc, '#121016'); line2(ctx, f.x + 14 * sc, y - stand + bob - 4 * sc, f.x + (20 + Math.sin(t * 9 + f.ph) * 6) * sc, y - stand + bob - (20 + 50 * a) * sc); }
    if (f.phone || f.hype < ARENA.phones * 0.55) { const sc = (0.62 - f.row * 0.03) * f.s; ctx.fillStyle = 'rgba(210,230,255,.9)'; ctx.fillRect(f.x - 18 * sc, y - stand + bob - 40 * sc, 7 * sc, 11 * sc); }
  }
  // haze between bowl and floor
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = grad(ctx, 0, 250, 0, 820, [[0, 'rgba(60,40,90,0)'], [1, 'rgba(90,60,120,.28)']]); ctx.fillRect(0, 0, W, H);
  // floor level: LED ad boards + ringside (parallax 0.7)
  camSet(ctx, 0.7); ledRibbon(ctx, 690, 46, t + 3, -700, 2800); ringside(ctx, t);
  // depth of field: the further the camera pushes in, the softer the arena behind the ring
  const bl = ARENA.dof ?? (0.6 + Math.max(0, CAM.z - 1) * 4.5);
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.filter = `blur(${bl}px)`; tg.drawImage(ctx.canvas, 0, 0); tg.filter = 'none';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(tmpC, 0, 0);
}
function ring(ctx, t) {
  camSet(ctx, 0.85);
  const yb = 790, ys = [0, 1, 2].map(i => yb - 0.38 * SK * 0.75 - i * 0.2 * SK * 0.8);
  ringPost(ctx, 180, yb, 330, '#2f5ad8'); ringPost(ctx, 1700, yb, 330, '#f1eef8');
  ys.forEach((y, i) => sleeveRope(ctx, 180, y, 940, y + 4, 1700, y, ['#d8283a', '#f3f0f7', '#3d5bd8'][i]));
  for (const x of [433, 686, 1193, 1446]) ropeTies(ctx, x, ys.slice().reverse());
  // corner stool + bucket by the blue corner, outside the ropes
  ctx.fillStyle = '#1a1820'; ctx.fillRect(110, 742, 50, 10); wl(ctx, 4, '#2c2a34'); line2(ctx, 118, 752, 112, 790); line2(ctx, 152, 752, 158, 790);
  ctx.beginPath(); ctx.moveTo(206, 750); ctx.lineTo(238, 750); ctx.lineTo(234, 790); ctx.lineTo(210, 790); ctx.closePath(); ctx.fillStyle = '#3a6ad8'; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  camSet(ctx, 1);
  canvasFloor(ctx, t);
  // side ropes on the right (Dex hits these): from the near-right post toward the camera
  const bw = ARENA.ropeBow(t);
  for (let i = 0; i < 3; i++) { const y0 = 790 - 0.3 * SK * 0.75 - i * 0.2 * SK * 0.8, x0 = 1700, x1 = 2300, y1 = y0 + 520;
    sleeveRope(ctx, x0, y0, lerp(x0, x1, 0.25) + bw, lerp(y0, y1, 0.25), x1, y1, ['#d8283a', '#f3f0f7', '#3d5bd8'][i], 8); }
}
function beams(ctx, t) {   // volumetric cones from the rig fixtures + dust
  camSet(ctx, 0.4); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, w, a] of [[1000, 520, 0.10], [620, 260, 0.05], [1380, 260, 0.05], [240, 200, 0.03], [1760, 200, 0.03]]) {
    ctx.fillStyle = grad(ctx, 0, 210, 0, 1000, [[0, `rgba(255,230,190,${a})`], [1, 'rgba(255,230,190,0)']]);
    ctx.beginPath(); ctx.moveTo(x - 30, 210); ctx.lineTo(x + 30, 210); ctx.lineTo(x + w, 1000); ctx.lineTo(x - w, 1000); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  camSet(ctx, 0.9); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(5);
  for (let i = 0; i < 80; i++) { const x = 560 + r() * 900 + Math.sin(t * 0.7 + i) * 20, y = ((r() * 800 + t * (8 + r() * 14)) % 800) + 200; ctx.beginPath(); ctx.arc(x, y, 0.8 + r() * 2, 0, 7); ctx.fillStyle = `rgba(255,235,200,${0.2 + r() * 0.3})`; ctx.fill(); }
  ctx.restore();
}
