// Paired cast study: nox_drone beside Kirito (STUDIO417). 0-3 turnaround at shoulder height (front, three-quarter, profile, back);
// 4 close calm, 5 intent (focus, laser at a target), 6 recoil (alarm, lid snaps open, hop back); 7-9 follows Kirito's walk, stops, turns to lens (happy).
// The paired stage needs an actor: a mute stand-in 'NDX' (no meshes) carries the drone's home, yaw and walk; the drone flies at its head point.
//#include lib/castStudy417.js
//#include characters/nox_drone.js
var DRN = null;
castStudy417({
  height: 1.4, kirito: { wear: .6, build: 'toned' },
  make: home => { DRN = noxDrone417('ND'); return tkActor(o => (J => J), { id: 'NDX', home }); },
  head: (a, W) => DRN.root.position.clone(),
  face: (a, st, t) => {
    const yaw = HOME.NDX[1], J = rig('NDX', t); a.root.updateMatrixWorld(true);
    const hip = a.root.localToWorld(J.hip.clone()), fwd = V3(Math.cos(yaw), Math.sin(yaw), 0);
    let pos = hip.clone().add(V3(0, 0, .55)), aim = pos.clone().add(fwd), mood = 'calm', laser = null, spin = 0;
    if (st === 'intent') { mood = 'grumpy'; const tg = pos.clone().add(fwd.clone().multiplyScalar(1.2)).add(V3(.3, 0, -.5)); aim = tg; laser = tg; }
    if (st === 'recoil') { mood = 'alarm'; const u = clamp((t - 6) / .25, 0, 1); pos.add(fwd.clone().multiplyScalar(-.12 * u)).add(V3(0, 0, .06 * Math.sin(Math.PI * u))); }
    if (t >= 7) { mood = t > 9 ? 'happy' : 'calm'; pos = hip.clone().add(V3(-.1, .35, .75)); aim = pos.clone().add(V3(1, 0, 0)); if (t > 8.9) aim = pos.clone().add(V3(0, -1, .1)); }
    DRN.update(t, { pos, aim, mood, laser, beep: st === 'recoil' ? .7 : 0, spin });
  },
});
