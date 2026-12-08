// c8 adapter for the ready CEO (lib/ceo.js, full body, root between the feet).
// c8 shots were blocked with the neck-rooted placeholder, so this wraps the real body in an
// anchor group whose origin sits on the neck base: anchor.position.set(x, 1.47, z) keeps working.
// The rest of the contract (head, torso, arm.sh/el, face, J, set) is the real asset's.
import * as THREE from 'three';
import { ceo as ceoShared, ADULT_POSES } from '/scenes/lib/ceo.js';
const ceo = (scene, opts) => ceoShared(scene, Object.assign({ tailored: true }, opts));   // c2's tailored suit (merged from c8's people8.js)
export { ADULT_POSES };
export function ceo8(scene, opts = {}) {
  const c = ceo(scene, opts); c.set(ADULT_POSES.stand); c.ground(0);
  const n = new THREE.Vector3(); c.J.neck.getWorldPosition(n);
  const anchor = new THREE.Group(); scene.add(anchor); anchor.add(c.root); c.root.position.set(-n.x, c.root.position.y - n.y, -n.z);
  c.body = c.root; c.root = anchor; c.neckY = n.y;
  return c;
}
