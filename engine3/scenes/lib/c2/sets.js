// Chunk 2 shot setups shared by several shots: the kitchen by day (breakfast) and by night (upload), lights, badges, screens.
import * as K from '/core/kit.js'; import { house, laptop, PLAN } from '/scenes/lib/c2/house.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js';
import { kiritoKid, KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export { PLAN };

/** Helix lab badge on a lanyard, hung on an adult's chest */
export function badge(a, { photo = false } = {}) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 360; const g = cv.getContext('2d');
  g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#1f5f8a'; g.fillRect(0, 0, 256, 70);
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, x = 40 + t * 70, y = 35 + Math.sin(t * 6.28 * 1.5) * 18; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, x = 40 + t * 70, y = 35 - Math.sin(t * 6.28 * 1.5) * 18; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('HELIX', 120, 48);
  g.fillStyle = '#c8ccd4'; g.fillRect(28, 100, 110, 140); g.fillStyle = '#8a6a5a'; g.beginPath(); g.arc(83, 155, 30, 0, 7); g.fill(); g.fillRect(48, 190, 70, 50);
  g.fillStyle = '#2a2f3a'; g.font = 'bold 22px sans-serif'; g.fillText('GENETICS', 28, 280); g.font = '18px monospace'; g.fillText('LAB 4  ACCESS B', 28, 310);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const grp = new THREE.Group(); a.J.chest.add(grp); const cy = a.J.chest.position; grp.position.set(0.05, -0.08, 0.115);
  const card = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.08, 0.003), K.toon('#f4f6f8', '#9aa0aa'))); grp.add(card);
  const face = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.078), K.toon('#000', '#000', { uniforms: { uT: { value: tex } }, decl: 'uniform sampler2D uT;', post: 'col = texture(uT, vUv).rgb * (0.55 + 0.45 * max(dot(N, uSunL), 0.0) + 0.25);' })));
  face.position.z = 0.0018; grp.add(face);
  const cord = K.toon('#1f5f8a', '#0c2a40'); for (const s of [-1, 1]) { const c = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.15, 5), cord)); c.position.set(-0.03 * s, 0.075, -0.004); c.rotation.z = s * 0.4; c.rotation.x = -0.45; grp.add(c); }
  return grp;
}

/** seat an adult on a chair: root at the chair, facing `ry`, hips at seat height */
export function seat(a, x, z, ry, pose = ADULT_POSES.sit, seatY = 0.5) {
  a.set(pose); a.root.position.set(x, 0, z); a.root.rotation.y = ry; a.root.updateMatrixWorld(true); const v = new THREE.Vector3(); a.J.hips.getWorldPosition(v); a.root.position.y += seatY + 0.04 - v.y; a.root.updateMatrixWorld(true);
}

/** the kitchen with the family. day: breakfast (sun through the window), night: the upload (one warm pendant lamp + the cold laptop). */
export function kitchen(E, { night = false, kid = true, screenDraw = null } = {}) {
  const { G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false;
  Object.assign(SKY, { under: true, top: K.hex(night ? '#0e1119' : '#cfd8e0'), deep: K.hex(night ? '#0e1119' : '#cfd8e0'), hor: K.hex(night ? '#0e1119' : '#cfd8e0'), glowA: 0, cover: 0 });
  G.uFogStart.value = 50; G.uFogEnd.value = 100; G.uFogMax.value = 0; G.uFogH.value = 1e9;
  const [tx, ty, tz] = PLAN.table;
  if (night) { G.uSunL.value.set(-0.6, 0.5, 0.4).normalize(); G.uSunI.value = 0.22; G.uAmb.value = 0.0;
    G.uNPL.value = 2; G.uPL.value[0].set(tx, 1.62, tz); G.uPLc.value[0].set(1, 0.78, 0.48); G.uPLr.value[0] = 3.4;
    G.uPL.value[1].set(tx - 0.2, 0.98, tz - 0.02); G.uPLc.value[1].set(0.45, 0.68, 1.0); G.uPLr.value[1] = 1.1;
    Object.assign(INK, { col: K.hex('#140c18'), far: K.hex('#140c18'), near: 3, farD: 20, width: 2.0 }); GLOW.amount = 0.45; GLOW.thresh = 0.85; GLOW.tint = K.hex('#ffd9a0'); }
  else { G.uSunL.value.set(-0.85, 0.42, 0.3).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.12; G.uNPL.value = 0;
    Object.assign(INK, { col: K.hex('#2b1c24'), far: K.hex('#2b1c24'), near: 3, farD: 20, width: 2.0 }); GLOW.amount = 0.25; GLOW.thresh = 0.9; GLOW.tint = K.hex('#fff0d0'); }
  const H = house(E, { night });
  const lt = laptop(E.scene, screenDraw || ((g, w, h) => { g.fillStyle = '#0c1a26'; g.fillRect(0, 0, w, h); }));
  lt.grp.position.set(tx - 0.1, ty, tz + 0.12); lt.scr.update(0);
  const dad = adult(E.scene, 'dad'), mom = adult(E.scene, 'mom');
  seat(dad, tx - 0.35, tz + 0.66, Math.PI, ADULT_POSES.type); seat(mom, tx + 0.3, tz + 0.66, Math.PI);
  if (!night) { badge(dad); badge(mom); }
  dad.face({ look: [0, -0.4] }); mom.face({ look: [-0.5, -0.4] });
  let k = null; if (kid) { k = kiritoKid(E.scene, { outfit: night ? 'pj' : 'day' }); }
  // steam from a mug
  const mug = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 18), K.toon('#e8e2d8', '#8d8794'))); mug.position.set(tx + 0.42, ty + 0.05, tz + 0.3); E.scene.add(mug);
  return { H, lt, dad, mom, kid: k, mug, tx, ty, tz };
}

/** a deep-water drone feed on a canvas (used on the laptop screen when seen from afar) */
export function drawFeed(g, w, h, t, { depth = 8000, label = 'HELIX DRONE 7  //  CAM 2' } = {}) {
  const gr = g.createRadialGradient(w * 0.5, h * 0.55, 20, w * 0.5, h * 0.55, w * 0.7); gr.addColorStop(0, '#2d5a5e'); gr.addColorStop(1, '#031013'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = K.rnd(5); g.fillStyle = 'rgba(200,240,230,0.5)'; for (let i = 0; i < 160; i++) { const x = (R() * w + t * 30 * (0.5 + R())) % w, y = (R() * h + t * 12) % h; g.fillRect(x, y, 2, 2); }
  g.fillStyle = 'rgba(10,25,25,0.85)'; g.beginPath(); g.ellipse(w * 0.52 + Math.sin(t) * 10, h * 0.55, 60, 18, 0.3, 0, 7); g.fill();
  g.fillStyle = '#9fe8d8'; g.font = 'bold 30px monospace'; g.fillText(label, 30, 50); g.fillText('DEPTH  -' + depth.toLocaleString('en-US') + ' M', 30, h - 40);
  g.fillStyle = '#ff5050'; g.beginPath(); g.arc(w - 60, 45, 10, 0, 7); g.fill(); g.fillStyle = '#9fe8d8'; g.fillText('REC', w - 140, 55);
  g.fillStyle = 'rgba(0,0,0,0.2)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2);
}

/** close-up forearm + hand for inserts (rigid, posed by hand). a: the adult (for skin and sleeve colours). returns {grp, hand}
 *  The group's origin is the wrist; fingers point along -z, the palm faces down (-y). The sleeve runs back towards +z. */
import { hand as mkHand } from '/scenes/lib/c2/body.js';
export function insertArm(parent, a, { s = 1, curl = [0.25, 0.35, 0.45, 0.5], thumb = 0.3, sleeve = 0.32, spread = 0.1, bare = 0.2 } = {}) {   // bare: length of bare forearm before the cuff
  const grp = new THREE.Group(); parent.add(grp);
  const h = mkHand(a.skinM, { s, sc: 1.0, curl, thumb, spread }); const hg = new THREE.Group(); hg.add(h); hg.rotation.x = Math.PI / 2; grp.add(hg);
  const P = a.c.pal; const sm = K.toon(P.top[0], P.top[1], { mid: P.top[0] }), skin = a.skinM;
  const fa = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03 + 0.05 * bare, bare, 16), skin)); fa.rotation.x = Math.PI / 2; fa.position.z = bare / 2; grp.add(fa); const c0 = bare - 0.03;
  const sl = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, sleeve, 18), sm)); sl.rotation.x = Math.PI / 2; sl.position.z = c0 + sleeve / 2; grp.add(sl);
  const cf = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.008, 8, 20), sm)); cf.position.z = c0; grp.add(cf);
  return { grp, hand: hg };
}
