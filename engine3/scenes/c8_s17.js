// c8 s17 (26.6-28.6 s, 60 f): insert, 85 mm: the CEO's coffee cup on the bridge console, steam rising, sunrise behind.
// Chalk in post: price tags "COFFEE $4" vs "1 HLX SHARE $3" with ">" between. N5 ends: "…less than the coffee on its bridge."
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { track } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.setLid(1.85); const r = K.rnd(817);
  const cp = new THREE.Vector3(); B.cup.getWorldPosition(cp);
  const NS = 40, S = addParticles(NS, { col: '#f4f0ff', soft: 0.9 }), sp = []; for (let i = 0; i < NS; i++) sp.push([r(), r() * 6, 0.018 + r() * 0.02]);
  G.uFogStart.value = 0.6; G.uFogEnd.value = 4; G.uFogMax.value = 0.7; camera.fov = 22;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 127 + t; B.update(t);
    const u = K.ease(f / 59); camera.position.set(cp.x - 0.05, cp.y + 0.16, cp.z - K.lerp(0.62, 0.56, u)); camera.lookAt(cp.x - 0.1, cp.y + 0.1, cp.z); camera.updateMatrixWorld();
    for (let i = 0; i < NS; i++) { const q = sp[i], a = (t * 0.35 + q[0]) % 1; S.pos[i * 3] = cp.x + Math.sin(a * 6 + q[1]) * 0.015 * (1 + a * 2); S.pos[i * 3 + 1] = cp.y + 0.09 + a * 0.22; S.pos[i * 3 + 2] = cp.z + Math.cos(a * 5 + q[1]) * 0.01;
      S.size[i] = q[2] * (1 + a * 2); S.alpha[i] = 0.1 * Math.sin(a * Math.PI); }
    S.commit(); track('cup', f, cp.clone().add(new THREE.Vector3(0, 0.05, 0)), camera);
  } };
}
