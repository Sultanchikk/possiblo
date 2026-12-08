// c5 only: the warriors of the silent scene (s40-s43): c3 crowd men with a stone blade bound along the right forearm.
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/tribe.js'; const { THREE } = K;
const flint = () => K.toon('#4a4744', '#121110', { mid: '#2c2a28' }), cordM = () => K.toon('#8a7350', '#3d3020');
/** bind a flint blade along P's right forearm (elR -> wrR); returns the blade mesh */
export function blade(P, { cord = true } = {}) {
  const el = P.J.elR, wr = P.J.wrR, dir = wr.position.clone(), L = dir.length(); dir.normalize();
  const g = new THREE.Group(); g.position.copy(wr.position).multiplyScalar(0.55); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); el.add(g);
  const b = new THREE.Shape(); b.moveTo(0, -0.03); b.lineTo(0.05, 0.04); b.lineTo(0, 0.32); b.lineTo(-0.045, 0.05); b.lineTo(0, -0.03);
  const bg = new THREE.ExtrudeGeometry(b, { depth: 0.014, bevelEnabled: false }); bg.rotateX(-Math.PI / 2); bg.translate(0, 0.05, 0.15);   /* tip toward the wrist, centred on the cords */ const m = K.tagMesh(new THREE.Mesh(bg, flint())); g.add(m);
  const cords = []; if (cord) for (const z of [-0.07, 0.06]) { const c = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 6, 18), cordM())); c.position.z = z; g.add(c); cords.push(c); }
  return { g, m, cords };
}
/** tying the cord: left hand over the right forearm, small pulls */
export const TIE = (t, ph = 0) => { const w = Math.sin(t * 5 + ph);
  return { spine: [0.2, 0, 0], neck: [0.35, 0, 0], head: [0.2, 0, 0], shR: [-0.75, 0, -0.35], elR: [-1.45, 0, 0], shL: [-0.85 + 0.08 * w, 0, 0.45], elL: [-1.55 - 0.15 * w, 0, 0], wrL: [0.2 * w, 0, 0] }; };
export function warriors(scene, n, place) {
  const out = []; for (let i = 0; i < n; i++) { const P = tribesman(scene, 'warrior', { lod: true }); const q = place(i); P.root.position.set(...q.pos); P.root.rotation.y = q.yaw; P.ph = q.ph || i * 1.7;
    P.set(C3stand()); P.ground(q.pos[1]); P.B = blade(P); out.push(P); } return out;
}
const C3stand = () => ({ shL: [0.05, 0, 0.17], shR: [0.05, 0, -0.17], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0] });
