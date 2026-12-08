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
def s15(img, f, C):
    C.text(img, '400 YEARS', (960, 200), 96, E(4, 30, f), align='center')
    C.lines(img, [[(560, 290), (1360, 290)]], E(28, 40, f), width=5)
    ticks = [[(560 + i * 100, 275), (560 + i * 100, 305)] for i in range(9)]; C.lines(img, ticks, E(36, 70, f), width=4)
    for i, s in enumerate(['0', '100', '200', '300', '400']): C.text(img, s, (560 + i * 200, 330), 30, E(40 + i * 6, 52 + i * 6, f), align='center')
SHOTS = {'s11': s11, 's15': s15}
if __name__ == '__main__':
    shot, raw, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); fn = SHOTS[shot]
    for p in sorted(glob.glob(os.path.join(raw, 'f_*.png'))):
        f = int(os.path.basename(p)[2:7]); img = cv2.imread(p)
        if img.shape[0] != 1080: img = cv2.resize(img, (1920, 1080))
        fn(img, f, Chalk(seed=f // 3 + 1)); cv2.imwrite(os.path.join(out, os.path.basename(p)), img)
