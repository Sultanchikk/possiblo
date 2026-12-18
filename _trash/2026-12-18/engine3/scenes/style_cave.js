// STYLE FRAME (golden shot): the tribe cave, adult Kirito sits on the stone ledge by a fish-oil lamp, legs in the water,
// looking toward the glowing cave mouth. Warm lamps vs teal water light, lived-in props, depth of field.
// This is the quality bar for every interior. Reusable props live in lib/props.js.
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; import * as P from '/scenes/lib/props.js'; const { THREE } = K;
const FPS = 30;

export async function build(E) {
  const { scene, camera, G, GLOW, INK, addHalos, addParticles, addBeams, applyLook } = E; const r = K.rnd(7);
  // ---- light: almost no "sun", the lamps and the water do the work (rule: light from below, warm vs teal)
  G.uSunL.value.set(-0.3, 0.9, 0.35).normalize(); G.uSunI.value = 0.12; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#241d3d'); G.uFogStart.value = 4; G.uFogEnd.value = 22; G.uFogMax.value = 0.75;
  INK.col = K.hex('#1c1426'); INK.far = K.hex('#3a3058'); INK.width = 1.4;
  GLOW.thresh = 0.55; GLOW.amount = 0.85; GLOW.radius = 1.2; GLOW.tint = K.hex('#ffd29a');

  const M = P.mats(); M.niche = K.flat('#1d1530');
  // ---- cave shell, ledge, back wall niches, water
  P.caveShell(M, { c: [0.5, 1.2, -1.5], r: [11, 6.5, 9], seed: 3, mouth: [9.5, 0.2, 4.0] });
  P.ledge(M, { x0: -7, x1: 6.5, z0: -8, edge: 0.35, y: 0, seed: 5 });
  const water = P.water(scene, M, { y: -0.2, z0: 0.3, mouthDir: [0.75, 0, 0.66] });
  P.steps(M, [-3.2, 0, 0.35]);
  // ---- props: the cave is a home. Mats, sealskins, pots, a drying line with fish, nets, a carved toy shark, rope.
  P.mat(M, [-1.6, 0.005, -1.3], 0.15, 2.2, 1.3); P.mat(M, [1.7, 0.005, -2.6], -0.25, 2.0, 1.2);
  P.sealskin(M, [-1.9, 0.03, -1.0], 0.4); P.sealskin(M, [1.4, 0.03, -2.3], -0.6);
  for (const [x, z, s] of [[-2.7, -2.2, 1.0], [-2.35, -2.5, 0.75], [-2.95, -2.75, 0.85], [3.3, -3.4, 1.1], [3.65, -3.1, 0.7]]) P.pot(M, [x, 0, z], s, r);
  P.dryLine(M, [-4.5, 0, -4.2], [0.8, 0, -5.0], 2.3, 9, r);
  P.net(M, [4.6, 0, -4.6], -0.5);
  P.rope(M, [0.9, 0.0, -0.55]);
  P.toyShark(M, [0.62, 0.02, 0.05], 0.9);
  P.basket(M, [-0.95, 0, -0.75], r);
  // stalactites and wall ribs give the vault scale
  for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 2 + r() * 7; P.stalactite(M, [0.5 + Math.cos(a) * d, 5.2 + r() * 1.2 - d * 0.18, -1.5 + Math.sin(a) * d * 0.8], 0.15 + r() * 0.35, 0.6 + r() * 1.8); }

  // ---- lamps: the one beside Kirito is the key light; wall niches carry the depth
  const LAMPS = [
    { p: [-0.75, 0, -0.05], s: 1.2, r: 5.2, c: '#ffb050' },   // key
    { p: [-4.6, 1.35, -5.6], s: 0.8, r: 4.0, c: '#ff9a40' }, { p: [2.6, 2.05, -6.9], s: 0.8, r: 4.2, c: '#ffa850' },
    { p: [5.6, 1.1, -4.2], s: 0.75, r: 3.6, c: '#ff9440' }, { p: [-6.2, 0.6, -2.4], s: 0.7, r: 3.2, c: '#ff9a40' },
  ];
  const flames = LAMPS.map(L => P.oilLamp(scene, M, L.p, L.s, L.p[1] > 0.3));
  K.flush(scene);   // after ALL batched props, lamps included
  const haloPts = flames.map(f => f.tip);
  addHalos(haloPts, { size: 0.55, minPx: 10, col: '#ffcf80', intensity: 1.0 });
  // the village: many small lamps in wall niches at several depths and heights (script: "caves glow with tiny lamps")
  const VL = []; for (let i = 0; i < 22; i++) { const a = -2.6 + r() * 2.2, d = 7.5 + r() * 2.5, y = 0.4 + r() * 3.6; const p = [0.5 + Math.cos(a) * d * 1.05, y, -1.5 + Math.sin(a) * d * 0.85];
    VL.push(p); K.box([p[0], p[1] - 0.06, p[2]], [0.45, 0.05, 0.3], M.floor); K.box([p[0], p[1] + 0.14, p[2] - 0.1], [0.42, 0.36, 0.04], M.niche); }
  K.flush(scene);
  addHalos(VL.map(p => [p[0], p[1] + 0.08, p[2] + 0.05]), { size: 0.35, minPx: 5, col: '#ffb860', intensity: 0.85 });
  const PL = G.uPL.value, PC = G.uPLc.value, PR = G.uPLr.value;
  LAMPS.forEach((L, i) => { PL[i].set(L.p[0], L.p[1] + 0.35, L.p[2]); PC[i].set(K.hex(L.c)); PR[i] = L.r; });
  // teal water light from the mouth and from below: rims Kirito's legs and chin
  PL[5].set(1.8, -0.35, 1.6); PC[5].set(K.hex('#3fd6e0')); PR[5] = 4.2;
  PL[6].set(7.5, 0.3, 4.5); PC[6].set(K.hex('#59c8ff')); PR[6] = 9;
  G.uNPL.value = 7;
  // soft shafts from the mouth across the water
  const B = addBeams([{ from: [9.6, 1.6, 4.4], to: [2.2, -0.5, 1.5], r0: 1.4, r1: 2.6 }, { from: [9.4, 0.8, 3.0], to: [3.5, -0.5, -0.2], r0: 1.0, r1: 2.0 }], { col: '#7fe3ff' });
  if (B && B.mat) B.mat.uniforms.uI.value = 0.22;

  // ---- Kirito: sits on the edge, legs down into the water, forearms on thighs, looks to the mouth
  const k = kirito(scene); const KX = 0.0, KZ = 0.22;
  k.root.position.set(KX, -0.74, KZ); k.root.rotation.y = 0.35;
  const SIT = { spine: [0.22, 0, 0], chest: [0.08, 0, 0], neck: [-0.05, 0, 0], head: [-0.1, 0.55, 0],
    hipL: [-1.42, 0, -0.1], hipR: [-1.5, 0, 0.08], knL: [1.45, 0, 0], knR: [1.6, 0, 0], anL: [0.25, 0, 0], anR: [0.2, 0, 0],
    shL: [-0.3, 0, -0.1], shR: [-0.25, 0, 0.12], elL: [-0.75, 0, 0.05], elR: [-0.85, 0, -0.05] };
  k.set(SIT); k.curl('L', 0.55); k.curl('R', 0.7); k.vein(0.25);
  k.face({ brow: 0.0, open: 0.9, lookX: 0.55, lookY: 0.05 });

  // ---- particles: warm dust in the lamp light, drips from the vault, sparkles on the water
  const ND = 140, DU = addParticles(ND, { col: '#ffd9a0', soft: 1 }), du = [];
  for (let i = 0; i < ND; i++) du.push([-2.5 + r() * 4, 0.2 + r() * 2.4, -2 + r() * 2.6, r() * 6.28, 0.006 + r() * 0.01]);
  const NS = 120, SP = addParticles(NS, { col: '#c8fbff', soft: 1, additive: true }), sp = [];
  for (let i = 0; i < NS; i++) sp.push([0.5 + r() * 8, -0.5, 0.6 + r() * 6, r() * 6.28, 0.01 + r() * 0.02]);
  const ringM = K.flat('#bdf3ff', { ink: false });   // ripple rings: thin opaque lines lying on the water (graphic, like the ripple ink)
  const RG = []; for (let i = 0; i < 4; i++) { const m = K.tagMesh(new THREE.Mesh(new THREE.RingGeometry(0.93, 1.0, 48), ringM)); m.rotation.x = -Math.PI / 2; scene.add(m); RG.push(m); }
  const NR = 6, DR = addParticles(NR, { col: '#bfe8ff', stretch: 1 }), dr = [];
  for (let i = 0; i < NR; i++) dr.push([-3 + r() * 7, -3 + r() * 3, r()]);

  applyLook('cave', { focusUV: [0.4, 0.5], dofRange: 0.22, dofAmt: 6 }); const LOOK = E.LOOK, hp = new THREE.Vector3();

  return { frames: 90, update(f) {
    const t = f / FPS; G.uTime.value = t; const e = K.ease(f / 89);
    // breathing + a slow head turn toward the mouth
    const br = Math.sin(t * 2.0) * 0.025; k.set({ spine: [0.22 + br, 0, 0], chest: [0.08 - br * 0.6, 0, 0], head: [-0.1 + br * 0.5, 0.45 + 0.12 * e, 0] });
    k.face({ brow: 0.0, open: f > 52 && f < 57 ? 0.15 : 0.9, lookX: 0.5 + 0.1 * e, lookY: 0.05 });
    // lamps flicker (deterministic)
    LAMPS.forEach((L, i) => { const fl = 0.88 + 0.12 * Math.sin(t * 9.1 + i * 2.3) * Math.sin(t * 5.3 + i); PC[i].set(K.hex(L.c)).multiplyScalar(fl); flames[i].update(t, fl); });
    water.update(t);
    // camera: slow push-in with a gentle lateral drift (never a dead frame)
    camera.fov = K.lerp(38, 35, e); camera.updateProjectionMatrix();
    camera.position.set(K.lerp(-3.3, -3.0, e), 1.25 + 0.02 * Math.sin(t * 0.9), K.lerp(4.7, 4.35, e));
    camera.lookAt(K.lerp(1.2, 1.1, e), 0.25, -1.6); camera.updateMatrixWorld();
    k.root.updateMatrixWorld(true); k.J.head.getWorldPosition(hp); hp.project(camera); LOOK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];   // autofocus on his head
    for (let i = 0; i < ND; i++) { const q = du[i]; DU.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[3]) * 0.15; DU.pos[i * 3 + 1] = q[1] + ((t * 0.05 + q[3]) % 0.4); DU.pos[i * 3 + 2] = q[2] + Math.cos(t * 0.25 + q[3]) * 0.12;
      DU.size[i] = q[4]; DU.alpha[i] = 0.35 + 0.3 * Math.sin(t * 1.5 + q[3] * 3); }
    for (let i = 0; i < NS; i++) { const q = sp[i]; SP.pos[i * 3] = q[0]; SP.pos[i * 3 + 1] = q[1] + 0.01; SP.pos[i * 3 + 2] = q[2]; SP.size[i] = q[4];
      SP.alpha[i] = Math.max(0, Math.sin(t * 3.0 + q[3] * 5)) ** 6 * 0.9; }
    for (let i = 0; i < NR; i++) { const q = dr[i], a = (t * 0.7 + q[2]) % 1; DR.pos[i * 3] = q[0]; DR.pos[i * 3 + 1] = 5.0 - a * 5.5; DR.pos[i * 3 + 2] = q[1];
      DR.size[i] = 0.012; DR.alpha[i] = a < 0.98 ? 0.6 : 0; DR.vel[i * 3] = 0; DR.vel[i * 3 + 1] = -6; DR.vel[i * 3 + 2] = 0; }
    { const sh = [new THREE.Vector3(), new THREE.Vector3()]; k.J.anL.getWorldPosition(sh[0]); k.J.anR.getWorldPosition(sh[1]); const kn = [new THREE.Vector3(), new THREE.Vector3()]; k.J.knL.getWorldPosition(kn[0]); k.J.knR.getWorldPosition(kn[1]);
      for (let i = 0; i < 4; i++) { const j = i % 2, a = (t * 0.55 + (i >> 1) * 0.5) % 1; const p = sh[j].clone().lerp(kn[j], 0.5); RG[i].position.set(p.x, -0.195, p.z); RG[i].scale.setScalar(0.08 + a * 0.32); RG[i].visible = a < 0.85; } }
    DU.commit(); SP.commit(); DR.commit();
  } };
}
