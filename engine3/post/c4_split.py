"""Chunk 4 split screen s54-s57: composite the two 960x1080 halves (global frames 0-212) and cut them into shots.
Halves: out/splitL (0-110), out/splitL2 (111-212), out/splitR (0-155), out/splitR2 (156-212).
s55 carries the chalk "STAND-UP TIME: 3 WEEKS" across both halves. Usage: python3 post/c4_split.py"""
import os, sys, subprocess, cv2, numpy as np; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUT = [('54', 0, 72), ('55', 72, 111), ('56', 111, 156), ('57', 156, 213)]
def half(side, g):
    d = ('splitL' if g < 111 else 'splitL2') if side == 'L' else ('splitR' if g < 156 else 'splitR2')
    return cv2.imread(f'{ROOT}/out/{d}/f_{g:05d}.png')
def chalk55(im, f, C):
    p = (f - 3) / 12
    if p > 0: C.text(im, 'STAND-UP TIME', (560, 170), 62, prog=min(1, p))
    p = (f - 14) / 12
    if p > 0: C.text(im, '3 WEEKS', (700, 290), 104, prog=min(1, p))
    p = (f - 24) / 8
    if p > 0: C.lines(im, [[(640, 455), (1290, 447)]], prog=min(1, p), width=5)
for sid, a, b in CUT:
    dst = f'{ROOT}/out/s{sid}'; os.makedirs(dst, exist_ok=True)
    for g in range(a, b):
        im = np.zeros((1080, 1920, 3), np.uint8); im[:, :960] = half('L', g); im[:, 960:] = half('R', g)
        im[:, 956:964] = (8, 6, 6)
        if sid == '55': chalk55(im, g - a, Chalk(40 + (g - a) // 3))
        cv2.imwrite(f'{dst}/f_{g - a:05d}.png', im)
    out = f'{ROOT}/../deliver/c4/shots/c4_s{sid}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{dst}/f_%05d.png', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out], check=True)
    subprocess.run(['python3', f'{ROOT}/../tools/sheet.py', out, f'{ROOT}/../deliver/c4/sheet_s{sid}.jpg', '4', '4'], check=True, stdout=subprocess.DEVNULL)
    print('SPLIT', sid, b - a)
