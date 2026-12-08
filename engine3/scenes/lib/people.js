// stylised background people (crew, guards): capsule anatomy in the film's proportions, parts as separate meshes so they can be posed.
import * as K from '/core/kit.js'; const { THREE } = K;
const part = (geo, mat) => K.tagMesh(new THREE.Mesh(geo, mat));
export function crewMats() {
  return { slicker: K.toon('#e8762c', '#8a3a1c', { mid: '#bd5a24', edge: 0.5 }), trousers: K.toon('#2c3444', '#151a24'), boots: K.toon('#22252b', '#0e0f12'),
           face: K.toon('#c99a7c', '#7a5444'), helmet: K.toon('#f2f2ee', '#8c919c'), reflect: K.flat('#e9f0f2', { ink: false }) };
}
/** worker in a hooded slicker and hard hat. returns {root, set(pose)}; pose = {lean, armL, armR, head, sway} radians */
export function worker(M, opts = {}) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const legL = new THREE.Group(), legR = new THREE.Group(); body.add(legL, legR);
  for (const [g, x] of [[legL, -0.13], [legR, 0.13]]) { g.position.set(x, 0.92, 0);
    const leg = part(new THREE.CapsuleGeometry(0.1, 0.72, 4, 10), M.trousers); leg.position.y = -0.46; g.add(leg);
    const boot = part(new THREE.BoxGeometry(0.16, 0.14, 0.3), M.boots); boot.position.set(0, -0.88, 0.06); g.add(boot); }
  const torso = new THREE.Group(); torso.position.y = 0.95; body.add(torso);
  const coat = part(new THREE.CylinderGeometry(0.22, 0.31, 0.78, 14), M.slicker); coat.position.y = 0.34; torso.add(coat);
  const chest = part(new THREE.SphereGeometry(0.24, 14, 10), M.slicker); chest.scale.set(1.05, 0.8, 0.8); chest.position.y = 0.66; torso.add(chest);
  for (const y of [0.18, 0.42]) { const band = part(new THREE.CylinderGeometry(0.26 + (0.42 - y) * 0.11, 0.26 + (0.42 - y) * 0.11 + 0.01, 0.05, 14, 1, true), M.reflect); band.position.y = y; torso.add(band); }
  const arms = [];
  for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * 0.29, 0.66, 0); torso.add(sh);
    const up = part(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), M.slicker); up.position.y = -0.2; sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.4; sh.add(el); const lo = part(new THREE.CapsuleGeometry(0.068, 0.26, 4, 8), M.slicker); lo.position.y = -0.17; el.add(lo);
    const hand = part(new THREE.SphereGeometry(0.06, 8, 6), M.boots); hand.position.y = -0.34; el.add(hand); arms.push({ sh, el }); }
  const head = new THREE.Group(); head.position.y = 0.88; torso.add(head);
  const hood = part(new THREE.SphereGeometry(0.17, 14, 10), M.slicker); hood.scale.set(1, 1.05, 1.05); head.add(hood);
  const face = part(new THREE.SphereGeometry(0.12, 12, 8), M.face); face.position.set(0, -0.01, 0.08); face.scale.set(0.9, 1, 0.6); head.add(face);
  const hat = part(new THREE.SphereGeometry(0.16, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.helmet); hat.position.y = 0.06; head.add(hat);
  const brim = part(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), M.helmet); brim.position.y = 0.06; head.add(brim);
  root.scale.setScalar(opts.scale || 1);
  return { root, set(p = {}) { body.rotation.x = p.lean || 0; body.rotation.z = p.sway || 0; torso.rotation.y = p.twist || 0;
    arms[0].sh.rotation.set(p.armL ?? 0.2, 0, -0.15); arms[1].sh.rotation.set(p.armR ?? 0.2, 0, 0.15); arms[0].el.rotation.x = p.elbL ?? -0.4; arms[1].el.rotation.x = p.elbR ?? -0.4;
    legL.rotation.x = p.legL || 0; legR.rotation.x = p.legR || 0; head.rotation.set(p.headX || 0, p.head || 0, 0); } };
}
