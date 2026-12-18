// Possiblo engine3 kit: toon materials (colour + G-buffer in one pass), batched geometry, shape helpers.  Y-up, metres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE };

export const hex = h => new THREE.Color(h);      // three converts '#hex' (sRGB) to linear working space itself; output converted once in engine
// global lighting/fog state, shared by reference into every material
export const G = {
  uSunL: { value: new THREE.Vector3(0.4, 0.8, 0.3).normalize() }, uSunI: { value: 1.0 }, uAmb: { value: 0.0 },
  uFogCol: { value: hex('#c8cad6') }, uFogStart: { value: 30 }, uFogEnd: { value: 300 }, uFogMax: { value: 0.8 }, uFogH: { value: 1e9 },
  uPL: { value: Array.from({ length: 8 }, () => new THREE.Vector3()) }, uPLc: { value: Array.from({ length: 8 }, () => new THREE.Color(0, 0, 0)) },
  uPLr: { value: new Array(8).fill(1) }, uNPL: { value: 0 }, uTime: { value: 0 },
  uLkSoft: { value: 0.0 }, uLkRim: { value: 0.0 }, uLkRimCol: { value: hex('#fff1d6') }, uLkRimW: { value: 3.0 },   // soft terminator width, rim light amount/colour/tightness (LOOK presets set these)
};

const VERT = /* glsl */`
uniform float uTime;
#include <skinning_pars_vertex>
out vec3 vWPos; out vec3 vWNrm; out vec3 vVNrm; out float vVDepth; out vec2 vUv;
//DECL
void main(){
  vec4 p = vec4(position, 1.0); vec3 n = normal; vUv = uv;
  #ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  #ifdef USE_SKINNING
  { mat4 bX = getBoneMatrix(skinIndex.x), bY = getBoneMatrix(skinIndex.y), bZ = getBoneMatrix(skinIndex.z), bW = getBoneMatrix(skinIndex.w);
    vec4 sp = bindMatrix * p; p = bindMatrixInverse * (bX * sp * skinWeight.x + bY * sp * skinWeight.y + bZ * sp * skinWeight.z + bW * sp * skinWeight.w);
    mat4 sm = bindMatrixInverse * (bX * skinWeight.x + bY * skinWeight.y + bZ * skinWeight.z + bW * skinWeight.w) * bindMatrix; n = normalize((sm * vec4(n, 0.0)).xyz); }
  #endif
  vec4 wp = modelMatrix * p; vec3 wn = normalize(mat3(modelMatrix) * n);
  //DISPLACE
  vWPos = wp.xyz; vWNrm = wn;
  vec4 vp = viewMatrix * wp; vVDepth = -vp.z; vVNrm = normalize(mat3(viewMatrix) * wn);
  gl_Position = projectionMatrix * vp;
}`;
const FRAG = /* glsl */`
precision highp float;
layout(location = 0) out vec4 pc_fragColor; layout(location = 1) out vec4 gInfo;
in vec3 vWPos; in vec3 vWNrm; in vec3 vVNrm; in float vVDepth; in vec2 vUv;
uniform vec3 uLit, uShd, uMid; uniform float uEdge, uHasMid, uId, uEmit, uFogOn, uAlpha; uniform vec3 uEmitCol;
uniform vec3 uSunL; uniform float uSunI, uAmb, uTime; uniform float uLkSoft, uLkRim, uLkRimW; uniform vec3 uLkRimCol;
uniform vec3 uFogCol; uniform float uFogStart, uFogEnd, uFogMax, uFogH;
uniform vec3 uPL[8]; uniform vec3 uPLc[8]; uniform float uPLr[8]; uniform int uNPL;
//DECL
void main(){
  vec3 N = normalize(vWNrm); if (!gl_FrontFacing) N = -N;
  vec3 lit = uLit, shd = uShd, mid = uMid;
  //SURFACE
  float lum = max(dot(N, uSunL), 0.0) * uSunI + uAmb;
  vec3 col = lum > uEdge ? lit : ((uHasMid > 0.5 && lum > uEdge * 0.5) ? mid : shd);
  if (uLkSoft > 0.0) { vec3 lo = uHasMid > 0.5 ? mix(shd, mid, smoothstep(uEdge * 0.5 - uLkSoft, uEdge * 0.5 + uLkSoft, lum)) : shd;
    col = mix(lo, lit, smoothstep(uEdge - uLkSoft, uEdge + uLkSoft, lum)); }
  for (int i = 0; i < 8; i++) { if (i >= uNPL) break;
    vec3 Ld = uPL[i] - vWPos; float dist = length(Ld); float a = max(dot(N, Ld / dist), 0.0) * clamp(1.0 - dist / uPLr[i], 0.0, 1.0);
    vec3 tint = mix(vec3(1.0), uPLc[i], 0.4);
    if (uLkSoft > 0.0) { float s = uLkSoft * 4.0; col = max(col, mix(col, mix(shd, lit, 0.45) * tint, smoothstep(0.1 - s, 0.1 + s, a))); col = max(col, mix(col, lit * tint, smoothstep(0.32 - s, 0.32 + s, a))); }
    else if (a > 0.32) col = max(col, lit * tint); else if (a > 0.1) col = max(col, mix(shd, lit, 0.45) * tint); }
  if (uLkRim > 0.0) { float fr = pow(1.0 - clamp(abs(normalize(vVNrm).z), 0.0, 1.0), uLkRimW); fr *= 1.0 - smoothstep(0.45, 0.8, abs(N.y)); col += uLkRimCol * fr * uLkRim * (1.0 - uEmit); }   // silhouettes only: not on floors, water, ceilings
  col = mix(col, uEmitCol, uEmit);
  //POST
  if (uFogOn > 0.5) { float f = clamp((vVDepth - uFogStart) / (uFogEnd - uFogStart), 0.0, 1.0) * uFogMax; f *= clamp(1.0 - vWPos.y / uFogH, 0.0, 1.0); col = mix(col, uFogCol, f); }
  pc_fragColor = vec4(col, uAlpha);
  gInfo = vec4(normalize(vVNrm).xy, log(max(vVDepth, 1e-3)), uId);
}`;

let NEXT_ID = 1;
/** toon material. lit/shadow/mid: '#hex'. opts: {edge, emit, emitCol, fog, ink(false = no lines), decl, surface, displace, post, uniforms, side} */
export function toon(lit, shadow, opts = {}) {
  const U = Object.assign({
    uLit: { value: hex(lit) }, uShd: { value: hex(shadow) }, uMid: { value: hex(opts.mid || lit) }, uHasMid: { value: opts.mid ? 1 : 0 },
    uEdge: { value: opts.edge ?? 0.45 }, uEmit: { value: opts.emit ?? 0 }, uEmitCol: { value: hex(opts.emitCol || lit) },
    uFogOn: { value: opts.fog === false ? 0 : 1 }, uAlpha: { value: 1 }, uId: { value: 0 },
  }, G, opts.uniforms || {});
  let v = VERT.replace('//DECL', opts.decl || '').replace('//DISPLACE', opts.displace || '');
  let f = FRAG.replace('//DECL', opts.decl || '').replace('//SURFACE', opts.surface || '').replace('//POST', opts.post || '');
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: v, fragmentShader: f, side: opts.side ?? THREE.FrontSide });
  m.userData.ink = opts.ink !== false; return m;
}
export const flat = (col, opts = {}) => toon(col, col, Object.assign({ emit: 1, emitCol: col }, opts));

// ---------- batching: add(geometry, material, matrix) then flush() -> one mesh per material (fast + one line id per material group)
const BATCH = new Map();
export function add(geo, mat, m4) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m4) g.applyMatrix4(m4);
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!BATCH.has(mat)) BATCH.set(mat, []); BATCH.get(mat).push(g);
}
export function flush(root) {
  for (const [mat, gs] of BATCH) { const mesh = new THREE.Mesh(mergeGeometries(gs), mat); tagMesh(mesh); root.add(mesh); gs.forEach(g => g.dispose()); }
  BATCH.clear();
}
export function tagMesh(mesh) {
  const id = mesh.material.userData.ink === false ? -1 : NEXT_ID++; mesh.userData.id = id;
  mesh.onBeforeRender = (r, s, c, g, m) => { if (m.uniforms && m.uniforms.uId) { m.uniforms.uId.value = id; m.uniformsNeedUpdate = true; } };
  return mesh;
}
const M4 = (pos = [0, 0, 0], rot, scl) => { rot = rot || [0, 0, 0]; scl = scl || [1, 1, 1]; return new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...scl)); };
export { M4 };
const UB = new THREE.BoxGeometry(1, 1, 1);
export const box = (c, s, mat, rot) => add(UB, mat, M4(c, rot, s));
export const cyl = (c, r, h, mat, rot, seg = 24, r2) => add(new THREE.CylinderGeometry(r2 ?? r, r, h, seg), mat, M4(c, rot));
export const cone = (c, r, h, mat, rot, seg = 24) => add(new THREE.ConeGeometry(r, h, seg), mat, M4(c, rot));
export const sphere = (c, r, mat, scl = [1, 1, 1], seg = 20) => add(new THREE.SphereGeometry(r, seg, Math.max(8, seg >> 1)), mat, M4(c, [0, 0, 0], scl));
/** extrude a 2D outline (array of [x,y]) along +Z by depth, then place with pos/rot */
export function extrude(pts, depth, mat, pos, rot, bevel = 0) {
  const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  add(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 12 }), mat, M4(pos, rot));
}
/** thin bar between two points (lattice members, rails, cables) */
export function bar(a, b, r, mat, seg = 6) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  add(new THREE.CylinderGeometry(r, r, L, seg, 1), mat, new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
}
export const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
