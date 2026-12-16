// Scene-local settings. Set before constructing any materials.
const anime = {
  outline: .0055, threshold: .91, rim: .95, bloom: .55, stopFrames: 3,
  edge: .64, grain: .021, reflection: .37,
  // ink2 (Tartarus 2D look, lead 2026-12-16, user: "the viewer must not guess there is a 3D model under the drawing"): off by default, so older films keep
  // their approved look. A scene sets anime.ink2 = true BEFORE building materials. round: how far normals bend toward each part's centre (one big shadow
  // shape per part instead of facets); edgeDark: the darker band just inside the shadow border; edgeW: its width in light units.
  ink2: false, round: .55, edgeDark: .22, edgeW: .12
};
INKC.set('#101218');
gl.shadowMap.type = THREE.PCFShadowMap;
// Plan (docs/MODULE_RULES.md, module ToonShaders):
//  a) ink2: shading normal n = normalize(mix(n_vertex, normalize(P_view - C_part), round)) (C_part = the mesh origin in view space);
//     one hard light step anti-aliased over exactly 1 px (fwidth); the Fresnel rim is dropped (no 3D glints); a terminator accent:
//     inside the shadow, within edgeW of the step, the shade is darkened by edgeDark with a hard outer edge (anime shadow line).
//  b) only cel417's own shader text and two uniforms (uRound, uEdge); toon(), rigs, scenes and tkLook's uniforms stay as they are.
//  c) colour only: no feet, no clipping; the hard step uses fwidth so it never stair-steps; old scenes compile the old program (cache key).
function cel417(base, shade='#7D879E', mid=null, rim=0, map=null) {
  const mat = toon(base,shade,{mid,step:anime.threshold,rim:'#6C768C',rimAmt:rim*anime.rim,map});
  const compile = mat.onBeforeCompile, ink2 = anime.ink2;
  mat.onBeforeCompile = sh => {
    compile(sh);
    if (!ink2) {
      sh.fragmentShader = sh.fragmentShader.replace(
        'step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt',
        'smoothstep(.19,.36,pow(max(fr,0.0),3.5))*uRimAmt');
      return;
    }
    sh.uniforms.uRound = { value: anime.round }; sh.uniforms.uEdge = { value: new THREE.Vector2(anime.edgeDark, anime.edgeW) };
    sh.vertexShader = 'uniform float uRound;\n' + sh.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>
      { vec3 cPart = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec3 sph = mvPosition.xyz - cPart;
        float rr = length(sph); if (rr > 1e-4) vNormal = normalize(mix(normalize(vNormal), sph / rr, uRound * (1.0 - smoothstep(.45, 1.1, rr)))); }`);   // parts only: big set pieces (walls, floors) keep their flat normals
    sh.fragmentShader = 'uniform vec2 uEdge;\n' + sh.fragmentShader
      .replace('float aa = fwidth(lf) * 1.5,', 'float aa = fwidth(lf) * 0.5,')
      .replace('cc *= diffuseColor.rgb;', `float kE = (1.0 - kB) * smoothstep(uStep - uEdge.y - aa, uStep - uEdge.y + aa, lf);   // the band just inside the shadow border
      cc = mix(cc, cc * (1.0 - uEdge.x), kE);
      cc *= diffuseColor.rgb;`)
      .replace('cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);', '');
  };
  mat.customProgramCacheKey = () => ink2 ? '417-ink2-v1' : '417-rim-v1';
  return mat;
}
// ---------------------------------------------------------------- ink2 outlines (module 2, lead 2026-12-16): hand-drawn line weight on the ink hulls
// Plan: width w' = w * kLight * kDist * kBoil. kLight = mix(1.45, .6, smoothstep(-.35, .65, n.L)) with a painted key light fixed in camera space
// (upper left, toward the lens): lines swell on the shadow side and thin out in the light. kDist = clamp(depth / 3.2, .75, 2.0) keeps far lines
// alive and near lines from ballooning. kBoil = .82 + .36 * noise(object position * 9 + step(time on twos)): the line breathes like a drawn one.
// tkInk2(root): swaps every ink hull under root (ShaderMaterial with uniforms w + ink) for the ink2 shader, sharing the same w and ink uniform
// objects (ghost and colour swaps keep working). tkInk2Tick(t) once per frame before the render. Colour only: no geometry, no rig changes.
const INK2_T = { value: 0 };
function tkInk2(root = scene) {
  let n = 0;
  root.traverse(m => { const U = m.material && m.material.uniforms; if (!m.isMesh || !U || !U.w || !U.ink || m.material.userData.ink2) return;
    const mat = new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog]), fog: true, side: THREE.BackSide,
      vertexShader: `uniform float w; uniform float uT;
        #include <fog_pars_vertex>
        float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
        void main() {
          vec4 p0 = vec4(position, 1.0);
          #ifdef USE_INSTANCING
          p0 = instanceMatrix * p0;
          #endif
          vec3 nV = normalize(normalMatrix * normal); vec4 mv0 = modelViewMatrix * p0;
          float kL = mix(2.2, .62, smoothstep(-.4, .7, dot(nV, normalize(vec3(-.45, .75, .5)))));
          float kD = clamp(-mv0.z / 2.6, .8, 2.4);
          float kB = .7 + .6 * n3(position * 9.0 + vec3(floor(uT * 15.0) * 3.7));
          vec4 p = vec4(position + normal * w * kL * kD * kB, 1.0);
          #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          #endif
          vec4 mvPosition = modelViewMatrix * p; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform vec3 ink;\n#include <fog_pars_fragment>\nvoid main(){ gl_FragColor = vec4(ink, 1.0);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
    mat.uniforms.w = U.w; mat.uniforms.ink = U.ink; mat.uniforms.uT = INK2_T; mat.userData.ink2 = true;
    m.material = mat; n++; });
  console.log('ink2 hulls', n); return n;
}
const tkInk2Tick = t => { INK2_T.value = t; };
