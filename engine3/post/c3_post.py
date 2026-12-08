"""Shared helper for chunk-3 shot post scripts (post/c3_sNN_post.py): run(draw) applies draw(img, f) to every frame of
argv[1] and writes argv[2]. Also ramp(), and a chalk counter box used by the sink (depth in metres, the 1:50 timer)."""
import sys, os, cv2
sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk, G, ADV
G.setdefault(':', [[(0.45, 0.42), (0.52, 0.47)], [(0.45, 1.2), (0.52, 1.25)]]); ADV.setdefault(':', 0.55)   # the timer needs a colon
def ramp(f, a, b): return max(0.0, min(1.0, (f - a) / (b - a)))
def run(draw):
    src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
    for name in sorted(os.listdir(src)):
        if not name.endswith('.png'): continue
        f = int(name[2:7]); img = cv2.imread(os.path.join(src, name)); draw(img, f); cv2.imwrite(os.path.join(dst, name), img)
    print('post ->', dst)
def counter(C, img, text, prog=1.0, pos=(1700, 110), size=70):
    """corner counter: the value in chalk with a short underline"""
    w = C.text(img, text, pos, size, prog, align='right'); C.lines(img, [[(pos[0] - w, pos[1] + size + 18), (pos[0], pos[1] + size + 14)]], prog, width=4)
