// Focus matte for depth of field in post (post/c2_dof.py): the in-focus subjects render flat white, everything else black.
// A shot exports build(E) as usual; its matte twin (c2_sNNm.js) sets E.MATTE = true before calling it, and the shot calls matte() at the end of build.
import * as K from '/core/kit.js'; const { THREE } = K;
export function matte(E, subjects, hide = []) {
  if (!E.MATTE) return false;
  const W = K.flat('#ffffff', { ink: false, fog: false }), B = K.flat('#000000', { ink: false, fog: false }), keep = new Set();
  for (const s of subjects) s.traverse(o => keep.add(o));
  E.scene.traverse(o => { if (o.isMesh || o.isSkinnedMesh) { o.material = keep.has(o) ? W : B; o.onBeforeRender = () => {}; } });
  Object.assign(E.SKY, { under: true, top: K.hex('#000000'), deep: K.hex('#000000'), hor: K.hex('#000000'), glowA: 0, cover: 0 });
  E.RAIN.on = false; E.GLOW.amount = 0; E.GLOW.on = false; E.INK.width = 0.001; E.INK.col = K.hex('#000000'); E.INK.far = K.hex('#000000');
  for (const p of hide) if (p) { p.size && p.size.fill(0); p.commit && p.commit(); }
  return true;
}
