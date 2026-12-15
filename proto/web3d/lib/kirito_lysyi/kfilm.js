// Kirito 417 from the user's own model (proto/web3d/lib/Kirito.js, read-only copy), restyled as approved 15.12:
// black skin + light rim, lavender T-shirt with folds and slim sleeves, native dot face + pupils, bald.
import { createKirito } from './Kirito.js';
export function kfilm(THREE, scene) {
  const K = createKirito(); scene.add(K.root);
  const PAL = { '302b40': ['#2a2733', '#121018'], 'c6c7d2': ['#d3d0e4', '#9a95b8'], '838398': ['#8f93ab', '#5e6180'], '777b97': ['#8f93ab', '#5e6180'] };
  const celCache = {};
  function celMat(a, b, fold = 0) { const k = a + b + fold; return celCache[k] ??= new THREE.ShaderMaterial({ uniforms: { lit: { value: new THREE.Color(a) }, shade: { value: new THREE.Color(b) }, fold: { value: fold } },
    vertexShader: 'varying vec3 N; varying vec3 P; varying vec3 WP; void main(){ N = normalize(normalMatrix*normal); P = position; WP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 lit,shade; uniform float fold; varying vec3 N; varying vec3 P; varying vec3 WP;
    void main(){ vec3 n=normalize(N); float k=dot(n,normalize(vec3(-.45,.6,.65))); vec3 c=k>0.02?lit:shade;
     if (fold > 0.5 && fold < 1.5) { float z=P.z, y=P.y, x=P.x;
       float drape = abs(sin(y*21.0 + 2.6*sin(z*6.0) + x*4.0)); float wz = smoothstep(-0.12, 0.05, z) * (1.0 - smoothstep(0.45, 0.62, z));
       float l1 = (1.0 - smoothstep(0.035, 0.075, drape)) * wz * step(0.35, fract(y*3.1+0.2));
       float diag = abs(sin(y*16.0 - z*22.0 + 1.3)); float l2 = (1.0 - smoothstep(0.03, 0.07, diag)) * smoothstep(0.32, 0.42, z) * (1.0 - smoothstep(0.62, 0.7, z)) * step(0.12, abs(y));
       float hem = smoothstep(-0.07, -0.1, z + 0.012*sin(y*30.0)); float sh = clamp(max(l1, l2*0.8), 0.0, 1.0);
       c = mix(c, shade*0.78, sh); c = mix(c, shade*0.92, hem*0.6); }
     if (fold > 1.5) { float cr = abs(sin(WP.z*58.0 + WP.x*20.0)); c = mix(c, shade*0.82, (1.0 - smoothstep(0.04, 0.09, cr))*0.85*step(fract(WP.z*9.0), 0.5)); }
     gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }` }); }
  let JJ = null;
  function reshapeShirt(o, fl) { const g = o.geometry, P = g.attributes.position;
    if (fl === 1) { for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        const lo = Math.max(0, (0.25 - z) / 0.39), ang = Math.atan2(y, x), k = 1 + 0.10 * lo; x *= k; y *= k * (1 + 0.04 * lo); y *= 1 - 0.13 * Math.min(1, Math.max(0, (z - 0.5) / 0.22));
        if (z < -0.05) z += 0.014 * Math.sin(ang * 5.0) * Math.min(1, (-0.05 - z) / 0.08); P.setXYZ(i, x, y, z); } }
    else { let cy = 0; for (let i = 0; i < P.count; i++) cy += P.getY(i); cy /= P.count;
      const side = cy > 0 ? 'L' : 'R', A = JJ['sh' + side], B = JJ['el' + side], AB = B.clone().sub(A), L2 = AB.lengthSq(), v = new THREE.Vector3(), q = new THREE.Vector3();
      for (let i = 0; i < P.count; i++) { v.set(P.getX(i), P.getY(i), P.getZ(i)); const t = Math.max(-0.3, Math.min(1, v.clone().sub(A).dot(AB) / L2));
        q.copy(A).addScaledVector(AB, Math.max(0, t)); const d = v.clone().sub(q); const top = t < 0.25 ? 0.42 + 1.1 * Math.max(0, t) : 0.72; const dl = d.length() * top; const cap = 0.041 + 0.008 * Math.max(0, t); const kk = dl > cap ? cap / dl : 1;
        v.copy(q).addScaledVector(d, top * kk); if (t < 0) v.addScaledVector(AB, -t * 0.5); P.setXYZ(i, v.x, v.y, v.z); } }
    P.needsUpdate = true; g.computeVertexNormals(); }
  function restyle() { const CM = new Set(Object.values(celCache));
    K.root.traverse(o => { if (!o.isMesh || !o.visible) return; const m = o.material; if (Array.isArray(m)) return;
      if (m.isShaderMaterial && m.side === THREE.BackSide && m.uniforms?.w) { o.visible = false; return; }
      if (CM.has(m)) return;
      if (m.isShaderMaterial && m.uniforms?.lit) { const key = m.uniforms.lit.value.getHexString(), p = PAL[key]; if (p) { let fl = 0;
        if (key === 'c6c7d2') { fl = o.parent.position.lengthSq() > 0.01 ? 1 : 2; reshapeShirt(o, fl); } o.material = celMat(p[0], p[1], fl); } } }); }
  const DOTS_P = { serious: { lid: 0.5, lt: 0.12 }, angry: { lid: 0.36, lt: 0.5 }, smug: { lid: 0.52, lt: -0.1 }, determined: { lid: 0.24, lt: 0.4 }, surprised: { er: 0.9 }, sad: { er: 0.92 } };
  const pupilMat = new THREE.MeshBasicMaterial({ color: '#15111d', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const glintMat = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 });
  let extras = [];
  const headFrame = J => { const e = J.Mh.elements; return { F: new THREE.Vector3(e[0], e[1], e[2]), Lv: new THREE.Vector3(e[4], e[5], e[6]), Up: new THREE.Vector3(e[8], e[9], e[10]), C: J.hc.clone(), k: (0.2195 * (J.s || 1)) / 0.215 }; };
  const faceToWorld = (H, u, v, lift) => { const RH = 0.215, w = Math.sqrt(Math.max(RH * RH - u * u - v * v, 0)), k = (RH + lift) / RH;
    return H.C.clone().addScaledVector(H.F, w * k * H.k).addScaledVector(H.Lv, u * k * H.k).addScaledVector(H.Up, v * k * H.k); };
  function fanMesh(H, pts, lift, mat) { const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]); const vs = [faceToWorld(H, c[0], c[1], lift), ...pts.map(p => faceToWorld(H, p[0], p[1], lift))];
    const pos = []; for (const v of vs) pos.push(v.x, v.y, v.z); const idx = []; for (let i = 0; i < pts.length; i++) idx.push(0, 1 + i, 1 + (i + 1) % pts.length);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 6; K.root.add(m); extras.push(m); }
  function addPupils(J, emo, look = [0, 0]) { const H = headFrame(J), p = DOTS_P[emo] || DOTS_P.serious, R = 0.031 * (p.er || 1), cy = 0.01, ry = R * 1.08, lid = p.lid || 0;
    for (const sd of [-1, 1]) { const cx = sd * 0.07, lidAt = u => cy + ry - 2 * ry * lid + (u - cx) * sd * -(p.lt || 0) * 0.6;
      const top = Math.min(cy + ry, lidAt(cx)), bot = cy - ry, h = top - bot, rp = Math.min(R * 0.56, h * 0.47), vc = bot + h * 0.5 - h * 0.04 + look[1] * R * 0.25, uc = cx - sd * 0.004 + look[0] * R * 0.3;
      const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; let u = uc + Math.cos(a) * rp, v = vc + Math.sin(a) * rp * 1.08; v = Math.min(v, lidAt(u) - 0.001);
        const du = (u - cx) / R, dv = (v - cy) / ry, dd = Math.hypot(du, dv); if (dd > 0.93) { u = cx + (u - cx) * 0.93 / dd; v = cy + (v - cy) * 0.93 / dd; } pts.push([u, v]); }
      fanMesh(H, pts, 0.0052, pupilMat);
      const g = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.push([uc + sd * rp * 0.35 + Math.cos(a) * rp * 0.26, vc + rp * 0.3 + Math.sin(a) * rp * 0.26]); }
      if (vc + rp * 0.56 < lidAt(uc)) fanMesh(H, g, 0.0058, glintMat); } }
  const EMO = { serious: 'serious', angry: 'angry', determined: 'determined', smug: 'smug', surprised: 'surprised', sad: 'sad' };
  function pose(t, P, emo, X, Y, yaw) {
    for (const m of extras) { m.removeFromParent(); m.geometry.dispose(); } extras = [];
    const p = Object.assign({ shrug: 0, slump: 0, hy: 0, roll: 0, LFz: 0, RFz: 0, hyw: 0, hr: 0, hp: 0 }, JSON.parse(JSON.stringify(P)));
    K.root.position.set(X, Y, 0); K.root.rotation.set(0, 0, yaw); K.root.updateMatrixWorld(true);
    const e = EMO[emo] || 'serious'; const J = K.update(0, { time: 14.8, pose: p, emotion: e }); JJ = J; restyle(); addPupils(J, e); return J; }
  // ---- light rim inside the silhouette + dark outline outside (approved look), from a depth-correct hero mask
  const blackM = new THREE.MeshBasicMaterial({ color: 0x000000 }), whiteM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  let RT = null, BUF = null, mk = null, tmp = null, img = null;
  function rim(gl, cam, g, W, H, o = {}) {
    if (!K.root.visible) return;
    if (!RT) { RT = new THREE.WebGLRenderTarget(W, H); BUF = new Uint8Array(W * H * 4); mk = document.createElement('canvas'); mk.width = W; mk.height = H; tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; img = mk.getContext('2d').createImageData(W, H); }
    const own = new Set(); K.root.traverse(o => own.add(o));
    const saved = []; scene.traverse(ob => { if (!ob.visible) return; const m = ob.material; if (!m) { if (ob.isPoints || ob.isLine || ob.isSprite) { ob.visible = false; saved.push([ob, null, 1]); } return; }
      const tr = ob.isPoints || ob.isLine || ob.isSprite || [].concat(m).some(x => x && (x.transparent || x.blending === THREE.AdditiveBlending || x.side === THREE.BackSide));
      if (tr) { ob.visible = false; saved.push([ob, null, 1]); return; }
      saved.push([ob, m, 0]); ob.material = own.has(ob) ? whiteM : blackM; });
    const bg = scene.background, fog = scene.fog, cc = gl.getClearColor(new THREE.Color()), ca = gl.getClearAlpha();
    scene.background = null; scene.fog = null; gl.setClearColor(0x000000, 1); gl.setRenderTarget(RT); gl.clear(); gl.render(scene, cam); gl.readRenderTargetPixels(RT, 0, 0, W, H, BUF); gl.setRenderTarget(null);
    scene.background = bg; scene.fog = fog; gl.setClearColor(cc, ca); for (const [ob, m, hid] of saved) { if (hid) ob.visible = true; else ob.material = m; }
    const d = img.data; let any = 0; for (let y = 0; y < H; y++) { const sy = (H - 1 - y) * W * 4, dy = y * W * 4; for (let x = 0; x < W * 4; x += 4) { const v = BUF[sy + x] > 127 ? 255 : 0; any |= v; d[dy + x] = d[dy + x + 1] = d[dy + x + 2] = 255; d[dy + x + 3] = v; } }
    if (!any) return; const mc = mk.getContext('2d'); mc.putImageData(img, 0, 0);
    const tc = tmp.getContext('2d'), RR = o.rim ?? Math.max(2, Math.round(3 * W / 1280)), OL = o.ol ?? Math.max(1, Math.round(2 * W / 1280));
    const ring = r => { const out = []; for (let a = 0; a < 16; a++) out.push([Math.round(Math.cos(a / 16 * 6.2832) * r), Math.round(Math.sin(a / 16 * 6.2832) * r)]); return out; };
    // rim = mask minus eroded mask
    tc.globalCompositeOperation = 'copy'; tc.drawImage(mk, 0, 0); tc.globalCompositeOperation = 'destination-in'; for (const [dx, dy] of ring(RR)) tc.drawImage(mk, dx, dy);
    tc.globalCompositeOperation = 'xor'; tc.drawImage(mk, 0, 0); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = o.rimCol || '#d6dcee'; tc.fillRect(0, 0, W, H);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(tmp, 0, 0);
    // dark outline = dilated mask minus mask
    tc.globalCompositeOperation = 'copy'; tc.drawImage(mk, 0, 0); tc.globalCompositeOperation = 'source-over'; for (const [dx, dy] of ring(OL)) tc.drawImage(mk, dx, dy);
    tc.globalCompositeOperation = 'destination-out'; tc.drawImage(mk, 0, 0); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = '#07060b'; tc.fillRect(0, 0, W, H);
    g.drawImage(tmp, 0, 0); g.restore();
  }
  return { K, pose, rim };
}
