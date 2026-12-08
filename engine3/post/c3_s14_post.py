"""c3 s14 post: chalk arrows press in on his head from every side, in two pulses; a small "x2" by the ear at the end."""
import math
from c3_post import run, ramp, Chalk
C = Chalk(seed=14); CX, CY = 960, 470
def draw(img, f):
    k = 0.5 + 0.5 * math.sin(f / 30 * 2 * math.pi * 0.9)          # breathing in and out a little
    arrows = []
    for i in range(8):
        a = i * math.pi / 4 + 0.2; r0, r1 = 520 - 30 * k, 330 - 25 * k
        arrows += C.arrow((CX + r0 * math.cos(a), CY + r0 * math.sin(a) * 0.8), (CX + r1 * math.cos(a), CY + r1 * math.sin(a) * 0.8), head=24)
    C.lines(img, arrows, ramp(f, 4, 30), width=5)
    if f > 60: C.text(img, 'X2', (CX + 420, CY - 360), 80, ramp(f, 60, 72))
run(draw)
