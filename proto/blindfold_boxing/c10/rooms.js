// =================== c10-c13 shared sets: gym_nana, doctor_office, operating_room / recovery (world px, CAM, parallax layers) ===================
// Used by c10, c12 (gym flashback), c13 (gym finale). build.json of those chapters lists "../c10/rooms.js".
// Clutter lists (from how the real places are built):
//  gym_nana (a small old boxing gym upstairs over a laundromat): bare brick back wall with patches of old cream paint, a painted
//    skirting band, two tall steel-framed street windows (small panes, grime, a cracked pane taped), a cast-iron radiator under the
//    left window, the radio on the right sill, fight posters (torn corners, tape), the dusty framed photo of young Nana, a paper
//    calendar on a nail, a notice board with index cards, a wall clock, a rack of skipping ropes, three pairs of old gloves on hooks,
//    exposed pipes + conduit under the ceiling, two bare bulbs in tin shades on cords, a speed-bag platform, the heavy bag on a chain,
//    a wooden bench with a towel and a water bottle, a fire bucket, a mop, scuffed plank floor (knots, worn path, tape marks, a drain),
//    the small ring on the right (faded posts, red/white/blue ropes in taped sleeves, a sagging apron skirt, worn canvas), Nana's stool.
//  doctor_office: pale green walls, a dado rail, a window with blinds (left), the Snellen chart, a framed diploma, a cork board, a
//    wall calendar, a steel instrument cabinet, a desk with a monitor, keyboard and files, a sharps box, an exam chair (padded, chrome),
//    a pedal bin, the plant, the red extinguisher on a bracket, an otoscope on the wall, a light switch; the door wall: a doorway with
//    a bright corridor (handrail, a trolley, ceiling panels), a coat hook with a coat, a hand-wash basin with a mirror and a dispenser.
//  operating_room: ceiling with a twin-dome theatre lamp on an arm, green-tiled walls, a scrub window, monitors on a boom, an anaesthesia
//    cart, an IV pole with a bag, the table with green drapes, a steel instrument tray, the wall clock; recovery: a bed with rails, a
//    pillow, a blanket, a monitor with a green trace, an IV pole, a curtain rail with a pale curtain, a window, a plastic chair.
const ROOM = { built: {} };
function roomCache(key, w, h, ox, oy, k, blur, paint) { return ROOM.built[key] ||= cacheLayer(w, h, ox, oy, k, blur, paint); }
const R2 = (x, a, b) => a + x() * (b - a);
function bricks(x, x0, y0, x1, y1, seed, base = [26, 40, 30]) {   // brick wall with mortar, colour variation, patches of old paint
  const r = rng(seed), bw = 62, bh = 22;
  x.fillStyle = '#3a2a26'; x.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let row = 0, y = y0; y < y1; row++, y += bh) for (let bx = x0 - (row % 2) * bw / 2; bx < x1; bx += bw) {
    const h = base[0] + r() * 8, s = base[1] + r() * 14, l = base[2] + r() * 10; x.fillStyle = `hsl(${h},${s}%,${l}%)`; x.fillRect(bx + 2, y + 2, bw - 4, bh - 4);
    if (r() < 0.25) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(bx + 2 + r() * 30, y + 2, 10 + r() * 20, bh - 4); }
    if (r() < 0.15) { x.fillStyle = 'rgba(255,230,200,.08)'; x.fillRect(bx + 4, y + 3, bw - 12, 3); }
  }
  for (let i = 0; i < 9; i++) { const px = x0 + r() * (x1 - x0), py = y0 + r() * (y1 - y0) * 0.7, w = 120 + r() * 260, hh = 60 + r() * 160;   // old cream paint
    x.save(); x.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, rr = 0.7 + r() * 0.35; x.lineTo(px + Math.cos(a) * w / 2 * rr, py + Math.sin(a) * hh / 2 * rr); } x.closePath(); x.fillStyle = 'rgba(205,190,160,.42)'; x.fill(); x.restore(); }
}
function steelWindow(x, x0, y0, w, h, sky, seed, crack = false) {   // tall steel-framed window, 3 x 5 panes, grime at the bottom
  const r = rng(seed); x.fillStyle = sky; x.fillRect(x0, y0, w, h);
  const cols = 3, rows = 5; x.fillStyle = 'rgba(40,40,46,.9)';
  for (let i = 0; i <= cols; i++) x.fillRect(x0 + i * w / cols - 5, y0, 10, h);
  for (let j = 0; j <= rows; j++) x.fillRect(x0, y0 + j * h / rows - 4, w, 8);
  x.fillStyle = grad(x, 0, y0 + h * 0.5, 0, y0 + h, [[0, 'rgba(80,70,60,0)'], [1, 'rgba(80,70,60,.45)']]); x.fillRect(x0, y0, w, h);
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(60,55,50,${0.08 + r() * 0.15})`; x.beginPath(); x.arc(x0 + r() * w, y0 + h * (0.5 + r() * 0.5), 3 + r() * 14, 0, 7); x.fill(); }
  if (crack) { wl(x, 2, 'rgba(255,255,255,.5)'); const cx = x0 + w / cols * 1.5, cy = y0 + h / rows * 3.4; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(k * 1.3) * 40, cy + Math.sin(k * 1.3) * 30); x.stroke(); }
    x.fillStyle = 'rgba(210,200,170,.75)'; x.save(); x.translate(cx, cy); x.rotate(0.6); x.fillRect(-44, -7, 88, 14); x.rotate(-1.2); x.fillRect(-40, -7, 80, 14); x.restore(); }
  x.strokeStyle = '#141318'; x.lineWidth = 14; x.strokeRect(x0, y0, w, h);
  x.fillStyle = '#5a504a'; x.fillRect(x0 - 24, y0 + h, w + 48, 18); x.fillStyle = 'rgba(255,240,220,.15)'; x.fillRect(x0 - 24, y0 + h, w + 48, 3);   // sill
}
function poster(x, px, py, w, h, seed, title, cols) {
  const r = rng(seed); x.save(); x.translate(px, py); x.rotate((r() - 0.5) * 0.05);
  x.fillStyle = cols[0]; x.fillRect(0, 0, w, h); x.fillStyle = cols[1]; x.fillRect(0, h * 0.62, w, h * 0.38);
  x.fillStyle = '#111'; for (const s of [-1, 1]) { x.beginPath(); x.arc(w / 2 + s * w * 0.18, h * 0.38, w * 0.1, 0, 7); x.fill(); x.fillRect(w / 2 + s * w * 0.18 - w * 0.07, h * 0.44, w * 0.14, h * 0.2); }
  x.font = `900 ${w * 0.16}px Impact, Helvetica, sans-serif`; x.textAlign = 'center'; x.fillStyle = cols[2]; x.fillText(title, w / 2, h * 0.17);
  x.font = `700 ${w * 0.07}px Helvetica`; x.fillStyle = 'rgba(255,255,255,.8)'; x.fillText('FRIDAY  8 PM', w / 2, h * 0.78); x.fillText('CITY HALL', w / 2, h * 0.88);
  x.fillStyle = 'rgba(255,240,200,.18)'; x.fillRect(0, 0, w, h);   // faded
  x.fillStyle = 'rgba(30,20,10,.25)'; for (let i = 0; i < 30; i++) x.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3);
  x.beginPath(); x.moveTo(w, h); x.lineTo(w - w * 0.22, h); x.lineTo(w, h - h * 0.12); x.closePath(); x.fillStyle = '#3a2a26'; x.fill();   // torn corner
  x.fillStyle = 'rgba(230,225,190,.7)'; x.fillRect(-6, -6, 26, 12); x.fillRect(w - 20, -6, 26, 12);   // tape
  x.restore();
}
// young Nana's photo: small, grainy, unreadable face (until c13); dust 0..1 greys it, wipe 0..1 clears a band
function nanaPhoto(x, px, py, s, dust = 1, wipe = 0, sharp = false) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.fillStyle = '#2a1a10'; x.fillRect(-60, -78, 120, 156); x.fillStyle = '#c9a24a'; x.fillRect(-55, -73, 110, 146); x.fillStyle = '#e8e0cc'; x.fillRect(-48, -66, 96, 132);
  x.fillStyle = '#8a7a66'; x.fillRect(-40, -58, 80, 116);   // sepia print
  x.fillStyle = grad(x, 0, -58, 0, 58, [[0, '#b8a68a'], [1, '#6a5a46']]); x.fillRect(-40, -58, 80, 116);
  // a young woman in a boxing stance with gloves up: silhouette only
  x.fillStyle = '#2a2018'; x.beginPath(); x.arc(-2, -22, 13, 0, 7); x.fill(); x.fillRect(-14, -10, 26, 40); x.fillRect(-12, 30, 9, 28); x.fillRect(4, 30, 9, 28);
  x.beginPath(); x.arc(14, -20, 8, 0, 7); x.arc(-16, -14, 8, 0, 7); x.fill();
  x.fillStyle = '#3a2a1e'; x.beginPath(); x.ellipse(-2, -33, 15, 6, 0, 0, 7); x.fill();   // hair
  if (sharp) { x.fillStyle = '#f2ece0'; for (const s2 of [-1, 1]) { x.beginPath(); x.arc(-2 + s2 * 5, -23, 2.2, 0, 7); x.fill(); } wl(x, 1.4, '#f2ece0'); x.beginPath(); x.arc(-2, -17, 4, 0.2, Math.PI - 0.2); x.stroke(); }
  x.fillStyle = `rgba(190,185,175,${0.65 * dust})`; x.fillRect(-48, -66, 96, 132);
  if (wipe > 0) { x.save(); x.beginPath(); x.rect(-48, -66 + 132 * (1 - wipe), 96, 132 * wipe); x.clip(); x.fillStyle = grad(x, 0, -58, 0, 58, [[0, '#b8a68a'], [1, '#6a5a46']]); x.fillRect(-40, -58, 80, 116);
    x.fillStyle = '#2a2018'; x.beginPath(); x.arc(-2, -22, 13, 0, 7); x.fill(); x.fillRect(-14, -10, 26, 40); x.restore(); }
  x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(-55, -73); x.lineTo(10, -73); x.lineTo(-55, 20); x.fill();   // glass glare
  x.restore();
}
// paper calendar: month grid, n days crossed in red marker (bandage weeks)
function paperCalendar(x, px, py, s, n = 0, crossT = 1, circle = -1) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-46, -56, 96, 128);
  x.fillStyle = '#f1ece0'; x.fillRect(-50, -60, 100, 128); x.fillStyle = '#b4262e'; x.fillRect(-50, -60, 100, 22);
  x.font = '700 12px Helvetica'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText('NOVEMBER', 0, -44);
  x.fillStyle = '#3a3a3a'; x.beginPath(); x.arc(0, -66, 3, 0, 7); x.fill();
  x.font = '600 8px Helvetica';
  for (let d = 0; d < 30; d++) { const c = (d + 3) % 7, rw = Math.floor((d + 3) / 7), cx = -45 + c * 13, cy = -26 + rw * 18;
    x.fillStyle = '#333'; x.fillText(String(d + 1), cx + 5, cy + 9);
    const k = d < n - 1 ? 1 : d === n - 1 ? crossT : 0;
    if (k > 0) { x.save(); wl(x, 1.8, '#c4202e'); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 10 * Math.min(1, k * 2), cy + 14 * Math.min(1, k * 2)); if (k > 0.5) { x.moveTo(cx + 10, cy); x.lineTo(cx + 10 - 10 * (k - 0.5) * 2, cy + 14 * (k - 0.5) * 2); } x.stroke(); x.restore(); }
    if (d === circle) { wl(x, 1.8, '#c4202e'); x.beginPath(); x.ellipse(cx + 6, cy + 6, 9, 8, 0.2, 0, 6.6); x.stroke(); } }
  x.restore();
}
function radioSet(x, px, py, s, glow = 0.6) {   // old valve radio on the sill: wood case, cloth grille, dial
  x.save(); x.translate(px, py); x.scale(s, s);
  x.beginPath(); x.roundRect(-70, -70, 140, 70, 16); x.fillStyle = '#5a3a22'; x.fill(); wl(x, 4, '#1a0f08'); x.stroke();
  x.fillStyle = '#c9b48a'; x.beginPath(); x.roundRect(-58, -60, 66, 50, 8); x.fill(); wl(x, 1, 'rgba(90,70,40,.6)'); for (let i = -56; i < 8; i += 5) line2(x, i, -58, i, -12);
  x.fillStyle = `rgba(255,200,120,${0.5 + glow * 0.5})`; x.fillRect(16, -58, 44, 18); wl(x, 1.5, '#7a2a10'); line2(x, 30, -58, 30, -40);
  for (const kx of [26, 50]) { x.beginPath(); x.arc(kx, -22, 7, 0, 7); x.fillStyle = '#2a1a10'; x.fill(); }
  x.restore();
}
function bulbShade(ctx, x, y, cord, on = 1, s = 1) {   // bare bulb in a tin shade on a cord
  wl(ctx, 3 * s, '#111'); line2(ctx, x, y - cord, x, y - 10 * s);
  ctx.beginPath(); ctx.moveTo(x - 40 * s, y + 10 * s); ctx.quadraticCurveTo(x - 30 * s, y - 16 * s, x, y - 18 * s); ctx.quadraticCurveTo(x + 30 * s, y - 16 * s, x + 40 * s, y + 10 * s); ctx.closePath();
  ctx.fillStyle = grad(ctx, x - 40 * s, 0, x + 40 * s, 0, [[0, '#2a3a36'], [0.5, '#5a6e68'], [1, '#22302c']]); ctx.fill(); wl(ctx, 2.5 * s, '#0a0a0a'); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y + 14 * s, 11 * s, 0, 7); ctx.fillStyle = on > 0 ? '#fff6d8' : '#8a8478'; ctx.fill();
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = ctx.createRadialGradient(x, y + 14 * s, 0, x, y + 14 * s, 130 * s); r.addColorStop(0, `rgba(255,230,170,${0.8 * on})`); r.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = r; ctx.fillRect(x - 140 * s, y - 120 * s, 280 * s, 280 * s); ctx.restore(); }
}
function heavyBag(ctx, x, y, s, swing = 0, lit = 1) {   // y = hook point; swing = angle (rad)
  ctx.save(); ctx.translate(x, y); ctx.rotate(swing);
  wl(ctx, 4 * s, '#111'); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(0, 10 * s + i * 14 * s, 4 * s, 8 * s, i % 2 ? 0 : 1.4, 0, 7); ctx.stroke(); }   // chain
  for (const sx of [-1, 1]) line2(ctx, 0, 130 * s, sx * 50 * s, 170 * s);
  ctx.beginPath(); ctx.roundRect(-56 * s, 165 * s, 112 * s, 330 * s, 18 * s); ctx.fillStyle = grad(ctx, -56 * s, 0, 56 * s, 0, [[0, '#3a1612'], [0.35, '#8a2a1e'], [0.7, '#6a2016'], [1, '#2a0e0a']]); ctx.fill(); wl(ctx, 5 * s, C.line); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.3)'; for (const yy of [200, 330, 460]) ctx.fillRect(-56 * s, yy * s, 112 * s, 8 * s);
  wl(ctx, 2 * s, 'rgba(255,200,160,.25)'); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-40 * s + i * 14 * s, 240 * s); ctx.lineTo(-38 * s + i * 13 * s, 300 * s); ctx.stroke(); }   // cracks in the leather
  ctx.fillStyle = 'rgba(220,210,190,.75)'; ctx.fillRect(-30 * s, 380 * s, 60 * s, 30 * s);   // duct-tape patch
  ctx.fillStyle = `rgba(255,220,170,${0.25 * lit})`; ctx.fillRect(14 * s, 175 * s, 14 * s, 310 * s);
  ctx.restore();
}
// ---- volume helpers: recess reveals toward the vanishing point, soft drop shadows, corner AO, light falloff on a wall
const VPX = 960, VPY = 480;
function recess(x, x0, y0, w, h, d, col = '#2a2420', lit = 'rgba(255,240,220,.12)') {   // inner reveals of an opening (window/door) seen at eye level
  const k = d / 600, sx = (VPX - (x0 + w / 2)) * k, side = sx > 0 ? x0 + w : x0;   // the reveal facing the camera: on the VP side
  x.fillStyle = col; x.beginPath(); x.moveTo(side, y0); x.lineTo(side + sx, y0 + (VPY - y0) * k); x.lineTo(side + sx, y0 + h + (VPY - y0 - h) * k); x.lineTo(side, y0 + h); x.closePath(); x.fill();
  x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + w, y0); x.lineTo(x0 + w + (VPX - x0 - w) * k, y0 + (VPY - y0) * k); x.lineTo(x0 + (VPX - x0) * k, y0 + (VPY - y0) * k); x.closePath(); x.fill();   // head (soffit) in shadow
  x.fillStyle = lit; x.beginPath(); x.moveTo(x0, y0 + h); x.lineTo(x0 + w, y0 + h); x.lineTo(x0 + w + (VPX - x0 - w) * k, y0 + h + (VPY - y0 - h) * k); x.lineTo(x0 + (VPX - x0) * k, y0 + h + (VPY - y0 - h) * k); x.closePath(); x.fill();
}
function shadowOn(x, a = 0.45, blur = 16, dx = 6, dy = 12) { x.shadowColor = `rgba(8,4,12,${a})`; x.shadowBlur = blur; x.shadowOffsetX = dx; x.shadowOffsetY = dy; }
function shadowOff(x) { x.shadowColor = 'rgba(0,0,0,0)'; x.shadowBlur = 0; x.shadowOffsetX = 0; x.shadowOffsetY = 0; }
function cornerAO(x, x0, y0, x1, yFloor, yCeil, a = 0.45) {   // dark band where wall meets floor and ceiling, darker room corners
  x.fillStyle = grad(x, 0, yFloor - 120, 0, yFloor, [[0, 'rgba(0,0,0,0)'], [1, `rgba(10,6,14,${a})`]]); x.fillRect(x0, yFloor - 120, x1 - x0, 120);
  x.fillStyle = grad(x, 0, yCeil, 0, yCeil + 220, [[0, `rgba(10,6,14,${a * 1.2})`], [1, 'rgba(0,0,0,0)']]); x.fillRect(x0, yCeil, x1 - x0, 220);
  for (const [cx, dir] of [[x0, 1], [x1, -1]]) { x.fillStyle = grad(x, cx, 0, cx + dir * 400, 0, [[0, `rgba(10,6,14,${a})`], [1, 'rgba(0,0,0,0)']]); x.fillRect(Math.min(cx, cx + dir * 400), yCeil, 400, yFloor - yCeil); }
}
function wallPool(x, cx, cy, r, col, a) { const p = x.createRadialGradient(cx, cy, 10, cx, cy, r); p.addColorStop(0, `rgba(${col},${a})`); p.addColorStop(1, `rgba(${col},0)`); x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = p; x.fillRect(cx - r, cy - r, r * 2, r * 2); x.restore(); }
// ---------------------------------------------------------------- gym_nana
// World: back wall plane, floor line y 700 at parallax 1 view; the ring on the right (apron front at y APR, canvas top APR - 6).
const GYMW = { floor: 700, apron: 800, ringX0: 860, ringX1: 2350, bulb: P(1240, 180), bulb2: P(300, 200) };
const GYMT = { night: { wall: 0.34, sky: '#1a2a44', street: 'rgba(150,190,255,', warm: 0.2 }, day: { wall: 0.9, sky: '#cfe0ec', street: 'rgba(220,235,255,', warm: 0.25 }, evening: { wall: 0.62, sky: '#e8a070', street: 'rgba(255,190,130,', warm: 1 } };
function gymLayers(time) {
  const T = GYMT[time], key = 'gym_' + time;
  if (ROOM.built[key]) return ROOM.built[key];
  const L = {};
  L.wall = cacheLayer(3600, 1500, -900, -300, 0.6, 0, x => {
    bricks(x, -900, -300, 2700, 720, 31);
    x.fillStyle = '#2a201c'; x.fillRect(-900, 640, 3600, 80); x.fillStyle = 'rgba(200,180,150,.25)'; x.fillRect(-900, 640, 3600, 6);   // painted skirting band
    steelWindow(x, 60, 80, 400, 460, T.sky, 3, true); steelWindow(x, 1520, 80, 400, 460, T.sky, 4); recess(x, 60, 80, 400, 460, 70, '#4a3a32'); recess(x, 1520, 80, 400, 460, 70, '#4a3a32');
    if (time === 'night') for (const wx of [60, 1520]) { x.save(); x.beginPath(); x.rect(wx, 80, 400, 460); x.clip(); const sl = x.createRadialGradient(wx + 300, 40, 10, wx + 300, 40, 420); sl.addColorStop(0, 'rgba(210,230,255,.95)'); sl.addColorStop(0.2, 'rgba(120,150,200,.5)'); sl.addColorStop(1, 'rgba(20,30,60,0)'); x.fillStyle = sl; x.fillRect(wx, 80, 400, 460);
      x.fillStyle = 'rgba(255,160,70,.5)'; x.beginPath(); x.arc(wx + 80, 300, 30, 0, 7); x.fill(); x.fillStyle = '#121820'; x.fillRect(wx, 380, 400, 160); for (let i = 0; i < 8; i++) { x.fillStyle = i % 3 ? 'rgba(255,210,140,.7)' : 'rgba(170,210,255,.5)'; x.fillRect(wx + 20 + i * 48, 400 + (i % 2) * 40, 20, 26); } x.restore(); }
    if (time === 'evening') for (const wx of [60, 1520]) { x.save(); x.beginPath(); x.rect(wx, 80, 400, 460); x.clip(); x.fillStyle = '#3a2a3a'; x.fillRect(wx, 360, 400, 180); for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(255,220,150,.75)'; x.fillRect(wx + 20 + i * 48, 390 + (i % 2) * 40, 20, 26); } x.restore(); }
    shadowOn(x, 0.5, 14, 8, 14);
    // radiator under the left window
    x.fillStyle = '#4a4440'; for (let i = 0; i < 14; i++) { x.beginPath(); x.roundRect(110 + i * 22, 570, 18, 100, 8); x.fill(); } wl(x, 2, '#1a1816'); x.strokeRect(108, 568, 310, 104);
    radioSet(x, 1780, 538, 1.1);
    // posters, photo, calendar, notice board, clock, rope rack, gloves on hooks
    poster(x, 560, 130, 170, 240, 7, 'K.O. NIGHT', ['#c9a24a', '#8a1a1a', '#1a1a1a']); poster(x, 760, 160, 150, 210, 8, 'TITLE BOUT', ['#2a4a7a', '#d8d0b8', '#f0d040']); poster(x, 2010, 150, 160, 230, 9, 'GOLDEN GLOVES', ['#d8c8a0', '#2a2a2a', '#a01818']);
    nanaPhoto(x, 1010, 330, 0.9, 1); paperCalendar(x, 1150, 330, 1.0, 0);
    x.fillStyle = '#8a6a44'; x.fillRect(1240, 260, 200, 150); wl(x, 4, '#3a2a1a'); x.strokeRect(1240, 260, 200, 150); const rr = rng(17); for (let i = 0; i < 8; i++) { x.save(); x.translate(1252 + (i % 4) * 46 + rr() * 6, 272 + Math.floor(i / 4) * 64 + rr() * 6); x.rotate((rr() - 0.5) * 0.2); x.fillStyle = ['#f6f2e4', '#fff6a0', '#e8f0ff'][i % 3]; x.fillRect(0, 0, 38, 50); wl(x, 1, 'rgba(60,60,60,.5)'); for (let k = 0; k < 4; k++) line2(x, 4, 10 + k * 9, 32, 10 + k * 9); x.restore(); }
    x.beginPath(); x.arc(1340, 150, 40, 0, 7); x.fillStyle = '#efe8d8'; x.fill(); wl(x, 6, '#2a2420'); x.stroke(); wl(x, 4, '#111'); line2(x, 1340, 150, 1340, 122); line2(x, 1340, 150, 1360, 156);
    wl(x, 6, '#3a3430'); line2(x, 2240, 300, 2440, 300); for (let i = 0; i < 5; i++) { const rx = 2260 + i * 40; wl(x, 3, ['#c42020', '#2050c4', '#e0e0e0', '#20a050', '#e0a020'][i]); x.beginPath(); x.moveTo(rx, 300); x.quadraticCurveTo(rx + 6, 420, rx + 2, 520); x.stroke(); x.fillStyle = '#8a6a44'; x.fillRect(rx - 4, 300, 8, 26); }
    for (let i = 0; i < 3; i++) { const gx = -500 + i * 110; wl(x, 3, '#222'); line2(x, gx, 260, gx, 300); for (const s of [-1, 1]) { x.beginPath(); x.ellipse(gx + s * 22, 330, 24, 34, s * 0.2, 0, 7); x.fillStyle = ['#8a1a1a', '#1a3a8a', '#3a3a3a'][i]; x.fill(); wl(x, 3, C.line); x.stroke(); } }
    shadowOff(x);
    // pipes and conduit under the ceiling
    shadowOn(x, 0.5, 8, 0, 14);
    for (const [y, w, c] of [[-120, 22, '#4a4642'], [-80, 10, '#3a3a40'], [-60, 6, '#5a5048']]) { wl(x, w, c); line2(x, -900, y, 2700, y); wl(x, 2, 'rgba(255,240,220,.15)'); line2(x, -900, y - w / 3, 2700, y - w / 3); }
    for (let i = 0; i < 12; i++) { x.fillStyle = '#2a2826'; x.fillRect(-800 + i * 300, -136, 10, 40); }
    shadowOff(x);
    // door far left: green paint, wired glass panel, push bar
    x.fillStyle = '#2a4a3a'; x.fillRect(-760, 160, 230, 520); x.fillStyle = 'rgba(160,190,200,.4)'; x.fillRect(-720, 200, 150, 160); wl(x, 1, 'rgba(255,255,255,.2)'); for (let i = 0; i < 8; i++) { line2(x, -720 + i * 20, 200, -720 + i * 20, 360); line2(x, -720, 200 + i * 20, -570, 200 + i * 20); }
    wl(x, 8, '#14120f'); x.strokeRect(-760, 160, 230, 520); x.fillStyle = '#a8a8a0'; x.fillRect(-740, 440, 190, 12);
    recess(x, -760, 160, 230, 520, 40, '#1e2a24');
    cornerAO(x, -900, -300, 2700, 720, -160, 0.5);
    // tonal light: night = dark except the street windows; day = bright cool; evening warm
    x.fillStyle = `rgba(6,6,14,${1 - T.wall})`; x.fillRect(-900, -300, 3600, 1500);
    if (time === 'evening') { x.fillStyle = 'rgba(255,150,60,.12)'; x.fillRect(-900, -300, 3600, 1500); }
    if (time === 'day') { x.fillStyle = 'rgba(160,190,230,.12)'; x.fillRect(-900, -300, 3600, 1500); }
    // light falloff on the wall: the bulb's pool (night/evening), window spill, haze toward the far corners
    if (time !== 'day') wallPool(x, 1240, 260, 900, '255,200,140', time === 'night' ? 0.22 : 0.16); else { wallPool(x, 260, 400, 900, '220,235,255', 0.12); wallPool(x, 1720, 400, 900, '220,235,255', 0.12); }
    if (time === 'evening') wallPool(x, 300, 260, 700, '255,200,140', 0.12);
  });
  L.floor = cacheLayer(4000, 900, -1100, 680, 0.6, 0, x => {   // plank floor in perspective to the vanishing point (960, 480)
    const VP = P(960, 480), y0 = 700, y1 = 1580;
    x.fillStyle = grad(x, 0, y0, 0, y1, [[0, '#5a4030'], [1, '#7a5a40']]); x.fillRect(-1100, y0, 4000, 900);
    const r = rng(9);
    for (let i = -40; i <= 40; i++) { const xb = 960 + i * 90, xt = VP.x + (xb - VP.x) * (y0 - VP.y) / (y1 - VP.y); wl(x, 2, 'rgba(30,18,10,.7)'); line2(x, xt, y0, xb, y1);
      x.fillStyle = `rgba(${r() < 0.5 ? '255,220,170' : '20,10,5'},${0.04 + r() * 0.06})`; const xb2 = xb + 90, xt2 = VP.x + (xb2 - VP.x) * (y0 - VP.y) / (y1 - VP.y); x.beginPath(); x.moveTo(xt, y0); x.lineTo(xt2, y0); x.lineTo(xb2, y1); x.lineTo(xb, y1); x.fill(); }
    for (let i = 0; i < 70; i++) { const yy = y0 + (r() ** 1.7) * 880, sc = (yy - VP.y) / (y1 - VP.y); x.fillStyle = 'rgba(20,10,4,.35)'; x.beginPath(); x.ellipse(-600 + r() * 3200, yy, 6 * sc + 2, 2 * sc + 1, 0, 0, 7); x.fill(); }   // knots
    x.fillStyle = 'rgba(255,230,190,.07)'; x.beginPath(); x.ellipse(800, 900, 700, 120, 0, 0, 7); x.fill();   // worn path
    x.fillStyle = 'rgba(230,220,180,.45)'; for (const [tx, ty, a] of [[300, 830, 0.1], [640, 1000, -0.05], [1500, 1100, 0.2]]) { x.save(); x.translate(tx, ty); x.rotate(a); x.fillRect(-50, -6, 100, 12); x.restore(); }   // tape marks
    x.fillStyle = grad(x, 0, y0, 0, y0 + 90, [[0, 'rgba(8,4,2,.55)'], [1, 'rgba(8,4,2,0)']]); x.fillRect(-1100, y0, 4000, 90);   // AO where floor meets wall
    x.save(); x.globalCompositeOperation = 'lighter'; x.filter = 'blur(14px)'; for (const wx of [60, 1520]) for (let i = 0; i < 3; i++) { x.fillStyle = `${T.street}${0.10 + (time === 'day' ? 0.08 : 0)})`; x.fillRect(wx + 20 + i * 133, y0 + 10, 100, 140 + i * 20); } x.restore();   // window reflections in the varnish
    x.fillStyle = `rgba(6,6,14,${(1 - T.wall) * 0.85})`; x.fillRect(-1100, y0, 4000, 900);
  });
  return ROOM.built[key] = L;
}
// the ring on the right: back posts at the wall's foot, front edge at GYMW.apron; drawn at parallax 1 after the floor
function gymRing(ctx, time, o = {}) {
  const part = o.part || 'all', T = GYMT[time], A = GYMW.apron, back = 650, x0 = GYMW.ringX0, x1 = GYMW.ringX1, dk = 1 - T.wall;
  const rc = ['#b8303a', '#d8d4dc', '#3a5ab8'], rp = k => [back - 70 - k * 50, A - 120 - k * 80];
  const post = (x, yb, h, w, pad) => { ctx.fillStyle = grad(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#4a4a52'], [0.3, '#b8b8c0'], [0.55, '#5a5a62'], [0.85, '#2a2a30'], [1, '#6a6a74']]); ctx.fillRect(x - w / 2, yb - h, w, h); ctx.beginPath(); ctx.roundRect(x - w * 0.9, yb - h * 0.95, w * 1.8, h * 0.62, w * 0.5); ctx.fillStyle = pad; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(x - w * 0.7, yb - h * 0.9, w * 0.3, h * 0.5); };
  if (part !== 'front') {
  // canvas top (trapezoid), apron skirt
  ctx.beginPath(); ctx.moveTo(x0 + 120, back); ctx.lineTo(x1 - 60, back); ctx.lineTo(x1, A); ctx.lineTo(x0, A); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, back, 0, A, [[0, '#8a8290'], [1, '#c4bcc8']]); ctx.fill();
  const r = rng(61); for (let i = 0; i < 40; i++) { ctx.fillStyle = r() < 0.5 ? 'rgba(90,70,60,.18)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(x0 + 160 + r() * (x1 - x0 - 260), back + 10 + r() * (A - back - 20), 8 + r() * 30, 3 + r() * 6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(120,30,30,.35)'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2 + 60, (A + back) / 2, 180, 34, 0, 0, 7); ctx.fill();   // faded painted circle
  ctx.fillStyle = grad(ctx, 0, A, 0, A + 100, [[0, '#3a3046'], [1, '#1e1828']]); ctx.fillRect(x0 - 10, A, x1 - x0 + 20, 100);   // skirt
  wl(ctx, 2, 'rgba(0,0,0,.4)'); for (let i = 0; i < 30; i++) { const sx = x0 + i * 50; ctx.beginPath(); ctx.moveTo(sx, A + 4); ctx.quadraticCurveTo(sx + 10, A + 50, sx + 4, A + 98); ctx.stroke(); }   // skirt folds
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x0 - 10, A, x1 - x0 + 20, 5); wl(ctx, 4, C.line); line2(ctx, x0 - 10, A, x1 + 10, A);
  // posts + ropes (back corners small, front corners big)
  post(x0 + 120, back, 240, 12, '#7a2a30'); post(x1 - 60, back, 240, 12, '#d0ccd4');
  for (let k = 0; k < 3; k++) { const [yb, yf] = rp(k); sleeveRope(ctx, x0 + 120, yb - 20, (x0 + x1) / 2, yb - 14, x1 - 60, yb - 20, rc[k], 5); }
  }
  if (part !== 'back' && !o.noFront) { for (let k = 0; k < 3; k++) { const [yb, yf] = rp(k); sleeveRope(ctx, x0 + 120, yb - 20, x0 + 40, (yb + yf) / 2, x0, yf, rc[k], 7); sleeveRope(ctx, x1 - 60, yb - 20, x1 - 20, (yb + yf) / 2, x1, yf, rc[k], 7); }
    post(x0, A, 420, 20, '#2f5ad8'); post(x1, A, 420, 20, '#d8d4dc');
    for (let k = 0; k < 3; k++) { const [, yf] = rp(k); sleeveRope(ctx, x0, yf, (x0 + x1) / 2, yf + 10, x1, yf, rc[k], 9); }
    for (const x of [x0 + 380, x0 + 760, x1 - 380]) ropeTies(ctx, x, [rp(0)[1] + 4, rp(1)[1] + 6, rp(2)[1] + 6].reverse()); }
}
// the whole gym, back to front; o: time, bag (swing angle), cal (crossed days), photo {dust, wipe}, bulb (on 0..1), coinAt
function gymBG(ctx, t, o = {}) {
  const time = o.time || 'night', T = GYMT[time], L = gymLayers(time);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#07060b'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.7); putLayer(ctx, L.wall);
  if (o.cal != null || o.photo) { const keep = ctx.globalAlpha; if (o.photo) nanaPhoto(ctx, 1010, 330, 0.9, o.photo.dust ?? 1, o.photo.wipe ?? 0, o.photo.sharp);
    if (o.cal != null) paperCalendar(ctx, 1150, 330, 1.0, o.cal, o.calT ?? 1); if (time === 'night') { ctx.fillStyle = 'rgba(6,6,14,.6)'; ctx.fillRect(930, 230, 300, 200); } ctx.globalAlpha = keep; }
  // radio dial glow lives
  if (o.radio) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(1810, 495, 0, 1810, 495, 70); rg.addColorStop(0, `rgba(255,190,110,${0.35 * o.radio})`); rg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = rg; ctx.fillRect(1700, 400, 220, 200); ctx.restore(); }
  camSet(ctx, 0.85);
  if (!o.noBag) heavyBag(ctx, 560, -40, 0.95, o.bag ?? Math.sin(t * 0.9) * 0.015, T.warm);
  // bench with towel and bottle; speed-bag platform; fire bucket; mop
  ctx.fillStyle = '#4a3220'; ctx.fillRect(-300, 640, 420, 22); ctx.fillRect(-280, 662, 16, 60); ctx.fillRect(90, 662, 16, 60); ctx.fillStyle = '#d8d4c8'; ctx.beginPath(); ctx.moveTo(-180, 640); ctx.quadraticCurveTo(-150, 700, -120, 700); ctx.lineTo(-100, 640); ctx.fill();
  ctx.fillStyle = 'rgba(150,200,255,.6)'; ctx.fillRect(40, 600, 18, 40); ctx.fillStyle = '#2050c4'; ctx.fillRect(40, 594, 18, 8);
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-620, 200, 200, 30); ctx.beginPath(); ctx.ellipse(-520, 270, 26, 36, 0, 0, 7); ctx.fillStyle = '#7a2a1e'; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  ctx.fillStyle = '#b8202a'; ctx.beginPath(); ctx.moveTo(1960, 640); ctx.lineTo(2010, 640); ctx.lineTo(2004, 700); ctx.lineTo(1966, 700); ctx.fill(); ctx.fillStyle = '#e8d8a0'; ctx.font = '700 12px Helvetica'; ctx.fillText('FIRE', 1970, 670);
  wl(ctx, 5, '#8a6a40'); line2(ctx, 2060, 380, 2100, 700); ctx.fillStyle = '#9a9488'; ctx.beginPath(); ctx.ellipse(2104, 704, 26, 10, 0, 0, 7); ctx.fill();
  camSet(ctx, 1); putLayer(ctx, L.floor);
  // light pools on the floor
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (time === 'night') { for (const wx of [260, 1720]) { ctx.fillStyle = grad(ctx, 0, 700, 0, 1300, [[0, `${T.street}.16)`], [1, `${T.street}0)`]]); ctx.beginPath(); ctx.moveTo(wx - 200, 700); ctx.lineTo(wx + 200, 700); ctx.lineTo(wx + 700, 1300); ctx.lineTo(wx + 120, 1300); ctx.closePath(); ctx.fill();
      wl(ctx, 3, `${T.street}.06)`); for (let i = 1; i < 3; i++) line2(ctx, wx - 200 + i * 133, 700, wx + 120 + i * 193, 1300); } }
  if (time === 'day') for (const wx of [260, 1720]) { ctx.fillStyle = grad(ctx, 0, 700, 0, 1300, [[0, 'rgba(230,240,255,.28)'], [1, 'rgba(230,240,255,0)']]); ctx.beginPath(); ctx.moveTo(wx - 200, 700); ctx.lineTo(wx + 200, 700); ctx.lineTo(wx + 760, 1300); ctx.lineTo(wx + 140, 1300); ctx.closePath(); ctx.fill(); }
  const bp = ctx.createRadialGradient(1240, 820, 10, 1240, 820, 700); bp.addColorStop(0, `rgba(255,220,160,${time === 'night' ? 0.22 : 0.12})`); bp.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = bp; ctx.fillRect(400, 500, 1700, 700);
  ctx.restore();
  if (!o.noRing) gymRing(ctx, time, Object.assign({}, o, { part: o.ringFront === false ? 'back' : 'all' }));
  if (o.coinAt) coin(ctx, o.coinAt.x, o.coinAt.y, o.coinR || 14, 0.35, 0.6);
}
// over everything (before figures' foreground): hanging bulbs, light shafts with dust, the haze
function gymAir(ctx, t, o = {}) {
  const time = o.time || 'night', T = GYMT[time];
  camSet(ctx, 0.9); bulbShade(ctx, GYMW.bulb.x, GYMW.bulb.y, 400, o.bulb ?? 1); bulbShade(ctx, GYMW.bulb2.x, GYMW.bulb2.y, 400, time === 'night' ? 0 : 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cone = (x, y, w, a, col) => { ctx.fillStyle = grad(ctx, 0, y, 0, y + 800, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x + w, y + 800); ctx.lineTo(x - w, y + 800); ctx.closePath(); ctx.fill(); };
  cone(GYMW.bulb.x, GYMW.bulb.y + 20, 420, 0.13 * (o.bulb ?? 1), '255,225,170'); if (time !== 'night') cone(GYMW.bulb2.x, GYMW.bulb2.y + 20, 380, 0.08, '255,225,170');
  if (time !== 'evening') { camSet(ctx, 0.8); const sc = time === 'night' ? '150,190,255' : '230,240,255', a = time === 'night' ? 0.07 : 0.13;
    for (const wx of [260, 1720]) { ctx.fillStyle = grad(ctx, wx, 300, wx + 500, 900, [[0, `rgba(${sc},${a})`], [1, `rgba(${sc},0)`]]); ctx.beginPath(); ctx.moveTo(wx - 200, 80); ctx.lineTo(wx + 200, 80); ctx.lineTo(wx + 700, 900); ctx.lineTo(wx + 100, 900); ctx.closePath(); ctx.fill(); } }
  camSet(ctx, 0.95); const r = rng(13); for (let i = 0; i < 90; i++) { const x = -200 + r() * 2400 + Math.sin(t * 0.5 + i) * 18, y = ((r() * 900 + t * (6 + r() * 10)) % 900) + 60; ctx.beginPath(); ctx.arc(x, y, 0.8 + r() * 1.8, 0, 7); ctx.fillStyle = `rgba(255,235,200,${0.12 + r() * 0.22})`; ctx.fill(); }
  ctx.restore();
}
// LIT presets per set (light3d.js)
const LITS = {
  gym_night: { lamp: { x: 1240, y: 180 }, rays: 0.7, key: [255, 214, 160], rim: [255, 230, 190], backL: [120, 170, 255], backR: [110, 160, 255], backK: 0.8, falloff: 1 },
  gym_day: { lamp: { x: 600, y: -200 }, rays: 0.5, key: [230, 240, 255], rim: [255, 255, 255], backL: [190, 210, 255], backR: [255, 210, 170], backK: 0.5, falloff: 0.5 },
  gym_evening: { lamp: { x: 1240, y: 180 }, rays: 0.6, key: [255, 190, 120], rim: [255, 220, 170], backL: [255, 150, 90], backR: [150, 170, 255], backK: 0.6, falloff: 0.7 },
  office: { lamp: { x: -400, y: 100 }, rays: 0, key: [250, 252, 255], rim: [255, 255, 255], backL: [210, 230, 255], backR: [255, 240, 220], backK: 0.35, falloff: 0.2 },
  theatre: { lamp: { x: 960, y: -300 }, rays: 0.5, key: [220, 255, 235], rim: [235, 255, 245], backL: [120, 220, 190], backR: [170, 210, 255], backK: 0.4, falloff: 0.6 },
};
function useLit(k) { Object.assign(LIT, { on: true }, LITS[k]); }
// ---------------------------------------------------------------- doctor_office (two walls: the chart wall and the door wall)
// chart wall seen at parallax 0.7, room floor y 760; door wall: doorway to a bright corridor in the middle.
const OFF = { sat: null };
function officeLayers() {
  if (ROOM.built.office) return ROOM.built.office; const L = {};
  L.chart = cacheLayer(3200, 1400, -640, -200, 0.6, 0, x => {
    x.fillStyle = grad(x, 0, -200, 0, 800, [[0, '#cfdcd2'], [1, '#b6c6bc']]); x.fillRect(-640, -200, 3200, 1400);
    x.fillStyle = '#a3b4aa'; x.fillRect(-640, 470, 3200, 300); x.fillStyle = '#e8ece6'; x.fillRect(-640, 462, 3200, 14);   // dado rail
    // window with blinds (left), daylight
    x.fillStyle = '#f6fbff'; x.fillRect(-520, 60, 520, 470); for (let y = 70; y < 520; y += 20) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(-500, y, 480, 12); x.fillStyle = 'rgba(140,160,170,.45)'; x.fillRect(-500, y + 12, 480, 3); }
    x.fillStyle = '#e1e6e2'; x.fillRect(-540, 40, 560, 22); x.fillRect(-540, 530, 560, 24); wl(x, 2, '#9aa'); line2(x, -40, 60, -40, 400);
    recess(x, -520, 60, 520, 470, 60, '#aab8b0', 'rgba(255,255,255,.35)');
    shadowOn(x, 0.28, 14, 6, 10);
    // diploma, cork board, calendar (wall), switch
    x.fillStyle = '#6a4a2a'; x.fillRect(140, 100, 230, 170); x.fillStyle = '#f4efe2'; x.fillRect(154, 114, 202, 142); x.font = '600 14px Georgia'; x.textAlign = 'center'; x.fillStyle = '#5a4a30'; x.fillText('DOCTOR OF MEDICINE', 255, 160); wl(x, 1, 'rgba(90,70,40,.5)'); for (let k = 0; k < 4; k++) line2(x, 180, 185 + k * 14, 330, 185 + k * 14); x.fillStyle = '#b08a3a'; x.beginPath(); x.arc(255, 238, 12, 0, 7); x.fill();
    x.fillStyle = '#b88a5a'; x.fillRect(120, 310, 270, 150); const r = rng(5); for (let i = 0; i < 7; i++) { x.save(); x.translate(132 + (i % 4) * 64 + r() * 8, 322 + Math.floor(i / 4) * 66); x.rotate((r() - 0.5) * 0.2); x.fillStyle = ['#fff7a8', '#ffffff', '#ffd1dc', '#c9f0ff'][i % 4]; x.fillRect(0, 0, 52, 52); wl(x, 1, 'rgba(60,60,60,.4)'); for (let k = 0; k < 3; k++) line2(x, 6, 14 + k * 11, 44, 14 + k * 11); x.restore(); x.fillStyle = '#c4202e'; x.beginPath(); x.arc(156 + (i % 4) * 64, 326 + Math.floor(i / 4) * 66, 4, 0, 7); x.fill(); }
    // the Snellen chart
    x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(1006, 76, 300, 520); x.fillStyle = '#fbfbf7'; x.fillRect(1000, 70, 300, 520); x.strokeStyle = '#8a8f8a'; x.lineWidth = 6; x.strokeRect(1000, 70, 300, 520);
    const rows = [['E', 92], ['F P', 62], ['T O Z', 44], ['L P E D', 33], ['P E C F D', 25], ['E D F C Z P', 19], ['F E L O P Z D', 15], ['D E F P O T E C', 12]];
    x.textAlign = 'center'; let y = 170; rows.forEach(([s, f], i) => { x.font = `bold ${f}px Helvetica`; x.fillStyle = '#111'; x.fillText(s, 1150, y); x.font = '9px Helvetica'; x.fillStyle = '#777'; x.fillText(['20/200', '20/100', '20/70', '20/50', '20/40', '20/30', '20/25', '20/20'][i], 1270, y); if (i === 4) { x.fillStyle = '#c4202e'; x.fillRect(1025, y + 8, 250, 3); } y += f + 24; });
    // wall calendar with a red circle (c10 s002)
    x.fillStyle = '#ffffff'; x.fillRect(1420, 330, 170, 210); x.fillStyle = '#2a6ab0'; x.fillRect(1420, 330, 170, 40); x.font = '700 16px Helvetica'; x.fillStyle = '#fff'; x.fillText('OCTOBER', 1505, 356);
    x.font = '11px Helvetica'; x.fillStyle = '#333'; for (let d = 0; d < 31; d++) { const c = (d + 1) % 7, rw = Math.floor((d + 1) / 7); x.fillText(String(d + 1), 1438 + c * 22, 390 + rw * 30); }
    x.fillStyle = '#e8ece9'; x.fillRect(1690, 300, 26, 40); x.fillStyle = '#4a4f55'; x.fillRect(1660, 360, 50, 80); x.fillRect(1680, 440, 8, 110);   // switch + otoscope
    // steel cabinet (right) with glass doors and bottles
    x.fillStyle = '#d7dde3'; x.fillRect(1820, 180, 320, 590); x.fillStyle = 'rgba(160,190,210,.55)'; x.fillRect(1840, 200, 130, 280); x.fillRect(1990, 200, 130, 280); for (let i = 0; i < 3; i++) { x.fillStyle = '#9aa6b0'; x.fillRect(1845, 280 + i * 80, 270, 5); for (let k = 0; k < 6; k++) { x.fillStyle = ['#e9eef2', '#c9a24a', '#ffffff', '#8ab0d0'][(k + i) % 4]; x.fillRect(1860 + k * 42, 240 + i * 80, 18, 38); } } wl(x, 4, '#7a8590'); x.strokeRect(1820, 180, 320, 590);
    x.fillStyle = '#e4e8ec'; x.fillRect(1820, 500, 320, 270); wl(x, 2, '#8a96a0'); x.strokeRect(1830, 510, 145, 250); x.strokeRect(1985, 510, 145, 250);
    shadowOff(x); x.fillStyle = '#a8b0b8'; x.beginPath(); x.moveTo(1820, 180); x.lineTo(1820 - 50, 200); x.lineTo(1820 - 50, 760); x.lineTo(1820, 770); x.closePath(); x.fill();   // cabinet side face toward the VP
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(1826, 186, 6, 580);
    wallPool(x, -260, 300, 1500, '255,255,250', 0.18); cornerAO(x, -640, -200, 2560, 770, -120, 0.3);
    x.fillStyle = grad(x, 0, 0, 2560, 0, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,60,60,.18)']]); x.fillRect(-640, -200, 3200, 1400);   // further from the window = dimmer
  });
  L.chartMid = cacheLayer(3200, 1000, -640, 300, 0.6, 0, x => {   // desk with monitor; plant; extinguisher on its bracket; sharps box; bin
    shadowOn(x, 0.35, 24, 10, 18);
    x.fillStyle = '#d8c4a4'; x.beginPath(); x.moveTo(260, 600); x.lineTo(780, 600); x.lineTo(800, 586); x.lineTo(280, 586); x.closePath(); x.fill();   // desk top face (seen a little from above)
    x.fillStyle = '#c8b090'; x.fillRect(260, 600, 520, 26); x.fillStyle = '#a89070'; x.fillRect(280, 626, 480, 150); shadowOff(x);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(280, 626, 480, 14); wl(x, 2, '#6a5a40'); x.strokeRect(300, 640, 200, 60); x.strokeRect(300, 706, 200, 60);
    x.fillStyle = '#1a1c22'; x.fillRect(470, 440, 230, 150); x.fillStyle = '#5a8ab0'; x.fillRect(480, 450, 210, 130); x.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 6; k++) x.fillRect(494, 466 + k * 18, 120 - k * 10, 6); x.fillStyle = '#2a2c32'; x.fillRect(570, 590, 30, 12); x.fillRect(420, 596, 200, 8);
    for (let i = 0; i < 4; i++) { x.fillStyle = ['#d8c890', '#a0c0e0', '#e0a0a0', '#f0f0e8'][i]; x.fillRect(300 + i * 8, 560 - i * 6, 120, 40 - i * 2); }
    x.fillStyle = '#e8d020'; x.fillRect(720, 540, 40, 60); x.fillStyle = '#c42020'; x.fillRect(720, 540, 40, 12);
  });
  L.door = cacheLayer(3200, 1400, -640, -200, 0.6, 0, x => {
    x.fillStyle = grad(x, 0, -200, 0, 800, [[0, '#cfdcd2'], [1, '#b6c6bc']]); x.fillRect(-640, -200, 3200, 1400); x.fillStyle = '#a3b4aa'; x.fillRect(-640, 470, 3200, 300); x.fillStyle = '#e8ece6'; x.fillRect(-640, 462, 3200, 14);
    // doorway with a bright corridor: ceiling panels, a handrail, a trolley, a far window
    const dx0 = 820, dx1 = 1110, dy0 = 40, dy1 = 770;
    x.fillStyle = '#f4f6f4'; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
    x.fillStyle = 'rgba(200,210,205,.7)'; x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx1, dy1); x.lineTo(dx1 - 60, 560); x.lineTo(dx0 + 60, 560); x.fill();
    x.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) x.fillRect(dx0 + 40 + i * 6, 60 + i * 50, dx1 - dx0 - 80 - i * 12, 18 - i * 4);
    wl(x, 4, '#a8b0ac'); line2(x, dx0 + 10, 430, dx0 + 70, 420); line2(x, dx1 - 10, 430, dx1 - 70, 420);
    x.fillStyle = '#c8d0d8'; x.fillRect(dx1 - 110, 470, 60, 70); wl(x, 3, '#8a9298'); line2(x, dx1 - 108, 540, dx1 - 108, 580); line2(x, dx1 - 52, 540, dx1 - 52, 580);
    x.fillStyle = '#e8f4ff'; x.fillRect(dx0 + 110, 200, 70, 120);
    x.fillStyle = '#e8e6e0'; x.fillRect(dx0 - 30, dy0 - 30, 30, dy1 - dy0 + 30); x.fillRect(dx1, dy0 - 30, 30, dy1 - dy0 + 30); x.fillRect(dx0 - 30, dy0 - 30, dx1 - dx0 + 60, 30); wl(x, 3, '#8a9090'); x.strokeRect(dx0 - 30, dy0 - 30, dx1 - dx0 + 60, dy1 - dy0 + 30);
    recess(x, dx0, dy0, dx1 - dx0, dy1 - dy0, 50, '#b8c2bc');
    // open door leaf on its hinge, kick plate
    x.fillStyle = '#d8c8a8'; x.beginPath(); x.moveTo(dx1 + 30, dy0); x.lineTo(dx1 + 150, dy0 + 40); x.lineTo(dx1 + 150, dy1 - 20); x.lineTo(dx1 + 30, dy1); x.fill(); wl(x, 3, '#8a7a60'); x.stroke(); x.fillStyle = '#b8bcc0'; x.fillRect(dx1 + 40, dy1 - 90, 100, 60);
    // coat hook with a coat, basin with mirror and soap dispenser, a poster on hand-washing, light switch
    wl(x, 4, '#666'); line2(x, 420, 160, 440, 170); x.fillStyle = '#4a5a6a'; x.beginPath(); x.moveTo(440, 170); x.quadraticCurveTo(380, 240, 390, 460); x.lineTo(500, 460); x.quadraticCurveTo(500, 240, 440, 170); x.fill(); wl(x, 3, C.line); x.stroke();
    x.fillStyle = '#eef2f4'; x.fillRect(1380, 470, 200, 40); x.beginPath(); x.ellipse(1480, 510, 100, 30, 0, 0, Math.PI); x.fill(); wl(x, 3, '#9aa6b0'); x.stroke(); x.fillStyle = '#c0c8d0'; x.fillRect(1470, 440, 12, 34);
    x.fillStyle = '#dfe8ee'; x.fillRect(1400, 180, 160, 220); wl(x, 6, '#a8b0b8'); x.strokeRect(1400, 180, 160, 220); x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.moveTo(1410, 190); x.lineTo(1480, 190); x.lineTo(1410, 300); x.fill();
    x.fillStyle = '#f4f4f4'; x.fillRect(1600, 300, 50, 90); x.fillStyle = '#6ab0d0'; x.fillRect(1608, 340, 34, 30);
    shadowOn(x, 0.28, 14, 6, 10); x.fillStyle = '#ffffff'; x.fillRect(150, 200, 160, 220); x.fillStyle = '#3a8ab0'; x.fillRect(150, 200, 160, 40); x.font = '700 14px Helvetica'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText('WASH HANDS', 230, 226); for (let k = 0; k < 4; k++) { x.fillStyle = '#9ac8e0'; x.beginPath(); x.arc(190 + (k % 2) * 80, 290 + Math.floor(k / 2) * 70, 24, 0, 7); x.fill(); }
    shadowOff(x); wallPool(x, 965, 300, 900, '255,255,250', 0.25); cornerAO(x, -640, -200, 2560, 770, -120, 0.3);
  });
  L.floor = cacheLayer(3600, 700, -800, 740, 0.6, 0, x => { x.fillStyle = grad(x, 0, 760, 0, 1440, [[0, '#9aa8a4'], [1, '#c4cecb']]); x.fillRect(-800, 760, 3600, 700);
    const r = rng(3); for (let i = 0; i < 26; i++) { wl(x, 2, 'rgba(90,100,100,.35)'); const xb = -800 + i * 160; line2(x, 960 + (xb - 960) * 0.3, 760, xb, 1440); } for (let k = 0; k < 6; k++) { const y = 760 + (k / 6) ** 1.6 * 680; line2(x, -800, y, 2800, y); }
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.08})`; x.fillRect(-800 + r() * 3600, 770 + r() * 660, 30 + r() * 80, 4); }
    x.fillStyle = '#5a6662'; x.fillRect(-800, 760, 3600, 10); });
  return ROOM.built.office = L;
}
function officePlant(ctx, x, y, s, col = 1) {   // potted plant (rubber plant), col 0..1 = saturation handled by caller
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = rng(44);
  ctx.fillStyle = '#9a5a3a'; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.lineTo(40, -90); ctx.lineTo(-40, -90); ctx.closePath(); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-46, -98, 92, 14);
  for (let i = 0; i < 20; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.4, L = 80 + r() * 150; ctx.save(); ctx.translate(0, -96); ctx.rotate(a); wl(ctx, 3, '#2a4a2a'); line2(ctx, 0, 0, L * 0.6, 0); ctx.translate(L * 0.6, 0); ctx.rotate((r() - 0.5) * 0.8);
    ctx.beginPath(); ctx.ellipse(L * 0.25, 0, L * 0.28, 16 + r() * 8, 0, 0, 7); ctx.fillStyle = r() < 0.5 ? '#2f7a3a' : '#4a9a4a'; ctx.fill(); wl(ctx, 2, 'rgba(10,40,10,.8)'); ctx.stroke(); wl(ctx, 1.5, 'rgba(200,255,200,.4)'); line2(ctx, 0, 0, L * 0.5, 0); ctx.restore(); }
  ctx.restore();
}
function extinguisher(ctx, x, y, s) {   // red extinguisher on a wall bracket with a sign above
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-36, -330, 72, 50); ctx.fillStyle = '#c4202e'; ctx.fillRect(-32, -326, 64, 42); ctx.fillStyle = '#fff'; ctx.font = '700 11px Helvetica'; ctx.textAlign = 'center'; ctx.fillText('FIRE', 0, -308); ctx.fillText('EXTING.', 0, -294);
  ctx.fillStyle = '#555'; ctx.fillRect(-30, -150, 60, 10);
  ctx.beginPath(); ctx.roundRect(-34, -240, 68, 230, 26); ctx.fillStyle = grad(ctx, -34, 0, 34, 0, [[0, '#7a0e16'], [0.3, '#e0283a'], [0.55, '#ff5a64'], [1, '#8a1018']]); ctx.fill(); wl(ctx, 5, C.line); ctx.stroke();
  ctx.fillStyle = '#e8e8e8'; ctx.fillRect(-28, -170, 56, 50); ctx.fillStyle = '#333'; for (let k = 0; k < 4; k++) ctx.fillRect(-20, -160 + k * 10, 40, 3);
  ctx.fillStyle = '#222'; ctx.fillRect(-14, -270, 28, 32); ctx.fillStyle = '#c0c0c0'; ctx.fillRect(-26, -280, 40, 10); wl(ctx, 7, '#1a1a1a'); ctx.beginPath(); ctx.moveTo(10, -262); ctx.quadraticCurveTo(70, -230, 46, -90); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-20, -230, 8, 190);
  ctx.restore();
}
function examChair(ctx, x, y, s, front = true) {   // padded exam chair on a chrome base; front = seat facing camera
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.ellipse(0, -4, 90, 16, 0, 0, 7); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.fillStyle = '#c8ccd2'; ctx.fillRect(-10, -110, 20, 106);
  ctx.beginPath(); ctx.roundRect(-90, -140, 180, 40, 14); ctx.fillStyle = '#2a5a7a'; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  { ctx.beginPath(); ctx.roundRect(-80, -330, 160, 200, 22); ctx.fillStyle = '#245070'; ctx.fill(); wl(ctx, 3, C.line); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-64, -318, 20, 170); }
  ctx.restore();
}
// sat: { '*': 0..1, plant, ext } saturation per part (c10 s014: the grey room, colours return one at a time)
function officeRoom(ctx, t, o = {}) {
  const L = officeLayers(), wall = o.wall || 'chart', satAll = o.sat ? (o.sat['*'] ?? 1) : 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#b6c6bc'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.7); putLayer(ctx, wall === 'chart' ? L.chart : L.door);
  if (wall === 'chart' && o.calCircle) { /* red circle on tomorrow */ wl(ctx, 4, '#d0202e'); ctx.beginPath(); ctx.ellipse(1438 + 4 * 22, 390 + 2 * 30 - 4, 14, 12, 0.2, 0, 6.6 * (o.calCircle)); ctx.stroke(); }
  camSet(ctx, 0.8); if (wall === 'chart') putLayer(ctx, L.chartMid);
  if (wall === 'chart') { officePlant(ctx, -300, 770, 1.1); extinguisher(ctx, 820, 760, 1.0); }
  else { officePlant(ctx, 1800, 770, 1.0); }
  camSet(ctx, 1); putLayer(ctx, L.floor);
  // window daylight across the floor + a soft sheen
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, -300, 780, 900, 1200, [[0, 'rgba(255,255,250,.22)'], [1, 'rgba(255,255,250,0)']]); ctx.beginPath(); ctx.moveTo(-400, 770); ctx.lineTo(200, 770); ctx.lineTo(900, 1300); ctx.lineTo(-300, 1300); ctx.fill(); ctx.restore();
  if (o.blur || CAM.z > 1.25) blurCopy(Math.min(18, (o.blur ?? 0) + Math.max(0, CAM.z - 1.2) * 3));
  if (satAll < 1) {   // grey room: desaturate everything, then paint the returning parts back in colour through a soft mask
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = `rgba(128,128,128,${1 - satAll})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    const back = (k, fn) => { if (!(o.sat[k] > 0)) return; tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); fn(tg); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.sat[k]; ctx.drawImage(tmpC, 0, 0); ctx.restore(); };
    back('plant', c => { camSet(c, 0.8); officePlant(c, -300, 770, 1.1); if (o.blur || CAM.z > 1.25) { c.setTransform(1, 0, 0, 1, 0, 0); } });
    back('ext', c => { camSet(c, 0.8); extinguisher(c, 820, 760, 1.0); });
  }
}
// ---------------------------------------------------------------- operating theatre + recovery room
function theatreBG(ctx, t, o = {}) {
  const L = ROOM.built.theatre ||= cacheLayer(3200, 1500, -640, -300, 0.6, 0, x => {
    x.fillStyle = '#7fa898'; x.fillRect(-640, -300, 3200, 1500);
    for (let yy = -300; yy < 800; yy += 40) for (let xx = -640; xx < 2560; xx += 40) { x.fillStyle = `rgba(${(xx * 7 + yy) % 3 ? '255,255,255' : '0,40,30'},.05)`; x.fillRect(xx + 1, yy + 1, 38, 38); }
    wl(x, 1.5, 'rgba(255,255,255,.25)'); for (let xx = -640; xx < 2560; xx += 40) line2(x, xx, -300, xx, 800); for (let yy = -300; yy < 800; yy += 40) line2(x, -640, yy, 2560, yy);
    x.fillStyle = '#cfe8e8'; x.fillRect(-300, 120, 360, 220); wl(x, 10, '#8a9a98'); x.strokeRect(-300, 120, 360, 220);   // scrub window
    x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.moveTo(-290, 130); x.lineTo(-180, 130); x.lineTo(-290, 260); x.fill();
    x.fillStyle = '#111'; x.fillRect(1500, 200, 300, 200); x.fillStyle = '#062016'; x.fillRect(1512, 212, 276, 176); wl(x, 3, '#3aff8a'); x.beginPath(); for (let k = 0; k < 60; k++) { const xx = 1520 + k * 4.4, yy = 280 - (k % 15 === 7 ? 50 : k % 15 === 8 ? -20 : 0); k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke();
    wl(x, 2, '#ffd23a'); x.beginPath(); for (let k = 0; k < 60; k++) { const xx = 1520 + k * 4.4, yy = 340 + Math.sin(k * 0.5) * 12; k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke();
    x.font = '700 30px Helvetica'; x.fillStyle = '#3aff8a'; x.fillText('72', 1720, 250); x.fillStyle = '#5ac8ff'; x.fillText('98', 1720, 300);
    x.fillStyle = '#d8dce0'; x.fillRect(2000, 420, 200, 360); for (let k = 0; k < 4; k++) { x.fillStyle = '#b8bcc0'; x.fillRect(2010, 440 + k * 80, 180, 60); x.fillStyle = '#7a8088'; x.fillRect(2080, 466 + k * 80, 40, 6); }
    x.fillStyle = '#5a6a66'; x.fillRect(-640, 740, 3200, 60);
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#26403a'; ctx.fillRect(0, 0, W, H); camSet(ctx, 0.7); putLayer(ctx, L);
  // the wall clock (live: o.clock = minutes past)
  const cm = o.clock ?? 0; ctx.save(); ctx.translate(960, 80); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fillStyle = '#fafaf6'; ctx.fill(); wl(ctx, 10, '#2a2a2a'); ctx.stroke();
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; wl(ctx, k % 3 ? 3 : 6, '#222'); line2(ctx, Math.sin(a) * 52, -Math.cos(a) * 52, Math.sin(a) * 62, -Math.cos(a) * 62); }
  const ha = (9 + cm / 60) / 12 * Math.PI * 2, ma = (cm % 60) / 60 * Math.PI * 2; wl(ctx, 7, '#111'); line2(ctx, 0, 0, Math.sin(ha) * 34, -Math.cos(ha) * 34); wl(ctx, 4, '#111'); line2(ctx, 0, 0, Math.sin(ma) * 52, -Math.cos(ma) * 52); wl(ctx, 2, '#c4202e'); const sa = (cm * 60 % 60) / 60 * Math.PI * 2; line2(ctx, 0, 0, Math.sin(sa) * 58, -Math.cos(sa) * 58);
  ctx.restore();
  // IV pole + bag, anaesthesia cart, the table with green drapes and a steel tray
  camSet(ctx, 0.85); wl(ctx, 6, '#b8c0c8'); line2(ctx, 380, 100, 380, 800); line2(ctx, 340, 110, 420, 110); ctx.fillStyle = 'rgba(220,240,255,.7)'; ctx.beginPath(); ctx.roundRect(350, 120, 46, 80, 10); ctx.fill(); wl(ctx, 2, '#8aa'); ctx.stroke(); wl(ctx, 2, '#bcd'); line2(ctx, 373, 200, 400, 600);
  ctx.fillStyle = '#4a5a68'; ctx.fillRect(1240, 420, 220, 360); for (let k = 0; k < 4; k++) { ctx.fillStyle = ['#e8c040', '#5ab0e0', '#e05050', '#8ac070'][k]; ctx.fillRect(1260, 440 + k * 70, 180, 50); }
  camSet(ctx, 1); ctx.fillStyle = grad(ctx, 0, 780, 0, 1300, [[0, '#6a8a80'], [1, '#9ab8ae']]); ctx.fillRect(-600, 780, 3200, 700);
}
// the twin-dome theatre lamp seen from below (screen space, big): on = 0..1
function theatreLamp(ctx, x, y, s, on = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  wl(ctx, 26, '#c8ccd0'); line2(ctx, 0, -600, 0, -120); ctx.fillStyle = '#b8bcc0'; ctx.beginPath(); ctx.arc(0, -120, 34, 0, 7); ctx.fill();
  for (const dx of [-170, 170]) { ctx.beginPath(); ctx.ellipse(dx, 0, 160, 130, 0, 0, 7); ctx.fillStyle = '#dfe3e6'; ctx.fill(); wl(ctx, 6, '#6a7076'); ctx.stroke();
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; ctx.beginPath(); ctx.arc(dx + Math.cos(a) * 80, Math.sin(a) * 64, 30, 0, 7); ctx.fillStyle = `rgba(255,255,240,${0.6 + 0.4 * on})`; ctx.fill(); }
    ctx.beginPath(); ctx.arc(dx, 0, 34, 0, 7); ctx.fillStyle = '#9aa0a6'; ctx.fill(); }
  wl(ctx, 18, '#c8ccd0'); line2(ctx, -170, -60, 170, -60);
  if (on > 0) { ctx.globalCompositeOperation = 'lighter'; for (const dx of [-170, 170]) { const r = ctx.createRadialGradient(dx, 0, 20, dx, 0, 420); r.addColorStop(0, `rgba(235,255,245,${0.85 * on})`); r.addColorStop(1, 'rgba(235,255,245,0)'); ctx.fillStyle = r; ctx.fillRect(dx - 440, -440, 880, 880); } }
  ctx.restore();
}
function recoveryBG(ctx, t, o = {}) {
  const L = ROOM.built.recov ||= cacheLayer(3200, 1500, -640, -300, 0.6, 2, x => {
    x.fillStyle = grad(x, 0, -300, 0, 800, [[0, '#d8e0e6'], [1, '#bcc8d0']]); x.fillRect(-640, -300, 3200, 1500);
    x.fillStyle = '#eef6ff'; x.fillRect(1300, 60, 500, 420); for (let k = 0; k < 4; k++) { x.fillStyle = '#9aa8b0'; x.fillRect(1300 + k * 166, 60, 8, 420); } x.fillStyle = 'rgba(180,200,220,.5)'; x.fillRect(1300, 330, 500, 150);
    wl(x, 6, '#a0a8b0'); line2(x, -640, 20, 1200, 20); x.fillStyle = '#c8d8d4'; for (let k = 0; k < 14; k++) { x.beginPath(); x.moveTo(-600 + k * 60, 24); x.quadraticCurveTo(-570 + k * 60, 400, -600 + k * 60, 780); x.lineTo(-540 + k * 60, 780); x.quadraticCurveTo(-570 + k * 60, 400, -540 + k * 60, 24); x.fill(); wl(x, 2, 'rgba(90,110,110,.4)'); x.stroke(); }
    x.fillStyle = '#1a1c20'; x.fillRect(950, 160, 220, 150); x.fillStyle = '#04140c'; x.fillRect(960, 170, 200, 130);
    x.fillStyle = '#7a8890'; x.fillRect(-640, 760, 3200, 40);
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c4d0d8'; ctx.fillRect(0, 0, W, H); camSet(ctx, 0.7); putLayer(ctx, L);
  camSet(ctx, 0.7); ctx.save(); wl(ctx, 3, '#3aff8a'); ctx.beginPath(); for (let k = 0; k < 44; k++) { const xx = 966 + k * 4.4, ph = (k * 4.4 - t * 120) % 200, yy = 236 - (Math.abs(ph) < 5 ? 40 : Math.abs(ph - 10) < 5 ? -14 : 0); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
}
// ---------------------------------------------------------------- gym_nana = the approved c02 gym (../c02/set_gym_in.js), so the room is the same in every chunk
// my older painted gym above stays only as a fallback; these wrappers send every gym shot to gymInBG / gymInFG / gymInLight.
const GYM_OWN = { gymBG, gymAir, useLit };
const GBA0 = gymInBagAngle; gymInBagAngle = (t, o = {}) => (o.bagA != null ? o.bagA : GBA0(t, o));   // a scripted swing (c10 bag slip)
gymBG = (ctx, t, o = {}) => gymInBG(ctx, t, Object.assign({ mood: o.time || 'evening' }, o, o.noBag ? { bag: false } : {}));
gymAir = (ctx, t, o = {}) => gymInFG(ctx, t, Object.assign({ mood: o.time || 'evening' }, o));
useLit = k => { if (/^gym_/.test(k)) { LIT.on = true; gymInLight({ mood: k.slice(4) }); } else GYM_OWN.useLit(k); };
const gymFig = (x, z, onRing, s = 400) => { const p = gymInPlace(x, z, onRing); return { x: p.x, y: p.y, s: s * p.k, par: p.par }; };
