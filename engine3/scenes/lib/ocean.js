// stormy ocean: Gerstner waves in the vertex shader (world space, so the grid can follow the camera),
// 3-tone toon water, foam on crests, warm glints where floodlights reflect toward the camera.
// opts.lod (default off): short waves fade out with distance, so the far, sparse grid does not alias into a mesh pattern at the horizon.
import * as K from '/core/kit.js'; const { THREE } = K;
export const WAVES = [ // dirX, dirZ, wavelength, amplitude, steepness
  [1.0, 0.25, 60, 1.6, 0.55], [0.7, -0.6, 34, 0.9, 0.6], [-0.3, 1.0, 22, 0.5, 0.6], [0.9, 0.5, 13, 0.28, 0.7], [0.2, -1.0, 8, 0.14, 0.7], [-0.8, 0.4, 5, 0.07, 0.6]];
const GLSL_W = `
uniform vec4 uWD[6]; uniform float uWS[6]; uniform float uWAmp; uniform vec3 uCamPos; uniform float uLod;
vec3 gerstner(vec3 p, out vec3 nrm){       // GPU Gems ch.1 Gerstner sum; uWD = (dir.xy, wavelength, amplitude), uWS = steepness
  vec3 o = vec3(0.0); vec3 n = vec3(0.0, 1.0, 0.0);
  for (int i = 0; i < 6; i++) {
    vec2 d = normalize(uWD[i].xy); float k = 6.2831 / uWD[i].z, A = uWD[i].w * uWAmp, c = sqrt(9.8 / k);
    A *= 1.0 - uLod * smoothstep(uWD[i].z * 5.0, uWD[i].z * 12.0, length(p.xz - uCamPos.xz));   // opts.lod: short waves fade with distance (no grid at the horizon)
    float Q = uWS[i] / (k * max(A, 1e-4) * 6.0);
    float f = k * (dot(d, p.xz) - c * uTime), S = sin(f), C = cos(f), WA = k * A;
    o.xz += Q * A * d * C; o.y += A * S;
    n.x -= d.x * WA * C; n.z -= d.y * WA * C; n.y -= Q * WA * S;
  }
  nrm = normalize(n); return p + o;
}`;
/** CPU wave height at (x, z, t), matching the shader (horizontal displacement ignored) */
export function waveHeight(x, z, t, amp = 1.0) {
  let y = 0; for (const w of WAVES) { const L = Math.hypot(w[0], w[1]); const dx = w[0] / L, dz = w[1] / L, k = 6.2831 / w[2], c = Math.sqrt(9.8 / k);
    y += w[3] * amp * Math.sin(k * (dx * x + dz * z - c * t)); } return y; }
export function ocean(scene, opts = {}) {
  const U = { uWD: { value: WAVES.map(w => new THREE.Vector4(w[0], w[1], w[2], w[3])) }, uWS: { value: WAVES.map(w => w[4]) }, uWAmp: { value: opts.amp ?? 1.0 },
              uFoam: { value: K.hex(opts.foam || '#6f8199') }, uUnder: { value: K.hex(opts.under || '#3f7f9a') }, uGlint: { value: K.hex(opts.glint || '#ffd98a') }, uGlintPos: { value: new THREE.Vector3(...(opts.glintPos || [0, 30, -900])) },
              uCamPos: { value: new THREE.Vector3() }, uLod: { value: opts.lod ? 1 : 0 } };
  const mat = K.toon(opts.lit || '#2a3a55', opts.shadow || '#0f1828', {
    mid: opts.mid || '#1b2840', edge: 0.5, ink: false, uniforms: U, side: THREE.DoubleSide,
    decl: GLSL_W + `uniform vec3 uFoam, uGlint, uGlintPos, uUnder;`,
    displace: `vec3 gn; wp.xyz = gerstner(wp.xyz, gn); wn = gn;`,
    surface: `
      float hgt = vWPos.y / max(uWAmp, 0.01);
      vec3 V = normalize(uCamPos - vWPos); vec3 Rf = reflect(-V, N); vec3 Lg = normalize(uGlintPos - vWPos);
      float g = pow(max(dot(Rf, Lg), 0.0), 900.0) * smoothstep(60.0, 250.0, length(uCamPos.xz - vWPos.xz));   // thin column of glints under the far lights
      float dist = length(uCamPos - vWPos);`,
    post: `
      float foamN = fbm(vWPos.xz * vec2(0.5, 0.18) + vec2(uTime * 0.4, 0.0));
      float crest = hgt + foamN * 1.4 + uLod * (fbm(vWPos.xz * 0.013 + 11.0) - 0.5) * 3.0;   // lod: large-scale noise breaks the crest lattice
      float streak = fbm(vWPos.xz * vec2(1.6, 0.35) + 3.0) - uLod * smoothstep(90.0, 420.0, dist) * 0.6;   // lod: less foam far away
      if (crest > 2.35 && streak > 0.45) col = mix(col, uFoam, 0.9); else if (crest > 2.05 && streak > 0.58) col = mix(col, uFoam, 0.5);
      if (g > 0.35) col = mix(col, uGlint, 0.9); else if (g > 0.12) col = mix(col, uGlint * 0.55, 0.6);
      if (!gl_FrontFacing) {   // seen from below: bright wavy ceiling (snell window), fades with distance
        float rip = fbm(vWPos.xz * 0.25 + uTime * 0.2); col = mix(uUnder * 0.55, uUnder, smoothstep(0.35, 0.6, rip));
        float cau = fbm(vWPos.xz * 0.6 - uTime * 0.3); col += uUnder * 0.6 * (1.0 - smoothstep(0.0, 0.035, abs(cau - 0.5)));
        col += uGlint * 0.5 * pow(max(dot(normalize(uGlintPos - vWPos), vec3(0.0, 1.0, 0.0)), 0.0), 40.0);
        col = mix(col, uFogCol, clamp(dist / 70.0, 0.0, 1.0)); }`,
  });
  mat.fragmentShader = mat.fragmentShader.replace('//DECL', '').replace('void main(){', (await_noise()) + '\nvoid main(){');
  const size = opts.size || 3000, seg = opts.seg || 500;
  const geo = new THREE.PlaneGeometry(2, 2, seg, seg); geo.rotateX(-Math.PI / 2);
  { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getZ(i); p.setX(i, Math.sign(u) * u * u * size / 2); p.setZ(i, Math.sign(v) * v * v * size / 2); } }  // dense near the camera
  const mesh = K.tagMesh(new THREE.Mesh(geo, mat)); mesh.frustumCulled = false; scene.add(mesh);
  return { mesh, mat, follow(cam) { mesh.position.x = cam.position.x; mesh.position.z = cam.position.z; U.uCamPos.value.copy(cam.position); } };
}
function await_noise() {
  return `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`;
}
