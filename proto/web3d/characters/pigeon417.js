// pigeon417: the temple pigeon of c01 (BIBLE §5 `birds`) and a falling feather. Design sheet (STUDIO417, hero finish):
// role: sits on a rafter beam, startles at the gag, takes off and flies out of a high window; one feather spirals down to the floor.
// centre of gravity: a plump chest over short pink legs; head bobs forward-back as it shifts.
// proportions: 32 cm beak to tail, wings 60 cm spread; small head, round chest, a fan tail.
// silhouette at thumbnail: a grey teardrop with a little head; in flight a wide W of wings with spread primaries.
// colour: slate blue-grey, a darker head, an iridescent green-violet neck band, two black wing bars, dark primaries and tail band,
//   orange eye ring, dark beak with a white cere, coral legs.
// expression: head tilt and bob, the eye (pupil + ring), a startle (head up, feathers puffed), the flap.
// construction: oval body with a puffed breast, neck collar of two iridescent bands, wings = covert blade + 5 primaries + 3 secondaries
//   (extruded feather shapes) on a shoulder hinge; tail = 9 fanned feathers; legs and 4 toes each.
// material response: soft matte feathers, a sheen on the neck, glossy eye and beak.
// signature gesture: the take-off: crouch, a big first down-stroke, climb, then fast flaps.
// Contract: const pg = pigeon417({ perch, exit, t0, dur, seed, peck })   (peck: pecks/s at the ground while it stands; t0 = Infinity never flies) -> { root, update(t), pos(t) }; perch/exit world V3, t0 take-off time,
//   dur flight time to the exit (it keeps going past it). Deterministic in t. featherFall417({ from, to, t0, dur, seed }) -> { root, update(t) }.
// Plan (MODULE_RULES §2): a) flap angle = 1.05 sin(2 pi 6.5 t') with a fold on the up-stroke; path = cubic Bezier perch -> lift -> exit,
//   arc length eased (slow start, accelerate); heading and pitch from the path tangent; perched: a head bob every ~1.4 s (stepped, on ones);
//   feather: a pendulum sway A sin(w s) (A decaying), roll = sway phase, slow yaw spin, z falls with an ease-out, lands flat.
//   b) own meshes only. c) no foot slide on the perch (the feet stay at the perch point until the push-off).

function pigeon417(spec = {}) {
  const r = rng(spec.seed || 77), root = new THREE.Group(); scene.add(root);
  const slate = cel417('#8e97a8', '#4a5060', '#6c7484', .6), head = cel417('#6f7686', '#363b48', '#545a68', .6), dark = cel417('#3b404c', '#15171d', null, .4);
  const iridG = cel417('#4f9a7c', '#1f4a3a', '#357a60', .9), iridV = cel417('#86629e', '#3a2448', '#614676', .9), coral = cel417('#d9737a', '#7a2c34', null, .3);
  const beakM = cel417('#2c2c31', '#0c0c0f', null, .3), cere = cel417('#ece8e0', '#9a958a', null, .2), eyeR = flatM('#e8862e'), ink = flatM('#08080a');
  const K = anime.outline * .55, part = (g, m, w = 1) => { const x = M(g, m, K * w); scene.remove(x); return x; };
  const body = new THREE.Group(); root.add(body);
  const torso = part(geo(...ellipGeo(.13, .07, .075, 28, 16, (x, y, z) => [x, y * (1 - .25 * Math.max(0, -x / .13) ** 2), z + .018 * Math.max(0, x / .13) * (z < 0 ? 1 : 0) - .01 * Math.max(0, -x / .13)])), slate); body.add(torso);
  const breast = part(geo(...ellipGeo(.07, .06, .065, 20, 12)), slate); body.add(breast); breast.position.set(.07, 0, -.01);
  const neck = new THREE.Group(); body.add(neck); neck.position.set(.11, 0, .04);
  const nk = part(geo(...ellipGeo(.045, .042, .055, 18, 12)), head); neck.add(nk); nk.position.set(0, 0, .02);
  const b1 = part(new THREE.TorusGeometry(.04, .011, 8, 24), iridG, .6); neck.add(b1); b1.rotation.y = Math.PI / 2 - .4; b1.position.set(-.005, 0, .005); b1.scale.set(1, 1.05, 1);
  const b2 = part(new THREE.TorusGeometry(.037, .009, 8, 24), iridV, .6); neck.add(b2); b2.rotation.y = Math.PI / 2 - .4; b2.position.set(.004, 0, .028);
  const hd = new THREE.Group(); neck.add(hd); hd.position.set(.02, 0, .07);
  const skull = part(geo(...ellipGeo(.036, .03, .032, 20, 12)), head); hd.add(skull);
  const bk = part(new THREE.ConeGeometry(.009, .032, 10).rotateZ(-Math.PI / 2).translate(.052, 0, -.006), beakM, .6); hd.add(bk);
  const cr = part(geo(...ellipGeo(.008, .007, .005, 10, 6)), cere, .3); hd.add(cr); cr.position.set(.038, 0, -.001);
  const eyes = [-1, 1].map(sd => { const g = new THREE.Group(); hd.add(g); g.position.set(.012, sd * .027, .006); g.rotation.z = sd * .25;
    const ring = new THREE.Mesh(new THREE.CircleGeometry(.0085, 16), eyeR), pu = new THREE.Mesh(new THREE.CircleGeometry(.0048, 12), ink), gl = new THREE.Mesh(new THREE.CircleGeometry(.0016, 8), flatM('#ffffff'));
    for (const [m, o] of [[ring, .0005], [pu, .001], [gl, .0015]]) { m.rotation.x = -sd * Math.PI / 2; m.position.y = sd * o; g.add(m); } gl.position.x = .002; gl.position.z = .002; return g; });
  // feather shapes (extruded, thin): covert blade, primary, tail feather
  const ext = (S, d = .004) => { const G = new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: false, curveSegments: 8 }); G.translate(0, 0, -d / 2); G.computeVertexNormals(); return G; };
  const blade = new THREE.Shape(); blade.moveTo(0, .02); blade.quadraticCurveTo(.06, .03, .15, .0); blade.lineTo(.15, -.035); blade.quadraticCurveTo(.07, -.05, 0, -.035); blade.lineTo(0, .02);
  const prim = new THREE.Shape(); prim.moveTo(0, .008); prim.quadraticCurveTo(.08, .012, .13, 0); prim.quadraticCurveTo(.08, -.014, 0, -.008); prim.lineTo(0, .008);
  const wings = [-1, 1].map(sd => {
    const w = new THREE.Group(); body.add(w); w.position.set(.045, sd * .055, .04);
    const arm = new THREE.Group(); w.add(arm);   // the wing plane: x = along the wing (out), y = chord (back)
    const cov = part(ext(blade), slate); arm.add(cov); cov.rotation.set(0, 0, 0);
    for (const k of [0, 1]) { const bar = part(new THREE.BoxGeometry(.075, .007, .005), dark, .2); arm.add(bar); bar.position.set(.06 + k * .02, -.015 - k * .012, .002); bar.rotation.z = -.2; }
    const prims = []; for (let i = 0; i < 5; i++) { const f = part(ext(prim, .003), dark, .5); arm.add(f); f.position.set(.13, -.005 - i * .006, 0); prims.push(f); }
    const secs = []; for (let i = 0; i < 3; i++) { const f = part(ext(prim, .003), slate, .5); arm.add(f); f.position.set(.04 + i * .03, -.03, 0); f.rotation.z = -Math.PI / 2 + .2; f.scale.set(.5, 1, 1); secs.push(f); }
    return { w, arm, prims, secs, sd };
  });
  const tail = new THREE.Group(); body.add(tail); tail.position.set(-.12, 0, .01);
  const tf = []; for (let i = 0; i < 9; i++) { const f = part(ext(prim, .003), i % 2 ? slate : head, .5); tail.add(f); tf.push(f); const band = part(new THREE.BoxGeometry(.022, .012, .004), dark, 0); f.add(band); band.position.set(.112, 0, .002); }
  const legs = [-1, 1].map(sd => { const g = new THREE.Group(); body.add(g); g.position.set(.02, sd * .025, -.06);
    const shank = part(geo(...capsuleGeo(.04, .006, .005)), coral, .4); g.add(shank); shank.rotation.y = Math.PI; shank.position.z = 0;
    for (let k = 0; k < 4; k++) { const toe = part(geo(...capsuleGeo(.026, .0035, .0028)), coral, .3); g.add(toe); toe.position.z = -.042; toe.quaternion.setFromUnitVectors(ZUP, k === 3 ? V3(-1, 0, -.1).normalize() : V3(1, (k - 1) * .5, -.1).normalize()); }
    return g; });
  root.scale.setScalar(spec.scale || 1);
  const perch = spec.perch || V3(), exit = spec.exit || V3(2, 0, 1), t0 = spec.t0 ?? 1, dur = spec.dur ?? 1.6;
  const fw0 = d0(V3(exit.x - perch.x, exit.y - perch.y, 0));
  const c1 = perch.clone().add(V3(0, 0, .45)).addScaledVector(fw0, .15), c2 = exit.clone().addScaledVector(d0(exit.clone().sub(perch)), -.6).add(V3(0, 0, .25));
  const bez = u => { const v = 1 - u; return perch.clone().multiplyScalar(v * v * v).addScaledVector(c1, 3 * v * v * u).addScaledVector(c2, 3 * v * u * u).addScaledVector(exit, u * u * u); };
  const H = (n) => { const x = Math.sin(n * 91.7 + (spec.seed || 77) * 3.1) * 43758.5; return x - Math.floor(x); };
  function pos(t) {   // world position (feet point) and flight progress
    const s = t - t0 - .2; if (s <= 0) return { p: perch.clone(), u: 0, fly: 0 };
    const u = Math.min(1.6, s / dur), e = u <= 1 ? u * u * (1.6 - .6 * u) : 1 + (u - 1);   // slow start, accelerating
    const p = e <= 1 ? bez(e) : exit.clone().addScaledVector(d0(exit.clone().sub(c2)), (e - 1) * 1.8);
    return { p, u, fly: 1 };
  }
  function update(t) {
    const s = t - t0, { p, fly } = pos(t);
    root.position.copy(p);
    // heading and pitch
    let fwd = fw0.clone(), pitch = 0;
    if (fly) { const q = pos(t + 1 / 60).p.sub(p); if (q.lengthSq() > 1e-8) { fwd = d0(V3(q.x, q.y, 0)); pitch = Math.atan2(q.z, Math.hypot(q.x, q.y)) * .7; } }
    root.rotation.set(0, 0, Math.atan2(fwd.y, fwd.x));
    body.position.set(0, 0, .075); body.rotation.set(0, -pitch - (fly ? .25 : 0), 0);
    // perched life: a stepped head bob / tilt every ~1.4 s, a crouch before the push-off
    const k = Math.floor(Math.max(0, t) / 1.4), ph = (Math.max(0, t) % 1.4) / 1.4;
    const bob = !fly && s < 0 ? (ph < .12 ? Math.sin(ph / .12 * Math.PI) : 0) : 0;
    hd.position.set(.02 + .018 * bob, 0, .07); hd.rotation.set((H(k) - .5) * .6 * (fly ? 0 : 1), (H(k + 9) - .5) * .4, (H(k + 3) - .5) * .9 * (fly ? .2 : 1));
    const crouch = s > 0 && s < .2 ? Math.sin(s / .2 * Math.PI / 2) : 0;
    body.position.z = .075 - .025 * crouch; neck.rotation.y = -.35 * crouch + (fly ? .35 : 0);
    if (s > -.15 && s < .05) { hd.rotation.x = 0; hd.position.z = .085; }   // the startle: head up, still
    if (spec.peck && !fly && s < 0) {   // ground pecking (spec.peck = pecks per second): neck dips fast (3 frames), holds 2, comes back eased; body tips forward
      const P1 = 1 / spec.peck, q = ((Math.max(0, t) + (spec.seed || 0) * .13) % P1) / P1, dip = q < .1 ? Math.sin(q / .1 * Math.PI / 2) : q < .17 ? 1 : q < .4 ? 1 - ss((q - .17) / .23) : 0;
      neck.rotation.y = .95 * dip; body.rotation.y = .35 * dip; hd.rotation.set(0, .2 * dip, 0); }
    for (const l of legs) { l.visible = true; l.rotation.y = fly ? 1.2 : 0; l.scale.setScalar(fly ? .8 : 1); }
    // wings: folded on the back when perched; in flight a 6.5 Hz flap with a fold on the up-stroke
    const fl = fly ? Math.sin(2 * Math.PI * 6.5 * (t - t0 - .2) + Math.PI / 2) : 0, first = s > .12 && s < .3 ? Math.sin((s - .12) / .18 * Math.PI) : 0;
    for (const { w, arm, prims, secs, sd } of wings) {
      if (!fly && first === 0) { w.rotation.set(0, 0, 0); arm.rotation.set(-sd * .5, -.12, Math.PI, 'XYZ'); arm.position.set(.0, -sd * .012, .012); arm.scale.set(.95, sd, 1);   // folded along the back, span to the tail, trailing edge down the flank
        prims.forEach((f, i) => { f.rotation.set(0, 0, -.06 * i); }); secs.forEach(f => f.visible = false); continue; }
      const up = fly ? fl : -first, fold = fly ? Math.max(0, fl) * .45 : 0;
      w.rotation.set(sd * (.15 + up * 1.05), 0, sd * Math.PI / 2 + sd * .12, 'XYZ'); arm.position.set(0, 0, 0);
      arm.rotation.set(0, 0, 0); arm.scale.set(1 - fold * .35, -sd, 1);   // leading edge forward on both sides
      prims.forEach((f, i) => { f.rotation.set(0, 0, -.12 * i * (1 - fold) - .05 + fold * .2); }); secs.forEach(f => f.visible = true);
    }
    tf.forEach((f, i) => { const a2 = (i - 4) / 4 * (fly ? .7 : .22); f.rotation.set(0, fly ? .1 : .05, Math.PI + a2); f.position.set(0, (i - 4) * .004, 0); });
    tail.rotation.y = fly ? .05 + .08 * fl : -.16;
    return p;
  }
  update(0);
  return { root, update, pos };
}
function featherFall417(spec = {}) {
  const root = new THREE.Group(); scene.add(root);
  const vane = cel417('#c9cdd6', '#6d7280', '#9ea3ae', .5), shaft = cel417('#eceef2', '#9a9ea8', null, .2), tip = cel417('#5a606e', '#23262e', null, .3);
  const S = new THREE.Shape(); S.moveTo(0, 0); S.quadraticCurveTo(.03, .016, .085, .012); S.quadraticCurveTo(.1, .004, .1, 0); S.quadraticCurveTo(.06, -.014, .012, -.008); S.lineTo(0, 0);
  const G = new THREE.ExtrudeGeometry(S, { depth: .0015, bevelEnabled: false, curveSegments: 10 }); G.translate(0, 0, -.00075); G.computeVertexNormals();
  const v = M(G, vane, anime.outline * .35); scene.remove(v); root.add(v);
  const q = M(geo(...capsuleGeo(.1, .0016, .001)), shaft, 0); scene.remove(q); root.add(q); q.rotation.y = Math.PI / 2;
  const tp = M(new THREE.BoxGeometry(.016, .008, .0016), tip, 0); scene.remove(tp); root.add(tp); tp.position.set(.088, .003, 0);
  const from = spec.from || V3(0, 0, 3), to = spec.to || V3(.3, .2, 0), t0 = spec.t0 ?? 0, dur = spec.dur ?? 3, sd = spec.seed || 5;
  function update(t) {
    const s = clamp((t - t0) / dur, 0, 1); root.visible = t >= t0 - 1e-6 || spec.always;
    const fall = 1 - (1 - s) ** 1.25, A = .22 * (1 - .6 * s), w = 2 * Math.PI * .85, ph = w * (t - t0) + sd;
    const base = from.clone().lerp(to, fall), sway = s < 1 ? Math.sin(ph) * A : 0;
    root.position.set(base.x + sway * .8, base.y + sway * .6, s < 1 ? base.z + .04 * Math.abs(Math.cos(ph)) * (1 - s) : to.z + .002);
    if (s >= 1) root.rotation.set(0, 0, sd + dur * 1.3, 'ZXY');   // lies flat where it landed
    else root.rotation.set(Math.cos(ph) * .65 * (1 - s * .5), .2 * Math.sin(ph * .5), (t - t0) * 1.3 + sd, 'ZXY');
  }
  update(0); return { root, update };
}
