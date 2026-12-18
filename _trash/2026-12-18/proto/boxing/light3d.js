// =================== light3d: 3D-looking light for flat characters ===================
// Each fighter is drawn into its own layer, then relit from its silhouette:
//  - key from the overhead spot: soft warm "form light" on the top edges + a crisp hot rim;
//  - bounce/occlusion: the lower edges darken (the body turns away from the light);
//  - two coloured back lights (magenta left, cyan right) as thin crisp rims;
//  - falloff: the further a body part is from the spot pool, the darker it gets;
//  - contact occlusion where one fighter overlaps the other;
//  - volumetric shafts: the spot's haze is radially blurred from the lamp with the fighters cut out,
//    so light pours around their silhouettes (god rays).
const LIT = { on: true, lamp: { x: 1000, y: -260 }, pool: { x: 1000, y: 760, r: 820 } };
const mkL = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const [LA, la] = mkL(), [LB, lb] = mkL(), [LT, lt] = mkL(), [LU, lu] = mkL(), [LE, le] = mkL();
// eroded mask: the figure minus its ink outline, so light never spills over the line
function erode(L, e) { clearC(le); le.drawImage(L, 0, 0); le.globalCompositeOperation = 'destination-in';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; le.drawImage(L, Math.cos(a) * e, Math.sin(a) * e); } }
const RQ = 4, [GR, gq] = (() => { const c = document.createElement('canvas'); c.width = W / RQ; c.height = H / RQ; return [c, c.getContext('2d')]; })();
const [GR2, gq2] = (() => { const c = document.createElement('canvas'); c.width = W / RQ; c.height = H / RQ; return [c, c.getContext('2d')]; })();
const clearC = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, W, H); };

// screen position of the lamp (moves with the camera)
function lampScreen() { const z = CAM.z, cx = CAM.x, cy = CAM.y; return { x: 960 + (LIT.lamp.x - cx) * z * 0.5, y: 540 + (LIT.lamp.y - cy) * z * 0.5 }; }

// edge band of layer L lit from direction (dx, dy) (pixels), coloured, blurred, kept inside L
function edgeLight(L, dx, dy, col, blur, alpha, mode) {
  clearC(lt); lt.drawImage(LE, 0, 0); lt.globalCompositeOperation = 'source-in'; lt.fillStyle = col; lt.fillRect(0, 0, W, H);
  lt.globalCompositeOperation = 'destination-out'; lt.drawImage(LE, dx, dy);
  clearC(lu); lu.filter = blur ? `blur(${blur}px)` : 'none'; lu.drawImage(LT, 0, 0); lu.filter = 'none';
  lu.globalCompositeOperation = 'destination-in'; lu.drawImage(LE, 0, 0);
  const c = L.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = mode; c.globalAlpha = alpha; c.drawImage(LU, 0, 0); c.restore();
}
function relight(L, k = 1) {
  const z = CAM.z, c = L.getContext('2d'); erode(L, 4.5 * z);
  // falloff from the spot pool: darker away from it (multiply, kept inside the figure)
  c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop';
  const lp = lampScreen(), fg = c.createLinearGradient(0, lp.y + 300, 0, H);
  fg.addColorStop(0, 'rgba(255,240,220,0)'); fg.addColorStop(0.55, 'rgba(30,10,60,0.10)'); fg.addColorStop(1, 'rgba(20,5,45,0.42)');
  c.fillStyle = fg; c.fillRect(0, 0, W, H); c.restore();
  edgeLight(L, 0, -14 * z, 'rgba(40,10,70,1)', 10 * z, 0.5 * k, 'source-atop');  // underside occlusion
  edgeLight(L, 0, 18 * z, 'rgb(255,190,130)', 9 * z, 0.22 * k, 'lighter');       // soft form light from above
  edgeLight(L, 0, 3.5 * z, 'rgb(255,226,180)', 1.0, 0.75 * k, 'lighter');          // crisp top rim
  edgeLight(L, 3 * z, 0, 'rgb(255,70,170)', 1.0, 0.45 * k, 'lighter');            // magenta back light, left edges
  edgeLight(L, -3 * z, 0, 'rgb(90,200,255)', 1.0, 0.4 * k, 'lighter');            // cyan back light, right edges
}
// soft occlusion of the back figure by the front one
function contactAO(back, front) {
  clearC(lt); lt.filter = `blur(${18 * CAM.z}px)`; lt.drawImage(front, 0, 0); lt.filter = 'none';
  lt.globalCompositeOperation = 'source-in'; lt.fillStyle = 'rgba(15,5,30,1)'; lt.fillRect(0, 0, W, H);
  const c = back.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.6; c.drawImage(LT, 0, 0); c.restore();
}
// god rays: haze seen from the lamp, fighters cut out, radially smeared from the lamp point
function godRays(ctx, masks, amt = 1) {
  const lp = lampScreen(), q = 1 / RQ;
  gq.setTransform(1, 0, 0, 1, 0, 0); gq.globalCompositeOperation = 'source-over'; gq.clearRect(0, 0, W * q, H * q);
  const hz = gq.createRadialGradient(lp.x * q, lp.y * q, 10 * q, lp.x * q, (lp.y + 700) * q, 900 * q);
  hz.addColorStop(0, 'rgba(255,226,180,.9)'); hz.addColorStop(0.6, 'rgba(255,210,170,.35)'); hz.addColorStop(1, 'rgba(255,200,160,0)');
  gq.fillStyle = hz; gq.beginPath(); gq.moveTo((lp.x - 60) * q, lp.y * q); gq.lineTo((lp.x + 60) * q, lp.y * q); gq.lineTo((lp.x + 760) * q, 1100 * q); gq.lineTo((lp.x - 760) * q, 1100 * q); gq.closePath(); gq.fill();
  gq.globalCompositeOperation = 'destination-out'; for (const m of masks) gq.drawImage(m, 0, 0, W * q, H * q);
  // radial smear: repeated zoom-blends about the lamp
  for (let pass = 0; pass < 3; pass++) {
    gq2.setTransform(1, 0, 0, 1, 0, 0); gq2.globalCompositeOperation = 'source-over'; gq2.clearRect(0, 0, W * q, H * q);
    for (let i = 0; i < 6; i++) { const s = 1 + i * 0.018 * (pass + 1); gq2.globalAlpha = 1 / (i + 1.4);
      gq2.setTransform(s, 0, 0, s, lp.x * q * (1 - s), lp.y * q * (1 - s)); gq2.drawImage(GR, 0, 0); }
    gq.setTransform(1, 0, 0, 1, 0, 0); gq.globalCompositeOperation = 'source-over'; gq.globalAlpha = 1; gq.clearRect(0, 0, W * q, H * q); gq.drawImage(GR2, 0, 0);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.11 * amt; ctx.filter = 'blur(2px)'; ctx.drawImage(GR, 0, 0, W, H); ctx.restore();
}
// short top-light shadow on the canvas: the figure's silhouette squashed under it
function topShadow(ctx, L, footX, footY) {
  clearC(lt); lt.drawImage(L, 0, 0); lt.globalCompositeOperation = 'source-in'; lt.fillStyle = 'rgb(18,8,32)'; lt.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.translate(footX, footY); ctx.transform(1, 0, 0.35, -0.16, 0, 0); ctx.translate(-footX, -footY);
  ctx.globalAlpha = 0.55; ctx.filter = 'blur(5px)'; ctx.drawImage(LT, 0, 0); ctx.restore();
}
function worldToScreen(x, y) { const z = CAM.z; const c = Math.cos(CAM.rot || 0), s = Math.sin(CAM.rot || 0); const dx = (x - CAM.x) * z, dy = (y - CAM.y) * z; return P(960 + CAM.sx + dx * c - dy * s, 540 + CAM.sy + dx * s + dy * c); }
function drawFightersLit(ctx, t) {
  if (!LIT.on) return drawFighters(ctx, t);
  const pk = poseK(t), pd = poseD(t), dx = dexXform(t);
  clearC(la); camSet(la, 1); drawDex(la, t, pd, dx);
  clearC(lb); camSet(lb, 1); hero(lb, KX, FL, SK, pk, t);
  const fk = worldToScreen(KX, FL), fd = worldToScreen(dx.x, FL);
  // contact blobs + squashed silhouette shadows
  camSet(ctx, 1); ctx.beginPath(); ctx.ellipse(KX + 0.03 * SK, FL + 2, 0.2 * SK, 12, 0, 0, 7); ctx.fillStyle = 'rgba(15,5,30,.55)'; ctx.fill();
  const lift = Math.max(0, FL - dx.y); ctx.beginPath(); ctx.ellipse(dx.x - Math.abs(Math.sin(dx.rot)) * 0.45 * SD, FL + 2, (0.2 + Math.abs(Math.sin(dx.rot)) * 0.4) * SD, 12, 0, 0, 7); ctx.fillStyle = `rgba(15,5,30,${0.55 * Math.max(0, 1 - lift / 250)})`; ctx.fill();
  topShadow(ctx, LB, fk.x, fk.y); if (lift < 60) topShadow(ctx, LA, fd.x, fd.y);
  relight(LA); relight(LB);
  contactAO(LA, LB);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(LA, 0, 0); ctx.drawImage(LB, 0, 0);
  godRays(ctx, [LA, LB]);
}
