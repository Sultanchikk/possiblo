// =================== gym_city: a big bright modern gym across town (c07, c09) ===================
// Clutter list (a modern commercial boxing gym in a converted warehouse):
//  room: ~22 m deep, 6 m high, white-painted brick walls, black steel roof trusses, long LED tube fixtures in rows (cold white),
//   silver spiral ducting; floor: black rubber tiles with grey flecks and seams, a lane of grey polished concrete, painted
//   floor markings (white lines and numbered stations); back wall: floor-to-ceiling mirror strip (cold reflections), a big
//   painted club logo "CITY BOXING" (fictional), a digital round timer (red LEDs), wall-mounted TV, rows of gloves on a rack,
//   a water fountain, kettlebell rack and plyo boxes; left: a row of black heavy bags on chains at different heights, two speed
//   bags on a platform, a skipping area; right: the ring on a high platform (blue canvas, white ropes, black posts with padded
//   covers, steps), a bench with towels and bottles; people training everywhere.
//  light: even, cold, overhead (LED rows) + soft bounce from the white walls; hard short shadows under everything; floor sheen.
// Projection: the lead's gym convention (floor y 900 at z 0, par = 900 / (900 + z)) via gymInP/gymInPlace (same camera math).
const CITY = { zW: 1500, xL: -1400, xR: 3300, CEIL: 60, FL: 900, ring: { x0: 1500, x1: 2700, z0: 0, z1: 700, RH: 120 }, built: false };
const cP = (x, y, z) => gymInP(x, y, z);
function cityQuad(ctx, pts, fill, stroke) { ctx.beginPath(); pts.forEach(([x, y, z], i) => { const p = gymInScr(x, y, z); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } }
// static back wall painted once (world coords on the wall plane z = zW), drawn through its parallax
function cityBuildWall() {
  if (CITY.wall) return; const r = rng(707);
  CITY.wall = cacheLayer(5200, 1100, -1600, -100, 1, 0, x => {
    x.fillStyle = '#e9ebee'; x.fillRect(-1600, -100, 5200, 1100);
    for (let row = 0; row < 40; row++) for (let col = -1; col < 80; col++) { const bx = -1600 + col * 68 + (row % 2) * 34, by = -100 + row * 26; x.fillStyle = `rgba(150,155,165,${0.05 + r() * 0.06})`; x.fillRect(bx, by, 66, 24); }   // painted brick
    x.fillStyle = 'rgba(120,126,140,.35)'; for (let row = 0; row < 40; row++) x.fillRect(-1600, -100 + row * 26 + 24, 5200, 2);
    // mirror strip with cold reflections of the lights and the room
    x.fillStyle = grad(x, 0, 360, 0, 860, [[0, '#9aa8b8'], [0.5, '#c6d2de'], [1, '#7d8a9a']]); x.fillRect(-700, 360, 1900, 500);
    for (let k = 0; k < 7; k++) { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(-700 + k * 280, 380, 120, 10); }
    x.fillStyle = 'rgba(40,46,60,.25)'; for (let k = 0; k < 9; k++) x.fillRect(-640 + k * 210, 560 + (k % 3) * 20, 34, 280);   // reflected people, soft
    x.strokeStyle = '#2a2e36'; x.lineWidth = 8; x.strokeRect(-700, 360, 1900, 500); for (let k = 1; k < 5; k++) { x.lineWidth = 3; x.beginPath(); x.moveTo(-700 + k * 380, 360); x.lineTo(-700 + k * 380, 860); x.stroke(); }
    // painted logo + banner
    x.font = '900 120px "Inter Display", Inter, sans-serif'; x.fillStyle = '#16181e'; x.fillText('CITY BOXING', 1500, 250); x.fillStyle = '#d8283a'; x.fillRect(1500, 270, 760, 14);
    x.font = '700 34px Inter, sans-serif'; x.fillStyle = '#5a5e68'; x.fillText('TRAIN HARD · STAY HUMBLE', 1510, 330);
    // digital timer, TV, glove rack, fountain, kettlebells, plyo boxes
    x.fillStyle = '#121418'; x.fillRect(2500, 120, 260, 110); x.fillStyle = '#ff3030'; x.font = '700 70px "JetBrains Mono", monospace'; x.fillText('2:41', 2525, 200);
    x.fillStyle = '#0c0d10'; x.fillRect(2850, 300, 300, 180); x.fillStyle = '#2a3a5a'; x.fillRect(2862, 312, 276, 156);
    x.fillStyle = '#3a3e48'; x.fillRect(1300, 560, 600, 14); x.fillRect(1300, 680, 600, 14); for (let k = 0; k < 10; k++) for (const yy of [500, 620]) { x.fillStyle = ['#c4202e', '#1a1a20', '#2a4ab8', '#e8e4dc'][k % 4]; x.beginPath(); x.ellipse(1330 + k * 58, yy + 50, 24, 30, 0, 0, 7); x.fill(); }
    x.fillStyle = '#b8bcc4'; x.fillRect(2300, 640, 90, 220); x.fillStyle = '#e8eef4'; x.fillRect(2310, 650, 70, 40);
    for (let k = 0; k < 6; k++) { x.fillStyle = '#1a1c22'; x.beginPath(); x.arc(2480 + k * 60, 840, 24, 0, 7); x.fill(); x.fillRect(2470 + k * 60, 800, 20, 18); }
    x.fillStyle = '#2a2c32'; for (let k = 0; k < 3; k++) x.fillRect(3000 + k * 130, 900 - (k + 2) * 50, 110, (k + 2) * 50);
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(-1600, 860, 5200, 40);   // AO at the floor line
  });
}
function cityBG(ctx, t, o = {}) {
  cityBuildWall(); GYM_IN.Ey = o.low ? 1000 : 540;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c8ccd2'; ctx.fillRect(0, 0, W, H);
  const zW = CITY.zW, sW = 900 / (900 + zW);
  // ceiling + side walls + floor as perspective quads
  gymInRot(ctx);
  cityQuad(ctx, [[CITY.xL, CITY.CEIL, -300], [CITY.xR, CITY.CEIL, -300], [CITY.xR, CITY.CEIL, zW], [CITY.xL, CITY.CEIL, zW]], '#2a2d34');
  cityQuad(ctx, [[CITY.xL, CITY.CEIL, -600], [CITY.xL, CITY.CEIL, zW], [CITY.xL, 900, zW], [CITY.xL, 900, -600]], '#d6d9de');
  cityQuad(ctx, [[CITY.xR, CITY.CEIL, -600], [CITY.xR, CITY.CEIL, zW], [CITY.xR, 900, zW], [CITY.xR, 900, -600]], '#cfd2d8');
  cityQuad(ctx, [[CITY.xL, 900, -600], [CITY.xR, 900, -600], [CITY.xR, 900, zW], [CITY.xL, 900, zW]], '#1c1d21');
  // rubber tiles: seams converging, grey flecks, a polished concrete lane with the lights' sheen
  ctx.lineWidth = 1.2; for (let x = CITY.xL; x <= CITY.xR; x += 200) { const a = gymInScr(x, 900, -600), b = gymInScr(x, 900, zW); ctx.strokeStyle = 'rgba(70,72,80,.7)'; line2(ctx, a.x, a.y, b.x, b.y); }
  for (let z = -600; z <= zW; z += 200) { const a = gymInScr(CITY.xL, 900, z), b = gymInScr(CITY.xR, 900, z); ctx.strokeStyle = 'rgba(70,72,80,.6)'; line2(ctx, a.x, a.y, b.x, b.y); }
  cityQuad(ctx, [[600, 900, -600], [1300, 900, -600], [1300, 900, zW], [600, 900, zW]], 'rgba(150,154,162,.35)');
  for (let k = 0; k < 6; k++) { const z = 100 + k * 230; cityQuad(ctx, [[640, 900, z], [1260, 900, z], [1260, 900, z + 30], [640, 900, z + 30]], 'rgba(255,255,255,.12)'); }   // sheen of the light rows on the concrete
  for (const [x0, z0] of [[-1100, 200], [-1100, 600], [200, 1100]]) cityQuad(ctx, [[x0, 900, z0], [x0 + 400, 900, z0], [x0 + 400, 900, z0 + 300], [x0, 900, z0 + 300]], null, 'rgba(240,240,240,.5)');   // painted station boxes
  // back wall (cached), trusses, ducts, LED rows
  camSet(ctx, sW); ctx.save(); ctx.translate(960 * (1 - sW), GYM_IN.Ey * (1 - sW)); ctx.scale(sW, sW); putLayer(ctx, CITY.wall); ctx.restore();
  gymInRot(ctx);
  for (let z = 0; z <= zW; z += 300) { const a = gymInScr(CITY.xL, CITY.CEIL + 40, z), b = gymInScr(CITY.xR, CITY.CEIL + 40, z); ctx.lineWidth = 14 * a.k; ctx.strokeStyle = '#121318'; line2(ctx, a.x, a.y, b.x, b.y); ctx.lineWidth = 3 * a.k; ctx.strokeStyle = 'rgba(255,255,255,.18)'; line2(ctx, a.x, a.y - 5 * a.k, b.x, b.y - 5 * a.k); }
  { const a = gymInScr(300, CITY.CEIL + 110, -150), b = gymInScr(300, CITY.CEIL + 110, zW); ctx.lineWidth = 70 * a.k; ctx.strokeStyle = '#9aa0aa'; line2(ctx, a.x, a.y, b.x, b.y); ctx.lineWidth = 20 * a.k; ctx.strokeStyle = 'rgba(255,255,255,.35)'; line2(ctx, a.x, a.y - 18 * a.k, b.x, b.y - 18 * b.k); }   // spiral duct
  for (const x of [-700, 600, 1900]) for (let z = 0; z <= zW; z += 300) { const a = gymInScr(x - 160, CITY.CEIL + 160, z), b = gymInScr(x + 160, CITY.CEIL + 160, z); ctx.lineWidth = 10 * a.k; ctx.strokeStyle = '#f4f8ff'; line2(ctx, a.x, a.y, b.x, b.y);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createRadialGradient((a.x + b.x) / 2, a.y, 0, (a.x + b.x) / 2, a.y, 160 * a.k); g2.addColorStop(0, 'rgba(230,240,255,.35)'); g2.addColorStop(1, 'rgba(230,240,255,0)'); ctx.fillStyle = g2; ctx.fillRect(a.x - 200 * a.k, a.y - 160 * a.k, (b.x - a.x) + 400 * a.k, 320 * a.k); ctx.restore(); }
  // heavy bags along the left (far to near), with chains and short shadows
  for (let k = 0; k < 5; k++) { const z = 1200 - k * 240, x = -900 + (k % 2) * 60, sw = Math.sin(t * 1.3 + k * 2) * 0.05 + (o.bagHit && k === 2 ? 0.2 * Math.sin(t * 6) * Math.exp(-((t % 2) * 2)) : 0);
    const s = 900 / (900 + z); camSet(ctx, s); const top = cP(x, CITY.CEIL + 40, z), bot = cP(x + Math.sin(sw) * 300, 700, z);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; const sh = cP(x, 900, z); ctx.beginPath(); ctx.ellipse(sh.x, sh.y, 70 * s, 12 * s, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#555a64'; ctx.lineWidth = 5 * s; line2(ctx, top.x, top.y, bot.x, (bot.y + top.y) / 2 + 40 * s);
    ctx.save(); ctx.translate(bot.x, bot.y); ctx.rotate(-sw); ctx.fillStyle = grad(ctx, -55 * s, 0, 55 * s, 0, [[0, '#0c0c10'], [0.4, '#2e3038'], [1, '#08080a']]); ctx.beginPath(); ctx.roundRect(-55 * s, -260 * s, 110 * s, 290 * s, 30 * s); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 3 * s; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-35 * s, -250 * s, 12 * s, 270 * s); ctx.fillStyle = '#d8283a'; ctx.fillRect(-55 * s, -150 * s, 110 * s, 16 * s); ctx.restore(); }
  // the ring (high platform): back posts + ropes, canvas, apron
  const R = CITY.ring, cy = 900 - R.RH;
  cityQuad(ctx, [[R.x0 - 40, cy, R.z0 - 40], [R.x1 + 40, cy, R.z0 - 40], [R.x1 + 40, cy, R.z1 + 40], [R.x0 - 40, cy, R.z1 + 40]], '#2a58b8');
  cityQuad(ctx, [[R.x0 - 40, cy, R.z0 - 40], [R.x1 + 40, cy, R.z0 - 40], [R.x1 + 40, 900, R.z0 - 40], [R.x0 - 40, 900, R.z0 - 40]], '#121318');
  cityQuad(ctx, [[R.x0 - 40, cy, R.z0 - 40], [R.x0 - 40, cy, R.z1 + 40], [R.x0 - 40, 900, R.z1 + 40], [R.x0 - 40, 900, R.z0 - 40]], '#1a1c22');
  { const a = gymInScr(R.x0, cy, R.z0), b = gymInScr(R.x1, cy, R.z0); ctx.font = `900 ${40 * a.k}px Inter, sans-serif`; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.textAlign = 'center'; const m = gymInScr((R.x0 + R.x1) / 2, cy + 70, R.z0 - 40); ctx.fillText('CITY BOXING', m.x, m.y); }
  cityRingSide(ctx, 'back'); cityRingSide(ctx, 'left'); cityRingSide(ctx, 'right');
  // depth of field
  const bl = o.dof ?? (0.6 + Math.max(0, CAM.z - 1) * 4);
  if (bl > 0.5) blurCopy(Math.min(bl, 22));
}
function cityPost(ctx, x, z) { const R = CITY.ring, cy = 900 - R.RH, a = gymInScr(x, cy - 300, z), b = gymInScr(x, cy, z); ctx.lineWidth = 22 * a.k; ctx.strokeStyle = '#0e0f12'; line2(ctx, a.x, a.y, b.x, b.y);
  ctx.lineWidth = 34 * a.k; ctx.strokeStyle = '#1e2a4a'; line2(ctx, a.x, a.y + 20 * a.k, a.x, a.y + 200 * a.k); ctx.lineWidth = 6 * a.k; ctx.strokeStyle = 'rgba(255,255,255,.25)'; line2(ctx, a.x - 8 * a.k, a.y + 24 * a.k, a.x - 8 * a.k, a.y + 196 * a.k); }
function cityRope(ctx, x0, z0, x1, z1, h) { const cy = 900 - CITY.ring.RH, a = gymInScr(x0, cy - h, z0), b = gymInScr(x1, cy - h, z1); ctx.lineWidth = 9 * Math.min(a.k, b.k) + 3; ctx.strokeStyle = '#0e0f12'; line2(ctx, a.x, a.y, b.x, b.y); ctx.lineWidth = 7 * Math.min(a.k, b.k); ctx.strokeStyle = '#f2f4f8'; line2(ctx, a.x, a.y, b.x, b.y); }
function cityRingSide(ctx, which) { const R = CITY.ring, H3 = [90, 170, 250];
  if (which === 'back') { cityPost(ctx, R.x0, R.z1); cityPost(ctx, R.x1, R.z1); H3.forEach(h => cityRope(ctx, R.x0, R.z1, R.x1, R.z1, h)); }
  if (which === 'left') H3.forEach(h => cityRope(ctx, R.x0, R.z1, R.x0, R.z0, h));
  if (which === 'right') H3.forEach(h => cityRope(ctx, R.x1, R.z1, R.x1, R.z0, h));
  if (which === 'front') { H3.forEach(h => cityRope(ctx, R.x0, R.z0, R.x1, R.z0, h)); cityPost(ctx, R.x0, R.z0); cityPost(ctx, R.x1, R.z0); } }
function cityFG(ctx, t, o = {}) { gymInRot(ctx); if (o.ropes !== false) cityRingSide(ctx, 'front'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(190,215,255,.25)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }   // cold grade
function cityLight() { Object.assign(LIT, { lamp: { x: 960, y: -200 }, rays: 0, key: [235, 242, 255], rim: [245, 250, 255], backL: [200, 220, 255], backR: [255, 255, 255], backK: 0.5, falloff: 0.35 }); }
const cityPlace = (x, z, ring = false) => { const p = gymInP(x, ring ? 900 - CITY.ring.RH : 900, z); return { x: p.x, y: p.y, k: p.s, par: p.s }; };
