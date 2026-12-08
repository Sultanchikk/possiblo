// c5 s25 (1.2 s): insert, 85 mm, static. The old woman's hands stop weaving a net.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KYAW } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
const O = C5.OLDW; let net;
export const build = caveShot(36, { skip: [3], halo: 0.5,
  cast: { old: { lap: true, kind: 'old_woman', at: O, yaw: -0.3, pose: t => { const w = Math.max(0, 1 - t / 0.5), s = Math.sin(t * 14) * w;
    return Object.assign({}, C5.SIT, { spine: [0.45, 0, 0], neck: [0.3, 0, 0], shL: [-0.85 + 0.12 * s, 0, 0.32], shR: [-0.85 - 0.12 * s, 0, -0.32], elL: [-0.9, 0, 0.3 * s], elR: [-0.9, 0, -0.3 * s] }); } } },
  setup(E, A) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.strokeStyle = '#d8c7a0'; g.lineWidth = 5;
    for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 256); g.stroke(); g.beginPath(); g.moveTo(i, 0); g.lineTo(i - 128, 256); g.stroke(); }
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 2);
    net = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.3, 8, 8), K.toon('#8f7c58', '#3a2e20', { mid: '#64543c', side: THREE.DoubleSide, uniforms: { uT: { value: tx } }, decl: 'uniform sampler2D uT;', surface: 'if (texture(uT, vUv * 2.0).r < 0.4) discard;' })));
    E.scene.add(net); },
  update(t, A) { const a = new THREE.Vector3(), b = new THREE.Vector3(); A.old.J.wrL.getWorldPosition(a); A.old.J.wrR.getWorldPosition(b); net.position.copy(a).add(b).multiplyScalar(0.5); net.position.y -= 0.18;
    net.rotation.set(-1.0, A.old.root.rotation.y, 0); },
  cam(c, t, A) { const h = new THREE.Vector3(); A.old.J.wrR.getWorldPosition(h); c.fov = 16; const q = new THREE.Vector3(); A.old.J.wrL.getWorldPosition(q); q.add(h).multiplyScalar(0.5); c.position.set(q.x - 0.35, q.y + 0.35, q.z + 1.9); c.lookAt(q.x, q.y - 0.1, q.z); } });
