"""c3 s35 post: chalk 280 beside Nalu's face."""
from c3_post import run, ramp, Chalk
C = Chalk(seed=35)
run(lambda img, f: C.text(img, '280', (1380, 300), 150, ramp(f, 4, 20)))
