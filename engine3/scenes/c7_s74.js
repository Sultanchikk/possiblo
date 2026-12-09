// c7 s74: below deck, close, low. Kirito pushes open a steel door stencilled PROJECT 300; cold white light and mist spill from the gap. Door hiss. Level brows.
import * as K from '/core/kit.js'; import { lab, DOORX, DOORW } from '/scenes/lib/c7/lab.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { ZERO } from '/scenes/lib/c7/under.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 50; const L = lab(E), k = kirito(scene), say = ((E, mo = 0) => k.face(Object.assign({}, E, { mouth: mo }))); E.GLOW.thresh = 0.97;
  const dl = DOORX - DOORW / 2, KP = new THREE.Vector3(DOORX + 0.55, 0, 4.85);
  const NM = 500, MI = addParticles(NM, { col: '#dfeaf6', soft: 0.25 }), mq = []; { const r = K.rnd(74); for (let i = 0; i < NM; i++) mq.push([r(), r(), r(), r()]); }
  return { frames: N, update(f) {
    const t = f / 30, op = K.ease((f - 8) / 30) * 1.15; E.G.uTime.value = t; L.update(t); L.doorPivot.rotation.y = op;
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.12], elL: [-0.15, 0, 0], spine: [0.08 * op, 0, 0], head: [0.05, 0, 0] })); k.root.position.copy(KP).add(new THREE.Vector3(0, 0, -0.35 * op)); k.root.rotation.y = Math.PI; k.ground(0);
    say({ brow: 0.02, open: 0.85, lookX: 0, lookY: 0.05 }, 0); k.curl('L', 0.5); k.curl('R', 0.15);
    L.doorPivot.updateMatrixWorld(true); const hand = L.doorPivot.localToWorld(new THREE.Vector3(DOORW - 0.22, 1.25, 0.06)); k.root.updateMatrixWorld(true);
    ccd([k.J.shR, k.J.elR, k.J.wrR], k.J.idx2R || k.J.wrR, hand, 12, 1);
    // mist: born in the gap between the door edge and the frame, rolls low into the corridor
    const gapX = dl + Math.cos(op) * DOORW, gapW = Math.max(0, DOORX + DOORW / 2 - gapX);
    for (let i = 0; i < NM; i++) { const [a, b, c, d] = mq[i], age = (t * 0.6 + a) % 1, on = gapW > 0.02 && (t * 0.6 + a) > (8 / 30) * 0.6 + a * 0.0 && f > 10;
      MI.pos.set([gapX + b * gapW + (c - 0.5) * age * 1.2, 0.05 + d * 0.5 * (1 - age) + age * 0.15, 4.05 + age * 2.2], i * 3); MI.size[i] = on ? 0.08 + age * 0.25 : 0; MI.alpha[i] = 0.16 * (1 - age) * Math.min(1, gapW * 3); } MI.commit();
    camera.fov = 48; camera.position.set(DOORX - 0.95, 0.5, 6.3); camera.lookAt(DOORX - 0.05, 1.3, 4.05); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
