#!/usr/bin/env python3
"""Chunk 5 post: per-shot looks (flashback grade s01-s06), chalk (year counters, labels), assembly into one video.
usage (from engine3/): python3 post/c5_post.py [--still N f]   -> out/c5_video.mp4 (1080p, crf 16, no sound)
--still N f: write out/c5_still_sNN_f.png (one processed frame, for checking the chalk)."""
import sys, glob, subprocess, numpy as np, cv2
sys.path.insert(0, 'post'); import c5_timeline as TL; from chalk import Chalk
FPS = 30; W, H = 1920, 1080
T, TOTAL = TL.timeline()

def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def grade_flashback(img, f):
    g = img.astype(np.float32); y = g @ np.array([0.114, 0.587, 0.299], np.float32)
    g = g * 0.35 + y[..., None] * 0.65; g *= np.array([1.06, 1.0, 0.9], np.float32)            # BGR: cool, faded
    yy, xx = np.mgrid[0:H, 0:W]; v = 1 - 0.45 * (((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2)
    g = g * np.clip(v, 0.35, 1)[..., None] * 0.92 + 10
    n = np.random.default_rng(f).normal(0, 5, (H, W, 1)).astype(np.float32); return np.clip(g + n, 0, 255).astype(np.uint8)
VIG = None
def counter(img, s, f, n, seed):           # YEAR counter, top-left, drawn on in the first 8 frames
    Chalk(seed).text(img, s, (90, 90), 64, prog=ease(f / 8))
def plus(img, c, r, seed, prog=1.0): Chalk(seed).lines(img, [[(c[0] - r, c[1]), (c[0] + r, c[1])], [(c[0], c[1] - r), (c[0], c[1] + r)]], prog, width=6)

def chalk(n, img, f, fr):
    if n == 7: counter(img, 'YEAR 5', f, n, 7)
    elif n == 8: counter(img, 'YEAR 6', 99, n, 8)
    elif n == 9: counter(img, 'YEAR 7', 99, n, 9)
    elif n == 10: Chalk(10).text(img, 'YEAR 7', (W // 2, 110), 80, prog=ease(f / 10), align='center')
    elif n == 11:
        Chalk(11).text(img, 'YEAR 8' if f < 40 else 'YEAR 9', (90, 90), 64, prog=1.0 if f >= 40 or f > 8 else ease(f / 8))
        if f >= 40: Chalk(12).lines(img, [[(85, 160), (330, 160)]], prog=ease((f - 40) / 6), width=5)   # the tally tick
        p = ease((f - 12) / 14); c = Chalk(13); c.lines(img, c.arrow((1380, 260), (1120, 470), 26), prog=p, width=6); c.text(img, '30 CM STEEL', (1250, 160), 62, prog=ease((f - 18) / 14))
    elif n == 12: Chalk(14).text(img, 'YEAR 10', (W // 2, 120), 84, prog=ease(f / 10), align='center')
    elif n == 13: c = Chalk(15); c.text(img, 'YEAR 10', (90, 90), 64, prog=ease(f / 8)); c.text(img, '1 MONTH LEFT', (90, 190), 56, prog=ease((f - 8) / 12))
    elif n == 35:
        c = Chalk(35); p = ease(f / 14); c.lines(img, c.arrow((820, 200), (820, 860), 30), prog=p, width=7); c.lines(img, c.arrow((1100, 860), (1100, 200), 30), prog=ease((f - 12) / 12), width=7)
        c.text(img, '11 KM', (960, 930), 70, prog=ease((f - 8) / 10), align='center')
        c.text(img, '1 DAY', (1180, 380), 64, prog=ease((f - 20) / 8)); plus(img, (1290, 500), 26, 36, ease((f - 26) / 4)); c.text(img, '1 NIGHT', (1180, 560), 64, prog=ease((f - 28) / 10))
    elif n == 45: Chalk(45).text(img, 'NEXT NIGHT', (90, 90), 70, prog=ease(f / 10))
    return img

def frame(n, f):
    p = f'out/c5_s{n:02d}/f_{f:05d}.png'; img = cv2.imread(p)
    if img is None: img = np.zeros((H, W, 3), np.uint8); cv2.putText(img, f'MISSING s{n:02d}', (700, 560), cv2.FONT_HERSHEY_SIMPLEX, 3, (80, 80, 255), 6)
    if img.shape[:2] != (H, W): img = cv2.resize(img, (W, H))
    if n <= 6: img = grade_flashback(img, f + n * 1000)
    return chalk(n, img, f, None)

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--still':
        n, f = int(sys.argv[2]), int(sys.argv[3]); cv2.imwrite(f'out/c5_still_s{n:02d}_{f}.png', frame(n, f)); sys.exit()
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', 'out/c5_video.mp4'], stdin=subprocess.PIPE)
    miss = []
    for s in T:
        if not glob.glob(f"out/c5_s{s['n']:02d}/f_*.png"): miss.append(s['n'])
        for f in range(s['frames']): ff.stdin.write(frame(s['n'], f).tobytes())
    ff.stdin.close(); ff.wait(); print('video out/c5_video.mp4', sum(s['frames'] for s in T), 'frames; missing shots:', miss)
