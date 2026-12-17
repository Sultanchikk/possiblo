// Kirito's outfits on his main model actor417 (approved face + bolt), monk_crush BIBLE §5.1, each a LIVE garment (user 2026-12-17):
//   'hoodie'       the approved plain purple hoodie (src/animation/Hoodie417.js), dark joggers, white sneakers
//   'ramen_apron'  the hoodie + a white kitchen apron (lagged sheet, ties) + a paper cap
//   'robe'         the novice robe (src/animation/Robe417.js), grandpa's beads on the right wrist
//   kid: true      little Kirito at five: the same head, face and bolt, body .55, head 1.45 x relative (round, big), tiny hoodie
// Include after shaders/anime.js, characters/protagonist417.js, src/animation/Robe417.js and src/animation/Hoodie417.js.
//   const KO = kiritoOutfit417(id, expression, { outfit, kid, home: [V3, yaw], legs: t => 'cross' | 'stand' })
//   KO.draw(t) -> local joints; KO.root (scale/position), KO.pose(t) (local J), KO.world(v) local -> world.
// Each instance has its own rig id (KEYS[id], HOME[id] = [V3(), yaw]); the root carries the world position and the kid scale.
function kiritoOutfit417(id, expression, opt = {}) {
  const before = new Set(scene.children);
  const ch = actor417(id, false, expression), o = ch.o, outfit = opt.outfit || 'hoodie', kid = !!opt.kid;
  for (const s of ['L', 'R']) { o['sleeve' + s].visible = false; for (const c of o['sleeve' + s].children) c.visible = false; o['crop' + s].visible = false; }
  o.chest.visible = false; for (const c of o.chest.children) c.visible = false;
  let garment, extra = null;
  if (outfit === 'robe') {
    for (const s of ['L', 'R']) o['tg' + s].material = cel417('#2a2d34', '#111318', null, .2);
    garment = robe417(ch, { base: '#8f939b', shade: '#474c57', mid: '#6c717b', trim: '#34373f', inner: '#d8d4c8', rope: '#b49763', beads: 'R', seed: 417, ...(opt.robe || {}) });
  } else {
    const jog = cel417('#3b3f4a', '#15171d', '#272a32', .35), shoe = cel417('#f4f3f6', '#9c9aa6', '#c9c7d0', .5);
    for (const s of ['L', 'R']) { o['tg' + s].material = jog; o['sh' + s].material = jog; o['ft' + s].material = shoe; for (const c of o['ft' + s].children) c.visible = false; }
    garment = hoodie417(ch, kid ? { seed: 4172 } : {});
    if (outfit === 'ramen_apron') extra = ramenApron417(ch);
  }
  // one root group for everything this outfit added (scale, world position, visibility)
  const root = new THREE.Group(); scene.add(root);
  for (const c of [...scene.children]) if (!before.has(c) && c !== root) root.add(c);
  const home = opt.home || [V3(), 0]; root.position.copy(home[0]); HOME[id] = [V3(), home[1]];
  if (!KEYS[id]) KEYS[id] = [[0, P({ hz: .915, lean: 0, twist: 0, hp: 0, LF: [.085, .114], RF: [-.085, -.114], LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1, calm: 1 })]];
  const S = kid ? .5 : 1, HK = kid ? 1.75 : 1; root.scale.setScalar(S);
  const legsFn = opt.legs || (() => 'stand');
  const cacheO = new Map();
  function pose(t) {
    const key = t.toFixed(5); if (cacheO.has(key)) return cacheO.get(key);
    const J = { ...rig(id, t) };
    if (legsFn(t) === 'cross') crossLegs417(J);
    if (cacheO.size > 3000) cacheO.clear(); cacheO.set(key, J); return J;
  }
  function draw(t) {
    const J = pose(t); ch.poseVisual(J, t);
    if (HK !== 1) { o.head.scale.setScalar(HK); o.head.position.add(ap(J.Mh, 0, 0, R_HEAD * (HK - 1) * .9)); }   // the kid's big round head sits on the same neck
    if (legsFn(t) === 'cross') for (const s of ['L', 'R']) o['ft' + s].visible = false; else if (outfit !== 'robe') for (const s of ['L', 'R']) o['ft' + s].visible = true;
    garment.update(J, t, pose); if (extra) extra.update(J, t, pose);
    return J;
  }
  return { id, ch, root, garment, extra, pose, draw, kid, world: v => root.localToWorld(v.clone()), head: () => o.head.getWorldPosition(V3()), show(v) { root.visible = v; } };
}
// seated cross-legged legs (same solver as characters/kirito_robe417.js)
function crossLegs417(J) {
  const fwd = ap(J.Y, 1, 0, 0), left = ap(J.Y, 0, 1, 0);
  for (const [s, sd] of [['L', 1], ['R', -1]]) { const hj = J['hj' + s];
    const kd = fwd.clone().multiplyScalar(.5).addScaledVector(left, sd * .84).add(V3(0, 0, -.14)).normalize(); const kn = hj.clone().addScaledVector(kd, DIM.th); kn.z = Math.max(kn.z, .095);
    const kn2 = hj.clone().addScaledVector(kn.clone().sub(hj).normalize(), DIM.th);
    const ad = fwd.clone().multiplyScalar(s === 'L' ? .42 : .3).addScaledVector(left, -sd * .9).add(V3(0, 0, s === 'L' ? -.03 : -.08)).normalize();
    const an = kn2.clone().addScaledVector(ad, DIM.sh); an.z = Math.max(an.z, s === 'L' ? .085 : .07);
    J['kn' + s] = kn2; J['an' + s] = kn2.clone().addScaledVector(an.clone().sub(kn2).normalize(), DIM.sh); }
  return J;
}
// the ramen-shop apron: a white cotton sheet from the waist to the knees, lagging and swinging with the hips, ties at the back, a paper cap
function ramenApron417(ch) {
  const tex = robeFabric417(4173, '#f6f4ef'); const white = cel417('#f2f0ea', '#a7a59f', '#d2d0ca', .5, tex), tie = cel417('#e6e3dc', '#8f8c86', null, .3);
  white.side = THREE.DoubleSide; const ol = anime.outline, G = robeGrid417(12, 11, false), apron = M(G, white, ol); apron.frustumCulled = false; for (const c of apron.children) c.frustumCulled = false;
  const ties = [0, 1].map(() => { const g = robeGrid417(6, 5); return { g, m: M(g, tie, ol * .4) }; });
  const cap = M(new THREE.CylinderGeometry(.16, .2, .11, 28, 1, true).rotateX(Math.PI / 2), cel417('#fbfaf6', '#b3b0aa', null, .4), ol * .6); cap.material.side = THREE.DoubleSide;
  const capTop = M(new THREE.CircleGeometry(.16, 28), cel417('#fbfaf6', '#b3b0aa', null, .4), ol * .4);
  const down = V3(0, 0, -1);
  return {
    update(J, t, history) {
      const H = J.hip, X = ap(J.Mc, 1, 0, 0), Y = ap(J.Mc, 0, 1, 0), Z = ap(J.Mc, 0, 0, 1), Xp = ap(J.Mp, 1, 0, 0);
      const lag = robeLag417(t, f => history(f).hip, 70, 6, 1, .14).multiplyScalar(.9), kn = J.knL.clone().add(J.knR).multiplyScalar(.5);
      robeSet417(G, put => { for (let i = 0; i <= 12; i++) { const v = i / 12; for (let k = 0; k < 11; k++) { const u = (k / 10 - .5) * 2;
        const top = H.clone().addScaledVector(Z, .1).addScaledVector(X, .145).addScaledVector(Y, u * .16);
        const kneeFront = Math.max(0, kn.clone().sub(H).dot(Xp)) + .1;
        const p = top.clone().addScaledVector(down, .52 * v).addScaledVector(Xp, kneeFront * v * v * .9 + .02 * v).addScaledVector(Y, u * .03 * v).addScaledVector(lag, v * v);
        p.addScaledVector(Xp, .01 * Math.sin(3 * u + v * 2 + t * 1.2) * v); put(i * 11 + k, p); } } });
      ties.forEach(({ g }, e) => robeSet417(g, put => { const sd = e ? -1 : 1, base = H.clone().addScaledVector(Z, .1).addScaledVector(X, -.12).addScaledVector(Y, sd * .03);
        for (let i = 0; i <= 6; i++) { const u = i / 6, c = base.clone().addScaledVector(down, .16 * u).addScaledVector(Y, sd * .04 * u).addScaledVector(lag, u * 1.2 * -1);
          for (let k = 0; k < 5; k++) { const b = 2 * Math.PI * k / 5; put(i * 5 + k, c.clone().addScaledVector(X, Math.cos(b) * .012).addScaledVector(Y, Math.sin(b) * .004)); } } }));
      const hc = ch.o.head.position.clone(), Mh = J.Mh, top = hc.clone().add(ap(Mh, -.01, 0, R_HEAD * .78));
      cap.position.copy(top); cap.quaternion.setFromRotationMatrix(Mh); capTop.position.copy(top.clone().add(ap(Mh, 0, 0, .055))); capTop.quaternion.setFromRotationMatrix(Mh);
    },
  };
}
