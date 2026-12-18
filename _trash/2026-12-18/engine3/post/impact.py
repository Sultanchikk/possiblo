# three-beat impact (script's shot standard): 2 inverted frames, then a white flash that decays. usage: impact.py dir frame
import sys, cv2, numpy as np
d, F = sys.argv[1], int(sys.argv[2])
for k in range(6):
    p = f'{d}/f_{F + k:05d}.png'; im = cv2.imread(p).astype(np.float32)
    if k < 2: im = 255 - im
    else: a = [0.75, 0.45, 0.2, 0.08][k - 2]; im = im * (1 - a) + 255 * a
    cv2.imwrite(p, im.clip(0, 255).astype(np.uint8))
