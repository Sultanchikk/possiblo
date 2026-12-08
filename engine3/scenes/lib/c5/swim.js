// Chunk 5 only: swim-kick cycle for swimmers (tribe stub / later lib/tribe.js, and Kirito). Same bone names as lib/kirito.js.
// The figure lies along +Z after root.rotation.x = +PI/2 (head toward +Z); scenes orient the root themselves.
export const SWIM = { neck: [-0.5, 0, 0], head: [-0.3, 0, 0], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] };
export function kick(P, t, { rate = 2.4, amp = 0.45, ph = 0 } = {}) {
  const s = Math.sin(t * rate * 6.283 + ph);
  P.set(Object.assign({}, SWIM, { hipL: [0.15 + amp * s, 0, 0.05], hipR: [0.15 - amp * s, 0, -0.05], knL: [0.35 + 0.3 * Math.max(0, -s), 0, 0], knR: [0.35 + 0.3 * Math.max(0, s), 0, 0],
    shL: [-2.75, 0, 0.25 + 0.1 * s], shR: [-2.75, 0, -0.25 - 0.1 * s] }));
}
