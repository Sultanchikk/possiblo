// c4 s32 — ECU, face in the sand, 85 mm, push-in. He groans into the sand; a cloud of bubbles. ("It's day one again.")
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const W = shelfWorld(E, { level: 1, puff: 0 });
  const hm = W.k.meshes[0]; const C = new THREE.Vector3(); W.update(40, { press: 0.6 }); W.k.root.updateMatrixWorld(true); hm.getWorldPosition(C); const R = hm.geometry.parameters.radius;
  const mouth = C.clone().add(new THREE.Vector3(-0.3 * R, -0.5 * R, 0.85 * R));
  const N = 60, B = addParticles(N, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }), r = K.rnd(32), q = [];
  for (let i = 0; i < N; i++) q.push([18 + Math.floor(r() * 40), 0.003 + r() * r() * 0.016, r() * 6.3, 0.5 + r()]);
  const cam0 = C.clone().add(new THREE.Vector3(0.3, -0.03, 0.8)), cam1 = C.clone().add(new THREE.Vector3(0.24, -0.03, 0.62));
  return { frames: 102, update(f) { const t = f / 30, g = K.ease((f - 14) / 10) * (1 - K.ease((f - 60) / 20));
    W.update(40, { press: 0.7, t, over: { neck: [0.01 * Math.sin(t * 37) * g, 0, 0] } }); W.k.face({ open: 0.15 + 0.5 * g, sad: 0.6 });
    for (let i = 0; i < N; i++) { const [f0, s, ph, v] = q[i], a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; continue; }
      B.pos[i * 3] = mouth.x + Math.sin(a * 7 + ph) * 0.012 * a + Math.cos(ph) * 0.02; B.pos[i * 3 + 1] = mouth.y + a * 0.08 * v + a * a * 0.04 * v; B.pos[i * 3 + 2] = mouth.z + Math.sin(ph) * 0.02;
      B.size[i] = s; B.alpha[i] = 0.9; }
    B.commit(); camera.fov = 2 * Math.atan(12 / 85) * 180 / Math.PI * 1.6; camera.position.lerpVectors(cam0, cam1, K.ease(f / 101)); camera.lookAt(C.x - 0.06, C.y - 0.02, C.z); camera.updateMatrixWorld(); } };
}
