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
