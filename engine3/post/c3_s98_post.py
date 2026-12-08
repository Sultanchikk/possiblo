"""c3 s98 post: three-beat impact on each fist hit (2 inverted frames, then a white flash that decays) plus a short frame shake."""
import cv2, numpy as np
from c3_post import run
HITS = [8, 26]
def draw(img, f):
    for H in HITS:
        k = f - H
        if 0 <= k < 2: img[:] = 255 - img
        elif 2 <= k < 6: a = [0.75, 0.45, 0.2, 0.08][k - 2]; img[:] = (img.astype(np.float32) * (1 - a) + 255 * a).clip(0, 255).astype(np.uint8)
        if 0 <= k < 8:
            d = int(14 * (1 - k / 8) * (1 if k % 2 else -1)); img[:] = np.roll(img, d, axis=0)
run(draw)
