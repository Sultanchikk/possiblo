// c6 s15: close on Kai through the cage bars, eye level, long lens, slow push-in. He grips the bars, blood at his lip,
// rain running down the steel; deck lamps as bokeh behind. Rain on steel.  (Kai: PLACEHOLDER until lib/tribe.js lands)
// PLACEHOLDER: switch to /scenes/lib/tribe.js when ready (docs/ASSETS.md)
import * as K from '/core/kit.js'; import { deck } from '/scenes/lib/c6/deck.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
const FPS = 30;
export const GRIP = Object.assign({}, POSES.stand, { shL: [-1.25, 0, 0.35], shR: [-1.25, 0, -0.35], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], wrL: [0.2, 0, 0], wrR: [0.2, 0, 0], head: [0.05, 0, 0], neck: [0.05, 0, 0] });
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = deck(E, { guards: [], skip: [1] }); const DY = S.DY; const s0 = S.dress.slots[1];
  const kai = tribesman(scene, 'kai'); kai.root.position.set(s0[0] + 0.1, DY, s0[2] - 0.55); kai.root.rotation.y = Math.PI; kai.set(GRIP); kai.ground(DY + 0.12); kai.curl && kai.curl('L', 0.85); kai.curl && kai.curl('R', 0.85); kai.vein && kai.vein(0.8); kai.J.wrL.scale.setScalar(0.72); kai.J.wrR.scale.setScalar(0.72);
  kai.face({ open: 0.1, brow: 0.6, look: [0.1, 0.05], blink: 0, tense: 1 });
  // blood: a dark-red bead and a short trickle at the left corner of the mouth, on the human head
  const bm = K.toon('#8a1c1c', '#3d0a0a', { mid: '#6a1414' }); const hd = kai.person ? kai.person.head : kai.J.head;   // stub head (re-place the blood after the swap)
  const b1 = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.0042, 10, 8), bm)); b1.position.set(0.013, -0.009, 0.095); hd.add(b1);
  const b2 = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.003, 0.022, 6), bm)); b2.position.set(0.014, -0.021, 0.094); hd.add(b2);
  const r = K.rnd(151), ND = 90, DR = addParticles(ND, { col: '#cfdcea', stretch: 1 }), dr = Array.from({ length: ND }, () => [Math.floor(r() * 14), r(), 0.003 + r() * 0.003]);
  const hp = new THREE.Vector3(); kai.J.head.getWorldPosition(hp); camera.fov = 24;
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = 80 + t; const u = K.ease(f / 53); kai.J.head.rotation.x = 0.05 + Math.sin(t * 1.3) * 0.02;
    kai.face({ open: 0.1, brow: 0.6, look: [0.1, 0.05], blink: f > 30 && f < 34 ? 1 : 0, tense: 1 });
    for (let i = 0; i < ND; i++) { const q = dr[i], a = (t * 0.9 + q[1]) % 1, bx = s0[0] - 0.95 + q[0] * 0.146; DR.pos[i * 3] = bx; DR.pos[i * 3 + 1] = DY + 2.0 - a * 1.9; DR.pos[i * 3 + 2] = s0[2] - 1.11; DR.size[i] = q[2]; DR.alpha[i] = 0.7; DR.vel[i * 3 + 1] = -0.8; }
    DR.commit();
    camera.position.set(hp.x - 0.2, hp.y - 0.05, hp.z - 2.0 + 0.4 * u); camera.lookAt(hp.x - 0.04, hp.y - 0.05, hp.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
