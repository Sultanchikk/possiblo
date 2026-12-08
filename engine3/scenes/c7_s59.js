// c7 s59: close on the CEO on the bridge, green console light from below. The jolt: he grabs the rail; his coffee slides off the console. Glass rattle.
import * as K from '/core/kit.js'; import { sea, FPS } from '/scenes/lib/c7/sea.js'; import { bridgeSet, WIN } from '/scenes/lib/c7/shipF.js'; import { ceo, ADULT_POSES } from '/scenes/lib/ceo.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 45; const S = sea(E, { amp: 0.8 }); S.ship.bridge.visible = false; const B = bridgeSet(E); E.RAIN.on = false;
  const c = ceo(scene); c.root.position.copy(B.ceoSpot); c.root.rotation.y = Math.PI / 2; c.ground(B.ceoSpot.y);
  const cup0 = B.cup.position.clone(); B.root.traverse(o => { if (o.isMesh && Math.abs(o.position.x + 1.1) < 0.01 && (Math.abs(o.position.z + 1.8) < 0.01 || Math.abs(o.position.z + 3.6) < 0.01)) o.visible = false; });
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); const j = K.ease((f - 4) / 5), sh = f >= 4 && f < 22 ? (K.rnd(f)() - 0.5) * 0.03 * (1 - (f - 4) / 18) : 0;
    c.set(Object.assign({}, ADULT_POSES.stand, { spine: [0.25 * j, 0, 0], shR: [-1.1 * j, 0, 0.1], elR: [-0.6 * j, 0, 0], shL: [-0.9 * j, 0, -0.1], elL: [-0.7 * j, 0, 0] }));
    c.face && c.face({ brow: 0.8 * j, open: 0.3 + 0.5 * j, look: [0.3, 0.1] });
    const sl = Math.max(0, (f - 6) / 30); B.cup.position.set(cup0.x + sl * 0.25, cup0.y - (sl > 0.62 ? (sl - 0.62) * (sl - 0.62) * 30 : 0), cup0.z - sl * 0.9); B.cup.rotation.x = -Math.max(0, sl - 0.62) * 6;
    c.root.updateMatrixWorld(true); const hp = c.head.getWorldPosition(new THREE.Vector3());
    const cw = B.root.localToWorld(cup0.clone()); camera.fov = 36; camera.position.set(cw.x + 0.45 + sh, cw.y + 0.35 + sh, cw.z - 1.3); camera.lookAt((cw.x + hp.x) / 2 + 0.1, (cw.y + hp.y) / 2 + 0.05, (cw.z + hp.z) / 2 + 0.15); camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
