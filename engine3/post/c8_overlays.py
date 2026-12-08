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
    top = (x + 380, y - 330); segs = []
    for k in range(9):
        a, b = k / 9, (k + 0.55) / 9; segs.append([(x + 20 + (top[0] - x) * a, y - 70 + (top[1] - y + 70) * a), (x + 20 + (top[0] - x) * b, y - 70 + (top[1] - y + 70) * b)])
    C.lines(im, segs[:max(1, int(len(segs) * min(1, p * 1.4)))], prog=1, width=5)
    for r in (40, 75):                                                                    # signal arcs at the top
        arc = [(top[0] + r * np.cos(t), top[1] + r * np.sin(t)) for t in np.linspace(-2.6, -0.5, 12)]; C.lines(im, [arc], prog=min(1, max(0, p * 1.5 - 0.7)), width=4)
    C.text(im, 'SAT LINK', (int(x - 520), int(y - 300)), 70, prog=min(1, max(0, p - 0.35)))


def money(C, im, s, pos, size, prog):   # chalk text where '$' is drawn as S + a vertical stroke (the glyph set has no '$')
    x, y = pos; C.text(im, s.replace('$', 'S'), pos, size, prog=prog)
    if '$' in s and prog > 0.2:
        i = s.index('$'); w = size * 0.84; cx = x + i * w + size * 0.36
        C.lines(im, [[(cx, y - size * 0.15), (cx, y + size * 1.25)]], prog=min(1, (prog - 0.2) * 2), width=4)

def s17(im, f, T, n):   # chalk price tags: COFFEE $4  >  1 HLX SHARE $3 (right of the cup)
    x, y = T['cup'][f]; C = Chalk(41 + f // 3); p = (f - 6) / 24
    if p <= 0: return
    x0, y0 = x + 250, y - 330
    tag = [[(x0, y0), (x0 + 420, y0), (x0 + 490, y0 + 130), (x0 + 420, y0 + 260), (x0, y0 + 260), (x0, y0)]]
    C.lines(im, tag, prog=min(1, p * 1.6), width=5); C.lines(im, [[(x0, y0 + 150), (x + 110, y - 90)]], prog=min(1, max(0, p * 1.6 - 0.3)), width=4)
    C.text(im, 'COFFEE', (int(x0 + 40), int(y0 + 30)), 62, prog=min(1, max(0, p * 1.4 - 0.4)))
    money(C, im, '$4', (int(x0 + 150), int(y0 + 135)), 70, min(1, max(0, p * 1.4 - 0.7)))
    q = (f - 26) / 22
    if q > 0:
        gx, gy = x0 + 190, y0 + 300; C.lines(im, [[(gx, gy), (gx + 60, gy + 40), (gx, gy + 80)]], prog=min(1, q * 2.5), width=7)       # '>' drawn
        C.text(im, '1 HLX SHARE', (int(x0 - 20), int(y0 + 420)), 58, prog=min(1, max(0, q * 1.5 - 0.3)))
        money(C, im, '$3', (int(x0 + 150), int(y0 + 520)), 70, min(1, max(0, q * 1.5 - 0.7)))

def s19(im, f, T, n):   # "300 YEARS" written, crossed out, then "A FEW MONTHS"
    x, y = T['head'][f]; C = Chalk(51 + f // 3); x0, y0 = 90, 330   # fixed: the real CEO's head tracks above the frame
    p = (f - 2) / 14
    if p > 0: C.text(im, '300 YEARS', (int(x0), int(y0)), 76, prog=min(1, p))
    q = (f - 22) / 8
    if q > 0: C.lines(im, [[(x0 - 15, y0 + 52), (x0 + 565, y0 + 22)], [(x0 - 10, y0 + 18), (x0 + 570, y0 + 60)]], prog=min(1, q), width=7)
    r = (f - 32) / 16
    if r > 0: C.text(im, 'A FEW MONTHS', (int(x0 - 20), int(y0 + 110)), 70, prog=min(1, r))

def s42(im, f, T, n):   # chalk under the pair, on Kirito's answer: "STAND-UP: 4 MONTHS" (':' drawn as two dots; callback to c4's timer)
    x, y = T['mid'][f]; C = Chalk(71 + f // 3, width=6.0); p = (f - 74) / 22
    if p <= 0: return
    x0, y0 = int(x - 380), int(min(y, 900))
    C.text(im, 'STAND-UP', (x0, y0), 72, prog=min(1, p * 1.3))
    if p > 0.5: [C.lines(im, [[(x0 + 512, y0 + dy), (x0 + 516, y0 + dy + 4)]], prog=1, width=9) for dy in (24, 58)]
    C.text(im, '4 MONTHS', (x0 + 548, y0), 72, prog=min(1, max(0, p * 1.3 - 0.45)))
    q = (f - 100) / 10
    if q > 0: C.lines(im, [[(x0 + 540, y0 + 92), (x0 + 1110, y0 + 84)]], prog=min(1, q), width=5)      # underline

def s43(im, f, T, n):   # end card: POSSIBLO drawn on as the camera breaks the surface (f 46-82), held to the end, under N12
    if f < 46: return
    C = Chalk(43, col=(250, 246, 238), width=8.0); p = min(1, (f - 46) / 36); a = 1.0 if f < 154 else max(0.0, 1 - (f - 154) / 8)
    C.text(im, 'POSSIBLO', (im.shape[1] // 2, int(im.shape[0] * 0.34)), 120, prog=p, align='center', alpha=a)

if __name__ == '__main__':
    sh = sys.argv[1]; run(sh, globals()[sh]); print('ok', sh)
