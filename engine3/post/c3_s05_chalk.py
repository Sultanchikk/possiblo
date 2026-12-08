"""c3 s05 post: once the camera has tilted down into the black water, chalk draws the trench under it:
a sea-floor line that falls into a narrow V, a depth arrow from the surface to the bottom, and "11 KM".
usage (from engine3/): python3 post/c3_s05_chalk.py out/c3_s05 out/c3_s05p"""
import sys, os, cv2
sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk

def ramp(f, a, b): return max(0.0, min(1.0, (f - a) / (b - a)))

src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
C = Chalk(seed=5)
FLOOR = [(560, 250), (800, 300), (1010, 330), (1180, 420), (1270, 640), (1330, 930), (1365, 1010), (1405, 930),
         (1470, 640), (1560, 420), (1700, 330), (1900, 300)]              # shelf, trench walls, V bottom
ARROW = C.arrow((1368, 190), (1368, 975), head=26)                         # surface -> bottom
for name in sorted(os.listdir(src)):
    if not name.endswith('.png'): continue
    f = int(name[2:7]); img = cv2.imread(os.path.join(src, name))
    if f >= 60:
        C.lines(img, [FLOOR], ramp(f, 60, 84), width=6)
        C.lines(img, ARROW, ramp(f, 76, 90), width=5)
        if f >= 86: C.text(img, '11 KM', (1500, 600), 74, ramp(f, 86, 98))
    cv2.imwrite(os.path.join(dst, name), img)
print('s05 chalk ->', dst)
