// c7 s49: close on Kai climbing out of his torn-open cage, slightly high. He looks up at Kirito, blood at the lip. D5 kai_04 at f12 ("You came.").
import * as K from '/core/kit.js'; import { deck, FPS } from '/scenes/lib/c7/deck.js'; import { tribesman } from '/scenes/lib/tribe.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js';
import { lensRain } from '/scenes/lib/c7/deck.js'; import { ROWZ } from '/scenes/c7_s48.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 45, env = LIPS7.kai_04; const D = deck(E, { nalu: false, net: false, crater: false }), DY = D.DY, rain = lensRain(E, 30, 49);
  D.cages.forEach(c => { if (Math.abs(c.root.position.z + 10.2) < 0.1) c.root.visible = false; });
  const cg = D.cages.filter(c => Math.abs(c.root.position.z - ROWZ) < 0.1).sort((a, b) => a.root.position.x - b.root.position.x)[1]; cg.door.visible = false;
  const kai = tribesman(scene, 'kai'); const X = cg.root.position.x + 0.2, Z = ROWZ + 1.0;
  // blood at the lip: a small dark-red smear on the head, lower right of the mouth
  const bl = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), K.toon('#8a1a1a', '#3a0808'))); bl.scale.set(0.9, 1.5, 0.4); (kai.J.head || kai.head).add(bl); bl.position.set(-0.03, -0.05, 0.112);
  return { frames: N, update(f) {
    const t = f / FPS, up = K.ease(f / 30);
    kai.root.position.set(X, DY, Z); kai.root.rotation.y = 0.15;
    kai.set({ spine: [0.55 - 0.3 * up, 0, 0], neck: [-0.35, 0, 0], head: [-0.45 + 0.1 * up, 0, 0], hipL: [-1.3 + 0.5 * up, 0, 0.1], knL: [1.9 - 0.7 * up, 0, 0], hipR: [-0.6, 0, -0.1], knR: [1.2 - 0.4 * up, 0, 0],
      shR: [-1.6, 0, -0.3], elR: [-0.6, 0, 0], shL: [-0.6, 0, 0.3], elL: [-0.9, 0, 0] }); kai.ground && kai.ground(DY);
    kai.face({ open: 0.15 + Math.min(1, (env[f - 12] || 0) * 1.2) * 0.85, brow: 0.35, look: [0.1, 0.9], sad: 0.25, blink: f === 30 || f === 31 ? 1 : 0 });
    kai.root.updateMatrixWorld(true); const hp = (kai.J.head || kai.head).getWorldPosition(new THREE.Vector3());
    camera.fov = 32; camera.position.set(hp.x - 0.35, hp.y + 0.75, hp.z + 1.45); camera.lookAt(hp.x, hp.y + 0.05, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
