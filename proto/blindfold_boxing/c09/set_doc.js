// =================== c09 set: doctor_office (a sports-medicine exam room; uses the hp* projection of c08/set_hosp.js) ===================
// Clutter list: back wall in pale blue-grey with a white skirting and a chair rail; a lit eye chart (rows of letters shrinking toward the
//  bottom, red and green bars), a projector-style chart box on the side wall line; an exam chair (black vinyl, chrome base) with a
//  phoropter on a swing arm; a slit-lamp on a small table; a desk with a monitor (a grey form on it), keyboard, a pen pot, a stack of
//  folders; framed certificates (blank, fictional), a wall-mounted otoscope/ophthalmoscope set with coiled cords, a hand-sanitiser
//  dispenser, a waste bin; venetian blinds on the left letting in slats of cool light; vinyl floor with sheen. FG (par 1.25): a
//  blurred potted plant and the door edge. Light: cool overhead panel + the chart's own glow; soft shadows.
// Coordinates: back wall z 560; eye chart x 860..1120, y 260..620; exam chair x 1350, z 150; desk x 260..760, z 260..440, top y 700.
function docBG(ctx, t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1c2228'; ctx.fillRect(0, 0, W, H);
  const zW = 560, L = -900, R = 2900;
  hpQuad(ctx, [[L, 120, -500], [R, 120, -500], [R, 120, zW], [L, 120, zW]], '#cfd4d8');
  hpQuad(ctx, [[800, 121, 150], [1300, 121, 150], [1300, 121, 330], [800, 121, 330]], '#f6fbff');
  hpQuad(ctx, [[L, 900, -500], [R, 900, -500], [R, 900, zW], [L, 900, zW]], '#9ea6a6');
  hpQuad(ctx, [[L, 120, zW], [R, 120, zW], [R, 900, zW], [L, 900, zW]], '#bccad4');
  hpQuad(ctx, [[L, 560, zW - 1], [R, 560, zW - 1], [R, 574, zW - 1], [L, 574, zW - 1]], '#e8ecee', [1.5, 'rgba(40,50,60,.5)']);
  hpQuad(ctx, [[L, 870, zW - 1], [R, 870, zW - 1], [R, 900, zW - 1], [L, 900, zW - 1]], '#eef0f0');
  { const a = hpP(L, 120, zW), b = hpP(R, 900, zW); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, a.x, 0, b.x, 0, [[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(240,244,248,1)'], [1, 'rgba(170,178,190,1)']]); ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.restore(); }
  const rr = rng(8); for (let i = 0; i < 500; i++) { const x = L + rr() * (R - L), z = -500 + rr() * (zW + 500), p = hpP(x, 900, z); ctx.fillStyle = rr() < 0.5 ? 'rgba(70,80,84,.3)' : 'rgba(240,244,244,.3)'; ctx.fillRect(p.x, p.y, 3 * hpS(z), 2 * hpS(z)); }
  // blinds (left) with slats of cool light on the floor
  hpQuad(ctx, [[-300, 260, zW], [200, 260, zW], [200, 640, zW], [-300, 640, zW]], '#e8eef2', [5, '#8a9498']);
  for (let k = 0; k < 26; k++) { const y = 266 + k * 14; hpQuad(ctx, [[-292, y, zW - 3], [192, y, zW - 3], [192, y + 9, zW - 3], [-292, y + 9, zW - 3]], k % 2 ? '#dfe5e8' : '#cbd3d7'); }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let k = 0; k < 7; k++) hpQuad(ctx, [[-200 + k * 40, 900, 420], [-170 + k * 40, 900, 420], [0 + k * 70, 900, 40], [-40 + k * 70, 900, 40]], 'rgba(200,220,240,.07)'); ctx.restore();
  // the eye chart: a lit box with shrinking rows of letters, red/green bars
  { const a = hpP(860, 250, zW - 6), b = hpP(1120, 640, zW - 6), s = hpS(zW); ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fbfcfc'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.restore();
    ctx.strokeStyle = '#2a2e32'; ctx.lineWidth = 6 * s; ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y); const rows = ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D', 'E D F C Z P', 'F E L O P Z D', 'D E F P O T E C'];
    ctx.fillStyle = '#16181c'; ctx.textAlign = 'center'; let y = a.y + 14 * s; rows.forEach((r, i) => { const fs = (64 - i * 7.2) * s; y += fs * 1.1; ctx.font = `700 ${fs}px "DejaVu Sans", sans-serif`; ctx.fillText(r, (a.x + b.x) / 2, y); });
    ctx.fillStyle = '#c83a3a'; ctx.fillRect(a.x + 10 * s, b.y - 34 * s, (b.x - a.x) / 2 - 12 * s, 20 * s); ctx.fillStyle = '#3aa84a'; ctx.fillRect((a.x + b.x) / 2 + 2 * s, b.y - 34 * s, (b.x - a.x) / 2 - 12 * s, 20 * s); }
  // certificates (blank frames), wall diagnostic set with coiled cords, sanitiser
  [[1300, 280], [1460, 280], [1300, 430]].forEach(([x, y]) => { hpQuad(ctx, [[x, y, zW - 4], [x + 130, y, zW - 4], [x + 130, y + 100, zW - 4], [x, y + 100, zW - 4]], '#f2efe6', [4, '#5a4632']); hpQuad(ctx, [[x + 20, y + 30, zW - 5], [x + 110, y + 30, zW - 5], [x + 110, y + 36, zW - 5], [x + 20, y + 36, zW - 5]], 'rgba(60,60,70,.4)'); });
  hpBox(ctx, 1660, 1860, 380, 450, zW - 30, zW, '#e4e8ea', '#d4dadd', '#aab2b6');
  for (const x of [1700, 1810]) { const a = hpP(x, 450, zW - 20), s = hpS(zW); ctx.strokeStyle = '#2a2e32'; ctx.lineWidth = 4 * s; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const yy = a.y + k * 6 * s, xx = a.x + Math.sin(k * 1.4) * 8 * s; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  // desk with a monitor, keyboard, folders, pen pot
  hpBox(ctx, 260, 760, 700, 720, 260, 440, '#c9b08a', '#a88c66', '#8a704e'); hpBox(ctx, 280, 300, 720, 900, 270, 290, '#8a704e', '#7a6044', '#6a5038'); hpBox(ctx, 720, 740, 720, 900, 270, 290, '#8a704e', '#7a6044', '#6a5038');
  hpBox(ctx, 420, 620, 520, 680, 400, 410, '#22262a', '#1a1d20', '#121416'); { const a = hpP(432, 532, 399), b = hpP(608, 668, 399); ctx.fillStyle = '#d8e2ea'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.fillStyle = 'rgba(60,80,110,.5)'; for (let k = 0; k < 6; k++) ctx.fillRect(a.x + 10, a.y + 12 + k * (b.y - a.y) / 7, (b.x - a.x) * 0.7, 3); }
  hpBox(ctx, 500, 540, 680, 700, 400, 420, '#2a2e32', '#22262a', '#1a1d20'); hpBox(ctx, 440, 620, 696, 700, 300, 350, '#dcdfe2', '#c8ccd0', '#a8aeb2');
  hpBox(ctx, 640, 740, 660, 700, 300, 380, '#3a6aa8', '#2e5890', '#244878'); hpBox(ctx, 300, 340, 650, 700, 320, 360, '#5a5e66', '#4a4e56', '#3a3e46');
  // exam chair and the phoropter on its arm
  { const z = 160; hpBox(ctx, 1300, 1460, 680, 720, z, z + 140, '#1c1d22', '#16171b', '#101114'); hpBox(ctx, 1300, 1340, 480, 700, z + 100, z + 140, '#1c1d22', '#16171b', '#101114');
    hpBox(ctx, 1360, 1400, 720, 900, z + 50, z + 90, '#b8bec2', '#9aa0a4', '#80868a'); const a = hpP(1250, 320, z + 60), b = hpP(1380, 440, z + 60), s = hpS(z + 60);
    ctx.strokeStyle = '#a8aeb2'; ctx.lineWidth = 10 * s; ctx.beginPath(); ctx.moveTo(hpP(1250, 900, z + 60).x, hpP(1250, 900, z + 60).y); ctx.lineTo(a.x, a.y); ctx.lineTo(b.x, b.y - 30 * s); ctx.stroke();
    ctx.fillStyle = '#2a2e34'; ctx.beginPath(); ctx.roundRect(b.x - 70 * s, b.y - 40 * s, 140 * s, 70 * s, 14 * s); ctx.fill(); ctx.fillStyle = '#8aa0b0'; for (const dx of [-36, 36]) { ctx.beginPath(); ctx.arc(b.x + dx * s, b.y - 5 * s, 16 * s, 0, 7); ctx.fill(); } }
  ctx.save(); const c = hpP(1380, 900, 230); ctx.fillStyle = 'rgba(20,30,36,.25)'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 150 * hpS(230), 18 * hpS(230), 0, 0, 7); ctx.fill(); ctx.restore();
}
function docFG(ctx, t) {
  ctx.save(); const a = worldToScreen(2100, 300, 1.3); ctx.filter = 'blur(12px)'; ctx.fillStyle = '#2e4a2a'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(a.x + Math.cos(k) * 120, a.y + Math.sin(k * 2) * 160 + 200, 90, 40, k, 0, 7); ctx.fill(); } ctx.fillStyle = '#7a4a2a'; ctx.fillRect(a.x - 90, a.y + 420, 180, 400); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(120,150,190,.25)'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
