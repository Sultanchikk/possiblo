"""c2 drone-footage look: python3 post/c2_footage.py <raw dir> <out dir> [--depth 8000] [--bezel] [--zoom a:b] [--card TEXT --cardfrom f]
Teal monochrome grade, grain, scanlines, vignette, slight frame jitter, HUD (camera id, REC, depth, timecode). --bezel frames it as a laptop screen.
--zoom a:b crash-zooms from scale a to b over the first 6 frames (s12)."""
import sys, os, glob, cv2, numpy as np
A = sys.argv; raw, out = A[1], A[2]; os.makedirs(out, exist_ok=True)
opt = lambda k, d=None: A[A.index(k) + 1] if k in A else d
depth = int(opt('--depth', 8000)); card0 = opt('--card');  bezel = '--bezel' in A; zoom = opt('--zoom'); card = (opt('--card') or '').replace('_', ' ') or None; cardf = int(opt('--cardfrom', 0)); zc = [float(v) for v in opt('--zc', '0.5:0.45').split(':')]
FONT = cv2.FONT_HERSHEY_SIMPLEX
for i, f in enumerate(sorted(glob.glob(os.path.join(raw, 'f_*.png')))):
    im = cv2.imread(f).astype(np.float32) / 255.0; H, W = im.shape[:2]; rng = np.random.default_rng(i * 7 + 1)
    if zoom:
        a, b = map(float, zoom.split(':')); s = a + (b - a) * min(1.0, i / 6.0) ** 0.5
        M = cv2.getRotationMatrix2D((W * zc[0], H * zc[1]), 0, s); im = cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    l = im @ np.array([0.11, 0.59, 0.3], np.float32); l = np.clip(l * 1.25 + 0.03, 0, 1)
    col = np.stack([l * 1.0 + 0.05, l * 0.95 + 0.04, l * 0.6 + 0.01], -1)         # BGR teal
    col = cv2.GaussianBlur(col, (0, 0), 1.2)
    col += rng.normal(0, 0.045, (H, W, 1)).astype(np.float32)                      # grain
    col[::4] *= 0.85; col[1::4] *= 0.92                                            # scanlines
    yy, xx = np.mgrid[0:H, 0:W]; v = 1 - 0.55 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2); col *= np.clip(v, 0.2, 1)[..., None]
    dx = int(rng.integers(-2, 3)); col = np.roll(col, dx, 1)
    o = np.clip(col * 255, 0, 255).astype(np.uint8); s = H / 1080.0; c = (200, 240, 205)
    cv2.putText(o, 'HELIX DRONE 7  //  CAM 2', (int(60 * s), int(80 * s)), FONT, 1.1 * s, c, max(1, int(2 * s)), cv2.LINE_AA)
    if (i // 15) % 2 == 0: cv2.circle(o, (W - int(170 * s), int(68 * s)), int(14 * s), (60, 60, 255), -1)
    cv2.putText(o, 'REC', (W - int(140 * s), int(80 * s)), FONT, 1.1 * s, c, max(1, int(2 * s)), cv2.LINE_AA)
    cv2.putText(o, f'DEPTH  -{depth:,} M', (int(60 * s), H - int(70 * s)), FONT, 1.4 * s, c, max(1, int(3 * s)), cv2.LINE_AA)
    tc = 14 * 3600 + 22 * 60 + 7 + i / 30.0; cv2.putText(o, '%02d:%02d:%05.2f' % (tc // 3600, tc % 3600 // 60, tc % 60), (W - int(330 * s), H - int(70 * s)), FONT, 1.1 * s, c, max(1, int(2 * s)), cv2.LINE_AA)
    for (x, y, dx_, dy_) in [(0.05, 0.12, 1, 1), (0.95, 0.12, -1, 1), (0.05, 0.85, 1, -1), (0.95, 0.85, -1, -1)]:   # corner brackets
        X, Y, L = int(x * W), int(y * H), int(50 * s); cv2.line(o, (X, Y), (X + dx_ * L, Y), c, max(1, int(2 * s))); cv2.line(o, (X, Y), (X, Y + dy_ * L), c, max(1, int(2 * s)))
    if card and i >= cardf:
        k = min(1.0, (i - cardf) / 4.0); tw = cv2.getTextSize(card, FONT, 1.6 * s, int(4 * s))[0]; x0, y0 = int(W * 0.5 - tw[0] / 2), int(H * 0.2)
        ov = o.copy(); cv2.rectangle(ov, (x0 - int(24 * s), y0 - tw[1] - int(22 * s)), (x0 + tw[0] + int(24 * s), y0 + int(22 * s)), (20, 20, 160), -1); o = cv2.addWeighted(ov, 0.8 * k, o, 1 - 0.8 * k, 0)
        cv2.putText(o, card, (x0, y0), FONT, 1.6 * s, (255, 255, 255), max(1, int(4 * s)), cv2.LINE_AA)
    if bezel:
        b = np.zeros_like(o); b[:] = (28, 26, 26); pad = int(40 * s); small = cv2.resize(o, (W - 2 * pad, H - 2 * pad)); b[pad:H - pad, pad:W - pad] = small
        cv2.rectangle(b, (pad - 2, pad - 2), (W - pad + 1, H - pad + 1), (60, 58, 58), 2); o = b
    cv2.imwrite(os.path.join(out, os.path.basename(f)), o)
