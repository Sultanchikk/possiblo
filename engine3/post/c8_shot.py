# c8 helper: render a whole shot, encode deliver/c8/shots/c8_sNN.mp4 (1080p, libx264 crf 18, no sound), contact sheet deliver/c8/sheet_sNN.jpg
# python3 post/c8_shot.py s01 [--src out/s01p]   (frames dir override, e.g. a post-processed copy)  [--norender]
import sys, os, subprocess, re
sh = sys.argv[1]; args = sys.argv[2:]; here = os.path.dirname(os.path.abspath(__file__)); eng = os.path.dirname(here); root = os.path.dirname(eng)
src = args[args.index('--src') + 1] if '--src' in args else f'out/{sh}'
if '--norender' not in args:
    n = int(re.search(r'frames:\s*(\d+)', open(f'{eng}/scenes/c8_{sh}.js').read()).group(1))
    subprocess.run(['node', 'run.mjs', f'c8_{sh}', f'out/{sh}', '--frames', f'0:{n - 1}'], cwd=eng, check=True, stdout=open(f'{eng}/out/{sh}.log', 'w'))   # TRACK lines for overlays
os.makedirs(f'{root}/deliver/c8/shots', exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{eng}/{src}/f_%05d.png', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-preset', 'slow',
                f'{root}/deliver/c8/shots/c8_{sh}.mp4'], check=True)
subprocess.run(['python3', f'{root}/tools/sheet.py', f'{eng}/{src}', f'{root}/deliver/c8/sheet_{sh}.jpg', '8', '4'], check=True, stdout=subprocess.DEVNULL)
print('ok', sh)
