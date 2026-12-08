# c8 post: chalk explanations and screen overlays, per shot, on copies (out/sNN -> out/sNNp). python3 post/c8_overlays.py s10
import sys, os, re, glob, cv2, numpy as np; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
eng = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def tracks(sh):
    T = {}
    for l in open(f'{eng}/out/{sh}.log'):
        m = re.search(r'TRACK (\S+) (\d+) ([-\d.]+) ([-\d.]+)', l)
        if m: T.setdefault(m.group(1), {})[int(m.group(2))] = (float(m.group(3)), float(m.group(4)))
    return T
def run(sh, fn):
    src, dst = f'{eng}/out/{sh}', f'{eng}/out/{sh}p'; os.makedirs(dst, exist_ok=True); T = tracks(sh) if os.path.exists(f'{eng}/out/{sh}.log') else {}
    fs = sorted(glob.glob(f'{src}/f_*.png'))
    for i, p in enumerate(fs): im = cv2.imread(p); fn(im, i, T, len(fs)); cv2.imwrite(f'{dst}/f_{i:05d}.png', im)

def s10(im, f, T, n):   # dashed chalk line from the radome up into the sky + "SAT LINK"
    x, y = T['dome'][f]; C = Chalk(31 + f // 3); p = (f - 8) / 30
    if p <= 0: return
    top = (x + 260, y - 520); segs = []
    for k in range(9):
        a, b = k / 9, (k + 0.55) / 9; segs.append([(x + 20 + (top[0] - x) * a, y - 70 + (top[1] - y + 70) * a), (x + 20 + (top[0] - x) * b, y - 70 + (top[1] - y + 70) * b)])
    C.lines(im, segs[:max(1, int(len(segs) * min(1, p * 1.4)))], prog=1, width=5)
    for r in (40, 75):                                                                    # signal arcs at the top
        arc = [(top[0] + r * np.cos(t), top[1] + r * np.sin(t)) for t in np.linspace(-2.6, -0.5, 12)]; C.lines(im, [arc], prog=min(1, max(0, p * 1.5 - 0.7)), width=4)
    C.text(im, 'SAT LINK', (int(x + 90), int(y - 300)), 64, prog=min(1, max(0, p - 0.35)))

if __name__ == '__main__':
    sh = sys.argv[1]; run(sh, globals()[sh]); print('ok', sh)

def s17(im, f, T, n):   # chalk price tags: COFFEE $4  >  1 HLX SHARE $3 (right of the cup)
    x, y = T['cup'][f]; C = Chalk(41 + f // 3); p = (f - 6) / 24
    if p <= 0: return
    x0, y0 = x + 260, y - 260
    tag = [[(x0, y0), (x0 + 330, y0), (x0 + 380, y0 + 50), (x0 + 330, y0 + 100), (x0, y0 + 100), (x0, y0)]]
    C.lines(im, tag, prog=min(1, p * 1.6), width=5); C.lines(im, [[(x0, y0 + 50), (x + 120, y - 60)]], prog=min(1, max(0, p * 1.6 - 0.3)), width=4)
    C.text(im, 'COFFEE $4', (int(x0 + 25), int(y0 + 68)), 52, prog=min(1, max(0, p * 1.4 - 0.4)))
    q = (f - 24) / 22
    if q > 0:
        C.text(im, '>', (int(x0 + 150), int(y0 + 210)), 90, prog=min(1, q * 2))
        C.text(im, '1 HLX SHARE  $3', (int(x0 - 10), int(y0 + 330)), 52, prog=min(1, max(0, q * 1.5 - 0.2)))
