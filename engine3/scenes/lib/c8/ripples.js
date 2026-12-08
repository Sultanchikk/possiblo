// c8: flat ripple rings lying on the water (perspective ellipses, unlike screen-facing ring particles).
// Additive, drawn in the halo pass (so they get the engine's depth test against the sea). Width stays thin as a ring grows.
// const R = ripples(E, 24); R.set(i, x, y, z, radius, alpha); call R.set for every ring every frame (alpha 0 hides it).
import * as K from '/core/kit.js'; const { THREE } = K;
export function ripples(E, n, opts = {}) {
  const host = E.addBeams([]).grp; const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2); const list = [];
  for (let i = 0; i < n; i++) {
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uCol: { value: K.hex(opts.col || '#ffe2c0') }, uA: { value: 0 }, uW: { value: 0.06 }, tInfo: { value: null }, uRes: { value: new THREE.Vector2() } },
      vertexShader: `out vec2 vUv; out float vD; void main(){ vUv = uv * 2.0 - 1.0; vec4 vp = modelViewMatrix * vec4(position, 1.0); vD = -vp.z; gl_Position = projectionMatrix * vp; }`,
      fragmentShader: `precision highp float; layout(location = 0) out vec4 o; in vec2 vUv; in float vD; uniform vec3 uCol; uniform float uA, uW; uniform sampler2D tInfo; uniform vec2 uRes;
        void main(){ float sd = texture(tInfo, gl_FragCoord.xy / uRes).z; if (log(vD) > sd + 0.04 && sd < 11.0) discard;
          float d = length(vUv); float b = 1.0 - smoothstep(0.0, uW, abs(d - 1.0 + uW * 1.2));               // crisp outer ring
          float b2 = (1.0 - smoothstep(0.0, uW * 0.7, abs(d - 0.78))) * 0.45;                                   // fainter inner ring
          o = vec4(uCol * (b + b2) * uA, 1.0); }` });
    const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.visible = false; host.add(m); list.push(m);
  }
  const w = opts.width ?? 0.09;   // ring line width in metres
  return { list, set(i, x, y, z, r, a) { const m = list[i]; m.visible = a > 0.005 && r > 0.01; if (!m.visible) return;
    m.position.set(x, y, z); m.scale.set(r, 1, r); m.material.uniforms.uA.value = a; m.material.uniforms.uW.value = Math.min(0.5, w / r); } };
}
