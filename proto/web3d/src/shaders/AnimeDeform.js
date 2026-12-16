const animeVertexSource=`
//#include src/shaders/AnimeDeformVertex.glsl
`;
// One private uniform set for the shirt, its inverted hull and its directional shadow.
function bindAnimeDeform(mesh){
  const uniforms={animeForce:{value:V3()},animeCenter:{value:V3()},animeHem:{value:V3()},
    animeRadius:{value:.4},animeFalloff:{value:1}};
  function patch(material,shadow=false){
    const prev=material.onBeforeCompile, key=material.customProgramCacheKey();
    material.onBeforeCompile=function(shader,renderer){
      prev.call(this,shader,renderer);
      Object.assign(shader.uniforms,uniforms);
      const hook='#include <skinning_vertex>';
      if(!shader.vertexShader.includes(hook))throw Error('Missing Three.js skinning hook');
      const normal=shadow?'normal':'objectNormal';
      shader.vertexShader=animeVertexSource+shader.vertexShader.replace(hook,
        hook+'\ntransformed=animeDeform(transformed,normalize('+normal+'));');
    };
    material.customProgramCacheKey=()=>key+'-anime-deform-v1';
    return material;
  }
  const source=mesh.material, copy=source.clone();
  copy.onBeforeCompile=source.onBeforeCompile;copy.customProgramCacheKey=source.customProgramCacheKey;
  mesh.material=patch(copy);
  const hull=mesh.children.find(m=>m.material?.side===THREE.BackSide);
  if(hull){
    const mat=hull.material;
    mat.uniforms={...mat.uniforms,...uniforms};
    mat.vertexShader=animeVertexSource+mat.vertexShader.replace('position + normal * w','animeDeform(position,normal) + normal * w');
    mat.needsUpdate=true;
  }
  mesh.customDepthMaterial=patch(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),true);
  return uniforms;
}
