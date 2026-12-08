# shot 6 overlay: the reference's "50 TONS" device. A chalk square the size of a fingertip on the glass, an arrow pressing down on it, "8 TONS".
import sys, os, cv2; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
src, dst, f0 = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(dst, exist_ok=True)   # f0 = frame where "eight tons" is spoken
for f in range(60):
    im = cv2.imread(f'{src}/f_{f:05d}.png'); C = Chalk(11 + f // 3)
    p = (f - f0) / 9
    if p > 0:
        sq = [[(1170, 330), (1240, 330), (1240, 400), (1170, 400), (1170, 330)]]                 # one square inch on the glass
        C.lines(im, sq, prog=min(1, p * 1.5), width=4.5)
        C.lines(im, C.arrow((1450, 250), (1256, 352), 22), prog=min(1, max(0, p * 1.5 - 0.5)), width=5)
        C.text(im, '8 TONS', (1470, 170), 84, prog=min(1, max(0, p - 0.4)))
        C.text(im, 'ON 1 INCH²', (1474, 290), 38, prog=min(1, max(0, p - 0.8)))
    cv2.imwrite(f'{dst}/f_{f:05d}.png', im)
