// c5 s43 (2.2 s): from below, under water, looking up at the mouth, 24 mm, static. The warriors swim out upward one by one,
// black silhouettes against the faint blue. [SILENT]
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kick } from '/scenes/lib/c5/swim.js';
import { tribesman, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY } = E; MO.look(E); Object.assign(SKY, { top: K.hex('#1d5272'), hor: K.hex('#123a52'), deep: K.hex('#01060a') }); G.uSunI.value = 0.45;
  const T = MO.mouth(scene); const SPk = DS.specks(E, { n: 600, r: 9, col: '#9fd4e4' }); const r = K.rnd(43);
  const men = []; for (let i = 0; i < 9; i++) { const P = tribesman(scene, 'crowdM', { lod: true }); P.root.rotation.order = 'YXZ'; P.t0 = i * 0.2 + r() * 0.1; P.x = (r() - 0.5) * 3.6; P.ph = r() * 6; men.push(P); }
  camera.fov = 53; camera.position.set(0.8, -3.2, 4.2); camera.lookAt(0, 5.0, 2.2); camera.updateMatrixWorld();
  return { frames: 66, update(f) {
    const t = f / FPS; G.uTime.value = t; T.update(t);
    men.forEach(P => { const a = t - P.t0; P.root.visible = a > -0.3; P.set(POSES.swim); kick(P, t, { ph: P.ph });
      const z = -3 + a * 4.5, up = Math.max(0, z - 1.5); P.root.position.set(P.x, -0.5 + up * 1.1, Math.min(z, 1.5 + up * 0.35)); P.root.rotation.set(-Math.PI / 2 + Math.min(1.2, up * 0.5), 0, 0); });
    SPk.update(t, [0, -2, 4]);
  } };
}
