"""c3 s18 post: the timer reaches 1:50 (it is drawn on again, the last digit last)."""
from c3_post import run, counter, ramp, Chalk
C = Chalk(seed=18)
run(lambda img, f: counter(C, img, '1:49' if f < 24 else '1:50', 1.0 if f < 24 else ramp(f, 24, 34), pos=(1650, 160), size=90))
