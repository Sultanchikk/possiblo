// =================== proto/lib/light3d.js: 3D-looking light for flat characters (docs/MOTION_RULES.md §6) ===================
// Every figure is drawn into its own layer, then relit from its silhouette: eroded mask (no spill over the ink line), top key
// form light + hot rim, underside occlusion, falloff away from the light pool, magenta/cyan back rims, contact occlusion of the
// figure behind, a squashed silhouette shadow + contact blob, god rays from the lamp with the figures cut out.
// LIT.lamp is in world px (moves with CAM); LIT.key/back tint per set (arena: warm key, magenta/cyan backs).
const LIT = { on: true, lamp: { x: 1000, y: -260 }, rays: 1, key: [255, 190, 130], rim: [255, 226, 180], backL: [255, 70, 170], backR: [90, 200, 255], backK: 1, falloff: 1 };
const mkL = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const LPOOL = []; const lay = i => (LPOOL[i] ||= mkL());
const [LT, lt] = mkL(), [LU, lu] = mkL(), [LE, le] = mkL();
const clearC = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, W, H); };
function erode(L, e) { clearC(le); le.drawImage(L, 0, 0); le.globalCompositeOperation = 'destination-in';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; le.drawImage(L, Math.cos(a) * e, Math.sin(a) * e); } }
const RQ = 4, [GR, gq] = (() => { const c = document.createElement('canvas'); c.width = W / RQ; c.height = H / RQ; return [c, c.getContext('2d')]; })();
const [GR2, gq2] = (() => { const c = document.createElement('canvas'); c.width = W / RQ; c.height = H / RQ; return [c, c.getContext('2d')]; })();
function camSet(ctx, f) {
  const z = 1 + (CAM.z - 1) * f, cx = 960 + (CAM.x - 960) * f, cy = 540 + (CAM.y - 540) * f;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(960 + CAM.sx * f, 540 + CAM.sy * f); ctx.rotate(CAM.rot || 0); ctx.scale(z, z); ctx.translate(-cx, -cy);
}
function worldToScreen(x, y, f = 1) { const z = 1 + (CAM.z - 1) * f, cx = 960 + (CAM.x - 960) * f, cy = 540 + (CAM.y - 540) * f; const c = Math.cos(CAM.rot || 0), s = Math.sin(CAM.rot || 0); const dx = (x - cx) * z, dy = (y - cy) * z; return P(960 + CAM.sx * f + dx * c - dy * s, 540 + CAM.sy * f + dx * s + dy * c); }
function lampScreen() { return worldToScreen(LIT.lamp.x, LIT.lamp.y, 0.5); }
const rgb = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a ?? 1})`;
function edgeLight(L, dx, dy, col, blur, alpha, mode) {
  clearC(lt); lt.drawImage(LE, 0, 0); lt.globalCompositeOperation = 'source-in'; lt.fillStyle = col; lt.fillRect(0, 0, W, H);
  lt.globalCompositeOperation = 'destination-out'; lt.drawImage(LE, dx, dy);
  clearC(lu); lu.filter = blur ? `blur(${blur}px)` : 'none'; lu.drawImage(LT, 0, 0); lu.filter = 'none';
  lu.globalCompositeOperation = 'destination-in'; lu.drawImage(LE, 0, 0);
  const c = L.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = mode; c.globalAlpha = alpha; c.drawImage(LU, 0, 0); c.restore();
}
// z = on-screen scale of the figure relative to the 400-px fighter (so light widths follow the figure, not the camera only)
function relight(L, z, k = 1, footY = H) {
  const c = L.getContext('2d'); erode(L, 4.5 * z);
  c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop';
  if (LIT.falloff) { const fg = c.createLinearGradient(0, footY - 420 * z, 0, footY);
    fg.addColorStop(0, 'rgba(255,240,220,0)'); fg.addColorStop(0.55, `rgba(30,10,60,${0.10 * LIT.falloff})`); fg.addColorStop(1, `rgba(20,5,45,${0.42 * LIT.falloff})`);
    c.fillStyle = fg; c.fillRect(0, 0, W, H); }
  c.restore();
  edgeLight(L, 0, -14 * z, 'rgba(40,10,70,1)', 10 * z, 0.5 * k, 'source-atop');
  edgeLight(L, 0, 18 * z, rgb(LIT.key), 9 * z, 0.22 * k, 'lighter');
  edgeLight(L, 0, Math.max(2, 3.5 * z), rgb(LIT.rim), 1.0, 0.75 * k, 'lighter');
  if (LIT.backK) { edgeLight(L, Math.max(2, 3 * z), 0, rgb(LIT.backL), 1.0, 0.45 * k * LIT.backK, 'lighter');
    edgeLight(L, -Math.max(2, 3 * z), 0, rgb(LIT.backR), 1.0, 0.4 * k * LIT.backK, 'lighter'); }
}
function contactAO(back, front, z) {
  clearC(lt); lt.filter = `blur(${18 * z}px)`; lt.drawImage(front, 0, 0); lt.filter = 'none';
  lt.globalCompositeOperation = 'source-in'; lt.fillStyle = 'rgba(15,5,30,1)'; lt.fillRect(0, 0, W, H);
  const c = back.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.6; c.drawImage(LT, 0, 0); c.restore();
}
function godRays(ctx, masks, amt = 1) {
  const lp = lampScreen(), q = 1 / RQ;
  gq.setTransform(1, 0, 0, 1, 0, 0); gq.globalCompositeOperation = 'source-over'; gq.clearRect(0, 0, W * q, H * q);
  const hz = gq.createRadialGradient(lp.x * q, lp.y * q, 10 * q, lp.x * q, (lp.y + 700) * q, 900 * q);
  hz.addColorStop(0, 'rgba(255,226,180,.9)'); hz.addColorStop(0.6, 'rgba(255,210,170,.35)'); hz.addColorStop(1, 'rgba(255,200,160,0)');
  gq.fillStyle = hz; gq.beginPath(); gq.moveTo((lp.x - 60) * q, lp.y * q); gq.lineTo((lp.x + 60) * q, lp.y * q); gq.lineTo((lp.x + 760) * q, 1100 * q); gq.lineTo((lp.x - 760) * q, 1100 * q); gq.closePath(); gq.fill();
  gq.globalCompositeOperation = 'destination-out'; for (const m of masks) gq.drawImage(m, 0, 0, W * q, H * q);
  for (let pass = 0; pass < 3; pass++) {
    gq2.setTransform(1, 0, 0, 1, 0, 0); gq2.globalCompositeOperation = 'source-over'; gq2.clearRect(0, 0, W * q, H * q);
    for (let i = 0; i < 6; i++) { const s = 1 + i * 0.018 * (pass + 1); gq2.globalAlpha = 1 / (i + 1.4);
      gq2.setTransform(s, 0, 0, s, lp.x * q * (1 - s), lp.y * q * (1 - s)); gq2.drawImage(GR, 0, 0); }
    gq.setTransform(1, 0, 0, 1, 0, 0); gq.globalCompositeOperation = 'source-over'; gq.globalAlpha = 1; gq.clearRect(0, 0, W * q, H * q); gq.drawImage(GR2, 0, 0);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.11 * amt; ctx.filter = 'blur(2px)'; ctx.drawImage(GR, 0, 0, W, H); ctx.restore();
}
function topShadow(ctx, L, footX, footY, a = 0.55, z = 1) {
  clearC(lt); lt.drawImage(L, 0, 0); lt.globalCompositeOperation = 'source-in'; lt.fillStyle = 'rgb(18,8,32)'; lt.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.translate(footX, footY); ctx.transform(1, 0, 0.35, -0.16, 0, 0); ctx.translate(-footX, -footY);
  ctx.globalAlpha = a; ctx.filter = `blur(${5 * z}px)`; ctx.drawImage(LT, 0, 0); ctx.restore();
}
// figs (back to front): { draw(ctx) [drawn in its own layer; set its own transform], z (screen scale vs a 400-px fighter), foot: P(screen) or null, shadow, k, blur }
function litFigures(ctx, figs, o = {}) {
  const Ls = figs.map((f, i) => { const [L, l] = lay(i); clearC(l); f.draw(l); return L; });
  figs.forEach((f, i) => { if (f.foot && f.shadow !== false) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.ellipse(f.foot.x + 10 * f.z, f.foot.y + 2 * f.z, 85 * f.z, 12 * f.z, 0, 0, 7); ctx.fillStyle = `rgba(15,5,30,${0.55 * (f.shadowA ?? 1)})`; ctx.fill();
    topShadow(ctx, Ls[i], f.foot.x, f.foot.y, 0.55 * (f.shadowA ?? 1), f.z); } });
  if (LIT.on) figs.forEach((f, i) => { if (f.relight !== false) relight(Ls[i], f.z, f.k ?? 1, f.foot ? f.foot.y : H); });
  if (LIT.on) for (let i = 0; i < figs.length - 1; i++) if (figs[i].ao !== false) contactAO(Ls[i], Ls[i + 1], figs[i + 1].z);
  figs.forEach((f, i) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); if (f.blur) ctx.filter = `blur(${f.blur}px)`; if (f.alpha != null) ctx.globalAlpha = f.alpha; ctx.drawImage(Ls[i], 0, 0); ctx.restore(); });
  if (LIT.on && LIT.rays && o.rays !== false) godRays(ctx, Ls, LIT.rays);
  return Ls;
}
