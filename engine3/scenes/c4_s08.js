// c4 s08 — ECU, rock level, long lens, slow push-in. His cheek on the rock: he strains, a vein swells,
// the face does not move a millimetre; one bubble escapes his lips and wobbles up.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const W = shelfWorld(E, { level: 0, puff: 0 });
  const hm = W.k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry'); const C = new THREE.Vector3(); hm.getWorldPosition(C);
  const R = hm.geometry.parameters.radius;
  const cam0 = C.clone().add(new THREE.Vector3(0.38, -0.03, 1.0)), cam1 = C.clone().add(new THREE.Vector3(0.32, -0.03, 0.84));
  const mouth = C.clone().add(new THREE.Vector3(-0.3 * R, -0.45 * R, 0.85 * R));      // lower face, toward the camera side
  const B = addParticles(6, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }); const r = K.rnd(8);
  const bub = [[24, 0.018], [27, 0.009], [29, 0.006], [40, 0.012], [43, 0.005], [44, 0.004]];
  return { frames: 63, update(f) {
    const t = f / 30; W.update(40, { press: 0.6 + 0.4 * K.ease(f / 40), t, over: { neck: [0.0 + 0.012 * Math.sin(t * 41) * K.ease(f / 40), 0, 0] } });
    W.k.face({ brow: 0.0, open: 0.55 - 0.25 * K.ease(f / 40) });
    bub.forEach(([f0, s], i) => { const a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; return; }
      B.pos[i * 3] = mouth.x + Math.sin(a * 9 + i) * 0.006; B.pos[i * 3 + 1] = mouth.y + a * 0.09 + a * a * 0.05; B.pos[i * 3 + 2] = mouth.z + 0.01; B.size[i] = s; B.alpha[i] = 0.9; });
    B.commit();
    const u = K.ease(f / 62); camera.fov = 24; camera.position.lerpVectors(cam0, cam1, u); camera.lookAt(C.x - 0.08, C.y - 0.04, C.z); camera.updateMatrixWorld();
  } };
}
