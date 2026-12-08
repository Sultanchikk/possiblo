// c3 s04 (1.6 s): medium, from the deck up at the bridge window, long lens, static with a tiny drift. The CEO behind the glass,
// coffee in hand, steam fogging the window. The bridge is a glazed bay on the quarters' top floor (built here).
import * as K from '/core/kit.js'; import { night } from '/scenes/lib/c3/night.js'; const { THREE } = K;
import { ceo, ADULT_POSES } from '/scenes/lib/ceo.js';
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const W = night(E); const r = K.rnd(4);
  const BX = -24.5, BY = 43.0, BZ = 21.0, BW = 5.0, BH = 3.0, BD = 2.2;                   // bay: floor at BY, glass at BZ + BD
  const wall = K.toon('#cfd2d8', '#5b6170'), inner = K.toon('#3b3a40', '#17161b', { mid: '#29282e' }), frameM = K.toon('#2c3038', '#101217');
  K.box([BX, BY - 0.15, BZ + BD / 2], [BW + 0.4, 0.3, BD + 0.2], wall); K.box([BX, BY + BH + 0.15, BZ + BD / 2], [BW + 0.4, 0.3, BD + 0.2], frameM);
  for (const s of [-1, 1]) K.box([BX + s * (BW / 2 + 0.1), BY + BH / 2, BZ + BD / 2], [0.2, BH, BD + 0.2], wall);
  K.box([BX, BY + BH / 2, BZ + 0.1], [BW, BH, 0.2], inner);                                                   // back wall of the bay
  for (let i = 0; i <= 3; i++) K.box([BX - BW / 2 + i * BW / 3, BY + BH / 2, BZ + BD + 0.02], [0.08, BH, 0.08], frameM);   // mullions
  K.box([BX, BY + 1.05, BZ + BD + 0.02], [BW, 0.06, 0.08], frameM);
  K.box([BX + 1.3, BY + 0.5, BZ + 0.6], [1.6, 1.0, 0.8], frameM);                                              // a console
  K.flush(scene);
  const c = ceo(scene); c.root.position.set(BX - 0.4, BY, BZ + BD - 0.55); c.root.rotation.y = 0.15;
  c.set(Object.assign({}, ADULT_POSES.stand, { shR: [-0.35, 0, 0.12], elR: [-1.85, 0.2, 0], neck: [0.25, 0, 0], head: [0.15, 0.1, 0] })); c.ground(BY); c.setHand('R', { curl: [1.2, 1.2, 1.3, 1.3], thumb: 0.8 });
  c.mug = new THREE.Group(); c.J.wrR.add(c.mug); c.mug.position.set(0, -0.08, 0.05);
  { const mm = K.toon('#d8d2c8', '#8d8794'), cof = K.toon('#3a2216', '#1c100a'); const a = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 20), mm)); c.mug.add(a);
    const top = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.035, 20), cof)); top.rotation.x = -Math.PI / 2; top.position.y = 0.045; c.mug.add(top); }
  // fogged glass: canvas blotches of condensation, densest in front of the mug
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const g = cv.getContext('2d');
  const blob = (x, y, rad, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(225,232,240,${a})`); gr.addColorStop(1, 'rgba(225,232,240,0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 320); };
  for (let i = 0; i < 14; i++) blob(r() * 512, 200 + r() * 120, 20 + r() * 40, 0.12); blob(250, 175, 70, 0.45); blob(262, 140, 45, 0.3);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); glass.position.set(BX, BY + BH / 2, BZ + BD + 0.05); scene.add(glass);
  // warm interior lamp + cool deck light
  G.uPL.value[6].set(BX - 1.8, BY + 1.0, BZ + 0.9); G.uPLc.value[6].set(K.hex('#ffcf8a')); G.uPLr.value[6] = 3.2; G.uPL.value[7].set(BX, BY - 2, BZ + 8); G.uPLc.value[7].set(K.hex('#9fb4d8')); G.uPLr.value[7] = 9; G.uNPL.value = 8;
  const NS = 60, St = addParticles(NS, { col: '#e8eef4', soft: 0.9 }), sp = []; for (let i = 0; i < NS; i++) sp.push([r() * 2, r() * 6, (r() - 0.5) * 0.04]);
  camera.fov = 4.6; const C0 = new THREE.Vector3(BX + 3, 34.0, BZ + 24), T = new THREE.Vector3(BX - 0.3, BY + 1.5, BZ + BD);
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = t + 50; c.face({ brow: -0.2, look: [0.1, -0.6], blink: f > 30 && f < 34 ? 1 : 0 });
    c.root.updateMatrixWorld(true); const mp = c.mug.getWorldPosition(new THREE.Vector3());
    for (let i = 0; i < NS; i++) { const q = sp[i], a = (t * 0.5 + q[0]) % 1; St.pos[i * 3] = mp.x + Math.sin(a * 6 + q[1]) * 0.04 + q[2]; St.pos[i * 3 + 1] = mp.y + 0.06 + a * 0.4; St.pos[i * 3 + 2] = mp.z;
      St.size[i] = 0.03 + a * 0.08; St.alpha[i] = 0.35 * Math.sin(Math.PI * a); } St.commit();
    camera.position.copy(C0).add(new THREE.Vector3(t * 0.05, 0, 0)); camera.lookAt(T); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
