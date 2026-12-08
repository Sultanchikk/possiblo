// c7 s48: one continuous tracking shot along the cage row, low. He walks without slowing; with each step his right hand rips a cage door off
// its hinge and tosses it back over his shoulder. Warriors pour out behind him. Track sideways with him. Metal tearing on each step.
import * as K from '/core/kit.js'; import { deck, kWalk, FPS } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { ccd } from '/scenes/lib/c7/ik.js'; import { tribesman } from '/scenes/lib/tribe.js'; import { ZERO } from '/scenes/lib/c7/under.js';
const { THREE } = K;
export const ROWZ = -16.6, WALKZ = -14.55;
export async function build(E) {
  const { camera, scene } = E, N = 150; const D = deck(E, { nalu: false, net: false, crater: false }), DY = D.DY; const k = kirito(scene);
  D.cages.forEach(c => { if (Math.abs(c.root.position.z + 10.2) < 0.1) c.root.visible = false; });
  const row = D.cages.filter(c => Math.abs(c.root.position.z - ROWZ) < 0.1).sort((a, b) => a.root.position.x - b.root.position.x);
  const kinds = ['warrior', 'kai', 'crowdF', 'warrior', 'crowdM', 'crowdF'];
  const men = row.map((c, i) => { const m = tribesman(scene, kinds[i], { weapon: null }); m.root.position.set(c.root.position.x, DY, ROWZ); m.root.rotation.y = 0; m.set({ shL: [0.1, 0, 0.2], shR: [0.1, 0, -0.2] }); m.ground && m.ground(DY); return m; });
  const V = 3.2, X0 = 2.6, tOf = x => (x - X0) / V;                                                        // he reaches each door 0.25 m before its handle
  const rips = row.map(c => ({ c, t: tOf(c.root.position.x + 0.55), fly: null }));
  const hand = new THREE.Vector3();
  return { frames: N, update(f) {
    const t = f / FPS, kx = X0 + V * t; k.root.position.set(kx, DY, WALKZ); k.root.rotation.y = Math.PI / 2;
    k.set(Object.assign({}, ZERO, kWalk(POSES.stand, t * 9.0, 1.15))); k.curl('L', 0.6); k.ground(DY); k.face({ brow: 0.42, open: 0.85, lookX: -0.2 }); k.vein(0.6);
    let reaching = 0;
    for (const r of rips) { const d = t - r.t, door = r.c.door;
      if (d > -0.22 && d < 0.12) { reaching = 1; k.root.updateMatrixWorld(true); const h = door.localToWorld(new THREE.Vector3(1.9, 1.1, 0.06)); ccd([k.J.shR, k.J.elR], k.J.wrR, h, 8, K.ease((d + 0.22) / 0.15)); k.curl('R', 0.9); }
      if (d >= 0 && d < 0.06) door.rotation.y = -d / 0.06 * 0.9;                                          // yanked open on the hinge
      if (d >= 0.06 && !r.fly) { scene.attach(door); r.fly = { p: door.position.clone(), v: new THREE.Vector3(-3.5, 5.5, 3.0), w: [2, 7, 3], q: door.quaternion.clone() }; }
      if (r.fly) { const u = d - 0.06, y = r.fly.p.y + r.fly.v.y * u - 4.9 * u * u; door.position.set(r.fly.p.x + r.fly.v.x * u, Math.max(DY, y), r.fly.p.z + r.fly.v.z * u);
        door.quaternion.copy(r.fly.q); door.rotateX(r.fly.w[0] * u); door.rotateY(-0.9 - r.fly.w[1] * u); door.rotateZ(r.fly.w[2] * u); }
      const mi = rips.indexOf(r), m = men[mi], e = K.ease((d - 0.25) / 0.8); m.root.position.set(r.c.root.position.x + 0.3 * e, DY, ROWZ + 0.2 + 2.6 * e); m.root.rotation.y = K.lerp(0, Math.PI / 2, K.ease((d - 0.8) / 0.4));
      if (d > 0.25) { const wp = Math.max(0, d - 1.0); m.root.position.x += wp * 2.6; m.set(Object.assign({ shL: [0.1, 0, 0.2], shR: [0.1, 0, -0.2] }, wp > 0 ? { hipL: [-0.4 * Math.sin(wp * 8), 0, 0], hipR: [0.4 * Math.sin(wp * 8), 0, 0], knL: [0.3, 0, 0], knR: [0.3, 0, 0] } : {})); }
      m.face && m.face({ open: 0.4, brow: 0.3, look: [0.3, 0.2] }); }
    if (!reaching) k.curl('R', 0.6);
    camera.fov = 40; camera.position.set(kx - 1.2, DY + 0.65, WALKZ + 5.6); camera.lookAt(kx + 0.3, DY + 1.25, WALKZ - 1.0); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
