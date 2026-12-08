// c6 replay of the hook (s30-s35): run a hook shot's own build/update (same action, same timing) and re-shoot it with a new camera.
// The hook's update() places its own camera and calls sea.follow(); we overwrite the camera afterwards and re-follow the sea here.
import * as K from '/core/kit.js'; import * as F from '/scenes/lib/fleet.js'; import { ceo, ADULT_POSES } from '/scenes/lib/ceo.js'; const { THREE } = K;
export const DOME = [-8, 64 / 2 + 70];                     // hook s19 dome centre (x, z)
export function seaOf(scene) {
  let s = null; scene.traverse(o => { if (!s && o.isMesh && o.material && o.material.uniforms && o.material.uniforms.uCamPos && o.geometry.parameters && o.geometry.parameters.width === 2) s = o; });
  return cam => { if (!s) return; s.position.x = cam.position.x; s.position.z = cam.position.z; s.material.uniforms.uCamPos.value.copy(cam.position); };
}
export async function replay(E, mod) { const H = await mod.build(E); const follow = seaOf(E.scene); return { H, follow }; }
/** exosuits on the flagship deck; turn(i, yaw) */
export function exos(scene, list, DY = 32) {
  return list.map(([x, z, yaw]) => { const e = F.exosuit(scene); e.root.position.set(x, DY, z); e.root.rotation.y = yaw; e.set(F.EXO.idle); return e; });
}
export function guards(scene, list, DY = 32) {
  return list.map(([x, z, yaw]) => { const g = F.guard(scene); g.root.position.set(x, DY, z); g.root.rotation.y = yaw; g.set({ armL: -0.9, armR: -0.6, elbL: -1.3, elbR: -1.4 }); return g; });
}
export const yawTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
/** the CEO on the bridge balcony cantilevered off the top floor of the quarters (rig.js: quarters x -41..-21, z -9..21, top floor at deck + 10.6;
 *  the roof is covered by a slab), with a mug in his right hand */
export const WING = { x: -27, y: 32 + 3.75, z: 22.6 };   // second-floor balcony: low enough that the dome stands up against the horizon
export function bridge(E) {
  const { scene } = E; const M = { deck: K.toon('#4a505c', '#1d2129'), rail: K.toon('#d6dbe3', '#6a707c'), mug: K.toon('#cfc8bd', '#7d776d'), coffee: K.toon('#4a2c1a', '#24140c') };
  const g = new THREE.Group(); scene.add(g); const { x, y, z } = WING;
  K.box([x - 2, y - 0.05, z + 0.1], [9, 0.1, 3.2], M.deck);
  for (let i = 0; i < 10; i++) K.box([x - 6 + i, y + 0.55, z + 1.65], [0.06, 1.1, 0.06], M.rail);
  K.box([x - 2, y + 1.1, z + 1.65], [9, 0.07, 0.1], M.rail); K.flush(g);
  const c = ceo(scene); c.root.position.set(x, y, z + 0.9); c.root.rotation.y = 0.2; c.set(Object.assign({}, ADULT_POSES.stand, { shR: [-0.45, 0, 0.05], elR: [-1.75, 0, 0], shL: [0.05, 0, -0.08] })); c.ground && c.ground(y);
  c.setHand && c.setHand('R', { curl: 0.8, thumb: 0.6 });
  const mug = new THREE.Group(); c.J.wrR.add(mug); mug.position.set(0, -0.08, 0.035);
  const body = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.1, 20, 1, true), M.mug)); mug.add(body);
  const bot = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.038, 20), M.mug)); bot.rotation.x = Math.PI / 2; bot.position.y = -0.05; mug.add(bot);
  const cof = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.04, 20), M.coffee)); cof.rotation.x = -Math.PI / 2; cof.position.y = 0.035; mug.add(cof);
  const handle = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 8, 16, Math.PI), M.mug)); handle.rotation.z = -Math.PI / 2; handle.position.x = 0.042; mug.add(handle);
  return { c, mug, cof, M };
}
