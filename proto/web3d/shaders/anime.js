// Scene-local settings. Set before constructing any materials.
const anime = {
  outline: .0055, threshold: .91, rim: .95, bloom: .55, stopFrames: 3,
  edge: .64, grain: .021, reflection: .37
};
INKC.set('#101218');
gl.shadowMap.type = THREE.PCFShadowMap;
function cel417(base, shade='#7D879E', mid=null, rim=0, map=null) {
  const mat = toon(base,shade,{mid,step:anime.threshold,rim:'#6C768C',rimAmt:rim*anime.rim,map});
  const compile = mat.onBeforeCompile;
  mat.onBeforeCompile = sh => {
    compile(sh);
    sh.fragmentShader = sh.fragmentShader.replace(
      'step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt',
      'smoothstep(.19,.36,pow(max(fr,0.0),3.5))*uRimAmt');
  };
  mat.customProgramCacheKey = () => '417-rim-v1';
  return mat;
}
