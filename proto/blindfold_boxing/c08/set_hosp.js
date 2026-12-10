// =================== c08 set: hospital_room (a shared ward bay, flat cool daylight) ===================
// Clutter list (from how a real hospital bay looks):
//  back wall: two-tone paint (pale mint above, darker sage below) with a grey vinyl bumper rail and a wooden-look handrail, scuffs,
//    a fixed medical headwall panel (oxygen and air outlets with green/yellow collars, suction gauge, call-light, reading lamp,
//    power sockets, a coiled call-button cord), a wall clock, a paper calendar (BIBLE), a hand-sanitiser dispenser, a sharps box;
//  window (left): aluminium frame, venetian blinds half up, cool overcast daylight, the blinds' stripes of light on the wall;
//  ceiling: suspended tiles with a flat LED panel; a privacy-curtain track with a pale blue patterned curtain pushed right (live sway);
//  bed: adjustable bed (grey frame, wheels with brakes, raised side rail, control pendant), mattress, white sheet, pale blue blanket,
//    two pillows; IV pole with a bag, drip chamber (live drip), line; a monitor on a swing arm (green ECG trace, live; SpO2 numbers);
//  bedside cabinet with a plastic cup and bent straw, tissues, a get-well card; an orange plastic chair; vinyl floor with fleck and
//    a soft sheen (window reflection), AO along the skirting and under the bed;
//  foreground (par 1.25, blurred): the edge of the next bay's curtain.
// Light: cool daylight key from the window (left), soft fill from the LED panel, soft contact shadows; slightly green-grey grade.
// World: floor FL 900 at z 0 (1 m ~ 230 px); back wall z 620; window x 160..620, y 300..640 on the back wall; bed x 700..1420 at
//  z 60..300 (mattress top y 690), head end left; chair x 1600, z 220; IV pole x 600, z 260; monitor on the wall at x 560, y 380.
const HOSP = { zW: 620, Ey: 540, bed: { x0: 700, x1: 1420, z0: 60, z1: 300, top: 690 }, built: false };
const hpS = z => 900 / (900 + z);
function hpP(x, y, z) { const s = hpS(z); return worldToScreen(960 + (x - 960) * s, HOSP.Ey + (y - HOSP.Ey) * s, s); }
function hpPlace(x, z, y = 900) { const s = hpS(z), p = P(960 + (x - 960) * s, HOSP.Ey + (y - HOSP.Ey) * s); return { x: p.x, y: p.y, k: s, par: s }; }
function hpQuad(ctx, pts, fill, line) { const q = pts.map(p => hpP(...p)); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.lineWidth = line[0]; ctx.strokeStyle = line[1]; ctx.stroke(); } }
function hpBox(ctx, x0, x1, y0, y1, z0, z1, top, front, side) {   // an axis box: top face, front face, the side toward the centre
  hpQuad(ctx, [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], top);
  const sx = x1 < 960 ? x1 : x0; hpQuad(ctx, [[sx, y0, z0], [sx, y0, z1], [sx, y1, z1], [sx, y1, z0]], side);
  hpQuad(ctx, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], front, [2, 'rgba(20,24,30,.8)']);
}
function hospLight() { Object.assign(LIT, { lamp: { x: 300, y: 200 }, rays: 0, key: [225, 238, 255], rim: [235, 245, 255], backL: [200, 225, 255], backR: [255, 240, 225], backK: 0.35, falloff: 0.3 }); }

function hospBG(ctx, t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#20262a'; ctx.fillRect(0, 0, W, H);
  const zW = HOSP.zW, L = -900, R = 2900;
  // ceiling, side walls, floor, back wall
  hpQuad(ctx, [[L, 120, -500], [R, 120, -500], [R, 120, zW], [L, 120, zW]], '#c9d0cc');
  for (let x = L; x <= R; x += 240) hpQuad(ctx, [[x, 120, -500], [x + 4, 120, -500], [x + 4, 120, zW], [x, 120, zW]], 'rgba(120,130,128,.5)');
  hpQuad(ctx, [[700, 121, 200], [1200, 121, 200], [1200, 121, 400], [700, 121, 400]], '#f6fbff');
  hpQuad(ctx, [[L, 900, -500], [R, 900, -500], [R, 900, zW], [L, 900, zW]], '#a9b0a8');
  { const a = hpP(L, 900, zW), b = hpP(R, 900, -500); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, a.y, 0, Math.min(H, b.y), [[0, 'rgba(225,230,230,1)'], [1, 'rgba(150,158,160,1)']]); ctx.fillRect(0, a.y, W, H - a.y); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const p = hpP(390, 900, 300); gxRad(ctx, p.x, p.y, 380, [[0, 'rgba(210,230,250,.25)'], [1, 'rgba(210,230,250,0)']], 0.25); ctx.restore(); }
  const r = rng(41); for (let i = 0; i < 700; i++) { const x = L + r() * (R - L), z = -500 + r() * (zW + 500), p = hpP(x, 900, z); ctx.fillStyle = r() < 0.5 ? 'rgba(80,88,84,.35)' : 'rgba(235,240,236,.35)'; ctx.fillRect(p.x, p.y, 3 * hpS(z), 2 * hpS(z)); }
  hpQuad(ctx, [[L, 120, zW], [R, 120, zW], [R, 610, zW], [L, 610, zW]], '#cfe0d6');
  hpQuad(ctx, [[L, 610, zW], [R, 610, zW], [R, 900, zW], [L, 900, zW]], '#9fb4a8');
  { const a = hpP(L, 120, zW), b = hpP(R, 900, zW); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, a.x, 0, b.x, 0, [[0, 'rgba(255,255,255,1)'], [0.3, 'rgba(255,255,255,1)'], [0.75, 'rgba(200,205,212,1)'], [1, 'rgba(160,168,178,1)']]); ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
    ctx.fillStyle = grad(ctx, 0, a.y, 0, a.y + 120 * hpS(zW), [[0, 'rgba(150,160,165,1)'], [1, 'rgba(255,255,255,1)']]); ctx.fillRect(a.x, a.y, b.x - a.x, 120 * hpS(zW)); ctx.restore();
    const rr = rng(5); for (let i = 0; i < 260; i++) { const p = hpP(L + rr() * (R - L), 140 + rr() * 740, zW); ctx.fillStyle = rr() < 0.5 ? 'rgba(90,110,100,.06)' : 'rgba(255,255,255,.08)'; ctx.fillRect(p.x, p.y, 6 + rr() * 20, 2); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; gxRad(ctx, hpP(390, 470, zW).x, hpP(390, 520, zW).y, 520, [[0, 'rgba(200,225,250,.35)'], [1, 'rgba(200,225,250,0)']], 0.9); ctx.restore(); }
  hpQuad(ctx, [[L, 600, zW - 2], [R, 600, zW - 2], [R, 622, zW - 2], [L, 622, zW - 2]], '#7d8a86', [1.5, 'rgba(30,36,40,.6)']);
  hpQuad(ctx, [[L, 880, zW - 2], [R, 880, zW - 2], [R, 900, zW - 2], [L, 900, zW - 2]], '#6c7874');
  // window with venetian blinds, cool daylight
  hpQuad(ctx, [[160, 300, zW], [620, 300, zW], [620, 640, zW], [160, 640, zW]], '#e8f0f6', [5, '#8a9498']);
  const sky = hpP(390, 470, zW); ctx.save(); ctx.fillStyle = 'rgba(160,185,205,.6)'; hpQuad(ctx, [[175, 420, zW], [605, 420, zW], [605, 625, zW], [175, 625, zW]], 'rgba(150,178,200,.55)'); ctx.restore();
  for (let k = 0; k < 13; k++) { const y = 305 + k * 9; hpQuad(ctx, [[166, y, zW - 3], [614, y, zW - 3], [614, y + 6, zW - 3], [166, y + 6, zW - 3]], k % 2 ? '#dde3e6' : '#cdd4d8'); }
  hpQuad(ctx, [[160, 418, zW - 4], [620, 418, zW - 4], [620, 426, zW - 4], [160, 426, zW - 4]], '#aab2b6');
  // blinds' light stripes on the floor (window daylight)
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let k = 0; k < 6; k++) hpQuad(ctx, [[260 + k * 30, 900, 420], [300 + k * 30, 900, 420], [420 + k * 60, 900, 60], [370 + k * 60, 900, 60]], 'rgba(200,220,240,.08)'); ctx.restore();
  // headwall panel with outlets, call light, lamp
  hpBox(ctx, 640, 1100, 380, 520, zW - 30, zW, '#e6ebe8', '#dfe5e2', '#c0c8c4');
  [[700, '#38a046'], [760, '#e6c43a'], [820, '#38a046']].forEach(([x, c]) => { const p = hpP(x, 460, zW - 30); ctx.fillStyle = '#8a9290'; ctx.beginPath(); ctx.arc(p.x, p.y, 13 * hpS(zW), 0, 7); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(p.x, p.y, 8 * hpS(zW), 0, 7); ctx.fill(); });
  { const p = hpP(900, 430, zW - 30), s = hpS(zW); ctx.fillStyle = '#c63a3a'; ctx.fillRect(p.x - 14 * s, p.y - 10 * s, 28 * s, 20 * s); ctx.fillStyle = '#f2f2f2'; ctx.fillRect(p.x + 30 * s, p.y - 12 * s, 50 * s, 24 * s); }
  // monitor on a swing arm, live ECG
  { const s = hpS(zW - 60), a = hpP(560, 330, zW - 60), b = hpP(560, 470, zW - 60); ctx.fillStyle = '#2a2f34'; ctx.fillRect(a.x - 70 * s, a.y, 140 * s, 110 * s); ctx.fillStyle = '#0a1210'; ctx.fillRect(a.x - 62 * s, a.y + 8 * s, 124 * s, 94 * s);
    ctx.strokeStyle = '#5cff7a'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, ph = (u * 3 + t * 1.2) % 1, yv = ph < 0.08 ? -Math.sin(ph / 0.08 * Math.PI) * 26 : ph < 0.12 ? 8 : Math.sin(ph * 12) * 2; const x = a.x - 58 * s + u * 116 * s, y = a.y + 40 * s + yv * s; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.fillStyle = '#5cd6ff'; ctx.font = `700 ${16 * s}px Inter, sans-serif`; ctx.fillText('98', a.x + 20 * s, a.y + 92 * s); ctx.fillStyle = '#5cff7a'; ctx.fillText('72', a.x - 50 * s, a.y + 92 * s);
    ctx.strokeStyle = '#4a5054'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(b.x, b.y - 30 * s); ctx.lineTo(hpP(560, 470, zW).x, hpP(560, 470, zW).y); ctx.stroke(); }
  // clock, calendar, sanitiser, sharps box
  { const p = hpP(1500, 260, zW), s = hpS(zW); ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.arc(p.x, p.y, 34 * s, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a2e30'; ctx.lineWidth = 3 * s; ctx.stroke(); const a1 = t * 0.02 + 1.2, a2 = t * 0.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + Math.cos(a1) * 18 * s, p.y + Math.sin(a1) * 18 * s); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + Math.cos(a2) * 26 * s, p.y + Math.sin(a2) * 26 * s); ctx.stroke(); }
  { const a = hpP(1700, 330, zW), s = hpS(zW); ctx.fillStyle = '#fbfbf6'; ctx.fillRect(a.x, a.y, 90 * s, 120 * s); ctx.fillStyle = '#c84040'; ctx.fillRect(a.x, a.y, 90 * s, 26 * s); ctx.fillStyle = 'rgba(40,40,50,.5)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) ctx.fillRect(a.x + 8 * s + i * 16 * s, a.y + 36 * s + j * 18 * s, 10 * s, 10 * s); }
  hpBox(ctx, 1880, 1930, 420, 520, zW - 30, zW, '#f0f2f0', '#e4e8e6', '#b8bec0'); hpBox(ctx, 1980, 2060, 640, 720, zW - 40, zW, '#ffd23a', '#f2c32a', '#b88e10');
  // privacy curtain on its ceiling track, pushed right (folds, live sway)
  { const z = 340, x0 = 1900, x1 = 2400, sw = Math.sin(t * 0.8) * 6; hpQuad(ctx, [[600, 130, z], [2500, 130, z], [2500, 138, z], [600, 138, z]], '#aab2b4');
    for (let k = 0; k < 10; k++) { const xa = x0 + k * (x1 - x0) / 10, xb = xa + (x1 - x0) / 10; hpQuad(ctx, [[xa, 140, z], [xb, 140, z], [xb + sw, 860, z], [xa + sw, 860, z]], k % 2 ? '#a7c6dc' : '#8fb2cc'); }
    hpQuad(ctx, [[x0, 140, z], [x1, 140, z], [x1, 860, z], [x0, 860, z]], null, [2, 'rgba(30,40,60,.6)']);
    for (let k = 0; k < 40; k++) { const rr = rng(k + 300), p = hpP(x0 + rr() * (x1 - x0), 160 + rr() * 680, z); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill(); } }
  // chair (orange shell) and bedside cabinet with a cup and a card
  { const z = 220, x0 = 1556, x1 = 1684, vin = ['#6f9a94', '#5b8580', '#47706b'], wood = ['#c08a58', '#a87444', '#8a5c34'];   // a padded vinyl visitor armchair with wooden arms
    const leg = (x, zz) => { const a = hpP(x, 860, zz), b = hpP(x, 900, zz); ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 7 * hpS(zz); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
    leg(x0 + 10, z + 84); leg(x1 - 10, z + 84);
    { const p = hpP(1620, 900, z + 45); ctx.fillStyle = 'rgba(20,30,30,.22)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 80 * hpS(z), 14 * hpS(z), 0, 0, 7); ctx.fill(); }
    // backrest: a thick padded cushion with a rounded top and a seam
    hpBox(ctx, x0 + 8, x1 - 8, 640, 790, z + 70, z + 92, vin[0], vin[1], vin[2]);
    { const a = hpP(x0 + 8, 640, z + 70), b = hpP(x1 - 8, 640, z + 70), s = hpS(z + 70); ctx.fillStyle = vin[0]; ctx.beginPath(); ctx.moveTo(a.x, a.y + 2); ctx.quadraticCurveTo((a.x + b.x) / 2, a.y - 26 * s, b.x, b.y + 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(20,24,30,.8)'; ctx.lineWidth = 2; ctx.stroke();
      const m = hpP(1620, 650, z + 70), m2 = hpP(1620, 780, z + 70); ctx.strokeStyle = 'rgba(30,50,48,.45)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m2.x, m2.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(a.x + 12 * s, a.y + 14 * s); ctx.quadraticCurveTo((a.x + b.x) / 2, a.y - 8 * s, b.x - 14 * s, b.y + 14 * s); ctx.stroke(); }
    // base, seat cushion (puffy front edge), wooden arms on posts
    hpBox(ctx, x0 + 6, x1 - 6, 812, 860, z, z + 86, vin[1], vin[2], vin[2]);
    hpBox(ctx, x0 + 22, x1 - 22, 784, 814, z - 4, z + 70, vin[0], vin[1], vin[2]);
    { const a = hpP(x0 + 22, 812, z - 4), b = hpP(x1 - 22, 812, z - 4); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 3 * hpS(z); ctx.beginPath(); ctx.moveTo(a.x + 6, a.y - 8 * hpS(z)); ctx.lineTo(b.x - 6, b.y - 8 * hpS(z)); ctx.stroke(); }
    for (const [ax0, ax1] of [[x0, x0 + 22], [x1 - 22, x1]]) { hpBox(ctx, ax0 + 6, ax1 - 6, 750, 812, z + 4, z + 16, wood[1], wood[1], wood[2]); hpBox(ctx, ax0, ax1, 738, 752, z - 8, z + 92, wood[0], wood[1], wood[2]); } }
  hpBox(ctx, 480, 640, 700, 900, 260, 360, '#e9ece8', '#d8ddda', '#b6bcba');
  { const p = hpP(520, 700, 300), s = hpS(300); ctx.fillStyle = 'rgba(220,235,245,.85)'; ctx.fillRect(p.x - 10 * s, p.y - 40 * s, 22 * s, 40 * s); ctx.strokeStyle = '#e04a4a'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(p.x, p.y - 30 * s); ctx.lineTo(p.x + 6 * s, p.y - 62 * s); ctx.lineTo(p.x + 18 * s, p.y - 70 * s); ctx.stroke();
    const c = hpP(600, 700, 320); ctx.fillStyle = '#f6e7a8'; ctx.beginPath(); ctx.moveTo(c.x - 16 * s, c.y); ctx.lineTo(c.x, c.y - 44 * s); ctx.lineTo(c.x + 16 * s, c.y); ctx.closePath(); ctx.fill(); 
    // bedside clutter: a vase of flowers at the back, a water jug, a box of tissues with one pulled up
    { const v = hpP(615, 700, 345), sv = hpS(345); ctx.fillStyle = 'rgba(200,225,235,.85)'; ctx.beginPath(); ctx.roundRect(v.x - 9 * sv, v.y - 34 * sv, 18 * sv, 34 * sv, 5 * sv); ctx.fill(); ctx.strokeStyle = 'rgba(60,80,90,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
      const fl = [[-22, -86, '#f06a8a'], [-6, -98, '#ffd04a'], [12, -90, '#f6f0f4'], [24, -78, '#e8507a'], [0, -76, '#ff9a4a']];
      for (const [fx, fy, col] of fl) { ctx.strokeStyle = '#4f8a3e'; ctx.lineWidth = 2 * sv; ctx.beginPath(); ctx.moveTo(v.x, v.y - 30 * sv); ctx.quadraticCurveTo(v.x + fx * 0.3 * sv, v.y - 55 * sv, v.x + fx * sv, v.y + fy * sv); ctx.stroke(); }
      for (const [fx, fy, col] of fl) { const fxp = v.x + fx * sv, fyp = v.y + fy * sv; ctx.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k * 1.2566; ctx.beginPath(); ctx.arc(fxp + Math.cos(a) * 5 * sv, fyp + Math.sin(a) * 5 * sv, 4.5 * sv, 0, 7); ctx.fill(); } ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(fxp, fyp, 3 * sv, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#5f9a48'; ctx.beginPath(); ctx.ellipse(v.x - 12 * sv, v.y - 48 * sv, 9 * sv, 4 * sv, -0.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(v.x + 12 * sv, v.y - 44 * sv, 9 * sv, 4 * sv, 0.6, 0, 7); ctx.fill(); }
    { const j = hpP(560, 700, 300), sj = hpS(300); ctx.fillStyle = 'rgba(215,235,248,.8)'; ctx.beginPath(); ctx.moveTo(j.x - 13 * sj, j.y); ctx.lineTo(j.x - 11 * sj, j.y - 40 * sj); ctx.lineTo(j.x - 4 * sj, j.y - 46 * sj); ctx.lineTo(j.x + 13 * sj, j.y - 42 * sj); ctx.lineTo(j.x + 13 * sj, j.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(70,90,110,.8)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = 'rgba(150,200,235,.6)'; ctx.fillRect(j.x - 12 * sj, j.y - 22 * sj, 25 * sj, 22 * sj); ctx.beginPath(); ctx.arc(j.x + 15 * sj, j.y - 24 * sj, 8 * sj, -1.4, 1.4); ctx.stroke(); }
    { const b = hpP(610, 700, 290), sb = hpS(290); ctx.fillStyle = '#9fc8e8'; ctx.fillRect(b.x - 16 * sb, b.y - 16 * sb, 32 * sb, 16 * sb); ctx.fillStyle = '#7aaed6'; ctx.fillRect(b.x - 16 * sb, b.y - 16 * sb, 32 * sb, 4 * sb); ctx.strokeStyle = 'rgba(30,50,70,.8)'; ctx.lineWidth = 1.5; ctx.strokeRect(b.x - 16 * sb, b.y - 16 * sb, 32 * sb, 16 * sb);
      ctx.fillStyle = '#fbfbf8'; ctx.beginPath(); ctx.moveTo(b.x - 6 * sb, b.y - 16 * sb); ctx.quadraticCurveTo(b.x - 8 * sb, b.y - 30 * sb, b.x + 2 * sb, b.y - 32 * sb); ctx.quadraticCurveTo(b.x + 8 * sb, b.y - 24 * sb, b.x + 6 * sb, b.y - 16 * sb); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(120,120,130,.6)'; ctx.stroke(); } }
  // IV pole, bag, drip chamber (live drip), line toward the bed
  { const z = 240, x = 640, a = hpP(x, 230, z), b = hpP(x, 890, z), s = hpS(z); ctx.strokeStyle = '#b8c0c4'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.fillStyle = 'rgba(230,240,245,.85)'; ctx.beginPath(); ctx.roundRect(a.x - 26 * s, a.y + 10 * s, 52 * s, 80 * s, 10 * s); ctx.fill(); ctx.strokeStyle = 'rgba(80,90,100,.7)'; ctx.lineWidth = 2; ctx.stroke();
    const dp = (t * 1.5) % 1; ctx.fillStyle = 'rgba(200,225,255,.9)'; ctx.beginPath(); ctx.arc(a.x, a.y + 110 * s + dp * 20 * s, 3 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(220,230,240,.8)'; ctx.lineWidth = 2; const e = hpP(820, 640, 150); ctx.beginPath(); ctx.moveTo(a.x, a.y + 130 * s); ctx.quadraticCurveTo(a.x + 40, e.y + 80, e.x, e.y); ctx.stroke(); }
  // the bed: frame, wheels, mattress, sheet, pillow (the blanket is drawn after the patient: hospBlanket)
  { const B = HOSP.bed; hpBox(ctx, B.x0, B.x1, B.top + 30, B.top + 70, B.z0, B.z1, '#bfc6ca', '#9aa2a8', '#7e868c');
    for (const [x, z] of [[B.x0 + 40, B.z0], [B.x1 - 40, B.z0]]) { const p = hpP(x, 890, z), s = hpS(z); ctx.fillStyle = '#2a2e32'; ctx.beginPath(); ctx.arc(p.x, p.y - 10 * s, 14 * s, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a9298'; ctx.lineWidth = 7 * s; const q = hpP(x, B.top + 70, z); ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y - 20 * s); ctx.stroke(); }
    hpBox(ctx, B.x0 - 30, B.x0, B.top - 200, B.top + 70, B.z0, B.z1, '#d6dbde', '#c7cdd1', '#aab1b6');   // headboard
    hpBox(ctx, B.x0, B.x1, B.top, B.top + 30, B.z0, B.z1, '#f4f6f6', '#e2e7ea', '#c8ced2');               // mattress + sheet
    hpBox(ctx, B.x0 + 10, B.x0 + 170, B.top - 60, B.top, B.z0 + 40, B.z1 - 40, '#fbfbfb', '#eceff0', '#d4d8da'); }   // pillow, propped
  // contact AO under the bed
  ctx.save(); const B = HOSP.bed, c = hpP((B.x0 + B.x1) / 2, 900, (B.z0 + B.z1) / 2); ctx.fillStyle = 'rgba(20,30,30,.25)'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 420 * hpS(180), 40 * hpS(180), 0, 0, 7); ctx.fill(); ctx.restore();
}
function hospBlanket(ctx, t, hipX) { ctx.setTransform(1, 0, 0, 1, 0, 0);   // the pale blue blanket from the patient's hips to the foot end (over his legs), side rail on top
  const B = HOSP.bed, z0 = B.z0 - 6, z1 = B.z1 + 6, y = B.top - 26;
  hpQuad(ctx, [[hipX, y - 10, z0], [B.x1 + 8, y + 6, z0], [B.x1 + 8, y + 6, z1], [hipX, y - 10, z1]], '#9cc2dc');
  hpQuad(ctx, [[hipX, y - 10, z0], [B.x1 + 8, y + 6, z0], [B.x1 + 8, B.top + 40, z0], [hipX, B.top + 40, z0]], '#86aecb', [2.5, 'rgba(20,30,40,.85)']);
  for (let k = 1; k < 5; k++) hpQuad(ctx, [[hipX + k * 120, y - 6, z0], [hipX + k * 120 + 8, y - 6, z0], [hipX + k * 120 + 30, B.top + 40, z0], [hipX + k * 120 + 22, B.top + 40, z0]], 'rgba(60,90,120,.25)');
  // the near side rail (raised, at the foot half)
  const ra = 1000; for (const yy of [B.top - 40, B.top + 5]) hpQuad(ctx, [[ra, yy, z0 - 20], [B.x1 - 60, yy, z0 - 20], [B.x1 - 60, yy + 10, z0 - 20], [ra, yy + 10, z0 - 20]], '#c9cfd3', [2, 'rgba(20,24,30,.7)']);
}
function hospFG(ctx, t) {   // blurred edge of the next bay's curtain + cool grade
  ctx.save(); const s = 1.25, a = worldToScreen(-120, 0, s), b = worldToScreen(120, 1100, s); ctx.filter = 'blur(14px)'; ctx.fillStyle = '#7fa3bd'; ctx.fillRect(a.x - 200, -50, (b.x - a.x) + 40, H + 100); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(120,170,170,.3)'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
