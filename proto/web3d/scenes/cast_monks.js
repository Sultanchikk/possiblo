// Cast study: the temple monks (monk_extra, 8 seeds in two seated rows) next to Kirito in his novice robe (kiritoRobe417, the main model),
// plus the hop and the pigeon with its falling feather (STUDIO417). Same stage and light as cast_yuna (lib/castStudyMonk417.js monkStage417).
//   0-4 turnaround of the seated rows (front, 3/4, profile, back); 4-7 front-row close-ups (4 shut, 5 open + heads turn, 6 wide + o);
//   7-8 back-row close-ups (eyes open); 8-10 walk, stop, turn (two monks + Kirito standing); 10-11.6 the hop (all eight, staggered;
//   Kirito does not move); 11.6-14 the pigeon on a rafter takes off through the high window (12.1), a feather spirals to the floor.
// Stills: node render3d.mjs cast_monks --stills <dir> 0.5 1.5 2.5 3.5 4.2 4.7 5.3 5.8 6.3 6.8 7.3 7.8 8.6 9.3 9.9 10.2 10.5 10.62 10.9 11.3 11.8 12.15 12.4 12.75 13.2 13.98
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include characters/monk_extra.js
//#include characters/pigeon417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = monkStage417(w, h);
// rafter, window, a beam for the pigeon
const wood = cel417('#5a3a24', '#22140a', '#3f2816', 0, tkFabric('#5a3a24', 881, { stains: 30, fade: 4, seams: [] }));
const rafter = new THREE.Mesh(new THREE.BoxGeometry(6, .16, .2), wood); rafter.position.set(1.4, 1.6, 2.3); rafter.castShadow = true; scene.add(rafter);
for (const x of [-1.6, 4.4]) { const post = new THREE.Mesh(new THREE.BoxGeometry(.22, .22, 4.6), wood); post.position.set(x, 1.6, 2.3); scene.add(post); }
const winT = texCanvas(512, 384, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fff6dc'); g.addColorStop(1, '#ffe2a8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#3a2414'; for (let i = 0; i <= 3; i++) c.fillRect(i * (W - 16) / 3, 0, 16, H); c.fillRect(0, 0, W, 16); c.fillRect(0, H - 16, W, 16); c.fillRect(0, H / 2 - 6, W, 12); });
const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshBasicMaterial({ map: winT })); win.position.set(3.4, 4.49, 3.0); win.rotation.x = Math.PI / 2; win.rotation.y = Math.PI; win.layers.enable(2); scene.add(win);
// cast
const FRONT = [-.35, .65, 1.65, 2.65], BACK = [-.85, .15, 1.15, 2.15];
const monks = [0, 1, 2, 3, 4, 5, 6, 7].map(i => monkExtra417('MK' + i, i, { home: [V3(i < 4 ? FRONT[i] : BACK[i - 4], i < 4 ? 0 : 1.15, 0), -Math.PI / 2] }));
const walkers = [1, 6].map(i => { const m = monkExtra417('MW' + i, i, { home: [V3(-1.0, i === 1 ? 0 : -.9, 0), 0] }); m.seated = false; m.root.visible = false; return m; });
monks.forEach((m, i) => { m.hops = [10.25 + [0, 3, 1, 5, 2, 6, 4, 7][i] * .05];
  const sit = KEYS[m.id][0][1], turn = (i % 2 ? -1 : 1) * (.35 + .1 * (i % 3));
  KEYS[m.id] = [[0, sit], [5.0, sit], [5.14, { ...sit, hyw: turn, hp: sit.hp - .05 }, 'back'], [6.0, { ...sit, hyw: turn * .9 }], [6.08, { ...sit, hyw: 0, hp: sit.hp - .1, shrug: .3 }, 'snap'], [6.9, { ...sit, hyw: 0 }], [14, sit]]; });
for (const m of walkers) { const base = { hz: .9, LH: [.12, .06, .86], RH: [.12, -.06, .87], cL: .5, cR: .5, calm: 1 };
  const k = [[0, tkAt(0, base)], [8.15, tkAt(0, base)]]; for (const [tt, p, e] of tkWalk(8.2, 0, 4, .3, .34, base)) k.push([tt, p, e]);
  const xe = 1.2; k.push([9.85, tkAt(xe, { ...base, lean: -.04 }), 'back'], [10.0, tkAtYaw(xe, .9, { ...base, LF: [xe - .02, .13], RF: [xe + .07, -.08] })], [10.4, tkAtYaw(xe, 1.57, { ...base, LF: [xe - .1, 0], RF: [xe + .1, 0] }), 'back']); KEYS[m.id] = k; }
// Kirito: seated in the front row, stands for the walk
const KSIT = P({ hz: .25, lean: .02, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6] });
const KW0 = { hz: .915, LH: [.06, .23, .704], RH: [.06, -.23, .704], calm: 1 }, Kk = [[0, KSIT], [7.99, KSIT], [8.0, tkAt(0, KW0)], [8.15, tkAt(0, KW0)]];
for (const [tt, p, e] of tkWalk(8.2, 0, 4, .34, .3, KW0)) Kk.push([tt, p, e]);
Kk.push([9.65, tkAt(1.36, { ...KW0, lean: -.04 }), 'back'], [9.9, tkAtYaw(1.36, .9, { ...KW0, LF: [1.34, .13], RF: [1.43, -.08] })], [10.25, tkAtYaw(1.36, 1.57, { ...KW0, LF: [1.26, 0], RF: [1.46, 0] }), 'back'], [10.3, KSIT]);
KEYS.K = Kk;
const KR = kiritoRobe417(t => (t >= 4 && t < 8 ? { state: 'serious', open: 0 } : { state: 'serious', open: t < 8 ? 0 : 1, ...kiritoSaccade417(t) }), { legs: t => t >= 8 && t < 10.3 ? 'stand' : 'cross' });
const pg = pigeon417({ perch: V3(3.2, 1.6, 2.4), exit: V3(3.45, 4.7, 3.0), t0: 12.1, dur: 1.3, seed: 7 });
const fe = featherFall417({ from: V3(3.22, 1.55, 2.38), to: V3(3.5, .75, 0), t0: 12.25, dur: 1.7, seed: 3 });
const yawFor = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
window.renderFrame = t => {
  cache.clear();
  const walk = t >= 8 && t < 10.3, y = walk ? 0 : yawFor(t);
  HOME.K = walk ? [V3(-1.0, .9, 0), 0] : [V3(-1.35, 0, 0), t < 4 ? y : -Math.PI / 2];
  monks.forEach((m, i) => { m.root.visible = !walk && !(t >= 7 && t < 8 && i < 4); HOME[m.id][1] = t < 4 ? y : -Math.PI / 2;   // 7-8: the front row steps out of the back-row close-ups
    const air = monkHop417(m.hops, t).air;
    m.eyes = air > .02 ? 'wide' : t >= 5 && t < 6 ? 'open' : t >= 6 && t < 7 ? 'wide' : t >= 7 && t < 8 ? 'open' : 'shut';
    m.mouth = air > .02 || (t >= 6 && t < 7) ? 'o' : null; m.gaze = t >= 5 && t < 6 ? [(m.id.slice(2) % 2 ? -1 : 1) * .6, 0] : [0, 0]; });
  walkers.forEach(m => { m.root.visible = walk; m.eyes = 'open'; });
  SceneCollision.beat = { disableSeparation: true };   // seated rows sit close by design; no body touches another
  for (const m of walk ? walkers : monks) if (m.root.visible) tkPose(m, t);
  KR.draw(t); pg.update(t); fe.update(t);
  const vis = t >= 11.6; pg.root.visible = vis; fe.root.visible = vis && t >= 12.25; rafter.visible = vis;
  // cameras
  if (t < 4) look(V3(.45, -5.6, 1.5), V3(.45, .5, .45), 30);
  else if (t < 7) { const pair = Math.floor((t - 4) / .5) % 2, xs = pair ? [1.65, 2.65] : [-.35, .65], cx = (xs[0] + xs[1]) / 2, hz = monks[pair ? 2 : 0].W ? monks[pair ? 2 : 0].W.hc.z : .9;
    look(V3(cx, -1.75, hz + .05), V3(cx, 0, hz - .05), 34); }
  else if (t < 8) { const pair = t < 7.5 ? 0 : 1, xs = pair ? [1.15, 2.15] : [-.85, .15], cx = (xs[0] + xs[1]) / 2, hz = monks[4 + pair * 2].W ? monks[4 + pair * 2].W.hc.z : .9;
    look(V3(cx, -.55, hz + .06), V3(cx, 1.15, hz - .05), 34); }
  else if (walk) look(V3(.4, -4.6, 1.0), V3(.4, 0, .8), 30);
  else if (t < 11.6) look(V3(.45, -4.4, 1.3), V3(.45, .5, .6), 30);
  else if (t < 12.3) look(V3(2.35, 1.2, 2.72), V3(3.2, 1.75, 2.5), 34);   // the pigeon on the rafter, close
  else if (t < 13.55) { const p = pg.pos(t).p; look(V3(2.45, .1, 2.95), p.clone().lerp(V3(3.4, 4.49, 3.0), .5), 30); }   // the bird and the high window it flies out of   // the flight, the camera pans with it
  else look(V3(3.15, .2, .5), V3(3.5, .75, .02), 32);   // the feather landed on the floor
  grade(t, 0);
};
window.renderFrame(0); window.DUR = 14; window.READY = true;
}
