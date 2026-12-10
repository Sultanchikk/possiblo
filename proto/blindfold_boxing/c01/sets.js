// =================== c01 sets beyond the arena two-shot ===================
// Clutter lists (from how the real places are built):
//  arena_wide from the upper bowl: roof girders, truss grid with par cans + moving heads, centre-hung video cube (live clock), upper tier
//    rows with phone screens, LED fascia ribbon, lower bowl rows in ellipses with aisles + step lights, floor seats, press tables with
//    laptop glow, LED ad boards round the apron, TV camera platforms, the ring (canvas, logo, posts, pads, ropes, steps), people at
//    ringside, fans' heads in the foreground (out of focus), haze + cones of light.
//  doctor_office: pale green wall, window with blinds and daylight, Snellen chart, framed diploma, cork board with notes, steel
//    instrument cabinet, plant, red extinguisher, wall otoscope, light switch, door frame; soft daylight, blown to white by the penlight.
//  corner (blue corner, outside the ropes): padded blue turnbuckle cover with velcro bands, three steel ring steps with rubber treads
//    and bolts, apron edge with skirt, rope sleeves and ties, bucket + stool, spit bucket towel, two coins on the top step.
const ST0 = 3.0;   // frozen set time (crowd, clock and flashes hold still)
function frozenArena() { Object.assign(ARENA, { clock: 72, round: 3, stand: 1, phones: 1, flashRate: 0.0, hypeT: 1e9, dof: null }); }
// a thick out-of-focus rope across the frame (screen space)
function frontRope(ctx, y0, y1, blur, col = '#d8283a', w = 46) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.filter = `blur(${blur}px)`;
  ctx.beginPath(); ctx.moveTo(-100, y0); ctx.quadraticCurveTo(960, (y0 + y1) / 2 + 18, 2020, y1); wl(ctx, w + 14, '#0c0a12'); ctx.stroke(); wl(ctx, w, col); ctx.stroke();
  ctx.save(); ctx.translate(0, -w * 0.25); wl(ctx, w * 0.22, 'rgba(255,240,230,.55)'); ctx.stroke(); ctx.restore();
  ctx.restore();
}
// ---------------------------------------------------------------- arena from the upper bowl (s020)
const HIGH = { built: false };
function buildHigh() {
  if (HIGH.built) return; HIGH.built = true;
  const mk = (blur, paint) => { const c = document.createElement('canvas'); c.width = W + 400; c.height = H + 400; const x = c.getContext('2d'); x.translate(200, 200); paint(x); if (!blur) return c;
    const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; const y = d.getContext('2d'); y.filter = `blur(${blur}px)`; y.drawImage(c, 0, 0); return d; };
  const CX = 960, CY = 640, r = rng(2026);
  // far: roof + upper tier ring (parallax 0.6)
  HIGH.far = mk(1.2, x => {
    x.fillStyle = grad(x, 0, -200, 0, 700, [[0, '#040309'], [1, '#120d1e']]); x.fillRect(-200, -200, W + 400, H + 400);
    wl(x, 7, '#0e0d16'); for (let i = -6; i < 16; i++) line2(x, CX + i * 160, -200, CX + i * 60, 200);
    for (let row = 15; row >= 0; row--) { const rx = 1180 + row * 46, ry = rx * 0.4, cy = CY - 120 - row * 10; x.beginPath(); x.ellipse(CX, cy, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); wl(x, 30, `hsl(262,14%,${13 - row * 0.4}%)`); x.stroke(); wl(x, 2, 'rgba(255,200,150,.14)'); x.beginPath(); x.ellipse(CX, cy - 13, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); x.stroke(); }
    for (let row = 0; row < 16; row++) { const rx = 1180 + row * 46, ry = rx * 0.4, cy = CY - 120 - row * 10;
      for (let i = 0; i < 260; i++) { const a = Math.PI * (1.02 + i / 260 * 0.96); if (Math.abs(((a * 18) % 1)) < 0.06) continue;
        const px = CX + Math.cos(a) * rx, py = cy + Math.sin(a) * ry; if (py > CY - 40) continue; const d = 0.5 + row / 32;
        x.beginPath(); x.arc(px, py, 2.4 + r() * 1.4, 0, 7); x.fillStyle = `hsl(${r() * 360},22%,${(18 + r() * 16) * d}%)`; x.fill(); } }
    x.fillStyle = '#07060b'; x.beginPath(); x.ellipse(CX, CY - 118, 1175, 470, 0, Math.PI, 0); x.lineTo(CX + 1175, CY - 90); x.ellipse(CX, CY - 90, 1175, 470, 0, 0, Math.PI, true); x.fill();
  });
  // mid: lower bowl rows (parallax 0.8)
  HIGH.mid = mk(0.8, x => {
    for (let row = 0; row < 18; row++) { const rx = 600 + row * 34, ry = rx * 0.44, cy = CY + 10 - row * 4;
      x.beginPath(); x.ellipse(CX, cy, rx + 4, ry + 2, 0, 0, 7); wl(x, 26, `hsl(262,14%,${16 - row * 0.4}%)`); x.stroke(); wl(x, 2, 'rgba(255,200,150,.18)'); x.beginPath(); x.ellipse(CX, cy - 12, rx, ry, 0, 0, 7); x.stroke();
      for (let i = 0; i < 150 + row * 8; i++) { const a = i / (150 + row * 8) * Math.PI * 2; if (Math.abs(Math.sin(a * 4)) < 0.05) continue;
        const px = CX + Math.cos(a) * rx, py = cy + Math.sin(a) * ry, near = Math.sin(a) > 0 ? 1.25 : 1, lit = 1 - row / 22;
        x.beginPath(); x.arc(px, py - 4 * near, (3.4 + r() * 1.6) * near, 0, 7); x.fillStyle = `hsl(${r() * 360},${22 + r() * 22}%,${(18 + r() * 18) * lit}%)`; x.fill();
        x.beginPath(); x.arc(px, py - 9 * near, (2.6 + r() * 0.8) * near, 0, 7); x.fillStyle = '#100d16'; x.fill();
        x.beginPath(); x.arc(px - 0.6, py - 10 * near, (2.4) * near, -2.6, -0.6); wl(x, 1, `rgba(255,190,140,${0.4 * lit})`); x.stroke(); } }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2; wl(x, 9, '#120e19'); line2(x, CX + Math.cos(a) * 590, CY + 10 + Math.sin(a) * 260, CX + Math.cos(a) * 1230, CY - 60 + Math.sin(a) * 540);
      for (let s = 0; s < 18; s++) { const u = s / 18; x.fillStyle = 'rgba(255,190,120,.7)'; x.fillRect(CX + Math.cos(a) * lerp(600, 1220, u) - 3, CY + 10 + Math.sin(a) * lerp(264, 536, u) - 1, 6, 2); } }
  });
  // floor: seats, press tables, boards, the ring (parallax 1.0)
  HIGH.floor = mk(0, x => {
    // arena floor: lit by the spill off the ring, falling to dark at the barrier; aisles; floor seats in straight blocks
    { const fg = x.createRadialGradient(CX, CY + 10, 60, CX, CY + 10, 620); fg.addColorStop(0, '#4a3c5c'); fg.addColorStop(0.55, '#2a2136'); fg.addColorStop(1, '#120e1a');
      x.save(); x.scale(1, 0.44); x.fillStyle = fg; x.beginPath(); x.arc(CX, (CY + 10) / 0.44, 600, 0, 7); x.fill(); x.restore(); }
    x.beginPath(); x.ellipse(CX, CY + 10, 600, 264, 0, 0, 7); wl(x, 6, '#0a0810'); x.stroke(); wl(x, 2, 'rgba(255,200,150,.25)'); x.stroke();
    for (const [bx, by, cols, rows, sx, sy] of [[CX - 330, CY - 190, 22, 3, 30, 18], [CX - 400, CY + 190, 27, 4, 30, 20], [CX - 560, CY - 70, 4, 9, 34, 22], [CX + 430, CY - 70, 4, 9, 34, 22]])
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { if (i === Math.floor(cols / 2) && cols > 10) continue; const px = bx + i * sx + (cols < 6 ? (j - rows / 2) * -6 * Math.sign(bx - CX) : 0), py = by + j * sy;
        x.fillStyle = '#0c0a12'; x.fillRect(px - 9, py - 2, 18, 10); x.beginPath(); x.arc(px, py - 4, 6, 0, 7); x.fillStyle = `hsl(${r() * 360},22%,${18 + r() * 18}%)`; x.fill();
        x.beginPath(); x.arc(px, py - 11, 4.6, 0, 7); x.fillStyle = '#100d16'; x.fill(); x.beginPath(); x.arc(px - 0.5, py - 12, 4.2, -2.6, -0.6); wl(x, 1.2, 'rgba(255,200,150,.55)'); x.stroke();
        if (r() < 0.12) { x.fillStyle = 'rgba(190,220,255,.75)'; x.fillRect(px + 4, py - 22, 5, 8); } }
    // press tables with laptop glow + LED boards round the apron
    for (const [y0, w0] of [[CY - 120, 300], [CY + 150, 380]]) { x.fillStyle = '#16121e'; x.fillRect(CX - w0, y0, w0 * 2, 14); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(150,190,255,.6)'; x.fillRect(CX - w0 + 20 + i * w0 / 6.2, y0 + 2, 14, 5); } }
    const ring = [[CX - 230, CY - 100], [CX + 230, CY - 100], [CX + 300, CY + 120], [CX - 300, CY + 120]];
    // apron + skirt
    x.beginPath(); x.moveTo(ring[0][0] - 26, ring[0][1] - 14); x.lineTo(ring[1][0] + 26, ring[1][1] - 14); x.lineTo(ring[2][0] + 36, ring[2][1] + 16); x.lineTo(ring[3][0] - 36, ring[3][1] + 16); x.closePath(); x.fillStyle = '#2a2236'; x.fill();
    x.fillStyle = '#1a1424'; x.beginPath(); x.moveTo(ring[3][0] - 36, ring[3][1] + 16); x.lineTo(ring[2][0] + 36, ring[2][1] + 16); x.lineTo(ring[2][0] + 34, ring[2][1] + 56); x.lineTo(ring[3][0] - 34, ring[3][1] + 56); x.fill();
    x.save(); x.beginPath(); x.moveTo(ring[3][0] - 34, ring[3][1] + 22); x.lineTo(ring[2][0] + 34, ring[2][1] + 22); x.lineTo(ring[2][0] + 34, ring[2][1] + 50); x.lineTo(ring[3][0] - 34, ring[3][1] + 50); x.clip();
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? 'rgba(216,40,58,.85)' : 'rgba(143,91,255,.85)'; x.fillRect(ring[3][0] - 34 + i * 76, ring[3][1] + 22, 76, 28); } x.font = 'bold 18px Helvetica'; x.fillStyle = '#fff'; x.fillText('POSSIBLO  FIGHT NIGHT', CX - 110, ring[3][1] + 43); x.restore();
    // canvas
    x.beginPath(); ring.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = grad(x, 0, CY - 100, 0, CY + 120, [[0, '#a39cb8'], [1, '#d6d0e4']]); x.fill();
    x.save(); x.clip(); x.translate(CX, CY + 10); x.scale(1, 0.46); x.beginPath(); x.arc(0, 0, 110, 0, 7); x.fillStyle = 'rgba(70,40,140,.4)'; x.fill(); x.lineWidth = 8; x.strokeStyle = 'rgba(240,235,255,.55)'; x.stroke();
    x.font = 'bold 44px Helvetica'; x.textAlign = 'center'; x.fillStyle = 'rgba(245,240,255,.6)'; x.fillText('POSSIBLO', 0, 16); x.restore();
    for (let i = 0; i < 30; i++) { x.beginPath(); x.ellipse(CX - 240 + r() * 480, CY - 80 + r() * 190, 6 + r() * 16, 2 + r() * 3, 0, 0, 7); x.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(40,30,60,.16)'; x.fill(); }
  });
}
function ringPostsHigh(ctx) {   // posts + ropes of the ring seen from above (drawn after the far fighters)
  const CX = 960, CY = 640, ring = [[CX - 230, CY - 100], [CX + 230, CY - 100], [CX + 300, CY + 120], [CX - 300, CY + 120]], pads = ['#2f5ad8', '#f1eef8', '#d8283a', '#f1eef8'];
  const top = (p, h) => [p[0], p[1] - h];
  for (let k = 0; k < 3; k++) { const h = 22 + k * 18; ctx.beginPath(); ring.forEach((p, i) => { const q = top(p, h); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); wl(ctx, 6, '#0c0a12'); ctx.stroke(); wl(ctx, 3.2, ['#d8283a', '#f3f0f7', '#3d5bd8'][k]); ctx.stroke(); }
  ring.forEach((p, i) => { ctx.fillStyle = '#b9bcc8'; ctx.fillRect(p[0] - 4, p[1] - 70, 8, 70); ctx.beginPath(); ctx.roundRect(p[0] - 8, p[1] - 66, 16, 46, 6); ctx.fillStyle = pads[i]; ctx.fill(); wl(ctx, 2.5, C.line); ctx.stroke(); });
}
function arenaHigh(ctx, t, crane) {
  buildHigh(); const put = (c, f, dy) => { ctx.setTransform(1, 0, 0, 1, 0, 0); const z = 1 + (CAM.z - 1) * f; ctx.translate(960, 540 + dy * f); ctx.scale(z, z); ctx.translate(-960, -540); ctx.drawImage(c, -200, -200); };
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#040309'; ctx.fillRect(0, 0, W, H);
  put(HIGH.far, 0.6, crane);
  // phone screens on the far tiers (frozen, all up)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(41);
  for (let i = 0; i < 700; i++) { const a = Math.PI * (1.03 + r() * 0.94), row = Math.floor(r() * 16), rx = 1180 + row * 46, x = 960 + Math.cos(a) * rx, y = 520 - row * 10 + Math.sin(a) * rx * 0.4 + crane * 0.6; if (y > 600) continue; ctx.fillStyle = `rgba(205,228,255,${0.5 + r() * 0.5})`; ctx.fillRect(x, y, 2, 3); }
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.translate(0, crane * 0.6); ledRibbon(ctx, 418, 14, ST0); ctx.restore();
  put(HIGH.mid, 0.8, crane);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; { const hz = ctx.createRadialGradient(960, 640 + crane, 100, 960, 640 + crane, 1100); hz.addColorStop(0, 'rgba(255,220,190,.16)'); hz.addColorStop(0.5, 'rgba(150,110,200,.07)'); hz.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H); } ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r2 = rng(42);
  for (let i = 0; i < 900; i++) { const a = r2() * Math.PI * 2, row = Math.floor(r2() * 18), rx = 600 + row * 34, x = 960 + Math.cos(a) * rx, y = 650 - row * 4 + Math.sin(a) * rx * 0.44 - 16 + crane * 0.8; ctx.fillStyle = `rgba(205,228,255,${0.55 + r2() * 0.45})`; ctx.fillRect(x, y, 3, 4); }
  for (const f of FLASHES.slice(0, 7)) { const x = 200 + f.x * 0.75, y = 330 + f.y * 0.5 + crane * 0.8; const rg = ctx.createRadialGradient(x, y, 0, x, y, 34 * f.s); rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(x - 40, y - 40, 80, 80); star4(ctx, x, y, 18 * f.s, 'rgba(255,255,255,.9)'); }
  ctx.restore();
  put(HIGH.floor, 1.0, crane);
  // light pool on the ring
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(960, 650 + crane); ctx.scale(1, 0.5); const pl = ctx.createRadialGradient(0, 0, 20, 0, 0, 460); pl.addColorStop(0, 'rgba(255,236,210,.35)'); pl.addColorStop(1, 'rgba(255,236,210,0)'); ctx.fillStyle = pl; ctx.fillRect(-500, -500, 1000, 1000); ctx.restore();
}
// ---------------------------------------------------------------- doctor's office (s008), painted once, soft
const OFFICE = {};
function officeBG(ctx) {
  if (!OFFICE.c) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), r = rng(12);
    x.fillStyle = grad(x, 0, 0, W, 0, [[0, '#dfe9e3'], [0.5, '#c9d6cf'], [1, '#a9b8b2']]); x.fillRect(0, 0, W, H);
    // window with blinds on the left, daylight
    x.fillStyle = '#f7fbff'; x.fillRect(60, 120, 520, 560); x.fillStyle = 'rgba(190,215,235,.6)'; x.fillRect(90, 150, 460, 500);
    for (let y = 150; y < 650; y += 22) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(90, y, 460, 12); x.fillStyle = 'rgba(150,165,175,.5)'; x.fillRect(90, y + 12, 460, 3); }
    x.fillStyle = '#e8ece9'; x.fillRect(40, 100, 560, 22); x.fillRect(40, 680, 560, 26);
    // Snellen chart
    x.fillStyle = '#fbfbf7'; x.fillRect(1180, 90, 300, 520); x.strokeStyle = '#8a8f8a'; x.lineWidth = 6; x.strokeRect(1180, 90, 300, 520);
    const rows = [['E', 96], ['F P', 64], ['T O Z', 46], ['L P E D', 34], ['P E C F D', 26], ['E D F C Z P', 20], ['F E L O P Z D', 15]];
    x.textAlign = 'center'; x.fillStyle = '#111'; let y = 200; rows.forEach(([s, f], i) => { x.font = `bold ${f}px Helvetica`; x.fillText(s, 1330, y); if (i === 4) { x.fillStyle = '#c4202e'; x.fillRect(1205, y + 8, 250, 3); x.fillStyle = '#111'; } y += f + 26; });
    // diploma, cork board, cabinet, extinguisher, plant, otoscope, switch, door frame
    x.fillStyle = '#6a4a2a'; x.fillRect(760, 160, 260, 190); x.fillStyle = '#f4efe2'; x.fillRect(776, 176, 228, 158); x.fillStyle = '#b08a3a'; x.beginPath(); x.arc(960, 300, 16, 0, 7); x.fill();
    x.fillStyle = '#b88a5a'; x.fillRect(700, 420, 300, 200); for (let i = 0; i < 9; i++) { x.fillStyle = ['#fff7a8', '#ffffff', '#ffd1dc', '#c9f0ff'][i % 4]; x.save(); x.translate(720 + (i % 3) * 92 + r() * 20, 440 + Math.floor(i / 3) * 60); x.rotate((r() - 0.5) * 0.2); x.fillRect(0, 0, 60, 46); x.restore(); x.fillStyle = '#c4202e'; x.beginPath(); x.arc(750 + (i % 3) * 92, 444 + Math.floor(i / 3) * 60, 4, 0, 7); x.fill(); }
    x.fillStyle = '#d7dde3'; x.fillRect(1560, 300, 300, 560); x.fillStyle = 'rgba(160,190,210,.6)'; x.fillRect(1580, 320, 260, 240); for (let i = 0; i < 3; i++) { x.fillStyle = '#9aa6b0'; x.fillRect(1590, 340 + i * 70, 240, 6); x.fillStyle = '#e9eef2'; x.fillRect(1600 + i * 60, 300 + i * 70, 30, 40); }
    x.fillStyle = '#c4202e'; x.beginPath(); x.roundRect(1060, 700, 70, 190, 18); x.fill(); x.fillStyle = '#222'; x.fillRect(1080, 680, 30, 24); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(1070, 720, 10, 150);
    x.fillStyle = '#7a5a3a'; x.beginPath(); x.moveTo(330, 980); x.lineTo(470, 980); x.lineTo(450, 860); x.lineTo(350, 860); x.fill();
    for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.2, L = 120 + r() * 160; x.save(); x.translate(400, 860); x.rotate(a); x.beginPath(); x.ellipse(L / 2, 0, L / 2, 18, 0, 0, 7); x.fillStyle = r() < 0.5 ? '#3f7a4a' : '#5a9a5a'; x.fill(); x.restore(); }
    x.fillStyle = '#e9ece9'; x.fillRect(1520, 120, 26, 40); x.fillStyle = '#4a4f55'; x.fillRect(1500, 600, 50, 90); x.fillRect(1520, 690, 8, 120);
    x.fillStyle = '#b9c4be'; x.fillRect(0, 880, W, 200);
    const d = document.createElement('canvas'); d.width = W; d.height = H; const y2 = d.getContext('2d'); y2.filter = 'blur(16px)'; y2.drawImage(c, 0, 0); OFFICE.c = d;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(OFFICE.c, 0, 0);
}
// ---------------------------------------------------------------- coins, steel steps, Nana's hand
function coin(ctx, x, y, r, tilt = 1, glint = 0.6, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, tilt);
  ctx.beginPath(); ctx.arc(0, r * 0.12 / Math.max(tilt, 0.2), r, 0, 7); ctx.fillStyle = '#6a5a3a'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = grad(ctx, -r, -r, r, r, [[0, '#f3dc9a'], [0.5, '#c9a24a'], [1, '#8a6a2a']]); ctx.fill(); ctx.lineWidth = r * 0.08; ctx.strokeStyle = '#3a2a10'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, 7); ctx.lineWidth = r * 0.05; ctx.strokeStyle = 'rgba(90,60,20,.6)'; ctx.stroke();
  ctx.font = `bold ${r * 0.8}px Helvetica`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(110,80,30,.6)'; ctx.fillText('1', 0, r * 0.3);
  ctx.restore();
  if (glint > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; star4(ctx, x - r * 0.4, y - r * 0.4 * tilt, r * 0.9 * glint, `rgba(255,250,230,${glint})`); ctx.restore(); }
}
// three steel ring steps seen from the side-front; coins on the top tread
function steelSteps(ctx, x, y, s, coins = 2, t = 0) {
  // corner steps: three diamond-plate treads on two bolted steel stringers, a padded handrail post, scuffed tape on the nosing
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  // floor shadow
  ctx.save(); ctx.filter = `blur(${0.12 * s}px)`; ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.ellipse(0.4, 0.3, 2.4, 0.22, 0, 0, 7); ctx.fill(); ctx.restore();
  const tread = (xx, yy, dp) => {
    // top face (perspective trapezoid), diamond plate
    const top = c => { c.beginPath(); c.moveTo(xx - 1.6, yy); c.lineTo(xx + 1.6, yy); c.lineTo(xx + 1.85, yy - dp); c.lineTo(xx - 1.35, yy - dp); c.closePath(); };
    top(ctx); ctx.fillStyle = grad(ctx, 0, yy - dp, 0, yy, [[0, '#9aa0ac'], [1, '#d6dae2']]); ctx.fill();
    ctx.save(); top(ctx); ctx.clip(); ctx.fillStyle = 'rgba(40,44,54,.45)';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 18; k++) { const u = (r + 0.5) / 4, px = xx - 1.55 + k * 0.19 + u * 0.25 + (r % 2) * 0.09, py = yy - u * dp;
      ctx.save(); ctx.translate(px, py); ctx.rotate(r % 2 ? 0.5 : -0.5); ctx.fillRect(-0.045, -0.009, 0.09, 0.018); ctx.restore(); }
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(xx - 1.6, yy - 0.012, 3.2, 0.012); ctx.restore();
    ctx.lineWidth = 0.025; ctx.strokeStyle = C.line; top(ctx); ctx.stroke();
    // nosing: thick front edge with yellow-black safety tape, scuffed
    ctx.fillStyle = grad(ctx, 0, yy, 0, yy + 0.2, [[0, '#5a5f6c'], [1, '#22242c']]); ctx.fillRect(xx - 1.6, yy, 3.2, 0.2);
    ctx.save(); ctx.beginPath(); ctx.rect(xx - 1.6, yy + 0.03, 3.2, 0.07); ctx.clip(); ctx.fillStyle = '#e8b62a'; ctx.fillRect(xx - 1.6, yy + 0.03, 3.2, 0.07);
    ctx.fillStyle = '#16161a'; for (let k = 0; k < 24; k++) { ctx.beginPath(); ctx.moveTo(xx - 1.6 + k * 0.15, yy + 0.1); ctx.lineTo(xx - 1.53 + k * 0.15, yy + 0.03); ctx.lineTo(xx - 1.46 + k * 0.15, yy + 0.03); ctx.lineTo(xx - 1.53 + k * 0.15, yy + 0.1); ctx.fill(); }
    const rs = rng(Math.round(xx * 100 + 7)); ctx.fillStyle = 'rgba(40,40,46,.7)'; for (let k = 0; k < 9; k++) ctx.fillRect(xx - 1.6 + rs() * 3.2, yy + 0.03, 0.05 + rs() * 0.12, 0.07); ctx.restore();
    ctx.strokeStyle = C.line; ctx.lineWidth = 0.025; ctx.strokeRect(xx - 1.6, yy, 3.2, 0.2);
  };
  // stringers (left and right): a bolted channel running down the flight
  const stringer = (sx, shade) => { ctx.beginPath(); ctx.moveTo(sx - 0.1, 0.25); ctx.lineTo(sx + 1.1, -1.2); ctx.lineTo(sx + 1.3, -1.2); ctx.lineTo(sx + 1.3, -0.95); ctx.lineTo(sx + 0.25, 0.25); ctx.closePath();
    ctx.fillStyle = shade; ctx.fill(); ctx.lineWidth = 0.025; ctx.strokeStyle = C.line; ctx.stroke();
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(sx + 0.15 + k * 0.3, 0.05 - k * 0.36, 0.028, 0, 7); ctx.fillStyle = '#c9ccd4'; ctx.fill(); ctx.stroke(); } };
  stringer(1.5, '#3a3d47');
  for (let i = 2; i >= 0; i--) tread(i * 0.5, -i * 0.42, 0.2);
  stringer(-1.75, '#4a4e5a');
  ctx.restore();
  const top = P(x + 1.0 * s, y - 0.84 * s - 0.12 * s);
  [[-0.5, -0.02, 0.4], [0.35, 0.03, -0.7]].slice(0, coins).forEach(([dx, dy, rt]) => coin(ctx, top.x + dx * s, top.y + dy * s, 0.13 * s, 0.38, 0.35 + 0.25 * Math.sin(t * 2 + dx * 5), rt * 0.2));
  return top;
}
// nanaHand, nanaFig, fanHair, fanFig moved to proto/lib/cast_town.js
