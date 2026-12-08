"""c2 depth of field: python3 post/c2_dof.py <raw dir> <matte dir> <out dir> <radius px at 1080p> [focus_blur=0]
Pixels where the matte is white stay sharp; the rest is blurred with a mask-normalised blur (no halo of the subject's colour)."""
import sys, os, glob, cv2, numpy as np
raw, mat, out, r = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]); os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob(os.path.join(raw, 'f_*.png'))):
    n = os.path.basename(f); im = cv2.imread(f).astype(np.float32); mp = os.path.join(mat, n)
    if not os.path.exists(mp): cv2.imwrite(os.path.join(out, n), im.astype(np.uint8)); continue
    m = cv2.imread(mp, 0).astype(np.float32) / 255.0; m = cv2.resize(m, (im.shape[1], im.shape[0]))
    m = cv2.GaussianBlur(cv2.dilate(m, np.ones((3, 3), np.uint8)), (0, 0), 1.5)
    k = max(1, r * im.shape[0] / 1080.0); bgw = 1.0 - m
    num = cv2.GaussianBlur(im * bgw[..., None], (0, 0), k); den = cv2.GaussianBlur(bgw, (0, 0), k)[..., None] + 1e-4
    bl = num / den; bl = np.where(den > 0.02, bl, cv2.GaussianBlur(im, (0, 0), k))
    o = im * m[..., None] + bl * (1 - m[..., None]); cv2.imwrite(os.path.join(out, n), np.clip(o, 0, 255).astype(np.uint8))
