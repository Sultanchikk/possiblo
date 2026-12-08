"""c2 chalk overlays on rendered frames: python3 post/c2_chalk.py <shot> <raw dir> <out dir>
Each shot's chalk is drawn on over time with Chalk(prog). Coordinates are px of a 1920x1080 frame."""
import sys, os, glob, math, cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
E = lambda a, b, f: max(0.0, min(1.0, (f - a) / float(b - a)))
def bean(cx, cy, s, n=40):
    """spleen outline: a bean, flat-ish on one side with a notch"""
    pts = []
    for i in range(n + 1):
        a = i / n * 2 * math.pi; r = 1 - 0.22 * max(0, math.cos(a - math.pi * 0.5)) ** 3
        pts.append((cx + math.cos(a) * s * 1.5 * r, cy + math.sin(a) * s * 0.85 * r - 0.25 * s * math.cos(a) ** 2))
    return pts
def pct(x, y, h):  # '%' sign from strokes (the glyph set has none)
    r = h * 0.17; c1 = [(x + h * 0.2 + math.cos(a) * r, y + h * 0.2 + math.sin(a) * r) for a in np.linspace(0, 6.3, 14)]
    c2 = [(x + h * 0.62 + math.cos(a) * r, y + h * 0.95 + math.sin(a) * r) for a in np.linspace(0, 6.3, 14)]
    return [[(x + h * 0.75, y), (x + h * 0.05, y + h * 1.15)], c1, c2]
def s11(img, f, C):
    ab = (1250, 545)                                                   # the diver's belly (left flank) at 1080p
    C.lines(img, [[ab, (1230, 440), (1200, 345)]], E(4, 22, f), width=4)
    C.lines(img, [bean(900, 280, 55)], E(18, 38, f), width=5); C.text(img, 'NORMAL', (900, 370), 34, E(28, 44, f), align='center')
    C.lines(img, [bean(1200, 245, 55 * 1.35)], E(42, 64, f), width=6); C.text(img, 'BAJAU', (1200, 370), 34, E(50, 62, f), align='center')
    if f >= 60: C.lines(img, [[(1380, 200), (1430, 200)], [(1405, 175), (1405, 225)]], E(60, 64, f), width=6); C.text(img, '50', (1450, 165), 62, E(62, 72, f)); C.lines(img, pct(1560, 165, 62), E(68, 76, f), width=6)
    C.lines(img, C.arrow((700, 760), (700, 640), 22), E(80, 90, f), width=5); C.text(img, 'MORE O2', (620, 820), 50, E(82, 96, f))
    C.lines(img, C.arrow((1500, 760), (1500, 640), 22), E(94, 104, f), width=5); C.text(img, 'MORE TIME', (1380, 820), 50, E(96, 112, f))
def s15(img, f, C):   # left half: the shark's head fills the right half
    x0, w = 150, 640
    C.lines(img, [[(x0 + x, 175 + 12 * math.sin(x / 9.0)) for x in range(0, 70, 4)], [(x0 + x, 205 + 12 * math.sin(x / 9.0)) for x in range(0, 70, 4)]], E(2, 8, f), width=6)   # 'about' sign
    C.text(img, '400 YEARS', (x0 + 90, 145), 96, E(6, 30, f))
    C.lines(img, [[(x0, 290), (x0 + w, 290)]], E(28, 40, f), width=5)
    ticks = [[(x0 + i * w / 8, 275), (x0 + i * w / 8, 305)] for i in range(9)]; C.lines(img, ticks, E(36, 70, f), width=4)
    for i, s in enumerate(['0', '100', '200', '300', '400']): C.text(img, s, (x0 + i * w / 4, 330), 30, E(40 + i * 6, 52 + i * 6, f), align='center')
def s13(img, f, C):
    H, W = img.shape[:2]; yy, xx = np.mgrid[0:H, 0:W]; r = np.hypot(xx - W / 2, yy - H / 2) / (H * 0.52)
    m = np.clip((r - 0.92) / 0.08, 0, 1)[..., None]; img[:] = (img * (1 - m)).astype(np.uint8)          # eyepiece ring
    cv2.circle(img, (W // 2 + 380, H // 2 - 20), 6, (40, 40, 40), -1)
    # counter: digits flicker as if computing, but the value never changes
    x0, y0 = 1420, 880; ov = img.copy(); cv2.rectangle(ov, (x0 - 20, y0 - 90), (x0 + 400, y0 + 30), (30, 20, 10), -1); img[:] = cv2.addWeighted(ov, 0.6, img, 0.4, 0)
    cv2.putText(img, 'CELL AGE', (x0, y0 - 50), cv2.FONT_HERSHEY_SIMPLEX, 1.0, (230, 240, 200), 2, cv2.LINE_AA)
    rng = np.random.default_rng(f); flick = f % 6 < 2 and f > 6
    val = '%d.%02d' % (int(rng.integers(0, 9)), int(rng.integers(0, 99))) if flick else '31.00'
    cv2.putText(img, val + ' YRS', (x0, y0 + 5), cv2.FONT_HERSHEY_SIMPLEX, 1.6, (120, 240, 255) if not flick else (200, 255, 255), 3, cv2.LINE_AA)
    cv2.putText(img, 'DIVISION RATE  ' + ('-' * (1 + f // 10 % 4)), (x0, y0 + 30 + 20), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (200, 220, 200), 1, cv2.LINE_AA)
SHOTS = {'s11': s11, 's13': s13, 's15': s15}
if __name__ == '__main__':
    shot, raw, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); fn = SHOTS[shot]
    for p in sorted(glob.glob(os.path.join(raw, 'f_*.png'))):
        f = int(os.path.basename(p)[2:7]); img = cv2.imread(p)
        if img.shape[0] != 1080: img = cv2.resize(img, (1920, 1080))
        fn(img, f, Chalk(seed=f // 3 + 1)); cv2.imwrite(os.path.join(out, os.path.basename(p)), img)
