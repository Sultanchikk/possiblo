// kael_soldier: the troops of Kael's home world in his memory (c04_s020, c04_s021; shown only as white outline drawings). Design sheet:
// role: the column that charges behind Kael, and the facility guards he kicks down (opt.guard). Read as silhouettes, so the outline carries it.
// centre of gravity: forward, rifle at port arms; they run hunched.
// proportions: 1.25 x Kirito (Kael's people, but stockier than him): long jaw under a domed helmet with a T visor, a pack, long legs.
// silhouette at thumbnail: dome helmet + long rifle diagonal across the chest + backpack hump; guards (opt.guard) wear a crested cap and a baton.
// expression: hidden by the visor (the T slit tilts); fear on the guards = the head snaps back.
// garment: padded field jacket with a high collar, webbing belt with pouches, wraps on the shins, heavy boots.
// signature gesture: rifle raised in the charge; walk: a hunched run.
// Contract: kaelSoldier417(id, { home, keys, seed, guard }) -> tkActor; a.rifle = true|false.

function kaelSoldier417(id, opt = {}) {
  const seed = opt.seed ?? 1, guard = !!opt.guard;
  const a = tkActor((o, mk) => {
    const cloth = cel417('#5d6a58', '#232a22', '#3f4a3c', .6, tkFabric('#5d6a58', 820 + seed, { stains: 8 })), dark = cel417('#33392f', '#101310', '#22271f', .5);
    const skin = cel417('#647487', '#262c38', '#46505f', .5);
    o.head = mk.oval(R_HEAD * .7, R_HEAD * .64, R_HEAD * .76, skin, 1);
    o.jaw = mk.oval(R_HEAD * .4, R_HEAD * .42, R_HEAD * .46, skin, .9, (x, y, z) => { const k = Math.max(0, -z / (R_HEAD * .46)); return [x + .015 * k, y * (1 - .4 * k), z]; }); o.head.add(o.jaw); o.jaw.position.set(.04, 0, -.11);
    o.helm = guard ? mk.rbox(.3, .28, .1, .04, dark, 1) : mk.oval(R_HEAD * .8, R_HEAD * .74, R_HEAD * .62, cloth, 1, (x, y, z) => [x, y, Math.max(z, -.02)]);
    o.head.add(o.helm); o.helm.position.set(guard ? .02 : -.01, 0, guard ? .12 : .05);
    o.visor = mk.rbox(.02, .2, .03, .008, dark, .4); o.head.add(o.visor); o.visor.position.set(.15, 0, .02); o.visor.visible = !guard;
    o.neck = mk.cap(.14, .05, .05, skin);
    o.chest = mk.rbox(.28, .36, .58, .1, cloth, 1, (x, y, z) => { const u = (z + .29) / .58; return [x, y * (.82 + .24 * u), z]; });
    o.collar = mk.torus(.08, .03, cloth, .6); o.chest.add(o.collar); o.collar.position.z = .3;
    o.web = mk.torus(.16, .02, dark, .5); o.chest.add(o.web); o.web.position.z = -.18; o.web.scale.set(.9, 1.05, 1);
    for (const y of [-.1, .1]) { const pch = mk.rbox(.06, .07, .08, .015, dark, .5); o.web.add(pch); pch.position.set(.15, y, 0); }
    if (!guard) { o.pack = mk.rbox(.16, .3, .34, .05, dark, .9); o.chest.add(o.pack); o.pack.position.set(-.21, 0, .06); }
    o.pelvis = mk.oval(.13, .16, .12, cloth);
    for (const s of ['L', 'R']) {
      o['ua' + s] = mk.cap(.29, .056, .05, cloth); o['fa' + s] = mk.cap(.27, .05, .042, cloth);
      tkMitt(o, s, dark, mk, 1.1);
      o['tg' + s] = mk.cap(.4, .09, .075, cloth); o['sh' + s] = mk.cap(.36, .07, .062, dark);
      o['ft' + s] = mk.rbox(.25, .11, .11, .04, dark, .9);
    }
    o.rifle = new THREE.Group(); scene.add(o.rifle);
    { const b = mk.rbox(.9, .05, .08, .015, dark, .8); o.rifle.add(b); b.position.x = .15; const st = mk.rbox(.22, .05, .12, .02, dark, .7); o.rifle.add(st); st.position.set(-.38, 0, -.03); const mg = mk.rbox(.06, .04, .14, .01, dark, .6); o.rifle.add(mg); mg.position.set(.02, 0, -.1); }
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mh, 0, 0, -.04)), J.Mh);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .05)), J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .6)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .22)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        segPlace(o['ua' + s], J['sh' + s], J['el' + s]); segPlace(o['fa' + s], J['el' + s], J['wr' + s]); tkPoseMitt(o, s, sd, J, 1.1);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        place(o['ft' + s], J['an' + s].clone().addScaledVector(J.fdir, .05).add(V3(0, 0, -.03)), tkFeetBasis(J));
      }
      o.rifle.visible = a.rifle && !guard;   // the rifle spans the two fists (right hand on the grip)
      if (o.rifle.visible) { const A = o.glR.position, B = o.glL.position, X = d0(B.clone().sub(A)); o.rifle.position.copy(A); const up = ap(J.Mc, 0, 0, 1), Y = up.clone().cross(X).normalize(), Z = X.clone().cross(Y); o.rifle.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.25 });
  a.rifle = !guard;
  return a;
}
