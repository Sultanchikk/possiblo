// Cast study: Nox's drone and sparring junk next to Kirito (c05, slim, jumpsuit worn .3) and Nox, on the castStudy417 stage under its light.
// 0 front lineup, 1 three-quarter, 2 close on the drone (screen 'bell', beep), 3 action (vacuum punches, fork up, a fist bot on its back, one with
// its cell torn out and sparking, toast launched, the drone lasers a spot on the deck). Production look (ink2, tkWarp, tkInk2).
//#include lib/castStudy417.js
//#include characters/nox.js
//#include characters/nox_drone.js
//#include characters/nox_robot.js
anime.ink2 = true;
const CS = castStudy417({ height: 1.75, kirito: { wear: .3, build: 'slim' }, make: home => nox417('NX', { home }),
  poses: { neutral: tkAt(0, { hz: .88, lean: .06, cR: .72, cL: .5, RH: [.12, -.25, .7], LH: [.1, .25, .7] }) },
  face: (a, st, t) => { a.face = 'normal, level, dash'; a.wrenchAt = 'R'; } });
const VAC = vacuumFists417('VAC'), FORK = forkliftMean417('FORK'), FB = [0, 1, 2].map(s => fistBot417('FB' + s, { seed: s })), TST = toaster417('TST'), DR = noxDrone417('ND');
const crate = new THREE.Mesh(new THREE.BoxGeometry(.5, .4, .45), cel417('#8a6a44', '#2e1e0e', '#5e4428', 0, tkPlate('#8a6a44', 7501, { chips: 20 }))); crate.position.set(2.0, -.9, .225); crate.castShadow = crate.receiveShadow = true; scene.add(crate);
for (const r of [VAC, FORK, ...FB, TST]) tkWarp(r, .035);
tkInk2(scene);
let CAMF = null; const _look = look; look = (...a) => CAMF ? _look(...CAMF()) : _look(...a);
const rf = window.renderFrame;
window.renderFrame = t => {
  const act = t >= 3, face = -Math.PI / 2, q = t >= 1 && t < 2 ? .55 : 0;   /* robots face the camera (-y); turned a little for the 3/4 view */
  VAC.pose({ x: -2.5, y: -.2, yaw: face + q + (act ? .5 : 0), armL: act ? .35 : 0, armR: act ? 1 : 0, tilt: 0, sw: 1, smoke: act ? .6 : 0 }, t);
  FORK.pose({ x: -4.3, y: .3, yaw: face + q + .25, fork: act ? 1 : .15, tilt: act ? -.06 : 0, wheel: t * .3 }, t);
  FB[0].pose({ x: 2.9, y: .4, yaw: face + q, armL: 0, armR: act ? .2 : 0, lean: 0, fall: act ? 1 : 0, smoke: act ? .8 : 0 }, t);
  FB[1].pose({ x: 4.1, y: .2, yaw: face + q - .2, armL: act ? 1 : 0, armR: act ? .3 : 0, lean: act ? .2 : 0, fall: 0, smoke: 0 }, t);
  FB[2].pose({ x: 5.3, y: .5, yaw: face + q + .2, armL: 0, armR: 0, lean: act ? -.1 : 0, fall: 0, smoke: act ? .4 : 0, broken: act ? 1 : 0 }, t);
  TST.pose({ x: 2.0, y: -.9, z: .45, yaw: face + q, lever: act ? 1 : 0, toastZ: act ? .45 : .0, glow: act ? 1 : .2 }, t);
  const dpos = t >= 2 && t < 3 ? V3(-.35, -.55, 1.55) : V3(-.3, -.5, 1.75);
  DR.update(t, { pos: dpos, aim: dpos.clone().add(V3(0, -2, 0)), mood: act ? 'happy' : 'calm', beep: t >= 2 && t < 3 ? 1 : 0, laser: act ? V3(.4, -.9, .005) : null });
  CAMF = t < 1 ? () => [V3(.2, -9.5, 2.0), V3(.2, 0, .85), 28]
    : t < 2 ? () => [V3(5.2, -8.0, 2.4), V3(.4, 0, .8), 28]
    : t < 3 ? () => { const p = DR.lensPos(); return [p.clone().add(V3(.25, -.75, .12)), p.clone().add(V3(0, 0, -.04)), 40]; }
    : () => [V3(-1.5, -7.5, 2.6), V3(.3, 0, .7), 26];
  rf(t < 3 ? (t < 2 ? 0 : 0) : 4.2);
};
window.renderFrame(0);
