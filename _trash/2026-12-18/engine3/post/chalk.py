"""Hand-drawn white 'chalk' overlays, the reference's way of explaining facts inside the shot:
wobbly strokes that draw themselves on, hand-lettered digits/letters, outlines, arrows, rulers.
All coordinates in pixels of a 1920x1080 frame. Usage: C = Chalk(seed); C.text(img, '-1 240 M', (x, y), 60, prog); C.line(...)"""
import cv2, numpy as np, math, random

# single-stroke glyphs on a 0..1 x 0..1.4 box (y down). each glyph = list of polylines
G = {
 '0': [[(0.5,0),(0.15,0.15),(0.05,0.7),(0.2,1.25),(0.5,1.4),(0.8,1.25),(0.95,0.7),(0.85,0.15),(0.5,0)]],
 '1': [[(0.25,0.25),(0.55,0),(0.55,1.4)],[(0.25,1.4),(0.85,1.4)]],
 '2': [[(0.1,0.3),(0.3,0.05),(0.65,0.02),(0.88,0.3),(0.8,0.65),(0.1,1.4),(0.95,1.4)]],
 '3': [[(0.1,0.15),(0.45,0),(0.85,0.2),(0.8,0.55),(0.45,0.68)],[(0.45,0.68),(0.9,0.9),(0.88,1.25),(0.5,1.4),(0.08,1.25)]],
 '4': [[(0.7,1.4),(0.7,0),(0.05,0.95),(0.95,0.95)]],
 '5': [[(0.9,0),(0.2,0),(0.12,0.62),(0.55,0.55),(0.9,0.85),(0.85,1.25),(0.45,1.4),(0.08,1.25)]],
 '6': [[(0.8,0.05),(0.4,0.15),(0.1,0.75),(0.2,1.3),(0.55,1.4),(0.88,1.15),(0.8,0.75),(0.45,0.65),(0.12,0.85)]],
 '7': [[(0.05,0),(0.95,0),(0.4,1.4)]],
 '8': [[(0.5,0.68),(0.15,0.4),(0.25,0.05),(0.5,0),(0.75,0.05),(0.85,0.4),(0.5,0.68),(0.1,0.95),(0.2,1.33),(0.5,1.4),(0.8,1.33),(0.9,0.95),(0.5,0.68)]],
 '9': [[(0.88,0.55),(0.55,0.75),(0.15,0.6),(0.15,0.2),(0.5,0),(0.85,0.2),(0.88,0.55),(0.8,1.1),(0.4,1.4)]],
 '-': [[(0.15,0.75),(0.85,0.75)]], '.': [[(0.45,1.32),(0.5,1.4)]], ',': [[(0.5,1.25),(0.35,1.6)]], ' ': [],
 'M': [[(0.05,1.4),(0.1,0),(0.5,0.85),(0.9,0),(0.95,1.4)]], 'K': [[(0.1,0),(0.1,1.4)],[(0.9,0),(0.1,0.8)],[(0.35,0.6),(0.92,1.4)]],
 'T': [[(0.0,0),(1.0,0)],[(0.5,0),(0.5,1.4)]], 'O': [[(0.5,0),(0.1,0.2),(0.02,0.7),(0.15,1.25),(0.5,1.4),(0.85,1.25),(0.98,0.7),(0.9,0.2),(0.5,0)]],
 'N': [[(0.1,1.4),(0.1,0),(0.9,1.4),(0.9,0)]], 'S': [[(0.9,0.15),(0.55,0),(0.15,0.15),(0.15,0.55),(0.85,0.85),(0.88,1.25),(0.45,1.4),(0.05,1.25)]],
 'E': [[(0.9,0),(0.1,0),(0.1,1.4),(0.9,1.4)],[(0.1,0.7),(0.7,0.7)]], 'L': [[(0.1,0),(0.1,1.4),(0.9,1.4)]], 'B': [[(0.1,1.4),(0.1,0),(0.7,0.05),(0.82,0.35),(0.65,0.65),(0.1,0.68)],[(0.65,0.65),(0.92,0.95),(0.82,1.32),(0.1,1.4)]],
 'P': [[(0.1,1.4),(0.1,0),(0.75,0.05),(0.9,0.35),(0.75,0.7),(0.1,0.72)]], 'R': [[(0.1,1.4),(0.1,0),(0.75,0.05),(0.9,0.35),(0.75,0.7),(0.1,0.72),(0.9,1.4)]],
 'I': [[(0.5,0),(0.5,1.4)],[(0.2,0),(0.8,0)],[(0.2,1.4),(0.8,1.4)]], 'C': [[(0.9,0.2),(0.55,0),(0.15,0.2),(0.05,0.7),(0.15,1.2),(0.55,1.4),(0.92,1.2)]],
 'H': [[(0.1,0),(0.1,1.4)],[(0.9,0),(0.9,1.4)],[(0.1,0.7),(0.9,0.7)]], 'A': [[(0.05,1.4),(0.5,0),(0.95,1.4)],[(0.25,0.9),(0.75,0.9)]],
 'G': [[(0.9,0.2),(0.55,0),(0.15,0.2),(0.05,0.7),(0.15,1.2),(0.55,1.4),(0.9,1.2),(0.9,0.8),(0.55,0.8)]], 'D': [[(0.1,0),(0.1,1.4),(0.6,1.35),(0.92,0.7),(0.6,0.05),(0.1,0)]],
 'U': [[(0.1,0),(0.1,1.0),(0.3,1.38),(0.7,1.38),(0.9,1.0),(0.9,0)]], 'W': [[(0.0,0),(0.25,1.4),(0.5,0.5),(0.75,1.4),(1.0,0)]], 'Y': [[(0.05,0),(0.5,0.7),(0.95,0)],[(0.5,0.7),(0.5,1.4)]],
 'F': [[(0.9,0),(0.1,0),(0.1,1.4)],[(0.1,0.7),(0.7,0.7)]], 'V': [[(0.05,0),(0.5,1.4),(0.95,0)]], 'X': [[(0.05,0),(0.95,1.4)],[(0.95,0),(0.05,1.4)]], 'Z': [[(0.05,0),(0.95,0),(0.05,1.4),(0.95,1.4)]],
 'Q': [[(0.5,0),(0.1,0.2),(0.02,0.7),(0.15,1.25),(0.5,1.4),(0.85,1.25),(0.98,0.7),(0.9,0.2),(0.5,0)],[(0.6,1.0),(1.0,1.5)]], 'J': [[(0.9,0),(0.9,1.1),(0.6,1.4),(0.2,1.3),(0.1,1.05)]],
 '"': [[(0.35,0),(0.35,0.35)],[(0.65,0),(0.65,0.35)]], '/': [[(0.9,0),(0.1,1.4)]], '²': [[(0.1,0.1),(0.3,0),(0.5,0.1),(0.1,0.5),(0.55,0.5)]],
}
ADV = {' ': 0.55, '.': 0.45, ',': 0.45, '1': 0.85, '-': 0.9, 'I': 0.8, '"': 0.6, '²': 0.65}

def resample(pts, step):
    out = [np.array(pts[0], float)]
    for a, b in zip(pts[:-1], pts[1:]):
        a, b = np.array(a, float), np.array(b, float); n = max(1, int(np.linalg.norm(b - a) / step))
        out += [a + (b - a) * (k / n) for k in range(1, n + 1)]
    return np.array(out)

class Chalk:
    def __init__(self, seed=1, col=(244, 246, 250), width=5.0, ss=3):
        self.seed, self.col, self.width, self.ss = seed, col, width, ss
    def _layer(self, img): return np.zeros((img.shape[0] * self.ss, img.shape[1] * self.ss), np.uint8)
    def _stroke(self, L, pts, prog, width, seed, wob=1.0):
        """pts in px; draw the first `prog` (0..1) of the stroke with a slight hand wobble and pressure taper"""
        if prog <= 0 or len(pts) < 2: return
        P = resample(pts, 3.0); n = len(P); rng = random.Random(seed); ph = [rng.uniform(0, 6.28) for _ in range(3)]
        s = np.arange(n) / max(1, n - 1)
        off = np.stack([np.sin(s * 7 + ph[0]) + 0.5 * np.sin(s * 17 + ph[1]), np.cos(s * 6 + ph[2]) + 0.5 * np.sin(s * 13 + ph[0])], 1) * wob
        P = P + off; m = max(2, int(n * min(1, prog)))
        for i in range(m - 1):
            w = width * (0.75 + 0.25 * math.sin(math.pi * min(1, (i / n) * 1.0 + 0.1))) * (0.9 + 0.2 * rng.random())
            a = tuple(int(v * self.ss) for v in P[i]); b = tuple(int(v * self.ss) for v in P[i + 1])
            cv2.line(L, a, b, 255, max(1, int(w * self.ss)), cv2.LINE_AA)
    def _blend(self, img, L, alpha=1.0, shadow=True):
        m = cv2.resize(L, (img.shape[1], img.shape[0]), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 * alpha
        # chalk grain: break the stroke a little so it reads as drawn, not vector
        g = np.random.default_rng(self.seed).random(m.shape).astype(np.float32); m *= (0.82 + 0.18 * g)
        if shadow:   # soft dark halo keeps white lines readable over bright water/sky
            sh = cv2.GaussianBlur(m, (0, 0), 3.0) * 0.45; img[:] = (img * (1 - sh[..., None])).astype(np.uint8)
        col = np.array(self.col[::-1], np.float32)
        img[:] = (img * (1 - m[..., None]) + col * m[..., None]).astype(np.uint8)
    # ---- public
    def text(self, img, s, pos, size, prog=1.0, alpha=1.0, track=0.18, align='left'):
        """hand-lettered text; size = cap height px; prog draws the strokes on in order"""
        w = sum(ADV.get(c, 1.0) + track for c in s) * size / 1.4
        x0 = pos[0] - (w if align == 'right' else w / 2 if align == 'center' else 0); y0 = pos[1]
        strokes = []; x = x0
        for k, c in enumerate(s):
            for j, pl in enumerate(G.get(c.upper(), [])):
                strokes.append(([(x + px * size / 1.4, y0 + py * size / 1.4) for px, py in pl], hash((self.seed, k, j)) & 0xffff))
            x += (ADV.get(c, 1.0) + track) * size / 1.4
        L = self._layer(img); n = len(strokes)
        for i, (pl, sd) in enumerate(strokes): self._stroke(L, pl, prog * n - i, max(2.5, size * 0.085), sd, wob=size * 0.012)
        self._blend(img, L, alpha); return w
    def lines(self, img, polylines, prog=1.0, width=None, alpha=1.0, wob=1.2):
        L = self._layer(img); n = len(polylines)
        for i, pl in enumerate(polylines): self._stroke(L, pl, prog * n - i, width or self.width, self.seed * 31 + i, wob)
        self._blend(img, L, alpha)
    def arrow(self, a, b, head=18):
        a, b = np.array(a, float), np.array(b, float); d = (b - a) / (np.linalg.norm(b - a) + 1e-6); n = np.array([-d[1], d[0]])
        return [[tuple(a), tuple(b)], [tuple(b - d * head + n * head * 0.6), tuple(b), tuple(b - d * head - n * head * 0.6)]]
