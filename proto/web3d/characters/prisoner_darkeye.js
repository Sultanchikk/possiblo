// prisoner_darkeye: thin inmates with huge black eyes that see in the dark (BIBLE §5; c04_s015, c05_s034). Design sheet:
// role: the one who only LOOKS at Kirito and he steps aside; later the dark-corridor watchers. Menace by stillness.
// centre of gravity: high and back; long neck pushed forward, chest hollow, shoulders up like a heron.
// proportions: 1.1 x Kirito, very thin limbs, long neck, a narrow tall skull with two enormous almond eyes (a third of the face), no nose,
//   a small slit mouth; long thin fingers (four), long narrow bare feet with two toes through the torn suit legs.
// silhouette at thumbnail: a heron (long neck, head forward, thin legs); reads apart from every other species by the neck and the eyes.
// colour: pale grey-violet skin, glossy black eyes with one cold catch-light, the station's grey suit hanging loose.
// expression: the eyes do not blink; they narrow (lids slide in from the sides) and the head tilts; the mouth hardly moves.
// garment: grey prison suit two sizes too big, sleeves rolled, a rope belt; the hood of a scarf over the shoulders (they shield the eyes from light).
// signature gesture: the slow head tilt; walk: gliding, long strides, the head stays level (heron).
// Contract: prisonerDarkeye417(id, { home, keys, seed }) -> tkActor; a.face, a.live = { blink: lid narrowing 0..1, gaze: [x, y] }.

const DE_FACE = [flatM('#05060a'), flatM('#0b0a10'), flatM('#2a2230'), flatM('#e8f0ff', 1.4)];
function prisonerDarkeye417(id = 'DE', opt = {}) {
  const seed = opt.seed ?? 1;
  const a = tkActor((o, mk) => {
    const skin = cel417(['#a59fb3', '#9c98aa', '#aba3b0'][seed % 3], '#3f3a4c', '#736d82', .6), skinD = cel417('#86809a', '#2e2a3a', '#5c566e', .5);
    const { suit, suitD } = tkSuitMats(700 + seed, '#9ba1aa');
    const scarf = cel417('#5a4e48', '#1f1a17', '#3d3430', .4, tkFabric('#5a4e48', 710 + seed, { stains: 10 }));
    o.head = mk.oval(R_HEAD * .62, R_HEAD * .58, R_HEAD * .9, skin, 1, (x, y, z) => [x * (1 - .15 * clamp(-z / .19, 0, 1)), y * (1 - .35 * clamp(-z / .19, 0, 1)), z]);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), DE_FACE); o.head.add(o.face); o.face.scale.set(.64, .6, .92);
    o.neck = mk.cap(.2, .05, .044, skin);
    o.chest = mk.rbox(.2, .28, .52, .08, suit, 1, (x, y, z) => { const u = (z + .26) / .52; return [x * (.85 + .1 * u) - .02 * Math.sin(u * 3), y * (.8 + .24 * u), z]; });
    o.scarf = mk.torus(.13, .055, scarf, .5); o.chest.add(o.scarf); o.scarf.position.set(-.01, 0, .24); o.scarf.scale.set(1.05, 1.3, .9); o.scarf.rotation.y = -.2;
    o.tail = mk.rbox(.02, .08, .24, .01, scarf, .4); o.chest.add(o.tail); o.tail.position.set(-.13, .06, .1); o.tail.rotation.y = .15;
    o.belt = mk.torus(.12, .012, cel417('#a08a60', '#3a2c18', null, .3), .4); o.chest.add(o.belt); o.belt.position.z = -.18;
    o.pelvis = mk.oval(.11, .13, .1, suit, .8);
    for (const s of ['L', 'R']) {
      o['ua' + s] = mk.cap(.29, .055, .05, suit); o['fa' + s] = mk.cap(.27, .028, .022, skin);
      o['roll' + s] = mk.torus(.055, .02, suitD, .5);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.3, a1 * .8, b1 * .8, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .85, b1 * .8, c1 * .85, m, .78, sq, off)); o['gcf' + s].visible = false; o['f3a' + s].visible = o['f3b' + s].visible = false;   // four long fingers (3 + thumb)
      o['tg' + s] = mk.cap(.4, .07, .06, suit); o['sh' + s] = mk.cap(.3, .065, .06, suit); o['shin' + s] = mk.cap(.12, .03, .026, skin);
      o['ft' + s] = mk.oval(.13, .035, .025, skinD, .7, null, [.06, 0, -.03]);
    }
    return (J, t) => {
      const hd = J.hc.clone().add(ap(J.Mc, .09, 0, .02));   // the head pushed forward on the long neck
      place(o.head, hd, J.Mh);
      const L = a.live || {}, nar = clamp(L.blink || 0, 0, 1), gz = L.gaze || [0, 0];
      const F = new Face();
      for (const sd of [-1, 1]) {   // huge almond eyes, lids narrow in from the sides
        const cx = sd * .07, w = .06 * (1 - .55 * nar), hgt = .085;
        F.fan(Array.from({ length: 24 }, (_, i) => { const u = i / 24 * Math.PI * 2; return [cx + Math.cos(u) * w + sd * .01 * Math.sin(u), .01 + Math.sin(u) * hgt * (1 - .3 * Math.abs(Math.cos(u)))]; }).map(([u, v]) => [u, v - .02 * (u - cx) * sd]), 0, .004);
        F.fan(ell(cx + gz[0] * .012 + sd * .015, .045 + gz[1] * .01, .012, .016, 10), 3, .0052);
      }
      F.stroke([[-.025, -.105], [.025, -.105]], .01, .01, 2, .0045);
      setGeo(o.face, F.vs, F.fs, F.mi);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), hd.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .6)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .21)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['roll' + s].position.copy(el.clone().lerp(wr, .1)); o['roll' + s].quaternion.setFromUnitVectors(ZUP, d);
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); const sk = J['kn' + s].clone().lerp(J['an' + s], .72); segPlace(o['sh' + s], J['kn' + s], sk); segPlace(o['shin' + s], sk, J['an' + s]);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.03)), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.1 });
  a.face = 'normal, level, dash'; a.live = {};
  return a;
}
