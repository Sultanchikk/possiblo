// c09 helpers copied from c05/shots.js (that file also defines its own SFX/SHOTs, so it is not included here)
const EVE_K = 'rgba(30,14,10,', EVE_N = 'rgba(30,16,20,';
const tint = (F, col, a) => Object.assign(F, { after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = col + a + ')'; c.fillRect(0, 0, W, H); c.restore(); } });
function atHead(pose, sx, sy, S, o = {}) { const hc = rigHead(pose), mir = !!o.mir; return Object.assign({ x: sx - (mir ? -hc.x : hc.x) * S, y: sy - hc.y * S, s: S, mir, screen: true, pose }, o); }
const FLY = 1150, NX5 = 720, KX5 = 1200, COIN0 = 930, OX = -240, OY = -250;   // shot coordinates are the old set's; OX/OY move them onto the lead's floor (y 900 at z 0)
const cam5 = c => camTo(Object.assign({}, c, { x: c.x + OX, y: c.y + OY }));   // the gym floor in front of the ring: Nana left, Kirito right (facing her)
const eve = (k = 0) => gymMood(['evening', 'evening', 'night', 'day', 'evening'][k] || 'evening', [null,
  { win: [255, 160, 90], sky: ['#3a3058', '#e08a50'] },     // autumn
  { win: [170, 190, 220], sky: ['#2a3448', '#8a9ab0'] },    // winter
  { win: [220, 230, 170], sky: ['#4a5a6a', '#d8dcb0'] },    // spring
  { win: [255, 130, 60], sky: ['#5a2a3a', '#ff9a40'] }][k] || { win: [255, 160, 90], sky: ['#3a3058', '#e08a50'] });
function kirAge(age, q, o = {}, x = KX5, y = FLY) { const s = 400 * AGE_S[age]; return { x: x + OX, y: y + OY, s, mir: true, pose: toPose(Object.assign({}, STANDQ, { hy: -0.45, lean: 0.02, fFx: -0.07, fBx: 0.08, hFx: -0.1, hFy: -0.44, hBx: 0.12, hBy: -0.44 }, q), Object.assign({ faceFn: faceWrap('bandFlat'), yaw: 0.25, headFx: wrapFx(), noContact: false, armFOver: true, armBOver: true }, o)) }; }
function nanaStand(q = {}, o = {}, x = NX5, y = FLY) { return nanaF(x + OX, y + OY, 400, Object.assign({ q: Object.assign({ hx: 0, hy: -0.41, lean: 0.08, fFx: -0.07, fBx: 0.08, hFx: 0.03, hFy: -0.42, hBx: 0.12, hBy: -0.44, tilt: 0.06 }, q), emo: 'nanaLook' }, o)); }
// Nana's arm out, coin pinched, then released (handB = far arm, in front)
const NDROP = { hBx: 0.3, hBy: -0.55, lean: 0.1 };
const NSQUAT = { hx: 0.0, hy: -0.16, lean: 0.62, fFx: -0.07, fBx: 0.08, hFx: 0.2, hFy: -0.2, hBx: 0.42, hBy: -0.08, tilt: 0.3 };
// a coin on the floor in world space (lying flat, seen low: squashed), its spin phase, its wobble rings
function floorCoin(ctx, p, t, o = {}) { const sp = o.spin ?? 0, tilt = o.flat ? 0.3 : 0.3 + 0.7 * Math.abs(Math.cos(sp)); const q = W2S(P(p.x + OX, p.y + OY)), z = CAM.z; ctx.setTransform(1, 0, 0, 1, 0, 0); coin(ctx, q.x, q.y - 4 * z, 9 * z * (o.k || 1), tilt, o.glint ?? 0.5, 0); }
// coin path for a drop at time td from hand h: falls, bounces twice, rolls to the rest point r, settles
function coinAt(t, td, h, r) { const u = t - td; if (u < 0) return { p: h, air: true }; const fall = Math.sqrt(2 * (FLY - h.y) / 2600);
  if (u < fall) return { p: P(h.x + (r.x - h.x) * 0.15 * u / fall, h.y + 1300 * u * u), air: true };
  const v = u - fall, roll = clamp(v / 0.9, 0, 1), b = Math.abs(Math.sin(v * 18)) * 22 * Math.exp(-v * 7);
  return { p: P(lerp(h.x + (r.x - h.x) * 0.15, r.x, EASE.out(roll)), FLY - b), air: false, hit: v, spin: v * 30 * Math.exp(-v * 1.5) }; }
const PT = (r, x, y) => ({ hBx: lerp(0.08, x, r), hBy: lerp(-0.4, y, r) });
