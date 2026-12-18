// kirito_earth_c10.js: Kirito's Part 10 Earth costumes (BIBLE §5 costume table), on the shared Earth rig kirito417() (characters/earthkit417.js).
// coat_old (c10_s007-s022): a worn long charcoal coat over a plain dark t-shirt, dark trousers, boots; the bracelet hidden under the cuff.
// summit (c10_s023-s062): a dark jacket (a shoulder seam that pops, a.seam), plain dark t-shirt; summit_tee: the jacket off (folded at c10_s048).
// Kirito's look itself (head, face, lightning mark, black skin) is untouched: only the clothes change (CLAUDE.md: never change his look).
// Contract: kiritoEarth417(who, outfit, expression) -> the kirito417 actor (K.root, K.o, K.poseVisual); K.setOutfit('summit'|'summit_tee'|'coat_old').
// Include after characters/earthkit417.js.

function kiritoEarth417(who, outfit, expression) {
  const K = kirito417(who, 'office_slept', expression), o = K.o, C = EK.C, M2 = (g2, m, w = 1) => M(g2, m, anime.outline * w);
  const tee = C('#2e3038', '#121318', '#1f2127', .45, EK.cloth('tee', '#ffffff', { weave: 1, rep: [3, 3] }));
  const coatM = C('#4a4a50', '#1a1a1e', '#333338', .5, EK.cloth('coat', '#ffffff', { speck: 900, rep: [2, 2], seed: 1007 }));
  const jacketM = C('#2c3140', '#10131a', '#1e2230', .55, EK.cloth('jacket', '#ffffff', { weave: 1, rep: [3, 3], seed: 1009 }));
  const trouM = C('#2a2c34', '#0f1014', '#1c1d23', .45, EK.cloth('trou2', '#ffffff', { weave: 1, rep: [2, 2] }));
  // strip the office shirt details (collar points, buttons) and the untucked shirt tail
  for (const c of o.chest.children.slice()) { const p = c.geometry && c.geometry.parameters; if (!p) continue; if ((c.geometry.type === 'BoxGeometry' && p.width < .02) || (c.geometry.type === 'SphereGeometry' && p.radius < .01)) c.visible = false; }
  if (o.tail) { o.tail.visible = false; }
  for (const s of ['L', 'R']) o['leg' + s].material = trouM;
  // the garments built once, switched by setOutfit
  const root = K.root, add = m => { root.add(m); return m; };
  const coatTail = add(EK.skirt(.19, .27, .78, coatM, .45, .8, .8));   // knee-length skirt of the coat, open at the front
  const jackTail = add(EK.skirt(.175, .19, .16, jacketM, .4, .8, .82));
  const lapel = (m, sd) => { const p = EK.plate([[0, 0], [.035, 0], [.05, -.2], [.012, -.24]], .01, m, .5); p.position.set(.125, sd * .045, .28); p.rotation.x = sd * .15; o.chest.add(p); return p; };
  const lapC = [lapel(coatM, 1), lapel(coatM, -1)], lapJ = [lapel(jacketM, 1), lapel(jacketM, -1)];
  const vneck = M2(new THREE.BoxGeometry(.01, .07, .09), tee, .4); vneck.position.set(.136, 0, .25); o.chest.add(vneck);
  const seam = M2(new THREE.BoxGeometry(.03, .012, .05), tee, .3); seam.visible = false; o.chest.add(seam); seam.position.set(.02, -.17, .27);
  K.setOutfit = name => {
    K.outfit = name; const jacket = name === 'summit', coat = name === 'coat_old', outer = coat ? coatM : jacket ? jacketM : tee;
    o.chest.material = outer; for (const s of ['L', 'R']) { o['slv' + s].material = outer; o['cap' + s].material = outer; }
    coatTail.visible = coat; jackTail.visible = jacket; lapC.forEach(l => l.visible = coat); lapJ.forEach(l => l.visible = jacket); vneck.visible = coat || jacket;
  };
  K.setOutfit(outfit);
  const base = K.poseVisual;
  K.poseVisual = (J, t) => {
    base(J, t);
    for (const tl of [coatTail, jackTail]) if (tl.visible) { place(tl, J.hip.clone().add(ap(J.Mc, 0, 0, tl === coatTail ? .06 : .02)), J.Mc); EK.updateSkirt(tl, who, J, t); }
    seam.visible = !!K.seam && K.outfit === 'summit';
    return J;
  };
  return K;
}
