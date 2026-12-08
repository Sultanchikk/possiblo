// QA: find the rod artefact. f0 PUNCH; f1 hands hidden; f2 only skinned body visible; f3 only non-skinned
import * as K from '/core/kit.js'; import { canyonWorld, PUNCH } from '/scenes/lib/c4/canyon3.js';
export async function build(E) {
  globalThis.DBG_W = 1; const { camera } = E; const W = canyonWorld(E, { jellies: 0 }); const k = W.k; const all = []; k.root.traverse(o => { if (o.isMesh) all.push(o); });
  return { frames: 4, update(f) { W.update(3); W.pose(PUNCH); all.forEach(o => o.visible = true);
    if (f === 1) { k.handL.visible = false; k.handR.visible = false; } if (f === 2) all.forEach(o => o.visible = o.isSkinnedMesh); if (f === 3) all.forEach(o => o.visible = !o.isSkinnedMesh);
    camera.fov = 45; camera.position.set(-2.0, 0.9, -0.4); camera.lookAt(0, 0.8, -0.2); camera.updateMatrixWorld(); } };
}
