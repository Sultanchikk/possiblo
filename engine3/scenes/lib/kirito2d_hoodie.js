// Kirito in his purple hoodie, drawn at the reference's finish level (Canvas 2D):
// organic silhouettes, fabric folds and seams, ribbed cuffs and hem, hood with lining, kangaroo pocket, drawstrings with aglets,
// gradient + cel shadow side + head cast shadow, glossy strips, real hands, line weight hierarchy.
// drawKiritoHoodie(g, x, y, s, opts): x,y = head centre (px), s = px per head radius.
// opts: {pose: 'relaxed'|'pocket'|'wave', turn: -1..1 (0 front, ±0.5 three-quarter, ±1 profile; + faces screen right),
//        kid, face, lookX, bottom: 'shorts'|'pants', tilt, badge}
// Turning uses a cylinder torso model: front-surface details slide toward the facing side and foreshorten,
// the far arm/leg go behind the body, the hood bunches behind the neck, the head's face slides with drawHead({turn}).
import { drawHead, FACES } from '/scenes/lib/kirito2d.js'; import * as DET from '/scenes/lib/rig_detail.js'; import { BIKE, pedalAt } from '/scenes/lib/bike2d.js';

const COL0 = { h: '#7748cc', hL: '#9a72ea', hS: '#5532a0', hD: '#3f2380', lining: '#2c1858', fold: 'rgba(40,16,90,0.55)', rib: 'rgba(40,16,90,0.45)',
  str: '#f1eaff', aglet: '#c9c3d6', skin: '#2f2643', skinL: '#4a3f66', skinS: '#1d1729', sh: '#4a3a28', shL: '#5e4a34', shS: '#33281b',
  pants: '#363b52', pantsL: '#4b5270', pantsS: '#252a3c', pantsD: '#1b1f2e', accent: '#7748cc', shoe: '#f1edf6', shoeS: '#b9b1c9', ink: '#0d0814', in2: '#1e1236' };

// walk styles: stride (leg swing), knee lift, arm swing, lean, head tilt, bounce, cycles per second (rate)
export const GAITS = {
  normal: { stride: 1, knee: 1, arm: 1, lean: 0.07, head: 0, bounce: 0, rate: 1 },
  run:    { stride: 1.55, knee: 1.7, arm: 1.7, lean: 0.24, head: 0.06, bounce: 0.12, rate: 2.1 },
  brisk:  { stride: 1.18, knee: 1.1, arm: 1.35, lean: 0.12, head: 0.04, bounce: 0.02, rate: 1.25 },
  stroll: { stride: 0.75, knee: 0.8, arm: 0.55, lean: 0.03, head: -0.03, bounce: 0, rate: 0.8 },
  tired:  { stride: 0.62, knee: 0.65, arm: 0.3, lean: 0.16, head: 0.22, bounce: 0, rate: 0.72 },
  bouncy: { stride: 1.05, knee: 1.35, arm: 1.2, lean: 0.05, head: -0.05, bounce: 0.09, rate: 1.4 },
};
/** metres travelled per walk cycle for a figure of sM metres per head radius (keeps feet planted) */
export const strideLen = (sM, opts = {}) => 4.5 * sM * (opts.kid ? 0.66 / 0.95 : 1) * (GAITS[opts.gait || 'normal'] || GAITS.normal).stride;
/** opts.bodyRot (rad): the whole figure rotates about the toes (push-up plank); positive tips the head toward the facing side */
export function drawKiritoHoodie(g, x, y, s, opts = {}) {
  if (!opts.bodyRot) return drawFigure(g, x, y, s, opts);
  const dir = (opts.turn || 0) >= 0 ? 1 : -1, [px, py] = plankPivot(x, y, s, opts, dir);
  const lift = opts.bodyRot < 0 ? 0.95 * Math.min(1, -opts.bodyRot / 1.5) ** 2 : 0;   // falling backward: the back lands on the floor, not through it
  g.save(); g.translate(px, py - lift * s); g.rotate(opts.bodyRot * dir); g.translate(-px, -py); drawFigure(g, x, y, s, opts); g.restore();
}
const BOX = new Set(['guard', 'jab', 'cross', 'hook', 'cover']);
const KNEEL = new Set(['kneel', 'kneelCry']);
const STANCE = new Set(['sweep', 'throw', 'windup']);   // feet apart in a working stance (same legs as the boxing guard)   // knees on the floor, shins flat behind
const BOXLEAN = { guard: 0.07, jab: 0.12, cross: 0.2, hook: 0.1, cover: 0.1 };
const shadeHex = (h, k) => { const n = parseInt(h.slice(1), 16), f = c => Math.round(k >= 0 ? c + (255 - c) * k : c * (1 + k)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
/** a boxing glove in the hand's local frame (+y = out of the cuff), hs = hand scale. glove = '#hex' or {c, cuff, tape}.
 *  Real construction, simplified to read at film size: padded cuff with a hook-and-loop strap, the knuckle dome, the thumb along the side, a palm seam, a gloss highlight. */
export function drawGlove2d(g, hs, side, far, glove, out, OL) {
  const G = typeof glove === 'string' ? { c: glove } : (glove || { c: '#3a2466' }), c = G.c, cS = shadeHex(c, -0.45), cL = shadeHex(c, 0.28), cD = shadeHex(c, -0.62);
  const w = 0.31 * hs, fill = col => { g.fillStyle = col; g.fill(); out(OL * 0.85); };
  g.save();
  // cuff (long padded wrist section) with the strap band
  g.beginPath(); g.roundRect(-w * 0.78, -0.06 * hs, w * 1.56, 0.34 * hs, 0.06 * hs); fill(far ? cD : cS);
  g.beginPath(); g.roundRect(-w * 0.82, 0.04 * hs, w * 1.64, 0.13 * hs, 0.03 * hs); fill(G.cuff || (far ? cS : c));
  if (G.tape) { g.fillStyle = G.tape; g.fillRect(-w * 0.7, -0.05 * hs, w * 1.4, 0.07 * hs); }
  // the fist dome
  g.beginPath(); g.moveTo(-w * 0.86, 0.24 * hs); g.bezierCurveTo(-w * 1.12, 0.48 * hs, -w * 1.05, 0.86 * hs, -w * 0.35, 0.9 * hs);
  g.bezierCurveTo(w * 0.2, 0.94 * hs, w * 1.12, 0.86 * hs, w * 1.06, 0.5 * hs); g.bezierCurveTo(w * 1.02, 0.34 * hs, w * 0.92, 0.26 * hs, w * 0.86, 0.24 * hs); g.closePath();
  const gr = g.createLinearGradient(-w * side, 0, w * side, 0); gr.addColorStop(0, far ? cS : cL); gr.addColorStop(0.45, far ? cS : c); gr.addColorStop(1, far ? cD : cS); fill(gr);
  // thumb lying along the side toward the body
  const ts = -side; g.beginPath(); g.moveTo(ts * w * 0.55, 0.3 * hs); g.bezierCurveTo(ts * w * 1.25, 0.32 * hs, ts * w * 1.2, 0.66 * hs, ts * w * 0.7, 0.7 * hs);
  g.bezierCurveTo(ts * w * 0.45, 0.66 * hs, ts * w * 0.45, 0.4 * hs, ts * w * 0.55, 0.3 * hs); g.closePath(); fill(far ? cD : cS);
  // knuckle seam + stitch line, gloss
  g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = OL * 0.45; g.beginPath(); g.moveTo(-w * 0.8, 0.62 * hs); g.quadraticCurveTo(0, 0.7 * hs, w * 0.85, 0.6 * hs); g.stroke();
  if (!far) { g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = OL * 0.7; g.beginPath(); g.moveTo(side * w * 0.55, 0.42 * hs); g.quadraticCurveTo(side * w * 0.75, 0.62 * hs, side * w * 0.45, 0.8 * hs); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(side * w * 0.3, 0.78 * hs, w * 0.16, w * 0.07, 0.3 * side, 0, 7); g.fill(); }
  g.restore();
}
const GG = 6.3325;   // head centre -> ground (sole line), head radii
const plankPivot = (x, y, s, opts, dir) => [x + dir * 0.32 * s, y + GG * s];
function drawFigure(g, x, y, s, opts = {}) {
  const M0i = g.getTransform().inverse(), HANDS = {};   // hand centres / wrists in the caller's coords, for props (opts.over)
  const GA = GAITS[opts.gait || 'normal'] || GAITS.normal;
  const COL = opts.col ? Object.assign({}, COL0, opts.col) : COL0;   // recolour for other stick-figure characters (passers-by)
  const CS = opts.costume || {}, DT = opts.detail !== false, FAB = CS.fabric || 'fleece', FABP = CS.pantsFabric || 'jersey';   // DT: the detail layer (rig_detail.js, STYLE 'Maximum detail'); other characters (lib/cast2d.js): clothes hooks; Kirito passes none, so nothing below changes for him
  const kid = !!opts.kid, poseA = opts.pose || 'relaxed', pose2 = opts.pose2 || null, mix = pose2 ? Math.max(0, Math.min(1, opts.mix ?? 0)) : 0, b = opts.bodyK ?? (kid ? 0.66 : 0.95), OL = 0.075 * s, IL = 0.032 * s;
  const F = Object.assign({}, FACES[opts.face || 'level'], opts.faceOver || {});
  const back = !!opts.back, T = Math.max(-1, Math.min(1, opts.turn || 0)), th = T * Math.PI / 2, c = Math.cos(th), sn = Math.sin(th), as = Math.abs(sn), dir = T >= 0 ? 1 : -1;
  const slim = opts.build !== 'regular', W1 = slim ? 0.86 : 1;                // slim (default) vs the earlier bulkier build
  const sw = (kid ? 0.8 : 1.02) * (slim ? 0.88 : 1), D = (kid ? 0.5 : 0.58) * (slim ? 0.85 : 1), tw = slim ? 0.1 : 0;   // torso half width / depth / waist taper
  const k = Math.sqrt(c * c + (D / sw) ** 2 * sn * sn);                    // silhouette width factor
  const XF = px => { const u = Math.max(-1, Math.min(1, px / sw)); return px * c + D * Math.sqrt(1 - u * u) * sn; };   // point on the front surface
  const VIS = px => { const u = Math.max(-1, Math.min(1, px / sw)); return -px * sn + D * Math.sqrt(1 - u * u) * c > -0.05; };
  const XS = px => px * c, XK = px => px * k;
  const XB = px => { const u = Math.max(-1, Math.min(1, px / sw)); return px * c - D * Math.sqrt(1 - u * u) * sn; };   // point on the back surface
  let MAP = XK;
  const Y = v => v <= 1.0 ? v : 1.0 + (v - 1.0) * b; const P = (px, py) => [x + MAP(px) * s, y + Y(py) * s];
  // ---------------- leg/arm kinematics in the side plane (f = forward along the facing direction, y = down), lengths in figure units
  const LEAD = opts.lead ?? -dir;   // boxing: the lead (front) arm and leg are the near ones (orthodox seen from its open side); opts.lead flips
  let pose = poseA; const withPose = (p, fn) => { const o = pose; pose = p; const r = fn(); pose = o; return r; };
  const lerpN = (a, b2, t) => a + (b2 - a) * t, lerpP = (p, q, t) => [lerpN(p[0], q[0], t), lerpN(p[1], q[1], t)];
  const wWalk = (poseA === 'walk' ? 1 - mix : 0) + (pose2 === 'walk' ? mix : 0);
  const sM = opts.sM || 0.235, yIn = y, gyC = y + GG * s, ppmC = s / sM;   // ground line in canvas px, px per metre (bike / plank)
  const footY = kid ? 6.45 : 6.55, phase = opts.phase || 0, TAU = Math.PI * 2;
  const LT = (4.85 - 3.2) * b, LS = (6.1 - 4.85) * b, SOLE = (footY - 6.1) * b, HIP = Y(3.2);
  const legPose = sd => {
    if (pose === 'walk') { const p = TAU * (phase + (sd > 0 ? 0 : 0.5)), a = 0.42 * GA.stride * Math.sin(p), swing = Math.max(0, Math.cos(p));
      const kb = 0.08 + 1.05 * GA.knee * swing * swing * (0.6 + 0.4 * Math.max(0, -Math.sin(p) + 0.5)); return { a, kb, swing, p }; }
    if (pose === 'ride') { const near = sd === -dir, pp = pedalAt((opts.crank || 0) + (near ? 0 : Math.PI)), Tt = [(pp[0] + hipF - 0.035) / sM, HA('ride') - (pp[1] + 0.075) / sM];
      const K = ikKnee([0, HIP], Tt), a = Math.atan2(K[0], K[1] - HIP), sa = Math.atan2(Tt[0] - K[0], Tt[1] - K[1]); return { a, kb: a - sa, swing: 0, p: 0 }; }
    if (KNEEL.has(pose)) return { a: 0.15 + (sd > 0 ? 0.05 : -0.05), kb: 1.72, swing: 0, p: 0 };
    if (BOX.has(pose) || STANCE.has(pose)) { const cr = opts.crouch || 0, st = opts.stance ?? 1;   // boxing stance: lead leg forward, rear leg back, knees soft; crouch 0..1 bends both (duck, slip, roll)
      return sd === LEAD ? { a: (0.3 + 0.28 * cr) * st, kb: 0.24 + 0.85 * cr, swing: 0, p: 0 } : { a: (-0.3 + 0.24 * cr) * st, kb: 0.14 + 0.7 * cr, swing: 0, p: 0 }; }
    if (pose === 'sit' || pose === 'sitRelax') return { a: 1.48 + (sd > 0 ? 0.04 : -0.04), kb: 1.4 + (sd > 0 ? 0.12 : -0.08), swing: 0, p: 0 };
    return { a: 0, kb: 0, swing: 0, p: 0 }; };
  const ik = (S, Tt, a, c2) => { // two-bone IK in the side plane, elbow bends backward (-f)
    const dx = Tt[0] - S[0], dy = Tt[1] - S[1], d = Math.min(Math.hypot(dx, dy), a + c2 - 1e-3), base = Math.atan2(dx, dy);
    const ang = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - c2 * c2) / (2 * a * d)))); const u = base - ang;
    return [S[0] + a * Math.sin(u), S[1] + a * Math.cos(u)]; };
  const HA = p => p === 'ride' ? BIKE.hip / sM + HIP : GG;
  const hipF = 0.16;   // the saddle sits 0.16 m behind the bottom bracket: bike BB is this far ahead of the hip
  const ikKnee = (S, Tt) => { const k = ik([-S[0], S[1]], [-Tt[0], Tt[1]], LT, LS); return [-k[0], k[1]]; };   // knee bends forward
  const legK = sd => { const L = legPose(sd), kf = LT * Math.sin(L.a), ky = HIP + LT * Math.cos(L.a), sa = L.a - L.kb;
    return Object.assign(L, { kf, ky, sa, af: kf + LS * Math.sin(sa), ay: ky + LS * Math.cos(sa) }); };
  const legB = sd => { const A = withPose(poseA, () => legK(sd)); if (!pose2) return A; const B = withPose(pose2, () => legK(sd)); const o = {};
    for (const k2 in A) o[k2] = lerpN(A[k2], B[k2], mix); return o; };
  const LEG = { '-1': legB(-1), '1': legB(1) };
  const GF = p => BOX.has(p) || KNEEL.has(p) || STANCE.has(p), wBox = (GF(poseA) ? 1 - mix : 0) + (pose2 && GF(pose2) ? mix : 0);
  if (wWalk === 0 && wBox > 0) y += (HIP + LT + LS - Math.max(LEG[-1].ay, LEG[1].ay)) * s;   // bent knees lower the hips, the soles stay planted
  if (wWalk > 0) y += ((HIP + LT + LS - Math.max(LEG[-1].ay, LEG[1].ay)) * s - GA.bounce * Math.abs(Math.sin(TAU * phase)) * s) * (pose2 ? wWalk : 1);
  if (poseA === 'ride' || pose2 === 'ride') y = gyC - lerpN(HA(poseA), pose2 ? HA(pose2) : HA(poseA), mix) * s;   // rise onto the saddle
  y += (opts.dy || 0) * s;   // settle / anticipation dip (head radii)
  // upper-body lean (forward, around the hip) and side roll (seen from the front)
  const leanOf = p => p === 'walk' ? GA.lean + 0.025 * Math.sin(2 * TAU * phase) : p === 'sitRelax' ? 0.42 : p === 'reach' || p === 'point' ? 0.06 : BOXLEAN[p] !== undefined ? BOXLEAN[p] : p === 'ride' ? 0.5 : p === 'grip' ? 0.22 : 0;
  const lean = lerpN(leanOf(poseA), pose2 ? leanOf(pose2) : 0, mix) + (opts.lean || 0), roll = 0.035 * Math.sin(TAU * phase) * wWalk;
  pose = mix >= 0.5 ? pose2 : poseA;   // drawing branches follow the dominant pose; geometry is blended
  const R = lean * dir * as + roll * c;
  const rotP = (p, ang) => { const dx = p[0], dy = p[1] - HIP, cs = Math.cos(ang), si = Math.sin(ang); return [dx * cs - dy * si, HIP + dx * si + dy * cs]; };
  const applyLean = () => { g.translate(x, y + HIP * s); g.rotate(R); g.translate(-x, -(y + HIP * s)); };
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const out = (w = OL, col = COL.ink) => { g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const pathPts = (pts, smooth = true) => { g.beginPath(); const Q = pts.map(p => P(...p)); if (!smooth) { Q.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); return; }
    const m = (a, q) => [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2]; const n = Q.length; g.moveTo(...m(Q[n - 1], Q[0]));
    for (let i = 0; i < n; i++) g.quadraticCurveTo(...Q[i], ...m(Q[i], Q[(i + 1) % n])); g.closePath(); };
  const stroke = (pts, w = IL, col = COL.fold) => { g.beginPath(); const Q = pts.map(p => P(...p)); g.moveTo(...Q[0]); if (Q.length === 3) g.quadraticCurveTo(...Q[1], ...Q[2]); else Q.slice(1).forEach(q => g.lineTo(...q)); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const grad = (x0, y0, x1, y1, stops) => { const [ax, ay] = P(x0, y0), [bx, by] = P(x1, y1); const gr = g.createLinearGradient(ax, ay, bx + 0.01, by); stops.forEach(([t, col]) => gr.addColorStop(t, col)); return gr; };
  // smooth tapered tube through joints; pts [[screenX(fig units), screenY(fig units, already Y-mapped), halfWidth]]
  const tube = (pts, fill) => { const Q = pts.map(p => [x + p[0] * s, y + p[1] * s]); const L = [], R = [];
    for (let i = 0; i < Q.length; i++) { const a = Q[Math.max(0, i - 1)], q = Q[Math.min(Q.length - 1, i + 1)]; let dx = q[0] - a[0], dy = q[1] - a[1]; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
      const w = pts[i][2] * s; L.push([Q[i][0] - dy * w, Q[i][1] + dx * w]); R.push([Q[i][0] + dy * w, Q[i][1] - dx * w]); }
    const ring = [...L, ...R.reverse()], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    g.beginPath(); g.moveTo(...m(ring[ring.length - 1], ring[0])); for (let i = 0; i < ring.length; i++) g.quadraticCurveTo(...ring[i], ...m(ring[i], ring[(i + 1) % ring.length])); g.closePath();
    g.fillStyle = fill; g.fill(); out(); };

  // ---------------- feet: toes point to the facing side when turned
  const foot = (fx, fy, shoe, far, rot = 0) => { const L = 1 + 0.5 * as; g.save(); g.translate(fx, fy - SOLE * s); g.rotate(rot * dir * as); g.translate(dir * 0.12 * as * s, SOLE * s); if (as > 0.3) g.scale(dir, 1);
    const hw = (shoe ? 0.37 : 0.27) * s, h = (shoe ? 0.31 : 0.23) * s;
    g.beginPath(); g.moveTo(-hw * (as > 0.3 ? 0.8 : 1), 0); g.quadraticCurveTo(-hw, -h, -0.02 * s, -h); g.quadraticCurveTo(hw * L, -h * 0.7, hw * L, 0); g.closePath();
    g.fillStyle = shoe ? COL.shoe : (far ? COL.skinS : COL.skin); g.fill(); out();
    if (shoe) { // sneaker: chunky sole, toe cap, laces, a purple side stripe
      g.save(); g.beginPath(); g.moveTo(-hw * (as > 0.3 ? 0.8 : 1), 0); g.quadraticCurveTo(-hw, -h, -0.02 * s, -h); g.quadraticCurveTo(hw * L, -h * 0.7, hw * L, 0); g.closePath(); g.clip();
      g.fillStyle = COL.shoeS; g.fillRect(-hw * 1.2, -0.085 * s, hw * (1.3 + L), 0.09 * s);
      g.fillStyle = COL.accent; g.fillRect(-hw * 1.2, -0.13 * s, hw * (1.3 + L), 0.035 * s);
      if (DT && CS.shoe === 'dress') { g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.ellipse(hw * L * 0.55, -h * 0.55, hw * 0.3, h * 0.13, -0.3, 0, 7); g.fill(); }   // polished toe
      if (DT && CS.shoe !== 'dress') { g.strokeStyle = 'rgba(40,30,60,0.45)'; g.lineWidth = IL * 0.5; for (let q = -hw * 1.1; q < hw * L; q += 0.05 * s) { g.beginPath(); g.moveTo(q, -0.025 * s); g.lineTo(q + 0.015 * s, 0); g.stroke(); }   // sole tread
        g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-hw * 1.2, -0.08 * s, hw * (1.3 + L), 0.012 * s); }   // sole top edge catching the light
      g.restore();
      if (DT && CS.shoe === 'dress') DET.stitch(g, [[-hw * 0.8, -0.1 * s], [hw * L * 0.95, -0.1 * s]], s * 0.7, 'rgba(200,180,150,0.45)', false);   // welt stitch
      if (DT && CS.shoe !== 'dress') { DET.stitch(g, [[-hw * 0.85, -0.16 * s], [hw * L * 0.4, -0.17 * s], [hw * L * 0.9, -0.12 * s]], s * 0.8, 'rgba(120,110,140,0.6)');   // upper stitching
        if (as > 0.3) { g.beginPath(); g.roundRect(-hw * 0.82, -h * 0.98, 0.06 * s, 0.12 * s, 0.02 * s); g.fillStyle = COL.accent; g.fill(); out(IL * 0.6); } }   // heel pull tab (seen from the side)
      g.beginPath(); g.moveTo(-hw * (as > 0.3 ? 0.8 : 1.0), -0.085 * s); g.lineTo(hw * L, -0.085 * s); out(IL);
      g.beginPath(); g.moveTo(hw * L * (as > 0.3 ? 0.45 : 0.5), -0.085 * s); g.quadraticCurveTo(hw * L * 0.72, -h * 0.55, hw * L * 0.95, -0.09 * s); out(IL * 0.8, 'rgba(30,20,50,0.5)');   // toe cap
      for (let q = 0; q < 3; q++) { const lxp = (as > 0.3 ? -0.02 + q * 0.06 : -0.08 + q * 0.08) * s; g.beginPath(); g.moveTo(lxp - 0.03 * s, -h * 0.92 + q * 0.015 * s); g.lineTo(lxp + 0.04 * s, -h * 0.82 + q * 0.015 * s); out(IL * 0.9, COL.in2); } }
    else for (let i = 0; i < 3; i++) { const tx = as > 0.3 ? hw * L - (0.05 + i * 0.07) * s : (-0.08 + i * 0.08) * s; g.beginPath(); g.moveTo(tx, -0.09 * s); g.lineTo(tx + 0.01 * s, -0.005 * s); out(IL * 0.9); }
    g.restore(); };

  // ---------------- legs from joints (far leg first, behind)
  const hookCtx = { bbx: x + dir * hipF * ppmC, gy: gyC, ppm: ppmC, dir, s };
  if (opts.under) opts.under(g, hookCtx);
  let legN = 0;
  for (const sd of (T === 0 ? [-1, 1] : [dir, -dir])) {
    if (legN++ === 1 && opts.mid) opts.mid(g, hookCtx);
    const far = T !== 0 && sd === dir, back = far ? -dir * 0.1 * as : 0, J = LEG[sd];
    const lat = v => XS(sd * v) + back, F = f => f * sn;
    const H0 = [lat(0.4 * W1), HIP], K0 = [lat(0.37 * W1) + F(J.kf), J.ky], A0 = [lat(0.39 * W1) + F(J.af), J.ay];
    const mid = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const footRot = wWalk === 0 ? 0 : wWalk * (J.swing > 0 ? (J.a < 0 ? 0.75 * J.swing : -0.3 * J.swing) : (J.a < -0.15 ? (-J.a - 0.15) * 2.2 : 0));   // toe-off, toes up before heel strike, heel lift
    const L2 = (p0, p1, p2, w = IL, col = 'rgba(8,10,20,0.45)') => { g.beginPath(); g.moveTo(x + p0[0] * s, y + p0[1] * s); g.quadraticCurveTo(x + p1[0] * s, y + p1[1] * s, x + p2[0] * s, y + p2[1] * s); out(w, col); };
    const shinDir = Math.atan2(A0[1] - K0[1], A0[0] - K0[0]);
    if (opts.bottom === 'pants') {
      tube([[...H0, 0.38 * W1], [...mid(H0, K0, 0.45), 0.33 * W1], [...K0, 0.255 * W1], [...mid(K0, A0, 0.55), 0.22 * W1], [...A0, 0.215 * W1]],
        far ? COL.pantsD : grad(-0.6, 4, 0.7, 4, [[0, COL.pantsL], [0.4, COL.pants], [1, COL.pantsS]]));
      if (CS.pantsStripe) { g.save(); g.lineCap = 'butt'; g.strokeStyle = far ? shadeHex(CS.pantsStripe, -0.4) : CS.pantsStripe; g.lineWidth = 0.07 * s; const ox = sd * c * 0.17; g.beginPath(); g.moveTo(x + (H0[0] + ox) * s, y + (H0[1] + 0.1) * s); g.lineTo(x + (K0[0] + ox * 0.85) * s, y + K0[1] * s); g.lineTo(x + (A0[0] + ox * 0.8) * s, y + (A0[1] - 0.02) * s); g.stroke(); g.restore(); }   // track-pant side stripe
      if (DT && CS.crease && !far) { const cx0 = sd * c * 0.02 + dir * as * 0.08; g.beginPath(); g.moveTo(x + (H0[0] + cx0) * s, y + (H0[1] + 0.35) * s); g.lineTo(x + (K0[0] + cx0) * s, y + K0[1] * s); g.lineTo(x + (A0[0] + cx0) * s, y + (A0[1] - 0.05) * s); out(IL * 0.6, 'rgba(255,255,255,0.16)'); }   // pressed trouser crease
      if (DT) { DET.tex(g, FABP, x, y, s, far ? 0.6 : 1); if (!far && as > 0.3) DET.stitch(g, [[x + (H0[0] - dir * 0.06) * s, y + (H0[1] + 0.25) * s], [x + (K0[0] - dir * 0.05) * s, y + K0[1] * s], [x + (A0[0] - dir * 0.05) * s, y + (A0[1] - 0.08) * s]], s, 'rgba(255,255,255,0.18)', false); }
      if (!far) { const n = [-Math.sin(shinDir), Math.cos(shinDir)];
        L2([K0[0] - 0.13, K0[1] - 0.05], [K0[0], K0[1] + 0.03], [K0[0] + 0.11, K0[1] - 0.07], IL * 0.9);                                        // knee fold
        const bpt = mid(K0, A0, 0.8); L2([bpt[0] - n[0] * 0.18, bpt[1] - n[1] * 0.18], [bpt[0] + 0.02, bpt[1] + 0.06], [bpt[0] + n[0] * 0.18, bpt[1] + n[1] * 0.18], IL * 0.9, 'rgba(8,10,20,0.55)'); }
      { g.save(); g.translate(x + A0[0] * s, y + A0[1] * s); g.rotate(shinDir - Math.PI / 2); const cw = 0.2 * W1 * s, ch = (Y(6.3) - Y(6.1)) * s;
        g.beginPath(); g.roundRect(-cw, -ch * 0.15, cw * 2, ch, 0.05 * s); g.fillStyle = far ? COL.pantsD : COL.pantsS; g.fill(); out(); if (DT && CS.pantsCuff !== false) DET.ribs(g, [-cw, -ch * 0.1], [cw, -ch * 0.1], [0, ch * 0.88], 7, 'rgba(0,0,0,0.35)', IL * 0.6); g.restore(); }
      foot(x + (A0[0] + 0.03 * sd * c) * s, y + (A0[1] + SOLE) * s, true, far, footRot);
    } else {
      tube([[...H0, 0.22], [...mid(H0, K0, 0.5), 0.2], [...K0, 0.165], [...mid(K0, A0, 0.3), 0.2], [...mid(K0, A0, 0.85), 0.12], [...A0, 0.13]],
        far ? COL.skinS : grad(-0.5, 4, 0.6, 4, [[0, COL.skinL], [0.35, COL.skin], [1, COL.skinS]]));
      L2([K0[0] - 0.07, K0[1] - 0.01], [K0[0], K0[1] + 0.05], [K0[0] + 0.07, K0[1] - 0.01], IL, 'rgba(160,140,220,0.45)');
      if (CS.shoe === 'boot') {   // boxing boots (costume hook, bx-cast): a high-top shaft up the shin, lace eyelets, a padded collar; the sole comes from foot(shoe)
        const B0 = mid(K0, A0, 0.42), Af = [A0[0], A0[1] + SOLE * 0.6];
        tube([[...B0, 0.2], [...mid(B0, Af, 0.5), 0.185], [...Af, 0.19]], far ? shadeHex(COL.shoe, -0.3) : grad(-0.5, 5, 0.6, 5, [[0, shadeHex(COL.shoe, 0.5)], [0.4, COL.shoe], [1, COL.shoeS]]));
        if (DT && !far) { g.save(); g.strokeStyle = 'rgba(235,228,240,0.75)'; g.lineWidth = IL * 0.6; for (let q = 0.12; q < 0.95; q += 0.17) { const p = mid(B0, Af, q), w2 = 0.07; g.beginPath(); g.moveTo(x + (p[0] - w2 + dir * as * 0.05) * s, y + p[1] * s); g.lineTo(x + (p[0] + w2 + dir * as * 0.05) * s, y + (p[1] + 0.07) * s); g.stroke(); } g.restore();   // laces
          g.strokeStyle = 'rgba(255,240,225,0.35)'; g.lineWidth = IL * 0.8; g.beginPath(); g.moveTo(x + (B0[0] - 0.2) * s, y + (B0[1] + 0.04) * s); g.lineTo(x + (B0[0] + 0.2) * s, y + (B0[1] + 0.04) * s); g.stroke(); }   // collar edge
        foot(x + A0[0] * s, y + (A0[1] + SOLE) * s, true, far, footRot);
      } else foot(x + A0[0] * s, y + (A0[1] + SOLE) * s, false, far, footRot);
    } }

  // ---------------- shorts / pants top
  MAP = XK;
  if (opts.bottom !== 'pants') {
    { const nY = 4.42 - 0.42 * c; pathPts([[-0.8, 3.15], [0.8, 3.15], [0.86, 3.8], [0.9, 4.42], [0.08, 4.42], [0.02, nY], [-0.02, nY], [-0.08, 4.42], [-0.9, 4.42], [-0.86, 3.8]], false); }
    g.fillStyle = grad(-0.9, 3.2, 0.9, 4.4, [[0, COL.shL], [0.5, COL.sh], [1, COL.shS]]); g.fill(); out(); if (DT) DET.tex(g, CS.shortsFabric || FABP, x, y, s);
    if (DT && CS.shortsFabric === 'satin') { g.save(); g.clip(); for (const [u, a] of [[-0.55, 0.32], [-0.38, 0.16], [0.4, 0.14], [0.62, 0.22]]) stroke([[u, 3.25], [u + 0.06, 3.85], [u - 0.02, 4.4]], IL * (a > 0.2 ? 2.6 : 1.6), `rgba(255,255,255,${a})`); g.restore();   // satin sheen
      if (CS.piping) for (const sd of [-1, 1]) { if (as > 0.8 && sd === dir) continue; stroke([[sd * 0.82, 3.2], [sd * 0.86, 3.8], [sd * 0.88, 4.2]], IL * 1.6, CS.piping); }   // contrast piping on the side seams
      for (const sd of [-1, 1]) { if (as > 0.8 && sd === dir) continue; stroke([[sd * 0.88, 4.42], [sd * 0.8, 4.18]], IL * 1.2, 'rgba(0,0,0,0.6)'); } }   // side splits
    stroke([[-0.86, 4.3], [-0.1, 4.3]], IL, 'rgba(0,0,0,0.35)'); stroke([[0.1, 4.3], [0.88, 4.3]], IL, 'rgba(0,0,0,0.35)');
    stroke([[0.55, 3.45], [0.62, 3.9], [0.58, 4.25]], IL, 'rgba(0,0,0,0.4)'); stroke([[-0.5, 3.5], [-0.42, 3.75], [-0.48, 4.1]], IL, 'rgba(0,0,0,0.3)');
    MAP = XF; if (as < 0.8) stroke([[0.02, 3.6], [0.02, 3.98]], IL, 'rgba(0,0,0,0.4)'); MAP = XK;
  }

  // ---------------- arms: geometry per pose (front coords), then turned
  const pt = kid ? 2.25 : 2.42, hemTop = 3.18, hem = 3.42, pb = hemTop - 0.04, pw = kid ? 0.36 : 0.5;
  const ARM = {
    relaxed: sd => ({ e: [sd * (sw + 0.1), 2.42], w: [sd * (sw + 0.0), 3.22], hand: 'relax' }),
    pocket:  sd => ({ e: [sd * (sw + 0.1), 2.38], w: [sd * (pw + 0.16), 2.92], hand: 'pocket' }),
    talk:    sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.06), 2.6], fe: 0.22, w: [sd * (sw - 0.12), 2.5 - 0.22 * (opts.gest || 0)], f: 0.8 + 0.2 * (opts.gest || 0), hand: 'open' }) : ARM.relaxed(sd),   // gesturing while talking
    talk2:   sd => ({ e: [sd * (sw + 0.08), 2.6], fe: 0.2, w: [sd * (sw - 0.2), 2.45 - 0.2 * (sd > 0 ? (opts.gest || 0) : 1 - (opts.gest || 0))], f: 0.75, hand: 'open' }),   // both hands explaining
    shrug:   sd => ({ e: [sd * (sw + 0.3), 2.4], w: [sd * (sw + 0.62 + 0.1 * (opts.gest || 0)), 2.25 - 0.1 * (opts.gest || 0)], hand: 'open' }),
    point:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.1), 2.05], fe: 0.5, w: [sd * (sw - 0.05), 1.85], f: 1.35 + 0.05 * (opts.gest || 0), hand: 'point' }) : ARM.relaxed(sd),
    phone:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.02), 2.55], fe: 0.12, w: [sd * (sw - 0.38), 1.95], f: 0.7, hand: 'phone' }) : ARM.relaxed(sd),
    present: sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.32), 2.5], fe: 0.15, w: [sd * (sw + 0.8 + 0.08 * (opts.gest || 0)), 2.3 - 0.18 * (opts.gest || 0)], f: 0.3, hand: 'open' }) : ARM.relaxed(sd),   // one hand out to the side, palm up (explaining)
    reach:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.05), 1.95], fe: 0.6, w: [sd * (sw - 0.05), 1.85], f: 1.5, hand: 'open' }) : ARM.relaxed(sd),
    fist:    sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.32), 2.55], fe: 0.25, w: [sd * (sw - 0.05), 1.7], f: 0.45, hand: 'fist' }) : ARM.relaxed(sd),
    hips:    sd => ({ e: [sd * (sw + 0.6), 2.35], fe: -0.1, w: [sd * (sw + 0.02), 3.0], f: 0, hand: 'fist' }),
    think:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.15), 2.75], fe: 0.2, w: [sd * 0.3, 1.45], f: 0.35, hand: 'fist' }) : ARM.relaxed(sd),
    // boxing (front coords + forward offsets; lead = near arm). Gloves when opts.glove is set, else bare fists.
    guard:   sd => sd === LEAD ? ({ e: [sd * (sw - 0.05), 2.12], fe: 0.55, w: [sd * 0.34, 1.36], f: 0.86, hand: GL }) : ({ e: [sd * (sw - 0.1), 2.2], fe: 0.26, w: [sd * 0.24, 1.36], f: 0.46, hand: GL }),
    jab:     sd => sd === LEAD ? ({ e: [sd * (sw - 0.1), 1.64], fe: 0.86, w: [sd * 0.16, 1.5], f: 1.62, hand: GL }) : ARM.guard(sd),
    cross:   sd => sd === LEAD ? ({ e: [sd * (sw - 0.05), 2.2], fe: 0.3, w: [sd * 0.34, 1.42], f: 0.5, hand: GL }) : ({ e: [sd * (sw - 0.2), 1.64], fe: 0.88, w: [sd * 0.04, 1.48], f: 1.68, hand: GL }),
    hook:    sd => sd === LEAD ? ({ e: [sd * (sw + 0.38), 1.56], fe: 0.62, w: [sd * 0.06, 1.44], f: 1.12, hand: GL }) : ARM.guard(sd),
    film:    sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.1), 1.95], fe: 0.5, w: [sd * 0.25, 0.95], f: 1.15, hand: 'phone' }) : ARM.relaxed(sd),   // phone held up at eye level, filming
    penlight: sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.1), 2.0], fe: 0.5, w: [sd * (sw - 0.1), 1.6], f: 1.3, hand: 'penlight' }) : ARM.relaxed(sd),
    // everyday work poses (gest animates them: sweep swing, skip circle, wrap winding, tap)
    sweep:   sd => { const g2 = opts.gest || 0; return sd === -dir || T === 0 && sd < 0 ? ({ e: [sd * (sw + 0.05), 2.3], fe: 0.35 + 0.25 * g2, w: [sd * 0.1, 2.05], f: 0.75 + 0.35 * g2, hand: 'fist' }) : ({ e: [sd * (sw + 0.05), 2.65], fe: 0.5 + 0.3 * g2, w: [sd * 0.15, 3.05], f: 1.2 + 0.4 * g2, hand: 'fist' }); },
    skip:    sd => { const a = 2 * Math.PI * (opts.phase || 0); return { e: [sd * (sw + 0.05), 2.55], fe: 0.05, w: [sd * (sw + 0.4 + 0.06 * Math.cos(a)), 2.9 + 0.08 * Math.sin(a)], f: 0.25 + 0.08 * Math.cos(a), hand: 'fist' }; },
    pads:    sd => ({ e: [sd * (sw + 0.15), 2.15], fe: 0.5, w: [sd * 0.5, 1.15], f: 1.05, hand: 'pad' }),
    wrap:    sd => { const g2 = opts.gest || 0, a = 2 * Math.PI * g2; return sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.1), 2.55], fe: 0.4, w: [sd * (0.15 + 0.12 * Math.cos(a)), 2.15 + 0.1 * Math.sin(a)], f: 0.95, hand: 'fist' }) : ({ e: [sd * (sw + 0.05), 2.6], fe: 0.35, w: [sd * 0.1, 2.25], f: 0.9, hand: 'relax' }); },
    tie:     sd => { const a = 2 * Math.PI * (opts.gest || 0); return { e: [sd * (sw + 0.2), 1.95], fe: 0.55, w: [sd * (0.25 + 0.05 * Math.cos(a)), 1.05 + 0.06 * Math.sin(a)], f: 1.25, hand: 'fist' }; },
    offer:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.1), 2.15], fe: 0.55, w: [sd * (sw - 0.1), 1.95 - 0.12 * (opts.gest || 0)], f: 1.3, hand: opts.hand || 'pinch' }) : ARM.relaxed(sd),
    windup:  sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.15), 2.3], fe: -0.45, w: [sd * (sw + 0.1), 3.1], f: -0.9, hand: 'fist' }) : ARM.relaxed(sd),
    throw:   sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.05), 1.75], fe: 0.8, w: [sd * (sw - 0.15), 1.3], f: 1.55, hand: 'open' }) : ARM.relaxed(sd),
    eyes:    sd => ({ e: [sd * (sw + 0.25), 2.2], fe: 0.45, w: [sd * 0.38, 0.35], f: 0.9, hand: 'open' }),   // both hands over the eyes
    kneel:   sd => ARM.relaxed(sd),
    kneelCry: sd => ARM.eyes(sd),
    cane:    sd => sd === (T === 0 ? 1 : -dir) ? ({ e: [sd * (sw + 0.12), 2.45], fe: 0.25, w: [sd * (sw + 0.05), 3.05], f: 0.55, hand: 'fist' }) : ARM.relaxed(sd),
    cover:   sd => ({ e: [sd * (sw - 0.12), 2.0], fe: 0.45, w: [sd * 0.46, 0.92], f: 0.56, hand: GL }),
    wave:    sd => sd > 0 ? ({ e: [sd * (sw + 0.7), 1.8], w: [sd * (sw + 0.92), 0.72], hand: 'open' }) : ARM.relaxed(sd),
  };
  const GL = opts.glove ? 'glove' : 'fist';
  const LU = (2.42 - 1.55) * b, LF = (3.22 - 2.42) * b, SY = Y(1.55);
  const armSide = (sd, Ef, Ey, Wf, Wy, hand) => ({ S: [XS(sd * (sw - 0.14)), SY], E: [XS(sd * (sw + 0.06)) + Ef * sn, Ey], W: [XS(sd * (sw - 0.02)) + Wf * sn, Wy], hand, far: T !== 0 && sd === dir });
  const armGeo = sd => {
    if (pose === 'walk') { const p = TAU * (phase + (sd > 0 ? 0.5 : 0)), ua = 0.5 * GA.arm * Math.sin(p), eb = 0.3 + 0.4 * GA.arm * Math.max(0, Math.sin(p)) + (GA.arm > 1.2 ? 0.35 : 0);
      const Ef = LU * Math.sin(ua), Ey = SY + LU * Math.cos(ua); return armSide(sd, Ef, Ey, Ef + LF * Math.sin(ua + eb), Ey + LF * Math.cos(ua + eb), 'relax'); }
    if (pose === 'ride' || pose === 'grip') { const Sw = rotP([XS(sd * (sw - 0.14)), SY], R), Tw = [XS(sd * 0.22) + (BIKE.grip[0] + hipF - 0.06) / sM * sn, HA(pose) - (BIKE.grip[1] + 0.02) / sM];
      const e = ik([Sw[0] * dir, Sw[1]], [Tw[0] * dir, Tw[1]], LU, LF), Ew = [e[0] * dir, e[1]];
      return { S: [XS(sd * (sw - 0.14)), SY], E: rotP(Ew, -R), W: rotP(Tw, -R), hand: 'fist', far: T !== 0 && sd === dir }; }
    if (pose === 'plank') { const PV = [dir * 0.32, GG], aN = (opts.bodyRot || 0) * dir, aR = (opts.bodyRef ?? opts.bodyRot ?? 0) * dir;
      const rot = (q, a) => { const dx = q[0] - PV[0], dy = q[1] - PV[1], c2 = Math.cos(a), s2 = Math.sin(a); return [PV[0] + dx * c2 - dy * s2, PV[1] + dx * s2 + dy * c2]; };
      const S0 = [XS(sd * (sw - 0.14)), SY], Sr = rot(S0, aR), Hw = [Sr[0] + dir * 0.15, GG - 0.55], Tb = rot(Hw, -aN);     // hands planted under the shoulders of the top position
      const e = ik([S0[0] * dir, S0[1]], [Tb[0] * dir, Tb[1]], LU, LF);
      return { S: S0, E: [e[0] * dir, e[1]], W: Tb, hand: 'relax', far: T !== 0 && sd === dir }; }
    if (pose === 'sit' || pose === 'sitRelax') { const J = LEG[sd], relax = pose === 'sitRelax';
      const Sw = rotP([XS(sd * (sw - 0.14)), SY], R), Tw = [XS(sd * 0.37 * W1) + J.kf * (relax ? 0.72 : 0.8) * sn, J.ky - (relax ? 0.2 : 0.12) * b];
      const e = ik([Sw[0] * dir, Sw[1]], [Tw[0] * dir, Tw[1]], LU, LF), Ew = [e[0] * dir, e[1]];
      return { S: [XS(sd * (sw - 0.14)), SY], E: rotP(Ew, -R), W: rotP(Tw, -R), hand: 'relax', far: T !== 0 && sd === dir }; }
    const A = ARM[pose](sd), fwd = dir * as;
    return { S: [XS(sd * (sw - 0.14)), Y(1.55)], E: [XS(A.e[0]) + fwd * (A.fe ?? 0.06), Y(A.e[1])],
      W: [A.hand === 'pocket' ? XF(A.w[0]) : XS(A.w[0]) + fwd * (A.f ?? 0.2), Y(A.w[1])], hand: A.hand, far: T !== 0 && sd === dir }; };
  // opts.aim = {1: rad, -1: rad}: swing that arm up (+) or down (-) about the shoulder, length kept (punch at a taller/shorter head)
  const armGeoB = sd => { const A = armGeoB0(sd), a = opts.aim && opts.aim[sd]; if (!a) return A;
    const rot = (p, k) => { const dx = p[0] - A.S[0], dy = p[1] - A.S[1], th = -Math.sign(A.W[0] - A.S[0] || 1) * a * k, c2 = Math.cos(th), s2 = Math.sin(th); return [A.S[0] + dx * c2 - dy * s2, A.S[1] + dx * s2 + dy * c2]; };
    return Object.assign({}, A, { E: rot(A.E, 1), W: rot(A.W, 1) }); };
  const armGeoB0 = sd => { const A = withPose(poseA, () => armGeo(sd)); if (!pose2) return A; const B = withPose(pose2, () => armGeo(sd));
    return { S: lerpP(A.S, B.S, mix), E: lerpP(A.E, B.E, mix), W: lerpP(A.W, B.W, mix), hand: mix < 0.5 ? A.hand : B.hand, far: A.far }; };
  const hand = (hs, side, kind, far) => { // local frame: +y out of the cuff; hs = local scale
    const skin = far ? COL.skinS : COL.skin, sk = () => { g.fillStyle = skin; g.fill(); out(OL * 0.85); };
    if (kind === 'pad') { g.save(); g.translate(0, 0.42 * hs); g.beginPath(); g.ellipse(0, 0, 0.36 * hs, 0.42 * hs, 0, 0, 7); g.fillStyle = far ? '#7a1c22' : '#c2303a'; g.fill(); out(OL * 0.85);
      g.beginPath(); g.ellipse(0, 0.02 * hs, 0.2 * hs, 0.25 * hs, 0, 0, 7); g.fillStyle = far ? '#c9c2b0' : '#f2ecdc'; g.fill(); out(OL * 0.5); g.restore(); return; }
    if (kind === 'pinch') { g.beginPath(); g.roundRect(-0.15 * hs, 0.04 * hs, 0.3 * hs, 0.28 * hs, 0.1 * hs); g.fillStyle = far ? COL.skinS : COL.skin; g.fill(); out(OL * 0.85);
      g.save(); g.translate(0, 0.38 * hs); g.beginPath(); g.ellipse(0, 0, 0.1 * hs, 0.1 * hs, 0, 0, 7); g.fillStyle = '#d9b45a'; g.fill(); out(OL * 0.5); g.fillStyle = '#fff4c8'; g.beginPath(); g.arc(-0.03 * hs, -0.03 * hs, 0.03 * hs, 0, 7); g.fill(); g.restore();
      g.beginPath(); g.ellipse(-side * 0.1 * hs, 0.33 * hs, 0.05 * hs, 0.1 * hs, side * 0.3, 0, 7); g.fillStyle = far ? COL.skinS : COL.skin; g.fill(); out(OL * 0.85); return; }
    if (kind === 'penlight') { g.beginPath(); g.roundRect(-0.045 * hs, 0.05 * hs, 0.09 * hs, 0.62 * hs, 0.03 * hs); g.fillStyle = '#c9ccd6'; g.fill(); out(OL * 0.6);
      g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(0, 0.68 * hs, 0.05 * hs, 0, 7); g.fill();
      g.beginPath(); g.roundRect(-0.15 * hs, 0.1 * hs, 0.3 * hs, 0.26 * hs, 0.1 * hs); g.fillStyle = far ? COL.skinS : COL.skin; g.fill(); out(OL * 0.85); return; }
    if (kind === 'glove') { drawGlove2d(g, hs, side, far, opts.glove, out, OL); return; }
    if (kind === 'phone') { g.save(); g.translate(0, 0.5 * hs); g.rotate(Math.PI / 2 * -side * 0.0); g.beginPath(); g.roundRect(-0.17 * hs, -0.3 * hs, 0.34 * hs, 0.6 * hs, 0.05 * hs); g.fillStyle = '#1b1b22'; g.fill(); out(OL * 0.7);
      g.beginPath(); g.roundRect(-0.13 * hs, -0.25 * hs, 0.26 * hs, 0.5 * hs, 0.03 * hs); g.fillStyle = '#bfe6ff'; g.fill(); g.fillStyle = 'rgba(80,140,220,0.6)'; g.fillRect(-0.1 * hs, -0.2 * hs, 0.2 * hs, 0.06 * hs); g.fillRect(-0.1 * hs, -0.08 * hs, 0.14 * hs, 0.04 * hs); g.restore(); }
    if (kind === 'point') { g.beginPath(); g.ellipse(0, 0.2 * hs, 0.15 * hs, 0.15 * hs, 0, 0, 7); sk(); g.beginPath(); g.ellipse(0.02 * hs, 0.45 * hs, 0.05 * hs, 0.17 * hs, 0, 0, 7); sk();
      g.beginPath(); g.ellipse(-side * 0.11 * hs, 0.22 * hs, 0.05 * hs, 0.09 * hs, side * 0.4, 0, 7); sk(); return; }
    if (kind === 'fist') { // closed fist: knuckle block + folded fingers + thumb across
      g.beginPath(); g.roundRect(-0.17 * hs, 0.02 * hs, 0.34 * hs, 0.34 * hs, 0.11 * hs); sk();
      for (let q = 1; q < 4; q++) { const fx = (-0.17 + q * 0.085) * hs; g.beginPath(); g.moveTo(fx, 0.22 * hs); g.lineTo(fx, 0.35 * hs); out(IL * 0.9, 'rgba(10,6,20,0.8)'); }
      g.save(); g.translate(-side * 0.02 * hs, 0.17 * hs); g.rotate(side * 1.35); g.beginPath(); g.ellipse(0, 0, 0.055 * hs, 0.15 * hs, 0, 0, 7); sk(); g.restore(); return; }
    if (kind === 'open') { // waving open palm, fingers spread
      for (let i = 0; i < 4; i++) { const a = -0.45 + i * 0.3; g.save(); g.translate(Math.sin(a) * 0.12 * hs, 0.2 * hs); g.rotate(-a); g.beginPath(); g.ellipse(0, 0.16 * hs, 0.055 * hs, 0.15 * hs, 0, 0, 7); sk(); g.restore(); }
      g.beginPath(); g.ellipse(0, 0.15 * hs, 0.17 * hs, 0.17 * hs, 0, 0, 7); sk();
      g.save(); g.translate(-side * 0.16 * hs, 0.12 * hs); g.rotate(side * 0.9); g.beginPath(); g.ellipse(0, 0.08 * hs, 0.05 * hs, 0.11 * hs, 0, 0, 7); sk(); g.restore(); return; }
    if (kind === 'phone') { g.beginPath(); g.ellipse(0, 0.22 * hs, 0.14 * hs, 0.16 * hs, 0, 0, 7); sk(); g.beginPath(); g.ellipse(-side * 0.12 * hs, 0.42 * hs, 0.05 * hs, 0.1 * hs, 0, 0, 7); sk(); return; }
    // relaxed, seen edge-on (back of the hand to the side, thumb forward): palm blade + curled finger lobe + thumb
    const i = -side;      // toward the body
    g.beginPath(); g.moveTo(-0.12 * hs, 0); g.quadraticCurveTo(-0.14 * hs, 0.2 * hs, -0.09 * hs, 0.3 * hs); g.lineTo(0.1 * hs, 0.3 * hs); g.quadraticCurveTo(0.14 * hs, 0.16 * hs, 0.12 * hs, 0); g.closePath(); sk();
    g.beginPath(); g.ellipse(i * 0.02 * hs, 0.32 * hs, 0.12 * hs, 0.1 * hs, 0, 0, 7); sk();                                                  // curled fingers
    for (const fy of [0.27, 0.34]) { g.beginPath(); g.moveTo(-i * 0.08 * hs, fy * hs); g.quadraticCurveTo(0, (fy + 0.03) * hs, i * 0.08 * hs, fy * hs); out(IL * 0.9, 'rgba(10,6,20,0.8)'); }
    g.save(); g.translate(i * 0.07 * hs, 0.12 * hs); g.rotate(-i * 0.25); g.beginPath(); g.ellipse(0, 0.06 * hs, 0.055 * hs, 0.12 * hs, 0, 0, 7); sk(); g.restore();   // thumb
    g.beginPath(); g.moveTo(side * 0.08 * hs, 0.05 * hs); g.lineTo(side * 0.1 * hs, 0.22 * hs); out(IL * 1.2, 'rgba(170,150,230,0.45)'); };       // edge highlight
  const drawArm = sd => { const A = armGeoB(sd); if (opts.handOver) A.hand = opts.handOver[sd] || A.hand; if (opts.glove && (A.hand === 'relax' || A.hand === 'fist' || A.hand === 'open')) A.hand = 'glove'; const _u = 0, S = A.S, E = A.E, W = A.W, up = 0.215, lo = A.hand === 'pocket' ? 0.165 : 0.185;
    const tp = [[S[0], S[1], up + 0.02], [(S[0] + E[0]) / 2, (S[1] + E[1]) / 2, up + 0.01], [E[0], E[1], up - 0.02], [(E[0] + W[0]) / 2, (E[1] + W[1]) / 2, lo + 0.02], [W[0], W[1], lo - 0.02]];
    MAP = XS; const fill = A.far ? COL.hS : sd > 0 ? grad(sd * sw, 1.5, sd * (sw + 0.3), 1.5, [[0, COL.h], [1, COL.hS]]) : grad(sd * (sw + 0.3), 1.5, sd * sw, 1.5, [[0, COL.hL], [1, COL.h]]);
    const slv = CS.sleeve || 'long';
    if (slv === 'long') { tube(tp, fill); if (DT) DET.tex(g, FAB, x, y, s, A.far ? 0.6 : 1); }
    else { const skinF = A.far ? COL.skinS : grad(sd * (sw + 0.3), 1.5, sd * sw, 1.5, [[0, COL.skinL], [1, COL.skin]]), aw = CS.armW ?? 0.8;   // bare arm, then a short sleeve over the shoulder
      tube(tp.map(q => [q[0], q[1], q[2] * aw]), skinF);
      if (slv === 'short') { const m2 = (a, c2, t) => [a[0] + (c2[0] - a[0]) * t, a[1] + (c2[1] - a[1]) * t], e2 = m2(S, E, CS.sleeveLen ?? 0.62); tube([[S[0], S[1], up + 0.05], [...m2(S, e2, 0.5), up + 0.04], [...e2, up + 0.03]], fill); if (DT) DET.tex(g, FAB, x, y, s, A.far ? 0.6 : 1); } }
    const [sx, sy] = [x + S[0] * s, y + S[1] * s], [ex, ey] = [x + E[0] * s, y + E[1] * s], [wx, wy] = [x + W[0] * s, y + W[1] * s];
    // elbow folds on the inner side of the bend
    { const bx = (sx + wx) / 2 - ex, by = (sy + wy) / 2 - ey, bn = Math.hypot(bx, by) || 1, a0 = Math.atan2(by, bx);
      g.strokeStyle = COL.fold; g.lineWidth = IL; for (let q = 0; q < 1; q++) { g.beginPath(); g.arc(ex + bx / bn * (0.05 + q * 0.06) * s, ey + by / bn * (0.05 + q * 0.06) * s, (0.1 + q * 0.03) * s, a0 + Math.PI - 0.6, a0 + Math.PI + 0.6); g.stroke(); } }
    // gloss strip along the lit edge of the upper arm (perpendicular to the bone, toward screen-left)
    if (!A.far) { let nx = -(ey - sy), ny = ex - sx; const nn = Math.hypot(nx, ny) || 1; nx /= nn; ny /= nn; if (nx > 0) { nx = -nx; ny = -ny; }
      g.strokeStyle = 'rgba(215,195,255,0.4)'; g.lineWidth = IL * 1.8; g.beginPath(); const o = 0.12 * s; g.moveTo(sx + (ex - sx) * 0.15 + nx * o, sy + (ey - sy) * 0.15 + ny * o); g.lineTo(sx + (ex - sx) * 0.8 + nx * o, sy + (ey - sy) * 0.8 + ny * o); g.stroke(); }
    if (opts.out) { const ang0 = Math.atan2(wy - ey, wx - ex), hx0 = wx + Math.cos(ang0) * 0.35 * s, hy0 = wy + Math.sin(ang0) * 0.35 * s, q = g.getTransform().transformPoint(new DOMPoint(hx0, hy0)); opts.out[sd] = [q.x, q.y]; }   // hand centre in canvas px (for FX anchoring)
    { const ang0 = Math.atan2(wy - ey, wx - ex), T0 = g.getTransform(), bp = p => { const q = M0i.transformPoint(T0.transformPoint(new DOMPoint(...p))); return [q.x, q.y]; };
      HANDS[sd] = { c: bp([wx + Math.cos(ang0) * 0.35 * s, wy + Math.sin(ang0) * 0.35 * s]), w: bp([wx, wy]), e: bp([ex, ey]) }; }
    if (A.hand === 'pocket') return;
    const ang = Math.atan2(wy - ey, wx - ex) - Math.PI / 2;
    g.save(); g.translate(wx, wy); g.rotate(ang);
    if (slv === 'long') { g.beginPath(); g.rect(-0.19 * s, -0.16 * s, 0.38 * s, 0.2 * s); g.fillStyle = A.far ? COL.hD : COL.hS; g.fill(); out(); if (DT && CS.cuffRib !== false) DET.ribs(g, [-0.19 * s, -0.15 * s], [0.19 * s, -0.15 * s], [0, 0.18 * s], 8, COL.rib, IL * 0.6); }
    g.translate(0, 0.02 * s); if (!(CS.hand && CS.hand(g, s * 1.35, sd, A.hand, A.far, { s, OL, IL, COL, ang }))) hand(s * 1.35, sd, A.hand, A.far); g.restore(); };

  g.save(); applyLean();
  const farArmBehind = Math.abs(T) > 0.2, raised = pose === 'wave' ? 1 : 0;
  if (farArmBehind) drawArm(dir);
  if (raised && !(farArmBehind && dir === 1)) drawArm(1);       // raised arm tucks under the shoulder seam

  // ---------------- hoodie body
  MAP = XK;
  const bodyPts = [[-0.5, 1.22], [-sw + 0.1, 1.33], [-sw - 0.02, 1.62], [-sw + 0.04 + tw * 0.5, 2.3], [-sw + 0.02 + tw, 2.95], [-sw + 0.08 + tw, hemTop], [sw - 0.08 - tw, hemTop], [sw - 0.02 - tw, 2.95], [sw - 0.04 - tw * 0.5, 2.3], [sw + 0.02, 1.62], [sw - 0.1, 1.33], [0.5, 1.22]];
  pathPts(bodyPts); g.fillStyle = grad(-sw, 1.3, sw, 3.2, [[0, COL.hL], [0.3, COL.h], [1, COL.hS]]); g.fill();
  g.save(); pathPts(bodyPts); g.clip();
  pathPts([[sw * 0.35, 1.1], [sw * 0.2, 2.0], [sw * 0.42, 3.5], [sw + 0.5, 3.5], [sw + 0.5, 1.1]], false); g.fillStyle = COL.cel || 'rgba(55,25,120,0.42)'; g.fill();          // cel shadow side
  { const [cx, cy] = P(0, 1.42); g.beginPath(); g.ellipse(cx + XF(0) * s * 0.3, cy, 0.85 * k * s, 0.32 * s, 0, 0, 7); g.fillStyle = 'rgba(30,10,70,0.38)'; g.fill(); }   // head cast shadow
  if (DT) { pathPts(bodyPts); DET.tex(g, FAB, x, y, s);
    if (CS.hood !== false && !back) { MAP = XF;   // raglan seams from the neckline to the underarm, a soft drape fold over the hem rib, underarm folds
      for (const sd of [-1, 1]) { if (VIS(sd * 0.7)) DET.stitch(g, [P(sd * 0.42, 1.27), P(sd * 0.68, 1.45), P(sd * (sw - 0.03), 1.8)], s, 'rgba(255,255,255,0.22)');
        if (VIS(sd * 0.45)) stroke([[sd * 0.28, 2.98], [sd * 0.42, 3.1], [sd * 0.58, 3.0]], IL * 0.8, COL.fold);
        if (VIS(sd * (sw - 0.15))) stroke([[sd * (sw - 0.06), 1.88], [sd * (sw - 0.2), 2.02], [sd * (sw - 0.24), 2.2]], IL * 0.7, COL.fold); }
      MAP = XK; } }
  g.restore(); pathPts(bodyPts); out();
  if (CS.hem !== false) pathPts([[-sw + 0.06 + tw, hemTop - 0.02], [sw - 0.06 - tw, hemTop - 0.02], [sw - 0.1 - tw, hem], [-sw + 0.1 + tw, hem]], false); if (CS.hem !== false) { g.fillStyle = grad(-sw, hem, sw, hem, [[0, COL.h], [1, COL.hD]]); g.fill(); out();
    if (DT) { g.save(); g.clip(); MAP = XF; for (let u = -sw + 0.1; u < sw - 0.05; u += 0.065) if (VIS(u)) stroke([[u, hemTop], [u, hem]], IL * 0.6, COL.rib); MAP = XK; g.restore(); } }
  // kangaroo pocket (front surface)
  const drawPocket = () => { MAP = XF;
    pathPts([[-pw, pt], [pw, pt], [pw + 0.04, pt + 0.05], [pw + 0.24, pb - 0.12], [pw + 0.2, pb], [-pw - 0.2, pb], [-pw - 0.24, pb - 0.12], [-pw - 0.04, pt + 0.05]], false);
    g.fillStyle = grad(-pw, pt, pw, pb, [[0, COL.h], [1, COL.hS]]); g.fill(); out(IL * 1.6);
    if (DT) { DET.tex(g, FAB, x, y, s); DET.stitch(g, [P(-pw + 0.02, pt + 0.07), P(pw - 0.02, pt + 0.07)], s, 'rgba(255,255,255,0.25)', false);
      for (const sd of [-1, 1]) if (VIS(sd * (pw + 0.12))) DET.stitch(g, [P(sd * (pw + 0.08), pt + 0.12), P(sd * (pw + 0.18), (pt + pb) / 2), P(sd * (pw + 0.12), pb - 0.06)], s, 'rgba(255,255,255,0.2)');
      DET.stitch(g, [P(-pw - 0.14, pb - 0.06), P(pw + 0.14, pb - 0.06)], s, 'rgba(255,255,255,0.2)', false); }
    for (const sd of [-1, 1]) if (VIS(sd * (pw + 0.1))) stroke([[sd * (pw + 0.02), pt + 0.06], [sd * (pw + 0.05), (pt + pb) / 2], [sd * (pw + 0.2), pb - 0.1]], IL * 1.4, COL.in2);
    }; 
  if (!back && CS.pocket !== false) drawPocket();
  const ctx = { x, y, s, Y, sw, tw, hemTop, hem, T, dir, as, c, sn, k, OL, IL, COL, pose, back, kid, b, R, bodyPts, XF, XK, XS, XB, VIS, P, pathPts, stroke, grad, out, tube,
    map: m => { MAP = { XF, XK, XS, XB }[m]; } };
  if (CS.body) { CS.body(g, ctx); MAP = XK; }

  // ---------------- near arms over the body
  for (const sd of [-1, 1]) { if (farArmBehind && sd === dir) continue; if (raised && sd === 1) continue; drawArm(sd); }
  if (pose === 'pocket' && CS.pocket !== false) { drawPocket();                       // wrists disappear into the pocket; a little bulge of knuckles
    MAP = XF; for (const sd of [-1, 1]) if (VIS(sd * 0.3)) stroke([[sd * 0.12, pt + 0.25], [sd * 0.3, pt + 0.2], [sd * (pw - 0.02), pt + 0.3]], IL, COL.fold); }

  const NL = (opts.neck ?? (kid ? 0.12 : 0.13)), hr0 = s * (opts.headK ?? (kid ? 1.1 : 1.0));
  const NX = XF(0) * 0.45;   // neck/head centre: slightly forward of the torso centre when turned; the hood opening is centred on it
  // ---------------- hood: roll bunched behind the neck when turned, lining opening slides to the front
  if (CS.hood === false) { const nx = x + NX * s, nb = y + Y(1.3) * s, nt = y - NL * s + hr0 * 0.8, nw = (kid ? 0.09 : 0.105) * s * (CS.neckW ?? 1);   // no hood: the neck, then the collar hook
    g.beginPath(); g.rect(nx - nw, nt, 2 * nw, nb - nt); g.fillStyle = COL.skinS; g.fill(); out(IL * 1.4);
    if (CS.collar) { CS.collar(g, ctx); MAP = XK; } }
  else if (back) { const cy = y + Y(1.12) * s, nw = (kid ? 0.09 : 0.105) * s, nt = y - NL * s + hr0 * 0.8;   // seen from behind: hood hangs on the back
    MAP = XB; pathPts([[-0.66, 1.1], [-0.6, 1.7], [-0.3, 2.25], [0, 2.42], [0.3, 2.25], [0.6, 1.7], [0.66, 1.1]]); g.fillStyle = grad(-0.6, 1.2, 0.6, 2.4, [[0, COL.hL], [0.45, COL.h], [1, COL.hS]]); g.fill(); out(IL * 1.6); if (DT) DET.tex(g, FAB, x, y, s);
    stroke([[0, 1.3], [0.02, 1.9], [0, 2.36]], IL * 1.2, COL.fold); stroke([[-0.45, 1.35], [-0.38, 1.8], [-0.15, 2.15]], IL, COL.fold); stroke([[0.45, 1.35], [0.4, 1.75], [0.2, 2.1]], IL, COL.fold);
    g.beginPath(); g.ellipse(x - dir * 0.12 * as * s, cy, 0.64 * (1 - 0.25 * as) * s, 0.26 * s, 0, 0, 7); g.fillStyle = grad(-0.6, 1, 0.6, 1.3, [[0, COL.hL], [1, COL.hS]]); g.fill(); out();
    g.beginPath(); g.rect(x + NX * s - nw, nt, 2 * nw, cy - nt); g.fillStyle = COL.skinS; g.fill(); out(IL * 1.4); }
  else { const cy = y + Y(1.12) * s, cx = x - dir * 0.18 * as * s, lx = x + NX * s;
    g.beginPath(); g.ellipse(cx, cy, 0.7 * (slim ? 0.9 : 1) * (1 - 0.3 * as) * s, (0.34 - 0.04 * as) * s, 0, 0, 7); g.fillStyle = grad(-0.7, 1, 0.7, 1.3, [[0, COL.h], [1, COL.hS]]); g.fill(); out(); if (DT) DET.tex(g, FAB, x, y, s);
    g.beginPath(); g.ellipse(lx, cy + 0.02 * s, 0.4 * Math.max(0.45, c) * s, 0.19 * s, 0, 0, 7); g.fillStyle = COL.lining; g.fill(); out(IL);
    if (DT) { g.save(); g.setLineDash([0.05 * s, 0.035 * s]); g.beginPath(); g.ellipse(lx, cy + 0.02 * s, 0.4 * Math.max(0.45, c) * s + 0.07 * s, 0.26 * s, 0, 0.15, Math.PI - 0.15); g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 0.014 * s; g.stroke(); g.restore(); }
  { const nx = x + NX * s, nb = y + Y(1.14) * s, nt = y - NL * s + hr0 * 0.8, nw = (kid ? 0.09 : 0.105) * s;
    g.save(); g.lineJoin = 'round'; g.beginPath(); g.moveTo(nx - nw, nt); g.lineTo(nx - nw, nb); g.lineTo(nx + nw, nb); g.lineTo(nx + nw, nt); g.closePath();
    g.fillStyle = COL.skinS; g.fill(); out(IL * 1.4); g.restore(); }
    for (const sd of [-1, 1]) { const fx = v => x + XF(sd * v) * s; if (as > 0.8 && sd === dir) continue;
      g.beginPath(); g.moveTo(fx(0.46), cy); g.quadraticCurveTo(fx(0.4), cy + 0.32 * s, fx(0.02), cy + 0.42 * s); g.lineTo(fx(0.3), cy + 0.33 * s); g.quadraticCurveTo(fx(0.6), cy + 0.2 * s, fx(0.66), cy + 0.02 * s); g.closePath();
      g.fillStyle = sd < 0 ? COL.hL : COL.h; g.fill(); out(IL * 1.6); if (DT) DET.tex(g, FAB, x, y, s); }
  }
  if (!back && CS.hood !== false) for (const sd of [-1, 1]) { MAP = XF; const [ax, ay] = P(sd * 0.17, 1.5); const L = (kid ? 0.55 : 0.75) * s; const sway = (pose === 'wave' ? 0.06 : 0.02) * s * sd + dir * as * 0.05 * s;
    g.strokeStyle = COL.ink; g.lineWidth = 0.085 * s; g.beginPath(); g.moveTo(ax, ay); g.bezierCurveTo(ax + sway, ay + L * 0.4, ax - sway, ay + L * 0.7, ax + sway, ay + L); g.stroke();
    g.strokeStyle = COL.str; g.lineWidth = 0.05 * s; g.stroke();
    g.beginPath(); g.ellipse(ax + sway, ay + L + 0.06 * s, 0.035 * s, 0.07 * s, 0, 0, 7); g.fillStyle = COL.aglet; g.fill(); out(IL);
    if (DT) { g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 0.012 * s; g.beginPath(); g.moveTo(ax + sway - 0.012 * s, ay + L + 0.02 * s); g.lineTo(ax + sway - 0.012 * s, ay + L + 0.09 * s); g.stroke(); DET.grommet(g, ax, ay - 0.01 * s, 0.05 * s, 0.04 * s, COL.ink); }
    else { g.beginPath(); g.ellipse(ax, ay - 0.01 * s, 0.045 * s, 0.035 * s, 0, 0, 7); g.fillStyle = COL.in2; g.fill(); } }
  if (!back && opts.badge !== false && VIS(-sw * 0.52)) { MAP = XF; const [rx, ry] = P(-sw * 0.52, 1.9); g.beginPath(); g.ellipse(rx, ry, 0.085 * s * Math.max(0.45, c + 0.3 * sn * dir), 0.085 * s, 0, 0, 7); g.strokeStyle = COL.ink; g.lineWidth = 0.075 * s; g.stroke(); g.strokeStyle = '#e8c86c'; g.lineWidth = 0.04 * s; g.stroke(); }
  g.restore(); g.restore();
  // head on top, with a slight tilt
  g.save(); applyLean(); const hx = x + NX * s, hy = y - NL * s; g.translate(hx, hy + 0.9 * s); g.rotate((opts.tilt || 0) + ((pose === 'walk' ? GA.head : 0) + (pose === 'phone' ? 0.25 : 0)) * (T === 0 ? 0 : dir) - R * (pose === 'sitRelax' ? 0.6 : 0.3)); g.translate(-hx, -hy - 0.9 * s);
  const hctx = { hx, hy, hr: hr0, T, dir, as, back, F, OL, IL, COL, kid, tilt: opts.tilt || 0 };
  if (opts.headOut) Object.assign(opts.headOut, { M: g.getTransform(), hx, hy, hr: hr0, dir });
  if (CS.headBack) CS.headBack(g, hctx);
  drawHead(g, hx, hy, hr0, F, Object.assign({}, opts, { turn: T }), OL);
  if (CS.head) CS.head(g, hctx);
  g.restore();
  if (typeof opts.over === 'function') opts.over(g, { hands: HANDS, gy: gyC, s, dir, near: T === 0 ? 1 : -dir, far: T === 0 ? -1 : dir, x, ppm: ppmC, phase });
  if (opts.handsOut) Object.assign(opts.handsOut, HANDS, { gy: gyC });
}
