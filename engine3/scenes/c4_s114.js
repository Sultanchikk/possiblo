// c4 s114 — WS, the cave mouth, next day, 28 mm, static. The shark circles outside, nervous. M12.
import * as K from '/core/kit.js'; import { mouthWorld, circ, MOUTH } from '/scenes/lib/c4/pets4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = mouthWorld(E); const k = A.k; E.G.uFogEnd.value = 45; E.G.uFogMax.value = 0.85;
  return { frames: 66, update(f) { const t = 240 + f / 30; A.update(t);
    k.set(UP.stand); k.root.position.set(MOUTH.x + 0.3, 0, MOUTH.z + 0.5); k.root.rotation.set(0, 0.2, 0); k.ground(0); k.face({ open: 1 });
    const u = f / 65, bend = 0.5 * Math.sin(u * 3); A.sharkAt([MOUTH.x + 16 - 22 * u, 3.0 + 0.3 * Math.sin(u * 4), MOUTH.z + 8 + 1.5 * Math.sin(u * 3)], Math.PI - bend * 0.5, t * 0.9, { amp: 1.0, jaw: 0.1, roll: 0.1 * Math.sin(t * 2) });
    camera.fov = FOV(28); camera.position.set(MOUTH.x + 3, 1.3, MOUTH.z + 21); camera.lookAt(MOUTH.x, 2.6, MOUTH.z + 2); camera.updateMatrixWorld(); } };
}
