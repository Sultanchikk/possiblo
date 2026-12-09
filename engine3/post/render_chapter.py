# Render every shot of a chapter in parallel: scenes/<chap>/<shot id>.js -> out/<chap>/<shot id>/f_00000.png ...
# usage (from engine3/): python3 post/render_chapter.py c01 [--only c01_s001,c01_s007] [--jobs 4] [--every 10 (preview: 1 frame in N)] [--film blindfold_boxing]
# Frame count per shot = round(dur * 30) from the shot table. Existing complete shots are skipped unless --force.
import sys, os, subprocess, yaml, glob, time
from concurrent.futures import ThreadPoolExecutor
A = sys.argv[1:]; CH = A[0]; opt = lambda k, d=None: A[A.index('--' + k) + 1] if '--' + k in A else d
SLUG = opt('film', 'blindfold_boxing'); ENG = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
shots = yaml.safe_load(open(f'{ENG}/../film/{SLUG}/shots/{CH}.yml'))
only = set(opt('only', '').split(',')) - {''}; jobs = int(opt('jobs', os.cpu_count() or 4)); every = int(opt('every', 1)); force = '--force' in A
work = []
for s in shots:
    if only and s['id'] not in only: continue
    n = int(round(s['dur'] * 30)); sc = f'{ENG}/scenes/{CH}/{s["id"]}.js'; out = f'{ENG}/out/{CH}/{s["id"]}'
    if not os.path.exists(sc): print('no scene yet:', s['id']); continue
    if every == 1 and not force and len(glob.glob(f'{out}/f_*.png')) >= n and os.path.getmtime(sc) < min(os.path.getmtime(p) for p in glob.glob(f'{out}/f_*.png')): continue
    frames = list(range(0, n, every))
    if every == 1:   # split long shots so all cores stay busy
        k = max(1, min(jobs, n // 25)); step = -(-n // k)
        for a in range(0, n, step): work.append((s['id'], f'{a}:{min(n, a + step) - 1}', out))
    else:
        for f in frames: work.append((s['id'], f'{f}:{f}', out))
def run(w):
    sid, fr, out = w; t = time.time()
    r = subprocess.run(['node', 'run.mjs', f'{CH}/{sid}', out, '--frames', fr], cwd=ENG, capture_output=True, text=True)
    errs = [l for l in (r.stdout + r.stderr).splitlines() if 'pageerror' in l or 'Error' in l]
    a, b = map(int, fr.split(':')); miss = [f for f in range(a, b + 1) if not os.path.exists(f'{ENG}/{out}/f_{f:05d}.png' if not os.path.isabs(out) else f'{out}/f_{f:05d}.png')]
    if r.returncode or miss: errs.append(f'exit {r.returncode}, {len(miss)} frames missing')
    print(f'{sid} {fr} {time.time() - t:.0f}s' + (' ERR ' + errs[0][:200] if errs else ''), flush=True); return not errs
t0 = time.time()
with ThreadPoolExecutor(jobs) as ex: ok = list(ex.map(run, work))
print(f'{len(work)} jobs, {sum(ok)} ok, {time.time() - t0:.0f}s')
