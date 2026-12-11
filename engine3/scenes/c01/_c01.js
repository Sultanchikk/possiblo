// CHAPTER 1 STAGE (lead): the frozen moment in the title fight, shared by every c01 shot file.
// Kirito (18, hoodie, purple gloves, eyes shut) faces +x, Dex (fight outfit, red gloves) faces -x; Dex's right cross is frozen
// one inch from Kirito's nose. Each shot file builds this stage, then only places the camera, sets the phase and draws its FX.
//   stage(E, {set: 'ring'|'corner', close: true, cppm, flash, nana, ref})
//   S.phase(k): 0 = the frozen inch; 0..1 = the slip finishing (glove slides past the ear); 1..2 = Kirito's counter rising.
//   S.cam(pos, look, fov) places the camera (look-down is clamped to 45 degrees, STYLE.md); S.focus(p) sets the focus point.
//   S.chalk.paint((g, P) => ...) draws in-shot chalk on the plane z = 0.1 (P([x, y]) -> canvas px); S.screen: flash / black;
//   S.insert.paint(fn) a full-frame painted insert in front of the camera; S.drops: sweat beads that hang in the frozen air.
import * as K from '/core/kit.js'; import { card, rgrad } from '/scenes/lib/flat2d.js';
import { arenaRing, arenaCorner, arenaWide } from '/scenes/lib/set_arena.js'; import { focusOn } from '/scenes/lib/set_kit.js';
import { actor, screenCards, overlayCard, chalk, chalkText, shake, lerp3, ease, cutAt } from '/scenes/lib/shotkit.js';
const { THREE } = K;
export { chalk, chalkText, shake, lerp3, ease, cutAt, K, THREE };

export const KX = -0.35, DX = 0.73, DZ = 0.03;
export const KGLOVE = '#7748cc';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;

/** Kirito's / Dex's rig opts at phase k (see header) */
export function kiritoAt(k, o = {}) {
  const s = clamp(k, 0, 1), c = clamp(k - 1, 0, 1);
  return Object.assign({ pose: 'guard', turn: 1, glove: KGLOVE, face: 'closed, level, grim', crouch: mix(0.22, 0.4, ease(s)) + 0.1 * c, tilt: mix(0.12, 0.3, ease(s)), lean: 0,
    pose2: c > 0 ? 'cross' : undefined, mix: c, aim: c > 0 ? { 1: 0.55 * c } : undefined }, c > 0.3 ? { face: 'closed, frown, grim' } : {}, o);
}
export function dexAt(k, o = {}) { return Object.assign({ pose: 'cross', turn: -1, aim: { '-1': 0.72 - 0.06 * clamp(k, 0, 1) }, face: 'rage, frown, zigzag' }, o); }

export async function stage(E, o = {}) {
  const { camera } = E, S = { E };
  const A = S.A = (o.set === 'corner' ? arenaCorner : o.set === 'wide' ? arenaWide : arenaRing)(E, { flashRate: o.flash ?? 0, coins: o.coins ?? 2 });
  A.setCrowd({ stand: 0.6, phones: 1, bounce: 0 });
  S.hair = 0; S.headPx = {};
  const hairHook = (who) => ({ head: (g, H) => {
    if (!who.startsWith('kir')) return; if (S.mguard) mouthguard(g, H); if (S.hair <= 0) return;   // 3-4 hairs lifting off the top of the head toward the glove's wind
    g.save(); g.strokeStyle = '#100c18'; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const a = -1.15 + i * 0.16, r0 = H.hr * 0.985, x0 = H.hx + Math.cos(a) * r0 * H.dir, y0 = H.hy + Math.sin(a) * r0, L = H.hr * (0.22 + 0.05 * i) * S.hair;
      const path = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + H.dir * L * 0.6, y0 - L * (0.6 + 0.1 * i), x0 + H.dir * L * (0.9 + 0.2 * Math.sin(i + S.hairT * 7)), y0 - L * (0.45 + 0.25 * Math.cos(i * 2 + S.hairT * 5))); };
      g.strokeStyle = '#0a0810'; g.lineWidth = H.hr * 0.03; path(); g.stroke(); g.strokeStyle = 'rgba(235,240,255,0.9)'; g.lineWidth = H.hr * 0.011; path(); g.stroke(); }
    g.restore(); } });
  S.hairT = 0;
  let nk = 0; const mk = (who, extra) => { const key = ['kir', 'dex', 'kirC', 'dexC'][nk++]; S.headPx[key] = {}; extra.opts.headOut = S.headPx[key]; return actor(E, A, Object.assign({ who, age: 18, outfit: who === 'dex' ? 'fight' : undefined }, extra)); };
  S.kir = mk('kirito', { pos: [KX, 0], opts: Object.assign(kiritoAt(0), { costume: hairHook('kir') }) }); S.kir.key = 'kir';
  S.dex = mk('dex', { pos: [DX, DZ], opts: dexAt(0) }); S.dex.key = 'dex'; S.dex.after = dexAfter(S, 'dex');
  if (o.close !== false) {   // the same two drawings, cropped to the heads and arms at close-up resolution
    const cp = o.cppm ?? 2600;
    S.kirC = mk('kirito', { pos: [KX, 0], ppm: cp, view: { w: 1.0, h: 0.95, cx: 0.12, cy: 1.32 }, shadow: null, opts: Object.assign(kiritoAt(0), { costume: hairHook('kirC') }) }); S.kirC.key = 'kirC';
    S.dexC = mk('dex', { pos: [DX, DZ], ppm: cp, view: { w: 1.3, h: 1.1, cx: -0.3, cy: 1.42 }, shadow: null, opts: dexAt(0) }); S.dexC.key = 'dexC'; S.dexC.after = dexAfter(S, 'dexC');
    S.kirC.show(false); S.dexC.show(false);
  }
  if (o.ref !== false) S.ref = actor(E, A, { who: 'referee', pos: [1.55, -1.7], opts: { pose: 'relaxed', turn: 0.2, face: 'normal, raised, o' } });
  if (o.nana) { const a = A.anchors.nana; S.nana = actor(E, A, { who: 'nana', pos: [a[0], a[2]], floorY: a[1], ppm: o.nppm ?? 600, rim: o.nanaRim, tint: [0.62, 0.62, 0.68],
    opts: { pose: 'relaxed', turn: 0.4, hearingAids: true, wristWrap: true, face: 'normal, level, dash' } }); }
  S.close = on => { if (!S.kirC) return; S.kirC.show(on); S.dexC.show(on); S.kir.show(!on); S.dex.show(!on); S.isClose = on; };
  S.phase = (k, ko = {}, dox = {}) => { const kk = kiritoAt(k, ko), dd = dexAt(k, dox), dxo = dox.dx ?? 0;
    for (const P of [S.kir, S.kirC]) if (P) P.set(kk); for (const P of [S.dex, S.dexC]) if (P) { P.place(DX + dxo, dox.dz ?? (k > 0.5 ? -0.06 : DZ)); P.set(dd); } };
  // world points of the frozen inch (Kirito's nose and Dex's glove), from the drawings themselves
  S.kir.set(); S.dex.set();
  S.pts = () => { const pk = S.kir.probe(), pd = S.dex.probe(), hr = S.kir.headR();
    return { kHead: pk.head, kNose: [pk.head[0] + hr * 0.98, pk.head[1] - hr * 0.08, 0], glove: pd.hands[-1] ? pd.hands[-1].c : [0, 1.45, 0], dHead: pd.head, dHR: S.dex.headR(), kHR: hr, kHands: pk.hands, dHands: pd.hands }; };
  // sweat drops: small lit beads around the two heads; frozen they hang, unfrozen they drift and fall
  const R = K.rnd(77), drops = [];
  for (let i = 0; i < 14; i++) { const p = [mix(-0.25, 0.25, R()), mix(1.25, 1.85, R()), mix(-0.12, 0.18, R())], r = 0.004 + R() * 0.007;
    const c = card(E.scene, r * 2.6, r * 2.6, (g, W, H) => { g.fillStyle = 'rgba(200,215,255,0.95)'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.4, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(W * 0.4, H * 0.38, W * 0.16, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,70,120,0.8)'; g.lineWidth = W * 0.06; g.beginPath(); g.arc(W / 2, H / 2, W * 0.4, 0, 7); g.stroke(); }, { pos: p, ppm: 4000 });
    drops.push({ c, p0: p, v: [mix(-0.6, 0.6, R()), mix(0.2, 0.9, R()), mix(-0.3, 0.3, R())] }); }
  S.drops = { list: drops, at(tm) { for (const d of drops) { d.c.position.set(d.p0[0] + d.v[0] * tm, d.p0[1] + d.v[1] * tm - 4.9 * tm * tm, d.p0[2] + d.v[2] * tm); d.c.quaternion.copy(camera.quaternion); } }, show(v) { drops.forEach(d => d.c.visible = v); } };
  // in-shot chalk: an additive plane just in front of the pair (z = 0.1), world coords -> px
  const CW = o.chalkW ?? 1.5, CH = o.chalkH ?? 0.95, CC = o.chalkC ?? [0.2, 1.42], cpm = o.chalkPPM ?? 2500;
  const ch = card(E.overlay, CW, CH, () => {}, { pos: [CC[0], CC[1], 0.1], ppm: cpm, overlay: true, opacity: 1 });
  const P = ([x, y]) => [(x - CC[0] + CW / 2) * cpm, (CC[1] + CH / 2 - y) * cpm];
  S.chalk = { card: ch, P, ppm: cpm, paint(fn) { ch.userData.redraw((g, W, H) => { g.clearRect(0, 0, W, H); fn(g, P, cpm); }); }, clear() { ch.userData.redraw(g => {}); } };
  S.screen = screenCards(E);
  // full-frame painted insert (opaque), glued 0.35 m in front of the lens; fills a 16:9 frame at fov <= 60
  const IW = 0.72, IH = 0.405; let insFn = null, insOn = false;
  const ins = card(E.scene, IW, IH, (g, W, H) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }, { ppm: 1920 / IW });
  ins.material.depthTest = false; ins.renderOrder = 998; ins.visible = false;
  S.insert = { card: ins, paint(fn) { insFn = fn; ins.userData.redraw((g, W, H) => fn(g, W, H)); }, show(v) { insOn = v; ins.visible = v; } };
  // camera
  const v = new THREE.Vector3();
  S.cam = (pos, look, fov = 35, sh = [0, 0, 0]) => { camera.up.set(0, 1, 0); camera.fov = fov; camera.position.set(pos[0] + sh[0], pos[1] + sh[1], pos[2] + sh[2]);
    // STYLE.md: never look down more than 45 degrees at standing cards
    const d = [look[0] - pos[0], look[1] - pos[1], look[2] - pos[2]], hz = Math.hypot(d[0], d[2]), maxDown = Math.tan(44 * Math.PI / 180) * hz;
    if (-d[1] > maxDown) d[1] = -maxDown;
    camera.lookAt(pos[0] + sh[0] + d[0], pos[1] + sh[1] + d[1], pos[2] + sh[2] + d[2]); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); };
  S.focus = p => { S.focusP = p; };
  S.update = (t) => {
    for (const P of [S.kir, S.dex, S.kirC, S.dexC]) if (P) P.turnTo(0);   // profile cards stay square to the ring axis (cameras keep within 45 deg of +z)
    if (S.ref) S.ref.face(camera); if (S.nana) S.nana.face(camera);
    A.update(t); S.screen.follow(camera);
    camera.getWorldDirection(v); ins.position.copy(camera.position).addScaledVector(v, 0.35 * (camera.fov <= 60 ? Math.tan(30 * Math.PI / 180) / Math.tan(camera.fov * Math.PI / 360) : 1)); ins.quaternion.copy(camera.quaternion);
    if (insOn) focusOn(E, ins.position.x, ins.position.y, ins.position.z); else if (S.focusP) focusOn(E, ...S.focusP);
  };
  /** world point on a character's head: u along the facing direction, v downward, both in head radii (key: 'kir' | 'kirC' | 'dex' | 'dexC') */
  S.headPt = (key, u = 0, v = 0) => { const h = S.headPx[key], P = { kir: S.kir, kirC: S.kirC, dex: S.dex, dexC: S.dexC }[key]; if (!h) return P.head();
    const q = h.M.transformPoint(new DOMPoint(h.hx + h.dir * u * h.hr, h.hy + v * h.hr)); return P.toWorld([q.x, q.y]); };
  S.dim = k => { for (const P of [S.kir, S.dex, S.kirC, S.dexC, S.ref]) if (P) P.card.material.uniforms.uTint.value.setRGB(k, k, k * 1.05); };
  return S;
}

/** Dex's after-hook: his nostril (flare 0..1) drawn on the profile, and the head capture */
function dexAfter(S, key) { return (g) => { const h = S.headPx[key]; if (!h || !(S.nostril > 0)) return; g.save(); g.setTransform(h.M);
  const x = h.hx + h.dir * h.hr * 0.9, y = h.hy + h.hr * 0.14, k = S.nostril, r = h.hr * (0.035 + 0.025 * k);   // a white comma on the dark head, like the other features
  g.strokeStyle = '#f4f0f6'; g.lineCap = 'round'; g.lineWidth = h.hr * (0.03 + 0.012 * k); g.beginPath(); g.arc(x, y, r, h.dir < 0 ? -0.3 : Math.PI + 0.3, h.dir < 0 ? -0.3 + 2.8 : Math.PI + 0.3 - 2.8, h.dir > 0); g.stroke();
  if (k > 0.5) { g.lineWidth = h.hr * 0.012; for (const a of [-0.5, 0, 0.5]) { const ax = x + h.dir * r * 1.6 * Math.cos(a), ay = y + r * 1.6 * Math.sin(a); g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + h.dir * r * 0.8 * (k - 0.5) * Math.cos(a), ay + r * 0.8 * (k - 0.5) * Math.sin(a)); g.stroke(); } }
  g.restore(); }; }
/** a mouthguard: a pale blue bar over the mouth line (the face's own mouth shape shows under it) */
function mouthguard(g, H) { g.save(); const x = H.hx + H.dir * H.hr * 0.46, y = H.hy + H.hr * 0.4; g.fillStyle = 'rgba(150,200,255,0.55)'; g.beginPath(); g.ellipse(x, y, H.hr * 0.2, H.hr * 0.07, 0, 0, 7); g.fill(); g.restore(); }

/** an additive FX card that faces the camera (rings, glints, text near a point); .paint(fn), .at(pos), .face(camera) */
export function fxCard(E, pos, w, h, ppm = 1200) { const c = overlayCard(E, w, h, ppm, pos); c.at = p => { c.position.set(...p); return c; }; return c; }
/** screen text glued in front of the camera (additive white, crisp): .paint(fn(g, W, H)), .follow(camera) */
export function screenText(E, o = {}) { const c = o.solid ? card(E.scene, 0.72, 0.405, () => {}, { ppm: 1920 / 0.72 }) : card(E.overlay, 0.72, 0.405, () => {}, { ppm: 1920 / 0.72, overlay: true }); const v = new THREE.Vector3();   // solid: opaque cut-out title (additive text washes out over the white canvas)
  c.paint = fn => c.userData.redraw((g, W, H) => { g.clearRect(0, 0, W, H); fn(g, W, H); });
  c.follow = (cam, dist) => { cam.getWorldDirection(v); const d0 = 0.2025 / Math.tan(cam.fov * Math.PI / 360), k = dist ? dist / d0 : 1; c.scale.setScalar(k); c.position.copy(cam.position).addScaledVector(v, d0 * k); c.quaternion.copy(cam.quaternion); }; return c; }   // dist: put the frame at the focus depth (a solid card near the lens is blurred by DOF)
/** pop text: scale overshoot in 0.18 s */
export const popK = u => u <= 0 ? 0 : u < 1 ? 1 + 0.25 * Math.sin(u * Math.PI) * (1 - u) + (u < 0.4 ? -0.6 * (1 - u / 0.4) : 0) : 1;
export function popText(g, W, H, txt, x, y, px, u, col = '#ffffff', outline = null) { if (u <= 0) return; const k = popK(Math.min(1, u)); g.save(); g.translate(x, y); g.scale(k, k);
  g.font = `900 ${px}px "Liberation Sans", Helvetica, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (outline) { g.strokeStyle = outline; g.lineWidth = px * 0.16; g.strokeText(txt, 0, 0); }
  g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
export const LIPMAP = { mm: 'grim', eh: 'dash', ah: 'o', o: 'o', oo: 'o' };   // use as faceOver: {mouth} (visemes bypass the anger rule)

// ---------------------------------------------------------------- shared FX drawing
/** an expanding ring pulse (sound) around px point c, radius r at progress u */
export function ringPulse(g, c, r, u, col = 'rgba(255,255,255,1)', w = 4) { if (u <= 0 || u >= 1) return; g.save(); g.strokeStyle = col; g.globalAlpha = (1 - u) * 0.95; g.lineWidth = w * (1 - u * 0.6); g.beginPath(); g.arc(c[0], c[1], r * (0.3 + u * 0.9), 0, 7); g.stroke(); g.restore(); }
/** speed lines toward a px point */
export function speedLines(g, W, H, c, n = 26, a = 0.7, seed = 5) { const r = K.rnd(seed); g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ang = r() * 6.283, r0 = Math.max(W, H) * (0.32 + r() * 0.15), r1 = r0 + Math.max(W, H) * (0.25 + r() * 0.3); g.lineWidth = 2 + r() * 5;
    g.beginPath(); g.moveTo(c[0] + Math.cos(ang) * r0, c[1] + Math.sin(ang) * r0); g.lineTo(c[0] + Math.cos(ang) * r1, c[1] + Math.sin(ang) * r1); g.stroke(); } g.restore(); }

/** the hero red glove with the white wrist tape and Dex's 21 tally marks (insert art; after hero_one_inch.js drawGlove). (cx, cy) = glove centre, s = glove radius px */
export function drawRedGlove(g, cx, cy, s, { tally = 21, tallyP = 1, ang = 0, light = 1 } = {}) {
  g.save(); g.translate(cx, cy); g.rotate(ang);
  // wrist + white tape (cuff toward +x)
  g.fillStyle = '#e9e5dc'; g.beginPath(); g.roundRect(s * 0.55, -s * 0.52, s * 1.5, s * 1.04, s * 0.12); g.fill(); g.strokeStyle = '#0d0a12'; g.lineWidth = s * 0.045; g.stroke();
  g.strokeStyle = 'rgba(120,110,120,0.45)'; g.lineWidth = s * 0.02; for (let i = 0; i < 6; i++) { const x = s * (0.7 + i * 0.24); g.beginPath(); g.moveTo(x, -s * 0.5); g.lineTo(x + s * 0.12, s * 0.5); g.stroke(); }
  // tally marks inked on the tape: groups of five (four strokes and a slash)
  g.strokeStyle = '#141018'; g.lineCap = 'round'; g.lineWidth = s * 0.035; const n = Math.round(tally * tallyP);
  for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, gx = s * (0.75 + grp * 0.3), y0 = -s * 0.3, y1 = s * 0.3;
    g.beginPath(); if (k < 4) { const x = gx + k * s * 0.055; g.moveTo(x, y0 + ((i * 7) % 3) * s * 0.01); g.lineTo(x + s * 0.01, y1); } else { g.moveTo(gx - s * 0.03, y1 - s * 0.05); g.lineTo(gx + s * 0.22, y0 + s * 0.05); } g.stroke(); }
  // cuff
  g.fillStyle = '#7d0a12'; g.beginPath(); g.roundRect(s * 0.25, -s * 0.62, s * 0.4, s * 1.24, s * 0.1); g.fill(); g.strokeStyle = '#0d0a12'; g.lineWidth = s * 0.05; g.stroke();
  g.fillStyle = '#f2ede6'; g.fillRect(s * 0.33, -s * 0.62, s * 0.08, s * 1.24);
  // the glove: fist body, thumb, laces seam, leather shine from the top light
  g.beginPath(); g.ellipse(-s * 0.1, 0, s * 0.82, s * 0.7, 0, 0, 7); g.fillStyle = '#c0141f'; g.fill(); g.lineWidth = s * 0.06; g.stroke();
  g.fillStyle = rgrad(g, -s * 0.25, -s * 0.35, s * 0.9, 'rgba(255,120,120,0.55)', 'rgba(255,60,60,0)'); g.beginPath(); g.ellipse(-s * 0.1, 0, s * 0.8, s * 0.68, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(60,0,8,0.45)'; g.beginPath(); g.ellipse(-s * 0.05, s * 0.32, s * 0.7, s * 0.3, 0, 0, Math.PI); g.fill();
  g.beginPath(); g.ellipse(-s * 0.2, s * 0.42, s * 0.36, s * 0.22, -0.3, 0, 7); g.fillStyle = '#a5121c'; g.fill(); g.lineWidth = s * 0.045; g.strokeStyle = '#0d0a12'; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = s * 0.05 * light; g.beginPath(); g.ellipse(-s * 0.25, -s * 0.3, s * 0.45, s * 0.2, -0.25, Math.PI * 1.1, Math.PI * 1.75); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(-s * 0.4, -s * 0.38, s * 0.12, s * 0.05, -0.4, 0, 7); g.fill();
  g.restore();
}
