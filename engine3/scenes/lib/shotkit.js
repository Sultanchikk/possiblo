// SHOT KIT (lead): what every chapter shot scene shares, so a shot file only holds its staging, acting and camera.
//   actor(E, set, {who, age, outfit, pos, sM, ppm, opts})  a cast member (cast2d.js drawCast, Kirito included) as a lit card on a set
//   cutAt(CUTS, t)        -> {i, t0, t1, lt, u}   internal cuts of one shot-table entry ("then (c01_s003 ...)" notes)
//   alive(t, seed)        -> {blink, breath}      holds are alive: blinks every 2.4-4.2 s, a slow breath
//   overlayCard(E, w, h, ppm, pos)                 an additive card that faces the camera; .paint(fn) redraws it
//   chalk(g, pts, p, w, seed)                      a hand-drawn chalk stroke drawn on by progress p (0..1)
//   flash(E) / black(E)                            full-frame white flash and black, .set(a)
//   shake(t, t0, dur, amp)                         camera shake offsets after a hit
// Each shot scene exports `SFX = [[t, "cue", dB], ...]` on ONE line (JSON) so post/chapter.py lands the sounds on the frames.
import * as K from '/core/kit.js'; import { card } from '/scenes/lib/flat2d.js'; import { drawCast, castHead, groundY } from '/scenes/lib/cast2d.js'; import { RIM } from '/scenes/lib/set_kit.js';
const { THREE } = K;
export { RIM };

/** cast member as a lit card. set: the set object (for lightAt); light can be forced with {rim, tint, shadow}. Soles on y = floorY.
 *  view: {w, h, cx, cy} crops the card to a window w x h metres whose centre is cx (card-local x) and cy (height above the soles):
 *  close-ups then use a high ppm on a small texture. P.probe(opts) -> {hands: {1: {c, w, e}, -1: ...} world, head: world} without drawing. */
export function actor(E, set, { who = 'kirito', age, outfit, pos = [0, 0], sM = 0.235, ppm = 420, opts = {}, rim, tint, shadow, floorY = 0, KW = 2.8, KH = 2.6, view } = {}) {
  const L0 = set && set.lightAt ? set.lightAt(pos[0], pos[1]) : { rim: RIM.top, tint: [1, 1, 1], shadow: '#2a2830' };
  const P = { opts: Object.assign({ who, age, outfit }, opts), rim: rim ?? L0.rim, sM, ppm };
  const V = view || (() => { const sP0 = sM * ppm; return { w: KW, h: KH, cx: 0, cy: groundY(1.6 * sP0, sP0) / ppm - KH / 2 }; })();
  const sP = sM * ppm, W0 = V.w * ppm, H0 = V.h * ppm, soleY = H0 / 2 + V.cy * ppm, y0 = soleY - groundY(0, sP), xF = W0 / 2 - V.cx * ppm;
  P.base = [pos[0], floorY, pos[1]]; P.V = V; let oc, tc, last = '';
  const paint = (g, W, H) => { oc = oc || new OffscreenCanvas(W, H); const og = oc.getContext('2d'); og.clearRect(0, 0, W, H);
    drawCast(og, xF + (P.offX || 0) * sP, y0, sP, Object.assign({ sM }, P.opts)); g.clearRect(0, 0, W, H); g.drawImage(oc, 0, 0);
    if (P.rim && P.rim.length) { tc = tc || new OffscreenCanvas(W, H); const tg = tc.getContext('2d'), ins = 0.075 * sP * 0.55;
      for (const { dir, col, a = 1, w = 0.06 } of P.rim) { const n = Math.hypot(...dir) || 1, lx = dir[0] / n, ly = dir[1] / n, bw = w * sP;
        for (const [k0, k1, aa] of [[ins, ins + bw, a], [ins + bw, ins + bw * 3.2, a * 0.22]]) {
          tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * k0, -ly * k0);
          tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * k1, -ly * k1);
          tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0);
          tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.globalAlpha = aa; tg.fillRect(0, 0, W, H); tg.globalAlpha = 1; g.drawImage(tc, 0, 0); } } }
    if (P.after) P.after(g, W, H, { sP, y0, x0: xF, ppm }); };
  P.draw = paint;
  P.card = card(E.scene, V.w, V.h, paint, { pos: [pos[0] + V.cx, floorY + V.cy, pos[1]], ppm });
  P.card.material.uniforms.uTint.value.setRGB(...(tint ?? L0.tint));
  const shc = shadow ?? L0.shadow;
  P.shadow = shc ? card(E.scene, 1.1 * sM / 0.235, 0.34 * sM / 0.235, (g, W, H) => { g.fillStyle = shc; g.beginPath(); g.ellipse(W / 2, H / 2, W / 2 - 2, H / 2 - 2, 0, 0, 7); g.fill(); },
    { pos: [pos[0], floorY + 0.004, pos[1]], rot: [-Math.PI / 2, 0, 0], ppm: 100 }) : null;
  const sync = () => { const a = P.card.rotation.y; P.card.position.set(P.base[0] + Math.cos(a) * V.cx, P.base[1] + V.cy, P.base[2] - Math.sin(a) * V.cx); if (P.shadow) { P.shadow.position.x = P.base[0]; P.shadow.position.z = P.base[2]; } };
  /** opts change -> redraw only if something changed (frozen shots stay cheap) */
  P.set = (o = {}, force) => { Object.assign(P.opts, o); const k = JSON.stringify(P.opts, (kk, v) => kk === 'headOut' ? undefined : typeof v === 'function' ? String(v).length : v) + (P.offX || 0) + (P.key || '');
    if (force || k !== last) { last = k; P.card.userData.redraw(paint); } return P; };
  P.place = (x, z) => { P.base[0] = x; P.base[2] = z; sync(); return P; };
  P.face = cam => { P.card.rotation.y = Math.atan2(cam.position.x - P.base[0], cam.position.z - P.base[2]); sync(); return P; };
  P.turnTo = a => { P.card.rotation.y = a; sync(); return P; };
  P.show = v => { P.card.visible = v; if (P.shadow) P.shadow.visible = v; return P; };
  /** canvas px -> world */
  P.toWorld = ([px, py]) => { const v = new THREE.Vector3(px / ppm - V.w / 2, V.h / 2 - py / ppm, 0); P.card.updateMatrixWorld(); return P.card.localToWorld(v).toArray(); };
  /** the head centre (world) of this character standing straight; dy in head radii */
  P.head = (dy = 0) => { const h = castHead(xF, y0, sP, P.opts); return P.toWorld([h.x, h.y + dy * h.r]); };
  P.headR = () => castHead(0, y0, sP, P.opts).r / ppm;   // head radius in metres
  P.probe = (o = {}) => { const g = new OffscreenCanvas(4, 4).getContext('2d'), out = {}; drawCast(g, xF + (P.offX || 0) * sP, y0, sP, Object.assign({ sM }, P.opts, o, { handsOut: out }));
    const W = p => P.toWorld(p), hands = {}; for (const sd of [1, -1]) if (out[sd]) hands[sd] = { c: W(out[sd].c), w: W(out[sd].w), e: W(out[sd].e), px: out[sd].c };
    return { hands, head: P.head(), px: { x0: xF, y0, sP } }; };
  return P;
}

export function cutAt(CUTS, t) { let i = 0; while (i < CUTS.length - 1 && t >= CUTS[i + 1]) i++; const t0 = CUTS[i], t1 = CUTS[i + 1] ?? Infinity; return { i, t0, t1, lt: t - t0, u: Math.min(1, (t - t0) / Math.max(1e-6, (isFinite(t1) ? t1 : t0 + 1) - t0)) }; }
export function alive(t, seed = 1) { const r = s => { const x = Math.sin(s * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
  let k = 0.6 + r(0) * 1.5, blink = false; for (let i = 1; k < t + 1; i++) { if (t >= k && t < k + 0.1) blink = true; k += 2.4 + r(i) * 1.8; }
  return { blink, breath: 0.012 * Math.sin(t * 2 * Math.PI / 3.4 + seed) }; }

export function overlayCard(E, w, h, ppm, pos, opts = {}) { const c = card(E.overlay, w, h, () => {}, { pos, ppm, overlay: true, opacity: opts.opacity ?? 1, depth: opts.depth });
  c.paint = fn => c.userData.redraw((g, W, H) => { g.clearRect(0, 0, W, H); fn(g, W, H); }); c.face = cam => c.quaternion.copy(cam.quaternion); return c; }

export function chalk(g, pts, p, w, seed = 1, col = 'rgba(250,248,240,0.92)') { if (p <= 0) return; const r = K.rnd(seed); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  const N = Math.max(8, pts.length * 10), pt = q => { const f = q * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  for (let pass = 0; pass < 2; pass++) { g.globalAlpha = pass ? 0.45 : 0.9; g.beginPath(); for (let k = 0; k <= N; k++) { const [x, y] = pt(Math.min(p, 1) * k / N), jx = (r() - 0.5) * w * 0.5, jy = (r() - 0.5) * w * 0.5; k ? g.lineTo(x + jx, y + jy) : g.moveTo(x + jx, y + jy); } g.stroke(); } g.globalAlpha = 1; }
export function chalkText(g, text, x, y, px, a = 1, align = 'center') { g.save(); g.globalAlpha = a; g.font = `900 ${px}px "Liberation Sans", Helvetica, sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(250,248,240,0.95)'; g.fillText(text, x, y); g.restore(); }

/** full-frame flash / black: cards glued in front of the camera; call .follow(camera) every frame after placing it */
export function screenCards(E) {
  const mk = (col, add) => { const c = card(add ? E.overlay : E.scene, 4, 4, (g, W, H) => { g.fillStyle = col; g.fillRect(0, 0, W, H); }, add ? { ppm: 8, overlay: true, opacity: 0 } : { ppm: 8 }); c.visible = !add; return c; };
  const F = mk('#ffffff', true), B = mk('#000000', false); B.visible = false; B.material.depthTest = false; B.renderOrder = 999;
  const v = new THREE.Vector3();
  return { flash: a => { F.material.uniforms.uI.value = a; }, black: on => { B.visible = on; },
    follow(cam) { for (const c of [F, B]) { cam.getWorldDirection(v); c.position.copy(cam.position).addScaledVector(v, 0.3); c.quaternion.copy(cam.quaternion); } } };
}
export const shake = (t, t0, dur = 0.3, amp = 0.03) => { const u = t - t0; if (u < 0 || u > dur) return [0, 0, 0]; const k = (1 - u / dur) * amp; return [k * Math.sin(u * 71), k * Math.sin(u * 53 + 1), k * Math.sin(u * 47 + 2)]; };
export const lerp3 = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
export const ease = u => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
