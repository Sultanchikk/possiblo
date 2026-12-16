// intake_guard: the bored desk guard of the intake ring (c04_s001-s003). Design sheet:
// role: types, does not look up, snorts "Another one. Give him a week." Seen seated behind the intake desk, helmet off beside the keyboard.
// centre of gravity: slumped back in the chair, belly forward; elbows on the desk.
// proportions: 1.05 x Kirito, soft and wide: a broad pear head with heavy cheek jowls, a short thick neck, round shoulders, a paunch under the vest.
// silhouette at thumbnail: a pear on a box (head wider at the jaw than the crown), two thin feeler-brows curling up; reads apart from the armoured guards.
// colour: pale olive-grey skin, the guard undersuit dark, a light grey desk vest with the red ID stripe (the unit's colour), no armour plates.
// expression: half-closed eyes (bored), slow blinks, the mouth a downturned line; a snort = cheeks puff, eyes close, head bobs.
// garment: dark undersuit, a padded desk vest with pockets and a clip-on ID card, sleeves pushed up; the helmet (same make as the squad's) sits on the desk.
// signature gesture: two-finger hunt-and-peck typing, very fast; a slow lean back with a sigh. No walk (seated).
// Contract: intakeGuard417(id, { home, keys }) -> tkActor; a.face, a.live = { open, blink }, a.o.helmet is a separate prop (place it on the desk).

const IG_FACE = [flatM('#f0ead8'), flatM('#0c0d10'), flatM('#3b2a26')];
function intakeGuard417(id = 'IG', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#9aa08a', '#3e4236', '#6c715f', .5), skinD = cel417('#7e846f', '#2e3128', '#565b4b', .4);
    const under = cel417('#2b2e35', '#0d0e12', '#1a1c21', .8, tkFabric('#2b2e35', 61, { stains: 6, seams: [] }));
    const vestT = tkFabric('#b8bec7', 62, { stains: 16, seams: [128, 384] }), vest = cel417('#aab0b9', '#4c525c', '#7a808a', .7, vestT), red = cel417('#c4373a', '#5a1214', '#8a2224', .6);
    o.head = mk.oval(R_HEAD * .9, R_HEAD * .98, R_HEAD * .88, skin, 1, (x, y, z) => { const k = clamp(-z / (R_HEAD * .88), 0, 1); return [x, y * (1 + .22 * k), z]; });   // pear: wide jowls
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), IG_FACE); o.head.add(o.face); o.face.scale.set(.92, 1.0, .9);
    for (const sd of [-1, 1]) { const jowl = mk.oval(.07, .06, .07, skin, .5); o.head.add(jowl); jowl.position.set(.07, sd * .12, -.1); o['jowl' + sd] = jowl;
      const fe = mk.geom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.09, sd * .05, .14), V3(.07, sd * .1, .24), V3(.02, sd * .16, .27), V3(-.01, sd * .15, .23)]), 16, .008, 6), skinD, .35); o.head.add(fe); }   // feeler brows
    o.nose = mk.oval(.035, .045, .03, skinD, .5); o.head.add(o.nose); o.nose.position.set(.19, 0, -.02);
    o.neck = mk.cap(.08, .07, .07, skin);
    o.chest = mk.rbox(.3, .4, .56, .1, under, 1, (x, y, z) => { const u = (z + .28) / .56; return [x + .06 * Math.max(0, .45 - u), y * (.9 + .12 * u), z]; });
    o.vest = mk.rbox(.32, .42, .36, .1, vest, .9, (x, y, z) => [x + .05 * Math.max(0, -z / .18), y, z]); o.chest.add(o.vest); o.vest.position.set(.01, 0, .06);
    o.stripe = mk.rbox(.012, .3, .026, .006, red, 0); o.vest.add(o.stripe); o.stripe.position.set(.172, 0, .03);
    for (const y of [-.11, .11]) { const pk = mk.rbox(.02, .09, .08, .01, vest, .4); o.vest.add(pk); pk.position.set(.17, y, -.08); }
    o.card = tkDecal(o.vest, texCanvas(128, 160, (c, w, h) => { c.fillStyle = '#eef0f3'; c.fillRect(0, 0, w, h); c.fillStyle = '#9aa08a'; c.fillRect(14, 14, w - 28, 70); c.fillStyle = '#222'; for (let i = 0; i < 4; i++) c.fillRect(14, 100 + i * 13, w - 28 - i * 18, 6); }), .045, .056, [.172, -.1, .1]);
    o.pelvis = mk.oval(.15, .18, .13, under);
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.08, .08, .065, under);
      o['ua' + s] = mk.cap(.29, .058, .052, under); o['fa' + s] = mk.cap(.27, .046, .038, skin); o['push' + s] = mk.torus(.055, .02, under, .5);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l, a1 * 1.12, b1 * 1.12, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.1, b1 * 1.1, c1 * 1.1, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .095, .08, under); o['sh' + s] = mk.cap(.36, .07, .066, under);
      o['ft' + s] = mk.rbox(.25, .12, .1, .035, cel417('#2a2d33', '#0b0c0f', '#1a1c20', .6), .9);
    }
    // the helmet: a separate desk prop (same make as the squad's: rounded shell, crest, dark visor band)
    const plate = cel417('#9097a1', '#3b4049', '#646b75', .9, tkPlate('#7b818b', 63, { chips: 60 }));
    o.helmet = mk.oval(R_HEAD * 1.04, R_HEAD * .98, R_HEAD * 1.02, plate, 1); const crest = mk.rbox(.26, .035, .06, .015, plate, .7); o.helmet.add(crest); crest.position.set(-.02, 0, .2);
    const vis = mk.oval(R_HEAD * .7, R_HEAD * .95, R_HEAD * .3, cel417('#1b2430', '#05070a', null, 1), .5); o.helmet.add(vis); vis.position.set(.07, 0, .0);
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mh, 0, 0, -.02)), J.Mh);
      tkFace(o.face, { eyeR: .03, eyeH: .9, eyeX: .075, eyeY: .03, pupil: .5, iris: 1, sclera: 0, brow: 0, mouthY: -.1, mouthW: .055, mouthC: 2, lids: .55, lw: .018 }, a.face || 'normal, sad, dash', a.live || {});
      const puff = a.snort || 0; o['jowl-1'].scale.setScalar(1 + .25 * puff); o.jowl1.scale.setScalar(1 + .25 * puff);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .06)), J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .7)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .22)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh, J.Mc); segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr);
        o['push' + s].position.copy(el.clone().lerp(wr, .2)); o['push' + s].quaternion.setFromUnitVectors(ZUP, d);
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        place(o['ft' + s], J['an' + s].clone().addScaledVector(J.fdir, .05).add(V3(0, 0, -.03)), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.05 });
  a.face = 'normal, sad, dash'; a.live = {}; a.snort = 0;
  a.root.remove(a.o.helmet); scene.add(a.o.helmet);   // the helmet is a world prop, not a body part
  return a;
}
