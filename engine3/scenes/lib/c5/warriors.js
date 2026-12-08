// c5 only: the warriors of the silent scene (s40-s43): c3 crowd men with a stone blade bound along the right forearm.
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/tribe.js'; const { THREE } = K;
// knapped flint: flake scars (cells, each tilted a little lighter or darker), a pale worn cutting edge on the bevel
const flint = () => K.toon('#7d7a77', '#1e1d1c', { mid: '#4a4745', post: `{ vec2 q = vUv * 30.0; vec2 i = floor(q), f = fract(q); float md = 9.0, id = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec2 h = fract(sin(vec2(dot(i + o, vec2(127.1, 311.7)), dot(i + o, vec2(269.5, 183.3)))) * 43758.5453);
      float d = length(o + h - f); if (d < md) { md = d; id = h.x; } }
    col *= 0.65 + 0.7 * id; col = mix(col, col * 0.55, smoothstep(0.42, 0.5, md));
    float rim = 1.0 - abs(dot(normalize(vWNrm), normalize(cameraPosition - vWPos))); col = mix(col, vec3(0.62, 0.6, 0.58), 0.55 * smoothstep(0.55, 0.95, rim)); }` }), cordM = () => K.toon('#8a7350', '#3d3020');
/** bind a flint blade along P's right forearm (elR -> wrR); returns the blade mesh */
export function blade(P, { cord = true } = {}) {
  const el = P.J.elR, wr = P.J.wrR, dir = wr.position.clone(), L = dir.length(); dir.normalize();
  const g = new THREE.Group(); g.position.copy(wr.position).multiplyScalar(0.55); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); el.add(g);
  const b = new THREE.Shape(), LF = [[0, -0.03], [0.028, -0.005], [0.044, 0.05], [0.04, 0.14], [0.024, 0.24], [0, 0.32], [-0.022, 0.235], [-0.038, 0.135], [-0.042, 0.05], [-0.026, -0.006]]; LF.forEach((q, i) => b[i ? 'lineTo' : 'moveTo'](...q)); b.lineTo(0, -0.03);   /* leaf-shaped point */
  const bg = new THREE.ExtrudeGeometry(b, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.006, bevelSegments: 1 }); bg.rotateX(-Math.PI / 2); bg.translate(0, 0.05, 0.15);   /* tip toward the wrist, centred on the cords */ const m = K.tagMesh(new THREE.Mesh(bg, flint())); g.add(m);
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
