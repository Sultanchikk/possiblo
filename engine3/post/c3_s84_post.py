"""c3 s84 post: a tunnel vignette closes in over the shot, to black at the end."""
import numpy as np
from c3_post import run, ramp
M = None
def draw(img, f):
    global M
    h, w = img.shape[:2]
    if M is None:
        y, x = np.mgrid[0:h, 0:w].astype(np.float32); M = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    r = 1.6 - 1.45 * ramp(f, 20, 89) ** 1.4                       # radius of the clear centre shrinks
    k = np.clip((r - M) / 0.35, 0, 1)[..., None]
    img[:] = (img.astype(np.float32) * k).astype(np.uint8)
run(draw)
