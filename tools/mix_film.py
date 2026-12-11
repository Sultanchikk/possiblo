#!/usr/bin/env python3
"""Sound mix of the whole film (or a range of chunks) as ONE timeline, so music cues and beds run on across chunk
boundaries; mastered once to -14 LUFS / -1.5 dBTP. Same rules as tools/mix_chunk.py (read its docstring).

usage: python3 tools/mix_film.py film/<slug> [out.wav] [--chunks 1-13] [--video-dir DIR] [--stems DIR]
       --video-dir: DIR/cNN.mp4 for every chunk are joined and muxed with the mix into <out>.mp4
Prints where each chunk starts in the film (its video must last exactly that long: the sum of its shots in 24 fps frames).
"""
import os, sys, json, argparse, subprocess, yaml
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mix_chunk as M

ap = argparse.ArgumentParser(); ap.add_argument('fdir'); ap.add_argument('out', nargs='?')
ap.add_argument('--chunks', default='1-13'); ap.add_argument('--video-dir'); ap.add_argument('--stems'); ap.add_argument('--quiet', action='store_true')
a = ap.parse_args(); fdir = a.fdir.rstrip('/')
lo, hi = (map(int, a.chunks.split('-')) if '-' in a.chunks else (int(a.chunks), int(a.chunks)))
nums = [n for n in range(lo, hi + 1) if os.path.exists(f'{fdir}/shots/c{n:02d}.yml')]
out = a.out or f'{fdir}/sound/out/film_c{lo:02d}-c{hi:02d}.wav'
shots, starts, t = [], [], 0.0
for n in nums:
    s = yaml.safe_load(open(f'{fdir}/shots/c{n:02d}.yml')); starts.append((n, t)); shots += s
    t += M.shot_times(s, M.load_cues(fdir, [n])['_ext'])[1]
x, info = M.mix(fdir, shots, M.load_cues(fdir, nums), a.quiet, a.stems, 'film')
M.write_wav(out, x); info.update(M.ffmpeg_check(out)); M.report(info, out)
for n, s in starts: print(f'  c{n:02d} starts at {int(s // 60)}:{s % 60:06.3f}')
json.dump(info, open(out[:-4] + '.json', 'w'), indent=1)
if a.video_dir:
    lst = out[:-4] + '_videos.txt'
    with open(lst, 'w') as f:
        for n in nums: f.write(f"file '{os.path.abspath(os.path.join(a.video_dir, f'c{n:02d}.mp4'))}'\n")
    mp4 = out[:-4] + '.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', out, '-map', '0:v', '-map', '1:a',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', mp4], check=True)
    print(mp4)
