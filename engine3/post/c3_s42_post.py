"""c3 s42 post: chalk 2 WEEKS LATER, top left."""
from c3_post import run, ramp, Chalk
C = Chalk(seed=42)
run(lambda img, f: C.text(img, '2 WEEKS LATER', (140, 120), 70, ramp(f, 4, 30)))
