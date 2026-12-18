// Hero bicycle, drawn at the character's finish level (ink outlines like Kirito), side view, with spinning wheels and cranks.
// Geometry in metres from a real city bike (26" wheels, 73° seat tube), origin = ground point under the bottom bracket, x forward, y up.
// Drawn inside the rider's canvas through the rig hooks (opts.under / opts.mid), so far leg / frame / near leg layer correctly.
export const BIKE = { R: 0.34, bb: [0, 0.28], rear: [-0.41, 0.34], front: [0.6, 0.34], saddle: [-0.16, 0.82], seatJ: [-0.13, 0.7], headTop: [0.45, 0.8], headBot: [0.49, 0.64],
  stem: [0.43, 0.95], grip: [0.22, 0.98], crank: 0.17, ring: 0.095, cog: 0.042, hip: 0.84 };
const INK = '#0d0814';

/** part: 'far' (far crank + pedal, behind the far leg) | 'main' (wheels, frame, chain, near crank) . st: {wheel, crank (rad, canvas clockwise), col, speed}
 *  cx = canvas x of the bottom bracket, gy = canvas y of the ground, ppm = px per metre, dir = +1 facing right */
export function drawBike(g, cx, gy, ppm, dir, st, part) {
  const X = m => cx + dir * m * ppm, Y = m => gy - m * ppm, P = p => [X(p[0]), Y(p[1])], OL = 0.017 * ppm, col = st.col || '#f07a35', colS = st.colS || '#b8481c', colL = st.colL || '#ffb27a';
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const tube = (pts, w, c) => { g.beginPath(); pts.forEach((p, i) => { const [a, b] = P(p); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.strokeStyle = INK; g.lineWidth = w * ppm + OL * 2; g.stroke(); g.strokeStyle = c; g.lineWidth = w * ppm; g.stroke(); };
  const pedalAt = a => [BIKE.bb[0] + BIKE.crank * Math.cos(-a), BIKE.bb[1] + BIKE.crank * Math.sin(-a)];
  const crankArm = (a, far) => { const p = pedalAt(a); tube([BIKE.bb, p], 0.022, far ? '#4a4652' : '#9b98a6');
    const [px, py] = P(p); g.beginPath(); g.roundRect(px - 0.05 * ppm, py - 0.014 * ppm, 0.1 * ppm, 0.028 * ppm, 0.008 * ppm); g.fillStyle = far ? '#24212b' : '#3a3644'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.8; g.stroke(); };
  const ca = st.crank * dir;   // crank angle in screen terms (chainring); pedals use forward-space angles (P mirrors)
  if (part === 'far') { crankArm(st.crank + Math.PI, true); g.restore(); return; }
  // ---- wheels: tyre, rim, rotating spokes, hub (spokes soften into a disc at speed)
  for (const ax of [BIKE.rear, BIKE.front]) { const [wx, wy] = P(ax), R = BIKE.R * ppm;
    g.beginPath(); g.arc(wx, wy, R, 0, 7); g.strokeStyle = INK; g.lineWidth = 0.05 * ppm + OL * 2; g.stroke(); g.strokeStyle = '#2a2631'; g.lineWidth = 0.05 * ppm; g.stroke();
    g.beginPath(); g.arc(wx, wy, R - 0.035 * ppm, 0, 7); g.strokeStyle = '#c9c6d4'; g.lineWidth = 0.018 * ppm; g.stroke(); g.strokeStyle = 'rgba(13,8,20,0.6)'; g.lineWidth = OL * 0.5; g.beginPath(); g.arc(wx, wy, R - 0.046 * ppm, 0, 7); g.stroke();
    const blur = Math.min(1, (st.speed || 0) / 5); if (blur > 0.05) { g.beginPath(); g.arc(wx, wy, R - 0.045 * ppm, 0, 7); g.fillStyle = `rgba(200,200,215,${0.12 * blur})`; g.fill(); }
    g.strokeStyle = `rgba(215,212,228,${0.85 - 0.55 * blur})`; g.lineWidth = Math.max(1, 0.004 * ppm);
    for (let i = 0; i < 16; i++) { const a = st.wheel * dir + i * Math.PI / 8; g.beginPath(); g.moveTo(wx + Math.cos(a) * 0.02 * ppm, wy + Math.sin(a) * 0.02 * ppm); g.lineTo(wx + Math.cos(a + 0.25) * (R - 0.045 * ppm), wy + Math.sin(a + 0.25) * (R - 0.045 * ppm)); g.stroke(); }
    g.beginPath(); g.arc(wx, wy, 0.03 * ppm, 0, 7); g.fillStyle = '#b6b3c2'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.8; g.stroke(); }
  // mudguards in frame colour
  g.strokeStyle = colS; g.lineWidth = 0.022 * ppm; for (const [ax, a0, a1] of [[BIKE.rear, 3.5, 5.3], [BIKE.front, 3.9, 5.9]]) { const [wx, wy] = P(ax); g.beginPath();
    dir > 0 ? g.arc(wx, wy, BIKE.R * ppm + 0.03 * ppm, a0, a1) : g.arc(wx, wy, BIKE.R * ppm + 0.03 * ppm, Math.PI - a1, Math.PI - a0); g.stroke(); }
  // chain: top + bottom runs from chainring to cog, chainring with teeth
  { const [bx, by] = P(BIKE.bb), [rx, ry] = P(BIKE.rear), r1 = BIKE.ring * ppm, r2 = BIKE.cog * ppm; g.strokeStyle = '#55515f'; g.lineWidth = 0.008 * ppm;
    g.beginPath(); g.moveTo(bx, by - r1); g.lineTo(rx, ry - r2); g.moveTo(bx, by + r1); g.lineTo(rx, ry + r2); g.stroke();
    g.beginPath(); g.arc(rx, ry, r2, 0, 7); g.fillStyle = '#6d6979'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.6; g.stroke(); }
  // frame: chain stays, seat stays, seat tube, down tube, top tube, head tube, fork
  tube([BIKE.rear, BIKE.bb], 0.02, colS); tube([BIKE.rear, BIKE.seatJ], 0.018, colS);
  tube([BIKE.front, [0.5, 0.6]], 0.022, '#3a3644');                                                     // fork
  tube([BIKE.bb, BIKE.headBot], 0.04, col); tube([BIKE.bb, BIKE.seatJ], 0.035, col); tube([BIKE.seatJ, BIKE.headTop], 0.032, col); tube([BIKE.headBot, BIKE.headTop], 0.045, colS);
  // gloss strips on the tubes (light from above)
  g.strokeStyle = colL; g.lineWidth = 0.008 * ppm; for (const [a, b] of [[BIKE.bb, BIKE.headBot], [BIKE.seatJ, BIKE.headTop]]) { const [ax, ay] = P(a), [bx2, by2] = P(b); g.beginPath(); g.moveTo(ax + (bx2 - ax) * 0.15, ay + (by2 - ay) * 0.15 - 0.008 * ppm); g.lineTo(ax + (bx2 - ax) * 0.85, ay + (by2 - ay) * 0.85 - 0.008 * ppm); g.stroke(); }
  // seat post + saddle, stem + swept-back bar + grip, bell
  tube([BIKE.seatJ, [BIKE.saddle[0] - 0.01, BIKE.saddle[1] - 0.02]], 0.02, '#9b98a6');
  { const [sx, sy] = P(BIKE.saddle); g.beginPath(); g.moveTo(sx - dir * 0.13 * ppm, sy - 0.01 * ppm); g.quadraticCurveTo(sx - dir * 0.12 * ppm, sy - 0.05 * ppm, sx, sy - 0.04 * ppm); g.lineTo(sx + dir * 0.12 * ppm, sy - 0.025 * ppm);
    g.quadraticCurveTo(sx + dir * 0.13 * ppm, sy + 0.005 * ppm, sx + dir * 0.08 * ppm, sy + 0.01 * ppm); g.lineTo(sx - dir * 0.1 * ppm, sy + 0.02 * ppm); g.closePath(); g.fillStyle = '#2b2530'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 0.008 * ppm; g.beginPath(); g.moveTo(sx - dir * 0.09 * ppm, sy - 0.035 * ppm); g.lineTo(sx + dir * 0.05 * ppm, sy - 0.035 * ppm); g.stroke(); }
  tube([BIKE.headTop, BIKE.stem], 0.022, '#9b98a6'); tube([BIKE.stem, [0.36, 1.0], BIKE.grip], 0.018, '#9b98a6');
  { const [gx2, gy2] = P(BIKE.grip); g.beginPath(); g.arc(gx2, gy2, 0.028 * ppm, 0, 7); g.fillStyle = '#2b2530'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.8; g.stroke(); }
  { const [bx, by] = P([0.38, 1.02]); g.beginPath(); g.arc(bx, by, 0.022 * ppm, Math.PI, 0); g.closePath(); g.fillStyle = '#e8d26a'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.6; g.stroke(); }
  // chainring with teeth + near crank (in front of the frame, behind the near leg)
  { const [bx, by] = P(BIKE.bb), r1 = BIKE.ring * ppm; g.beginPath(); for (let i = 0; i < 32; i++) { const a = ca + i * Math.PI / 16, rr = i % 2 ? r1 : r1 * 1.08; i ? g.lineTo(bx + Math.cos(a) * rr, by + Math.sin(a) * rr) : g.moveTo(bx + Math.cos(a) * rr, by + Math.sin(a) * rr); }
    g.closePath(); g.fillStyle = '#8f8c9c'; g.fill(); g.strokeStyle = INK; g.lineWidth = OL * 0.8; g.stroke(); g.beginPath(); g.arc(bx, by, r1 * 0.55, 0, 7); g.fillStyle = '#5a5666'; g.fill(); g.stroke(); }
  crankArm(st.crank, false);
  g.restore();
}
/** pedal centre (bike metres) for crank angle a (canvas clockwise when facing right); near = a, far = a + PI */
export const pedalAt = a => [BIKE.bb[0] + BIKE.crank * Math.cos(-a), BIKE.bb[1] + BIKE.crank * Math.sin(-a)];
