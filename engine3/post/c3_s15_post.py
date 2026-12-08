"""c3 s15 post: depth counter 30 M."""
from c3_post import run, counter, ramp, Chalk
C = Chalk(seed=15)
run(lambda img, f: counter(C, img, '30 M', ramp(f, 0, 6)))
