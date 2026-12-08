// c2 s08 (14.8-16.9 s, 63 f): medium on one cave: tiny figures move inside, lamps flicker. Slow push-in. Small motion: lamp flicker, people, marine snow.
import * as K from '/core/kit.js'; import { trenchWall, HERO } from '/scenes/lib/c2/trenchwall.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const T = trenchWall(E, { people: true });
  camera.fov = 38; const c = HERO.clone(); const P0 = new THREE.Vector3(c.x + 0.8, c.y + 1.0, 8.5), P1 = new THREE.Vector3(c.x + 0.7, c.y + 0.9, 7.2);
  return { frames: 63, update(f) { const t = f / 30; G.uTime.value = t; camera.position.lerpVectors(P0, P1, K.ease(f / 62)); camera.lookAt(c.x, c.y + 0.2, -1.5); camera.updateMatrixWorld(); T.update(t, camera);
    const [a, b, o] = T.folk; if (a) { a.root.position.x = -0.7 + t * 0.25; a.set({ shR: [-0.6 + Math.sin(t * 3) * 0.3, 0, 0.1], hipL: [Math.sin(t * 5) * 0.3, 0, 0], hipR: [-Math.sin(t * 5) * 0.3, 0, 0] });
      b.set({ spine: [0.4, 0, 0], shL: [-0.8, 0, 0], shR: [-0.8, 0, 0], elL: [-0.6 + Math.sin(t * 4) * 0.3, 0, 0] }); o.set({ neck: [0.2 + Math.sin(t * 1.5) * 0.1, 0, 0] }); } } };
}
