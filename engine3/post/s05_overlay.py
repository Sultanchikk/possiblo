# shot 5 overlay: chalk depth ruler on the right that scrolls up as we fall + racing depth counter
import sys, os, cv2, math; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); N = 75
for f in range(N):
    im = cv2.imread(f'{src}/f_{f:05d}.png'); u = f / (N - 1); C = Chalk(7 + f // 3)          # re-seed every 3 frames = "boiling" hand-drawn line
    dep = 3000 * u ** 2.2 + 40 * u                                                         # metres, accelerating
    draw = min(1, f / 10)                                                                  # the ruler draws itself on in the first 10 frames
    X = 1700; PX = 0.9                                                                     # px per metre on screen
    lines = [[(X, 120), (X, 960)]]
    for m in range(0, 4000, 100):
        y = 540 + (m - dep) * PX
        if 120 < y < 960: L = 34 if m % 500 == 0 else 16; lines.append([(X, y), (X + L, y)])
    C.lines(im, lines, prog=draw, width=4)
    C.lines(im, [[(X - 30, 540), (X - 8, 540)], [(X - 22, 528), (X - 8, 540), (X - 22, 552)]], prog=draw, width=4.5)   # "you are here" pointer
    s = '-{:,} M'.format(int(dep // 10 * 10)).replace(',', ' ')
    C.text(im, s, (X - 50, 512), 56, prog=min(1, max(0, (f - 4) / 8)), align='right')
    cv2.imwrite(f'{dst}/f_{f:05d}.png', im)
