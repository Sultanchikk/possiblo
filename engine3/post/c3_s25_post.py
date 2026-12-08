"""c3 s25 post: fade in from black and a focus pull: heavy blur that sharpens over the first 1.3 s; a slow blink at 0.5 s."""
import cv2, numpy as np
from c3_post import run, ramp
def draw(img, f):
    b = 18 * (1 - ramp(f, 4, 40)) ** 2
    if b > 0.3: img[:] = cv2.GaussianBlur(img, (0, 0), b)
    k = ramp(f, 0, 14) * (0.35 + 0.65 * abs(np.cos((f - 14) / 6.0 * np.pi / 2)) if 14 <= f < 20 else ramp(f, 0, 14))   # fade + one blink
    img[:] = (img.astype(np.float32) * k).astype(np.uint8)
run(draw)
