// Chunk 4 opening (s01–s03): the cave pool edge (lib/cave.js, owner c3). Nalu ties the rope stone to the kid's waist,
// then both step off into the black water. Kid faces +z (the pool); Nalu stands/kneels on his right (+x), facing him.
import * as K from '/core/kit.js'; import { cave } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js';
import { kidKirito, UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const KID = new THREE.Vector3(1.2, 0, 3.0), NAL = new THREE.Vector3(1.6, 0, 3.04);
export const NP = {
  kneelTie: { y: 0.42, spine: [0.3, 0, 0], chest: [0.1, 0, 0], neck: [0.05, 0, 0], head: [0.15, 0, 0],
    shL: [-1.25, 0, 0.3], shR: [-1.25, 0, -0.3], elL: [-0.8, 0, 0], elR: [-0.8, 0, 0],
    hipL: [-0.3, 0, 0], hipR: [-0.3, 0, 0], knL: [2.5, 0, 0], knR: [2.5, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] },
  stand: { shL: [0, 0, 0], shR: [0, 0, 0], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0] },
  step: { spine: [0.1, 0, 0], shL: [-0.3, 0, -0.1], shR: [0.3, 0, 0.1], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], hipL: [-0.9, 0, 0], knL: [0.6, 0, 0], hipR: [0.15, 0, 0], knR: [0.1, 0, 0] },
};
let W_rings = null;
export function ledge(E) {
  const { scene } = E; const C = cave(E); C.focus([KID.x, 1, KID.z]);
  // the script wants BLACK water at the cave mouth: swap the pool for an inky surface with faint lamp glints and rings
  const NZ = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;
  C.water.material = K.toon('#06090c', '#010203', { emit: 1, emitCol: '#04070a', fog: false, decl: NZ + ' uniform vec3 uRings[2]; ', uniforms: { uRings: { value: [new THREE.Vector3(0, 0, -9), new THREE.Vector3(0, 0, -9)] } },
    post: `{ vec2 q = vWPos.xz; float n = vn(q * 2.5 + uTime * 0.2) * 0.6 + vn(q * 7.0 - uTime * 0.3) * 0.4; col = vec3(0.0015, 0.003, 0.0045) + vec3(0.002, 0.005, 0.007) * n;
      vec3 V = normalize(cameraPosition - vWPos); float fr = pow(1.0 - max(V.y, 0.0), 4.0); float gl = smoothstep(0.9, 0.95, vn(q * 5.0 + vec2(uTime * 0.4, 0.0))); col += vec3(0.35, 0.22, 0.1) * gl * fr * 0.35;
      for (int i = 0; i < 2; i++) { vec3 R = uRings[i]; float a = R.z; if (a < 0.0) continue; float d = length(q - R.xy), r0 = a * 1.1; float w = smoothstep(0.07, 0.0, abs(d - r0)) + 0.6 * smoothstep(0.06, 0.0, abs(d - r0 * 0.6)); col += vec3(0.06, 0.09, 0.1) * w * exp(-a * 1.5); } }` });
  W_rings = C.water.material.uniforms.uRings.value;
  const k = kidKirito(scene); const n = tribe4(scene, 'nalu');
  // rope stone: rock on the ledge at the kid's feet, rope up to the waist (redrawn each frame between the two points)
  const rm = K.toon('#5d6a70', '#1d2629', { mid: '#3a464c' }), rope = K.toon('#b49a6a', '#6d5a3a', { mid: '#8f7a52' });
  const stone = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), rm)); stone.scale.set(1, 0.75, 0.9); scene.add(stone);
  const rp = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1, 6), rope)); scene.add(rp);
  const belt = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.01, 6, 24).rotateX(Math.PI / 2), rope)); k.J.hips.add(belt); belt.position.set(0, 0.0, 0); belt.scale.set(1, 1, 0.75);
  const knot = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), rope)); k.J.hips.add(knot); knot.position.set(0.0, -0.01, 0.1);
  const A = new THREE.Vector3(), B = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const W = { C, k, n, stone, knot, rp, rings: W_rings,
    /** kid: {pose, x, y, z}; nal: {pose, x, y, z, yaw}; st: stone world pos or null (hangs 0.45 below the knot) */
    update(t, cam, { kid = {}, nal = {}, st = null } = {}) {
      k.set(kid.pose || UP.stand); k.root.position.set(kid.x ?? KID.x, 0, kid.z ?? KID.z); k.root.rotation.set(kid.rx || 0, 0, 0); k.ground(kid.y ?? 0); k.curl('L', 0.3); k.curl('R', 0.3);
      n.set(nal.pose || NP.stand); n.root.position.set(nal.x ?? NAL.x, 0, nal.z ?? NAL.z); n.root.rotation.y = nal.yaw ?? -Math.PI / 2; n.ground(nal.y ?? 0); n.curl('L', nal.curl ?? 0.6); n.curl('R', nal.curl ?? 0.6);
      k.root.updateMatrixWorld(true); knot.getWorldPosition(A);
      if (st) stone.position.copy(st); else stone.position.set(A.x + 0.05, Math.max(0.08, A.y - 0.62), A.z + 0.02);
      B.copy(stone.position); B.y += 0.06; const d = B.clone().sub(A); rp.position.copy(A).addScaledVector(d, 0.5); rp.scale.set(1, d.length(), 1); rp.quaternion.setFromUnitVectors(up, d.normalize());
      W.cam(t, cam);
    },
    cam(t, cam) { C.update(t, cam); const G = E.G, j = G.uNPL.value - 1; G.uPLc.value[j].set(K.hex('#123542')); G.uPLr.value[j] = 3.0;   // the pool is black here: barely any bounce
    } };
  return W;
}
