// =================== c10 stage: the night before surgery, the operation, three weeks in bandages, the first look ===================
window.NO_EMO_DECOR = true;
// faces for this chunk (eyes open for the first time in five years)
Object.assign(EMO_G, {
  dryOpen:   { lid: [-0.75, -0.75], open: 1.16, pupil: 0.62, look: [0.05, 0], brow: { y: -0.072, inner: -0.014, outer: 0.004, arch: 0.014 }, mouth: 'line' },
  wetOpen:   { lid: [-0.42, -0.42], open: 1.08, pupil: 0.7, look: [0.1, 0], brow: { y: -0.064, inner: -0.012, outer: 0.004, arch: 0.012 }, mouth: 'line', tears: true },
  squintHard:{ lid: [0.1, 0.1], open: 0.8, pupil: 0.9, look: [0.2, -0.1], brow: { y: -0.036, inner: 0.016, outer: -0.004, arch: -0.002 }, mouth: 'grim' },
  blinkHard: { shut: 1, brow: { y: -0.034, inner: 0.02, outer: -0.01, arch: -0.004 }, mouth: 'grim', tears: true },
  dazzle2:   { lid: [0.0, 0.0], open: 0.9, pupil: 0.4, look: [0, 0], brow: { y: -0.04, inner: 0.014, outer: -0.004, arch: 0.0 }, mouth: 'line' },
  calmLook:  { lid: [-0.55, -0.55], open: 1, pupil: 0.95, look: [0.3, 0.05], brow: { y: -0.054, inner: 0.0, outer: 0, arch: 0.006 }, mouth: 'line' },
  lowered:   { lid: [-0.05, -0.05], open: 0.95, pupil: 0.95, look: [0.1, 0.8], brow: { y: -0.05, inner: -0.012, outer: 0.006, arch: 0.004 }, mouth: 'line' },
  set:       { lid: [-0.3, -0.3], open: 1, pupil: 0.85, look: [0.4, 0], brow: { y: -0.04, inner: 0.014, outer: -0.006, arch: 0 }, mouth: 'grim' },
  docSmile:  { lid: [-0.6, -0.6], open: 1, pupil: 0.9, look: [0.5, 0.1], brow: { y: -0.064, inner: -0.006, outer: 0.004, arch: 0.012 }, mouth: 'smirk' },
});
// a talking face: eyes/brows from an emotion, mouth viseme from the voice loudness op 0..1
function talkFace(op, emo = 'calmLook') { const v = op < 0.12 ? null : op < 0.35 ? 'E' : op < 0.65 ? 'O' : 'A';
  return (ctx, R, e, t) => { const G = EMO_G[emo]; EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, G, RUBBER); }); if (v) mouthTalk(ctx, v, RUBBER); else mouthV2(ctx, G, RUBBER); }; }
const lipAt = (sid, who, tl) => ((LIPS[sid] || {})[who] || [])[Math.round(tl * 30)] || 0;
// ---- Kirito's white bandages (after surgery): gauze pads over both eyes, three turns of crepe round the head, tape.
// k 0..1 = how much is still wound (the doctor unwinds it: turns come off one by one, then the pads)
function bandageFx(k = 1, extra) { return (ctx, R, t, o) => {
  if (extra) extra(ctx, R, t, o); if (k <= 0) return;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const turn = (y0, h, a, sh) => { ctx.save(); ctx.translate(0, y0); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-R * 1.2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - R * 0.08, R * 1.2, -h / 2); ctx.lineTo(R * 1.2, h / 2); ctx.quadraticCurveTo(0, h / 2 - R * 0.06, -R * 1.2, h / 2); ctx.closePath();
    ctx.fillStyle = grad(ctx, 0, -h / 2, 0, h / 2, [[0, '#ffffff'], [0.6, sh], [1, '#c9c6cf']]); ctx.fill(); wl(ctx, o * 0.7, C.line); ctx.stroke();
    ctx.clip(); wl(ctx, R * 0.006, 'rgba(150,145,160,.55)'); for (let i = -12; i < 12; i++) { line2(ctx, i * R * 0.1, -h, i * R * 0.1 + R * 0.06, h); line2(ctx, i * R * 0.1, -h, i * R * 0.1 - R * 0.06, h); } ctx.restore(); };
  if (k > 0.02) { for (const ex of EX) { ctx.beginPath(); ctx.ellipse(ex * 1.0, EY + 0.004, R * 0.36, R * 0.32, 0, 0, 7); ctx.fillStyle = '#f4f2ee'; ctx.fill(); wl(ctx, o * 0.6, C.line); ctx.stroke(); } }   // gauze pads
  const turns = [[EY - R * 0.0, R * 0.46, -0.04], [EY - R * 0.26, R * 0.26, 0.16], [EY + R * 0.2, R * 0.24, -0.18]];
  turns.forEach((tt, i) => { if (k > [0.08, 0.4, 0.7][i]) turn(tt[0], tt[1], tt[2], '#e9e6ee'); });
  if (k > 0.25) { ctx.fillStyle = 'rgba(240,232,210,.95)'; ctx.save(); ctx.translate(R * 0.55, EY - R * 0.1); ctx.rotate(0.5); ctx.fillRect(-R * 0.12, -R * 0.05, R * 0.24, R * 0.1); ctx.restore(); }   // tape
  ctx.restore();
}; }
// the loose end of the crepe unwinding: a white strip from the head to the doctor's hand (world px)
function crepeStrip(ctx, a, b, sag, w, t) { ctx.save(); ctx.lineCap = 'round'; const m = P((a.x + b.x) / 2, (a.y + b.y) / 2 + sag);
  for (const [lw, c] of [[w + 6, C.line], [w, '#f2f0f4']]) { wl(ctx, lw, c); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(m.x + Math.sin(t * 4) * 8, m.y, b.x, b.y); ctx.stroke(); }
  wl(ctx, 1.5, 'rgba(150,145,160,.6)'); ctx.beginPath(); ctx.moveTo(a.x, a.y + 3); ctx.quadraticCurveTo(m.x, m.y + 3, b.x, b.y + 3); ctx.stroke(); ctx.restore(); }
// thin scar ticks on the shut lids (seen only in the ECU when the wrap comes off)
function lidScars(ctx, R) { wl(ctx, R * 0.012, 'rgba(255,200,190,.55)'); for (const ex of EX) for (const d of [-0.02, 0.012]) line2(ctx, ex + d, EY - R * 0.12, ex + d + 0.008, EY + R * 0.06); }
// ---- Kirito (18): standing / sitting keys. Sitting: hip on the seat, feet forward, knees bent (noBalance in QA: the seat holds him)
const KSIT = { hx: 0.0, hy: -0.27, lean: 0.06, fFx: 0.15, fBx: 0.22, hFx: 0.16, hFy: -0.3, hBx: 0.22, hBy: -0.31, tilt: 0.0, dy: 0 };
const KSTAND = { hx: 0.0, hy: -0.4, lean: 0.03, fFx: -0.09, fBx: 0.1, hFx: 0.08, hFy: -0.36, hBx: 0.14, hBy: -0.36, tilt: 0.0, dy: 0 };
function kir(q, o = {}) { return toPose(q, Object.assign({ faceFn: faceRubber, yaw: 0.25, emo: 'closed', plaster: 'cheekStars', noContact: true, armFOver: true, armBOver: true }, o)); }
// ---- the doctor: white coat (notch lapels, chest pocket with pens, ID badge), stethoscope round the neck, shirt and tie; grey hair, glasses
function docHead(ctx, R) {
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-R * 1.1, -R * 0.1); ctx.quadraticCurveTo(-R * 0.9, -R * 1.2, R * 0.2, -R * 1.08); ctx.quadraticCurveTo(R * 0.85, -R * 0.95, R * 1.0, -R * 0.5); ctx.quadraticCurveTo(R * 0.4, -R * 0.78, -R * 0.2, -R * 0.7); ctx.quadraticCurveTo(-R * 0.62, -R * 0.4, -R * 0.7, R * 0.1); ctx.closePath();
  ctx.fillStyle = grad(ctx, 0, -R, 0, 0, [[0, '#d4d0da'], [1, '#8e8a98']]); ctx.fill(); wl(ctx, R * 0.02, 'rgba(60,55,70,.6)'); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-R * 0.6 + i * R * 0.2, -R * 0.95); ctx.quadraticCurveTo(-R * 0.5 + i * R * 0.22, -R * 0.8, -R * 0.4 + i * R * 0.24, -R * 0.72); ctx.stroke(); }
  ctx.restore();
  glasses(ctx, R, 'silver', 0);
}
function docNeck(ctx, n, t, o) {   // shirt collar, blue tie, stethoscope tubing draped round the neck
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(n.x, n.y + 0.01); ctx.lineTo(n.x + s * 0.034, n.y + 0.004); ctx.lineTo(n.x + s * 0.022, n.y + 0.036); ctx.closePath(); ctx.fillStyle = '#e4ecf6'; ctx.fill(); wl(ctx, 0.003, C.line); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(n.x - 0.008, n.y + 0.016); ctx.lineTo(n.x + 0.008, n.y + 0.016); ctx.lineTo(n.x + 0.012, n.y + 0.11); ctx.lineTo(n.x, n.y + 0.124); ctx.lineTo(n.x - 0.012, n.y + 0.11); ctx.closePath(); ctx.fillStyle = '#2a4a8a'; ctx.fill(); wl(ctx, 0.003, C.line); ctx.stroke();
  ctx.lineCap = 'round'; wl(ctx, 0.013, C.line); ctx.beginPath(); ctx.moveTo(n.x - 0.05, n.y + 0.12); ctx.quadraticCurveTo(n.x - 0.07, n.y - 0.01, n.x, n.y - 0.004); ctx.quadraticCurveTo(n.x + 0.07, n.y - 0.01, n.x + 0.05, n.y + 0.1); ctx.stroke();
  wl(ctx, 0.008, '#2a2a30'); ctx.stroke(); ctx.beginPath(); ctx.arc(n.x + 0.05, n.y + 0.112, 0.014, 0, 7); ctx.fillStyle = '#c8ccd4'; ctx.fill(); wl(ctx, 0.003, C.line); ctx.stroke();
}
function docBody(ctx, n, h, o) {   // lapels, pocket with pens, badge, buttons, coat skirt below the hip
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(n.x + s * 0.02, n.y + 0.02); ctx.lineTo(n.x + s * 0.05, n.y + 0.06); ctx.lineTo(n.x + s * 0.03, n.y + 0.075); ctx.lineTo(n.x + s * 0.012, n.y + 0.15); ctx.closePath(); ctx.fillStyle = '#e4e7ec'; ctx.fill(); wl(ctx, 0.003, 'rgba(90,100,120,.7)'); ctx.stroke(); }
  ctx.fillStyle = 'rgba(200,205,215,.9)'; ctx.fillRect(n.x + 0.03, n.y + 0.09, 0.034, 0.03); wl(ctx, 0.002, 'rgba(90,100,120,.7)'); ctx.strokeRect(n.x + 0.03, n.y + 0.09, 0.034, 0.03);
  for (const [dx, c] of [[0.036, '#2a4a8a'], [0.046, '#c4202e'], [0.056, '#222']]) { ctx.fillStyle = c; ctx.fillRect(n.x + dx, n.y + 0.078, 0.005, 0.016); }
  ctx.fillStyle = '#f8f8f8'; ctx.fillRect(n.x - 0.064, n.y + 0.09, 0.028, 0.036); ctx.fillStyle = '#3a6ab0'; ctx.fillRect(n.x - 0.064, n.y + 0.09, 0.028, 0.008); wl(ctx, 0.002, C.line); ctx.strokeRect(n.x - 0.064, n.y + 0.09, 0.028, 0.036);
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(lerp(n.x, h.x, 0.4 + k * 0.25) + 0.004, lerp(n.y, h.y, 0.4 + k * 0.25), 0.005, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); wl(ctx, 0.0015, 'rgba(0,0,0,.4)'); ctx.stroke(); }
  // coat skirt: two panels hanging to the knee, over the legs
  ctx.beginPath(); ctx.moveTo(h.x - 0.075, h.y - 0.02); ctx.lineTo(h.x + 0.075, h.y - 0.02); ctx.lineTo(h.x + 0.095, h.y + 0.2); ctx.lineTo(h.x - 0.095, h.y + 0.2); ctx.closePath(); ctx.fillStyle = grad(ctx, h.x - 0.1, 0, h.x + 0.1, 0, [[0, '#c4c9d3'], [0.4, '#f1f2f4'], [1, '#d8dce4']]); ctx.fill(); wl(ctx, o, C.line); ctx.stroke();
  wl(ctx, 0.003, 'rgba(90,100,120,.6)'); line2(ctx, h.x + 0.004, h.y - 0.02, h.x + 0.006, h.y + 0.2); ctx.strokeRect(h.x + 0.03, h.y + 0.04, 0.05, 0.05);
}
const DOCQ = { hx: 0, hy: -0.445, lean: 0.04, fFx: -0.06, fBx: 0.07, hFx: 0.1, hFy: -0.42, hBx: 0.16, hBy: -0.42, tilt: 0.02 };
function docFig(x, y, s, q = {}, o = {}) { return { x, y, s, mir: !!o.mir, pal: DOC_PAL, pose: toPose(Object.assign({}, DOCQ, q), Object.assign({ faceFn: faceRubber, emo: 'calmLook', yaw: 0.2, noContact: true, noHood: true, noPocket: true, headFx: docHead, neckFx: docNeck, bodyFx: docBody, armFOver: true, armBOver: true }, o)) }; }
// ---- old boxers (the gym's four members): cable-knit / rib vest / nylon tracksuit / knit cardigan; bald or grey
const OLD_PAL = [
  { hood: '#8a7a5a', hoodSh: '#5e5238', hoodRim: '#ffd9a0', hoodRib: '#7a6a4a', hoodLine: 'rgba(40,30,10,.6)', hoodHi: 'rgba(255,240,200,.3)', hoodPocket: '#7a6a4a', hoodIn: '#3a3020', jean: '#3a3a44', jeanSh: '#26262e', jeanRim: '#a0a0b0' },
  { hood: '#e8e2d4', hoodSh: '#b8b0a0', hoodRim: '#ffffff', hoodRib: '#d8d0c0', hoodLine: 'rgba(80,70,50,.5)', hoodHi: 'rgba(255,255,255,.5)', hoodPocket: '#d8d0c0', hoodIn: '#8a8070', jean: '#2a3a5a', jeanSh: '#1a263e', jeanRim: '#8aa0c8' },
];
function oldHead(kind) { return (ctx, R) => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
  if (kind === 0) { ctx.beginPath(); ctx.moveTo(-R * 1.1, -R * 0.3); ctx.quadraticCurveTo(-R * 0.7, -R * 0.2, -R * 0.55, R * 0.3); ctx.lineTo(-R * 1.1, R * 0.4); ctx.closePath(); ctx.fillStyle = '#b8b4c0'; ctx.fill(); }
  else { ctx.fillStyle = '#d0ccd6'; ctx.beginPath(); ctx.ellipse(-R * 0.1, -R * 0.95, R * 0.95, R * 0.42, 0.1, 0, 7); ctx.fill(); }
  ctx.restore(); if (kind === 1) { const mo = c => { c.moveTo(-0.03, MY - 0.022); c.quadraticCurveTo(0.004, MY - 0.034, 0.04, MY - 0.022); c.quadraticCurveTo(0.05, MY - 0.002, 0.034, MY + 0.004); c.quadraticCurveTo(0.004, MY - 0.01, -0.026, MY + 0.004); c.closePath(); }; part(ctx, mo, 0.004, '#cfcad6', '#9a94a4', '#ffffff', 0.006, 0.003); } }; }
// skipping rope: hands circle beside the hips, feet hop on the turn. ph = rope phase 0..1 (rope under the feet at 0)
function skipQ(ph, base = 0) { const a = ph * Math.PI * 2, hop = Math.max(0, Math.cos(a)) ** 6 * 0.035;
  return { hx: 0.01, hy: -0.4 - hop * 0.6 + (1 - Math.max(0, Math.cos(a)) ** 2) * 0.012, lean: 0.04, fFx: -0.03, fBx: 0.05, fFy: -hop, fBy: -hop, hFx: -0.13 + Math.cos(a) * 0.015, hFy: -0.47 - Math.sin(a) * 0.015, hBx: 0.19 - Math.cos(a) * 0.015, hBy: -0.47 + Math.sin(a) * 0.015, tilt: 0.02, dy: 0 }; }
function skipRope(ctx, F, ph, col = '#c42020') {   // the rope arc from hand to hand through the turn (world px)
  const hF = figWorld(F, realHand(F.pose, 'handF')), hB = figWorld(F, realHand(F.pose, 'handB')), a = ph * Math.PI * 2;
  const low = F.y + 6, high = F.y - F.s * 1.08, y = lerp(high, low, (1 + Math.cos(a)) / 2), front = Math.sin(a) < 0;
  const mx = (hF.x + hB.x) / 2, my = (hF.y + hB.y) / 2, apex = P(mx + Math.sin(a) * F.s * 0.04, y), c = P(2 * apex.x - mx, 2 * apex.y - my), sp = F.s * 0.42; ctx.lineCap = 'round';
  for (const [w, cc] of [[F.s * 0.013, '#111'], [F.s * 0.006, col]]) { wl(ctx, w, cc); ctx.beginPath(); ctx.moveTo(hF.x, hF.y); ctx.bezierCurveTo(hF.x - F.s * 0.22, c.y, hB.x + F.s * 0.22, c.y, hB.x, hB.y); ctx.stroke(); }
  return front;
}
// ---- the black wrap as a loose strip in hands (world/screen px): from a to b with a sag, frayed ends
function wrapStrip(ctx, pts, w, t) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < pts.length - 1; i++) { const m = lerpP(pts[i], pts[i + 1], 0.5); ctx.quadraticCurveTo(pts[i].x, pts[i].y + Math.sin(t * 3 + i) * w * 0.15, m.x, m.y); } ctx.lineTo(pts.at(-1).x, pts.at(-1).y); };
  wl(ctx, w + 6, '#050407'); path(); ctx.stroke(); wl(ctx, w, '#1d1a24'); path(); ctx.stroke(); wl(ctx, w * 0.18, 'rgba(255,170,120,.35)'); ctx.save(); ctx.translate(0, -w * 0.25); path(); ctx.stroke(); ctx.restore();
  wl(ctx, Math.max(1, w * 0.08), 'rgba(140,120,160,.4)'); ctx.save(); ctx.translate(0, w * 0.2); path(); ctx.stroke(); ctx.restore();
  ctx.restore(); }
