"""c2 s47: freeze on the two faces. python3 post/c2_freeze.py <s46 raw dir> <out dir> <frames> [cx cy zoom]
Holds the last frame of s46, crops toward the faces with a slow push, desaturates and adds grain."""
import sys, os, glob, cv2, numpy as np
src, out, N = sys.argv[1], sys.argv[2], int(sys.argv[3]); cx, cy, z = (float(a) for a in (sys.argv[4:7] if len(sys.argv) > 6 else (0.5, 0.42, 1.25)))
os.makedirs(out, exist_ok=True); im = cv2.imread(sorted(glob.glob(os.path.join(src, 'f_*.png')))[-1]).astype(np.float32); H, W = im.shape[:2]; rng = np.random.default_rng(7)
g = im.mean(axis=2, keepdims=True); base = im * 0.15 + g * 0.85; base = (base - 128) * 1.15 + 120
for i in range(N):
    zz = z + 0.08 * i / max(1, N - 1); w, h = W / zz, H / zz; x0, y0 = int(cx * W - w / 2), int(cy * H - h / 2); x0 = max(0, min(W - int(w), x0)); y0 = max(0, min(H - int(h), y0))
    fr = cv2.resize(base[y0:y0 + int(h), x0:x0 + int(w)], (W, H), interpolation=cv2.INTER_CUBIC)
    fr = fr + rng.normal(0, 9, (H, W, 1)).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]; vig = 1 - 0.45 * (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2) * 2.2
    cv2.imwrite(os.path.join(out, 'f_%05d.png' % i), np.clip(fr * vig[..., None], 0, 255).astype(np.uint8))
