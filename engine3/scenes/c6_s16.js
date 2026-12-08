// c6 s16: wide by the rail, high angle, wide lens, slow push-in. A steel electric net pins Nalu and four warriors to the deck;
// blue arcs crawl across it, rain hisses into steam on the wires. Electric buzz.   (T 0-2)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; const NS = netScene(E); const DY = NS.DY; camera.fov = 40;
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = 90 + t; NS.state(t * 0.9, f); const u = K.ease(f / 59);
    camera.position.set(NX + 6.5 - u, DY + 8.5 - u, 38.5 - u); camera.lookAt(NX - 0.3, DY + 0.3, 28.8); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
