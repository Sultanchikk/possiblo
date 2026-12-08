# c6 post: chalk overlays and impact frames on top of a rendered shot. Writes out/c6_sNNp (c6_make.py encodes from it).
# usage (from engine3/): python3 post/c6_post.py s02 [s03 ...]      All coordinates are pixels of the 1920x1080 frame.
import sys, os, glob, shutil, math, cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk

def cl(x): return max(0.0, min(1.0, x))
def ease(x): x = cl(x); return x * x * (3 - 2 * x)
def flash(ims, F, shock=None):
    """three-beat impact (as impact.py): 2 inverted frames, then a white flash that decays. shock = (x, y): a chalk ring expanding"""
    for k in range(6):
        if F + k >= len(ims): break
        im = ims[F + k].astype(np.float32)
        im = 255 - im if k < 2 else im * (1 - [0.75, 0.45, 0.2, 0.08][k - 2]) + 255 * [0.75, 0.45, 0.2, 0.08][k - 2]
        ims[F + k] = im.clip(0, 255).astype(np.uint8)
    if shock:                                      # chalk shockwave ring: starts once the flash has faded enough to read, expands through the silt
        for k in range(3, 22):
            if F + k >= len(ims): break
            r = 90 + (k - 3) * 55; C = Chalk(90 + k)
            ring = [(shock[0] + r * math.cos(a), shock[1] + 0.32 * r * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 72)]
            C.lines(ims[F + k], [ring, [(x, y + 14) for x, y in ring]], prog=1, width=7, alpha=max(0, 1 - (k - 3) / 19))

def kn(ims, f0, f1, top, pos, size, align='left', fmt='{} KN'):
    for f, im in enumerate(ims):
        u = ease((f - f0) / max(1, f1 - f0)); C = Chalk(11 + f // 3)
        C.text(im, fmt.format(int(round(top * u))), pos(f) if callable(pos) else pos, size, prog=cl((f - f0 + 4) / 6), align=align)

def s02(ims):          # dashed chalk line draws up from Kirito to the top of frame; "8 KM" beside it
    n = len(ims)
    for f, im in enumerate(ims):
        u = f / (n - 1); ky = 480 + 390 * ease(u); x = 900; C = Chalk(21 + f // 3)
        top = 60; dash = [[(x, y), (x, y - 26)] for y in np.arange(ky - 70, top, -48)]
        C.lines(im, dash, prog=cl((f - 6) / 22), width=5)
        if f > 22: C.lines(im, C.arrow((x, top + 60), (x, top), 26), prog=cl((f - 22) / 5), width=5)
        C.text(im, '8 KM', (x + 50, int(top + 140)), 110, prog=cl((f - 26) / 10))

def s03(ims):          # counter riding above the torpedo: 0 -> 55 kn
    nose = lambda f: (780 + (1395 - 780) * cl((f - 5) / 75), 540)
    kn(ims, 8, 44, 55, lambda f: (int(nose(f)[0] - 520), 390), 96)

def s06(ims): kn(ims, 4, 36, 90, (1820, 900), 110, 'right')        # speed counter in the corner

def s09(ims):          # depth counter races 10 935 -> 50 m (fast at first, settling)
    for f, im in enumerate(ims):
        u = 1 - (1 - cl((f - 4) / 80)) ** 2.4; d = int(10935 + (50 - 10935) * u); d = d // 5 * 5 if d > 60 else 50
        C = Chalk(31 + f // 3); C.text(im, '-{:,} M'.format(d).replace(',', ' '), (1820, 900), 96, prog=cl(f / 6), align='right')

# bull shark outline (side view, nose to the left): blunt rounded snout, tall first dorsal, broad pectoral, heterocercal tail. unit box ~0..1 x -0.1..0.46
SHARK = [[(0.0, 0.22), (0.03, 0.14), (0.12, 0.09), (0.3, 0.07), (0.34, 0.065), (0.42, -0.08), (0.47, 0.07), (0.62, 0.1), (0.68, 0.1), (0.7, 0.06), (0.72, 0.11),
          (0.82, 0.16), (1.0, -0.02), (0.9, 0.2), (0.97, 0.36), (0.84, 0.23), (0.72, 0.25), (0.7, 0.3), (0.66, 0.26), (0.58, 0.28), (0.55, 0.34), (0.52, 0.28),
          (0.35, 0.3), (0.27, 0.29), (0.36, 0.46), (0.22, 0.3), (0.08, 0.28), (0.0, 0.22)],
         [(0.075, 0.165), (0.09, 0.16), (0.09, 0.175), (0.075, 0.175), (0.075, 0.165)],                       # eye
         [(0.04, 0.255), (0.11, 0.27)],                                                                     # mouth
         [(0.18, 0.15), (0.17, 0.25)], [(0.205, 0.15), (0.195, 0.25)], [(0.23, 0.15), (0.22, 0.25)]]        # gill slits
def s19(ims):          # bull shark drawn beside the net + a lightning arrow from it into the mesh
    X, Y, S = 1320, 150, 540
    sh = [[(X + S * a, Y + S * b) for a, b in pl] for pl in SHARK]
    bolt = [(1340, 300), (1250, 340), (1290, 360), (1170, 420)]
    for f, im in enumerate(ims):
        C = Chalk(41 + f // 3); C.lines(im, sh, prog=cl((f - 4) / 18), width=5)
        if f > 22: C.lines(im, [bolt, [(1170, 420), (1205, 392)], [(1170, 420), (1210, 425)]], prog=cl((f - 22) / 6), width=6)
        C.text(im, 'BULL SHARK', (X + 60, Y + 290), 54, prog=cl((f - 30) / 10))

def s20(ims):          # chalk stopwatch ticks 0 -> 40 s
    cx, cy, R = 760, 210, 95
    ring = [(cx + R * math.cos(a), cy + R * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 48)]
    for f, im in enumerate(ims):
        C = Chalk(51 + f // 3); s = 40 * ease((f - 6) / 60); a = -math.pi / 2 + 2 * math.pi * s / 60
        C.lines(im, [ring, [(cx - 18, cy - R - 22), (cx + 18, cy - R - 22)], [(cx, cy - R), (cx, cy - R - 22)]], prog=cl(f / 8), width=5)
        if f > 5: C.lines(im, [[(cx, cy), (cx + 0.8 * R * math.cos(a), cy + 0.8 * R * math.sin(a))]], prog=1, width=6)
        C.text(im, '{} S'.format(int(s)), (cx + R + 30, cy - 40), 84, prog=cl((f - 6) / 6))

def s05(ims):
    flash(ims, 10, shock=(960, 700))

def s32(ims): flash(ims, 11, shock=(1000, 760))      # the dome bursts (hook s19 BURST = this shot's f11)

_VIG = {}
def vignette(h, w, k):
    if (h, w, k) not in _VIG:
        y, x = np.mgrid[0:h, 0:w]; r = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2) / 1.414
        _VIG[(h, w, k)] = (1 - k * np.clip((r - 0.35) / 0.65, 0, 1) ** 1.6)[..., None].astype(np.float32)
    return _VIG[(h, w, k)]
def grade(ims, sat0, sat1, vig0, vig1, f0=0, blur=0):
    """the death of Nalu (s23-s25): colour drains, the frame edges close in; s22b: his point of view, soft at the edges"""
    n = len(ims)
    for i, im in enumerate(ims):
        u = ease((i - f0) / max(1, n - 1 - f0)); sat = sat0 + (sat1 - sat0) * u; vg = vig0 + (vig1 - vig0) * u
        x = im.astype(np.float32); g = x.mean(2, keepdims=True); x = g + (x - g) * sat
        if blur: b = cv2.GaussianBlur(x, (0, 0), blur); m = 1 - vignette(*im.shape[:2], 1.0); x = x * (1 - m) + b * m
        ims[i] = np.clip(x * vignette(*im.shape[:2], round(vg, 2)), 0, 255).astype(np.uint8)
def s30(ims):          # static camera: a rig floodlight box over the deck edge reads as a box floating on the sea; patch it with sea from beside it
    x0, y0, x1, y1, dx = 706, 360, 918, 520, 230
    m = np.zeros((1080, 1920), np.float32); m[y0:y1, x0:x1] = 1; m = cv2.GaussianBlur(m, (0, 0), 9)[y0 - 20:y1 + 20, x0 - 20:x1 + 20, None]
    for im in ims:
        a = im[y0 - 20:y1 + 20, x0 - 20:x1 + 20].astype(np.float32); b = im[y0 - 20:y1 + 20, x0 - 20 + dx:x1 + 20 + dx].astype(np.float32)
        im[y0 - 20:y1 + 20, x0 - 20:x1 + 20] = (a * (1 - m) + b * m).astype(np.uint8)
def s22b(ims): grade(ims, 0.95, 0.9, 0.45, 0.5, blur=5)
def s23(ims): grade(ims, 1.0, 0.78, 0.15, 0.32, f0=55)
def s24(ims): grade(ims, 0.78, 0.66, 0.32, 0.4, f0=50)
def s25(ims): grade(ims, 0.66, 0.6, 0.4, 0.5)
POST = {'s30': s30, 's22b': s22b, 's23': s23, 's24': s24, 's25': s25, 's32': s32, 's02': s02, 's03': s03, 's05': s05, 's06': s06, 's09': s09, 's19': s19, 's20': s20}

def apply(s, src):
    """build out/c6_<s>p from src; returns the folder to encode (src itself when the shot has no post)"""
    if s not in POST: return src
    fs = sorted(glob.glob(f'{src}/f_*.png')); ims = [cv2.imread(p) for p in fs]
    POST[s](ims); dst = f'out/c6_{s}p'; shutil.rmtree(dst, ignore_errors=True); os.makedirs(dst)
    for p, im in zip(fs, ims): cv2.imwrite(f'{dst}/{os.path.basename(p)}', im)
    return dst

if __name__ == '__main__':
    for s in sys.argv[1:]: print(s, apply(s, f'out/c6_{s}'))
