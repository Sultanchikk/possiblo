// c2 s12 (25.8-27.9 s, 63 f): extreme close on the laptop: Dad zooms the drone footage on an old man's face. Crash zoom + card
// ESTIMATED AGE 280 are done in post (post/c2_footage.py --zoom --card). Here: the old man in the lamp light, almost still, looking at the drone.
import * as K from '/core/kit.js'; import { footage } from '/scenes/lib/c2/footage.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const F = footage(E, { who: 'nalu' });
  const m = F.man; m.root.rotation.x = 0.12; m.root.position.set(0, -1.15, 2.2); m.root.rotation.y = Math.PI / 2;
  m.set({ shL: [-0.35, 0, -0.12], shR: [-0.45, 0, 0.12], elL: [-0.6, 0, 0], elR: [-0.5, 0, 0], hipL: [-0.3, 0, -0.05], hipR: [0.15, 0, 0.05], knL: [0.6, 0, 0], knR: [0.3, 0, 0] });
  // old man: grey hair and stubble (recolour the stub's hair shell)
  m.head.traverse(o => { const u = o.material && o.material.uniforms; if (u && u.uLit && o.material.fragmentShader.includes('vHP')) { u.uLit.value = K.hex('#c8c4bc'); u.uShd.value = K.hex('#6a666e'); u.uMid.value = K.hex('#9a968e'); } });
  camera.fov = 30;
  return { frames: 63, update(f) { const t = f / 30; G.uTime.value = t;
    m.face({ look: [0, 0.1], brow: 0.05, open: 0, blink: f > 40 && f < 43 ? 1 : 0, tense: 0.1 });
    m.root.position.y = -1.15 + Math.sin(t * 0.9) * 0.02;
    camera.position.set(1.6, 0.45, 2.25); camera.lookAt(0, 0.4, 2.2); camera.updateMatrixWorld(); F.update(t, camera); } };
}
