// characters/supervisor.js: Kirito's supervisor at Helix (tartarus c02 s015). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: a brisk middle manager; drops the Director's folder on the keyboard, half-kind ("you look terrible").
// - Centre of gravity: low and forward over a soft belly; walks fast with short steps, elbows out.
// - Proportions: 0.97 x Kirito, wider torso, short neck, round head with a receding hairline.
// - Silhouette: a pear (narrow shoulders, belly) with a short tie and a folder; the horseshoe of hair from behind.
// - Expression range: tired heavy lids with bags, raised brows when he talks, a pursed sideways mouth.
// - Garment construction: short-sleeve pale blue shirt (a brown coffee stain over the belly), loosened maroon tie, a clip-on
//   ID badge on the breast pocket, a pen in the pocket, khaki trousers with a belt, scuffed brown shoes.
// - Signature gesture: taps his wristwatch with two fingers; points with the folder.
// - Walk rhythm: quick 0.28 s steps, slight side-to-side roll.
function supervisor417(who = 'S') {
  const C = EK.C;
  const shirt = C('#b7cde4', '#647d9c', '#8ea6c4', .5, EK.cloth('sup', '#ffffff', { weave: 1, stain: [.58, .7, .11], rep: [1, 1], speck: 600 }));
  const khaki = C('#a8977a', '#5a4d3a', '#7e6f56', .4, EK.cloth('khaki', '#ffffff', { weave: 1, rep: [2, 2] }));
  const tie = C('#7a2a34', '#3a1016', null, .6), hair = C('#3d3a40', '#161419', null, .5);
  const D = {
    s: .97, skin: ['#1e1b20', '#0b0a0e'], head: { sc: [1.02, 1.04, .97] }, neck: [.1, .05],
    chest: [.31, .41, .56, .1, .12, .28], top: shirt, sleeve: 'short', sleeveR: .092, pants: khaki, pantR: [.1, .084, .074, .062],
    shoeMat: C('#6a4a30', '#2a1a0e', '#4a3220', .5), shoe: [.112, .05, .045], lace: C('#2a1a10', '#100a06'),
    face: {
      mats: EK.faceMats('#f2ede4', '#f2ede4', '#1a1418', '#ffffff', '#9a6a6a'),
      eyeR: .024, eyeH: .9, eyeX: .062, eyeY: .0, pupil: .55, lid: .22, bags: 1, browW: .036, browY: .012, browT: .016, mouthY: -.095, mouthW: 1.1, mouthTilt: .006, line: .015,
    },
    build(o, k) {
      o.hair = k.shell(R_HEAD * 1.018, hair, -1.9, 3.8, .95, .75); o.hair.scale.set(1.02, 1.04, .97); o.head.add(o.hair);       // horseshoe: back and sides only
      for (const sd of [-1, 1]) { const ear = k.oval(.024, .013, .038, k.skin, .6); ear.position.set(-.005, sd * .215, -.015); o.head.add(ear); }
      const knot = k.M2(new THREE.BoxGeometry(.03, .032, .03), tie, .5); knot.position.set(.16, 0, .225); knot.rotation.x = .12; o.chest.add(knot);
      const tb = k.plate([[-.014, 0], [.014, 0], [.024, -.21], [0, -.235], [-.024, -.21]], .007, tie, .5); tb.position.set(.158, .012, .21); tb.rotation.x = .08; o.chest.add(tb); k.swing(tb, 6);
      for (const sd of [-1, 1]) { const cp = k.M2(new THREE.BoxGeometry(.012, .06, .045), shirt, .5); cp.position.set(.13, sd * .045, .25); cp.rotation.set(sd * .6, 0, sd * .5); o.chest.add(cp); }
      const pocket = k.M2(new THREE.BoxGeometry(.008, .08, .09), shirt, .4); pocket.position.set(.157, .1, .1); o.chest.add(pocket);
      const pen = k.cap(.07, .005, .005, C('#20306a', '#0a1030'), .3); pen.position.set(.162, .12, .1); o.chest.add(pen);
      const badgeT = texCanvas(128, 180, (c, w, h) => { c.fillStyle = '#f3f4f7'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b2236'; c.fillRect(0, 0, w, 40); helixLogo417(c, 24, 20, 13, '#d8dee8'); c.fillStyle = '#fff'; c.font = 'bold 15px sans-serif'; c.fillText('HELIX', 44, 26);
        c.fillStyle = '#ccc'; c.fillRect(14, 52, 50, 62); c.fillStyle = '#1b2236'; c.font = 'bold 16px sans-serif'; c.fillText('DALE', 70, 70); c.font = '12px sans-serif'; c.fillText('SUPERVISOR', 10, 140); c.fillStyle = '#d63a3a'; c.fillRect(0, h - 20, w, 20); });
      k.decal(badgeT, .05, .07, o.chest, [.163, .1, .035]);
      const belt = k.M2(new THREE.TorusGeometry(.172, .014, 8, 40), C('#3a2618', '#140a04'), .4); belt.scale.set(.95, 1.17, 1); belt.position.z = -.27; o.chest.add(belt);
      const buckle = k.M2(new THREE.BoxGeometry(.012, .04, .03), C('#d8c890', '#6a5a30', null, 1), .3); buckle.position.set(.16, 0, -.27); o.chest.add(buckle);
      o.watch = k.M2(new THREE.TorusGeometry(.03, .008, 6, 20), C('#c8ccd4', '#5a5e68', null, 1), .3); o.watch.rotation.y = Math.PI / 2;
    },
    pose(o, J) { const d = J.wrL.clone().sub(J.elL).normalize(); segPlace(o.watch, J.wrL.clone().addScaledVector(d, -.04), J.wrL); o.watch.rotateX(Math.PI / 2); },
  };
  return EK.person(who, D);
}
