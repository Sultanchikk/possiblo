// card2d_grab (2026-12-18): Kirito drawn in 2D (approved hoodie rig) inside the 3D corridor (src/character/Card2D.js), grabbed by the
// neck by a 3D guard. The user: "in the reference the hero is really drawn in 2D, yet he lives in 3D; when he is grabbed by the neck in
// a close-up you see the hand holds a 2D drawing, and it looks natural".
//  S1 0-2.2   high three-quarter wide: he walks down the corridor and stops; the guard waits by the wall (the card turns with the view,
//             a contact shadow under him, a pipe passes in front of him: depth).
//  S2 2.2-3.6 medium from the front: the guard's left hand snaps to his neck (2 frames), he flinches (face shock).
//  S3 3.6-5.6 close-up on the grip (reference v1 7.0 s): the 3D hand wraps the 2D neck; the grip is FITTED on the neck proxy
//             (ContactGrip.fit, the hand moves, the neck stays), the palm and thumb behind the neck are hidden by the drawing itself,
//             the fingers lie across the front; a squeeze pulse with micro shake and strain lines.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/warden.js
//#include characters/tartarus_guard.js
//#include sets/tartarus_corridor.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include lib/powerFX417.js
//#include src/animation/ContactGrip.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include src/scene/ContactAudit.js
//#include src/character/Card2D.js
{
const w = 1280, h = 720;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens) => look(p, t, Math.max(lens, 29.4));
const ss2 = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const CB = tartarusCorridor(), grade = compose417(w, h);
const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h), PF = powerFX417();
const { S2, PX, shake } = tkOverlay(w, h);
const R2 = await import('/scenes/lib/kirito2d_hoodie.js');
// ---------------------------------------------------------------- the guard's hand, drawn (close-ups; reference v1 7.0 s)
// a grip on a drawn neck is a drawing too: the hand is split in two layers around his drawing. Card metres: the neck centre N, half width r.
function grabHand(g, I, G2, layer) {
  const P = (u, v) => I.toPx(u, v), m = I.ppm, N = G2.at, r = G2.r, sq = G2.squeeze || 0, OL = Math.max(1.5, .0062 * m);
  const ink = '#0e1015', plate = '#68707b', plateL = '#9aa2ad', plateD = '#424851', under = '#24272d', underL = '#353941';
  const path = pts => { g.beginPath(); pts.forEach((q, i) => { const [a, b] = P(q[0], q[1]); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.closePath(); };
  const fillInk = col => { g.fillStyle = col; g.fill(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); };
  const tube = (pts, wd, col, hl) => {   // a tapered finger-like tube along a quadratic curve (ink underlay, fill, highlight)
    const Q = pts.map(q => P(q[0], q[1])); const draw = () => { g.beginPath(); g.moveTo(...Q[0]); g.quadraticCurveTo(...Q[1], ...Q[2]); };
    g.lineCap = 'round'; g.lineJoin = 'round'; draw(); g.strokeStyle = ink; g.lineWidth = wd * m + 2 * OL; g.stroke(); draw(); g.strokeStyle = col; g.lineWidth = wd * m; g.stroke();
    if (hl) { g.save(); g.translate(0, -wd * .22 * m); draw(); g.strokeStyle = hl; g.lineWidth = wd * .28 * m; g.stroke(); g.restore(); } };
  const wx = N[0] - r - .045, wy = N[1] - .004;
  if (layer === 'back') {
    if (!G2.noArm) {   // forearm from off frame: rubbered undersuit + a plated vambrace, then the palm and thumb behind his throat
      path([[wx - .8, wy + .07], [wx + .01, wy + .052], [wx + .01, wy - .058], [wx - .8, wy - .085]]); fillInk(under);
      path([[wx - .8, wy + .02], [wx, wy + .015], [wx, wy - .02], [wx - .8, wy - .03]]); g.fillStyle = underL; g.fill();
      path([[wx - .42, wy + .078], [wx - .1, wy + .066], [wx - .09, wy - .07], [wx - .42, wy - .088]]); fillInk(plate);
      path([[wx - .42, wy + .078], [wx - .1, wy + .066], [wx - .1, wy + .045], [wx - .42, wy + .052]]); g.fillStyle = plateL; g.fill(); }
    g.beginPath(); const [px, py] = P(wx + .045, wy); g.ellipse(px, py, .06 * m, .068 * m, 0, 0, 7); fillInk(plateD);   // palm (hidden by him)
    tube([[wx + .04, wy + .06], [wx + .09, wy + .075], [N[0] + r * .4, wy + .07]], .026, plateD);   // thumb behind the throat
    return;
  }
  // front: the fingers across the throat and the hood collar, under the ball of his head (clipped out), tips curled round the collar edge
  const head = P(0, G2.headV), hr = G2.headR * m;
  g.save(); g.beginPath(); g.rect(0, 0, g.canvas.width, g.canvas.height); g.arc(head[0], head[1], hr, 0, 7, true); g.clip('evenodd');
  const fw = .027, top = N[1] + 1.55 * fw;
  for (let i = 0; i < 4; i++) { const v = top - i * (fw + .002), x0 = N[0] - r - .03, x1 = N[0] + r - [.008, .002, .004, .014][i] - sq * .008, dr = -.004 - .003 * i;   // a slight fan: the little finger shorter, the tips droop more toward the bottom
    g.save(); g.globalCompositeOperation = 'source-atop'; g.filter = `blur(${Math.max(1, .005 * m)}px)`; const [s0x, s0y] = P(x0 + .03, v - fw * .6), [s1x, s1y] = P(x1, v - fw * .55 + dr);   // its shadow on him
    g.strokeStyle = 'rgba(8,6,20,.5)'; g.lineCap = 'round'; g.lineWidth = fw * .9 * m; g.beginPath(); g.moveTo(s0x, s0y); g.lineTo(s1x, s1y); g.stroke(); g.restore();
    tube([[x0, v], [(x0 + x1) / 2, v + .004], [x1 - .016, v + dr * .6]], fw, plate, plateL);                // proximal + middle
    tube([[x1 - .02, v + dr * .6], [x1 - .004, v + dr * .8], [x1 - .002, v + dr - fw * .35]], fw * .88, plateD);   // the tip curling round the edge, away from us
    const [cx, cy] = P(x0 + .05 + .004 * i, v); g.strokeStyle = ink; g.lineWidth = Math.max(1, .004 * m); g.beginPath(); g.arc(cx - fw * .5 * m, cy, fw * .5 * m, -.6, .6); g.stroke();   // knuckle crease
  }
  // the knuckle guard (armour) across the four knuckles, slightly turned
  const kp = [[N[0] - r - .065, top + .02], [N[0] - r - .02, top + .016], [N[0] - r - .012, top - 3 * fw - .022], [N[0] - r - .062, top - 3 * fw - .028]];
  path(kp); fillInk(plate); g.save(); path(kp); g.clip(); path([[N[0] - r - .065, top + .02], [N[0] - r - .02, top + .016], [N[0] - r - .02, top - .01], [N[0] - r - .065, top - .012]]); g.fillStyle = plateL; g.fill(); g.restore();
  g.restore();
}
// ---------------------------------------------------------------- Kirito, drawn
const sM = .235, GG = 6.3325, NECK_V = 1.245, NECK_R = .03, GRAB_V = 1.222, GRAB_R = .082;   // GRAB: the drawn grip band (throat + hood collar; his neck stub is 3 cm)   // GRAB: the drawn grip band (neck stub into the collar)
const KC = card2d((g, I, o) => {
  const [x, y] = I.toPx(0, GG * sM);
  if (o.grab) grabHand(g, I, o.grab, 'back');   // forearm, palm and thumb: behind the neck (drawn first, his drawing covers them)
  R2.drawKiritoHoodie(g, x, y, sM * I.ppm, { pose: o.pose || 'relaxed', pose2: o.pose2, mix: o.mix, phase: o.phase || 0, turn: I.turn, back: I.back, face: o.face || 'level', faceOver: o.faceOver, bottom: 'pants', lookX: o.lookX || 0, sM, tilt: o.headTilt || 0 });
  if (o.grab) grabHand(g, I, o.grab, 'front');   // the fingers: over the neck, tips ending on its far contour, their shadow on him
}, { neckAt: [0, NECK_V], neckR: NECK_R, neckLen: .1, light: { dir: V3(-.3, -.5, .8).normalize(), rim: 'rgba(170,200,255,.85)', shade: 'rgba(30,34,70,.42)' } });
// ---------------------------------------------------------------- the guard (3D)
const G = tartarusGuard417('G1', { seed: 1 }); tkWarp(G, .05);
const MOTION = new ProceduralAnimeMotionPipeline();
const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 4.2, 32).rotateX(Math.PI / 2), cel417('#9aa1ab', '#2a2e36', '#626873', .9)); scene.add(pipe); pipe.position.set(-1.25, -.55, 2.1);
tkInk2(scene);
// Kirito walks +X and stops at the origin; the guard stands on his right (-Y), facing him (+Y)
const KX0 = -2.7, T_STOP = 2.0, T_GRAB = 2.62, PULSE = 4.25;
const GPOS = V3(.02, -.6, 0), gLocal = v => v.clone().sub(GPOS).multiplyScalar(1 / G.scale);
const GB = tkAt(0, { hz: .9, cR: .6, cL: .6, calm: 1, idle: .6 });
const add = (a, b) => Object.assign({}, a, b);
const HANDFIX = V3(), HANDL = ['glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL', 'nl0L', 'nl1L', 'nl2L', 'nl3L'];
let gripCurl = ContactGrip.curlFor(NECK_R) + .1;
function guardKeys() {
  const neck = KC.anchor(0, NECK_V), grip = neck.clone().add(V3(-.075, -.02, -.01)).add(HANDFIX), wind = V3(-.25, -.32, 1.0);
  const wL = v => [...gLocal(v).toArray(), 1];
  return [[0, GB], [T_GRAB - .3, add(GB, { wL: wL(wind), cL: .15, lean: -.04, twist: -.15 }), 'io'], [T_GRAB, add(GB, { wL: wL(grip), cL: gripCurl, lean: .14, twist: .1 }), 'snap'],
    [6, add(GB, { wL: wL(grip), cL: gripCurl, lean: .14, twist: .1 })]];
}
const walkX = T => KX0 + (0 - KX0) * (1 - (1 - clamp(T / T_STOP, 0, 1)) ** 2);   // eases into the stop
function poseOnce(T) {
  cache.clear();
  G.root.visible = true; for (const k of HANDL) if (G.o[k]) G.o[k].visible = true;   // the drawn-hand shots hide them; the grip lock measures them
  G.root.position.copy(GPOS); HOME.G1 = [V3(), Math.PI / 2]; G.batonVisible = false;
  G.visor = { lock: T > T_GRAB - .4 ? 1 : .3, aim: [0, 0], scan: T < 1.5 ? .5 : 0, on: 1 };
  KEYS.G1 = guardKeys(); MOTION.begin(); MOTION.pose(G, T); G.root.updateMatrixWorld(true);
}
// grip lock: the neck is fixed, so the hand moves: measure the real fingers against the neck proxy, shift the wrist target, re-pose
function poseFrame(T) {
  HANDFIX.set(0, 0, 0); KC.root.position.set(walkX(T), 0, 0); KC.yaw = 0; KC.tilt = T < 2.2 ? .6 : 0; KC.update(T, { placeOnly: true });
  poseOnce(T);
  if (T >= T_GRAB) for (let it = 0; it < 3; it++) { const pts = ContactAudit.handPoints(G.o, 'L'), sdf = ContactAudit.sdfOf(KC.neck);
    if (ContactAudit.depth(pts, sdf, .002).worst === 0 && ContactGrip.fit(pts, sdf, { lock: [0, 0, 1], span: .01 }).shift.length() < .004) break;
    HANDFIX.sub(ContactGrip.fit(pts, sdf, { lock: [0, 0, 1], span: .05 }).shift); poseOnce(T); }
}
// staging: the curl that wraps this neck with this hand (searched on the real hand, like the demo's fitGrip)
{ let best = null; for (const c of [.4, .55, .7]) { gripCurl = c; KC.root.position.set(0, 0, 0); KC.tilt = 0; poseFrame(T_GRAB + .2);
    const pts = ContactAudit.handPoints(G.o, 'L'), sdf = ContactAudit.sdfOf(KC.neck), f = ContactGrip.fit(pts, sdf, { lock: [0, 0, 1], span: .04 });
    if (!best || f.e < best.e) best = { c, e: f.e, pen: f.pen, gap: f.gap }; }
  gripCurl = best.c; console.log(`GRIP neck: curl ${best.c}  deepest ${(best.pen * 100).toFixed(1)} cm  tip gap ${(best.gap * 1000).toFixed(1)} mm`); }
window.QA = () => { const out = []; for (const e of ContactAudit.sweep(T_GRAB, 5.6, T => poseFrame(T), [{ name: 'neck (2D card)', points: () => ContactAudit.handPoints(G.o, 'L'), sdf: ContactAudit.sdfOf(KC.neck) }])) out.push(ContactAudit.fmt(e)); return { plan: [], contacts: out }; };
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  CB.root.visible = true; CB.night(T, { kael: 0, cell: 0 });
  poseFrame(T);
  const grabbed = T >= T_GRAB, d = Math.max(0, T - T_GRAB);
  const kx = walkX(T), walking = T < T_STOP + .15, phase = (kx - KX0) / R2.strideLen(sM);
  const ko = { pose: 'walk', pose2: 'relaxed', mix: walking ? ss2((T - T_STOP + .25) / .4) : 1, phase,
    face: grabbed ? 'shock' : (T > T_GRAB - .5 ? 'level' : 'level'), lookX: grabbed ? -.6 : 0, headTilt: grabbed ? -.06 * ss2(d / .2) : 0 };
  let sh = V3();
  if (T < 2.2) { const u = ss2(T / 2.2); lookF(V3(-3.9 + 1.2 * u, -2.2, 2.55), V3(-1.3 + 1.1 * u, .1, .85), 30); }
  else if (T < 3.6) { const u = ss2((T - 2.2) / 1.4); if (d > 0 && d < .25) sh = shake(T, .012 * (1 - d / .25)); lookF(V3(1.55 - .12 * u, -1.75, 1.5).add(sh), V3(0, -.3, 1.12).add(sh), 32); }
  else { const u = ss2((T - 3.6) / 2); const p = T - PULSE; if (p > 0 && p < .16) sh = shake(T, .006);
    const n = KC.anchor(0, GRAB_V); lookF(n.clone().add(V3(.5 - .05 * u, -.1, .06)).add(sh), n.clone().add(V3(0, -.06, .02)).add(sh), 36); }
  // the drawing is posed after the camera, so it turns with this view
  const HEAD = { headV: GG * sM, headR: sM };
  if (T >= 3.6) { G.root.visible = false; const p = T - PULSE; ko.grab = { at: [0, GRAB_V], r: GRAB_R, squeeze: p > 0 ? 1 : 0, ...HEAD }; ko.face = 'shock'; ko.faceOver = p > 0 ? { squint: .35 } : null; }
  else if (grabbed) { ko.grab = { at: [0, GRAB_V], r: GRAB_R, squeeze: 0, ...HEAD };   // medium: the hand and forearm on his throat are drawn; the guard (in front of the card) hides where the arm starts
    for (const k of HANDL) if (G.o[k]) G.o[k].visible = false; }
  KC.update(T, ko); G.root.updateMatrixWorld(true);
  tkInk2Tick(T); grade(T, 0);
  const g = cv.getContext('2d');
  if (T >= 3.6) { const hp = S2(KC.anchor(0, GRAB_V)); PF.strainLines(g, hp[0] - 120 * PX, hp[1] - 60 * PX, 110 * PX, T > PULSE - .1 ? .9 : .45, T, 5);
    const p = T - PULSE; if (p >= 0 && p < .07) PF.lineFlash(g, w, h, p < .034 ? 'neg' : 'paper'); }
  if (!(T - PULSE >= 0 && T - PULSE < .07)) { finishFx(g, T); paperFx(g, T, 1); }
};
window.renderFrame.pose = T => poseFrame(T);
window.renderFrame(0); window.DUR = 5.6; window.READY = true;
}
