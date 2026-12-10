// ---- Sense view: the sonar (docs/INNER_VIEW.md). Kirito's "seeing by sound", the film's signature device. ----
// Built as its own layer, never a filter on a finished frame: every figure is drawn alone to an offscreen canvas, turned
// into a thin outline of its own silhouette, and revealed only where a ring from the ear passes (plus a fading after-glow).
// The threat (a glove) gets a red outline and a short label. `grow` 0..1 is the film's curve: 0 = early (two short,
// blurry rings that do not reach far and miss things), 1 = finale (three sharp rings that fill the arena).
//   sonarView(ctx, tl, { ear: P(screen), figs: [F...], threat: { at: P(screen), r, label }, lines: [[x0,y0,x1,y1]...], grow })
const _SON = {};
function _sonCanvas(k) { if (!_SON[k]) { const c = document.createElement('canvas'); c.width = W; c.height = H; _SON[k] = c; } const c = _SON[k], x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); return [c, x]; }
// silhouette -> outline (outside rim of width w), tinted col
function _sonOutline(src, w, col) {
  const [o, ox] = _sonCanvas('out');
  for (let a = 0; a < 8; a++) ox.drawImage(src, Math.cos(a * Math.PI / 4) * w, Math.sin(a * Math.PI / 4) * w);
  ox.globalCompositeOperation = 'destination-out'; ox.drawImage(src, 0, 0);
  ox.globalCompositeOperation = 'source-in'; ox.fillStyle = col; ox.fillRect(0, 0, W, H); ox.globalCompositeOperation = 'source-over';
  return o;
}
// alpha mask of the rings at time tl: bright band at each ring front + after-glow inside it
function _sonMask(tl, ear, grow) {
  const [m, mx] = _sonCanvas('mask'), n = grow > 0.5 ? 3 : 2, gap = 0.4, life = lerp(0.8, 1.2, grow), reach = lerp(900, 2600, grow), band = lerp(90, 40, grow);
  mx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const k = (tl - i * gap) / life; if (k < 0 || k > 1.6) continue;
    const R = reach * (1 - (1 - Math.min(k, 1)) ** 2), fade = k <= 1 ? 1 : 1 - (k - 1) / 0.6;
    const gr = mx.createRadialGradient(ear.x, ear.y, Math.max(0, R - band * 3), ear.x, ear.y, R + band * 0.5);
    gr.addColorStop(0, `rgba(255,255,255,${0.3 * fade})`); gr.addColorStop(0.75, `rgba(255,255,255,${0.9 * fade * (1 - k * 0.35)})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    mx.fillStyle = gr; mx.beginPath(); mx.arc(ear.x, ear.y, R + band * 0.5, 0, 7); mx.fill();
  }
  mx.globalCompositeOperation = 'source-over';
  return m;
}
function sonarView(ctx, tl, o) {
  const grow = o.grow ?? 0, ear = o.ear, blur = lerp(3.5, 0, grow), col = o.col || '186,140,255';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#05030a'; ctx.fillRect(0, 0, W, H);
  // the revealed world, built on a layer then masked by the rings
  const [L, lx] = _sonCanvas('layer');
  for (const F of o.figs || []) {
    const [s, sx] = _sonCanvas('sil'); camSet(sx, F.par ?? 1); drawFig(sx, F, F.st ?? 0);
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = '#fff'; sx.fillRect(0, 0, W, H); sx.globalCompositeOperation = 'source-over';
    lx.drawImage(_sonOutline(s, F.sonW ?? 3, F.sonCol || `rgb(${col})`), 0, 0);
  }
  lx.lineCap = 'round';
  for (const l of o.lines || []) { lx.lineWidth = 2.5; lx.strokeStyle = `rgba(${col},.7)`; lx.beginPath(); lx.moveTo(l[0], l[1]); lx.lineTo(l[2], l[3]); lx.stroke(); }
  if (o.threat) { const T = o.threat; lx.lineWidth = 4; lx.strokeStyle = '#ff3b4a'; lx.beginPath(); lx.arc(T.at.x, T.at.y, T.r, 0, 7); lx.stroke(); }
  lx.globalCompositeOperation = 'destination-in'; lx.drawImage(_sonMask(tl, ear, grow), 0, 0); lx.globalCompositeOperation = 'source-over';
  ctx.save(); if (blur > 0.2) ctx.filter = `blur(${blur.toFixed(1)}px)`; ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(L, 0, 0); ctx.filter = `blur(${(8 + blur * 2).toFixed(0)}px)`; ctx.globalAlpha = 0.55; ctx.drawImage(L, 0, 0);   // glow
  ctx.restore();
  // the rings themselves, from the ear
  pulseRing(ctx, ear.x, ear.y, tl, 18, lerp(900, 2600, grow), col, grow > 0.5 ? 3 : 2, lerp(0.8, 1.2, grow));
  // threat label: appears once the first ring has passed the threat
  if (o.threat && o.threat.label) { const T = o.threat, R1 = lerp(900, 2600, grow) * (1 - (1 - clamp(tl / lerp(0.8, 1.2, grow), 0, 1)) ** 2);
    const a = clamp((R1 - dist(T.at, ear)) / 120, 0, 1) * (o.labelA ?? 1);
    if (a > 0) { ctx.globalAlpha = a; ctx.font = '700 30px Inter, Arial, sans-serif'; ctx.textBaseline = 'middle';
      const tx = T.at.x + T.r + 22, ty = T.at.y - T.r - 14, tw = ctx.measureText(T.label).width;
      ctx.strokeStyle = '#ff3b4a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(T.at.x + T.r * 0.7, T.at.y - T.r * 0.7); ctx.lineTo(tx - 6, ty); ctx.lineTo(tx + tw + 6, ty); ctx.stroke();
      ctx.fillStyle = '#ff5a66'; ctx.fillText(T.label, tx, ty - 20); ctx.globalAlpha = 1; } }
  // a faint ear glow where the sound comes in
  const eg = ctx.createRadialGradient(ear.x, ear.y, 0, ear.x, ear.y, 60); eg.addColorStop(0, `rgba(${col},.55)`); eg.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = eg; ctx.fillRect(ear.x - 60, ear.y - 60, 120, 120);
  ctx.restore();
}
