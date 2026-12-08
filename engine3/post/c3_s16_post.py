"""c3 s16 post: depth counter 60 M."""
from c3_post import run, counter, ramp, Chalk
C = Chalk(seed=16)
run(lambda img, f: counter(C, img, '60 M', ramp(f, 0, 6)))
