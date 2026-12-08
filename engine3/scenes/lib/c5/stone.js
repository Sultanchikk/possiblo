// c5 asset: the black stone from the bottom of the trench (s45-s54). Fist-sized, glassy black, a few facets catching the light.
import * as K from '/core/kit.js'; const { THREE } = K;
export function stone(scene) {
  const g = new THREE.DodecahedronGeometry(0.055, 1); const p = g.attributes.position, r = K.rnd(53);
  for (let i = 0; i < p.count; i++) { const f = 0.85 + 0.3 * Math.abs(Math.sin(p.getX(i) * 61 + p.getY(i) * 37 + p.getZ(i) * 23)); p.setXYZ(i, p.getX(i) * f * 1.15, p.getY(i) * f * 0.8, p.getZ(i) * f); }
  g.computeVertexNormals();
  const m = K.tagMesh(new THREE.Mesh(g, K.toon('#2a2a30', '#030304', { mid: '#0e0e12', post: `{ vec3 V = normalize(cameraPosition - vWPos); vec3 H = normalize(uSunL + V); if (pow(max(dot(N, H), 0.0), 40.0) > 0.5) col = mix(col, vec3(0.75, 0.8, 0.9), 0.6); }` })));
  scene.add(m); return m;
}
/** put the stone in Kirito's right palm (hand bone 'handR'); returns a function that re-places it each frame */
export function inHand(k, s) { const off = new THREE.Vector3(0.0, -0.075, 0.035); return () => { k.root.updateMatrixWorld(true); s.position.copy(off).applyMatrix4(k.J.handR.matrixWorld); }; }
