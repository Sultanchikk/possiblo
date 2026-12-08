// c4 s49 — MS, cave, low, 35 mm, slow push-in. Pipi's mother holds the newborn in sealskin by her lamp. Baby gurgles.
import * as K from '/core/kit.js'; import { nursery, hold, MP, MOM } from '/scenes/lib/c4/nursery3.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = nursery(E); const { mom, kai, k, B } = W; kai.root.visible = false; k.root.visible = false;
  return { frames: 69, update(f) { const t = 40 + f / 30; W.update(t, camera);
    const rock = 0.04 * Math.sin(t * 2.2);
    mom.set(Object.assign({}, MP.kneelCradle, { spine: [0.22, rock, 0], head: [0.15, -0.1 + rock, 0.05] })); mom.root.position.copy(MOM); mom.root.rotation.y = 0.15; mom.ground();
    mom.face({ smile: 0.7, look: [0.1, -0.7], blink: (f % 50) > 46 ? 1 : 0 });
    hold(B, mom, { head: 'L' }); B.b.face({ open: 0.35 + 0.3 * Math.max(0, Math.sin(t * 7)), smile: 0.4, look: [0, 0.5] });
    const u = K.ease(f / 68); camera.fov = FOV(35); camera.position.set(MOM.x + 0.35, 0.48, MOM.z + 2.1 - 0.45 * u); camera.lookAt(MOM.x + 0.05, 0.74, MOM.z); camera.updateMatrixWorld(); } };
}
