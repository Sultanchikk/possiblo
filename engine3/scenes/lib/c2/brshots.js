// c2 s16-s29 helpers: camera moves, the CEO's poses, a walk cycle, lip-sync offsets, the flippable badge with the family photo.
import * as K from '/core/kit.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { LIPS } from '/scenes/lib/c2/lips_c2.js'; import { lipAt } from '/scenes/lib/c2/body.js'; const { THREE } = K;
export const V3 = (a) => new THREE.Vector3(...a);
/** camera: lerp position and target from A to B over u (eased) */
export function camMove(camera, [p0, l0], [p1, l1], u, fov) { const e = K.ease(Math.min(1, Math.max(0, u))); camera.fov = fov; camera.updateProjectionMatrix();
  camera.position.lerpVectors(V3(p0), V3(p1), e); camera.lookAt(V3(l0).lerp(V3(l1), e)); camera.updateMatrixWorld(); }
/** the CEO seated, hands on the report (read) or sitting back (back); k blends read -> back */
export function ceoSit(k = 0, head = [0, 0, 0]) { const m = (a, b) => a + (b - a) * k;
  return { ...ADULT_POSES.sit, spine: [m(0.15, -0.08), 0, 0], neck: [m(0.15, 0.0) + head[0], head[1], head[2]], shL: [m(-0.9, -0.35), 0, m(0.15, 0.1)], shR: [m(-0.9, -0.35), 0, m(-0.15, -0.1)], elL: [m(-0.6, -1.25), 0, 0], elR: [m(-0.6, -1.25), 0, 0] }; }
/** standing walk cycle, phase ph (radians), amplitude a */
export function walk(ph, a = 1, extra = {}) { const s = Math.sin(ph), c = Math.cos(ph);
  return { ...ADULT_POSES.stand, hipL: [-0.38 * s * a, 0, 0], hipR: [0.38 * s * a, 0, 0], knL: [Math.max(0, c) * 0.6 * a + 0.05, 0, 0], knR: [Math.max(0, -c) * 0.6 * a + 0.05, 0, 0],
    shL: [0.25 * s * a, 0, -0.06], shR: [-0.25 * s * a, 0, 0.06], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], spine: [0.03, Math.sin(ph) * 0.04 * a, 0], ...extra }; }
/** mouth opening of a line: chunk-local shot start, line placement (s), frame */
export const lip = (key, shotT0, placeT, f) => lipAt(LIPS[key], (shotT0 - placeT) * 30 + f);
export const blinkAt = (f, at) => at.some(b => f >= b && f < b + 3) ? 1 : 0;

function drawFamily(g, w, h) {    // a tiny family snapshot on a beach: Dad (glasses), Kirito (10) in the middle, Mom (bun)
  const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#8cc8f0'); sk.addColorStop(0.55, '#cfeaf6'); sk.addColorStop(0.56, '#3a9ac0'); sk.addColorStop(0.66, '#5ab4d0'); sk.addColorStop(0.67, '#f0dcb0'); sk.addColorStop(1, '#e8cc98'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
  const person = (x, hh, skin, top, hair, opt = {}) => { const y = h * 0.98; g.fillStyle = top; g.beginPath(); g.ellipse(x, y - hh * 0.32, hh * 0.17, hh * 0.32, 0, 0, 7); g.fill();
    g.fillStyle = skin; g.beginPath(); g.arc(x, y - hh * 0.74, hh * 0.12, 0, 7); g.fill(); g.fillStyle = hair; g.beginPath(); g.arc(x, y - hh * 0.78, hh * 0.125, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    if (opt.bun) { g.beginPath(); g.arc(x, y - hh * 0.9, hh * 0.06, 0, 7); g.fill(); }
    if (opt.spiky) { for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * hh * 0.045 - hh * 0.03, y - hh * 0.82); g.lineTo(x + k * hh * 0.05, y - hh * 0.93); g.lineTo(x + k * hh * 0.045 + hh * 0.03, y - hh * 0.82); g.fill(); } }
    if (opt.glasses) { g.strokeStyle = '#111'; g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * hh * 0.045, y - hh * 0.75, hh * 0.03, 0, 7); g.stroke(); } }
    g.fillStyle = '#1a1010'; for (const s of [-1, 1]) g.fillRect(x + s * hh * 0.045 - 1, y - hh * 0.75, 3, 3);
    g.strokeStyle = '#1a1010'; g.lineWidth = 2; g.beginPath(); g.arc(x, y - hh * 0.71, hh * 0.04, 0.2, Math.PI - 0.2); g.stroke(); };
  person(w * 0.24, h * 0.95, '#7a4e36', '#3e7a4a', '#151010', { glasses: true }); person(w * 0.76, h * 0.88, '#b4805c', '#8a2a3a', '#2a1a14', { bun: true }); person(w * 0.5, h * 0.62, '#3a2f47', '#e0a63a', '#121018', { spiky: true });
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(0, 0, w, h);
}
function drawBadgeFront(g, w, h) {
  g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f5f8a'; g.fillRect(0, 0, w, 70); g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('HELIX', 120, 48);
  g.strokeStyle = '#fff'; g.lineWidth = 6; for (const sg of [1, -1]) { g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, x = 40 + t * 70, y = 35 + sg * Math.sin(t * 6.28 * 1.5) * 18; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.fillStyle = '#c8ccd4'; g.fillRect(28, 100, 110, 140); g.fillStyle = '#b4805c'; g.beginPath(); g.arc(83, 150, 28, 0, 7); g.fill(); g.fillStyle = '#2a1a14'; g.beginPath(); g.arc(83, 140, 29, Math.PI, 0); g.fill(); g.beginPath(); g.arc(83, 112, 12, 0, 7); g.fill();
  g.fillStyle = '#8a2a3a'; g.fillRect(50, 190, 66, 50); g.fillStyle = '#2a2f3a'; g.font = 'bold 22px sans-serif'; g.fillText('GENETICS', 28, 280); g.font = '18px monospace'; g.fillText('LAB 4  ACCESS B', 28, 310);
}
const texOf = (w, h, d) => { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
/** a hand-held badge: front = Helix ID, back = a holder with the family photo clipped in. Card 5.5 x 8 cm, origin at the card centre, front faces +z. */
export function badgeCard(parent) {
  const g = new THREE.Group(); parent.add(g); const lit = 'col = texture(uT, vUv).rgb * (0.5 + 0.5 * max(dot(N, uSunL), 0.0) + 0.3);';
  const tm = t => K.toon('#000', '#000', { uniforms: { uT: { value: t } }, decl: 'uniform sampler2D uT;', post: lit });
  g.add(K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.084, 0.004), K.toon('#dfe6ee', '#8a96a6'))));
  const f = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.078), tm(texOf(256, 360, drawBadgeFront)))); f.position.z = 0.0022; g.add(f);
  const b = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.044, 0.034), tm(texOf(360, 280, drawFamily)))); b.position.set(0, -0.012, -0.0024); b.rotation.y = Math.PI; g.add(b);
  const clip = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.006), K.toon('#c8ccd4', '#5a606c', { post: `{ vec3 V = normalize(cameraPosition - vWPos); col += vec3(1.0) * pow(max(dot(reflect(-uSunL, N), V), 0.0), 30.0); }` }))); clip.position.set(0, 0.044, 0); g.add(clip);
  const cord = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.3, 6), K.toon('#1f5f8a', '#0c2a40'))); cord.position.set(0, 0.2, 0); g.add(cord);
  return g;
}
/** s23-s29 blocking: Mom one step into the room, the CEO standing beside her (after his walk in s25) */
export const MOM_AT = [-4.95, 0, 0.32], CEO_AT = [-4.5, 0, 1.0];
export function standParents(S) { pose(S.mom, ADULT_POSES.stand); S.mom.root.position.set(...MOM_AT); S.mom.ground(0); }
export function ceoStand(S, extra = {}) { const c = S.ceo; pose(c, { ...ADULT_POSES.stand, ...extra }); c.root.position.set(...CEO_AT); c.root.rotation.y = Math.atan2(MOM_AT[0] - CEO_AT[0], MOM_AT[2] - CEO_AT[2]); c.ground(0); }
/** set a full pose: zero every bone first (rig.set only touches the bones it is given) */
export const pose = (a, P) => { for (const b of Object.values(a.J)) b.rotation.set(0, 0, 0); a.set(P); };
