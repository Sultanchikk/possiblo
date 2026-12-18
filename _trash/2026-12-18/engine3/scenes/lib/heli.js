// Helix utility helicopter (original design): rounded cabin, big windshield, tail boom + fin, 4-blade main rotor, tail rotor, tube skids.
// Built as moving meshes (not batched). Local frame: nose +z, up +y, origin at the skid contact plane under the rotor mast. ~12 m long.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; const { THREE } = K;
export function heli(scene, opts = {}) {
  const root = new THREE.Group(); scene.add(root);
  const body = K.toon('#b9c0cb', '#5c6577', { mid: '#8d96a6', edge: 0.45 }), blue = K.toon('#1f6fb5', '#0f3a63'), dark = K.toon('#2a2f3a', '#101319'),
        glass = K.toon('#5d7f9e', '#1d2c3d', { post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = pow(1.0 - max(dot(N, V), 0.0), 2.0); col = mix(col, vec3(0.75, 0.82, 0.92), fr * 0.6); }` }),
        skidM = K.toon('#3a3f4a', '#15181e'), lampM = K.flat('#ff4a3a', { ink: false });
  const mesh = (geo, mat, parent = root) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); parent.add(m); return m; };
  // fuselage: implicit cabin + boom
  const P = [S.ellipsoid([0, 2.0, 1.2], [1.25, 1.15, 2.6], 'b', 0.6), S.ellipsoid([0, 1.7, 3.0], [1.05, 0.95, 1.3], 'b', 0.5), S.ellipsoid([0, 2.6, 0.2], [0.9, 0.55, 1.6], 'b', 0.4),
             S.cone([0, 2.3, -1.2], [0, 2.75, -7.6], 0.62, 0.22, 'b', 0.5), S.ellipsoid([0, 3.3, -7.5], [0.12, 1.0, 0.55], 'b', 0.15, [0.35, 0, 0])];
  const fus = mesh(S.build(P, ['b'], { cell: 0.06, pad: 0.4 }), body);
  // blue Helix stripe band + windshield + side window + door line
  const ws = mesh(new THREE.SphereGeometry(1.0, 28, 18, -Math.PI * 0.62, Math.PI * 1.24, Math.PI * 0.16, Math.PI * 0.4), glass); ws.position.set(0, 1.9, 2.55); ws.scale.set(1.16, 1.02, 1.75);
  const band = mesh(new THREE.SphereGeometry(1.0, 28, 8, -Math.PI * 0.5, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.07), blue); band.position.set(0, 2.0, 1.0); band.scale.set(1.3, 1.2, 2.75);
  // mast + rotor
  mesh(new THREE.CylinderGeometry(0.18, 0.25, 0.6, 12), dark).position.set(0, 3.35, 0.4);
  const rotor = new THREE.Group(); rotor.position.set(0, 3.7, 0.4); root.add(rotor); mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 12), dark, rotor);
  for (let i = 0; i < 4; i++) { const b = mesh(new THREE.BoxGeometry(0.42, 0.06, 5.6), dark, rotor); b.position.set(0, 0, 0); b.geometry.translate(0, 0, 2.9); b.rotation.y = i * Math.PI / 2; }
  const blur = mesh(new THREE.CircleGeometry(8.5, 48), K.flat('#cfd6e0', { ink: false }), rotor); blur.rotation.x = -Math.PI / 2; blur.position.y = 0.05; blur.material.uniforms.uAlpha.value = 0.0; blur.visible = false;
  const trot = new THREE.Group(); trot.position.set(0.25, 3.3, -7.6); root.add(trot); for (let i = 0; i < 2; i++) { const b = mesh(new THREE.BoxGeometry(0.04, 1.6, 0.18), dark, trot); b.rotation.x = i * Math.PI / 2; }
  // skids (two tubes + cross bows); returned so a hand can grip / bend them
  const skids = [];
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 20; i++) { const z = -2.2 + 5.6 * i / 20; pts.push(new THREE.Vector3(s * 1.35, z > 2.9 ? (z - 2.9) * 0.6 : 0, z)); }
    const curve = new THREE.CatmullRomCurve3(pts); const tube = mesh(new THREE.TubeGeometry(curve, 60, 0.055, 10, false), skidM); skids.push({ tube, curve, s, base: pts.map(p => p.clone()) });
    for (const z of [-1.0, 1.8]) { const a = new THREE.Vector3(s * 1.35, 0, z), b = new THREE.Vector3(s * 0.75, 1.15, z), d = b.clone().sub(a);
      const st = mesh(new THREE.CylinderGeometry(0.075, 0.075, d.length(), 8), skidM); st.position.copy(a).add(b).multiplyScalar(0.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } }
  mesh(new THREE.SphereGeometry(0.12, 8, 6), lampM).position.set(0, 0.95, 0.6);
  // logo on the boom: white helix rings
  for (const s of [-1, 1]) { const ring = mesh(new THREE.TorusGeometry(0.32, 0.05, 6, 24), K.flat('#ffffff', { ink: false })); ring.position.set(s * 0.52, 2.45, -3.2); ring.rotation.y = Math.PI / 2; }
  /** bend skid k around z0 by amount a (crush toward the cabin) */
  const bend = (k, z0, a) => { const sk = skids[k]; const pts = sk.base.map(p => { const d = Math.abs(p.z - z0), w = Math.exp(-d * d / 0.35); return new THREE.Vector3(p.x - sk.s * 0.25 * a * w, p.y + 0.55 * a * w, p.z); });
    sk.tube.geometry.dispose(); sk.tube.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.055, 10, false); };
  return { root, rotor, trot, skids, bend, blur, spin(t, rate = 1) { rotor.rotation.y = t * 28 * rate; trot.rotation.x = t * 90 * rate; } };
}
