// characters/helix_soldier.js: Helix corporate soldiers in alien-tech armour (tartarus c10_s047-s053). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: everything the Director bought with other people's suffering; silent, efficient, outclassed. Five in c10, seeded variants.
// - Centre of gravity: high and square; armour carried on locked knees; they move as a unit, rifles up.
// - Proportions: 1.12 x Kirito; broad plated shoulders (pauldrons), a narrow armoured waist, heavy shins and boots; a smooth helmet with
//   a single wide visor band; reads apart from the Helix security guards (soft uniforms) by the plates and the glowing core.
// - Silhouette at thumbnail size: a white-and-graphite shield shape with a cyan dot in the chest and a long rifle line.
// - Expression range: none (masked); intent reads through the visor glow (brighter when aiming), head tilt, shoulders.
// - Garment construction: graphite under-suit; pearl-white armour plates (chest, pauldrons, forearm and shin guards) with cyan seam lights;
//   the cyan power core in the chest with the Helix logo glowing above it; a utility belt; magnetic rifle (long, boxy, cyan coil).
// - Material response: glossy plates with hard highlights, matte under-suit, emissive cyan (bloom layer).
// - Signature gesture: the rifle snapped to the shoulder in one beat; the visor flares when it locks on.
// - Walk rhythm: heavy synchronized steps, heel-first, servo crackle on each plant.
// Contract: helixSoldier417(who, seed) -> EK person; ch.aim 0..1 (visor), ch.rifleIn 'R' | null (default 'R'), ch.core 0..1 (core brightness).
function helixSoldier417(who = 'HS0', seed = 0) {
  const C = EK.C;
  const plate = C('#e6e8ee', '#7a8094', '#b8bccb', 1.1), under = C('#2a2d36', '#0c0d12', '#1c1e25', .5, EK.cloth('under', '#ffffff', { weave: 1, rep: [4, 4], seed: 1700 + seed }));
  const cyan = new THREE.MeshBasicMaterial({ color: hex('#5ff0ff').multiplyScalar(1.4), toneMapped: false }), dark = C('#1a1c22', '#050608', null, .9);
  const D = {
    s: 1.12, skin: ['#1a1c22', '#05060a'], head: { sc: [1.08, 1.0, 1.06] }, neck: [.12, .05],
    chest: [.28, .42, .56, .07, .38], top: under, sleeveR: .085, pants: under, pantR: [.096, .08, .07, .06],
    shoeMat: dark, shoe: [.125, .058, .06], soleMat: flatM('#06070a'), hands: dark,
    face: { mats: EK.faceMats('#000000', '#000000', '#000000'), eyeR: .001, eyeH: .1, eyeX: .05, eyeY: 0, pupil: .1, lid: 0, browW: .001, browY: 0, browT: .001, mouthY: -.2, mouthW: .1, line: .001 },
    build(o, k) {
      // helmet shell + the visor band (emissive, scaled by ch.aim)
      o.helm = k.shell(R_HEAD * 1.08, plate, 0, Math.PI * 2, 0, 1.75); o.head.add(o.helm);
      o.visor = new THREE.Mesh(new THREE.TorusGeometry(R_HEAD * 1.04, .028, 8, 40, 2.0).rotateZ(-1.0).scale(1, 1, 1.6), cyan.clone()); o.visor.position.z = .01; o.visor.layers.enable(2); o.head.add(o.visor);
      const chin = k.oval(.1, .12, .05, plate, .6); chin.position.set(.08, 0, -.12); o.head.add(chin);
      // chest plate, the core and the logo, pauldrons, belt
      const cp = k.oval(.16, .24, .25, plate, .8, (x, y, z) => [Math.max(x, -.02) * .9, y, z]); cp.position.set(.06, 0, .08); o.chest.add(cp);
      o.core = new THREE.Mesh(new THREE.CircleGeometry(.04, 20), cyan.clone()); o.core.position.set(.215, 0, .02); o.core.rotation.y = Math.PI / 2; o.core.layers.enable(2); o.chest.add(o.core);
      const coreRing = k.M2(new THREE.TorusGeometry(.05, .01, 6, 22), dark, .4); coreRing.position.set(.212, 0, .02); coreRing.rotation.y = Math.PI / 2; o.chest.add(coreRing);
      const logo = new THREE.Mesh(new THREE.PlaneGeometry(.12, .12), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, c => { c.clearRect(0, 0, 128, 128); helixLogo417(c, 64, 64, 40, '#7ff4ff'); }), transparent: true, depthWrite: false, toneMapped: false }));
      logo.position.set(.21, 0, .13); logo.rotation.set(Math.PI / 2, Math.PI / 2, 0, 'ZXY'); logo.rotation.set(0, Math.PI / 2, 0); logo.rotateZ(Math.PI / 2); logo.layers.enable(2); o.chest.add(logo);
      for (const sd of [-1, 1]) { const pa = k.oval(.12, .1, .07, plate, .8); pa.position.set(0, sd * .2, .26); pa.rotation.x = sd * .35; o.chest.add(pa); const seam = new THREE.Mesh(new THREE.BoxGeometry(.003, .1, .006), cyan); seam.position.set(.11, sd * .19, .24); o.chest.add(seam); }
      const belt = k.M2(new THREE.TorusGeometry(.17, .03, 8, 30), dark, .5); belt.position.z = -.26; belt.scale.set(1, 1.15, 1); o.chest.add(belt);
      for (const s of ['L', 'R']) { o['fg' + s] = k.oval(.05, .05, .13, plate, .7); o['sg' + s] = k.oval(.065, .06, .17, plate, .7); }
      // the rifle (rides the right hand, aims along the forearm)
      o.rifle = new THREE.Group(); const rb = k.M2(new THREE.BoxGeometry(.8, .07, .11), dark, .6); rb.position.x = .2; o.rifle.add(rb); const coil = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .3, 10).rotateZ(Math.PI / 2), cyan); coil.position.set(.35, 0, .07); o.rifle.add(coil);
      const stock = k.M2(new THREE.BoxGeometry(.25, .06, .14), plate, .5); stock.position.set(-.25, 0, -.02); o.rifle.add(stock); const grip = k.M2(new THREE.BoxGeometry(.05, .05, .14), dark, .4); grip.position.set(0, 0, -.1); o.rifle.add(grip);
      o.rifle.userData.free = false;
    },
    pose(o, J, t, kit, ch) {
      const aim = ch.aim ?? .5; o.visor.material.color.set('#5ff0ff').multiplyScalar(.7 + 1.2 * aim); o.core.material.color.set('#5ff0ff').multiplyScalar(.6 + 1.4 * (ch.core ?? 1));
      for (const s of ['L', 'R']) { segPlace(o['fg' + s], J['el' + s].clone().lerp(J['wr' + s], .15), J['wr' + s].clone().lerp(J['el' + s], .1)); segPlace(o['sg' + s], J['kn' + s], J['kn' + s].clone().lerp(J['an' + s], .8)); }
      const rin = ch.rifleIn === undefined ? 'R' : ch.rifleIn;
      if (ch.rifleFree) { o.rifle.visible = true; }   // the scene owns the rifle (a disarm): it sets o.rifle.position/quaternion in world -> rig units
      else if (rin) { const wr = J['wr' + rin], d = wr.clone().sub(J['el' + rin]).normalize(); o.rifle.visible = true; o.rifle.position.copy(wr).addScaledVector(d, .02); o.rifle.quaternion.setFromUnitVectors(V3(1, 0, 0), d); }
      else o.rifle.visible = false;
    },
  };
  return EK.person(who, D);
}
