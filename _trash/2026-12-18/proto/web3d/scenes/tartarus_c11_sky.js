// tartarus c11 block "sky" (included by scenes/tartarus_c11.js): s008-s009, Lyra's video message from her cockpit, seen on his phone.
// The cockpit (sets/cockpit.js) flies in daylight over an Earth city: the night space group is hidden, a sky dome, clouds, the city far below
// and a low sun replace it (SKY group, rotated for the barrel roll). Two police hover cruisers pass the canopy in s009.
// Camera: the dashboard selfie lens at the front right, looking back at the pilot seat (0, .5, .5) so the left canopy glass shows the sky.
const SKY = new THREE.Group(); scene.add(SKY); SKY.userData.noCollide = true;
{ const skyT = texCanvas(512, 512, (c, w2, h2) => { const gr = c.createLinearGradient(0, 0, 0, h2); gr.addColorStop(0, '#3f7fd6'); gr.addColorStop(.45, '#8fc3f2'); gr.addColorStop(.5, '#f3e6c9'); gr.addColorStop(.56, '#9aa7a0'); gr.addColorStop(1, '#3d4a44'); c.fillStyle = gr; c.fillRect(0, 0, w2, h2); });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false })); SKY.add(dome);
  // clouds: soft white puffs at several depths (they stream past: the ship flies +X)
  const cT = texCanvas(256, 128, (c, w2, h2) => { const r = rng(7); for (let i = 0; i < 18; i++) { const x = w2 * (.15 + .7 * r()), y = h2 * (.45 + .25 * r()), rr = 20 + 30 * r(), gr = c.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.7, 'rgba(250,250,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w2, h2); }
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(150,170,200,.35)'; c.fillRect(0, h2 * .62, w2, h2); });
  SKY.userData.clouds = []; const R = rng(41);
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, .5), new THREE.MeshBasicMaterial({ map: cT, transparent: true, depthWrite: false, fog: false })); const d = 18 + R() * 120, a = R() * Math.PI * 2;
    m.userData.base = V3(-60 + R() * 200, Math.cos(a) * d, -8 + Math.sin(a) * d * .4); m.scale.setScalar(10 + d * .25); SKY.add(m); SKY.userData.clouds.push(m); }
  // the city far below: blocks on a ground plane
  const city = new THREE.Group(); SKY.add(city); city.position.z = -140; SKY.userData.city = city;
  const bM = [cel417('#8c96a6', '#3a4050', null, .2), cel417('#a89c8e', '#4a4038', null, .2), cel417('#7d8a8f', '#30383c', null, .2)];
  city.add(new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), cel417('#5d6b5a', '#2a3028', null, 0)));
  for (let i = 0; i < 420; i++) { const x = (R() - .5) * 900, y = (R() - .5) * 900, hh = 8 + R() ** 2 * 70, b = new THREE.Mesh(new THREE.BoxGeometry(10 + R() * 18, 10 + R() * 18, hh), bM[i % 3]); b.position.set(x, y, hh / 2); city.add(b); }
  SKY.userData.sun = new THREE.DirectionalLight(0xfff0d8, 2.4); SKY.userData.sun.position.set(30, 40, 60); SKY.add(SKY.userData.sun); SKY.add(SKY.userData.sun.target);
  SKY.userData.hemi = new THREE.HemisphereLight(0xcfe4ff, 0x6a705e, 1.1); SKY.add(SKY.userData.hemi);
  SKY.traverse(m => { m.userData.noCollide = true; }); }
// the police hover cruisers (Earth, original): a wedge body, two lift pods, a red/blue light bar
const CRUISER = () => { const gq = new THREE.Group(); const body = cel417('#f2f2ee', '#3a3e48', '#9aa0ac', .4), dark = cel417('#262a33', '#0c0d10', null, .3);
  const hull = M(new THREE.BoxGeometry(4.2, 1.9, .9), body, .02); hull.position.z = .45; gq.add(hull);
  const nose = M(new THREE.BoxGeometry(1.2, 1.7, .5), body, .02); nose.position.set(2.4, 0, .3); gq.add(nose);
  const cab = M(new THREE.BoxGeometry(1.8, 1.5, .6), dark, .015); cab.position.set(.2, 0, 1.15); gq.add(cab);
  const stripe = M(new THREE.BoxGeometry(4.25, 1.95, .14), cel417('#2c4ea8', '#101a3a', null, .3), .006); stripe.position.z = .5; gq.add(stripe);
  for (const sy of [1, -1]) { const pod = M(new THREE.CylinderGeometry(.5, .6, .35, 16).rotateX(Math.PI / 2), dark, .015); pod.position.set(-1.2, sy * 1.25, .05); gq.add(pod); }
  gq.userData.red = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, .14), new THREE.MeshBasicMaterial({ color: hex('#ff2a2a').multiplyScalar(2), toneMapped: false })); gq.userData.red.position.set(.2, .35, 1.5);
  gq.userData.blue = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, .14), new THREE.MeshBasicMaterial({ color: hex('#2a6aff').multiplyScalar(2), toneMapped: false })); gq.userData.blue.position.set(.2, -.35, 1.5);
  for (const m of [gq.userData.red, gq.userData.blue]) { m.layers.enable(2); gq.add(m); }
  gq.traverse(m => { m.userData.noCollide = true; }); scene.add(gq); gq.visible = false; return gq; };
const COPS = [CRUISER(), CRUISER()];
const SIREN = [new THREE.PointLight(hex('#ff2a2a'), 0, 4, 1.5), new THREE.PointLight(hex('#2a6aff'), 0, 4, 1.5)]; for (const l of SIREN) CP.root.add(l);
const LICENCE = new THREE.Mesh(new THREE.PlaneGeometry(.16, .1), new THREE.MeshBasicMaterial({ map: texCanvas(256, 160, (c, w2, h2) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#2b3a6e'; c.fillRect(0, 0, w2, 34);
  c.fillStyle = '#fff'; c.font = '700 22px "DejaVu Sans"'; c.fillText('PILOT LICENCE', 12, 25); c.fillStyle = '#8a95a8'; c.fillRect(14, 48, 60, 74); c.fillStyle = '#333'; c.font = '16px "DejaVu Sans Mono"'; c.fillText('L. VOSS', 90, 66); c.fillText('CLASS: ALL', 90, 92);
  c.save(); c.translate(170, 118); c.rotate(-.25); c.strokeStyle = 'rgba(200,30,30,.85)'; c.lineWidth = 5; c.strokeRect(-70, -22, 140, 44); c.fillStyle = 'rgba(200,30,30,.9)'; c.font = '900 26px "DejaVu Sans"'; c.textAlign = 'center'; c.fillText('APPROVED', 0, 10); c.restore(); }), side: THREE.DoubleSide }));
CP.root.add(LICENCE); LICENCE.position.set(.62, .62, 1.62); LICENCE.rotation.set(Math.PI / 2, -1.25, 0); LICENCE.visible = false;
globalThis.c11ResetSky = () => { for (const c of COPS) c.visible = false; for (const l of SIREN) l.intensity = 0; LICENCE.visible = false; SKY.rotation.set(0, 0, 0); };
// daylight over the cockpit: hide the night space, the sky group rolls with the barrel roll (the world turns, the cockpit stays)
function dayCockpit(T, roll = 0) {
  CP.light(T, { instr: .7, alarm: 0, engine: .7, station: false, dome: 0 });
  CP.space.visible = false; scene.background = hex('#8fc3f2'); scene.fog = null;
  SKY.rotation.set(roll, 0, 0); SKY.position.set(0, 0, 0);
  for (const m of SKY.userData.clouds) { const b = m.userData.base; m.position.set(((b.x - T * 45) % 260 + 260) % 260 - 80, b.y, b.z); m.quaternion.copy(cam.quaternion); }
  SKY.userData.city.position.x = -((T * 45) % 30);
  CP.doodle(T, .6);
  tkLook(new THREE.Color(1.04, 1.0, .94), [.55, .55, .7], .15);
}
// the phone frame: the message plays inside a dark bezel with a thin UI (sender, progress); the video spins out on the barrel roll
function phoneUI(T, t0, t1, a = 1) {
  const p = clamp((T - t0) / (t1 - t0), 0, 1), b = 26 * PX;
  g.save(); g.fillStyle = '#0b0c10'; g.fillRect(0, 0, w, b); g.fillRect(0, h - b, w, b); g.fillRect(0, 0, b, h); g.fillRect(w - b, 0, b, h);
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2 * PX; g.strokeRect(b, b, w - 2 * b, h - 2 * b);
  g.fillStyle = 'rgba(10,12,16,.55)'; g.beginPath(); g.roundRect(b + 18 * PX, b + 16 * PX, 230 * PX, 46 * PX, 23 * PX); g.fill();
  g.fillStyle = '#7fe0c8'; g.beginPath(); g.arc(b + 41 * PX, b + 39 * PX, 14 * PX, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.font = `700 ${22 * PX}px "DejaVu Sans"`; g.textBaseline = 'middle'; g.fillText('LYRA', b + 64 * PX, b + 39 * PX);
  g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(b + 30 * PX, h - b - 30 * PX, w - 2 * b - 60 * PX, 5 * PX); g.fillStyle = '#7fe0c8'; g.fillRect(b + 30 * PX, h - b - 30 * PX, (w - 2 * b - 60 * PX) * p, 5 * PX);
  g.restore();
}
const sitPilot = (e = {}) => tkAt(0, { hz: .56, lean: .12, hp: .05, LF: [.45, .14], RF: [.45, -.14], LH: [.4, .12, .8], RH: [.3, -.2, .62], idle: 1, ...e });
const camSelfie = (T, k = 0) => lookF(V3(1.45, .38 + .02 * Math.sin(T * 7), 1.38 + .015 * Math.sin(T * 11)), V3(-.05, .5, 1.14), 30 + 4 * k);
// ---------------------------------------------------------------- s008 (18.4-19.9) "Lyra is flying again.": she winks into the message; the licence on the visor; the barrel roll spins the video out
const T8W = 18.95, T8R = 19.3;
SH.c11_s008 = (T, u) => {
  const roll = T < T8R ? 0 : 2 * Math.PI * eio((T - T8R) / .6);
  dayCockpit(T, roll); LICENCE.visible = true;
  const stick = CP.stick.clone();
  stage(LY, 0, .5, 0);
  const g0 = sitPilot({ wR: wHand(LY, stick.clone().add(V3(-.07, 0, .07))), cR: 1 }), g1 = sitPilot({ lean: .18, hyw: .25, LH: [.42, .2, 1.32], cL: .1, wR: wHand(LY, stick.clone().add(V3(-.07, 0, .07))), cR: 1 });
  const gRoll = sitPilot({ lean: .05, roll: -.35, LH: [.35, .25, .9], cL: .9, wR: wHand(LY, stick.clone().add(V3(-.07, -.04, .07))), cR: 1 });
  use(LY, 0, .5, 0, [[0, g0], [18.7, g1, 'io'], [T8W + .25, g1], [T8R, gRoll, 'snap'], [19.9, { ...gRoll, roll: .2 }, 'io']]);
  LY.face = T > T8W && T < T8W + .22 ? 'happy, level, smirk' : 'normal, level, smirk'; LY.live = { open: 0, gaze: [0, 0] };
  // the video spins with the roll: the whole frame tilts with the world at the end (the selfie lens rolls with the ship)
  camSelfie(T); if (T > T8R) cam.rotateZ(-.15 * Math.sin(Math.PI * clamp((T - T8R) / .6, 0, 1)));
  return { set: 'cockpit', also: ['sky'], collision: { allowCollisionPairs: [['LY.handR', '*.*']] },
    after: () => { phoneUI(T, 18.4, 21.58); const k = ss((T - 18.55) / .12) * (1 - ss((T - 19.75) / .12));
      g.save(); g.translate(w * .74, h * .2); g.rotate(-.12); g.strokeStyle = `rgba(210,40,40,${.9 * k})`; g.lineWidth = 7 * PX; g.strokeRect(-190 * PX, -42 * PX, 380 * PX, 84 * PX); g.restore();
      chalkS('LICENSED PILOT', .74, .2, 50, k, 'rgba(255,90,80,', -.12); } };
};
// ---------------------------------------------------------------- s009 (19.9-21.58) "Legally, this time. Mostly.": she slips between two police cruisers; the speed past the red line; a shrug
const T9S = 20.9;
SH.c11_s009 = (T, u) => {
  dayCockpit(T + 2, .05 * Math.sin(T * 3));
  const stick = CP.stick.clone();
  stage(LY, 0, .5, 0);
  const fly = sitPilot({ lean: .2, wR: wHand(LY, stick.clone().add(V3(-.07, 0, .07))), cR: 1, LH: [.4, .14, .82], cL: .9 });
  const shrug = sitPilot({ lean: .05, shrug: .9, hp: -.1, hyw: .2, wR: wHand(LY, stick.clone().add(V3(-.07, 0, .07))), cR: 1, LH: [.3, .35, 1.0], cL: .1 });
  use(LY, 0, .5, 0, [[0, fly], [20.4, { ...fly, roll: .15 }, 'io'], [20.7, { ...fly, roll: -.12 }, 'io'], [T9S, shrug, 'out'], [21.35, { ...shrug, shrug: .7 }, 'io']]);
  LY.face = T < T9S ? 'happy, level, smirk' : 'happy, raised, smirk'; LY.live = { gaze: T < T9S ? [-.4, 0] : [0, 0] };
  // two cruisers come up on both sides of the canopy, sirens on, then drop back (they give up)
  const pass = clamp((T - 19.95) / 1.1, 0, 1);
  COPS.forEach((c, i) => { const sd = i ? -1 : 1, x = lerp(-9, 14, eio(pass)) + (i ? -2 : 0), z = .9 + .3 * Math.sin(T * 2 + i);
    c.visible = true; c.position.set(x, sd * (5.2 + 1.5 * pass), z + .6); c.rotation.set(sd * .12, 0, 0); c.scale.setScalar(.8); const on = Math.floor(T * 8 + i) % 2;
    c.userData.red.visible = !!on; c.userData.blue.visible = !on; });
  // the sirens wash over her from both sides of the canopy while the cruisers are alongside (the lens looks back, the cars stay off screen)
  const along = Math.sin(Math.PI * clamp((T - 20.0) / .9, 0, 1)), fl = Math.floor(T * 8) % 2;
  SIREN[0].position.set(.5, 1.0, 1.4); SIREN[1].position.set(.5, -.2, 1.4); SIREN[0].intensity = 6 * along * fl; SIREN[1].intensity = 6 * along * (1 - fl);
  const spd = Math.round(lerp(280, 345, ss((T - 20.6) / .6))), red = spd > 320;
  CP.hud({ on: true, n: spd, label: 'KM/H', col: red ? 'rgba(255,90,70,.95)' : undefined, brackets: [] });
  camSelfie(T, 0);
  return { set: 'cockpit', also: ['sky'], collision: { allowCollisionPairs: [['LY.handR', '*.*']] },
    after: () => { phoneUI(T, 18.4, 21.58);
      // the speed readout as a dashboard insert: the needle nudges past the red line
      const cx = w * .82, cy = h * .76, R = 70 * PX, a0 = Math.PI * .8, a1 = Math.PI * 2.2, v = clamp((spd - 200) / 160, 0, 1);
      g.save(); g.fillStyle = 'rgba(10,12,16,.75)'; g.beginPath(); g.arc(cx, cy, R + 14 * PX, 0, 7); g.fill();
      g.lineWidth = 8 * PX; g.strokeStyle = 'rgba(230,230,230,.8)'; g.beginPath(); g.arc(cx, cy, R, a0, a0 + (a1 - a0) * .75); g.stroke(); g.strokeStyle = 'rgba(255,70,60,.95)'; g.beginPath(); g.arc(cx, cy, R, a0 + (a1 - a0) * .75, a1); g.stroke();
      const an = a0 + (a1 - a0) * v + .03 * Math.sin(T * 40); g.strokeStyle = red ? '#ff5a46' : '#ffffff'; g.lineWidth = 5 * PX; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(an) * R * .9, cy + Math.sin(an) * R * .9); g.stroke();
      g.fillStyle = '#fff'; g.font = `700 ${20 * PX}px "DejaVu Sans Mono"`; g.textAlign = 'center'; g.fillText(spd + '', cx, cy + 40 * PX); g.restore(); } };
};
