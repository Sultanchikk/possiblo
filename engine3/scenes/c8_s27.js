// c8 s27 (49.8-52.0 s, 66 f): high and steep over the water (7 m up, toward the sunrise), 35 mm. The warriors sink slowly in a ring, taking Nalu down.
// Ripple rings open where they go under and close over them. Slow crane down. Soft choir (post).
import * as K from '/core/kit.js'; import { dawn } from '/scenes/lib/c8/dawn.js'; import { mourners, C } from '/scenes/lib/c8/mourn.js'; import { sparkles } from '/scenes/lib/c8/sparkle.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const W = dawn(E, { amp: 0.25 }); const M = mourners(scene);
  const n = M.W.length + 1, RG = addParticles(n * 3, { col: '#ffe2c0', ring: true });
  camera.fov = 44;
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 230 + t; const sink = K.ease(Math.min(1, Math.max(0, (f - 8) / 56))) * 0.75; M.update(t + 12, sink);
    const u = K.ease(f / 65); camera.position.set(C.x + 0.5, K.lerp(3.6, 2.9, u), C.z + K.lerp(5.6, 4.9, u)); camera.lookAt(C.x, 0.0, C.z - 2.5); camera.updateMatrixWorld(); W.sea.follow(camera);
    // rings: three per sinking figure (+ the body), staggered, growing and fading
    const pts = M.W.map(w => w.base).concat([C]);
    pts.forEach((p, i) => { for (let j = 0; j < (i === pts.length - 1 ? 3 : 2); j++) { const k = i * 3 + j, a = t - 0.35 - j * 0.45 - (i % 3) * 0.12; const on = a > 0 && a < 1.8 && t > 0.3 + (i % 4) * 0.2;
      RG.pos[k * 3] = p.x; RG.pos[k * 3 + 1] = 0.05; RG.pos[k * 3 + 2] = p.z; RG.size[k] = on ? (i === pts.length - 1 ? 0.6 : 0.25) + a * 0.7 : 0; RG.alpha[k] = on ? 0.45 * (1 - a / 1.8) : 0; } });
    RG.commit();
  } };
}
