// characters/temple_family.js: the temple's named people (monk_crush c08 onward, BIBLE §5). Lead, 2026-12-17. Original builds:
//   grandmaMori417 (EK person), tofu417 / stone417 / pip417 (named monks on monk_extra's tkActor + live Robe417, with their own design numbers
//   and extra pieces), templeCat417 (a fat orange cat with a bent tail). Include after characters/earthkit417.js and characters/monk_extra.js.
//
// grandma_mori design sheet
// - Role: the temple cook, Yuna's grandmother, a matchmaker; hums; "We're short of bowls today." A sly smile, one raised eyebrow.
// - Centre of gravity: low and round, short quick steps, leans back a little over her belly; hands busy (ladle, chopsticks, towel).
// - Proportions: 0.74 x Kirito; round head (wider than tall), round torso with a belly, short arms and legs, small feet.
// - Silhouette: a white headscarf knotted at the nape with two live tails, a soft grey bun peeking out under it, a round apron body.
// - Expression range: crinkled smiling eyes (default), one-eyebrow raise (the plan), a sly smirk, eyes wide (surprise), humming "o".
// - Garment construction: a plum kimono-sleeve house top (live sleeves), a long white apron with rice stains and a pocket (live skirt), a
//   dark skirt to the ankles, white socks, straw slippers; small pearl earrings (feminine detail), rosy cheeks, lashes.
// - Material response: matte cotton with a weave, starched apron, soft hair with a sheen, pearl glints.
// - Signature gesture: taps the ladle twice on the pot rim; holds two chopsticks up like a matchmaker's pointer.
// Contract: grandmaMori417(who = 'GM') -> EK person; ch.faceAt(t); ch.ladle (true: in the right hand), ch.browUp (0..1 her one raised brow).
function grandmaMori417(who = 'GM') {
  const C = EK.C;
  const top = C('#8a4a6a', '#3a1428', '#64304c', .5, EK.cloth('gmtop', '#ffffff', { weave: 1, rep: [3, 3] }));
  const apronM = C('#f4f2ec', '#a29e94', '#d2cec4', .5, EK.cloth('gmap', '#ffffff', { weave: 1, wear: 1, rep: [2, 2], stain: [.5, .45, .3] }));
  const skirtM = C('#3a3440', '#141018', '#262230', .4), scarf = C('#f8f6f2', '#a8a49c', '#d8d4cc', .6), hair = C('#b8b4bc', '#5a5662', '#8a8692', 1.0);
  const straw = C('#d8bf7a', '#7a6430', null, .4), pearl = C('#fbf8f2', '#a89e90', null, 1.6), steel = C('#cdd2da', '#5a606c', '#9aa0aa', 1.6);
  const D = {
    s: .74, skin: ['#241e24', '#0c090e'], head: { sc: [1.0, 1.08, .96] }, neck: [.06, .05],
    chest: [.34, .44, .5, .16, .05, .7], top, sleeveR: .1, pants: skirtM, pantR: [.1, .09, .085, .075], shoeMat: straw, shoe: [.095, .045, .035],
    face: {
      mats: EK.faceMats('#f8f0ec', '#f8f0ec', '#1a1020', '#ffffff', '#e8788e'),
      eyeR: .02, eyeH: .55, eyeX: .066, eyeY: .012, pupil: .72, lid: .3, browW: .03, browY: .01, browT: .01, mouthY: -.1, mouthW: 1.0, line: .012, crow: 1, cheek: 1,
      extra(F, S, LW) { for (const sd of [-1, 1]) { const cx = sd * .066, cy = .012 + .02 * .55; for (let i = 0; i < 2; i++) F.stroke([[cx + sd * (.014 + .007 * i), cy - .003 * i], [cx + sd * (.022 + .009 * i), cy + .007 - .003 * i]], LW * .5, LW * .3, 0, .0047); }   // lashes
        F.fan(ell(0, -.104, .014, .006, 14), 4, .0042); },
    },
    build(o, k) {
      // the white headscarf: a skull shell + a knot at the nape with two live tails; a soft grey bun and fringe wisps peek out
      o.scarf = k.shell(R_HEAD * 1.06, scarf, 0, Math.PI * 2, 0, Math.PI * .36, .5); o.scarf.scale.set(1.0, 1.08, .98); o.head.add(o.scarf);
      const knot = k.oval(.04, .05, .035, scarf, .4); knot.position.set(-.2, 0, -.02); o.head.add(knot);
      o.tails = []; for (const sd of [-1, 1]) { const t2 = k.boxR(.012, .04, .11, .01, scarf, .3); t2.geometry.translate(0, 0, -.05); t2.position.set(-.215, sd * .025, -.03); t2.rotation.set(sd * .35, .25, 0); o.head.add(t2); o.tails.push(t2); }
      const bun = k.oval(.06, .07, .05, hair, .5); bun.position.set(-.2, 0, -.11); o.head.add(bun);
      for (const sd of [-1, 1]) { const wisp = k.oval(.016, .03, .05, hair, .3); wisp.position.set(.15, sd * .13, .07); wisp.rotation.x = sd * .4; o.head.add(wisp);
        const ear = k.oval(.026, .012, .04, k.skin, .6); ear.position.set(-.01, sd * .212, -.02); o.head.add(ear);
        const pe = k.oval(.009, .009, .009, pearl, .2); pe.position.set(-.006, sd * .218, -.065); o.head.add(pe); }
      // the long apron: a bib on the chest, a live skirt over the dark skirt; a pocket with a rice ball
      const bib = k.boxR(.012, .24, .2, .01, apronM, .5); bib.position.set(.19, 0, .0); o.chest.add(bib);
      o.apron = k.skirt(.27, .33, .55, apronM, .5, .7, .55);
      o.long = k.skirt(.25, .3, .62, skirtM, .2, .7, .5);
      // the ladle (rides the right hand)
      o.ladle = new THREE.Group(); scene.add(o.ladle);
      const handle = k.cap(.3, .008, .007, steel, .3); handle.rotation.y = Math.PI / 2; o.ladle.add(handle);
      const cup = k.M2(new THREE.SphereGeometry(.045, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steel, .4); cup.position.set(.31, 0, .02); cup.material.side = THREE.DoubleSide; o.ladle.add(cup);
    },
    pose(o, J, t, k, ch) {
      place(o.apron, J.hip.clone().add(ap(J.Mp, .05, 0, .02)), J.Mp); place(o.long, J.hip.clone().add(ap(J.Mp, 0, 0, 0)), J.Mp);
      const lag = EK.lagOf(who, t, 'hc'); o.tails.forEach((t2, i) => { t2.rotation.x = (i ? 1 : -1) * (.35 + lag.y * 6) ; t2.rotation.y = .25 + lag.x * 5; });
      o.ladle.visible = !!ch.ladle; if (ch.ladle) EK.ride(o.ladle, o.glR, [.02, 0, -.01], [0, 0, 0]);
    },
  };
  const ch = EK.person(who, D); ch.ladle = false; ch.browUp = 0; return ch;
}
// ---------------------------------------------------------------- the named monks: monk_extra's build with their own numbers + pieces
// brother_tofu: round and rosy, quick little feet, always a snack (rice cracker). Wider body (root y scale), round skull, arched brows,
// a smile, big pink cheek discs, the cracker in the right hand (a.cracker), crumbs.
function tofu417(id = 'TF', opt = {}) {
  const a = monkExtra417(id, 21, { ...opt, style: { scale: .9, hx: 1.06, hy: 1.12, hz: .94, skull: 'round', brow: 'arched', mouth0: 'smile', glasses: null, lines: 0, slump: 0, age: .3, eyeR: .02, nose: 'bulb', mole: null, earOut: .5, robe: '#a39a8a', robeSeed: 621 } });
  a.root.scale.set(.9, 1.12, .9);
  const pink = cel417('#ff8aa0', '#c04a64', null, .3);
  for (const sd of [-1, 1]) { const c = new THREE.Mesh(new THREE.CircleGeometry(.024, 20), pink); c.position.copy(proj(sd * .1, -.04, .03)); c.lookAt(c.position.clone().multiplyScalar(2)); a.o.head.add(c); }
  a.cracker = M(new THREE.CylinderGeometry(.045, .045, .012, 20).rotateX(Math.PI / 2), cel417('#d8a24a', '#7a4a14', '#b07a30', .4), .004); a.root.add(a.cracker);
  a.showCracker = true; return a;
}
function tofuProps417(a) { a.cracker.visible = a.root.visible && a.showCracker; if (a.cracker.visible) { a.o.glR?.updateWorldMatrix?.(true, false); const p = (a.o.glR || a.o.faR).getWorldPosition(V3()); a.root.worldToLocal(p); a.cracker.position.copy(p).add(V3(.03, 0, .04)); } }
// brother_stone: huge, square, silent; his eyebrows are his only acting. 1.22 x, flat skull widened, straight line mouth, two heavy 3D brows
// (cream, so they read on the dark head) that move: a.brows = [[upL, tiltL], [upR, tiltR]] (up in m, tilt in rad).
function stone417(id = 'ST', opt = {}) {
  const a = monkExtra417(id, 33, { ...opt, style: { scale: 1.22, hx: 1.0, hy: 1.1, hz: .98, skull: 'flat', brow: 'none', mouth0: 'line', mouthW: .03, glasses: null, lines: 0, slump: 0, age: .45, eyeR: .016, nose: 'none', mole: null, earOut: .25, robe: '#767a82', robeSeed: 633 } });
  a.root.scale.set(1.22, 1.32, 1.22);
  const cream = cel417('#efe6d6', '#9a8e7a', null, .4); a.browM = [];
  for (const sd of [-1, 1]) { const g = new THREE.Group(); a.o.head.add(g); g.position.copy(proj(sd * .062, .045, .03)); const b = M(new RoundedBoxGeometry(.03, .085, .028, 3, .012), cream, .006); g.add(b); a.browM.push(g); }
  a.brows = [[0, 0], [0, 0]];
  return a;
}
function stoneBrows417(a) { a.browM.forEach((g, i) => { const [up, tilt] = a.brows[i], sd = i ? 1 : -1; g.position.copy(proj(sd * .062, .045 + up, .03)); g.lookAt(a.o.head.localToWorld(g.position.clone().multiplyScalar(3))); g.rotateZ(sd * tilt); }); }
// pip: nine, shaved head, oversized robe, gap tooth, curious eyes. .62 x, a big round head, big eyes; the gap tooth: two white tooth blocks
// with a gap, shown when he talks (a.teeth = true).
function pip417(id = 'PP', opt = {}) {
  const a = monkExtra417(id, 47, { ...opt, style: { scale: .64, hx: 1.12, hy: 1.12, hz: 1.12, skull: 'round', brow: 'thin', mouth0: 'smile', glasses: null, lines: 0, slump: 0, age: 0, eyeR: .026, eyeX: .066, nose: 'none', mole: null, earOut: .7, ear: .04, robe: '#9aa0a8', robeSeed: 647 } });
  const white = cel417('#ffffff', '#b8b8c0', null, .2); a.teeth = false; a.tooth = [];
  for (const sd of [-1, 1]) { const tt = new THREE.Mesh(new THREE.BoxGeometry(.008, .011, .016), white); tt.position.copy(proj(sd * .011, -.07, .006)); a.o.head.add(tt); a.tooth.push(tt); }
  return a;
}
function pipTeeth417(a) { a.tooth.forEach(tt => tt.visible = a.teeth); }
// ---------------------------------------------------------------- temple_cat: a fat orange cat with a bent tail; sits wherever it is most awkward
// Contract: templeCat417() -> { root, update(t, {look: V3 world | null, blink, pop: 0..1 (rises from below), sit: true}) }
function templeCat417() {
  const root = new THREE.Group(); scene.add(root);
  const fur = cel417('#f09a3a', '#8a4410', '#c8762a', .5), cream = cel417('#fff0dc', '#b89a7a', null, .3), ink = flatM('#141014'), pinkM = cel417('#ff9aa8', '#b05060');
  const stripeT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(150,60,10,.55)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(64, i * 24 + 8, 70, 6, 0, 0, 7); c.fill(); } });
  const furS = cel417('#f09a3a', '#8a4410', '#c8762a', .5, stripeT);
  const body = M(geo(...ellipGeo(.16, .14, .13, 28, 16)), furS, .008); body.position.set(0, 0, .13); root.add(body);   // the fat loaf
  const chestP = M(geo(...ellipGeo(.07, .09, .08, 18, 12)), cream, .006); chestP.position.set(.12, 0, .14); root.add(chestP);
  const head = new THREE.Group(); head.position.set(.15, 0, .28); root.add(head);
  const skull = M(geo(...ellipGeo(.085, .095, .08, 24, 16)), fur, .008); head.add(skull);
  const muzzle = M(geo(...ellipGeo(.03, .045, .028, 16, 10)), cream, .004); muzzle.position.set(.07, 0, -.025); head.add(muzzle);
  const nose = M(geo(...ellipGeo(.008, .012, .007, 10, 6)), pinkM, .002); nose.position.set(.098, 0, -.008); head.add(nose);
  for (const sd of [-1, 1]) { const ear = M(new THREE.ConeGeometry(.035, .06, 4).rotateX(Math.PI / 2), fur, .006); ear.position.set(-.005, sd * .055, .075); ear.rotation.set(sd * -.3, 0, 0); head.add(ear); }
  const eyes = [-1, 1].map(sd => { const e = new THREE.Mesh(new THREE.CircleGeometry(.016, 16), cel417('#d8e060', '#7a8020')); e.position.set(.078, sd * .036, .012); e.rotation.set(0, Math.PI / 2, 0); head.add(e);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(.006, .024), ink); p.position.set(.0005, 0, 0); e.add(p); return e; });
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const wk = new THREE.Mesh(new THREE.BoxGeometry(.002, .07, .002), flatM('#fff8f0')); wk.position.set(.085, sd * .06, -.02 - i * .008); wk.rotation.x = sd * (.15 - i * .12); head.add(wk); }
  for (const [x, y] of [[.12, .06], [.12, -.06], [-.08, .1], [-.08, -.1]]) { const p = M(geo(...ellipGeo(.035, .03, .025, 12, 8)), cream, .004); p.position.set(x, y, .022); root.add(p); }
  // the tail with its signature bend (a kink two thirds along), it swishes
  const tailPts = (t, sw) => [V3(-.15, 0, .08), V3(-.24, .02 + .05 * sw, .1), V3(-.3, .06 + .08 * sw, .18), V3(-.28, .1 + .1 * sw, .26), V3(-.2, .14 + .1 * sw, .27)];
  const tailM = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts(0, 0)), 24, .025, 8), furS, .006); root.add(tailM);
  function update(t, o = {}) {
    const sw = Math.sin(t * 2.4) * .6; tailM.geometry.dispose(); tailM.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts(t, sw)), 24, .025, 8); tailM.children.forEach(c => c.geometry = tailM.geometry);
    if (o.look) { const lp = root.worldToLocal(o.look.clone()).sub(head.position); head.rotation.set(0, -Math.atan2(lp.z, Math.hypot(lp.x, lp.y)) * .5, Math.atan2(lp.y, lp.x) * .8); }
    const bl = o.blink || (t % 3.7 < .12 ? 1 : 0); eyes.forEach(e => e.scale.set(1 - .9 * bl, 1, 1));
    body.scale.set(1, 1, 1 + .02 * Math.sin(t * 3));
  }
  return { root, head, update };
}
