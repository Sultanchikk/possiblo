// scenes/lib/set_proxies_c03.js: grey scale proxies for the c03 set studies (composition and scale only; the cast is the lead's).
// seatedProxy(seat, facing, k): a figure on a chair (hip at seat.z); standingProxy(pos, facing, k): a 1.72 m figure (head centre 1.56).
const proxyM417 = cel417('#6a6e78', '#2a2c34', '#4a4e58');
function proxyFig417(parts) { const g0 = new THREE.Group(); for (const [geo, x, y, z, sx, sy, sz] of parts) { const m = M(geo, proxyM417, .006); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g0.add(m); } g0.userData.noCollide = true; scene.add(g0); return g0; }
function seatedProxy(seat, facing, k = 1) { const sph = new THREE.SphereGeometry(1, 18, 12), cyl = new THREE.CylinderGeometry(1, 1, 1, 14).rotateX(Math.PI / 2);
  const g0 = proxyFig417([[cyl, 0, 0, .3 * k, .15 * k, .12 * k, .5 * k], [sph, 0, 0, .75 * k, .19 * k, .19 * k, .19 * k], [cyl, 0, .2 * k, -.02, .07 * k, .22 * k, .09 * k], [cyl, .1 * k, .2 * k, -.02, .07 * k, .22 * k, .09 * k], [cyl, 0, .36 * k, -.25, .06, .06, .45], [cyl, .1 * k, .36 * k, -.25, .06, .06, .45]]);
  g0.children.forEach(m => { m.position.x -= .05 * k; }); g0.position.copy(seat); g0.rotation.z = Math.atan2(facing.y, facing.x) - Math.PI / 2; return g0; }
function standingProxy(pos, facing, k = 1) { const sph = new THREE.SphereGeometry(1, 18, 12), cyl = new THREE.CylinderGeometry(1, 1, 1, 14).rotateX(Math.PI / 2);
  const g0 = proxyFig417([[cyl, -.07, 0, .45, .065, .065, .9], [cyl, .07, 0, .45, .065, .065, .9], [cyl, 0, 0, 1.15, .16, .12, .55], [sph, 0, 0, 1.56, .2, .2, .2], [cyl, -.22, 0, 1.12, .05, .05, .55], [cyl, .22, 0, 1.12, .05, .05, .55]].map(p => { p[1] *= k; p[3] *= k; return p; }));
  g0.position.copy(pos); g0.rotation.z = Math.atan2(facing.y, facing.x) - Math.PI / 2; return g0; }
