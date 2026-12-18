// characters/scientist.js: the Helix scientist (tartarus c02 s018-s020; heard through the door, seen as a sleeve and a long hand).
// Design sheet
// - Role: the only one in the room with a conscience; earnest, fast, rising to "People are-".
// - Centre of gravity: forward on the toes, tablet held to the chest, leaning in toward the desk.
// - Proportions: 0.95 x Kirito; thin, long fingers (the "long gray finger" jab), small square head with curly hair.
// - Silhouette: a white lab coat buttoned high, safety glasses pushed up on the curls, a tablet.
// - Expression range: wide eyes, brows up and pinched (worry), an open arguing mouth.
// - Garment construction: high-collar lab coat (four snaps, breast pocket with pens, a Helix lab badge), grey turtleneck,
//   pale grey gloves (the "gray finger"), dark trousers, white trainers.
// - Signature gesture: the index-finger jab into a hologram.
function scientist417(who = 'SC') {
  const C = EK.C;
  const coat = C('#eef1f6', '#9aa4b8', '#c6cddc', .45, EK.cloth('scicoat', '#ffffff', { weave: 1, rep: [3, 3] })), hair = C('#2a2226', '#0c0a0c', null, .5), glove = C('#b8bcc6', '#5a5e6a', null, .6);
  const D = {
    s: .95, skin: ['#201c20', '#0a090c'], head: { sc: [1.04, 1.04, .96] }, neck: [.12, .042],
    chest: [.24, .35, .6, .08, .3], top: coat, sleeveR: .086, cuffMat: coat, pants: C('#2a2c34', '#0c0c10'), hands: glove, shoeMat: C('#eeeeee', '#9a9aa4'),
    face: { mats: EK.faceMats('#f2ede4', '#f2ede4', '#16121a', '#ffffff', '#a07070'), eyeR: .028, eyeH: 1.0, eyeX: .064, eyeY: .01, pupil: .5, browW: .034, browY: .012, browT: .012, mouthY: -.1, mouthW: 1.0, line: .014 },
    build(o, k) {
      for (let i = 0; i < 26; i++) { const a = i * 2.4, rr = .17 + .03 * Math.sin(i * 1.3), cz = .05 + .14 * ((i * .37) % 1); const curl = k.oval(.045, .045, .04, hair, .4); curl.position.set(Math.cos(a) * rr * .9 - .04, Math.sin(a) * rr, cz + .04); if (Math.cos(a) < .55 || cz > .14) o.head.add(curl); }
      const specs = k.M2(new THREE.BoxGeometry(.04, .2, .05), C('#c8e8f0', '#5a8a9a', null, 1), .5); specs.position.set(.12, 0, .2); specs.rotation.y = -.6; o.head.add(specs);
      const tn = k.tube(.07, .07, .08, C('#6a6e78', '#24262c'), .5); tn.position.z = .29; o.chest.add(tn);
      for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), C('#c8ccd8', '#6a7080')); b.position.set(.124, .03, .2 - i * .12); o.chest.add(b); }
      for (let i = 0; i < 3; i++) { const pen = k.cap(.06, .005, .005, C(['#2a40a0', '#c82a2a', '#1a1a1a'][i], '#000'), .3); pen.position.set(.125, .1 + i * .012, .13); o.chest.add(pen); }
      o.tail = k.skirt(.18, .24, .5, C('#eef1f6', '#9aa4b8', '#c6cddc', .45), .3, .7);
    },
    pose(o, J) { place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp); },
  };
  return EK.person(who, D);
}
