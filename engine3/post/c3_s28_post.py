"""c3 s28 post: once the camera is outside the rock, chalk draws an upside-down glass over the air pocket, the water level line
under it (with a little wave) and "800 YEARS"."""
import math
from c3_post import run, ramp, Chalk
C = Chalk(seed=28)
GLASS = [(640, 640), (650, 330), (700, 250), (960, 225), (1220, 250), (1270, 330), (1280, 640)]
WATER = [(560 + i * 20, 600 + 6 * math.sin(i * 0.9)) for i in range(41)]
def draw(img, f):
    if f < 38: return
    C.lines(img, [GLASS], ramp(f, 38, 56), width=6); C.lines(img, [WATER], ramp(f, 50, 64), width=4)
    C.text(img, 'AIR', (960, 400), 56, ramp(f, 56, 64), align='center'); C.text(img, '800 YEARS', (960, 100), 80, ramp(f, 62, 80), align='center')
run(draw)
