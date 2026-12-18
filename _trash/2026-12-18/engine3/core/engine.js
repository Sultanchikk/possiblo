// Possiblo engine3 core: render pipeline.
// pass 1: sky + scene into an MRT at SS x resolution  (colour, info = view normal xy, log depth, object id)
// pass 2: ink lines from the info buffer (id change, depth crease, normal crease), distance-tinted
// pass 3: downsample to the output canvas (anti-aliasing), sRGB out.  -> PNG data URL
import * as THREE from 'three';
import { G, hex } from './kit.js';
export { THREE };

let gBlurQ, rtFT2, fluidDS, fluidTS, rtFD, rtFD2, rtFT, fBlurQ, FLUID_ON = false, haloScene, haloMat, R, W, H, SS, rt, rtInk, rtB1, rtB2, brightQ, blurQ, scene, camera, sky, skyScene, inkQuad, downQuad, orthoCam, shot;
export const INK = { col: hex('#2a2236'), far: hex('#7a6a76'), near: 15, farD: 500, width: 1.5, depthT: 0.03, normT: 0.72, on: true };
/** LOOK: the finishing pass (grade, depth of field, haze, vignette, grain). Scenes call applyLook('night') etc. or set fields directly.
 *  dof: focus distance in metres (0 = off), dofRange: in-focus depth band as a ratio, dofAmt: max blur radius in px (1080p). */
export const LOOK = { on: false, vig: 0.22, grain: 0.035, sat: 1.0, contrast: 1.0, lift: hex('#000000'), gain: hex('#ffffff'), shdTint: hex('#808080'), hiTint: hex('#808080'), split: 0.0,
  haze: 0.0, hazeCol: hex('#b9b3d6'), hazeNear: 20, hazeFar: 200, dof: 0, dofRange: 0.25, dofAmt: 6, focusUV: null, bloomWide: 0.0, bars: 0.0, ca: 0.0 };   // bars: letterbox height (fraction, each side); ca: chromatic aberration px at the frame edge   // focusUV [x,y] (0..1, y up): autofocus on whatever is at that screen point
export const LOOKS = {
  night:  { sat: 1.08, contrast: 1.04, lift: '#0c0a1e', gain: '#fff8f0', shdTint: '#5a5cff', hiTint: '#ffb070', split: 0.16, haze: 0.15, hazeCol: '#3b3f78', vig: 0.32, soft: 0.018, rim: 0.35, rimCol: '#9fb4ff', bloomWide: 0.35 },
  storm:  { sat: 1.05, contrast: 1.06, lift: '#0d1024', gain: '#f4f6ff', shdTint: '#4c66ff', hiTint: '#ffcf8a', split: 0.14, haze: 0.18, hazeCol: '#4a5577', vig: 0.34, soft: 0.018, rim: 0.3, rimCol: '#cfe0ff', bloomWide: 0.3 },
  deep:   { sat: 1.05, contrast: 1.02, lift: '#03121c', gain: '#e8fbff', shdTint: '#2a70ff', hiTint: '#7fffe0', split: 0.18, haze: 0.3, hazeCol: '#0d3a55', vig: 0.4, soft: 0.018, rim: 0.4, rimCol: '#7fe6ff', bloomWide: 0.45 },
  warm:   { sat: 1.06, contrast: 1.0, lift: '#1a0f18', gain: '#fff3e6', shdTint: '#9a6cff', hiTint: '#ffc07a', split: 0.14, haze: 0.15, hazeCol: '#d8b4c8', vig: 0.22, soft: 0.018, rim: 0.25, rimCol: '#ffe3c0', bloomWide: 0.3 },
  day:    { sat: 1.04, contrast: 1.0, lift: '#14121c', gain: '#ffffff', shdTint: '#7a7cff', hiTint: '#ffd8a0', split: 0.1, haze: 0.2, hazeCol: '#cfd6ee', vig: 0.18, soft: 0.018, rim: 0.2, rimCol: '#ffffff', bloomWide: 0.2 },
  cave:   { sat: 1.1, contrast: 1.05, lift: '#120c1e', gain: '#fff6ec', shdTint: '#4a5cff', hiTint: '#ffb060', split: 0.14, haze: 0.12, hazeCol: '#2a2550', hazeNear: 4, hazeFar: 20, vig: 0.3, soft: 0.018, rim: 0.45, rimCol: '#7fe6ff', bloomWide: 0.4 },
  past:   { sat: 0.25, contrast: 1.05, lift: '#2a1d10', gain: '#fff0d0', shdTint: '#6b4a2a', hiTint: '#ffe0a8', split: 0.3, haze: 0.2, hazeCol: '#c8a878', vig: 0.42, grain: 0.07, soft: 0.018, rim: 0.2, rimCol: '#ffe7b8', bloomWide: 0.35 },
};
export function applyLook(name, over = {}) {
  const p = Object.assign({}, LOOKS[name] || {}, over); LOOK.on = true;
  for (const [k, v] of Object.entries(p)) {
    if (k === 'soft') G.uLkSoft.value = v; else if (k === 'rim') G.uLkRim.value = v; else if (k === 'rimCol') G.uLkRimCol.value = hex(v); else if (k === 'rimW') G.uLkRimW.value = v;
    else LOOK[k] = typeof v === 'string' ? hex(v) : v;
  }
}
export const GLOW = { on: true, thresh: 0.62, amount: 0.9, radius: 1.0, tint: hex('#ffe2b0') };
// light halos: soft additive discs drawn after the ink pass, hidden when something is in front (depth test against the G-buffer)
export function addHalos(points, opts = {}) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { tInfo: { value: null }, uSize: { value: opts.size ?? 3.0 }, uMinPx: { value: opts.minPx ?? 6 }, uMaxPx: { value: opts.maxPx ?? 220 }, uCol: { value: hex(opts.col || '#ffd9a0') }, uI: { value: opts.intensity ?? 1.0 }, uRes: { value: new THREE.Vector2() } },
    vertexShader: `uniform sampler2D tInfo; uniform float uSize, uMinPx, uMaxPx; uniform vec2 uRes; out float vVis;
      void main(){ vec4 vp = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vp; float d = -vp.z;
        vec2 uv = gl_Position.xy / gl_Position.w * 0.5 + 0.5; float sd = texture(tInfo, uv).z; vVis = (log(d) <= sd + 0.03 || sd > 11.0) ? 1.0 : 0.0;
        if (gl_Position.w < 0.0) vVis = 0.0;
        gl_PointSize = clamp(uSize * projectionMatrix[1][1] * uRes.y * 0.5 / d, uMinPx, uMaxPx); }`,
    fragmentShader: `precision highp float; layout(location = 0) out vec4 pc_fragColor; in float vVis; uniform vec3 uCol; uniform float uI;
      void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float r = dot(p, p); float a = exp(-r * 5.0) * 0.55 + exp(-r * 40.0) * 1.2; pc_fragColor = vec4(uCol * a * uI * vVis, 1.0); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; haloScene.add(pts); return pts;
}
// particles (spray, droplets, bubbles, sparks): crisp cel discs drawn after the ink pass, occluded by the G-buffer.
// returns {pos, size, alpha, count, commit()}; sizes in metres. opts: {col, col2 (rim), additive, soft}
export function addParticles(n, opts = {}) {
  const pos = new Float32Array(n * 3), size = new Float32Array(n), alpha = new Float32Array(n), vel = new Float32Array(n * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1)); g.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1)); g.setAttribute('aVel', new THREE.BufferAttribute(vel, 3));
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { tInfo: { value: null }, uRes: { value: new THREE.Vector2() }, uCol: { value: hex(opts.col || '#d8e4f2') }, uCol2: { value: hex(opts.col2 || opts.col || '#8fa3bf') }, uSoft: { value: opts.soft ?? 0.0 }, uRing: { value: opts.ring ? 1 : 0 }, uStretch: { value: opts.stretch ?? 0 } },
    vertexShader: `uniform sampler2D tInfo; uniform vec2 uRes; uniform float uStretch; in float aSize; in float aAlpha; in vec3 aVel; out float vA; out vec2 vDir; out float vW;
      void main(){ vec4 vp = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vp; float d = -vp.z;
        vec2 uv = gl_Position.xy / gl_Position.w * 0.5 + 0.5; float sd = texture(tInfo, uv).z; vA = (log(max(d, 1e-3)) <= sd + 0.01 || sd > 11.0) ? aAlpha : 0.0;
        if (gl_Position.w < 0.0) vA = 0.0;
        float w = aSize * projectionMatrix[1][1] * uRes.y * 0.5 / d;
        vec4 q = projectionMatrix * (modelViewMatrix * vec4(position - aVel * uStretch, 1.0)); vec2 sdir = (q.xy / q.w - gl_Position.xy / gl_Position.w) * uRes * 0.5;
        float len = length(sdir); vDir = len > 0.5 ? sdir / len : vec2(0.0, 1.0);
        float S = clamp(max(w, len * 2.0 + w), 0.0, 400.0); vW = w / S; vDir *= min(len * 2.0, S - w) / S;
        gl_PointSize = S; if (w < 1.5) vA *= w / 1.5; }`,
    fragmentShader: `precision highp float; layout(location = 0) out vec4 pc_fragColor; in float vA; in vec2 vDir; in float vW; uniform vec3 uCol, uCol2; uniform float uSoft, uRing, uStretch;
      void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y; float r = length(p);
        if (uStretch > 0.0) { vec2 b = vDir; float h = clamp(dot(p, b) / max(dot(b, b), 1e-5), 0.0, 1.0); r = length(p - b * h) / max(vW, 0.02) * (1.0 + h * 0.8); } float a = 1.0 - smoothstep(1.0 - 0.15 - uSoft, 1.0, r);
        vec3 c = mix(uCol, uCol2, smoothstep(0.55, 0.8, r) + (p.x + p.y) * 0.15);
        if (uRing > 0.5) { a *= smoothstep(0.55, 0.75, r); c = uCol; }
        if (a * vA < 0.01) discard; pc_fragColor = vec4(c, a * vA); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; haloScene.add(pts);
  return { pos, size, alpha, vel, count: n, commit() { g.attributes.aVel.needsUpdate = true; g.attributes.position.needsUpdate = true; g.attributes.aSize.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true; } };
}
export function addBeams(list, opts = {}) {   // list: [{from:[x,y,z], to:[x,y,z], r0, r1}] soft additive volumes (light shafts, floodlight cones)
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uCol: { value: hex(opts.col || '#ffe2b0') }, uI: { value: opts.intensity ?? 0.25 }, tInfo: { value: null }, uRes: { value: new THREE.Vector2() } },
    vertexShader: `out float vT; out float vEdge; out float vD; void main(){ vT = uv.y; vec4 vp = modelViewMatrix * vec4(position, 1.0); vD = -vp.z; vec3 n = normalize(normalMatrix * normal); vEdge = abs(dot(n, normalize(-vp.xyz))); gl_Position = projectionMatrix * vp; }`,
    fragmentShader: `precision highp float; layout(location = 0) out vec4 pc_fragColor; in float vT; in float vEdge; in float vD; uniform vec3 uCol; uniform float uI; uniform sampler2D tInfo; uniform vec2 uRes;
      void main(){ float sd = texture(tInfo, gl_FragCoord.xy / uRes).z; if (log(vD) > sd + 0.02 && sd < 11.0) discard; float a = pow(vEdge, 4.0) * pow(vT, 1.6) * uI; pc_fragColor = vec4(uCol * a, 1.0); }` });
  const grp = new THREE.Group();
  for (const b of list) { const A = new THREE.Vector3(...b.from), B = new THREE.Vector3(...b.to), L = A.distanceTo(B);
    const geo = new THREE.CylinderGeometry(b.r0 ?? 0.3, b.r1 ?? 3, L, 24, 1, true); const m = new THREE.Mesh(geo, mat);
    m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), A.clone().sub(B).normalize()); m.frustumCulled = false; grp.add(m); }
  haloScene.add(grp); return { grp, mat };
}
// screen-space fluid: particles become one smooth liquid surface (sphere depth -> bilateral blur -> normals), shaded toon in the ink pass.
export const FLUID = { col: hex('#cfe0ef'), shd: hex('#6f8fb0'), deep: hex('#5f7fa0'), rim: hex('#eaf4ff'), spec: hex('#ffffff'), warm: hex('#ffd59a'), absorb: 6.0, blur: 7 };
export function addFluid(n) {
  const pos = new Float32Array(n * 3), size = new Float32Array(n);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  const V = `uniform vec2 uRes; uniform sampler2D tInfo; in float aSize; out float vR; out float vD; out float vPx;
    void main(){ vec4 vp = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vp; vD = -vp.z; vR = aSize;
      vPx = aSize * projectionMatrix[1][1] * uRes.y / vD; gl_PointSize = aSize > 0.0 ? clamp(vPx, 1.0, 300.0) : 0.0; if (vD < 0.05) gl_PointSize = 0.0; }`;
  const F = (thick) => `precision highp float; layout(location = 0) out vec4 o; in float vR; in float vD; uniform sampler2D tInfo; uniform vec2 uRes;
    void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float r2 = dot(p, p); if (r2 > 1.0) discard; float z = sqrt(1.0 - r2);
      float d = vD - z * vR; float sd = texture(tInfo, gl_FragCoord.xy / uRes).z; if (log(d) > sd + 0.005 && sd < 11.0) discard;
      o = ${thick ? 'vec4(2.0 * z * vR, 0.0, 0.0, 1.0)' : 'vec4(d, 0.0, 0.0, 1.0)'}; }`;
  const U = () => ({ uRes: { value: new THREE.Vector2(W, H) }, tInfo: { value: null } });
  const md = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U(), vertexShader: V, fragmentShader: F(false), depthTest: false, depthWrite: false, transparent: true,
    blending: THREE.CustomBlending, blendEquation: THREE.MinEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  const mt = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U(), vertexShader: V, fragmentShader: F(true), depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending });
  const a = new THREE.Points(g, md), b = new THREE.Points(g, mt); a.frustumCulled = b.frustumCulled = false; fluidDS.add(a); fluidTS.add(b); FLUID_ON = true;
  return { pos, size, count: n, commit() { g.attributes.position.needsUpdate = true; g.attributes.aSize.needsUpdate = true; } };
}
export const RAIN = { on: false, angle: 0.35, density: 1.0, len: 0.35, speed: 3.0, col: hex('#aab8d0'), alpha: 0.35 };
export const SKY = {
  top: hex('#9aa8c2'), hor: hex('#dad4d8'), cloud: hex('#8794b1'), cloudShd: hex('#76839f'), cover: 0.5, soft: 0.12, scale: 0.6, speed: 0.0, horSharp: 0.28,
};

const FS_VERT = `out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
function quad(frag, uniforms) {
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; return q;
}
const NOISE = `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`;
export { NOISE };

function makeSky() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; layout(location = 1) out vec4 gInfo;
  uniform mat4 uInvPV; uniform vec3 uCam, uTop, uHor, uCloud, uCloudShd; uniform float uCover, uSoft, uScale, uTime, uSpeed, uHorSharp, uGlowA, uGlowW, uUnder; uniform vec3 uDeep; uniform vec3 uGlowDir, uGlowCol;
  ${NOISE}
  void main(){
    vec4 p = uInvPV * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 d = normalize(p.xyz / p.w - uCam);
    float h = clamp(d.y, 0.0, 1.0); vec3 col = mix(uHor, uTop, smoothstep(0.0, uHorSharp, h));
    vec2 q = d.xz / max(d.y, 0.03) * uScale + vec2(uTime * uSpeed, 0.0);
    float n = fbm(q * vec2(1.0, 2.4)); float c = smoothstep(uCover, uCover + uSoft, n); float c2 = smoothstep(uCover + uSoft, uCover + uSoft * 2.5, n);
    float fade = smoothstep(0.015, 0.18, d.y);
    col = mix(col, mix(uCloud, uCloudShd, c2), c * fade * 0.9);
    if (uUnder > 0.5) {   // under water: deep below, lighter toward the surface, soft light shafts from above
      col = mix(uDeep, uTop, smoothstep(-0.6, 0.9, d.y));
      vec2 sq = d.xz / max(abs(d.y), 0.2); float sh = smoothstep(0.55, 0.8, fbm(vec2(sq.x * 3.0 + uTime * 0.1, sq.y * 0.4))) * smoothstep(-0.2, 0.6, d.y);
      col += uHor * sh * 0.35; pc_fragColor = vec4(col, 1.0); gInfo = vec4(0.0, 0.0, 11.5, 0.0); return; }
    float gl = pow(max(dot(d, normalize(uGlowDir)), 0.0), uGlowW) * uGlowA; col += uGlowCol * gl * (1.0 - 0.5 * c);
    pc_fragColor = vec4(col, 1.0); gInfo = vec4(0.0, 0.0, 11.5, 0.0);
  }`, { uInvPV: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uTop: { value: SKY.top }, uHor: { value: SKY.hor }, uCloud: { value: SKY.cloud },
        uCloudShd: { value: SKY.cloudShd }, uCover: { value: 0.5 }, uSoft: { value: 0.12 }, uScale: { value: 0.6 }, uTime: { value: 0 }, uSpeed: { value: 0 }, uHorSharp: { value: 0.28 }, uGlowA: { value: 0 }, uGlowW: { value: 60 }, uUnder: { value: 0 }, uDeep: { value: new THREE.Color() }, uGlowDir: { value: new THREE.Vector3(0, 0, -1) }, uGlowCol: { value: new THREE.Color() } });
}

function makeInk() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor;
  uniform sampler2D tCol, tInfo, tFD, tFT; uniform vec2 uPx; uniform float uW, uDT, uNT, uNear, uFar, uOn, uDbg; uniform vec3 uInk, uInkFar;
  uniform float uFluid, uFAbs, uFTh; uniform vec2 uTanH; uniform vec3 uSunV, uFCol, uFShd, uFDeep, uFRim, uFSpec, uFWarm;
  vec3 vpos(vec2 uv, float d){ return vec3((uv * 2.0 - 1.0) * uTanH, -1.0) * d; }
  uniform float uRain, uRainAng, uRainLen, uRainSpeed, uRainA, uTime, uAspect; uniform vec3 uRainCol;
  float hh(float x){ return fract(sin(x * 127.1) * 43758.5453); }
  float rainLayer(vec2 uv, float scale, float t, float seed, float len){
    float ca = cos(uRainAng), sa = sin(uRainAng); vec2 p = vec2(uv.x * uAspect, uv.y); p = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y) * scale;
    float cx = floor(p.x); float r = hh(cx + seed); float x = fract(p.x) - (0.15 + 0.7 * r);
    float w = 1.0 - smoothstep(0.0, 0.035 * scale / 60.0 + 0.02, abs(x));
    float y = fract(p.y * 0.08 + r * 7.31 + t * (0.8 + 0.4 * hh(cx * 3.7 + seed)) );
    float s = smoothstep(0.0, 0.02, y) * (1.0 - smoothstep(len - 0.03, len, y));
    return w * s * step(0.35, hh(cx * 1.9 + seed + floor(p.y * 0.08 + r * 7.31 + t)));
  }
  vec3 nrm(vec4 s){ return vec3(s.xy, sqrt(max(0.0, 1.0 - dot(s.xy, s.xy)))); }
  void main(){
    vec3 col = texture(tCol, vUv).rgb; vec4 c = texture(tInfo, vUv);
    float e = 0.0;
    if (uOn > 0.5 && c.w >= 0.0) {
      vec2 dirs[4] = vec2[](vec2(1, 0), vec2(0, 1), vec2(0.7071, 0.7071), vec2(0.7071, -0.7071));
      vec3 nc = nrm(c);
      for (int i = 0; i < 4; i++) {
        vec2 o = dirs[i] * uPx * uW; vec4 a = texture(tInfo, vUv + o), b = texture(tInfo, vUv - o);
        // object boundary: draw on the nearer object only (single clean line)
        if ((abs(a.w - c.w) > 0.5 && c.z <= a.z + 0.002) || (abs(b.w - c.w) > 0.5 && c.z <= b.z + 0.002)) e = 1.0;
        if (a.w < 0.0 || b.w < 0.0) continue;
        // depth crease / step inside one object (second derivative of log depth)
        float dd = (a.z + b.z - 2.0 * c.z); if (abs(a.w - c.w) < 0.5 && abs(b.w - c.w) < 0.5 && abs(dd) > uDT && c.z <= min(a.z, b.z) + 0.02) e = 1.0;
        // normal crease
        if (abs(a.w - c.w) < 0.5 && dot(nc, nrm(a)) < uNT && c.z <= a.z + 0.002) e = 1.0;
        if (abs(b.w - c.w) < 0.5 && dot(nc, nrm(b)) < uNT && c.z <= b.z + 0.002) e = 1.0;
      }
    }
    float far = smoothstep(log(uNear), log(uFar), c.z);
    pc_fragColor = vec4(mix(col, mix(uInk, uInkFar, far), e), 1.0);
    if (uFluid > 0.5) {
      vec2 fp = 1.0 / vec2(textureSize(tFD, 0)); float fd = texture(tFD, vUv).r;
      if (fd < 1e4) {
        float dl = texture(tFD, vUv - vec2(fp.x, 0)).r, dr = texture(tFD, vUv + vec2(fp.x, 0)).r, dd = texture(tFD, vUv - vec2(0, fp.y)).r, du = texture(tFD, vUv + vec2(0, fp.y)).r;
        vec3 P = vpos(vUv, fd);
        vec3 ex = abs(dr - fd) < abs(fd - dl) ? vpos(vUv + vec2(fp.x, 0), dr) - P : P - vpos(vUv - vec2(fp.x, 0), dl);
        vec3 ey = abs(du - fd) < abs(fd - dd) ? vpos(vUv + vec2(0, fp.y), du) - P : P - vpos(vUv - vec2(0, fp.y), dd);
        vec3 N = normalize(cross(ex, ey)); if (N.z < 0.0) N = -N;
        float th = texture(tFT, vUv).r; float a = 1.0 - exp(-th * uFAbs);
        float T = uFTh; float cov = smoothstep(T - 0.02, T + 0.02, th);
        float tmin = min(min(texture(tFT, vUv + vec2(fp.x, 0)).r, texture(tFT, vUv - vec2(fp.x, 0)).r), min(texture(tFT, vUv + vec2(0, fp.y)).r, texture(tFT, vUv - vec2(0, fp.y)).r));
        float ndl = dot(N, uSunV) * 0.5 + 0.5;
        vec3 base = mix(uFDeep, uFCol, smoothstep(T, T * 4.0, th));                 // thin = darker translucent water, thick = white churned water
        vec3 c = ndl > 0.5 ? base : mix(base, uFShd, 0.7);
        float fres = pow(1.0 - clamp(N.z, 0.0, 1.0), 2.0); if (fres > 0.35) c = mix(c, uFRim, 0.7);
        float wl = pow(max(dot(N, normalize(vec3(-0.3, 0.8, 0.5))), 0.0), 12.0); if (wl > 0.5 && fres > 0.2) c = mix(c, uFWarm, 0.6);
        float sp = pow(max(dot(N, normalize(uSunV + vec3(0, 0, 1))), 0.0), 60.0); if (sp > 0.6) c = uFSpec;
        vec3 refr = mix(texture(tCol, vUv + N.xy * 0.03).rgb, uFDeep, 0.35);
        vec3 fc = mix(refr, c, smoothstep(T, T * 2.5, th) * 0.85 + 0.15);
        float edge = (cov > 0.5 && tmin < T) ? 1.0 : 0.0;
        fc = mix(fc, uInk, edge * 0.85);
        pc_fragColor.rgb = mix(pc_fragColor.rgb, fc, cov);
      }
    }
    if (uRain > 0.5) {
      float rr = rainLayer(vUv, 45.0, uTime * uRainSpeed, 1.0, uRainLen) * 0.6 + rainLayer(vUv, 90.0, uTime * uRainSpeed * 1.3, 7.0, uRainLen * 0.8) * 0.45 + rainLayer(vUv, 170.0, uTime * uRainSpeed * 1.7, 13.0, uRainLen * 0.6) * 0.3;
      pc_fragColor.rgb = mix(pc_fragColor.rgb, uRainCol, clamp(rr, 0.0, 1.0) * uRainA);
    }
    if (uDbg > 0.5) pc_fragColor = vec4(fract(c.z), fract(c.w / 7.0), c.x * 0.5 + 0.5, 1.0);
  }`, { tCol: { value: null }, tInfo: { value: null }, uPx: { value: new THREE.Vector2() }, uW: { value: 1.5 }, uDT: { value: 0.03 }, uNT: { value: 0.72 },
        uNear: { value: 8 }, uFar: { value: 220 }, uOn: { value: 1 }, uDbg: { value: 0 }, uRain: { value: 0 }, tFD: { value: null }, tFT: { value: null }, uFluid: { value: 0 }, uFAbs: { value: 6 }, uFTh: { value: 0.25 }, uTanH: { value: new THREE.Vector2() }, uSunV: { value: new THREE.Vector3() }, uFCol: { value: new THREE.Color() }, uFShd: { value: new THREE.Color() }, uFDeep: { value: new THREE.Color() }, uFRim: { value: new THREE.Color() }, uFSpec: { value: new THREE.Color() }, uFWarm: { value: new THREE.Color() }, uRainAng: { value: 0.35 }, uRainLen: { value: 0.35 }, uRainSpeed: { value: 3 }, uRainA: { value: 0.35 }, uTime: { value: 0 }, uAspect: { value: 1.78 }, uRainCol: { value: new THREE.Color() }, uInk: { value: INK.col }, uInkFar: { value: INK.far } });
}
function makeBright() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; uniform sampler2D tSrc; uniform float uT;
  void main(){ vec3 c = texture(tSrc, vUv).rgb; float l = dot(c, vec3(0.3, 0.55, 0.15)); pc_fragColor = vec4(c * smoothstep(uT, uT + 0.25, l), 1.0); }`, { tSrc: { value: null }, uT: { value: 0.6 } });
}
function makeBlur() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; uniform sampler2D tSrc; uniform vec2 uDir;
  void main(){ vec3 s = vec3(0.0); float ws = 0.0; for (int i = -12; i <= 12; i++) { float w = exp(-float(i * i) / 50.0); s += w * texture(tSrc, vUv + uDir * float(i)).rgb; ws += w; } pc_fragColor = vec4(s / ws, 1.0); }`,
    { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } });
}
function makeFBlur() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; uniform sampler2D tSrc; uniform vec2 uDir; uniform float uR;
  void main(){ float c = texture(tSrc, vUv).r; if (c > 1e4) { pc_fragColor = vec4(c); return; }
    float s = 0.0, ws = 0.0; for (int i = -10; i <= 10; i++) { float d = texture(tSrc, vUv + uDir * float(i) * uR / 10.0).r; if (d > 1e4) continue;
      float w = exp(-float(i * i) / 40.0) * exp(-pow((d - c) / (0.04 * c + 0.05), 2.0)); s += d * w; ws += w; }
    pc_fragColor = vec4(s / ws); }`, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() }, uR: { value: 7 } });
}
function makeGBlur() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; uniform sampler2D tSrc; uniform vec2 uDir; uniform float uR;
  void main(){ float s = 0.0, ws = 0.0; for (int i = -12; i <= 12; i++) { float w = exp(-float(i * i) / 50.0); s += texture(tSrc, vUv + uDir * float(i) * uR / 12.0).r * w; ws += w; } pc_fragColor = vec4(s / ws); }`,
  { tSrc: { value: null }, uDir: { value: new THREE.Vector2() }, uR: { value: 8 } });
}
function makeDown() {
  return quad(`precision highp float; in vec2 vUv; layout(location = 0) out vec4 pc_fragColor; uniform sampler2D tSrc, tGlow, tInfo; uniform vec2 uPx; uniform float uGlow; uniform vec3 uTint;
  uniform vec2 uFUV; uniform float uAF, uBars, uCA; uniform float uLook, uVig, uGrain, uSat, uCon, uSplit, uHaze, uHazeN, uHazeF, uDof, uDofR, uDofA, uWide, uSeed, uAsp; uniform vec3 uLift, uGain, uShdT, uHiT, uHazeC;
  vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  vec3 tap(vec2 uv){ vec3 s = vec3(0.0);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { float w = (i == 0 ? 2.0 : 1.0) * (j == 0 ? 2.0 : 1.0); s += w * texture(tSrc, uv + vec2(i, j) * uPx * 0.75).rgb; } return s / 16.0; }
  float fz(){ if (uAF > 0.5) { float z = texture(tInfo, uFUV).z; return z == 0.0 ? 11.5 : z; } return log(max(uDof, 1e-3)); }
  float coc(float lz){ if (uDof <= 0.0) return 0.0; if (lz > 11.0) return uDofA; float d = abs(lz - fz()); return clamp((d - uDofR) * 3.0, 0.0, 1.0) * uDofA; }
  float hsh(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
  void main(){ vec3 s = tap(vUv); float lz = texture(tInfo, vUv).z; if (texture(tInfo, vUv).w == 0.0 && lz == 0.0) lz = 11.5;
    if (uLook > 0.5 && uDof > 0.0) { float r = coc(lz);
      if (r > 0.4) { vec3 acc = s; float ws = 1.0; vec2 px = uPx * 2.0;   // golden-angle gather; skip sharper foreground samples so edges stay clean
        for (int i = 1; i < 24; i++) { float fi = float(i); float rr = sqrt(fi / 24.0) * r; float a = fi * 2.39996;
          vec2 uv = vUv + vec2(cos(a), sin(a)) * rr * px / 2.0 * vec2(1.0, 1.0); float lz2 = texture(tInfo, uv).z; if (lz2 == 0.0) lz2 = 11.5;
          float r2 = coc(lz2); float w = lz2 < lz - 0.05 ? clamp(r2 / max(r, 1e-3), 0.0, 1.0) : 1.0; acc += tap(uv) * w; ws += w; }
        s = acc / ws; } }
    if (uLook > 0.5 && uCA > 0.0) { vec2 d = (vUv - 0.5) * length(vUv - 0.5) * 2.0 * uCA * uPx * 2.0; s.r = tap(vUv + d).r; s.b = tap(vUv - d).b; }
    vec3 g = texture(tGlow, vUv).rgb * uTint * uGlow; s = s + g - s * g * 0.5;
    if (uLook > 0.5) {
      if (uWide > 0.0) { vec3 b = textureLod(tGlow, vUv, 0.0).rgb; s += b * uTint * uWide * 0.5; }
      if (uHaze > 0.0) { float hz = smoothstep(log(uHazeN), log(uHazeF), lz) * uHaze; s = mix(s, uHazeC, hz); }
      float l = dot(s, vec3(0.2126, 0.7152, 0.0722));
      s = mix(vec3(l), s, uSat);
      s = (s - 0.18) * uCon + 0.18;
      s = s * (uGain - uLift) + uLift;
      vec3 tint = mix(uShdT, uHiT, smoothstep(0.02, 0.5, l)) * 2.0; s = mix(s, s * tint, uSplit);
      vec2 q = (vUv - 0.5) * vec2(uAsp, 1.0); s *= 1.0 - uVig * smoothstep(0.35, 1.05, length(q));
    }
    vec3 o = srgb(clamp(s, 0.0, 1.0));
    if (uLook > 0.5 && uBars > 0.0 && (vUv.y < uBars || vUv.y > 1.0 - uBars)) { pc_fragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
    if (uLook > 0.5 && uGrain > 0.0) { float n = hsh(gl_FragCoord.xy + uSeed * 17.3) + hsh(gl_FragCoord.xy * 1.37 - uSeed * 5.1) - 1.0; o += n * uGrain * (0.6 + 0.4 * (1.0 - dot(o, vec3(0.33)))); }
    pc_fragColor = vec4(clamp(o, 0.0, 1.0), 1.0); }`, { tSrc: { value: null }, tGlow: { value: null }, tInfo: { value: null }, uGlow: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uPx: { value: new THREE.Vector2() },
    uLook: { value: 0 }, uVig: { value: 0 }, uGrain: { value: 0 }, uSat: { value: 1 }, uCon: { value: 1 }, uSplit: { value: 0 }, uHaze: { value: 0 }, uHazeN: { value: 20 }, uHazeF: { value: 200 }, uDof: { value: 0 }, uDofR: { value: 0.25 }, uDofA: { value: 6 }, uWide: { value: 0 }, uFUV: { value: new THREE.Vector2(0.5, 0.5) }, uAF: { value: 0 }, uBars: { value: 0 }, uCA: { value: 0 }, uSeed: { value: 0 }, uAsp: { value: 1.78 },
    uLift: { value: new THREE.Color() }, uGain: { value: new THREE.Color(1, 1, 1) }, uShdT: { value: new THREE.Color(0.5, 0.5, 0.5) }, uHiT: { value: new THREE.Color(0.5, 0.5, 0.5) }, uHazeC: { value: new THREE.Color() } });
}

export async function load(name, w, h, ss) {
  W = w; H = h; SS = ss;
  R = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, H); R.outputColorSpace = THREE.LinearSRGBColorSpace;
  R.autoClear = false; document.body.appendChild(R.domElement);
  const ftype = R.extensions.has('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType;
  rt = new THREE.WebGLRenderTarget(W * SS, H * SS, { count: 2, type: ftype, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
  rtInk = new THREE.WebGLRenderTarget(W * SS, H * SS, { type: ftype, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  rtB1 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, { type: ftype, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); rtB2 = rtB1.clone(); brightQ = makeBright(); blurQ = makeBlur();
  haloScene = new THREE.Scene(); fluidDS = new THREE.Scene(); fluidTS = new THREE.Scene(); fBlurQ = makeFBlur(); gBlurQ = makeGBlur();
  const fo = { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false };
  rtFD = new THREE.WebGLRenderTarget(W, H, fo); rtFD2 = new THREE.WebGLRenderTarget(W, H, fo); rtFT = new THREE.WebGLRenderTarget(W, H, { ...fo, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); rtFT2 = new THREE.WebGLRenderTarget(W, H, { ...fo, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  sky = makeSky(); skyScene = new THREE.Scene(); skyScene.add(sky); inkQuad = makeInk(); downQuad = makeDown(); orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 5000);
  const mod = await import(`/scenes/${name}.js?v=${Date.now()}`);
  shot = await mod.build({ scene, camera, W, H, SS, INK, SKY, G, RAIN, GLOW, LOOK, applyLook, overlay: haloScene, addHalos, addParticles, addBeams, addFluid, FLUID });
  let tris = 0, meshes = 0; scene.traverse(o => { if (o.isMesh) { meshes++; tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.count || 1); } });
  return { meshes, tris: Math.round(tris), frames: shot.frames ?? 1, float: ftype === THREE.FloatType };
}

export function frame(f) {
  if (shot.update) shot.update(f);
  camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  const su = sky.material.uniforms; su.uInvPV.value.copy(camera.projectionMatrixInverse).premultiply(camera.matrixWorld); su.uCam.value.copy(camera.position);
  for (const k of ['top', 'hor', 'cloud', 'cloudShd']) su['u' + k[0].toUpperCase() + k.slice(1)].value = SKY[k];
  su.uCover.value = SKY.cover; su.uSoft.value = SKY.soft; su.uScale.value = SKY.scale; su.uSpeed.value = SKY.speed; su.uHorSharp.value = SKY.horSharp; su.uTime.value = G.uTime.value; su.uUnder.value = SKY.under ? 1 : 0; if (SKY.deep) su.uDeep.value = SKY.deep; su.uGlowA.value = SKY.glowA || 0; su.uGlowW.value = SKY.glowW || 60; if (SKY.glowPos) su.uGlowDir.value.copy(SKY.glowPos).sub(camera.position); if (SKY.glowCol) su.uGlowCol.value = SKY.glowCol;
  R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.clear(true, true, true);
  R.render(skyScene, orthoCam); R.render(scene, camera);
  const iu = inkQuad.material.uniforms; iu.tCol.value = rt.textures[0]; iu.tInfo.value = rt.textures[1]; iu.uPx.value.set(1 / (W * SS), 1 / (H * SS));
  iu.uW.value = INK.width * SS / 2; iu.uDT.value = INK.depthT; iu.uNT.value = INK.normT; iu.uNear.value = INK.near; iu.uFar.value = INK.farD; iu.uOn.value = INK.on ? 1 : 0; iu.uDbg.value = INK.debug ? 1 : 0; iu.uInk.value = INK.col; iu.uInkFar.value = INK.far;
  iu.uRain.value = RAIN.on ? 1 : 0; iu.uRainAng.value = RAIN.angle; iu.uRainLen.value = RAIN.len; iu.uRainSpeed.value = RAIN.speed; iu.uRainA.value = RAIN.alpha; iu.uRainCol.value = RAIN.col; iu.uTime.value = G.uTime.value; iu.uAspect.value = W / H;
  iu.uFluid.value = 0;
  if (FLUID_ON) {
    for (const sc of [fluidDS, fluidTS]) sc.traverse(o => { if (o.isPoints) { o.material.uniforms.tInfo.value = rt.textures[1]; o.material.uniforms.uRes.value.set(W, H); } });
    R.setRenderTarget(rtFD); R.setClearColor(new THREE.Color(1e5, 1e5, 1e5), 1); R.clear(true, false, false); R.render(fluidDS, camera);
    R.setRenderTarget(rtFT); R.setClearColor(0x000000, 1); R.clear(true, false, false); R.render(fluidTS, camera);
    for (let k = 0; k < 3; k++) { fBlurQ.material.uniforms.uR.value = FLUID.blur;
      fBlurQ.material.uniforms.tSrc.value = rtFD.texture; fBlurQ.material.uniforms.uDir.value.set(1 / W, 0); R.setRenderTarget(rtFD2); R.render(fBlurQ, orthoCam);
      fBlurQ.material.uniforms.tSrc.value = rtFD2.texture; fBlurQ.material.uniforms.uDir.value.set(0, 1 / H); R.setRenderTarget(rtFD); R.render(fBlurQ, orthoCam); }
    { const u = gBlurQ.material.uniforms; u.uR.value = FLUID.tblur ?? 14;
      u.tSrc.value = rtFT.texture; u.uDir.value.set(1 / W, 0); R.setRenderTarget(rtFT2); R.render(gBlurQ, orthoCam);
      u.tSrc.value = rtFT2.texture; u.uDir.value.set(0, 1 / H); R.setRenderTarget(rtFT); R.render(gBlurQ, orthoCam); }
    R.setClearColor(0x000000, 0);
    const th = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2); iu.uTanH.value.set(th * camera.aspect, th);
    iu.uSunV.value.copy(G.uSunL.value).transformDirection(camera.matrixWorldInverse);
    iu.tFD.value = rtFD.texture; iu.tFT.value = rtFT.texture; iu.uFluid.value = 1; iu.uFAbs.value = FLUID.absorb; iu.uFTh.value = FLUID.thresh ?? 0.25;
    for (const k of ['col', 'shd', 'deep', 'rim', 'spec', 'warm']) iu['uF' + k[0].toUpperCase() + k.slice(1)].value = FLUID[k];
  }
  R.setRenderTarget(rtInk); R.render(inkQuad, orthoCam);
  haloScene.traverse(o => { if ((o.isPoints || o.isMesh) && o.material.uniforms && o.material.uniforms.tInfo) { o.material.uniforms.tInfo.value = rt.textures[1]; o.material.uniforms.uRes.value.set(W * SS, H * SS); } });
  R.render(haloScene, camera);
  const du = downQuad.material.uniforms; du.uGlow.value = 0;
  if (GLOW.on) {
    brightQ.material.uniforms.tSrc.value = rtInk.texture; brightQ.material.uniforms.uT.value = GLOW.thresh; R.setRenderTarget(rtB1); R.render(brightQ, orthoCam);
    for (let k = 0; k < 2; k++) { const s = GLOW.radius * (k ? 2.2 : 1.0);
      blurQ.material.uniforms.tSrc.value = rtB1.texture; blurQ.material.uniforms.uDir.value.set(s / (W >> 2), 0); R.setRenderTarget(rtB2); R.render(blurQ, orthoCam);
      blurQ.material.uniforms.tSrc.value = rtB2.texture; blurQ.material.uniforms.uDir.value.set(0, s / (H >> 2)); R.setRenderTarget(rtB1); R.render(blurQ, orthoCam); }
    du.tGlow.value = rtB1.texture; du.uGlow.value = GLOW.amount; du.uTint.value = GLOW.tint;
  }
  { const u = du; u.tInfo.value = rt.textures[1]; u.uLook.value = LOOK.on ? 1 : 0; u.uVig.value = LOOK.vig; u.uGrain.value = LOOK.grain; u.uSat.value = LOOK.sat; u.uCon.value = LOOK.contrast; u.uSplit.value = LOOK.split;
    u.uHaze.value = LOOK.haze; u.uHazeN.value = LOOK.hazeNear; u.uHazeF.value = LOOK.hazeFar; u.uDof.value = LOOK.focusUV ? 1 : LOOK.dof; u.uAF.value = LOOK.focusUV ? 1 : 0; u.uBars.value = LOOK.bars; u.uCA.value = LOOK.ca * SS; if (LOOK.focusUV) u.uFUV.value.set(LOOK.focusUV[0], LOOK.focusUV[1]); u.uDofR.value = LOOK.dofRange; u.uDofA.value = LOOK.dofAmt * SS; u.uWide.value = GLOW.on ? LOOK.bloomWide : 0; u.uSeed.value = f % 97; u.uAsp.value = W / H;
    u.uLift.value = LOOK.lift; u.uGain.value = LOOK.gain; u.uShdT.value = LOOK.shdTint; u.uHiT.value = LOOK.hiTint; u.uHazeC.value = LOOK.hazeCol; }
  downQuad.material.uniforms.tSrc.value = rtInk.texture; downQuad.material.uniforms.uPx.value.set(1 / (W * SS), 1 / (H * SS));
  R.setRenderTarget(null); R.clear(); R.render(downQuad, orthoCam);
  return R.domElement.toDataURL('image/png');
}
