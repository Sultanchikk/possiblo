// src/scene/ContactAudit.js: measured contact, never guessed (user 2026-12-18: "the cup went through the hand and through the pipe;
// when I set a coordinate the engine must say 'you can't go there' or put it a little further; a touch must touch, not pass through").
// Plan (docs/MODULE_RULES.md):
//  a) sdfOf(mesh): (the mesh's matrixWorld must be current: callers update it) a signed distance function in world metres for any solid prop: capped cylinder for CylinderGeometry (axis found from
//     the baked bounding box), oriented box for everything else; non-uniform scale is honoured on boxes;
//  b) handPoints(o, s) / bodyPoints(actor): the real world vertices of the posed meshes (palm, thumb, finger segments, nails, cuff; or
//     every mesh of the actor), not one joint per finger: the previous QA measured one point per finger and missed a palm 4 cm inside a cup;
//  c) depth(points, sdf) -> { worst, byPart }: penetration per mesh part (> tol);
//  d) sweep(t0, t1, poseFn, pairs) -> intervals [{ a, b, part, t0, t1, max }]: the authoring audit; every frame of a shot is posed
//     with poseFn(T) and every declared pair is measured; printed as readable lines ("s2 3.47-3.60 s: K glL inside cup by 3.8 cm");
//  e) pure functions of the posed frame; no core edits; no signature changes.
const ContactAudit = (() => {
  const V = () => new THREE.Vector3();
  function sdfOf(mesh, pad = 0) {
    const g = mesh.geometry; if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox, h = bb.getSize(V()).multiplyScalar(.5), c0 = bb.getCenter(V());
    const isCyl = g.type === 'CylinderGeometry' || (g.parameters && g.parameters.radiusTop !== undefined);
    let axis = -1, r = 0;
    if (isCyl) { const e = [h.x, h.y, h.z]; for (let i = 0; i < 3; i++) { const o = e.filter((_, j) => j !== i); if (Math.abs(o[0] - o[1]) < 1e-4) { axis = i; r = o[0]; } } }
    const inv = new THREE.Matrix4(), sc = V(), q = V();
    const last = new Float64Array(16).fill(NaN);   // the inverse is cached until the mesh's world matrix changes (fits call this millions of times)
    const f = p => {
      const E = mesh.matrixWorld.elements; let same = true; for (let i = 0; i < 16; i++) if (E[i] !== last[i]) { same = false; break; }
      if (!same) { last.set(E); inv.copy(mesh.matrixWorld).invert(); sc.setFromMatrixScale(mesh.matrixWorld); }
      q.copy(p).applyMatrix4(inv).sub(c0);
      if (axis >= 0) { const a = ['x', 'y', 'z'][axis], o = ['x', 'y', 'z'].filter(k => k !== a), s = sc[o[0]];
        const dr = Math.hypot(q[o[0]], q[o[1]]) * s - r * s, dz = (Math.abs(q[a]) - h[a]) * sc[a];
        return Math.min(Math.max(dr, dz), 0) + Math.hypot(Math.max(dr, 0), Math.max(dz, 0)) - pad; }
      const dx = (Math.abs(q.x) - h.x) * sc.x, dy = (Math.abs(q.y) - h.y) * sc.y, dz = (Math.abs(q.z) - h.z) * sc.z;
      return Math.min(Math.max(dx, dy, dz), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0)) - pad;
    };
    f.mesh = mesh; f.kind = axis >= 0 ? 'cyl' : 'box'; return f;
  }
  function meshPoints(m, part, out, step = 1) {
    if (!m || !m.isMesh || !m.visible || !m.geometry.attributes.position) return out; m.updateMatrixWorld(true);
    const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i += step) out.push({ p: V().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld), part });
    return out;
  }
  const HAND = /^(gl|th|th2|f\d[ab]|nl\d|gcf)$/;
  function handPoints(o, s) { const out = []; for (const k in o) if (k.endsWith(s) && HAND.test(k.slice(0, -1))) meshPoints(o[k], k, out); return out; }
  function bodyPoints(a, skip = () => false) { const out = [], seen = new Set();
    for (const k in a.o) { const m = a.o[k]; if (!m || !m.traverse || skip(k)) continue; m.traverse(x => { if (x.isMesh && !seen.has(x)) { seen.add(x); meshPoints(x, k, out, Math.max(1, Math.floor((x.geometry.attributes.position?.count || 0) / 120))); } }); }
    return out; }
  function depth(pts, sdf, tol = .003, shift = null) { const byPart = {}; let worst = 0; const t = V();
    for (const { p, part } of pts) { const d = -sdf(shift ? t.copy(p).sub(shift) : p); if (d > tol) { if (!byPart[part] || byPart[part] < d) byPart[part] = d; if (d > worst) worst = d; } }
    return { worst, byPart }; }
  // d) pairs: [{ name, points: () => pts, sdf, skip: T => bool }]
  function sweep(t0, t1, poseFn, pairs, fps = 30, tol = .004) {
    const open = new Map(), out = [];
    for (let f = Math.round(t0 * fps); f < Math.round(t1 * fps); f++) { const T = f / fps; poseFn(T);
      const now = new Set();
      for (const pr of pairs) { if (pr.skip && pr.skip(T)) continue; const r = depth(pr.points(), pr.sdf, tol);
        for (const part in r.byPart) { const k = pr.name + '|' + part; now.add(k); const e = open.get(k);
          if (e) { e.t1 = T; e.max = Math.max(e.max, r.byPart[part]); } else open.set(k, { pair: pr.name, part, t0: T, t1: T, max: r.byPart[part] }); } }
      for (const [k, e] of open) if (!now.has(k)) { out.push(e); open.delete(k); } }
    for (const e of open.values()) out.push(e);
    return out; }
  const fmt = (e, shot = '') => `${shot}${shot ? ' ' : ''}${e.t0.toFixed(2)}-${e.t1.toFixed(2)} s: ${e.part} inside ${e.pair} by ${(e.max * 100).toFixed(1)} cm`;
  return { sdfOf, meshPoints, handPoints, bodyPoints, depth, sweep, fmt };
})();
