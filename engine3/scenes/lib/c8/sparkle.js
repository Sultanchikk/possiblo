// c8: twinkling sun glints on the water for views that look down at the sea (the sea shader only glints along the sun path).
import * as K from '/core/kit.js';
export function sparkles(E, c, { n = 260, R = 14, size = 0.07, col = '#fff1cc', seed = 3 } = {}) {
  const P = E.addParticles(n, { col, col2: '#ffd89a', additive: true, soft: 0.3 }), r = K.rnd(seed), q = [];
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = R * Math.sqrt(r()); q.push([c.x + Math.cos(a) * d * 1.3, c.z + Math.sin(a) * d, r() * 6.283, 3 + r() * 5, size * (0.5 + r())]); }
  return { update(t) { for (let i = 0; i < n; i++) { const [x, z, ph, w, s] = q[i]; const v = Math.max(0, Math.sin(t * w + ph)); P.pos[i * 3] = x; P.pos[i * 3 + 1] = 0.08; P.pos[i * 3 + 2] = z; P.size[i] = s; P.alpha[i] = Math.pow(v, 10) * 0.9; } P.commit(); } };
}
