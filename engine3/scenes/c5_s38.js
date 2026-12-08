// c5 s38 (1.6 s): under water, low, looking down, 28 mm, static. Kirito sinks into the black; the huge shape of Biscuit glides
// past the camera after him. [SILENT]
import * as K from '/core/kit.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kirito } from '/scenes/lib/kirito.js';
import { megalodon } from '/scenes/lib/stubs/creatures.js';   // PLACEHOLDER: switch to /scenes/lib/creatures.js
const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY } = E; DS.look(E, { fog: 22, key: 0.6 }); Object.assign(SKY, { top: K.hex('#10324a'), hor: K.hex('#0a2232'), deep: K.hex('#010406') });
  const SPk = DS.specks(E, { n: 800, r: 8, col: '#9fd4e4' });
  const k = kirito(scene); k.face({ brow: 0.2 }); k.curl('L', 0.2); k.curl('R', 0.2); k.root.rotation.order = 'YXZ';
  const B = megalodon(scene);
  camera.fov = 46; camera.position.set(0, 0, 0); camera.lookAt(0.4, -10, 2.2); camera.updateMatrixWorld();
  return { frames: 48, update(f) {
    const t = f / FPS; G.uTime.value = t;
    k.set({ shL: [-3.0, 0, 0.1], shR: [-3.0, 0, -0.1], anL: [0.9, 0, 0], anR: [0.9, 0, 0], hipL: [0.15 * Math.sin(t * 9), 0, 0], hipR: [-0.15 * Math.sin(t * 9), 0, 0], knL: [0.2, 0, 0], knR: [0.2, 0, 0] });
    k.root.rotation.set(Math.PI - 0.2, 0.4, 0); k.root.position.set(0.5, -3.2 - t * 1.4, 1.6);
    const u = t / 1.6; B.root.position.set(-16 + 22 * u, -2.8 - 2.5 * u, 4.5 - 2.0 * u); B.root.rotation.set(0.25, Math.PI / 2 - 0.15, 0); B.swim(t * 1.3); B.jaw(0.1);
    SPk.update(t, [0, -4, 1]);
  } };
}
