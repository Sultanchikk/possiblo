// c5 s13 (1.6 s): WS, the cave, eye level, 28 mm, slow push-in. Year 10, evening in the air pocket: lamps, families, Pipi (6)
// splashing at the pool edge. Chalk "YEAR 10. 1 MONTH LEFT" in post.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; const C = C5.cave(E); C.focus([1, 0.5, 0]);
  C5.people(scene);
  const pipi = C5.tribesman(scene, 'pipi'); pipi.root.position.set(0.2, 0, 3.6); pipi.root.rotation.y = 2.6;
  camera.fov = 58;
  return { frames: 48, update(f) {
    const t = f / FPS; G.uTime.value = t;
    pipi.set({ spine: [0.5, 0, 0], shL: [-1.6 + Math.sin(t * 9) * 0.6, 0, 0.3], shR: [-1.6 - Math.sin(t * 9) * 0.6, 0, -0.3], hipL: [-1.3, 0, 0.3], hipR: [-1.3, 0, -0.3], knL: [2.2, 0, 0], knR: [2.2, 0, 0] }); pipi.ground(0);
    pipi.face({ smile: 1, open: 0.4 });
    const p = K.ease(t / 1.6); camera.position.set(4.6 - 0.3 * p, 1.5, 7.4 - 0.7 * p); camera.lookAt(-0.6, 0.6, -1.2); camera.updateMatrixWorld(); C.update(t, camera);
  } };
}
