// =================== proto/lib/rig.js: the approved stickman rig (from proto/boxing/scene.html) ===================
// Maths, palette C, camera CAM, shading, hero() rig (gloves, blindfold, draw-order and neck-pivot patches), faces (LOOK = faceRubber + cheekStars),
// accessories, plasters, grade(). Units: 1 = figure height; feet at y = 0; faces +x. Anger = zigzag mouth (docs/STYLE.md).
const W = 1920, H = 1080;
let SHOW_CUFFS = false;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g = cv.getContext('2d');
const off = document.createElement('canvas'); off.width = W; off.height = H;
const og = off.getContext('2d');

// ---------- math ----------
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const eio = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const backOut = t => { t = clamp(t, 0, 1); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const P = (x, y) => ({ x, y });
const add = (a, b) => P(a.x + b.x, a.y + b.y);
const lerpP = (a, b, t) => P(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

// ---------- palette ----------
const C = {
  line: '#0d0b11',
  skin: '#2b2834', skinSh: '#15131a', skinRim: '#ff9e63', skinLine: '#575067',
  top: '#d8a22c', topSh: '#a3721d', topRim: '#ffd27a',
  jean: '#2d3d6c', jeanSh: '#1c2647', jeanRim: '#c98d92',
  shoe: '#a39c95', shoeSh: '#6f6a69', sole: '#e9e1d6',
  cuff: '#41444d', cuffSh: '#25272d', cuffRim: '#e8996a', plate: '#8c909b',
  face: '#f6f1ea', pupil: '#16131b',
  hood: '#6b40c9', hoodSh: '#45268e', hoodRim: '#ff9d8c', hoodRib: '#5a33b0', hoodLine: 'rgba(30,12,70,.75)', hoodHi: 'rgba(200,175,255,.6)', hoodPocket: '#6239bd', hoodIn: '#2c1760',
};

// ---------- camera ----------
let CAM = { x: 960, y: 540, z: 1, sx: 0, sy: 0 };
function layer(ctx, f) {
  const z = 1 + (CAM.z - 1) * f;
  const cx = 960 + (CAM.x - 960) * f, cy = 540 + (CAM.y - 540) * f;
  ctx.setTransform(z, 0, 0, z, 960 - cx * z + CAM.sx * f, 540 - cy * z + CAM.sy * f);
}

// ---------- shading helpers ----------
// Fill a closed path with cel shade (left), base, and warm rim (right; sun is to the right).
function shaded(ctx, build, base, shade, rim, sh, r) {
  ctx.save();
  ctx.beginPath(); build(ctx); ctx.clip();
  ctx.fillStyle = rim; ctx.fillRect(-5e3, -5e3, 1e4, 1e4);
  ctx.beginPath(); ctx.save(); ctx.translate(-r, r * 0.35); build(ctx); ctx.restore(); ctx.clip();
  ctx.fillStyle = shade; ctx.fillRect(-5e3, -5e3, 1e4, 1e4);
  ctx.beginPath(); ctx.save(); ctx.translate(sh, -sh * 0.15); build(ctx); ctx.restore();
  ctx.fillStyle = base; ctx.fill();
  ctx.restore();
}
function outline(ctx, build, w) {
  ctx.beginPath(); build(ctx);
  ctx.lineWidth = w * 2; ctx.lineJoin = 'round'; ctx.strokeStyle = C.line; ctx.stroke();
}
function part(ctx, build, o, base, shade, rim, sh, r) { outline(ctx, build, o); shaded(ctx, build, base, shade, rim, sh, r); }

// tapered limb segment with a muscle bulge
function limb(ctx, a, b, w0, wm, w1, bulgeAt = 0.42) {
  const L = dist(a, b) || 1e-6; const u = P((b.x - a.x) / L, (b.y - a.y) / L); const n = P(-u.y, u.x);
  const th = Math.atan2(u.y, u.x);
  const m = lerpP(a, b, bulgeAt);
  const k = 2 * wm - (w0 + w1) / 2;
  ctx.moveTo(a.x + n.x * w0, a.y + n.y * w0);
  ctx.quadraticCurveTo(m.x + n.x * k, m.y + n.y * k, b.x + n.x * w1, b.y + n.y * w1);
  ctx.arc(b.x, b.y, w1, th + Math.PI / 2, th - Math.PI / 2, true);
  ctx.quadraticCurveTo(m.x - n.x * k, m.y - n.y * k, a.x - n.x * w0, a.y - n.y * w0);
  ctx.arc(a.x, a.y, w0, th - Math.PI / 2, th + Math.PI / 2, true);
  ctx.closePath();
}
function ik(a, t, l1, l2, bend) {
  let d = dist(a, t); d = clamp(d, 1e-4, (l1 + l2) * 0.999);
  const base = Math.atan2(t.y - a.y, t.x - a.x);
  const a1 = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const ang = base - bend * a1;
  const j = P(a.x + Math.cos(ang) * l1, a.y + Math.sin(ang) * l1);
  const u = P((t.x - a.x) / dist(a, t), (t.y - a.y) / dist(a, t));
  const e = P(a.x + u.x * Math.min(dist(a, t), l1 + l2), a.y + u.y * Math.min(dist(a, t), l1 + l2));
  return { j, e };
}
function rrect(ctx, cx, cy, w, h, ang, r) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
  ctx.roundRect(-w / 2, -h / 2, w, h, r); ctx.restore();
}

// ---------- hero rig (units: 1 = figure height; feet at y=0; faces right) ----------
const UA = 0.16, FA = 0.15, TH = 0.218, SH = 0.215;
function hero(ctx, X, Y, S, p, t) {
  ctx.save(); ctx.translate(X, Y); ctx.scale(S, S);
  const o = p.o ?? 0.0105;
  const hip = p.hip;
  const breathe = Math.sin(t * 2.1) * 0.003;
  const neck = P(hip.x + p.lean * 0.29, hip.y - 0.29 - breathe);
  const RK = p.rimK ?? 1;
  const sw = p.sway ?? 0;
  const shF = P(neck.x - 0.07, neck.y + 0.028 - sw * 0.01), shB = P(neck.x + 0.064 + (p.shBOff ? p.shBOff[0] : 0), neck.y + 0.032 + sw * 0.01 + (p.shBOff ? p.shBOff[1] : 0));   // shBOff: move the back shoulder (e.g. a cocked overhand rooted behind the neck)
  const hipF = P(hip.x - 0.03, hip.y + sw * 0.012), hipB = P(hip.x + 0.026, hip.y - 0.004 - sw * 0.012);

  // ---- legs ----
  function leg(hp, foot, back, fang) {
    fang = fang || 0; const DK = back ? DEPTH_FAR : DEPTH_NEAR;
    const ankle = P(foot.x - (fang > 0 ? fang * 0.05 : 0), foot.y - 0.028 - Math.abs(fang) * 0.05);
    const { j: knee } = ik(hp, ankle, TH, SH, 1);
    const jc = back ? C.jeanSh : C.jean;
    // shoe
    const shoe = c => {
      c.moveTo(ankle.x - 0.03, ankle.y - 0.006);
      c.quadraticCurveTo(ankle.x + 0.02, ankle.y - 0.022, ankle.x + 0.05, ankle.y + 0.004);
      c.quadraticCurveTo(ankle.x + 0.082, ankle.y + 0.012, ankle.x + 0.08, foot.y - 0.004);
      c.lineTo(ankle.x - 0.036, foot.y - 0.002);
      c.quadraticCurveTo(ankle.x - 0.044, ankle.y + 0.01, ankle.x - 0.03, ankle.y - 0.006);
      c.closePath();
    };
    const fy = ankle.y + 0.028;
    ctx.save(); ctx.translate(ankle.x, ankle.y); ctx.rotate(fang); ctx.translate(-ankle.x, -ankle.y);
    const shoeR = c => { const f0 = foot; foot = P(ankle.x, fy); shoe(c); foot = f0; };
    part(ctx, shoeR, o, back ? C.shoeSh : C.shoe, C.shoeSh, '#f2c3a0', 0.012, 0.006 * RK);
    ctx.beginPath(); ctx.moveTo(ankle.x - 0.036, fy - 0.008); ctx.lineTo(ankle.x + 0.08, fy - 0.008);
    ctx.lineWidth = 0.008; ctx.strokeStyle = C.sole; ctx.stroke();
    ctx.lineWidth = 0.003; ctx.strokeStyle = 'rgba(40,35,40,.8)';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(ankle.x + 0.008 + k * 0.012, ankle.y - 0.012 + k * 0.004); ctx.lineTo(ankle.x + 0.018 + k * 0.012, ankle.y - 0.004 + k * 0.004); ctx.stroke(); }
    ctx.restore();
    // jeans
    const jeans = c => { limb(c, hp, knee, 0.031 * DK, 0.03 * DK, 0.027 * DK, 0.5); limb(c, knee, ankle, 0.027 * DK, 0.026 * DK, 0.024 * DK, 0.5); };
    part(ctx, jeans, o, jc, C.jeanSh, C.jeanRim, 0.022, 0.008 * RK);
    // seams / folds
    ctx.lineWidth = 0.004; ctx.strokeStyle = 'rgba(10,14,35,.55)'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(knee.x - 0.012, knee.y - 0.01); ctx.quadraticCurveTo(knee.x + 0.004, knee.y + 0.006, knee.x + 0.018, knee.y - 0.004); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ankle.x - 0.02, ankle.y - 0.05); ctx.lineTo(ankle.x + 0.012, ankle.y - 0.045); ctx.stroke();
    const th1 = lerpP(hp, knee, 0.45); ctx.beginPath(); ctx.moveTo(th1.x - 0.02, th1.y); ctx.quadraticCurveTo(th1.x, th1.y + 0.01, th1.x + 0.016, th1.y - 0.004); ctx.stroke();
    ctx.lineWidth = 0.003; ctx.strokeStyle = 'rgba(150,170,220,.35)'; const kh = lerpP(knee, ankle, 0.15); ctx.beginPath(); ctx.moveTo(kh.x + 0.012, kh.y - 0.02); ctx.lineTo(kh.x + 0.02, kh.y + 0.03); ctx.stroke();
    // ankle cuff
    if (SHOW_CUFFS) {
    const ang = Math.atan2(ankle.y - knee.y, ankle.x - knee.x) - Math.PI / 2;
    const cc = lerpP(knee, ankle, 0.8);
    const cuff = c => rrect(c, cc.x, cc.y, 0.074, 0.044, ang, 0.01);
    part(ctx, cuff, o, C.cuff, C.cuffSh, C.cuffRim, 0.02, 0.007 * RK);
    ctx.save(); ctx.translate(cc.x, cc.y); ctx.rotate(ang);
    ctx.beginPath(); ctx.roundRect(-0.02, -0.014, 0.04, 0.028, 0.005); ctx.fillStyle = C.plate; ctx.fill();
    ctx.lineWidth = 0.005; ctx.strokeStyle = C.line; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 0.006, 0, 7); ctx.fillStyle = C.line; ctx.fill();
    ctx.restore();
    }
    return { knee, ankle };
  }
  // ---- arms ----
  function arm(sh, hand, back) {
    const { j: el, e: wr } = ik(sh, hand, UA, FA, (back ? p.armBendB : p.armBendF) ?? p.armBend ?? -1);
    const hc0 = back ? C.hoodSh : C.hood, DK = back ? DEPTH_FAR : DEPTH_NEAR;
    const a = c => { limb(c, sh, el, 0.03 * DK, 0.03 * DK, 0.027 * DK, 0.4); limb(c, el, wr, 0.027 * DK, 0.027 * DK, 0.024 * DK, 0.4); };
    part(ctx, a, o, hc0, C.hoodSh, C.hoodRim, 0.024, 0.009 * RK);
    const L = dist(sh, el), u = P((el.x - sh.x) / L, (el.y - sh.y) / L), n = P(-u.y, u.x);
    const fu0 = P((wr.x - el.x) / dist(el, wr), (wr.y - el.y) / dist(el, wr)), fn = P(-fu0.y, fu0.x);
    // sleeve folds: bunched at the elbow, a long pull line on the upper arm
    ctx.lineCap = 'round'; ctx.lineWidth = 0.0042; ctx.strokeStyle = C.hoodLine;
    for (const k of [-0.022, 0.0, 0.02]) { const q = add(el, P(u.x * k, u.y * k)); ctx.beginPath(); ctx.moveTo(q.x + n.x * 0.02, q.y + n.y * 0.02); ctx.quadraticCurveTo(q.x + n.x * 0.005 + u.x * 0.012, q.y + n.y * 0.005 + u.y * 0.012, q.x - n.x * 0.012, q.y - n.y * 0.012); ctx.stroke(); }
    const d1 = lerpP(sh, el, 0.35); ctx.beginPath(); ctx.moveTo(d1.x - n.x * 0.025, d1.y - n.y * 0.025); ctx.lineTo(d1.x - n.x * 0.01 + u.x * 0.05, d1.y - n.y * 0.01 + u.y * 0.05); ctx.stroke();
    const f1 = lerpP(el, wr, 0.4); ctx.beginPath(); ctx.moveTo(f1.x + fn.x * 0.014, f1.y + fn.y * 0.014); ctx.quadraticCurveTo(f1.x + fu0.x * 0.01, f1.y + fu0.y * 0.01, f1.x - fn.x * 0.012, f1.y - fn.y * 0.012); ctx.stroke();
    ctx.lineWidth = 0.003; ctx.strokeStyle = C.hoodHi; const h1 = lerpP(sh, el, 0.55); ctx.beginPath(); ctx.moveTo(h1.x + n.x * 0.022, h1.y + n.y * 0.022); ctx.lineTo(h1.x + n.x * 0.019 + u.x * 0.04, h1.y + n.y * 0.019 + u.y * 0.04); ctx.stroke();
    // ribbed sleeve cuff
    const rc = lerpP(el, wr, SHOW_CUFFS ? 0.66 : 0.9), rang = Math.atan2(fu0.y, fu0.x);
    const rib = c => rrect(c, rc.x, rc.y, 0.03, 0.054, rang, 0.008);
    part(ctx, rib, o * 0.8, C.hoodRib, C.hoodSh, C.hoodRim, 0.016, 0.006 * RK);
    ctx.save(); ctx.translate(rc.x, rc.y); ctx.rotate(rang); ctx.lineWidth = 0.0028; ctx.strokeStyle = C.hoodLine;
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-0.011, k * 0.0095); ctx.lineTo(0.011, k * 0.0095); ctx.stroke(); }
    ctx.restore();
    // fist
    const fu = P((wr.x - el.x) / dist(el, wr), (wr.y - el.y) / dist(el, wr));
    const fc = P(wr.x + fu.x * 0.022, wr.y + fu.y * 0.022);
    const fist = c => { c.ellipse(fc.x, fc.y, 0.026, 0.023, Math.atan2(fu.y, fu.x), 0, 7); };
    part(ctx, fist, o, back ? '#1f1c25' : '#25222c', C.skinSh, C.skinRim, 0.016, 0.007 * RK);
    ctx.lineWidth = 0.004; ctx.strokeStyle = C.skinLine;
    ctx.beginPath(); ctx.arc(fc.x, fc.y, 0.013, Math.atan2(fu.y, fu.x) - 0.9, Math.atan2(fu.y, fu.x) + 0.9); ctx.stroke();
    { const gz = 1 + (back ? (p.gloveZB || 0) : (p.gloveZF || 0)), gk = DK * gz; ctx.save(); ctx.translate(fc.x, fc.y); ctx.scale(gk, gk); ctx.translate(-fc.x, -fc.y);
    if (p.gloves) glove(ctx, fc, fu, o / gk, back, p.gloves); else if (p.handFx) p.handFx(ctx, fc, fu, o, back); ctx.restore(); }
    // wrist cuff
    const cc = lerpP(el, wr, 0.82); const ang = Math.atan2(wr.y - el.y, wr.x - el.x);
    if (SHOW_CUFFS) {
    const cuff = c => rrect(c, cc.x, cc.y, 0.044, 0.062, ang, 0.01);
    part(ctx, cuff, o, C.cuff, C.cuffSh, C.cuffRim, 0.018, 0.007 * RK);
    ctx.save(); ctx.translate(cc.x, cc.y); ctx.rotate(ang);
    ctx.beginPath(); ctx.roundRect(-0.011, -0.017, 0.022, 0.034, 0.004); ctx.fillStyle = C.plate; ctx.fill();
    ctx.lineWidth = 0.004; ctx.strokeStyle = C.line; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.007, -0.01); ctx.lineTo(0.007, -0.01); ctx.moveTo(-0.007, 0); ctx.lineTo(0.007, 0); ctx.stroke();
    ctx.restore();
    }
    return { el, wr, fc, cc, ang };
  }

  // contact shadow
  if (!p.noContact) { ctx.beginPath(); ctx.ellipse((p.footF.x + p.footB.x) / 2 + 0.02, 0, 0.13, 0.016, 0, 0, 7);
  ctx.fillStyle = 'rgba(60,35,80,.35)'; ctx.fill(); }

  const out = {};
  if (p.legs !== false) { leg(hipB, p.footB, true, p.angB); }
  if (!p.armBOver) out.armB = arm(shB, p.handB, true);
  if (p.legs !== false) { leg(hipF, p.footF, false, p.angF); }

  // ---- torso: purple hoodie ----
  const n = neck, h = hip;
  const neckP = c => { limb(c, P(n.x + 0.008, n.y - 0.1), P(n.x, n.y + 0.02), 0.016, 0.016, 0.019); };
  part(ctx, neckP, o, C.skin, C.skinSh, C.skinRim, 0.014, 0.006 * RK);
  const body = c => {
    c.moveTo(n.x - 0.03, n.y - 0.006);
    c.quadraticCurveTo(shF.x - 0.002, n.y - 0.002, shF.x - 0.022, shF.y + 0.04);
    c.quadraticCurveTo(shF.x - 0.02, h.y - 0.1, h.x - 0.074, h.y + 0.012);
    c.quadraticCurveTo(h.x - 0.006, h.y + 0.024, h.x + 0.068, h.y + 0.01);
    c.quadraticCurveTo(shB.x + 0.02, h.y - 0.1, shB.x + 0.022, shB.y + 0.04);
    c.quadraticCurveTo(shB.x + 0.002, n.y - 0.002, n.x + 0.03, n.y - 0.006);
    c.closePath();
  };
  part(ctx, body, o, C.hood, C.hoodSh, C.hoodRim, 0.04, 0.011 * RK);
  const BY = p.bodyYaw ?? (p.yaw || 0) * 0.7, BDX = Math.sin(BY) * 0.042;
  if (Math.abs(BY) > 0.01) {   // side plane of the torso: a darker band on the trailing edge, a seam where front meets side
    ctx.save(); ctx.beginPath(); body(ctx); ctx.clip(); const sx = BY > 0 ? shF.x - 0.03 : shB.x + 0.03, w = Math.abs(Math.sin(BY)) * 0.075, dir = BY > 0 ? 1 : -1;
    const sg = ctx.createLinearGradient(sx, 0, sx + dir * (w + 0.02), 0); sg.addColorStop(0, 'rgba(10,6,24,.45)'); sg.addColorStop(w / (w + 0.02), 'rgba(10,6,24,.3)'); sg.addColorStop(1, 'rgba(10,6,24,0)');
    ctx.fillStyle = sg; ctx.fillRect(Math.min(sx, sx + dir * (w + 0.02)), n.y - 0.05, w + 0.02, h.y - n.y + 0.1);
    ctx.lineWidth = 0.003; ctx.strokeStyle = C.hoodLine; ctx.beginPath(); ctx.moveTo(sx + dir * w, n.y + 0.06); ctx.quadraticCurveTo(sx + dir * (w + 0.008), (n.y + h.y) / 2, sx + dir * w * 0.9, h.y - 0.01); ctx.stroke(); ctx.restore(); }
  // ribbed hem band
  const hem = c => { c.moveTo(h.x - 0.074, h.y - 0.014); c.quadraticCurveTo(h.x - 0.006, h.y - 0.002, h.x + 0.068, h.y - 0.016); c.lineTo(h.x + 0.068, h.y + 0.01); c.quadraticCurveTo(h.x - 0.006, h.y + 0.024, h.x - 0.074, h.y + 0.012); c.closePath(); };
  part(ctx, hem, o * 0.8, C.hoodRib, C.hoodSh, C.hoodRim, 0.02, 0.008 * RK);
  ctx.lineWidth = 0.0026; ctx.strokeStyle = C.hoodLine;
  for (let k = 1; k < 14; k++) { const xx = lerp(h.x - 0.07, h.x + 0.064, k / 14); ctx.beginPath(); ctx.moveTo(xx, h.y - 0.008 - Math.sin(k / 14 * Math.PI) * 0.008); ctx.lineTo(xx, h.y + 0.012 + Math.sin(k / 14 * Math.PI) * 0.006); ctx.stroke(); }
  ctx.save(); ctx.translate(BDX, 0); ctx.translate(h.x, 0); ctx.scale(Math.cos(BY), 1); ctx.translate(-h.x, 0);
  if (p.bodyFx) p.bodyFx(ctx, n, h, o, shF, shB);
  // kangaroo pocket
  if (!p.noPocket) {
  const pocket = c => { c.moveTo(h.x - 0.052, h.y - 0.018); c.lineTo(h.x - 0.038, h.y - 0.088); c.lineTo(h.x + 0.04, h.y - 0.088); c.lineTo(h.x + 0.052, h.y - 0.02); c.closePath(); };
  ctx.beginPath(); pocket(ctx); ctx.fillStyle = C.hoodPocket; ctx.fill(); ctx.lineWidth = o * 0.9; ctx.strokeStyle = C.line; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.lineWidth = 0.003; ctx.strokeStyle = C.hoodHi; ctx.beginPath(); ctx.moveTo(h.x - 0.035, h.y - 0.083); ctx.lineTo(h.x + 0.037, h.y - 0.083); ctx.stroke();
  }
  // fabric folds + soft highlight on the chest
  ctx.lineWidth = 0.0042; ctx.strokeStyle = C.hoodLine;
  ctx.beginPath(); ctx.moveTo(shF.x - 0.012, n.y + 0.12); ctx.quadraticCurveTo(shF.x + 0.01, n.y + 0.16, shF.x + 0.0, n.y + 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(shB.x + 0.012, n.y + 0.13); ctx.quadraticCurveTo(shB.x - 0.006, n.y + 0.17, shB.x + 0.006, n.y + 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(h.x - 0.064, h.y - 0.03); ctx.lineTo(h.x - 0.054, h.y - 0.05); ctx.moveTo(h.x + 0.058, h.y - 0.035); ctx.lineTo(h.x + 0.048, h.y - 0.055); ctx.stroke();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  const hg = ctx.createRadialGradient(n.x + 0.04, n.y + 0.07, 0.005, n.x + 0.04, n.y + 0.07, 0.11);
  hg.addColorStop(0, 'rgba(200,170,255,.28)'); hg.addColorStop(1, 'rgba(200,170,255,0)'); ctx.fillStyle = hg; ctx.fillRect(n.x - 0.2, n.y - 0.1, 0.4, 0.4);
  ctx.restore();
  // badge: small yellow ring on the chest (still in the turned-chest frame)
  ctx.beginPath(); ctx.arc(n.x - 0.045, n.y + 0.065, 0.009, 0, 7); ctx.lineWidth = 0.0065; ctx.strokeStyle = C.line; ctx.stroke();
  ctx.lineWidth = 0.004; ctx.strokeStyle = '#f2c531'; ctx.stroke();
  // hood bunched around the neck (sits behind the head)
  const hood = c => {
    c.moveTo(n.x - 0.058, n.y + 0.02);
    c.quadraticCurveTo(n.x - 0.066, n.y - 0.022, n.x - 0.026, n.y - 0.03);
    c.quadraticCurveTo(n.x + 0.008, n.y - 0.036, n.x + 0.046, n.y - 0.028);
    c.quadraticCurveTo(n.x + 0.072, n.y - 0.018, n.x + 0.062, n.y + 0.02);
    c.quadraticCurveTo(n.x + 0.04, n.y + 0.004, n.x + 0.022, n.y + 0.03);
    c.lineTo(n.x, n.y + 0.06);
    c.lineTo(n.x - 0.024, n.y + 0.03);
    c.quadraticCurveTo(n.x - 0.04, n.y + 0.004, n.x - 0.058, n.y + 0.02);
    c.closePath();
  };
  const sw2 = Math.sin(t * 4.2) * 0.004 + (p.sway ?? 0) * 0.006;
  if (!p.noHood) {
  part(ctx, hood, o, C.hood, C.hoodSh, C.hoodRim, 0.026, 0.01 * RK);
  ctx.beginPath(); ctx.moveTo(n.x - 0.024, n.y + 0.03); ctx.quadraticCurveTo(n.x, n.y + 0.0, n.x + 0.022, n.y + 0.03); ctx.lineTo(n.x, n.y + 0.06); ctx.closePath(); ctx.fillStyle = C.hoodIn; ctx.fill();
  ctx.lineWidth = 0.0042; ctx.strokeStyle = C.hoodLine; ctx.beginPath(); ctx.moveTo(n.x - 0.046, n.y - 0.02); ctx.quadraticCurveTo(n.x - 0.04, n.y - 0.006, n.x - 0.036, n.y + 0.01); ctx.stroke();
  // drawstrings with aglets, swinging slightly
  }
  if (!p.noHood) for (const [x0, len] of [[-0.016, 0.09], [0.019, 0.082]]) {
    const top = P(n.x + x0, n.y + 0.035), bot = P(n.x + x0 + sw2, n.y + 0.035 + len);
    ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.quadraticCurveTo(top.x + 0.004, (top.y + bot.y) / 2, bot.x, bot.y);
    ctx.lineWidth = 0.009; ctx.strokeStyle = C.line; ctx.stroke(); ctx.lineWidth = 0.0045; ctx.strokeStyle = '#efe9f6'; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(bot.x - 0.004, bot.y - 0.002, 0.008, 0.014, 0.003); ctx.fillStyle = '#cfc6d8'; ctx.fill(); ctx.lineWidth = 0.003; ctx.strokeStyle = C.line; ctx.stroke();
  }

  ctx.restore();   // end of the turned-chest frame
  if (!p.armFOver) out.armF = arm(shF, p.handF, false);
  if (p.acc) accNeck(ctx, n, t, p.acc, o);
  if (p.neckFx) p.neckFx(ctx, n, t, o);
  if (p.armBOver === 'mid') out.armB = arm(shB, p.handB, true);   // over the body, under the head (a fist cocked behind the ear)

  // ---- head ----
  const R = 0.135;
  const hc0 = P(n.x + 0.008 + (p.headDx ?? 0), n.y - R - 0.072 + (p.headDy ?? 0)), _ta = p.headTilt ?? 0, _pv = P(n.x, n.y - 0.03);
  const hc = P(_pv.x + (hc0.x - _pv.x) * Math.cos(_ta) - (hc0.y - _pv.y) * Math.sin(_ta), _pv.y + (hc0.x - _pv.x) * Math.sin(_ta) + (hc0.y - _pv.y) * Math.cos(_ta));
  ctx.save(); ctx.translate(hc.x, hc.y); ctx.rotate(p.headTilt ?? 0);
  const headP = c => c.arc(0, 0, R, 0, Math.PI * 2);
  if (p.headUnder) p.headUnder(ctx, R, t, o);
  outline(ctx, headP, o * 1.15);
  shaded(ctx, headP, C.skin, C.skinSh, C.skinRim, 0.055, 0.012 * RK);
  // soft form shade + gloss
  ctx.save(); ctx.beginPath(); headP(ctx); ctx.clip();
  let gr = ctx.createRadialGradient(R * 0.25, -R * 0.35, R * 0.1, 0, 0, R * 1.15);
  gr.addColorStop(0, 'rgba(120,105,150,.35)'); gr.addColorStop(0.6, 'rgba(60,50,80,.05)'); gr.addColorStop(1, 'rgba(0,0,0,.25)');
  ctx.fillStyle = gr; ctx.fillRect(-R, -R, 2 * R, 2 * R);
  ctx.beginPath(); ctx.ellipse(R * 0.42, -R * 0.55, R * 0.2, R * 0.08, -0.6, 0, 7); ctx.fillStyle = 'rgba(255,235,220,.22)'; ctx.fill();
  ctx.beginPath(); ctx.arc(-R * 0.05, R * 0.05, R * 0.86, Math.PI * 0.55, Math.PI * 1.05); ctx.lineWidth = 0.004; ctx.strokeStyle = 'rgba(140,120,170,.35)'; ctx.stroke();
  ctx.restore();
  if (p.headBack) p.headBack(ctx, R, t, o);
  const faceLayer = c => { if (p.faceFn) p.faceFn(c, R, p.emo || 'calm', t); else face(c, R, p.face || {}, t);
    if (p.glasses) glasses(c, R, p.glasses, t); if (p.plaster) facePlaster(c, R, p.plaster, o); };
  window._GAZE = p.gaze ? gazeAt(p.gaze, t, p.gazeSeed || 0) : null; window._YAW = p.yaw || 0;
  if (Math.abs(p.yaw || 0) > 0.01 || Math.abs(p.pitch || 0) > 0.01) faceYaw(ctx, R, p.yaw || 0, faceLayer, p.pitch || 0); else faceLayer(ctx);
  window._GAZE = null;
  if (p.acc) accHead(ctx, R, t, p.acc, o * 1.0);
  if (p.blindfold) blindfold(ctx, R, t, o);
  if (p.headFx) p.headFx(ctx, R, t, o);
  ctx.restore();
  if (p.armBOver && p.armBOver !== 'mid') out.armB = arm(shB, p.handB, true);
  if (p.armFOver) out.armF = arm(shF, p.handF, false);
  out.head = P(X + hc.x * S, Y + hc.y * S); out.R = R * S; out.hcL = hc;
  ctx.restore();
  // convert arm points to world
  const w = q => P(X + q.x * S, Y + q.y * S);
  out.cuffF = w(out.armF.cc); out.fistF = w(out.armF.fc);
  return out;
}

const DEPTH_NEAR = 1.06, DEPTH_FAR = 0.9;   // limb thickness by depth (near arm/leg vs far)
// gaze: pupils aim where the character looks (face units, x + = the way the figure faces, y + = down), with small
// saccades: a hold of 0.5-1.3 s, then a 2-frame jump to a new point near the target. Frozen time = frozen eyes.
function gazeAt(gz, t, seed) {
  const r = rng(Math.floor(seed * 977) + 11); let T = -r() * 1.3, k = 0; while (T + 0.5 + r() * 0.8 < t && k < 400) { T += 0.5 + r() * 0.8; k++; }
  const off = k2 => { const q = rng(k2 * 131 + Math.floor(seed * 977) + 7); return [(q() - 0.5) * 0.36, (q() - 0.5) * 0.24]; };
  const a = off(k - 1), b = off(k), u = clamp((t - T) / 0.066, 0, 1);
  return [gz[0] + lerp(a[0], b[0], u), gz[1] + lerp(a[1], b[1], u)];
}
// head turn: the face (eyes, brows, mouth, glasses, plaster) is drawn flat to a layer, then wrapped round the head as a
// cylinder turned by yaw (rad; + = towards the way the figure faces). Features slide towards the near edge and squeeze;
// past the edge they vanish behind the head. Vertical strips, sampled at the layer's pixel scale.
let _yawC = null;
function faceYaw(ctx, R, yaw, draw, pitch = 0) {
  const m = ctx.getTransform(), sc = Math.hypot(m.a, m.b) || 1, half = R * 1.3, px = Math.ceil(2 * half * sc);
  if (px < 4) return draw(ctx);
  if (!_yawC) _yawC = document.createElement('canvas'); const c = _yawC; if (c.width < px || c.height < px) { c.width = Math.max(c.width, px); c.height = Math.max(c.height, px); }
  const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, px, px); x.setTransform(sc, 0, 0, sc, half * sc, half * sc); x.translate(0, R * Math.sin(pitch) * 0.85); x.scale(1, Math.cos(pitch)); draw(x);   // pitch: + = looking down (features slide down and squeeze)
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.0, 0, 7); ctx.clip();
  const N = Math.max(24, Math.min(160, Math.round(px / 4))), GA0 = ctx.globalAlpha;
  for (let i = 0; i < N; i++) {
    const xo0 = -R + 2 * R * i / N, xo1 = -R + 2 * R * (i + 1) / N, a0 = Math.asin(clamp(xo0 / R, -1, 1)) - yaw, a1 = Math.asin(clamp(xo1 / R, -1, 1)) - yaw;
    if (a1 <= -Math.PI / 2 || a0 >= Math.PI / 2) continue;
    const xs0 = R * Math.sin(clamp(a0, -Math.PI / 2, Math.PI / 2)), xs1 = R * Math.sin(clamp(a1, -Math.PI / 2, Math.PI / 2)); if (xs1 - xs0 < 1e-5) continue;
    const sx = (xs0 + half) * sc, sw = (xs1 - xs0) * sc;
    const sq = (xs1 - xs0) / (xo1 - xo0); if (sq > 4) continue; ctx.globalAlpha = GA0 * clamp((1 / sq - 0.25) * 2.2, 0, 1);   // features squeezed at the rim fade out instead of turning into slivers
    ctx.drawImage(c, sx, 0, Math.max(sw, 0.5), px, xo0, -half, (xo1 - xo0) + 1.6 / sc, 2 * half);
    ctx.globalAlpha = GA0;   // 1.6 px overlap between strips: no seams
  }
  ctx.restore();
}
// face drawn on a black head: white eyes, white brows and mouth
function face(ctx, R, f, t) {
  const turn = f.turn ?? 0.35;
  const fx = turn * R * 0.38, fy = (f.up ?? 0) * R * 0.2;
  const open = (f.open ?? 1) * blinkAmt(t, f.blinks || []);
  const lookX = (f.lookX ?? 0) * 0.008, lookY = (f.lookY ?? 0) * 0.008;
  const eyes = [{ x: fx - 0.045 + turn * 0.004, s: 1 - turn * 0.18, side: -1 }, { x: fx + 0.045 + turn * 0.01, s: 1 + turn * 0.05, side: 1 }];
  ctx.lineCap = 'round';
  for (const e of eyes) {
    const ex = e.x, ey = fy - 0.008;
    const rx = 0.019 * e.s, ry = 0.024 * Math.max(open, 0.08);
    ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, 0, 7); ctx.fillStyle = C.face; ctx.fill();
    if (open > 0.25) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, 0, 7); ctx.clip();
      ctx.beginPath(); ctx.arc(ex + lookX + 0.004, ey + lookY + 0.002, 0.0115, 0, 7); ctx.fillStyle = C.pupil; ctx.fill();
      ctx.beginPath(); ctx.arc(ex + lookX + 0.0005, ey + lookY - 0.003, 0.0038, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      // upper lid for squint
      const lid = f.lid ?? 0;
      if (lid > 0) { ctx.fillStyle = C.skin; ctx.fillRect(ex - rx - 0.01, ey - ry - 0.01, 2 * rx + 0.02, (2 * ry + 0.01) * lid); }
      ctx.restore();
    }
    // brow
    const inner = e.side < 0 ? 1 : -1; // inner end direction
    const by = ey - 0.04 - (f.browUp ?? 0) * 0.012 * (e.side > 0 && f.browOne ? 1.8 : 1);
    const ang = (f.browAng ?? 0); // + => inner ends down (determined)
    const bx0 = ex - 0.024 * e.s, bx1 = ex + 0.024 * e.s;
    const y0 = by + (e.side < 0 ? -ang : ang) * 0.012 * -1, y1 = by + (e.side < 0 ? ang : -ang) * 0.012 * -1;
    ctx.beginPath(); ctx.moveTo(bx0, e.side < 0 ? by - ang * 0.006 : by + ang * 0.012); ctx.lineTo(bx1, e.side < 0 ? by + ang * 0.012 : by - ang * 0.006);
    ctx.lineWidth = 0.011; ctx.strokeStyle = C.face; ctx.stroke();
  }
  // mouth
  const mx = fx + 0.004, my = fy + 0.062;
  ctx.lineWidth = 0.0085; ctx.strokeStyle = C.face; ctx.beginPath();
  const m = f.mouth || 'flat';
  if (m === 'flat') { ctx.moveTo(mx - 0.022, my); ctx.lineTo(mx + 0.022, my); }
  else if (m === 'frown') { ctx.moveTo(mx - 0.022, my + 0.005); ctx.quadraticCurveTo(mx, my - 0.009, mx + 0.022, my + 0.005); }
  else if (m === 'smile') { ctx.moveTo(mx - 0.022, my - 0.004); ctx.quadraticCurveTo(mx, my + 0.012, mx + 0.022, my - 0.004); }
  else if (m === 'o') { ctx.ellipse(mx, my + 0.002, 0.009, 0.012, 0, 0, 7); }
  else if (m === 'side') { ctx.moveTo(mx - 0.022, my + 0.003); ctx.lineTo(mx + 0.018, my - 0.004); }
  ctx.stroke();
  // cheek line (reference has a small cheek fold)
  ctx.lineWidth = 0.004; ctx.strokeStyle = 'rgba(150,135,175,.55)';
  ctx.beginPath(); ctx.moveTo(fx - 0.075, fy + 0.03); ctx.quadraticCurveTo(fx - 0.062, fy + 0.045, fx - 0.07, fy + 0.06); ctx.stroke();
}
function blinkAmt(t, blinks) {
  let v = 1;
  for (const b of blinks) { const u = (t - b) / 0.16; if (u > 0 && u < 1) v = Math.min(v, Math.abs(u - 0.5) * 2); }
  return v;
}

// ---------- set v2: dusk monolith, painterly textures (studied from the reference frames) ----------
// Static layers are painted once into hi-res caches; per frame we only composite them.
function makeCache(x0, y0, w, h, sc, fn) {
  const c = document.createElement('canvas'); c.width = Math.round(w * sc); c.height = Math.round(h * sc);
  const x = c.getContext('2d'); x.setTransform(sc, 0, 0, sc, -x0 * sc, -y0 * sc); fn(x);
  return { c, x0, y0, w, h };
}
const drawCache = (ctx, k) => ctx.drawImage(k.c, k.x0, k.y0, k.w, k.h);
// grain texture
const GRAIN = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const d = x.createImageData(256, 256); const r = rng(1234); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return c; })();
const bloomC = document.createElement('canvas'); bloomC.width = W / 4; bloomC.height = H / 4; const bg4 = bloomC.getContext('2d');
function grade(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // bloom: downsample, blur, screen back
  bg4.setTransform(1, 0, 0, 1, 0, 0); bg4.filter = 'blur(6px) brightness(1.1)'; bg4.clearRect(0, 0, W / 4, H / 4); bg4.drawImage(cv, 0, 0, W / 4, H / 4); bg4.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.16; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  let gr = ctx.createRadialGradient(960, 520, 420, 960, 540, 1250);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(70,30,80,.4)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,120,.2)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  // grain
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.07;
  const f = Math.floor(t * 30); const ox = (f * 73) % 256, oy = (f * 151) % 256;
  ctx.translate(-ox, -oy); ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256);
  ctx.restore();
}
// hero cast shadow: the real silhouette, sheared onto the ground (sun back-right)
const shC = document.createElement('canvas'); shC.width = W; shC.height = H; const shg = shC.getContext('2d');
function heroShadow(ctx, X, Y, S, p, t) {
  shg.setTransform(1, 0, 0, 1, 0, 0); shg.clearRect(0, 0, W, H); shg.globalCompositeOperation = 'source-over';
  hero(shg, X, Y, S, { ...p, noContact: true }, t);
  shg.setTransform(1, 0, 0, 1, 0, 0); shg.globalCompositeOperation = 'source-in'; shg.fillStyle = 'rgb(120,92,175)'; shg.fillRect(0, 0, W, H);
  const fx = X + (p.footF.x + p.footB.x) / 2 * S;
  ctx.save(); ctx.translate(fx, Y); ctx.transform(1, 0, 0.95, -0.3, 0, 0); ctx.translate(-fx, -Y);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.6; ctx.filter = 'blur(1.2px)';
  ctx.drawImage(shC, 0, 0); ctx.restore();
}

// ---------- chalk drawing ----------

// ---------- face styles + signature accessories + review sheets ----------
const WH = '#f6f1ea';
const EMOS = ['calm', 'joy', 'angry', 'shock', 'sad', 'smug'];
const EMO_RU = { calm: 'спокоен', joy: 'радость', angry: 'злость', shock: 'шок', sad: 'грусть', smug: 'хитрый' };
function wl(ctx, w, col = WH) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
function line2(ctx, x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
function arcU(ctx, cx, cy, w, h) { ctx.beginPath(); ctx.moveTo(cx - w, cy); ctx.quadraticCurveTo(cx, cy + h, cx + w, cy); ctx.stroke(); }
function star4(ctx, x, y, r, col) { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.28 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
const EX = [-0.045, 0.047], EY = -0.012, MY = 0.058;

// 1. Classic: the current clean look (white almond eyes, bar brows)
const CLASSIC = {
  calm: { mouth: 'flat' }, joy: { mouth: 'smile', browUp: 0.4 }, angry: { browAng: 1.9, lid: 0.28, mouth: 'frown' },
  shock: { browUp: 1.7, mouth: 'o', lookX: 0 }, sad: { browAng: -1.5, mouth: 'frown', lookY: 0.9 }, smug: { lid: 0.45, mouth: 'side', browUp: 0.5, browOne: true, lookX: 0.8 },
};
function faceClassic(ctx, R, emo, t) { face(ctx, R, Object.assign({ turn: 0.1, blinks: [] }, CLASSIC[emo]), t); }

// 2. Anime: big glossy irises, lash flicks, open mouths with tongue/teeth
function accNeck(ctx, n, t, kind, o) {
  if (kind === 'scarf') {
    const sw = Math.sin(t * 3) * 0.012;
    const tail = c => { c.moveTo(n.x - 0.04, n.y + 0.01); c.bezierCurveTo(n.x - 0.12, n.y - 0.0 + sw, n.x - 0.17, n.y + 0.04 - sw, n.x - 0.23, n.y + 0.01 + sw); c.lineTo(n.x - 0.215, n.y + 0.05 + sw); c.bezierCurveTo(n.x - 0.16, n.y + 0.07, n.x - 0.11, n.y + 0.05, n.x - 0.035, n.y + 0.045); c.closePath(); };
    part(ctx, tail, o, '#ff6a3d', '#c23f22', '#ffd0a0', 0.02, 0.008);
    const wrap = c => { c.moveTo(n.x - 0.06, n.y - 0.02); c.quadraticCurveTo(n.x, n.y - 0.035, n.x + 0.062, n.y - 0.022); c.lineTo(n.x + 0.066, n.y + 0.03); c.quadraticCurveTo(n.x, n.y + 0.05, n.x - 0.064, n.y + 0.032); c.closePath(); };
    part(ctx, wrap, o, '#ff6a3d', '#c23f22', '#ffd0a0', 0.024, 0.008);
    const hang = c => { c.moveTo(n.x + 0.01, n.y + 0.03); c.lineTo(n.x + 0.04, n.y + 0.03); c.lineTo(n.x + 0.046, n.y + 0.15); c.lineTo(n.x + 0.016, n.y + 0.155); c.closePath(); };
    part(ctx, hang, o, '#ff6a3d', '#c23f22', '#ffd0a0', 0.012, 0.006);
    wl(ctx, 0.004, '#fff0d0'); for (const y of [0.11, 0.125]) line2(ctx, n.x + 0.014, n.y + y + 0.02, n.x + 0.046, n.y + y + 0.018);
    wl(ctx, 0.0035, 'rgba(120,30,10,.7)'); line2(ctx, n.x - 0.03, n.y - 0.01, n.x - 0.02, n.y + 0.035); line2(ctx, n.x + 0.03, n.y - 0.012, n.x + 0.022, n.y + 0.036);
  }
  if (kind === 'phones') {
    const band = c => { c.moveTo(n.x - 0.07, n.y + 0.03); c.quadraticCurveTo(n.x, n.y - 0.07, n.x + 0.07, n.y + 0.03); };
    ctx.beginPath(); band(ctx); wl(ctx, 0.026, C.line); ctx.stroke(); wl(ctx, 0.014, '#3a3a44'); ctx.stroke();
    for (const s of [-1, 1]) {
      const cup = c => c.ellipse(n.x + s * 0.068, n.y + 0.04, 0.03, 0.038, s * 0.3, 0, 7);
      part(ctx, cup, o, '#ff8a2a', '#c55a12', '#ffd7a0', 0.016, 0.007);
      ctx.beginPath(); ctx.ellipse(n.x + s * 0.068, n.y + 0.04, 0.016, 0.022, s * 0.3, 0, 7); ctx.fillStyle = '#2a2a33'; ctx.fill();
    }
  }
}
// head-level pieces (head-local coords, after the face)
function accHead(ctx, R, t, kind, o) {
  if (kind === 'plaster') {
    ctx.save(); ctx.translate(R * 0.5, -R * 0.6);
    for (const a of [0.7, -0.7]) { ctx.save(); ctx.rotate(a); const pl = c => c.roundRect(-0.045, -0.013, 0.09, 0.026, 0.01); part(ctx, pl, o * 0.7, '#f3dcc0', '#cfae8c', '#fff4e0', 0.008, 0.004); ctx.beginPath(); ctx.roundRect(-0.014, -0.009, 0.028, 0.018, 0.004); ctx.fillStyle = '#e6c6a2'; ctx.fill(); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-0.03 + k * 0.03 - (k === 1 ? 0 : 0), 0, 0.002, 0, 7); ctx.fillStyle = '#b8957a'; ctx.fill(); } ctx.restore(); }
    ctx.restore();
  }
  if (kind === 'cap') {
    ctx.save();
    const crown = c => { c.arc(0, 0, R * 1.03, Math.PI * 1.08, Math.PI * 1.92); c.quadraticCurveTo(0, -R * 0.42, Math.cos(Math.PI * 1.08) * R * 1.03, Math.sin(Math.PI * 1.08) * R * 1.03); };
    const brim = c => { c.moveTo(-R * 0.75, -R * 0.55); c.quadraticCurveTo(-R * 1.5, -R * 0.62, -R * 1.55, -R * 0.42); c.quadraticCurveTo(-R * 1.2, -R * 0.3, -R * 0.9, -R * 0.38); c.closePath(); };
    part(ctx, brim, o, '#e8b020', '#a87810', '#fff0a0', 0.012, 0.006);
    part(ctx, crown, o, '#ffcc2f', '#c99212', '#fff2b0', 0.03, 0.008);
    wl(ctx, 0.0035, 'rgba(120,80,0,.7)'); arcU(ctx, 0, -R * 0.62, R * 0.7, -R * 0.38);
    ctx.beginPath(); ctx.arc(0, -R * 1.03, 0.012, 0, 7); ctx.fillStyle = '#ffcc2f'; ctx.fill(); wl(ctx, o * 0.8, C.line); ctx.stroke();
    ctx.restore();
  }
  if (kind === 'kintsugi') {
    const pts = [[R * 0.2, -R * 0.99], [R * 0.32, -R * 0.78], [R * 0.25, -R * 0.66], [R * 0.48, -R * 0.5], [R * 0.44, -R * 0.36], [R * 0.66, -R * 0.24], [R * 0.72, -R * 0.06], [R * 0.95, R * 0.1]];
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 0.99, 0, 7); ctx.clip();
    ctx.shadowColor = '#ffcf4a'; ctx.shadowBlur = 14 + Math.sin(t * 4) * 4;
    ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); wl(ctx, 0.008, '#ffd24a'); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pts[3][0], pts[3][1]); ctx.lineTo(R * 0.6, -R * 0.62); ctx.lineTo(R * 0.7, -R * 0.58); wl(ctx, 0.005, '#ffd24a'); ctx.stroke();
    ctx.shadowBlur = 0; wl(ctx, 0.0025, '#fff6c8'); ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0] - 0.002, q[1] - 0.002) : ctx.moveTo(q[0], q[1])); ctx.stroke();
    ctx.restore();
  }
  if (kind === 'band') {
    const sw = Math.sin(t * 5), sw2 = Math.sin(t * 5 + 1.3);
    const tl = (dy, k) => c => { c.moveTo(-R * 0.9, -R * 0.38 + dy); c.bezierCurveTo(-R * 1.3, -R * 0.3 + dy + sw * 0.01 * k, -R * 1.6, -R * 0.45 + dy - sw2 * 0.012, -R * 2.0, -R * 0.3 + dy + sw * 0.015); c.lineTo(-R * 1.95, -R * 0.18 + dy + sw * 0.015); c.bezierCurveTo(-R * 1.55, -R * 0.32 + dy, -R * 1.3, -R * 0.18 + dy, -R * 0.9, -R * 0.26 + dy); c.closePath(); };
    part(ctx, tl(0.0, 1), o, '#e8283a', '#9c1424', '#ffb0a0', 0.012, 0.006);
    part(ctx, tl(0.045, -1), o, '#e8283a', '#9c1424', '#ffb0a0', 0.012, 0.006);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
    const bx = R * 0.95 * Math.sin(window._YAW || 0);   // the front of the band follows the turned face
    const band = c => { c.moveTo(-R * 1.1, -R * 0.62); c.quadraticCurveTo(bx, -R * 0.8, R * 1.1, -R * 0.6); c.lineTo(R * 1.1, -R * 0.36); c.quadraticCurveTo(bx, -R * 0.56, -R * 1.1, -R * 0.38); c.closePath(); };
    part(ctx, band, o, '#e8283a', '#9c1424', '#ffb0a0', 0.02, 0.007);
    ctx.restore();
    const knot = c => c.ellipse(-R * 0.95, -R * 0.4, 0.022, 0.026, 0.3, 0, 7);
    part(ctx, knot, o, '#d01f30', '#9c1424', '#ffb0a0', 0.01, 0.005);
  }
}

// ---------- review sheets ----------
function fxOnly(ctx, R, emo, t) {
  if (emo === 'calm') { for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(R * 0.95 + k * 0.022, -R * 0.95 - k * 0.004, 0.006, 0, 7); ctx.fillStyle = WH; ctx.fill(); } }
  if (emo === 'joy') {
    for (const [x, y, r] of [[-R * 1.15, -R * 0.7, 0.022], [R * 1.12, -R * 0.85, 0.028], [R * 1.25, -R * 0.35, 0.014]]) star4(ctx, x, y, r, '#ffd85a');
    wl(ctx, 0.004, '#ff8fb8'); for (const cx of [-0.07, 0.074]) for (let k = 0; k < 3; k++) line2(ctx, cx - 0.012 + k * 0.009, 0.026, cx - 0.018 + k * 0.009, 0.038);
  }
  if (emo === 'angry' && !window.NO_EMO_DECOR) {
    ctx.save(); ctx.translate(R * 0.62, -R * 0.62); wl(ctx, 0.0085, '#ff3b4d');
    for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0.006, 0.006); ctx.quadraticCurveTo(0.018, 0.004, 0.02, 0.018); ctx.stroke(); }
    ctx.restore();
    wl(ctx, 0.007, 'rgba(255,255,255,.75)'); for (const [x0, y0, x1, y1] of [[-R * 1.1, -R * 0.2, -R * 1.45, -R * 0.35], [-R * 1.08, R * 0.1, -R * 1.45, R * 0.12], [R * 1.1, R * 0.1, R * 1.45, R * 0.14]]) line2(ctx, x0, y0, x1, y1);
  }
  if (emo === 'shock') {
    wl(ctx, 0.006, '#ffffff'); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.2; line2(ctx, Math.cos(a) * R * 1.18, Math.sin(a) * R * 1.18, Math.cos(a) * R * 1.4, Math.sin(a) * R * 1.4); }
    ctx.beginPath(); ctx.moveTo(R * 0.8, -R * 0.55); ctx.quadraticCurveTo(R * 0.92, -R * 0.3, R * 0.8, -R * 0.24); ctx.quadraticCurveTo(R * 0.68, -R * 0.3, R * 0.8, -R * 0.55); ctx.fillStyle = '#7fd0ff'; ctx.fill(); wl(ctx, 0.004, '#1b3b66'); ctx.stroke();
  }
  if (emo === 'sad') {
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 0.985, 0, 7); ctx.clip(); wl(ctx, 0.005, 'rgba(120,150,255,.7)');
    for (let k = 0; k < 9; k++) { const x = -R * 0.6 + k * R * 0.15; line2(ctx, x, -R, x, -R * (0.55 + (k % 3) * 0.07)); } ctx.restore();
  }
  if (emo === 'smug') { star4(ctx, R * 0.42, -R * 0.55, 0.03, '#ffffff'); star4(ctx, R * 1.1, -R * 0.2, 0.014, '#ffd85a'); }
}

// shared emotion geometry (per eye side s: -1 left, +1 right; "inner" is toward the nose)
const EMO_G = {
  calm:  { lid: [-0.7, -0.7], open: 1, pupil: 1, look: [0, 0], brow: { y: -0.05, inner: 0, outer: 0, arch: 0.004 }, mouth: 'line' },
  joy:   { happy: true, brow: { y: -0.058, inner: -0.004, outer: -0.002, arch: 0.008 }, mouth: 'grin' },
  angry: { lid: [0.05, -0.85], open: 1, pupil: 0.85, look: [0, 0.1], brow: { y: -0.038, inner: 0.018, outer: -0.012, arch: -0.002 }, mouth: 'zigzag' },
  shock: { open: 1.22, pupil: 0.5, look: [0, 0], brow: { y: -0.07, inner: -0.008, outer: -0.004, arch: 0.012 }, mouth: 'o' },
  sad:   { lid: [-0.95, -0.15], open: 1.05, pupil: 1.1, look: [0, 0.35], brow: { y: -0.052, inner: -0.02, outer: 0.008, arch: 0.004 }, mouth: 'wobble', tears: true },
  smug:  { lid: [-0.1, -0.1], open: 1, pupil: 0.95, look: [0.55, 0.1], brow: { y: -0.048, inner: 0.004, outer: 0.0, arch: 0.003, raiseR: 0.016 }, mouth: 'smirk' },
};

// tapered brush stroke along a quadratic curve
function brush(ctx, x0, y0, cx, cy, x1, y1, w0, w1, col = WH) {
  const N = 14, L = [], Rr = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, a = 1 - u;
    const x = a * a * x0 + 2 * a * u * cx + u * u * x1, y = a * a * y0 + 2 * a * u * cy + u * u * y1;
    const dx = 2 * a * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * a * (cy - y0) + 2 * u * (y1 - cy), d = Math.hypot(dx, dy) || 1;
    const w = lerp(w0, w1, u) / 2 * Math.sin(Math.PI * (0.12 + 0.88 * u)) ** 0.25;
    L.push([x - dy / d * w, y + dx / d * w]); Rr.push([x + dy / d * w, y - dx / d * w]);
  }
  ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (const q of L) ctx.lineTo(q[0], q[1]); for (let i = Rr.length - 1; i >= 0; i--) ctx.lineTo(Rr[i][0], Rr[i][1]); ctx.closePath();
  ctx.fillStyle = col; ctx.fill();
}

// eye shapes: path builders (ex, ey = centre; rx, ry; s = side)
const EYE_SHAPES = {
  oval: (c, ex, ey, rx, ry) => c.ellipse(ex, ey, rx, ry, 0, 0, 7),
  almond: (c, ex, ey, rx, ry, s) => {
    c.moveTo(ex - s * rx * 1.0, ey + ry * 0.25);
    c.bezierCurveTo(ex - s * rx * 0.7, ey - ry * 1.15, ex + s * rx * 0.6, ey - ry * 1.25, ex + s * rx * 1.25, ey - ry * 0.55);
    c.bezierCurveTo(ex + s * rx * 0.9, ey + ry * 0.9, ex - s * rx * 0.4, ey + ry * 1.05, ex - s * rx * 1.0, ey + ry * 0.25);
    c.closePath();
  },
  rubber: (c, ex, ey, rx, ry) => c.ellipse(ex, ey, rx * 0.78, ry * 1.3, 0, 0, 7),
  sharp: (c, ex, ey, rx, ry, s) => {
    c.moveTo(ex - s * rx * 1.05, ey + ry * 0.1); c.lineTo(ex - s * rx * 0.4, ey - ry * 0.95); c.lineTo(ex + s * rx * 0.75, ey - ry * 1.0);
    c.lineTo(ex + s * rx * 1.25, ey - ry * 0.35); c.lineTo(ex + s * rx * 0.6, ey + ry * 0.9); c.lineTo(ex - s * rx * 0.5, ey + ry * 0.85); c.closePath();
  },
};
const PUPILS = {
  dot: (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = C.pupil; c.fill(); c.beginPath(); c.arc(x - r * 0.35, y - r * 0.4, r * 0.38, 0, 7); c.fillStyle = '#fff'; c.fill(); },
  slit: (c, x, y, r) => {
    c.beginPath(); c.ellipse(x, y, r * 0.8, r * 1.25, 0, 0, 7); const gi = c.createLinearGradient(0, y - r, 0, y + r); gi.addColorStop(0, '#1a0c33'); gi.addColorStop(1, '#7a4dff'); c.fillStyle = gi; c.fill();
    c.beginPath(); c.ellipse(x, y, r * 0.3, r * 0.8, 0, 0, 7); c.fillStyle = '#07030d'; c.fill();
    c.beginPath(); c.arc(x - r * 0.3, y - r * 0.55, r * 0.3, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(x + r * 0.35, y + r * 0.5, r * 0.14, 0, 7); c.fill();
  },
  pie: (c, x, y, r) => { c.beginPath(); c.ellipse(x, y, r * 0.75, r * 1.2, 0, 0, 7); c.fillStyle = C.pupil; c.fill(); c.beginPath(); c.moveTo(x + r * 0.05, y - r * 0.15); c.lineTo(x + r * 0.2, y - r * 1.3); c.lineTo(x + r * 0.9, y - r * 0.9); c.closePath(); c.fillStyle = '#fff'; c.fill(); },
  diamond: (c, x, y, r) => { c.beginPath(); c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 0.8, y); c.lineTo(x, y + r * 1.2); c.lineTo(x - r * 0.8, y); c.closePath(); c.fillStyle = C.pupil; c.fill(); c.beginPath(); c.rect(x - r * 0.45, y - r * 0.6, r * 0.3, r * 0.3); c.fillStyle = '#fff'; c.fill(); },
};

// generic eye: sclera shape, pupil, eyelid cut (skin colour) + bold white lid line
function eyeV2(ctx, ex, ey, s, G, st) {
  if (G.shut) {   // eyes shut: a heavy lid curve with a lash tick (eyelids glow faintly under hard top light)
    const rx = st.rx * 1.15, ry = st.ry, k = G.shut;
    if (G.lidGlow) { ctx.beginPath(); ctx.ellipse(ex, ey - ry * 0.05, rx * 1.0, ry * 0.32, 0, 0, 7); ctx.fillStyle = `rgba(255,170,190,${0.1 * G.lidGlow})`; ctx.fill(); }
    brush(ctx, ex - s * rx * 1.1, ey + ry * 0.05, ex, ey + ry * (0.55 + 0.25 * k), ex + s * rx * 1.15, ey - ry * 0.05, st.lidW * 1.5, st.lidW * 1.2);
    wl(ctx, st.lidW * 0.6); line2(ctx, ex + s * rx * 1.05, ey - ry * 0.0, ex + s * rx * 1.45, ey - ry * 0.25);
    if (G.seam) { wl(ctx, 0.0022, 'rgba(255,215,225,.75)'); ctx.beginPath(); ctx.moveTo(ex - s * rx * 0.9, ey + ry * 0.45); ctx.quadraticCurveTo(ex, ey + ry * 1.0, ex + s * rx * 0.9, ey + ry * 0.35); ctx.stroke(); }
    return;
  }
  const rx = st.rx, ry = st.ry * (G.open || 1);
  const shape = c => EYE_SHAPES[st.shape](c, ex, ey, rx, ry, s);
  if (G.happy) { // closed happy eye: thick arc / chevron in the style's stroke
    if (st.shape === 'sharp') brush(ctx, ex - rx, ey + ry * 0.3, ex, ey - ry * 1.4, ex + rx, ey + ry * 0.3, st.lidW * 1.4, st.lidW * 1.4);
    else brush(ctx, ex - s * rx * 1.05, ey + ry * 0.35, ex, ey - ry * 1.1, ex + s * rx * 1.1, ey + ry * 0.2, st.lidW * 1.6, st.lidW * 0.9);
    return;
  }
  ctx.save(); ctx.beginPath(); shape(ctx); ctx.fillStyle = WH; ctx.fill(); ctx.clip();
  const pr = st.pr * (G.pupil || 1);
  const gz = window._GAZE, lkx = clamp((G.look?.[0] || 0) + (gz ? gz[0] : 0), -1.1, 1.1), lky = clamp((G.look?.[1] || 0) + (gz ? gz[1] : 0), -1, 1);
  PUPILS[st.pupil](ctx, ex + lkx * rx * 0.5 + s * -rx * 0.08, ey + lky * ry * 0.4 + ry * 0.08, pr);
  let lidPts = null;
  if (G.lid) {
    const yi = ey + G.lid[0] * ry, yo = ey + G.lid[1] * ry; const xi = ex - s * rx * 1.4, xo = ex + s * rx * 1.4;
    ctx.beginPath(); ctx.moveTo(xi, yi); ctx.lineTo(xo, yo); ctx.lineTo(xo, ey - ry * 2); ctx.lineTo(xi, ey - ry * 2); ctx.closePath(); ctx.fillStyle = C.skin; ctx.fill();
    lidPts = [xi, yi, xo, yo];
  }
  ctx.restore();
  // upper lid line (gives the eye its weight)
  if (lidPts && G.lid[0] > -0.95 + 0.001) {
    const [xi, yi, xo, yo] = lidPts, k = 0.72;
    brush(ctx, lerp(ex, xi, k), lerp((yi + yo) / 2, yi, k), ex, (yi + yo) / 2 - 0.002, lerp(ex, xo, k + 0.1), lerp((yi + yo) / 2, yo, k + 0.1), st.lidW, st.lidW * 1.3);
  } else if (st.lidAlways) {
    brush(ctx, ex - s * rx * 0.9, ey - ry * 0.75, ex, ey - ry * 1.18, ex + s * rx * 1.15, ey - ry * 0.85, st.lidW * 0.7, st.lidW * 1.3);
  }
  if (G.tears) { ctx.beginPath(); ctx.moveTo(ex - s * rx * 0.2, ey + ry * 0.9); ctx.quadraticCurveTo(ex - s * rx * 0.5, ey + ry * 2.6, ex - s * rx * 0.1, ey + ry * 4.4); ctx.lineWidth = 0.011; ctx.strokeStyle = 'rgba(140,210,255,.92)'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function browV2(ctx, ex, s, G, st) {
  const b = G.brow, raise = s > 0 ? (b.raiseR || 0) : 0;
  const y = EY + b.y - raise, xi = ex - s * 0.024, xo = ex + s * 0.026;
  const yi = y + b.inner, yo = y + b.outer;
  if (st.brow === 'brush') brush(ctx, xi, yi, ex, y - b.arch - 0.004, xo, yo, 0.016, 0.004);
  else if (st.brow === 'wedge') { ctx.beginPath(); ctx.moveTo(xi, yi - 0.009); ctx.quadraticCurveTo(ex, y - b.arch - 0.012, xo, yo - 0.002); ctx.lineTo(xi + s * 0.004, yi + 0.006); ctx.closePath(); ctx.fillStyle = WH; ctx.fill(); }
  else if (st.brow === 'thin') { wl(ctx, 0.0055); ctx.beginPath(); ctx.moveTo(xi, yi); ctx.quadraticCurveTo(ex, y - b.arch * 2 - 0.006, xo, yo); ctx.stroke(); }
  else if (st.brow === 'bolt') { ctx.beginPath(); ctx.moveTo(xi, yi + 0.006); ctx.lineTo(xi, yi - 0.006); ctx.lineTo(lerp(xi, xo, 0.55), lerp(yi, yo, 0.55) - 0.01 - b.arch); ctx.lineTo(xo + s * 0.004, yo - 0.002); ctx.lineTo(lerp(xi, xo, 0.5), lerp(yi, yo, 0.5) + 0.0); ctx.closePath(); ctx.fillStyle = WH; ctx.fill(); }
}
function mouthV2(ctx, G, st) {
  const mx = 0.004, my = MY, W2 = st.mw, ang = st.brow === 'bolt';
  const fillOpen = (build, tongueY) => {
    ctx.beginPath(); build(ctx); ctx.fillStyle = '#3d0f1d'; ctx.fill(); wl(ctx, 0.0055); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.beginPath(); ctx.ellipse(mx, tongueY, W2 * 0.6, 0.016, 0, 0, 7); ctx.fillStyle = '#ff7896'; ctx.fill(); ctx.restore();
  };
  switch (G.mouth) {
    case 'line': brush(ctx, mx - W2 * 0.7, my, mx, my + 0.003, mx + W2 * 0.7, my - 0.002, 0.008, 0.006); break;
    case 'grin':
      if (ang) fillOpen(c => { c.moveTo(mx - W2, my - 0.008); c.lineTo(mx + W2, my - 0.008); c.lineTo(mx + W2 * 0.4, my + 0.036); c.lineTo(mx - W2 * 0.4, my + 0.036); c.closePath(); }, my + 0.036);
      else fillOpen(c => { c.moveTo(mx - W2, my - 0.008); c.quadraticCurveTo(mx, my - 0.0, mx + W2, my - 0.008); c.quadraticCurveTo(mx + W2 * 0.75, my + 0.044, mx, my + 0.044); c.quadraticCurveTo(mx - W2 * 0.75, my + 0.044, mx - W2, my - 0.008); c.closePath(); }, my + 0.044);
      ctx.beginPath(); ctx.rect(mx - W2 * 0.7, my - 0.006, W2 * 1.4, 0.008); ctx.fillStyle = WH; ctx.fill(); break;
    case 'teeth': {
      const b = c => { c.moveTo(mx - W2, my + 0.012); c.quadraticCurveTo(mx, my - 0.016, mx + W2, my + 0.012); c.lineTo(mx + W2 * 0.85, my + 0.026); c.quadraticCurveTo(mx, my + 0.004, mx - W2 * 0.85, my + 0.026); c.closePath(); };
      ctx.beginPath(); b(ctx); ctx.fillStyle = WH; ctx.fill(); ctx.save(); ctx.clip(); wl(ctx, 0.003, '#3d0f1d');
      for (let k = -3; k <= 3; k++) line2(ctx, mx + k * W2 * 0.26, my - 0.02, mx + k * W2 * 0.26, my + 0.03); line2(ctx, mx - W2, my + 0.012, mx + W2, my + 0.012); ctx.restore(); break;
    }
    case 'grim': brush(ctx, mx - W2 * 0.62, my + 0.006, mx, my - 0.001, mx + W2 * 0.62, my + 0.006, 0.0085, 0.0085); break;
    case 'zigzag': { wl(ctx, 0.0075); ctx.beginPath(); const n = 6; for (let k = 0; k <= n; k++) { const x = mx - W2 * 0.8 + k * W2 * 1.6 / n, y = my + 0.004 + (k % 2 ? -0.009 : 0.007); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); break; }
    case 'scream': fillOpen(c => { c.moveTo(mx - W2 * 0.8, my - 0.01); c.quadraticCurveTo(mx, my - 0.02, mx + W2 * 0.8, my - 0.01); c.quadraticCurveTo(mx + W2 * 0.7, my + 0.06, mx, my + 0.064); c.quadraticCurveTo(mx - W2 * 0.7, my + 0.06, mx - W2 * 0.8, my - 0.01); c.closePath(); }, my + 0.06); break;
    case 'o': fillOpen(c => c.ellipse(mx, my + 0.01, W2 * 0.45, 0.026, 0, 0, 7), my + 0.03); break;
    case 'wobble': { wl(ctx, 0.0065); ctx.beginPath(); ctx.moveTo(mx - W2 * 0.75, my + 0.01); for (let k = 1; k <= 6; k++) ctx.quadraticCurveTo(mx - W2 * 0.75 + (k - 0.5) * W2 * 0.25, my + (k % 2 ? -0.006 : 0.006) - Math.sin(k / 6 * Math.PI) * 0.006, mx - W2 * 0.75 + k * W2 * 0.25, my + 0.002 - Math.sin(k / 6 * Math.PI) * 0.008); ctx.stroke(); break; }
    case 'smirkBig': {   // a wide lopsided grin: flat on one side, the far corner hooked up, a dimple tick beside it
      brush(ctx, mx - W2 * 0.85, my + 0.006, mx + W2 * 0.15, my + 0.02, mx + W2 * 1.0, my - 0.02, 0.006, 0.011);
      wl(ctx, 0.005); ctx.beginPath(); ctx.moveTo(mx + W2 * 1.08, my - 0.03); ctx.quadraticCurveTo(mx + W2 * 1.2, my - 0.016, mx + W2 * 1.12, my - 0.002); ctx.stroke(); break; }
    case 'smirk':
      brush(ctx, mx - W2 * 0.7, my + 0.004, mx + W2 * 0.1, my + 0.012, mx + W2 * 0.85, my - 0.012, 0.005, 0.009);
      ctx.beginPath(); ctx.moveTo(mx + W2 * 0.3, my + 0.006); ctx.lineTo(mx + W2 * 0.42, my + 0.022); ctx.lineTo(mx + W2 * 0.52, my + 0.002); ctx.closePath(); ctx.fillStyle = WH; ctx.fill(); break;
  }
}
const FEATURE_SETS = [
  ['Кисть', { shape: 'oval', pupil: 'dot', rx: 0.02, ry: 0.026, pr: 0.011, lidW: 0.007, brow: 'brush', mw: 0.026, lidAlways: true }],
  ['Капля', { shape: 'almond', pupil: 'slit', rx: 0.021, ry: 0.025, pr: 0.013, lidW: 0.007, brow: 'wedge', mw: 0.026, lidAlways: true }],
  ['Резина', { shape: 'rubber', pupil: 'pie', rx: 0.022, ry: 0.026, pr: 0.012, lidW: 0.006, brow: 'thin', mw: 0.03 }],
  ['Острый', { shape: 'sharp', pupil: 'diamond', rx: 0.021, ry: 0.024, pr: 0.01, lidW: 0.008, brow: 'bolt', mw: 0.028, lidAlways: true }],
];
function makeFaceV2(st) {
  return (ctx, R, emo, t) => {
    const G = EMO_G[emo];
    EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, st); eyeV2(ctx, ex, EY, s, G, st); });
    mouthV2(ctx, G, st);
    fxOnly(ctx, R, emo, t);
  };
}
function sheetFacesV2() {
  sheetBG('Манга-эффекты: новые черты лица');
  const rows = [['Сейчас', faceFX], ...FEATURE_SETS.map(([n, st]) => [n, makeFaceV2(st)])];
  g.font = 'bold 26px -apple-system, "Helvetica Neue", sans-serif';
  EMOS.forEach((e, j) => { g.fillStyle = '#2b2233'; g.textAlign = 'center'; g.fillText(EMO_RU[e], 420 + j * 250, 115); });
  rows.forEach(([name, fn], i) => {
    const y = 215 + i * 178;
    g.fillStyle = i ? '#2b2233' : '#8a7a90'; g.textAlign = 'right'; g.font = 'bold 30px -apple-system, "Helvetica Neue", sans-serif'; g.fillText(name, 250, y + 10);
    EMOS.forEach((e, j) => headOnly(g, 420 + j * 250, y, 520, fn, e, 1.0));
  });
  g.textAlign = 'center';
}

// ---------- soft-boy round glasses ----------
const GLASSES = {
  gold:   { r: 0.036, frame: '#e2bf72', dark: '#7a5a22', w: 0.0042, tint: 'rgba(255,240,220,.06)', name: 'тонкое золото' },
  clear:  { r: 0.04, frame: 'rgba(238,214,206,.92)', dark: 'rgba(120,90,90,.6)', w: 0.0085, tint: 'rgba(255,225,235,.08)', name: 'прозрачная оправа' },
  silver: { r: 0.035, frame: '#d8dde6', dark: '#5d6470', w: 0.0038, tint: 'rgba(220,235,255,.06)', name: 'тонкое серебро', pads: true },
};
function glasses(ctx, R, kind, t) {
  const G = GLASSES[kind]; if (!G) return;
  const cy = EY + 0.004, L = [EX[0] - 0.003, cy], Rl = [EX[1] + 0.003, cy];
  // temples run back to the head edge (sun side visible)
  wl(ctx, G.w * 1.6, C.line); line2(ctx, Rl[0] + G.r, cy - 0.006, R * 0.97, cy - 0.016);
  wl(ctx, G.w, G.frame); line2(ctx, Rl[0] + G.r, cy - 0.006, R * 0.97, cy - 0.016);
  for (const [x, y] of [L, Rl]) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, G.r, 0, 7); ctx.fillStyle = G.tint; ctx.fill(); ctx.clip();
    // soft glare streaks
    ctx.globalAlpha = 0.28 + 0.06 * Math.sin(t * 1.5);
    ctx.beginPath(); ctx.moveTo(x - G.r, y + G.r * 0.1); ctx.lineTo(x - G.r * 0.1, y - G.r); ctx.lineTo(x + G.r * 0.25, y - G.r); ctx.lineTo(x - G.r * 0.65, y + G.r * 0.45); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.globalAlpha = 0.16; ctx.beginPath(); ctx.moveTo(x - G.r * 0.3, y + G.r); ctx.lineTo(x + G.r * 0.45, y - G.r * 0.2); ctx.lineTo(x + G.r * 0.6, y - G.r * 0.05); ctx.lineTo(x - G.r * 0.05, y + G.r); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, G.r, 0, 7); wl(ctx, G.w * 1.7, C.line); ctx.stroke(); wl(ctx, G.w, G.frame); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, G.r, -2.4, -1.2); wl(ctx, G.w * 0.5, 'rgba(255,255,255,.8)'); ctx.stroke();
  }
  // bridge: thin keyhole arch
  ctx.beginPath(); ctx.moveTo(L[0] + G.r * 0.97, cy - 0.008); ctx.quadraticCurveTo((L[0] + Rl[0]) / 2, cy - 0.022, Rl[0] - G.r * 0.97, cy - 0.008);
  wl(ctx, G.w * 1.7, C.line); ctx.stroke(); wl(ctx, G.w, G.frame); ctx.stroke();
  if (G.pads) for (const x of [L[0] + G.r * 0.8, Rl[0] - G.r * 0.8]) { ctx.beginPath(); ctx.ellipse(x, cy + 0.016, 0.0035, 0.006, 0, 0, 7); ctx.fillStyle = 'rgba(230,240,255,.7)'; ctx.fill(); }
}
function sheetGlasses() {
  sheetBG('Очки soft boy: 3 варианта');
  const kinds = ['gold', 'clear', 'silver'], emos = ['calm', 'joy', 'smug', 'shock'];
  const st = FEATURE_SETS[0][1], fn = makeFaceV2(st);
  kinds.forEach((k, i) => {
    const y = 250 + i * 300;
    g.fillStyle = '#2b2233'; g.textAlign = 'right'; g.font = 'bold 30px -apple-system, "Helvetica Neue", sans-serif'; g.fillText(GLASSES[k].name, 330, y + 10);
    emos.forEach((e, j) => headOnly(g, 490 + j * 265, y, 640, (c, R, em, t) => { fn(c, R, em, t); glasses(c, R, k, t); }, e, 1.0));
  });
  // full body with gold glasses
  const FY = 1000, S = 760;
  g.beginPath(); g.ellipse(1640, FY, 140, 18, 0, 0, 7); g.fillStyle = 'rgba(70,50,90,.18)'; g.fill();
  hero(g, 1640, FY, S, standPose({ faceFn: fn, emo: 'calm', glasses: 'gold', noContact: true }), 1.0);
  g.textAlign = 'center';
}

// ---------- chosen face: "Rubber" with a wide mouth + talk shapes ----------
const RUBBER = Object.assign({}, FEATURE_SETS[2][1], { mw: 0.046 });
const faceRubber = makeFaceV2(RUBBER);
// talk visemes, sized to read at any distance
function mouthTalk(ctx, v, st) {
  const mx = 0.004, my = MY, W2 = st.mw;
  const open = (build, tongueY) => {
    ctx.beginPath(); build(ctx); ctx.fillStyle = '#3d0f1d'; ctx.fill(); wl(ctx, 0.0055); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.beginPath(); ctx.ellipse(mx, tongueY, W2 * 0.55, 0.014, 0, 0, 7); ctx.fillStyle = '#ff7896'; ctx.fill();
    ctx.beginPath(); ctx.rect(mx - W2, my - 0.03, W2 * 2, 0.022); ctx.fillStyle = WH; ctx.fill(); ctx.restore();
  };
  if (v === 'A') open(c => { c.moveTo(mx - W2 * 0.8, my - 0.006); c.quadraticCurveTo(mx, my - 0.012, mx + W2 * 0.8, my - 0.006); c.quadraticCurveTo(mx + W2 * 0.6, my + 0.04, mx, my + 0.04); c.quadraticCurveTo(mx - W2 * 0.6, my + 0.04, mx - W2 * 0.8, my - 0.006); c.closePath(); }, my + 0.04);
  if (v === 'E') open(c => { c.moveTo(mx - W2, my - 0.002); c.quadraticCurveTo(mx, my - 0.01, mx + W2, my - 0.002); c.quadraticCurveTo(mx, my + 0.024, mx - W2, my - 0.002); c.closePath(); }, my + 0.024);
  if (v === 'O') open(c => c.ellipse(mx, my + 0.008, W2 * 0.42, 0.022, 0, 0, 7), my + 0.028);
  if (v === 'U') open(c => c.ellipse(mx, my + 0.006, W2 * 0.24, 0.013, 0, 0, 7), my + 0.02);
  if (v === 'M') { brush(ctx, mx - W2 * 0.75, my + 0.002, mx, my - 0.002, mx + W2 * 0.75, my + 0.002, 0.009, 0.009); wl(ctx, 0.004); line2(ctx, mx - W2 * 0.85, my - 0.004, mx - W2 * 0.75, my + 0.004); line2(ctx, mx + W2 * 0.85, my - 0.004, mx + W2 * 0.75, my + 0.004); }
  if (v === 'smile') open(c => { c.moveTo(mx - W2, my - 0.01); c.quadraticCurveTo(mx, my, mx + W2, my - 0.01); c.quadraticCurveTo(mx + W2 * 0.7, my + 0.034, mx, my + 0.034); c.quadraticCurveTo(mx - W2 * 0.7, my + 0.034, mx - W2, my - 0.01); c.closePath(); }, my + 0.034);
}
function faceRubberTalk(v) {
  return (ctx, R, emo, t) => {
    const G = EMO_G.calm;
    EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, Object.assign({}, G, { brow: { y: -0.054, inner: -0.002, outer: 0, arch: 0.006 } }), RUBBER); eyeV2(ctx, ex, EY, s, Object.assign({}, G, { lid: [-0.85, -0.85] }), RUBBER); });
    mouthTalk(ctx, v, RUBBER);
  };
}
function heartPath(c, x, y, r) { c.moveTo(x, y + r * 0.9); c.bezierCurveTo(x - r * 1.4, y - r * 0.1, x - r * 0.6, y - r * 1.2, x, y - r * 0.35); c.bezierCurveTo(x + r * 0.6, y - r * 1.2, x + r * 1.4, y - r * 0.1, x, y + r * 0.9); c.closePath(); }
const PRINTS = {
  stars: (c, w, h) => { for (const [x, y, r] of [[-0.3, -0.2, 0.2], [0.05, 0.25, 0.15], [0.32, -0.15, 0.22], [-0.05, -0.3, 0.1]]) star4(c, x * w, y * h * 2, r * h * 1.6, '#ffd84a'); },
  hearts: (c, w, h) => { for (const [x, y, r] of [[-0.32, 0.05, 0.22], [0.0, -0.18, 0.16], [0.3, 0.12, 0.2]]) { c.beginPath(); heartPath(c, x * w, y * h * 2, r * h * 1.4); c.fillStyle = '#ff3d6e'; c.fill(); } },
  bolt: (c, w, h) => { c.beginPath(); c.moveTo(-0.05 * w, -0.4 * h); c.lineTo(0.12 * w, -0.4 * h); c.lineTo(0.02 * w, -0.02 * h); c.lineTo(0.16 * w, -0.02 * h); c.lineTo(-0.1 * w, 0.45 * h); c.lineTo(-0.02 * w, 0.06 * h); c.lineTo(-0.16 * w, 0.06 * h); c.closePath(); c.fillStyle = '#ffd84a'; c.fill(); },
  skull: (c, w, h) => { const r = h * 0.3; c.beginPath(); c.arc(0, -r * 0.2, r, 0, 7); c.rect(-r * 0.55, r * 0.4, r * 1.1, r * 0.55); c.fillStyle = '#f4f0ff'; c.fill(); c.fillStyle = '#3a1e6a'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * r * 0.4, -r * 0.2, r * 0.26, 0, 7); c.fill(); } c.fillRect(-r * 0.06, r * 0.5, r * 0.12, r * 0.45); for (const s of [-1, 1]) { c.save(); c.rotate(s * 0.7); c.beginPath(); c.roundRect(-w * 0.42, -h * 0.07, w * 0.84, h * 0.14, h * 0.07); c.fillStyle = 'rgba(244,240,255,.45)'; c.fill(); c.restore(); } },
  paw: (c, w, h) => { c.fillStyle = '#ff8fb0'; c.beginPath(); c.ellipse(0, h * 0.12, h * 0.2, h * 0.16, 0, 0, 7); c.fill(); for (const [x, y] of [[-0.22, -0.12], [-0.08, -0.26], [0.08, -0.26], [0.22, -0.12]]) { c.beginPath(); c.arc(x * h * 1.3, y * h * 1.1, h * 0.08, 0, 7); c.fill(); } },
  smiley: (c, w, h) => { for (const x of [-0.28, 0.28]) { const r = h * 0.26, X = x * w; c.beginPath(); c.arc(X, 0, r, 0, 7); c.fillStyle = '#ffd84a'; c.fill(); c.fillStyle = '#2a1a08'; for (const s of [-1, 1]) { c.beginPath(); c.arc(X + s * r * 0.35, -r * 0.2, r * 0.13, 0, 7); c.fill(); } c.beginPath(); c.arc(X, r * 0.05, r * 0.5, 0.3, 2.8); c.lineWidth = r * 0.16; c.strokeStyle = '#2a1a08'; c.stroke(); } },
};
function plaster(ctx, x, y, w, h, ang, base, padCol, print, o) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const body = c => c.roundRect(-w / 2, -h / 2, w, h, h / 2);
  ctx.beginPath(); body(ctx); ctx.fillStyle = base; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.beginPath(); ctx.rect(-w * 0.17, -h, w * 0.34, h * 2); ctx.fillStyle = padCol; ctx.fill();
  PRINTS[print](ctx, w, h);
  ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h * 0.22); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
  ctx.beginPath(); ctx.rect(-w / 2, h * 0.28, w, h * 0.22); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,.18)'; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(s * w * (0.3 + i * 0.09), (j - 0.5) * h * 0.4, h * 0.045, 0, 7); ctx.fill(); }
  ctx.beginPath(); body(ctx); wl(ctx, o * 0.75, C.line); ctx.stroke();
  ctx.restore();
}
// placements in head-local units (R = 0.135); faces right, so x>0 is the visible cheek
const PLASTERS = {
  cheekStars:  { name: 'щека, звёзды', at: () => [0.093, 0.036, 0.082, 0.032, -1.0], base: '#ffb3c7', pad: '#ffd6e2', print: 'stars' },
  noseHearts:  { name: 'переносица, сердечки', at: () => [0.002, 0.035, 0.078, 0.024, 0.04], base: '#fff1f4', pad: '#ffe1e8', print: 'hearts' },
  browBolt:    { name: 'над бровью, молния', at: () => [EX[0] - 0.012, -0.092, 0.074, 0.03, -0.35], base: '#1d1a26', pad: '#2c2838', print: 'bolt' },
  cheekSkull:  { name: 'скула, черепок', at: () => [-0.09, 0.034, 0.078, 0.032, 1.0], base: '#7a4dff', pad: '#9670ff', print: 'skull' },
  chinPaw:     { name: 'подбородок, лапка', at: () => [0.03, 0.112, 0.066, 0.024, -0.12], base: '#ffffff', pad: '#f0ecf4', print: 'paw' },
  crossSmiley: { name: 'крест, смайлики', at: () => [0.094, 0.04, 0.07, 0.026, 0.75], base: '#f2c58f', pad: '#e3ad72', print: 'smiley', cross: true },
};
function facePlaster(ctx, R, kind, o) {
  const P0 = PLASTERS[kind]; if (!P0) return;
  const [x, y, w, h, a] = P0.at();
  plaster(ctx, x, y, w, h, a, P0.base, P0.pad, P0.print, o);
  if (P0.cross) plaster(ctx, x, y, w, h, a - 1.5, P0.base, P0.pad, P0.print, o);
}
function sheetPlasters() {
  sheetBG('Пластырь на лице с принтом');
  const keys = Object.keys(PLASTERS), emos = ['smug', 'calm', 'angry', 'smug', 'joy', 'calm'];
  keys.forEach((k, i) => {
    const cx = 330 + (i % 3) * 470, cy = 300 + Math.floor(i / 3) * 420;
    headOnly(g, cx, cy, 1050, (c, R, em, t) => { faceRubber(c, R, em, t); facePlaster(c, R, k, 0.0105); }, emos[i], 1.0);
    g.fillStyle = '#2b2233'; g.textAlign = 'center'; g.font = 'bold 28px -apple-system, "Helvetica Neue", sans-serif'; g.fillText(PLASTERS[k].name, cx, cy + 205);
  });
  const FY = 1010, S = 860;
  g.beginPath(); g.ellipse(1690, FY, 130, 18, 0, 0, 7); g.fillStyle = 'rgba(70,50,90,.18)'; g.fill();
  hero(g, 1690, FY, S, standPose({ faceFn: faceRubber, emo: 'smug', plaster: 'cheekStars', noContact: true }), 1.0);
  g.textAlign = 'center';
}


// ---------- FINAL LOOK: Rubber face + star plaster on the cheek ----------
const LOOK = { faceFn: faceRubber, plaster: 'cheekStars' };
