// c6 s15: close on Kai through the cage bars, eye level, long lens, slow push-in. He grips the bars, blood at his lip,
// rain running down the steel; deck lamps as bokeh behind. Rain on steel.
import * as K from '/core/kit.js'; import { deck } from '/scenes/lib/c6/deck.js'; import { tribesman } from '/scenes/lib/tribe.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
const FPS = 30;
export const GRIP = Object.assign({}, POSES.stand, { shL: [-1.25, 0, 0.35], shR: [-1.25, 0, -0.35], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], wrL: [0.2, 0, 0], wrR: [0.2, 0, 0], head: [0.05, 0, 0], neck: [0.05, 0, 0] });
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = deck(E, { guards: [], skip: [1] }); const DY = S.DY; const s0 = S.dress.slots[1];
  const kai = tribesman(scene, 'kai'); kai.root.position.set(s0[0] + 0.1, DY, s0[2] - 0.55); kai.root.rotation.y = Math.PI; kai.set(GRIP); kai.ground(DY + 0.12); kai.curl && kai.curl('L', 0.85); kai.curl && kai.curl('R', 0.85); kai.vein && kai.vein(0.8); kai.J.wrL.scale.setScalar(0.72); kai.J.wrR.scale.setScalar(0.72);
  kai.face({ open: 0.1, brow: 0.6, look: [0.1, 0.05], blink: 0, tense: 1 });
  // blood: a dark-red bead and a short trickle at the left corner of the mouth, on the human head
  // blood: a dark-red bead and a short trickle at the left corner of the mouth (lib/tribe.js face decal: mouth at y = -0.53 over 0.1 m,
  // 5.5 cm above the head origin); the surface point is found by a ray from the front onto the head meshes
  const bm = K.toon('#8a1c1c', '#3d0a0a', { mid: '#6a1414' }); const hd = kai.head; kai.root.updateMatrixWorld(true);
  const onHead = (x, y) => { const o = hd.localToWorld(new THREE.Vector3(x, y, 0.5)), t = hd.localToWorld(new THREE.Vector3(x, y, 0)); const rc = new THREE.Raycaster(o, t.sub(o).normalize());
    const hit = rc.intersectObject(hd, true)[0]; return hit ? hd.worldToLocal(hit.point.clone()) : new THREE.Vector3(x, y, 0.09); };
  const p1 = onHead(0.019, 0.055 - 0.053), p2 = onHead(0.020, 0.055 - 0.066);
  const b1 = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.0032, 10, 8), bm)); b1.position.copy(p1); hd.add(b1);
  const b2 = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0022, 0.014, 6), bm)); b2.position.copy(p2); hd.add(b2);
  const r = K.rnd(151), ND = 90, DR = addParticles(ND, { col: '#cfdcea', stretch: 1 }), dr = Array.from({ length: ND }, () => [Math.floor(r() * 14), r(), 0.003 + r() * 0.003]);
  const hp = new THREE.Vector3(); kai.J.head.getWorldPosition(hp); camera.fov = 24;
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = 80 + t; const u = K.ease(f / 53); kai.J.head.rotation.x = 0.05 + Math.sin(t * 1.3) * 0.02;
    kai.face({ open: 0.1, brow: 0.6, look: [0.1, 0.05], blink: f > 30 && f < 34 ? 1 : 0, tense: 1 });
    for (let i = 0; i < ND; i++) { const q = dr[i], a = (t * 0.9 + q[1]) % 1, bx = s0[0] - 0.95 + q[0] * 0.146; DR.pos[i * 3] = bx; DR.pos[i * 3 + 1] = DY + 2.0 - a * 1.9; DR.pos[i * 3 + 2] = s0[2] - 1.11; DR.size[i] = q[2]; DR.alpha[i] = Math.abs(bx - s0[0] - 0.1) < 0.16 ? 0 : 0.7; /* no drip across his face (reads as drool) */ DR.vel[i * 3 + 1] = -0.8; }
    DR.commit();
    camera.position.set(hp.x - 0.2, hp.y - 0.05, hp.z - 2.0 + 0.4 * u); camera.lookAt(hp.x - 0.04, hp.y - 0.05, hp.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
