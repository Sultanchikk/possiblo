// =================== c11-c12 arena kit: live arena, flashes, knockdown, overhead canvas, lying figure ===================
// arena stage, live (open-eyed rounds: flashes everywhere); blur follows the camera zoom
let CUR_T = 0; { const _cf = chapterFrame; chapterFrame = t => { CUR_T = t; _cf(t); }; }
const CLK_C11 = { c11_s001: [1, 180], c11_s003: [1, 180], c11_s004: [1, 180], c11_s006: [1, 180], c11_s009a: [1, 151], c11_s009b: [1, 132], c11_s009c: [1, 118], c11_s009d: [1, 117], c11_s009e: [2, 64], c11_s009f: [2, 0] };
function clockNow() { const [s, tl] = shotAt(CUR_T), c = CLK[s.id]; if (!c) return typeof CLK_DEFAULT !== 'undefined' ? CLK_DEFAULT : s.id >= 'c11_s028' ? [3, 180] : [2, 0]; return [c[0], Math.max(0, c[1] - (c[1] < 180 && c[1] > 0 ? tl : 0))]; }
function liveArena(st, o = {}) { const [rd, ck] = clockNow(); Object.assign(ARENA, { clock: o.clock ?? ck, round: o.round ?? rd, stand: o.stand ?? 0.5, phones: o.phones ?? 0.8, flashRate: o.flash ?? 1.2, hypeT: 1e9, dof: null });
  useLitArena(); arenaBG(g, st); beams(g, st); if (!o.noRing) ring(g, st);
  const b = (o.blur ?? 0) + Math.max(0, CAM.z - 1.3) * 2.4; if (b > 0.4) blurCopy(Math.min(b, 26));
  if (o.dim) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,3,8,${o.dim})`; g.fillRect(0, 0, W, H); } }
function useLitArena() { Object.assign(LIT, { on: true, lamp: { x: 1000, y: -260 }, rays: 1, key: [255, 190, 130], rim: [255, 226, 180], backL: [255, 70, 170], backR: [90, 200, 255], backK: 1, falloff: 1 }); }
// random camera flashes over a frame (screen space), each one a white star + a short frame wash
function flashPops(t, n, rate, seed = 3, wash = 0.12) { const r = rng(seed); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; let any = 0;
  for (let i = 0; i < n; i++) { const x = r() * W, y = 90 + r() * 520, t0 = r() * 3, k = ((t * rate + t0) % 3); if (k > 0.08) continue; const a = 1 - k / 0.08; any = Math.max(any, a);
    const rg = g.createRadialGradient(x, y, 0, x, y, 70); rg.addColorStop(0, `rgba(255,255,255,${0.95 * a})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(x - 80, y - 80, 160, 160); star4(g, x, y, 34 * a, `rgba(255,255,255,${a})`); }
  g.restore(); if (wash && any > 0.7) flashWhite(g, wash * any); }
// Dex's hit on Kirito (port of c01 s024 a/b): k0 = time from the impact; r2 = round two (folds onto a knee)
function knockdown(lt, tH, r2, st, cam) {
  const k0 = lt - tH, [dx, dy] = dartAt(lt * 1.3, r2 ? 3 : 0);
  let kq = { ...KQ0, tilt: 0.02 }, kemo = { faceFn: faceDart(dx, dy, 'look') }, snap = false;
  const K0 = Object.assign(FIG_K(), { pose: kirOpen(kq) }), jaw = add(figWorld(K0, rigHead(K0.pose)), P(0.1 * SK, 0.07 * SK));
  if (k0 >= 0) { const h = EASE.out(clamp(k0 / 0.12, 0, 1)); kq = mixQ(kq, { ...KQ0, hx: -0.05, lean: -0.12, tilt: -0.42, dy: 0.02, hFx: 0.08, hFy: -0.58, hBx: 0.14, hBy: -0.6 }, h); kemo = { faceFn: faceHit }; }
  if (k0 > 0.12) { const f = EASE.in(clamp((k0 - 0.12) / 0.32, 0, 1)); snap = k0 < 0.5;
    kq = mixQ(kq, r2 ? { hx: -0.06, hy: -0.2, lean: 0.34, fFx: -0.13, fBx: 0.3, fBy: 0, hFx: 0.12, hFy: -0.22, hBx: 0.2, hBy: -0.26, tilt: 0.45, dy: 0.03, angB: 0.9 }
      : { hx: -0.1, hy: -0.16, lean: -0.3, fFx: -0.2, fBx: 0.2, hFx: -0.05, hFy: -0.3, hBx: 0.1, hBy: -0.28, tilt: -0.5, dy: 0.03, angF: -0.6 }, f); }
  const Kp = toPose(kq, Object.assign({ faceFn: faceRubber, yaw: 0.5, emo: 'look', plaster: 'cheekStars', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true, headFx: r2 ? browCut(1) : null }, kemo));
  // Dex: guard -> load (rear hand back to the cheek, hips turn) -> 2 frames -> glove on the jaw -> hold the extension -> back to guard
  const D = FIG_D(), tgt = figLocal(D, jaw), load = ss(seg(lt, tH - 0.3, tH - 0.08)), strike = clamp((lt - (tH - 0.067)) / 0.067, 0, 1), back = ss(seg(k0, 0.35, 0.7));
  const ext = strike * (1 - back), q = { lean: 0.14 + 0.18 * ext - 0.04 * load * (1 - strike), hx: 0.08 + 0.05 * ext, hBx: lerp(lerp(0.3, 0.22, load), tgt.x - 0.03, ext), hBy: lerp(lerp(-0.7, -0.68, load), tgt.y, ext), hFx: 0.2, hFy: -0.74 };
  D.pose = dexG(q, { emo: k0 > -0.2 && k0 < 0.4 ? 'angry' : 'angry' });
  const Rf = Object.assign(FIG_R(), { pose: refPose(0) }), K = Object.assign(FIG_K(), { pose: Kp });
  camTo(cam); handheld(lt, 6, r2 ? 9 : 4);
  if (k0 >= 0 && k0 < 0.3) { const a = 22 * Math.exp(-k0 * 9), rr = rng(Math.floor(lt * 30)); CAM.sx += (rr() - 0.5) * 2 * a; CAM.sy += (rr() - 0.5) * 2 * a; }
  return { K, D, Rf, k0, snap, jaw };
}
function handheld(tl, amt, seed = 3) { CAM.sx += (Math.sin(tl * 2.3 + seed) + 0.5 * Math.sin(tl * 5.1 + seed * 2)) * amt; CAM.sy += (Math.cos(tl * 1.9 + seed) + 0.5 * Math.sin(tl * 4.3)) * amt * 0.7; }
// the overhead view of the canvas (top view, screen space): weave, rosin, scuffs, the painted logo edge, a rope shadow
function canvasTop(ctx, t, o = {}) { ctx.setTransform(1, 0, 0, 1, 0, 0); const r = rng(5);
  ctx.fillStyle = grad(ctx, 0, 0, W, H, [[0, '#c9c2d6'], [1, '#e4dfec']]); ctx.fillRect(0, 0, W, H);
  wl(ctx, 1, 'rgba(120,110,140,.12)'); for (let x = 0; x < W; x += 8) line2(ctx, x, 0, x, H); for (let y = 0; y < H; y += 8) line2(ctx, 0, y, W, y);
  ctx.save(); ctx.translate(1500, 820); ctx.beginPath(); ctx.arc(0, 0, 520, 0, 7); ctx.fillStyle = 'rgba(70,40,140,.3)'; ctx.fill(); ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(240,235,255,.6)'; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 50; i++) { ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 10 + r() * 50, 3 + r() * 10, r() * 3, 0, 7); ctx.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.25)' : 'rgba(60,40,70,.12)'; ctx.fill(); }
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(r() * W, r() * H, 4 + r() * 10, 0, 7); ctx.fillStyle = 'rgba(150,20,40,.25)'; ctx.fill(); }   // a few drops
  const pl = ctx.createRadialGradient(900, 500, 100, 900, 500, 1200); pl.addColorStop(0, 'rgba(255,240,220,.25)'); pl.addColorStop(1, 'rgba(20,10,30,.45)'); ctx.fillStyle = pl; ctx.fillRect(0, 0, W, H); }

