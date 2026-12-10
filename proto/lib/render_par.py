# Render a whole chapter page over all cores, then encode the picture.
#   python3 proto/lib/render_par.py <page.html> <outdir> [--frames a:b] [--jobs N] [--mp4 out.mp4]
import sys, os, subprocess, json, time, glob
from concurrent.futures import ThreadPoolExecutor
A = sys.argv[1:]; page, out = A[0], A[1]; opt = lambda k, d=None: A[A.index('--' + k) + 1] if '--' + k in A else d
LIB = os.path.dirname(os.path.abspath(__file__)); jobs = int(opt('jobs', os.cpu_count()))
dur = float(open(page).read().split('window.DUR = ')[1].split(';')[0]); N = int(round(dur * 30))
a, b = map(int, opt('frames', f'0:{N - 1}').split(':')); os.makedirs(out, exist_ok=True)
# interleaved blocks of 15 frames so heavy shots spread over all workers
blocks = [(s, min(b, s + 14)) for s in range(a, b + 1, 15)]; per = [blocks[i::jobs] for i in range(jobs)]
def run(bl):
    for x, y in bl:
        r = subprocess.run(['node', f'{LIB}/render.mjs', page, out, '--frames', f'{x}:{y}'], capture_output=True, text=True)
        if r.returncode or 'pageerror' in r.stdout: print('ERR', x, y, (r.stdout + r.stderr)[-400:], flush=True)
    return True
t0 = time.time()
with ThreadPoolExecutor(jobs) as ex: list(ex.map(run, per))
miss = [f for f in range(a, b + 1) if not os.path.exists(f'{out}/f_{f:05d}.jpg')]
print(f'{b - a + 1} frames in {time.time() - t0:.0f}s ({(time.time() - t0) / (b - a + 1) * jobs:.2f} s/frame/core), missing {len(miss)}')
if opt('mp4') and not miss:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-start_number', str(a), '-i', f'{out}/f_%05d.jpg', '-frames:v', str(b - a + 1), '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', opt('mp4')], check=True)
    print('wrote', opt('mp4'))
