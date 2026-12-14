// Art-style test layer (2026-12-12). Pulled into a page only when render3d.mjs runs with STYLE=<name>; without it the page is unchanged.
// It patches every cel material (core toon + cast toonT) and ink hull in the scene, then runs a 2D post pass (own WebGL2 canvas) over the finished frame.
//   STYLE=A  current look (baseline: layer off)
//   STYLE=B  "ink & hatch": warm sepia ink, screen hatching in the shade, drawn detail lines, paper
//   STYLE=C  "painted": violet hue-shifted shade, brush grain on surfaces, painterly smoothing (Kuwahara), lines tinted from local colour, warm/cool split grade, canvas paper
//   STYLE=E  "flat line" (user ref 2026-12-12): bright pastel cel, shade lifted, no gloss, an ink line on EVERY edge of the scene (normal + depth pass)
//   STYLE=D  "clean anime": 3-tone cel with a cool shade, thin navy ink, soft gradient light, no grain
{
  window.READY = false;
  const SN = STYLE_NAME;
  const PRE = {
    B: { inkC: '#2a1608', inkW: 1.4, hatch: 1.0, noise: 0.06, violet: 0.15, tint: '#7a6a8a', lines: 0.85, lineTint: 0.0, lineCol: [0.16, 0.09, 0.04], kuw: 0, paper: 0.55, split: 0.25, sat: 0.85, warmPaper: 1 },
    C: { inkC: '#1c0f24', inkW: 0.9, hatch: 0.0, noise: 0.24, violet: 0.75, tint: '#6a58b8', lines: 0.7, lineTint: 1.0, lineCol: [0.1, 0.06, 0.14], kuw: 6, paper: 0.45, split: 0.8, sat: 1.12, warmPaper: 0 },
    E: { inkC: '#15121e', inkW: 0.8, hatch: 0.0, noise: 0.0, violet: 0.25, tint: '#8a94c8', lines: 0.0, lineTint: 0.0, lineCol: [0.08, 0.07, 0.12], kuw: 0, paper: 0.0, split: 0.12, sat: 0.96, warmPaper: 0, lift: 0.45, rimK: 0.2, edges: 1, bright: 1 },
    D: { inkC: '#0a0d24', inkW: 0.75, hatch: 0.0, noise: 0.0, violet: 0.7, tint: '#4a62e0', lines: 0.35, lineTint: 0.6, lineCol: [0.05, 0.06, 0.18], kuw: 0, paper: 0.0, split: 0.3, sat: 1.25, warmPaper: 0, tones: 1, wash: 1 },
  }[SN];
  if (PRE) {
    const SU = { sHatch: { value: PRE.hatch }, sNoise: { value: PRE.noise }, sViolet: { value: PRE.violet }, sTint: { value: hex(PRE.tint) }, sTones: { value: PRE.tones || 0 }, sLift: { value: PRE.lift || 0 } };
    const HEAD = `uniform float sHatch, sNoise, sViolet, sTones, sLift; uniform vec3 sTint; varying vec3 vSO;
float sH(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float sVN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(sH(i), sH(i + vec3(1,0,0)), f.x), mix(sH(i + vec3(0,1,0)), sH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(sH(i + vec3(0,0,1)), sH(i + vec3(1,0,1)), f.x), mix(sH(i + vec3(0,1,1)), sH(i + vec3(1,1,1)), f.x), f.y), f.z); }
float sLine(float v, float sp, float wd) { float d = abs(fract(v / sp) - 0.5) * sp; return 1.0 - smoothstep(wd * 0.5 - 0.7, wd * 0.5 + 0.7, d); }
vec3 styl(vec3 cc, float lf, float st) {
  float sh1 = 1.0 - smoothstep(st * 0.9, st * 1.1, lf), sh2 = 1.0 - smoothstep(st * 0.35, st * 0.5, lf);
  float lum = dot(cc, vec3(0.333));
  cc *= 1.0 + sh1 * sLift * 0.8 + sh2 * sLift * 0.5;   // flat line: light, soft shade (pastel)
  // hue-shifted shade: shadows go toward a cool violet instead of only darker
  cc = mix(cc, mix(cc, sTint * max(lum, 0.06) * 1.7, 0.55), sh1 * sViolet);
  // clean anime: an extra soft highlight tone on the lit side
  if (sTones > 0.5) cc *= 1.0 + 0.2 * smoothstep(st * 2.4, st * 2.9, lf);
  // brush grain: two octaves of object-space noise, streaked along one axis like strokes
  if (sNoise > 0.0) { float bn = sVN(vSO * vec3(9.0, 9.0, 40.0)) * 0.55 + sVN(vSO * vec3(60.0, 22.0, 60.0)) * 0.45; cc *= 1.0 + (bn - 0.5) * sNoise * 2.0; }
  // hatching in screen space: one direction in the shade, cross-hatch in the deep shade
  if (sHatch > 0.0) { vec2 q = gl_FragCoord.xy; float h = sLine(q.x + q.y, 7.0, 1.6) * sh1 + sLine(q.x - q.y, 7.0, 1.4) * sh2;
    cc = mix(cc, cc * 0.3, clamp(h, 0.0, 1.0) * sHatch * smoothstep(0.03, 0.12, lum)); }
  return cc;
}
`;
    const done = new WeakSet(), inkCol = hex(PRE.inkC);
    function patch(m) {
      if (!m || done.has(m)) return; done.add(m);
      if (m.userData && m.userData.U && m.onBeforeCompile && m.customProgramCacheKey) {
        const ob = m.onBeforeCompile, key = m.customProgramCacheKey();
        m.onBeforeCompile = (sh, r) => { ob(sh, r); Object.assign(sh.uniforms, SU);
          sh.vertexShader = 'varying vec3 vSO;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSO = transformed;');
          sh.fragmentShader = HEAD + sh.fragmentShader.replace('outgoingLight = cc;', 'cc = styl(cc, lf, uStep);\n      outgoingLight = cc;'); };
        m.customProgramCacheKey = () => key + '_sty' + SN; m.needsUpdate = true;
        if (PRE.rimK !== undefined) { const U0 = m.userData.U; if (U0.uRimAmt) U0.uRimAmt.value *= PRE.rimK; if (U0.uSpec) U0.uSpec.value = 0; }
      } else if (m.isShaderMaterial && m.uniforms && m.uniforms.ink && m.uniforms.w) { m.uniforms.ink.value = inkCol; m.uniforms.w.value *= PRE.inkW; m.userData.isInk = true; }
    }
    const patchAll = () => scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(patch); });

    // ---------------------------------------------------------------- 2D post pass on the finished frame
    const pc = document.createElement('canvas'); pc.width = W; pc.height = H;
    const P = pc.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: false });
    const sh = (t, s) => { const o = P.createShader(t); P.shaderSource(o, s); P.compileShader(o); if (!P.getShaderParameter(o, P.COMPILE_STATUS)) console.log('style shader: ' + P.getShaderInfoLog(o)); return o; };
    const prog = P.createProgram();
    P.attachShader(prog, sh(P.VERTEX_SHADER, `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; uv.y = 1.0 - uv.y; gl_Position = vec4(p, 0.0, 1.0); }`));
    P.attachShader(prog, sh(P.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tx, tg; uniform vec2 px; uniform float uWash;
uniform float uSprint; uniform sampler2D tn; uniform float uEdges, uBright;
uniform float uLines, uLineTint, uKuw, uPaper, uSplit, uSat, uWarm; uniform vec3 uLineCol;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec3 T(vec2 d) { return texture(tx, uv + d * px).rgb; }
vec3 G(vec2 d) { return texture(tg, uv + d * px).rgb; }
float L(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 kuwahara(int r) {
  vec3 m[4]; vec3 s[4]; for (int k = 0; k < 4; k++) { m[k] = vec3(0); s[k] = vec3(0); }
  float n = float((r + 1) * (r + 1));
  for (int j = 0; j <= r; j++) for (int i = 0; i <= r; i++) {
    vec3 a = T(vec2(-i, -j)), b = T(vec2(i, -j)), c = T(vec2(-i, j)), d = T(vec2(i, j));
    m[0] += a; s[0] += a * a; m[1] += b; s[1] += b * b; m[2] += c; s[2] += c * c; m[3] += d; s[3] += d * d; }
  vec3 best = vec3(0); float bv = 1e9;
  for (int k = 0; k < 4; k++) { vec3 mu = m[k] / n; vec3 v = abs(s[k] / n - mu * mu); float vv = v.r + v.g + v.b; if (vv < bv) { bv = vv; best = mu; } }
  return best;
}
void main() {
  vec3 c = T(vec2(0));
  if (uKuw > 0.5) {   // painterly smoothing, but not on 2D overlays (text, counters, snow): where the frame has edges the 3D render lacks, keep the pixel
    float ov = 0.0;   // dilated: small flakes keep their middle too
    for (int r = 1; r <= 3; r++) { float of = 0.0, og = 0.0, rr = float(r) * 2.5;
      for (int k = 0; k < 4; k++) { vec2 d = rr * vec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0); of += abs(L(T(d)) - L(c)); og += abs(L(G(d)) - L(G(vec2(0)))); }
      ov = max(ov, smoothstep(0.12, 0.3, of - og * 1.3)); }
    c = mix(kuwahara(int(uKuw)), c, ov);
  }
  // drawn detail lines: Sobel on luminance, a little wider than one pixel
  if (uLines > 0.0) {
    float tl = L(G(vec2(-1.5, -1.5))), tc = L(G(vec2(0, -1.5))), tr = L(G(vec2(1.5, -1.5))), ml = L(G(vec2(-1.5, 0))), mr = L(G(vec2(1.5, 0))),
          bl = L(G(vec2(-1.5, 1.5))), bc = L(G(vec2(0, 1.5))), br = L(G(vec2(1.5, 1.5)));
    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br, gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
    float e = smoothstep(0.22, 0.55, sqrt(gx * gx + gy * gy));
    e *= 0.75 + 0.5 * n2(uv * vec2(380.0, 210.0));   // pressure wobble along the line
    vec3 lc = mix(uLineCol, c * 0.32, uLineTint);
    c = mix(c, lc, clamp(e, 0.0, 1.0) * uLines);
  }
  // ink on every edge: normal creases and depth steps from the geometry pass (tn: rgb = view normal, a = log depth, 0 = sky)
  if (uEdges > 0.5) {
    vec2 fu = vec2(uv.x, 1.0 - uv.y); vec4 n0 = texture(tn, fu); float nd = 0.0, dd = 0.0;
    for (int k = 0; k < 8; k++) { float a = float(k) * 0.7853982; vec2 d = vec2(cos(a), sin(a)) * 1.3; vec4 ni = texture(tn, fu + d * px);
      nd = max(nd, (n0.a > 0.0 && ni.a > 0.0) ? 1.0 - dot(n0.rgb * 2.0 - 1.0, ni.rgb * 2.0 - 1.0) : 0.0);
      dd = max(dd, abs(n0.a - ni.a) / max(max(n0.a, ni.a), 0.05)); }
    float e = max(smoothstep(0.18, 0.4, nd), smoothstep(0.035, 0.07, dd));
    float speed=uSprint*smoothstep(.35,.40,n0.a);
    if(speed>.01){
      vec3 blur=vec3(0.);
      for(int j=-8;j<=8;j++) blur+=T(vec2(2.3,-.085)*float(j)*speed);
      c=mix(c,blur/17.,.90*speed);
    }
    c = mix(c, uLineCol, e * 0.19*(1.-.94*speed));
  }
  if (uBright > 0.5) c = c * 1.06 + 0.025;
  // split grade: cool violet in the shadows, warm in the lights
  float l = L(c);
  c = mix(c, c * vec3(0.86, 0.84, 1.12), (1.0 - smoothstep(0.0, 0.45, l)) * uSplit);
  c = mix(c, c * vec3(1.08, 1.0, 0.88), smoothstep(0.5, 1.0, l) * uSplit);
  c = mix(vec3(L(c)), c, uSat);
  // paper: fibre noise + a few coarse blotches, multiplied in; warm paper tints the lights cream
  if (uPaper > 0.0) {
    vec2 q = uv * vec2(1920.0, 1080.0);
    float fib = n2(q * vec2(0.9, 0.18)) * 0.5 + n2(q * vec2(0.17, 0.85)) * 0.5, blot = n2(q * 0.012) * 0.6 + n2(q * 0.04) * 0.4, gr = h2(q);
    float pp = 1.0 - uPaper * (0.10 * fib + 0.08 * blot + 0.05 * gr);
    c *= pp; if (uWarm > 0.5) c = mix(c, c * vec3(1.04, 0.98, 0.86) + vec3(0.025, 0.018, 0.0), 0.8);
  }
  // anime light wash: a soft warm key from the top left, a cool fall-off at the bottom
  if (uWash > 0.5) { float k = 1.0 - smoothstep(0.0, 1.1, distance(uv, vec2(0.2, -0.1))); c = 1.0 - (1.0 - c) * (1.0 - vec3(1.0, 0.86, 0.7) * 0.16 * k); c *= mix(vec3(1.0), vec3(0.8, 0.84, 1.0), smoothstep(0.55, 1.0, uv.y) * 0.6); }
  o = vec4(clamp(c, 0.0, 1.0), 1.0);
}`));
    P.bindAttribLocation(prog, 0, 'p'); P.linkProgram(prog); if (!P.getProgramParameter(prog, P.LINK_STATUS)) console.log('style link: ' + P.getProgramInfoLog(prog));
    const vb = P.createBuffer(); P.bindBuffer(P.ARRAY_BUFFER, vb); P.bufferData(P.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), P.STATIC_DRAW);
    const mkTex = () => { const t = P.createTexture(); P.bindTexture(P.TEXTURE_2D, t);
      for (const [k, v] of [[P.TEXTURE_MIN_FILTER, P.LINEAR], [P.TEXTURE_MAG_FILTER, P.LINEAR], [P.TEXTURE_WRAP_S, P.CLAMP_TO_EDGE], [P.TEXTURE_WRAP_T, P.CLAMP_TO_EDGE]]) P.texParameteri(P.TEXTURE_2D, k, v); return t; };
    const tex = mkTex(), texG = mkTex(), texN = mkTex();   // tex: the finished frame; texG: the clean 3D render (detail lines come from it, so snow, text and 2D overlays get no outlines)
    const U = n => P.getUniformLocation(prog, n);
    function post() {
      P.viewport(0, 0, W, H); P.useProgram(prog); P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, false);
      P.activeTexture(P.TEXTURE1); P.bindTexture(P.TEXTURE_2D, texG); P.texImage2D(P.TEXTURE_2D, 0, P.RGBA, P.RGBA, P.UNSIGNED_BYTE, gl.domElement);
      P.activeTexture(P.TEXTURE0); P.bindTexture(P.TEXTURE_2D, tex); P.texImage2D(P.TEXTURE_2D, 0, P.RGBA, P.RGBA, P.UNSIGNED_BYTE, cv);
      P.uniform1f(U('uSprint'),window.velocityPass||0); P.uniform1i(U('tx'), 0); P.uniform1i(U('tg'), 1); P.uniform1f(U('uWash'), PRE.wash || 0); P.uniform1f(U('uEdges'), PRE.edges || 0); P.uniform1f(U('uBright'), PRE.bright || 0); P.uniform1i(U('tn'), 2);
      if (PRE.edges) { P.activeTexture(P.TEXTURE2); P.bindTexture(P.TEXTURE_2D, texN); P.texImage2D(P.TEXTURE_2D, 0, P.RGBA, W, H, 0, P.RGBA, P.UNSIGNED_BYTE, NBUF); P.activeTexture(P.TEXTURE0); } P.uniform2f(U('px'), 1 / W, 1 / H);
      P.uniform1f(U('uLines'), PRE.lines); P.uniform1f(U('uLineTint'), PRE.lineTint); P.uniform3fv(U('uLineCol'), PRE.lineCol);
      P.uniform1f(U('uKuw'), PRE.kuw); P.uniform1f(U('uPaper'), PRE.paper); P.uniform1f(U('uSplit'), PRE.split); P.uniform1f(U('uSat'), PRE.sat); P.uniform1f(U('uWarm'), PRE.warmPaper);
      P.bindBuffer(P.ARRAY_BUFFER, vb); P.enableVertexAttribArray(0); P.vertexAttribPointer(0, 2, P.FLOAT, false, 0, 0);
      P.drawArrays(P.TRIANGLE_STRIP, 0, 4);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'copy'; g.filter = 'none'; g.drawImage(pc, 0, 0); g.restore();
    }
    // patch every material before each frame (scenes may build meshes lazily), render, then post
    const RF = window.renderFrame;
    const origRender = gl.render.bind(gl);
    // geometry pass for the edge lines: view normals + log depth of every solid surface (ink hulls, see-through and reflector meshes hidden)
    const NRT = new THREE.WebGLRenderTarget(W, H), NBUF = new Uint8Array(W * H * 4);
    const NMAT = new THREE.ShaderMaterial({ side: THREE.DoubleSide,
      vertexShader: `varying vec3 vN; varying float vZ; void main() { vec4 p = vec4(position, 1.0); vec3 nn = normal;
        #ifdef USE_INSTANCING
        p = instanceMatrix * p; nn = mat3(instanceMatrix) * nn;
        #endif
        vec4 mv = modelViewMatrix * p; vN = normalize(normalMatrix * nn); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vN; varying float vZ; void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n * 0.5 + 0.5, clamp(log(1.0 + vZ) / log(201.0), 0.004, 1.0)); }` });
    let edgeDone = false;
    function edgePass(s, c) {
      const hid = []; s.traverse(o => { if (!o.visible) return; const m = o.material; if (!m && !o.isPoints) return;
        if (o.isPoints || o.isLine || o.isSprite || o.isReflector || (m && [].concat(m).some(x => x && (x.transparent || (x.userData && x.userData.isInk) || x.blending === THREE.AdditiveBlending)))) { o.visible = false; hid.push(o); } });
      const bg = s.background, fog = s.fog, cc = gl.getClearColor(new THREE.Color()), ca = gl.getClearAlpha();
      s.background = null; s.fog = null; s.overrideMaterial = NMAT; gl.setClearColor(0x000000, 0); gl.setRenderTarget(NRT); gl.clear(); origRender(s, c);
      gl.readRenderTargetPixels(NRT, 0, 0, W, H, NBUF); gl.setRenderTarget(null);
      s.overrideMaterial = null; s.background = bg; s.fog = fog; gl.setClearColor(cc, ca); for (const o of hid) o.visible = true;
    }
    let pf = false;
    gl.render = (s, c) => { if (!pf) { patchAll(); pf = true; } const r = origRender(s, c);
      if (PRE.edges && (!edgeDone || window.STYLE_EDGE_EVERY) && gl.getRenderTarget() === null && s === scene) { edgeDone = true; edgePass(s, c); } return r; };
    window.renderFrame = t => { pf = false; edgeDone = false; RF(t); post(); if(window.afterCel) window.afterCel(t); };
  }
  window.READY = true;
}

