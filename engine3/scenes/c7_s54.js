// c7 s54: side, slow-mo. From the flagship's bow Kirito runs two steps, leaps out over the sea ahead of the moving ship and dives. Pan with him.
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { BOW, churn } from '/scenes/lib/c7/shipF.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { ZERO } from '/scenes/lib/c7/under.js'; import { sheer } from '/scenes/lib/c7/flagship.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 54; const S = sea(E, { amp: 0.8 }); const k = kirito(scene); const ch = churn(E, 800);
  return { frames: N, update(f) {
    const t = f / FPS, st = t * 0.4, dx = 1.2 + st * 2.0; S.ship.root.position.x = SHIP[0] + dx; S.update(t, camera); ch(t, 1, dx);
    const TO = 0.15, zr = 52.2 + Math.min(st, TO) / TO * 3.2, gy = sheer(Math.min(zr, 55.4)), P0 = new THREE.Vector3(SHIP[0] + dx + zr, gy, BOW.z + 0.5); const u = Math.max(0, st - TO);   // two running steps along the forecastle, take-off at the stem
    const p = P0.clone().add(new THREE.Vector3(u * 7.5, u * 5.0 - 4.9 * u * u * 1.0, 0)); k.root.position.copy(p); k.root.rotation.set(0, Math.PI / 2, 0);
    const dive = K.ease(u / 0.6), run = st < TO ? Math.sin(st / TO * Math.PI * 2) : 0, lean = st < TO ? 0.25 : 0; k.root.rotateX(dive * 1.35 + lean);
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [-2.9 * dive - 0.6 * (1 - dive) + 0.7 * run, 0, 0.1], shR: [-2.9 * dive - 0.6 * (1 - dive) - 0.7 * run, 0, -0.1], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0],
      hipL: [(-0.6 - 0.6 * run) * (1 - dive), 0, 0], knL: [(0.9 + 0.4 * Math.max(0, run)) * (1 - dive), 0, 0], hipR: [(0.3 + 0.6 * run) * (1 - dive), 0, 0], knR: [0.2 + 0.6 * Math.max(0, -run) * (1 - dive), 0, 0], head: [-0.2, 0, 0] })); k.curl('L', 0.1); k.curl('R', 0.1);
    if (st < TO) k.ground(gy);
    k.face({ brow: 0.42, open: 0.85, lookY: -0.4 });
    camera.fov = 40; camera.position.set(p.x - 3, Math.max(p.y, 7) + 1.6, p.z + 10); camera.lookAt(p.x + 2, Math.max(p.y, 7) - 0.6, p.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
