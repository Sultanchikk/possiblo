// characters/barista.js: the barista who knows him (tartarus c11 s025: writes his name on a cup, holds it up to the glass, waves;
// the café counter in c11 s006). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: the first person on Earth who calls him by his name, not a number; cheerful, quick hands, talks to everyone through the glass.
// - Centre of gravity: up on the toes and slightly forward, shoulders loose, the head tipped to one side when he smiles.
// - Proportions: 1.0 x Kirito; a squarish head (slightly wider at the jaw) under a TALL HIGH-TOP haircut (a rounded block, flat on top),
//   broad shoulders, a narrow waist, long forearms (short sleeves).
// - Silhouette at thumbnail size: the flat-topped block of hair over a long bib apron that reaches the knee: an "I" with a hat; nobody
//   else in the film has the block hair or the knee apron.
// - Expression range: a wide open smile (smile), the tongue-at-the-corner concentration while he letters the name (smirk + frown brows),
//   both brows up for "hey!" (happy, raised, smile), a surprised o.
// - Garment construction: a slate-grey tee with the short sleeves rolled once; a long dark-brown canvas bib apron (bib on the chest,
//   the skirt panel to the knee) with a leather neck strap, waist ties knotted at the back, a bib pocket holding a pen; black jeans with
//   rolled hems; white canvas low-tops with black soles.
// - Accent and asymmetric detail: a MUSTARD bar towel tucked into the apron tie on his LEFT hip (the one warm colour); a pen in the bib
//   pocket on his RIGHT.
// - Material response: canvas (weave + wear), the leather strap catches a highlight, the towel is speckled terry.
// - Props: a paper cup (white, kraft sleeve, black lid) that he keeps upright, and a black marker. The name is lettered on the cup as he writes.
// - Signature gesture: the flourish: writes, then spins the cup to show it, marker still in hand, and waves with the marker hand.
// - Walk rhythm: brisk, short quick steps, weaving (twist), hands busy.
// Contract: barista417(who = 'BA') -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample.
//   Props: ch.cup = 'L' | 'R' | null (default 'L': rides that palm, always upright; the name faces the body's front, turned by
//   ch.cupTurn rad); ch.cupName (default 'KIRITO'); ch.writeU = 0..1 | t => 0..1 (how much of the name is lettered; 1 = all);
//   ch.marker = 'R' | 'L' | null (default 'R': cap off in the hand). o.cup and o.marker are the meshes (o.markerTip(): world tip point).
//   Poses (rig units): BARISTA_POSES.write (cup at the chest, marker on it), .show (cup up beside his face, to the glass), .wave;
//   baristaWriteKeys(K, t0, dur, base) appends the lettering strokes (small fast hand moves).
const BARISTA_POSES = {
  write: { hp: .3, lean: .06, hyw: .12, hr: .1, LH: [.3, .06, 1.24], RH: [.33, -.04, 1.3], cL: .75, cR: .7, ixR: .3, prR: .5, poleL: [-.3, 1, -.6], poleR: [-.3, -1, -.6] },
  show: { hp: -.04, lean: -.02, hyw: -.15, hr: -.12, LH: [.28, .2, 1.48], RH: [.2, -.24, 1.15], cL: .75, cR: .7, prR: .3, poleL: [-.4, 1, -.3] },
  wave: { hp: -.02, hr: -.14, LH: [.28, .2, 1.46], RH: [.14, -.38, 1.58], cL: .75, cR: .6, poleL: [-.4, 1, -.3], poleR: [-.3, -1, -.2] },
};
function baristaWriteKeys(K, t0, dur, base = {}) {
  const n = Math.max(2, Math.round(dur / .14));
  for (let i = 1; i <= n; i++) { const u = i / n, s = i % 2 ? 1 : -1;
    K.push([t0 + u * dur, P(Object.assign({}, BARISTA_POSES.write, { RH: [.33 + .012 * s, -.04 + .06 * (u - .5), 1.3 + .018 * s] }, base)), 'io']); }
  return t0 + dur;
}
function barista417(who = 'BA') {
  const C = EK.C, cloth = EK.cloth; let CH = null;
  const tee = C('#5e6670', '#20242a', '#434a54', .5, cloth('btee', '#ffffff', { weave: 1, rep: [4, 4], speck: 700, seed: 2501 }));
  const apron = C('#5a3e2c', '#1e120a', '#3e2a1c', .55, cloth('apron', '#ffffff', { weave: 1, rep: [3, 3], speck: 900, wear: 1, seed: 2502 }));
  const leather = C('#8a5a32', '#2e1a0a', '#6a4424', .9), jeans = C('#1e2026', '#08090c', '#16181c', .5, cloth('bjeans', '#ffffff', { weave: 1, rep: [4, 4], seed: 2503 }));
  const D = {
    s: 1.0, skin: ['#1d191d', '#08070a'], head: { sc: [1.0, 1.04, .97] }, neck: [.11, .05],
    chest: [.27, .45, .56, .1, .34], top: tee, sleeve: 'short', sleeveR: .1, pants: jeans, pantR: [.09, .078, .07, .062],
    shoeMat: C('#f0eee8', '#9a968c', null, .5), soleMat: flatM('#121214'), shoe: [.115, .05, .05], lace: C('#e8e4dc', '#8a8680'),
    face: {
      mats: EK.faceMats('#f2ede4', '#f2ede4', '#16121a', '#ffffff', '#c07060'),
      eyeR: .027, eyeH: .92, eyeX: .068, eyeY: .012, pupil: .56, browW: .046, browT: .02, browY: .006,
      mouthY: -.098, mouthW: 1.45, line: .015, nose: quad([.004, -.028], [.016, -.05], [-.004, -.056], 8),
      extra(F, S) { if (S._tongue) F.fan(ell(.05, -.104, .011, .008, 10), 4, .0047); },
    },
    build(o, k) {
      // the high-top: a rounded block of hair, flat on top, faded at the sides
      const hairM = C('#141012', '#040304', '#0c090a', .6);
      o.fade = k.shell(R_HEAD * 1.012, C('#262024', '#0a080a', null, .3), 0, Math.PI * 2, 0, 1.0); o.fade.scale.set(1, 1.04, .97); o.head.add(o.fade);
      o.top = k.boxR(.35, .4, .19, .085, hairM, .8); o.top.position.set(-.012, 0, .165); o.head.add(o.top);
      o.edge = k.M2(new THREE.BoxGeometry(.012, .22, .006), C('#2a2428', '#0a080a'), 0); o.edge.position.set(.15, 0, .115); o.edge.rotation.y = -.5; o.head.add(o.edge);   // the line-up
      for (const sd of [-1, 1]) { const ear = k.oval(.024, .014, .036, k.skin, .6); ear.position.set(-.01, sd * .214, -.015); o.head.add(ear); }
      // rolled sleeve cuffs (short sleeve) and the tee's crew neck
      for (const s of ['L', 'R']) o['roll' + s] = k.M2(new THREE.TorusGeometry(.082, .02, 8, 26), tee, .5);
      const crew = k.M2(new THREE.TorusGeometry(.068, .014, 8, 28), C('#4e555e', '#1a1e22'), .4); crew.position.set(.0, 0, .28); crew.scale.set(1.1, 1.15, 1); o.chest.add(crew);
      // the bib apron: bib, neck strap, pocket with a pen, waist ties with a knot at the back
      const bib = k.plate([[-.13, 0], [.13, 0], [.15, -.34], [-.15, -.34]], .012, apron, .45); bib.position.set(.136, 0, .2); o.chest.add(bib);
      for (const sd of [-1, 1]) { const a = V3(.15, sd * .125, .2), b = V3(.02, sd * .085, .3), st = k.M2(new THREE.BoxGeometry(.01, .022, a.distanceTo(b)), leather, .3); segPlace(st, a, b); o.chest.add(st); }
      const pocket = k.plate([[-.06, 0], [.06, 0], [.06, -.08], [-.06, -.08]], .006, C('#4e3424', '#1a0e06'), .4); pocket.position.set(.15, -.06, .1); o.chest.add(pocket);
      const pen = k.cap(.1, .007, .007, C('#e8e4dc', '#7a766e'), .3); pen.position.set(.152, -.085, .12); o.chest.add(pen);
      const clip = k.M2(new THREE.BoxGeometry(.004, .004, .04), C('#c8ccd4', '#5a5e68'), 0); clip.position.set(.158, -.085, .12); o.chest.add(clip);
      const tie = k.M2(new THREE.TorusGeometry(.17, .01, 6, 40), apron, .3); tie.scale.set(.78, 1.12, 1); tie.position.z = -.16; o.chest.add(tie);
      const knot = k.oval(.03, .04, .025, apron, .4); knot.position.set(-.135, 0, -.16); o.chest.add(knot);
      for (const sd of [-1, 1]) { const tl = k.boxR(.01, .025, .14, .006, apron, .3); tl.geometry.translate(0, 0, -.07); tl.position.set(-.14, sd * .025, -.17); tl.rotation.x = sd * .2; o.chest.add(tl); k.swing(tl, 6); }
      // the apron skirt to the knee (placed on the pelvis each frame)
      o.skirtA = k.plate([[-.17, 0], [.17, 0], [.2, -.46], [-.2, -.46]], .012, apron, .45); scene.add(o.skirtA);
      // the mustard towel tucked at the LEFT hip
      o.towel = new THREE.Group(); scene.add(o.towel);
      const tw = k.boxR(.03, .13, .2, .01, C('#e0a82a', '#6a4808', '#b8861c', .5, cloth('terry2', '#ffffff', { speck: 2600, rep: [3, 3], seed: 2504 })), .5); tw.position.z = -.08; o.towel.add(tw);
      const twS = k.M2(new THREE.BoxGeometry(.032, .132, .016), C('#f2eee4', '#9a968a'), .2); twS.position.z = -.15; o.towel.add(twS);
      // props: the paper cup (name lettered as he writes) and the marker
      o.nameCv = document.createElement('canvas'); o.nameCv.width = 512; o.nameCv.height = 128; o.nameTex = new THREE.CanvasTexture(o.nameCv); o.nameTex.colorSpace = THREE.SRGBColorSpace; o.nameKey = '';
      o.cup = new THREE.Group(); scene.add(o.cup);
      const body = k.M2(new THREE.CylinderGeometry(.046, .034, .13, 28, 1, true).rotateX(Math.PI / 2), C('#f6f4ee', '#a6a296', null, .4), .5); body.material.side = THREE.DoubleSide; o.cup.add(body);
      o.label = new THREE.Mesh(new THREE.CylinderGeometry(.0465, .0425, .036, 28, 1, true, Math.PI * .1, Math.PI * .8).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: o.nameTex, transparent: true, depthWrite: false })); o.label.position.z = .03; o.label.renderOrder = 3; o.cup.add(o.label);
      const sleeve = k.M2(new THREE.CylinderGeometry(.044, .039, .045, 28, 1, true).rotateX(Math.PI / 2), C('#b48a5a', '#5a3e1e', null, .4, cloth('kraft', '#ffffff', { speck: 1600, rep: [2, 1], seed: 2505 })), .4); sleeve.position.z = -.022; o.cup.add(sleeve);
      const lid = k.M2(new THREE.CylinderGeometry(.049, .048, .014, 28).rotateX(Math.PI / 2), C('#24242a', '#0a0a0c', null, .7), .5); lid.position.z = .07; o.cup.add(lid);
      const dome = k.oval(.04, .04, .012, C('#24242a', '#0a0a0c', null, .7), .4); dome.position.z = .077; o.cup.add(dome);
      o.marker = new THREE.Group(); scene.add(o.marker);
      const mk = k.cap(.13, .011, .011, C('#1a1a1e', '#060608', null, .8), .5); mk.rotation.y = Math.PI / 2; mk.position.x = -.0; o.marker.add(mk);
      const band = k.M2(new THREE.CylinderGeometry(.0115, .0115, .02, 12).rotateZ(Math.PI / 2), C('#e8e4dc', '#7a766e'), .2); band.position.x = -.03; o.marker.add(band);
      const tip = k.cap(.016, .005, .003, C('#0a0a0c', '#000'), .2); tip.rotation.y = Math.PI / 2; tip.position.x = .075; o.marker.add(tip);
    },
    pose(o, J, t, k, ch) {
      for (const s of ['L', 'R']) { const d = J['el' + s].clone().sub(J['sh' + s]).normalize(); o['roll' + s].position.copy(J['sh' + s]).addScaledVector(d, .1); o['roll' + s].quaternion.setFromUnitVectors(ZUP, d); }
      place(o.skirtA, J.hip.clone().add(ap(J.Mp, .115, 0, .02)), mul(J.Mp, Ry(-.06)));
      place(o.towel, J.hip.clone().add(ap(J.Mp, .04, .13, .0)), mul(J.Mp, Rz(.35)));
      // the name: lettered up to writeU (redrawn only when it changes)
      const wu = clamp(typeof ch.writeU === 'function' ? ch.writeU(t) : ch.writeU ?? 1, 0, 1), key = (ch.cupName || 'KIRITO') + Math.round(wu * 40);
      if (key !== o.nameKey) { o.nameKey = key; const c = o.nameCv.getContext('2d'), W = 512, H = 128; c.clearRect(0, 0, W, H);
        c.save(); c.beginPath(); c.rect(0, 0, 40 + (W - 80) * wu, H); c.clip(); c.fillStyle = '#121216'; c.font = 'bold italic 74px "Comic Sans MS", "Noto Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.translate(W / 2, H / 2); c.rotate(-.05); c.fillText(ch.cupName || 'KIRITO', 0, 4); c.restore();
        if (wu >= 1) { c.strokeStyle = '#121216'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 116); c.quadraticCurveTo(256, 100, 450, 112); c.stroke(); }   // the flourish
        o.nameTex.needsUpdate = true; }
      o.cup.visible = !!ch.cup;
      if (ch.cup) { const g = o['gl' + ch.cup], sd = ch.cup === 'L' ? 1 : -1; o.cup.position.copy(g.position).add(V3(.03, 0, -.045 * sd * 0).applyQuaternion(g.quaternion)).add(ap(J.Mc, 0, -sd * .045, .01));
        o.cup.quaternion.setFromRotationMatrix(mul(J.Y, Rz(ch.cupTurn || 0))); }
      o.marker.visible = !!ch.marker;
      if (ch.marker) EK.ride(o.marker, o['gl' + ch.marker], [.05, .02, -.012], [0, 0, ch.marker === 'R' ? -.5 : .5]);
    },
  };
  const ch = EK.person(who, D); CH = ch;
  let raw = null; Object.defineProperty(ch, 'faceAt', { get: () => raw && (t => { const S = raw(t); S._tongue = S.look && S.look.mouth === 'smirk'; return S; }), set: f => { raw = f; } });
  ch.cup = 'L'; ch.marker = 'R'; ch.cupName = 'KIRITO'; ch.writeU = 1; ch.cupTurn = 0;
  ch.o.markerTip = () => ch.o.marker.localToWorld(V3(.085, 0, 0));
  return ch;
}
