// c6: Kirito treading water beside the flagship (s26-s29). Head just above the waves, bobbing with the CPU wave height;
// a tear mesh that runs from his eye down the cheek (ball-head local coords, see kirito.js: head sphere r = 0.5u at (0, 0.47u, 0.04u)).
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import { flagship } from '/scenes/lib/fleet.js';
import { kirito, POSES } from '/scenes/lib/kirito.js'; import { waveHeight } from '/scenes/lib/ocean.js'; const { THREE } = K;
export const KX = -6.4, KZ = 41.5, AMP = 0.5;   // calmer swell near the hull so the water-level camera stays above it
export const seaY = (x, z, t) => waveHeight(x, z, t, AMP);
const TREAD = Object.assign({}, POSES.stand, { shL: [0.3, 0, 1.0], shR: [0.3, 0, -1.0], elL: [0.9, 0, 0], elR: [0.9, 0, 0], hipL: [-0.3, 0, -0.1], hipR: [0.2, 0, 0.1], knL: [0.6, 0, 0], knR: [0.4, 0, 0] });
export function swimScene(E, opts = {}) {
  const W = world(E, { sea: { amp: AMP } }); Object.assign(E.GLOW, { amount: 0.35, thresh: 0.8 }); const F = flagship(E.scene); const k = kirito(E.scene); k.curl('L', 0.4); k.curl('R', 0.4);
  const u = 0.42, R = 0.5 * u, C = new THREE.Vector3(0, 0.47 * u, 0.04 * u);
  const tm = K.toon('#e4f2ff', '#8fb3cf', { emit: 0.35, emitCol: '#cfe6ff' });
  const tear = new THREE.Mesh(new THREE.SphereGeometry(0.009, 16, 12), tm); tear.scale.set(1, 1.5, 0.55); k.J.head.add(tear); K.tagMesh(tear);
  const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 10, 8), K.flat('#ffffff', { ink: false })); glint.position.set(-0.003, 0.004, 0.0135); tear.add(glint); K.tagMesh(glint);   // wet highlight tear.visible = false;
  // wet track: 8 short segments that follow the curve of the head (one straight chord would sink into the sphere)
  const smat = K.toon('#9ec0da', '#6d8fa9', { emit: 0.2, emitCol: '#b8d6ee', ink: false }), sgeo = new THREE.CylinderGeometry(0.0022, 0.0028, 1, 8, 1), UPV = new THREE.Vector3(0, 1, 0);
  const segs = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(sgeo, smat); k.J.head.add(m); K.tagMesh(m); m.visible = false; return m; });
  const fitStreak = s => { const e = Math.max(0, s - 0.05); segs.forEach((m, i) => { const a = tearAt(e * i / 8), b = tearAt(e * (i + 1) / 8), d = b.clone().sub(a), L = d.length(); m.visible = L > 0.0005;
    if (!m.visible) return; m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L * 1.15, 0.5); m.quaternion.setFromUnitVectors(UPV, d.normalize()); }); };
  const hm = k.J.head.children.find(m => m.isMesh && m.geometry.parameters && Math.abs(m.geometry.parameters.radius - R) < 1e-4);
  const fw = new THREE.Vector3(0, 0, 1), rt = new THREE.Vector3(1, 0, 0), up2 = new THREE.Vector3(0, 1, 0), cl = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const frame = cam => { if (!cam) return; hm.updateMatrixWorld(true); cl.copy(cam.position); hm.worldToLocal(cl); cl.normalize(); if (cl.z < 0) cl.z = 0; if (cl.lengthSq() === 0) cl.set(0, 0, 1); cl.normalize();
    fw.set(0, 0, 1).lerp(cl, 0.38).normalize(); rt.crossVectors(Y, fw).normalize(); up2.crossVectors(fw, rt); };
  const onSphere = (a, b) => { a /= R; b /= R; const c = Math.sqrt(Math.max(0, 1 - a * a - b * b)); return new THREE.Vector3().addScaledVector(rt, a * R).addScaledVector(up2, b * R).addScaledVector(fw, c * R + 0.006).add(C); };
  const tearAt = s => onSphere(R * (0.42 + 0.06 * s), R * (-0.25 - 0.5 * s));   // from the outer corner of his left eye down the cheek
  const head = new THREE.Vector3(), eye = new THREE.Vector3();
  let lastTear = null;
  function update(t, o = {}) {
    const h = waveHeight(KX, KZ, t, AMP);
    const P = Object.assign({}, TREAD); const sw = Math.sin(t * 2.4); P.elL = [0.9 + 0.25 * sw, 0, 0]; P.elR = [0.9 - 0.25 * sw, 0, 0];
    if (o.head) P.head = o.head; k.set(P);
    k.root.position.set(KX, h - 1.58, KZ); k.root.rotation.set(0.05, o.yaw ?? Math.PI, 0);
    lastTear = o.tear;
    if (o.tear != null) { const s = o.tear; tear.visible = s > 0 && s < 1; tear.position.copy(tearAt(s)); tear.scale.set(1, 1.5 + s, 0.55);
      fitStreak(s); }
    k.root.updateMatrixWorld(true); k.J.head.getWorldPosition(head); head.y += 0.47 * u;
    eye.copy(onSphere(R * 0.3, -R * 0.04)); k.J.head.localToWorld(eye);
    return { h, head, eye };
  }
  // call after the camera is placed: re-fits the tear to the face decal as the shader draws it for this camera
  function place(cam) { frame(cam); if (lastTear != null) { const s = lastTear; tear.position.copy(tearAt(s)); fitStreak(s); } }
  return { W, F, k, update, place, tearAt };
}
