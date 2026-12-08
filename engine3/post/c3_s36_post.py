"""c3 s36 post: the close graded as the grainy drone screen from Chunk 2 (callback): desaturated green-grey, scanlines, grain,
vignette, a REC dot, crosshair corners and the old card ESTIMATED AGE 280 (typed, not chalk: it is the screen's own text)."""
import cv2, numpy as np
from c3_post import run
rng = np.random.default_rng(36)
def draw(img, f):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    g = cv2.GaussianBlur(g, (0, 0), 1.6) * 0.9 + 18; n = rng.normal(0, 9, (g.shape[0] // 3, g.shape[1] // 3)).astype(np.float32); g += cv2.resize(n, (g.shape[1], g.shape[0]), interpolation=cv2.INTER_LINEAR)   # coarse grain: reads as video noise, encodes small
    g[::4] *= 0.72                                                                                       # scanlines
    h, w = g.shape; yy, xx = np.mgrid[0:h, 0:w]; v = 1 - 0.55 * (((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2); g *= np.clip(v, 0.2, 1)
    out = np.stack([g * 0.78, g * 0.95, g * 0.8], 2); img[:] = np.clip(out, 0, 255).astype(np.uint8)
    c = (200, 235, 210); L = 60
    for (x, y, sx, sy) in [(120, 100, 1, 1), (1800, 100, -1, 1), (120, 980, 1, -1), (1800, 980, -1, -1)]:
        cv2.line(img, (x, y), (x + sx * L, y), c, 3); cv2.line(img, (x, y), (x, y + sy * L), c, 3)
    if (f // 15) % 2 == 0: cv2.circle(img, (170, 170), 14, (60, 60, 230), -1)
    cv2.putText(img, 'REC', (200, 182), cv2.FONT_HERSHEY_SIMPLEX, 1.1, c, 2, cv2.LINE_AA)
    if f >= 14:
        cv2.rectangle(img, (1240, 840), (1780, 950), (20, 30, 24), -1); cv2.rectangle(img, (1240, 840), (1780, 950), c, 2)
        cv2.putText(img, 'ESTIMATED AGE: 280', (1265, 910), cv2.FONT_HERSHEY_SIMPLEX, 1.4, c, 3, cv2.LINE_AA)
run(draw)
