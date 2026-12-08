// c7 pose data for assets that come through stubs (kept here so the stub keeps the bare contract signature).
// Exosuit poses (copied from c6's work in progress: EXO.idle and the walk cycle).
export const EXO = {
  idle: { shL: [0.1, 0, -0.12], shR: [0.1, 0, 0.12], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], knL: [0.15, 0, 0], knR: [0.15, 0, 0], hipL: [-0.12, 0, 0], hipR: [-0.12, 0, 0], anL: [-0.03, 0, 0], anR: [-0.03, 0, 0], y: -0.03 },
};
export function exoWalk(ph, amp = 1) {
  const s = Math.sin(ph), c = Math.cos(ph), P = JSON.parse(JSON.stringify(EXO.idle));
  P.hipL = [-0.12 - 0.35 * s * amp, 0, 0]; P.hipR = [-0.12 + 0.35 * s * amp, 0, 0];
  P.knL = [0.15 + 0.45 * Math.max(0, c) * amp, 0, 0]; P.knR = [0.15 + 0.45 * Math.max(0, -c) * amp, 0, 0];
  P.shL = [0.1 + 0.18 * s * amp, 0, -0.12]; P.shR = [0.1 - 0.18 * s * amp, 0, 0.12]; P.waist = [0, 0.06 * s * amp, 0]; P.y = -0.03 - 0.05 * Math.abs(c) * amp; return P;
}
