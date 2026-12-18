// demo_fixes (2026-12-18): a 10 s proof for the user of three fixes, in the tartarus corridor, Kirito in jumpsuit_417.
//  S1 0-3.0   high three-quarter establishing wide: his walk keys go straight through a steel pipe; the collision solver
//             (src/animation/CollisionConstraintSolver.js, body vs set every frame) takes his body round it.
//  S2 3.0-5.4 a grip from geometry (src/animation/ContactGrip.js): the mug's rest place is derived from his hand at the contact frame,
//             the fingers wrap its radius, then the mug rides the palm frame; no guessed coordinates, nothing through the palm.
//  S3 5.4-10  power squeeze (lib/powerFX417.js, docs/REF_100G_BREAKDOWN.md §10a): low hero angle, then the hand insert; two pulses of
//             line negative + paper flash, the pipe dents one step per pulse, micro shake, strain lines, focus lines, a punch-in.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/warden.js
//#include sets/tartarus_corridor.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include lib/powerFX417.js
//#include src/animation/ContactGrip.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include src/scene/ContactAudit.js
{
const w = 1280, h = 720;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const ss2 = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0] });
K.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
tkWarp(K, .045, [K.o.head]);
const MOTION = new ProceduralAnimeMotionPipeline();
const PF = powerFX417();
const { S2, PX, shake, vignette } = tkOverlay(w, h);
const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
// ---------------------------------------------------------------- props (one group so SceneCollision registers them as a set)
const KX = -1.0, PIPE_R = .05, CUP_R = .042, CUP_H = .12;
const steel = cel417('#9aa1ab', '#2a2e36', '#626873', .9, tkPlate('#8d939b', 41)), crateM = cel417('#7a6a52', '#2a2018', '#4e4234', .6, tkPlate('#8a7a62', 43));
const pipeGeo = () => new THREE.CylinderGeometry(PIPE_R, PIPE_R, 4.2, 48, 160).rotateX(Math.PI / 2);
const props = new THREE.Group(); scene.add(props);
const pipeA = M(pipeGeo(), steel, .006); props.add(pipeA); pipeA.position.set(KX - 1.6, 0, 2.1);   // S1 obstacle on his line
const pipeB = M(pipeGeo(), steel, .006); props.add(pipeB);                                       // S3 squeeze pipe, placed from the grip
for (const p of [pipeA, pipeB]) for (const z of [.04, 4.16]) { const f = M(new THREE.CylinderGeometry(.11, .11, .08, 24).rotateX(Math.PI / 2), steel, .006); p.add(f); f.position.z = z - 2.1; }
const crate = M(new THREE.BoxGeometry(.36, .36, 1), crateM, .008); props.add(crate);
pipeA.name = 'pipe'; pipeA.children.forEach(f => { f.name = 'pipe'; }); pipeB.name = 'squeeze pipe'; crate.name = 'crate';
const cupM = cel417('#e8e4da', '#6f6a62', '#b2ada3', .8), cup = M(new THREE.CylinderGeometry(CUP_R, CUP_R * .88, CUP_H, 32).rotateX(Math.PI / 2), cupM, .005);
const tea = new THREE.Mesh(new THREE.CircleGeometry(CUP_R * .9, 24), cel417('#6b3f22', '#2a160a', null, 0)); cup.add(tea); tea.position.z = CUP_H / 2 - .012; cup.name = 'cup';
const lampA = new THREE.PointLight(0xffc27a, 6, 5, 1.6); lampA.position.set(KX + .2, .9, 2.3); scene.add(lampA);
const lampB = new THREE.SpotLight(0xffd9a8, 14, 6, .5, .6, 1.4); lampB.position.set(KX + .9, -1.4, 2.6); lampB.castShadow = true; scene.add(lampB, lampB.target);
tkInk2(scene);
// ---------------------------------------------------------------- shots
const yawFwd = 0, base = { hz: .9, LH: [.04, .24, .72], RH: [.04, -.24, .72] };
const use = (x, y, keys) => { K.root.visible = true; K.root.position.set(x, y, 0); K.root.rotation.set(0, 0, 0); HOME.K[1] = yawFwd; KEYS.K = typeof keys === 'function' ? keys() : keys; };   // keys may be a factory: world targets need the root placed first
const wHand = v => { const l = v.clone().sub(K.root.position).divideScalar(K.scale); return [l.x, l.y, l.z, 1]; };
const T_CUP = 3.62, T_PIPE = 6.05, PULSES = [7.3, 8.7], T_PUNCH = 8.1;
let APPROACH = V3();   // set by the staging pass: horizontal direction from the cup to the palm at contact
let cupCurl = ContactGrip.curlFor(CUP_R), pipeCurl = ContactGrip.curlFor(PIPE_R);   // let: the staging pass refits the curl on the real hand
const SH = {};
SH.s1 = (T, u) => {   // walk; keys straight through pipe A
  use(KX - 3.0, 0, [[0, tkAt(0, base)], ...tkWalk(.2, 0, 6, .5, .45, base, .1, .1), [3.0, tkAt(3.0, base)]]);
  K.face = 'normal, level, dash';
  const d = ss2(u / 3);
  lookF(V3(KX - 5.9 + .7 * d, -2.55, 3.45), V3(KX - 1.6 + .4 * d, .3, .55), 29.4);
  return { set: 'corridor', cap: '1. Тело не проходит сквозь предметы: ключи ведут сквозь трубу, движок обводит' };
};
const cupKeys = () => { const reach = V3(KX + .44, .28, .87), lift = V3(KX + .3, .2, 1.16);
  const pose = (e) => tkAt(0, { ...base, ...e });
  const hover = reach.clone().addScaledVector(APPROACH, .09).add(V3(0, 0, .03));   // side approach: the open hand comes in along the palm normal
  return [[0, pose({})], [3.25, pose({ hyw: .25 })], [T_CUP - .28, pose({ lean: .16, hp: .08, hyw: .28, wL: wHand(hover), cL: .12 }), 'io'], [T_CUP, pose({ lean: .22, hp: .12, hyw: .3, wL: wHand(reach), cL: cupCurl * .55 }), 'out'], [T_CUP + .12, pose({ lean: .22, hp: .12, hyw: .3, wL: wHand(reach), cL: cupCurl })],
    [4.45, pose({ lean: .04, hp: -.05, hyw: .2, wL: wHand(lift), cL: cupCurl }), 'io'], [5.4, pose({ lean: .03, hp: -.08, hyw: .15, wL: wHand(lift.clone().add(V3(0, 0, .01))), cL: cupCurl })]]; };
SH.s2 = (T, u) => {
  use(KX, 0, cupKeys);
  K.face = T < 3.4 ? 'normal, level, dash' : 'normal, raised, dash';
  const d = ss2(u / 2.4);
  lookF(V3(KX + 1.75 - .25 * d, 1.25 - .1 * d, 1.62), V3(KX + .28, .16, 1.02), 34);
  return { set: 'corridor', collision: { ignoreBounds: true }, cap: '2. Хват по геометрии руки: кружка в пальцах, не сквозь ладонь' };
};
const HANDFIX = V3();   // grip lock: per-frame correction of the wrist target so the fingers stay on the fixed pipe
const pipeKeys = () => { const grip = V3(KX + .43, -.3, 1.1).add(HANDFIX), cupHold = V3(KX + .3, .2, 1.17);
  const pose = (e) => tkAt(0, { ...base, wL: wHand(cupHold), cL: cupCurl, ...e });
  return [[0, pose({})], [5.6, pose({ hyw: -.2 })], [T_PIPE, pose({ hyw: -.25, lean: .1, wR: wHand(grip), cR: pipeCurl * .5 }), 'out'], [T_PIPE + .1, pose({ hyw: -.25, lean: .1, wR: wHand(grip), cR: pipeCurl })],
    [10, pose({ hyw: -.25, lean: .1, wR: wHand(grip), cR: pipeCurl })]]; };   // a grip on a fixed prop: the body does not move the hand
SH.s3 = (T, u) => {
  use(KX, 0, pipeKeys);
  const pp = PF.pulse(T, PULSES);
  K.face = T < 6.6 ? 'normal, frown, dash' : 'normal, frown, grim';
  if (T < 6.6) { const d = ss2(u / 1.2); lookF(V3(KX + 1.0 + .1 * d, -.95, .62), V3(KX + .12, -.1, 1.38), 33); }
  else { const g0 = GRIP.c.clone(), dir = V3(.55, -1, .1).normalize(), dist = T < T_PUNCH ? .95 - .04 * ss2((T - 6.6) / 1.5) : .8 - .03 * ss2((T - T_PUNCH) / 1.9);
    const sh = pp.shake ? shake(T, .006) : V3(); lookF(g0.clone().addScaledVector(dir, dist).add(sh), g0.clone().add(V3(0, 0, .03)).add(sh), 44); }
  return { set: 'corridor', collision: { ignoreBounds: true }, lockGrip: GRIP && T >= T_PIPE ? { side: 'R', prop: pipeB, lock: [0, 0, 1] } : null, pulse: pp, cap: '3. Сила: кадр-негатив + бумажная вспышка, металл мнётся рывками' };
};
const SHOTS = [['s1', 0, 3.0], ['s2', 3.0, 5.4], ['s3', 5.4, 10.0]];
// ---------------------------------------------------------------- pose a frame (no drawing)
const KF = { face: 'normal, level, dash' };
function poseOnce(T) {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1];
  K.display('', 0); K.bandOn = true;
  const r = SH[S[0]](T, T - S[1]); r.id = S[0];
  CB.night(T, { kael: 0, cell: 0 });
  K.face = Object.assign({}, typeof K.face === 'string' ? tkFaceWords ? tkFaceWords(K.face) : K.face : K.face, tkSaccade(T));
  SceneCollision.beginFrame(); MOTION.begin(); MOTION.pose(K, T);
  SceneCollision.enforce(T, Object.assign({ shot: r.id }, r.collision || {}));
  return r;
}
// grip lock (a hand holding a FIXED prop): measure the real hand against the prop, move the wrist target by the opposite of the fit, re-pose
function poseFrame(T) {
  HANDFIX.set(0, 0, 0); let r = poseOnce(T);
  for (let it = 0; it < 3 && r.lockGrip; it++) { const L = r.lockGrip;
    const pts = ContactAudit.handPoints(K.o, L.side), sdf = ContactAudit.sdfOf(L.prop);
    if (ContactAudit.depth(pts, sdf, .002).worst === 0) break;   // nothing inside: done
    HANDFIX.sub(ContactGrip.fit(pts, sdf, { lock: L.lock, span: .04 }).shift); r = poseOnce(T); }
  return r;
}
// ---------------------------------------------------------------- staging from the pose (ContactGrip c): props placed where the hand is at contact
let GRIP = null, CUPREL = null;
SceneCollision.enabled = false;
// the grip is FITTED on the real posed hand (ContactGrip.fit over ContactAudit.handPoints): no vertex of palm, fingers or thumb inside,
// fingertips on the surface; the curl is searched too. The analytic wrapCentre is only the first guess.
function fitGrip(T, side, prop, setCurl, c0, lock, support = null) {
  let best = null;
  for (const dc of [-.2, -.12, -.06, 0, .06, .12]) { const c = Math.min(1, Math.max(0, c0 + dc)); setCurl(c); poseFrame(T);
    const F = ContactGrip.frame(K.o, side), P = ContactGrip.placeFromGrip(F, prop === cup ? CUP_R : PIPE_R);
    prop.position.set(P.c.x, P.c.y, prop === cup ? P.c.z : 2.1); prop.quaternion.identity(); prop.updateMatrixWorld(true);
    const sd0 = ContactAudit.sdfOf(prop), bottom = prop.position.z - CUP_H / 2, sdf = support ? q => Math.min(sd0(q), q.z - bottom) : sd0;   // support: the crate top under the cup is solid too
    const r = ContactGrip.fit(ContactAudit.handPoints(K.o, side), sdf, { lock, span: .08 });
    if (!best || r.e < best.e) best = { ...r, c, pos: prop.position.clone().add(r.shift) }; }
  setCurl(best.c); prop.position.copy(best.pos); prop.updateMatrixWorld(true); poseFrame(T);
  console.log(`GRIP ${prop.name}: curl ${best.c.toFixed(2)}  deepest vertex ${(best.pen * 100).toFixed(1)} cm  tip gap ${(best.gap * 1000).toFixed(1)} mm`);
  return best;
}
{ fitGrip(T_CUP + .12, 'L', cup, c => { cupCurl = c; }, cupCurl, [0, 0, 0], 'crate');
  const F = ContactGrip.frame(K.o, 'L'), top = cup.position.z - CUP_H / 2; crate.scale.z = top; crate.position.set(cup.position.x + .06, cup.position.y + .05, top / 2);
  CUPREL = ContactGrip.attach(cup, F); globalThis.CUP_REST = cup.position.clone();
  APPROACH = F.pc.clone().sub(cup.position).setZ(0).normalize(); }
{ fitGrip(T_PIPE + .1, 'R', pipeB, c => { pipeCurl = c; }, pipeCurl, [0, 0, 1]);
  GRIP = { c: V3(pipeB.position.x, pipeB.position.y, ContactGrip.frame(K.o, 'R').pc.z) }; lampB.target.position.copy(GRIP.c); }
SceneCollision.enabled = true;
// the authoring pass: keys that lead into a prop are reported and bent around it (SceneCollision.plan)
const PLAN = SceneCollision.plan(SHOTS, T => { cup.position.copy(globalThis.CUP_REST); poseOnce(T); });   // body path only: no grip lock needed
const CUP_REST = globalThis.CUP_REST;
// QA: grip gaps (mean fingertip distance to the surface) at a few held frames; printed to the render log
window.QA = () => { const H = sd => () => ContactAudit.handPoints(K.o, sd), B = () => ContactAudit.bodyPoints(K);
  const pairs = [{ name: 'cup', points: () => [...H('L')(), ...H('R')()], sdf: ContactAudit.sdfOf(cup) }, { name: 'pipe', points: B, sdf: ContactAudit.sdfOf(pipeA) },
    { name: 'squeeze pipe', points: B, sdf: ContactAudit.sdfOf(pipeB) }, { name: 'crate', points: B, sdf: ContactAudit.sdfOf(crate) }];
  const out = []; for (const [id, t0, t1] of SHOTS) for (const e of ContactAudit.sweep(t0, t1, T => { renderFrame.pose(T); }, pairs)) out.push(ContactAudit.fmt(e, id));
  return { plan: PLAN, contacts: out }; };
// ---------------------------------------------------------------- frame
function placeCup(T) { cup.userData.held = T >= T_CUP + .12; if (cup.userData.held) ContactGrip.follow(cup, ContactGrip.frame(K.o, 'L'), CUPREL); else { ContactGrip.release(cup); cup.position.copy(CUP_REST); cup.quaternion.identity(); cup.scale.set(1, 1, 1); cup.updateMatrixWorld(true); } }
window.renderFrame = T => {
  const r = poseFrame(T);
  CB.root.visible = true;
  // the mug: at rest before contact, then it rides the palm frame
  placeCup(T);
  // the pipe dent: one step per pulse (depth 0 -> .16 -> .3), the grip height
  const pp = r.pulse || { k: -1 }; const steps = [0, .3, .5], bul = [0, .16, .3];
  PF.dentPipe(pipeB.geometry, PIPE_R, GRIP.c.z - 2.1, steps[pp.k + 1], bul[pp.k + 1]);
  // fingers sink with the metal on each pulse
  tkInk2Tick(T);
  grade(T, 0);
  const g = cv.getContext('2d');
  if (r.id === 's3' && T >= 6.6) {
    const hp = S2(GRIP.c);
    const since = pp.k >= 0 ? pp.age : 9;
    PF.focusLines(g, hp[0], hp[1], 300 * PX, pp.k >= 0 ? Math.max(0, .4 - since * .45) : 0, 7 + pp.k);
    PF.strainLines(g, hp[0] + 40 * PX, hp[1] - 10 * PX, 120 * PX, T > 6.8 ? .85 : 0, T, 4);
    if (pp.k >= 0) PF.crumbs(g, hp[0], hp[1] + 20 * PX, 90 * PX, since, 9 + pp.k);
    if (pp.flash) PF.lineFlash(g, w, h, pp.flash);
  }
  if (!(r.pulse && r.pulse.flash)) { finishFx(g, T); paperFx(g, T, 1); }
  // caption (demo only): what this shot proves
  if (r.cap) { g.save(); g.font = `700 ${22 * PX}px "DejaVu Sans", sans-serif`; const tw = g.measureText(r.cap).width; g.fillStyle = 'rgba(8,9,14,.72)'; g.fillRect(24 * PX, h - 70 * PX, tw + 32 * PX, 44 * PX);
    g.fillStyle = '#f2f0ea'; g.fillText(r.cap, 40 * PX, h - 40 * PX); g.restore(); }
};
window.renderFrame.pose = T => { poseFrame(T); placeCup(T); };
window.renderFrame(0); window.DUR = 10; window.READY = true;
}
