// c8 s30 (56.6-59.0 s, 72 f): POV from the rail looking down at the water, 50 mm. The last pale glimmer of the sail fades under the
// surface; only rings on the water, smoothing out. Static (tiny breathing drift). N7 ends: "He didn't have to."
import * as K from '/core/kit.js'; import { railSet } from '/scenes/lib/c8/rail.js'; import { C } from '/scenes/lib/c8/mourn.js'; import { sparkles } from '/scenes/lib/c8/sparkle.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = railSet(E, { amp: 0.4 }); S.k.root.visible = false; S.kai.root.visible = false;
  // the glimmer: a pale sail-shaped smudge just under the surface, fading to the sea colour and shrinking
  const gm = K.toon('#e8dcc6', '#e8dcc6', { ink: false, fog: false }); const gl = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(1, 40), gm));
  gl.rotation.x = -Math.PI / 2; gl.position.set(C.x, 0.22, C.z); gl.scale.set(1.0, 0.35, 1); scene.add(gl);
  const sea = K.hex('#4a5078'), pale = K.hex('#d8cdb8');
  const RG = addParticles(8, { col: '#ffe2c0', ring: true });
  camera.fov = 28;
  return { frames: 72, update(f) {
    const t = f / 30; G.uTime.value = 237 + t; S.M.update(t + 22, 1.4); S.M.body.visible = false;
    const a = K.ease(Math.min(1, f / 50)); gm.uniforms.uEmit.value = 1; gm.uniforms.uEmitCol.value.copy(pale).lerp(sea, 0.35 + 0.65 * a); gl.scale.set(1.0 - 0.5 * a, 0.35 - 0.2 * a, 1); gl.visible = a < 0.98;
    for (let k = 0; k < 8; k++) { const ag = t + 0.9 - k * 0.32; const on = ag > 0; RG.pos[k * 3] = C.x + (k % 3 - 1) * 0.5; RG.pos[k * 3 + 1] = 0.05; RG.pos[k * 3 + 2] = C.z + (k % 2) * 0.4;
      RG.size[k] = on ? 0.8 + ag * 1.1 : 0; RG.alpha[k] = on ? Math.max(0, 0.55 * (1 - ag / 3.2)) : 0; }
    RG.commit();
    camera.position.set(S.X - 0.1 + Math.sin(t * 0.7) * 0.03, S.Y + 1.0 + Math.sin(t * 0.9) * 0.02, S.Z - 0.4); camera.lookAt(C.x - 0.3, 0, C.z + 1); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
