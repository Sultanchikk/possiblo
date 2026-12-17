// Kirito in the temple (monk_crush, BIBLE §5.1 novice_robe): the main model actor417('K') (approved face + bolt) wearing the live
// novice robe (src/animation/Robe417.js), grandpa's wooden prayer beads on the RIGHT wrist (anchor 1: the slap hand).
// Include after shaders/anime.js, characters/protagonist417.js and src/animation/Robe417.js.
//   const KR = kiritoRobe417(expr)  -> { ch, robe, pose(t) -> J (world joints, cached), draw(t) }
//   KR.legs(J, mode): 'cross' = seated cross-legged on the floor (knees out, ankles crossed in front), 'stand' = the rig's legs.
// The rig gives the spine, head and arms (KEYS.K, rig('K', t)); seated legs are solved here with the rig's segment lengths.
function kiritoRobe417(expression, opt = {}) {
  const ch = actor417('K', false, expression);
  const o = ch.o;
  // the robe covers the shirt box, the short sleeves and the cropped trousers; the thighs under it turn dark (no light grey poke-through)
  o.chest.visible = false; for (const c of o.chest.children) c.visible = false;
  for (const s of ['L', 'R']) { o['sleeve' + s].visible = false; for (const c of o['sleeve' + s].children) c.visible = false; o['crop' + s].visible = false;
    o['tg' + s].material = cel417('#2a2d34', '#111318', null, .2); }
  const robe = robe417(ch, { base: '#8f939b', shade: '#474c57', mid: '#6c717b', trim: '#34373f', inner: '#d8d4c8', rope: '#b49763', beads: 'R', seed: 417, ...opt });
  const legsFn = opt.legs || (() => 'cross');
  const crossLegs = (J) => {   // seated: hip joints from the rig, knees out to the sides, shins crossed in front (left shin in front)
    const Y = J.Y, fwd = ap(Y, 1, 0, 0), left = ap(Y, 0, 1, 0);
    for (const [s, sd] of [['L', 1], ['R', -1]]) {
      const hj = J['hj' + s];
      const kd = fwd.clone().multiplyScalar(.5).addScaledVector(left, sd * .84).add(V3(0, 0, -.14)).normalize();
      const kn = hj.clone().addScaledVector(kd, DIM.th); kn.z = Math.max(kn.z, .095);
      const kn2 = hj.clone().addScaledVector(kn.clone().sub(hj).normalize(), DIM.th);
      const ad = fwd.clone().multiplyScalar(s === 'L' ? .42 : .3).addScaledVector(left, -sd * .9).add(V3(0, 0, s === 'L' ? -.03 : -.08)).normalize();
      const an = kn2.clone().addScaledVector(ad, DIM.sh); an.z = Math.max(an.z, s === 'L' ? .085 : .07);
      const an2 = kn2.clone().addScaledVector(an.clone().sub(kn2).normalize(), DIM.sh);
      J['kn' + s] = kn2; J['an' + s] = an2;
    }
    return J;
  };
  const cache417 = new Map();
  function pose(t) {
    const key = t.toFixed(5); if (cache417.has(key)) return cache417.get(key);
    const base = rig('K', t), J = { ...base };
    if (legsFn(t) === 'cross') crossLegs(J);
    if (cache417.size > 4000) cache417.clear(); cache417.set(key, J); return J;
  }
  function draw(t) {
    const J = pose(t);
    ch.poseVisual(J, t);
    if (legsFn(t) === 'cross') for (const [s, sd] of [['L', 1], ['R', -1]]) {   // feet lie on their outer edge, soles up-ish, along the crossing shin
      const d = J['an' + s].clone().sub(J['kn' + s]).normalize(), up = V3(0, 0, 1), side = d.clone().cross(up).normalize();
      const fx = d.clone().multiplyScalar(.55).addScaledVector(ap(J.Y, 1, 0, 0), .45).normalize(), fz = side.clone().multiplyScalar(-sd).lerp(up, .35).normalize();
      const fy = fz.clone().cross(fx).normalize(); place(o['ft' + s], J['an' + s], new THREE.Matrix4().makeBasis(fx, fy, fx.clone().cross(fy).normalize()));
    }
    for (const s of ['L', 'R']) o['ft' + s].visible = legsFn(t) !== 'cross';   // seated: the feet stay under the robe
    robe.update(J, t, pose);
    return J;
  }
  return { ch, robe, pose, draw, crossLegs };
}
