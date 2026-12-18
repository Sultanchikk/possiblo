// kirito_sweater_c11.js: Kirito's Part 11 Earth costume `sweater` (BIBLE §5 costume table: c11_s001-s029): a plain purple knit sweater
// (his colour = home), blue jeans, white sneakers; bare left wrist with a faint pale ring where the bracelet was (no bracelet after c10_s059).
// Built on the approved Earth rig kirito417(who, 'hoodie') (characters/earthkit417.js): the hoodie's hood, pocket and strings are hidden, the top
// becomes a ribbed knit with a crew collar and a hem band, the joggers become jeans with a turned-up hem. Head, face and body untouched
// (CLAUDE.md: never change his look). Contract: kiritoSweater417(who, expression) -> the kirito417 actor (K.root, K.o, K.poseVisual).
// Include after characters/earthkit417.js.
function kiritoSweater417(who = 'K', expression) {
  const K = kirito417(who, 'hoodie', expression), o = K.o, C = EK.C, M2 = (g2, m, w = 1) => M(g2, m, anime.outline * w);
  const knitT = texCanvas(256, 256, (c, w2, h2) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w2, h2); const r = rng(1111);
    for (let x = 0; x < w2; x += 8) { c.fillStyle = 'rgba(40,20,70,.16)'; c.fillRect(x, 0, 3, h2); }   // knit ribs
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(30,10,60,${.05 + r() * .08})`; c.fillRect(r() * w2, r() * h2, 2, 3); } });
  knitT.wrapS = knitT.wrapT = THREE.RepeatWrapping; knitT.repeat.set(4, 3);
  const knit = C('#7b52c8', '#3c2370', '#5d3a99', .55, knitT), rib = C('#6a42b4', '#301a5e', null, .45, knitT);
  const jeans = C('#4a6a9e', '#1c2c4a', '#365383', .45, EK.cloth('jeans', '#ffffff', { weave: 1, rep: [2, 2], seed: 1112 }));
  // the hoodie parts that a sweater does not have: the hood (open torus), the kangaroo pocket, the two drawstrings
  for (const c of o.chest.children) { const gp = c.geometry && c.geometry.parameters, ty = c.geometry && c.geometry.type;
    if ((ty === 'TorusGeometry' && gp.arc < Math.PI * 1.9) || /RoundedBox/.test(ty || '') || (Math.abs(c.position.x - .135) < .01 && Math.abs(Math.abs(c.position.y) - .04) < .01 && Math.abs(c.position.z - .27) < .01)) c.visible = false; }
  o.chest.material = knit;
  for (const s of ['L', 'R']) { o['slv' + s].material = knit; o['cap' + s].material = knit; if (o['cuf' + s]) o['cuf' + s].material = rib; o['leg' + s].material = jeans; }
  const collar = M2(new THREE.TorusGeometry(.062, .014, 8, 30), rib, .5); collar.position.set(.01, 0, .305); collar.scale.set(1.1, 1, 1); o.chest.add(collar);
  const hem = M2(new THREE.TorusGeometry(.142, .016, 8, 36), rib, .5); hem.position.set(0, 0, -.2); hem.scale.set(.92, 1.05, 1); o.chest.add(hem);
  // the pale ring on the bare left wrist (the bracelet is gone)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.04, .005, 6, 24), new THREE.MeshBasicMaterial({ color: hex('#5a5a66'), transparent: true, opacity: .5 })); K.root.add(ring); o.paleRing = ring;
  const base = K.poseVisual;
  K.poseVisual = (J, t) => { base(J, t); const d = J.wrL.clone().sub(J.elL).normalize(); ring.position.copy(J.wrL).addScaledVector(d, -.045); ring.quaternion.setFromUnitVectors(ZUP, d); return J; };
  K.outfit = 'sweater';
  return K;
}
