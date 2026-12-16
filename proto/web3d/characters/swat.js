// characters/swat.js: the five masked squad members behind the officer (tartarus c02 s037-s040; seeded variants).
// Design sheet
// - Role: faceless pressure: they never speak; their flashlights make the white cage, their lasers the red dots.
// - Centre of gravity: hunched behind the rifle, shoulders up, head tucked; they move as one.
// - Proportions: 1.02-1.08 x Kirito (seeded), wider than the officer through the shoulder armour.
// - Silhouette: a closed bubble helmet with a dark visor (no face at all), armoured shoulder cups, a long rifle with a torch.
// - Expression: none: tilt, shoulders and the torch beam act (STUDIO417: masks communicate through tilt and eye line).
// - Garment construction: grey-black fatigues, closed ballistic helmet with a tinted visor and a mouth vent, shoulder cups,
//   plate carrier with a seeded pouch layout, the same silver Helix patch on the sleeve, elbow and knee pads, boots.
// - Signature gesture: the "stack" lean: one hand on the shoulder of the man in front.
// - Walk rhythm: synchronised short steps, rifles level.
function swat417(who, seed = 0) {
  const ch = officer417(who, seed + 1), o = ch.o, C = EK.C, k = ch.kit, r = rng(91 + seed * 13);
  ch.s = ch.root.scale.x * (1 + (r() - .5) * .06); ch.root.scale.setScalar(ch.s);
  // close the face: visor dome, mouth vent; the officer's face is hidden
  o.face.visible = false;
  const visorM = C('#5a6a8a', '#141a2a', '#33405a', 1.4);
  const visor = k.shell(R_HEAD * 1.12, visorM, Math.PI * .6, Math.PI * .8, .9, 1.05); o.head.add(visor);
  const glare = new THREE.Mesh(new THREE.PlaneGeometry(.03, .14), new THREE.MeshBasicMaterial({ color: 0xdde8ff, transparent: true, opacity: .55 })); glare.position.set(R_HEAD * 1.13, .06, .02); glare.rotation.set(Math.PI / 2, Math.PI / 2 - .3, .5, 'ZXY'); o.head.add(glare);
  const vent = k.boxR(.05, .12, .05, .015, C('#2a2d34', '#0c0d10', null, .6), .5); vent.position.set(.2, 0, -.12); o.head.add(vent);
  for (let i = 0; i < 4; i++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(.01, .09, .006), flatM('#050607')); sl.position.set(.226, 0, -.135 + i * .012); o.head.add(sl); }
  const shoulderM = C('#2e323a', '#0c0e12', '#1c1f26', .7);
  for (const s of ['L', 'R']) { o['cup' + s] = k.oval(.1, .1, .07, shoulderM, .7); ch.root.add(o['cup' + s]); }
  // seeded pouches on the belt line
  for (let i = 0; i < 2 + Math.floor(r() * 3); i++) { const p = k.boxR(.05, .06 + r() * .04, .08, .01, shoulderM, .5); p.position.set(.15 - r() * .02, (r() - .5) * .3, -.25); o.chest.add(p); }
  const base = ch.D.pose;
  ch.D.pose = (o2, J, t, kk, c2) => { base(o2, J, t, kk, c2); for (const [s] of [['L'], ['R']]) { place(o['cup' + s], J['sh' + s].clone().add(ap(J.Mc, 0, 0, .03)), J.Mc); } };
  return ch;
}
