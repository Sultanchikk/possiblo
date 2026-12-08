// c8 s14 (21.8-23.3 s, 45 f): medium, newsroom, eye level, 35 mm. A reporter reads a printout, then stands up. BREAKING on the wall screen.
// N4 starts. Slow push-in. Papers, monitor flicker.
import * as K from '/core/kit.js'; import { newsroom } from '/scenes/lib/c8/news.js'; import { person } from '/scenes/lib/human.js'; import { legs } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const N = newsroom(E);
  const p = person(scene, 'operator', { headset: false, shirt: '#e9e4da', shirtS: '#9a948c', hair: '#3a2418', hairS: '#1a0e08', skin: '#b07a5a', skinS: '#86564a', skinM: '#9a6a52', hairStyle: 'short' });
  p.root.rotation.y = 0.15; const lg = legs(p, ['#2e3446', '#151824']); const paper = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.29, 0.003), K.toon('#f6f3ea', '#aaa59c'))); p.arm.el.add(paper); paper.position.set(0, -0.33, 0.1); paper.rotation.set(-0.6, 0, 0);
  camera.fov = 40;
  return { frames: 45, update(f) {
    const t = f / 30; G.uTime.value = 50 + t; N.update(t, Math.max(0, (f - 10) / 15));
    const up = K.ease((f - 14) / 18); p.root.position.set(0.15, K.lerp(1.12, 1.47, up), 0.35); p.torso.rotation.set(K.lerp(0.25, 0.0, up), 0, 0); lg.L.forEach(g => g.rotation.x = K.lerp(-1.4, 0, up)); p.head.rotation.set(K.lerp(0.25, -0.05, up), K.lerp(0, 0.4, up), 0);
    p.arm.sh.rotation.set(-0.8, 0, 0.1); p.arm.el.rotation.set(-0.9, 0, 0);
    p.face({ open: up > 0.2 && up < 0.9 ? 0.4 : 0, brow: 0.2 + 0.7 * up, look: [K.lerp(0, -0.6, up), K.lerp(-0.6, 0.1, up)], blink: f == 8 ? 1 : 0 });
    const u = K.ease(f / 44); camera.position.set(0.75, 1.4, K.lerp(1.75, 1.55, u)); camera.lookAt(-0.05, 1.42, -0.6); camera.updateMatrixWorld();
  } };
}
