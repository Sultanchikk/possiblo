// c8 dawn world: the hook's Helix platform/flagship (hookworld.js) in the sunrise look of hook_s31.js, calm sea, no rain.
// Extra c8 props: a satellite radome on a mast on the quarters roof. Sun low at glowPos (-400, 30, -900) direction.
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export const SUN = new THREE.Vector3(-400, 30, -900);
export const MAST = { x: -26, z: 14 };        // on the quarters roof (roof top y = deckY + 15.7)
export function dawn(E, opts = {}) {
  const { G, SKY, RAIN, GLOW, INK } = E;
  const W = world(E, Object.assign({ sea: { lit: '#6a6f95', mid: '#4a5078', shadow: '#2c3155', foam: '#8a86b4', glint: '#ffd89a', glintPos: SUN.toArray(), amp: opts.amp ?? 0.3 },
    extra: (M, R) => { const y0 = R.deckY + 15.7, { x, z } = MAST; const white = K.toon('#eef0f4', '#9a9cb4', { mid: '#c9cbd8' });
      K.cyl([x, y0 + 3, z], 0.25, 6, M.steel || white, null, 12); for (const s of [-1, 1]) K.bar([x + s * 1.6, y0, z - 1.2], [x, y0 + 4.5, z], 0.1, M.steel || white);
      K.cyl([x, y0 + 6.1, z], 1.25, 0.25, white, null, 24); K.sphere([x, y0 + 7.3, z], 1.35, white, [1, 1.05, 1], 28);                  // radome
      K.bar([x, y0 + 6.2, z], [x + 2.2, y0 + 6.2, z], 0.06, white); K.box([x + 2.3, y0 + 6.2, z], [0.15, 0.6, 0.15], white);            // whip antenna mount
      if (opts.extra) opts.extra(M, R); } }, opts.world || {}));
  seaLook(W.sea.mat);
  Object.assign(SKY, { top: K.hex('#3c4a7c'), hor: K.hex('#ffb27a'), cloud: K.hex('#d98a7a'), cloudShd: K.hex('#7a5a7a'), cover: 0.25, glowPos: SUN.clone(), glowCol: K.hex('#ffd39a'), glowA: 1.0, glowW: 160, under: false });
  RAIN.on = false; G.uFogCol.value = K.hex('#e9a98a'); G.uFogStart.value = 120; G.uFogEnd.value = 1600; G.uFogMax.value = 0.7; G.uFogH.value = 1e9;
  G.uSunL.value.set(-0.35, 0.18, -0.9).normalize(); G.uSunI.value = 0.85; GLOW.amount = 0.8; GLOW.tint = K.hex('#ffd6a0'); Object.assign(INK, { col: K.hex('#2b1830'), far: K.hex('#7a5070') });
  for (let i = 0; i < G.uNPL.value; i++) G.uPLr.value[i] = 25;                // floodlights still on, weaker in daylight
  return W;
}

// dawn sea: ripple facets reflect the sky (lavender overhead -> peach toward the horizon, more at grazing angles), a glitter path toward the sun.
// Banded (step), so it stays toon. Patches the shared ocean material's fragment source before its first compile; front face only.
export function seaLook(mat, o = {}) {
  if (mat.userData.c8sea) return; mat.userData.c8sea = true;
  mat.uniforms.uRTop = { value: K.hex(o.top || '#8580b0') }; mat.uniforms.uRHor = { value: K.hex(o.hor || '#ffb98a') }; mat.uniforms.uRAmt = { value: o.amt ?? 0.32 };
  const hook = 'if (!gl_FrontFacing) {';
  if (!mat.fragmentShader.includes(hook)) return;
  mat.fragmentShader = mat.fragmentShader.replace('void main(){', 'uniform vec3 uRTop, uRHor; uniform float uRAmt;\nvoid main(){').replace(hook, `if (gl_FrontFacing) {
        float fr = pow(1.0 - clamp(dot(V, N), 0.0, 1.0), 3.0);
        vec3 refl = mix(uRTop, uRHor, smoothstep(0.45, 0.02, Rf.y));
        float rp = fbm(vWPos.xz * vec2(0.45, 1.5) + vec2(uTime * 0.04, uTime * 0.22));
        col = mix(col, refl, clamp(uRAmt + fr * 0.8, 0.0, 0.9) * step(0.52, rp));
        float sp = pow(max(dot(Rf, normalize(uGlintPos - vWPos)), 0.0), 50.0) * step(0.62, vn(vWPos.xz * vec2(2.5, 6.0) + uTime * 1.5));
        if (sp > 0.3) col = mix(col, uGlint, 0.85); }
      ` + hook);
}
