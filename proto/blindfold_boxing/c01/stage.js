// =================== c01 stage: the frozen moment in the title fight (round 3) ===================
window.NO_EMO_DECOR = true;   // style: anger = clean zigzag mouth, no steam dashes
// Kirito (18, hoodie, white gloves, eyes shut) faces +x at KX; Dex (black hoodie, red band, red gloves) faces -x at DX0.
// Phase k: 0 = Dex's right glove frozen one inch from Kirito's nose; 0..1 = the slip finishing (glove slides past the ear, behind
// the head); 1..2 = Kirito's right hand rising to Dex's jaw (2 = one frame before it lands). Feet stay planted at every k.
const SK = 400, SD = 460, FL = 900, KX = 820, DX0 = KX + 0.76 * SK;
const FIG_K = () => ({ x: KX, y: FL, s: SK, mir: false }), FIG_D = () => ({ x: DX0, y: FL, s: SD, mir: true, pal: DEX_PAL });
// Kirito keys (figure units)
const KQ0 = { hx: 0.0, hy: -0.39, lean: 0.07, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.21, hBy: -0.7, tilt: -0.06, dy: 0 };
const KQ1 = { ...KQ0, hx: 0.03, hy: -0.3, lean: 0.2, tilt: 0.06, dy: 0.03, hFx: 0.16, hFy: -0.6, hBx: 0.21, hBy: -0.62 };   // slips in and down: the glove rides over the back of his head
const KQ2 = { ...KQ1, hx: 0.11, hy: -0.31, lean: 0.3, tilt: -0.1, hFx: 0.16, hFy: -0.66 };
function kirPose(k, o = {}) {
  const q = k <= 1 ? mixQ(KQ0, KQ1, eio(clamp(k, 0, 1))) : mixQ(KQ1, KQ2, eio(clamp(k - 1, 0, 1)));
  if (k > 1) { const tgt = figLocal(FIG_K(), dexJaw()), u = 1 - (1 - clamp(k - 1, 0, 1)) ** 2, st = P(0.2, -0.6);   // rising from the chest to the jaw
    q.hBx = lerp(st.x, tgt.x, u); q.hBy = lerp(st.y, tgt.y, u) + Math.sin(u * Math.PI) * 0.05; }
  return toPose(q, Object.assign({ faceFn: faceRubber, yaw: 0.5, pitch: -0.06, emo: k >= 0.85 ? 'closedSmirk' : 'closed', plaster: 'cheekStars', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true, sway: 0 }, o));
}
// Dex keys: his cross goes with the far arm (shoulder in front of the neck); near hand guards the chin
const DQ = { hx: 0.1, hy: -0.4, lean: 0.18, fFx: -0.07, fBx: 0.24, hFx: 0.27, hFy: -0.7, tilt: -0.04, dy: 0 };
function kirNoseW(k) { const p = kirPose(Math.min(k, 1), {}), hc = rigHead(p); return figWorld(FIG_K(), P(hc.x + 0.135 * 0.98, hc.y + 0.02)); }
const NOSE0 = () => kirNoseW(0), HEAD0 = () => figWorld(FIG_K(), rigHead(kirPose(0))), HEAD1 = () => figWorld(FIG_K(), rigHead(kirPose(1)));   // HEAD1: the glove passes over the ducked crown with a gap
function dexPose(k, o = {}) {
  const q = { ...DQ }, F = FIG_D();
  // glove centre: one inch (≈7 px at this scale) + glove radius in front of the nose at k=0; through to where the ear was at k=1
  const g0 = add(NOSE0(), P(0.046 * SD + 13, -0.035 * SK)), g1 = add(HEAD1(), P(-6, -0.235 * SK)), kk = clamp(k, -0.6, 1);
  // k<0: an overhand right. Chamber: glove cocked beside his own ear, elbow up and back, shoulders turned away;
  // it fires over the top in an arc (slightly above the straight line) and lands one inch from the nose at k=0.
  const ch = figWorld(F, add(rigHead(toPose({ ...DQ, lean: DQ.lean - 0.13, hx: DQ.hx - 0.05 })), P(-0.14, 0.08)));
  const gw = kk < 0 ? (() => { const u = 1 + kk / 0.6, l = lerpP(ch, g0, u); return add(l, P(0, -Math.sin(u * Math.PI) * 0.1 * SD)); })() : lerpP(g0, g1, eio(kk));
  const wk = kk < 0 ? -kk / 0.6 : 0;   // 1 = fully chambered
  q.lean -= 0.13 * wk; q.hx -= 0.05 * wk;
  const hl = figLocal(F, gw), sh = rigShoulder(toPose(q, { shBOff: [-0.035, 0.03] }), 'handB'), d = dist(sh, hl), u = d > 0 ? P((hl.x - sh.x) / d, (hl.y - sh.y) / d) : P(1, 0);
  const hand = P(hl.x - u.x * 0.03, hl.y - u.y * 0.03);   // realHand() adds 0.03 along the arm: aim the wrist so the glove centre lands on gw
  q.hBx = hand.x; q.hBy = hand.y; q.lean += 0.08 * eio(clamp(k, 0, 1)); q.hx += 0.04 * eio(clamp(k, 0, 1)); { const nx = q.hx + q.lean * 0.29, dr = 1 - wk; q.hFx = nx + 0.075 + 0.08 * dr; q.hFy = q.hy - 0.3 + 0.15 * dr; }   // lead hand drops as he commits: the opening
  q.tilt = -0.04 - 0.03 * clamp(k, 0, 1) + 0.05 * wk;
  return toPose(q, Object.assign({ faceFn: faceRubber, yaw: 0.55, pitch: 0.12, gaze: [0.75, 0.3], gazeSeed: 2, emo: k >= 1.15 ? 'shocked' : 'angry', acc: 'band', gloves: 'dex', noContact: true, armFOver: true, armBOver: 'mid', shBOff: [-0.035, 0.03], sway: 0, headFx: dexNose(0), armBendB: 1 }, o));
}
function dexJaw() { const hc = rigHead(toPose({ ...DQ, lean: DQ.lean + 0.08, hx: DQ.hx + 0.04 })); return add(figWorld(FIG_D(), P(hc.x + 0.06, hc.y + 0.13)), P(-6, 0)); }
// Dex's nose: a thin white hook with a nostril that flares on the breath in
function dexNose(flare) { return (ctx, R) => {
  // a short boxer's nose: a bump on the facing edge of the head, ridge highlight, nostril that flares on the breath in
  const nose = c => { c.moveTo(R * 0.9, -R * 0.2); c.quadraticCurveTo(R * 1.04, -R * 0.02, R * 1.2, R * 0.16); c.quadraticCurveTo(R * 1.24, R * 0.26, R * 1.12, R * 0.27); c.quadraticCurveTo(R * 1.0, R * 0.28, R * 0.9, R * 0.24); c.closePath(); };
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); nose(ctx); ctx.lineWidth = R * 0.075; ctx.strokeStyle = C.line; ctx.stroke(); ctx.fillStyle = '#1c1a24'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(R * 0.97, -R * 0.12); ctx.quadraticCurveTo(R * 1.08, R * 0.02, R * 1.17, R * 0.15); wl(ctx, R * 0.03, 'rgba(255,190,150,.5)'); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(R * 1.06, R * 0.22, R * (0.05 + flare * 0.04), R * (0.022 + flare * 0.02), 0.2, 0, 7); ctx.fillStyle = '#030206'; ctx.fill();
  ctx.restore();
}; }
// referee: stands deep in the ring, hands open, watching
function refPose(t) { const b = 0; return toPose({ hx: 0.02, hy: -0.39, lean: 0.12, fFx: -0.14, fBx: 0.16, hFx: 0.22, hFy: -0.52, hBx: 0.28, hBy: -0.5, tilt: 0.05 },
  { faceFn: faceRubber, yaw: 0.3, gaze: [0.7, 0.4], gazeSeed: 3, emo: 'look', noContact: true, noHood: true, noPocket: true, headFx: refHead, neckFx: bowTie, bodyFx: refBody, armFOver: false, armBOver: false }); }
const FIG_R = () => ({ x: 1470, y: FL - 46, s: 0.86 * SK, mir: true, pal: REF_PAL });
// fighters for one frame: k phase, extra opts per figure, kirito hairs amount
function tableau(k, o = {}) {
  const K = Object.assign(FIG_K(), { pose: kirPose(k, Object.assign({ headFx: kiritoHairs(o.hair ?? clamp(k, 0.15, 1), o.st ?? 0) }, o.kir || {})) });
  const D = Object.assign(FIG_D(), { pose: dexPose(k, o.dex || {}) });
  const Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  return { K, D, Rf };
}
