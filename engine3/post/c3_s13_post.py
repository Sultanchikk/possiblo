"""c3 s13 post: chalk depth counter in the corner ticks 6 -> 10 M (the camera follows him down)."""
from c3_post import run, counter, ramp, Chalk
C = Chalk(seed=13)
def draw(img, f):
    v = min(10, 6 + int(f / 10)); counter(C, img, f'{v} M', 1.0 if f > 4 else ramp(f, 0, 4))
run(draw)
