"""Chunk 4 chalk overlays on rendered plates. Usage: python3 post/c4_chalk.py 07 [26 ...]
Reads out/sNN/f_*.png (full 1920x1080 render), draws the chalk, writes out/sNN_chalk and encodes deliver/c4/shots/c4_sNN.mp4."""
import sys, os, glob, subprocess, math, cv2; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def s07(im, f, C):
    # "At three hundred meters, about thirty tons press on your body from every side." Arrows close in, then 30 TONS.
    arr = [((440, 230), (450, 470)), ((720, 210), (710, 470)), ((980, 220), (960, 470)), ((1250, 250), (1180, 440)),  # from above
           ((60, 580), (250, 575)), ((1560, 560), (1330, 555)),                                                        # from the sides
           ((560, 930), (570, 640)), ((900, 940), (890, 640))]                                                         # from below
    for i, (a, b) in enumerate(arr):
        p = (f - 8 - i * 4) / 10
        if p > 0: C.lines(im, C.arrow(a, b, 24), prog=min(1, p), width=6)
    p = (f - 55) / 14
    if p > 0: C.text(im, '30 TONS', (1200, 130), 105, prog=min(1, p))
    p = (f - 75) / 10
    if p > 0: C.lines(im, [[(1230, 290), (1720, 280)]], prog=min(1, p), width=5)

def s26(im, f, C):
    p = (f - 4) / 14
    if p > 0: C.text(im, 'STAND-UP TIME', (100, 300), 60, prog=min(1, p))
    p = (f - 16) / 12
    if p > 0: C.text(im, '4 MONTHS', (100, 420), 100, prog=min(1, p))
    p = (f - 28) / 8
    if p > 0: C.lines(im, [[(100, 590), (640, 580)]], prog=min(1, p), width=5)

FX = {'07': s07, '26': s26}
for sid in sys.argv[1:]:
    src, dst = f'{ROOT}/out/s{sid}', f'{ROOT}/out/s{sid}_chalk'; os.makedirs(dst, exist_ok=True)
    fs = sorted(glob.glob(f'{src}/f_*.png'))
    for f, path in enumerate(fs):
        im = cv2.imread(path); FX[sid](im, f, Chalk(40 + f // 3)); cv2.imwrite(f'{dst}/f_{f:05d}.png', im)
    out = f'{ROOT}/../deliver/c4/shots/c4_s{sid}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{dst}/f_%05d.png', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out], check=True)
    subprocess.run(['python3', f'{ROOT}/../tools/sheet.py', out, f'{ROOT}/../deliver/c4/sheet_s{sid}.jpg', '4', '4'], check=True, stdout=subprocess.DEVNULL)
    print('CHALK', sid, len(fs))
