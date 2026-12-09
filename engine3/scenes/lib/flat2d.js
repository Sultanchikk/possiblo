// 2D-in-3D ("2.5D"): flat vector illustrations drawn with Canvas 2D, placed as cards at real depths in the 3D scene.
// The camera moves for real (parallax), depth of field and haze work by depth, light shafts and glows are 3D/overlay.
// Cards write depth to the G-buffer but no ink id (w = -1): the art carries its own outlines.
import * as K from '/core/kit.js'; const { THREE } = K;

/** a canvas-drawn card. w,h in metres; ppm = pixels per metre. draw(g, W, H) draws in pixels with y down.
 *  opts: {pos, rot, mul (brightness), overlay (additive glow card: pass E.overlay as scene), opacity} */
export function card(scene, w, h, draw, opts = {}) {
  const ppm = opts.ppm ?? 320, cv = document.createElement('canvas'); cv.width = Math.round(w * ppm); cv.height = Math.round(h * ppm);
  const g = cv.getContext('2d'); draw(g, cv.width, cv.height, ppm);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  let mat;
  if (opts.overlay) {
    mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { tMap: { value: tex }, uI: { value: opts.opacity ?? 1 }, ...(opts.depth ? { tInfo: { value: null }, uRes: { value: new THREE.Vector2(1, 1) } } : {}) },
      vertexShader: `out vec2 vUv; out float vD; void main(){ vUv = uv; vec4 vp = modelViewMatrix * vec4(position, 1.0); vD = -vp.z; gl_Position = projectionMatrix * vp; }`,
      fragmentShader: `precision highp float; layout(location = 0) out vec4 pc_fragColor; in vec2 vUv; in float vD; uniform sampler2D tMap; uniform float uI;
        ${opts.depth ? 'uniform sampler2D tInfo; uniform vec2 uRes;' : ''}
        void main(){ vec4 c = texture(tMap, vUv);
          ${opts.depth ? 'float sd = texture(tInfo, gl_FragCoord.xy / uRes).z; if (sd < 11.0 && log(vD) > sd + 0.02) discard;   // depth-aware: hidden behind nearer cards (characters)' : ''}
          pc_fragColor = vec4(c.rgb * c.a * uI, 1.0); }` });
  } else {
    mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide,
      uniforms: { tMap: { value: tex }, uMul: { value: opts.mul ?? 1 }, uTint: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: `out vec2 vUv; out float vD; void main(){ vUv = uv; vec4 vp = modelViewMatrix * vec4(position, 1.0); vD = -vp.z; gl_Position = projectionMatrix * vp; }`,
      fragmentShader: `precision highp float; layout(location = 0) out vec4 pc_fragColor; layout(location = 1) out vec4 gInfo; in vec2 vUv; in float vD;
        uniform sampler2D tMap; uniform float uMul; uniform vec3 uTint;
        void main(){ vec4 c = texture(tMap, vUv); if (c.a < 0.5) discard; pc_fragColor = vec4(c.rgb / max(c.a, 1e-3) * uMul * uTint, 1.0); gInfo = vec4(0.0, 0.0, log(max(vD, 1e-3)), -1.0); }` });
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.frustumCulled = false;
  if (opts.pos) m.position.set(...opts.pos); if (opts.rot) m.rotation.set(...opts.rot);
  scene.add(m); m.userData.canvas = cv; m.userData.redraw = fn => { g.clearRect(0, 0, cv.width, cv.height); fn(g, cv.width, cv.height, ppm); tex.needsUpdate = true; };
  return m;
}

// ---------- drawing helpers (pixels, y down)
export function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function fillRR(g, x, y, w, h, r, col) { rr(g, x, y, w, h, r); g.fillStyle = col; g.fill(); }
/** flat shape with the reference's soft offset shadow (no outline on set dressing) */
export function shadowed(g, fn, { col = 'rgba(40,20,50,0.28)', blur = 18, dx = 6, dy = 10 } = {}) { g.save(); g.shadowColor = col; g.shadowBlur = blur; g.shadowOffsetX = dx; g.shadowOffsetY = dy; fn(); g.restore(); }
export function vgrad(g, y0, y1, c0, c1) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; }
export function rgrad(g, x, y, r, c0, c1) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; }
/** paper grain: tiny noise so big flat fills do not look digital */
export function grain(g, W, H, a = 0.035, seed = 1) { const r = K.rnd(seed); g.save(); for (let i = 0; i < W * H / 220; i++) { g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; g.fillRect(r() * W, r() * H, 2, 2); } g.restore(); }
