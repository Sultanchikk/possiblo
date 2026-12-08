// c2 s30-s48: the night. The upload screen, the night kitchen with Kirito in the doorway, the silent hallway scene
// (headlight sweep and shadow silhouettes as wall decals, the door leaf he hides behind), and the two men.
import * as K from '/core/kit.js'; import { kitchen, PLAN } from '/scenes/lib/c2/sets.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export { PLAN };
/** the upload: a plain (invented) secure-mail client sending the files, bar stuck at pct */
export function drawUpload(g, w, h, t, pct = 34) {
  g.fillStyle = '#eef1f5'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b3a4e'; g.fillRect(0, 0, w, 64); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.fillText('SafeMail  -  Send', 30, 42);
  g.fillStyle = '#2b3a4e'; g.font = '26px sans-serif'; g.fillText('To:  newsdesk tips  (encrypted)', 40, 120); g.fillText('Subject:  Helix  -  trench population', 40, 165);
  const files = ['drone_cam2_full.mov', 'blood_panel_s7.pdf', 'ceo_memo.pdf', 'sample_log.xls']; g.font = '22px monospace';
  files.forEach((n, i) => { g.fillStyle = '#c9d2de'; g.fillRect(40, 200 + i * 52, 44, 40); g.fillStyle = '#2b3a4e'; g.fillText(n, 100, 228 + i * 52); });
  const x = 40, y = h - 170, bw = w - 80, p = pct / 100; g.fillStyle = '#c9d2de'; g.fillRect(x, y, bw, 44); g.fillStyle = '#2f7de0'; g.fillRect(x, y, bw * p, 44);
  const sh = (t * 0.6) % 1; const gr = g.createLinearGradient(x + bw * p * (sh - 0.2), 0, x + bw * p * sh, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0.45)'); g.fillStyle = gr; g.fillRect(x, y, bw * p * sh, 44);
  g.fillStyle = '#2b3a4e'; g.font = 'bold 40px sans-serif'; g.fillText('Uploading...  ' + pct + '%', x, y - 22); g.font = '22px sans-serif'; g.fillStyle = '#6a7a8e'; g.fillText('about 2 hours left', x, y + 80);
}
/** the night kitchen with Kirito in the doorway. returns kitchen() result + {kid placed} */
export const KID_DOOR = [1.32, 0, -2.3];
export function nightKitchen(E, { kid = true, doorA = 1.75 } = {}) {
  const S = kitchen(E, { night: true, kid, screenDraw: (g, w, h, t) => drawUpload(g, w, h, t) });
  E.G.uPLr.value[0] = 1.85; E.G.uPL.value[0].y = 1.45; S.H.door.rotation.y = doorA;   // lamp radius < distance to the back wall: a bigger radius drew a hard-edged light disc on the wall
  if (S.kid) { S.kid.set(KID_POSES.stand); S.kid.root.position.set(KID_DOOR[0] + 0.13, 0, KID_DOOR[2]); S.kid.ground(0); }
  return S;
}
/** kid holding the door frame (frame at x = 1.7, on his left = +x) */
export const KID_FRAME = { ...KID_POSES.stand, shR: [-0.12, 0, 0.1], elR: [-0.35, 0, 0], neck: [-0.08, 0, 0] };   // arms close to the body: a raised arm stretches the pajama mesh into a web between arm and hip
export const zeroPose = (a, P) => { for (const b of Object.values(a.J)) b.rotation.set(0, 0, 0); a.set(P); };

/** a flat decal on a wall: a soft-edged silhouette (dark, multiply-like) or a light patch (additive). draw(g, w, h) paints white on black. */
export function decal(scene, w, h, draw, { col = '#000000' } = {}) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = Math.min(1024, Math.round(256 * h / w)); const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.filter = 'blur(4px)'; g.fillStyle = '#fff'; draw(g, cv.width, cv.height);
  const tex = new THREE.CanvasTexture(cv);
  const m = K.flat(col, { ink: false, fog: false, uniforms: { uT: { value: tex }, uCut: { value: 0.5 } }, decl: 'uniform sampler2D uT; uniform float uCut;', post: 'if (texture(uT, vUv).r < uCut) discard;' });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); scene.add(me); me.cut = v => { m.uniforms.uCut.value = v; }; return me;
}
/** a man's silhouette (long, stretched by a low light): head, shoulders, body */
export function manShape(g, w, h, lean = 0) { g.save(); g.translate(w / 2, h); g.transform(1, 0, lean, 1, 0, 0);
  g.beginPath(); g.ellipse(0, -h * 0.9, w * 0.11, h * 0.06, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-w * 0.3, -h * 0.8); g.quadraticCurveTo(0, -h * 0.86, w * 0.3, -h * 0.8); g.lineTo(w * 0.24, -h * 0.4); g.lineTo(w * 0.14, 0); g.lineTo(-w * 0.14, 0); g.lineTo(-w * 0.24, -h * 0.4); g.closePath(); g.fill(); g.restore(); }
/** the two men (one in the guard style of Chunk 3) */
export function twoMen(E) { const a = adult(E.scene, 'man1'), b = adult(E.scene, 'man2'); for (const m of [a, b]) { zeroPose(m, ADULT_POSES.stand); for (const L of ['L', 'R']) m.setHand(L, { curl: [0.5, 0.6, 0.7, 0.75], thumb: 0.3, spread: 0.02 }); } return [a, b]; }
import { exterior } from '/scenes/lib/c2/exterior.js';
/** the house at night in the rain. car: the men's car in the drive with its headlights on */
export function nightExt(E, { car = false } = {}) {
  const { G, SKY, INK, GLOW, RAIN } = E;
  Object.assign(SKY, { under: false, top: K.hex('#0a0e1a'), hor: K.hex('#1c2436'), cloud: K.hex('#1a2030'), cloudShd: K.hex('#0e121c'), cover: 0.85, scale: 0.5, glowA: 0 });
  G.uSunL.value.set(0.3, 0.6, 0.6).normalize(); G.uSunI.value = 0.35; G.uAmb.value = 0.02; G.uFogCol.value = K.hex('#141a28'); G.uFogStart.value = 12; G.uFogEnd.value = 70; G.uFogMax.value = 0.75; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#05060c'), far: K.hex('#141a28'), near: 4, farD: 50, width: 1.7 }); GLOW.amount = 0.6; GLOW.thresh = 0.8; GLOW.tint = K.hex('#ffd9a0');
  Object.assign(RAIN, { on: true, angle: 0.15, density: 1.2, len: 0.4, speed: 3.2, alpha: 0.4 });
  const X = exterior(E, { night: true }); X.car.visible = car; X.car.rotation.y = 0;
  G.uNPL.value = car ? 3 : 1; G.uPL.value[0].set(0, -50, 0); G.uPLr.value[0] = 0.1;   // slot 0 parked: a window "spill" light near the front wall (z 3.5) drew a hard toon disc on it; the lit window itself carries the shot
  let beams = null; if (car) { for (const [i, x] of [[1, 5.6], [2, 6.8]]) { G.uPL.value[i].set(x, 0.8, 7.0); G.uPLc.value[i].set(1, 0.95, 0.8); G.uPLr.value[i] = 6; }
    beams = E.addBeams([5.6, 6.8].map(x => ({ from: [x, 0.72, 8.25], to: [x - 0.6, 0.1, 1.5], r0: 0.15, r1: 1.6 })), { col: '#fff2d0', intensity: 0.35 });
    E.addHalos([[5.6, 0.72, 8.26], [6.8, 0.72, 8.26]], { col: '#fff4dc', size: 0.5, intensity: 1.2 }); }
  return X;
}
/** the silent scene: the kitchen empty of the parents, the door leaf open into the hallway, Kirito hidden behind it.
 *  returns nightKitchen() + {hide: [x, z] where he stands, sweep(u) headlight patch on the far wall, shadows: [two man decals]} */
export const HIDE = [1.93, -2.72];
export function silent(E, { parents = false } = {}) {
  const S = nightKitchen(E, { doorA: -1.5 }); if (!parents) { S.dad.root.visible = false; S.mom.root.visible = false; }
  S.dad.root.position.y -= 50; S.mom.root.position.y -= 50; if (parents) { S.dad.root.position.y += 50; S.mom.root.position.y += 50; }
  const k = S.kid; zeroPose(k, KID_POSES.stand); k.root.position.set(HIDE[0], 0, HIDE[1]); k.root.rotation.y = Math.PI / 2; k.ground(0);
  const patch = decal(E.scene, 1.6, 0.9, (g, w, h) => { g.fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76); }, { col: '#e9d3a8' }); patch.position.set(-9, 1.4, -3.43);
  const shadows = [0, 1].map(i => { const d = decal(E.scene, 1.0, 2.3, (g, w, h) => manShape(g, w, h, -0.25), { col: '#2a2232' }); d.position.set(-9, 1.15, -3.42); return d; });
  return Object.assign(S, { sweep(u) { patch.position.x = -3.4 + u * 6.2; patch.scale.x = 1 + Math.sin(u * Math.PI) * 0.5; patch.visible = u > 0 && u < 1; }, shadows, patch });
}
