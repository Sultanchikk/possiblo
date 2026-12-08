# c6 shot pipeline: full render of c6_sNN -> deliver/c6/shots/c6_sNN.mp4 (1080p, x264 crf 18, no sound) + a 4-frame strip.
# usage (from engine3/): python3 post/c6_make.py s01 [s02 ...] [--src s05p]   (frames come from the scene's own count)
import sys, os, re, glob, subprocess, cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import c6_post
os.environ.setdefault('PW_CHROMIUM', '/opt/pw-browsers/chromium')
DL = '../deliver/c6'; os.makedirs(f'{DL}/shots', exist_ok=True)
def nframes(s): return int(re.search(r'frames:\s*(\d+)', open(f'scenes/c6_{s}.js').read()).group(1))
def render(s):
    n = nframes(s); out = f'out/c6_{s}'
    have = len(glob.glob(f'{out}/f_*.png'))
    if have != n: subprocess.run(['node', 'run.mjs', f'c6_{s}', out, '--frames', f'0:{n - 1}'], check=True, stdout=subprocess.DEVNULL)
    return out
def encode(s, src):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{src}/f_%05d.png', '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-pix_fmt', 'yuv420p', f'{DL}/shots/c6_{s}.mp4'], check=True)
def strip(s, src):
    fs = sorted(glob.glob(f'{src}/f_*.png')); idx = np.linspace(0, len(fs) - 1, 4).astype(int)
    im = [cv2.resize(cv2.imread(fs[i]), (480, 270)) for i in idx]; return np.hstack(im)
if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    for s in args:
        src = render(s); src = c6_post.apply(s, src)          # chalk / impact frames (rebuilt from the fresh render every time)
        encode(s, src); cv2.imwrite(f'out/strip_{s}.jpg', strip(s, src)); print('done', s, src)
