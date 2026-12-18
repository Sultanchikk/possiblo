// deep-sea set pieces: trench walls (layered rock), silt floor, research submersible (crushable).
import * as K from '/core/kit.js'; const { THREE } = K;
const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;
export function mats() {
  return {
    rock: K.toon('#4b5560', '#1a2129', { mid: '#2f3842', decl: NOISE,
      // strata: horizontal bands + cracks so the wall reads as layered rock, not a flat plane
      surface: `float st = fb(vec2(vWPos.y * 0.35, vWPos.x * 0.02 + vWPos.z * 0.02)); float cr = fb(vWPos.xz * 0.15 + vWPos.y * 0.08);
        lit *= 0.8 + 0.35 * st; shd *= 0.85 + 0.3 * st; mid *= 0.8 + 0.35 * st; if (abs(cr - 0.5) < 0.012) { lit *= 0.45; mid *= 0.45; }`,
      displace: `wp.xyz += wn * (fb(wp.xy * 0.06 + wp.zy * 0.06) * 9.0 + fb(wp.xy * 0.4 + wp.z * 0.3) * 1.6 - 5.0);` }),
    silt: K.toon('#6b6a5e', '#2b2c29', { mid: '#4a4a42', decl: NOISE,
      surface: `float n = fb(vWPos.xz * 0.5); lit *= 0.85 + 0.25 * n; mid *= 0.85 + 0.25 * n;`,
      displace: `wp.y += fb(wp.xz * 0.05) * 3.0 + fb(wp.xz * 0.6) * 0.25;` }),
    hullW: K.toon('#e8e4da', '#7d8794', { mid: '#b3b6b6' }), hullO: K.toon('#f08a24', '#8a3e12', { mid: '#c0601a' }),
    dark: K.toon('#33383f', '#14171b'), glass: K.toon('#5e8fb0', '#16324a', { mid: '#2b5878' }), metal: K.toon('#a7afb8', '#4d555e'),
    lampOn: K.flat('#fff3d6', { ink: false }),
  };
}
/** trench: two rough walls along Z, floor between. width = gap at the floor */
export function trench(M, { width = 60, height = 400, length = 1200 } = {}) {
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(length, height, 240, 90); g.rotateY(s > 0 ? -Math.PI / 2 : Math.PI / 2);
    K.add(g, M.rock, K.M4([s * width / 2 + s * 6, height / 2 - 20, 0], [0, 0, s * -0.12]));
  }
  const fl = new THREE.PlaneGeometry(width + 40, length, 80, 600); fl.rotateX(-Math.PI / 2); K.add(fl, M.silt, K.M4([0, 0, 0]));
}
/** research submersible, nose along +Z, ~8 m long. returns {lamps:[world pts], hull geometry builder} built into the batch */
export function sub(M, { pos = [0, 0, 0], yaw = 0 } = {}) {
  const T = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)), new THREE.Vector3(1, 1, 1));
  const put = (geo, mat, m4) => K.add(geo, mat, T.clone().multiply(m4 || new THREE.Matrix4()));
  const body = new THREE.CapsuleGeometry(1.5, 5, 12, 32); body.rotateX(Math.PI / 2); put(body, M.hullW);
  const stripe = new THREE.CylinderGeometry(1.53, 1.53, 1.2, 32, 1, true); stripe.rotateX(Math.PI / 2); put(stripe, M.hullO, K.M4([0, 0, -0.8]));
  put(new THREE.BoxGeometry(1.1, 1.3, 2.4), M.hullO, K.M4([0, 1.7, -0.6]));                         // sail
  put(new THREE.SphereGeometry(1.05, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.glass, K.M4([0, 0, 3.6], [Math.PI / 2, 0, 0]));   // viewport dome
  put(new THREE.TorusGeometry(1.08, 0.09, 8, 32), M.metal, K.M4([0, 0, 3.6]));
  for (const s of [-1, 1]) { put(new THREE.CylinderGeometry(0.45, 0.45, 1.1, 16), M.dark, K.M4([s * 1.9, -0.3, -2.4], [Math.PI / 2, 0, 0]));   // thrusters
    put(new THREE.BoxGeometry(1.2, 0.12, 0.8), M.hullO, K.M4([s * 1.4, 0.3, -2.4])); }
  put(new THREE.BoxGeometry(3.4, 0.35, 5.5), M.dark, K.M4([0, -1.55, 0]));                         // skid frame
  for (let z = -2; z <= 2; z += 1) put(new THREE.BoxGeometry(0.1, 0.4, 0.1), M.metal, K.M4([0, -1.3, z]));
  const lamps = [];
  for (const [x, y, z] of [[-1.0, 0.8, 3.0], [1.0, 0.8, 3.0], [-1.25, -0.9, 3.0], [1.25, -0.9, 3.0]]) {
    put(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 12), M.dark, K.M4([x, y, z], [Math.PI / 2, 0, 0])); put(new THREE.CircleGeometry(0.17, 12), M.lampOn, K.M4([x, y, z + 0.16]));
    lamps.push(new THREE.Vector3(x, y, z + 0.2).applyMatrix4(T).toArray()); }
  return { lamps, T };
}
