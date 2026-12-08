# c7 post: impact frames (impact.py) and chalk explanations (chalk.py) on copies of the rendered frames, then re-encode the shot mp4s.
# usage (from engine3/): python3 post/c7_post.py   -> out/c7/pNN/ (post frames), ../deliver/c7/shots/c7_sNN.mp4
import os, shutil, glob, subprocess, math, cv2, numpy as np, sys
sys.path.insert(0, 'post'); from chalk import Chalk
IMPACT = {18: 2, 25: 12, 41: 10, 57: 8}
def anchor(cx, cy, s):          # an anchor in chalk strokes: ring, shank, stock, arms with flukes
    ring = [(cx + math.cos(a) * s * 0.12, cy - s * 0.62 + math.sin(a) * s * 0.12) for a in np.linspace(0, 2 * math.pi, 18)]
    arc = [(cx + math.sin(a) * s * 0.5, cy + s * 0.3 + math.cos(a) * s * 0.35) for a in np.linspace(-1.9, 1.9, 22)]
    return [ring, [(cx, cy - s * 0.5), (cx, cy + s * 0.65)], [(cx - s * 0.3, cy - s * 0.3), (cx + s * 0.3, cy - s * 0.3)], arc,
            [arc[0], (arc[0][0] - s * 0.1, arc[0][1] - s * 0.14)], [arc[-1], (arc[-1][0] + s * 0.1, arc[-1][1] - s * 0.14)]]
def P(f, a, n): return float(np.clip((f - a) / n, 0, 1))
def chalk20(img, f, C):
    C.lines(img, [[(860, 430), (940, 430), (940, 510), (860, 510), (860, 430)]], P(f, 6, 14))
    C.lines(img, C.arrow((620, 140), (850, 410), 26), P(f, 20, 14)); C.text(img, '8 T', (470, 60), 70, P(f, 26, 10))
    C.text(img, 'X 365 DAYS', (1150, 690), 70, P(f, 48, 24))
def chalk31(img, f, C):
    C.lines(img, [[(150, 300), (150, 900)], [(120, 300), (180, 300)], [(120, 900), (180, 900)]], P(f, 20, 18)); C.text(img, '1 M', (195, 560), 70, P(f, 34, 12))
def chalk37(img, f, C):
    C.text(img, 'AIR 343 M/S', (1120, 150), 60, P(f, 14, 16)); C.lines(img, C.arrow((1120, 250), (1380, 250), 24), P(f, 24, 10))
    C.text(img, 'WATER 1,480 M/S', (1120, 360), 60, P(f, 40, 20)); C.lines(img, C.arrow((1120, 460), (1860, 460), 24), P(f, 54, 18))
def chalk56(img, f, C):
    C.lines(img, anchor(880, 520, 240), P(f, 10, 30), width=6); C.text(img, '3 YEARS', (1180, 260), 80, P(f, 46, 18))
CHALK = {20: chalk20, 31: chalk31, 37: chalk37, 56: chalk56}
ONLY = [int(a) for a in sys.argv[1:]]
for n in sorted(set(IMPACT) | set(CHALK)):
    if ONLY and n not in ONLY: continue
    src, dst = f'out/c7/s{n:02d}', f'out/c7/p{n:02d}'; shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst)
    if n in IMPACT: subprocess.run(['python3', 'post/impact.py', dst, str(IMPACT[n])], check=True)
    if n in CHALK:
        C = Chalk(seed=n)
        for p in sorted(glob.glob(f'{dst}/f_*.png')): f = int(p[-9:-4]); im = cv2.imread(p); CHALK[n](im, f, C); cv2.imwrite(p, im)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', '30', '-i', f'{dst}/f_%05d.png', '-vf', 'scale=1920:1080', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', f'../deliver/c7/shots/c7_s{n:02d}.mp4'], check=True)
    print('post', n)
