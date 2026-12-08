// c4 s124 — MWS, same place, static. CHALK "STAND-UP TIME: 0 SECONDS" (post). M15.
import * as K from '/core/kit.js'; import { landing4 } from '/scenes/lib/c4/landing4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) { const { scene, camera } = E; const AT = [-0.7, 0, -0.35]; const W = landing4(E, { level: 4, at: AT, yaw: 1.35 });
  const ring = K.tagMesh(new THREE.Mesh(new THREE.RingGeometry(0.35, 0.62, 48), K.flat('#030304'))); ring.rotation.x = -Math.PI / 2; ring.position.set(AT[0], 0.015, AT[2]); scene.add(ring);
  return { frames: 48, update(f) { W.update(44 + f / 30); W.place(UP.stand); W.k.face({ open: 1, lookX: 0.3 * Math.min(1, f / 30) }); W.k.curl('L', 0.4); W.k.curl('R', 0.4);
    camera.fov = 40; camera.position.set(AT[0] + 2.6, 1.0, AT[2] + 2.4); camera.lookAt(AT[0], 0.95, AT[2]); camera.updateMatrixWorld(); } }; }
