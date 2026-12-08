"""c3 s34 post: chalk writes beside Nalu: NALU, CHIEF (with an arrow to him)."""
from c3_post import run, ramp, Chalk
C = Chalk(seed=34)
def draw(img, f):
    C.text(img, 'NALU', (1330, 170), 88, ramp(f, 8, 26)); C.text(img, 'CHIEF', (1350, 290), 60, ramp(f, 26, 40))
    C.lines(img, C.arrow((1420, 390), (1390, 470), head=20), ramp(f, 36, 46), width=4)
run(draw)
