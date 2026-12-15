uniform vec3 animeForce, animeCenter, animeHem;
uniform float animeRadius, animeFalloff;
vec3 animeDeform(vec3 p, vec3 normalLocal) {
  float weight = pow(max(0.,1.-distance(p,animeCenter)/max(.001,animeRadius)),max(.01,animeFalloff));
  float hem = 1.-smoothstep(-.30,-.035,p.z);
  return p + normalLocal * dot(animeForce,normalLocal)*weight + animeHem*hem;
}
