// c8 s33 (63.2-65.0 s, 54 f): extreme close on his eyes, 100 mm. The sunrise in his eyes: a small warm reflection on each eye
// (a reflection, no glow). Static with a tiny drift; one slow blink. N9 ends: "You promised to show it to Toa."
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, GLOW } = E; const S = railSet(E); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 11; GLOW.amount = 0.15;
  // reflections: little warm discs just in front of the face sphere at the eyes (face canvas: eyes at x = ±0.3, y = -0.04 of the radius)
  const hm = S.k.J.head.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry'); const R = hm.geometry.parameters.radius;
  // a tiny sunrise in each eye: warm sky, half sun on a bright horizon line, dark sea; cut out (no blending) so ink/MRT stay valid
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x2 = cv.getContext('2d');
  x2.save(); x2.beginPath(); x2.ellipse(64, 64, 62, 44, 0, 0, Math.PI * 2); x2.clip();
  x2.fillStyle = '#c0705e'; x2.fillRect(0, 0, 128, 66); x2.fillStyle = '#e8956a'; x2.fillRect(0, 44, 128, 22);
  x2.fillStyle = '#2e2440'; x2.fillRect(0, 66, 128, 62); x2.fillStyle = '#ffd27a'; x2.beginPath(); x2.arc(52, 66, 16, Math.PI, 0); x2.fill();
  x2.fillStyle = '#fff2dc'; x2.fillRect(0, 63, 128, 4); x2.fillStyle = '#ffd27a'; x2.fillRect(40, 72, 24, 3); x2.fillRect(46, 80, 12, 2); x2.restore();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const gm = K.toon('#ffffff', '#ffffff', { ink: false, fog: false, uniforms: { uTex: { value: tex } }, decl: 'uniform sampler2D uTex;', post: 'vec4 tx = texture(uTex, vUv); if (tx.a < 0.5) discard; col = pow(tx.rgb, vec3(2.2));' });
  hm.material.uniforms.uGloss.value = K.hex('#3c3446');   // the sun gloss lands right on his eye in this ECU: soft sheen instead of a white disc
  const refl = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(); hm.add(g); const x = s * 0.262 - 0.004, y = -0.236, z = Math.sqrt(1 - x * x - y * y);
    g.position.set(x * R * 1.03, y * R * 1.03, z * R * 1.03); g.lookAt(new THREE.Vector3(x, y, z).multiplyScalar(R * 3));
    const d = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(R * 0.095, R * 0.095), gm)); g.add(d); refl.push(g); }
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 244.2 + t; S.M.update(t + 29, 1.5); railStand(S, 1, Math.PI, { neck: [-0.18, 0, 0], head: [-0.12, 0, 0] });
    const bl = f >= 30 && f < 36 ? Math.sin((f - 30) / 6 * Math.PI) : 0; S.k.face({ brow: 0.0, open: 0.55 - 0.5 * bl, lookY: 0.15 }); refl.forEach(g => g.visible = bl < 0.4);
    const h = new THREE.Vector3(); hm.getWorldPosition(h); const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(hm.getWorldQuaternion(new THREE.Quaternion()));
    camera.position.copy(h).addScaledVector(fw, 2.6).add(new THREE.Vector3(Math.sin(t * 0.8) * 0.01, -1.1, 0)); camera.lookAt(h.x, h.y - 0.02, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera); refl.forEach(g => g.lookAt(camera.position));
  } };
}
