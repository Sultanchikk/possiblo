// characters/broker.js: the Broker, a thin grey alien trader (tartarus c02 s022-s028). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: the first alien the hero sees; buys "human allocation". Calm, curious, cold; speaks through a glowing collar.
// - Centre of gravity: high and forward; the long neck carries the head ahead of the chest; sits deep, knees high.
// - Proportions: 1.14 x Kirito; tall narrow skull (no hair, no ears), very long fingers (twice human), narrow shoulders.
// - Silhouette at thumbnail size: a long-skulled teardrop on a stem neck, the cone of a floor-length robe; the lit ring at the throat.
// - Must not read like the Warden's pilot (c09): taller, smoother, collar always lit.
// - Expression range: large black almond eyes (no whites), lids slide down for contempt; a tiny lipless mouth; no brows.
// - Garment construction: a floor-length robe of deep plum with a high stiff collar, a silver-grey sash, bell sleeves, soft slippers.
// - Material response: matte skin with a cool rim; the collar is emissive cyan (bloom layer), a waveform that pulses with the voice.
// - Signature gesture: the long fingers drum one after another like spider legs; the collar flickers when it laughs.
// - Walk rhythm: gliding, short steps hidden under the robe, head level, hands folded.
function broker417(who = 'B') {
  const C = EK.C;
  const skin = C('#9298a4', '#4b5160', '#6f7584', .9), robeT = EK.cloth('robe', '#ffffff', { weave: 1, rep: [3, 6], speck: 400 });
  const robe = C('#55386a', '#21142c', '#3a2650', .55, robeT), sash = C('#9aa0ae', '#474c5a', null, .8);
  const glow = new THREE.MeshBasicMaterial({ color: 0x7ff3ff }), glowDim = new THREE.MeshBasicMaterial({ color: 0x2a8a9a });
  const D = {
    s: 1.14, skinMat: skin, head: { sc: [.9, .8, 1.32] }, neck: [.2, .036],
    chest: [.22, .33, .6, .07, .38], top: robe, sleeveR: .085, sleeveMat: robe, pants: robe, pantR: [.08, .07, .06, .05], hem: false,
    shoeMat: C('#3a2a46', '#140c1c'), shoe: [.12, .042, .032], hands: skin,
    face: {
      mats: EK.faceMats('#1a1820', '#08070c', '#08070c', '#a8f8ff', '#3a3f4c'),
      eyeR: .046, eyeH: .55, eyeX: .074, eyeY: .02, pupil: .2, lt: .45, noBrow: true, mouthY: -.11, mouthW: .7, line: .011,
      extra(F) { for (const sd of [-1, 1]) F.stroke([[sd * .008, -.06], [sd * .006, -.066]], .006, .004, 0, .004); },   // two slit nostrils
    },
    build(o, k) {
      o.robe = k.skirt(.19, .34, 1.02, C('#55386a', '#21142c', '#3a2650', .55, robeT), 0, .8, .8);
      o.sash = k.M2(new THREE.TorusGeometry(.165, .02, 8, 40), sash, .5); o.sash.scale.set(.8, 1, 1);
      const hc = k.tube(.12, .1, .06, robe, .7); hc.position.z = .28; o.chest.add(hc);                       // low stiff collar under the glowing ring
      // the glowing collar: 18 segments; the scene drives o.collarLevel (0..1) from the voice
      o.collar = new THREE.Group(); o.collarSeg = [];
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, seg = new THREE.Mesh(new THREE.BoxGeometry(.012, .026, .03), glow); seg.position.set(Math.cos(a) * .128, Math.sin(a) * .128, 0); seg.rotation.z = a; seg.layers.enable(2); o.collar.add(seg); o.collarSeg.push(seg); }
      const band = k.M2(new THREE.TorusGeometry(.124, .01, 8, 40), C('#2a2f3a', '#0c0e14', null, 1), .5); o.collar.add(band);
      scene.add(o.collar);
      for (const s of ['L', 'R']) { o['bell' + s] = k.tube(.07, .12, .12, robe, .7, 28, true); o['bell' + s].material = C('#55386a', '#21142c', '#3a2650', .55, robeT); o['bell' + s].material.side = THREE.DoubleSide; }
      // long fingers: hide the stock hand fingers, build four 3-segment fingers twice human length
      for (const s of ['L', 'R']) { for (let i = 0; i < 4; i++) { o['f' + i + 'a' + s].visible = o['f' + i + 'b' + s].visible = false;
        o['lf' + i + s] = [0, 1, 2].map(j => k.cap(.052 - j * .006, .011 - j * .0015, .0095 - j * .0015, skin, .6)); } }
      o.drum = t => 0;   // scene overrides: drum phase per frame (0 = still)
    },
    pose(o, J, t, k, ch) {
      place(o.robe, J.hip.clone().add(ap(J.Mp, 0, 0, .25)), J.Mp); place(o.sash, J.hip.clone().add(ap(J.Mc, 0, 0, .08)), J.Mc);
      place(o.collar, J.neck.clone().add(ap(J.Mc, .01, 0, .0)), J.Mc);
      const lv = ch.collarLevel ? ch.collarLevel(t) : .3;
      o.collarSeg.forEach((m, i) => { const w = .5 + .5 * Math.sin(i * 1.7 + t * 9); m.scale.set(1, 1, .5 + 1.3 * lv * w); m.material = lv * w > .25 ? glow : glowDim; });
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); segPlace(o['bell' + s], J['el' + s].clone().lerp(J['wr' + s], .55), J['wr' + s].clone().addScaledVector(d, .02));
        const gl2 = o['gl' + s], X = V3(1, 0, 0).applyQuaternion(gl2.quaternion), Y = V3(0, 1, 0).applyQuaternion(gl2.quaternion), Z = V3(0, 0, 1).applyQuaternion(gl2.quaternion);
        const curl = J.p['c' + s];
        for (let i = 0; i < 4; i++) {
          const dr = ch.drum ? ch.drum(t, i, s) : 0, c = .35 + curl * .8 + dr;
          let p0 = gl2.position.clone().addScaledVector(X, .045).addScaledVector(Y, (1.5 - i) * .021), dir = X.clone().addScaledVector(Y, (1.5 - i) * .12).normalize();
          o['lf' + i + s].forEach((seg, j) => { const a = c * (j ? .9 : .55); dir = dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(Z, -Math.sin(a)).normalize(); const L = .052 - j * .006, p1 = p0.clone().addScaledVector(dir, L); segPlace(seg, p0, p1); p0 = p1; });
        }
      }
    },
  };
  return EK.person(who, D);
}
