// c2 planar projected shadows: real silhouettes of posed (skinned) 3D people cast onto a wall plane from a point light.
// The engine has no shadow maps, so each mesh gets a twin with a flat material whose vertex shader projects the
// skinned world position from the light onto the plane. The twin is a child of the original, so it follows every pose.
// hideCaster: move the caster's own meshes to layer 1 (the camera does not draw them) so only the shadow shows.
import * as K from '/core/kit.js'; const { THREE } = K;
export function castShadow(root, { light = [0, 2, 2], n = [0, 0, 1], d = 0, col = '#2a2232', hideCaster = false, hole = null } = {}) {
  // hole: [x0, x1, y0, y1], a gap in the wall (door) where no shadow is drawn
  const U = { uSL: { value: new THREE.Vector3(...light) }, uSN: { value: new THREE.Vector3(...n).normalize() }, uSD: { value: d }, uHole: { value: new THREE.Vector4(...(hole || [0, -1, 0, -1])) } };
  const mat = K.flat(col, { ink: false, fog: false, uniforms: U, decl: 'uniform vec3 uSL; uniform vec3 uSN; uniform float uSD; uniform vec4 uHole;',
    post: 'if (vWPos.x > uHole.x && vWPos.x < uHole.y && vWPos.y > uHole.z && vWPos.y < uHole.w) discard;',
    // the plane: dot(uSN, x) = uSD. Points on the far side of the light collapse onto the light (never seen).
    displace: `{ vec3 dl = wp.xyz - uSL; float den = dot(uSN, dl); float s = den < -1e-4 ? (uSD - dot(uSN, uSL)) / den : 0.0; wp.xyz = uSL + dl * max(s, 0.0); wn = uSN; }` });
  const twins = [], casters = []; root.traverse(o => { if (o.isMesh && !o.userData.shadowTwin) casters.push(o); });
  for (const o of casters) {
    let t; if (o.isSkinnedMesh) { t = new THREE.SkinnedMesh(o.geometry, mat); t.bindMode = o.bindMode; t.bind(o.skeleton, o.bindMatrix); }
    else t = new THREE.Mesh(o.geometry, mat);
    t.userData.shadowTwin = true; t.frustumCulled = false; K.tagMesh(t); o.add(t); twins.push(t);
    if (hideCaster) o.layers.set(1);
  }
  return { mat, twins, set(light, n2, d2) { if (light) U.uSL.value.set(...light); if (n2) U.uSN.value.set(...n2).normalize(); if (d2 !== undefined) U.uSD.value = d2; },
    show(v) { twins.forEach(t => t.visible = v); } };
}
