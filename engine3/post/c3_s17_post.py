"""c3 s17 post: chalk timer beside his face, 1:48 then 1:49."""
from c3_post import run, counter, ramp, Chalk
C = Chalk(seed=17)
run(lambda img, f: counter(C, img, '1:48' if f < 55 else '1:49', ramp(f, 0, 8) if f < 55 else 1.0, pos=(1650, 420), size=90))
